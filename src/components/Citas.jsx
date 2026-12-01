import { useState } from "react";
import "./Citas.css";

const medicosDisponibles = [
  "Dr. Carlos Ramírez",
  "Dra. María Torres",
  "Dr. Luis Mendoza",
  "Dra. Andrea Flores",
];

const especialidadesDisponibles = [
  "Medicina General",
  "Pediatría",
  "Cardiología",
  "Dermatología",
  "Odontología",
  "Ginecología",
];

const horasDisponibles = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

function Citas({ clientes = [] }) {
  const [citas, setCitas] = useState([
    {
      id: 1,
      paciente: "Juan Pérez",
      medico: "Dr. Carlos Ramírez",
      especialidad: "Medicina General",
      fecha: "2026-11-05",
      hora: "09:00",
      estado: "Confirmada",
    },
    {
      id: 2,
      paciente: "María López",
      medico: "Dra. María Torres",
      especialidad: "Pediatría",
      fecha: "2026-11-06",
      hora: "10:30",
      estado: "Pendiente",
    },
  ]);
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [buscar, setBuscar] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("Todas");
  const [error, setError] = useState("");

  const citasFiltradas = citas.filter((cita) => {
    const texto = buscar.trim().toLocaleLowerCase();
    const coincideBusqueda = [
      cita.paciente,
      cita.medico,
      cita.especialidad,
    ].some((valor) => valor.toLocaleLowerCase().includes(texto));
    const coincideEstado =
      estadoFiltro === "Todas" || cita.estado === estadoFiltro;

    return coincideBusqueda && coincideEstado;
  });

  function registrarCita(evento) {
    evento.preventDefault();

    const pacienteLimpio = paciente.trim();
    if (!pacienteLimpio || !medico || !especialidad || !fecha || !hora) {
      setError("Completa todos los campos para registrar la cita.");
      return;
    }

    const horarioOcupado = citas.some(
      (cita) =>
        cita.medico === medico &&
        cita.fecha === fecha &&
        cita.hora === hora &&
        cita.estado !== "Cancelada",
    );

    if (horarioOcupado) {
      setError("El médico ya tiene una cita activa en ese horario.");
      return;
    }

    setCitas((actuales) => [
      ...actuales,
      {
        id: Date.now(),
        paciente: pacienteLimpio,
        medico,
        especialidad,
        fecha,
        hora,
        estado: "Pendiente",
      },
    ]);
    setPaciente("");
    setMedico("");
    setEspecialidad("");
    setFecha("");
    setHora("");
    setError("");
  }

  function cambiarEstadoCita(id, estado) {
    setCitas((actuales) =>
      actuales.map((cita) => (cita.id === id ? { ...cita, estado } : cita)),
    );
  }

  function eliminarCita(id) {
    setCitas((actuales) => actuales.filter((cita) => cita.id !== id));
  }

  return (
    <section className="citas-page">
      <header className="citas-header">
        <div>
          <span>📅 GESTIÓN DE CITAS</span>
          <h2>Agenda médica</h2>
          <p>Programa y administra las citas de tus pacientes.</p>
        </div>
        <div className="contador-citas" aria-label={`${citas.length} citas`}>
          <strong>{citas.length}</strong>
          <small>Citas</small>
        </div>
      </header>

      <section className="formulario-cita-page">
        <h3>➕ Registrar nueva cita</h3>
        <p>Complete los datos para programar una atención médica.</p>

        <form onSubmit={registrarCita}>
          <div className="campo">
            <label htmlFor="cita-paciente">👤 Paciente</label>
            {clientes.length > 0 ? (
              <select
                id="cita-paciente"
                value={paciente}
                onChange={(evento) => {
                  setPaciente(evento.target.value);
                  setError("");
                }}
              >
                <option value="">-- Seleccione paciente --</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.nombre}>
                    {cliente.nombre}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="cita-paciente"
                type="text"
                placeholder="Nombre del paciente"
                value={paciente}
                onChange={(evento) => {
                  setPaciente(evento.target.value);
                  setError("");
                }}
              />
            )}
          </div>

          <div className="campo">
            <label htmlFor="cita-medico">🩺 Médico</label>
            <select
              id="cita-medico"
              value={medico}
              onChange={(evento) => {
                setMedico(evento.target.value);
                setError("");
              }}
            >
              <option value="">-- Seleccione médico --</option>
              {medicosDisponibles.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="cita-especialidad">🏥 Especialidad</label>
            <select
              id="cita-especialidad"
              value={especialidad}
              onChange={(evento) => {
                setEspecialidad(evento.target.value);
                setError("");
              }}
            >
              <option value="">-- Seleccione especialidad --</option>
              {especialidadesDisponibles.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="cita-fecha">📅 Fecha</label>
            <input
              id="cita-fecha"
              type="date"
              value={fecha}
              onChange={(evento) => {
                setFecha(evento.target.value);
                setError("");
              }}
            />
          </div>

          <div className="campo">
            <label htmlFor="cita-hora">🕐 Hora</label>
            <select
              id="cita-hora"
              value={hora}
              onChange={(evento) => {
                setHora(evento.target.value);
                setError("");
              }}
            >
              <option value="">-- Seleccione hora --</option>
              {horasDisponibles.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-registrar">
            📅 Registrar cita
          </button>
        </form>
        {error && <p className="error-cita" role="alert">{error}</p>}
      </section>

      <div className="filtros-citas">
        <div className="buscador-citas">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            placeholder="Buscar paciente, médico o especialidad..."
            aria-label="Buscar cita"
            value={buscar}
            onChange={(evento) => setBuscar(evento.target.value)}
          />
        </div>
        <select
          aria-label="Filtrar citas por estado"
          value={estadoFiltro}
          onChange={(evento) => setEstadoFiltro(evento.target.value)}
        >
          <option value="Todas">Todas las citas</option>
          <option value="Pendiente">Pendientes</option>
          <option value="Confirmada">Confirmadas</option>
          <option value="Cancelada">Canceladas</option>
        </select>
      </div>

      <div className="lista-citas">
        {citasFiltradas.map((cita) => (
          <article className="cita-card" key={cita.id}>
            <div className="fecha-cita">
              <span aria-hidden="true">📅</span>
              <strong>{cita.fecha}</strong>
              <small>{cita.hora}</small>
            </div>

            <div className="datos-cita">
              <h3>{cita.paciente}</h3>
              <p>🩺 {cita.medico}</p>
              <p>🏥 {cita.especialidad}</p>
              <span className={`estado-cita ${cita.estado.toLowerCase()}`}>
                {cita.estado}
              </span>
            </div>

            <div className="acciones-cita">
              {cita.estado === "Pendiente" && (
                <button
                  type="button"
                  className="btn-confirmar"
                  onClick={() => cambiarEstadoCita(cita.id, "Confirmada")}
                >
                  Confirmar
                </button>
              )}
              {cita.estado !== "Cancelada" && (
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={() => cambiarEstadoCita(cita.id, "Cancelada")}
                >
                  Cancelar
                </button>
              )}
              <button
                type="button"
                className="btn-eliminar-cita"
                onClick={() => eliminarCita(cita.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}

        {citasFiltradas.length === 0 && (
          <div className="sin-citas">
            <span aria-hidden="true">📭</span>
            <h3>No hay citas para mostrar</h3>
            <p>Prueba cambiando la búsqueda o el filtro de estado.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Citas;
