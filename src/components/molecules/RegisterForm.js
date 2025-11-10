import React, { useState } from "react";
import InputField from "../atoms/InputField";
import Button from "../atoms/Button";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const { register } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Nombre requerido";
    if (!form.email) errs.email = "Correo requerido";
    else if (!form.email.includes("@") || !form.email.endsWith(".com"))
      errs.email = "Correo inválido";
    if (!form.password) errs.password = "Contraseña requerida";
    else if (form.password.length < 6)
      errs.password = "Mínimo 6 caracteres";
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Las contraseñas no coinciden";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const successRegister = register(form);
      if (!successRegister) {
        setErrors({ email: "Este correo ya está registrado" });
        return;
      }
      setSuccess("🎉 Registro exitoso!");
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        address: "",
      });
      navigate("/");
    } else setSuccess("");
  };

  return (
    <form
      className="p-5 bg-white rounded-5 shadow-lg"
      style={{ minWidth: "350px", maxWidth: "500px", width: "100%" }}
      onSubmit={handleSubmit}
    >
      <h2 className="text-center fw-bold mb-4">Registro</h2>
      {success && <div className="alert alert-success">{success}</div>}

      <InputField
        label="Nombre completo"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <InputField
        label="Correo"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <InputField
        label="Contraseña"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
      />
      <InputField
        label="Confirmar contraseña"
        name="confirmPassword"
        type="password"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />
      <InputField
        label="Dirección (opcional)"
        name="address"
        value={form.address}
        onChange={handleChange}
      />

      <Button text="Registrarse" type="submit" className="w-100 mt-3" />
    </form>
  );
};

export default RegisterForm;
