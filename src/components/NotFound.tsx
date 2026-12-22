import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { whatsappPrefilled } from '../data/properties';
import { notFoundSeo, useSeo } from '../seo';
import { Header } from './Header';
import { Footer } from './Footer';

export function NotFound() {
  const { lang } = useLang();
  const es = lang === 'es';
  useSeo(notFoundSeo(lang));

  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] items-center bg-cream pt-[72px]">
        <div className="container-leev py-24 text-center">
          <p className="section-eyebrow">404</p>
          <h1 className="text-[32px] font-medium leading-tight text-charcoal sm:text-[44px]">
            {es ? 'No encontramos esta página' : 'We couldn’t find this page'}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-charcoal/70">
            {es
              ? 'Puede que el enlace esté incompleto o que la página haya cambiado de dirección.'
              : 'The link may be incomplete, or the page may have moved.'}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/estadias" className="btn-primary">
              {es ? 'Explorar propiedades' : 'Explore stays'}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={whatsappPrefilled} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <MessageCircle size={16} aria-hidden="true" />
              {es ? 'Escríbenos' : 'Message us'}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
