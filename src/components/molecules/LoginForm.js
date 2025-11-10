import React, { useState } from "react";
import InputField from "../atoms/InputField";
import Button from "../atoms/Button";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const { login } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    const success = login(form.email, form.password);
    if (!success) {
      setError("Correo o contraseña incorrectos");
      return;
    }

    // Redirige según rol
    if (form.email === "admin@admin.com") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <form
      className="p-5 bg-white rounded-5 shadow-lg"
      style={{ minWidth: "350px", maxWidth: "400px", width: "100%" }}
      onSubmit={handleSubmit}
    >
      <h2 className="text-center fw-bold mb-4">Iniciar Sesión</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <InputField
        label="Correo"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={error.includes("Correo") ? error : ""}
      />
      <InputField
        label="Contraseña"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        error={error.includes("contraseña") ? error : ""}
      />
      <Button text="Iniciar sesión" type="submit" className="w-100 mt-3" />
    </form>
  );
};

export default LoginForm;
