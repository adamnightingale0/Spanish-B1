/**
 * Banco de frases del correo: flashcards for the B1 email phrase bank (Spanish ↔ English). Each phrase gives two
 * cards, one per direction, so you learn to recognise a phrase and to produce it. You reveal the answer and rate
 * yourself (Otra vez / Difícil / Bien / Fácil), as in Anki. Scheduling is FSRS replayed from the attempts history,
 * like the irregular-verb cards, so progress is part of the normal backup and needs no extra storage.
 */
import { fsrs, generatorParameters, createEmptyCard, Rating, type Card, type Grade } from 'ts-fsrs';
import type { Attempt } from './db';
import type { PhrasePack } from './schema';
import { phraseBank } from './content';
import { levelOf, type Level, LEVELS, whenLabel } from './conjCards';
export { LEVELS, whenLabel };

export type Direction = 'es' | 'en'; // the side shown on the front
export type Phrase = PhrasePack['phrases'][number];

export interface PhraseCard {
  id: string; // `${phrase.id}@es` (front Spanish) or `${phrase.id}@en` (front English)
  phrase: Phrase;
  dir: Direction;
}

/** Attempts for phrase cards are logged under this pseudo grammar point and unit, which the grammar stats skip. */
export const PHRASE_POINT = 'deck-frases';
export const PHRASE_UNIT = -1;

export const phraseCards: PhraseCard[] = phraseBank.phrases.flatMap((p) => (['es', 'en'] as const).map((dir) => ({ id: `${p.id}@${dir}`, phrase: p, dir })));
export const isPhraseId = (id: string) => id.startsWith('pb-');

const scheduler = fsrs(generatorParameters({ enable_fuzz: false, enable_short_term: true, maximum_interval: 30 }));
export const SESSION_SIZE = 20;
export const NEW_PER_SESSION = 8;

/** Self-rating on the card, or (for safety) right/wrong when there isn't one. */
export function phraseGrade(a: Pick<Attempt, 'correct' | 'grade'>): Grade {
  if (a.grade && a.grade >= 1 && a.grade <= 4) return a.grade as Grade;
  return a.correct ? Rating.Good : Rating.Again;
}

export interface PhraseState {
  card: Card;
  level: Level;
  due: number;
  misses: number;
}

export function phraseStates(attempts: Attempt[]): Map<string, PhraseState> {
  const cards = new Map<string, { card: Card; misses: number }>();
  for (const a of attempts) {
    if (!isPhraseId(a.itemId)) continue;
    const prev = cards.get(a.itemId) ?? { card: createEmptyCard(new Date(a.ts)), misses: 0 };
    const g = phraseGrade(a);
    cards.set(a.itemId, { card: scheduler.next(prev.card, new Date(a.ts), g).card, misses: prev.misses + (g === Rating.Again ? 1 : 0) });
  }
  const out = new Map<string, PhraseState>();
  for (const [id, { card, misses }] of cards) out.set(id, { card, level: levelOf(card), due: card.due.getTime(), misses });
  return out;
}

export interface PhraseFilter {
  sections?: string[]; // empty or undefined = all
  coreOnly?: boolean;
  dir?: Direction | 'both';
}

export function filterCards(f: PhraseFilter = {}): PhraseCard[] {
  return phraseCards.filter(
    (c) =>
      (!f.sections?.length || f.sections.includes(c.phrase.section)) &&
      (!f.coreOnly || c.phrase.core) &&
      (!f.dir || f.dir === 'both' || f.dir === c.dir)
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Never both sides of the same phrase next to each other (one would give the other away). */
function spreadPairs(cards: PhraseCard[]): PhraseCard[] {
  const left = [...cards];
  const out: PhraseCard[] = [];
  while (left.length) {
    const prev = out[out.length - 1]?.phrase.id;
    let i = left.findIndex((c) => c.phrase.id !== prev);
    if (i < 0) i = 0;
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

/**
 * study: due cards first (oldest due first), then new ones (core phrases first, Spanish→English before
 * English→Spanish, in the order of the email). all: every card in the filter, shuffled (free practice).
 */
export function buildPhraseQueue(attempts: Attempt[], f: PhraseFilter = {}, mode: 'study' | 'all' = 'study', now = Date.now()): PhraseCard[] {
  const cards = filterCards(f);
  if (mode === 'all') return spreadPairs(shuffle(cards));
  const st = phraseStates(attempts);
  const due = cards
    .filter((c) => st.has(c.id) && st.get(c.id)!.due <= now)
    .sort((a, b) => st.get(a.id)!.due - st.get(b.id)!.due)
    .slice(0, SESSION_SIZE);
  const fresh = cards
    .filter((c) => !st.has(c.id))
    // A phrase's English→Spanish card waits until its Spanish→English card has been seen.
    .filter((c) => c.dir === 'es' || st.has(`${c.phrase.id}@es`) || f.dir === 'en')
    .sort((a, b) => Number(b.phrase.core) - Number(a.phrase.core))
    .slice(0, Math.max(0, Math.min(NEW_PER_SESSION, SESSION_SIZE + 5 - due.length)));
  return spreadPairs([...shuffle(due), ...fresh]);
}

export function phraseStats(attempts: Attempt[], f: PhraseFilter = {}, now = Date.now()) {
  const st = phraseStates(attempts);
  const levels: Record<Level, number> = { nueva: 0, aprendiendo: 0, repasando: 0, dominada: 0 };
  let due = 0;
  let nextDue = Infinity;
  const cards = filterCards(f);
  for (const c of cards) {
    const s = st.get(c.id);
    if (!s) {
      levels.nueva++;
      continue;
    }
    levels[s.level]++;
    if (s.due <= now) due++;
    else nextDue = Math.min(nextDue, s.due);
  }
  return { total: cards.length, due, levels, nextDue: nextDue === Infinity ? null : nextDue };
}

export function phraseAttempt(card: PhraseCard, grade: Grade, ms: number, now = Date.now()): Attempt {
  return {
    key: `${now}-${card.id}`,
    itemId: card.id,
    grammarPoint: PHRASE_POINT,
    unit: PHRASE_UNIT,
    ts: now,
    correct: grade !== Rating.Again,
    given: '',
    grade,
    ms
  };
}

