import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Close } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import './Lightbox.css';

/**
 * Visualizador de imagens em ecrã inteiro.
 * items: [{ folder, file, title, client }]
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const item = items[index];
  const closeRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate]);

  if (!item) return null;
  const many = items.length > 1;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Imagem'}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Fechar">
        <Close />
      </button>

      {many && (
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => onNavigate(-1)} aria-label="Anterior">
          <ChevronLeft />
        </button>
      )}

      <figure className="lightbox__figure" key={index}>
        <div className="lightbox__media">
          <ResponsiveImage
            folder={item.folder}
            file={item.file}
            alt={item.title || ''}
            sizes="(max-width: 900px) 92vw, 900px"
            priority
          />
        </div>
        {(item.title || item.client) && (
          <figcaption>
            {item.title && <strong>{item.title}</strong>}
            {item.client && <span>{item.client}</span>}
          </figcaption>
        )}
        {many && (
          <p className="lightbox__count">
            {index + 1} / {items.length}
          </p>
        )}
      </figure>

      {many && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => onNavigate(1)} aria-label="Seguinte">
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
