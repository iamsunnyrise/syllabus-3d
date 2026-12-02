import { VocabItem } from '../data/highYieldVocabData';
import { formatExamSubmittedDateTime } from './pictureVocabExam';

export type IdiomExamQuestionFormat = 'sentence' | 'direct-meaning' | 'reverse-idiom';

export interface IdiomExamQuestion {
  id: string;
  qNo: number;
  format: IdiomExamQuestionFormat;
  directive: string;
  promptIdiom?: string;
  promptMeaning?: string;
  sentenceBefore?: string;
  sentenceHighlight?: string;
  sentenceAfter?: string;
  options: string[];
  correctOptionIndex: number;
  correctAnswer: string;
  sourceIdiom: VocabItem;
  explanation: string;
}

export interface IdiomFormatBreakdown {
  total: number;
  correct: number;
  wrong: number;
}

export interface IdiomExamHistoryEntry {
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
  byFormat: Record<IdiomExamQuestionFormat, IdiomFormatBreakdown>;
  autoSubmitted?: boolean;
}

export const IDIOM_EXAM_HISTORY_STORAGE_KEY = 'syllabus_idiom_exam_history_v1';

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
 * Finds the idiom inside its example sentence for SSC-style highlighted context questions.
 * Tries both the full idiom phrase and an article/infinitive-trimmed variant ("A ", "An ", "The ", "To ").
 */
export function extractSentenceHighlight(
  example: string,
  idiomPhrase: string
): { before: string; highlight: string; after: string } | null {
  if (!example || !idiomPhrase) return null;

  const trimmedPhrase = idiomPhrase.trim();
  const stripped = trimmedPhrase.replace(/^(?:a|an|the|to)\s+/i, '').trim();
  const candidates = stripped && stripped.toLowerCase() !== trimmedPhrase.toLowerCase()
    ? [trimmedPhrase, stripped]
    : [trimmedPhrase];

  for (const candidate of candidates) {
    if (candidate.length < 4) continue;
    const regex = new RegExp(`(^|[^a-zA-Z0-9])(${escapeRegExp(candidate)})(?=$|[^a-zA-Z0-9])`, 'i');
    const match = regex.exec(example);
    if (match && match[2]) {
      const start = match.index + match[1].length;
      const highlight = match[2];
      return {
        before: example.slice(0, start),
        highlight,
        after: example.slice(start + highlight.length)
      };
    }
  }

  return null;
}

function pickMeaningDistractors(
  target: VocabItem,
  allIdioms: VocabItem[],
  rng: () => number
): string[] {
  const ordered = shuffleWithRng(
    allIdioms.filter(item => item.id !== target.id),
    rng
  );
  const picked: string[] = [];
  const usedLower = new Set<string>([target.meaning.trim().toLowerCase()]);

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

function pickIdiomDistractors(
  target: VocabItem,
  allIdioms: VocabItem[],
  rng: () => number
): string[] {
  const ordered = shuffleWithRng(
    allIdioms.filter(item => item.id !== target.id),
    rng
  );
  const picked: string[] = [];
  const usedLower = new Set<string>([
    target.word.trim().toLowerCase(),
    ...target.synonyms.map(s => s.trim().toLowerCase())
  ]);

  for (const candidate of ordered) {
    if (picked.length >= 3) break;
    const phrase = candidate.word.trim();
    const lower = phrase.toLowerCase();
    if (!phrase || usedLower.has(lower)) continue;
    usedLower.add(lower);
    picked.push(phrase);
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
 * Generates an authentic competitive-exam CBT test paper for a Set of Idioms:
 * Mixes 3 real SSC exam patterns across the set:
 * 1) Highlighted Idiom inside Sentence -> Meaning
 * 2) Direct Idiom -> Meaning
 * 3) Meaning / Definition -> Idiom
 */
export function generateIdiomSetExamQuestions(
  setIdioms: VocabItem[],
  allIdioms: VocabItem[],
  options?: { setId?: string; seed?: number }
): IdiomExamQuestion[] {
  const setId = options?.setId ?? 'set-01';
  const seed = options?.seed ?? 0;
  const rng = createSeededRng(hashString(`idiom:${setId}:${seed}`));
  const pool = allIdioms.length >= 4 ? allIdioms : setIdioms;

  const raw: Omit<IdiomExamQuestion, 'qNo'>[] = setIdioms.map((item, idx) => {
    const slot = (idx + seed) % 3;
    const highlightParts = extractSentenceHighlight(item.example, item.word);

    if (slot === 0 && highlightParts) {
      const correct = item.meaning.trim();
      const distractors = pickMeaningDistractors(item, pool, rng);
      const built = buildOptions(correct, distractors, rng);
      return {
        id: `${item.id}-ctx`,
        format: 'sentence',
        directive: 'Select the most appropriate meaning of the highlighted idiom in the given sentence:',
        sentenceBefore: highlightParts.before,
        sentenceHighlight: highlightParts.highlight,
        sentenceAfter: highlightParts.after,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceIdiom: item,
        explanation: `"${item.word}" (${item.hindi}) means "${item.meaning}".`
      };
    }

    if (slot === 2) {
      const correct = item.word.trim();
      const distractors = pickIdiomDistractors(item, pool, rng);
      const built = buildOptions(correct, distractors, rng);
      return {
        id: `${item.id}-rev`,
        format: 'reverse-idiom',
        directive: 'Select the idiom / phrase that best expresses the given meaning:',
        promptMeaning: item.meaning.trim(),
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceIdiom: item,
        explanation: `"${item.word}" (${item.hindi}) matches the meaning "${item.meaning}".`
      };
    }

    const correct = item.meaning.trim();
    const distractors = pickMeaningDistractors(item, pool, rng);
    const built = buildOptions(correct, distractors, rng);
    return {
      id: `${item.id}-dir`,
      format: 'direct-meaning',
      directive: 'Select the most appropriate meaning of the given idiom:',
      promptIdiom: item.word.trim(),
      options: built.options,
      correctOptionIndex: built.correctOptionIndex,
      correctAnswer: correct,
      sourceIdiom: item,
      explanation: `"${item.word}" (${item.hindi}) means "${item.meaning}".`
    };
  });

  return shuffleWithRng(raw, rng).map((q, index) => ({
    ...q,
    qNo: index + 1
  }));
}

export function loadIdiomExamHistory(storage?: Pick<Storage, 'getItem'>): IdiomExamHistoryEntry[] {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return [];
    const raw = store.getItem(IDIOM_EXAM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistIdiomExamHistory(
  entries: IdiomExamHistoryEntry[],
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return;
    store.setItem(IDIOM_EXAM_HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {
    // Ignore storage quota errors
  }
}

export function appendIdiomExamHistory(
  entry: IdiomExamHistoryEntry,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): IdiomExamHistoryEntry[] {
  const existing = loadIdiomExamHistory(storage);
  const next = [entry, ...existing.filter(item => item.id !== entry.id)].slice(0, 200);
  persistIdiomExamHistory(next, storage);
  return next;
}
