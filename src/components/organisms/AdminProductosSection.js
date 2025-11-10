// src/components/organisms/AdminProductosSection.jsx
import React, { useState } from "react";
import { useProducts } from "../../context/ProductContext";

const AdminProductosSection = () => {
  const { products, deleteProduct, editProduct, addProduct } = useProducts();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", price: "", category: "", image: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      editProduct(editing, form);
      setEditing(null);
    } else {
      addProduct(form);
    }
    setForm({ title: "", price: "", category: "", image: "" });
  };

  const startEdit = (product) => {
    setEditing(product.id);
    setForm({
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
    });
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 text-center text-primary fw-bold">Panel de Administración de Productos</h3>

      <form onSubmit={handleSubmit} className="mb-4 d-flex gap-2 flex-wrap justify-content-center">
        <input
          type="text"
          placeholder="Nombre"
          className="form-control"
          style={{ maxWidth: "200px" }}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          className="form-control"
          style={{ maxWidth: "120px" }}
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Categoría"
          className="form-control"
          style={{ maxWidth: "150px" }}
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="URL de imagen"
          className="form-control"
          style={{ maxWidth: "250px" }}
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <button type="submit" className="btn btn-dark">
          {editing ? "Guardar Cambios" : "Agregar Producto"}
        </button>
      </form>

      {products.length > 0 ? (
        <div className="table-responsive shadow rounded-4 overflow-hidden">
          <table className="table mb-0">
            <thead className="bg-gradient text-white">
              <tr>
                {["ID", "Nombre", "Precio", "Categoría", "Imagen", "Acciones"].map((col, i) => (
                  <th key={i} className="py-3 px-4">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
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
                  <td>{p.id}</td>
                  <td>{p.title}</td>
                  <td>${p.price}</td>
                  <td>{p.category}</td>
                  <td>
                    <img src={p.image} alt={p.title} width="60" className="rounded" />
                  </td>
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-warning"
                      style={{ transition: "all 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onClick={() => startEdit(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      style={{ transition: "all 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onClick={() => deleteProduct(p.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-muted">No hay productos registrados.</p>
      )}
    </div>
  );
};

export default AdminProductosSection;
