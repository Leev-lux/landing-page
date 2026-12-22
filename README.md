# Leev Luxury Stays — landing page

Sitio de [Leev Luxury Stays](https://www.instagram.com/leev.do/): apartamentos amueblados en Santiago, Moca y La Romana.

Hecho con React, Vite y Tailwind CSS.

## Dónde se edita qué

| Qué | Archivo |
|---|---|
| Apartamentos (nombre, dirección de su página, habitaciones, huéspedes, enlace de Airbnb) | `src/data/properties.ts` |
| Fotos, descripción, amenidades y calificación de cada apartamento (tomadas de Airbnb) | `src/data/listings.ts` |
| Nombres de las amenidades en español e inglés | `src/data/amenities.ts` |
| Dirección del sitio (cámbiala al conectar leev.do) y eslogan | `src/config.ts` |
| Título y descripción de cada página para Google | `src/seo.ts` |
| Teléfonos, WhatsApp, Instagram | `src/data/properties.ts` (al final) |
| Textos de la página (español e inglés) | `src/i18n/ui.ts` |
| Servicios, galería, preguntas frecuentes | `src/data/content.ts` |
| Privacidad y términos | `src/data/legal.ts` |
| Fotos del sitio optimizadas (AVIF, WebP, JPG en dos tamaños) | `public/images/` |
| Fotos originales (no se publican) | `fotos-originales/` |

## Publicación

El sitio se publica solo cada vez que hay cambios en la rama `main`
(Netlify lee `netlify.toml`).

Para probarlo en una computadora:

```
npm install
npm run dev
```

## Cómo se construye

`npm run build` compila la página y luego genera el HTML de cada dirección
(inicio, estadías, la página de cada apartamento, etc.) con su título,
descripción, URL canónica y datos estructurados, además de `404.html`,
`sitemap.xml` y `robots.txt` (ver `scripts/prerender.mjs`). Así Google y las
vistas previas de WhatsApp ven el contenido real de cada página.

## Integraciones pendientes de activar

- **Google Analytics 4**: en Netlify → Site configuration → Environment
  variables, crea `VITE_GA_ID` con el ID de medición (G-XXXXXXX) y vuelve a
  publicar. Eventos: `view_catalog`, `view_property`, `filter_catalog`,
  `click_whatsapp`, `click_airbnb`, `assistant_question` (ver
  `src/utils/analytics.ts`). Al activarlo, la política de privacidad muestra
  sola la sección de estadísticas.
- **Asistente con IA**: crear `ANTHROPIC_API_KEY` en Netlify (ver
  `netlify/functions/assistant.ts`). Sin la clave, el asistente responde con
  las preguntas frecuentes y los datos de los apartamentos.
- **Dominio propio**: al conectar leev.do, cambia `SITE_URL` en
  `src/config.ts` y la imagen de `index.html`.
