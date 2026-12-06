import Button from "../components/button";

export default function Hero() {
  return (
    <section id="inicio" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <h1>Hola, soy tu Freelancer</h1>
      <p style={{ fontSize: '1.2rem', margin: '1rem 0' }}>Creo soluciones digitales a tu medida.</p>
      <Button href="#comprar">Ver servicios</Button>
    </section>
  );
}