import Button from "../components/button";

const plans = [
  {
    name: 'Plan Básico',
    subtitle: 'Solo Redes Sociales',
    price: '$250.000',
    period: '/ mes',
    note: 'Ideal si ya tenés tu inventario bajo control.',
    featured: false,
    features: [
      '8 a 12 publicaciones al mes',
      'Respuesta a mensajes y comentarios',
      '1 reporte mensual',
    ],
    cta: 'Comprar Plan Básico',
    link: 'https://mpago.la/TU_LINK_BASICO',
  },
  {
    name: 'Plan Solo Sistema',
    subtitle: 'Control de Stock',
    price: '$300.000',
    period: 'pago único',
    note: 'Para vos que ya tenés quien te maneje las redes.',
    featured: false,
    features: [
      'Instalación y configuración en tu PC',
      'Funciona 100% SIN internet + Respaldos en Drive',
      'Capacitación de 1 hora',
    ],
    cta: 'Comprar Plan Sistema',
    link: 'https://mpago.la/TU_LINK_SISTEMA',
  },
  {
    name: 'Plan Premium',
    subtitle: 'Crecimiento + Control',
    price: '$250.000',
    period: '/ mes',
    extra: '+ $150.000 pago único',
    note: 'La combinación perfecta para dejar de perder dinero y empezar a vender más.',
    featured: true,
    features: [
      'Todo lo del Plan Básico (Manejo completo de redes)',
      'Todo lo del Plan Solo Sistema (Instalación, offline, respaldos y capacitación)',
      'BONUS: Carga inicial de tus primeros 50 productos',
    ],
    cta: 'Comprar Plan Premium',
    link: 'https://mpago.la/TU_LINK_PREMIUM',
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

        <p className="plans-footer">
          ¿Tenés dudas? <a href="#/contacto">Contactame</a> y te ayudo a elegir.
        </p>
      </div>
    </section>
  );
}
