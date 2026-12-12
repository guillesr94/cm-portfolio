export default function Header() {
  return (
    <header style={{ background: 'var(--azul)', color: 'var(--blanco)', padding: '1rem 2rem', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Guille Digital</h2>
        <nav>
          <a href="#/" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Inicio</a>
          <a href="#/que-hago" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>¿Qué hago?</a>
          <a href="#/quien-soy" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Quién soy</a>
          <a href="#/contacto" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Contacto</a>
          <a href="#/comprar" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Comprar</a>
        </nav>
      </div>
    </header>
  );
}