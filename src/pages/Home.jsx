import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import ProductsList from "../components/UI/ProductsList";
import HeroCarousel from "../components/UI/HeroCarousel";
import useCatalog from "../custom-hooks/useCatalog";
import "../styles/home.css";

const highlights = [
  { id: "petshop", label: "Rações e nutrição", image: "/agro/categoria-racoes.png" },
  { id: "jardinagem", label: "Jardinagem", image: "/agro/categoria-jardinagem.png" },
  { id: "equipamentos", label: "Ferramentas", image: "/agro/categoria-ferramentas.png" },
  { id: "veterinaria", label: "Saúde animal", image: "/agro/carousel-loja/produtos-veterinarios.webp" },
  { id: "insumos", label: "Sementes e cultivo", image: "/agro/categoria-sementes.png" },
];

export default function Home() {
  const { products, isDemo, loading, error } = useCatalog();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return <Helmet title="Início">
    <HeroCarousel />
    <section className="category-section"><Container>
      <div className="category-heading"><h2>Para cada cuidado, uma solução</h2></div>
      <div className="category-grid">{highlights.map(category => <Link key={category.id} to={`/products?categoria=${category.id}`} className="category-tile"><div className="category-image"><img src={category.image} alt="" loading="lazy" /></div><span>{category.label}</span></Link>)}</div>
      <div className="category-more"><Link to="/products">Ver todos os produtos <i className="ri-arrow-right-line" aria-hidden="true" /></Link></div>
    </Container></section>
    <section className="featured-products"><Container><div className="section-heading"><div><span className="eyebrow">SELEÇÃO CENTENÁRIO</span><h2>Essenciais para o seu dia a dia</h2></div><Link className="text-link" to="/products">Ver catálogo <i className="ri-arrow-right-line" aria-hidden="true" /></Link></div>{loading ? <p role="status">Carregando produtos…</p> : error && !isDemo ? <p role="alert">{error}</p> : <Row className="g-4"><ProductsList data={products.filter(item => item.available !== false).slice(0, 4)} /></Row>}<p className="catalog-note">{isDemo ? "Catálogo demonstrativo. Consulte a loja para confirmar preços e disponibilidade." : "Consulte a loja para combinar pedidos, frete e pagamento."}</p></Container></section>
  </Helmet>;
}
