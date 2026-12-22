/**
 * Used only when building: renders each page to HTML so that Google and
 * link previews (WhatsApp, Facebook…) see real content and the right title.
 * See scripts/prerender.mjs.
 */
import { renderToString } from 'react-dom/server';
import App, { getRoute } from './App';
import { pages } from './routes';
import { properties, propertyPath } from './data/properties';
export { SITE_URL } from './config';
import { legalSeo, notFoundSeo, pageSeo, propertySeo, type SeoMeta } from './seo';

export const routes: string[] = [
  ...pages.map((p) => p.path),
  ...properties.map(propertyPath),
  '/privacy-policy',
  '/terms-and-conditions',
];

export function metaFor(path: string): SeoMeta {
  const r = getRoute(path);
  if (r.kind === 'page') return pageSeo(r.page, 'es');
  if (r.kind === 'property') return propertySeo(properties.find((p) => p.slug === r.slug)!, 'es');
  if (r.kind === 'privacy' || r.kind === 'terms') return legalSeo(r.kind, 'es');
  return notFoundSeo('es');
}

export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}
