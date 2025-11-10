// src/pages/AdminPage.js
import React, { useState } from "react";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import AdminSideBar from "../organisms/AdminSideBar";

import AdminUsuariosSection from "../organisms/AdminUsuariosSection";
import AdminProductosSection from "../organisms/AdminProductosSection";
import AdminPedidosSection from "../organisms/AdminPedidosSection";
import AdminContactSection from "../organisms/AdminContactSection"; // <-- Importa aquí

const AdminPage = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("usuarios");

  if (!user || user.role !== "admin") {
    navigate("/login");
    return null;
  }

  return (
    <div className="d-flex">
      <AdminSideBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={logout}
      />

      <div className="flex-grow-1 p-4">
        {activeTab === "usuarios" && <AdminUsuariosSection />}
        {activeTab === "productos" && <AdminProductosSection />}
        {activeTab === "pedidos" && <AdminPedidosSection />}
        {activeTab === "contactos" && <AdminContactSection />} {/* <-- Sección Contactos */}
      </div>
    </div>
  );
};

export default AdminPage;

