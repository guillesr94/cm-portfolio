import Button from "../components/button";

export default function BuySection() {
  return (
    <section id="comprar" style={{ background: 'var(--gris-claro)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Servicios</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        
        {/* Tarjeta de servicio 1 */}
        <div style={{ background: 'var(--blanco)', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: 'var(--azul)', marginBottom: '0.5rem' }}>Desarrollo Backend</h3>
          <p style={{ color: 'var(--gris)', marginBottom: '1rem', fontSize: '0.95rem' }}>
            APIs robustas en Spring Boot y bases de datos MySQL optimizadas.
          </p>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--naranja)', marginBottom: '1rem' }}>
            Desde $XXX
          </p>
          <Button>Solicitar presupuesto</Button>
        </div>

        {/* Tarjeta de servicio 2 */}
        <div style={{ background: 'var(--blanco)', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: 'var(--azul)', marginBottom: '0.5rem' }}>Sitio Web Estático</h3>
          <p style={{ color: 'var(--gris)', marginBottom: '1rem', fontSize: '0.95rem' }}>
            Portfolios y landings rápidas, modernas y 100% responsive con React.
          </p>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--naranja)', marginBottom: '1rem' }}>
            Desde $XXX
          </p>
          <Button>Solicitar presupuesto</Button>
        </div>

      </div>
    </section>
  );
}