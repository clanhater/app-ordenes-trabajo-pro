import { useState, useEffect } from 'react';
import type { Servicio } from '../types';
import './Form.css';

type ServicioSinId = Omit<Servicio, 'id'>;

interface ServicioFormProps {
  onSave: (servicio: ServicioSinId) => void;
  onCancel: () => void;
  servicioInicial?: Servicio | null;
}

const ServicioForm = ({ onSave, onCancel, servicioInicial }: ServicioFormProps) => {
  const [servicio, setServicio] = useState<ServicioSinId>({
    codigo: '',
    nombre: '',
    um: '',
    precio: 0,
  });

  useEffect(() => {
    if (servicioInicial) {
      setServicio(servicioInicial);
    } else {
      setServicio({ codigo: '', nombre: '', um: '', precio: 0 });
    }
  }, [servicioInicial]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setServicio(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? parseFloat(value) : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(servicio);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label htmlFor="codigo">Código</label>
        <input type="text" id="codigo" name="codigo" value={servicio.codigo} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="nombre">Nombre</label>
        <input type="text" id="nombre" name="nombre" value={servicio.nombre} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="um">Unidad de Medida (UM)</label>
        <input type="text" id="um" name="um" value={servicio.um} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label htmlFor="precio">Precio</label>
        <input type="number" id="precio" name="precio" value={servicio.precio} onChange={handleChange} required min="0" step="0.01" />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-guardar">Guardar</button>
        <button type="button" onClick={onCancel} className="btn-cancelar">Cancelar</button>
      </div>
    </form>
  );
};

export default ServicioForm;