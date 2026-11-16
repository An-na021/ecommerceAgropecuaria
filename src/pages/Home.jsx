import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import ProductsList from "../components/UI/ProductsList";
import products, { categories } from "../assets/data/products";
import "../styles/home.css";

const storeSlides = [
  { src: "/agro/carousel-loja/interior-racoes.webp", alt: "Interior da Agro Centenário com rações e utilidades" },
  { src: "/agro/carousel-loja/racoes-granel.webp", alt: "Expositores de rações a granel da Agro Centenário" },
  { src: "/agro/carousel-loja/produtos-veterinarios.webp", alt: "Prateleiras de produtos veterinários da Agro Centenário" },
  { src: "/agro/carousel-loja/utilidades-pet.webp", alt: "Interior da loja com caixas de transporte e produtos para animais" },
];

const categoryImages = {
  insumos: "/agro/categoria-sementes.png",
  veterinaria: "/agro/carousel-loja/produtos-veterinarios.webp",
  petshop: "/agro/categoria-racoes.png",
  jardinagem: "/agro/categoria-jardinagem.png",
  equipamentos: "/agro/categoria-ferramentas.png",
};

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const showPreviousSlide = () => {
    setActiveSlide(current => (current - 1 + storeSlides.length) % storeSlides.length);
  };

  const showNextSlide = () => {
    setActiveSlide(current => (current + 1) % storeSlides.length);
  };

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const interval = window.setInterval(() => {
      setActiveSlide(current => (current + 1) % storeSlides.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  return <Helmet title="Início">
    <section className="agro-hero"><Container><Row className="align-items-center g-5">
      <Col lg="6"><span className="eyebrow"><i className="ri-leaf-line" /> AGROPECUÁRIA CENTENÁRIO</span>
        <h1>Cuidado que vem<br />da nossa <em>terra.</em></h1>
        <p>Tudo para o campo, o seu jardim e os animais que fazem parte da sua vida. Encontre o que precisa em um só lugar.</p>
        <div className="hero-actions"><Link className="buy_btn" to="/products">Explorar produtos <i className="ri-arrow-right-line" /></Link></div>
        <div className="hero-note"><i className="ri-phone-line" /> Atendimento: <a href="tel:4736262468">(47) 3626-2769</a></div>
      </Col><Col lg="6"><div className="hero-art"><div className="hero-carousel">
        <button type="button" className="carousel-arrow carousel-arrow--previous" aria-label="Mostrar imagem anterior" onClick={showPreviousSlide}><i className="ri-arrow-left-s-line" /></button>
        <img key={storeSlides[activeSlide].src} className="carousel-image" src={storeSlides[activeSlide].src} alt={storeSlides[activeSlide].alt} />
        <button type="button" className="carousel-arrow carousel-arrow--next" aria-label="Mostrar próxima imagem" onClick={showNextSlide}><i className="ri-arrow-right-s-line" /></button>
      </div></div></Col>
    </Row></Container></section>
    <div className="benefits"><Container><div className="benefits-grid"><span><i className="ri-plant-line" /> Soluções para o campo</span><span><i className="ri-heart-line" /> Cuidado com seus animais</span><span><i className="ri-tools-line" /> Praticidade no dia a dia</span></div></Container></div>
    <section className="category-section"><Container><div className="category-heading"><span className="eyebrow">ENCONTRE O QUE PRECISA</span><h2>Para cada cuidado, uma solução</h2></div><div className="category-grid">{categories.map(category => <Link key={category.id} to={`/products?categoria=${category.id}`} className="category-tile"><div className="category-image"><img src={categoryImages[category.id]} alt="" loading="lazy" /></div><span>{category.label}</span></Link>)}</div></Container></section>
    <section className="featured-products"><Container><div className="section-heading"><div><span className="eyebrow">SELEÇÃO CENTENÁRIO</span><h2>Essenciais para o seu dia a dia</h2></div><Link className="text-link" to="/products">Ver todos os produtos <i className="ri-arrow-right-line" /></Link></div><Row className="g-4"><ProductsList data={products.slice(0, 4)} /></Row><p className="catalog-note">Catálogo demonstrativo. Consulte a loja para confirmar preços e disponibilidade.</p></Container></section>
  </Helmet>;
};
export default Home;
