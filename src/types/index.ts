// Aca van las interface compartidas com: Reparación, Cliente, etc.)

export interface Cliente
{
    id: number;
    nombre: string;
    telefono: string;
}

export type EstadoReparacion = "pendiente" | "en_proceso" | "listo";

export interface Reparacion
{
    id: number;
    equipo: string;
    descripcion: string;
    precio: number;
    estado: EstadoReparacion;
    cliente: Cliente; // Interface de Cliente
    fechaIngreso: string; // New.Date().toLocaleDateString()
}