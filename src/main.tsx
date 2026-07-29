import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import { ReparacionProvider } from './context/ReparacionContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ReparacionProvider>
        <App />
      </ReparacionProvider>
    </BrowserRouter>
  </StrictMode>,
)
