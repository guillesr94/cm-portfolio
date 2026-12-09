import emailjs from '@emailjs/browser';

const SERVICE_ID = 'TU_SERVICE_ID';
const TEMPLATE_ID_NOTIFICACION = 'TU_TEMPLATE_ID_NOTIFICACION';
const TEMPLATE_ID_AUTORESPUESTA = 'TU_TEMPLATE_ID_AUTORESPUESTA';

export const enviarEmail = (templateParams) => {
  return emailjs.send(SERVICE_ID, TEMPLATE_ID_NOTIFICACION, templateParams);
};

export const enviarAutoRespuesta = (templateParams) => {
  return emailjs.send(SERVICE_ID, TEMPLATE_ID_AUTORESPUESTA, templateParams);
};
