import React from "react";

const Button = ({ text, onClick, type = "button", className = "" }) => (
  <button
    type={type}
    onClick={onClick}
    className={`btn btn-gradient w-100 py-3 fw-bold ${className}`}
    style={{
      background: "linear-gradient(90deg, #0e0b08ff, #da680aff, #0c0c0cff)",
      color: "#fff",
      border: "none",
      borderRadius: "1rem",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
      transition: "all 0.3s ease",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "scale(1.05)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "scale(1)";
    }}
  >
    {text}
  </button>
);

export default Button;
