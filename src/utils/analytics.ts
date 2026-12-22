/**
 * Google Analytics 4, listo para activar.
 *
 * Para encenderlo: en Netlify → Site configuration → Environment variables,
 * crea VITE_GA_ID con tu ID de medición (por ejemplo G-ABC123XYZ) y vuelve
 * a publicar el sitio. Sin esa variable no se carga nada de Google.
 *
 * Eventos que se envían:
 *  - view_catalog       al abrir la página de Estadías
 *  - view_property      al abrir la página de un apartamento
 *  - filter_catalog     al usar un filtro del catálogo
 *  - click_whatsapp     cualquier enlace a WhatsApp (botón flotante, tarjetas, etc.)
 *  - click_airbnb       cualquier enlace a Airbnb
 *  - assistant_question cada pregunta hecha al Asistente Leev
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = (import.meta.env.VITE_GA_ID as string | undefined)?.trim();

export const analyticsEnabled = Boolean(GA_ID && /^G-[A-Z0-9]+$/.test(GA_ID));

let started = false;

/** Creates the gtag queue right away, so events sent before GA loads are kept. */
function ensureGtag() {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

/** Loads GA4 (only when VITE_GA_ID is set) and starts tracking outbound clicks. */
export function initAnalytics() {
  if (started || typeof window === 'undefined') return;
  started = true;

  if (analyticsEnabled) {
    ensureGtag();
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }

  // WhatsApp and Airbnb clicks are measured from any link on the site.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      if (/wa\.me|whatsapp\.com/.test(href)) track('click_whatsapp', { page: location.pathname });
      else if (/airbnb\./.test(href)) track('click_airbnb', { page: location.pathname, url: href.split('?')[0] });
    },
    { capture: true },
  );
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || !analyticsEnabled) return;
  ensureGtag();
  window.gtag!('event', event, params);
}
