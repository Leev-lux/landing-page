import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { LandingPage } from './components/LandingPage';
import { LegalPage } from './components/LegalPage';
import { PropertyPage } from './components/PropertyPage';
import { NotFound } from './components/NotFound';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Assistant } from './components/Assistant';
import { privacySections, termsSections } from './data/legal';
import { propertyBySlug } from './data/properties';
import { ui } from './i18n/ui';
import { legalPaths, navigateTo, pageForPath, propertySlugFromPath, type PageId } from './routes';
import { initAnalytics } from './utils/analytics';

export type Route =
  | { kind: 'page'; page: PageId }
  | { kind: 'property'; slug: string }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: 'notfound' };

export function getRoute(path: string): Route {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/privacy-policy') return { kind: 'privacy' };
  if (clean === '/terms-and-conditions') return { kind: 'terms' };
  const page = pageForPath(clean);
  if (page) return { kind: 'page', page: page.id };
  const slug = propertySlugFromPath(clean);
  if (slug && propertyBySlug(slug)) return { kind: 'property', slug };
  return { kind: 'notfound' };
}

/** True for addresses this app renders itself (no page reload needed). */
function isAppPath(path: string) {
  return getRoute(path).kind !== 'notfound' || legalPaths.includes(path);
}

function App({ initialPath }: { initialPath?: string }) {
  const [route, setRoute] = useState<Route>(() =>
    getRoute(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')),
  );

  useEffect(() => initAnalytics(), []);

  // Back/forward buttons and in-app navigation.
  useEffect(() => {
    const onPop = () => setRoute(getRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // New page: start at the top, or at the requested section (#id).
  const routeKey = JSON.stringify(route);
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    requestAnimationFrame(() => {
      const el = hash ? document.getElementById(hash) : null;
      // 'instant' skips the page-wide smooth scrolling when switching pages.
      if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }, [routeKey]);

  // Internal links (<a href="/estadias">) change page without reloading.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement)?.closest('a');
      if (!a || a.target === '_blank') return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      const [pathAndQuery, hash = ''] = href.split('#');
      const path = pathAndQuery.split('?')[0];
      if (isAppPath(path)) {
        e.preventDefault();
        navigateTo(pathAndQuery, hash);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  let content;
  if (route.kind === 'privacy') content = <LegalPage kind="privacy" title={ui.legal.privacyTitle} sections={privacySections} />;
  else if (route.kind === 'terms') content = <LegalPage kind="terms" title={ui.legal.termsTitle} sections={termsSections} />;
  else if (route.kind === 'property') content = <PropertyPage slug={route.slug} />;
  else if (route.kind === 'notfound') content = <NotFound />;
  else content = <LandingPage page={route.page} />;

  const showHelpers = route.kind === 'page' || route.kind === 'property';

  return (
    <LanguageProvider>
      {content}
      {showHelpers && (
        <>
          <WhatsAppButton />
          <Assistant />
        </>
      )}
    </LanguageProvider>
  );
}

export default App;
