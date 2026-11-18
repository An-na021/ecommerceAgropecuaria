import React, { useEffect } from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import { Container, Row, Col } from "reactstrap";
const Shops = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <Helmet title="Nossa loja"><CommonSection title="Fale com a Agropecuária Centenário" /><section><Container><Row className="align-items-center g-5"><Col md="6"><img className="contact-logo" src="/logo-centenario.png" alt="Agropecuária Centenário, telefone 3626-2468" /></Col><Col md="6"><span className="eyebrow">NOSSA LOJA</span><h2 className="mt-3 mb-4">Conte com a Centenário</h2><p>Entre em contato para consultar produtos, confirmar a disponibilidade e obter informações sobre endereço, horários de atendimento e retirada.</p><a className="buy_btn" href="tel:36262769"><i className="ri-phone-line" /> 3626-2769</a></Col></Row></Container></section></Helmet>;
};
export default Shops;
