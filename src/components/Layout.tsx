import { Link, Outlet } from "react-router"

function Layout()
{
    return (
        <div>
            <nav>
                <Link to="/">Inicio</Link>
                <Link to="reparaciones">Reparaciones</Link>
                <Link to="reparaciones/nueva">Nueva reparación</Link>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    )
}
export { Layout }