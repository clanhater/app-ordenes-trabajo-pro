import { useEffect, useState } from 'react';
import { getOrdenesDeTrabajo } from '../firebase/api';
import type { OrdenDeTrabajo } from '../types';
import OrdenCard from '../components/OrdenCard';
import Modal from '../components/Modal'; // <-- Importar Modal
import OrdenDetalle from '../components/OrdenDetalle'; // <-- Importar nuestro nuevo componente

const VerOrdenes = () => {
  const [ordenes, setOrdenes] = useState<OrdenDeTrabajo[]>([]);
  const [loading, setLoading] = useState(true);
  // Estados para manejar el modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<OrdenDeTrabajo | null>(null);

  useEffect(() => {
    const fetchOrdenes = async () => {
      try {
        const data = await getOrdenesDeTrabajo();
        setOrdenes(data);
      } catch (error) {
        console.error("Error al obtener las órdenes de trabajo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrdenes();
  }, []);

  // Función para abrir el modal con la orden seleccionada
  const handleVerDetalles = (orden: OrdenDeTrabajo) => {
    setOrdenSeleccionada(orden);
    setIsModalOpen(true);
  };

  // Función para cerrar el modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setOrdenSeleccionada(null);
  };


  if (loading) {
    return <p>Cargando órdenes guardadas...</p>;
  }

  return (
    <div>
      <h1>Órdenes de Trabajo Guardadas</h1>

      {ordenes.length === 0 ? (
        <p>Aún no has guardado ninguna orden de trabajo.</p>
      ) : (
        <div className="ordenes-lista">
          {ordenes.map(orden => (
            // Pasamos la función handleVerDetalles al componente OrdenCard
            <OrdenCard key={orden.id} orden={orden} onVerDetalles={() => handleVerDetalles(orden)} />
          ))}
        </div>
      )}
      
      {/* El Modal que mostrará los detalles */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={`Detalles de Orden: ${ordenSeleccionada?.clienteCodigo}`}
      >
        {ordenSeleccionada && <OrdenDetalle orden={ordenSeleccionada} />}
      </Modal>

    </div>
  );
};

export default VerOrdenes;