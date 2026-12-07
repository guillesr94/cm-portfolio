import Button from '../components/Button';

const services = [
  { icon: '📱', title: 'Gestión de Redes', desc: 'Instagram, TikTok, LinkedIn y más. Contenido que conecta.' },
  { icon: '📈', title: 'Estrategia Digital', desc: 'Planes a medida basados en datos y objetivos claros.' },
  { icon: '💬', title: 'Community Engagement', desc: 'Comunidades activas y fieles alrededor de tu marca.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-badge">
          <span className="home-dot" />
          Disponible para nuevos proyectos
        </div>

        <h1 className="home-hero-title">
          Tu marca merece
          <br />
          <span className="home-accent">ser escuchada</span>
        </h1>

        <p className="home-hero-sub">
          Community Manager especializada en crear conexiones auténticas entre marcas y personas.
          Estrategia, creatividad y resultados medibles.
        </p>

        <div className="home-actions">
          <Button href="#comprar" variant="primary">Contrátame →</Button>
          
        </div>
      </section>

      {/* Services preview */}
      <section id="servicios">
        <div className="home-section-head">
          <h2 className="home-h2">Lo que puedo hacer por ti</h2>
          <p className="home-muted">
            Soluciones integrales de community management para hacer crecer tu presencia digital.
          </p>
        </div>

        <div className="home-grid-3">
          {services.map((service) => (
            <div key={service.title} className="home-card">
              <div className="home-card-icon">{service.icon}</div>
              <h3 className="home-card-title">{service.title}</h3>
              <p className="home-muted home-card-desc">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="home-center">
          <Button href="#/que-hago" variant="outline">Ver todos los servicios →</Button>
        </div>
      </section>

      {/* CTA */}
      <section id="comprar">
        <div className="home-cta">
          <h2 className="home-h2">¿Listo para crecer?</h2>
          <p className="home-cta-sub">
            Hablemos de tu proyecto. Cada marca es única y merece una estrategia a su medida.
          </p>
          <Button href="#/contacto" variant="primary">Empezar ahora</Button>
        </div>
      </section>
    </>
  );
}
