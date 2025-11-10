import React, { useState } from "react";
import InputField from "../atoms/InputField";
import Boton from "../atoms/Button";

const FormularioContacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contenido: "",
  });

  const [errores, setErrores] = useState({});

  const manejarCambio = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    // Verificar campos vacíos
    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    }
    if (!formData.correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio.";
    } else   if (!formData.correo.includes("@") || !formData.correo.endsWith(".com") ) {
      nuevosErrores.correo = "El correo debe tener un formato válido (ej: ejemplo@correo.com).";
    }
    if (!formData.contenido.trim()) {
      nuevosErrores.contenido = "El mensaje no puede estar vacío.";
    }

    setErrores(nuevosErrores);

    // Si no hay errores, retorna true
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    // Obtener contactos previos
    const contactosPrevios = JSON.parse(localStorage.getItem("contactos")) || [];
    const nuevoContacto = { ...formData, fecha: new Date().toLocaleString() };

    // Guardar en localStorage
    localStorage.setItem("contactos", JSON.stringify([...contactosPrevios, nuevoContacto]));

    alert("✅ Mensaje enviado correctamente.");

    // Limpiar campos
    setFormData({ nombre: "", correo: "", contenido: "" });
    setErrores({});
  };

  return (
    <form
      onSubmit={manejarEnvio}
      className="p-4 border rounded-4 shadow-sm bg-light"
    >
      <InputField
        label="Nombre"
        name="nombre"
        value={formData.nombre}
        onChange={manejarCambio}
        error={errores.nombre}
      />
      <InputField
        label="Correo electrónico"
        type="email"
        name="correo"
        value={formData.correo}
        onChange={manejarCambio}
        error={errores.correo}
      />
      <div className="mb-4">
        <label className="form-label fw-semibold">Contenido</label>
        <textarea
          name="contenido"
          value={formData.contenido}
          onChange={manejarCambio}
          className={`form-control form-control-lg rounded-3 shadow-sm ${
            errores.contenido ? "border-danger" : "border-primary"
          }`}
          placeholder="Escribe tu mensaje..."
          rows="4"
        />
        {errores.contenido && <small className="text-danger">{errores.contenido}</small>}
      </div>

      <Boton text="Enviar mensaje" color="warning" type="submit" />
    </form>
  );
};

export default FormularioContacto;
