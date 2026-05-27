export const siteConfig = {
  brandName: 'Asesoramientos Inmobiliarios Torres',
  city: 'Malargüe, Mendoza',
  // Cambiar este número por el WhatsApp real en formato internacional sin + ni espacios.
  WHATSAPP_NUMBER: '549XXXXXXXXXX',
  instagramUrl: 'https://instagram.com/tu_instagram_demo', // Reemplazar por Instagram real.
  businessHours: 'Lunes a Viernes de 9:00 a 18:00', // Editar horario real.
};

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${siteConfig.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
