import type { IconName } from '../lib/icons';
import { cities } from './cities';

/**
 * Páginas locales «servicio + ciudad» (SEO local para Celaya y Querétaro).
 * Cada una tiene texto propio: Google castiga las páginas de ciudad que solo cambian el nombre.
 * Las de diseño web viven aparte en /paginas-web-<ciudad>/ (src/pages/paginas-web-[ciudad]/).
 * Para agregar una ciudad nueva: primero un caso o cliente real ahí, luego su entrada en cities.ts y aquí.
 */
export type LocalService = 'agencia' | 'publicidad' | 'seo' | 'inmobiliario';

export type LocalPage = {
  service: LocalService;
  city: string;
  path: string;
  /** Texto del enlace en footer y «Más servicios en …» */
  label: string;
  seo: { title: string; description: string; serviceName: string };
  hero: { h1: string; lead: string; promises: [string, string][] };
  offer: { eyebrow: string; title: string; description?: string; items: { icon: IconName; title: string; text: string; href?: string }[] };
  local: { title: string; text: string };
  cases: { ids: string[]; eyebrow: string; title: string; description?: string };
  faqs: { q: string; a: string }[];
};

const remote = (city: string) => ({
  q: `¿Atienden en persona en ${city}?`,
  a: 'Trabajamos de forma remota: reuniones por videollamada y avances por WhatsApp, con clientes del Bajío, de todo México y de Estados Unidos. Somos de Celaya, así que si el proyecto lo pide, nos vemos en persona.',
});

export const localPages: LocalPage[] = [
  // ───────────── Agencia de marketing digital (página central de cada ciudad) ─────────────
  {
    service: 'agencia',
    city: 'celaya',
    path: '/agencia-marketing-digital-celaya/',
    label: 'Marketing digital',
    seo: {
      title: 'Agencia de Marketing Digital en Celaya | Neopoint',
      description: 'Agencia de marketing digital en Celaya, Guanajuato: páginas web, publicidad en Facebook y Google y posicionamiento SEO para negocios que quieren clientes, no likes. Casos reales en Celaya.',
      serviceName: 'Agencia de marketing digital',
    },
    hero: {
      h1: 'Agencia de marketing digital en Celaya',
      lead: 'Somos de Celaya. Hacemos páginas web, anuncios y posicionamiento en Google para negocios del Bajío que quieren clientes, no likes.',
      promises: [['+60', 'negocios impulsados'], ['+20k', 'clientes potenciales generados'], ['5.0', 'en reseñas de Google']],
    },
    offer: {
      eyebrow: 'Qué hacemos en Celaya',
      title: 'Tres formas de traerte clientes, un solo equipo',
      description: 'Puedes empezar por una y sumar las otras cuando tenga sentido. Todo se mide en citas y ventas.',
      items: [
        { icon: 'layers', title: 'Páginas web', text: 'Un sitio que responde las dudas de tu cliente, carga rápido en el celular y lo lleva a escribirte.', href: '/paginas-web-celaya/' },
        { icon: 'target', title: 'Publicidad en Facebook y Google', text: 'Anuncios frente a la gente de Celaya que sí puede comprarte, con un filtro antes de que te escriban.', href: '/publicidad-digital-celaya/' },
        { icon: 'search', title: 'Posicionamiento SEO', text: 'Que cuando busquen tu servicio en Celaya, salgas tú: en el mapa y en los resultados.', href: '/posicionamiento-seo-celaya/' },
      ],
    },
    local: {
      title: 'Marketing digital para negocios de Celaya y alrededores',
      text: 'Celaya compra distinto que una gran ciudad: mucha recomendación, mucho WhatsApp y clientes que comparan en Google antes de llamar. Armamos tu marketing para ese camino.',
    },
    cases: {
      ids: ['bajiopack', 'sweet-spa', 'morado-bienes-raices'],
      eyebrow: 'Casos en Celaya',
      title: 'Negocios de Celaya que ya trabajan con nosotros',
      description: 'Empaque industrial, bienestar e inmobiliario. Puedes buscarlos en Google y comprobarlo.',
    },
    faqs: [
      { q: '¿Qué hace una agencia de marketing digital?', a: 'Te ayuda a conseguir clientes por internet: una página que convence, anuncios frente a la gente correcta y presencia en Google. Nosotros lo medimos en clientes y citas, no en likes.' },
      { q: '¿Cuánto cuesta una agencia de marketing en Celaya?', a: 'Depende de lo que necesites. Los proyectos web arrancan desde $18,000 MXN, y en publicidad la pauta se paga aparte, directo a Meta y Google. En el diagnóstico te damos una propuesta clara con todo lo que incluye.' },
      { q: '¿Con qué negocios de Celaya han trabajado?', a: 'Bajíopack (empaque industrial), Sweet Spa y Morado Bienes Raíces, entre otros. Sus casos están en nuestro portafolio.' },
      remote('Celaya'),
      { q: '¿Trabajan solo en Celaya?', a: 'No. También en Querétaro, el resto de México, LATAM y Estados Unidos.' },
    ],
  },
  {
    service: 'agencia',
    city: 'queretaro',
    path: '/agencia-marketing-digital-queretaro/',
    label: 'Marketing digital',
    seo: {
      title: 'Agencia de Marketing Digital en Querétaro | Neopoint',
      description: 'Agencia de marketing digital para negocios de Querétaro: páginas web, publicidad en Facebook y Google, posicionamiento SEO y marketing inmobiliario. Clientes medibles, no likes.',
      serviceName: 'Agencia de marketing digital',
    },
    hero: {
      h1: 'Agencia de marketing digital en Querétaro',
      lead: 'Querétaro crece rápido y tu competencia ya invierte en internet. Páginas web, anuncios y posicionamiento en Google para que el cliente te encuentre a ti primero.',
      promises: [['+60', 'negocios impulsados'], ['+1 mill', 'de pesos invertidos en pauta'], ['5.0', 'en reseñas de Google']],
    },
    offer: {
      eyebrow: 'Qué hacemos en Querétaro',
      title: 'Lo que necesita un negocio que compite en Querétaro',
      description: 'Más competencia significa que no basta con estar en internet: hay que convencer más rápido que el de al lado.',
      items: [
        { icon: 'layers', title: 'Páginas web', text: 'Sitios que se ven al nivel de tu precio y llevan a una sola acción: agendar o escribir.', href: '/paginas-web-queretaro/' },
        { icon: 'target', title: 'Publicidad en Facebook y Google', text: 'Campañas por zona, de Juriquilla a El Marqués, con un embudo que filtra a los curiosos.', href: '/publicidad-digital-queretaro/' },
        { icon: 'search', title: 'Posicionamiento SEO', text: 'Páginas por servicio y por zona, y tu perfil de Google trabajado para salir en el mapa.', href: '/posicionamiento-seo-queretaro/' },
        { icon: 'building', title: 'Marketing inmobiliario', text: 'Preventas, inmobiliarias, arquitectos e interioristas: prospectos con presupuesto y fecha de compra.', href: '/marketing-inmobiliario-queretaro/' },
      ],
    },
    local: {
      title: 'Marketing digital para negocios de Querétaro y su zona metropolitana',
      text: 'Mucha gente que compra en Querétaro llegó hace poco a la ciudad: no tiene a quién preguntarle y decide por lo que encuentra en Google y en redes. Ahí es donde te tiene que encontrar.',
    },
    cases: {
      ids: ['morado-bienes-raices', 'invierte-terrenos', 'inver-life'],
      eyebrow: 'Trabajo reciente',
      title: 'Sitios y campañas que ya están trayendo clientes',
      description: 'Inmobiliario en Querétaro y el Bajío, y embudos de citas que funcionan en todo México.',
    },
    faqs: [
      { q: '¿Por qué una agencia del Bajío y no una de la Ciudad de México?', a: 'Conocemos cómo compra la gente en Querétaro y el Bajío, y trabajamos sin capas de intermediarios: hablas directo con quien hace tu proyecto.' },
      { q: '¿Cuánto cuesta una agencia de marketing en Querétaro?', a: 'Los proyectos web arrancan desde $18,000 MXN. En publicidad, el manejo se cotiza según el alcance y la pauta se paga aparte, directo a Meta y Google. En el diagnóstico te decimos con claridad qué te conviene.' },
      { q: '¿Trabajan con desarrolladores inmobiliarios en Querétaro?', a: 'Sí, es una de nuestras especialidades: campañas por etapa del desarrollo y embudos que filtran por presupuesto, forma de pago y plazo.' },
      remote('Querétaro'),
      { q: '¿Qué resultados puedo esperar y en cuánto tiempo?', a: 'En 10 días ya tienes tu primera página en línea o tu campaña corriendo. Las campañas se estabilizan entre el primer y el segundo mes; el posicionamiento en Google toma de semanas a meses según tu giro.' },
    ],
  },

  // ───────────── Publicidad digital (Meta y Google Ads) ─────────────
  {
    service: 'publicidad',
    city: 'celaya',
    path: '/publicidad-digital-celaya/',
    label: 'Publicidad en Facebook y Google',
    seo: {
      title: 'Publicidad en Facebook y Google Ads en Celaya | Neopoint',
      description: 'Publicidad digital en Celaya: campañas en Facebook, Instagram y Google Ads segmentadas por zona, con un embudo que filtra prospectos. Sabes cuánto te cuesta cada cliente.',
      serviceName: 'Publicidad digital (Meta y Google Ads)',
    },
    hero: {
      h1: 'Publicidad en Facebook y Google para negocios de Celaya',
      lead: 'Anuncios que llegan a la gente de Celaya y alrededores que sí puede comprarte, con un filtro antes de que te escriban. Sabes cuánto te cuesta cada cliente.',
      promises: [['Zona', 'anuncios solo donde vendes'], ['Filtro', 'fuera curiosos y preguntones'], ['Costo', 'por cita, a la vista']],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'Anuncios que traen clientes, no mensajes de “¿precio?”',
      items: [
        { icon: 'map', title: 'Segmentación por zona', text: 'Celaya, Cortazar, Apaseo o un radio desde tu negocio. No pagas por gente que nunca va a ir.' },
        { icon: 'funnel', title: 'Un embudo que filtra', text: 'Antes de llegar a tu WhatsApp, el prospecto responde lo que necesitas saber: qué busca, cuándo y con qué presupuesto.' },
        { icon: 'chart', title: 'Costo por cliente a la vista', text: 'Un panel con prospectos, citas y cuánto te costó cada una. Sin métricas de vanidad.' },
      ],
    },
    local: {
      title: 'Publicidad para negocios de Celaya y la región',
      text: 'En una ciudad como Celaya, el anuncio correcto se ve muchas veces por la misma gente. Por eso el mensaje tiene que ser claro y el filtro, firme: pocos prospectos, pero buenos.',
    },
    cases: {
      ids: ['invierte-terrenos', 'worthy-seguros', 'inver-life', 'neored'],
      eyebrow: 'Campañas con números reales',
      title: 'Campañas que ya están llenando agendas',
      description: 'Inmobiliario, seguros, retiro y software: medidos en el sistema de seguimiento de cada cliente.',
    },
    faqs: [
      { q: '¿Qué me conviene más en Celaya, Facebook o Google?', a: 'Depende de cómo te buscan. Si la gente ya busca tu servicio (un spa, un abogado, una refaccionaria), Google. Si tienes que despertar el interés (un desarrollo, un seguro, un curso), Facebook e Instagram. Muchas veces son los dos.' },
      { q: '¿Cuánto debo invertir en publicidad en Celaya?', a: 'Depende de tu ticket y de cuántos clientes quieres al mes. En ciudades medianas como Celaya los anuncios suelen costar menos que en las grandes capitales. Te proponemos un rango en el diagnóstico; la pauta se paga directo a Meta y Google.' },
      { q: '¿Puedo anunciarme solo en ciertas colonias o municipios?', a: 'Sí. Segmentamos por radio desde tu negocio o por municipios, para que tu presupuesto se quede donde están tus clientes.' },
      { q: '¿De quién son las cuentas y los prospectos?', a: 'Tuyos. Las cuentas publicitarias, los datos y cada prospecto son de tu negocio desde el día uno.' },
      { q: '¿Cuánto tarda en verse resultado?', a: 'La campaña arranca en días. Las primeras semanas son de aprendizaje y los resultados suelen estabilizarse entre el primer y el segundo mes.' },
    ],
  },
  {
    service: 'publicidad',
    city: 'queretaro',
    path: '/publicidad-digital-queretaro/',
    label: 'Publicidad en Facebook y Google',
    seo: {
      title: 'Publicidad en Facebook y Google Ads en Querétaro | Neopoint',
      description: 'Campañas de Facebook, Instagram y Google Ads para negocios de Querétaro, segmentadas por zona y con un embudo que califica prospectos antes de que lleguen a ti.',
      serviceName: 'Publicidad digital (Meta y Google Ads)',
    },
    hero: {
      h1: 'Publicidad en Facebook y Google Ads en Querétaro',
      lead: 'De Juriquilla a Corregidora, anuncios frente a quien sí puede contratarte. Un embudo filtra a los curiosos y a ti solo te llegan citas.',
      promises: [['Zonas', 'Juriquilla, El Marqués, Corregidora…'], ['Filtro', 'presupuesto y urgencia'], ['Panel', 'costo por cita a la vista']],
    },
    offer: {
      eyebrow: 'Cómo lo hacemos',
      title: 'En un mercado competido, gana el que filtra mejor',
      items: [
        { icon: 'target', title: 'Mensaje para tu cliente, no para todos', text: 'Querétaro tiene públicos muy distintos por zona. El anuncio habla al que te conviene y deja fuera al resto.' },
        { icon: 'funnel', title: 'Embudo con preguntas', text: 'Presupuesto, zona y cuándo lo necesita. Quien no califica no llega a tu WhatsApp.' },
        { icon: 'chat', title: 'Seguimiento hasta la cita', text: 'Confirmación y recordatorios para que la cita no se pierda y el prospecto llegue preparado.' },
      ],
    },
    local: {
      title: 'Publicidad para negocios de Querétaro y su zona metropolitana',
      text: 'En Querétaro hay más anunciantes que en otras ciudades del Bajío, sobre todo en inmobiliario, salud y servicios. Pagar por clics sale caro; pagar por prospectos que califican, no.',
    },
    cases: {
      ids: ['inver-life', 'worthy-seguros', 'invierte-terrenos', 'neored'],
      eyebrow: 'Campañas con números reales',
      title: 'Embudos que convierten anuncios en citas',
      description: 'Resultados medidos en el sistema de seguimiento de cada cliente.',
    },
    faqs: [
      { q: '¿Es caro anunciarse en Querétaro?', a: 'Hay más competencia que en otras ciudades del Bajío, sobre todo en inmobiliario y salud. Por eso el filtro importa: pagas por prospectos que califican, no por clics. Te proponemos un presupuesto según tu ticket en el diagnóstico.' },
      { q: '¿Hacen campañas en Google Ads además de Facebook e Instagram?', a: 'Sí. Google funciona cuando la gente ya busca tu servicio; Meta, cuando hay que despertar el interés. Elegimos según tu giro y dónde está tu cliente.' },
      { q: '¿Puedo llegar a gente que se está mudando a Querétaro?', a: 'Sí. Podemos anunciarnos en Querétaro y también en las ciudades de donde suelen venir tus compradores, con un mensaje distinto para cada uno.' },
      { q: '¿De quién son las cuentas y los prospectos?', a: 'Tuyos desde el día uno: cuentas publicitarias, datos y prospectos.' },
      { q: '¿Cómo mido si está funcionando?', a: 'Con un panel de prospectos, citas y costo por cita. Si conectamos tu sistema de ventas, también ventas cerradas.' },
    ],
  },

  // ───────────── Posicionamiento SEO ─────────────
  {
    service: 'seo',
    city: 'celaya',
    path: '/posicionamiento-seo-celaya/',
    label: 'Posicionamiento SEO',
    seo: {
      title: 'Posicionamiento SEO en Celaya | Aparece en Google | Neopoint',
      description: 'Posicionamiento SEO en Celaya: que te encuentren en Google y en el mapa cuando buscan lo que vendes. SEO local, perfil de Google y páginas por servicio. Casos reales en Celaya.',
      serviceName: 'Posicionamiento SEO local',
    },
    hero: {
      h1: 'Posicionamiento SEO en Celaya: que te encuentren en Google',
      lead: 'Cuando alguien en Celaya busca lo que vendes, que salgas tú. Página, perfil de Google y contenido pensados para tu servicio y tu ciudad.',
      promises: [['Mapa', 'perfil de Google trabajado'], ['Páginas', 'por servicio y por zona'], ['IA', 'lista para ChatGPT y Gemini']],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'SEO local: lo que hace que Google te muestre en Celaya',
      items: [
        { icon: 'map', title: 'Perfil de Negocio de Google', text: 'Categorías, servicios, fotos y reseñas trabajados para salir en el mapa cuando buscan “cerca de mí”.' },
        { icon: 'layers', title: 'Páginas por servicio y por zona', text: 'Una página para cada cosa que vendes y cada zona donde la vendes: así es como Google entiende qué mostrar.' },
        { icon: 'bolt', title: 'Velocidad y datos para Google y la IA', text: 'Tu sitio sale con 90 o más en las pruebas de Google y con la información que leen ChatGPT y Gemini.' },
      ],
    },
    local: {
      title: 'Posicionamiento para negocios de Celaya y la región',
      text: 'En Celaya la competencia en Google todavía es baja en muchos giros. Quien hace bien su SEO hoy se queda con los primeros lugares por años.',
    },
    cases: {
      ids: ['bajiopack', 'sweet-spa'],
      eyebrow: 'Búscalos en Google',
      title: 'Negocios de Celaya que hoy encuentras en Google',
      description: 'Bajíopack apareció en primer lugar para sus productos en los primeros días al aire.',
    },
    faqs: [
      { q: '¿Qué es el posicionamiento SEO?', a: 'Es lograr que tu sitio aparezca en Google cuando alguien busca lo que vendes, sin pagar por cada clic. Se logra con una página bien hecha, contenido que responde lo que busca tu cliente y señales de confianza como reseñas y enlaces.' },
      { q: '¿Qué es el SEO local?', a: 'Es aparecer en el mapa de Google y en las búsquedas con tu ciudad: “spa en Celaya”, “abogado cerca de mí”. Depende sobre todo de tu perfil de Google, tus reseñas y que tu sitio tenga una página clara para cada servicio.' },
      { q: '¿En cuánto tiempo aparezco en Google en Celaya?', a: 'Tu sitio empieza a aparecer desde los primeros días al aire. Subir en búsquedas con más competencia toma semanas o meses según tu giro. En el diagnóstico te decimos qué esperar, sin promesas infladas.' },
      { q: '¿Me garantizan el primer lugar?', a: 'Nadie lo puede garantizar con honestidad. Lo que sí garantizamos es el trabajo: sitio con 90+ en las pruebas de Google, páginas para tus búsquedas principales y seguimiento de en qué lugar apareces.' },
      { q: '¿Necesito una página nueva?', a: 'No siempre. Revisamos la tuya; si su estructura no deja posicionar, la reconstruimos. Si no tienes, la armamos para posicionar desde el día uno.' },
    ],
  },
  {
    service: 'seo',
    city: 'queretaro',
    path: '/posicionamiento-seo-queretaro/',
    label: 'Posicionamiento SEO',
    seo: {
      title: 'Posicionamiento SEO en Querétaro | Neopoint',
      description: 'SEO en Querétaro para negocios que quieren aparecer en Google y en el mapa: páginas por servicio y por zona, perfil de Google y un sitio rápido, listo para Google y la IA.',
      serviceName: 'Posicionamiento SEO local',
    },
    hero: {
      h1: 'Posicionamiento SEO en Querétaro',
      lead: 'Cada año hay más negocios compitiendo en Google en Querétaro. Te ayudamos a aparecer cuando buscan tu servicio en tu zona, en el mapa y en los resultados.',
      promises: [['Zonas', 'una página por cada una'], ['Mapa', 'perfil de Google y reseñas'], ['90+', 'en las pruebas de Google']],
    },
    offer: {
      eyebrow: 'Qué incluye',
      title: 'Cómo se gana Google en una ciudad competida',
      items: [
        { icon: 'search', title: 'Lo que busca tu cliente, primero', text: 'Antes de escribir una línea, vemos qué busca la gente en Querétaro para tu giro y qué tan difícil es cada búsqueda.' },
        { icon: 'layers', title: 'Páginas por servicio y por zona', text: 'Juriquilla no busca igual que San Juan del Río. Cada zona importante tiene su página con contenido propio.' },
        { icon: 'map', title: 'Perfil de Google y reseñas', text: 'Tu perfil completo y un sistema simple para pedir reseñas a tus clientes, que es lo que más pesa en el mapa.' },
      ],
    },
    local: {
      title: 'SEO para negocios de Querétaro y su zona metropolitana',
      text: 'En Querétaro, buena parte de los compradores son nuevos en la ciudad y no tienen a quién pedir una recomendación: buscan en Google y eligen entre los primeros resultados.',
    },
    cases: {
      ids: ['bajiopack', 'sweet-spa', 'morado-bienes-raices'],
      eyebrow: 'En el Bajío',
      title: 'Negocios de la región que hoy encuentras en Google',
      description: 'Bajíopack apareció en primer lugar para sus productos en los primeros días al aire.',
    },
    faqs: [
      { q: '¿Cuánto tarda el SEO en Querétaro?', a: 'Las búsquedas con poca competencia pueden moverse en semanas. Las más peleadas, como inmobiliario o salud, toman meses. En el diagnóstico revisamos tus búsquedas y te decimos qué esperar.' },
      { q: '¿Puedo posicionar en Querétaro si mi negocio está en otra ciudad?', a: 'En los resultados normales de Google, sí: con páginas pensadas para Querétaro y sus zonas. Para salir en el mapa, Google pide que tengas ubicación o que atiendas en Querétaro.' },
      { q: '¿Qué es mejor, SEO o publicidad?', a: 'La publicidad trae clientes desde la primera semana; el SEO tarda más, pero después te sigue trayendo clientes sin pagar por cada clic. Lo ideal es arrancar con anuncios mientras el SEO crece.' },
      { q: '¿Me garantizan el primer lugar?', a: 'Nadie lo puede garantizar con honestidad. Garantizamos el trabajo: sitio con 90+ en las pruebas de Google, páginas para tus búsquedas principales y seguimiento de en qué lugar apareces.' },
      { q: '¿También me ayudan a aparecer en ChatGPT y Gemini?', a: 'Sí. Las IA leen tu sitio igual que Google: con información clara de qué haces, dónde y para quién. Lo dejamos listo para que te recomienden.' },
    ],
  },

  // ───────────── Especialidad × ciudad ─────────────
  {
    service: 'inmobiliario',
    city: 'queretaro',
    path: '/marketing-inmobiliario-queretaro/',
    label: 'Marketing inmobiliario',
    seo: {
      title: 'Marketing Inmobiliario en Querétaro | Neopoint',
      description: 'Marketing inmobiliario en Querétaro para desarrolladores, inmobiliarias, arquitectos e interioristas. Campañas y embudos que filtran por presupuesto, zona y fecha de compra.',
      serviceName: 'Marketing inmobiliario',
    },
    hero: {
      h1: 'Marketing inmobiliario en Querétaro',
      lead: 'Para desarrolladores, inmobiliarias, arquitectos e interioristas. Campañas y embudos que filtran por presupuesto, zona y fecha de compra, de Juriquilla a El Marqués.',
      promises: [['Preventa', 'campañas por etapa'], ['Filtro', 'presupuesto y forma de pago'], ['Citas', 'a sala de ventas o recorrido']],
    },
    offer: {
      eyebrow: 'Para quién es',
      title: 'Compradores para cada parte del mercado inmobiliario',
      description: 'Mismo método, distinto filtro. Más detalle en nuestra página de marketing inmobiliario.',
      items: [
        { icon: 'building', title: 'Desarrollos y preventas', text: 'Departamentos, casas y lotes en Zibatá, El Marqués, Juriquilla o Corregidora. Campañas de lanzamiento, preventa y últimas unidades.', href: '/marketing-inmobiliario/' },
        { icon: 'handshake', title: 'Inmobiliarias', text: 'Venta y renta con un catálogo que filtra y un solo camino: agendar visita o asesoría.', href: '/marketing-inmobiliario/' },
        { icon: 'sofa', title: 'Arquitectura e interiorismo', text: 'Clientes con terreno, proyecto y presupuesto, que llegan a la primera reunión sabiendo cómo trabajas.', href: '/marketing-inmobiliario/' },
      ],
    },
    local: {
      title: 'Marketing inmobiliario para Querétaro y su zona metropolitana',
      text: 'Querétaro es uno de los mercados inmobiliarios que más crece en el país, y muchos compradores vienen de otras ciudades. El anuncio tiene que hablarle al que se muda, al que invierte y al que ya vive aquí, cada uno con su mensaje.',
    },
    cases: {
      ids: ['morado-bienes-raices', 'invierte-terrenos', 'ciasa'],
      eyebrow: 'Casos inmobiliarios',
      title: 'Inmobiliarias y constructoras que ya trabajan con nosotros',
      description: 'Morado Bienes Raíces vende en Celaya, Querétaro y San Miguel de Allende.',
    },
    faqs: [
      { q: '¿Cómo vender una preventa en Querétaro?', a: 'Con campañas por etapa (lanzamiento, preventa y últimas unidades), un mensaje claro sobre ubicación y plusvalía, y un embudo que filtra por forma de pago y plazo antes de mandar al prospecto a tu sala de ventas.' },
      { q: '¿Pueden atraer compradores que vienen de otras ciudades?', a: 'Sí. Anunciamos en Querétaro y en las ciudades de donde vienen tus compradores, con un mensaje distinto para cada uno: el que se muda no pregunta lo mismo que el que invierte.' },
      { q: '¿Cuánto cuesta un lead inmobiliario?', a: 'Depende del ticket, la zona y la etapa del desarrollo. Como referencia, en la campaña de preventa de Invierte Terrenos el costo por resultado ha sido de $48 MXN. En el diagnóstico te damos un estimado para tu proyecto.' },
      { q: '¿Trabajan con inmobiliarias y no solo con desarrolladores?', a: 'Sí. Hicimos el sitio de Morado Bienes Raíces, que vende en Celaya, Querétaro y San Miguel de Allende: hoy mandan el link y les agendan cita.' },
      { q: '¿Cuánto debo invertir en anuncios?', a: 'Depende del número de unidades y del ticket. Te proponemos un rango en el diagnóstico. La pauta se paga directo a Meta y Google, y las cuentas son tuyas.' },
    ],
  },
];

/** Todos los enlaces locales de una ciudad (incluye la página de diseño web), en orden fijo. */
export function cityLinks(citySlug: string) {
  const order: LocalService[] = ['agencia', 'publicidad', 'seo', 'inmobiliario'];
  const pages = localPages
    .filter((p) => p.city === citySlug)
    .sort((a, b) => order.indexOf(a.service) - order.indexOf(b.service))
    .map((p) => ({ label: p.label, href: p.path }));
  return [pages[0], { label: 'Diseño web', href: `/paginas-web-${citySlug}/` }, ...pages.slice(1)].filter(Boolean);
}

export const localByCity = cities.map((c) => ({ city: c, links: cityLinks(c.slug) }));
