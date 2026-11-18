import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HeroCarousel from "./HeroCarousel";

beforeEach(() => {
  jest.useFakeTimers();
  Object.defineProperty(document, "hidden", { configurable: true, value: false });
  window.matchMedia = jest.fn(() => ({ matches: false, addEventListener: jest.fn(), removeEventListener: jest.fn() }));
});
afterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); });
const mount = () => render(<MemoryRouter><HeroCarousel /></MemoryRouter>);
const advance = () => act(() => jest.advanceTimersByTime(4000));

test("automatically changes photo and copy together every four seconds and loops", () => {
  mount();
  expect(screen.getByRole("link", { name: /Explorar produtos/ })).toBeTruthy();
  advance();
  expect(screen.getByRole("link", { name: /Conhecer rações/ }).getAttribute("href")).toBe("/products?categoria=petshop");
  advance();
  expect(screen.getByRole("link", { name: /Ver saúde animal/ })).toBeTruthy();
  advance();
  expect(screen.getByRole("link", { name: /Explorar produtos/ })).toBeTruthy();
});

test("keeps the photos mounted for crossfades but excludes inactive links from keyboard navigation", () => {
  const { container } = mount();
  const photos = Array.from(container.querySelectorAll(".hero-photo"));
  fireEvent.click(screen.getByRole("button", { name: "Mostrar próxima imagem" }));
  expect(Array.from(container.querySelectorAll(".hero-photo"))).toEqual(photos);
  expect(container.querySelectorAll('.hero-slide[aria-hidden="true"] .hero-cta[tabindex="-1"]')).toHaveLength(2);
  expect(screen.getByRole("button", { name: "Mostrar imagem 2" }).getAttribute("aria-pressed")).toBe("true");
});

test("pause prevents changes and play resumes them", () => {
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Pausar apresentação" }));
  advance();
  expect(screen.getByRole("link", { name: /Explorar produtos/ })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Reproduzir apresentação" }));
  advance();
  expect(screen.getByRole("link", { name: /Conhecer rações/ })).toBeTruthy();
});

test("pauses on hover, then resumes when the mouse leaves", () => {
  mount();
  const carousel = screen.getByRole("region", { name: "Destaques da Agro Centenário" });
  fireEvent.mouseEnter(carousel);
  advance();
  expect(screen.getByRole("link", { name: /Explorar produtos/ })).toBeTruthy();
  fireEvent.mouseLeave(carousel);
  advance();
  expect(screen.getByRole("link", { name: /Conhecer rações/ })).toBeTruthy();
});

test("respects reduced motion while still permitting manual navigation", () => {
  window.matchMedia.mockReturnValue({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() });
  mount();
  advance();
  expect(screen.getByRole("link", { name: /Explorar produtos/ })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Mostrar imagem 3" }));
  expect(screen.getByRole("link", { name: /Ver saúde animal/ })).toBeTruthy();
});
