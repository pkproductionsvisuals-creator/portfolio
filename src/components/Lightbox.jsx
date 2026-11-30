import { useEffect, useRef } from 'react';
import { getEmbedUrl } from '../lib/video';
import { ChevronLeft, ChevronRight, Close } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import './Lightbox.css';

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const project = items[index];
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

  if (!project) return null;

  const embed = getEmbedUrl(project);
  const many = items.length > 1;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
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
        <div className={`lightbox__media ${project.type === 'video' ? 'lightbox__media--video' : ''}`}>
          {project.type === 'image' && (
            <ResponsiveImage file={project.image} alt={project.title} sizes="(max-width: 900px) 92vw, 720px" priority />
          )}
          {project.type === 'video' && embed && (
            <iframe
              src={embed}
              title={project.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
          {project.type === 'video' && !embed && project.src && (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video src={`${import.meta.env.BASE_URL}${project.src}`} controls autoPlay playsInline preload="metadata" />
          )}
        </div>
        <figcaption>
          <strong>{project.title}</strong>
          {project.client && <span>{project.client}</span>}
        </figcaption>
      </figure>

      {many && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => onNavigate(1)} aria-label="Seguinte">
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
