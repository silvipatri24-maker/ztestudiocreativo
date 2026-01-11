import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>ZT Estudio Creativo</h2>

      <ul>
        <li><NavLink to="/" end>Inicio</NavLink></li>
        <li><NavLink to="/servicios">Servicios</NavLink></li>
        <li><NavLink to="/sobre-nosotros">Sobre nosotros</NavLink></li>
        <li><NavLink to="/contacto">Contacto</NavLink></li>
      </ul>
    </nav>
  )
}
