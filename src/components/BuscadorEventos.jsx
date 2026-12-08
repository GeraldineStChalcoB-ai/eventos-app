function BuscadorEventos({ busqueda, onCambio }) {
  return (
    <input
      type="text"
      className="form-control mb-3"
      placeholder="Buscar evento por título..."
      value={busqueda}
      onChange={(e) => onCambio(e.target.value)}
    />
  );
}

export default BuscadorEventos;