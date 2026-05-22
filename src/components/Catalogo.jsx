import { useState } from 'react';
import ImageModal from './ImageModal';
import './Catalogo.css';

const productosCarpeta = [
  {
    id: 2,
    nombre: 'Soporte de Gato',
    categoria: 'Accesorios',
    precio: '30 Bs',
    descripcion: 'Soporte de celular con diseño de gato',
    carpeta: 'Soporte de gato'
  },
  {
    id: 3,
    nombre: 'Soporte Auriculares',
    categoria: 'Accesorios',
    precio: '50 Bs',
    descripcion: 'Soporte para auriculares',
    carpeta: 'Soporte Auriculares'
  },
  {
    id: 8,
    nombre: 'Soporte de Perrito',
    categoria: 'Accesorios',
    precio: '25 Bs',
    descripcion: 'Soporte de celular con diseño de perrito',
    carpeta: 'Soporte de Perrito'
  },
  {
    id: 9,
    nombre: 'Soporte Bambulab',
    categoria: 'Accesorios',
    precio: '30 Bs',
    descripcion: 'Soporte de celular compatibles con Bambulab',
    carpeta: 'Soporte de celular Bambulab precio 30Bs'
  },
  {
    id: 10,
    nombre: 'Soporte Plegable',
    categoria: 'Accesorios',
    precio: '20 Bs',
    descripcion: 'Soporte de celular plegable, fácil de transportar',
    carpeta: 'Soporte de celular plegable precio 20Bs'
  },
  {
    id: 11,
    nombre: 'Soporte Dinosaurio',
    categoria: 'Accesorios',
    precio: '25 Bs',
    descripcion: 'Soporte de celular con forma de dinosaurio',
    carpeta: 'Soporte de celular dinosaurio'
  },
  {
    id: 12,
    nombre: 'Soporte Plegable 2',
    categoria: 'Accesorios',
    precio: '20 Bs',
    descripcion: 'Soporte de celular plegable, diseño slim',
    carpeta: 'Soporte de celular plegable 2 precio 20bs'
  },
  {
    id: 13,
    nombre: 'Soporte Gato 2',
    categoria: 'Accesorios',
    precio: '25 Bs',
    descripcion: 'Soporte de celular con diseño de gato',
    carpeta: 'Soporte de celular en forma de gato precio 25bs'
  }
];

const imagenesPorCarpeta = {
  'Soporte de gato': [
    '/soportes/Soporte de gato/Soporte de Celular Gato.webp',
    '/soportes/Soporte de gato/2025-07-09_54062a68598bc8.webp'
  ],
  'Soporte Auriculares': [
    '/soportes/Soporte Auriculares/2024-06-28_4a5a38e448ff18.webp',
    '/soportes/Soporte Auriculares/2024-07-07_3420436fdc392.webp',
    '/soportes/Soporte Auriculares/Photoroom_20240629_103601.JPG'
  ],
  'Soporte de Perrito': [
    '/soportes/Soporte de Perrito/2024-01-30_a67a280a433ea.webp',
    '/soportes/Soporte de Perrito/2024-01-30_d365ab21335ce.webp',
    '/soportes/Soporte de Perrito/2024-01-30_f20b08489e0d.webp'
  ],
  'Soporte de celular Bambulab precio 30Bs': [
    '/soportes/Soporte de celular Bambulab precio 30Bs/20241103_115515.jpg',
    '/soportes/Soporte de celular Bambulab precio 30Bs/3f709140-9231-11f0-91b4-3d6d127e6334.jpg',
    '/soportes/Soporte de celular Bambulab precio 30Bs/65f20500-1960-11f0-ab30-a55b07bf7f59.jpg'
  ],
  'Soporte de celular plegable precio 20Bs': [
    '/soportes/Soporte de celular plegable precio 20Bs/2024-07-17_47f1e696e48c4.webp',
    '/soportes/Soporte de celular plegable precio 20Bs/2024-07-17_13ac83dc6f405.webp',
    '/soportes/Soporte de celular plegable precio 20Bs/2024-07-17_1f2f25284eb46.webp'
  ],
  'Soporte de celular dinosaurio': [
    '/soportes/Soporte de celular dinosaurio/2024-09-13_99f5f43e70bd9.webp',
    '/soportes/Soporte de celular dinosaurio/2024-09-13_6d4fca4409575.webp',
    '/soportes/Soporte de celular dinosaurio/2024-09-13_6f0b25b6d8197.webp'
  ],
  'Soporte de celular plegable 2 precio 20bs': [
    '/soportes/Soporte de celular plegable 2 precio 20bs/38351360-6e56-11ef-a6e7-013a39905a98.jpg',
    '/soportes/Soporte de celular plegable 2 precio 20bs/381a1150-6e56-11ef-a6e7-013a39905a98.jpg',
    '/soportes/Soporte de celular plegable 2 precio 20bs/2024-09-03_bc122bc48c312.webp'
  ],
  'Soporte de celular en forma de gato precio 25bs': [
    '/soportes/Soporte de celular en forma de gato precio 25bs/2023-12-15_2273d1fb7ca91.webp',
    '/soportes/Soporte de celular en forma de gato precio 25bs/2023-12-15_5fd14e814fe15.webp',
    '/soportes/Soporte de celular en forma de gato precio 25bs/2023-12-15_cf1fa985a971.webp'
  ]
};

const productos = [
  {
    id: 1,
    nombre: 'Figuras Decorativas',
    categoria: 'Decoración',
    precio: 'Desde $150',
    descripcion: 'Figuras personalizadas para tu hogar u oficina',
    imagen: '🎨'
  },
  ...productosCarpeta,
  {
    id: 4,
    nombre: 'Lámparas 3D',
    categoria: 'Iluminación',
    precio: 'Desde $350',
    descripcion: 'Lámparas decorativas con diseños únicos',
    imagen: '💡'
  },
  {
    id: 5,
    nombre: 'Prototipos',
    categoria: 'Industrial',
    precio: 'Desde $500',
    descripcion: 'Prototipos funcionales para tu proyecto',
    imagen: '⚙️'
  },
  {
    id: 6,
    nombre: 'Joyería',
    categoria: 'Accesorios',
    precio: 'Desde $200',
    descripcion: 'Piezas únicas y personalizadas',
    imagen: '💎'
  },
  {
    id: 7,
    nombre: 'Repuestos',
    categoria: 'Técnico',
    precio: 'Desde $100',
    descripcion: 'Repuestos y piezas de reemplazo',
    imagen: '🔧'
  }
];

const categorias = ['Todos', 'Decoración', 'Accesorios', 'Iluminación', 'Industrial', 'Técnico'];

function Catalogo() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [imagenesProducto, setImagenesProducto] = useState(null);

  const productosFiltrados = categoriaActiva === 'Todos' 
    ? productos 
    : productos.filter(p => p.categoria === categoriaActiva);

  const abrirGaleria = (producto) => {
    const carpeta = producto.carpeta;
    const imagenes = imagenesPorCarpeta[carpeta] || [];
    
    setImagenesProducto({
      nombre: producto.nombre,
      imagenes: imagenes,
      indice: 0
    });
    setModalOpen(true);
  };

  const obtenerImagenPortada = (producto) => {
    const carpeta = producto.carpeta;
    const imagenes = imagenesPorCarpeta[carpeta];
    return imagenes && imagenes.length > 0 ? imagenes[0] : null;
  };

  const closeModal = () => {
    setModalOpen(false);
    setImagenesProducto(null);
  };

  return (
    <section id="catalogo" className="catalogo">
      <div className="catalogo-container">
        <div className="section-header">
          <span className="section-tag">Catálogo</span>
          <h2 className="section-title">NUESTROS <span className="highlight">PRODUCTOS</span></h2>
          <p className="section-description">
            Explora nuestra variedad de productos impresos en 3D
          </p>
        </div>

        <div className="categorias">
          {categorias.map(cat => (
            <button 
              key={cat}
              className={`categoria-btn ${categoriaActiva === cat ? 'active' : ''}`}
              onClick={() => setCategoriaActiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="productos-grid">
          {productosFiltrados.map(producto => {
            const esCarpeta = !!producto.carpeta;
            const imagenPortada = esCarpeta ? obtenerImagenPortada(producto) : null;
            
            return (
              <div key={producto.id} className="producto-card">
                <div 
                  className={`producto-imagen ${esCarpeta && imagenPortada ? 'clickeable' : ''}`}
                  onClick={() => esCarpeta && imagenPortada && abrirGaleria(producto)}
                >
                  {esCarpeta && imagenPortada ? (
                    <img src={imagenPortada} alt={producto.nombre} />
                  ) : producto.imagen.startsWith('/') ? (
                    <img src={producto.imagen} alt={producto.nombre} />
                  ) : (
                    producto.imagen
                  )}
                </div>
                <div className="producto-info">
                  <span className="producto-categoria">{producto.categoria}</span>
                  <h3 className="producto-nombre">{producto.nombre}</h3>
                  <p className="producto-descripcion">{producto.descripcion}</p>
                  <div className="producto-footer">
                    <span className="producto-precio">{producto.precio}</span>
                    <button className="btn-ver">Ver más</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {modalOpen && imagenesProducto && (
        <ImageModal 
          imagenes={imagenesProducto.imagenes}
          nombre={imagenesProducto.nombre}
          onClose={closeModal}
        />
      )}
    </section>
  );
}

export default Catalogo;