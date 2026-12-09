import { useState } from 'react';
import Button from '../components/Button';
import { enviarEmail, enviarAutoRespuesta } from '../services/emailService';

const plans = [
  {
    name: 'Plan Esencial',
    subtitle: 'Redes Sociales',
    price: '$200.000',
    period: '/ mes',
    note: 'Ideal para arrancar con presencia profesional en Instagram.',
    featured: false,
    features: [
      '8 publicaciones/mes (6 posts + 2 Reels)',
      '3 Stories/mes',
      'Solo Instagram',
      'Edición de material enviado',
      'Diseño y copy',
      'Hashtags y horarios',
      'Estrategia personalizada',
    ],
    cta: 'Comprar Plan Esencial',
    link: 'https://mpago.li/2GFLSjQ',
  },
  {
    name: 'Plan Completo',
    subtitle: 'Redes Sociales + Reporte',
    price: '$320.000',
    period: '/ mes',
    note: 'Más contenido y un reporte mensual para medir resultados.',
    featured: true,
    features: [
      '14 publicaciones/mes (10 posts + 4 Reels)',
      '8 Stories/mes',
      'Solo Instagram',
      'Edición de material enviado',
      'Diseño y copy',
      '1 reporte mensual',
      'Estrategia personalizada',
    ],
    cta: 'Comprar Plan Completo',
    link: 'https://mpago.li/1amTJ8x',
  },
];

const cardStyle = (featured) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--blanco)',
  padding: '2rem 1.5rem 1.5rem',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  border: featured ? '2px solid var(--naranja)' : 'none',
});

export default function Compra() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const templateParams = {
        from_name: form.nombre,
        from_email: form.email,
        message: form.mensaje,
      };
      await enviarEmail(templateParams);
      await enviarAutoRespuesta(templateParams);
      setStatus('sent');
      setForm({ nombre: '', email: '', mensaje: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="comprar" style={{ background: 'var(--gris-claro)' }}>
      {/* Sección de Planes y Precios */}
      <div className="plans">
        <div className="plans-header">
          <h2>Elegí el plan que mejor se adapte a tu negocio</h2>
          <p>Soluciones flexibles para hacer crecer tu marca y organizar tu gestión.</p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.name} style={cardStyle(plan.featured)}>
              {plan.featured && <span className="plans-badge">MÁS ELEGIDO</span>}

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: 'var(--azul)', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <p style={{ color: 'var(--gris)', fontSize: '0.9rem', marginBottom: '1rem' }}>{plan.subtitle}</p>
                <div style={{ marginBottom: '1rem' }}>
                  <span style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--azul)' }}>{plan.price}</span>
                  <span style={{ color: 'var(--gris)', fontSize: '0.85rem' }}> {plan.period}</span>
                  {plan.extra && (
                    <>
                      <br />
                      <span style={{ color: 'var(--naranja)', fontWeight: 600, fontSize: '1.1rem' }}>{plan.extra}</span>
                    </>
                  )}
                </div>
                <p style={{ color: 'var(--gris)', fontSize: '0.8rem', fontStyle: 'italic' }}>{plan.note}</p>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', flexGrow: 1 }}>
                {plan.features.map((feature) => (
                  <li key={feature} className="plans-feature">
                    <span style={{ color: '#22c55e', fontWeight: 'bold' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? 'primary' : 'outline'}
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '100%', textAlign: 'center' }}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: '40rem', margin: '3rem auto 0' }}>
          <h3>
            <strong>
              <span style={{ color: 'var(--naranja)' }}> Tené en cuenta:</span> CÓMO FUNCIONA LA
              ESTRATEGIA (Aplica para ambos planes)
            </strong>
          </h3>
          <p>Trabajo con 2 semanas de anticipación.</p>
          <p>
            Para darte los mejores resultados, no improviso. Cada mes, preparo la estrategia y el
            contenido con 2 semanas de antelación. Esto significa que:
          </p>
          <ul>
            <li>
              Las primeras 2 semanas del mes las uso para planificar, diseñar y armar el contenido
              de las siguientes 2 semanas.
            </li>
            <li>Vos recibís el calendario con anticipación para que puedas revisarlo sin apuros.</li>
          </ul>
          <p>
            Esta forma de trabajar garantiza contenido de calidad y optimizado para los mejores
            horarios.
          </p>
          <p>
            Por eso, cuando comenzamos a trabajar juntos, las primeras publicaciones salen a partir
            de los 14 días de haber iniciado.
          </p>

          <h3>
            <strong>
              <span style={{ color: 'var(--naranja)' }}>⚠️ Recordá:</span> ACLARACIÓN SOBRE EL
              MATERIAL VISUAL
            </strong>
          </h3>
          <p>
            Vos te encargás de sacar las fotos y grabar los videos con tu celular desde tu negocio.
            Yo me encargo de editarlos, diseñarlos, escribir los textos, armar la estrategia y
            publicarlos (posts, Reels y Stories).
          </p>
          <p>
            Yo no voy a tu local a sacar fotos ni grabar videos. Mi trabajo es 100% digital: recibo
            tu material, lo transformo en contenido profesional y lo publico.
          </p>
        </div>

        <form className="home-card contact-form" style={{ maxWidth: '40rem', margin: '3rem auto 0' }} onSubmit={handleSubmit}>
          <div className="plans-header" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: 'var(--azul)', marginBottom: '0.5rem' }}>¿Tenés dudas sobre los planes?</h3>
            <p>Escribime y te ayudo a elegir.</p>
          </div>
          <div className="contact-field">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              value={form.nombre}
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
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              required
              rows="5"
              value={form.mensaje}
              onChange={handleChange}
              placeholder="Contame qué necesitás..."
            />
          </div>
          <Button variant="primary" type="submit">
            {status === 'sending' ? 'Enviando...' : 'Enviar consulta'}
          </Button>
          {status === 'sent' && (
            <p className="contact-status">Mensaje enviado correctamente</p>
          )}
          {status === 'error' && (
            <p className="contact-status contact-status-error">
              Hubo un error al enviar. Probá de nuevo o escribiname por Instagram.
            </p>
          )}
        </form>

        <p className="plans-footer">
          ¿Tenés dudas? <a href="#/contacto">Contactame</a> y te ayudo a elegir.
        </p>
      </div>
    </section>
  );
}
