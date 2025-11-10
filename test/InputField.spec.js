// test/InputField.spec.js
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import InputField from "../src/components/atoms/InputField";

describe("Componente InputField", () => {
  it("debería renderizar la etiqueta (label) correctamente", () => {
    render(<InputField label="Nombre" />);
    const label = screen.getByText("Nombre");
    expect(label).toBeTruthy();
  });

  it("debería mostrar borde rojo si hay error", () => {
    render(<InputField label="Email" error="Campo obligatorio" />);
    const input = screen.getByPlaceholderText("Email");
    expect(input.className).toContain("border-danger");
    const mensajeError = screen.getByText("Campo obligatorio");
    expect(mensajeError).toBeTruthy();
  });

  it("debería llamar a onChange al escribir", () => {
    const mockOnChange = jasmine.createSpy("onChange");
    render(<InputField label="Usuario" value="" onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText("Usuario");
    fireEvent.change(input, { target: { value: "Joaquin" } });
    expect(mockOnChange).toHaveBeenCalled();
  });
});
