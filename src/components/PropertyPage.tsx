import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  Car,
  CheckCircle2,
  Clock,
  DoorOpen,
  Footprints,
  MapPin,
  MessageCircle,
  PawPrint,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import {
  buildingOf,
  cityOf,
  properties,
  propertyBySlug,
  propertyTitle,
  type PropertyRecord,
} from '../data/properties';
import { listingDetails } from '../data/listings';
import { amenities, amenityGroups } from '../data/amenities';
import { guideBuildings, guidePlaces, guideCategories } from '../data/guide';
import { estimate, haversineKm, mapsUrl } from '../utils/geo';
import { SITE_URL, propertySeo, useSeo } from '../seo';
import { track } from '../utils/analytics';
import { Header } from './Header';
import { Footer } from './Footer';
import { PhotoGallery } from './PhotoGallery';
import { PropertyCard, formatBaths, ratingOf } from './PropertyCard';

const WA = 'https://wa.me/18492148400?text=';

function whatsappFor(p: PropertyRecord, name: string, lang: 'es' | 'en') {
  const url = `${SITE_URL}/estadias/${p.slug}`;
  const text =
    lang === 'es'
      ? `Hola Leev, me interesa ${name}. ¿Está disponible para estas fechas: ? Somos __ personas. ${url}`
      : `Hi Leev, I'm interested in ${name}. Is it available for these dates: ? We are __ guests. ${url}`;
  return WA + encodeURIComponent(text);
}

export function PropertyPage({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const es = lang === 'es';
  const p = propertyBySlug(slug)!;
  const d = listingDetails[p.airbnbId];
  const name = propertyTitle(p, lang);
  const building = buildingOf(p);
  const city = cityOf(p);
  const rating = ratingOf(p.airbnbId);
  const [allAmenities, setAllAmenities] = useState(false);

  useSeo(propertySeo(p, lang));
  useEffect(() => {
    track('view_property', { property: p.slug });
  }, [p.slug]);

  const photos = d?.photos.length ? d.photos : [];
  const guideBuilding = guideBuildings.find((b) => b.name === building);

  const nearby = useMemo(() => {
    if (!guideBuilding) return [];
    return guidePlaces
      .filter((pl) => pl.category !== 'cars' && (!pl.only || pl.only.includes(guideBuilding.id)))
      .map((pl) => ({ ...pl, trip: estimate(haversineKm(guideBuilding.lat, guideBuilding.lng, pl.lat, pl.lng)) }))
      .sort((a, b) => a.trip.km - b.trip.km)
      .slice(0, 5);
  }, [guideBuilding]);

  // Most useful first (Wi-Fi, A/C, kitchen, pool, parking…), then the rest in the dictionary order.
  const PRIORITY = ['WI_FI', 'SNOWFLAKE', 'COOKING_BASICS', 'POOL', 'MAPS_CAR_RENTAL', 'GYM', 'WASHER', 'WORKSPACE', 'TV', 'BREAKFAST', 'JACUZZI', 'BEACH', 'PATIO_BALCONY', 'ELEVATOR'];
  const order = Object.keys(amenities);
  const rank = (c: string) => (PRIORITY.includes(c) ? PRIORITY.indexOf(c) : 100 + order.indexOf(c));
  const amenityList = (d?.amenities ?? [])
    .filter((code, i, arr) => amenities[code] && arr.indexOf(code) === i)
    .sort((a, b) => rank(a) - rank(b));
  const grouped = amenityGroups
    .map((g) => ({ ...g, items: amenityList.filter((c) => amenities[c].group === g.id) }))
    .filter((g) => g.items.length > 0);
  const PREVIEW = 10;

  const similar = properties
    .filter((o) => o.airbnbId !== p.airbnbId && buildingOf(o) === building)
    .slice(0, 3);
  const others =
    similar.length >= 3
      ? similar
      : [
          ...similar,
          ...properties.filter(
            (o) => o.airbnbId !== p.airbnbId && buildingOf(o) !== building && o.bedrooms === p.bedrooms && cityOf(o) === city,
          ),
        ].slice(0, 3);

  const facts = [
    p.guests ? { icon: Users, label: es ? `Hasta ${p.guests} huéspedes` : `Up to ${p.guests} guests` } : null,
    {
      icon: DoorOpen,
      label: es
        ? `${p.bedrooms} ${p.bedrooms === 1 ? 'habitación' : 'habitaciones'}`
        : `${p.bedrooms} ${p.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`,
    },
    p.beds ? { icon: BedDouble, label: `${p.beds} ${p.beds === 1 ? (es ? 'cama' : 'bed') : es ? 'camas' : 'beds'}` } : null,
    p.bathrooms ? { icon: Bath, label: formatBaths(p.bathrooms, lang) } : null,
  ].filter(Boolean) as { icon: typeof Users; label: string }[];

  const conditions = [
    {
      icon: Clock,
      title: es ? 'Llegada y salida' : 'Check-in and check-out',
      text: es
        ? 'Entrada de 5:00 p. m. a 10:00 p. m. y salida hasta la 1:00 p. m. Si llegas fuera de ese horario, avísanos y coordinamos.'
        : 'Check-in from 5:00 p.m. to 10:00 p.m. and check-out until 1:00 p.m. If you arrive outside those hours, let us know and we will arrange it.',
    },
    {
      icon: PawPrint,
      title: es ? 'Mascotas' : 'Pets',
      text: es
        ? 'Aceptamos mascotas. Avísanos al reservar que viajas con la tuya.'
        : 'Pets are welcome. Let us know when you book that you are travelling with yours.',
    },
    {
      icon: ShieldCheck,
      title: es ? 'Seguridad y parqueo' : 'Security and parking',
      text: es
        ? 'Todos nuestros edificios tienen seguridad y parqueo para huéspedes.'
        : 'All our buildings have security and guest parking.',
    },
  ];

  const waLink = whatsappFor(p, name, lang);

  const BookingCard = (
    <div className="rounded-2xl border border-charcoal/10 bg-warm-white p-6 shadow-[0_20px_50px_-30px_rgba(34,51,42,0.35)]">
      <p className="font-display text-xl font-semibold text-charcoal">
        {es ? 'Consulta disponibilidad' : 'Check availability'}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
        {p.unlisted
          ? es
            ? 'Este apartamento se reserva directamente con nuestro equipo. Escríbenos con tus fechas y número de huéspedes.'
            : 'This apartment is booked directly with our team. Message us with your dates and number of guests.'
          : es
            ? 'Mira fechas y tarifa al día en Airbnb, o escríbenos y te ayudamos a reservar.'
            : 'See up-to-date dates and rates on Airbnb, or message us and we will help you book.'}
      </p>
      <div className="mt-5 flex flex-col gap-3">
        {!p.unlisted && (
          <a href={p.airbnbUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
            {es ? 'Ver disponibilidad en Airbnb' : 'See availability on Airbnb'}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className={p.unlisted ? 'btn-primary w-full' : 'btn-outline w-full'}
        >
          <MessageCircle size={16} aria-hidden="true" />
          {es ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
        </a>
      </div>
      {rating && (
        <p className="mt-5 flex items-center gap-1.5 border-t border-charcoal/10 pt-4 text-sm text-charcoal/70">
          <Star size={14} className="fill-gold text-gold" aria-hidden="true" />
          <span className="font-semibold text-charcoal">{rating.value.toFixed(2)}</span>
          {es ? `· ${rating.reviews} reseñas en Airbnb` : `· ${rating.reviews} reviews on Airbnb`}
        </p>
      )}
    </div>
  );

  return (
    <>
      <Header current="stays" />
      <main className="bg-warm-white pt-[72px]">
        <div className="container-leev pb-20 pt-6 lg:pb-28 lg:pt-10">
          <nav aria-label={es ? 'Ruta' : 'Breadcrumb'} className="text-sm text-charcoal/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a href="/estadias" className="inline-flex min-h-[32px] items-center gap-1.5 hover:text-charcoal">
                  <ArrowLeft size={14} aria-hidden="true" />
                  {t(ui.nav.stays)}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>{building}</li>
            </ol>
          </nav>

          <header className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-[30px] font-medium leading-tight text-charcoal sm:text-[38px] lg:text-[44px]">{name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-charcoal/70">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-gold-dark" aria-hidden="true" />
                  {building}, {city}
                </span>
                {rating && (
                  <span className="inline-flex items-center gap-1">
                    <Star size={14} className="fill-gold text-gold" aria-hidden="true" />
                    <span className="font-semibold text-charcoal">{rating.value.toFixed(2)}</span>
                    <span>{es ? `(${rating.reviews} reseñas en Airbnb)` : `(${rating.reviews} Airbnb reviews)`}</span>
                  </span>
                )}
              </p>
            </div>
          </header>

          <div className="mt-6">
            {photos.length > 0 ? (
              <PhotoGallery airbnbId={p.airbnbId} photos={photos} name={name} lang={lang} />
            ) : p.image ? (
              <img src={p.image} alt={name} className="aspect-[16/9] w-full rounded-2xl object-cover" />
            ) : null}
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7 xl:col-span-8">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 border-b border-charcoal/10 pb-6 text-[15px] text-charcoal">
                {facts.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <Icon size={18} className="text-gold-dark" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <div className="mt-8 lg:hidden">{BookingCard}</div>

              {d?.about && (
                <section className="mt-10" aria-labelledby="about-title">
                  <h2 id="about-title" className="text-2xl font-medium text-charcoal">
                    {es ? 'Sobre el alojamiento' : 'About this place'}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-charcoal/75">{d.about[lang]}</p>
                </section>
              )}

              {grouped.length > 0 && (
                <section className="mt-12" aria-labelledby="amenities-title">
                  <h2 id="amenities-title" className="text-2xl font-medium text-charcoal">
                    {es ? 'Lo que ofrece' : 'What this place offers'}
                  </h2>
                  {allAmenities ? (
                    <div className="mt-6 grid gap-8 sm:grid-cols-2">
                      {grouped.map((g) => (
                        <div key={g.id}>
                          <h3 className="text-xs font-semibold uppercase font-body tracking-[0.16em] text-gold-dark">{t(g.label)}</h3>
                          <ul className="mt-3 space-y-2.5">
                            {g.items.map((c) => (
                              <li key={c} className="flex items-start gap-2.5 text-[15px] text-charcoal/80">
                                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                                {t(amenities[c].label)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {amenityList.slice(0, PREVIEW).map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-[15px] text-charcoal/80">
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                          {t(amenities[c].label)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {amenityList.length > PREVIEW && (
                    <button
                      type="button"
                      onClick={() => setAllAmenities((v) => !v)}
                      aria-expanded={allAmenities}
                      className="btn-outline mt-6 !px-5 !py-2.5"
                    >
                      {allAmenities
                        ? es
                          ? 'Mostrar menos'
                          : 'Show less'
                        : es
                          ? `Ver las ${amenityList.length} amenidades`
                          : `Show all ${amenityList.length} amenities`}
                    </button>
                  )}
                  <p className="mt-4 text-xs text-charcoal/50">
                    {es ? 'Según el anuncio del apartamento en Airbnb.' : 'As listed on the apartment’s Airbnb page.'}
                  </p>
                </section>
              )}

              <section className="mt-12" aria-labelledby="location-title">
                <h2 id="location-title" className="text-2xl font-medium text-charcoal">
                  {es ? 'Ubicación' : 'Location'}
                </h2>
                <p className="mt-3 text-base text-charcoal/75">
                  {building}, {city}, {es ? 'República Dominicana' : 'Dominican Republic'}.{' '}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${building}, ${city}, República Dominicana`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest underline underline-offset-4"
                  >
                    {es ? 'Ver en Google Maps' : 'View on Google Maps'}
                  </a>
                </p>
                {nearby.length > 0 && (
                  <>
                    <h3 className="mt-6 text-xs font-semibold uppercase font-body tracking-[0.16em] text-gold-dark">
                      {es ? 'Cerca del edificio' : 'Near the building'}
                    </h3>
                    <ul className="mt-3 divide-y divide-charcoal/10 rounded-2xl border border-charcoal/10">
                      {nearby.map((pl) => {
                        const Icon = pl.trip.mode === 'walk' ? Footprints : Car;
                        return (
                          <li key={pl.placeId} className="flex items-center justify-between gap-4 px-4 py-3">
                            <div className="min-w-0">
                              <a
                                href={mapsUrl(pl.name, pl.placeId)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block truncate py-1 text-[15px] font-medium text-charcoal hover:underline"
                              >
                                {pl.name}
                              </a>
                              <p className="text-xs text-charcoal/55">
                                {t(guideCategories.find((c) => c.id === pl.category)!.label)}
                              </p>
                            </div>
                            <span className="flex shrink-0 items-center gap-1.5 text-sm text-charcoal/65">
                              <Icon size={15} aria-hidden="true" />
                              {pl.trip.minutes} min
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    <a
                      href={`/guia?edificio=${guideBuilding!.id}`}
                      className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-forest underline-offset-4 hover:underline"
                    >
                      {es ? 'Ver la guía completa del edificio' : 'See the full guide for this building'}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <p className="mt-2 text-xs text-charcoal/50">
                      {es ? 'Tiempos aproximados.' : 'Approximate times.'}
                    </p>
                  </>
                )}
              </section>

              <section className="mt-12" aria-labelledby="conditions-title">
                <h2 id="conditions-title" className="text-2xl font-medium text-charcoal">
                  {es ? 'Antes de reservar' : 'Before you book'}
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {conditions.map(({ icon: Icon, title, text }) => (
                    <div key={title}>
                      <Icon size={20} className="text-gold-dark" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-semibold text-charcoal">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">{text}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-charcoal/60">
                  {es
                    ? 'Disponibilidad, tarifa y condiciones finales se confirman en Airbnb o con nuestro equipo al reservar.'
                    : 'Availability, rate and final conditions are confirmed on Airbnb or with our team when you book.'}{' '}
                  <a href="/preguntas" className="font-medium text-forest underline underline-offset-4">
                    {es ? 'Preguntas frecuentes' : 'FAQ'}
                  </a>
                </p>
              </section>
            </div>

            <aside className="hidden lg:col-span-5 lg:block xl:col-span-4">
              <div className="sticky top-24">{BookingCard}</div>
            </aside>
          </div>

          {others.length > 0 && (
            <section className="mt-20 border-t border-charcoal/10 pt-14" aria-labelledby="similar-title">
              <h2 id="similar-title" className="text-2xl font-medium text-charcoal sm:text-3xl">
                {similar.length > 0
                  ? es
                    ? `Más alojamientos en ${building}`
                    : `More stays at ${building}`
                  : es
                    ? 'También te puede interesar'
                    : 'You may also like'}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
                {others.map((o) => (
                  <PropertyCard key={o.airbnbId} property={o} lang={lang} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
