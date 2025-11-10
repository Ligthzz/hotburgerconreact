// src/organisms/AdminSidebar.jsx
import React from "react";
import { FaUsers, FaBoxOpen, FaClipboardList, FaEnvelope } from "react-icons/fa";

const AdminSidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const tabs = [
    { key: "usuarios", label: "Usuarios", icon: <FaUsers /> },
    { key: "productos", label: "Productos", icon: <FaBoxOpen /> },
    { key: "pedidos", label: "Pedidos", icon: <FaClipboardList /> },
    { key: "contactos", label: "Contactos", icon: <FaEnvelope /> },
  ];

  return (
    <div
      className="vh-100 p-3 d-flex flex-column justify-content-between"
      style={{
        width: "250px",
        background: "linear-gradient(180deg, #1f1f1f, #3c3c3c)",
        color: "#fff",
        boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
        borderRadius: "0 20px 20px 0",
      }}
    >
      <div>
        <h3 className="mb-5 text-center" style={{ fontFamily: "Arial Black" }}>
          Admin Panel
        </h3>

        <ul className="nav flex-column gap-2">
          {tabs.map((tab) => (
            <li key={tab.key}>
              <button
                className={`btn w-100 d-flex align-items-center gap-2 ${
                  activeTab === tab.key
                    ? "btn-warning"
                    : "btn-outline-light"
                }`}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  transition: "all 0.3s",
                  fontWeight: "600",
                  fontSize: "1rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                {tab.icon}
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button
        className="btn btn-danger w-100 mt-4"
        onClick={onLogout}
        style={{ fontWeight: "600", transition: "all 0.3s" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Cerrar sesión
      </button>
    </div>
  );
};

export default AdminSidebar;
