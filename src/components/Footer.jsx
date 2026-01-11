import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>ZT Estudio Creativo</h3>

        <p>
          Diseñamos páginas web modernas y catálogos digitales que ayudan a tu
          negocio a crecer.
        </p>

        <div className="footer-socials">
          <a
            href="https://wa.me/593000000000"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
          </a>

          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>

          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
        </div>

        <span className="footer-copy">
          © {new Date().getFullYear()} ZT Estudio Creativo. Todos los derechos
          reservados.
        </span>
      </div>
    </footer>
  )
}
