import { useLang } from '../context/LanguageContext';
import { principles } from '../data/content';
import { SLOGAN } from '../config';
import { stats } from '../data/stats';
import { Picture } from './Picture';

/** "Conoce Leev": who we are and the Leev standard. */
export function AboutLeev() {
  const { lang, t } = useLang();
  const es = lang === 'es';

  return (
    <section id="conoce" className="scroll-mt-20 bg-warm-white py-20 lg:py-28">
      <div className="container-leev grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="section-eyebrow">{es ? 'Conoce Leev' : 'Meet Leev'}</p>
            <h2 className="text-[30px] font-medium leading-tight text-charcoal sm:text-[38px] lg:text-[44px]">
              {es ? 'Hospitalidad profesional, con trato de casa.' : 'Professional hospitality with a personal touch.'}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              {es
                ? `Leev Luxury Stays gestiona ${stats.stays} apartamentos y villas amueblados en Santiago, Moca y La Romana, para estadías cortas y largas. Nos ocupamos de cada detalle, de la reserva a la salida, para que tu única tarea sea disfrutar.`
                : `Leev Luxury Stays manages ${stats.stays} furnished apartments and villas in Santiago, Moca and La Romana, for short and long stays. We take care of every detail, from booking to check-out, so your only job is to enjoy it.`}
            </p>
            <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-2xl font-semibold italic leading-snug text-forest">
              {t(SLOGAN)}
            </blockquote>
            <div className="mt-10 hidden overflow-hidden rounded-2xl lg:block">
              <Picture
                name="sala-cortinas"
                widths={[640, 1160]}
                width={1160}
                height={879}
                sizes="40vw"
                alt={es ? 'Sala luminosa de un apartamento Leev' : 'Bright living room of a Leev apartment'}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            {es ? 'El estándar Leev' : 'The Leev standard'}
          </p>
          <ol className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {principles.map((pr, i) => (
              <li key={pr.title.en} className="grid gap-2 py-7 sm:grid-cols-[64px_1fr] sm:gap-6 sm:py-8">
                <span className="font-display text-lg font-semibold tabular-nums text-gold-dark" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl font-medium text-charcoal sm:text-[22px]">{t(pr.title)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-charcoal/70">{t(pr.description)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
