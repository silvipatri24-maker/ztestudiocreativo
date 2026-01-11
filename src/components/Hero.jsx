import laptopImg from '../assets/images/hero-laptop.png'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
     
         <div className="hero-text">
        <h1>Impulsa tu negocio con una página web profesional</h1>
        <p>Diseño moderno y atractivo que atraerá más clientes.</p>

          <Link to="/cotizacion" className="btn-primary">
          Solicitar cotización
        </Link>
      </div>

      <div className="hero-img">
        <img src={laptopImg} alt="Página web profesional" />
      </div>
    </section>
  )
}


