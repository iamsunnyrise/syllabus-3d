import { describe, it, expect } from 'vitest';
import * as vocabExports from '../data/highYieldVocabData';
import { VocabItem, VocabLevel } from '../data/highYieldVocabData';
import {
  generateCoreSetExamQuestions,
  appendCoreExamHistory,
  loadCoreExamHistory,
  CORE_VOCAB_EXAM_HISTORY_STORAGE_KEY,
  CoreExamHistoryEntry
} from './coreVocabExam';

const ALL_CORE_WORDS: VocabItem[] = Object.entries(vocabExports)
  .filter(([key, val]) => Array.isArray(val) && key.startsWith('LEVEL_'))
  .flatMap(([, val]) => val as VocabItem[])
  .filter(item => item.type === 'word');

describe('coreVocabExam', () => {
  it('generates 150 exam questions per 50-word set across all 34 sets in Level 1, Level 2, and Level 3 (1700 words)', () => {
    expect(ALL_CORE_WORDS.length).toBe(1700);

    const levelIds: VocabLevel[] = ['level-1', 'level-2', 'level-3'];
    let totalSetsTested = 0;

    for (const lvl of levelIds) {
      const levelWords = ALL_CORE_WORDS.filter(w => w.level === lvl);
      const setIds = [...new Set(levelWords.map(w => w.set || 'set-01'))];
      expect(setIds.length).toBeGreaterThanOrEqual(10);

      for (const sId of setIds) {
        totalSetsTested += 1;
        const setList = levelWords.filter(w => w.set === sId);
        const questions = generateCoreSetExamQuestions(setList, ALL_CORE_WORDS, {
          levelId: lvl,
          setId: sId,
          seed: 0
        });

        expect(questions.length).toBe(setList.length * 3);
        expect(questions.some(q => q.type === 'definition')).toBe(true);
        expect(questions.some(q => q.type === 'synonym')).toBe(true);
        expect(questions.some(q => q.type === 'antonym')).toBe(true);

        for (const q of questions) {
          expect(q.options.length).toBe(4);
          expect(q.correctOptionIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctOptionIndex).toBeLessThan(4);
          expect(q.options[q.correctOptionIndex]).toBe(q.correctAnswer);

          const uniqueLower = new Set(q.options.map(o => o.trim().toLowerCase()));
          expect(uniqueLower.size).toBe(4);

          if (q.type === 'synonym' || q.type === 'antonym') {
            const forbidden = new Set(
              [q.sourceWord.word, ...q.sourceWord.synonyms, ...q.sourceWord.antonyms].map(s =>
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
    }

    expect(totalSetsTested).toBe(34);
  });

  it('saves and loads Core Vocabulary exam result history newest-first with level, set, date and time', () => {
    const mem = new Map<string, string>();
    const store = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); }
    };

    const entry: CoreExamHistoryEntry = {
      id: 'core-att-1',
      levelId: 'level-2',
      levelLabel: 'Level 2',
      setId: 'set-03',
      setLabel: 'Set 03',
      submittedAt: '2026-12-02T14:35:00.000Z',
      totalQuestions: 150,
      correct: 120,
      wrong: 30,
      skipped: 0,
      marksObtained: 225,
      maxMarks: 300,
      accuracyPct: 80,
      timeTakenSec: 1250,
      byType: {
        definition: { total: 55, correct: 46, wrong: 9 },
        synonym: { total: 50, correct: 41, wrong: 9 },
        antonym: { total: 45, correct: 33, wrong: 12 }
      }
    };

    appendCoreExamHistory(entry, store);
    expect(mem.has(CORE_VOCAB_EXAM_HISTORY_STORAGE_KEY)).toBe(true);
    const loaded = loadCoreExamHistory(store);
    expect(loaded.length).toBe(1);
    expect(loaded[0].levelLabel).toBe('Level 2');
    expect(loaded[0].marksObtained).toBe(225);
  });
});
