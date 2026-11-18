import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import useAdmin from "../custom-hooks/useAdmin";
import useCatalog from "../custom-hooks/useCatalog";
import { saveProduct } from "../services/catalog";
import { toast } from "react-toastify";
import Admin from "./Admin";

jest.mock("../custom-hooks/useAdmin", () => ({ __esModule: true, default: jest.fn() }));
jest.mock("../custom-hooks/useCatalog", () => ({ __esModule: true, default: jest.fn() }));
jest.mock("../services/catalog", () => ({ saveProduct: jest.fn(), removeProduct: jest.fn(), importDemoProducts: jest.fn() }));
jest.mock("react-toastify", () => ({ toast: { error: jest.fn(), success: jest.fn() } }));
beforeEach(() => {
  jest.resetAllMocks();
  useCatalog.mockReturnValue({ products: [], isDemo: false, loading: false, error: "" });
});
test("a normal authenticated customer cannot access editing controls", () => {
  useAdmin.mockReturnValue({ user: { uid: "customer" }, isAdmin: false, loading: false });
  render(<MemoryRouter><Admin /></MemoryRouter>);
  expect(screen.getByText("Acesso restrito")).toBeTruthy();
  expect(screen.queryByText("Salvar produto")).toBeNull();
});
test("anonymous visitors receive a login link that returns to the panel", () => {
  useAdmin.mockReturnValue({ user: null, isAdmin: false, loading: false });
  render(<MemoryRouter><Admin /></MemoryRouter>);
  expect(screen.getByText("Entrar").getAttribute("href")).toBe("/login?redirect=/admin");
});
test("a rejected save keeps the administrator's entered data for retry", async () => {
  useAdmin.mockReturnValue({ user: { uid: "admin" }, isAdmin: true, loading: false });
  saveProduct.mockRejectedValue({ code: "permission-denied" });
  render(<MemoryRouter><Admin /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Ração" } });
  fireEvent.change(screen.getByLabelText("Preço (R$)"), { target: { value: "20" } });
  fireEvent.click(screen.getByText("Salvar produto"));
  await waitFor(() => expect(toast.error).toHaveBeenCalled());
  expect(screen.getByLabelText("Nome").value).toBe("Ração");
  expect(toast.success).not.toHaveBeenCalled();
});
