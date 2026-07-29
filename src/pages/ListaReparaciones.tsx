import { Link } from "react-router";
import { useReparaciones } from "../hooks/useReparaciones"

function ListaReparaciones()
{
    const { reparacion } = useReparaciones();
    return (
        <div style={{ padding: '20px', maxWidth: '600px' }}>
            <h2>Historial de reparaciones</h2>

            {reparacion.length === 0 ? (
                <p>No hay reparaciones registradas.</p>
            ) : (
                <ol style={{ display: "flex", flexDirection: "column", gap: '10px', paddingLeft: '20px' }}>
                    {
                        reparacion?.map(
                            r => (
                                <li key={r.id} style={{ marginBottom: '8px' }}>
                                    <Link
                                        to={`/reparaciones/${r.id}`}
                                        style={{
                                            textDecoration: "none",
                                            color: "inherit",
                                            display: "block",
                                            padding: '10px',
                                            border: '1px solid #ccc',
                                            borderRadius: '4px',
                                            backgroundColor: '#f9f9f9'
                                        }}
                                    >
                                        <strong> Equipo: </strong>{r.equipo} |
                                        <strong> Cliente </strong>{r.cliente.nombre} |
                                        <strong> Precio: </strong>{r.precio} |
                                        <strong> Estado: </strong>{r.estado}
                                    </Link>
                                </li>
                            )
                        )
                    }
                </ol>
            )
            }
        </div>
    )
}

export default ListaReparaciones