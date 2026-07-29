import { useReparaciones } from "../hooks/useReparaciones"

function Inicio()
{
    const { reparacion } = useReparaciones();
    return (
        <div>
            <h3>Total de reparaciones: {reparacion.length}</h3>
            <h3>Reparaciones pendientes: {reparacion.filter(r => r.estado === "pendiente").length}</h3>
            <h3>Reparaciones pendientes: {reparacion.filter(r => r.estado === "en_proceso").length}</h3>
            <h3>Reparaciones listas: {reparacion.filter(r => r.estado === "listo").length}</h3>
        </div>
    )

}
export default Inicio