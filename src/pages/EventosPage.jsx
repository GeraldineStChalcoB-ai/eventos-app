import { useEffect, useState } from "react";
import {
  getEventos, crearEvento, actualizarEvento, eliminarEvento,
} from "../services/api";
import BuscadorEventos from "../components/BuscadorEventos";
import EventoLista from "../components/EventoLista";
import EventoForm from "../components/EventoForm";

function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [eventoEditando, setEventoEditando] = useState(null);

  const cargarEventos = async () => {
    try {
      const respuesta = await getEventos();
      setEventos(respuesta.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("No fue posible obtener los eventos.");
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const handleGuardar = async (evento) => {
    try {
      if (eventoEditando) {
        await actualizarEvento(eventoEditando.id, evento);
        setEventoEditando(null);
      } else {
        await crearEvento(evento);
      }
      cargarEventos();
    } catch (err) {
      console.error(err);
      setError("No fue posible guardar el evento.");
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Eliminar este evento?")) return;
    try {
      await eliminarEvento(id);
      cargarEventos();
    } catch (err) {
      console.error(err);
      setError("No fue posible eliminar el evento.");
    }
  };

  const eventosFiltrados = eventos.filter((e) =>
    e.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <h2 className="mb-3">Eventos</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <EventoForm
        eventoEditando={eventoEditando}
        onGuardar={handleGuardar}
        onCancelar={() => setEventoEditando(null)}
      />
      <BuscadorEventos busqueda={busqueda} onCambio={setBusqueda} />
      <EventoLista
        eventos={eventosFiltrados}
        onEliminar={handleEliminar}
        onEditar={setEventoEditando}
      />
    </>
  );
}

export default EventosPage;