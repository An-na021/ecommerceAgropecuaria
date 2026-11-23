import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cart from "../../redux/slices/cartSlice";
import ProductCard from "./ProductCard";

jest.mock("react-toastify", () => ({ toast: { success: jest.fn() } }));
const product = { id: "1", productName: "Regador", price: 35, category: "jardinagem", imgUrl: "https://example.com/custom-photo.jpg" };
function mount(item) {
  const store = configureStore({ reducer: { cart } });
  render(<Provider store={store}><MemoryRouter><ProductCard item={item} /></MemoryRouter></Provider>);
  return store;
}
test("adds the actual catalog price to the cart and preserves a custom photograph", () => {
  const store = mount(product);
  expect(screen.getByRole("img").getAttribute("src")).toBe(product.imgUrl);
  fireEvent.click(screen.getByRole("button", { name: "Adicionar Regador ao carrinho" }));
  expect(store.getState().cart.totalQuantity).toBe(1);
  expect(store.getState().cart.totalAmount).toBe(35);
  expect(store.getState().cart.cartItems[0].imgUrl).toBe(product.imgUrl);
});
test("unavailable products cannot be added to the cart", () => {
  const store = mount({ ...product, available: false });
  const button = screen.getByRole("button", { name: "Regador indisponível" });
  expect(button.disabled).toBe(true);
  fireEvent.click(button);
  expect(store.getState().cart.totalQuantity).toBe(0);
});
