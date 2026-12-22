/**
 * Título, descripción e imagen de cada página para Google y para la vista
 * previa al compartir. Se usa en el navegador (useSeo) y al compilar, cuando
 * se genera el HTML de cada dirección (scripts/prerender.mjs).
 */
import { useEffect } from 'react';
import { SITE_URL } from './config';
import type { Lang } from './data/properties';
import { buildingOf, cityOf, propertyPath, propertyTitle, type PropertyRecord } from './data/properties';
import { listingDetails, listingPhoto } from './data/listings';
import type { PageId } from './routes';

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: object[];
}

const BRAND = 'Leev Luxury Stays';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

const pageMeta: Record<PageId, { title: Record<Lang, string>; description: Record<Lang, string> }> = {
  home: {
    title: {
      es: `${BRAND} | Apartamentos amueblados en Santiago, RD`,
      en: `${BRAND} | Furnished apartments in Santiago, DR`,
    },
    description: {
      es: 'Apartamentos y villas amueblados en Santiago, Moca y La Romana para estadías cortas y largas. Limpieza impecable, seguridad, parqueo y atención personalizada.',
      en: 'Furnished apartments and villas in Santiago, Moca and La Romana for short and long stays. Spotless cleaning, security, parking and personal attention.',
    },
  },
  stays: {
    title: { es: `Apartamentos amueblados en Santiago | ${BRAND}`, en: `Furnished apartments in Santiago | ${BRAND}` },
    description: {
      es: 'Explora 36 apartamentos y villas en Santiago, Moca y La Romana. Filtra por ciudad, habitaciones y huéspedes, y reserva por Airbnb o WhatsApp.',
      en: 'Browse 36 apartments and villas in Santiago, Moca and La Romana. Filter by city, bedrooms and guests, and book on Airbnb or WhatsApp.',
    },
  },
  services: {
    title: { es: `Servicios para huéspedes y propietarios | ${BRAND}`, en: `Services for guests and owners | ${BRAND}` },
    description: {
      es: 'Estadías cortas y largas con atención personalizada, y administración de apartamentos para propietarios en Santiago: publicación en Airbnb, reservas, huéspedes, limpieza y reportes.',
      en: 'Short and long stays with personal attention, and apartment management for owners in Santiago: Airbnb listing, bookings, guest care, cleaning and reports.',
    },
  },
  guide: {
    title: { es: `Guía de Santiago: qué hacer y dónde comer | ${BRAND}`, en: `Santiago guide: things to do and where to eat | ${BRAND}` },
    description: {
      es: 'Restaurantes, cafeterías, supermercados, centros comerciales y lugares de interés cerca de nuestros edificios en Santiago de los Caballeros.',
      en: 'Restaurants, cafés, supermarkets, malls and places of interest near our buildings in Santiago de los Caballeros.',
    },
  },
  gallery: {
    title: { es: `Galería | ${BRAND}`, en: `Gallery | ${BRAND}` },
    description: {
      es: 'Mira los espacios de nuestros apartamentos y edificios en Santiago antes de llegar.',
      en: 'See our apartments and buildings in Santiago before you arrive.',
    },
  },
  faq: {
    title: { es: `Preguntas frecuentes | ${BRAND}`, en: `Frequently asked questions | ${BRAND}` },
    description: {
      es: 'Reservas, llegada y salida, mascotas, parqueo, estadías largas y más. Respuestas claras antes de reservar con Leev.',
      en: 'Bookings, check-in and check-out, pets, parking, long stays and more. Clear answers before you book with Leev.',
    },
  },
};

const pagePaths: Record<PageId, string> = {
  home: '/',
  stays: '/estadias',
  services: '/servicios',
  guide: '/guia',
  gallery: '/galeria',
  faq: '/preguntas',
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: BRAND,
  url: SITE_URL,
  image: DEFAULT_IMAGE,
  logo: `${SITE_URL}/images/logo-leev.png`,
  telephone: '+1-849-214-8400',
  slogan: 'Su comodidad, nuestra prioridad.',
  sameAs: ['https://www.instagram.com/leev.do/', 'https://www.airbnb.com/users/show/438497780'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Santiago de los Caballeros',
    addressRegion: 'Santiago',
    addressCountry: 'DO',
  },
  areaServed: ['Santiago de los Caballeros', 'Moca', 'La Romana'],
  checkinTime: '17:00',
  checkoutTime: '13:00',
  petsAllowed: true,
};

export function pageSeo(page: PageId, lang: Lang): SeoMeta {
  const m = pageMeta[page];
  return {
    title: m.title[lang],
    description: m.description[lang],
    path: pagePaths[page],
    jsonLd: page === 'home' ? [organization] : undefined,
  };
}

export function propertySeo(p: PropertyRecord, lang: Lang): SeoMeta {
  const d = listingDetails[p.airbnbId];
  const name = propertyTitle(p, lang);
  const city = cityOf(p);
  const rooms =
    lang === 'es'
      ? `${p.bedrooms} ${p.bedrooms === 1 ? 'habitación' : 'habitaciones'}${p.guests ? `, hasta ${p.guests} huéspedes` : ''}`
      : `${p.bedrooms} ${p.bedrooms === 1 ? 'bedroom' : 'bedrooms'}${p.guests ? `, up to ${p.guests} guests` : ''}`;
  const description =
    lang === 'es'
      ? `${name} en ${buildingOf(p)}, ${city}: ${rooms}. Fotos, amenidades y reserva por Airbnb o WhatsApp con Leev Luxury Stays.`
      : `${name} at ${buildingOf(p)}, ${city}: ${rooms}. Photos, amenities and booking on Airbnb or WhatsApp with Leev Luxury Stays.`;
  const image = d?.photos[0] ? listingPhoto(p.airbnbId, d.photos[0], 1200) : p.image ?? DEFAULT_IMAGE;
  return {
    title: `${name} | ${BRAND}`,
    description,
    path: propertyPath(p),
    image,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': p.title.toLowerCase().includes('villa') ? 'House' : 'Apartment',
        name,
        url: `${SITE_URL}${propertyPath(p)}`,
        image: d ? d.photos.slice(0, 5).map((t) => listingPhoto(p.airbnbId, t, 1200)) : image,
        numberOfRooms: p.bedrooms,
        numberOfBedrooms: p.bedrooms,
        numberOfBathroomsTotal: p.bathrooms,
        occupancy: p.guests ? { '@type': 'QuantitativeValue', maxValue: p.guests } : undefined,
        address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: 'DO' },
        containedInPlace: { '@type': 'Place', name: buildingOf(p) },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: BRAND, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: lang === 'es' ? 'Estadías' : 'Stays', item: `${SITE_URL}/estadias` },
          { '@type': 'ListItem', position: 3, name, item: `${SITE_URL}${propertyPath(p)}` },
        ],
      },
    ],
  };
}

export function legalSeo(kind: 'privacy' | 'terms', lang: Lang): SeoMeta {
  const es = kind === 'privacy' ? 'Política de privacidad' : 'Términos y condiciones';
  const en = kind === 'privacy' ? 'Privacy policy' : 'Terms and conditions';
  return {
    title: `${lang === 'es' ? es : en} | ${BRAND}`,
    description:
      lang === 'es'
        ? `${es} del sitio web de Leev Luxury Stays.`
        : `${en} of the Leev Luxury Stays website.`,
    path: kind === 'privacy' ? '/privacy-policy' : '/terms-and-conditions',
  };
}

export function notFoundSeo(lang: Lang): SeoMeta {
  return {
    title: lang === 'es' ? `Página no encontrada | ${BRAND}` : `Page not found | ${BRAND}`,
    description: lang === 'es' ? 'Esta página no existe.' : 'This page does not exist.',
    path: '/404',
    noindex: true,
  };
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = value;
}

/** Keeps the tab title, description, canonical link and share preview in sync. */
export function useSeo(meta: SeoMeta) {
  useEffect(() => {
    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', SITE_URL + meta.path);
    setMeta('property', 'og:image', meta.image ?? DEFAULT_IMAGE);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', meta.image ?? DEFAULT_IMAGE);
    setMeta('name', 'robots', meta.noindex ? 'noindex' : 'index, follow');
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = SITE_URL + meta.path;
  }, [meta.title, meta.description, meta.path, meta.image, meta.noindex]);
}

export { SITE_URL };
