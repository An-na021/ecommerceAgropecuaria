import React from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import { categories } from "../../assets/data/products";
import "./footer.css";

const categoryLabels = {
  petshop: "Rações e nutrição",
  jardinagem: "Jardinagem",
  equipamentos: "Ferramentas",
  veterinaria: "Saúde animal",
  insumos: "Sementes e cultivo",
};
const categoryOrder = ["petshop", "jardinagem", "equipamentos", "veterinaria", "insumos"];
// Links temporários para as plataformas; substituir pelos perfis da loja quando criados.
const socialLinks = [
  { label: "Facebook", url: "https://www.facebook.com/", icon: "ri-facebook-fill" },
  { label: "Instagram", url: "https://www.instagram.com/", icon: "ri-instagram-line" },
];

export default function Footer() {
  return <footer className="footer"><Container>
    <div className="footer-grid">
      <div className="footer-brand">
        <Link to="/home" className="footer-logo" aria-label="Agro Centenário — início"><img src="/agro/logo-agro-centenario.png" alt="Agro Centenário" loading="lazy" /></Link>
        {socialLinks.length > 0 && <nav className="footer-social" aria-label="Redes sociais">{socialLinks.map(item => <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.label}><i className={item.icon} aria-hidden="true" /><span className="visually-hidden">{item.label}</span></a>)}</nav>}
        <p className="footer-tagline">Tudo para o campo, sua casa e seus animais.</p>
        <div className="footer-contact">
          <a href="tel:+554736262769" className="footer-phone"><i className="ri-phone-fill" aria-hidden="true" /><span>(47) 3626-2769</span></a>
          <p>Fale com a nossa equipe</p>
        </div>
      </div>
      <nav className="footer-products" aria-labelledby="footer-products-title">
        <h2 id="footer-products-title">Produtos</h2>
        <ul className="footer-links">{categoryOrder.map(id => categories.find(item => item.id === id)).filter(Boolean).map(category => <li key={category.id}><Link to={`/products?categoria=${category.id}`}>{categoryLabels[category.id] || category.label}</Link></li>)}</ul>
      </nav>
      <nav className="footer-institutional" aria-labelledby="footer-institutional-title">
        <h2 id="footer-institutional-title">Institucional</h2>
        <ul className="footer-links">
          <li><Link to="/about">Sobre a Centenário</Link></li>
          <li><Link to="/shops">Nossa loja</Link></li>
          <li><a href="tel:+554736262769">Fale conosco</a></li>
          <li><Link to="/cart">Meu carrinho</Link></li>
        </ul>
      </nav>
    </div>
    <p className="footer-copyright">© {new Date().getFullYear()} Agropecuária Centenário. Todos os direitos reservados.</p>
  </Container></footer>;
}
