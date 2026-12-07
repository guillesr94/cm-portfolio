const services = [
  {
    icon: '📱',
    title: 'Gestión de Redes Sociales',
    desc: 'Administro tus perfiles en Instagram, TikTok, LinkedIn, Facebook y Twitter. Contenido planificado, publicado y optimizado para cada plataforma.',
    bullets: ['Calendario editorial', 'Diseño de contenido', 'Publicación programada', 'Gestión de comentarios'],
  },
  {
    icon: '📈',
    title: 'Estrategia Digital',
    desc: 'Desarrollo estrategias basadas en datos, análisis de competencia y definición de KPIs claros para medir el éxito.',
    bullets: ['Análisis de competencia', 'Definición de KPIs', 'Plan de contenidos', 'Reportes mensuales'],
  },
  {
    icon: '💬',
    title: 'Community Engagement',
    desc: 'Creo y mantengo comunidades activas y fieles. Respondo, interactúo y genero conversaciones significativas.',
    bullets: ['Respuesta a mensajes', 'Dinámicas de comunidad', 'Gestión de crisis', 'Fidelización'],
  },
  {
    icon: '🎨',
    title: 'Creación de Contenido',
    desc: 'Diseño piezas visuales y copywriting que capturan la esencia de tu marca y conectan con tu audiencia.',
    bullets: ['Copywriting', 'Diseño gráfico', 'Reels y Stories', 'Fotografía de producto'],
  },
  {
    icon: '📊',
    title: 'Analítica y Reportes',
    desc: 'Mido, analizo y optimizo. Cada mes recibes un reporte claro con insights accionables.',
    bullets: ['Métricas de crecimiento', 'Análisis de engagement', 'ROI de contenido', 'Recomendaciones'],
  },
  {
    icon: '🚀',
    title: 'Lanzamiento de Campañas',
    desc: 'Planifico y ejecuto campañas de lanzamiento, colaboraciones con influencers y acciones virales.',
    bullets: ['Campañas de lanzamiento', 'Influencer marketing', 'Concursos y sorteos', 'Campañas pagadas'],
  },
];

const process = [
  { step: '01', title: 'Descubrimiento', desc: 'Conozco tu marca, audiencia y objetivos.' },
  { step: '02', title: 'Estrategia', desc: 'Diseño un plan a medida con calendario editorial.' },
  { step: '03', title: 'Ejecución', desc: 'Creo, publico y gestiono tu contenido.' },
  { step: '04', title: 'Optimización', desc: 'Analizo resultados y ajusto la estrategia.' },
];

export default function QueHago() {
  return (
    <>
      <section id="que-hago" className="home-hero">
        <h1 className="home-hero-title">
          ¿Qué <span className="home-accent">hago?</span>
        </h1>
        <p className="home-hero-sub">
          Servicios integrales de community management para llevar tu marca al siguiente nivel.
        </p>
      </section>

      <section className="home-services">
        <div className="home-grid-3">
          {services.map((service) => (
            <div key={service.title} className="home-card">
              <div className="home-card-icon">{service.icon}</div>
              <h3 className="home-card-title">{service.title}</h3>
              <p className="home-muted home-card-desc">{service.desc}</p>
              <ul className="home-bullets">
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="home-process">
        <div className="home-section-head">
          <h2 className="home-h2">Mi proceso de trabajo</h2>
          <p className="home-muted">
            Un método probado para asegurar resultados consistentes.
          </p>
        </div>
        <div className="home-grid-4">
          {process.map((item) => (
            <div key={item.step} className="home-stat">
              <div className="home-step-number">{item.step}</div>
              <h3 className="home-card-title">{item.title}</h3>
              <p className="home-muted home-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
