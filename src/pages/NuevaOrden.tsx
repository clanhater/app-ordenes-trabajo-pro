import { useEffect, useState } from 'react';
import type { Cliente, Servicio, ReporteDiarioFila, ServicioFila, OrdenDeTrabajo, Empleado } from '../types';
import { getClientes, getServicios, getEmpleado, addOrdenDeTrabajo } from '../firebase/api';
import Modal from '../components/Modal';
import OrdenPreview from '../components/OrdenPreview';

// Estado inicial para resetear el formulario
const estadoInicialReporte: ReporteDiarioFila[] = [];
const estadoInicialServicios: ServicioFila[] = [];

const NuevaOrden = () => {
  // --- ESTADOS DE DATOS ---
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [tecnico, setTecnico] = useState<Empleado | null>(null);
  const [vendedor, setVendedor] = useState<Empleado | null>(null);
  const [loading, setLoading] = useState(true);

  // --- ESTADOS DEL FORMULARIO ---
  const [clienteSeleccionadoId, setClienteSeleccionadoId] = useState('');
  const [contrato, setContrato] = useState('');
  const [reporteDiario, setReporteDiario] = useState(estadoInicialReporte);
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState(estadoInicialServicios);
  const [servicioParaAnadirId, setServicioParaAnadirId] = useState('');
  const [totalImporte, setTotalImporte] = useState(0);
  const [motivo, setMotivo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // --- ESTADOS DE UI ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ordenParaGuardar, setOrdenParaGuardar] = useState<OrdenDeTrabajo | null>(null);

  // --- LÓGICA DE CARGA, AUTOCOMPLETADO Y CÁLCULO (sin cambios) ---
  useEffect(() => {
     const fetchData = async () => {
       try {
         const [clientesData, serviciosData, tecnicoData, vendedorData] = await Promise.all([
           getClientes(), getServicios(), getEmpleado('tecnico'), getEmpleado('vendedor')
         ]);
         setClientes(clientesData);
         setServicios(serviciosData);
         setTecnico(tecnicoData);
         setVendedor(vendedorData);
       } catch (error) { console.error("Error al cargar datos:", error); } 
       finally { setLoading(false); }
     };
     fetchData();
  }, []);
  useEffect(() => {
     const cliente = clientes.find(c => c.id === clienteSeleccionadoId);
     setContrato(cliente ? cliente.contrato : '');
  }, [clienteSeleccionadoId, clientes]);
  useEffect(() => {
     const nuevoTotal = serviciosSeleccionados.reduce((acc, s) => acc + (s.precio * s.cantidad), 0);
     setTotalImporte(nuevoTotal);
  }, [serviciosSeleccionados]);


  // --- MANEJADORES DE FORMULARIO (sin cambios) ---
  const handleAddReporte = () => setReporteDiario([...reporteDiario, {id: Date.now().toString(), fecha: new Date().toISOString().split('T')[0], horas: 1}]);
  const handleReporteChange = (id: string, campo: 'fecha' | 'horas', valor: string) => setReporteDiario(reporteDiario.map(f => f.id === id ? {...f, [campo]: campo === 'horas' ? parseFloat(valor) : valor} : f));
  const handleRemoveReporte = (id: string) => setReporteDiario(reporteDiario.filter(f => f.id !== id));
  const handleAddServicio = () => {
     if (!servicioParaAnadirId || serviciosSeleccionados.some(s => s.id === servicioParaAnadirId)) return;
     const servicioBase = servicios.find(s => s.id === servicioParaAnadirId);
     if (servicioBase) setServiciosSeleccionados([...serviciosSeleccionados, {...servicioBase, cantidad: 1}]);
  };
  const handleServicioCantidadChange = (id: string, cantidad: number) => setServiciosSeleccionados(serviciosSeleccionados.map(f => f.id === id ? {...f, cantidad: cantidad >= 1 ? cantidad : 1} : f));
  const handleRemoveServicio = (id: string) => setServiciosSeleccionados(serviciosSeleccionados.filter(f => f.id !== id));

  // --- NUEVA LÓGICA DE VISTA PREVIA Y GUARDADO ---
  const resetForm = () => {
     setClienteSeleccionadoId('');
     setReporteDiario(estadoInicialReporte);
     setServiciosSeleccionados(estadoInicialServicios);
     setMotivo('');
     setDescripcion('');
  };

  const handlePreview = () => {
     if (!clienteSeleccionadoId || !tecnico || !vendedor) {
       alert("Por favor, seleccione un cliente.");
       return;
     }
     const cliente = clientes.find(c => c.id === clienteSeleccionadoId)!;
     const orden: OrdenDeTrabajo = {
       fechaCreacion: new Date().toISOString(),
       clienteId: cliente.id,
       clienteNombre: cliente.nombre,
       clienteCodigo: cliente.codigo,
       contrato: cliente.contrato,
       tecnicoNombre: tecnico.nombre,
       tecnicoNumero: tecnico.numeroTrabajador || '',
       vendedorNombre: vendedor.nombre,
       motivo,
       descripcion,
       reporteDiario: reporteDiario.map(({ fecha, horas }) => ({ fecha, horas })),
       servicios: serviciosSeleccionados.map(({ id, cantidad }) => ({ servicioId: id, cantidad })), // Guardamos el servicioId en lugar del id de la fila
       totalImporte,
     };
     setOrdenParaGuardar(orden);
     setIsModalOpen(true);
  };

  const handleConfirmAndSave = async () => {
     if (!ordenParaGuardar) return;
     try {
       await addOrdenDeTrabajo(ordenParaGuardar);
       alert("¡Orden de trabajo guardada con éxito!");
       setIsModalOpen(false);
       setOrdenParaGuardar(null);
       resetForm();
     } catch (error) {
       console.error("Error al guardar la orden:", error);
       alert("Hubo un error al guardar la orden.");
     }
  };

  if (loading) return <p>Cargando datos...</p>;
  
  // --- JSX FINAL ---
  return (
    <div>
      <h1>Crear Nueva Orden de Trabajo</h1>
      <div className="nueva-orden-container">
         {/* ... (Todo el JSX del formulario anterior es el mismo) ... */}
         {/* SECCIÓN 1: DATOS GENERALES */}
         <section className="form-section">
          <h3>Datos Generales</h3>
          <div className="form-group">
            <label htmlFor="cliente">Código/Cliente:</label>
            <select id="cliente" value={clienteSeleccionadoId} onChange={(e) => setClienteSeleccionadoId(e.target.value)} required>
              <option value="">-- Seleccione un Cliente --</option>
              {clientes.map(cliente => (<option key={cliente.id} value={cliente.id}>{cliente.codigo} / {cliente.nombre}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="contrato">Número de contrato:</label>
            <input type="text" id="contrato" value={contrato} readOnly />
          </div>
         </section>
         
         {/* SECCIÓN 2: REPORTE DIARIO */}
         <section className="form-section">
           <h3>Reporte Diario de Labor (Técnico: {tecnico?.numeroTrabajador})</h3>
           <table className="tabla-datos">
               <thead>
                 <tr><th>Fecha</th><th>Cantidad de Horas</th><th>Acción</th></tr>
               </thead>
               <tbody>
                 {reporteDiario.map(fila => (
                   <tr key={fila.id}>
                     <td data-label="Fecha"><input type="date" value={fila.fecha} onChange={(e) => handleReporteChange(fila.id, 'fecha', e.target.value)} /></td>
                     <td data-label="Horas"><input type="number" value={fila.horas} onChange={(e) => handleReporteChange(fila.id, 'horas', e.target.value)} min="0.5" step="0.5" /></td>
                     <td data-label="Acción"><button onClick={() => handleRemoveReporte(fila.id)} className="btn-eliminar">Eliminar</button></td>
                   </tr>
                 ))}
               </tbody>
           </table>
           <button onClick={handleAddReporte} className="btn-agregar" style={{marginTop: '15px'}}>+ Añadir Día</button>
         </section>
         
         {/* SECCIÓN 3: DETALLES */}
         <section className="form-section">
           <h3>Detalles del Servicio</h3>
           <div className="form-group">
             <label htmlFor="motivo">Motivo del servicio:</label>
             <textarea id="motivo" rows={3} value={motivo} onChange={e => setMotivo(e.target.value)}></textarea>
           </div>
           <div className="form-group">
             <label htmlFor="descripcion-servicio">Descripción del servicio realizado:</label>
             <textarea id="descripcion-servicio" rows={5} value={descripcion} onChange={e => setDescripcion(e.target.value)}></textarea>
           </div>
         </section>
         
         {/* SECCIÓN 4: SERVICIOS REALIZADOS */}
         <section className="form-section">
           <h3>Servicios Realizados</h3>
           <table className="tabla-datos">
             <thead>
               <tr><th>Código</th><th>Descripción</th><th>UM</th><th>Cantidad</th><th>Precio</th><th>Importe</th><th>Acción</th></tr>
             </thead>
             <tbody>
               {serviciosSeleccionados.map(fila => (
                 <tr key={fila.id}>
                   <td data-label="Código">{fila.codigo}</td>
                   <td data-label="Descripción">{fila.nombre}</td>
                   <td data-label="UM">{fila.um}</td>
                   <td data-label="Cantidad"><input type="number" value={fila.cantidad} onChange={(e) => handleServicioCantidadChange(fila.id, parseInt(e.target.value, 10))} min="1" step="1" /></td>
                   <td data-label="Precio">{fila.precio.toFixed(2)}</td>
                   <td data-label="Importe">{(fila.precio * fila.cantidad).toFixed(2)}</td>
                   <td data-label="Acción"><button onClick={() => handleRemoveServicio(fila.id)} className="btn-eliminar">Eliminar</button></td>
                 </tr>
               ))}
             </tbody>
             <tfoot>
               <tr>
                 <td colSpan={5} style={{textAlign: 'right'}}><strong>TOTAL:</strong></td>
                 <td style={{fontWeight: 'bold'}}>{totalImporte.toFixed(2)}</td>
                 <td></td>
               </tr>
             </tfoot>
           </table>
           <div className="controles-servicio" style={{marginTop: '15px'}}>
               <select value={servicioParaAnadirId} onChange={(e) => setServicioParaAnadirId(e.target.value)}>
                   <option value="">-- Seleccione un Servicio --</option>
                   {servicios.map(servicio => (<option key={servicio.id} value={servicio.id}>{servicio.codigo} - {servicio.nombre}</option>))}
               </select>
               <button onClick={handleAddServicio} className="btn-agregar">+ Añadir Servicio</button>
           </div>
         </section>
         
         {/* BOTÓN DE ACCIÓN FINAL */}
         <button onClick={handlePreview} className="btn-principal" style={{width: '100%', padding: '15px', fontSize: '1.2rem'}}>
           Generar Vista Previa y Guardar
         </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Resumen de la Orden de Trabajo">
         <OrdenPreview orden={ordenParaGuardar} onConfirm={handleConfirmAndSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default NuevaOrden;