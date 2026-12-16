import type { IconName } from '../lib/icons';

/**
 * Especialidades: industrias donde Neopoint hace marketing de captación de clientes.
 * Cada una tiene su landing en /marketing-<slug>/ (ver src/pages/marketing-[especialidad]/),
 * enlazada desde el home, Generación de Leads, el footer y el sitemap.
 * El texto de cada landing es propio (no plantilla) para que Google la posicione por su búsqueda.
 */
export type Specialty = {
  /** Parte de la URL después de /marketing- */
  slug: string;
  /** Nombre corto de la especialidad (tarjetas, footer, chip del hero) */
  name: string;
  /** A quién atiende, en una línea */
  audience: string;
  /** Texto de la tarjeta en el home */
  card: string;
  icon: IconName;
  seo: { title: string; description: string; serviceType: string; keywords: string[] };
  hero: { h1: string; lead: string; stats: [string, string][] };
  pains: { title: string; text: string }[];
  segments: { icon: IconName; title: string; text: string; points: string[] }[];
  steps: { title: string; text: string }[];
  includes: { icon: IconName; title: string; description: string }[];
  /** Proyectos del portafolio que se muestran como casos (ids de la colección) */
  cases: { ids: string[]; eyebrow: string; title: string; description: string };
  /** Páginas y guías más específicas de la especialidad (enlazado interno) */
  children: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
};

export const specialtyHref = (s: Specialty) => `/marketing-${s.slug}/`;

const adsFaq = {
  q: '¿Cuánto debo invertir en anuncios?',
  a: 'Depende de tu ticket, tu zona y cuántos clientes nuevos puedes atender al mes. Te proponemos un rango en el diagnóstico. La pauta se paga directo a Meta y Google, y las cuentas son tuyas.',
};

export const specialties: Specialty[] = [
  {
    slug: 'inmobiliario',
    name: 'Inmobiliario y Diseño de Espacios',
    audience: 'Desarrolladores, arquitectos e interioristas',
    card: 'Preventas, proyectos residenciales y de interiores. Prospectos con presupuesto, zona y fecha de compra antes de la primera llamada.',
    icon: 'building',
    seo: {
      title: 'Marketing Inmobiliario para Desarrolladores, Arquitectos e Interioristas | Neopoint',
      description:
        'Marketing inmobiliario con dirección: campañas en Meta y Google y embudos que califican por presupuesto, zona y fecha de compra. Para desarrolladores, arquitectos e interioristas en México.',
      serviceType: 'Marketing inmobiliario',
      keywords: ['marketing inmobiliario', 'marketing para desarrolladores inmobiliarios', 'marketing para arquitectos', 'marketing para interioristas', 'leads inmobiliarios'],
    },
    hero: {
      h1: 'Marketing inmobiliario que trae compradores, no curiosos',
      lead: 'Para desarrolladores, despachos de arquitectura y estudios de interiorismo. Campañas y embudos que filtran por presupuesto, zona y fecha de compra antes de que el prospecto llegue a tu equipo.',
      stats: [['Presupuesto', 'filtrado antes de la cita'], ['Zona', 'solo donde tienes proyecto'], ['Fecha', 'cuándo piensa comprar']],
    },
    pains: [
      { title: 'Leads que no compran', text: 'Formularios llenos de gente que “solo quería ver precios” y un equipo de ventas cansado de llamar a quien no contesta.' },
      { title: 'Ciclos de venta largos', text: 'Un departamento o un proyecto de interiores no se decide en un día. Sin seguimiento, el prospecto se enfría y compra con otro.' },
      { title: 'Depender de recomendaciones', text: 'Los referidos son buenos, pero no se pueden programar. Cuando bajan, baja la obra.' },
    ],
    segments: [
      {
        icon: 'building',
        title: 'Desarrolladores inmobiliarios',
        text: 'Preventa y venta de departamentos, casas, lotes y terrenos de inversión.',
        points: ['Campañas por etapa: lanzamiento, preventa y últimas unidades', 'Filtro por presupuesto, forma de pago y plazo', 'Citas a sala de ventas o recorrido virtual'],
      },
      {
        icon: 'ruler',
        title: 'Arquitectura',
        text: 'Despachos que diseñan y construyen casas, residencias y proyectos comerciales.',
        points: ['Portafolio que explica tu proceso, tiempos y estilo', 'Filtro por terreno propio, metros y presupuesto de obra', 'Primera reunión con el proyecto ya entendido'],
      },
      {
        icon: 'sofa',
        title: 'Interiorismo',
        text: 'Estudios de diseño interior residencial, comercial y de hospitalidad.',
        points: ['Anuncios con tu trabajo real, no imágenes de banco', 'Filtro por tipo de espacio, alcance y presupuesto', 'Visitas o videollamadas con clientes decididos a invertir'],
      },
    ],
    steps: [
      { title: 'Un anuncio que muestra el proyecto', text: 'Renders, avances de obra y espacios terminados, con un mensaje claro: para quién es y cuánto cuesta empezar.' },
      { title: 'Un embudo que pregunta lo importante', text: 'Presupuesto, zona, forma de pago y cuándo piensa comprar. Quien no califica no llega a tu equipo.' },
      { title: 'Seguimiento hasta la visita', text: 'WhatsApp, recordatorios y material del proyecto para que el prospecto llegue a la cita y la cita se vuelva apartado o contrato.' },
    ],
    includes: [
      { icon: 'layers', title: 'Página del proyecto', description: 'Una página por desarrollo o servicio, rápida en el celular y lista para aparecer en Google.' },
      { icon: 'target', title: 'Campañas en Meta y Google', description: 'Donde tu comprador busca casa, terreno o quién le diseñe. Segmentadas por zona y nivel de ingreso.' },
      { icon: 'funnel', title: 'Embudo con filtro', description: 'Preguntas cortas que separan al comprador del curioso y agendan en tu calendario.' },
      { icon: 'chart', title: 'Panel de resultados', description: 'Prospectos, citas y costo por cita a la vista. Sin métricas de vanidad.' },
    ],
    children: [
      { label: 'Marketing para desarrolladores inmobiliarios', href: '/marketing-para-desarrolladores-inmobiliarios/' },
      { label: 'Marketing para arquitectos e interioristas', href: '/marketing-para-arquitectos/' },
      { label: 'Páginas web para inmobiliarias', href: '/paginas-web-para-inmobiliarias/' },
      { label: 'Marketing inmobiliario en Querétaro', href: '/marketing-inmobiliario-queretaro/' },
      { label: 'Guía: ¿cuánto cuesta un lead inmobiliario?', href: '/guias/cuanto-cuesta-un-lead-inmobiliario/' },
      { label: 'Guía: Facebook Ads para inmobiliarias', href: '/guias/facebook-ads-para-inmobiliarias/' },
    ],
    cases: {
      ids: ['morado-bienes-raices', 'invierte-terrenos', 'ciasa'],
      eyebrow: 'Casos inmobiliarios',
      title: 'Inmobiliarias y constructoras que ya trabajan con nosotros',
      description: 'Venta, preventa de terrenos y construcción: sitios y embudos que convierten visitas en citas.',
    },
    faqs: [
      { q: '¿Qué es el marketing inmobiliario?', a: 'Es atraer compradores para un desarrollo, un despacho de arquitectura o un estudio de interiores con anuncios, un sitio web y seguimiento. Nosotros lo enfocamos en una sola cosa: que lleguen citas con gente que tiene presupuesto y fecha para comprar.' },
      { q: '¿Trabajan con preventas?', a: 'Sí. Armamos campañas por etapa del desarrollo y un embudo que filtra por forma de pago y plazo. Invierte Terrenos lleva más de un año con nosotros y más de 600 prospectos generados.' },
      { q: '¿Sirve para arquitectos e interioristas, no solo para desarrolladores?', a: 'Sí. Lo que cambia es el filtro: en arquitectura preguntamos por terreno y presupuesto de obra; en interiorismo, por tipo de espacio y alcance. El método es el mismo.' },
      adsFaq,
      { q: '¿En qué ciudades trabajan?', a: 'En todo México, LATAM y Estados Unidos. Nuestra base está en Celaya, Guanajuato, y trabajamos con inmobiliarias de Celaya, Querétaro y San Miguel de Allende.' },
      { q: '¿Cuánto tarda en verse resultado?', a: 'Las primeras semanas son de aprendizaje. Los resultados suelen estabilizarse entre el primer y el segundo mes.' },
    ],
  },
  {
    slug: 'para-asesores-patrimoniales',
    name: 'Asesoría Patrimonial',
    audience: 'Seguros, retiro (PPR), inversión y despachos legales',
    card: 'Servicios que se venden con confianza. Citas con personas que ya saben qué buscan y tienen con qué contratarlo.',
    icon: 'shield',
    seo: {
      title: 'Marketing para Asesores Patrimoniales, Seguros y Abogados | Neopoint',
      description:
        'Clientes para asesores de seguros, planes de retiro (PPR), inversión y despachos legales. Embudos que califican y agendan citas en tu calendario. Casos reales: 1 de cada 2 prospectos agenda.',
      serviceType: 'Marketing para asesores patrimoniales',
      keywords: ['marketing para asesores patrimoniales', 'marketing para agentes de seguros', 'prospectos para PPR', 'marketing para asesores financieros', 'marketing para abogados'],
    },
    hero: {
      h1: 'Marketing para asesores patrimoniales que llena tu agenda de citas',
      lead: 'Seguros, planes de retiro, inversión y despachos legales. Vendes confianza: por eso el prospecto llega a tu cita entendiendo qué ofreces y con la decisión a medio tomar.',
      stats: [['1 de 2', 'prospectos agenda su cita'], ['+225', 'citas para un cliente de retiro'], ['$551', 'MXN por cita en seguros']],
    },
    pains: [
      { title: 'Mercado natural agotado', text: 'Familiares, amigos y conocidos ya te dijeron que sí o que no. Ahora necesitas gente nueva cada semana.' },
      { title: 'Prospectos que no contestan', text: 'Bases compradas, listas de teléfonos y citas que se cancelan. Mucho tiempo invertido, pocas ventas.' },
      { title: 'Un tema que nadie busca', text: 'Retiro, seguros, testamentos: todos saben que lo necesitan y casi nadie lo busca. El mensaje tiene que despertar la urgencia sin asustar.' },
    ],
    segments: [
      {
        icon: 'shield',
        title: 'Seguros',
        text: 'Agentes y promotorías de vida, gastos médicos mayores y seguros para empresas.',
        points: ['Campañas por producto y por etapa de vida', 'Filtro por edad, ingreso y qué quiere proteger', 'Citas con contexto: el asesor sabe qué preguntar'],
      },
      {
        icon: 'piggy',
        title: 'Retiro e inversión (PPR)',
        text: 'Planes personales de retiro, ahorro e inversión patrimonial.',
        points: ['Un diagnóstico de retiro como primer paso, no una venta', 'Filtro por edad, ahorro actual y meta', 'Agenda directa en tu calendario'],
      },
      {
        icon: 'scale',
        title: 'Despachos legales',
        text: 'Abogados en sucesiones, familiar, corporativo, fiscal y protección patrimonial.',
        points: ['Una página por área de práctica, lista para Google', 'Filtro por tipo de caso y urgencia', 'Primera consulta con el caso ya explicado'],
      },
    ],
    steps: [
      { title: 'Un anuncio que habla de la vida, no del producto', text: 'Casos reales y las preguntas que tu cliente ya se hace: ¿me alcanzará para retirarme?, ¿qué pasa con mi familia si me pasa algo?' },
      { title: 'Un diagnóstico que califica', text: 'En lugar de “déjanos tus datos”, unas preguntas cortas que filtran por edad, ingreso y necesidad, y dejan agendar en el mismo paso.' },
      { title: 'Recordatorios hasta la cita', text: 'Confirmación y recordatorios por WhatsApp para que la cita no se cancele y el prospecto llegue preparado.' },
    ],
    includes: [
      { icon: 'funnel', title: 'Embudo de citas', description: 'Diagnóstico corto, filtro y calendario en un solo paso. El prospecto agenda solo.' },
      { icon: 'target', title: 'Campañas en Meta y Google', description: 'Textos y segmentación dentro de las reglas de cada plataforma para servicios financieros y legales.' },
      { icon: 'layers', title: 'Sitio para tu marca o despacho', description: 'Formal, claro y pensado para generar confianza: quién eres, qué resuelves y cómo empezar.' },
      { icon: 'chart', title: 'Panel con costo por cita', description: 'Cuántos prospectos entran, cuántos agendan y cuánto te cuesta cada cita.' },
    ],
    children: [
      { label: 'Marketing para agentes de seguros', href: '/marketing-para-agentes-de-seguros/' },
      { label: 'Prospectos para planes de retiro', href: '/prospectos-para-planes-de-retiro/' },
      { label: 'Marketing para abogados', href: '/marketing-para-abogados/' },
      { label: 'Páginas web para abogados', href: '/paginas-web-para-abogados/' },
      { label: 'Guía: cómo conseguir prospectos de seguros', href: '/guias/como-conseguir-prospectos-de-seguros/' },
    ],
    cases: {
      ids: ['inver-life', 'worthy-seguros', 'milan-y-silva-abogados'],
      eyebrow: 'Casos de asesoría patrimonial',
      title: 'Asesores de retiro, seguros y abogados con la agenda llena',
      description: 'Números reales medidos en el sistema de seguimiento de cada cliente.',
    },
    faqs: [
      { q: '¿Qué es un asesor patrimonial?', a: 'Es quien ayuda a una persona o empresa a proteger y hacer crecer lo que tiene: seguros, retiro, inversión y la parte legal (testamentos, sucesiones, empresas). Si vendes cualquiera de estos servicios, esta especialidad es para ti.' },
      { q: '¿Funciona para agentes de seguros independientes?', a: 'Sí. Worthy Seguros es un asesor independiente: en poco más de tres meses, uno de cada dos prospectos agendó su cita, a $551 MXN por cita.' },
      { q: '¿Cómo consiguen prospectos para planes de retiro (PPR)?', a: 'Con anuncios que hablan del retiro como una pregunta personal y un diagnóstico corto que filtra y deja agendar. Para Inver.life eso significó más de 225 citas en 9 meses.' },
      { q: '¿Sirve para abogados?', a: 'Sí, sobre todo para despachos que atienden personas y empresas en temas de patrimonio: sucesiones, familiar, corporativo y fiscal. El embudo filtra por tipo de caso para que solo te lleguen asuntos que sí tomas.' },
      { q: '¿Las campañas cumplen con las reglas de Meta y Google?', a: 'Sí. Los anuncios de servicios financieros y legales tienen reglas propias. Armamos las campañas y los textos dentro de esas reglas para que no te los rechacen ni te bloqueen la cuenta.' },
      adsFaq,
    ],
  },
  {
    slug: 'para-agencias',
    name: 'Agencias de Marketing',
    audience: 'Agencias de contenido, de leads y consultores',
    card: 'Para agencias que hacen marketing para todos menos para sí mismas. Un sistema propio que trae clientes cada mes.',
    icon: 'megaphone',
    seo: {
      title: 'Captación de Clientes para Agencias de Marketing | Neopoint',
      description:
        'Cómo conseguir clientes para tu agencia de marketing: oferta, campañas, embudo y seguimiento para agencias de contenido, de generación de leads y consultores. Citas con dueños de negocio que sí pueden pagar.',
      serviceType: 'Captación de clientes para agencias de marketing',
      keywords: ['clientes para agencias de marketing', 'cómo conseguir clientes para mi agencia', 'marketing para agencias', 'leads para agencias de marketing', 'clientes para community managers'],
    },
    hero: {
      h1: 'Clientes para tu agencia de marketing, cada mes',
      lead: 'Para agencias de contenido, de generación de leads y consultores. Haces marketing para todos menos para ti: armamos el sistema que trae dueños de negocio a tu agenda.',
      stats: [['Oferta', 'clara en 5 segundos'], ['Filtro', 'por presupuesto mensual'], ['Agenda', 'llamadas con quien sí paga']],
    },
    pains: [
      { title: 'En casa de herrero…', text: 'Llenas la agenda de tus clientes, y la tuya depende de recomendaciones y de lo que vaya cayendo.' },
      { title: 'Prospectos que no pueden pagar', text: 'Emprendedores sin presupuesto que piden “una cotización”, comparan contra un freelancer barato y desaparecen.' },
      { title: 'Meses buenos y meses malos', text: 'Sin un flujo constante de prospectos no puedes contratar, planear ni crecer sin miedo.' },
    ],
    segments: [
      {
        icon: 'video',
        title: 'Agencias de contenido y redes',
        text: 'Community management, producción de video, reels y marca personal.',
        points: ['Un mensaje que te separa de las agencias de “posts bonitos”', 'Filtro por tamaño de negocio y presupuesto mensual', 'Llamadas con dueños que ya ven el valor del contenido'],
      },
      {
        icon: 'target',
        title: 'Agencias de generación de leads',
        text: 'Performance, Meta Ads, Google Ads y embudos de venta.',
        points: ['Tu propio embudo se vuelve tu mejor caso de éxito', 'Filtro por ticket del cliente y presupuesto de pauta', 'Citas con negocios listos para invertir en anuncios'],
      },
      {
        icon: 'users',
        title: 'Consultores y freelancers',
        text: 'Estrategas, diseñadores y especialistas que trabajan solos o en equipos chicos.',
        points: ['Una oferta fácil de explicar y de comprar', 'Un embudo simple que puedes mantener tú', 'Pocos prospectos, pero buenos'],
      },
    ],
    steps: [
      { title: 'Una oferta que se entiende en 5 segundos', text: 'Qué resultado das, a qué tipo de negocio y en cuánto tiempo. Sin “soluciones 360” ni listas de servicios.' },
      { title: 'Un embudo que filtra por presupuesto', text: 'Preguntas por giro, tamaño y presupuesto mensual antes de dar la cita. Fuera los que solo cotizan.' },
      { title: 'Seguimiento hasta la llamada de venta', text: 'Recordatorios y casos de éxito por WhatsApp para que el prospecto llegue a la llamada convencido.' },
    ],
    includes: [
      { icon: 'compass', title: 'Oferta y mensaje', description: 'Definimos contigo a quién le vendes, qué prometes y por qué tú. Es la base de todo lo demás.' },
      { icon: 'target', title: 'Campañas en Meta y Google', description: 'Frente a dueños de negocio del giro y el tamaño que mejor atiendes.' },
      { icon: 'funnel', title: 'Embudo y agenda', description: 'Página, filtro y calendario. Solo agendan los que cumplen tu perfil de cliente.' },
      { icon: 'chart', title: 'Panel con costo por llamada', description: 'Sabes cuánto te cuesta cada llamada de venta y cada cliente nuevo.' },
    ],
    children: [
      { label: 'Guía: cómo conseguir clientes para tu agencia', href: '/guias/como-conseguir-clientes-para-agencia-de-marketing/' },
      { label: 'Guía: qué es un embudo de ventas', href: '/guias/que-es-un-embudo-de-ventas/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
    ],
    cases: {
      ids: ['neored'],
      eyebrow: 'Vender marketing a empresas',
      title: 'Prospectos de empresa para servicios de marketing',
      description: 'NeoRed vende email marketing, WhatsApp Business y WiFi marketing a otras empresas. Así se ven nueve meses de campañas.',
    },
    faqs: [
      { q: '¿Por qué una agencia contrataría a otra agencia?', a: 'Por la misma razón por la que tus clientes te contratan a ti: no tienes tiempo de hacerlo para ti, y desde dentro cuesta ver tu propio mensaje. Nosotros nos enfocamos solo en traerte clientes; tú sigues haciendo el trabajo que vendes.' },
      { q: '¿Cómo consigo clientes para mi agencia de marketing?', a: 'Con una oferta clara para un tipo de negocio, anuncios frente a esos dueños, un embudo que filtra por presupuesto y seguimiento hasta la llamada. Es lo que armamos contigo, con números para saber cuánto te cuesta cada cliente.' },
      { q: '¿De quién son las campañas y los prospectos?', a: 'Tuyos desde el día uno: las cuentas publicitarias, el embudo y cada prospecto. Nuestro trabajo es tu captación, no tu cartera.' },
      { q: '¿Sirve para agencias pequeñas o freelancers?', a: 'Sí. Ajustamos el embudo y la pauta a cuántos clientes puedes atender. Muchas veces tres o cuatro clientes nuevos bien elegidos cambian el año.' },
      { q: '¿Qué necesito tener listo?', a: 'Un servicio que ya sepas entregar y, de preferencia, un caso o resultado que puedas mostrar. Si tu oferta no está ordenada, la trabajamos juntos en las primeras semanas.' },
      adsFaq,
    ],
  },
];
