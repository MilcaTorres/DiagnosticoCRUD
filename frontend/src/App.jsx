import { useState, useEffect, useCallback } from "react";
import LibroForm from "./components/LibroForm";
import LibroList from "./components/LibroList";
import {
  getLibros,
  createLibro,
  updateLibro,
  deleteLibro,
} from "./services/api";
import "./App.css";

export default function App() {
  const [libros, setLibros] = useState([]);
  const [libroEditando, setLibroEditando] = useState(null);
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });
  const [cargando, setCargando] = useState(true);

  const mostrarMensaje = (texto, tipo = "exito") => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: "", tipo: "" }), 3000);
  };

  const cargarLibros = useCallback(async () => {
    try {
      const { data } = await getLibros();
      setLibros(data);
    } catch {
      mostrarMensaje("Error al cargar los libros.", "error");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarLibros();
  }, [cargarLibros]);

  const handleGuardar = async (campos) => {
    try {
      if (libroEditando) {
        await updateLibro(libroEditando.id, campos);
        mostrarMensaje("Libro actualizado correctamente.");
      } else {
        await createLibro(campos);
        mostrarMensaje("Libro registrado correctamente.");
      }
      setLibroEditando(null);
      cargarLibros();
    } catch {
      mostrarMensaje("Error al guardar el libro.", "error");
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este libro?")) return;
    try {
      await deleteLibro(id);
      mostrarMensaje("Libro eliminado correctamente.");
      cargarLibros();
    } catch {
      mostrarMensaje("Error al eliminar el libro.", "error");
    }
  };

  return (
    <div className="contenedor">
      <h1>Gestión de Libros</h1>
      <p className="subtitulo">Administra tu colección de libros</p>

      {mensaje.texto && (
        <div className={`alerta ${mensaje.tipo}`}>{mensaje.texto}</div>
      )}

      <div className="layout">
        <div className="panel-form">
          <LibroForm
            libroEditando={libroEditando}
            onGuardar={handleGuardar}
            onCancelar={() => setLibroEditando(null)}
          />
        </div>

        <div className="panel-lista">
          <h2>
            Lista de Libros
            <span className="badge-total">{libros.length} registros</span>
          </h2>
          {cargando ? (
            <p>Cargando...</p>
          ) : (
            <LibroList
              libros={libros}
              onEditar={setLibroEditando}
              onEliminar={handleEliminar}
            />
          )}
        </div>
      </div>
    </div>
  );
}
