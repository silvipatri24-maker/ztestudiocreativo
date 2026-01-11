import {
  FaLaptopCode,
  FaShoppingCart,
  FaPaintBrush,
  FaMobileAlt
} from 'react-icons/fa'

//import './ServicesSection.css'

export default function Services() {
  return (
    <section className="services">
      <h2>Nuestros Servicios</h2>
      <p className="services-subtitle">
        Soluciones digitales pensadas para hacer crecer tu negocio
      </p>

      <div className="services-grid">

        <div className="service-card">
          <div className="icon">
            <FaLaptopCode />
          </div>
          <h3>Páginas Web</h3>
          <p>Diseño web moderno, rápido y adaptable a todos los dispositivos.</p>
        </div>

        <div className="service-card">
          <div className="icon">
            <FaShoppingCart />
          </div>
          <h3>Tiendas Online</h3>
          <p>Vende tus productos con una tienda online profesional.</p>
        </div>

        <div className="service-card">
          <div className="icon">
            <FaPaintBrush />
          </div>
          <h3>Diseño Gráfico</h3>
          <p>Diseños atractivos que reflejan la identidad de tu marca.</p>
        </div>

        <div className="service-card">
          <div className="icon">
            <FaMobileAlt />
          </div>
          <h3>Diseño Responsive</h3>
          <p>Tu web perfecta en celulares, tablets y computadoras.</p>
        </div>

      </div>
    </section>
  )
}
