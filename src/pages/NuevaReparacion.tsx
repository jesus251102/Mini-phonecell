import { useState } from "react";
import { useReparaciones } from "../hooks/useReparaciones"
import { useNavigate } from "react-router";

function NuevaReparacion()
{
    const { agregarReparacion } = useReparaciones();
    const [equipo, setEquipo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState<number>(0);
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const navigate = useNavigate();

    const manejarAgregacion = () =>
    {
        if (!equipo.trim() || !descripcion.trim() || !nombre.trim())
        {
            alert("Por favor, completa los campos obligatorios (Equipo, Descripción y Nombre).");
            return;
        }
        agregarReparacion({
            equipo,
            descripcion,
            precio,
            estado: "pendiente",
            cliente: {
                id: Date.now(),
                nombre: nombre.trim(),
                telefono: telefono.trim()
            }
        })
        navigate("/reparaciones");
    }

    return (
        <div>
            <h2>Registrar nueva reparación</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: '12px', maxWidth: '50%' }}>
                <input
                    type="text" placeholder="Equipo"
                    value={equipo} onChange={e => setEquipo(e.target.value)} />
                <input type="text" placeholder="Descripción"
                    value={descripcion} onChange={e => setDescripcion(e.target.value)}
                />
                <input type="number" placeholder="Precio" min={0}
                    value={precio === 0 ? "" : precio} onChange={e => setPrecio(Number(e.target.value))}
                />
                <input type="text" placeholder="Nombre del cliente"
                    value={nombre} onChange={e => setNombre(e.target.value)}
                />
                <input type="text" placeholder="Telefono"
                    value={telefono} onChange={e => setTelefono(e.target.value)}
                />

                <button onClick={() => manejarAgregacion()}>Agregar reparación</button>
            </div>
        </div >
    )
}

export default NuevaReparacion 