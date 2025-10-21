import type { OrdenDeTrabajo } from '../types';

interface OrdenCardProps {
  orden: OrdenDeTrabajo;
  onVerDetalles: () => void; // <-- Nueva prop
}

const OrdenCard = ({ orden, onVerDetalles }: OrdenCardProps) => {
  return (
    <div className="orden-card">
      <div className="orden-card-header">
        <h3>{orden.clienteNombre}</h3>
        <span>{new Date(orden.fechaCreacion).toLocaleDateString('es-ES')}</span>
      </div>
      <div className="orden-card-body">
        <p><strong>Código Cliente:</strong> {orden.clienteCodigo}</p>
        <p><strong>Contrato:</strong> {orden.contrato}</p>
        <p><strong>Motivo:</strong> {orden.motivo.substring(0, 100)}...</p>
      </div>
      <div className="orden-card-footer">
        <strong>Total: ${orden.totalImporte.toFixed(2)}</strong>
        {/* El botón ahora tiene una función asignada */}
        <button onClick={onVerDetalles} className="btn-ver-detalles">Ver Detalles</button>
      </div>
    </div>
  );
};

export default OrdenCard;