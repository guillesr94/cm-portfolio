export default function Header() {
  return (
    <header style={{ background: 'var(--azul)', color: 'var(--blanco)', padding: '1rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>MiMarca</h2>
        <nav>
          <a href="#inicio" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Inicio</a>
          <a href="#comprar" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Comprar</a>
          <a href="#contacto" style={{ color: 'var(--blanco)', margin: '0 1rem', textDecoration: 'none' }}>Contacto</a>
        </nav>
      </div>
    </header>
  );
}