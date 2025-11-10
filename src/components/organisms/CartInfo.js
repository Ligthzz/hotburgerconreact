import React from "react";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";

const CartInfo = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { products } = useProducts();

  if (cart.length === 0) return <p>🛒 Tu carrito está vacío</p>;

  return (
    <div style={{ marginTop: "20px" }}>
      {cart.map((item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product) return null;

        return (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "10px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "0.5rem",
              transition: "all 0.3s",
            }}
          >
            <img src={product.image} alt={product.title} width={60} />
            <span>{product.title}</span>
            <span>${product.price}</span>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, e.target.value)}
              style={{ width: "60px" }}
            />
            <span>${product.price * item.quantity}</span>
            <button
              onClick={() => removeFromCart(item.id)}
              className="btn btn-danger btn-sm"
            >
              Eliminar
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default CartInfo;
