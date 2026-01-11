export default function Cotizacion() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const nombre = form.nombre.value;
    const apellido = form.apellido.value;
    const email = form.email.value;
    const telefono = form.telefono.value;
    const tipo = form.tipo.value;
    const mensaje = form.mensaje.value;

    const texto = `Hola, quiero una cotización:%0A%0A👤 Nombre: ${nombre} ${apellido}%0A📧 Correo: ${email}%0A📱 Teléfono: ${telefono}%0A🖥️ Proyecto: ${tipo}%0A📝 Mensaje: ${mensaje}`;

    const numeroWhatsApp = '593XXXXXXXXX'; // Reemplaza con tu número

    window.open(`https://wa.me/${numeroWhatsApp}?text=${texto}`, '_blank');
  };

  return (
    <section className="form-section">
      <h2>Solicita tu cotización</h2>
      <p>Completa el formulario y nos pondremos en contacto contigo.</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input name="nombre" type="text" placeholder="Nombre" required />
          <input name="apellido" type="text" placeholder="Apellido" required />
        </div>

        <input name="email" type="email" placeholder="Correo electrónico" required />
        <input name="telefono" type="tel" placeholder="Teléfono / WhatsApp" required />

        <select name="tipo" required>
          <option value="">Tipo de proyecto</option>
          <option>Página web</option>
          <option>Tienda online</option>
          <option>Catálogo digital</option>
          <option>Rediseño web</option>
        </select>

        <textarea name="mensaje" placeholder="Cuéntanos sobre tu proyecto" rows="4"></textarea>

        <button type="submit">Enviar por WhatsApp</button>
      </form>
    </section>
  )
}
