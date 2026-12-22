import { ArrowLeft } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import type { LegalSection } from '../data/legal';
import { legalSeo, useSeo } from '../seo';
import { analyticsEnabled } from '../utils/analytics';
import { Header } from './Header';
import { Footer } from './Footer';

interface LegalPageProps {
  kind: 'privacy' | 'terms';
  title: { es: string; en: string };
  sections: LegalSection[];
}

/** Shown in the privacy policy only while Google Analytics is switched on. */
const analyticsSection: LegalSection = {
  heading: { es: 'Estadísticas de visitas', en: 'Visit statistics' },
  body: {
    es: 'Usamos Google Analytics para conocer, de forma agregada, cuántas personas visitan el sitio y qué secciones usan (por ejemplo, clics hacia WhatsApp o Airbnb). Esta herramienta usa cookies y no recibe tu nombre ni tus datos de contacto.',
    en: 'We use Google Analytics to understand, in aggregate, how many people visit the site and which sections they use (for example, clicks to WhatsApp or Airbnb). This tool uses cookies and does not receive your name or contact details.',
  },
};

export function LegalPage({ kind, title, sections }: LegalPageProps) {
  const { lang, t } = useLang();
  useSeo(legalSeo(kind, lang));
  const shown = kind === 'privacy' && analyticsEnabled ? [...sections, analyticsSection] : sections;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-warm-white pt-[72px]">
        <article className="container-leev max-w-3xl py-16 lg:py-24">
          <a
            href="/"
            className="mb-8 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-charcoal/70 transition-colors hover:text-charcoal"
          >
            <ArrowLeft size={16} />
            {t(ui.legal.backHome)}
          </a>

          <h1 className="text-[32px] font-medium leading-tight text-charcoal sm:text-[40px]">{t(title)}</h1>
          <p className="mt-3 text-sm text-charcoal/50">{t(ui.legal.updated)}</p>

          <div className="mt-10 space-y-8">
            {shown.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-xl font-medium text-charcoal sm:text-2xl">{t(section.heading)}</h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal/75">{t(section.body)}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
