import type { ImageMetadata } from 'astro';
import omniclean from '../assets/social/reels/DQIfgi_DXt6.jpg';
import leads from '../assets/social/reels/DEdfCL_O7v9.jpg';
import web from '../assets/social/reels/DY5Cci0JnkQ.jpg';

/**
 * Reels elegidos a mano para la sección «Contenido». Cada tarjeta abre el reel en Instagram.
 * Para cambiar uno: guarda su portada (vertical 9:16) en src/assets/social/reels/ y edita esta lista.
 */
export type Reel = { url: string; cover: ImageMetadata; tag: string; title: string };

export const reels: Reel[] = [
  {
    url: 'https://www.instagram.com/reel/DQIfgi_DXt6/',
    cover: omniclean,
    tag: 'Caso · OmniClean Robotics',
    title: 'Un sitio a la altura de robots de limpieza industrial',
  },
  {
    url: 'https://www.instagram.com/reel/DEdfCL_O7v9/',
    cover: leads,
    tag: 'Caso · Prospectos calificados',
    title: 'De prospectos que no compraban a pedidos de más de $2,000 USD',
  },
  {
    url: 'https://www.instagram.com/reel/DY5Cci0JnkQ/',
    cover: web,
    tag: 'Consejo · Diseño web',
    title: 'Tu sitio recibe visitas que no se vuelven clientes',
  },
];
