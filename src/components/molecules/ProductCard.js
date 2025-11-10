import React, { useState } from "react";
import Button from "../atoms/Button";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ id, title, price, image, theme = "light" }) => {
  const { addToCart } = useCart();
  const [showAlert, setShowAlert] = useState(false);

  const handleAddToCart = () => {
    addToCart({ id, title, price, image });
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 1200); // alerta dura 1.2 segundos
  };

  return (
    <div
      className={`card h-100 shadow-lg border-0 ${
        theme === "dark" ? "bg-dark text-white" : "bg-white text-dark"
      }`}
      style={{
        borderRadius: "1rem",
        overflow: "hidden",
        transition: "transform 0.3s ease",
        margin: "10px", // espacio entre cards
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={image}
        className="card-img-top"
        alt={title}
        style={{ height: "230px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <h5 className="card-title fw-bold">{title}</h5>
        <p className="card-text mb-2">${price}</p>
        <Button
          text="Agregar al carrito"
          className={`btn ${
            theme === "dark" ? "btn-warning text-dark" : "btn-dark text-light"
          } fw-bold`}
          onClick={handleAddToCart}
        />

        {/* Alerta rápida sobre la card */}
        {showAlert && (
          <div
            className="mt-2 p-2 rounded"
            style={{
              backgroundColor: "#28a745",
              color: "#fff",
              fontWeight: "bold",
              opacity: showAlert ? 1 : 0,
              transition: "opacity 0.3s",
            }}
          >
            Producto agregado
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
