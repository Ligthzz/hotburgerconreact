import React, { useState } from "react";
import CartInfo from "./CartInfo";
import PedidoForm from "../molecules/PedidoForm";
import Boton from "../atoms/Button";
import { useCart } from "../../context/CartContext";

const PedidoSection = () => {
  const { cart, clearCart } = useCart();
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const manejarPedidoGuardado = () => {
    clearCart();
    setMostrarFormulario(false);
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold text-center mb-4">🛒 Detalle del Pedido</h2>

      {cart.length === 0 ? (
        <p className="text-center">Tu carrito está vacío.</p>
      ) : (
        <>
          <CartInfo />

          <div className="text-end mt-3">
            <h4>Total: ${total}</h4>
          </div>

          {!mostrarFormulario ? (
            <div className="text-center mt-4">
              <Boton
                text="Pedir ahora"
                color="warning"
                onClick={() => setMostrarFormulario(true)}
              />
            </div>
          ) : (
            <PedidoForm
              carrito={cart}
              total={total}
              onPedidoGuardado={manejarPedidoGuardado}
            />
          )}
        </>
      )}
    </div>
  );
};

export default PedidoSection;
