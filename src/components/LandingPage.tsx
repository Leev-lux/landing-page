import { Header } from './Header';
import { Hero } from './Hero';
import { FeaturedStays } from './FeaturedStays';
import { AboutLeev } from './AboutLeev';
import { Communities } from './Communities';
import { SectionTeasers } from './SectionTeasers';
import { VirtualTours } from './VirtualTours';
import { Properties } from './Properties';
import { Services } from './Services';
import { Owners } from './Owners';
import { LeevStandard } from './LeevStandard';
import { SantiagoGuide } from './SantiagoGuide';
import { Gallery } from './Gallery';
import { FAQ } from './FAQ';
import { FinalCTA } from './FinalCTA';
import { Footer } from './Footer';
import { useLang, ui } from '../context/LanguageContext';
import { pageSeo, useSeo } from '../seo';
import type { PageId } from '../routes';

const titles: Record<Exclude<PageId, 'home'>, keyof typeof ui.nav> = {
  stays: 'stays',
  services: 'services',
  guide: 'guide',
  gallery: 'gallery',
  faq: 'faq',
};

export function LandingPage({ page }: { page: PageId }) {
  const { lang, t } = useLang();
  useSeo(pageSeo(page, lang));

  return (
    <>
      <Header current={page} />
      <main className={page === 'home' ? '' : 'pt-[72px]'}>
        {/* One main heading per page for Google and screen readers (the home page has it in the Hero). */}
        {page !== 'home' && page !== 'stays' && (
          <h1 className="sr-only">
            {t(ui.nav[titles[page]])} | Leev Luxury Stays
          </h1>
        )}
        {page === 'stays' && (
          <h1 className="sr-only">
            {lang === 'es' ? 'Apartamentos y villas amueblados en Santiago, Moca y La Romana' : 'Furnished apartments and villas in Santiago, Moca and La Romana'}
          </h1>
        )}
        {page === 'home' && (
          <>
            <Hero />
            <FeaturedStays />
            <AboutLeev />
            <Communities />
            <SectionTeasers />
          </>
        )}
        {page === 'stays' && (
          <>
            <Properties />
            <VirtualTours />
          </>
        )}
        {page === 'services' && (
          <>
            <Services />
            <Owners />
            <LeevStandard />
          </>
        )}
        {page === 'guide' && <SantiagoGuide />}
        {page === 'gallery' && <Gallery />}
        {page === 'faq' && <FAQ />}
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
