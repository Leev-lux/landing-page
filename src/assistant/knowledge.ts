/**
 * Conocimiento del Asistente Leev.
 * Todo sale de los mismos datos de la página (preguntas frecuentes,
 * apartamentos y guía), así que al actualizar la página el asistente
 * se actualiza solo.
 */
import { faqs, faqCategories } from '../data/content';
import { properties, phonePrimary, whatsappPrimary, instagramUrl } from '../data/properties';
import { guideBuildings, guidePlaces, guideCategories } from '../data/guide';

type Lang = 'es' | 'en';

const SITE = 'https://landing-page-4rjy.netlify.app';

/** Plain-text knowledge base used as the AI system context. */
export function buildKnowledge(): string {
  const lines: string[] = [];

  lines.push('# Leev Luxury Stays');
  lines.push(
    'Empresa de apartamentos y villas amueblados para estadías cortas y largas en Santiago de los Caballeros, Moca y La Romana (República Dominicana).',
  );
  lines.push(`WhatsApp del equipo: ${phonePrimary} (${whatsappPrimary}). Instagram: ${instagramUrl}`);
  lines.push(`Página web: ${SITE} — Estadías: ${SITE}/estadias — Guía de Santiago: ${SITE}/guia — Preguntas: ${SITE}/preguntas`);
  lines.push(
    `Filtros de Estadías: ${SITE}/estadias?tipo=familias, ?tipo=ejecutivos, ?tipo=escapadas, ?tipo=estadias-largas`,
  );

  lines.push('\n# Preguntas frecuentes (respuestas oficiales)');
  for (const cat of faqCategories) {
    lines.push(`\n## ${cat.label.es}`);
    for (const f of faqs.filter((x) => x.category === cat.id)) {
      lines.push(`P: ${f.question.es}\nR: ${f.answer.es}`);
    }
  }

  lines.push('\n# Apartamentos');
  lines.push(
    'Formato: nombre | ubicación | huéspedes | habitaciones | camas | baños | cómo reservar. "WhatsApp" = no tiene anuncio publicado en Airbnb; se reserva escribiendo al equipo.',
  );
  for (const p of properties) {
    const how = p.unlisted ? 'WhatsApp' : `Airbnb ${p.airbnbUrl}`;
    lines.push(
      [
        p.title,
        p.location ?? '',
        p.guests ? `${p.guests} huéspedes` : 'huéspedes: ver anuncio',
        `${p.bedrooms} hab.`,
        `${p.beds} camas`,
        `${p.bathrooms} baños`,
        how,
      ].join(' | '),
    );
  }

  lines.push('\n# Guía de Santiago');
  lines.push(`Edificios: ${guideBuildings.map((b) => b.name).join(', ')}.`);
  for (const cat of guideCategories) {
    const places = guidePlaces.filter((p) => p.category === cat.id);
    if (places.length === 0) continue;
    const names = [...new Set(places.map((p) => (p.phone ? `${p.name} (${p.phone})` : p.name)))];
    lines.push(`${cat.label.es}: ${names.join('; ')}.`);
  }

  return lines.join('\n');
}

/* ---------- Respuesta sin IA (respaldo) ---------- */

const STOP = new Set(
  'hacer tener tienen quiero busco a al algo con de del el en es la las lo los me mi mis o para por que qué se si su sus te tu un una y yo hay puedo puede cuál cual cómo como donde dónde the a an and are can do does for how i in is it my of on or the to what when where with you your there'.split(
    ' ',
  ),
);

/** Common words people use, mapped to the words in the FAQ. */
const SYNONYMS: Record<string, string> = {
  checkin: 'entrada', 'check-in': 'entrada', check: 'entrada', llegar: 'llegada', llego: 'llegada', llegamos: 'llegada',
  checkout: 'salida', 'check-out': 'salida', salgo: 'salida',
  perro: 'mascotas', gato: 'mascotas', mascota: 'mascotas', pet: 'pets', dog: 'pets', cat: 'pets',
  carro: 'parqueo', estacionar: 'parqueo', estacionamiento: 'parqueo', parking: 'parking', park: 'parking',
  wifi: 'wifi', internet: 'wifi', aire: 'acondicionado', ac: 'air',
  pagar: 'pago', pago: 'pago', tarjeta: 'pago', transferencia: 'pago', efectivo: 'pago', pay: 'payment', cash: 'payment',
  cancelar: 'cancelación', cancel: 'cancellation',
  precio: 'precio', costo: 'precio', cuesta: 'precio', cuanto: 'precio', price: 'price', cost: 'price',
  mes: 'meses', mensual: 'meses', semanas: 'semanas', month: 'month', monthly: 'month',
  aeropuerto: 'aeropuerto', airport: 'airport', vuelo: 'vuelo', flight: 'flight', madrugada: 'vuelo', tarde: 'tarde', late: 'late',
  piscina: 'piscina', pool: 'pool', gym: 'gym', gimnasio: 'gimnasio',
  rentacar: 'carro', rental: 'car',
  familia: 'familia', niños: 'familia', kids: 'family',
  propietario: 'propietarios', dueño: 'propietarios', owner: 'owner', administrar: 'administrarlo',
  factura: 'factura', ncf: 'factura', invoice: 'invoice',
  limpieza: 'limpieza', cleaning: 'cleaning',
};

function normalize(text: string, useSynonyms = false): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9ñ\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => {
      const syn = useSynonyms ? SYNONYMS[w] : undefined;
      return syn ? syn.normalize('NFD').replace(/[̀-ͯ]/g, '') : w;
    })
    // Crude stemming: 'aceptan' / 'aceptamos' -> 'acepta', 'mascotas' -> 'mascot'.
    .map((w) => (w.length > 6 ? w.slice(0, 6) : w.replace(/s$/, '')));
}

export function detectLang(text: string, fallback: Lang): Lang {
  // Spaces instead of punctuation, so "¿qué" and "6," count as words.
  const t = ` ${text.toLowerCase().replace(/[¿?¡!.,;:()"']/g, ' ')} `.replace(/\s+/g, '  ');
  const en = (t.match(/\s(the|is|are|do|does|can|how|what|where|when|which|you|have|there|pets?|parking|available|price|tell|about|we|need|looking|near|any|i|my|for|guests?|people)\s/g) || []).length;
  const es = (t.match(/\s(el|la|los|las|es|hay|puedo|cómo|como|qué|que|dónde|donde|cuál|cuántas?|tienen|tiene|mascotas|precio|somos|recomiendas?|quiero|necesito|busco|cerca|para|de|del|con|un|una|habitaciones|personas|familia)\s/g) || []).length;
  if (en > es) return 'en';
  if (es > en) return 'es';
  return fallback;
}

let index:
  | { faq: (typeof faqs)[number]; qText: string; qWords: Set<string>; aWords: Set<string> }[]
  | null = null;

const plain = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ\s-]/g, ' ');
const docFreq = new Map<string, number>();

function faqIndex() {
  if (!index) {
    index = faqs.map((faq) => ({
      faq,
      qText: ` ${plain(faq.question.es)} ${plain(faq.question.en)} `,
      qWords: new Set([...normalize(faq.question.es), ...normalize(faq.question.en)]),
      aWords: new Set([...normalize(faq.answer.es), ...normalize(faq.answer.en)]),
    }));
    for (const d of index) {
      for (const w of new Set([...d.qWords, ...d.aWords])) docFreq.set(w, (docFreq.get(w) ?? 0) + 1);
    }
  }
  return index;
}

/** Finds the closest FAQ answer, or null if nothing matches well enough. */
export function localAnswer(question: string, lang: Lang): string | null {
  if (/^\s*(hola|buenas|buenos dias|buenas tardes|buenas noches|hello|hi|hey|good (morning|afternoon|evening))\b[\s!.,]*$/i.test(question)) {
    return lang === 'en'
      ? 'Hi! How can I help you? You can ask me about our apartments, check-in, pets, parking or things to do in Santiago.'
      : '¡Hola! ¿En qué te puedo ayudar? Puedes preguntarme por los apartamentos, la llegada, mascotas, parqueo o qué hacer en Santiago.';
  }
  const q = new Set(normalize(question, true));
  if (q.size === 0) return null;
  const docs = faqIndex();
  const rawWords = plain(question).split(/\s+/).filter((w) => w.length >= 4 && !STOP.has(w));
  let best = { score: 0, text: '' };
  for (const d of docs) {
    let score = 0;
    for (const w of q) {
      // Rare words ("mascotas") count more than common ones ("aceptan").
      const weight = Math.log(1 + docs.length / (docFreq.get(w) ?? docs.length));
      if (d.qWords.has(w)) score += 2 * weight;
      else if (d.aWords.has(w)) score += 0.6 * weight;
    }
    // Tie-breaker: exact words from the question (before stemming) also in the FAQ question.
    for (const raw of rawWords) if (d.qText.includes(raw)) score += 0.3;
    score /= Math.sqrt(q.size);
    if (score > best.score) best = { score, text: d.faq.answer[lang] };
  }
  return best.score >= 1.2 ? best.text : null;
}
