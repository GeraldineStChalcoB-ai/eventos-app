import { useEffect, useState } from "react";

const vacio = { titulo: "", tipo: "Conferencia", fecha: "", lugar: "", cupos: "" };

function EventoForm({ eventoEditando, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(vacio);

  useEffect(() => {
    setDatos(eventoEditando || vacio);
  }, [eventoEditando]);

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({ ...datos, cupos: Number(datos.cupos) });
    setDatos(vacio);
  };

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit}>
      <h5>{eventoEditando ? "Editar evento" : "Registrar evento"}</h5>
      <div className="row g-2">
        <div className="col-md-6">
          <input className="form-control" name="titulo" placeholder="Título"
            value={datos.titulo} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <select className="form-select" name="tipo"
            value={datos.tipo} onChange={handleChange}>
            <option>Conferencia</option>
            <option>Taller</option>
            <option>Seminario</option>
          </select>
        </div>
        <div className="col-md-4">
          <input type="date" className="form-control" name="fecha"
            value={datos.fecha} onChange={handleChange} required />
        </div>
        <div className="col-md-4">
          <input className="form-control" name="lugar" placeholder="Lugar"
            value={datos.lugar} onChange={handleChange} required />
        </div>
        <div className="col-md-4">
          <input type="number" min="1" className="form-control" name="cupos"
            placeholder="Cupos" value={datos.cupos} onChange={handleChange} required />
        </div>
      </div>
      <div className="mt-3">
        <button type="submit" className="btn btn-primary me-2">
          {eventoEditando ? "Actualizar" : "Guardar"}
        </button>
        {eventoEditando && (
          <button type="button" className="btn btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default EventoForm;