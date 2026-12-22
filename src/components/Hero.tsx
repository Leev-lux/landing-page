import { ArrowRight, Star } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { SLOGAN } from '../config';
import { stats } from '../data/stats';
import { scrollToSection } from '../utils/scroll';
import { Picture } from './Picture';

export function Hero() {
  const { lang, t } = useLang();
  const es = lang === 'es';

  return (
    <section id="inicio" className="relative overflow-hidden bg-cream pt-[72px]">
      <div className="container-leev grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-5">
          <p className="section-eyebrow">{t(ui.hero.eyebrow)}</p>
          <h1 className="text-[38px] font-medium leading-[1.08] tracking-[-0.01em] text-charcoal sm:text-[50px] lg:text-[58px] xl:text-[64px]">
            {t(ui.hero.title)}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/75 sm:text-lg">{t(ui.hero.text)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/estadias" className="btn-primary group">
              {t(ui.hero.primaryCta)}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#conoce"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('conoce');
              }}
              className="btn-outline"
            >
              {t(ui.hero.secondaryCta)}
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 border-t border-charcoal/10 pt-6">
            <div>
              <dt className="text-xs text-charcoal/60">{es ? 'Alojamientos' : 'Stays'}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-charcoal">{stats.stays}</dd>
            </div>
            <div>
              <dt className="text-xs text-charcoal/60">{es ? 'Ciudades' : 'Cities'}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-charcoal">{stats.cities}</dd>
            </div>
            <div>
              <dt className="text-xs text-charcoal/60">{es ? `${stats.reviews} reseñas` : `${stats.reviews} reviews`}</dt>
              <dd className="mt-1 flex items-center gap-1 font-display text-2xl font-semibold text-charcoal">
                <Star size={16} className="fill-gold text-gold" aria-hidden="true" />
                {stats.rating.toFixed(2)}
                <span className="sr-only">{es ? 'de calificación promedio en Airbnb' : 'average rating on Airbnb'}</span>
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-charcoal/50">
            {es ? 'Calificación promedio de nuestros anuncios en Airbnb.' : 'Average rating across our Airbnb listings.'}
          </p>
        </div>

        <div className="relative lg:col-span-7">
          <div className="overflow-hidden rounded-[28px] bg-beige/50">
            <Picture
              name="sala-vista-ciudad"
              widths={[640, 1160]}
              width={1160}
              height={869}
              sizes="(min-width: 1024px) 56vw, 92vw"
              alt={es ? 'Sala amplia de un apartamento Leev con vista a la ciudad' : 'Spacious living room of a Leev apartment with a city view'}
              className="aspect-[4/3] h-full w-full object-cover"
              priority
            />
          </div>
          <figure className="absolute -bottom-6 left-4 hidden w-[44%] max-w-[300px] rounded-2xl bg-warm-white p-2.5 shadow-[0_24px_50px_-28px_rgba(34,51,42,0.45)] sm:block lg:-left-10">
            <Picture
              name="entrada-edificio"
              widths={[480, 960]}
              width={960}
              height={638}
              sizes="300px"
              alt={es ? 'Entrada de una propiedad Leev' : 'Entrance of a Leev property'}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <figcaption className="px-1.5 pb-1 pt-2.5 font-display text-[15px] font-semibold italic text-forest">
              {t(SLOGAN)}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
