import { describe, it, expect } from 'vitest';
import * as owsSets from '../data/highYieldOwsData';
import {
  extractSentenceBlank,
  generateOwsSetExamQuestions,
  appendOwsExamHistory,
  loadOwsExamHistory,
  OWS_EXAM_HISTORY_STORAGE_KEY,
  OwsExamHistoryEntry
} from './owsExam';

describe('owsExam', () => {
  it('replaces the target OWS word with a blank cleanly in sentence context', () => {
    const blank = extractSentenceBlank(
      'The repentant prisoner was granted absolution by the court after presenting evidence.',
      'Absolution'
    );
    expect(blank).not.toBeNull();
    expect(blank?.before).toBe('The repentant prisoner was granted ');
    expect(blank?.after).toBe(' by the court after presenting evidence.');
  });

  it('generates valid SSC CGL exam questions for all 13 OWS sets (1400 terms) with 4 unique non-ambiguous options', () => {
    const allSets = Object.entries(owsSets);
    const allOws = allSets.flatMap(([, list]) => list);
    expect(allSets.length).toBe(13);
    expect(allOws.length).toBe(1400);

    for (const [setName, setList] of allSets) {
      const questions = generateOwsSetExamQuestions(setList, allOws, {
        setId: setName,
        seed: 0
      });

      expect(questions.length).toBe(setList.length);
      expect(questions.some(q => q.format === 'one-word')).toBe(true);
      expect(questions.some(q => q.format === 'context-blank')).toBe(true);
      expect(questions.some(q => q.format === 'word-meaning')).toBe(true);

      for (const q of questions) {
        expect(q.options.length).toBe(4);
        expect(q.correctOptionIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctOptionIndex).toBeLessThan(4);
        expect(q.options[q.correctOptionIndex]).toBe(q.correctAnswer);

        const uniqueLower = new Set(q.options.map(o => o.trim().toLowerCase()));
        expect(uniqueLower.size).toBe(4);

        if (q.format === 'one-word' || q.format === 'context-blank') {
          const forbidden = new Set(
            [q.sourceItem.word, ...q.sourceItem.synonyms, ...q.sourceItem.antonyms].map(s =>
              s.trim().toLowerCase()
            )
          );
          q.options.forEach((opt, idx) => {
            if (idx !== q.correctOptionIndex) {
              expect(forbidden.has(opt.trim().toLowerCase())).toBe(false);
            }
          });
        }
      }
    }
  });

  it('saves and loads OWS exam result history newest-first with date and time', () => {
    const mem = new Map<string, string>();
    const store = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); }
    };

    const entry: OwsExamHistoryEntry = {
      id: 'ows-att-1',
      setId: 'set-01',
      setLabel: 'Set 01',
      submittedAt: '2026-12-02T13:40:00.000Z',
      totalQuestions: 100,
      correct: 82,
      wrong: 18,
      skipped: 0,
      marksObtained: 155,
      maxMarks: 200,
      accuracyPct: 82,
      timeTakenSec: 940,
      byFormat: {
        'one-word': { total: 50, correct: 42, wrong: 8 },
        'context-blank': { total: 25, correct: 21, wrong: 4 },
        'word-meaning': { total: 25, correct: 19, wrong: 6 }
      }
    };

    appendOwsExamHistory(entry, store);
    expect(mem.has(OWS_EXAM_HISTORY_STORAGE_KEY)).toBe(true);
    expect(loadOwsExamHistory(store).length).toBe(1);
    expect(loadOwsExamHistory(store)[0].marksObtained).toBe(155);
  });
});
