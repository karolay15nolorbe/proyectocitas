import { useState } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import Clientes from "./components/Clientes";
import Medicos from "./components/Medicos";
import Citas from "./components/Citas";
import Especialidades from "./components/Especialidades";

function App() {
  const [modulo, setModulo] = useState("dashboard");

  const mostrarModulo = () => {
    switch (modulo) {
      case "clientes":
        return <Clientes />;

      case "medicos":
        return <Medicos />;

      case "citas":
        return <Citas />;

      case "especialidades":
        return <Especialidades />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">

      <header className="header">
        <h1>🏥 Sistema de Citas Médicas</h1>
      </header>

      <nav className="menu">

        <button onClick={() => setModulo("dashboard")}>
          🏠 Inicio
        </button>

        <button onClick={() => setModulo("clientes")}>
          👤 Clientes
        </button>

        <button onClick={() => setModulo("medicos")}>
          👨‍⚕️ Médicos
        </button>

        <button onClick={() => setModulo("especialidades")}>
          🩺 Especialidades
        </button>

        <button onClick={() => setModulo("citas")}>
          📅 Citas
        </button>

      </nav>

      <main className="contenido">
        {mostrarModulo()}
      </main>

    </div>
  );
}

export default App;