import { useState, useEffect } from 'react';
import './ImageModal.css';

function ImageModal({ imagenes, nombre, onClose }) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const siguiente = () => {
    setIndice((prev) => (prev + 1) % imagenes.length);
  };

  const anterior = () => {
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  };

  if (!imagenes || imagenes.length === 0) {
    return (
      <div className="modal-overlay" onClick={handleBackdropClick}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div className="modal-content">
          <p style={{ color: '#fff', fontFamily: 'Space Mono' }}>No hay imágenes disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <button className="modal-close" onClick={onClose}>&times;</button>
      
      {imagenes.length > 1 && (
        <>
          <button className="modal-nav prev" onClick={anterior}>&#10094;</button>
          <button className="modal-nav next" onClick={siguiente}>&#10095;</button>
        </>
      )}

      <div className="modal-content">
        <img src={imagenes[indice]} alt={`${nombre} - ${indice + 1}`} />
        <span className="modal-titulo">{nombre}</span>
        {imagenes.length > 1 && (
          <span className="modal-contador">{indice + 1} / {imagenes.length}</span>
        )}
      </div>
    </div>
  );
}

export default ImageModal;