import { Route, Routes } from 'react-router'
import './App.css'
import { Layout } from './components/Layout'
import Inicio from './pages/Inicio'
import ListaReparaciones from './pages/ListaReparaciones'
import DetalleReparacion from './pages/DetalleReparacion'
import NuevaReparacion from './pages/NuevaReparacion'

function App()
{
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path='reparaciones' element={<ListaReparaciones />} />
        <Route path='reparaciones/nueva' element={<NuevaReparacion />} />
        <Route path='reparaciones/:id' element={<DetalleReparacion />} />
        <Route path='*' element={<h2>Página no encontrada</h2>} />
      </Route>
    </Routes>
  )
}

export default App
