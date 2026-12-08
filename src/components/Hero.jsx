import { profile } from '../data/site';
import { ArrowDown, ArrowRight, Mail } from './Icons';
import ResponsiveImage from './ResponsiveImage';
import RichText from './RichText';
import SocialLinks from './SocialLinks';
import './Hero.css';

export default function Hero() {
  return (
    <section className={`hero${profile.heroBackground ? ' hero--bg' : ''}`} id="inicio">
      <div className="container hero__inner">
        {profile.heroBackground && (
          <div className="hero__bg" aria-hidden="true">
            <ResponsiveImage
              folder="backgrounds"
              file={profile.heroBackground}
              alt=""
              sizes="100vw"
              priority
              className="hero__bg-img"
            />
          </div>
        )}
        <div className="hero__text">
          <p className="eyebrow eyebrow--dark">Olá, eu sou</p>
          <h1 className="hero__title">
            {profile.firstName} <span>{profile.lastName}</span>
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__intro">
            <RichText text={profile.intro} />
          </p>

          <div className="hero__actions">
            <a href="#portfolio" className="btn btn--primary">
              Ver trabalhos <ArrowRight width={18} height={18} />
            </a>
            <a href="#contacto" className="btn btn--outline">
              Contrate-me <Mail width={18} height={18} />
            </a>
          </div>

          <SocialLinks className="hero__socials" />
        </div>

        {!profile.heroBackground && (
        <div className="hero__visual">
          <div className="hero__shape" aria-hidden="true" />
          <ResponsiveImage
            folder="profile"
            file={profile.heroImage}
            alt={`${profile.firstName} ${profile.lastName}`}
            sizes="(max-width: 900px) 78vw, 440px"
            priority
            className="hero__photo"
          />
          <p className="hero__script" aria-hidden="true">
            Criar é expressar
            <br />sem medo!
          </p>
        </div>
        )}

        <a href="#servicos" className="hero__scroll">
          Scroll
          <ArrowDown width={18} height={18} />
        </a>
      </div>
    </section>
  );
}
