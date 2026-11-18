import { collection, doc, getDocs, writeBatch } from "firebase/firestore";
import { db } from "../firebase.config";
import demoProducts, { categories } from "../assets/data/products";

export function productData(form) {
  const price = Number(String(form.price).replace(",", "."));
  const data = { productName: form.productName.trim(), category: form.category, price,
    imgUrl: form.imgUrl.trim(), shortDesc: form.shortDesc.trim(), description: form.description.trim(),
    available: form.available === true };
  if (!data.productName || data.productName.length > 160) throw new Error("Informe um nome com até 160 caracteres.");
  if (!categories.some(item => item.id === data.category)) throw new Error("Selecione uma categoria válida.");
  if (!String(form.price).trim() || !Number.isFinite(price) || price < 0 || price > 1000000) throw new Error("Informe um preço válido entre R$ 0 e R$ 1.000.000.");
  if (!/^(https:\/\/[^\s]+|\/(?!\/)[^\s]+)$/.test(data.imgUrl) || data.imgUrl.length > 2048) throw new Error("Informe uma imagem com endereço HTTPS ou caminho local iniciado por /.");
  if (data.shortDesc.length > 500 || data.description.length > 5000) throw new Error("Use até 500 caracteres no resumo e 5.000 na descrição.");
  return data;
}

export async function saveProduct(id, form) {
  const data = productData(form);
  const batch = writeBatch(db);
  batch.set(id ? doc(db, "products", id) : doc(collection(db, "products")), data);
  batch.set(doc(db, "catalog", "state"), { initialized: true });
  await batch.commit();
}
export async function removeProduct(id) {
  const batch = writeBatch(db);
  batch.delete(doc(db, "products", id));
  await batch.commit();
}
export async function importDemoProducts() {
  const existing = await getDocs(collection(db, "products"));
  const ids = new Set(existing.docs.map(item => item.id));
  const batch = writeBatch(db);
  demoProducts.filter(item => !ids.has(item.id)).forEach(item => {
    batch.set(doc(db, "products", item.id), productData({ ...item, available: true }));
  });
  batch.set(doc(db, "catalog", "state"), { initialized: true });
  await batch.commit();
}
