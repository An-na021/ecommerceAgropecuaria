import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CommonSection from "../components/UI/CommonSection";
import Helmet from "../components/Helmet/Helmet";
import { Container, Row, Col } from "reactstrap";
import { categories } from "../assets/data/products";
import useCatalog from "../custom-hooks/useCatalog";
import ProductsList from "../components/UI/ProductsList";
import "../styles/productsPage.css";

const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const labels = { petshop: "Rações e nutrição", jardinagem: "Jardinagem", equipamentos: "Ferramentas", veterinaria: "Saúde animal", insumos: "Sementes e cultivo" };

export default function ProductsPage() {
  const { products, loading, error, isDemo } = useCatalog();
  const [params, setParams] = useSearchParams();
  const category = params.get("categoria") || "";
  const search = params.get("busca") || "";
  const sort = params.get("ordem") || "";
  const hasFilters = Boolean(category || search);
  const updateParam = (name, value) => setParams(previous => {
    const next = new URLSearchParams(previous);
    if (value) next.set(name, value); else next.delete(name);
    return next;
  });
  const clearFilters = () => setParams({});
  const productsData = products.filter(item => (!category || item.category === category) && normalize(item.productName).includes(normalize(search)))
    .sort((a, b) => sort === "ascending" ? a.price - b.price : sort === "descending" ? b.price - a.price : 0);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return <Helmet title="Produtos">
    <CommonSection title="Produtos para o campo e para a vida" compact backgroundImage="/agro/hero-campo-centenario.png" backgroundPosition="center 42%" />
    <section className="catalog-page"><Container>
      <nav className="catalog-breadcrumb" aria-label="Navegação estrutural"><Link to="/home">Início</Link><span aria-hidden="true">/</span><span aria-current="page">Produtos</span></nav>
      <div className="catalog-toolbar">
        <h2>Encontre o que você precisa</h2>
        <div className="catalog-controls">
          <label htmlFor="catalog-category">Categoria<select id="catalog-category" value={category} onChange={event => updateParam("categoria", event.target.value)}><option value="">Todas as categorias</option>{categories.map(item => <option key={item.id} value={item.id}>{labels[item.id] || item.label}</option>)}</select></label>
          <label htmlFor="catalog-order">Ordenar por<select id="catalog-order" value={sort} onChange={event => updateParam("ordem", event.target.value)}><option value="">Ordenação padrão</option><option value="ascending">Menor preço</option><option value="descending">Maior preço</option></select></label>
        </div>
      </div>
      <div className="catalog-summary">
        <p role="status">{loading ? "Carregando produtos…" : error && !isDemo ? "Catálogo indisponível" : `${productsData.length} ${productsData.length === 1 ? "produto encontrado" : "produtos encontrados"}`}</p>
        {hasFilters && <div className="catalog-active-filters" aria-label="Filtros ativos">
          {category && <button type="button" className="catalog-chip" aria-label="Remover filtro de categoria" onClick={() => updateParam("categoria", "")}>{labels[category] || category}<i className="ri-close-line" aria-hidden="true" /></button>}
          {search && <button type="button" className="catalog-chip" aria-label="Remover filtro de busca" onClick={() => updateParam("busca", "")}>Busca: {search}<i className="ri-close-line" aria-hidden="true" /></button>}
          <button type="button" className="catalog-clear" onClick={clearFilters}>Limpar filtros</button>
        </div>}
      </div>
      {error && !isDemo ? <div className="catalog-empty" role="alert"><i className="ri-wifi-off-line" aria-hidden="true" /><h3>Não foi possível carregar os produtos</h3><p>{error}</p></div> : loading ? <div className="catalog-skeleton" aria-hidden="true">{[1, 2, 3, 4].map(item => <div key={item} />)}</div> : <Row className="g-3 g-lg-4 catalog-products">{productsData.length ? <ProductsList data={productsData} /> : <Col><div className="catalog-empty"><i className="ri-search-line" aria-hidden="true" /><h3>{hasFilters ? "Nenhum produto encontrado" : "Ainda não há produtos no catálogo"}</h3><p>{hasFilters ? "Experimente outro termo na busca ou remova os filtros selecionados." : "Entre em contato com a loja para consultar os produtos disponíveis."}</p>{hasFilters && <button type="button" className="buy_btn" onClick={clearFilters}>Ver todos os produtos</button>}</div></Col>}</Row>}
      <p className="catalog-disclaimer">{isDemo ? "Catálogo demonstrativo. Imagens ilustrativas. Consulte a loja para confirmar preços e disponibilidade." : "Consulte a loja para combinar pedidos, frete e pagamento. As imagens dos produtos de demonstração são ilustrativas."}</p>
    </Container></section>
  </Helmet>;
}
