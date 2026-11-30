import { useCallback, useMemo, useState } from 'react';
import { listGallery } from '../lib/images';
import { ArrowRight } from './Icons';
import Lightbox from './Lightbox';
import ResponsiveImage from './ResponsiveImage';
import './Gallery.css';

const PAGE_SIZE = 12;

/** Galeria automática: mostra todas as imagens da pasta src/assets/galleries/<folder>/. */
export default function Gallery({ gallery, tone = 'light' }) {
  const files = useMemo(() => listGallery(gallery.folder), [gallery.folder]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(
    () =>
      files.map((file) => {
        const name = file.split('/').pop();
        const caption = gallery.captions?.[name] ?? {};
        return { folder: 'galleries', file, title: caption.title, client: caption.client };
      }),
    [files, gallery.captions],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (step) => setOpenIndex((i) => (i === null ? i : (i + step + items.length) % items.length)),
    [items.length],
  );

  if (!items.length) return null;
  const shown = items.slice(0, visible);

  return (
    <section className={`section gallery gallery--${tone}`} id={gallery.id}>
      <div className="container">
        <div className="gallery__head" data-reveal>
          <p className="eyebrow">{gallery.eyebrow}</p>
          <h2 className="section-title">{gallery.title}</h2>
          {gallery.description && <p className="muted">{gallery.description}</p>}
        </div>

        <ul className={`gallery__list gallery__list--${gallery.layout ?? 'masonry'}`}>
          {shown.map((item, i) => (
            <li key={item.file} className="gallery__item">
              <button type="button" onClick={() => setOpenIndex(i)} aria-label={item.title || `Ampliar imagem ${i + 1}`}>
                <ResponsiveImage
                  folder="galleries"
                  file={item.file}
                  alt={item.title || ''}
                  sizes="(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 300px"
                />
              </button>
            </li>
          ))}
        </ul>

        {visible < items.length && (
          <div className="gallery__more">
            <button type="button" className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Ver mais <ArrowRight width={18} height={18} />
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox items={items} index={openIndex} onClose={close} onNavigate={navigate} />
      )}
    </section>
  );
}
