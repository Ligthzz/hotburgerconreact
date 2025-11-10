import React from "react";
import Input from "../atoms/Input";

const FormField = ({ label, type, value, onChange, placeholder, error }) => {
  return (
    <div>
      <Input
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <small className="text-danger">{error}</small>}
    </div>
  );
};

export default FormField;
