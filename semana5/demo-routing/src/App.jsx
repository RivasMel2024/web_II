import { Link, Route, Routes } from "react-router"
import { Home } from "./pages/Home"
import { Contact } from "./pages/Contact"
import { About } from "./pages/About"
import { NotFound } from "./pages/NotFound"
import { Team } from "./pages/Team"
import { History } from "./pages/History"

export const App = () => {
  return (
    <>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* 
                Con path + element: Layout específico de esa ruta
                Sin path, solo element: Layout que envuelve múltiples rutas sin cambiar URL 
            */}

            {/* Rutas anidadas */}
            <Route path="/about" element={<About />}>
                <Route index element={<Team />} />
                <Route path="history" element={<History />} />
            </Route>
            
            <Route path="*" element={<NotFound />} />
        </Routes>

        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
        <Link to="/about/history">History</Link>
    </>
  )
}

