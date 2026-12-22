import { Camera, CalendarCheck2, Headset, MessageCircle, Sparkles, FileBarChart2, Plus } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { faqs } from '../data/content';
import { whatsappOwners } from '../data/properties';
import { stats } from '../data/stats';
import { Picture } from './Picture';

const icons = [Camera, CalendarCheck2, Headset, Sparkles, FileBarChart2];

/** Section for apartment owners who want Leev to manage their property. */
export function Owners() {
  const { lang, t } = useLang();
  const es = lang === 'es';
  const o = ui.communities.owners;
  const ownerFaqs = faqs.filter((f) => f.category === 'owners');

  return (
    <section id="propietarios" className="scroll-mt-20 bg-forest py-20 text-warm-white lg:py-28">
      <div className="container-leev">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{t(o.label)}</p>
            <h2 className="text-[30px] font-medium leading-tight sm:text-[38px] lg:text-[44px]">{t(o.title)}</h2>
            <p className="mt-6 text-base leading-relaxed text-warm-white/80 sm:text-lg">{t(o.intro)}</p>
            <p className="mt-4 text-base leading-relaxed text-warm-white/80">
              {es
                ? `Hoy cuidamos ${stats.stays} alojamientos en Santiago, Moca y La Romana, con una calificación promedio de ${stats.rating.toFixed(2)} en Airbnb.`
                : `Today we look after ${stats.stays} stays in Santiago, Moca and La Romana, with an average Airbnb rating of ${stats.rating.toFixed(2)}.`}
            </p>
            <a href={whatsappOwners} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">
              <MessageCircle size={16} aria-hidden="true" />
              {es ? 'Quiero administrar mi propiedad' : 'I want Leev to manage my property'}
            </a>
            <p className="mt-3 text-sm text-warm-white/60">
              {es ? 'Te respondemos por WhatsApp al 849-214-8400.' : 'We reply on WhatsApp at +1 849-214-8400.'}
            </p>
            <div className="mt-10 hidden overflow-hidden rounded-2xl lg:block">
              <Picture
                name="torre-exterior"
                widths={[480, 960]}
                width={960}
                height={638}
                sizes="35vw"
                alt={es ? 'Uno de los edificios donde se encuentran apartamentos Leev' : 'One of the buildings with Leev apartments'}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-xs font-semibold uppercase font-body tracking-[0.2em] text-warm-white/60">
              {es ? 'Lo que hacemos por ti' : 'What we take care of'}
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {o.items.map((item, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li key={item.en} className="rounded-2xl border border-warm-white/15 bg-warm-white/[0.04] p-5">
                    <Icon size={22} className="text-gold" aria-hidden="true" />
                    <p className="mt-3 text-base font-medium leading-snug">{t(item)}</p>
                  </li>
                );
              })}
            </ul>

            {ownerFaqs.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xs font-semibold uppercase font-body tracking-[0.2em] text-warm-white/60">
                  {es ? 'Preguntas de propietarios' : 'Owner questions'}
                </h3>
                <div className="mt-4 divide-y divide-warm-white/15 border-y border-warm-white/15">
                  {ownerFaqs.map((f) => (
                    <details key={f.question.en} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium [&::-webkit-details-marker]:hidden">
                        {t(f.question)}
                        <Plus size={18} className="shrink-0 text-gold transition-transform group-open:rotate-45" aria-hidden="true" />
                      </summary>
                      <p className="mt-3 text-[15px] leading-relaxed text-warm-white/75">{t(f.answer)}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
            <p className="mt-6 text-sm text-warm-white/55">
              {es
                ? 'Cada propiedad es distinta: conversamos contigo para explicarte cómo trabajamos y qué esperar, sin promesas de rentabilidad.'
                : 'Every property is different: we talk with you to explain how we work and what to expect, with no promised returns.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
