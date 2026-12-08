import { useState } from "react";

const vacio = { nombre: "", correo: "", rol: "Estudiante" };

function ParticipanteForm({ onGuardar }) {
  const [datos, setDatos] = useState(vacio);

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(datos);
    setDatos(vacio);
  };

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit}>
      <h5>Registrar participante</h5>
      <div className="row g-2">
        <div className="col-md-4">
          <input className="form-control" name="nombre" placeholder="Nombre completo"
            value={datos.nombre} onChange={handleChange} required />
        </div>
        <div className="col-md-4">
          <input type="email" className="form-control" name="correo" placeholder="Correo"
            value={datos.correo} onChange={handleChange} required />
        </div>
        <div className="col-md-4">
          <select className="form-select" name="rol"
            value={datos.rol} onChange={handleChange}>
            <option>Estudiante</option>
            <option>Docente</option>
          </select>
        </div>
      </div>
      <div className="mt-3">
        <button type="submit" className="btn btn-primary">Guardar</button>
      </div>
    </form>
  );
}

export default ParticipanteForm;