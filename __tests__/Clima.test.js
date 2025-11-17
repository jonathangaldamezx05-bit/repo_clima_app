import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";

// Simular fetch
global.fetch = jest.fn();

describe("Aplicación de Clima", () => {

  beforeEach(() => {
    fetch.mockClear();
  });

  test("muestra el clima después de búsqueda exitosa", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        main: { temp: 18, humidity: 40 },
        weather: [{ description: "cielo despejado" }],
      }),
    });

    render(<Home />);

    fireEvent.change(screen.getByTestId("input-ciudad"), {
      target: { value: "Madrid" },
    });

    fireEvent.click(screen.getByTestId("btn-buscar"));

    const info = await screen.findByTestId("info-clima");

    expect(info).toHaveTextContent("18 °C");
    expect(info).toHaveTextContent("40%");
    expect(info).toHaveTextContent("cielo despejado");
  });

  test("muestra error cuando la ciudad es inválida", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
    });

    render(<Home />);

    fireEvent.change(screen.getByTestId("input-ciudad"), {
      target: { value: "CiudadInexistente123" },
    });

    fireEvent.click(screen.getByTestId("btn-buscar"));

    const error = await screen.findByTestId("mensaje-error");

    expect(error).toHaveTextContent("Error: ciudad inválida");
  });

  test("input y botón funcionan", () => {
    render(<Home />);

    const input = screen.getByTestId("input-ciudad");
    const btn = screen.getByTestId("btn-buscar");

    fireEvent.change(input, { target: { value: "Lima" } });

    expect(input.value).toBe("Lima");
    expect(btn).toBeEnabled();
  });
});
