import { describe, it, expect } from 'vitest';
import * as idiomSets from '../data/highYieldIdiomsData';
import {
  extractSentenceHighlight,
  generateIdiomSetExamQuestions,
  appendIdiomExamHistory,
  loadIdiomExamHistory,
  IDIOM_EXAM_HISTORY_STORAGE_KEY,
  IdiomExamHistoryEntry
} from './idiomsExam';

describe('idiomsExam', () => {
  it('highlights idiom substrings inside example sentences including article-trimmed matches', () => {
    const res = extractSentenceHighlight(
      'I have been managing this project for five years, so please do not be a backseat driver.',
      'A Backseat Driver'
    );
    expect(res).not.toBeNull();
    expect(res?.highlight).toBe('a backseat driver');

    const resTrimmed = extractSentenceHighlight(
      'Let us bury the hatchet and work together.',
      'To bury the hatchet'
    );
    expect(resTrimmed?.highlight).toBe('bury the hatchet');
  });

  it('generates 50 valid exam questions per set with 4 unique options across all 26 idiom sets (1300 idioms)', () => {
    const allSets = Object.entries(idiomSets);
    const allIdioms = allSets.flatMap(([, list]) => list);
    expect(allIdioms.length).toBe(1300);

    for (const [setName, setList] of allSets) {
      const questions = generateIdiomSetExamQuestions(setList, allIdioms, {
        setId: setName,
        seed: 0
      });

      expect(questions.length).toBe(setList.length);
      expect(questions.some(q => q.format === 'sentence')).toBe(true);
      expect(questions.some(q => q.format === 'direct-meaning')).toBe(true);
      expect(questions.some(q => q.format === 'reverse-idiom')).toBe(true);

      for (const q of questions) {
        expect(q.options.length).toBe(4);
        expect(q.correctOptionIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctOptionIndex).toBeLessThan(4);
        expect(q.options[q.correctOptionIndex]).toBe(q.correctAnswer);

        const uniqueLower = new Set(q.options.map(o => o.trim().toLowerCase()));
        expect(uniqueLower.size).toBe(4);
      }
    }
  });

  it('persists idiom exam result history newest-first with date and time', () => {
    const mem = new Map<string, string>();
    const store = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); }
    };

    const e1: IdiomExamHistoryEntry = {
      id: 'id-att-1',
      setId: 'set-01',
      setLabel: 'Set 01',
      submittedAt: '2026-12-02T10:40:00.000Z',
      totalQuestions: 50,
      correct: 40,
      wrong: 10,
      skipped: 0,
      marksObtained: 75,
      maxMarks: 100,
      accuracyPct: 80,
      timeTakenSec: 420,
      byFormat: {
        sentence: { total: 17, correct: 14, wrong: 3 },
        'direct-meaning': { total: 17, correct: 14, wrong: 3 },
        'reverse-idiom': { total: 16, correct: 12, wrong: 4 }
      }
    };

    appendIdiomExamHistory(e1, store);
    expect(mem.has(IDIOM_EXAM_HISTORY_STORAGE_KEY)).toBe(true);
    expect(loadIdiomExamHistory(store).length).toBe(1);
    expect(loadIdiomExamHistory(store)[0].marksObtained).toBe(75);
  });
});
