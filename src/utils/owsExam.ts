import { VocabItem } from '../data/highYieldVocabData';
import { formatExamSubmittedDateTime } from './pictureVocabExam';

export type OwsExamQuestionFormat = 'one-word' | 'context-blank' | 'word-meaning';

export interface OwsExamQuestion {
  id: string;
  qNo: number;
  format: OwsExamQuestionFormat;
  directive: string;
  promptWord?: string;
  promptMeaning?: string;
  promptSub?: string;
  sentenceBefore?: string;
  sentenceAfter?: string;
  options: string[];
  correctOptionIndex: number;
  correctAnswer: string;
  sourceItem: VocabItem;
  explanation: string;
}

export interface OwsFormatBreakdown {
  total: number;
  correct: number;
  wrong: number;
}

export interface OwsExamHistoryEntry {
  id: string;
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
  byFormat: Record<OwsExamQuestionFormat, OwsFormatBreakdown>;
  autoSubmitted?: boolean;
}

export const OWS_EXAM_HISTORY_STORAGE_KEY = 'syllabus_ows_exam_history_v1';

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

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Replaces the target OWS word in an example sentence with a clean blank slot
 * when matched as a whole word (case-insensitive), preserving surrounding punctuation.
 */
export function extractSentenceBlank(
  example: string,
  targetWord: string
): { before: string; after: string } | null {
  if (!example || !targetWord) return null;
  const cleanWord = targetWord.trim();
  if (cleanWord.length < 3) return null;

  const regex = new RegExp(`(^|[^a-zA-Z0-9])(${escapeRegExp(cleanWord)})(?=$|[^a-zA-Z0-9])`, 'i');
  const match = regex.exec(example);
  if (!match || !match[2]) return null;

  const start = match.index + match[1].length;
  return {
    before: example.slice(0, start),
    after: example.slice(start + match[2].length)
  };
}

function pickWordDistractors(
  target: VocabItem,
  allOws: VocabItem[],
  rng: () => number
): string[] {
  const samePos = allOws.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPos = allOws.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const ordered = [...shuffleWithRng(samePos, rng), ...shuffleWithRng(otherPos, rng)];

  const forbidden = new Set<string>([
    target.word.trim().toLowerCase(),
    ...target.synonyms.map(s => s.trim().toLowerCase()),
    ...target.antonyms.map(a => a.trim().toLowerCase())
  ]);

  const picked: string[] = [];
  for (const candidate of ordered) {
    if (picked.length >= 3) break;
    const w = candidate.word.trim();
    const lower = w.toLowerCase();
    if (!w || forbidden.has(lower)) continue;
    forbidden.add(lower);
    picked.push(w);
  }
  return picked;
}

function pickMeaningDistractors(
  target: VocabItem,
  allOws: VocabItem[],
  rng: () => number
): string[] {
  const samePos = allOws.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPos = allOws.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const ordered = [...shuffleWithRng(samePos, rng), ...shuffleWithRng(otherPos, rng)];

  const usedLower = new Set<string>([target.meaning.trim().toLowerCase()]);
  const picked: string[] = [];

  for (const candidate of ordered) {
    if (picked.length >= 3) break;
    const m = candidate.meaning.trim();
    const lower = m.toLowerCase();
    if (!m || usedLower.has(lower)) continue;
    usedLower.add(lower);
    picked.push(m);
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
 * Generates an SSC CGL style CBT paper for a Set of One Word Substitutions:
 * - ~50% Classic One-Word Substitution (Group of words -> One word)
 * - ~25% Sentence-Blank Contextual Substitution (SSC CGL Tier-II style)
 * - ~25% Word Meaning Description check (Word -> Meaning)
 */
export function generateOwsSetExamQuestions(
  setOws: VocabItem[],
  allOws: VocabItem[],
  options?: { setId?: string; seed?: number }
): OwsExamQuestion[] {
  const setId = options?.setId ?? 'set-01';
  const seed = options?.seed ?? 0;
  const rng = createSeededRng(hashString(`ows:${setId}:${seed}`));
  const pool = allOws.length >= 4 ? allOws : setOws;

  const raw: Omit<OwsExamQuestion, 'qNo'>[] = setOws.map((item, idx) => {
    const slot = (idx + seed) % 4;
    const blankParts = extractSentenceBlank(item.example, item.word);

    if (slot === 2 && blankParts) {
      const correct = item.word.trim();
      const distractors = pickWordDistractors(item, pool, rng);
      const built = buildOptions(correct, distractors, rng);
      return {
        id: `${item.id}-ctx`,
        format: 'context-blank',
        directive: 'Select the option that can be used as a one-word substitute to fill the blank and match the given clue:',
        promptMeaning: item.meaning.trim(),
        promptSub: item.partOfSpeech,
        sentenceBefore: blankParts.before,
        sentenceAfter: blankParts.after,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceItem: item,
        explanation: `${item.word} (${item.hindi}) means "${item.meaning}".`
      };
    }

    if (slot === 3) {
      const correct = item.meaning.trim();
      const distractors = pickMeaningDistractors(item, pool, rng);
      const built = buildOptions(correct, distractors, rng);
      return {
        id: `${item.id}-def`,
        format: 'word-meaning',
        directive: 'Select the most appropriate description / meaning of the given word:',
        promptWord: item.word.trim(),
        promptSub: item.partOfSpeech,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceItem: item,
        explanation: `${item.word} (${item.hindi}) means "${item.meaning}".`
      };
    }

    // Classic SSC CGL One-Word Substitution (50%+ of paper)
    const correct = item.word.trim();
    const distractors = pickWordDistractors(item, pool, rng);
    const built = buildOptions(correct, distractors, rng);
    return {
      id: `${item.id}-ows`,
      format: 'one-word',
      directive: 'Select the option that can be used as a one-word substitute for the given group of words:',
      promptMeaning: item.meaning.trim(),
      promptSub: item.partOfSpeech,
      options: built.options,
      correctOptionIndex: built.correctOptionIndex,
      correctAnswer: correct,
      sourceItem: item,
      explanation: `${item.word} (${item.hindi}) = "${item.meaning}".`
    };
  });

  return shuffleWithRng(raw, rng).map((q, index) => ({
    ...q,
    qNo: index + 1
  }));
}

export function loadOwsExamHistory(storage?: Pick<Storage, 'getItem'>): OwsExamHistoryEntry[] {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return [];
    const raw = store.getItem(OWS_EXAM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistOwsExamHistory(
  entries: OwsExamHistoryEntry[],
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return;
    store.setItem(OWS_EXAM_HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {
    // Ignore storage quota errors
  }
}

export function appendOwsExamHistory(
  entry: OwsExamHistoryEntry,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): OwsExamHistoryEntry[] {
  const existing = loadOwsExamHistory(storage);
  const next = [entry, ...existing.filter(item => item.id !== entry.id)].slice(0, 200);
  persistOwsExamHistory(next, storage);
  return next;
}
