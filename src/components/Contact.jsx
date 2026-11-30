import { useRef, useState } from 'react';
import { contact, emailjsConfig } from '../data/site';
import { Mail, WhatsApp } from './Icons';
import './Contact.css';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(formRef.current);
    setStatus('sending');
    try {
      // Carregado só quando alguém envia o formulário: não pesa no carregamento inicial.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          form_name: data.get('name'),
          message: data.get('message'),
          number: data.get('number'),
          reply_to: data.get('email'),
        },
        { publicKey: emailjsConfig.publicKey },
      );
      setStatus('sent');
      formRef.current.reset();
    } catch {
      setStatus('error');
    }
  };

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
          <div className="field-row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="number">Telefone</label>
              <input id="number" name="number" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Mensagem</label>
            <textarea id="message" name="message" rows="5" required />
          </div>

          <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'A enviar…' : 'Enviar mensagem'}
          </button>

          <p className={`contact__status contact__status--${status}`} role="status" aria-live="polite">
            {status === 'sent' && 'Mensagem enviada! Obrigado pelo contacto.'}
            {status === 'error' && 'Não foi possível enviar. Tente novamente ou escreva para o email ao lado.'}
          </p>
        </form>
      </div>
    </section>
  );
}
