import { describe, it, expect } from 'vitest';
import { readingTasks, listeningTasks, mockSets, mockPaper, skillTaskById, READING_FORMATS, LISTENING_FORMATS } from '../src/lib/content';
import { pickMockSet, pickPaper, suggestTask } from '../src/lib/skills';
import type { SkillResult } from '../src/lib/db';

const res = (taskId: string, ts: number): SkillResult => ({ key: `${ts}`, taskId, skill: 'reading', format: 'read-mcq', correct: 5, total: 7, timed: true, mock: true, ms: 1, ts, answers: [] });

describe('mock sets', () => {
  it('there are three complete sets, one task of each format', () => {
    expect(mockSets).toEqual([1, 2, 3]);
    for (const s of mockSets) {
      expect(mockPaper(s, 'reading').map((t) => t.taskFormat)).toEqual([...READING_FORMATS]);
      expect(mockPaper(s, 'listening').map((t) => t.taskFormat)).toEqual([...LISTENING_FORMATS]);
    }
  });
  it('mock tasks never appear in practice, papers or the task of the day', () => {
    expect([...readingTasks, ...listeningTasks].some((t) => t.mockSet !== undefined)).toBe(false);
    for (const skill of ['reading', 'listening'] as const) expect(pickPaper([], skill).some((t) => t.mockSet !== undefined)).toBe(false);
    for (let i = 0; i < 5; i++) expect(suggestTask([])?.route.includes('mock')).toBe(false);
  });
  it('mock tasks can still be opened by id (for corrections and history)', () => {
    expect(skillTaskById.get('mock1-read-mcq')?.mockSet).toBe(1);
  });
  it('match and insert answers are unique in every mock set', () => {
    for (const s of mockSets)
      for (const t of mockPaper(s, 'reading')) {
        if (t.taskFormat === 'read-match') expect(10 - new Set(t.texts.map((x) => x.answer)).size).toBe(2);
        if (t.taskFormat === 'read-insert') expect(10 - new Set(t.gaps.map((g) => g.answer)).size).toBe(3);
      }
  });
});

describe('pickMockSet', () => {
  it('takes the sets in order while some are unused', () => {
    expect(pickMockSet([])).toEqual({ set: 1, repeat: false });
    expect(pickMockSet([res('mock1-read-mcq', 10)])).toEqual({ set: 2, repeat: false });
    expect(pickMockSet([res('mock1-read-mcq', 10), res('mock2-listen-reply', 20)])).toEqual({ set: 3, repeat: false });
  });
  it('ignores practice results', () => {
    expect(pickMockSet([res('read-mcq-01', 10)])).toEqual({ set: 1, repeat: false });
  });
  it('repeats the set taken longest ago once all are used, and says so', () => {
    const r = [res('mock2-read-mcq', 10), res('mock1-read-mcq', 20), res('mock3-read-mcq', 30)];
    expect(pickMockSet(r)).toEqual({ set: 2, repeat: true });
  });
});
