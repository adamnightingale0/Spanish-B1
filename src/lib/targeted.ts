/**
 * Entreno dirigido: a standalone daily session on the two areas behind Adam's real errors in Texto 2
 * (track A: past tenses; track B: subjunctive and advice). It follows a fixed 4-week plan counted back from the
 * exam date, keeps a Leitner review queue and rotates «Tus frases» (his own sentences). Everything is worked out
 * from the attempts history, so progress needs no extra storage and is part of the normal backup.
 */
import type { DrillItem } from './schema';
import type { Attempt, Settings } from './db';
import type { SessionSpec } from './session';
import { rankItems, itemSeconds } from './session';
import { targeted, targetedItems, allItems } from './content';
import { masteryBySubPoint, daysUntil, type Mastery } from './stats';
import { stripAccents } from './answer';

export type Track = 'A' | 'B';
export type TargetedMix = 'auto' | 'pasados' | 'consejos' | 'mitad';
export type PhaseId = 'pasados-1' | 'pasados-2' | 'consejos' | 'mixto' | 'examen' | 'despues';

export interface PlanPhase {
  id: PhaseId;
  label: string;
  /** Days before the exam this phase covers: from ≥ minDays to ≤ maxDays (inclusive). */
  minDays: number;
  maxDays: number;
  a: number;
  b: number;
  note: string;
  /** Track B is limited to these sub-points (week 1 keeps them warm). */
  bOnly?: string[];
  /** Extra weight for these sub-points. */
  boost?: string[];
}

/** The 4-week plan, counted back from the exam date (18 Jan 2027 → 22 Dec starts week 1). */
export const PLAN: PlanPhase[] = [
  { id: 'pasados-1', label: 'Semana 1 · Pasados', minDays: 21, maxDays: Infinity, a: 16, b: 5, note: 'Indefinido / imperfecto / perfecto. Consejos solo con «te recomiendo que» y «yo que tú».', bOnly: ['subj-recomendar', 'yo-que-tu'] },
  { id: 'pasados-2', label: 'Semana 2 · Pasados', minDays: 14, maxDays: 20, a: 14, b: 7, note: 'Más perfecto vs indefinido y verbos que cambian (supe / sabía).', boost: ['pas-perfecto-es', 'pas-significado'] },
  { id: 'consejos', label: 'Semana 3 · Subjuntivo y consejos', minDays: 7, maxDays: 13, a: 7, b: 14, note: 'Te recomiendo que, espero que, quizás, yo que tú. La frase propia siempre responde a «¿Qué harías tú?».' },
  { id: 'mixto', label: 'Semana 4 · Mezcla tipo examen', minDays: 1, maxDays: 6, a: 10, b: 10, note: 'Todo mezclado, más «encuentra el error» e historias.', boost: ['pas-historias'] },
  { id: 'examen', label: 'Día del examen', minDays: 0, maxDays: 0, a: 0, b: 0, note: 'Solo un calentamiento de 5 minutos: tus frases y los repasos pendientes. ¡Suerte!' },
  { id: 'despues', label: 'Después del examen', minDays: -Infinity, maxDays: -1, a: 8, b: 8, note: 'Mantenimiento (desactivado por defecto; actívalo en Ajustes).' }
];

export const MIS_PER_SESSION = 3;
export const REVIEW_CAP = 6;
/** Leitner intervals in days for boxes 1, 2, 3 (box 1 = wrong last time). After box 3 the item leaves the queue. */
export const LEITNER_DAYS = [1, 3, 7];

export const subPointById = new Map(targeted.subPoints.map((s) => [s.id, s]));
export const sourceErrorById = new Map(targeted.sourceErrors.map((e) => [e.id, e]));
export const trackOf = (i: Pick<DrillItem, 'subPoint'>): Track | 'mis' | 'prod' | undefined => subPointById.get(i.subPoint ?? '')?.track;
export const TRACK_A = targeted.subPoints.filter((s) => s.track === 'A');
export const TRACK_B = targeted.subPoints.filter((s) => s.track === 'B');

const DAY = 864e5;
export function dayStart(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
export const dayKey = (ts: number) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const daysBetween = (a: number, b: number) => Math.round((dayStart(b) - dayStart(a)) / DAY);

export function phaseFor(examDate: string, now = Date.now()): PlanPhase {
  const d = daysUntil(examDate, now);
  return PLAN.find((p) => d >= p.minDays && d <= p.maxDays)!;
}

/** Items per track for today, after the Settings override and the session length (15 min = the plan's counts). */
export function countsFor(settings: Pick<Settings, 'examDate' | 'sessionMinutes'> & { targetedMix?: TargetedMix }, now = Date.now()) {
  const phase = phaseFor(settings.examDate, now);
  const total = phase.a + phase.b;
  const mix = settings.targetedMix ?? 'auto';
  let { a, b } = phase;
  if (phase.id !== 'examen' && mix !== 'auto') {
    const n = total || 16;
    [a, b] = mix === 'pasados' ? [n, 0] : mix === 'consejos' ? [0, n] : [Math.ceil(n / 2), Math.floor(n / 2)];
  }
  const scale = Math.min(2, Math.max(0.6, (settings.sessionMinutes || 15) / 15));
  return { phase, a: Math.round(a * scale), b: Math.round(b * scale), mix };
}

/* ---------- Review queue (Leitner), worked out from the attempts ---------- */

export interface ReviewState {
  box: number; // 0 = not in the queue; 1–3 = in the queue
  due: number; // start of the day it is due
  lastDay: number;
}

/** One result per item per day: the first try that day (a story counts as right only if every gap was right). */
function dailyResults(attempts: Attempt[], keep: (id: string) => boolean): Map<string, { day: number; correct: boolean }[]> {
  const byItemDay = new Map<string, Map<number, { correct: boolean; ts: number; n: number }>>();
  for (const a of attempts) {
    const id = a.itemId.split('#')[0];
    if (!keep(id)) continue;
    const day = dayStart(a.ts);
    let days = byItemDay.get(id);
    if (!days) byItemDay.set(id, (days = new Map()));
    const prev = days.get(day);
    if (!prev) days.set(day, { correct: a.correct, ts: a.ts, n: 1 });
    // Gaps of the same story answered within a few seconds belong to the same first try.
    else if (a.itemId.includes('#') && a.ts - prev.ts < 60_000 && prev.n < 20) days.set(day, { correct: prev.correct && a.correct, ts: a.ts, n: prev.n + 1 });
  }
  const out = new Map<string, { day: number; correct: boolean }[]>();
  for (const [id, days] of byItemDay) out.set(id, [...days.entries()].sort((x, y) => x[0] - y[0]).map(([day, r]) => ({ day, correct: r.correct })));
  return out;
}

export function reviewStates(attempts: Attempt[]): Map<string, ReviewState> {
  const out = new Map<string, ReviewState>();
  for (const [id, days] of dailyResults(attempts, (id) => id.startsWith('tg-'))) {
    let box = 0;
    let last = 0;
    for (const { day, correct } of days) {
      last = day;
      if (!correct) box = 1;
      else if (box > 0) box = box >= 3 ? 0 : box + 1;
    }
    out.set(id, { box, lastDay: last, due: box ? last + LEITNER_DAYS[box - 1] * DAY : Infinity });
  }
  return out;
}

export function dueReviews(attempts: Attempt[], now = Date.now()): string[] {
  const today = dayStart(now);
  return [...reviewStates(attempts).entries()]
    .filter(([, s]) => s.box > 0 && s.due <= today && s.lastDay < today)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

/* ---------- Tus frases rotation ---------- */

export const misItems = targetedItems.filter((i) => i.subPoint === 'mis-frases');

export interface MisState {
  correctDays: number;
  lastDay: number | null;
  retired: boolean; // right on 3 different days → once a week
  interval: number;
}
export function misStates(attempts: Attempt[]): Map<string, MisState> {
  const res = dailyResults(attempts, (id) => misItems.some((m) => m.id === id));
  return new Map(
    misItems.map((m) => {
      const days = res.get(m.id) ?? [];
      const correctDays = days.filter((d) => d.correct).length;
      const lastWrong = days.length > 0 && !days[days.length - 1].correct;
      const retired = correctDays >= 3 && !lastWrong;
      return [m.id, { correctDays, lastDay: days.length ? days[days.length - 1].day : null, retired, interval: lastWrong ? 1 : retired ? 7 : 3 }];
    })
  );
}

/** Up to 3 of Adam's own sentences: never seen first, then the most overdue. Nothing already seen today. */
export function pickMis(attempts: Attempt[], now = Date.now(), n = MIS_PER_SESSION): DrillItem[] {
  const st = misStates(attempts);
  const today = dayStart(now);
  return misItems
    .map((m) => {
      const s = st.get(m.id)!;
      const overdue = s.lastDay === null ? 1000 : daysBetween(s.lastDay, today) - s.interval;
      return { m, s, overdue: overdue + Math.random() * 0.1 };
    })
    .filter(({ s, overdue }) => s.lastDay !== today && overdue >= 0)
    .sort((a, b) => b.overdue - a.overdue)
    .slice(0, n)
    .map((x) => x.m);
}

/* ---------- Building the session ---------- */

const POINT_WEIGHT_DEFAULT = 0.5;

/** Pick `n` items from a track, spreading them over sub-points and leaning towards the weakest ones. */
function pickTrack(pool: DrillItem[], subIds: string[], n: number, attempts: Attempt[], mastery: Map<string, Mastery>, used: Set<string>, now: number, boost: string[] = []): DrillItem[] {
  const queues = new Map<string, DrillItem[]>();
  for (const s of subIds) queues.set(s, rankItems(pool.filter((i) => i.subPoint === s && !used.has(i.id)), attempts, now));
  const picked = new Map<string, number>();
  const out: DrillItem[] = [];
  while (out.length < n) {
    const open = [...queues.entries()].filter(([, q]) => q.length);
    if (!open.length) break;
    const score = (s: string) => {
      const acc = mastery.get(s)?.accuracy;
      const w = (acc === null || acc === undefined ? POINT_WEIGHT_DEFAULT : 1 - acc) + 0.25 + (boost.includes(s) ? 0.5 : 0);
      return w / (1 + (picked.get(s) ?? 0)) + Math.random() * 0.05;
    };
    const [s, q] = open.sort((x, y) => score(y[0]) - score(x[0]))[0];
    const it = q.shift()!;
    if (used.has(it.id)) continue;
    used.add(it.id);
    out.push(it);
    picked.set(s, (picked.get(s) ?? 0) + 1);
  }
  return out;
}

/** Past-tense stories: the targeted ones plus the stories of the past-tenses focus pack. */
export const storyPool = (): DrillItem[] => [
  ...targetedItems.filter((i) => i.type === 'cloze'),
  ...allItems.filter((i) => i.type === 'cloze' && ['past-review', 'past-combined', 'pluscuamperfecto'].includes(i.grammarPoint))
];

export interface TargetedSession extends SessionSpec {
  phase: PlanPhase;
  counts: { mis: number; a: number; b: number; review: number; produce: number };
}

export function buildTargetedSession(attempts: Attempt[], settings: Settings, now = Date.now()): TargetedSession {
  const { phase, a, b } = countsFor(settings, now);
  const used = new Set<string>();
  const mastery = masteryBySubPoint(attempts);

  // 1. Tus frases.
  const mis = pickMis(attempts, now);
  mis.forEach((i) => used.add(i.id));

  // 2. Due reviews (Leitner), up to 6, split by track; they count towards that track's slots.
  const byId = new Map(targetedItems.map((i) => [i.id, i]));
  const due = dueReviews(attempts, now)
    .map((id) => byId.get(id))
    .filter((i): i is DrillItem => !!i && !used.has(i.id) && i.subPoint !== 'mis-frases');
  const reviewA = due.filter((i) => trackOf(i) === 'A').slice(0, phase.id === 'examen' ? REVIEW_CAP : Math.min(REVIEW_CAP, Math.ceil(a * 0.4)));
  const reviewB = due.filter((i) => trackOf(i) === 'B' || trackOf(i) === 'prod').slice(0, phase.id === 'examen' ? REVIEW_CAP - reviewA.length : Math.min(REVIEW_CAP - reviewA.length, Math.ceil(b * 0.4)));
  [...reviewA, ...reviewB].forEach((i) => used.add(i.id));

  let trackA: DrillItem[] = [];
  let trackB: DrillItem[] = [];
  let produce: DrillItem[] = [];
  if (phase.id !== 'examen') {
    // 3. Track A: one story when the block is big enough (a story is worth ~3 items), then the sub-points.
    let slotsA = Math.max(0, a - reviewA.length);
    if (a >= 10) {
      const story = rankItems(storyPool().filter((i) => !used.has(i.id)), attempts, now)[0];
      if (story) {
        used.add(story.id);
        trackA.push(story);
        slotsA -= 3;
      }
    }
    const poolA = targetedItems.filter((i) => trackOf(i) === 'A' && i.type !== 'cloze');
    trackA.push(...pickTrack(poolA, TRACK_A.map((s) => s.id).filter((s) => s !== 'pas-historias'), slotsA, attempts, mastery, used, now, phase.boost));

    // 4. Track B.
    const bSubs = TRACK_B.map((s) => s.id).filter((s) => !phase.bOnly || phase.bOnly.includes(s));
    const poolB = targetedItems.filter((i) => trackOf(i) === 'B');
    trackB = pickTrack(poolB, bSubs, Math.max(0, b - reviewB.length), attempts, mastery, used, now, phase.boost);

    // 5. Frase propia (in week 3, a «¿Qué harías tú?» prompt).
    const prompts = targetedItems.filter((i) => i.type === 'produce' && !used.has(i.id));
    const preferred = phase.id === 'consejos' ? prompts.filter((i) => i.type === 'produce' && /harías|harias/i.test(i.prompt)) : prompts;
    produce = rankItems(preferred.length ? preferred : prompts, attempts, now).slice(0, 1);
  }

  // Order: Tus frases, then track A (story first), then track B, then the production task. Reviews go inside
  // their track, mixed with the new items.
  const shuffled = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const story = trackA[0]?.type === 'cloze' ? trackA[0] : undefined;
  const restA = story ? trackA.slice(1) : trackA;
  const items = [...mis, ...(story ? [story] : []), ...shuffled([...restA, ...reviewA]), ...shuffled([...trackB, ...reviewB]), ...produce];
  return {
    title: phase.id === 'examen' ? 'Entreno dirigido · calentamiento' : 'Entreno dirigido',
    kind: 'targeted',
    items,
    phase,
    counts: { mis: mis.length, a: trackA.length + reviewA.length, b: trackB.length + reviewB.length, review: reviewA.length + reviewB.length, produce: produce.length }
  };
}

/** A short drill on one sub-point (from the section page). */
export function buildSubPointDrill(sub: string, attempts: Attempt[], n = 12, now = Date.now()): SessionSpec {
  const pool = sub === 'pas-historias' ? storyPool() : targetedItems.filter((i) => i.subPoint === sub);
  const items = rankItems(pool, attempts, now).slice(0, sub === 'pas-historias' ? 3 : n);
  return { title: subPointById.get(sub)?.title ?? sub, items, kind: 'targeted' };
}

export const estimatedMinutes = (items: DrillItem[]) => Math.max(1, Math.round(items.reduce((s, i) => s + itemSeconds(i), 0) / 60));

/* ---------- Progress on the email's errors ---------- */

export type ErrorStatus = 'pendiente' | 'en progreso' | 'superado';
export function errorStatus(id: string, attempts: Attempt[]): { status: ErrorStatus; right: number; n: number } {
  const ids = new Set(targetedItems.filter((i) => i.sourceError === id).map((i) => i.id));
  const rel = attempts.filter((a) => ids.has(a.itemId.split('#')[0]));
  if (!rel.length) return { status: 'pendiente', right: 0, n: 0 };
  const last5 = rel.slice(-5);
  const right = last5.filter((a) => a.correct).length;
  const misIds = new Set(misItems.filter((m) => m.sourceError === id).map((m) => m.id));
  const misLast = [...rel].reverse().find((a) => misIds.has(a.itemId));
  const misOk = misIds.size === 0 || misLast?.correct === true;
  return { status: rel.length >= 3 && right / last5.length >= 0.8 && misOk ? 'superado' : 'en progreso', right, n: last5.length };
}

/** Has today's targeted session been finished? (Settings keeps the date of the last finished session.) */
export const doneToday = (settings: Pick<Settings, 'targetedLastDone'>, now = Date.now()) => settings.targetedLastDone === dayKey(now);

/* ---------- Frase propia (produce) ---------- */

/** Which target structures a free answer contains (case-insensitive; accents optional). */
export function produceHits(text: string, targets: { pattern: string }[]): boolean[] {
  const plain = stripAccents(text);
  return targets.map((t) => {
    try {
      const re = new RegExp(t.pattern, 'iu');
      return re.test(text) || re.test(plain);
    } catch {
      return false;
    }
  });
}
