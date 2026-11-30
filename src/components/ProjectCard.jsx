import { ArrowRight } from './Icons';
import ResponsiveImage from './ResponsiveImage';

const SIZES = '(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 290px';

export default function ProjectCard({ project, categoryLabel, onOpen }) {
  return (
    <li className="project-card">
      <button type="button" className="project-card__btn" onClick={onOpen}>
        <span className="project-card__media">
          <ResponsiveImage file={project.image} alt={project.title} sizes={SIZES} />
        </span>
        <span className="project-card__body">
          <span>
            <strong>{project.title}</strong>
            <small>
              {project.client ? `${project.client} · ` : ''}
              {categoryLabel}
            </small>
          </span>
          <span className="project-card__arrow" aria-hidden="true">
            <ArrowRight width={16} height={16} />
          </span>
        </span>
        <span className="sr-only">Ampliar imagem</span>
      </button>
    </li>
  );
}
