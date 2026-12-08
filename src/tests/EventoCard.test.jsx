import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import EventoCard from "../components/EventoCard";

const evento = {
  id: "2",
  titulo: "Taller de React",
  tipo: "Taller",
  fecha: "2026-12-18",
  lugar: "Laboratorio 3",
  cupos: 30,
};

test("muestra los datos del evento", () => {
  render(<EventoCard evento={evento} onEliminar={() => {}} onEditar={() => {}} />);
  expect(screen.getByText("Taller de React")).toBeInTheDocument();
  expect(screen.getByText(/Laboratorio 3/)).toBeInTheDocument();
  expect(screen.getByText(/30/)).toBeInTheDocument();
});

test("al pulsar Eliminar llama a onEliminar con el id", async () => {
  const onEliminar = vi.fn();
  render(<EventoCard evento={evento} onEliminar={onEliminar} onEditar={() => {}} />);
  await userEvent.click(screen.getByText("Eliminar"));
  expect(onEliminar).toHaveBeenCalledWith("2");
});

test("al pulsar Editar llama a onEditar con el evento", async () => {
  const onEditar = vi.fn();
  render(<EventoCard evento={evento} onEliminar={() => {}} onEditar={onEditar} />);
  await userEvent.click(screen.getByText("Editar"));
  expect(onEditar).toHaveBeenCalledWith(evento);
});