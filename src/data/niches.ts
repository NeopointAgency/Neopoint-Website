import type { IconName } from '../lib/icons';

/**
 * Páginas nacionales «servicio + giro» (capa 2 del plan SEO).
 * Cada una cuelga de una página padre (Diseño Web o una especialidad) y tiene texto propio.
 * Ruta: una carpeta por página en src/pages/<slug>/ que llama a NicheLanding.
 */
export type Niche = {
  path: string;
  /** Página de la que cuelga (ruta de navegación y enlace de regreso) */
  parent: { label: string; href: string };
  seo: { title: string; description: string; serviceName: string };
  hero: { eyebrow: string; h1: string; lead: string; promises: [string, string][] };
  pains: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  offer: { eyebrow: string; title: string; description?: string; items: { icon: IconName; title: string; text: string }[] };
  cases: { ids: string[]; eyebrow: string; title: string; description?: string };
  /** Guía relacionada (enlace contextual) */
  guide?: { label: string; href: string };
  related: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
};

const web = { label: 'Diseño web', href: '/diseno-web/' };
const inmobiliario = { label: 'Marketing inmobiliario', href: '/marketing-inmobiliario/' };
const patrimonial = { label: 'Asesoría patrimonial', href: '/marketing-para-asesores-patrimoniales/' };

const webPrice = { q: '¿Cuánto cuesta?', a: 'Los proyectos arrancan desde $18,000 MXN, en dos pagos. El total depende de cuántas páginas, funciones y contenido necesitas. En 30 minutos de diagnóstico te damos una propuesta clara con todo lo que incluye.' };
const adsBudget = { q: '¿Cuánto debo invertir en anuncios?', a: 'Depende de tu ticket, tu zona y cuántos clientes nuevos puedes atender al mes. Te proponemos un rango en el diagnóstico. La pauta se paga directo a Meta y Google, y las cuentas son tuyas.' };

export const niches: Niche[] = [
  // ───────────── Diseño web por giro ─────────────
  {
    path: '/tiendas-en-linea/',
    parent: web,
    seo: {
      title: 'Diseño de Tiendas en Línea en México | E-commerce | Neopoint',
      description: 'Diseño de tiendas en línea para marcas mexicanas: catálogo, pagos, envíos y una compra sin fricción desde el celular. Casos reales de joyería, tequila, cerámica y más.',
      serviceName: 'Diseño de tiendas en línea',
    },
    hero: {
      eyebrow: 'Tiendas en línea',
      h1: 'Diseño de tiendas en línea que venden desde el celular',
      lead: 'Catálogo claro, pago sin vueltas y envíos a todo México. Una tienda hecha para que tu cliente compre en minutos, no para que la admire y se vaya.',
      promises: [['Pagos', 'tarjeta, transferencia y meses'], ['Celular', 'compra pensada para el teléfono'], ['90+', 'en las pruebas de Google']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Vendes por Instagram y WhatsApp, y se te va la mitad en el camino',
      items: [
        { title: 'Todo pasa por mensajes', text: '“¿Precio?”, “¿tienes talla?”, “¿cómo pago?”. Cada venta te cuesta diez mensajes y varias se quedan a medias.' },
        { title: 'Una tienda que nadie termina de usar', text: 'Plantillas lentas, carritos confusos y pagos que fallan. El cliente abandona justo cuando ya iba a pagar.' },
        { title: 'Sin datos para crecer', text: 'No sabes qué producto se ve más, dónde se cae la compra ni cuánto te cuesta cada venta.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Una tienda completa, lista para vender',
      items: [
        { icon: 'layers', title: 'Catálogo que se entiende', text: 'Fotos, variantes, tallas y precios claros. Filtros que ayudan a encontrar, no a perderse.' },
        { icon: 'bolt', title: 'Pago en pocos pasos', text: 'Tarjeta, transferencia y meses sin intereses según tu pasarela. Menos campos, menos carritos abandonados.' },
        { icon: 'map', title: 'Envíos y entregas', text: 'Tarifas por zona, recoger en tienda o envío nacional, según cómo trabajes hoy.' },
        { icon: 'chart', title: 'Panel de ventas', text: 'Qué se vende, qué se ve y dónde se cae la compra. Para decidir con datos qué anunciar.' },
      ],
    },
    cases: {
      ids: ['archiduque', 'gaby-tierra-joyeria', 'studio-luto', 'epp', 'tita-mexico'],
      eyebrow: 'Tiendas que ya venden',
      title: 'Tequila, joyería, cerámica y equipo industrial',
      description: 'Marcas mexicanas de giros muy distintos, con la misma idea: que comprar sea fácil.',
    },
    guide: { label: '¿Cuánto cuesta una página web en México?', href: '/guias/cuanto-cuesta-una-pagina-web-en-mexico/' },
    related: [
      { label: 'Diseño web', href: '/diseno-web/' },
      { label: 'Páginas web para inmobiliarias', href: '/paginas-web-para-inmobiliarias/' },
      { label: 'Páginas web para abogados', href: '/paginas-web-para-abogados/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
    ],
    faqs: [
      webPrice,
      { q: '¿Qué plataforma usan para la tienda?', a: 'La que mejor le quede a tu negocio: tu catálogo, tu volumen y quién la va a administrar. Te lo explicamos en el diagnóstico, sin amarrarte a algo que no vas a usar.' },
      { q: '¿Puedo administrar los productos yo?', a: 'Sí. Te queda un panel para subir productos, cambiar precios y ver pedidos, y te enseñamos a usarlo.' },
      { q: '¿Qué formas de pago puedo aceptar?', a: 'Tarjeta de crédito y débito, transferencia y, según la pasarela que elijas, meses sin intereses y pagos en tiendas de conveniencia.' },
      { q: '¿Me ayudan a vender después de lanzar?', a: 'Sí. Podemos manejar tus anuncios en Meta y Google para llevar compradores a la tienda, midiendo cuánto te cuesta cada venta.' },
    ],
  },
  {
    path: '/paginas-web-para-inmobiliarias/',
    parent: web,
    seo: {
      title: 'Páginas Web para Inmobiliarias y Desarrollos | Neopoint',
      description: 'Páginas web para inmobiliarias y desarrolladores: catálogo de propiedades con filtros, fichas completas y un solo camino, agendar visita. Caso real: Morado Bienes Raíces.',
      serviceName: 'Páginas web para inmobiliarias',
    },
    hero: {
      eyebrow: 'Páginas web para inmobiliarias',
      h1: 'Páginas web para inmobiliarias que agendan visitas',
      lead: 'Catálogo con filtros, fichas que responden todo y un solo botón: agendar. Para que mandes el link y el cliente llegue a la cita ya decidido.',
      promises: [['Catálogo', 'venta, renta y preventa'], ['Fichas', 'fotos, mapa y precio claros'], ['Agenda', 'visita o asesoría en un clic']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Tus asesores pasan el día contestando lo mismo',
      items: [
        { title: 'Propiedades regadas', text: 'Unas en portales, otras en Facebook, otras en el WhatsApp del asesor. El cliente no encuentra nada completo.' },
        { title: 'Las mismas preguntas', text: 'Precio, metros, ubicación, forma de pago. Si la página no lo responde, lo responde tu equipo, una y otra vez.' },
        { title: 'Visitas que no compran', text: 'Gente que va “a ver” sin presupuesto. Cada recorrido sin filtro es una tarde perdida.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Un sitio que trabaja como tu mejor asesor',
      items: [
        { icon: 'layers', title: 'Catálogo con filtros', text: 'Por zona, precio, tipo y recámaras. Venta, renta y preventa en un solo lugar.' },
        { icon: 'eye', title: 'Fichas completas', text: 'Galería, mapa, metros, amenidades y forma de pago. Todo lo que hoy preguntan por WhatsApp.' },
        { icon: 'clock', title: 'Agenda de visitas', text: 'El cliente elige día y hora, y antes responde lo que necesitas saber para no perder el recorrido.' },
        { icon: 'search', title: 'Listo para Google', text: 'Páginas por zona y por desarrollo para aparecer cuando buscan casa en tu ciudad.' },
      ],
    },
    cases: {
      ids: ['morado-bienes-raices', 'esphabit', 'ciasa'],
      eyebrow: 'Casos inmobiliarios',
      title: 'Inmobiliarias y constructoras que ya trabajan con nosotros',
      description: 'Morado Bienes Raíces: “Mando el link y me agendan cita. Ya no me preguntan más información”.',
    },
    guide: { label: '¿Cuánto cuesta un lead inmobiliario?', href: '/guias/cuanto-cuesta-un-lead-inmobiliario/' },
    related: [
      { label: 'Marketing inmobiliario', href: '/marketing-inmobiliario/' },
      { label: 'Marketing para desarrolladores inmobiliarios', href: '/marketing-para-desarrolladores-inmobiliarios/' },
      { label: 'Marketing inmobiliario en Querétaro', href: '/marketing-inmobiliario-queretaro/' },
      { label: 'Diseño web', href: '/diseno-web/' },
    ],
    faqs: [
      webPrice,
      { q: '¿Puedo subir y quitar propiedades yo?', a: 'Sí. Te queda un panel para dar de alta propiedades, cambiar precios y marcar las vendidas o rentadas, sin depender de nosotros.' },
      { q: '¿Sirve para un desarrollo en preventa?', a: 'Sí. Armamos una página por desarrollo con avances, planos, precios por etapa y agenda a sala de ventas, lista para recibir tráfico de anuncios.' },
      { q: '¿Aparece en Google?', a: 'Sale construido para Google desde el día uno, con páginas por zona y por tipo de propiedad. Subir en búsquedas competidas toma semanas o meses según tu ciudad.' },
      { q: '¿Me ayudan a conseguir compradores además del sitio?', a: 'Sí, es nuestra especialidad: campañas en Meta y Google con un embudo que filtra por presupuesto, zona y fecha de compra.' },
    ],
  },
  {
    path: '/paginas-web-para-abogados/',
    parent: web,
    seo: {
      title: 'Páginas Web para Abogados y Despachos | Neopoint',
      description: 'Páginas web para abogados y despachos legales: formales, claras y pensadas para generar confianza. Una página por área de práctica y consulta agendada. Caso: Milán y Silva.',
      serviceName: 'Páginas web para abogados',
    },
    hero: {
      eyebrow: 'Páginas web para abogados',
      h1: 'Páginas web para abogados y despachos que generan confianza',
      lead: 'Formal sin ser fría. Una página por área de práctica, quién atiende cada caso y cómo empezar. Para que el cliente llegue a la primera consulta con su asunto ya explicado.',
      promises: [['Áreas', 'una página por especialidad'], ['Confianza', 'trayectoria y equipo a la vista'], ['Consulta', 'agendada desde el sitio']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Tu trabajo es serio, pero en internet no se nota',
      items: [
        { title: 'Sin presencia o con una página vieja', text: 'El cliente te busca después de una recomendación y no encuentra nada, o encuentra algo que no da confianza.' },
        { title: 'Consultas que no son para ti', text: 'Te llaman por asuntos que no tomas, y los que sí tomas no saben que los atiendes.' },
        { title: 'Todo depende de recomendaciones', text: 'Funcionan, pero no se pueden programar. Un sitio bien hecho trabaja también cuando nadie te recomienda.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Un sitio que explica antes de que llamen',
      items: [
        { icon: 'scale', title: 'Una página por área de práctica', text: 'Familiar, sucesiones, corporativo, fiscal o laboral: cada una explica qué resuelves y cómo, y aparece en Google por sí sola.' },
        { icon: 'users', title: 'Equipo y trayectoria', text: 'Quién eres, tu experiencia y quién lleva cada asunto. Lo que el cliente necesita para confiar.' },
        { icon: 'funnel', title: 'Formulario que filtra', text: 'Tipo de caso y urgencia antes de la consulta. Solo te llegan asuntos que sí tomas.' },
        { icon: 'shield', title: 'Formal y seguro', text: 'Diseño sobrio, aviso de privacidad y datos protegidos. Como tu despacho.' },
      ],
    },
    cases: {
      ids: ['milan-y-silva-abogados', 'sccl', 'kelzab'],
      eyebrow: 'Despachos y consultoría',
      title: 'Firmas de servicios profesionales que ya trabajan con nosotros',
      description: 'Milán y Silva no tenía presencia digital; hoy tiene un sitio claro, formal y fácil de contactar.',
    },
    related: [
      { label: 'Marketing para abogados', href: '/marketing-para-abogados/' },
      { label: 'Asesoría patrimonial', href: '/marketing-para-asesores-patrimoniales/' },
      { label: 'Diseño web', href: '/diseno-web/' },
      { label: 'Posicionamiento SEO en Celaya', href: '/posicionamiento-seo-celaya/' },
    ],
    guide: { label: '¿Landing page o sitio web?', href: '/guias/landing-page-o-sitio-web/' },
    faqs: [
      webPrice,
      { q: '¿Qué debe tener la página web de un abogado?', a: 'Tus áreas de práctica explicadas en lenguaje claro, tu trayectoria, quién atiende, cómo es la primera consulta y una forma sencilla de agendarla. Y aviso de privacidad, porque vas a recibir datos sensibles.' },
      { q: '¿Puedo publicar casos o resultados?', a: 'Sí, respetando la confidencialidad: hablamos de tipos de asunto y de cómo trabajas, sin datos de tus clientes.' },
      { q: '¿Aparece en Google?', a: 'Sí. Cada área de práctica tiene su página, así que puedes aparecer cuando buscan “abogado de sucesiones en tu ciudad” y no solo con el nombre del despacho.' },
    ],
  },

  {
    path: '/paginas-web-industriales/',
    parent: web,
    seo: {
      title: 'Páginas Web para Empresas Industriales y Distribuidores | Neopoint',
      description: 'Páginas web industriales: catálogo por línea de producto, fichas técnicas y cotización en un paso para fabricantes, distribuidores y empresas de logística. Casos: Bajíopack, OmniClean y Fragui.',
      serviceName: 'Páginas web para empresas industriales',
    },
    hero: {
      eyebrow: 'Páginas web industriales',
      h1: 'Páginas web industriales que traen cotizaciones',
      lead: 'Para fabricantes, distribuidores y empresas de logística. El comprador de planta busca producto, ficha técnica y tiempos de entrega: tu sitio se los da y le deja pedir cotización en un paso.',
      promises: [['Catálogo', 'por línea y descargable'], ['Fichas', 'técnicas y medidas claras'], ['Cotización', 'por WhatsApp o formulario']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Tu planta es moderna, tu página no',
      items: [
        { title: 'Un sitio que no dice qué vendes', text: '“Calidad, servicio y compromiso”, pero ni un producto con medidas. El comprador se va con quien sí le muestra el catálogo.' },
        { title: 'Cotizaciones a ciegas', text: 'Llegan solicitudes sin producto, sin volumen y sin empresa. Tu equipo pierde horas preguntando lo básico.' },
        { title: 'Todo depende del vendedor de campo', text: 'Si nadie sale a visitar, no entran pedidos. El sitio debería vender también cuando el vendedor no está.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Un sitio que trabaja como tu mejor vendedor',
      items: [
        { icon: 'layers', title: 'Catálogo por línea', text: 'Productos por categoría, aplicación o industria, con catálogo en PDF descargable para el área de compras.' },
        { icon: 'box', title: 'Fichas técnicas', text: 'Medidas, materiales, presentaciones y mínimos de compra. Lo que hoy te preguntan por teléfono.' },
        { icon: 'funnel', title: 'Cotización en un paso', text: 'Producto, volumen, empresa y fecha antes de que la solicitud llegue a tu equipo. Por formulario o WhatsApp.' },
        { icon: 'search', title: 'Listo para Google', text: 'Una página por producto y por línea para aparecer cuando buscan lo que vendes en tu zona.' },
      ],
    },
    cases: {
      ids: ['bajiopack', 'tecno-carel', 'omniclean-robotics'],
      eyebrow: 'Casos industriales',
      title: 'Fabricantes y distribuidores que ya trabajan con nosotros',
      description: 'Bajíopack: “No lo veía tanto por el dinero. Lo que quería era un trabajo bien hecho.”',
    },
    related: [
      { label: 'Marketing industrial', href: '/marketing-industrial/' },
      { label: 'Tiendas en línea', href: '/tiendas-en-linea/' },
      { label: 'Diseño web en Celaya', href: '/paginas-web-celaya/' },
      { label: 'Diseño web', href: '/diseno-web/' },
    ],
    guide: { label: '¿Cuánto cuesta una página web en México?', href: '/guias/cuanto-cuesta-una-pagina-web-en-mexico/' },
    faqs: [
      webPrice,
      { q: '¿Qué debe tener la página web de una empresa industrial?', a: 'Tus productos con fichas técnicas, las industrias que atiendes, tu cobertura y tiempos de entrega, certificaciones o clientes que te respaldan y una forma rápida de pedir cotización. Todo pensado para el comprador de planta, que no tiene tiempo de buscar.' },
      { q: '¿Necesito tienda en línea?', a: 'Casi nunca: la mayoría de las ventas industriales se cotizan. Si vendes consumibles con precio fijo, como equipo de protección, podemos montar también la tienda.' },
      { q: '¿Puedo actualizar el catálogo yo?', a: 'Sí. Te queda un panel para dar de alta productos, cambiar fichas y subir el catálogo en PDF sin depender de nosotros.' },
      { q: '¿Me ayudan a conseguir clientes además del sitio?', a: 'Sí. Con campañas en Google para quien busca tu producto y un cotizador que filtra por volumen y empresa. Es nuestra especialidad de marketing industrial.' },
    ],
  },
  {
    path: '/paginas-web-para-constructoras/',
    parent: web,
    seo: {
      title: 'Páginas Web para Constructoras y Arquitectos | Neopoint',
      description: 'Páginas web para constructoras, despachos de arquitectura y contratistas: portafolio de obra con fotografía protagonista, proceso claro y cotización o cita desde el sitio. Casos: Orion Arquitectos, CIASA y AZAPRO.',
      serviceName: 'Páginas web para constructoras y arquitectos',
    },
    hero: {
      eyebrow: 'Páginas web para constructoras',
      h1: 'Páginas web para constructoras y arquitectos que muestran la obra',
      lead: 'Tu mejor argumento son los proyectos terminados. Un sitio donde la obra habla primero, el proceso se entiende y el cliente pide su cita o cotización sin dar vueltas.',
      promises: [['Portafolio', 'obra con fotos protagonistas'], ['Proceso', 'tiempos y etapas claras'], ['Cita', 'o cotización desde el sitio']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Tus obras son buenas, pero nadie las ve',
      items: [
        { title: 'Proyectos solo en tu Instagram', text: 'El cliente que llega por recomendación busca tu sitio y no encuentra cómo trabajas ni qué has construido.' },
        { title: 'Cotizaciones sin contexto', text: 'Piden precio sin terreno, sin metros y sin presupuesto. Respondes a todos igual y pocos avanzan.' },
        { title: 'Parecer chico frente a la competencia', text: 'Haces obra de primer nivel, pero en internet te ves igual que cualquiera. La primera impresión decide.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Un sitio a la altura de tu obra',
      items: [
        { icon: 'building', title: 'Portafolio de proyectos', text: 'Residencial, comercial e industrial, con fotos y renders grandes y una ficha por proyecto.' },
        { icon: 'ruler', title: 'Proceso explicado', text: 'De la primera reunión a la entrega: etapas, tiempos y qué necesitas tener listo.' },
        { icon: 'funnel', title: 'Cotización con filtro', text: 'Tipo de proyecto, terreno, metros y presupuesto antes de la primera reunión.' },
        { icon: 'search', title: 'Listo para Google', text: 'Páginas por servicio y por ciudad para aparecer cuando buscan constructora o arquitecto cerca.' },
      ],
    },
    cases: {
      ids: ['orion-arquitectos', 'ciasa', 'azapro-roofing'],
      eyebrow: 'Casos de construcción',
      title: 'Constructoras y despachos que ya trabajan con nosotros',
      description: 'AZAPRO Roofing: “Trabajé con cuatro compañías diferentes. Con ustedes, cada dólar valió la pena.”',
    },
    related: [
      { label: 'Marketing para arquitectos e interioristas', href: '/marketing-para-arquitectos/' },
      { label: 'Páginas web para inmobiliarias', href: '/paginas-web-para-inmobiliarias/' },
      { label: 'Marketing inmobiliario', href: '/marketing-inmobiliario/' },
      { label: 'Diseño web', href: '/diseno-web/' },
    ],
    guide: { label: '¿Landing page o sitio web?', href: '/guias/landing-page-o-sitio-web/' },
    faqs: [
      webPrice,
      { q: '¿Qué debe tener la página web de una constructora?', a: 'Proyectos terminados con buenas fotos, los servicios que ofreces, cómo es tu proceso, en qué zonas trabajas y una forma clara de pedir cita o cotización. Si tienes certificaciones o garantías, también.' },
      { q: '¿Y si no tengo fotos profesionales de mis obras?', a: 'Usamos renders y las mejores fotos que tengas, y te decimos qué proyectos conviene fotografiar primero. Un buen portafolio puede crecer con el tiempo.' },
      { q: '¿Sirve para contratistas y empresas de techos o remodelación?', a: 'Sí. AZAPRO Roofing, en Estados Unidos, es un ejemplo: páginas por zona de servicio, prueba de licencia y un botón para pedir inspección gratis.' },
      { q: '¿Aparece en Google?', a: 'Sí. Cada servicio y cada ciudad tiene su página, así que puedes aparecer cuando buscan “constructora en tu ciudad” y no solo con tu nombre.' },
    ],
  },
  {
    path: '/paginas-web-para-asesores-financieros/',
    parent: web,
    seo: {
      title: 'Páginas Web para Asesores Financieros y de Seguros | Neopoint',
      description: 'Páginas web para asesores financieros, de seguros y de planes de retiro: tu propuesta clara, confianza a la vista y citas agendadas desde la página. Casos reales: Inver.life y asesores de retiro.',
      serviceName: 'Páginas web para asesores financieros',
    },
    hero: {
      eyebrow: 'Páginas web para asesores financieros',
      h1: 'Páginas web para asesores financieros que llenan la agenda',
      lead: 'Seguros, planes de retiro e inversión. Una página que explica lo que haces sin tecnicismos, genera confianza y deja al prospecto agendar su cita en el mismo paso.',
      promises: [['Claridad', 'tu servicio sin tecnicismos'], ['Confianza', 'trayectoria y respaldo'], ['Citas', 'agendadas desde la página']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Vendes confianza, pero tu presencia digital no la transmite',
      items: [
        { title: 'Tu mercado natural se acabó', text: 'Familiares y conocidos ya te dijeron que sí o que no. Necesitas gente nueva que no te conoce.' },
        { title: 'Prospectos que no llegan a la cita', text: 'Piden información, les escribes y desaparecen. Entre el interés y la cita se pierde casi todo.' },
        { title: 'Un tema que nadie busca', text: 'Todos saben que necesitan un plan de retiro o un seguro, pero pocos lo buscan. Tu página tiene que despertar la urgencia sin asustar.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Una página que agenda por ti',
      items: [
        { icon: 'shield', title: 'Tu propuesta clara', text: 'Qué resuelves, para quién y cómo trabajas, en lenguaje que cualquiera entiende.' },
        { icon: 'users', title: 'Confianza a la vista', text: 'Tu trayectoria, la institución que te respalda y testimonios de clientes.' },
        { icon: 'clock', title: 'Agenda integrada', text: 'El prospecto elige día y hora y llega a la cita con su contexto, no como una lista de teléfonos.' },
        { icon: 'piggy', title: 'Diagnóstico o calculadora', text: 'Una herramienta corta, como un cálculo de retiro, que filtra y engancha antes de la cita.' },
      ],
    },
    cases: {
      ids: ['inver-life', 'asesores-plan-de-retiro', 'worthy-seguros'],
      eyebrow: 'Casos de asesores financieros',
      title: 'Asesores con la agenda llena',
      description: 'Más de 225 citas para una firma de retiro y 71 citas para cuatro asesores independientes, medidas en el sistema de seguimiento.',
    },
    related: [
      { label: 'Asesores financieros y patrimoniales', href: '/marketing-para-asesores-patrimoniales/' },
      { label: 'Prospectos para planes de retiro', href: '/prospectos-para-planes-de-retiro/' },
      { label: 'Marketing para agentes de seguros', href: '/marketing-para-agentes-de-seguros/' },
      { label: 'Diseño web', href: '/diseno-web/' },
    ],
    guide: { label: 'Cómo conseguir prospectos de seguros', href: '/guias/como-conseguir-prospectos-de-seguros/' },
    faqs: [
      webPrice,
      { q: '¿Necesito una página si trabajo con una aseguradora o institución?', a: 'Sí. La página de la institución vende la marca; la tuya vende a la persona que va a atender al cliente. Es lo que hace que te elijan a ti.' },
      { q: '¿Qué tan rápido se agendan citas?', a: 'Con anuncios funcionando, las primeras citas suelen llegar en las primeras semanas. En nuestros casos, entre uno de cada dos y tres de cada cuatro prospectos terminan agendando.' },
      { q: '¿Cumple con las reglas de Meta y Google para servicios financieros?', a: 'Sí. Los textos de la página y de los anuncios se arman dentro de las reglas de cada plataforma para que no te rechacen las campañas.' },
      adsBudget,
    ],
  },
  {
    path: '/paginas-web-para-clinicas/',
    parent: web,
    seo: {
      title: 'Páginas Web para Clínicas, Consultorios y Terapeutas | Neopoint',
      description: 'Páginas web para clínicas, consultorios y terapeutas: servicios explicados, confianza a la vista y citas agendadas en línea, con pagos si los necesitas. Casos: Psicología Integral, Sweet Spa y Holos888.',
      serviceName: 'Páginas web para clínicas y consultorios',
    },
    hero: {
      eyebrow: 'Páginas web para clínicas',
      h1: 'Páginas web para clínicas y consultorios con agenda en línea',
      lead: 'Para médicos, psicólogos, terapeutas y centros de bienestar. Tus servicios explicados con claridad, quién atiende y una agenda donde el paciente reserva, y si quieres, paga, sin llamar.',
      promises: [['Servicios', 'explicados sin tecnicismos'], ['Agenda', 'citas en línea 24/7'], ['Pagos', 'anticipo o pago completo']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Tu agenda depende de que contestes el teléfono',
      items: [
        { title: 'Citas solo por WhatsApp', text: 'Pasas el día respondiendo horarios y precios entre consulta y consulta. Los mensajes de la noche se quedan sin respuesta.' },
        { title: 'Pacientes que no llegan', text: 'Reservan sin compromiso y no se presentan. Cada hueco en la agenda es ingreso perdido.' },
        { title: 'Poca confianza en línea', text: 'El paciente te busca antes de su primera cita. Si no encuentra quién eres ni cómo trabajas, elige a otro.' },
      ],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Una página que cuida tu agenda',
      items: [
        { icon: 'heart', title: 'Servicios y tratamientos', text: 'Qué atiendes, cómo es la primera consulta y cuánto dura, explicado para el paciente.' },
        { icon: 'clock', title: 'Agenda en línea', text: 'El paciente ve tus horarios reales y reserva a cualquier hora, con recordatorios automáticos.' },
        { icon: 'shield', title: 'Pagos y anticipos', text: 'Cobro de anticipo o consulta completa al reservar, para que las citas se respeten.' },
        { icon: 'users', title: 'Quién atiende', text: 'Tu formación, tu equipo y tu enfoque. Lo que el paciente necesita para confiar antes de llegar.' },
      ],
    },
    cases: {
      ids: ['psicologia-integral', 'sweet-spa', 'agenda-holos888'],
      eyebrow: 'Casos de salud y bienestar',
      title: 'Consultorios y centros de bienestar que ya trabajan con nosotros',
      description: 'Sitios y agendas digitales con pagos para terapeutas, spas y centros de bienestar.',
    },
    related: [
      { label: 'Diseño web', href: '/diseno-web/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
      { label: 'Diseño web en Celaya', href: '/paginas-web-celaya/' },
      { label: 'Diseño web en Querétaro', href: '/paginas-web-queretaro/' },
    ],
    guide: { label: '¿Cuánto cuesta una página web en México?', href: '/guias/cuanto-cuesta-una-pagina-web-en-mexico/' },
    faqs: [
      webPrice,
      { q: '¿Puedo cobrar la consulta al reservar?', a: 'Sí. Puedes pedir un anticipo o el pago completo con tarjeta al agendar. Reduce mucho las faltas.' },
      { q: '¿Se conecta con mi calendario?', a: 'Sí. La agenda se sincroniza con tu Google Calendar para que no se crucen citas, y manda recordatorios al paciente.' },
      { q: '¿Qué pasa con los datos de mis pacientes?', a: 'El sitio lleva aviso de privacidad y solo pide los datos necesarios para la cita. No publicamos información de pacientes.' },
      { q: '¿Aparece en Google?', a: 'Sí. Cada servicio tiene su página, así que puedes aparecer cuando buscan “psicólogo” o “fisioterapeuta en tu ciudad”, no solo con tu nombre.' },
    ],
  },

  // ───────────── Marketing por giro ─────────────
  {
    path: '/marketing-para-abogados/',
    parent: patrimonial,
    seo: {
      title: 'Marketing para Abogados y Despachos | Neopoint',
      description: 'Marketing para abogados: anuncios y páginas por área de práctica que traen consultas de asuntos que sí tomas. Filtro por tipo de caso y urgencia antes de la primera cita.',
      serviceName: 'Marketing para abogados',
    },
    hero: {
      eyebrow: 'Marketing para abogados',
      h1: 'Marketing para abogados: consultas de asuntos que sí tomas',
      lead: 'Anuncios y páginas por área de práctica que llegan a quien ya tiene el problema. Un filtro por tipo de caso y urgencia, y la consulta agendada en tu calendario.',
      promises: [['Áreas', 'campañas por especialidad'], ['Filtro', 'tipo de caso y urgencia'], ['Agenda', 'primera consulta en tu calendario']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Mucha llamada, poca consulta que valga la pena',
      items: [
        { title: 'Consultas gratis que no avanzan', text: 'Gente que solo quería “una orientación” y nunca contrata. Tu tiempo se va en eso.' },
        { title: 'Asuntos que no son tu especialidad', text: 'Te buscan por todo y tú solo quieres cierto tipo de casos.' },
        { title: 'Publicidad que no se entiende', text: 'Anuncios genéricos de “despacho integral” que no le hablan a nadie en particular.' },
      ],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'Del problema legal a la consulta agendada',
      items: [
        { icon: 'target', title: 'Un anuncio por área', text: 'Sucesiones, familiar, corporativo, fiscal: cada uno habla del problema concreto que vive tu cliente.' },
        { icon: 'funnel', title: 'Filtro antes de la cita', text: 'Tipo de asunto, urgencia y si puede pagar la consulta. Solo agendan los que sí tomas.' },
        { icon: 'layers', title: 'Páginas por área de práctica', text: 'Para los anuncios y para Google: el cliente entiende qué resuelves antes de llamarte.' },
        { icon: 'chart', title: 'Costo por consulta', text: 'Sabes cuántas consultas te trae cada peso invertido y qué áreas convienen más.' },
      ],
    },
    cases: {
      ids: ['cerp-legal', 'milan-y-silva-abogados', 'inver-life'],
      eyebrow: 'Servicios que se venden con confianza',
      title: 'Despachos y asesores que ya trabajan con nosotros',
      description: 'El mismo método que llena la agenda de asesores de seguros y retiro, aplicado a tu despacho.',
    },
    related: [
      { label: 'Páginas web para abogados', href: '/paginas-web-para-abogados/' },
      { label: 'Asesoría patrimonial', href: '/marketing-para-asesores-patrimoniales/' },
      { label: 'Marketing para agentes de seguros', href: '/marketing-para-agentes-de-seguros/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
    ],
    guide: { label: '¿Qué es un embudo de ventas?', href: '/guias/que-es-un-embudo-de-ventas/' },
    faqs: [
      { q: '¿Los abogados pueden anunciarse en Facebook y Google?', a: 'Sí. Los servicios legales tienen reglas propias en cada plataforma, y armamos las campañas y los textos dentro de ellas para que no te las rechacen.' },
      { q: '¿Qué áreas de práctica funcionan mejor?', a: 'Las que atienden a personas con un problema concreto y urgente: sucesiones, familiar, laboral, migratorio. En corporativo y fiscal funciona mejor Google y contenido que te posicione.' },
      { q: '¿Necesito una página web para anunciarme?', a: 'Conviene. El anuncio lleva a una página del área de práctica que explica qué resuelves y deja agendar. Si no tienes, la armamos como parte del proyecto.' },
      adsBudget,
    ],
  },
  {
    path: '/marketing-para-agentes-de-seguros/',
    parent: patrimonial,
    seo: {
      title: 'Marketing para Agentes de Seguros | Prospectos y Citas | Neopoint',
      description: 'Marketing para agentes de seguros y promotorías: anuncios y embudos que traen prospectos nuevos y agendan citas. Caso real: 1 de cada 2 prospectos agendó, a $551 MXN por cita.',
      serviceName: 'Marketing para agentes de seguros',
    },
    hero: {
      eyebrow: 'Marketing para agentes de seguros',
      h1: 'Marketing para agentes de seguros: citas nuevas cada semana',
      lead: 'Cuando se acaba el mercado natural, necesitas gente nueva que quiera hablar contigo. Anuncios que despiertan la necesidad y un embudo que agenda la cita solo.',
      promises: [['1 de 2', 'prospectos agendó su cita'], ['$551', 'MXN por cita agendada'], ['26', 'citas en poco más de 3 meses']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Prospectar en frío cansa, y casi nunca alcanza',
      items: [
        { title: 'Mercado natural agotado', text: 'Familia, amigos y conocidos ya te dijeron que sí o que no. ¿Y ahora?' },
        { title: 'Bases que no contestan', text: 'Listas compradas, llamadas en frío y citas que se cancelan el mismo día.' },
        { title: 'Nadie busca un seguro', text: 'Todos saben que lo necesitan, casi nadie lo busca. El mensaje tiene que despertar la urgencia sin asustar.' },
      ],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'Del anuncio a la cita, sin llamadas en frío',
      items: [
        { icon: 'target', title: 'Anuncios por etapa de vida', text: 'Papás jóvenes, personas de 50 a 65, dueños de negocio. Cada uno con el mensaje que le importa.' },
        { icon: 'funnel', title: 'Filtro por edad e ingreso', text: 'Antes de agendar, el prospecto responde lo que necesitas para saber si califica.' },
        { icon: 'clock', title: 'Agenda en tu calendario', text: 'Elige día y hora en el mismo paso. Recordatorios por WhatsApp para que llegue.' },
        { icon: 'chart', title: 'Costo por cita', text: 'Sabes cuánto te cuesta cada cita y cuántas se vuelven póliza.' },
      ],
    },
    cases: {
      ids: ['worthy-seguros', 'inver-life', 'asesores-plan-de-retiro'],
      eyebrow: 'Casos de seguros y retiro',
      title: 'Asesores con la agenda llena',
      description: 'Números medidos en el sistema de seguimiento de cada cliente.',
    },
    guide: { label: 'Cómo conseguir prospectos de seguros', href: '/guias/como-conseguir-prospectos-de-seguros/' },
    related: [
      { label: 'Prospectos para planes de retiro', href: '/prospectos-para-planes-de-retiro/' },
      { label: 'Asesoría patrimonial', href: '/marketing-para-asesores-patrimoniales/' },
      { label: 'Marketing para abogados', href: '/marketing-para-abogados/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
    ],
    faqs: [
      { q: '¿Funciona para agentes independientes o solo para promotorías?', a: 'Para los dos. Worthy Seguros es un asesor independiente: uno de cada dos prospectos agendó su cita, a $551 MXN por cita, entre agosto y diciembre de 2026.' },
      { q: '¿Qué ramos funcionan mejor?', a: 'Vida, retiro y gastos médicos, porque se venden con una conversación. El anuncio abre la conversación; tú la cierras.' },
      { q: '¿Las campañas cumplen con las reglas de Meta?', a: 'Sí. Los anuncios de servicios financieros tienen reglas propias en Meta y Google. Armamos las campañas y los textos dentro de ellas para que no te los rechacen.' },
      adsBudget,
    ],
  },
  {
    path: '/prospectos-para-planes-de-retiro/',
    parent: patrimonial,
    seo: {
      title: 'Prospectos para Planes de Retiro (PPR) | Neopoint',
      description: 'Cómo conseguir prospectos para planes personales de retiro (PPR): anuncios, diagnóstico de retiro y agenda. Caso real: +225 citas en 9 meses y 1 de cada 2 prospectos agenda.',
      serviceName: 'Prospectos para planes de retiro',
    },
    hero: {
      eyebrow: 'Planes personales de retiro',
      h1: 'Prospectos para planes de retiro que sí llegan a la cita',
      lead: 'Un diagnóstico de retiro como primer paso, no una venta. El prospecto descubre cuánto le falta, y agenda contigo en el mismo paso.',
      promises: [['+225', 'citas en 9 meses'], ['+430', 'prospectos generados'], ['1 de 2', 'prospectos agenda']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Todos deberían ahorrar para su retiro. Casi nadie lo busca.',
      items: [
        { title: 'Un tema que se pospone', text: 'El retiro siempre parece lejano. Sin un mensaje que lo haga personal, nadie levanta la mano.' },
        { title: 'Prospectos que no califican', text: 'Gente sin capacidad de ahorro o fuera de edad, que te quita la tarde y no contrata.' },
        { title: 'Citas que se caen', text: 'Agendan por compromiso y no se presentan. Sin recordatorios, la mitad se pierde.' },
      ],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'El camino que llevó a Inver.life a más de 225 citas',
      items: [
        { icon: 'target', title: 'Anuncios con casos reales', text: 'Historias de personas como tu cliente, no gráficas de rendimiento. Así se vuelve personal.' },
        { icon: 'piggy', title: 'Diagnóstico de retiro', text: 'Unas preguntas sobre edad, ahorro actual y meta. El prospecto aprende algo y tú sabes si califica.' },
        { icon: 'clock', title: 'Agenda en el mismo paso', text: 'Quien califica elige día y hora ahí mismo. Sin esperar a que lo llames.' },
        { icon: 'chat', title: 'Recordatorios', text: 'Confirmación y recordatorios por WhatsApp para que la cita no se pierda.' },
      ],
    },
    cases: {
      ids: ['inver-life', 'asesores-plan-de-retiro', 'worthy-seguros'],
      eyebrow: 'Casos de retiro',
      title: 'Firmas de retiro con la agenda llena',
      description: 'Inver.life: +225 citas y 6 ventas cerradas de marzo a diciembre de 2026.',
    },
    guide: { label: 'Cómo conseguir prospectos de seguros', href: '/guias/como-conseguir-prospectos-de-seguros/' },
    related: [
      { label: 'Marketing para agentes de seguros', href: '/marketing-para-agentes-de-seguros/' },
      { label: 'Asesoría patrimonial', href: '/marketing-para-asesores-patrimoniales/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
    ],
    faqs: [
      { q: '¿Cómo conseguir prospectos para un PPR?', a: 'Con anuncios que hablan del retiro como una pregunta personal (“¿me va a alcanzar?”), un diagnóstico corto que filtra por edad y ahorro, y la agenda en el mismo paso. Es el embudo que usamos con Inver.life.' },
      { q: '¿A qué edad conviene anunciar un plan de retiro?', a: 'Depende de tu producto. Worthy Seguros se enfocó en personas de 50 a 65 años; otros asesores apuntan a profesionistas de 30 a 45. Lo definimos contigo según a quién le vendes mejor.' },
      { q: '¿Cuántas citas puedo esperar?', a: 'Depende de tu inversión y tu zona. Como referencia, Inver.life tuvo más de 225 citas en 9 meses, y en sus dos casos uno de cada dos prospectos agendó.' },
      adsBudget,
    ],
  },
  {
    path: '/marketing-para-desarrolladores-inmobiliarios/',
    parent: inmobiliario,
    seo: {
      title: 'Marketing para Desarrolladores Inmobiliarios | Neopoint',
      description: 'Marketing para desarrolladores inmobiliarios: campañas por etapa (lanzamiento, preventa, últimas unidades) y embudos que filtran por presupuesto y forma de pago. Caso: +600 prospectos.',
      serviceName: 'Marketing para desarrolladores inmobiliarios',
    },
    hero: {
      eyebrow: 'Desarrolladores inmobiliarios',
      h1: 'Marketing para desarrolladores inmobiliarios: vende tu preventa con datos',
      lead: 'Campañas por etapa del desarrollo y un embudo que filtra por presupuesto, forma de pago y plazo. Tu sala de ventas recibe citas, no curiosos.',
      promises: [['+600', 'prospectos para una preventa'], ['$48', 'MXN por resultado'], ['4%', 'de clics en promedio']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'El desarrollo avanza más rápido que las ventas',
      items: [
        { title: 'Lanzamientos que no despegan', text: 'Mucho render y poca cita. El interés del lanzamiento se apaga antes de la preventa.' },
        { title: 'Asesores con prospectos fríos', text: 'Listas enormes de gente que “solo quería ver precios”. Tu equipo se desgasta llamando.' },
        { title: 'Sin saber qué funciona', text: 'Portales, anuncios, ferias. No sabes cuál trae apartados y cuál solo gasta.' },
      ],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'Una campaña para cada etapa del desarrollo',
      items: [
        { icon: 'building', title: 'Lanzamiento, preventa y cierre', text: 'Cada etapa con su mensaje: ubicación y concepto, precio de preventa, últimas unidades.' },
        { icon: 'funnel', title: 'Filtro por forma de pago', text: 'Contado, crédito o enganche; presupuesto y plazo. Solo pasan los que pueden comprar.' },
        { icon: 'layers', title: 'Página del desarrollo', text: 'Avances, planos, amenidades y precios por etapa, lista para recibir el tráfico de los anuncios.' },
        { icon: 'chart', title: 'Costo por cita y por apartado', text: 'Si conectamos tu sistema de ventas, sabes cuánto te cuesta cada unidad vendida.' },
      ],
    },
    cases: {
      ids: ['invierte-terrenos', 'esphabit', 'morado-bienes-raices'],
      eyebrow: 'Casos inmobiliarios',
      title: 'Preventas y proyectos que ya trabajan con nosotros',
      description: 'Invierte Terrenos: más de 600 prospectos en más de un año colaborando.',
    },
    guide: { label: 'Facebook Ads para inmobiliarias', href: '/guias/facebook-ads-para-inmobiliarias/' },
    related: [
      { label: 'Marketing inmobiliario', href: '/marketing-inmobiliario/' },
      { label: 'Marketing inmobiliario en Querétaro', href: '/marketing-inmobiliario-queretaro/' },
      { label: 'Páginas web para inmobiliarias', href: '/paginas-web-para-inmobiliarias/' },
      { label: 'Marketing para arquitectos', href: '/marketing-para-arquitectos/' },
    ],
    faqs: [
      { q: '¿Cuánto cuesta un prospecto para una preventa?', a: 'Depende del ticket, la zona y la etapa. Como referencia, en Invierte Terrenos el costo por resultado ha sido de $48 MXN. Te damos un estimado para tu desarrollo en el diagnóstico.' },
      { q: '¿Trabajan con mi equipo de ventas o lo reemplazan?', a: 'Trabajamos con tu equipo. Nosotros llenamos la agenda de la sala de ventas; tus asesores cierran.' },
      { q: '¿Qué pasa con las reglas de Meta para anuncios de vivienda?', a: 'Los anuncios inmobiliarios tienen restricciones de segmentación en Meta. Armamos las campañas dentro de esas reglas y compensamos con el mensaje y el filtro del embudo.' },
      adsBudget,
    ],
  },
  {
    path: '/marketing-para-arquitectos/',
    parent: inmobiliario,
    seo: {
      title: 'Marketing para Arquitectos e Interioristas | Neopoint',
      description: 'Marketing para arquitectos e interioristas: portafolio que vende, anuncios con tu trabajo real y un filtro por terreno, metros y presupuesto antes de la primera reunión.',
      serviceName: 'Marketing para arquitectos e interioristas',
    },
    hero: {
      eyebrow: 'Arquitectos e interioristas',
      h1: 'Marketing para arquitectos e interioristas: clientes con proyecto y presupuesto',
      lead: 'Tu trabajo ya habla por ti. Lo ponemos frente a la gente que está por construir o remodelar, y filtramos antes de la primera reunión.',
      promises: [['Portafolio', 'que explica tu proceso'], ['Filtro', 'terreno, metros y presupuesto'], ['Reunión', 'con el proyecto ya entendido']],
    },
    pains: {
      eyebrow: 'Lo que pasa hoy',
      title: 'Mucho “me encanta tu trabajo”, poco contrato',
      items: [
        { title: 'Likes que no se vuelven proyectos', text: 'Tu Instagram se ve increíble, pero los mensajes son de estudiantes, colegas y curiosos.' },
        { title: 'Primeras reuniones que no avanzan', text: 'Gente sin terreno, sin presupuesto o que solo quería “ideas”. Horas de trabajo sin anticipo.' },
        { title: 'Depender de recomendaciones', text: 'Llegan buenos clientes, pero no puedes planear tu año con ellos.' },
      ],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'De tu portafolio a proyectos firmados',
      items: [
        { icon: 'layers', title: 'Portafolio que vende', text: 'Proyectos con antes y después, proceso, tiempos y rangos de inversión. Lo que el cliente quiere saber antes de llamarte.' },
        { icon: 'target', title: 'Anuncios con tu trabajo real', text: 'Nada de imágenes de banco. Tus espacios, frente a quien está por construir o remodelar en tu zona.' },
        { icon: 'ruler', title: 'Filtro por proyecto', text: 'Terreno propio, metros, tipo de espacio y presupuesto antes de agendar.' },
        { icon: 'handshake', title: 'Primera reunión con contexto', text: 'Llegas sabiendo qué quiere el cliente y si el proyecto es para ti.' },
      ],
    },
    cases: {
      ids: ['orion-arquitectos', 'ciasa', 'morado-bienes-raices'],
      eyebrow: 'Construcción e inmobiliario',
      title: 'Proyectos del sector que ya trabajan con nosotros',
    },
    guide: { label: '¿Landing page o sitio web?', href: '/guias/landing-page-o-sitio-web/' },
    related: [
      { label: 'Marketing inmobiliario', href: '/marketing-inmobiliario/' },
      { label: 'Marketing para desarrolladores inmobiliarios', href: '/marketing-para-desarrolladores-inmobiliarios/' },
      { label: 'Páginas web para inmobiliarias', href: '/paginas-web-para-inmobiliarias/' },
      { label: 'Diseño web', href: '/diseno-web/' },
    ],
    faqs: [
      { q: '¿Funciona para interioristas también?', a: 'Sí. Lo que cambia es el filtro: en arquitectura preguntamos por terreno y presupuesto de obra; en interiorismo, por tipo de espacio, alcance y presupuesto.' },
      { q: '¿Necesito tener fotos profesionales de mis proyectos?', a: 'Ayudan mucho. Si no las tienes, empezamos con renders y lo mejor que tengas, y planeamos fotos de los próximos proyectos.' },
      { q: '¿Instagram o Google?', a: 'Instagram para mostrar tu estilo a quien está por construir o remodelar; Google para quien ya busca “arquitecto en tu ciudad”. Normalmente usamos los dos.' },
      adsBudget,
    ],
  },
];
