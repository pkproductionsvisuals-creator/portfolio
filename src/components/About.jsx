import { profile } from '../data/site';
import { ArrowRight } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="container about__inner">
        <div className="about__visual" data-reveal>
          {profile.aboutPhoto ? (
            <div className="about__framed">
              <ResponsiveImage
                folder="backgrounds"
                file={profile.aboutPhoto}
                alt={`${profile.firstName} ${profile.lastName} a contemplar a costa`}
                sizes="(max-width: 900px) 90vw, 460px"
                className="about__framed-img"
              />
            </div>
          ) : (
          <div className="about__frame">
            <div className="about__bg" aria-hidden="true">
              <div className="about__blob" />
            </div>
            <ResponsiveImage
              folder="profile"
              file={profile.aboutImage}
              alt={`${profile.firstName} ${profile.lastName} sentado`}
              sizes="(max-width: 900px) 60vw, 340px"
              className="about__photo"
            />
          </div>
          )}
          <p className="about__script" aria-hidden="true">
            Criativo
            <br />& estratégico
          </p>
          <div className="about__badge">
            <span className="about__badge-dot" aria-hidden="true" />
            <div>
              <strong>{profile.location}</strong>
              <small>Disponível para projetos</small>
            </div>
          </div>
        </div>

        <div className="about__text" data-reveal>
          <p className="eyebrow">Sobre mim</p>
          <h2 className="section-title about__title">
            Sou {profile.firstName} {profile.lastName}
            <span>{profile.role}</span>
          </h2>
          {profile.about.map((p) => (
            <p key={p} className="muted">
              {p}
            </p>
          ))}

          {profile.highlights?.length > 0 && (
            <dl className="about__stats">
              {profile.highlights.map((h) => (
                <div key={h.label}>
                  <dt>{h.value}</dt>
                  <dd>{h.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <a href="#contacto" className="btn btn--primary">
            Vamos trabalhar juntos <ArrowRight width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
