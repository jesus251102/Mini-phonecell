# Mini phoneCell — Sistema de Gestión de Reparaciones

Aplicación web para gestionar el flujo de reparaciones de un taller
de celulares: registro, seguimiento de estado, y consulta de clientes.

## Tecnologías

- React 19 + TypeScript
- React Router (navegación y rutas dinámicas)
- Context API (estado global sin prop drilling)
- Custom Hooks (useReparaciones, useFetch)
- Vite

## Características

- 📋 CRUD completo de reparaciones (crear, ver, actualizar estado, eliminar)
- 🧭 Navegación entre pantallas sin recarga de página
- 🔄 Estado compartido entre componentes vía Context
- ✅ Totalmente tipado con TypeScript (interfaces, union types, utility types)

## Cómo ejecutarlo

1. Clona el repositorio
2. `npm install`
3. `npm run dev`
