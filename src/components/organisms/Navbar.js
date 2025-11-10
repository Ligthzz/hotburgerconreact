// src/components/organisms/Navbar.jsx
import React from "react";
import Logo from "../atoms/Logo";
import NavLinks from "../molecules/NavLinks";
import { useCart } from "../../context/CartContext";
import { useUser } from "../../context/UserContext";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa"; // Icono de carrito

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout } = useUser();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black">
      <div className="container-fluid">
        <Logo />

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="menuNav">
          <NavLinks />
        </div>

        <div className="d-flex align-items-center">
          {/* Botón de carrito con ícono */}
          <Link to="/carrito" className="btn btn-warning position-relative me-3">
            <FaShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Usuario */}
          {user ? (
            <>
              <span className="text-white me-3">Hola, {user.name}</span>
              <button className="btn btn-outline-light" onClick={logout}>
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-light me-2">
                Iniciar sesión
              </Link>
              <Link to="/register" className="btn btn-outline-light">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
