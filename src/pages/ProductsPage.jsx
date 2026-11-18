import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CommonSection from "../components/UI/CommonSection";
import Helmet from "../components/Helmet/Helmet";
import { Container, Row, Col } from "reactstrap";
import "../styles/productsPage.css";
import { categories } from "../assets/data/products";
import useCatalog from "../custom-hooks/useCatalog";
import ProductsList from "../components/UI/ProductsList";
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const ProductsPage = () => {
  const { products, loading, error, isDemo } = useCatalog();
  const [params, setParams] = useSearchParams();
  const category = params.get("categoria") || "";
  const search = params.get("busca") || "";
  const setSearch = value => setParams(previous => {
    const next = new URLSearchParams(previous);
    if (value) next.set("busca", value); else next.delete("busca");
    return next;
  }, { replace: true });
  const [sort, setSort] = useState("");
  const productsData = products.filter(item => (!category || item.category === category) && normalize(item.productName).includes(normalize(search))).sort((a, b) => sort === "ascending" ? a.price - b.price : sort === "descending" ? b.price - a.price : 0);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <Helmet title="Produtos"><CommonSection title="Produtos para o campo e para a vida" /><section><Container>
    <Row className="g-3 align-items-center">
      <Col lg="4" md="6"><div className="filter_widget"><select aria-label="Filtrar por categoria" value={category} onChange={e => { const next = new URLSearchParams(params); if (e.target.value) next.set("categoria", e.target.value); else next.delete("categoria"); setParams(next); }}><option value="">Todas as categorias</option>{categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div></Col>
      <Col lg="3" md="6"><div className="filter_widget"><select aria-label="Ordenar por preço" value={sort} onChange={e => setSort(e.target.value)}><option value="">Ordenação padrão</option><option value="ascending">Menor preço</option><option value="descending">Maior preço</option></select></div></Col>
      <Col lg="5"><div className="search_box"><input aria-label="Buscar produtos" value={search} placeholder="Busque ração, sementes, ferramentas..." onChange={e => setSearch(e.target.value)} /><i className="ri-search-line" /></div></Col>
    </Row><p className="catalog-note">{isDemo ? "Catálogo demonstrativo. Preços e disponibilidade devem ser confirmados com a loja." : "Consulte a loja para combinar pedidos, frete e pagamento."}</p>
  </Container></section><section className="pt-0"><Container>{loading ? <p role="status">Carregando produtos…</p> : error && !isDemo ? <p role="alert">{error}</p> : <><p className="mb-4" role="status">{productsData.length} produto(s) encontrado(s)</p><Row className="g-4">{productsData.length ? <ProductsList data={productsData} /> : <Col><h2 className="fs-4">Nenhum produto encontrado.</h2><p>Tente outro termo ou selecione todas as categorias.</p></Col>}</Row></>}</Container></section></Helmet>;
};
export default ProductsPage;
