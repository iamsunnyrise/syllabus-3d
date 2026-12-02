import { VocabItem, VocabLevel } from '../data/highYieldVocabData';
import { formatExamSubmittedDateTime } from './pictureVocabExam';
import { extractSentenceBlank } from './owsExam';

export type CoreExamQuestionType = 'definition' | 'synonym' | 'antonym';

export interface CoreVocabExamQuestion {
  id: string;
  qNo: number;
  type: CoreExamQuestionType;
  directive: string;
  promptMain: string;
  promptSub: string;
  sentenceBefore?: string;
  sentenceAfter?: string;
  options: string[];
  correctOptionIndex: number;
  correctAnswer: string;
  sourceWord: VocabItem;
  explanation: string;
}

export interface CoreExamTypeBreakdown {
  total: number;
  correct: number;
  wrong: number;
}

export interface CoreExamHistoryEntry {
  id: string;
  levelId: VocabLevel;
  levelLabel: string;
  setId: string;
  setLabel: string;
  submittedAt: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  skipped: number;
  marksObtained: number;
  maxMarks: number;
  accuracyPct: number;
  timeTakenSec: number;
  byType: Record<CoreExamQuestionType, CoreExamTypeBreakdown>;
  autoSubmitted?: boolean;
}

export const CORE_VOCAB_EXAM_HISTORY_STORAGE_KEY = 'syllabus_core_vocab_exam_history_v1';

export { formatExamSubmittedDateTime };

function createSeededRng(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildForbiddenSet(word: VocabItem): Set<string> {
  const set = new Set<string>();
  set.add(word.word.trim().toLowerCase());
  for (const s of word.synonyms) set.add(s.trim().toLowerCase());
  for (const a of word.antonyms) set.add(a.trim().toLowerCase());
  return set;
}

function pickWordDistractors(
  target: VocabItem,
  allWords: VocabItem[],
  forbidden: Set<string>,
  rng: () => number,
  candidatePool: 'word' | 'synonym' | 'antonym'
): string[] {
  const samePos = allWords.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPos = allWords.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const ordered = [...shuffleWithRng(samePos, rng), ...shuffleWithRng(otherPos, rng)];

  const picked: string[] = [];
  const usedLower = new Set<string>(forbidden);

  const tryPush = (raw: string | undefined) => {
    if (!raw || picked.length >= 3) return;
    const clean = raw.trim();
    const lower = clean.toLowerCase();
    if (!clean || usedLower.has(lower)) return;
    usedLower.add(lower);
    picked.push(clean);
  };

  for (const candidate of ordered) {
    if (picked.length >= 3) break;
    if (candidatePool === 'synonym' && candidate.synonyms.length > 0) {
      const idx = Math.floor(rng() * candidate.synonyms.length);
      tryPush(candidate.synonyms[idx]);
    } else if (candidatePool === 'antonym' && candidate.antonyms.length > 0) {
      const idx = Math.floor(rng() * candidate.antonyms.length);
      tryPush(candidate.antonyms[idx]);
    } else {
      tryPush(candidate.word);
    }
  }

  if (picked.length < 3) {
    for (const candidate of ordered) {
      if (picked.length >= 3) break;
      tryPush(candidate.word);
    }
  }

  return picked;
}

function pickDefinitionDistractors(
  target: VocabItem,
  allWords: VocabItem[],
  rng: () => number
): string[] {
  const samePos = allWords.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPos = allWords.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const ordered = [...shuffleWithRng(samePos, rng), ...shuffleWithRng(otherPos, rng)];

  const usedLower = new Set<string>([target.meaning.trim().toLowerCase()]);
  const picked: string[] = [];

  for (const candidate of ordered) {
    if (picked.length >= 3) break;
    const def = candidate.meaning.trim();
    const lower = def.toLowerCase();
    if (!def || usedLower.has(lower)) continue;
    usedLower.add(lower);
    picked.push(def);
  }
  return picked;
}

function buildOptions(correct: string, distractors: string[], rng: () => number) {
  const options = shuffleWithRng([correct, ...distractors.slice(0, 3)], rng);
  return {
    options,
    correctOptionIndex: options.indexOf(correct)
  };
}

/**
 * Generates an SSC / Competitive Real-Exam CBT paper for a Set in any Core Vocabulary Level
 * (Level 1 / Level 2 / Level 3), creating 3 questions per word (150 Qs for a 50-word set):
 * - Definition / Context Usage
 * - Synonym
 * - Antonym (falls back to Context Blank / Reverse Definition when concrete noun lacks antonyms)
 */
export function generateCoreSetExamQuestions(
  setWords: VocabItem[],
  allCoreWords: VocabItem[],
  options?: { levelId?: string; setId?: string; seed?: number }
): CoreVocabExamQuestion[] {
  const levelId = options?.levelId ?? 'level-1';
  const setId = options?.setId ?? 'set-01';
  const seed = options?.seed ?? 0;
  const rng = createSeededRng(hashString(`core:${levelId}:${setId}:${seed}`));
  const pool = allCoreWords.length >= 4 ? allCoreWords : setWords;

  const raw: Omit<CoreVocabExamQuestion, 'qNo'>[] = [];

  setWords.forEach((word, wordIdx) => {
    const forbidden = buildForbiddenSet(word);
    const askWordForDef = (wordIdx + seed) % 2 === 1;

    // 1. Definition / Meaning Question
    if (askWordForDef) {
      const correct = word.word.trim();
      const distractors = pickWordDistractors(word, pool, forbidden, rng, 'word');
      const built = buildOptions(correct, distractors, rng);
      raw.push({
        id: `${word.id}-def`,
        type: 'definition',
        directive: 'Select the option that best matches the given definition:',
        promptMain: word.meaning.trim(),
        promptSub: `Part of Speech: ${word.partOfSpeech}`,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceWord: word,
        explanation: `${word.word} (${word.partOfSpeech}) = ${word.hindi} — "${word.meaning}".`
      });
    } else {
      const correct = word.meaning.trim();
      const distractors = pickDefinitionDistractors(word, pool, rng);
      const built = buildOptions(correct, distractors, rng);
      raw.push({
        id: `${word.id}-def`,
        type: 'definition',
        directive: 'Select the most appropriate MEANING of the given word:',
        promptMain: word.word.trim(),
        promptSub: `Part of Speech: ${word.partOfSpeech}`,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceWord: word,
        explanation: `${word.word} (${word.partOfSpeech}) = ${word.hindi} ("${word.meaning}").`
      });
    }

    // 2. Synonym Question
    const synList = word.synonyms.length > 0 ? word.synonyms : [word.word];
    const correctSyn = synList[(wordIdx + seed) % synList.length].trim();
    const synDistractors = pickWordDistractors(word, pool, forbidden, rng, 'synonym');
    const builtSyn = buildOptions(correctSyn, synDistractors, rng);
    raw.push({
      id: `${word.id}-syn`,
      type: 'synonym',
      directive: 'Select the most appropriate SYNONYM of the given word:',
      promptMain: word.word.trim(),
      promptSub: `Part of Speech: ${word.partOfSpeech}`,
      options: builtSyn.options,
      correctOptionIndex: builtSyn.correctOptionIndex,
      correctAnswer: correctSyn,
      sourceWord: word,
      explanation: `Synonym of ${word.word} (${word.hindi}) is "${correctSyn}". All synonyms: ${word.synonyms.join(', ')}.`
    });

    // 3. Antonym Question (or Context Fill-in-the-Blank / Reverse Definition for words without antonyms)
    if (word.antonyms.length > 0) {
      const correctAnt = word.antonyms[(wordIdx + seed) % word.antonyms.length].trim();
      const antDistractors = pickWordDistractors(word, pool, forbidden, rng, 'antonym');
      const builtAnt = buildOptions(correctAnt, antDistractors, rng);
      raw.push({
        id: `${word.id}-ant`,
        type: 'antonym',
        directive: 'Select the most appropriate ANTONYM of the given word:',
        promptMain: word.word.trim(),
        promptSub: `Part of Speech: ${word.partOfSpeech}`,
        options: builtAnt.options,
        correctOptionIndex: builtAnt.correctOptionIndex,
        correctAnswer: correctAnt,
        sourceWord: word,
        explanation: `Antonym of ${word.word} (${word.hindi}) is "${correctAnt}". All antonyms: ${word.antonyms.join(', ')}.`
      });
    } else {
      const blankParts = extractSentenceBlank(word.example, word.word);
      if (blankParts) {
        const correct = word.word.trim();
        const distractors = pickWordDistractors(word, pool, forbidden, rng, 'word');
        const built = buildOptions(correct, distractors, rng);
        raw.push({
          id: `${word.id}-ctx`,
          type: 'definition',
          directive: 'Select the most appropriate word to fill in the blank:',
          promptMain: word.meaning.trim(),
          promptSub: `Context Usage • ${word.partOfSpeech}`,
          sentenceBefore: blankParts.before,
          sentenceAfter: blankParts.after,
          options: built.options,
          correctOptionIndex: built.correctOptionIndex,
          correctAnswer: correct,
          sourceWord: word,
          explanation: `"${word.word}" (${word.hindi}) fits the sentence: "${word.example}".`
        });
      } else if (askWordForDef) {
        const correct = word.meaning.trim();
        const distractors = pickDefinitionDistractors(word, pool, rng);
        const built = buildOptions(correct, distractors, rng);
        raw.push({
          id: `${word.id}-def2`,
          type: 'definition',
          directive: 'Select the exact English definition for the given word:',
          promptMain: word.word.trim(),
          promptSub: `Part of Speech: ${word.partOfSpeech}`,
          options: built.options,
          correctOptionIndex: built.correctOptionIndex,
          correctAnswer: correct,
          sourceWord: word,
          explanation: `${word.word} (${word.hindi}) = "${word.meaning}".`
        });
      } else {
        const correct = word.word.trim();
        const distractors = pickWordDistractors(word, pool, forbidden, rng, 'word');
        const built = buildOptions(correct, distractors, rng);
        raw.push({
          id: `${word.id}-def2`,
          type: 'definition',
          directive: 'Choose the word that matches the given meaning:',
          promptMain: word.meaning.trim(),
          promptSub: `Part of Speech: ${word.partOfSpeech}`,
          options: built.options,
          correctOptionIndex: built.correctOptionIndex,
          correctAnswer: correct,
          sourceWord: word,
          explanation: `${word.word} (${word.hindi}) = "${word.meaning}".`
        });
      }
    }
  });

  // Mix cleanly without back-to-back questions on the same word
  const defs = shuffleWithRng(raw.filter(q => q.type === 'definition'), rng);
  const syns = shuffleWithRng(raw.filter(q => q.type === 'synonym'), rng);
  const ants = shuffleWithRng(raw.filter(q => q.type === 'antonym'), rng);

  const mixed: Omit<CoreVocabExamQuestion, 'qNo'>[] = [];
  const maxLen = Math.max(defs.length, syns.length, ants.length);
  for (let i = 0; i < maxLen; i++) {
    const cycle = [defs[i], syns[i], ants[i]].filter(Boolean);
    const rotated = cycle.slice(i % cycle.length).concat(cycle.slice(0, i % cycle.length));
    for (const q of rotated) {
      if (mixed.length > 0 && mixed[mixed.length - 1].sourceWord.id === q.sourceWord.id) {
        mixed.splice(Math.max(0, mixed.length - 2), 0, q);
      } else {
        mixed.push(q);
      }
    }
  }

  return mixed.map((q, index) => ({
    ...q,
    qNo: index + 1
  }));
}

export function loadCoreExamHistory(storage?: Pick<Storage, 'getItem'>): CoreExamHistoryEntry[] {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return [];
    const raw = store.getItem(CORE_VOCAB_EXAM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistCoreExamHistory(
  entries: CoreExamHistoryEntry[],
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return;
    store.setItem(CORE_VOCAB_EXAM_HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {
    // Ignore storage quota errors
  }
}

export function appendCoreExamHistory(
  entry: CoreExamHistoryEntry,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): CoreExamHistoryEntry[] {
  const existing = loadCoreExamHistory(storage);
  const next = [entry, ...existing.filter(item => item.id !== entry.id)].slice(0, 200);
  persistCoreExamHistory(next, storage);
  return next;
}
