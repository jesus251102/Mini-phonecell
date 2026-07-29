import { createContext, useState, type ReactNode } from "react";
import type { EstadoReparacion, Reparacion } from "../types";

export interface ReparacionContextType
{
    reparacion: Reparacion[];
    agregarReparacion: (datos: Omit<Reparacion, "id" | "fechaIngreso">) => void;
    cambiarEstado: (id: number, nuevoEstado: EstadoReparacion) => void;
    eliminarReparacion: (id: number) => void
}

const ReparacionContext = createContext<ReparacionContextType | null>(null);

function ReparacionProvider({ children }: { children: ReactNode })
{
    const [reparacion, setReparacion] = useState<Reparacion[]>([
        {
            id: 1,
            equipo: "Redmi Note 12",
            descripcion: "Cambio de pantalla",
            precio: 90,
            estado: "en_proceso",
            cliente: {
                id: 1,
                nombre: "Gabriel Martinez",
                telefono: "987654321"
            },
            fechaIngreso: new Date().toLocaleDateString()
        },
        {
            id: 2,
            equipo: "Samsung 12",
            descripcion: "Cambio de zocalo",
            precio: 25,
            estado: "pendiente",
            cliente: {
                id: 2,
                nombre: "Jesús Martinez",
                telefono: "988888888"
            },
            fechaIngreso: new Date().toLocaleDateString()
        },
        {
            id: 3,
            equipo: "Motorola G24 Power",
            descripcion: "Cambio de glass",
            precio: 90,
            estado: "listo",
            cliente: {
                id: 1,
                nombre: "Pedro Martinez",
                telefono: "987654322"
            },
            fechaIngreso: new Date().toLocaleDateString()
        }
    ]);

    function agregarReparacion(datos: Omit<Reparacion, "id" | "fechaIngreso">)
    {
        const nuevaReparacion: Reparacion = {
            id: Date.now(),
            equipo: datos.equipo.trim(),
            descripcion: datos.descripcion.trim(),
            precio: datos.precio,
            estado: datos.estado,
            cliente: datos.cliente,
            fechaIngreso: new Date().toLocaleDateString()
        };
        setReparacion([...reparacion, nuevaReparacion]
        )
    }

    function cambiarEstado(id: number, nuevoEstado: EstadoReparacion)
    {
        setReparacion(
            reparacion.map(r => r.id === id ? {
                ...r, estado: nuevoEstado
            } : r
            )
        )
    }

    function eliminarReparacion(id: number)
    {
        setReparacion(
            reparacion.filter(r => r.id !== id)
        )
    }
    return (
        <ReparacionContext.Provider value={{ reparacion, agregarReparacion, cambiarEstado, eliminarReparacion }}>
            {children}
        </ReparacionContext.Provider>
    )
}

export { ReparacionProvider, ReparacionContext }