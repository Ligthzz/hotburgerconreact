import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import PedidoForm from "../src/components/molecules/PedidoForm"; // Ajusta según tu estructura

// Mock para alert
window.alert = jasmine.createSpy("alert");

describe("Componente PedidoForm (Molecule)", () => {
  const carritoMock = [{ id: 1, title: "Producto 1", price: 1000 }];
  const totalMock = 1000;
  let onPedidoGuardadoMock;

  beforeEach(() => {
    onPedidoGuardadoMock = jasmine.createSpy("onPedidoGuardado");
    localStorage.clear();
  });

  it("debería renderizar los 6 campos del formulario y el botón", () => {
    render(
      <PedidoForm
        carrito={carritoMock}
        total={totalMock}
        onPedidoGuardado={onPedidoGuardadoMock}
      />
    );

    expect(screen.getByLabelText(/Nombre completo/i)).toBeTruthy();
    expect(screen.getByLabelText(/Correo electrónico/i)).toBeTruthy();
    expect(screen.getByLabelText(/Teléfono/i)).toBeTruthy();
    expect(screen.getByLabelText(/Calle y número/i)).toBeTruthy();
    expect(screen.getByLabelText(/Comuna/i)).toBeTruthy();
    expect(screen.getByLabelText(/Región/i)).toBeTruthy();
    expect(screen.getByText(/Confirmar pedido/i)).toBeTruthy();
  });

  it("no debería guardar el pedido si los campos están vacíos", () => {
    render(
      <PedidoForm
        carrito={carritoMock}
        total={totalMock}
        onPedidoGuardado={onPedidoGuardadoMock}
      />
    );

    act(() => {
      fireEvent.click(screen.getByText(/Confirmar pedido/i));
    });

    expect(localStorage.getItem("pedidos")).toBeNull();
    expect(onPedidoGuardadoMock).not.toHaveBeenCalled();
  });

  it("debería actualizar los valores de los inputs al cambiar", () => {
    render(
      <PedidoForm
        carrito={carritoMock}
        total={totalMock}
        onPedidoGuardado={onPedidoGuardadoMock}
      />
    );

    const nombreInput = screen.getByLabelText(/Nombre completo/i);
    const correoInput = screen.getByLabelText(/Correo electrónico/i);

    act(() => {
      fireEvent.change(nombreInput, { target: { value: "Juan Pérez" } });
      fireEvent.change(correoInput, { target: { value: "juan@mail.com" } });
    });

    expect(nombreInput.value).toBe("Juan Pérez");
    expect(correoInput.value).toBe("juan@mail.com");
  });

  it("debería guardar el pedido en localStorage y llamar al callback", () => {
    render(
      <PedidoForm
        carrito={carritoMock}
        total={totalMock}
        onPedidoGuardado={onPedidoGuardadoMock}
      />
    );

    act(() => {
      fireEvent.change(screen.getByLabelText(/Nombre completo/i), { target: { value: "Juan Pérez" } });
      fireEvent.change(screen.getByLabelText(/Correo electrónico/i), { target: { value: "juan@mail.com" } });
      fireEvent.change(screen.getByLabelText(/Teléfono/i), { target: { value: "123456789" } });
      fireEvent.change(screen.getByLabelText(/Calle y número/i), { target: { value: "Calle Falsa 123" } });
      fireEvent.change(screen.getByLabelText(/Comuna/i), { target: { value: "Santiago" } });
      fireEvent.change(screen.getByLabelText(/Región/i), { target: { value: "Metropolitana" } });

      fireEvent.click(screen.getByText(/Confirmar pedido/i));
    });

    const pedidos = JSON.parse(localStorage.getItem("pedidos"));
    expect(pedidos.length).toBe(1);
    expect(pedidos[0].nombre).toBe("Juan Pérez");
    expect(window.alert).toHaveBeenCalledWith("✅ Pedido enviado con éxito.");
    expect(onPedidoGuardadoMock).toHaveBeenCalled();
  });
});
