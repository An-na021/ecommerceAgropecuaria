import { doc, writeBatch, getDocs } from "firebase/firestore";
import { productData, saveProduct, importDemoProducts } from "./catalog";

jest.mock("../firebase.config", () => ({ db: {} }));
jest.mock("firebase/firestore", () => ({ collection: jest.fn(), doc: jest.fn(), writeBatch: jest.fn(), getDocs: jest.fn() }));
const form = { productName: " Ração ", category: "petshop", price: "129,90", imgUrl: "/agro/racao.svg", shortDesc: "Resumo", description: "Descrição", available: false };
let batch;
beforeEach(() => {
  jest.resetAllMocks();
  batch = { set: jest.fn(), delete: jest.fn(), commit: jest.fn().mockResolvedValue() };
  writeBatch.mockReturnValue(batch);
  doc.mockImplementation((db, collection, id) => ({ collection, id }));
});
test.each(["", "-1", "NaN", "Infinity", "1000001"])("rejects invalid prices (%s) before any write", async price => {
  await expect(saveProduct("01", { ...form, price })).rejects.toThrow("preço válido");
  expect(batch.commit).not.toHaveBeenCalled();
});
test.each(["javascript:alert(1)", "//other.example/image.png", "http://example.com/image.png"])("rejects unsafe image addresses (%s)", imgUrl => {
  expect(() => productData({ ...form, imgUrl })).toThrow("imagem");
});
test("saves normalized data and publication marker in the same batch", async () => {
  await saveProduct("01", form);
  expect(batch.set).toHaveBeenCalledWith({ collection: "products", id: "01" }, { ...form, productName: "Ração", price: 129.9 });
  expect(batch.set).toHaveBeenCalledWith({ collection: "catalog", id: "state" }, { initialized: true });
  expect(batch.commit).toHaveBeenCalledTimes(1);
});
test("propagates permission failures instead of reporting a successful save", async () => {
  batch.commit.mockRejectedValue({ code: "permission-denied" });
  await expect(saveProduct("01", form)).rejects.toEqual({ code: "permission-denied" });
});
test("import does not overwrite an existing product", async () => {
  getDocs.mockResolvedValue({ docs: [{ id: "01" }] });
  await importDemoProducts();
  expect(batch.set.mock.calls.filter(([ref]) => ref.collection === "products")).toHaveLength(7);
  expect(batch.set.mock.calls.some(([ref]) => ref.collection === "products" && ref.id === "01")).toBe(false);
});
