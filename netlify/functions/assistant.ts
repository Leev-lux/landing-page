/**
 * Asistente Leev: responde preguntas con IA (Claude, de Anthropic).
 *
 * Para activarlo, en Netlify → Site configuration → Environment variables:
 *   ANTHROPIC_API_KEY = la clave de https://console.anthropic.com
 *   ASSISTANT_MODEL   = (opcional) modelo a usar; por defecto claude-haiku-5-5
 * Sin la clave, responde 503 y el chat usa las preguntas frecuentes.
 */
import { buildKnowledge } from '../../src/assistant/knowledge';

type Msg = { role: 'user' | 'assistant'; content: string };

const KNOWLEDGE = buildKnowledge();

const SYSTEM = `Eres el asistente virtual de Leev Luxury Stays, en la página web de Leev.

Cómo respondes:
- Responde siempre en el mismo idioma en que te escriben (español o inglés).
- Tono cálido, elegante y breve: 2 a 4 oraciones. Usa listas cortas solo si ayudan.
- Usa SOLO la información de abajo. Si no está ahí, dilo con honestidad y ofrece escribir al equipo por WhatsApp (849-214-8400). Nunca inventes precios, disponibilidad, políticas, direcciones ni servicios.
- No confirmas reservas, disponibilidad ni precios exactos: para eso indica el anuncio de Airbnb del apartamento o el WhatsApp del equipo.
- Para recomendar apartamentos, pregunta (si hace falta) fechas, cantidad de personas y tipo de viaje, y sugiere 2 o 3 opciones de la lista con su enlace o "por WhatsApp" si no tienen anuncio.
- No pidas datos de tarjetas, cédulas, pasaportes ni contraseñas.
- Si te preguntan, aclara que eres un asistente virtual y que el equipo de Leev puede ayudar por WhatsApp.
- No uses formato Markdown con títulos; texto simple con enlaces completos.

Información de Leev:
${KNOWLEDGE}`;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export default async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json({ fallback: true }, 503);

  let messages: Msg[];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return json({ error: 'bad request' }, 400);
  }

  // Limits keep costs predictable: short history, short messages.
  messages = messages
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return json({ error: 'empty' }, 400);
  }

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.ASSISTANT_MODEL || 'claude-haiku-5-5',
        max_tokens: 450,
        system: SYSTEM,
        messages,
      }),
    });
    if (!res.ok) {
      console.error('Anthropic error', res.status, await res.text());
      return json({ fallback: true }, 502);
    }
    const data = await res.json();
    const reply = (data.content || [])
      .filter((c: { type: string }) => c.type === 'text')
      .map((c: { text: string }) => c.text)
      .join('\n')
      .trim();
    return json({ reply });
  } catch (err) {
    console.error('Assistant failure', err);
    return json({ fallback: true }, 502);
  }
};

export const config = { path: '/api/assistant' };
