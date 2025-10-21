import { useEffect, useState } from 'react';
import { getEmpleado, updateEmpleado } from '../firebase/api';
import type { Empleado } from '../types';
import '../components/Form.css'; // Reutilizamos los estilos del formulario

// Creamos un tipo para los datos del formulario, excluyendo el ID
type EmpleadoData = Omit<Empleado, 'id'>;

const Empleados = () => {
  const [tecnico, setTecnico] = useState<EmpleadoData>({ nombre: '', cargo: '', numeroTrabajador: '' });
  const [vendedor, setVendedor] = useState<EmpleadoData>({ nombre: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        const tecnicoData = await getEmpleado('tecnico');
        const vendedorData = await getEmpleado('vendedor');
        if (tecnicoData) setTecnico(tecnicoData);
        if (vendedorData) setVendedor(vendedorData);
      } catch (error) {
        console.error("Error al cargar los datos de empleados:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmpleados();
  }, []);

  const handleTecnicoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTecnico(prev => ({ ...prev, [name]: value }));
  };

  const handleVendedorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setVendedor(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSaveTecnico = async (e: React.FormEvent) => {
     e.preventDefault();
     try {
         await updateEmpleado('tecnico', tecnico);
         alert('Datos del técnico actualizados con éxito.');
     } catch (error) {
         console.error("Error al guardar datos del técnico:", error);
         alert('Hubo un error al guardar los datos.');
     }
  }
  
  const handleSaveVendedor = async (e: React.FormEvent) => {
     e.preventDefault();
     try {
         await updateEmpleado('vendedor', { nombre: vendedor.nombre });
         alert('Datos de la vendedora actualizados con éxito.');
     } catch (error) {
         console.error("Error al guardar datos de la vendedora:", error);
         alert('Hubo un error al guardar los datos.');
     }
  }

  if (loading) {
    return <p>Cargando datos...</p>;
  }

  return (
    <div>
      <h1>Gestión de Empleados</h1>
      
      <div className="form-wrapper">
         {/* Formulario del Técnico */}
         <form onSubmit={handleSaveTecnico} className="form-container">
             <h2>Mis Datos (Técnico)</h2>
             <div className="form-group">
                 <label htmlFor="tecnico-nombre">Nombre Completo</label>
                 <input id="tecnico-nombre" name="nombre" type="text" value={tecnico.nombre} onChange={handleTecnicoChange} />
             </div>
             <div className="form-group">
                 <label htmlFor="tecnico-cargo">Cargo</label>
                 <input id="tecnico-cargo" name="cargo" type="text" value={tecnico.cargo} onChange={handleTecnicoChange} />
             </div>
             <div className="form-group">
                 <label htmlFor="tecnico-numero">Nº Trabajador</label>
                 <input id="tecnico-numero" name="numeroTrabajador" type="text" value={tecnico.numeroTrabajador} onChange={handleTecnicoChange} />
             </div>
             <div className="form-actions">
                 <button type="submit" className="btn-guardar">Guardar mis Datos</button>
             </div>
         </form>

         {/* Formulario del Vendedor */}
         <form onSubmit={handleSaveVendedor} className="form-container">
             <h2>Datos de la Comercial</h2>
             <div className="form-group">
                 <label htmlFor="vendedor-nombre">Nombre Completo</label>
                 <input id="vendedor-nombre" name="nombre" type="text" value={vendedor.nombre} onChange={handleVendedorChange} />
             </div>
             <div className="form-actions">
                 <button type="submit" className="btn-guardar">Guardar Datos Comercial</button>
             </div>
         </form>
      </div>
    </div>
  );
};

export default Empleados;