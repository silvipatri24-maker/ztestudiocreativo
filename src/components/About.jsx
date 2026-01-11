//import './AboutSection.css'

import aboutImg from '../assets/images/about.jpg'
//import './About.css'

export default function About() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-text">
          <h2>Sobre Nosotros</h2>

          <p>
            Somos un estudio creativo especializado en el diseño de páginas web
            para emprendedores y pequeños negocios. Nuestro objetivo es ayudarte
            a destacar en internet con sitios web profesionales y efectivos que
            conviertan visitantes en clientes.
          </p>

          <div className="about-stats">
            <div className="stat">
              <strong>5+</strong>
              <span>Años de experiencia</span>
            </div>

            <div className="stat">
              <strong>50+</strong>
              <span>Proyectos completados</span>
            </div>

            <div className="stat">
              <strong>100%</strong>
              <span>Clientes satisfechos</span>
            </div>
          </div>
        </div>

        <div className="about-image">
          <img src={aboutImg} alt="Equipo ZT Estudio Creativo" />
        </div>

      </div>
    </section>
  )
}
