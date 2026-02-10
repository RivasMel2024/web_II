import { Outlet } from "react-router"

export const About = () => {
  return (
    <div>
        <h1>Sobre nosotros</h1>
        <Outlet /> {/* Aquí se renderizarán las rutas anidadas */}
    </div>
  )
}
