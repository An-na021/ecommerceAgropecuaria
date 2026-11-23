import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import useCatalog from "../custom-hooks/useCatalog";
import ProductsPage from "./ProductsPage";

jest.mock("../custom-hooks/useCatalog", () => ({ __esModule: true, default: jest.fn() }));
jest.mock("../components/UI/ProductsList", () => ({ __esModule: true, default: ({ data }) => <ul aria-label="Produtos">{data.map(item => <li key={item.id}>{item.productName}</li>)}</ul> }));
const products = [
  { id: "1", productName: "Regador", category: "jardinagem", price: 35 },
  { id: "2", productName: "Substrato", category: "jardinagem", price: 25 },
  { id: "3", productName: "Ração para cães", category: "petshop", price: 130 },
];
function Location() { const location = useLocation(); return <span data-testid="url">{location.pathname}{location.search}</span>; }
beforeEach(() => {
  jest.spyOn(window, "scrollTo").mockImplementation(() => {});
  useCatalog.mockReturnValue({ products, loading: false, error: "", isDemo: true });
});
afterEach(() => jest.restoreAllMocks());
const mount = url => render(<MemoryRouter initialEntries={[url || "/products"]}><ProductsPage /><Location /></MemoryRouter>);

test("combines category and search from the URL and displays singular result count", () => {
  mount("/products?categoria=jardinagem&busca=regador");
  expect(screen.getByRole("status").textContent).toBe("1 produto encontrado");
  expect(screen.getAllByRole("listitem").map(item => item.textContent)).toEqual(["Regador"]);
  expect(screen.queryByRole("searchbox")).toBeNull();
});
test("removing one chip preserves the other filter", () => {
  mount("/products?categoria=jardinagem&busca=regador");
  fireEvent.click(screen.getByRole("button", { name: "Remover filtro de categoria" }));
  expect(screen.getByTestId("url").textContent).toBe("/products?busca=regador");
  expect(screen.getByRole("button", { name: "Remover filtro de busca" })).toBeTruthy();
});
test.each(["racao", "CAES"])("search ignores accents and case (%s)", search => {
  mount(`/products?busca=${search}`);
  expect(screen.getAllByRole("listitem").map(item => item.textContent)).toEqual(["Ração para cães"]);
});
test("changing category and order sorts the filtered results", () => {
  mount();
  fireEvent.change(screen.getByLabelText("Categoria"), { target: { value: "jardinagem" } });
  fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "ascending" } });
  expect(screen.getAllByRole("listitem").map(item => item.textContent)).toEqual(["Substrato", "Regador"]);
  expect(screen.getByTestId("url").textContent).toBe("/products?categoria=jardinagem&ordem=ascending");
});
test("clearing filters restores all products and default ordering", () => {
  mount("/products?categoria=jardinagem&busca=regador&ordem=descending");
  fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
  expect(screen.getByRole("status").textContent).toBe("3 produtos encontrados");
  expect(screen.getByTestId("url").textContent).toBe("/products");
  expect(screen.getByLabelText("Ordenar por").value).toBe("");
});
test("an empty search offers a working way back to the complete catalog", () => {
  mount("/products?busca=inexistente");
  expect(screen.getByText("Nenhum produto encontrado")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Ver todos os produtos" }));
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});
test("loading and backend failure do not masquerade as an empty catalog", () => {
  useCatalog.mockReturnValue({ products: [], loading: true, isDemo: false, error: "" });
  const { unmount } = mount();
  expect(screen.getByRole("status").textContent).toBe("Carregando produtos…");
  expect(screen.queryByText("Ainda não há produtos no catálogo")).toBeNull();
  unmount();
  useCatalog.mockReturnValue({ products: [], loading: false, isDemo: false, error: "Falha de conexão" });
  mount();
  expect(screen.getByRole("alert").textContent).toContain("Falha de conexão");
});
