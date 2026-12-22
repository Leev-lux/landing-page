import { Phone, Instagram, MessageCircle } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { Logo } from './Logo';
import { SLOGAN } from '../config';
import {
  phonePrimary,
  phoneSecondary,
  whatsappPrimary,
  instagramUrl,
  airbnbHostUrl,
} from '../data/properties';

const footerNav = [
  { href: '/', label: ui.nav.home },
  { href: '/estadias', label: ui.nav.stays },
  { href: '/servicios', label: ui.nav.services },
  { href: '/guia', label: ui.nav.guide },
  { href: '/galeria', label: ui.nav.gallery },
  { href: '/preguntas', label: ui.nav.faq },
];

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-charcoal/10 bg-cream pt-16">
      <div className="container-leev">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 font-display text-xl font-semibold italic text-forest">{t(SLOGAN)}</p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-charcoal/70">
              {t(ui.footer.description)}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal/70 transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                aria-label="Instagram @leev.do"
              >
                <Instagram size={18} />
              </a>
              <a
                href={airbnbHostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-charcoal/15 px-4 text-sm font-medium text-charcoal/70 transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                aria-label={t({ es: 'Perfil de Leev en Airbnb', en: 'Leev on Airbnb' })}
              >
                Airbnb
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-body text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/60">
              {t(ui.footer.links)}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-1 text-base text-charcoal/75 transition-colors hover:text-charcoal"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-body text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/60">
              {t(ui.footer.contact)}
            </h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <a
                  href={whatsappPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center gap-3 text-base text-charcoal/80 transition-colors hover:text-charcoal"
                >
                  <MessageCircle size={18} className="text-gold-dark" />
                  {phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${phoneSecondary.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[36px] items-center gap-3 text-base text-charcoal/80 transition-colors hover:text-charcoal"
                >
                  <Phone size={18} className="text-gold-dark" />
                  {phoneSecondary}
                </a>
              </li>
            </ul>

            <h2 className="mt-8 font-body text-sm font-semibold uppercase tracking-[0.18em] text-charcoal/60">
              {t(ui.footer.legal)}
            </h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <a
                  href="/privacy-policy"
                  className="inline-block py-1 text-base text-charcoal/75 transition-colors hover:text-charcoal"
                >
                  {t(ui.footer.privacy)}
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  className="inline-block py-1 text-base text-charcoal/75 transition-colors hover:text-charcoal"
                >
                  {t(ui.footer.terms)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-charcoal/10 py-6 sm:flex-row">
          <p className="text-sm text-charcoal/55">
            © {new Date().getFullYear()} Leev Luxury Stays. {t(ui.footer.rights)}
          </p>
          <p className="text-sm text-charcoal/45">Santiago, República Dominicana</p>
        </div>
      </div>
    </footer>
  );
}
