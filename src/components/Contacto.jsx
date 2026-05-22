import { useState } from 'react';
import './Contacto.css';

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
  };

  return (
    <section id="contacto" className="contacto">
      <div className="contacto-container">
        <div className="contacto-info">
          <span className="section-tag">Contacto</span>
          <h2 className="section-title">HABLEMOS DE TU <span className="highlight">PROYECTO</span></h2>
          <p className="contacto-descripcion">
            ¿Tienes una idea? Cuéntanos sobre tu proyecto y te ayudaremos a hacerlo realidad.
          </p>

          <div className="contacto-detalles">
            <div className="contacto-item">
              <span className="contacto-icono">📧</span>
              <div>
                <span className="contacto-label">Email</span>
                <span className="contacto-valor">hola@pocha3d.com</span>
              </div>
            </div>
            <div className="contacto-item">
              <span className="contacto-icono">📱</span>
              <div>
                <span className="contacto-label">WhatsApp</span>
                <span className="contacto-valor">+52 123 456 7890</span>
              </div>
            </div>
            <div className="contacto-item">
              <span className="contacto-icono">📍</span>
              <div>
                <span className="contacto-label">Ubicación</span>
                <span className="contacto-valor">Ciudad de México</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contacto-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              placeholder="Tu nombre"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="telefono">Teléfono (opcional)</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="+52..."
            />
          </div>
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              required
              placeholder="Cuéntanos sobre tu proyecto..."
              rows="5"
            />
          </div>
          <button type="submit" className="btn-submit">Enviar Mensaje</button>
        </form>
      </div>
    </section>
  );
}

export default Contacto;