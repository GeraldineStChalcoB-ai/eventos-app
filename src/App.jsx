import { Routes, Route, NavLink } from "react-router-dom";
import EventosPage from "./pages/EventosPage";
import ParticipantesPage from "./pages/ParticipantesPage";
import InscripcionesPage from "./pages/InscripcionesPage";

function App() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <span className="navbar-brand">Eventos Universitarios</span>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/">Eventos</NavLink>
          <NavLink className="nav-link" to="/participantes">Participantes</NavLink>
          <NavLink className="nav-link" to="/inscripciones">Inscripciones</NavLink>
        </div>
      </nav>
      <div className="container my-4">
        <Routes>
          <Route path="/" element={<EventosPage />} />
          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="/inscripciones" element={<InscripcionesPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;