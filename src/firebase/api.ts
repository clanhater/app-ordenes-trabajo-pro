// Importa todo lo necesario de firestore
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "./config";
import type { Cliente, Servicio, Empleado, OrdenDeTrabajo } from "../types";


const clientesCollection = collection(db, "clientes");
const serviciosCollection = collection(db, "servicios");
const ordenesCollection = collection(db, "ordenes");

// Función para obtener todos los clientes (existente)
export const getClientes = async (): Promise<Cliente[]> => {
  const snapshot = await getDocs(clientesCollection);
  const clientes = snapshot.docs.map(doc => ({
    id: doc.id,
    codigo: doc.data().codigo,
    nombre: doc.data().nombre,
    contrato: doc.data().contrato,
  }));
  return clientes;
};

// Función para añadir un nuevo cliente (existente)
export const addCliente = async (clienteData: Omit<Cliente, 'id'>) => {
  await addDoc(clientesCollection, clienteData);
};

// --- NUEVA FUNCIÓN PARA ACTUALIZAR ---
export const updateCliente = async (id: string, clienteData: Omit<Cliente, 'id'>) => {
  // Creamos una referencia al documento específico por su ID
  const clienteDoc = doc(db, "clientes", id);
  await updateDoc(clienteDoc, clienteData);
};

// --- NUEVA FUNCIÓN PARA ELIMINAR ---
export const deleteCliente = async (id: string) => {
  const clienteDoc = doc(db, "clientes", id);
  await deleteDoc(clienteDoc);
};

export const getServicios = async (): Promise<Servicio[]> => {
  const snapshot = await getDocs(serviciosCollection);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Servicio));
};

export const addServicio = async (servicioData: Omit<Servicio, 'id'>) => {
  await addDoc(serviciosCollection, servicioData);
};

export const updateServicio = async (id: string, servicioData: Omit<Servicio, 'id'>) => {
  const servicioDoc = doc(db, "servicios", id);
  await updateDoc(servicioDoc, servicioData);
};

export const deleteServicio = async (id: string) => {
  const servicioDoc = doc(db, "servicios", id);
  await deleteDoc(servicioDoc);
};

// Función para obtener un empleado específico por su ID ('tecnico' o 'vendedor')
export const getEmpleado = async (id: string): Promise<Empleado | null> => {
  const empleadoDocRef = doc(db, "empleados", id);
  const empleadoDoc = await getDoc(empleadoDocRef);

  if (empleadoDoc.exists()) {
    return { id: empleadoDoc.id, ...empleadoDoc.data() } as Empleado;
  } else {
    console.error("No se encontró el empleado con ID:", id);
    return null;
  }
};

// La función updateEmpleado es la misma que updateCliente, pero para la colección 'empleados'
export const updateEmpleado = async (id: string, empleadoData: Partial<Omit<Empleado, 'id'>>) => {
  const empleadoDoc = doc(db, "empleados", id);
  // Usamos Partial<> para permitir actualizaciones parciales (ej: solo el nombre)
  await updateDoc(empleadoDoc, empleadoData);
};

// --- FUNCIÓN PARA GUARDAR ÓRDENES DE TRABAJO ---
export const addOrdenDeTrabajo = async (ordenData: OrdenDeTrabajo) => {
  await addDoc(ordenesCollection, ordenData);
};

// --- FUNCIÓN PARA OBTENER ÓRDENES DE TRABAJO ---
export const getOrdenesDeTrabajo = async (): Promise<OrdenDeTrabajo[]> => {
  // Creamos una consulta que ordena los documentos por 'fechaCreacion' en orden descendente
  const q = query(collection(db, "ordenes"), orderBy("fechaCreacion", "desc"));
  
  const snapshot = await getDocs(q);
  
  // Mapeamos los resultados al tipo OrdenDeTrabajo
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as OrdenDeTrabajo));
};