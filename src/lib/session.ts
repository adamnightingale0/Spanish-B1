import type { DrillItem } from './schema';
import type { Attempt, Settings } from './db';
import { allItems, isFocusItem, focus, grammarPoints } from './content';
import { lastByItem, masteryByPoint, masteryBySubPoint, recentAccuracy } from './stats';

export interface SessionSpec {
  title: string;
  items: DrillItem[];
  /** Review up to this many vocabulary cards before the drills (Today's session). */
  vocabCount?: number;
  kind?: 'placement' | 'targeted';
  startedAt?: number;
}

/** Rough time cost per item, used to fill a session of N minutes. */
export const itemSeconds = (i: DrillItem) => (i.type === 'cloze' ? 150 : i.type === 'match' ? 60 : i.type === 'transform' || i.type === 'order' || i.type === 'error' ? 45 : 30);

/** Seeded-ish shuffle (Math.random is fine for practice order). */
export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Score items so that unseen and recently-wrong items come first, and items seen today come last. */
export function rankItems(items: DrillItem[], attempts: Attempt[], now = Date.now()): DrillItem[] {
  const last = lastByItem(attempts);
  return items
    .map((it) => {
      const l = last.get(it.id);
      let score = Math.random();
      if (!l) score += 1;
      else {
        if (!l.correct) score += 1.6;
        const ageDays = (now - l.ts) / 864e5;
        if (ageDays < 0.5) score -= 1.5;
        else score += Math.min(ageDays / 7, 1);
      }
      return { it, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.it);
}

function take(items: DrillItem[], seconds: number, used: Set<string>): DrillItem[] {
  const out: DrillItem[] = [];
  let t = 0;
  for (const it of items) {
    if (t >= seconds) break;
    if (used.has(it.id)) continue;
    used.add(it.id);
    out.push(it);
    t += itemSeconds(it);
  }
  return out;
}

export function buildDrill(items: DrillItem[], attempts: Attempt[], count = 20): DrillItem[] {
  return rankItems(items, attempts).slice(0, count);
}

/** "Weak spots": items from the grammar points with the lowest accuracy over the last 14 days. */
export function weakPoints(attempts: Attempt[], k = 4, now = Date.now()): string[] {
  const since = now - 14 * 864e5;
  const tally = new Map<string, { right: number; n: number }>();
  for (const a of attempts) {
    if (a.ts < since || a.grammarPoint.startsWith('deck-')) continue; // phrase-bank cards are not a grammar point
    const t = tally.get(a.grammarPoint) ?? { right: 0, n: 0 };
    t.n++;
    if (a.correct) t.right++;
    tally.set(a.grammarPoint, t);
  }
  return [...tally.entries()]
    .filter(([, t]) => t.n >= 3 && t.right / t.n < 0.9)
    .sort((a, b) => a[1].right / a[1].n - b[1].right / b[1].n)
    .slice(0, k)
    .map(([id]) => id);
}
export { recentAccuracy };

export function buildWeakSpots(attempts: Attempt[], count = 20): SessionSpec {
  const pts = new Set(weakPoints(attempts));
  if (!pts.size) return { title: 'Puntos débiles', items: [] };
  return { title: 'Puntos débiles', items: buildDrill(allItems.filter((i) => pts.has(i.grammarPoint)), attempts, count) };
}

/**
 * Today's session: Focus area ≥ 25% (40% while its mastery is under 80%), one cloze story, the weakest
 * grammar points, and a review balanced so every unit comes up equally often (see balancedByUnit).
 */
export const CARD_SECONDS = 10;

/**
 * vocabAvailable = flashcards due now plus new cards still allowed today. Up to a quarter of the
 * session goes to them (reviewed first); the rest goes to the drills below.
 */
export function buildTodaySession(attempts: Attempt[], settings: Settings, now = Date.now(), vocabAvailable = 0): SessionSpec {
  const vocabCount = Math.min(vocabAvailable, Math.floor((settings.sessionMinutes * 60 * 0.25) / CARD_SECONDS));
  const total = settings.sessionMinutes * 60 - vocabCount * CARD_SECONDS;
  const used = new Set<string>();
  const out: DrillItem[] = [];

  const focusItems = focusPool(settings.focus);
  const focusMastery = focusMasteryValue(attempts, settings.focus);
  const focusShare = focusItems.length ? (focusMastery !== null && focusMastery >= 0.8 ? 0.25 : 0.4) : 0;

  // 1. One cloze story from the focus pack (the main past-tense exercise type).
  if (focusItems.length) {
    const cloze = rankItems(focusItems.filter((i) => i.type === 'cloze'), attempts, now);
    out.push(...take(cloze.slice(0, 1), 1, used));
  }
  // 2. Focus drills.
  out.push(...take(rankItems(focusItems.filter((i) => i.type !== 'cloze'), attempts, now), total * focusShare - 150, used));

  // 3. Weak spots (lowest recent accuracy).
  const weak = new Set(weakPoints(attempts, 3));
  out.push(...take(rankItems(allItems.filter((i) => weak.has(i.grammarPoint) && i.type !== 'cloze'), attempts, now), total * 0.2, used));

  // 4. Balanced review: the rest of the session goes, one item at a time, to whichever unit has had the fewest
  //    items in the last 14 days (counting today's picks so far). Over a few days every unit comes up equally.
  const spent = out.reduce((s, i) => s + itemSeconds(i), 0);
  out.push(...balancedByUnit(attempts, out, total - spent, used, now));

  return { title: 'Sesión de hoy', items: interleaveFocus(out), vocabCount };
}

export const BALANCE_DAYS = 14;

/** Items per unit in the last 14 days (story gaps count once per story), plus items already picked today. */
export function unitExposure(attempts: Attempt[], picked: DrillItem[] = [], now = Date.now()): Map<number, number> {
  const since = now - BALANCE_DAYS * 864e5;
  const counts = new Map<number, number>([...new Set(allItems.map((i) => i.unit))].map((u) => [u, 0]));
  const seenStory = new Set<string>();
  for (const a of attempts) {
    // Entreno dirigido is extra practice on top of the daily session, so it doesn't count towards unit balance.
    if (a.ts < since || !counts.has(a.unit) || a.itemId.startsWith('tg-')) continue;
    if (a.itemId.includes('#')) {
      const k = `${a.itemId.split('#')[0]}@${Math.floor(a.ts / 36e5)}`;
      if (seenStory.has(k)) continue;
      seenStory.add(k);
    }
    counts.set(a.unit, counts.get(a.unit)! + 1);
  }
  for (const i of picked) counts.set(i.unit, (counts.get(i.unit) ?? 0) + 1);
  return counts;
}

function balancedByUnit(attempts: Attempt[], picked: DrillItem[], seconds: number, used: Set<string>, now: number): DrillItem[] {
  const counts = unitExposure(attempts, picked, now);
  const queues = new Map<number, DrillItem[]>();
  for (const u of counts.keys()) queues.set(u, rankItems(allItems.filter((i) => i.unit === u && i.type !== 'cloze' && !used.has(i.id)), attempts, now));
  const out: DrillItem[] = [];
  let t = 0;
  while (t < seconds) {
    const open = [...queues.entries()].filter(([, q]) => q.length);
    if (!open.length) break;
    // The least-practised unit (ties broken at random).
    const [u, q] = open.sort((a, b) => counts.get(a[0])! - counts.get(b[0])! || Math.random() - 0.5)[0];
    const it = q.shift()!;
    if (used.has(it.id)) continue;
    used.add(it.id);
    out.push(it);
    counts.set(u, counts.get(u)! + 1);
    t += itemSeconds(it);
  }
  return out;
}

/** Keep the cloze first, then mix the rest so focus items are spread through the session. */
function interleaveFocus(items: DrillItem[]): DrillItem[] {
  const [first, ...rest] = items;
  if (!first) return [];
  return first.type === 'cloze' ? [first, ...shuffle(rest)] : shuffle(items);
}

export function focusPool(focusSetting: string): DrillItem[] {
  if (focusSetting === 'none') return [];
  if (focusSetting === 'past-tenses') return allItems.filter(isFocusItem);
  return allItems.filter((i) => i.grammarPoint === focusSetting);
}

export function focusMasteryValue(attempts: Attempt[], focusSetting: string): number | null {
  if (focusSetting === 'none') return null;
  const pool = new Set(focusPool(focusSetting).map((i) => i.grammarPoint));
  const rel = attempts.filter((a) => pool.has(a.grammarPoint));
  const recent = rel.slice(-40);
  if (recent.length < 5) return null;
  return recent.filter((a) => a.correct).length / recent.length;
}

export function focusLabel(focusSetting: string): string {
  if (focusSetting === 'none') return 'Sin foco';
  if (focusSetting === 'past-tenses') return focus.title;
  return grammarPoints.find((g) => g.id === focusSetting)?.title ?? focusSetting;
}

export { masteryByPoint, masteryBySubPoint };
