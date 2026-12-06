export const crearLinkWhatsapp = (telefono, mensaje) => {
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
};

export const LINKS = {
  whatsapp: crearLinkWhatsapp('5491112345678', 'Hola! Vi tu portfolio y quiero contratar tus servicios.'),
  instagram: 'https://instagram.com/tu_usuario'
};