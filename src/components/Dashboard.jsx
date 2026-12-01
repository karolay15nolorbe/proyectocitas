import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [fecha, setFecha] = useState("");

  function agendarCita(e) {

    e.preventDefault();

    if (
      nombre === "" ||
      correo === "" ||
      telefono === "" ||
      especialidad === "" ||
      fecha === ""
    ) {
      alert("⚠️ Complete todos los campos");
      return;
    }

    alert(
      `✅ Cita registrada correctamente\n\n` +
      `Paciente: ${nombre}\n` +
      `Especialidad: ${especialidad}\n` +
      `Fecha: ${fecha}`
    );

    setNombre("");
    setCorreo("");
    setTelefono("");
    setEspecialidad("");
    setFecha("");
  }

  return (

    <div className="inicio">

      {/* BARRA SUPERIOR */}

      <div className="barra-superior">

        <div>
          📞 (01) 555-1234
        </div>

        <div>
          📍 Atención médica de calidad
        </div>

        <div className="redes">
          ● ● ●
        </div>

      </div>


      {/* MENÚ */}

      <nav className="menu-clinica">

        <div className="logo">

          <div className="logo-icon">
            🩺
          </div>

          <div>
            <h1>MEDICARE</h1>
            <span>Centro Médico</span>
          </div>

        </div>


        <div className="links">

          <button>Inicio</button>
          <button>Médicos</button>
          <button>Especialidades</button>
          <button>Nosotros</button>
          <button>Contacto</button>

        </div>

      </nav>


      {/* HERO */}

      <section className="hero">

        <div className="hero-overlay"></div>


        <div className="hero-contenido">

          {/* TEXTO */}

          <div className="informacion">

            <span className="etiqueta">
              🏥 CENTRO MÉDICO
            </span>

            <h2>
              Tu salud es nuestra
              <br />
              prioridad
            </h2>

            <p>
              Brindamos atención médica profesional,
              segura y de calidad para ti y tu familia.
            </p>

            <button className="btn-conocer">
              Conocer más →
            </button>

          </div>


          {/* FORMULARIO */}

          <div className="formulario-cita">

            <h2>
              REGÍSTRATE Y AGENDA UNA CITA
            </h2>

            <p>
              Completa tus datos y reserva tu atención.
            </p>


            <form onSubmit={agendarCita}>

              <label>
                Nombre completo
              </label>

              <input
                type="text"
                placeholder="Ej. Juan Pérez"
                value={nombre}
                onChange={(e) =>
                  setNombre(e.target.value)
                }
              />


              <label>
                Correo electrónico
              </label>

              <input
                type="email"
                placeholder="Ej. correo@gmail.com"
                value={correo}
                onChange={(e) =>
                  setCorreo(e.target.value)
                }
              />


              <div className="fila">

                <div>

                  <label>
                    Teléfono
                  </label>

                  <input
                    type="text"
                    placeholder="999 999 999"
                    value={telefono}
                    onChange={(e) =>
                      setTelefono(e.target.value)
                    }
                  />

                </div>


                <div>

                  <label>
                    Especialidad
                  </label>

                  <select
                    value={especialidad}
                    onChange={(e) =>
                      setEspecialidad(e.target.value)
                    }
                  >

                    <option value="">
                      -- Seleccione --
                    </option>

                    <option>
                      Medicina General
                    </option>

                    <option>
                      Pediatría
                    </option>

                    <option>
                      Cardiología
                    </option>

                    <option>
                      Dermatología
                    </option>

                    <option>
                      Odontología
                    </option>

                  </select>

                </div>

              </div>


              <label>
                Fecha de atención
              </label>

              <input
                type="date"
                value={fecha}
                onChange={(e) =>
                  setFecha(e.target.value)
                }
              />


              <button
                type="submit"
                className="btn-agendar"
              >
                📅 AGENDAR CITA
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* SERVICIOS */}

      <section className="servicios">

        <h2>
          Nuestros servicios
        </h2>

        <p>
          Atención especializada para cuidar tu salud.
        </p>

        <div className="servicios-grid">

          <div className="servicio">
            <div>🩺</div>
            <h3>Medicina General</h3>
            <p>
              Atención médica para toda la familia.
            </p>
          </div>

          <div className="servicio">
            <div>👶</div>
            <h3>Pediatría</h3>
            <p>
              Cuidado especializado para niños.
            </p>
          </div>

          <div className="servicio">
            <div>❤️</div>
            <h3>Cardiología</h3>
            <p>
              Prevención y cuidado cardiovascular.
            </p>
          </div>

          <div className="servicio">
            <div>🧴</div>
            <h3>Dermatología</h3>
            <p>
              Tratamiento y cuidado de la piel.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;