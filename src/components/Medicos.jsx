import { useState } from "react";
import "./Medicos.css";

function Medicos() {

  const [medicos, setMedicos] = useState([
    {
      id: 1,
      nombre: "Dr. Carlos Ramírez",
      especialidad: "Medicina General",
      experiencia: "8 años",
      horario: "Lunes - Viernes",
      icono: "👨‍⚕️"
    },

    {
      id: 2,
      nombre: "Dra. María Torres",
      especialidad: "Pediatría",
      experiencia: "10 años",
      horario: "Lunes - Sábado",
      icono: "👩‍⚕️"
    },

    {
      id: 3,
      nombre: "Dr. Luis Mendoza",
      especialidad: "Cardiología",
      experiencia: "12 años",
      horario: "Martes - Viernes",
      icono: "👨‍⚕️"
    },

    {
      id: 4,
      nombre: "Dra. Andrea Flores",
      especialidad: "Dermatología",
      experiencia: "7 años",
      horario: "Lunes - Jueves",
      icono: "👩‍⚕️"
    }
  ]);

  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [seleccionado, setSeleccionado] = useState(null);

  const especialidades = [
    "Todos",
    "Medicina General",
    "Pediatría",
    "Cardiología",
    "Dermatología",
    "Odontología",
    "Ginecología"
  ];

  // FILTRAR MÉDICOS

  const medicosFiltrados = medicos.filter((medico) => {

    const coincideNombre =
      medico.nombre
        .toLowerCase()
        .includes(buscar.toLowerCase());

    const coincideEspecialidad =
      filtro === "Todos" ||
      medico.especialidad === filtro;

    return (
      coincideNombre &&
      coincideEspecialidad
    );
  });


  // SELECCIONAR MÉDICO

  function seleccionarMedico(medico) {
    setSeleccionado(medico);
  }


  // AGENDAR CITA

  function agendarCita() {

    if (!seleccionado) {
      alert("⚠️ Seleccione un médico primero.");
      return;
    }

    alert(
      `📅 CITA MÉDICA\n\n` +
      `Médico: ${seleccionado.nombre}\n` +
      `Especialidad: ${seleccionado.especialidad}\n` +
      `Horario: ${seleccionado.horario}\n\n` +
      `Ahora puede continuar con el registro de la cita.`
    );
  }


  // ELIMINAR MÉDICO

  function eliminarMedico(id) {

    const confirmar = window.confirm(
      "¿Desea eliminar este médico?"
    );

    if (confirmar) {

      setMedicos(
        medicos.filter(
          medico => medico.id !== id
        )
      );

      if (
        seleccionado &&
        seleccionado.id === id
      ) {
        setSeleccionado(null);
      }
    }
  }


  return (

    <div className="medicos-page">

      {/* ENCABEZADO */}

      <div className="medicos-header">

        <div>

          <span>
            🩺 NUESTRO EQUIPO MÉDICO
          </span>

          <h2>
            Conoce a nuestros médicos
          </h2>

          <p>
            Profesionales preparados para cuidar
            tu salud y la de tu familia.
          </p>

        </div>

        <div className="contador-medicos">

          <strong>
            {medicos.length}
          </strong>

          <small>
            Médicos
          </small>

        </div>

      </div>


      {/* BUSCADOR */}

      <div className="filtros-medicos">

        <div className="buscador-medico">

          🔎

          <input
            type="text"
            placeholder="Buscar médico..."
            value={buscar}
            onChange={(e) =>
              setBuscar(e.target.value)
            }
          />

        </div>


        <select
          value={filtro}
          onChange={(e) =>
            setFiltro(e.target.value)
          }
        >

          {especialidades.map(
            especialidad => (

              <option
                key={especialidad}
                value={especialidad}
              >
                {especialidad}
              </option>

            )
          )}

        </select>

      </div>


      {/* MÉDICOS */}

      <div className="medicos-grid">

        {medicosFiltrados.map(
          medico => (

            <div
              key={medico.id}

              className={
                seleccionado &&
                seleccionado.id === medico.id
                  ? "medico-card seleccionado"
                  : "medico-card"
              }

              onClick={() =>
                seleccionarMedico(medico)
              }
            >

              <div className="foto-medico">

                <span>
                  {medico.icono}
                </span>

              </div>


              <div className="info-medico">

                <h3>
                  {medico.nombre}
                </h3>

                <span className="especialidad-medico">
                  {medico.especialidad}
                </span>

                <p>
                  ⭐ {medico.experiencia}
                </p>

                <p>
                  🕐 {medico.horario}
                </p>

              </div>


              <div className="acciones-medico">

                <button
                  onClick={(e) => {

                    e.stopPropagation();

                    seleccionarMedico(
                      medico
                    );

                  }}
                >
                  Ver perfil
                </button>

                <button
                  className="eliminar-medico"
                  onClick={(e) => {

                    e.stopPropagation();

                    eliminarMedico(
                      medico.id
                    );

                  }}
                >
                  🗑️
                </button>

              </div>

            </div>

          )
        )}

      </div>


      {/* SIN RESULTADOS */}

      {medicosFiltrados.length === 0 && (

        <div className="sin-medicos">

          <div>
            🔍
          </div>

          <h3>
            No encontramos médicos
          </h3>

          <p>
            Prueba con otro nombre o especialidad.
          </p>

        </div>

      )}


      {/* MÉDICO SELECCIONADO */}

      {seleccionado && (

        <div className="medico-seleccionado">

          <div className="detalle-medico">

            <div className="avatar-grande">
              {seleccionado.icono}
            </div>

            <div>

              <span>
                MÉDICO SELECCIONADO
              </span>

              <h3>
                {seleccionado.nombre}
              </h3>

              <p>
                🩺 {seleccionado.especialidad}
              </p>

              <p>
                ⭐ {seleccionado.experiencia}
              </p>

              <p>
                🕐 {seleccionado.horario}
              </p>

            </div>

          </div>


          <button
            onClick={agendarCita}
          >
            📅 Agendar cita
          </button>

        </div>

      )}

    </div>
  );
}

export default Medicos;