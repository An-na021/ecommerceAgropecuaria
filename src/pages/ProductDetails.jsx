import React, { useState, useRef, useEffect } from "react";

import { Container, Row, Col } from "reactstrap";
import { Link, useParams } from "react-router-dom";
import { categoryLabel } from "../assets/data/products";
import { productImage } from "../assets/data/productImages";
import useCatalog from "../custom-hooks/useCatalog";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import { motion } from "framer-motion";
import "../styles/product-details.css";
import ProductsList from "../components/UI/ProductsList";
import { useDispatch } from "react-redux";
import { cartActions } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { products, loading, error, isDemo } = useCatalog();
  const [tab, setTab] = useState("desc")
  const reviewUser = useRef("")
  const reviewMsg = useRef("")
  const dispatch = useDispatch()

  const [rating, setRating] = useState(null)
  const { id } = useParams()
  const product = products.find(item => item.id === id)

  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  if (loading) return <Container className="py-5"><p role="status">Carregando produto…</p></Container>;
  if (error && !isDemo) return <Container className="py-5"><p role="alert">{error}</p></Container>;
  if (!product) return <Helmet title="Produto não encontrado"><CommonSection title="Produto não encontrado" /><Container className="py-5"><Link to="/products">Voltar ao catálogo</Link></Container></Helmet>;

  const { imgUrl: originalImage, productName, price, avgRating, reviews, description, shortDesc, category } = product;
  const imgUrl = productImage(originalImage);

  const relatedProducts = products.filter((item) => item.category === category)

  const submitHandler = (e) => {
    e.preventDefault()

    const reviewUserName = reviewUser.current.value;
    const reviewUserMsg = reviewMsg.current.value;

    const reviewObj = {
      userName: reviewUserName,
      text: reviewUserMsg,
      rating,
    }

    console.log(reviewObj);
    toast.success("Avaliação enviada")
  }


  const addToCart = () => {
    if (product.available === false) return;
    dispatch(cartActions.addItem({
      id,
      imgUrl,
      productName,
      price,
    }))

    toast.success("Produto adicionado com sucesso")
  }

  return (
    <Helmet title={productName}>
      <CommonSection title={productName} />

      <section className="pt-0">
        <Container>
          <Row>
            <Col lg="6">
              <img src={imgUrl} alt={productName} />
            </Col>

            <Col lg="6">
              <div className="product_details">
                <h2>{productName}</h2>
                {reviews.length > 0 && <div className="product_rating d-flex align-items-center gap-5 mb-3">
                  <div>
                    <span>
                      <i className="ri-star-s-fill"></i>
                    </span>
                    <span>
                      <i className="ri-star-s-fill"></i>
                    </span>
                    <span>
                      <i className="ri-star-s-fill"></i>
                    </span>
                    <span>
                      <i className="ri-star-s-fill"></i>
                    </span>
                    <span>
                      <i className="ri-star-half-s-fill"></i>
                    </span>
                  </div>
                  <p>(<span>{avgRating}</span> avaliações)</p>
                </div>}

                <div className="d-flex flex-wrap align-items-center gap-3">
                  <span className="product_price">{price.toLocaleString('pt-BR', {style:'currency',currency:'BRL'})}</span>
                  <span>Categoria: {categoryLabel(category)}</span>
                </div>
                <p className="mt-3">{shortDesc}</p><p className="catalog-note">{isDemo ? "Imagem ilustrativa e preço de demonstração. Confirme a disponibilidade com a loja." : product.available === false ? "Produto indisponível no momento." : "Produto disponível. Consulte a loja para combinar seu pedido."}</p>

                <motion.button
                  whileTap={{ scale: 1.2 }}
                  className="buy_btn"
                  disabled={product.available === false}
                  onClick={addToCart}>{product.available === false ? "Indisponível" : "Adicionar ao Carrinho"}</motion.button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12">
              <div className="tab_wrapper d-flex align-items-center gap-5">
                <h6 className={`${tab === "desc" ? "active_tab" : ""}`}
                  onClick={() => setTab('desc')}>Descrição</h6>
                <h6 className={`${tab === "rev" ? "active_tab" : ""}`}
                  onClick={() => setTab('rev')}>Avaliações ({reviews.length})</h6>
              </div>

              {tab === "desc" ? (<div className="tab_content mt-5">
                <p>{description}</p>
              </div>) : (<div className="product_review mt-5">
                <div className="rewiew_wrapper">
                  <ul>
                    {reviews.length === 0 && <li>Ainda não há avaliações para este produto.</li>}
                    {reviews?.map((item, index) => (
                      <li key={index} className="mb-4">
                        <h6>Renata Pardim</h6>
                        <span>{item.rating} (avaliação)</span>
                        <p>{item.text}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="review_form">
                    <h4>Deixe sua experiência</h4>
                    <form action="" onSubmit={submitHandler}>
                      <div className="form_group">
                        <input type="text" placeholder="Seu nome" ref={reviewUser} required />
                      </div>
                      <div className="form_group d-flex align-items-center gap-5 rating_group">
                        <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(1)}>
                          1<i className="ri-star-s-fill"></i>
                        </motion.span>
                        <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(2)}>
                          2<i className="ri-star-s-fill"></i>
                        </motion.span>
                        <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(3)}>
                          3<i className="ri-star-s-fill"></i>
                        </motion.span>
                        <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(4)}>
                          4<i className="ri-star-s-fill"></i>
                        </motion.span>
                        <motion.span whileTap={{ scale: 1.2 }} onClick={() => setRating(5)}>
                          5<i className="ri-star-s-fill"></i>
                        </motion.span>
                      </div>
                      <div className="form_group">
                        <textarea rows={4} type="text" placeholder="Sua experiência com o produto" ref={reviewMsg} required />
                      </div>

                      <motion.button whileTap={{ scale: 1.2 }} type="submit" className="buy_btn">Enviar avaliação</motion.button>
                    </form>
                  </div>
                </div>
              </div>)}
            </Col>

            <Col lg="12" className="mt-5">
              <h2 className="related_title">Você pode gostar também</h2>
            </Col>

            <ProductsList data={relatedProducts} />
          </Row>
        </Container>
      </section>
    </Helmet>
  )
}

export default ProductDetails
