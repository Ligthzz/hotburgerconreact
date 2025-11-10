// src/components/organisms/AdminUsuariosSection.jsx
import React, { useState } from "react";
import { useUser } from "../../context/UserContext";

const AdminUsuariosSection = () => {
  const { users, editUser, deleteUser } = useUser();
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "user" });

  const startEdit = (user) => {
    setEditingId(user.id);
    setFormData({ name: user.name, email: user.email, password: user.password, role: user.role });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editUser(editingId, formData);
    setEditingId(null);
  };

  return (
    <div className="container my-5">
      <h3 className="mb-4 text-center text-primary">Gestión de Usuarios</h3>
      {users.length === 0 ? (
        <p className="text-center text-muted">No hay usuarios registrados.</p>
      ) : (
        <div className="table-responsive shadow rounded-4 overflow-hidden">
          <table className="table mb-0">
            <thead className="bg-primary text-white">
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Contraseña</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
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
                  <td>
                    {editingId === u.id ? (
                      <input
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    ) : (
                      u.name
                    )}
                  </td>
                  <td>
                    {editingId === u.id ? (
                      <input
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    ) : (
                      u.email
                    )}
                  </td>
                  <td>
                    {editingId === u.id ? (
                      <select
                        className="form-select"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      >
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    ) : (
                      u.role
                    )}
                  </td>
                  <td>
                    {editingId === u.id ? (
                      <input
                        className="form-control"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      />
                    ) : (
                      u.password
                    )}
                  </td>
                  <td>
                    {editingId === u.id ? (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          style={{ transition: "all 0.2s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                          onClick={handleSubmit}
                        >
                          Guardar
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => setEditingId(null)}
                        >
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          style={{ transition: "all 0.2s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                          onClick={() => startEdit(u)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ transition: "all 0.2s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                          onClick={() => deleteUser(u.id)}
                        >
                          Eliminar
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminUsuariosSection;
