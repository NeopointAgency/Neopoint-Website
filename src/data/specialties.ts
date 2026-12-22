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
  /** Color de la industria (#rrggbb): resplandor y acentos de su tarjeta en el home */
  accent: string;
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
    accent: '#c0703f',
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
      { label: 'Páginas web para constructoras y arquitectos', href: '/paginas-web-para-constructoras/' },
      { label: 'Marketing inmobiliario en Querétaro', href: '/marketing-inmobiliario-queretaro/' },
      { label: 'Guía: ¿cuánto cuesta un lead inmobiliario?', href: '/guias/cuanto-cuesta-un-lead-inmobiliario/' },
      { label: 'Guía: Facebook Ads para inmobiliarias', href: '/guias/facebook-ads-para-inmobiliarias/' },
    ],
    cases: {
      ids: ['morado-bienes-raices', 'esphabit', 'invierte-terrenos', 'orion-arquitectos', 'ciasa'],
      eyebrow: 'Casos inmobiliarios',
      title: 'Inmobiliarias, desarrolladores y constructoras que ya trabajan con nosotros',
      description: 'Venta, desarrollos de vivienda, preventa de terrenos y construcción: sitios y embudos que convierten visitas en citas.',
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
    slug: 'industrial',
    name: 'Sector Industrial',
    audience: 'Fabricantes, distribuidores, logística y transporte',
    card: 'Empresas que le venden a otras empresas. Sitios con catálogo y cotización en un paso, y prospectos de compras y planta que sí traen pedido.',
    icon: 'factory',
    accent: '#f2b705',
    seo: {
      title: 'Marketing Industrial y Páginas Web para Fabricantes, Distribuidores y Logística | Neopoint',
      description:
        'Marketing industrial B2B: sitios con catálogo y cotización, campañas en Google y Meta y seguimiento para fabricantes, distribuidores industriales, logística y transporte en México.',
      serviceType: 'Marketing industrial',
      keywords: ['marketing industrial', 'marketing B2B industrial', 'páginas web para empresas industriales', 'marketing para distribuidores', 'clientes para empresas de logística'],
    },
    hero: {
      h1: 'Marketing industrial que trae cotizaciones, no solo visitas',
      lead: 'Para fabricantes, distribuidores, empresas de logística y transporte. El comprador de planta busca ficha técnica, existencias y tiempos de entrega: le damos todo eso y un camino corto para pedir cotización.',
      stats: [['Catálogo', 'por línea y descargable'], ['Cotización', 'en un paso, por WhatsApp'], ['B2B', 'compras, planta y mantenimiento']],
    },
    pains: [
      { title: 'Un sitio que no vende', text: 'El comprador busca producto, ficha técnica y tiempos de entrega. Si tu sitio solo dice “calidad y servicio”, cotiza con otro.' },
      { title: 'Todo depende del vendedor de campo', text: 'Los pedidos llegan por visitas y recomendaciones. Cuando el vendedor no sale a la calle, no entra pedido.' },
      { title: 'Cotizaciones que no se cierran', text: 'Solicitudes sin volumen, sin fecha y sin empresa. Tu equipo pierde horas cotizando a quien solo compara precios.' },
    ],
    segments: [
      {
        icon: 'factory',
        title: 'Fabricantes y manufactura',
        text: 'Empaque, componentes, maquila y producto terminado para la industria.',
        points: ['Catálogo por línea de producto con fichas técnicas', 'Filtro por volumen, frecuencia de compra y zona de entrega', 'Cotizaciones con lo que tu equipo necesita para responder'],
      },
      {
        icon: 'box',
        title: 'Distribuidores y comercializadoras',
        text: 'Ferretería industrial, equipo de protección, refacciones y consumibles.',
        points: ['Productos por categoría y marca, fáciles de encontrar en Google', 'Cotización y WhatsApp en cada producto', 'Campañas para compradores recurrentes, no compras de una vez'],
      },
      {
        icon: 'truck',
        title: 'Logística, transporte y maquinaria',
        text: 'Fletes, transporte de carga, renta y venta de maquinaria y equipo.',
        points: ['Rutas, unidades y capacidad explicadas en una página', 'Filtro por tipo de carga, origen y destino', 'Solicitudes listas para cotizar el mismo día'],
      },
    ],
    steps: [
      { title: 'Un sitio que responde lo que pregunta compras', text: 'Catálogo, fichas técnicas, cobertura y tiempos de entrega, con certificaciones y clientes que respaldan. Rápido en el celular del comprador.' },
      { title: 'Campañas frente a quien compra', text: 'Google para quien busca tu producto hoy, y Meta para que gerentes de planta y de compras de tu zona te tengan presente.' },
      { title: 'Cotización y seguimiento', text: 'Formulario corto con producto, volumen y fecha, aviso inmediato por WhatsApp y seguimiento hasta la orden de compra.' },
    ],
    includes: [
      { icon: 'layers', title: 'Sitio con catálogo', description: 'Productos por categoría, fichas técnicas y catálogo descargable, listo para aparecer en Google.' },
      { icon: 'target', title: 'Campañas en Google y Meta', description: 'Búsquedas de producto con intención de compra y presencia de marca en tu zona industrial.' },
      { icon: 'funnel', title: 'Cotizador con filtro', description: 'Producto, volumen, empresa y fecha antes de que la solicitud llegue a tu equipo.' },
      { icon: 'chart', title: 'Panel de resultados', description: 'Solicitudes de cotización, costo por solicitud y de dónde vienen. Sin métricas de vanidad.' },
    ],
    children: [
      { label: 'Páginas web industriales', href: '/paginas-web-industriales/' },
      { label: 'Diseño web', href: '/diseno-web/' },
      { label: 'Generación de leads', href: '/generacion-de-leads/' },
      { label: 'Diseño web en Celaya', href: '/paginas-web-celaya/' },
      { label: 'Diseño web en Querétaro', href: '/paginas-web-queretaro/' },
      { label: 'Tiendas en línea', href: '/tiendas-en-linea/' },
    ],
    cases: {
      ids: ['bajiopack', 'tecno-carel', 'omniclean-robotics', 'epp', 'fragui', 'el-campeon', 'cano-transventas', 'sccl', 'cano-transportes'],
      eyebrow: 'Casos industriales',
      title: 'Fabricantes, distribuidores y transportistas que ya trabajan con nosotros',
      description: 'Empaque, robótica, equipo de protección, ferretería, refacciones, maquinaria y logística: sitios hechos para venderle a otras empresas.',
    },
    faqs: [
      { q: '¿Qué es el marketing industrial?', a: 'Es conseguir clientes para una empresa que le vende a otras empresas: fabricantes, distribuidores, logística o maquinaria. Se apoya en un sitio con catálogo, campañas frente a compradores y un proceso de cotización que no deja escapar solicitudes.' },
      { q: '¿Sirve si solo le vendo a empresas?', a: 'Sí, para eso está pensado. El sitio y las campañas hablan con compras, planta y mantenimiento, y el formulario pide empresa, volumen y fecha para que tu equipo cotice solo lo que vale la pena.' },
      { q: '¿Necesito una tienda en línea?', a: 'Casi nunca. La mayoría de las ventas industriales se cotizan. Armamos catálogo y cotización en un paso; si vendes consumibles con precio fijo, como equipo de protección, también podemos montar la tienda.' },
      { q: '¿Trabajan con empresas del Bajío?', a: 'Sí. Nuestra base está en Celaya y trabajamos con empresas de Celaya, Querétaro y todo el corredor industrial del Bajío, además del resto de México y Estados Unidos.' },
      adsFaq,
      { q: '¿Cuánto tarda en verse resultado?', a: 'El sitio empieza a trabajar desde que se publica. Las campañas tienen unas semanas de aprendizaje y suelen estabilizarse entre el primer y el segundo mes.' },
    ],
  },
  {
    slug: 'para-asesores-patrimoniales',
    name: 'Asesores Financieros y Patrimoniales',
    audience: 'Seguros, retiro (PPR), inversión y despachos legales',
    card: 'Servicios que se venden con confianza. Citas con personas que ya saben qué buscan y tienen con qué contratarlo.',
    icon: 'shield',
    accent: '#3a7bea',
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
      { label: 'Páginas web para asesores financieros', href: '/paginas-web-para-asesores-financieros/' },
      { label: 'Guía: cómo conseguir prospectos de seguros', href: '/guias/como-conseguir-prospectos-de-seguros/' },
    ],
    cases: {
      ids: ['inver-life', 'worthy-seguros', 'asesores-plan-de-retiro', 'cerp-legal', 'milan-y-silva-abogados'],
      eyebrow: 'Casos de asesores financieros y patrimoniales',
      title: 'Asesores de retiro, seguros y despachos legales con la agenda llena',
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
    accent: '#9466ff',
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
