import React from "react";
import { useCart } from "../../context/CartContext";


const CartSummary = () => {
  const { cart, totalPrice, clearCart } = useCart();
  

  if (cart.length === 0) return null;


  return (
    <div
      style={{
        marginTop: "20px",
        padding: "10px",
        borderTop: "2px solid #000",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h4>Total: ${totalPrice}</h4>
      <div>
        <button onClick={clearCart} className="btn btn-outline-dark me-2">
          Vaciar carrito
        </button>
        <button
  className="btn btn-dark"
  style={{ 
    background: "linear-gradient(90deg, #0e0b08ff, #da680aff, #0c0c0cff)", 
    color: "white",
    border: "none"
  }}
  onClick={() => (window.location.href = "pedido-detalle")}>
          Comprar ahora
        </button>
      </div>
    </div>
  );
};

export default CartSummary;
