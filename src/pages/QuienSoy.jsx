const values = [
  { icon: '🎯', title: 'Estratégica', desc: 'Cada acción tiene un propósito y un objetivo medible.' },
  { icon: '🎨', title: 'Creativo', desc: 'Contenido original que destaca en el feed saturado.' },
  { icon: '💬', title: 'Empático', desc: 'Entiendo a tu audiencia porque la escucho de verdad.' },
  { icon: '📈', title: 'Orientado a resultados', desc: 'No solo likes, sino conversiones y crecimiento real.' },
];

export default function QuienSoy() {
  return (
    <>
      <section id="quien-soy" className="home-hero">
        <h1 className="home-hero-title">
          Quién <span className="home-accent">soy</span>
        </h1>
        <p className="home-hero-sub">
          Más que una community manager, soy tu aliado estratégico en el mundo digital.
        </p>
      </section>

      <section className="home-story">
        <div className="home-section-head">
          <h2 className="home-h2">Mi historia</h2>
        </div>
        <div className="home-story-text">
          <p className="home-muted">
            Soy un community manager apasionado por el poder de las conexiones humanas en el mundo digital. Desde que descubrí que detrás de cada pantalla hay personas reales con necesidades reales, supe que quería dedicar mi carrera a crear puentes entre marcas y audiencias.
          </p>
          <p className="home-muted">
            Mi enfoque combina creatividad con análisis de datos. No creo en el contenido por contenido: cada publicación, cada historia, cada interacción debe aportar valor y acercarte a tus objetivos.
          </p>
        </div>
      </section>

      <section>
        <div className="home-section-head">
          <h2 className="home-h2">Mis valores</h2>
          <p className="home-muted">
            Los principios que guían cada proyecto y cada decisión estratégica.
          </p>
        </div>
        <div className="home-grid-4">
          {values.map((value) => (
            <div key={value.title} className="home-card">
              <div className="home-card-icon">{value.icon}</div>
              <h3 className="home-card-title">{value.title}</h3>
              <p className="home-muted home-card-desc">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
