import { useEffect, useState } from "react";
import {
  getEventos, getParticipantes, getInscripciones, crearInscripcion,
} from "../services/api";

function InscripcionesPage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [eventoId, setEventoId] = useState("");
  const [participanteId, setParticipanteId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [busquedaInscrito, setBusquedaInscrito] = useState("");

  const cargar = async () => {
    try {
      const [ev, pa, ins] = await Promise.all([
        getEventos(), getParticipantes(), getInscripciones(),
      ]);
      setEventos(ev.data);
      setParticipantes(pa.data);
      setInscripciones(ins.data);
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: "danger", texto: "No fue posible cargar los datos." });
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const inscritosDelEvento = inscripciones
    .filter((i) => i.eventoId === eventoId)
    .map((i) => participantes.find((p) => p.id === i.participanteId))
    .filter(Boolean);

  const inscritosFiltrados = inscritosDelEvento.filter(
  (p) =>
    p.nombre.toLowerCase().includes(busquedaInscrito.toLowerCase()) ||
    p.correo.toLowerCase().includes(busquedaInscrito.toLowerCase())
);

  const handleInscribir = async (e) => {
    e.preventDefault();
    const evento = eventos.find((ev) => ev.id === eventoId);

    if (inscritosDelEvento.some((p) => p.id === participanteId)) {
      setMensaje({ tipo: "warning", texto: "El participante ya está inscrito en este evento." });
      return;
    }
    if (inscritosDelEvento.length >= evento.cupos) {
      setMensaje({ tipo: "warning", texto: "El evento no tiene cupos disponibles." });
      return;
    }

    try {
      await crearInscripcion({ eventoId, participanteId });
      setMensaje({ tipo: "success", texto: "Inscripción registrada." });
      setParticipanteId("");
      cargar();
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: "danger", texto: "No fue posible inscribir al participante." });
    }
  };

  return (
    <>
      <h2 className="mb-3">Inscripciones</h2>
      {mensaje && <div className={`alert alert-${mensaje.tipo}`}>{mensaje.texto}</div>}

      <form className="card card-body mb-4" onSubmit={handleInscribir}>
        <div className="row g-2">
          <div className="col-md-5">
            <select className="form-select" value={eventoId}
              onChange={(e) => setEventoId(e.target.value)} required>
              <option value="">Selecciona un evento</option>
              {eventos.map((ev) => (
                <option key={ev.id} value={ev.id}>{ev.titulo}</option>
              ))}
            </select>
          </div>
          <div className="col-md-5">
            <select className="form-select" value={participanteId}
              onChange={(e) => setParticipanteId(e.target.value)} required>
              <option value="">Selecciona un participante</option>
              {participantes.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">Inscribir</button>
          </div>
        </div>
      </form>

      {eventoId && (
        <>
          <h5>Inscritos ({inscritosDelEvento.length})</h5>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Buscar inscrito por nombre o correo..."
            value={busquedaInscrito}
            onChange={(e) => setBusquedaInscrito(e.target.value)}
          />
          {inscritosFiltrados.length === 0 ? (
            <p className="text-muted">No se encontraron inscritos.</p>
          ) : (
            <ul className="list-group">
              {inscritosFiltrados.map((p) => (
                <li key={p.id} className="list-group-item">
                  {p.nombre} - {p.correo} ({p.rol})
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}

export default InscripcionesPage;