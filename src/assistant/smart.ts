/**
 * Respuestas "inteligentes" del Asistente Leev sin IA:
 *  1. Datos de un apartamento específico ("¿cuántas habitaciones tiene 8 Brothers A6?")
 *  2. Lugares cercanos de la Guía de Santiago ("supermercado cerca de Soha Panorama")
 *  3. Recomendación de apartamentos ("somos 6", "3 habitaciones", "para mi familia")
 *  4. Apartamentos de un edificio ("¿qué apartamentos tienen en Rialto?")
 * Si nada aplica, se usa la búsqueda en preguntas frecuentes (localAnswer).
 */
import { properties, propertyTitle, type PropertyRecord } from '../data/properties';
import { guideBuildings, guideCategories, guidePlaces, type GuideCategory } from '../data/guide';
import { estimate, haversineKm } from '../utils/geo';
import { localAnswer } from './knowledge';

type Lang = 'es' | 'en';

const origin = () => (typeof window !== 'undefined' ? window.location.origin : '');

/** Lowercase, no accents, single spaces. */
const plain = (t: string) =>
  ` ${t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;

/* ---------- Buildings ---------- */

const BUILDINGS: { id: string; location: string; test: RegExp }[] = [
  { id: 'soha-panorama', location: 'Soha Panorama', test: /\spanorama\s/ },
  { id: 'soha-2', location: 'Soha Suites II', test: /\ssoha (suites? )?(ii|2|dos)\s/ },
  { id: 'soha-1', location: 'Soha Suites I', test: /\ssoha (suites? )?(i|1|uno)\s|\ssoha suites?\s/ },
  { id: 'trinitaria', location: 'TH Trinitaria', test: /\strinitaria\s|\sth\s/ },
  { id: 'barletta', location: 'Torre Barletta', test: /\sbarletta\s/ },
  { id: 'rialto', location: 'Torre Rialto', test: /\srialto\s/ },
  { id: '8-brothers', location: '8 Brothers Tower', test: /\s(8|eight|ocho) ?brothers?\s|\s8b\s/ },
];

function findBuilding(t: string) {
  return BUILDINGS.find((b) => b.test.test(t));
}

const mentionsAirport = (t: string) => /\s(aeropuerto|airport|sti)\s/.test(t);

/* ---------- Text helpers ---------- */

const L = {
  bedrooms: { es: 'hab.', en: 'bd' },
  guests: (n: number, l: Lang) => (l === 'es' ? `hasta ${n} huéspedes` : `up to ${n} guests`),
  book: { es: 'Reserva', en: 'Book' },
  whatsapp: { es: 'Reserva por WhatsApp (849-214-8400)', en: 'Book on WhatsApp (+1 849-214-8400)' },
  walk: { es: 'a pie', en: 'walk' },
  drive: { es: 'en carro', en: 'drive' },
};

function guestsOf(p: PropertyRecord) {
  return p.guests ?? (p.bedrooms ? p.bedrooms * 2 : 2);
}

function bookLine(p: PropertyRecord, l: Lang) {
  return p.unlisted ? L.whatsapp[l] : `${L.book[l]}: ${p.airbnbUrl}`;
}

/** Guest count only when the listing states it (never an estimate). */
function guestsText(p: PropertyRecord, l: Lang) {
  return p.guests ? `, ${L.guests(p.guests, l)}` : '';
}

function shortLine(p: PropertyRecord, l: Lang) {
  const rooms = l === 'en' && p.bedrooms === 1 ? 'bedroom' : l === 'en' ? 'bedrooms' : L.bedrooms[l];
  const size = `${p.bedrooms} ${rooms}${guestsText(p, l)}`.replace(/\.$/, '');
  return `• ${propertyTitle(p, l)} — ${size}. ${bookLine(p, l)}`;
}

/* ---------- 1. A specific apartment ---------- */

/** "A6", "a 06", "c13" -> "A6", "C13". */
function unitFromText(t: string): string | null {
  const m = t.match(/\s([a-e])\s?0?(\d{1,2})\s/);
  return m ? `${m[1].toUpperCase()}${parseInt(m[2], 10)}` : null;
}

function unitOf(p: PropertyRecord): string | null {
  const m = p.title.match(/\b([A-E])0?(\d{1,2})\b(?!.*\b[A-E]0?\d{1,2}\b)/);
  return m ? `${m[1]}${parseInt(m[2], 10)}` : null;
}

function findApartment(t: string): PropertyRecord | null {
  // Villas: "premium plus 09", "especial 01", "superior 03", "santorini"
  if (/\ssantorini\s/.test(t)) return properties.find((p) => /Santorini/.test(p.title)) ?? null;
  const villa = t.match(/\s(premium plus|premium|especial|superior)\s0?(\d{1,2})\s/);
  if (villa) {
    const n = parseInt(villa[2], 10);
    return (
      properties.find((p) => {
        const tt = plain(p.title);
        return tt.includes(villa[1].split(' ')[0]) && new RegExp(`\\s0?${n}\\s`).test(tt);
      }) ?? null
    );
  }

  const unit = unitFromText(t);
  if (!unit) return null;
  const building = findBuilding(t);
  const matches = properties.filter(
    (p) => unitOf(p) === unit && (!building || (p.location ?? '').startsWith(building.location)),
  );
  return matches.length === 1 ? matches[0] : null;
}

function describeApartment(p: PropertyRecord, l: Lang) {
  const parts =
    l === 'es'
      ? [
          `${p.bedrooms} ${p.bedrooms === 1 ? 'habitación' : 'habitaciones'}`,
          `${p.beds} ${p.beds === 1 ? 'cama' : 'camas'}`,
          `${p.bathrooms} ${p.bathrooms === 1 ? 'baño' : 'baños'}`,
          ...(p.guests ? [L.guests(p.guests, l)] : []),
        ]
      : [
          `${p.bedrooms} ${p.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`,
          `${p.beds} ${p.beds === 1 ? 'bed' : 'beds'}`,
          `${p.bathrooms} ${p.bathrooms === 1 ? 'bathroom' : 'bathrooms'}`,
          ...(p.guests ? [L.guests(p.guests, l)] : []),
        ];
  const where = p.location ? ` (${p.location})` : '';
  return `${propertyTitle(p, l)}${where}: ${parts.join(', ')}.\n${bookLine(p, l)}`;
}

/* ---------- 2. Places from the Santiago Guide ---------- */

const CATEGORY_WORDS: { id: GuideCategory; test: RegExp }[] = [
  { id: 'cars', test: /\srent ?a? ?car|\scar rental|\salquil\w* (de )?(un )?(carro|vehiculo|auto|jeepeta)|\srentar (un )?(carro|vehiculo)|\srent (a )?(car|vehicle)/ },
  { id: 'groceries', test: /\ssuper(mercado)?s?\s|\scolmado|\sgrocer|\ssupermarket/ },
  { id: 'pharmacy', test: /\sfarmacia|\spharmac|\sdrugstore|\smedicina/ },
  { id: 'eat', test: /\srestaurant|\scomer\s|\scenar\s|\salmorzar|\sdesayun|\sdonde comer|\seat\s|\sdinner|\slunch|\sbreakfast/ },
  { id: 'essentials', test: /\shospital|\sclinica|\sclinic|\semergencia|\semergency|\small\s|\scentro comercial/ },
  { id: 'see', test: /\svisitar|\sturis|\sque hacer|\sthings to do|\ssightsee|\smuseo|\smuseum|\smonumento|\spasear/ },
];

function placesAnswer(t: string, l: Lang): string | null {
  const cat = CATEGORY_WORDS.find((c) => c.test.test(t));
  if (!cat) return null;

  const named = findBuilding(t);
  const byAirport = !named && mentionsAirport(t);
  const buildingId = named?.id ?? (byAirport ? '8-brothers' : 'soha-panorama');
  const b = guideBuildings.find((x) => x.id === buildingId)!;

  const places = guidePlaces
    .filter((p) => p.category === cat.id && (!p.only || p.only.includes(buildingId)))
    .map((p) => ({ p, trip: estimate(haversineKm(b.lat, b.lng, p.lat, p.lng)) }))
    .sort((x, y) => x.trip.km - y.trip.km)
    .slice(0, 5);
  if (places.length === 0) return null;

  const catLabel = guideCategories.find((c) => c.id === cat.id)!.label[l].toLowerCase();
  const from = byAirport
    ? l === 'es' ? 'cerca del aeropuerto' : 'near the airport'
    : named
      ? (l === 'es' ? `cerca de ${b.name}` : `near ${b.name}`)
      : (l === 'es' ? `desde el centro (${b.name})` : `from the city center (${b.name})`);

  const head = l === 'es' ? `Opciones de ${catLabel} ${from}:` : `${catLabel[0].toUpperCase()}${catLabel.slice(1)} ${from}:`;
  const lines = places.map(({ p, trip }) => {
    const how = trip.mode === 'walk' ? L.walk[l] : L.drive[l];
    const km = trip.km.toLocaleString(l === 'es' ? 'es-DO' : 'en-US', { maximumFractionDigits: 1 });
    return `• ${p.name} — ${trip.minutes} min ${how} (${km} km)${p.phone ? ` · ${p.phone}` : ''}`;
  });
  const tip = named || byAirport
    ? ''
    : l === 'es'
      ? '\nDime en qué edificio te hospedas y te digo lo más cercano.'
      : '\nTell me which building you are staying at and I will show the closest ones.';
  const more = l === 'es' ? `Ver la guía completa: ${origin()}/guia` : `Full guide: ${origin()}/guia`;
  return `${head}\n${lines.join('\n')}${tip}\n${more}`;
}

/* ---------- 3. Recommendations ---------- */

const NUMBER_WORDS: Record<string, number> = {
  uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10,
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};
const NUM = `(\\d{1,2}|${Object.keys(NUMBER_WORDS).join('|')})`;
const toNum = (s: string) => NUMBER_WORDS[s] ?? parseInt(s, 10);

function parseNeeds(t: string) {
  const people =
    t.match(new RegExp(`\\s(?:somos|seremos|para|we are|we're|for)\\s${NUM}(?:\\s(?:personas|huespedes|adultos|people|guests|adults))?\\s`)) ??
    t.match(new RegExp(`\\s${NUM}\\s(?:personas|huespedes|adultos|people|guests|adults|pax)\\s`));
  const rooms = t.match(new RegExp(`\\s${NUM}\\s(?:habitaciones|habitacion|hab|cuartos|dormitorios|bedrooms?|rooms?|br)\\s`));
  return {
    people: people ? toNum(people[1]) : null,
    bedrooms: rooms ? toNum(rooms[1]) : null,
    family: /\s(familia|familiar|family|ninos|nino|hijos|kids|children)\s/.test(t),
    getaway: /\s(escapada|getaway|piscina|pool|vista|view|pareja|couple|romantic|romantica)\s/.test(t),
    work: /\s(trabajo|negocios|ejecutivo|business|work)\s/.test(t),
    long: /\s(mes|meses|mensual|largo plazo|larga|month|months|monthly|long stay|long term)\s/.test(t),
    moca: /\smoca\s/.test(t),
    romana: /\sromana\s/.test(t),
    asks: /\s(busco|buscamos|recomienda|recomiendas|recomendar|recomendacion|opciones|sugier|necesito un (apartamento|apto)|quiero un (apartamento|apto)|looking for|recommend|suggest|options|need an? (apartment|place))/.test(t),
  };
}

function recommend(t: string, l: Lang): string | null {
  const n = parseNeeds(t);
  const building = findBuilding(t);
  const airport = mentionsAirport(t);
  const isRequest = n.people || n.bedrooms || n.family || n.asks;
  if (!isRequest) return null;

  let list = properties.filter((p) => {
    if (n.people && guestsOf(p) < n.people) return false;
    if (n.bedrooms && (p.bedrooms ?? 0) < n.bedrooms) return false;
    if (n.family && (p.bedrooms ?? 0) < 2) return false;
    if (n.getaway && !p.tags?.includes('escapadas')) return false;
    if (n.work && !p.tags?.includes('ejecutivos')) return false;
    if (n.long && !p.tags?.includes('estadias-largas')) return false;
    if (building && !(p.location ?? '').startsWith(building.location)) return false;
    if (airport && !(p.location ?? '').startsWith('8 Brothers')) return false;
    if (n.moca && !(p.location ?? '').includes('Moca')) return false;
    if (n.romana && !(p.location ?? '').includes('Romana')) return false;
    return true;
  });

  // Published on Airbnb first, then the closest fit in size.
  list = list.sort(
    (a, b) =>
      Number(!!a.unlisted) - Number(!!b.unlisted) ||
      (a.bedrooms ?? 0) - (b.bedrooms ?? 0) ||
      guestsOf(a) - guestsOf(b),
  );

  const tipo = n.family ? 'familias' : n.work ? 'ejecutivos' : n.getaway ? 'escapadas' : n.long ? 'estadias-largas' : '';
  const more = `${origin()}/estadias${tipo ? `?tipo=${tipo}` : ''}`;

  if (list.length === 0) {
    return l === 'es'
      ? `No encontré un apartamento que cumpla todo eso. Escríbele a nuestro equipo por WhatsApp (849-214-8400) con tus fechas y te buscamos la mejor opción. Ver todos: ${origin()}/estadias`
      : `I couldn't find an apartment that matches all of that. Message our team on WhatsApp (+1 849-214-8400) with your dates and we will find the best option. See all: ${origin()}/estadias`;
  }

  const who = n.people
    ? l === 'es' ? ` para ${n.people} ${n.people === 1 ? 'persona' : 'personas'}` : ` for ${n.people} ${n.people === 1 ? 'guest' : 'guests'}`
    : n.family ? (l === 'es' ? ' para tu familia' : ' for your family') : '';
  // "6 guests (5 in total)" read like a different number of people, so say "options".
  const head =
    list.length > 4
      ? l === 'es'
        ? `Tenemos ${list.length} opciones${who}. Te recomiendo estas:`
        : `We have ${list.length} options${who}. Here are my top picks:`
      : l === 'es'
        ? `Te recomiendo estas opciones${who}:`
        : `Here are my suggestions${who}:`;
  const lines = list.slice(0, 4).map((p) => shortLine(p, l));
  const foot =
    l === 'es'
      ? `Ver más: ${more}\nPara confirmar disponibilidad y precio, revisa el anuncio o escríbenos por WhatsApp.`
      : `See more: ${more}\nTo confirm availability and price, check the listing or message us on WhatsApp.`;
  return `${head}\n${lines.join('\n')}\n${foot}`;
}

/* ---------- 4. Apartments in a building ---------- */

function buildingList(t: string, l: Lang): string | null {
  const b = findBuilding(t);
  if (!b || !/\s(apartamento|apartamentos|aptos?|unidades|tienen|hay|opciones|apartments?|units|have)\s/.test(t)) return null;
  const list = properties.filter((p) => (p.location ?? '').startsWith(b.location));
  if (!list.length) return null;
  const head =
    l === 'es'
      ? `En ${b.location} tenemos ${list.length} ${list.length === 1 ? 'apartamento' : 'apartamentos'}:`
      : `At ${b.location} we have ${list.length} ${list.length === 1 ? 'apartment' : 'apartments'}:`;
  return `${head}\n${list.map((p) => shortLine(p, l)).join('\n')}`;
}

/* ---------- Entry point ---------- */

export function smartAnswer(question: string, lang: Lang): string | null {
  const t = plain(question);

  const apt = findApartment(t);
  if (apt) {
    // "¿El A6 acepta mascotas?": apartment data plus the pets answer.
    const pets = /\b(mascotas?|perros?|gatos?|pets?|dogs?|cats?)\b/.test(t)
      ? lang === 'es'
        ? '\nSí, acepta mascotas (todos nuestros apartamentos las aceptan). Avísanos al reservar.'
        : '\nYes, it is pet-friendly (all of our apartments are). Just let us know when you book.'
      : '';
    return describeApartment(apt, lang) + pets;
  }

  return placesAnswer(t, lang) ?? recommend(t, lang) ?? buildingList(t, lang) ?? localAnswer(question, lang);
}
