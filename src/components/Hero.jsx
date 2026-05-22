import './Hero.css';

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <span className="hero-tag">Impresión 3D Profesional</span>
        <h1 className="hero-title">
          TRANSFORMAMOS TUS <span className="highlight">IDEAS</span> EN <span className="highlight">REALIDAD</span>
        </h1>
        <p className="hero-description">
          Creamos piezas personalizadas con la más alta calidad. 
          Desde prototipos hasta producción en serie, donner vida a tu visión.
        </p>
        <div className="hero-buttons">
          <a href="#catalogo" className="btn-primary">Ver Catálogo</a>
          <a href="#contacto" className="btn-secondary">Cotizar Proyecto</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Proyectos</span>
          </div>
          <div className="stat">
            <span className="stat-number">50+</span>
            <span className="stat-label">Materiales</span>
          </div>
          <div className="stat">
            <span className="stat-number">24h</span>
            <span className="stat-label">Tiempo Promedio</span>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>↓</span>
      </div>
    </section>
  );
}

export default Hero;