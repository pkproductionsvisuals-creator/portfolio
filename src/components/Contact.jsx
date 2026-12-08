import { useEffect, useRef, useState } from 'react';
import { contact } from '../data/site';
import { Close, Mail, WhatsApp } from './Icons';
import './Contact.css';

/** Monta o assunto e o corpo do email a partir do formulário. */
function buildEmail(data) {
  const name = data.get('name')?.trim() ?? '';
  const phone = data.get('number')?.trim() ?? '';
  const message = data.get('message')?.trim() ?? '';
  const subject = `Contacto pelo site – ${name}`;
  const footer = ['—', `Nome: ${name}`, phone && `Telefone: ${phone}`].filter(Boolean).join('\n');
  const body = `${message}\n\n${footer}`;
  const to = contact.email;
  const q = (v) => encodeURIComponent(v);
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`,
    mailto: `mailto:${to}?subject=${q(subject)}&body=${q(body)}`,
  };
}

export default function Contact() {
  const formRef = useRef(null);
  const dialogRef = useRef(null);
  const [links, setLinks] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    setLinks(buildEmail(new FormData(formRef.current)));
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (links && dlg && !dlg.open) dlg.showModal();
  }, [links]);

  const close = () => dialogRef.current?.close();

  return (
    <section className="section contact" id="contacto">
      <div className="container contact__inner">
        <div className="contact__info" data-reveal>
          <p className="eyebrow">Contacto</p>
          <h2 className="section-title">Fale comigo</h2>
          <p className="muted">Conte-me sobre a sua marca ou projeto. Respondo o mais rápido possível.</p>

          <ul className="contact__list">
            <li>
              <span className="contact__icon">
                <Mail />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <WhatsApp />
              </span>
              <div>
                <small>WhatsApp</small>
                <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <form ref={formRef} className="contact__form" onSubmit={onSubmit} data-reveal>
          <div className="field">
            <label htmlFor="name">Nome ou empresa</label>
            <input id="name" name="name" type="text" required autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="number">Telefone (opcional)</label>
            <input id="number" name="number" type="tel" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="message">Mensagem</label>
            <textarea id="message" name="message" rows="5" required />
          </div>

          <button type="submit" className="btn btn--primary">
            Enviar mensagem <Mail width={18} height={18} />
          </button>
          <p className="contact__hint">Abre o seu email com a mensagem já escrita, pronta a enviar.</p>
        </form>
      </div>

      <dialog
        ref={dialogRef}
        className="send-dialog"
        aria-labelledby="send-dialog-title"
        onClose={() => setLinks(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="send-dialog__box">
          <button type="button" className="send-dialog__close" onClick={close} aria-label="Fechar">
            <Close width={20} height={20} />
          </button>
          <h3 id="send-dialog-title">Enviar a sua mensagem</h3>
          <p className="muted">
            A mensagem já vai preenchida para <strong>{contact.email}</strong>. Escolha onde a quer enviar:
          </p>
          {links && (
            <div className="send-dialog__actions">
              <a href={links.gmail} target="_blank" rel="noopener noreferrer" className="btn btn--primary" onClick={close}>
                Abrir no Gmail
              </a>
              <a href={links.mailto} className="btn btn--outline" onClick={close}>
                Outra app de email
              </a>
            </div>
          )}
          <p className="send-dialog__alt">
            Prefere conversar?{' '}
            <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              Fale comigo no WhatsApp
            </a>
          </p>
        </div>
      </dialog>
    </section>
  );
}
