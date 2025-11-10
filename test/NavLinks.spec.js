import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import NavLinks from "../src/components/molecules/NavLinks";

describe("Componente NavLinks (con Jasmine + Karma)", () => {
  let container, root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    document.body.removeChild(container);
    container = null;
  });

  it("debería renderizar los enlaces de navegación correctamente", () => {
    act(() => {
      root.render(<NavLinks />);
    });

    const links = container.querySelectorAll("a");
    expect(links.length).toBe(5);
  });

  it("debería contener el enlace 'Productos'", () => {
    act(() => {
      root.render(<NavLinks />);
    });

    const productosLink = Array.from(container.querySelectorAll("a")).find(
      (a) => a.textContent === "Productos"
    );

    expect(productosLink).toBeDefined();
    expect(productosLink.getAttribute("href")).toBe("/productos");
  });

  it("debería contener el enlace 'Contacto' con clase nav-link", () => {
    act(() => {
      root.render(<NavLinks />);
    });

    const contacto = Array.from(container.querySelectorAll("a")).find(
      (a) => a.textContent === "Contacto"
    );

    expect(contacto).toBeDefined();
    expect(contacto.classList.contains("nav-link")).toBeTrue();
  });
});
