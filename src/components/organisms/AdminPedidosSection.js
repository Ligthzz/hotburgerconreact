// src/components/organisms/AdminPedidosSection.jsx
import React, { useState, useEffect } from "react";


const AdminPedidosSection = () => {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const pedidosGuardados = JSON.parse(localStorage.getItem("pedidos")) || [];
    setPedidos(pedidosGuardados);
  }, []);

  const handleDelete = (index) => {
    const nuevosPedidos = pedidos.filter((_, i) => i !== index);
    setPedidos(nuevosPedidos);
    localStorage.setItem("pedidos", JSON.stringify(nuevosPedidos));
  };

  const columns = [
    "Nombre",
    "Correo",
    "Teléfono",
    "Calle",
    "Comuna",
    "Región",
    "Total",
    "Fecha",
    "Acciones",
  ];

  const rows = pedidos.map((p, index) => [
    p.nombre,
    p.correo,
    p.telefono,
    p.calle,
    p.comuna,
    p.region,
    `$${p.total}`,
    p.fecha,
    <button
      className="btn btn-sm btn-outline-danger"
      style={{ transition: "all 0.2s" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onClick={() => handleDelete(index)}
    >
      Eliminar
    </button>,
  ]);

  return (
    <div className="container my-5">
      <h3 className="mb-4 text-center text-primary">Gestión de Pedidos</h3>
      {pedidos.length > 0 ? (
        <div className="table-responsive shadow rounded-4 overflow-hidden">
          <table className="table mb-0">
            <thead className="bg-gradient text-white">
              <tr>
                {columns.map((col, i) => (
                  <th key={i} className="py-3 px-4">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="bg-white"
                  style={{ transition: "all 0.2s", cursor: "pointer" }}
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
                  {row.map((cell, i) => (
                    <td key={i} className="py-3 px-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-muted">No hay pedidos registrados aún.</p>
      )}
    </div>
  );
};

export default AdminPedidosSection;
