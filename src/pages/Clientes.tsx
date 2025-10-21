import { useEffect, useState } from "react";
import { getClientes, addCliente, updateCliente, deleteCliente } from "../firebase/api";
import type { Cliente } from "../types";
import Modal from "../components/Modal";
import ClienteForm from "../components/ClienteForm";

const Clientes = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Nuevo estado para guardar el cliente que estamos editando
  const [clienteActual, setClienteActual] = useState<Cliente | null>(null);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const data = await getClientes();
      setClientes(data);
    } catch (error) {
      console.error("Error al obtener los clientes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const handleSave = async (clienteData: Omit<Cliente, 'id'>) => {
    try {
      if (clienteActual) {
        // Si hay un cliente actual, estamos editando
        await updateCliente(clienteActual.id, clienteData);
      } else {
        // Si no, estamos creando
        await addCliente(clienteData);
      }
      closeModal();
      fetchClientes();
    } catch (error) {
      console.error("Error al guardar el cliente:", error);
    }
  };

  const handleDelete = async (id: string) => {
    // Pedimos confirmación antes de borrar
    if (window.confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      try {
        await deleteCliente(id);
        fetchClientes();
      } catch (error) {
        console.error("Error al eliminar el cliente:", error);
      }
    }
  };

  const openModalParaCrear = () => {
    setClienteActual(null); // Nos aseguramos de que no haya un cliente actual
    setIsModalOpen(true);
  };

  const openModalParaEditar = (cliente: Cliente) => {
    setClienteActual(cliente); // Guardamos el cliente a editar
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setClienteActual(null); // Limpiamos el cliente actual al cerrar
  };

  if (loading) {
    return <p>Cargando clientes...</p>;
  }

  return (
    <div>
      <h1>Gestión de Clientes</h1>
      <button onClick={openModalParaCrear} className="btn-agregar">+ Añadir Cliente</button>
      
      <table className="tabla-datos">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Nº Contrato</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
		  {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td data-label="Código">{cliente.codigo}</td>
              <td data-label="Nombre">{cliente.nombre}</td>
              <td data-label="Nº Contrato">{cliente.contrato}</td>
              <td data-label="Acciones" className="acciones">
                <button onClick={() => openModalParaEditar(cliente)} className="btn-editar">Editar</button>
                <button onClick={() => handleDelete(cliente.id)} className="btn-eliminar">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={clienteActual ? "Editar Cliente" : "Añadir Nuevo Cliente"}
      >
        <ClienteForm 
          onSave={handleSave}
          onCancel={closeModal}
          clienteInicial={clienteActual}
        />
      </Modal>
    </div>
  );
};

export default Clientes;