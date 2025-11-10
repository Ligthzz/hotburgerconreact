import React from "react";
import RegisterForm from "../molecules/RegisterForm";

const RegisterSection = () => (
  <div
    className="d-flex justify-content-center align-items-center min-vh-100"
    style={{ background: "linear-gradient(135deg, #000000ff, #c47207ff, #080808ff)" }}
  >
    <RegisterForm />
  </div>
);

export default RegisterSection;
