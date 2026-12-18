import { site } from './site';
import { specialties, specialtyHref } from './specialties';

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Portafolio', href: '/portafolio/' },
  { label: 'Diseño Web', href: '/diseno-web/' },
  { label: 'Generación de Leads', href: '/generacion-de-leads/' },
  { label: 'Nosotros', href: '/nosotros/' },
];

export const footerNav = {
  servicios: [
    { label: 'Diseño Web', href: '/diseno-web/' },
    { label: 'Generación de Leads', href: '/generacion-de-leads/' },
  ],
  especialidades: specialties.map((s) => ({ label: s.name, href: specialtyHref(s) })),
  empresa: [
    { label: 'Portafolio', href: '/portafolio/' },
    { label: 'Nosotros', href: '/nosotros/' },
    { label: 'Guías', href: '/guias/' },
    { label: site.attractleads.name, href: site.attractleads.url },
    { label: 'Agendar diagnóstico', href: site.bookingUrl },
  ],
  legal: [{ label: 'Política de privacidad', href: '/politica-privacidad/' }],
} as const;
