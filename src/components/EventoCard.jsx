function EventoCard({ evento, onEliminar, onEditar }) {
  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card h-100">
        <div className="card-body">
          <span className="badge bg-primary mb-2">{evento.tipo}</span>
          <h5 className="card-title">{evento.titulo}</h5>
          <p className="card-text mb-1">Fecha: {evento.fecha}</p>
          <p className="card-text mb-1">Lugar: {evento.lugar}</p>
          <p className="card-text">Cupos: {evento.cupos}</p>
        </div>
        <div className="card-footer">
          <button className="btn btn-warning btn-sm me-2"
            onClick={() => onEditar(evento)}>
            Editar
          </button>
          <button className="btn btn-danger btn-sm"
            onClick={() => onEliminar(evento.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventoCard;