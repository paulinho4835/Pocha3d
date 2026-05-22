import { useState } from 'react';
import './Galeria.css';

const proyectos = [
  { id: 1, titulo: 'Dragon Art', categoria: 'Arte', emoji: '🐉' },
  { id: 2, titulo: 'Mecanismo', categoria: 'Ingeniería', emoji: '⚙️' },
  { id: 3, titulo: 'Arquitectura', categoria: 'Modelo', emoji: '🏛️' },
  { id: 4, titulo: 'Robot', categoria: 'Diversión', emoji: '🤖' },
  { id: 5, titulo: 'Vehículo', category: 'Modelo', emoji: '🚗' },
  { id: 6, titulo: 'Escultura', categoria: 'Arte', emoji: '🗿' },
  { id: 7, titulo: 'Herramienta', categoria: 'Utilitario', emoji: '🔨' },
  { id: 8, titulo: 'Personaje', categoria: 'Gaming', emoji: '🎮' },
];

function Galeria() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="galeria" className="galeria">
      <div className="galeria-container">
        <div className="section-header">
          <span className="section-tag">Galería</span>
          <h2 className="section-title">TRABAJOS <span className="highlight">RECIENTES</span></h2>
          <p className="section-description">
            Algunos de nuestros proyectos más recientes
          </p>
        </div>

        <div className="galeria-grid">
          {proyectos.map(proyecto => (
            <div 
              key={proyecto.id}
              className={`proyecto-card ${hoveredId === proyecto.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredId(proyecto.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="proyecto-imagen">
                <span className="proyecto-emoji">{proyecto.emoji}</span>
              </div>
              <div className="proyecto-overlay">
                <span className="proyecto-categoria">{proyecto.categoria}</span>
                <h3 className="proyecto-titulo">{proyecto.titulo}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Galeria;