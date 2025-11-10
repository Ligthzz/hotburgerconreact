import React from "react";
import { useCart } from "../../context/CartContext";
import CartInfo from "../organisms/CartInfo";
import CartSummary from "../molecules/CarSummary";
import MainTemplate from "../templates/MainTemplate";

const CarritoPage = () => {
  const { cart } = useCart();

  return (
    <MainTemplate>
    <div className="container mt-4">
      <h1>Mi Carrito</h1>

      {cart.length === 0 ? (
        <p className="mt-3"> Tu carrito está vacío</p>
      ) : (
        <>
          <CartInfo />
          <CartSummary />
        </>
      )}
    </div>
    </MainTemplate>
  );
};

export default CarritoPage;
