import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container } from "reactstrap";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";
import useAuth from "../../custom-hooks/useAuth";
import useAdmin from "../../custom-hooks/useAdmin";
import { auth } from "../../firebase.config";
import userIcon from "../../assets/images/user-icon.png";
import "./header.css";

const links = [
  { label: "Rações", category: "petshop" },
  { label: "Jardinagem", category: "jardinagem" },
  { label: "Ferramentas", category: "equipamentos" },
  { label: "Saúde animal", category: "veterinaria" },
  { label: "Nossa loja", path: "/shops" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const profileRef = useRef(null);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const { currentUser } = useAuth();
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const activeCategory = new URLSearchParams(location.search).get("categoria");

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
    setSearch(new URLSearchParams(location.search).get("busca") || "");
  }, [location.pathname, location.search]);

  useEffect(() => {
    const close = event => {
      if (event.type === "keydown" && event.key === "Escape") { setMenuOpen(false); setProfileOpen(false); }
      if (event.type === "pointerdown" && !profileRef.current?.contains(event.target)) setProfileOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("pointerdown", close); };
  }, []);

  const logout = async () => {
    try { await signOut(auth); setProfileOpen(false); toast.success("Desconectado"); navigate("/home"); }
    catch (error) { toast.error("Não foi possível sair. Tente novamente."); }
  };
  const submitSearch = event => {
    event.preventDefault();
    navigate(search.trim() ? `/products?busca=${encodeURIComponent(search.trim())}` : "/products");
    setMenuOpen(false);
  };

  return <header className="header">
    <Container>
      <div className="header-brand-row">
        <button type="button" className="icon-button mobile-menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="category-navigation" onClick={() => setMenuOpen(!menuOpen)}><i className={menuOpen ? "ri-close-line" : "ri-menu-line"} aria-hidden="true" /></button>
        <Link to="/home" className="logo" aria-label="Agropecuária Centenário — início"><img src="/agro/logo-agro-centenario.png" alt="Agro Centenário" /></Link>
        <div className="nav_icons">
          <div className="profile" ref={profileRef}>
            <button type="button" className="icon-button profile-trigger" aria-label="Minha conta" aria-expanded={profileOpen} aria-controls="profile-actions" onClick={() => setProfileOpen(!profileOpen)}>
              {currentUser ? <img src={currentUser.photoURL || userIcon} alt="" onError={event => { if (event.currentTarget.getAttribute("src") !== userIcon) event.currentTarget.src = userIcon; }} /> : <i className="ri-user-line" aria-hidden="true" />}
            </button>
            {profileOpen && <div id="profile-actions" className="profile_actions">
              {currentUser ? <>{currentUser.displayName && <span className="profile-name">Olá, {currentUser.displayName.split(" ")[0]}</span>}{isAdmin && <Link to="/admin">Administrar catálogo</Link>}<button type="button" onClick={logout}>Sair da conta</button></> : <><Link to="/login">Entrar</Link><Link to="/signup">Criar conta</Link></>}
            </div>}
          </div>
          <Link to="/cart" className="cart_icon icon-button" aria-label={`Carrinho com ${totalQuantity} produtos`}><i className="ri-shopping-bag-line" aria-hidden="true" />{totalQuantity > 0 && <span className="badge">{totalQuantity}</span>}</Link>
        </div>
      </div>
      <div className="header-bottom">
        <nav id="category-navigation" className={`navigation${menuOpen ? " is-open" : ""}`} aria-label="Categorias de produtos">
          <ul className="menu">{links.map(item => {
            const active = item.category ? location.pathname === "/products" && activeCategory === item.category : location.pathname === item.path;
            return <li key={item.label}><Link className={active ? "nav_active" : ""} aria-current={active ? "page" : undefined} to={item.path || `/products?categoria=${item.category}`}>{item.label}</Link></li>;
          })}</ul>
        </nav>
        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="header-search">Buscar no catálogo</label>
          <input id="header-search" type="search" placeholder="O que você procura?" value={search} onChange={event => setSearch(event.target.value)} />
          <button type="submit" aria-label="Buscar produtos"><i className="ri-search-line" aria-hidden="true" /></button>
        </form>
      </div>
    </Container>
  </header>;
}
