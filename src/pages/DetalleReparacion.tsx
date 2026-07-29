import { useNavigate, useParams } from "react-router";
import { useReparaciones } from "../hooks/useReparaciones"

function DetalleReparacion()
{
    const { id } = useParams();
    const { reparacion, cambiarEstado, eliminarReparacion } = useReparaciones();
    const buscarReparacion = reparacion.find(r => r.id === Number(id))
    const navigate = useNavigate();

    const manejarEliminacion = (idEliminado: string | number) =>
    {
        eliminarReparacion(Number(idEliminado));
        navigate("/reparaciones")
    }
    if (!buscarReparacion)
    {
        return (
            <div>
                <p>Reparación no existe o fue eliminada.</p>
                <button onClick={() => navigate("/reparaciones")}>Volver a la lista</button>
            </div>
        )
    }
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: '100%',
            alignItems: 'center'
        }}>
            <h2>Detalle de la Reparación</h2>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: '20px',
                    margin: '20px',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                    alignItems: 'flex-start',
                    gap: '5px'
                }}>
                <li style={{ listStyle: "none" }}><strong>ID:</strong> {buscarReparacion.id}</li>
                <li style={{ listStyle: "none" }}><strong>Equipo:</strong> {buscarReparacion.equipo}</li>
                <li style={{ listStyle: "none" }}><strong>Descripción:</strong> {buscarReparacion.descripcion}</li>
                <li style={{ listStyle: "none" }}><strong>Precio:</strong> S/{buscarReparacion.precio}</li>
                <li style={{ listStyle: "none" }}><strong>Estado:</strong> {buscarReparacion.estado}</li>
                <li style={{ listStyle: "none" }}><strong>Cliente:</strong> {buscarReparacion.cliente.nombre} - {buscarReparacion.cliente.telefono}</li>
                <li style={{ listStyle: "none" }}><strong>Fecha de ingreso: </strong>{buscarReparacion.fechaIngreso}</li>
            </div>

            <div style={{
                display: "flex",
                gap: '10px',
                width: '100%',
                justifyContent: 'space-evenly',
            }}>
                <button
                    style={{
                        backgroundColor: '#FADD00',
                        border: "none",
                        width: '180px',
                        borderRadius: "6px",
                        padding: '10px',
                        fontSize: '1rem'
                    }}
                    onClick={() => cambiarEstado(buscarReparacion.id, "pendiente")}>Pendiente</button>
                <button
                    style={{
                        backgroundColor: '#01DB4E',
                        border: "none",
                        width: '180px',
                        borderRadius: "6px",
                        padding: '10px',
                        fontSize: '1rem'
                    }}
                    onClick={() => cambiarEstado(buscarReparacion.id, "en_proceso")}>En proceso</button>
                <button
                    style={{
                        backgroundColor: '#023BE6',
                        border: "none",
                        width: '180px',
                        borderRadius: "6px",
                        padding: '10px',
                        fontSize: '1rem'
                    }}
                    onClick={() => cambiarEstado(buscarReparacion.id, "listo")}>Listo</button>
                <button
                    style={{
                        backgroundColor: '#FF0000',
                        border: "none",
                        width: '180px',
                        borderRadius: "6px",
                        padding: '10px',
                        fontSize: '1rem'
                    }}
                    onClick={() => manejarEliminacion(buscarReparacion.id)}>Eliminar</button>
            </div>

            <button
                style={{
                    display: "flex",
                    width: '400px',
                    margin: '20px',
                    alignItems: "center",
                    justifyContent: "center",
                    padding: '10px',
                    marginTop: '20px',
                    border: "none",
                    fontSize: '1rem',
                    borderRadius: '8px',
                    color: '#000000',
                    backgroundColor: '#DDDDCF'
                }}
                onClick={() => navigate(-1)}>Volver Atrás</button>
        </div >
    )
}

export default DetalleReparacion