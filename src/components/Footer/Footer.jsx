import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import { categories } from "../../assets/data/products";
import "./footer.css";
const Footer = () => <footer className="footer"><Container><Row className="g-4">
  <Col lg="4" md="6"><Link to="/home" className="logo"><img src="/agro/logo-agro-centenario.png" alt="Agro Centenário" /></Link><p className="footer_text mt-3">Tudo para o campo, o jardim e o cuidado com seus animais.</p></Col>
  <Col lg="3" md="6"><h4 className="quick_links-title">Nossas categorias</h4><ul className="footer-links">{categories.map(item => <li key={item.id}><Link to={`/products?categoria=${item.id}`}>{item.label}</Link></li>)}</ul></Col>
  <Col lg="2" md="6"><h4 className="quick_links-title">Explore</h4><ul className="footer-links"><li><Link to="/about">Sobre a Centenário</Link></li><li><Link to="/products">Produtos</Link></li><li><Link to="/shops">Nossa loja</Link></li><li><Link to="/cart">Meu carrinho</Link></li></ul></Col>
  <Col lg="3" md="6"><h4 className="quick_links-title">Vamos conversar?</h4><a className="footer-call-button" href="tel:+554736262769"><i className="ri-phone-line" /> Ligar: (47) 3626-2769</a><p className="footer_text mt-3">Consulte produtos e informações de atendimento pelo telefone.</p></Col>
</Row><p className="footer_copyright">© {new Date().getFullYear()} Agropecuária Centenário. Todos os direitos reservados.</p></Container></footer>;
export default Footer;
