import type { OrdenDeTrabajo, Servicio } from '../types';
import { useState, useEffect } from 'react';
import { getServicios } from '../firebase/api'; // Necesitaremos esto para obtener los detalles de los servicios
import './Preview.css'; // Reutilizamos los estilos

interface OrdenDetalleProps {
  orden: OrdenDeTrabajo;
}

// Creamos un tipo para el servicio "enriquecido" con la cantidad
type ServicioConCantidad = Servicio & { cantidad: number };

const OrdenDetalle = ({ orden }: OrdenDetalleProps) => {
  const [serviciosDetallados, setServiciosDetallados] = useState<ServicioConCantidad[]>([]);
  const [loading, setLoading] = useState(true);

  // Al cargar el componente, buscamos los detalles completos de cada servicio guardado en la orden
  useEffect(() => {
    const fetchServiciosInfo = async () => {
      try {
        const todosLosServicios = await getServicios();
        const serviciosEnriquecidos = orden.servicios.map(servicioGuardado => {
          const infoCompleta = todosLosServicios.find(s => s.id === servicioGuardado.servicioId);
          return { ...infoCompleta!, cantidad: servicioGuardado.cantidad };
        });
        setServiciosDetallados(serviciosEnriquecidos);
      } catch (error) {
        console.error("Error al obtener detalles de servicios:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServiciosInfo();
  }, [orden]);


  if (loading) {
    return <p>Cargando detalles...</p>;
  }

  return (
    <div className="preview-container">
      <div className="preview-seccion">
        <h3>Datos Generales</h3>
        <p><strong>Fecha de Creación:</strong> {new Date(orden.fechaCreacion).toLocaleString('es-ES')}</p>
        <p><strong>Cliente:</strong> {orden.clienteCodigo} / {orden.clienteNombre}</p>
        <p><strong>Contrato:</strong> {orden.contrato}</p>
        <p><strong>Vendedor:</strong> {orden.vendedorNombre}</p>
        <p><strong>Técnico:</strong> {orden.tecnicoNombre} (Nº {orden.tecnicoNumero})</p>
      </div>
      
      <div className="preview-seccion">
        <h3>Reporte Diario de Labor</h3>
        <table className="tabla-preview">
          <thead><tr><th>Fecha</th><th>Horas</th></tr></thead>
          <tbody>
            {orden.reporteDiario.map((item, index) => (
              <tr key={index}><td>{new Date(item.fecha).toLocaleDateString('es-ES')}</td><td>{item.horas}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="preview-seccion">
        <h3>Detalles del Servicio</h3>
        <p><strong>Motivo:</strong> {orden.motivo || 'N/A'}</p>
        <p><strong>Descripción:</strong> {orden.descripcion || 'N/A'}</p>
      </div>

      <div className="preview-seccion">
        <h3>Servicios Realizados y Costos</h3>
        <table className="tabla-preview">
           <thead>
             <tr><th>Código</th><th>Descripción</th><th>UM</th><th>Cantidad</th><th>Precio</th><th>Importe</th></tr>
           </thead>
           <tbody>
             {serviciosDetallados.map(servicio => (
               <tr key={servicio.id}>
                 <td>{servicio.codigo}</td>
                 <td>{servicio.nombre}</td>
                 <td>{servicio.um}</td>
                 <td>{servicio.cantidad}</td>
                 <td>${servicio.precio.toFixed(2)}</td>
                 <td>${(servicio.precio * servicio.cantidad).toFixed(2)}</td>
               </tr>
             ))}
           </tbody>
           <tfoot>
             <tr>
               <td colSpan={5} style={{textAlign: 'right'}}><strong>TOTAL:</strong></td>
               <td style={{fontWeight: 'bold'}}>${orden.totalImporte.toFixed(2)}</td>
             </tr>
           </tfoot>
        </table>
      </div>
    </div>
  );
};

export default OrdenDetalle;