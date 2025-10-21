import type { OrdenDeTrabajo } from "../types";
import './Preview.css'; // Crearemos este archivo

interface OrdenPreviewProps {
  orden: OrdenDeTrabajo | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const OrdenPreview = ({ orden, onConfirm, onCancel }: OrdenPreviewProps) => {
  if (!orden) return null;

  return (
    <div className="preview-container">
      <div className="preview-seccion">
        <p><strong>Fecha:</strong> {new Date(orden.fechaCreacion).toLocaleDateString('es-ES')}</p>
        <p><strong>Cliente:</strong> {orden.clienteCodigo} / {orden.clienteNombre}</p>
        <p><strong>Contrato:</strong> {orden.contrato}</p>
      </div>
      <div className="preview-seccion">
        <h3>Reporte Diario</h3>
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
        <p><strong>Motivo:</strong> {orden.motivo || 'N/A'}</p>
        <p><strong>Descripción:</strong> {orden.descripcion || 'N/A'}</p>
      </div>
      <div className="preview-seccion">
         <h3>Total a Pagar: ${orden.totalImporte.toFixed(2)}</h3>
      </div>
      <div className="form-actions">
        <button onClick={onConfirm} className="btn-guardar">Confirmar y Guardar</button>
        <button onClick={onCancel} className="btn-cancelar" type="button">Volver y Editar</button>
      </div>
    </div>
  );
};

export default OrdenPreview;