import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useLang, ui } from '../context/LanguageContext';
import { whatsappPrefilled } from '../data/properties';
import { detectLang } from '../assistant/knowledge';
import { smartAnswer } from '../assistant/smart';
import { track } from '../utils/analytics';

/** Set to false once the server says the AI is not configured. */
let aiAvailable = true;

type Msg = { role: 'user' | 'assistant'; content: string };

/** Turns plain URLs in an answer into links. */
function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all font-medium text-forest underline underline-offset-2">
        {part.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
      </a>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function Assistant() {
  const { lang, t } = useLang();
  const a = ui.assistant;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...messages, { role: 'user', content: question }];
    setMessages(next);
    setInput('');
    setBusy(true);

    track('assistant_question');
    let reply = '';
    // The AI answers only when it is switched on in Netlify; after one
    // "not available" reply the assistant stops asking for this visit.
    if (aiAvailable) {
      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ messages: next }),
        });
        if (res.ok) reply = (await res.json()).reply || '';
        else if (res.status === 503 || res.status === 404) aiAvailable = false;
      } catch {
        aiAvailable = false;
      }
    }
    if (!reply) {
      // Without AI: answer from the FAQ, or hand over to the team.
      const l = detectLang(question, lang);
      reply = smartAnswer(question, l) ?? a.noAnswer[l];
    }
    setMessages([...next, { role: 'assistant', content: reply }]);
    setBusy(false);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group fixed bottom-[88px] right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-forest pl-4 pr-5 text-sm font-medium text-warm-white shadow-lg shadow-forest/30 transition-all hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
          aria-label={t(a.open)}
        >
          <Sparkles size={20} className="text-gold" aria-hidden="true" />
          <span className="hidden sm:inline">{t(a.open)}</span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-x-3 bottom-3 z-[55] flex max-h-[min(640px,calc(100dvh-24px))] flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-warm-white shadow-2xl animate-fade-up sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]"
          role="dialog"
          aria-label={t(a.title)}
        >
          <div className="flex items-start justify-between gap-3 bg-forest px-5 py-4 text-warm-white">
            <div>
              <p className="flex items-center gap-2 font-display text-lg font-semibold">
                <Sparkles size={16} className="text-gold" aria-hidden="true" />
                {t(a.title)}
              </p>
              <p className="text-xs text-warm-white/70">{t(a.subtitle)}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm-white/10 transition-colors hover:bg-warm-white/20"
              aria-label={t(a.close)}
            >
              <X size={18} />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-cream px-4 py-3 text-sm leading-relaxed text-charcoal">
              {t(a.welcome)}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {a.suggestions.map((s) => (
                  <button
                    key={s.es}
                    type="button"
                    onClick={() => send(t(s))}
                    className="rounded-full border border-forest/25 px-3 py-1.5 text-left text-sm text-forest transition-colors hover:bg-forest hover:text-warm-white"
                  >
                    {t(s)}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-forest px-4 py-3 text-sm leading-relaxed text-warm-white">
                  {m.content}
                </div>
              ) : (
                <div key={i} className="max-w-[88%] whitespace-pre-line rounded-2xl rounded-tl-md bg-cream px-4 py-3 text-sm leading-relaxed text-charcoal">
                  {linkify(m.content)}
                </div>
              ),
            )}

            {busy && (
              <div className="inline-flex gap-1 rounded-2xl bg-cream px-4 py-3" aria-label={t(a.typing)}>
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-forest/50" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-charcoal/10 px-3 py-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              {t(a.placeholder)}
            </label>
            <input
              id="assistant-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder={t(a.placeholder)}
              className="min-w-0 flex-1 rounded-full border border-charcoal/15 bg-white px-4 py-2.5 text-sm text-charcoal outline-none focus:border-forest"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-warm-white transition-opacity disabled:opacity-40"
              aria-label={t(a.send)}
            >
              <Send size={17} />
            </button>
          </form>

          <a
            href={whatsappPrefilled}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-charcoal/10 bg-cream/60 px-4 py-2.5 text-xs font-medium text-charcoal/75 transition-colors hover:text-forest"
          >
            <MessageCircle size={14} aria-hidden="true" />
            {t(a.human)}
          </a>
        </div>
      )}
    </>
  );
}
