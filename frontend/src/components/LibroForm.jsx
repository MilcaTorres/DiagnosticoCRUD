import { useState, useEffect } from 'react';

const camposIniciales = {
  titulo: '',
  autor: '',
  genero: '',
  anio: '',
  precio: '',
};

const generosValidos = ['Ficción', 'No ficción', 'Ciencia', 'Historia', 'Tecnología', 'Arte', 'Otro'];

export default function LibroForm({ libroEditando, onGuardar, onCancelar }) {
  const [campos, setCampos] = useState(camposIniciales);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (libroEditando) {
      setCampos(libroEditando);
    } else {
      setCampos(camposIniciales);
    }
    setErrores({});
  }, [libroEditando]);

  const validar = () => {
    const nuevosErrores = {};
    if (!campos.titulo.trim()) nuevosErrores.titulo = 'El título es obligatorio.';
    if (!campos.autor.trim()) nuevosErrores.autor = 'El autor es obligatorio.';
    if (!campos.genero) nuevosErrores.genero = 'Selecciona un género.';

    const anio = Number(campos.anio);
    if (!campos.anio) {
      nuevosErrores.anio = 'El año es obligatorio.';
    } else if (!Number.isInteger(anio) || anio < 1000 || anio > new Date().getFullYear()) {
      nuevosErrores.anio = `El año debe ser entre 1000 y ${new Date().getFullYear()}.`;
    }

    const precio = Number(campos.precio);
    if (!campos.precio) {
      nuevosErrores.precio = 'El precio es obligatorio.';
    } else if (isNaN(precio) || precio < 0) {
      nuevosErrores.precio = 'El precio debe ser un número positivo.';
    }

    return nuevosErrores;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampos((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    onGuardar({
      ...campos,
      anio: Number(campos.anio),
      precio: Number(campos.precio),
    });
    setCampos(camposIniciales);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{libroEditando ? 'Editar Libro' : 'Registrar Libro'}</h2>

      <div className="campo">
        <label>Título</label>
        <input
          name="titulo"
          value={campos.titulo}
          onChange={handleChange}
          maxLength={200}
          placeholder="Ej. El principito"
        />
        {errores.titulo && <span className="error">{errores.titulo}</span>}
      </div>

      <div className="campo">
        <label>Autor</label>
        <input
          name="autor"
          value={campos.autor}
          onChange={handleChange}
          maxLength={100}
          placeholder="Ej. Antoine de Saint-Exupéry"
        />
        {errores.autor && <span className="error">{errores.autor}</span>}
      </div>

      <div className="campo">
        <label>Género</label>
        <select name="genero" value={campos.genero} onChange={handleChange}>
          <option value="">-- Selecciona --</option>
          {generosValidos.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        {errores.genero && <span className="error">{errores.genero}</span>}
      </div>

      <div className="campo">
        <label>Año</label>
        <input
          name="anio"
          type="number"
          value={campos.anio}
          onChange={handleChange}
          placeholder="Ej. 1943"
        />
        {errores.anio && <span className="error">{errores.anio}</span>}
      </div>

      <div className="campo">
        <label>Precio ($)</label>
        <input
          name="precio"
          type="number"
          step="0.01"
          value={campos.precio}
          onChange={handleChange}
          placeholder="Ej. 199.90"
        />
        {errores.precio && <span className="error">{errores.precio}</span>}
      </div>

      <div className="botones-form">
        <button type="submit" className="btn-guardar">
          {libroEditando ? 'Actualizar' : 'Registrar'}
        </button>
        {libroEditando && (
          <button type="button" className="btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}