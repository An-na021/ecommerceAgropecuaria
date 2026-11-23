import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const menus = [
  { id: "petshop", label: "Rações", items: [
    { label: "Para cães", search: "cães" },
    { label: "Para gatos", search: "gatos" },
    { label: "Para aves", search: "aves", category: "veterinaria" },
    { label: "Para filhotes", search: "filhote" },
  ] },
  { id: "jardinagem", label: "Jardinagem", items: [
    { label: "Substratos", search: "substrato" },
    { label: "Adubos", search: "adubo" },
    { label: "Regadores", search: "regador" },
    { label: "Sementes e cultivo", category: "insumos" },
  ] },
  { id: "equipamentos", label: "Ferramentas", items: [
    { label: "Ferramentas manuais", search: "ferramenta" },
    { label: "Pás", search: "pá" },
    { label: "Kits para horta", search: "kit" },
    { label: "Equipamentos e EPIs", search: "epi" },
  ] },
  { id: "veterinaria", label: "Saúde animal", items: [
    { label: "Higiene e cuidados", search: "higiene" },
    { label: "Suplementos", search: "suplemento" },
    { label: "Produtos veterinários", search: "veterinário" },
    { label: "Alimentação de aves", search: "aves" },
  ] },
];

function catalogUrl(category, search) {
  const params = new URLSearchParams({ categoria: category });
  if (search) params.set("busca", search);
  return `/products?${params}`;
}

export default function CategoryNavigation({ mobileOpen, onNavigate }) {
  const [expanded, setExpanded] = useState(null);
  const navRef = useRef(null);
  const panelRef = useRef(null);
  const triggers = useRef({});
  const closeTimer = useRef(null);
  const keyboardOpen = useRef(false);
  const location = useLocation();
  const selectedCategory = new URLSearchParams(location.search).get("categoria");
  const selected = menus.find(item => item.id === expanded);
  const desktopHover = () => window.matchMedia("(min-width: 992px) and (hover: hover)").matches;

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const open = id => { cancelClose(); setExpanded(id); };
  const navigate = () => { setExpanded(null); onNavigate(); };

  useEffect(() => {
    setExpanded(null);
    window.clearTimeout(closeTimer.current);
  }, [location.pathname, location.search, mobileOpen]);

  useEffect(() => {
    if (keyboardOpen.current && expanded) {
      panelRef.current?.querySelector("a")?.focus();
      keyboardOpen.current = false;
    }
  }, [expanded]);

  useEffect(() => {
    const outside = event => {
      if (!navRef.current?.contains(event.target)) setExpanded(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("pointerdown", outside); window.clearTimeout(closeTimer.current); };
  }, []);

  const panel = selected && <div className="mega-panel" id="category-panel" ref={panelRef} aria-labelledby={`category-${selected.id}`} onMouseEnter={cancelClose}>
    <h2>{selected.label}</h2>
    <ul className="mega-panel-links">{selected.items.map(item => <li key={item.label}><Link onClick={navigate} to={catalogUrl(item.category || selected.id, item.search)}>{item.label}<i className="ri-arrow-right-up-line" aria-hidden="true" /></Link></li>)}
      <li><Link className="mega-view-all" onClick={navigate} to={catalogUrl(selected.id)}>Ver tudo em {selected.label.toLocaleLowerCase("pt-BR")} <i className="ri-arrow-right-line" aria-hidden="true" /></Link></li>
    </ul>
  </div>;

  return <nav ref={navRef} id="category-navigation" className={`navigation${mobileOpen ? " is-open" : ""}`} aria-label="Categorias de produtos"
    onMouseEnter={cancelClose}
    onMouseLeave={() => { if (desktopHover()) closeTimer.current = window.setTimeout(() => setExpanded(null), 160); }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(null); }}
    onKeyDown={event => {
      if (event.key === "Escape" && expanded) {
        event.preventDefault(); event.stopPropagation();
        triggers.current[expanded]?.focus();
        setExpanded(null);
      }
    }}>
    <ul className="menu">{menus.map(menu => <li key={menu.id} onMouseEnter={() => { if (desktopHover()) open(menu.id); }}>
      <button type="button" id={`category-${menu.id}`} ref={node => { triggers.current[menu.id] = node; }}
        className={`category-trigger${expanded === menu.id || (location.pathname === "/products" && selectedCategory === menu.id) ? " nav_active" : ""}`}
        aria-expanded={expanded === menu.id} aria-controls={expanded === menu.id ? "category-panel" : undefined}
        onClick={() => { cancelClose(); setExpanded(expanded === menu.id ? null : menu.id); }}
        onKeyDown={event => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (expanded === menu.id) panelRef.current?.querySelector("a")?.focus();
            else { keyboardOpen.current = true; open(menu.id); }
          }
        }}>{menu.label}<i className={expanded === menu.id ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"} aria-hidden="true" /></button>{expanded === menu.id && panel}
    </li>)}<li onMouseEnter={() => { if (desktopHover()) setExpanded(null); }}><Link to="/shops" className={location.pathname === "/shops" ? "nav_active" : ""} onClick={navigate}>Nossa loja</Link></li></ul>
  </nav>;
}
