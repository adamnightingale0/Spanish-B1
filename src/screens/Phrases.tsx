import { useEffect, useRef, useState } from 'preact/hooks';
import { Rating, type Grade } from 'ts-fsrs';
import { useApp } from '../state';
import { Header, Speak } from '../components/common';
import { phraseBank } from '../lib/content';
import { buildPhraseQueue, phraseStats, phraseStates, phraseAttempt, LEVELS, whenLabel, type PhraseCard, type PhraseFilter, type Direction } from '../lib/phrases';

const RATINGS: { g: Grade; label: string; cls: string }[] = [
  { g: Rating.Again, label: 'Otra vez', cls: '' },
  { g: Rating.Hard, label: 'Difícil', cls: '' },
  { g: Rating.Good, label: 'Bien', cls: 'btn-primary' },
  { g: Rating.Easy, label: 'Fácil', cls: '' }
];
const sectionTitle = new Map(phraseBank.sections.map((s) => [s.id, s.title]));

/** #/frases — flashcards for the B1 email phrase bank, with the English translations. */
export function PhrasesScreen() {
  const app = useApp();
  const [sections, setSections] = useState<string[]>([]);
  const [coreOnly, setCoreOnly] = useState(false);
  const [dir, setDir] = useState<Direction | 'both'>('both');
  const [queue, setQueue] = useState<PhraseCard[] | null>(null);
  const [browse, setBrowse] = useState(false);
  const filter: PhraseFilter = { sections, coreOnly, dir };

  if (queue) return <PhraseSession queue={queue} onDone={() => setQueue(null)} />;

  const stats = phraseStats(app.attempts, filter);
  const study = buildPhraseQueue(app.attempts, filter, 'study');
  const toggle = (id: string) => setSections(sections.includes(id) ? sections.filter((s) => s !== id) : [...sections, id]);
  const shown = phraseBank.phrases.filter((p) => (!sections.length || sections.includes(p.section)) && (!coreOnly || p.core));

  return (
    <div class="screen">
      <Header title="📝 Banco de frases del correo" back="practice" />
      <p class="small muted">
        Las frases del correo informal (Texto 2) con su traducción. Cada frase tiene dos tarjetas: español → inglés y inglés → español. Mira la tarjeta, di la
        frase en voz alta, dale la vuelta y puntúate.
      </p>

      <div class="row" style={{ margin: '12px 0' }}>
        <div class="stat">
          <b>{stats.due}</b>
          <span>para repasar</span>
        </div>
        <div class="stat">
          <b>{stats.levels.nueva}</b>
          <span>nuevas</span>
        </div>
        <div class="stat">
          <b>{stats.levels.repasando + stats.levels.dominada}</b>
          <span>aprendidas</span>
        </div>
      </div>

      <button class="btn-primary btn-big" disabled={!study.length} onClick={() => setQueue(study)}>
        ▶ Estudiar ({study.length})
      </button>
      {!study.length && stats.nextDue && <p class="tiny muted" style={{ textAlign: 'center' }}>Próximo repaso {whenLabel(stats.nextDue)}.</p>}
      <button class="btn-block" onClick={() => setQueue(buildPhraseQueue(app.attempts, filter, 'all').slice(0, 30))}>
        Práctica libre (30 al azar, sin esperar a que toquen)
      </button>

      <h2>Qué practicar</h2>
      <div class="card">
        <div class="row wrap">
          {phraseBank.sections.map((s) => (
            <button class={`btn-small ${sections.includes(s.id) ? 'btn-primary' : ''}`} onClick={() => toggle(s.id)}>
              {s.title}
            </button>
          ))}
        </div>
        <p class="tiny muted">{sections.length ? 'Toca otra vez para quitar una sección.' : 'Todas las secciones.'}</p>
        <label class="field">
          <span>Dirección</span>
          <select value={dir} onChange={(e) => setDir(e.currentTarget.value as Direction | 'both')}>
            <option value="both">Las dos</option>
            <option value="es">Español → inglés (reconocer)</option>
            <option value="en">Inglés → español (producir)</option>
          </select>
        </label>
        <label class="row" style={{ gap: 8 }}>
          <input type="checkbox" checked={coreOnly} onChange={(e) => setCoreOnly(e.currentTarget.checked)} />
          <span class="small">Solo las imprescindibles (★)</span>
        </label>
        <div class="row wrap tiny muted" style={{ marginTop: 8 }}>
          {LEVELS.map((l) => (
            <span>
              {l.label}: {stats.levels[l.id]}
            </span>
          ))}
        </div>
      </div>

      <h2 class="row spread">
        <span>Lista ({shown.length})</span>
        <button class="btn-small" onClick={() => setBrowse(!browse)}>
          {browse ? 'Ocultar' : 'Ver'}
        </button>
      </h2>
      {browse &&
        phraseBank.sections
          .filter((s) => shown.some((p) => p.section === s.id))
          .map((s) => (
            <div class="card">
              <b>{s.title}</b>
              <p class="tiny muted">{s.tip}</p>
              {shown
                .filter((p) => p.section === s.id)
                .map((p) => (
                  <div style={{ padding: '6px 0' }}>
                    <div>
                      {p.core && '★ '}
                      <b>{p.es}</b> <Speak text={p.es} />
                    </div>
                    <div class="small muted">{p.en}</div>
                    {p.note && <div class="tiny">{p.note}</div>}
                  </div>
                ))}
            </div>
          ))}
    </div>
  );
}

function PhraseSession({ queue: initial, onDone }: { queue: PhraseCard[]; onDone: () => void }) {
  const app = useApp();
  const [queue, setQueue] = useState(initial);
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const [tally, setTally] = useState({ ok: 0, again: 0 });
  const [before] = useState(() => new Set(phraseStates(app.attempts).keys()));
  const again = useRef(new Map<string, number>());
  const shownAt = useRef(Date.now());
  const card = queue[pos];

  useEffect(() => {
    shownAt.current = Date.now();
    setShown(false);
  }, [pos]);

  if (!card) {
    return (
      <div class="screen no-tabs">
        <h1>¡Hecho!</h1>
        <div class="row" style={{ margin: '12px 0' }}>
          <div class="stat">
            <b>{tally.ok}</b>
            <span>bien</span>
          </div>
          <div class="stat">
            <b>{tally.again}</b>
            <span>otra vez</span>
          </div>
        </div>
        <p class="small muted">Las que marcaste «Otra vez» vuelven pronto; las fáciles tardan más en volver.</p>
        <button class="btn-primary btn-block" onClick={onDone}>
          Volver
        </button>
      </div>
    );
  }

  const front = card.dir === 'es' ? card.phrase.es : card.phrase.en;
  const back = card.dir === 'es' ? card.phrase.en : card.phrase.es;

  function rate(g: Grade) {
    app.addAttempts([phraseAttempt(card, g, Date.now() - shownAt.current)]);
    setTally((t) => (g === Rating.Again ? { ...t, again: t.again + 1 } : { ...t, ok: t.ok + 1 }));
    let q = queue;
    const n = again.current.get(card.id) ?? 0;
    if (g === Rating.Again && n < 2) {
      // Comes back a few cards later in the same session.
      again.current.set(card.id, n + 1);
      q = [...queue];
      q.splice(Math.min(pos + 4, q.length), 0, card);
      setQueue(q);
    }
    setPos(pos + 1);
  }

  return (
    <div class="screen no-tabs">
      <div class="drill-top">
        <button class="btn-ghost" onClick={onDone} aria-label="Salir">
          ✕
        </button>
        <div class="progress" aria-hidden="true">
          <i style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span class="small muted">
          {pos + 1}/{queue.length}
        </span>
      </div>
      <div class="row wrap">
        <span class="pill">{sectionTitle.get(card.phrase.section)}</span>
        <span class="pill">{card.dir === 'es' ? 'ES → EN' : 'EN → ES'}</span>
        {card.phrase.core && <span class="pill accent">★</span>}
        {!before.has(card.id) && !again.current.has(card.id) && <span class="pill">Nueva</span>}
        {again.current.has(card.id) && !shown && <span class="pill accent">Otra vez</span>}
      </div>

      <div class="flashcard">
        <div class="fc-main" lang={card.dir === 'es' ? 'es' : 'en'}>
          {front} {card.dir === 'es' && <Speak text={front} />}
        </div>
        {!shown ? (
          <>
            <p class="tiny muted" style={{ marginTop: 12 }}>
              {card.dir === 'es' ? '¿Qué significa? Dilo en inglés.' : 'Dilo en español, en voz alta o por escrito.'}
            </p>
            <div class="sticky-actions">
              <button class="btn-primary grow" onClick={() => setShown(true)}>
                Mostrar respuesta
              </button>
            </div>
          </>
        ) : (
          <>
            <div class="fc-back" style={{ marginTop: 12 }}>
              <div class="fc-en" lang={card.dir === 'es' ? 'en' : 'es'}>
                <b>{back}</b> {card.dir === 'en' && <Speak text={back} />}
              </div>
              {card.phrase.note && <p class="small">{card.phrase.note}</p>}
              <p class="tiny muted">Registro: {card.phrase.register}</p>
            </div>
            <div class="sticky-actions">
              {RATINGS.map((r) => (
                <button class={`grow ${r.cls}`} onClick={() => rate(r.g)}>
                  {r.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
