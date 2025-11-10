import React, { useState } from "react";
import InputField from "../atoms/InputField";
import Boton from "../atoms/Button";

const PedidoForm = ({ carrito, total, onPedidoGuardado }) => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    calle: "",
    comuna: "",
    region: "",
  });

  const [errores, setErrores] = useState({});

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!form.correo.trim()) nuevosErrores.correo = "El correo es obligatorio.";
    else if (!form.correo.includes("@") || !form.correo.endsWith(".com"))
      nuevosErrores.correo = "Formato inválido (ej: ejemplo@correo.com).";
    if (!form.telefono.trim()) nuevosErrores.telefono = "El teléfono es obligatorio.";
    if (!form.calle.trim()) nuevosErrores.calle = "La dirección es obligatoria.";
    if (!form.comuna.trim()) nuevosErrores.comuna = "La comuna es obligatoria.";
    if (!form.region.trim()) nuevosErrores.region = "La región es obligatoria.";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const nuevoPedido = {
      ...form,
      carrito,
      total,
      fecha: new Date().toLocaleString(),
    };

    const pedidosPrevios = JSON.parse(localStorage.getItem("pedidos")) || [];
    pedidosPrevios.push(nuevoPedido);
    localStorage.setItem("pedidos", JSON.stringify(pedidosPrevios));

    alert("✅ Pedido enviado con éxito.");
    if (onPedidoGuardado) onPedidoGuardado();

    // Limpiar formulario
    setForm({
      nombre: "",
      correo: "",
      telefono: "",
      calle: "",
      comuna: "",
      region: "",
    });
    setErrores({});
  };

  return (
    <form onSubmit={manejarEnvio} className="mt-5 border rounded-4 p-4 shadow-sm bg-light">
      <h4 className="text-center fw-bold mb-4">📋 Datos del Pedido</h4>

      <InputField
        label="Nombre completo"
        name="nombre"
        value={form.nombre}
        onChange={manejarCambio}
        error={errores.nombre}
      />
      <InputField
        label="Correo electrónico"
        name="correo"
        value={form.correo}
        onChange={manejarCambio}
        error={errores.correo}
      />
      <InputField
        label="Teléfono"
        name="telefono"
        value={form.telefono}
        onChange={manejarCambio}
        error={errores.telefono}
      />
      <InputField
        label="Calle y número"
        name="calle"
        value={form.calle}
        onChange={manejarCambio}
        error={errores.calle}
      />
      <InputField
        label="Comuna"
        name="comuna"
        value={form.comuna}
        onChange={manejarCambio}
        error={errores.comuna}
      />
      <InputField
        label="Región"
        name="region"
        value={form.region}
        onChange={manejarCambio}
        error={errores.region}
      />

      <div className="text-center mt-4">
        <Boton text="Confirmar pedido" color="success" type="submit" />
      </div>
    </form>
  );
};

export default PedidoForm;
