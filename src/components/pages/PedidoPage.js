import React from "react";
import MainTemplate from "../templates/MainTemplate";

import PedidoSection from "../organisms/PedidoSection";

const PedidoDetallePage = () => {
  return (
    <MainTemplate>
      <section className="container my-5">
        <h1 className="text-center mb-4 fw-bold">Detalle del Pedido</h1>
        <p className="text-center text-muted mb-4">
          Completa tus datos para finalizar tu compra 
        </p>
        <PedidoSection />
      </section>
    </MainTemplate>
  );
};

export default PedidoDetallePage;
