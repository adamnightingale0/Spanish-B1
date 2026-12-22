import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import { DEFAULT_SETTINGS, type Attempt } from '../src/lib/db';
import { buildTodaySession } from '../src/lib/session';
import { targeted, targetedItems, isTargetedId, allItems, phraseBank } from '../src/lib/content';
import {
  phaseFor,
  countsFor,
  buildTargetedSession,
  reviewStates,
  dueReviews,
  misItems,
  pickMis,
  misStates,
  produceHits,
  errorStatus,
  dayStart,
  trackOf
} from '../src/lib/targeted';
import { phraseCards, buildPhraseQueue, phraseStates, phraseAttempt, phraseStats } from '../src/lib/phrases';

const DAY = 864e5;
const at = (iso: string) => new Date(`${iso}T10:00`).getTime();
const settings = { ...DEFAULT_SETTINGS, examDate: '2027-01-18', sessionMinutes: 15 };
const att = (itemId: string, ts: number, correct: boolean, extra: Partial<Attempt> = {}): Attempt => ({
  key: `${ts}-${itemId}`,
  itemId,
  grammarPoint: 'past-review',
  unit: 1,
  ts,
  correct,
  given: '',
  ...extra
});

describe('Entreno dirigido: content', () => {
  it('has the two tracks, Tus frases and the email errors', () => {
    expect(targetedItems.length).toBeGreaterThan(200);
    expect(targeted.sourceErrors.length).toBe(12);
    expect(misItems.length).toBeGreaterThanOrEqual(8);
    for (const i of targetedItems) expect(trackOf(i)).toBeDefined();
  });
  it('never leaks into the general pool or the daily session', () => {
    expect(allItems.some((i) => isTargetedId(i.id))).toBe(false);
    const s = buildTodaySession([], settings, at('2026-12-22'));
    expect(s.items.some((i) => isTargetedId(i.id))).toBe(false);
  });
  it('every produce model answer meets its own targets (accents optional)', () => {
    for (const i of targetedItems) if (i.type === 'produce') expect(produceHits(i.answers[0], i.targets).every(Boolean), i.id).toBe(true);
    const p = targetedItems.find((i) => i.type === 'produce' && /harías/.test(i.prompt));
    if (p?.type === 'produce') expect(produceHits('yo que tu, compraria un coche', p.targets)[0]).toBe(true);
  });
});

describe('Entreno dirigido: 4-week plan', () => {
  it('follows the plan counted back from the exam', () => {
    expect(phaseFor('2027-01-18', at('2026-12-22')).id).toBe('pasados-1');
    expect(phaseFor('2027-01-18', at('2027-01-01')).id).toBe('pasados-2');
    expect(phaseFor('2027-01-18', at('2027-01-06')).id).toBe('consejos');
    expect(phaseFor('2027-01-18', at('2027-01-13')).id).toBe('mixto');
    expect(phaseFor('2027-01-18', at('2027-01-18')).id).toBe('examen');
    expect(phaseFor('2027-01-18', at('2027-01-20')).id).toBe('despues');
  });
  it('splits the items by track as planned, and the Settings mix overrides it', () => {
    expect(countsFor(settings, at('2026-12-22'))).toMatchObject({ a: 16, b: 5 });
    expect(countsFor(settings, at('2027-01-06'))).toMatchObject({ a: 7, b: 14 });
    expect(countsFor(settings, at('2027-01-13'))).toMatchObject({ a: 10, b: 10 });
    expect(countsFor({ ...settings, targetedMix: 'consejos' }, at('2026-12-22'))).toMatchObject({ a: 0, b: 21 });
    expect(countsFor({ ...settings, sessionMinutes: 30 }, at('2026-12-22'))).toMatchObject({ a: 32, b: 10 });
  });
  it('builds a week-1 session: Tus frases first, then a story, track B only from its two sub-points', () => {
    const s = buildTargetedSession([], settings, at('2026-12-22'));
    expect(s.items.slice(0, 3).every((i) => i.subPoint === 'mis-frases')).toBe(true);
    expect(s.items[3].type).toBe('cloze');
    const b = s.items.filter((i) => trackOf(i) === 'B');
    expect(b.length).toBe(5);
    expect(b.every((i) => ['subj-recomendar', 'yo-que-tu'].includes(i.subPoint!))).toBe(true);
    expect(s.items[s.items.length - 1].type).toBe('produce');
    expect(new Set(s.items.map((i) => i.id)).size).toBe(s.items.length);
  });
  it('in week 3 the frase propia answers «¿Qué harías tú?»', () => {
    const s = buildTargetedSession([], settings, at('2027-01-06'));
    const p = s.items[s.items.length - 1];
    expect(p.type === 'produce' && /harías/.test(p.prompt)).toBe(true);
  });
  it('on exam day only Tus frases and due reviews', () => {
    const wrong = targetedItems.find((i) => trackOf(i) === 'A' && i.type !== 'cloze')!;
    const s = buildTargetedSession([att(wrong.id, at('2027-01-17'), false)], settings, at('2027-01-18'));
    expect(s.items.every((i) => i.subPoint === 'mis-frases' || i.id === wrong.id)).toBe(true);
    expect(s.items.some((i) => i.id === wrong.id)).toBe(true);
  });
});

describe('Entreno dirigido: review queue and Tus frases', () => {
  const id = targetedItems.find((i) => trackOf(i) === 'A' && i.type !== 'cloze')!.id;
  it('a wrong item comes back the next day, then after 3 and 7 days, then leaves', () => {
    const d0 = at('2026-12-22');
    let a = [att(id, d0, false)];
    expect(reviewStates(a).get(id)).toMatchObject({ box: 1, due: dayStart(d0) + DAY });
    expect(dueReviews(a, d0)).toEqual([]);
    expect(dueReviews(a, d0 + DAY)).toEqual([id]);
    a = [...a, att(id, d0 + DAY, true)];
    expect(reviewStates(a).get(id)).toMatchObject({ box: 2, due: dayStart(d0 + DAY) + 3 * DAY });
    a = [...a, att(id, d0 + 4 * DAY, true)];
    expect(reviewStates(a).get(id)!.box).toBe(3);
    a = [...a, att(id, d0 + 11 * DAY, true)];
    expect(reviewStates(a).get(id)!.box).toBe(0);
    expect(dueReviews(a, d0 + 30 * DAY)).toEqual([]);
  });
  it('only the first try of the day counts', () => {
    const d0 = at('2026-12-22');
    const a = [att(id, d0, false), att(id, d0 + 60_000, true)];
    expect(reviewStates(a).get(id)!.box).toBe(1);
  });
  it('rotates Tus frases and retires one after 3 right days', () => {
    const m = misItems[0].id;
    const d0 = at('2026-12-22');
    const a = [att(m, d0, true), att(m, d0 + 3 * DAY, true), att(m, d0 + 6 * DAY, true)];
    expect(misStates(a).get(m)).toMatchObject({ retired: true, interval: 7 });
    expect(pickMis(a, d0 + 8 * DAY, 20).some((i) => i.id === m)).toBe(false);
    expect(pickMis(a, d0 + 13 * DAY, 20).some((i) => i.id === m)).toBe(true);
    expect(pickMis([], d0).length).toBe(3);
  });
  it('marks an email error as superado after mostly right answers', () => {
    const e = targeted.sourceErrors[0].id;
    const ids = targetedItems.filter((i) => i.sourceError === e).map((i) => i.id);
    expect(errorStatus(e, []).status).toBe('pendiente');
    const others = ids.filter((x) => !misItems.some((m) => m.id === x)).slice(0, 4);
    const own = misItems.filter((m) => m.sourceError === e).map((m) => m.id);
    const a = [...others, ...others, ...own].map((x, k) => att(x, at('2026-12-22') + k * 1000, true));
    expect(errorStatus(e, a).status).toBe('superado');
    // His own sentence wrong last time keeps it «en progreso».
    if (own.length) expect(errorStatus(e, [...a, att(own[0], at('2026-12-23'), false)]).status).toBe('en progreso');
  });
});

describe('Banco de frases', () => {
  it('has two cards per phrase, with English on every phrase', () => {
    expect(phraseBank.phrases.length).toBeGreaterThanOrEqual(100);
    expect(phraseCards.length).toBe(phraseBank.phrases.length * 2);
    for (const p of phraseBank.phrases) expect(p.en.trim().length).toBeGreaterThan(0);
  });
  it('starts with core phrases, Spanish → English first, never both sides in a row', () => {
    const q = buildPhraseQueue([], {}, 'study');
    expect(q.length).toBeGreaterThan(0);
    expect(q.every((c) => c.dir === 'es' && c.phrase.core)).toBe(true);
    for (let i = 1; i < q.length; i++) expect(q[i].phrase.id === q[i - 1].phrase.id).toBe(false);
  });
  it('schedules by self-rating: Otra vez comes back soon, Fácil much later', () => {
    const [c1, c2] = phraseCards.filter((c) => c.dir === 'es');
    const now = at('2026-12-22');
    const a = [phraseAttempt(c1, Rating.Again, 3000, now), phraseAttempt(c2, Rating.Easy, 3000, now)];
    const st = phraseStates(a);
    expect(st.get(c1.id)!.due - now).toBeLessThan(DAY);
    expect(st.get(c2.id)!.due - now).toBeGreaterThan(2 * DAY);
    expect(buildPhraseQueue(a, {}, 'study', now + DAY).some((c) => c.id === c1.id)).toBe(true);
    expect(phraseStats(a, {}, now + DAY).due).toBeGreaterThanOrEqual(1);
  });
  it('phrase attempts stay out of the grammar stats and unit balance', () => {
    const a = phraseAttempt(phraseCards[0], Rating.Good, 1000);
    expect(a.grammarPoint.startsWith('deck-')).toBe(true);
    expect(a.unit).toBe(-1);
  });
});

describe('Email error explanations', () => {
  it('every email error explains why the original was wrong', () => {
    for (const e of targeted.sourceErrors) expect(e.explain.length, e.id).toBeGreaterThan(80);
  });
  it('every «Tus frases» sentence points to an error with an explanation', () => {
    for (const m of misItems) expect(targeted.sourceErrors.some((e) => e.id === m.sourceError), m.id).toBe(true);
  });
});
