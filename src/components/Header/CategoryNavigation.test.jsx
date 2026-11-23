import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import CategoryNavigation from "./CategoryNavigation";

beforeEach(() => {
  jest.useFakeTimers();
  window.matchMedia = jest.fn(() => ({ matches: true }));
});
afterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); });
function Location() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}{location.search}</output>;
}
function mount(mobileOpen = false) {
  const onNavigate = jest.fn();
  render(<MemoryRouter><CategoryNavigation mobileOpen={mobileOpen} onNavigate={onNavigate} /><Location /><button type="button">Fora do menu</button></MemoryRouter>);
  return onNavigate;
}

test("only the four categories expand, while Nossa loja remains a direct link", () => {
  mount();
  expect(screen.getAllByRole("button", { expanded: false })).toHaveLength(4);
  expect(screen.getByRole("link", { name: "Nossa loja" }).getAttribute("href")).toBe("/shops");
});

test("hover switches between category panels and exposes working search links", () => {
  mount();
  fireEvent.mouseEnter(screen.getByRole("button", { name: "Rações" }));
  expect(screen.getByRole("link", { name: "Para cães" }).getAttribute("href")).toBe("/products?categoria=petshop&busca=c%C3%A3es");
  fireEvent.mouseEnter(screen.getByRole("button", { name: "Jardinagem" }));
  expect(screen.queryByRole("link", { name: "Para cães" })).toBeNull();
  expect(screen.getByRole("link", { name: "Sementes e cultivo" }).getAttribute("href")).toBe("/products?categoria=insumos");
  expect(screen.getByRole("link", { name: "Ver tudo em jardinagem" }).getAttribute("href")).toBe("/products?categoria=jardinagem");
});

test("leaving the navigation closes the desktop panel after a short delay", () => {
  mount();
  fireEvent.mouseEnter(screen.getByRole("button", { name: "Rações" }));
  fireEvent.mouseLeave(screen.getByRole("navigation"));
  act(() => jest.advanceTimersByTime(160));
  expect(screen.queryByRole("link", { name: "Para cães" })).toBeNull();
});

test("on mobile a tap expands a category and selecting an option navigates and closes it", () => {
  window.matchMedia.mockReturnValue({ matches: false });
  const onNavigate = mount(true);
  fireEvent.click(screen.getByRole("button", { name: "Ferramentas" }));
  fireEvent.click(screen.getByRole("link", { name: "Pás" }));
  expect(screen.getByTestId("location").textContent).toBe("/products?categoria=equipamentos&busca=p%C3%A1");
  expect(onNavigate).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("link", { name: "Pás" })).toBeNull();
});

test("ArrowDown enters the panel and Escape closes it and restores trigger focus", () => {
  mount();
  const trigger = screen.getByRole("button", { name: "Saúde animal" });
  trigger.focus();
  fireEvent.keyDown(trigger, { key: "ArrowDown" });
  expect(document.activeElement).toBe(screen.getByRole("link", { name: "Higiene e cuidados" }));
  fireEvent.keyDown(document.activeElement, { key: "Escape" });
  expect(document.activeElement).toBe(trigger);
  expect(screen.queryByRole("link", { name: "Higiene e cuidados" })).toBeNull();
});

test("clicking outside closes the panel", () => {
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Rações" }));
  fireEvent.pointerDown(screen.getByRole("button", { name: "Fora do menu" }));
  expect(screen.queryByRole("link", { name: "Para cães" })).toBeNull();
});
