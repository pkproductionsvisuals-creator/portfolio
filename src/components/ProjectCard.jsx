import { ArrowRight, Play } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import VideoPoster from './VideoPoster';

const SIZES = '(max-width: 560px) 50vw, (max-width: 1000px) 33vw, 290px';

export default function ProjectCard({ project, categoryLabel, onOpen }) {
  const isVideo = project.type === 'video';
  return (
    <li className="project-card">
      <button type="button" className="project-card__btn" onClick={onOpen}>
        <span className="project-card__media">
          {isVideo ? (
            <VideoPoster project={project} sizes={SIZES} />
          ) : (
            <ResponsiveImage file={project.image} alt={project.title} sizes={SIZES} />
          )}
          {isVideo && (
            <span className="project-card__play" aria-hidden="true">
              <Play width={22} height={22} />
            </span>
          )}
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
        <span className="sr-only">{isVideo ? 'Ver vídeo' : 'Ampliar imagem'}</span>
      </button>
    </li>
  );
}
