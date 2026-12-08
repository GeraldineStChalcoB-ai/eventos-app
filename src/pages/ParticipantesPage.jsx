import { useEffect, useState } from "react";
import { getParticipantes, crearParticipante } from "../services/api";
import ParticipanteForm from "../components/ParticipanteForm";

function ParticipantesPage() {
  const [participantes, setParticipantes] = useState([]);
  const [error, setError] = useState("");

  const cargar = async () => {
    try {
      const respuesta = await getParticipantes();
      setParticipantes(respuesta.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("No fue posible obtener los participantes.");
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleGuardar = async (participante) => {
    try {
      await crearParticipante(participante);
      cargar();
    } catch (err) {
      console.error(err);
      setError("No fue posible registrar el participante.");
    }
  };

  return (
    <>
      <h2 className="mb-3">Participantes</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <ParticipanteForm onGuardar={handleGuardar} />
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
          </tr>
        </thead>
        <tbody>
          {participantes.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.correo}</td>
              <td>{p.rol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ParticipantesPage;