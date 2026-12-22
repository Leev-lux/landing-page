import { ArrowRight } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { featuredStays, stats } from '../data/stats';
import { PropertyCard } from './PropertyCard';

export function FeaturedStays() {
  const { lang } = useLang();
  const es = lang === 'es';
  const items = featuredStays(3);

  return (
    <section className="bg-warm-white py-20 lg:py-28" aria-labelledby="featured-title">
      <div className="container-leev">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow">{es ? 'Los favoritos de nuestros huéspedes' : 'Guest favorites'}</p>
            <h2 id="featured-title" className="text-[30px] font-medium leading-tight text-charcoal sm:text-[38px] lg:text-[44px]">
              {es ? 'Alojamientos mejor calificados' : 'Our top-rated stays'}
            </h2>
          </div>
          <a href="/estadias" className="btn-outline shrink-0 self-start sm:self-auto">
            {es ? `Ver los ${stats.stays} alojamientos` : `See all ${stats.stays} stays`}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {items.map((p) => (
            <PropertyCard key={p.airbnbId} property={p} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
