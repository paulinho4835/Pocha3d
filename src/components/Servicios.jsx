import './Servicios.css';

const servicios = [
  {
    id: 1,
    titulo: 'Diseño 3D',
    descripcion: 'Creamos modelos 3D a partir de tus ideas o planos existentes',
    icono: '🎯'
  },
  {
    id: 2,
    titulo: 'Impresión FDM',
    descripcion: 'Impresión con filamento PLA, PETG, ABS y más materiales',
    icono: '🖨️'
  },
  {
    id: 3,
    titulo: 'Impresión SLA',
    descripcion: 'Acabado de alta resolución con resinas de calidad',
    icono: '✨'
  },
  {
    id: 4,
    titulo: 'Post-Procesado',
    descripcion: 'Pintado, lijado, pulido y acabados especiales',
    icono: '🎨'
  },
  {
    id: 5,
    titulo: 'Producción en Serie',
    descripcion: 'Fabricación de piezas en volumen con precios especiales',
    icono: '📦'
  },
  {
    id: 6,
    titulo: 'Consultoría',
    descripcion: 'Asesoramiento técnico para tus proyectos 3D',
    icono: '💬'
  }
];

function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <div className="servicios-container">
        <div className="section-header">
          <span className="section-tag">Servicios</span>
          <h2 className="section-title">¿QUE <span className="highlight">OFRECEMOS?</span></h2>
          <p className="section-description">
            Servicios completos de impresión 3D para todo tipo de proyectos
          </p>
        </div>

        <div className="servicios-grid">
          {servicios.map(servicio => (
            <div key={servicio.id} className="servicio-card">
              <div className="servicio-icono">{servicio.icono}</div>
              <h3 className="servicio-titulo">{servicio.titulo}</h3>
              <p className="servicio-descripcion">{servicio.descripcion}</p>
              <div className="servicio-hover">
                <span>Ver más →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;