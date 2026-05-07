export default function LibroList({ libros, onEditar, onEliminar }) {
  if (libros.length === 0) {
    return <p className="sin-registros">No hay libros registrados aún.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Título</th>
          <th>Autor</th>
          <th>Género</th>
          <th>Año</th>
          <th>Precio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {libros.map((libro) => (
          <tr key={libro.id}>
            <td className="td-titulo">{libro.titulo}</td>
            <td>{libro.autor}</td>
            <td>
              <span className="badge-genero">{libro.genero}</span>
            </td>
            <td>{libro.anio}</td>
            <td className="td-precio">${Number(libro.precio).toFixed(2)}</td>
            <td className="td-acciones">
              <button className="btn-editar" onClick={() => onEditar(libro)}>
                Editar
              </button>
              <button
                className="btn-eliminar"
                onClick={() => onEliminar(libro.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
