import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

//eventos
export const getEventos = () => api.get("/eventos");
export const getEvento = (id) => api.get(`/eventos/${id}`);
export const crearEvento = (evento) => api.post("/eventos", evento);
export const actualizarEvento = (id, evento) => api.put(`/eventos/${id}`, evento);
export const eliminarEvento = (id) => api.delete(`/eventos/${id}`);

//participantes
export const getParticipantes = () => api.get("/participantes");
export const crearParticipante = (participante) => api.post("/participantes", participante);

//inscripciones
export const getInscripciones = () => api.get("/inscripciones");
export const crearInscripcion = (inscripcion) => api.post("/inscripciones", inscripcion);