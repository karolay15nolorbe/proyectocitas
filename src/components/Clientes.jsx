import { useState } from "react";

function Clientes() {

  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [telefono, setTelefono] = useState("");
  const [buscar, setBuscar] = useState("");

  function registrarCliente() {

    if (nombre === "" || dni === "" || telefono === "") {
      alert("Por favor complete todos los campos");
      return;
    }

    const nuevoCliente = {
      id: Date.now(),
      nombre: nombre,
      dni: dni,
      telefono: telefono
    };

    setClientes([...clientes, nuevoCliente]);

    setNombre("");
    setDni("");
    setTelefono("");

    alert("Cliente registrado correctamente");
  }

  function eliminarCliente(id) {
    const confirmar = confirm("¿Desea eliminar este cliente?");

    if (confirmar) {
      setClientes(clientes.filter(cliente => cliente.id !== id));
    }
  }

  const clientesFiltrados = clientes.filter(cliente =>
    cliente.nombre.toLowerCase().includes(buscar.toLowerCase()) ||
    cliente.dni.includes(buscar)
  );

  return (
    <div className="modulo">

      <h2>👤 Gestión de Clientes</h2>

      <div className="formulario">

        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="text"
          placeholder="DNI"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <button onClick={registrarCliente}>
          Registrar cliente
        </button>

      </div>

      <hr />

      <input
        type="text"
        placeholder="🔎 Buscar cliente..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      <table>

        <thead>
          <tr>
            <th>Nombre</th>
            <th>DNI</th>
            <th>Teléfono</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>

          {clientesFiltrados.map(cliente => (

            <tr key={cliente.id}>

              <td>{cliente.nombre}</td>
              <td>{cliente.dni}</td>
              <td>{cliente.telefono}</td>

              <td>
                <button
                  onClick={() => eliminarCliente(cliente.id)}
                >
                  Eliminar
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Clientes;
