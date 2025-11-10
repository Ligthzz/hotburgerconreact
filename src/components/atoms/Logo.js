// src/components/atoms/Logo.jsx
import React from "react";

const Logo = ({
  src = "https://play-lh.googleusercontent.com/LDzF7SqTi-OKEF_O9xHLYuiZwm3a1wrAO1JJ1Al4GeJ6j4DFzDwHS9fx7KQLt8xK6tc",
  alt = "Logo Hotburguer",
  width = "60",
  height = "60",
  showName = true, // opcional, por si quieres mostrar el texto al lado
}) => {
  return (
    <a className="navbar-brand d-flex align-items-center" href="/">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="me-2"
      />
      {showName && (
        <span className="fw-bold fs-4 text-white">Hotburguer</span>
      )}
    </a>
  );
};

export default Logo;
