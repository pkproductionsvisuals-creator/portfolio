import { navLinks, profile } from '../data/site';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <a href="#inicio" className="footer__brand">
          <Logo height={38} />
        </a>
        <nav className="footer__nav" aria-label="Rodapé">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <SocialLinks />
      </div>
      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {profile.brand}. Todos os direitos reservados.
        </p>
        <p>
          Feito com <span className="footer__heart">♥</span> em {profile.location}
        </p>
      </div>
    </footer>
  );
}
