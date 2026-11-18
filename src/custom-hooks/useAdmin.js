import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase.config";

export default function useAdmin() {
  const [state, setState] = useState({ loading: true, user: null, isAdmin: false, error: "" });
  useEffect(() => {
    let stopRole = () => {};
    const stopAuth = onAuthStateChanged(auth, user => {
      stopRole();
      setState({ loading: !!user, user, isAdmin: false, error: "" });
      if (user) stopRole = onSnapshot(doc(db, "admins", user.uid), snapshot => {
        setState({ loading: false, user, isAdmin: snapshot.data()?.enabled === true, error: "" });
      }, () => setState({ loading: false, user, isAdmin: false, error: "Não foi possível verificar a permissão. Confira as regras do Firestore." }));
    });
    return () => { stopAuth(); stopRole(); };
  }, []);
  return state;
}
