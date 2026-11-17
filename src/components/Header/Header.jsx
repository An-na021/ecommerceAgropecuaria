import React, { useRef, useEffect } from "react";

import { Link, NavLink, useNavigate } from "react-router-dom";
import "./header.css";

import { motion } from "framer-motion";


import userIcon from "../../assets/images/user-icon.png";

import { Container, Row } from "reactstrap";
import { useSelector } from "react-redux";
import useAuth from "../../custom-hooks/useAuth";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase.config";
import { toast } from "react-toastify";

const nav_links = [
  {
    path: "home",
    display: "Início"
  },
  {
    path: "about",
    display: "Sobre"
  },
  {
    path: "products",
    display: "Produtos"
  },
  {
    path: "cart",
    display: "Carrinho"
  },
]

const Header = () => {
  const headerRef = useRef(null);
  const totalQuantity = useSelector(state => state.cart.totalQuantity)
  const profileActionRef = useRef(null)

  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const logout = () => {
    signOut(auth).then(() => {
      toast.success("Desconectado")
      navigate("/home")
    }).catch(err => {
      toast.error(err.message)
    })
  }

  useEffect(() => {
    const onScroll = () => headerRef.current?.classList.toggle("sticky_header", window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuToggle = () => menuRef.current.classList.toggle("active_menu")

  const navigateToCart = () => {
    navigate("/cart")
  }

  const toggleProfileActions = () => profileActionRef.current.classList.toggle("show_profileActions")

  return (
    <header className="header" ref={headerRef}>
      <Container>
        <Row>
          <div className="nav_wrapper">
            <Link to="/home" className="logo" aria-label="Agropecuária Centenário — início">
              <img src="/agro/logo-agro-centenario.png" alt="Agro Centenário" />
            </Link>

            <div className="navigation" ref={menuRef} onClick={menuToggle}>
              <ul className="menu">
                {nav_links.map((item, index) => (
                  <li className="nav_item" key={index}>
                    <NavLink to={item.path} className={(navClass) =>
                      navClass.isActive ? "nav_active" : ""}>{item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nav_icons">
              <button type="button" className="cart_icon icon-button" aria-label={`Carrinho com ${totalQuantity} produtos`} onClick={navigateToCart}>
                <i className="ri-shopping-bag-line"></i>
                <span className="badge">{totalQuantity}</span>
              </button>

              <div className="profile">
                <motion.img
                  whileTap={{ scale: 1.2 }}
                  src={currentUser?.photoURL || userIcon}
                  alt={currentUser?.displayName ? `Perfil de ${currentUser.displayName}` : "Perfil do usuário"}
                  onError={(event) => {
                    if (event.currentTarget.getAttribute("src") !== userIcon) {
                      event.currentTarget.src = userIcon
                    }
                  }}
                  onClick={toggleProfileActions}
                />

                <div className="profile_actions" ref={profileActionRef} onClick={toggleProfileActions}>
                  {currentUser ? (<span className="d-flex align-items-center justify-content-center"
                    onClick={logout}>Sair</span>) :
                    (<div className="signin_signup">
                      <Link to="/login">Entrar</Link>
                      <Link to="/signup">Registrar</Link>
                    </div>)
                  }
                </div>
              </div>
              <div className="mobile_menu">
                <button type="button" className="icon-button" aria-label="Abrir menu" onClick={menuToggle}>
                  <i className="ri-menu-line"></i>
                </button>
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  )
}

export default Header
