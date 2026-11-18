import React from "react";
import { act, render, screen } from "@testing-library/react";
import { onSnapshot, doc, collection } from "firebase/firestore";
import useCatalog, { CatalogProvider } from "./useCatalog";

jest.mock("../firebase.config", () => ({ db: {} }));
jest.mock("firebase/firestore", () => ({
  collection: jest.fn(() => "products"), doc: jest.fn(() => "state"), onSnapshot: jest.fn(),
}));
function CatalogView() {
  const { products, isDemo, error } = useCatalog();
  return <div>{isDemo ? "demo" : "published"}: {products.length}<span>{error}</span></div>;
}
test("deleting every published product leaves the catalog empty instead of restoring demonstration items", () => {
  doc.mockReturnValue("state");
  collection.mockReturnValue("products");
  const callbacks = {};
  onSnapshot.mockImplementation((ref, next) => { callbacks[ref] = next; return jest.fn(); });
  render(<CatalogProvider><CatalogView /></CatalogProvider>);
  act(() => callbacks.state({ data: () => ({ initialized: true }) }));
  act(() => callbacks.products({ docs: [] }));
  expect(screen.getByText("published: 0")).toBeTruthy();
});
