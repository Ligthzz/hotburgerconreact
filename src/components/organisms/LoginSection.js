import React from "react";
import LoginForm from "../molecules/LoginForm";

const LoginSection = () => (
  <div
    className="d-flex justify-content-center align-items-center min-vh-100"
    style={{ background: "linear-gradient(135deg, #000000ff, #c47207ff, #080808ff)" }}
  >
    <LoginForm />
  </div>
);

export default LoginSection;
