// src/components/organisms/AdminContactSection.jsx
import React, { useState, useEffect } from "react";

const AdminContactSection = () => {
  const [contactos, setContactos] = useState([]);

  useEffect(() => {
    const datos = JSON.parse(localStorage.getItem("contactos")) || [];
    setContactos(datos);
  }, []);

  if (contactos.length === 0) {
    return <p className="text-center mt-4 text-muted">No hay mensajes de contacto.</p>;
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4 fw-bold text-center text-primary">Mensajes de Contacto</h2>
      <div className="table-responsive shadow rounded-4 overflow-hidden">
        <table className="table mb-0">
          <thead className="bg-gradient text-white">
            <tr>
              <th className="py-3 px-4">Nombre</th>
              <th className="py-3 px-4">Correo</th>
              <th className="py-3 px-4">Mensaje</th>
              <th className="py-3 px-4">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {contactos.map((c, index) => (
              <tr
                key={index}
                className="bg-white"
                style={{
                  transition: "all 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f8ff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#fff";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <td className="py-3 px-4">{c.nombre}</td>
                <td className="py-3 px-4">{c.correo}</td>
                <td className="py-3 px-4">{c.contenido}</td>
                <td className="py-3 px-4">{c.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminContactSection;
