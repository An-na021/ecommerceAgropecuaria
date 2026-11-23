import React from "react";
import { motion } from "framer-motion";
import "../../styles/product-card.css";
import { Col } from "reactstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { cartActions } from "../../redux/slices/cartSlice";
import { categoryLabel } from "../../assets/data/products";
import { productImage } from "../../assets/data/productImages";
const ProductCard = ({ item }) => {
  const dispatch = useDispatch();
  const addToCart = () => { if (item.available === false) return; dispatch(cartActions.addItem({id: item.id, productName: item.productName, price: item.price, imgUrl: productImage(item.imgUrl)})); toast.success("Produto adicionado ao carrinho"); };
  return <Col lg="3" md="4" sm="6" xs="6"><article className="product_item">
    <Link className="product_img" to={`/shop/${item.id}`}><img src={productImage(item.imgUrl)} alt={item.productName} loading="lazy" /></Link>
    <div className="product_info"><span>{({ petshop: "Rações e nutrição", jardinagem: "Jardinagem", equipamentos: "Ferramentas", veterinaria: "Saúde animal", insumos: "Sementes e cultivo" })[item.category] || categoryLabel(item.category)}</span><h3><Link to={`/shop/${item.id}`}>{item.productName}</Link></h3>{item.available === false && <p className="catalog-note">Indisponível</p>}</div>
    <div className="product_card-bottom"><span className="price">{item.price.toLocaleString('pt-BR', {style:'currency',currency:'BRL'})}</span><motion.button type="button" className="add-cart" disabled={item.available === false} aria-label={item.available === false ? `${item.productName} indisponível` : `Adicionar ${item.productName} ao carrinho`} whileTap={{scale:.95}} onClick={addToCart}><i className="ri-add-line" /></motion.button></div>
  </article></Col>;
};
export default ProductCard;
