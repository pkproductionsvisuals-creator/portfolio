import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/site';
import { Close, Mail, Menu } from './Icons';
import Logo from './Logo';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__brand" onClick={close}>
          <Logo />
          <span>
            <strong>{profile.brand}</strong>
            <small>{profile.role}</small>
          </span>
        </a>

        <nav className={`header__nav ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="btn btn--primary header__cta-mobile" onClick={close}>
            Fale comigo <Mail width={16} height={16} />
          </a>
        </nav>

        <a href="#contacto" className="btn btn--primary btn--sm header__cta">
          Fale comigo <Mail width={16} height={16} />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
