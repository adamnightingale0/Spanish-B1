import { describe, expect, it } from 'vitest';
import { buildTodaySession } from '../src/lib/session';
import { DEFAULT_SETTINGS, type Attempt } from '../src/lib/db';
import { isFocusItem } from '../src/lib/content';

/** Simulates three weeks of daily sessions and counts how often each unit comes up. */
function simulate(days: number, focus = 'past-tenses') {
  const settings = { ...DEFAULT_SETTINGS, classUnit: 8, sessionMinutes: 15, focus };
  const attempts: Attempt[] = [];
  let now = Date.now() - days * 864e5;
  const nonFocus: Record<number, number> = {};
  const total: Record<number, number> = {};
  for (let d = 0; d < days; d++, now += 864e5) {
    const s = buildTodaySession(attempts, settings, now, 0);
    s.items.forEach((it, k) => {
      const ts = now + k * 1000;
      attempts.push({ key: `${ts}`, itemId: it.id, grammarPoint: it.grammarPoint, subPoint: it.subPoint, unit: it.unit, ts, correct: Math.random() < 0.8, given: '' });
      total[it.unit] = (total[it.unit] ?? 0) + 1;
      if (!isFocusItem(it)) nonFocus[it.unit] = (nonFocus[it.unit] ?? 0) + 1;
    });
  }
  return { nonFocus, total };
}

describe('daily session unit balance', () => {
  const spread = (c: Record<number, number>, units: number[]) => {
    const v = units.map((u) => c[u] ?? 0);
    return { min: Math.min(...v), ratio: Math.max(...v) / Math.max(1, Math.min(...v)) };
  };
  const ALL = Array.from({ length: 13 }, (_, u) => u);

  it('with no focus, every unit comes up about equally often', () => {
    const { total } = simulate(21, 'none');
    console.log('no focus, items per unit:', JSON.stringify(total));
    const s = spread(total, ALL);
    expect(s.min).toBeGreaterThan(0);
    expect(s.ratio).toBeLessThan(1.25);
  });

  it('with the past-tense focus, every unit still comes up at least as often as the others', () => {
    const { total, nonFocus } = simulate(21);
    console.log('past-tense focus, all items per unit:', JSON.stringify(total), 'non-focus:', JSON.stringify(nonFocus));
    // Units whose material is mostly past tenses get extra through the focus; nobody gets less than the rest.
    const s = spread(total, ALL);
    expect(s.min).toBeGreaterThan(0);
    const sorted = ALL.map((u) => total[u] ?? 0).sort((a, b) => a - b);
    expect(sorted[sorted.length - 3] / sorted[0]).toBeLessThan(1.25); // all but the two focus-heavy units are even
  });
});
