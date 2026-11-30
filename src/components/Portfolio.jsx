import { useCallback, useMemo, useState } from 'react';
import { categories, projects } from '../data/projects';
import { ArrowRight } from './Icons';
import Lightbox from './Lightbox';
import ProjectCard from './ProjectCard';
import './Portfolio.css';

const PAGE_SIZE = 8;
const labelOf = Object.fromEntries(categories.map((c) => [c.id, c.label]));

// Destaques primeiro, mantendo a ordem do ficheiro de dados.
const ordered = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
const toLightbox = (p) => ({ folder: 'projects', file: p.image, title: p.title, client: p.client });

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(
    () => (filter === 'all' ? ordered : ordered.filter((p) => p.category === filter)),
    [filter],
  );
  const shown = filtered.slice(0, visible);

  const counts = useMemo(() => {
    const c = { all: projects.length };
    projects.forEach((p) => {
      c[p.category] = (c[p.category] ?? 0) + 1;
    });
    return c;
  }, []);

  const changeFilter = (id) => {
    setFilter(id);
    setVisible(PAGE_SIZE);
  };

  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (step) => setOpenIndex((i) => (i === null ? i : (i + step + shown.length) % shown.length)),
    [shown.length],
  );

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="portfolio__head" data-reveal>
          <div>
            <p className="eyebrow">Meu portfólio</p>
            <h2 className="section-title">Trabalhos em destaque</h2>
            <p className="muted">
              Uma seleção de social media e identidade visual feitos para marcas reais.
            </p>
          </div>

          <div className="portfolio__filters" role="tablist" aria-label="Filtrar por categoria">
            {categories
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
        </div>

        <ul className="portfolio__grid" key={filter}>
          {shown.map((p, i) => (
            <ProjectCard
              key={p.image}
              project={p}
              categoryLabel={labelOf[p.category]}
              onOpen={() => setOpenIndex(i)}
            />
          ))}
        </ul>

        {visible < filtered.length && (
          <div className="portfolio__more">
            <button type="button" className="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Ver mais trabalhos <ArrowRight width={18} height={18} />
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox items={shown.map(toLightbox)} index={openIndex} onClose={close} onNavigate={navigate} />
      )}
    </section>
  );
}
