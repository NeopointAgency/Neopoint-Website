/**
 * Industrias del portafolio. El orden de esta lista es el orden de las secciones
 * en /portafolio/. Cada proyecto declara la suya en el campo `industry`.
 */
export const industries = [
  { id: 'inmobiliario', label: 'Inmobiliario y construcción' },
  { id: 'industria', label: 'Industria, logística y transporte' },
  { id: 'consumo', label: 'Marcas y comercio' },
  { id: 'seguros', label: 'Asesores financieros, seguros y legal' },
  { id: 'salud', label: 'Salud y bienestar' },
  { id: 'educacion', label: 'Educación y cursos' },
  { id: 'servicios', label: 'Servicios profesionales' },
  { id: 'arte', label: 'Arte y diseño' },
] as const;

export type IndustryId = (typeof industries)[number]['id'];

export const industryIds = industries.map((i) => i.id) as [IndustryId, ...IndustryId[]];
