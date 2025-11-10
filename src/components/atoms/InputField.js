import React from "react";

const InputField = ({ label, name, value, onChange, error }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="form-label fw-semibold">
        {label}
      </label>
      <input
        id={name} // importante para los tests
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={label}
        className={`form-control form-control-lg rounded-3 shadow-sm ${
          error ? "border-danger" : "border-primary"
        }`}
        style={{ transition: "0.3s" }}
      />
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};

export default InputField;
