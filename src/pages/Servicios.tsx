import { useEffect, useState } from "react";
import { getServicios, addServicio, updateServicio, deleteServicio } from "../firebase/api";
import type { Servicio } from "../types";
import Modal from "../components/Modal";
import ServicioForm from "../components/ServicioForm";

const Servicios = () => {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [servicioActual, setServicioActual] = useState<Servicio | null>(null);

  const fetchServicios = async () => {
    try {
      setLoading(true);
      const data = await getServicios();
      setServicios(data);
    } catch (error) {
      console.error("Error al obtener los servicios:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const handleSave = async (servicioData: Omit<Servicio, 'id'>) => {
    try {
      if (servicioActual) {
        await updateServicio(servicioActual.id, servicioData);
      } else {
        await addServicio(servicioData);
      }
      closeModal();
      fetchServicios();
    } catch (error) {
      console.error("Error al guardar el servicio:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este servicio?")) {
      try {
        await deleteServicio(id);
        fetchServicios();
      } catch (error) {
        console.error("Error al eliminar el servicio:", error);
      }
    }
  };

  const openModalParaCrear = () => {
    setServicioActual(null);
    setIsModalOpen(true);
  };

  const openModalParaEditar = (servicio: Servicio) => {
    setServicioActual(servicio);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setServicioActual(null);
  };

  if (loading) {
    return <p>Cargando servicios...</p>;
  }

  return (
    <div>
      <h1>Gestión de Servicios</h1>
      <button onClick={openModalParaCrear} className="btn-agregar">+ Añadir Servicio</button>
      
      <table className="tabla-datos">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>UM</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {servicios.map((servicio) => (
            <tr key={servicio.id}>
              <td data-label="Código">{servicio.codigo}</td>
              <td data-label="Nombre">{servicio.nombre}</td>
              <td data-label="UM">{servicio.um}</td>
              <td data-label="Precio">{servicio.precio.toFixed(2)}</td>
              <td data-label="Acciones" className="acciones">
                <button onClick={() => openModalParaEditar(servicio)} className="btn-editar">Editar</button>
                <button onClick={() => handleDelete(servicio.id)} className="btn-eliminar">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={servicioActual ? "Editar Servicio" : "Añadir Nuevo Servicio"}
      >
        <ServicioForm
          onSave={handleSave}
          onCancel={closeModal}
          servicioInicial={servicioActual}
        />
      </Modal>
    </div>
  );
};

export default Servicios;