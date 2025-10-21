import { useState, useEffect } from 'react'; // <-- Importa useEffect
import type { Cliente } from '../types';
import './Form.css';

type ClienteSinId = Omit<Cliente, 'id'>;

interface ClienteFormProps {
  onSave: (cliente: ClienteSinId) => void;
  onCancel: () => void;
  clienteInicial?: Cliente | null; // <-- Prop opcional para los datos iniciales
}

const ClienteForm = ({ onSave, onCancel, clienteInicial }: ClienteFormProps) => {
  const [cliente, setCliente] = useState<ClienteSinId>({
    codigo: '',
    nombre: '',
    contrato: '',
  });

  // useEffect se ejecutará cuando el componente se cargue o cuando 'clienteInicial' cambie
  useEffect(() => {
    if (clienteInicial) {
      // Si recibimos un cliente para editar, llenamos el formulario con sus datos
      setCliente({
        codigo: clienteInicial.codigo,
        nombre: clienteInicial.nombre,
        contrato: clienteInicial.contrato,
      });
    } else {
      // Si no, nos aseguramos de que el formulario esté vacío (para crear uno nuevo)
      setCliente({ codigo: '', nombre: '', contrato: '' });
    }
  }, [clienteInicial]); // La dependencia es 'clienteInicial'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(cliente);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      {/* ... (el resto del formulario JSX es exactamente el mismo) ... */}
      <div className="form-group">
         <label htmlFor="codigo">Código</label>
         <input type="text" id="codigo" name="codigo" value={cliente.codigo} onChange={handleChange} required />
       </div>
       <div className="form-group">
         <label htmlFor="nombre">Nombre</label>
         <input type="text" id="nombre" name="nombre" value={cliente.nombre} onChange={handleChange} required />
       </div>
       <div className="form-group">
         <label htmlFor="contrato">Nº Contrato</label>
         <input type="text" id="contrato" name="contrato" value={cliente.contrato} onChange={handleChange} required />
       </div>
       <div className="form-actions">
         <button type="submit" className="btn-guardar">Guardar</button>
         <button type="button" onClick={onCancel} className="btn-cancelar">Cancelar</button>
       </div>
    </form>
  );
};

export default ClienteForm;