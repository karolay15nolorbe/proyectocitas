import { useState } from "react";
import "./Especialidades.css";

const especialidadesIniciales = [
  {
    id: 1,
    nombre: "Cardiología",
    descripcion: "Prevención, diagnóstico y tratamiento de enfermedades del corazón.",
    icono: "❤️",
  },
  {
    id: 2,
    nombre: "Pediatría",
    descripcion: "Atención médica para bebés, niños y adolescentes.",
    icono: "🧸",
  },
  {
    id: 3,
    nombre: "Dermatología",
    descripcion: "Cuidado y tratamiento de la piel, el cabello y las uñas.",
    icono: "🩺",
  },
  {
    id: 4,
    nombre: "Neurología",
    descripcion: "Diagnóstico y tratamiento del sistema nervioso.",
    icono: "🧠",
  },
  {
    id: 5,
    nombre: "Ginecología",
    descripcion: "Atención integral de la salud reproductiva de la mujer.",
    icono: "🌷",
  },
  {
    id: 6,
    nombre: "Oftalmología",
    descripcion: "Evaluación y tratamiento de la salud visual.",
    icono: "👁️",
  },
];

function Especialidades() {
  const [especialidades, setEspecialidades] = useState(especialidadesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [nombre, setNombre] = useState("");
  const [seleccionadaId, setSeleccionadaId] = useState(null);
  const [error, setError] = useState("");

  const especialidadSeleccionada = especialidades.find(
    (especialidad) => especialidad.id === seleccionadaId,
  );
  const resultados = especialidades.filter((especialidad) =>
    especialidad.nombre.toLocaleLowerCase().includes(busqueda.trim().toLocaleLowerCase()),
  );

  const agregarEspecialidad = (evento) => {
    evento.preventDefault();
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) {
      setError("Escribe el nombre de la especialidad.");
      return;
    }

    const yaExiste = especialidades.some(
      (especialidad) =>
        especialidad.nombre.toLocaleLowerCase() === nombreLimpio.toLocaleLowerCase(),
    );

    if (yaExiste) {
      setError("Esta especialidad ya está registrada.");
      return;
    }

    setEspecialidades((actuales) => [
      ...actuales,
      {
        id: Date.now(),
        nombre: nombreLimpio,
        descripcion: "Especialidad médica registrada.",
        icono: "🩺",
      },
    ]);
    setNombre("");
    setError("");
  };

  const eliminarEspecialidad = (id) => {
    setEspecialidades((actuales) =>
      actuales.filter((especialidad) => especialidad.id !== id),
    );
    setSeleccionadaId((actual) => (actual === id ? null : actual));
  };

  return (
    <section className="especialidades-page">
      <header className="especialidades-header">
        <div>
          <span>CATÁLOGO MÉDICO</span>
          <h2>Especialidades</h2>
          <p>Explora las áreas médicas disponibles y selecciona la que necesitas.</p>
        </div>
        <div className="contador" aria-label={`${especialidades.length} especialidades`}>
          <strong>{especialidades.length}</strong>
          <small>especialidades</small>
        </div>
      </header>

      <label className="buscador-especialidades">
        <span aria-hidden="true">🔎</span>
        <input
          type="search"
          placeholder="Buscar especialidad..."
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          aria-label="Buscar especialidad"
        />
      </label>

      {resultados.length > 0 ? (
        <div className="especialidades-grid">
          {resultados.map((especialidad) => (
            <article
              className={`especialidad-card${
                seleccionadaId === especialidad.id ? " seleccionada" : ""
              }`}
              key={especialidad.id}
            >
              <div className="icono-especialidad" aria-hidden="true">
                {especialidad.icono}
              </div>
              <h3>{especialidad.nombre}</h3>
              <p>{especialidad.descripcion}</p>
              <div className="card-footer">
                <button
                  type="button"
                  onClick={() =>
                    setSeleccionadaId((actual) =>
                      actual === especialidad.id ? null : especialidad.id,
                    )
                  }
                  aria-pressed={seleccionadaId === especialidad.id}
                >
                  {seleccionadaId === especialidad.id ? "Seleccionada" : "Seleccionar"}
                </button>
                <button
                  className="btn-eliminar"
                  type="button"
                  onClick={() => eliminarEspecialidad(especialidad.id)}
                  aria-label={`Eliminar ${especialidad.nombre}`}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="sin-resultados">
          <div aria-hidden="true">🔎</div>
          <h3>No hay resultados</h3>
          <p>Prueba con otro término de búsqueda.</p>
        </div>
      )}

      {especialidadSeleccionada && (
        <section className="especialidad-seleccionada" aria-live="polite">
          <div>
            <span>Especialidad seleccionada</span>
            <h3>{especialidadSeleccionada.nombre}</h3>
            <p>{especialidadSeleccionada.descripcion}</p>
          </div>
          <button type="button" onClick={() => setSeleccionadaId(null)}>
            Quitar selección
          </button>
        </section>
      )}

      <section className="agregar-especialidad">
        <h3>Agregar especialidad</h3>
        <p>Registra una nueva especialidad médica en el catálogo.</p>
        <form onSubmit={agregarEspecialidad}>
          <input
            type="text"
            placeholder="Nombre de la especialidad"
            value={nombre}
            onChange={(evento) => {
              setNombre(evento.target.value);
              setError("");
            }}
            aria-label="Nombre de la especialidad"
            aria-invalid={Boolean(error)}
          />
          <button type="submit">Agregar</button>
        </form>
        {error && <p role="alert">{error}</p>}
      </section>
    </section>
  );
}

export default Especialidades;
