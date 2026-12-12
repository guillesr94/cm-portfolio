import { useState } from 'react';
import Button from '../components/Button';


const EMAILJS_SERVICE_ID = 'service_3qeztco';
const EMAILJS_TEMPLATE_ID = 'template_p9rw05e';
const EMAILJS_PUBLIC_KEY = 'evuzOEJ-V2nt9JktH';
const EMAILJS_TEMPLATE_MIO_ID = 'template_tayluss';

const EMAIL = 'contacto.guille.digital@gmail.com';

const channels = [
  {
    icon: '✉️',
    label: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: '📷',
    label: 'Instagram · @guille.digital',
    href: 'https://www.instagram.com/guille.digital/',
  },
  {
    icon: '▶️',
    label: 'YouTube · @soyguilledigital',
    href: 'https://www.youtube.com/@soyguilledigital',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: form.email,
            name: form.name,
            message: form.message,
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text());

      // ENVÍO 2: Notificación a mí (NUEVO - debajo del existente)
      const res2 = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_MIO_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
          },
        }),
      });
      if (!res2.ok) throw new Error(await res2.text());

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="home-hero">
        <h1 className="home-hero-title">
          <span className="home-accent">Contacto</span>
        </h1>
        <p className="home-hero-sub">
          Contame sobre tu proyecto y te respondo a la brevedad.
        </p>
      </section>

      <section className="contact-section">
        <form className="home-card contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Tu nombre"
            />
          </div>
          <div className="contact-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="tu@email.com"
            />
          </div>
          <div className="contact-field">
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              required
              rows="7"
              value={form.message}
              onChange={handleChange}
              placeholder="Contame sobre tu proyecto..."
            />
          </div>
          <Button variant="primary" type="submit">
            {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
          </Button>
          {status === 'sent' && (
            <p className="contact-status">Mensaje enviado. Te respondo pronto.</p>
          )}
          {status === 'error' && (
            <p className="contact-status contact-status-error">
              Hubo un error al enviar. Probá de nuevo o escribiname por Instagram.
            </p>
          )}
        </form>

        <div className="home-card contact-info">
          <h3 className="home-card-title">También podés encontrarme en</h3>
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="contact-link"
            >
              <span className="contact-link-icon">{channel.icon}</span>
              {channel.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
