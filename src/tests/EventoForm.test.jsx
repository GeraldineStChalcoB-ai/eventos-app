import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import EventoForm from "../components/EventoForm";

test("envía los datos con cupos como número", () => {
  const onGuardar = vi.fn();
  const { container } = render(
    <EventoForm eventoEditando={null} onGuardar={onGuardar} onCancelar={() => {}} />
  );

  fireEvent.change(screen.getByPlaceholderText("Título"), { target: { value: "Seminario IA" } });
  fireEvent.change(container.querySelector('input[name="fecha"]'), { target: { value: "2026-12-20" } });
  fireEvent.change(screen.getByPlaceholderText("Lugar"), { target: { value: "Aula 5" } });
  fireEvent.change(screen.getByPlaceholderText("Cupos"), { target: { value: "40" } });
  fireEvent.click(screen.getByText("Guardar"));

  expect(onGuardar).toHaveBeenCalledWith({
    titulo: "Seminario IA",
    tipo: "Conferencia",
    fecha: "2026-12-20",
    lugar: "Aula 5",
    cupos: 40,
  });
});

test("en modo edición muestra el botón Actualizar", () => {
  const evento = { titulo: "X", tipo: "Taller", fecha: "2026-12-18", lugar: "Lab", cupos: 10 };
  render(<EventoForm eventoEditando={evento} onGuardar={() => {}} onCancelar={() => {}} />);
  expect(screen.getByText("Actualizar")).toBeInTheDocument();
});