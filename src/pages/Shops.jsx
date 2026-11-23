import React, { useEffect } from "react";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import { Container, Row, Col } from "reactstrap";
import { storeLocation } from "../config/store";
import "../styles/shops.css";

export default function Shops() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <Helmet title="Nossa loja">
    <CommonSection title="Nossa loja" compact backgroundImage="/agro/hero-campo-centenario.png" backgroundPosition="center 42%" />
    <section className="store-contact"><Container>
      <Row className="align-items-center g-5">
        <Col md="6"><img className="store-front" src="/agro/fachada-centenario-placas-borradas.png" alt="Fachada da Agro Centenário" /></Col>
        <Col md="6">
          <h2 className="mt-3 mb-4">Conte com a Centenário</h2>
          <p>Visite a loja para conhecer nossos produtos. Entre em contato para consultar disponibilidade e informações sobre retirada.</p>
          <address className="store-address"><i className="ri-map-pin-line" aria-hidden="true" /><span><strong>{storeLocation.street}</strong><br />{storeLocation.locality}</span></address>
          <div className="store-hours"><i className="ri-time-line" aria-hidden="true" /><div><strong>Horário de atendimento</strong><p>{storeLocation.openingHours}</p><p>{storeLocation.saturdayHours}</p></div></div>
          <div className="store-actions">
            <a className="maps-link-button" href={storeLocation.mapsUrl} target="_blank" rel="noopener noreferrer"><i className="ri-direction-fill" aria-hidden="true" /> Ver rota para a loja<span className="visually-hidden"> (abre o perfil da loja no Google Maps em nova aba)</span></a>
            <a className="store-call" href={storeLocation.phoneUrl}><i className="ri-phone-line" aria-hidden="true" /> {storeLocation.phone}</a>
          </div>
        </Col>
      </Row>
      <div className="store-map-section">
        <div className="store-map-heading"><h2>Encontre a Agro Centenário</h2><p>Confira a localização no mapa ou abra o perfil da loja no Google Maps para ver fotos, avaliações e informações de atendimento.</p></div>
        <iframe className="store-map" src={storeLocation.mapEmbedUrl} title="Localização da Agropecuária Centenário no Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        <a className="text-link store-map-link" href={storeLocation.mapsUrl} target="_blank" rel="noopener noreferrer">Ver perfil da loja no Google Maps <i className="ri-arrow-right-up-line" aria-hidden="true" /><span className="visually-hidden"> (abre em nova aba)</span></a>
      </div>
    </Container></section>
  </Helmet>;
}
