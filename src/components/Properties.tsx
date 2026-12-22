import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, SlidersHorizontal, X } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { buildingOf, cityOf, properties, whatsappPrefilled, type StayTag } from '../data/properties';
import { PropertyCard } from './PropertyCard';
import { track } from '../utils/analytics';

type Tipo = StayTag | 'todos';

const tipos: { id: Tipo; label: { es: string; en: string } }[] = [
  { id: 'todos', label: ui.stayTypes.all },
  { id: 'familias', label: ui.stayTypes.families },
  { id: 'ejecutivos', label: ui.stayTypes.executive },
  { id: 'escapadas', label: ui.stayTypes.getaways },
  { id: 'estadias-largas', label: ui.stayTypes.longStays },
];

/** Cities in the order they are shown, each with its buildings. */
const places = (() => {
  const map = new Map<string, Set<string>>();
  for (const p of properties) {
    const city = cityOf(p);
    if (!map.has(city)) map.set(city, new Set());
    map.get(city)!.add(buildingOf(p));
  }
  return [...map.entries()].map(([city, buildings]) => ({ city, buildings: [...buildings] }));
})();

const roomOptions = ['1', '2', '3'] as const; // "3" means 3 or more
const guestOptions = ['2', '4', '6'] as const; // at least this many guests

interface Filters {
  tipo: Tipo;
  /** '' | 'c:<city>' | 'b:<building>' */
  lugar: string;
  hab: string;
  huespedes: string;
}

const EMPTY: Filters = { tipo: 'todos', lugar: '', hab: '', huespedes: '' };

function filtersFromUrl(): Filters {
  if (typeof window === 'undefined') return EMPTY;
  const q = new URLSearchParams(window.location.search);
  const tipo = q.get('tipo');
  return {
    tipo: tipos.some((f) => f.id === tipo) ? (tipo as Tipo) : 'todos',
    lugar: q.get('lugar') ?? '',
    hab: roomOptions.includes(q.get('hab') as never) ? q.get('hab')! : '',
    huespedes: guestOptions.includes(q.get('huespedes') as never) ? q.get('huespedes')! : '',
  };
}

function matches(f: Filters, p: (typeof properties)[number]) {
  if (f.tipo !== 'todos' && !p.tags?.includes(f.tipo)) return false;
  if (f.lugar.startsWith('c:') && cityOf(p) !== f.lugar.slice(2)) return false;
  if (f.lugar.startsWith('b:') && buildingOf(p) !== f.lugar.slice(2)) return false;
  if (f.hab) {
    const n = Number(f.hab);
    if (n >= 3 ? (p.bedrooms ?? 0) < 3 : p.bedrooms !== n) return false;
  }
  if (f.huespedes && (p.guests ?? 0) < Number(f.huespedes)) return false;
  return true;
}

const selectClass =
  'h-11 w-full appearance-none rounded-xl border border-charcoal/15 bg-warm-white bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2322332A%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[length:12px] bg-[right_14px_center] bg-no-repeat pl-3.5 pr-9 text-sm text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold';

export function Properties() {
  const { lang, t } = useLang();
  const [f, setF] = useState<Filters>(EMPTY);

  // Read filters from the address after the first render (the page is also generated ahead of time).
  useEffect(() => {
    setF(filtersFromUrl());
    track('view_catalog');
    const onPop = () => setF(filtersFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const update = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next);
    track('filter_catalog', { ...patch });
    // Keep the address in sync so a filtered list can be shared.
    const q = new URLSearchParams();
    if (next.tipo !== 'todos') q.set('tipo', next.tipo);
    if (next.lugar) q.set('lugar', next.lugar);
    if (next.hab) q.set('hab', next.hab);
    if (next.huespedes) q.set('huespedes', next.huespedes);
    const qs = q.toString();
    window.history.replaceState({}, '', window.location.pathname + (qs ? `?${qs}` : ''));
  };

  const shown = useMemo(() => properties.filter((p) => matches(f, p)), [f]);
  const active = f.tipo !== 'todos' || f.lugar || f.hab || f.huespedes;
  const es = lang === 'es';

  return (
    <section id="propiedades" className="scroll-mt-20 bg-cream pb-20 pt-14 lg:pb-28 lg:pt-20">
      <div className="container-leev">
        <div className="max-w-3xl">
          <p className="section-eyebrow">{t(ui.properties.eyebrow)}</p>
          <h2 className="text-[30px] font-medium leading-tight text-charcoal sm:text-[38px] lg:text-[46px]">
            {t(ui.properties.title)}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">{t(ui.properties.intro)}</p>
        </div>

        {/* Filters */}
        <div className="mt-10 rounded-2xl border border-charcoal/10 bg-warm-white p-4 sm:p-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t(ui.stayTypes.label)}>
            {tipos.map((opt) => {
              const on = f.tipo === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => update({ tipo: opt.id })}
                  aria-pressed={on}
                  className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    on
                      ? 'border-forest bg-forest text-warm-white'
                      : 'border-charcoal/15 text-charcoal/75 hover:border-charcoal/40 hover:text-charcoal'
                  }`}
                >
                  {t(opt.label)}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid gap-3 border-t border-charcoal/10 pt-4 sm:grid-cols-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                {es ? 'Ubicación' : 'Location'}
              </span>
              <select className={selectClass} value={f.lugar} onChange={(e) => update({ lugar: e.target.value })}>
                <option value="">{es ? 'Todas las ubicaciones' : 'All locations'}</option>
                {places.map((pl) => (
                  <optgroup key={pl.city} label={pl.city}>
                    <option value={`c:${pl.city}`}>{es ? `Todo ${pl.city}` : `All of ${pl.city}`}</option>
                    {pl.buildings.length > 1 &&
                      pl.buildings.map((b) => (
                        <option key={b} value={`b:${b}`}>
                          {b}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                {es ? 'Habitaciones' : 'Bedrooms'}
              </span>
              <select className={selectClass} value={f.hab} onChange={(e) => update({ hab: e.target.value })}>
                <option value="">{es ? 'Cualquier cantidad' : 'Any'}</option>
                <option value="1">{es ? '1 habitación' : '1 bedroom'}</option>
                <option value="2">{es ? '2 habitaciones' : '2 bedrooms'}</option>
                <option value="3">{es ? '3 o más' : '3 or more'}</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                {es ? 'Huéspedes' : 'Guests'}
              </span>
              <select className={selectClass} value={f.huespedes} onChange={(e) => update({ huespedes: e.target.value })}>
                <option value="">{es ? 'Cualquier cantidad' : 'Any'}</option>
                {guestOptions.map((g) => (
                  <option key={g} value={g}>
                    {es ? `${g} o más` : `${g} or more`}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm text-charcoal/65" aria-live="polite">
            <SlidersHorizontal size={15} aria-hidden="true" />
            {es
              ? `${shown.length} ${shown.length === 1 ? 'alojamiento' : 'alojamientos'}`
              : `${shown.length} ${shown.length === 1 ? 'stay' : 'stays'}`}
          </p>
          {active && (
            <button
              type="button"
              onClick={() => update(EMPTY)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-forest underline-offset-4 hover:underline"
            >
              <X size={15} aria-hidden="true" />
              {es ? 'Quitar filtros' : 'Clear filters'}
            </button>
          )}
        </div>

        {shown.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {shown.map((property) => (
              <PropertyCard key={property.airbnbId} property={property} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-charcoal/20 px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold text-charcoal">
              {es ? 'No hay alojamientos con esos filtros' : 'No stays match those filters'}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
              {es
                ? 'Prueba con otra combinación, o escríbenos y te ayudamos a encontrar una opción.'
                : 'Try another combination, or message us and we will help you find an option.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => update(EMPTY)} className="btn-outline">
                {es ? 'Quitar filtros' : 'Clear filters'}
              </button>
              <a href={whatsappPrefilled} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        )}

        <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-relaxed text-charcoal/55">
          {t(ui.properties.note)}
        </p>
      </div>
    </section>
  );
}
