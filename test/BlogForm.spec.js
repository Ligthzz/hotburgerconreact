import React from "react";
import ReactDOM from "react-dom/client";
import { act } from "react-dom/test-utils";
import BlogForm from "../src/components/molecules/BlogForm";

describe("Componente BlogForm (con Jasmine + Karma)", () => {
  let container = null;

  beforeEach(() => {
    // Crear un contenedor DOM donde montar el componente
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    // Limpiar después de cada test
    document.body.removeChild(container);
    container = null;
  });

  it("debería renderizar el título y la descripción correctamente", () => {
    act(() => {
      const root = ReactDOM.createRoot(container);
      root.render(
        <BlogForm
          titulo="Caso de Éxito"
          descripcion="Este es un caso de éxito veterinario."
          imagen="test.jpg"
          link="#"
        />
      );
    });

    const titulo = container.querySelector("h3");
    const descripcion = container.querySelector("p");

    expect(titulo.textContent).toBe("Caso de Éxito");
    expect(descripcion.textContent).toContain("caso de éxito veterinario");
  });

  it("debería mostrar la imagen con el src y alt correctos", () => {
    act(() => {
      const root = ReactDOM.createRoot(container);
      root.render(
        <BlogForm
          titulo="Noticia"
          descripcion="Descripción corta"
          imagen="imagen.jpg"
        />
      );
    });

    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img.getAttribute("src")).toBe("imagen.jpg");
    expect(img.getAttribute("alt")).toBe("Noticia");
  });

  it("debería aplicar la clase 'flex-row-reverse' si invertido es true", () => {
    act(() => {
      const root = ReactDOM.createRoot(container);
      root.render(
        <BlogForm
          titulo="Noticia Invertida"
          descripcion="Texto"
          imagen="img.png"
          invertido={true}
        />
      );
    });

    const div = container.querySelector("#noticia");
    expect(div.classList.contains("flex-row-reverse")).toBeTrue();
  });

  it("no debería aplicar la clase 'flex-row-reverse' si invertido es false", () => {
    act(() => {
      const root = ReactDOM.createRoot(container);
      root.render(
        <BlogForm
          titulo="Normal"
          descripcion="Texto"
          imagen="img.png"
          invertido={false}
        />
      );
    });

    const div = container.querySelector("#noticia");
    expect(div.classList.contains("flex-row-reverse")).toBeFalse();
  });
});
