import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase.config";
import demoProducts from "../assets/data/products";

const CatalogContext = createContext(null);
export function CatalogProvider({ children }) {
  const [state, setState] = useState({ products: demoProducts, loading: true, isDemo: true, error: "" });
  useEffect(() => {
    let stopProducts = () => {};
    const stop = onSnapshot(doc(db, "catalog", "state"), snapshot => {
      stopProducts();
      if (!snapshot.data()?.initialized) {
        setState({ products: demoProducts, loading: false, isDemo: true, error: "" });
        return;
      }
      setState({ products: [], loading: true, isDemo: false, error: "" });
      stopProducts = onSnapshot(collection(db, "products"), products => {
        setState({ products: products.docs.map(item => ({ reviews: [], avgRating: 0, ...item.data(), id: item.id }))
          .sort((a, b) => a.productName.localeCompare(b.productName, "pt-BR")), loading: false, isDemo: false, error: "" });
      }, () => setState({ products: [], loading: false, isDemo: false, error: "Não foi possível carregar o catálogo. Tente novamente mais tarde." }));
    }, () => setState({ products: demoProducts, loading: false, isDemo: true, error: "Não foi possível acessar o catálogo do Firestore. Confira as regras publicadas." }));
    return () => { stop(); stopProducts(); };
  }, []);
  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}
export default function useCatalog() { return useContext(CatalogContext); }
