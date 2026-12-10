import { describe, it, expect } from 'vitest';
import { allItems, ortografiaItems, ortografiaPoints, isOrtografia, gpById } from '../src/lib/content';
import { checkAnswer, normalise, stripAccents } from '../src/lib/answer';

describe('ortografía pack', () => {
  it('has ten points, each with at least 6 items, tagged with its unit', () => {
    expect(ortografiaPoints.length).toBe(10);
    for (const g of ortografiaPoints) {
      const items = ortografiaItems.filter((i) => i.grammarPoint === g.id);
      expect(items.length, g.id).toBeGreaterThanOrEqual(6);
      for (const i of items) expect(i.unit).toBe(g.unit);
    }
  });
  it('is part of allItems, so mastery, weak spots and daily sessions see it', () => {
    for (const i of ortografiaItems) expect(allItems).toContain(i);
    expect(ortografiaItems.every(isOrtografia)).toBe(true);
    expect(allItems.filter(isOrtografia).length).toBe(ortografiaItems.length);
    expect(gpById.get('orto-tilde-diacritica')?.unit).toBe(5);
  });
  it('a typed answer without its accent is wrong in strict mode (always used for these items)', () => {
    const accented = ortografiaItems.filter((i) => i.type === 'gap' && stripAccents(i.answers[0]) !== i.answers[0]);
    expect(accented.length).toBeGreaterThan(15);
    for (const i of accented) {
      if (i.type !== 'gap') continue;
      expect(checkAnswer(i.answers[0], i.answers, 'strict').correct).toBe(true);
      const r = checkAnswer(stripAccents(i.answers[0]), i.answers, 'strict');
      expect(r.correct, i.id).toBe(false);
      expect(r.accentOnly).toBe(true);
    }
  });
  it('choice options often differ only in capitals, commas or ¿, so choices are marked by exact match', () => {
    const choices = ortografiaItems.filter((i) => i.type === 'choice');
    const lookAlike = choices.filter((i) => i.type === 'choice' && i.options.some((o) => o !== i.answers[0] && stripAccents(normalise(o)) === stripAccents(normalise(i.answers[0]))));
    // Without exact matching these would be marked right whatever option was tapped.
    expect(lookAlike.length).toBeGreaterThan(10);
    for (const i of choices) if (i.type === 'choice') expect(new Set(i.options).size).toBe(i.options.length);
  });
});
