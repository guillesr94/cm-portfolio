const navLinks = [
  { label: 'Inicio', href: '#/' },
  { label: 'Qué hago', href: '#/que-hago' },
  { label: 'Quién soy', href: '#/quien-soy' },
  { label: 'Contacto', href: '#/contacto' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">GD</div>
          <div>
            <p className="footer-name">Guille Digital</p>
            <p className="footer-tagline">
              Conectando marcas con personas a través de contenido estratégico y comunidades auténticas.
            </p>
          </div>
        </div>

        <nav className="footer-nav">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="footer-social">
          <a
            href="https://www.instagram.com/guille.digital/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @guille.digital
          </a>
          <a
            href="https://www.youtube.com/@soyguilledigital"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
        </div>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Guille Digital. Todos los derechos reservados.
      </p>
    </footer>
  );
}
