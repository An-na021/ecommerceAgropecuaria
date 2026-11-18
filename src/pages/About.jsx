import React, { useEffect } from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import "../styles/about.css";
const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <Helmet title="Sobre"><CommonSection title="Conheça a Agro Centenário" backgroundImage="/agro/banner-animais-centenario-v2.png" backgroundPosition="center 53%" /><section><Container><Row className="align-items-center g-5"><Col md="6"><span className="eyebrow">AGROPECUÁRIA CENTENÁRIO</span><h2 className="mb-4 mt-3">Cuidar do campo é cuidar da vida.</h2><p className="mb-3">A Agropecuária Centenário reúne soluções para a rotina de quem planta, cria e cuida. Um lugar para encontrar produtos para os animais, a horta, o jardim e o trabalho no campo.</p><p>Explore nossas categorias de nutrição animal, sementes, jardinagem e ferramentas. Para saber mais sobre os produtos e a disponibilidade na loja, fale com a gente pelo telefone 3626-2769.</p><Link className="buy_btn" to="/products">Conhecer os produtos <i className="ri-arrow-right-line" /></Link></Col><Col md="6"><img className="about-storefront" src="/agro/fachada-centenario-placas-borradas.png" alt="Fachada da Agro Centenário com placas dos veículos ocultadas" /></Col></Row></Container></section></Helmet>;
};
export default About;
