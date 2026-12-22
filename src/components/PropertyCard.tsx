import { ArrowRight, BedDouble, Bath, Star, Users } from 'lucide-react';
import { ui } from '../context/LanguageContext';
import { buildingOf, cityOf, propertyPath, propertyTitle, type PropertyRecord } from '../data/properties';
import { listingDetails, listingPhoto, listingSrcSet } from '../data/listings';
import { ImagePlaceholder } from './ImagePlaceholder';

interface PropertyCardProps {
  property: PropertyRecord;
  lang: 'es' | 'en';
}

export function formatBaths(value: number, lang: 'es' | 'en'): string {
  return `${value.toLocaleString(lang === 'es' ? 'es-DO' : 'en-US')} ${ui.properties.bathrooms[lang]}`;
}

/** Airbnb rating, shown only when there are at least 3 reviews (as Airbnb does). */
export function ratingOf(airbnbId: string) {
  const d = listingDetails[airbnbId];
  return d?.rating && (d.reviews ?? 0) >= 3 ? { value: d.rating, reviews: d.reviews! } : null;
}

export function PropertyCard({ property, lang }: PropertyCardProps) {
  const t = (field: { es: string; en: string }) => field[lang];
  const details = listingDetails[property.airbnbId];
  const cover = details?.photos[0];
  const name = propertyTitle(property, lang);
  const rating = ratingOf(property.airbnbId);
  const bedLabel =
    lang === 'es'
      ? `${property.bedrooms} ${property.bedrooms === 1 ? 'habitación' : 'habitaciones'}`
      : `${property.bedrooms} ${property.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-beige/40">
        {cover || property.image ? (
          <img
            src={cover ? listingPhoto(property.airbnbId, cover, 720) : property.image}
            srcSet={cover ? listingSrcSet(property.airbnbId, cover) : undefined}
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 92vw"
            alt={lang === 'es' ? `${name}, ${buildingOf(property)}` : `${name}, ${buildingOf(property)}`}
            loading="lazy"
            decoding="async"
            width={720}
            height={540}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <ImagePlaceholder label={t(ui.properties.imagePlaceholder)} />
        )}
        {rating && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-warm-white/95 px-2.5 py-1 text-xs font-semibold text-charcoal shadow-sm">
            <Star size={12} className="fill-gold text-gold" aria-hidden="true" />
            {rating.value.toFixed(2)}
            <span className="sr-only">
              {lang === 'es' ? `de 5 en Airbnb, ${rating.reviews} reseñas` : `out of 5 on Airbnb, ${rating.reviews} reviews`}
            </span>
          </span>
        )}
        {property.unlisted && (
          <span className="absolute right-3 top-3 rounded-full bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium text-warm-white">
            {lang === 'es' ? 'Reserva por WhatsApp' : 'Book on WhatsApp'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
          {buildingOf(property)} · {cityOf(property)}
        </p>
        <h3 className="mt-1.5 text-lg font-medium leading-snug text-charcoal">
          {/* The whole card opens the apartment page. */}
          <a
            href={propertyPath(property)}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold"
          >
            {name}
          </a>
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-charcoal/70">
          {property.guests ? (
            <li className="flex items-center gap-1.5">
              <Users size={15} className="text-gold-dark" aria-hidden="true" />
              {lang === 'es' ? `Hasta ${property.guests}` : `Up to ${property.guests}`}
            </li>
          ) : null}
          <li className="flex items-center gap-1.5">
            <BedDouble size={15} className="text-gold-dark" aria-hidden="true" />
            {bedLabel}
          </li>
          {property.bathrooms ? (
            <li className="flex items-center gap-1.5">
              <Bath size={15} className="text-gold-dark" aria-hidden="true" />
              {formatBaths(property.bathrooms, lang)}
            </li>
          ) : null}
        </ul>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest">
          {lang === 'es' ? 'Ver detalles' : 'View details'}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
