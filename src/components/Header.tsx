import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { scrollToSection } from '../utils/scroll';
import type { PageId } from '../routes';

const navLinks: { page: PageId; href: string; label: { es: string; en: string } }[] = [
  { page: 'stays', href: '/estadias', label: ui.nav.stays },
  { page: 'services', href: '/servicios', label: ui.nav.services },
  { page: 'guide', href: '/guia', label: ui.nav.guide },
  { page: 'gallery', href: '/galeria', label: ui.nav.gallery },
  { page: 'faq', href: '/preguntas', label: ui.nav.faq },
];

export function Header({ current }: { current?: PageId }) {
  const { lang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Page links are handled by the app router; just close the mobile menu.
  const closeMenu = () => setMenuOpen(false);

  const goToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection('contacto');
  };

  const headerClass = `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
    scrolled
      ? 'bg-warm-white/95 shadow-[0_1px_0_0_rgba(30,30,30,0.06)] backdrop-blur-md'
      : 'bg-warm-white/70 backdrop-blur-sm'
  }`;

  const sideLink = (active: boolean) =>
    `rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-white/50 ${
      active ? 'bg-white/60 text-charcoal' : 'text-charcoal'
    }`;

  return (
    <>
    <header className={headerClass}>
      <div className="container-leev flex h-[72px] items-center justify-between gap-4">
        <a
          href="/"
          onClick={closeMenu}
          className="shrink-0"
          aria-label="Leev Luxury Stays — inicio"
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navLinks.map((link) => {
            const active = current === link.page;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`border-b-2 pb-1 text-[15px] font-medium transition-colors ${
                  active
                    ? 'border-gold text-charcoal'
                    : 'border-transparent text-charcoal/75 hover:text-charcoal'
                }`}
              >
                {t(link.label)}
              </a>
            );
          })}
          <a
            href="#contacto"
            onClick={goToContact}
            className="border-b-2 border-transparent pb-1 text-[15px] font-medium text-charcoal/75 transition-colors hover:text-charcoal"
          >
            {t(ui.nav.contact)}
          </a>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher variant="dark" />
          <a
            href="/estadias"
            className="btn-gold !px-5 !py-2.5 text-[13px]"
          >
            {t(ui.nav.cta)}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher variant="dark" />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-beige/40"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

    </header>

    {/* Phone menu: a frosted-glass panel that slides in from the right.
        It lives outside <header> because the header's blur would trap it. */}
    {menuOpen && (
      <div className="lg:hidden">
        <div
          className="fixed inset-0 z-[60] bg-charcoal/25 animate-fade-in"
          style={{ animationDuration: '250ms' }}
          onClick={closeMenu}
          aria-hidden="true"
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'es' ? 'Menú' : 'Menu'}
          className="fixed inset-y-0 right-0 z-[61] flex w-[82%] max-w-[340px] flex-col overflow-y-auto border-l border-white/50 bg-warm-white/60 shadow-[-24px_0_60px_-20px_rgba(34,51,42,0.35)] backdrop-blur-xl backdrop-saturate-150 animate-slide-in-right"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between px-5">
            <LanguageSwitcher variant="dark" />
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:bg-white/50"
              aria-label={lang === 'es' ? 'Cerrar menú' : 'Close menu'}
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4 pb-8 pt-2" aria-label="Mobile">
            <a href="/" onClick={closeMenu} className={sideLink(current === 'home')}>
              {t(ui.nav.home)}
            </a>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={current === link.page ? 'page' : undefined}
                className={sideLink(current === link.page)}
              >
                {t(link.label)}
              </a>
            ))}
            <a href="#contacto" onClick={goToContact} className={sideLink(false)}>
              {t(ui.nav.contact)}
            </a>
            <a href="/estadias" onClick={closeMenu} className="btn-gold mt-5 w-full">
              {t(ui.nav.cta)}
            </a>
          </nav>
        </div>
      </div>
    )}
    </>
  );
}
