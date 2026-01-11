import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Servicios from './pages/Service'
import SobreNosotros from './pages/About'
import Contacto from './pages/Contact'
import Cotizacion from './pages/Cotizacion'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/cotizacion" element={<Cotizacion />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}
