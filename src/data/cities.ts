/** Ciudades con páginas locales (no van en el menú; sí en footer y sitemap). */
export type City = {
  slug: string;
  name: string;
  state: string;
  /** Cómo detectar proyectos de esa ciudad en el campo `sector` de la colección */
  match: RegExp;
  /** Frase de cercanía */
  near: string;
  /** Frase para el hero */
  intro: string;
  /** Municipios y zonas que se atienden (contenido local real para Google) */
  zones: string[];
  /** Giros fuertes de la ciudad */
  industries: string[];
};

export const cities: City[] = [
  {
    slug: 'celaya',
    name: 'Celaya',
    state: 'Guanajuato',
    match: /celaya/i,
    near: 'Somos de aquí. Trabajamos por videollamada y WhatsApp, y si hace falta nos vemos en persona.',
    intro: 'No una página por tener una página. Un sitio que aparece en Google, responde las dudas de tu cliente y lo lleva a escribirte.',
    zones: ['Celaya', 'Cortazar', 'Villagrán', 'Apaseo el Grande', 'Apaseo el Alto', 'Comonfort', 'Juventino Rosas', 'Salamanca'],
    industries: ['Industria y manufactura', 'Agroindustria', 'Comercio y distribución', 'Construcción e inmobiliario', 'Salud y bienestar', 'Servicios profesionales'],
  },
  {
    slug: 'queretaro',
    name: 'Querétaro',
    state: 'Querétaro',
    match: /quer[eé]taro/i,
    near: 'Estamos a 40 minutos, en Celaya. Trabajamos por videollamada y WhatsApp, y si hace falta nos vemos en Querétaro.',
    intro: 'Querétaro crece rápido y tu competencia ya está en Google. Un sitio que aparece, convence y lleva a tu cliente a escribirte.',
    zones: ['Querétaro capital', 'Juriquilla', 'El Marqués', 'Corregidora', 'Zibatá', 'El Refugio', 'San Juan del Río', 'Tequisquiapan'],
    industries: ['Desarrollos inmobiliarios', 'Industria automotriz y aeroespacial', 'Tecnología y servicios', 'Salud', 'Educación', 'Despachos y consultoría'],
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug)!;
