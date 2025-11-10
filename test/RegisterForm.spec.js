// test/RegisterForm.spec.js
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RegisterForm from "../src/components/molecules/RegisterForm";
import { UserProvider } from "../src/context/UserContext";
import { MemoryRouter } from "react-router-dom";

describe("RegisterForm - Karma + Jasmine", function() {
  function renderForm() {
    return render(
      <UserProvider>
        <MemoryRouter>
          <RegisterForm />
        </MemoryRouter>
      </UserProvider>
    );
  }

  it("renderiza todos los campos y botón", function() {
    renderForm();

    expect(screen.getByLabelText(/Nombre completo/i)).toBeTruthy();
    expect(screen.getByLabelText(/Correo/i)).toBeTruthy();
    expect(screen.getByLabelText(/^Contraseña$/i)).toBeTruthy();
    expect(screen.getByLabelText(/Confirmar contraseña/i)).toBeTruthy();
    expect(screen.getByLabelText(/Dirección \(opcional\)/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Registrarse/i })).toBeTruthy();
  });

  it("permite escribir en los inputs", function() {
    renderForm();

    const nombreInput = screen.getByLabelText(/Nombre completo/i);
    fireEvent.change(nombreInput, { target: { value: "Juan Pérez" } });
    expect(nombreInput.value).toBe("Juan Pérez");

    const passwordInput = screen.getByLabelText(/^Contraseña$/i);
    fireEvent.change(passwordInput, { target: { value: "123456" } });
    expect(passwordInput.value).toBe("123456");
  });

  it("muestra errores si los campos obligatorios están vacíos al enviar", function() {
    renderForm();
    const submitBtn = screen.getByRole("button", { name: /Registrarse/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Nombre requerido/i)).toBeTruthy();
    expect(screen.getByText(/Correo requerido/i)).toBeTruthy();
    expect(screen.getByText(/Contraseña requerida/i)).toBeTruthy();
  });

  it("muestra error si las contraseñas no coinciden", function() {
    renderForm();

    fireEvent.change(screen.getByLabelText(/^Contraseña$/i), { target: { value: "123456" } });
    fireEvent.change(screen.getByLabelText(/Confirmar contraseña/i), { target: { value: "654321" } });

    fireEvent.click(screen.getByRole("button", { name: /Registrarse/i }));

    expect(screen.getByText(/Las contraseñas no coinciden/i)).toBeTruthy();
  });
});
