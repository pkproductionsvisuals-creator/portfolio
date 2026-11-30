import { services } from '../data/site';
import { ArrowRight } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import './Services.css';

export default function Services() {
  return (
    <section className="section services" id="servicos">
      <div className="container services__inner">
        <div className="services__intro" data-reveal>
          <p className="eyebrow">Serviços</p>
          <h2 className="section-title">Design que transforma ideias em resultados</h2>
          <p className="muted">
            Uso as ferramentas certas e pensamento estratégico para criar peças visuais que
            comunicam com clareza e vendem.
          </p>
          <a href="#portfolio" className="btn btn--outline">
            Ver portfólio <ArrowRight width={18} height={18} />
          </a>
        </div>

        <ul className="services__grid">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="service-card"
              data-reveal
              style={{ '--delay': `${i * 70}ms` }}
            >
              <ResponsiveImage
                folder="tools"
                file={s.icon}
                alt=""
                sizes="44px"
                className="service-card__icon"
              />
              <h3>{s.title}</h3>
              <p className="service-card__tool">{s.tool}</p>
              <p className="service-card__desc">{s.description}</p>
              <span className="service-card__bar" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
