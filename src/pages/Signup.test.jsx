import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { setDoc } from "firebase/firestore";
import { uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from "react-toastify";
import Signup from "./Signup";

jest.mock("../firebase.config", () => ({ auth: {}, db: {}, storage: {} }));
jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  updateProfile: jest.fn(),
}));
jest.mock("firebase/firestore", () => ({ doc: jest.fn(), setDoc: jest.fn() }));
jest.mock("firebase/storage", () => ({
  ref: jest.fn(), uploadBytes: jest.fn(), getDownloadURL: jest.fn(),
}));
jest.mock("react-toastify", () => ({ toast: { error: jest.fn(), success: jest.fn(), warn: jest.fn() } }));

beforeEach(() => {
  jest.resetAllMocks();
  jest.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

function submitSignup(file) {
  render(<MemoryRouter><Signup /></MemoryRouter>);
  fireEvent.change(screen.getByPlaceholderText("Usuário"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "ana@example.com" } });
  fireEvent.change(screen.getByPlaceholderText("Senha"), { target: { value: "example123" } });
  fireEvent.change(screen.getByPlaceholderText("Confirme a senha"), { target: { value: "example123" } });
  if (file) {
    fireEvent.change(document.querySelector('input[type="file"]'), { target: { files: [file] } });
  }
  fireEvent.click(screen.getByText("Criar Conta"));
}

test("shows the Firebase failure without saving a profile or reporting success", async () => {
  createUserWithEmailAndPassword.mockRejectedValue({ code: "auth/email-already-in-use" });
  submitSignup();
  await waitFor(() => expect(toast.error).toHaveBeenCalledWith(
    expect.stringContaining("Este e-mail já está cadastrado"), expect.any(Object)
  ));
  expect(toast.error.mock.calls[0][0]).toContain("auth/email-already-in-use");
  expect(setDoc).not.toHaveBeenCalled();
  expect(toast.success).not.toHaveBeenCalled();
});

test("creates a profile without requiring Storage when no photo is selected", async () => {
  createUserWithEmailAndPassword.mockResolvedValue({ user: { uid: "user-1", email: "ana@example.com" } });
  updateProfile.mockResolvedValue();
  setDoc.mockResolvedValue();
  submitSignup();
  await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Conta criada"));
  expect(setDoc).toHaveBeenCalledWith(undefined, {
    uid: "user-1", email: "ana@example.com", displayName: "Ana", photoURL: "",
  });
  expect(uploadBytes).not.toHaveBeenCalled();
});

test("preserves the profile when uploading the photo times out", async () => {
  createUserWithEmailAndPassword.mockResolvedValue({ user: { uid: "user-1", email: "ana@example.com" } });
  updateProfile.mockResolvedValue();
  setDoc.mockResolvedValue();
  uploadBytes.mockImplementation(async () => {
    expect(setDoc).toHaveBeenCalledWith(undefined, {
      uid: "user-1", email: "ana@example.com", displayName: "Ana", photoURL: "",
    });
    throw { code: "storage/retry-limit-exceeded" };
  });
  submitSignup(new File(["photo"], "avatar.png", { type: "image/png" }));
  await waitFor(() => expect(toast.warn).toHaveBeenCalledWith(
    expect.stringContaining("storage/retry-limit-exceeded"), expect.any(Object)
  ));
  expect(toast.error).not.toHaveBeenCalled();
  expect(getDownloadURL).not.toHaveBeenCalled();
});

test("updates the saved profile with the uploaded photo", async () => {
  createUserWithEmailAndPassword.mockResolvedValue({ user: { uid: "user-1", email: "ana@example.com" } });
  updateProfile.mockResolvedValue();
  setDoc.mockResolvedValue();
  uploadBytes.mockResolvedValue();
  getDownloadURL.mockResolvedValue("https://example.com/avatar.png");
  submitSignup(new File(["photo"], "avatar.png", { type: "image/png" }));
  await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Conta criada"));
  expect(setDoc).toHaveBeenLastCalledWith(undefined, {
    photoURL: "https://example.com/avatar.png",
  }, { merge: true });
  expect(toast.warn).not.toHaveBeenCalled();
});
