import './Footer.css';

function Footer() {
  const añoActual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <span className="logo-text">POCHA</span>
              <span className="logo-accent">3D</span>
            </a>
            <p className="footer-tagline">
              Transformando ideas en realidad, capa por capa.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Navegación</h4>
              <a href="#inicio">Inicio</a>
              <a href="#catalogo">Catálogo</a>
              <a href="#servicios">Servicios</a>
              <a href="#galeria">Galería</a>
              <a href="#contacto">Contacto</a>
            </div>
            <div className="footer-column">
              <h4>Servicios</h4>
              <a href="#">Diseño 3D</a>
              <a href="#">Impresión FDM</a>
              <a href="#">Impresión SLA</a>
              <a href="#">Post-Procesado</a>
            </div>
            <div className="footer-column">
              <h4>Contacto</h4>
              <a href="#">hola@pocha3d.com</a>
              <a href="#">+52 123 456 7890</a>
              <a href="#">Ciudad de México</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {añoActual} Pocha 3D. Todos los derechos reservados.</p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="WhatsApp">💬</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;