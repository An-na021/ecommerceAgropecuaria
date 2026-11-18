import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";

const slides = [
  {
    src: "/agro/hero-campo-centenario.png",
    alt: "Horta, ferramentas de jardinagem e cavalos em uma paisagem de campo ilustrativa",
    title: "Cuidado e qualidade para o campo, sua casa e seus animais.",
    description: "Encontre rações, ferramentas e produtos para jardinagem em um só lugar, com o atendimento de quem entende do que você precisa.",
    action: "Explorar produtos", to: "/products",
  },
  {
    src: "/agro/carousel-loja/interior-racoes.webp",
    alt: "Interior da Agro Centenário com rações e utilidades",
    title: "Nutrição e cuidado para seus animais.",
    description: "Conheça nossa seleção de rações e consulte a loja para encontrar a opção adequada à rotina do seu animal.",
    action: "Conhecer rações", to: "/products?categoria=petshop",
  },
  {
    src: "/agro/carousel-loja/produtos-veterinarios.webp",
    alt: "Prateleiras de produtos veterinários na Agro Centenário",
    title: "Mais cuidado em cada fase da vida.",
    description: "Encontre produtos para a saúde animal e conte com a Centenário para consultar disponibilidade e informações.",
    action: "Ver saúde animal", to: "/products?categoria=veterinaria",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => { setReducedMotion(media.matches); if (media.matches) setPlaying(false); };
    media.addEventListener("change", change);
    const visibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => { media.removeEventListener("change", change); document.removeEventListener("visibilitychange", visibility); };
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused || hidden || reducedMotion) return undefined;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 4000);
    return () => window.clearTimeout(timer);
  }, [active, playing, hovered, focused, hidden, reducedMotion]);

  return <section className="agro-hero" aria-label="Destaques da Agro Centenário" aria-roledescription="carrossel"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={event => { if (!event.target.closest(".hero-play")) setFocused(true); }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    {slides.map((slide, index) => <div key={slide.src} className={`hero-slide${index === active ? " is-active" : ""}`} aria-hidden={index !== active} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${slides.length}`}>
      <img className="hero-photo" src={slide.src} alt={slide.alt} fetchpriority={index === 0 ? "high" : "low"} />
      <Container className="hero-content"><div className="hero-copy">
        {index === 0 ? <h1>{slide.title}</h1> : <h2 className="hero-title">{slide.title}</h2>}
        <p>{slide.description}</p>
        <Link className="hero-cta" tabIndex={index === active ? 0 : -1} to={slide.to}>{slide.action} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
      </div></Container>
    </div>)}
    <button type="button" className="carousel-arrow carousel-arrow--previous" aria-label="Mostrar imagem anterior" onClick={() => setActive((active - 1 + slides.length) % slides.length)}><i className="ri-arrow-left-s-line" aria-hidden="true" /></button>
    <button type="button" className="carousel-arrow carousel-arrow--next" aria-label="Mostrar próxima imagem" onClick={() => setActive((active + 1) % slides.length)}><i className="ri-arrow-right-s-line" aria-hidden="true" /></button>
    <div className="hero-controls"><div className="hero-dots">{slides.map((slide, index) => <button key={slide.src} type="button" aria-label={`Mostrar imagem ${index + 1}`} aria-pressed={index === active} onClick={() => setActive(index)}><span /></button>)}</div>
      <button className="hero-play" type="button" aria-label={playing ? "Pausar apresentação" : "Reproduzir apresentação"} onClick={() => { setFocused(false); setPlaying(!playing); }} disabled={reducedMotion}><i className={playing ? "ri-pause-line" : "ri-play-line"} aria-hidden="true" /></button>
    </div>
  </section>;
}
