import React from "react";
import FormularioContacto from "../molecules/ContactoForm";

const ContactoSection = () => {
  return (
    <section className="container my-5">
      <h2 className="text-center mb-3 fw-bold">Contáctanos</h2>
      <p className="text-center mb-4">
        Si tienes dudas, sugerencias o comentarios, ¡escríbenos!
      </p>
      <FormularioContacto />
    </section>
  );
};

export default ContactoSection;
