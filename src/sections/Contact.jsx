import Button from "../components/button";

export default function Contact() {
  const telefono = "5491112345678"; // Cambia por tu número real
  const mensaje = "Hola! Vi tu portfolio y quiero contratar tus servicios.";
  const linkWhatsapp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  const linkInstagram = "https://instagram.com/tu_usuario"; // Cambia por tu usuario real

  return (
    <section id="contacto" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>Contacto</h2>
      <p style={{ color: 'var(--gris)', marginBottom: '2rem' }}>
        ¿Listo para empezar tu proyecto? Hablemos.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button href={linkWhatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </Button>
        <Button href={linkInstagram} variant="secondary" target="_blank" rel="noreferrer">
          Instagram
        </Button>
      </div>
    </section>
  );
}