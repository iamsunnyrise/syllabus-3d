import { describe, it, expect } from 'vitest';
import { PICTURE_VOCAB_WORDS } from '../data/pictureVocabData';
import {
  generateSetExamQuestions,
  GRAND_MOCK_WORD_LIMIT,
  EXAM_HISTORY_STORAGE_KEY,
  loadExamResultHistory,
  appendExamResultHistory,
  formatExamSubmittedDateTime,
  ExamResultHistoryEntry
} from './pictureVocabExam';

describe('pictureVocabExam', () => {
  it('generates 60 exam questions (20 definition, 20 synonym, 20 antonym) for a 20-word set', () => {
    const set1 = PICTURE_VOCAB_WORDS.slice(0, 20);
    const questions = generateSetExamQuestions(set1, PICTURE_VOCAB_WORDS, {
      setId: '1-20',
      seed: 0
    });

    expect(questions.length).toBe(60);
    expect(questions.filter(q => q.type === 'definition').length).toBe(20);
    expect(questions.filter(q => q.type === 'synonym').length).toBe(20);
    expect(questions.filter(q => q.type === 'antonym').length).toBe(20);
    expect(questions.map(q => q.qNo)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
  });

  it('produces 4 unique non-ambiguous options and a valid correctOptionIndex for every question across all 1018 words', () => {
    // Check across chunks of 20 across the entire 1018-word dataset
    for (let start = 0; start < PICTURE_VOCAB_WORDS.length; start += 20) {
      const batch = PICTURE_VOCAB_WORDS.slice(start, start + 20);
      const questions = generateSetExamQuestions(batch, PICTURE_VOCAB_WORDS, {
        setId: `${start + 1}-${start + batch.length}`,
        seed: 0
      });

      expect(questions.length).toBe(batch.length * 3);

      for (const q of questions) {
        expect(q.options.length).toBe(4);
        expect(q.correctOptionIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctOptionIndex).toBeLessThan(4);
        expect(q.options[q.correctOptionIndex]).toBe(q.correctAnswer);

        const uniqueLower = new Set(q.options.map(o => o.trim().toLowerCase()));
        expect(uniqueLower.size).toBe(4);

        if (q.type === 'synonym' || q.type === 'antonym') {
          const forbiddenDistractors = new Set(
            [q.sourceWord.word, ...q.sourceWord.synonyms, ...q.sourceWord.antonyms].map(s =>
              s.trim().toLowerCase()
            )
          );
          q.options.forEach((opt, idx) => {
            if (idx !== q.correctOptionIndex) {
              expect(forbiddenDistractors.has(opt.trim().toLowerCase())).toBe(false);
            }
          });
        }
      }
    }
  });

  it('caps grand mock when All set is selected so UI stays responsive', () => {
    const questions = generateSetExamQuestions(PICTURE_VOCAB_WORDS, PICTURE_VOCAB_WORDS, {
      setId: 'all',
      seed: 1,
      isAllSet: true
    });

    expect(questions.length).toBe(GRAND_MOCK_WORD_LIMIT * 3);
  });

  it('saves and loads exam result history entries newest-first with formatted date and time', () => {
    const mem = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); }
    };

    const entry1: ExamResultHistoryEntry = {
      id: 'att-1',
      setId: '1-20',
      setLabel: 'Set #1-20',
      submittedAt: '2026-12-02T10:25:00.000Z',
      totalQuestions: 60,
      correct: 46,
      wrong: 14,
      skipped: 0,
      marksObtained: 85,
      maxMarks: 120,
      accuracyPct: 77,
      timeTakenSec: 594,
      byType: {
        definition: { total: 20, correct: 17, wrong: 3 },
        synonym: { total: 20, correct: 18, wrong: 2 },
        antonym: { total: 20, correct: 11, wrong: 9 }
      }
    };
    const entry2: ExamResultHistoryEntry = {
      ...entry1,
      id: 'att-2',
      setId: '21-40',
      setLabel: 'Set #21-40',
      submittedAt: '2026-12-02T11:00:00.000Z',
      marksObtained: 102
    };

    appendExamResultHistory(entry1, mockStorage);
    const updated = appendExamResultHistory(entry2, mockStorage);

    expect(updated.length).toBe(2);
    expect(updated[0].id).toBe('att-2');
    expect(updated[1].id).toBe('att-1');
    expect(mem.has(EXAM_HISTORY_STORAGE_KEY)).toBe(true);
    expect(loadExamResultHistory(mockStorage).map(e => e.marksObtained)).toEqual([102, 85]);
    expect(formatExamSubmittedDateTime(entry1.submittedAt)).toMatch(/2026/);
  });
});
