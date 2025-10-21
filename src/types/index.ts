export interface Cliente { 
	id: string; 
	codigo: string; 
	nombre: string; 
	contrato: string; 
}

export interface Servicio {
  id: string;
  codigo: string;
  nombre: string;
  um: string; // Unidad de Medida
  precio: number;
}

export interface Empleado {
  id: string; // Será 'tecnico' o 'vendedor'
  nombre: string;
  cargo?: string; // El cargo es opcional (el vendedor no lo tiene)
  numeroTrabajador?: string; // Opcional también
}

export interface ReporteDiarioFila {
  id: string; // Un ID único para la fila, ej. un timestamp
  fecha: string;
  horas: number;
}

export interface ServicioFila {
  // Hereda todos los campos de Servicio
  id: string; // El ID del servicio de la BD
  codigo: string;
  nombre: string;
  um: string;
  precio: number;
  // Y añade el campo específico de la orden
  cantidad: number;
}

export interface OrdenDeTrabajo {
  id?: string; // El ID que le dará Firestore
  fechaCreacion: string; // La fecha en que se guarda
  
  clienteId: string;
  clienteNombre: string;
  clienteCodigo: string;
  contrato: string;
  
  tecnicoNombre: string;
  tecnicoNumero: string;
  
  vendedorNombre: string;

  motivo: string;
  descripcion: string;
  
  reporteDiario: Omit<ReporteDiarioFila, 'id'>[]; // No necesitamos el id de la fila
  servicios: Omit<ServicioFila, 'id' | 'codigo' | 'nombre' | 'um' | 'precio'>[]; // Solo guardamos el id del servicio y la cantidad
  
  totalImporte: number;
}