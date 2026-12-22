export const site = {
  name: 'Neopoint',
  legalName: 'Neopoint Digital Marketing Studio',
  url: 'https://www.neopoint.mx',
  tagline: 'Estrategia con criterio | Ventas con resultados',
  description:
    'Neopoint es una agencia de marketing digital en México para productos y servicios de ticket alto. Con estrategia, criterio y experiencia, convertimos la inversión digital en ventas nuevas para negocios en México, LATAM y USA. Trabajamos por resultados.',
  locale: 'es_MX',
  lang: 'es-MX',
  location: 'México | Clientes en LATAM & USA',
  /** TODO: confirmar correo de contacto para el aviso de privacidad */
  contactEmail: 'contacto@neopoint.mx',
  /** Funnel de AttractLeads: filtra al prospecto y luego muestra el Cal.com. Con el script de Base.astro abre en ventana sobre la página. */
  bookingUrl: 'https://neopoint-1772577534837363689.attractleads.io/f/neopoint-agenda',
  /** Subdominio del workspace Neopoint en AttractLeads (sale de ahí el script de embed). */
  attractleadsOrigin: 'https://neopoint-1772577534837363689.attractleads.io',
  /** Funnel «WhatsApp con filtro» (burbuja flotante) y número de respaldo si el script no carga. */
  whatsappFunnel: 'neopoint-whatsapp',
  whatsapp: '524611157374',
  /** Teléfono público (mismo número de WhatsApp). Trabajamos remoto: no se publica dirección. */
  phone: '+52 461 115 7374',
  /** Ciudad base y zonas que atendemos (datos para Google, sin dirección física) */
  baseCity: { name: 'Celaya', region: 'Guanajuato' },
  foundingYear: 2021,
  /**
   * Resumen del perfil de Google que se muestra junto a las reseñas.
   * TODO: confirmar calificación y total con el perfil real, y pegar el link a las reseñas
   * (Google Maps → Compartir → copiar enlace). Si `url` está vacío, no se muestra el botón.
   */
  googleReviews: {
    rating: 5.0,
    count: 16,
    url: '',
  },
  /** Redes sociales: se muestran en el footer y en la sección de contenido. Las vacías no aparecen. */
  social: {
    instagram: 'https://www.instagram.com/edortega.v/',
    facebook: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  },
  /** Cuenta de Instagram que se muestra en la sección de contenido */
  instagramHandle: '@edortega.v',
  /** Plataforma propia de seguimiento de prospectos */
  attractleads: { name: 'AttractLeads', url: 'https://attractleads.io/' },
} as const;
