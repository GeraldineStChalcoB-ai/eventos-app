import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import EventosPage from "../pages/EventosPage";
import { getEventos, eliminarEvento } from "../services/api";

vi.mock("../services/api", () => ({
  getEventos: vi.fn(),
  crearEvento: vi.fn(),
  actualizarEvento: vi.fn(),
  eliminarEvento: vi.fn(),
}));

const eventosDemo = [
  { id: "1", titulo: "Conferencia de IA", tipo: "Conferencia", fecha: "2026-12-15", lugar: "Auditorio", cupos: 100 },
  { id: "2", titulo: "Taller de React", tipo: "Taller", fecha: "2026-12-18", lugar: "Laboratorio 3", cupos: 30 },
];

beforeEach(() => {
  vi.clearAllMocks();
  getEventos.mockResolvedValue({ data: eventosDemo });
  eliminarEvento.mockResolvedValue({});
});

test("muestra los eventos que devuelve la API", async () => {
  render(<EventosPage />);
  expect(await screen.findByText("Conferencia de IA")).toBeInTheDocument();
  expect(screen.getByText("Taller de React")).toBeInTheDocument();
});

test("el buscador filtra por título", async () => {
  render(<EventosPage />);
  await screen.findByText("Taller de React");
  await userEvent.type(screen.getByPlaceholderText(/buscar evento/i), "taller");
  expect(screen.queryByText("Conferencia de IA")).not.toBeInTheDocument();
  expect(screen.getByText("Taller de React")).toBeInTheDocument();
});

test("elimina un evento tras confirmar", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(true);
  render(<EventosPage />);
  await screen.findByText("Taller de React");
  await userEvent.click(screen.getAllByText("Eliminar")[0]);
  await waitFor(() => expect(eliminarEvento).toHaveBeenCalledWith("1"));
});

test("muestra un error si la API falla", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  getEventos.mockRejectedValue(new Error("falla"));
  render(<EventosPage />);
  expect(await screen.findByText(/no fue posible obtener/i)).toBeInTheDocument();
});