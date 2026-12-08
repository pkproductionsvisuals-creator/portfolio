import { useCallback, useMemo, useState } from 'react';
import { listGallery } from '../lib/images';
import { ArrowRight } from './Icons';
import Lightbox from './Lightbox';
import ResponsiveImage from './ResponsiveImage';
import './Gallery.css';

const PAGE_SIZE = 12;

/**
 * Galeria automática: mostra todas as imagens da pasta src/assets/galleries/<folder>/.
 * Com `categories`, cada categoria é uma subpasta (<folder>/<categoria>/) e aparecem filtros.
 */
export default function Gallery({ gallery, tone = 'light' }) {
  const categories = gallery.categories ?? null;
  const files = useMemo(() => listGallery(gallery.folder), [gallery.folder]);
  const [filter, setFilter] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(() => {
    const order = categories ? Object.fromEntries(categories.map((c, i) => [c.id, i])) : {};
    return files
      .map((file) => {
        const rel = file.slice(gallery.folder.length + 1); // ex.: "hotelaria/01-quarto.jpg"
        const name = rel.split('/').pop();
        const category = categories && rel.includes('/') ? rel.split('/')[0] : null;
        const caption = gallery.captions?.[rel] ?? gallery.captions?.[name] ?? {};
        return { folder: 'galleries', file, category, title: caption.title, client: caption.client };
      })
      .filter((it) => !categories || it.category in order)
      .sort((a, b) => (categories ? order[a.category] - order[b.category] : 0));
  }, [files, gallery.folder, gallery.captions, categories]);

  const counts = useMemo(() => {
    const c = { all: items.length };
    items.forEach((it) => {
      if (it.category) c[it.category] = (c[it.category] ?? 0) + 1;
    });
    return c;
  }, [items]);

  const filtered = useMemo(
    () => (filter === 'all' ? items : items.filter((it) => it.category === filter)),
    [items, filter],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (step) => setOpenIndex((i) => (i === null ? i : (i + step + filtered.length) % filtered.length)),
    [filtered.length],
  );

  if (!items.length) return null;
  const shown = filtered.slice(0, visible);

  const changeFilter = (id) => {
    setFilter(id);
    setVisible(PAGE_SIZE);
  };

  return (
    <section className={`section gallery gallery--${tone}`} id={gallery.id}>
      <div className="container">
        <div className="gallery__head" data-reveal>
          <p className="eyebrow">{gallery.eyebrow}</p>
          <h2 className="section-title">{gallery.title}</h2>
          {gallery.description && <p className="muted">{gallery.description}</p>}
        </div>

        {categories && (
          <div className="gallery__filters" role="tablist" aria-label="Filtrar por categoria">
            {[{ id: 'all', label: 'Todas' }, ...categories]
              .filter((c) => counts[c.id])
              .map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === c.id}
                  className={`chip ${filter === c.id ? 'is-active' : ''}`}
                  onClick={() => changeFilter(c.id)}
                >
                  {c.label}
                  <span>{counts[c.id]}</span>
                </button>
              ))}
          </div>
        )}

        <ul className={`gallery__list gallery__list--${gallery.layout ?? 'masonry'}`} key={filter}>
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

        {visible < filtered.length && (
          <div className="gallery__more">
            <button type="button" className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Ver mais <ArrowRight width={18} height={18} />
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox items={filtered} index={openIndex} onClose={close} onNavigate={navigate} />
      )}
    </section>
  );
}
