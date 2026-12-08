import EventoCard from "./EventoCard";

function EventoLista({ eventos, onEliminar, onEditar }) {
  if (eventos.length === 0) {
    return <p className="text-muted">No se encontraron eventos.</p>;
  }

  return (
    <div className="row">
      {eventos.map((evento) => (
        <EventoCard key={evento.id} evento={evento} onEliminar={onEliminar} onEditar={onEditar} />
      ))}
    </div>
  );
}

export default EventoLista;