import { PictureVocabWord } from '../data/pictureVocabData';

export type ExamQuestionType = 'definition' | 'synonym' | 'antonym';

export interface ExamVocabQuestion {
  id: string;
  qNo: number;
  type: ExamQuestionType;
  directive: string;
  promptMain: string;
  promptSub: string;
  options: string[];
  correctOptionIndex: number;
  correctAnswer: string;
  sourceWord: PictureVocabWord;
  explanation: string;
}

export const GRAND_MOCK_WORD_LIMIT = 40; // 40 words × 3 = 120 questions when "All" set is active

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

function buildForbiddenSet(word: PictureVocabWord): Set<string> {
  const set = new Set<string>();
  set.add(word.word.trim().toLowerCase());
  for (const s of word.synonyms) set.add(s.trim().toLowerCase());
  for (const a of word.antonyms) set.add(a.trim().toLowerCase());
  return set;
}

function pickWordDistractors(
  target: PictureVocabWord,
  allWords: PictureVocabWord[],
  forbidden: Set<string>,
  rng: () => number,
  candidatePool: 'word' | 'synonym' | 'antonym'
): string[] {
  const samePosWords = allWords.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPosWords = allWords.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const orderedWords = [...shuffleWithRng(samePosWords, rng), ...shuffleWithRng(otherPosWords, rng)];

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

  for (const candidateWord of orderedWords) {
    if (picked.length >= 3) break;
    if (candidatePool === 'synonym' && candidateWord.synonyms.length > 0) {
      const idx = Math.floor(rng() * candidateWord.synonyms.length);
      tryPush(candidateWord.synonyms[idx]);
    } else if (candidatePool === 'antonym' && candidateWord.antonyms.length > 0) {
      const idx = Math.floor(rng() * candidateWord.antonyms.length);
      tryPush(candidateWord.antonyms[idx]);
    } else {
      tryPush(candidateWord.word);
    }
  }

  // Fallback across primary words if synonym/antonym pools ran short
  if (picked.length < 3) {
    for (const candidateWord of orderedWords) {
      if (picked.length >= 3) break;
      tryPush(candidateWord.word);
    }
  }

  return picked;
}

function pickDefinitionDistractors(
  target: PictureVocabWord,
  allWords: PictureVocabWord[],
  rng: () => number
): string[] {
  const samePosWords = allWords.filter(w => w.id !== target.id && w.partOfSpeech === target.partOfSpeech);
  const otherPosWords = allWords.filter(w => w.id !== target.id && w.partOfSpeech !== target.partOfSpeech);
  const orderedWords = [...shuffleWithRng(samePosWords, rng), ...shuffleWithRng(otherPosWords, rng)];

  const targetLower = target.englishMeaning.trim().toLowerCase();
  const picked: string[] = [];
  const usedLower = new Set<string>([targetLower]);

  for (const candidateWord of orderedWords) {
    if (picked.length >= 3) break;
    const def = candidateWord.englishMeaning.trim();
    const lower = def.toLowerCase();
    if (!def || usedLower.has(lower)) continue;
    usedLower.add(lower);
    picked.push(def);
  }

  return picked;
}

function buildShuffledOptions(
  correctAnswer: string,
  distractors: string[],
  rng: () => number
): { options: string[]; correctOptionIndex: number } {
  const options = shuffleWithRng([correctAnswer, ...distractors.slice(0, 3)], rng);
  return {
    options,
    correctOptionIndex: options.indexOf(correctAnswer)
  };
}

/**
 * Generates an SSC / Competitive Real-Exam style MCQ paper from a set of words.
 * Every word yields 3 distinct questions: Definition/One-Word, Synonym, and Antonym
 * (e.g., 20 words -> 60 exam questions).
 */
export function generateSetExamQuestions(
  setWords: PictureVocabWord[],
  allWords: PictureVocabWord[],
  options?: { setId?: string; seed?: number; isAllSet?: boolean }
): ExamVocabQuestion[] {
  const seed = options?.seed ?? 0;
  const setId = options?.setId ?? 'custom';
  const rng = createSeededRng(hashString(`${setId}:${seed}`));

  const activeWords = options?.isAllSet && setWords.length > GRAND_MOCK_WORD_LIMIT
    ? shuffleWithRng(setWords, rng).slice(0, GRAND_MOCK_WORD_LIMIT)
    : [...setWords];

  const pool = allWords.length >= 4 ? allWords : activeWords;
  const rawQuestions: Omit<ExamVocabQuestion, 'qNo'>[] = [];

  for (const word of activeWords) {
    const forbidden = buildForbiddenSet(word);

    // 1. Definition / One-Word Question (alternates Word->Meaning and Definition->Word)
    const askWordForDefinition = (word.sno + seed) % 2 === 1;
    if (askWordForDefinition) {
      const correct = word.word.trim();
      const distractors = pickWordDistractors(word, pool, forbidden, rng, 'word');
      const built = buildShuffledOptions(correct, distractors, rng);
      rawQuestions.push({
        id: `${word.id}-def`,
        type: 'definition',
        directive: 'Select the option that can be used as a ONE-WORD substitute for the given definition:',
        promptMain: word.englishMeaning,
        promptSub: `Part of Speech: ${word.partOfSpeech}`,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceWord: word,
        explanation: `${word.word} (${word.partOfSpeech}) means "${word.englishMeaning}" — ${word.hindiMeaning}.`
      });
    } else {
      const correct = word.englishMeaning.trim();
      const distractors = pickDefinitionDistractors(word, pool, rng);
      const built = buildShuffledOptions(correct, distractors, rng);
      rawQuestions.push({
        id: `${word.id}-def`,
        type: 'definition',
        directive: 'Select the most appropriate MEANING of the given word:',
        promptMain: word.word,
        promptSub: `Part of Speech: ${word.partOfSpeech}`,
        options: built.options,
        correctOptionIndex: built.correctOptionIndex,
        correctAnswer: correct,
        sourceWord: word,
        explanation: `${word.word} (${word.partOfSpeech}) = ${word.hindiMeaning} ("${word.englishMeaning}").`
      });
    }

    // 2. Synonym Question
    const synList = word.synonyms.length > 0 ? word.synonyms : [word.word];
    const correctSyn = synList[(word.sno + seed) % synList.length].trim();
    const synDistractors = pickWordDistractors(word, pool, forbidden, rng, 'synonym');
    const builtSyn = buildShuffledOptions(correctSyn, synDistractors, rng);
    rawQuestions.push({
      id: `${word.id}-syn`,
      type: 'synonym',
      directive: 'Select the most appropriate SYNONYM of the given word:',
      promptMain: word.word,
      promptSub: `Part of Speech: ${word.partOfSpeech}`,
      options: builtSyn.options,
      correctOptionIndex: builtSyn.correctOptionIndex,
      correctAnswer: correctSyn,
      sourceWord: word,
      explanation: `Synonym of ${word.word} (${word.hindiMeaning}) is "${correctSyn}". All synonyms: ${word.synonyms.join(', ')}.`
    });

    // 3. Antonym Question
    const antList = word.antonyms.length > 0 ? word.antonyms : [word.word];
    const correctAnt = antList[(word.sno + seed) % antList.length].trim();
    const antDistractors = pickWordDistractors(word, pool, forbidden, rng, 'antonym');
    const builtAnt = buildShuffledOptions(correctAnt, antDistractors, rng);
    rawQuestions.push({
      id: `${word.id}-ant`,
      type: 'antonym',
      directive: 'Select the most appropriate ANTONYM of the given word:',
      promptMain: word.word,
      promptSub: `Part of Speech: ${word.partOfSpeech}`,
      options: builtAnt.options,
      correctOptionIndex: builtAnt.correctOptionIndex,
      correctAnswer: correctAnt,
      sourceWord: word,
      explanation: `Antonym of ${word.word} (${word.hindiMeaning}) is "${correctAnt}". All antonyms: ${word.antonyms.join(', ')}.`
    });
  }

  // Spread questions cleanly so Definition, Synonym, Antonym mix naturally across the paper
  // and adjacent questions never repeat the same word.
  const defs = shuffleWithRng(rawQuestions.filter(q => q.type === 'definition'), rng);
  const syns = shuffleWithRng(rawQuestions.filter(q => q.type === 'synonym'), rng);
  const ants = shuffleWithRng(rawQuestions.filter(q => q.type === 'antonym'), rng);

  const mixed: Omit<ExamVocabQuestion, 'qNo'>[] = [];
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

export const EXAM_HISTORY_STORAGE_KEY = 'syllabus_picture_vocab_exam_history_v1';

export interface ExamTypeBreakdown {
  total: number;
  correct: number;
  wrong: number;
}

export interface ExamResultHistoryEntry {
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
  byType: Record<ExamQuestionType, ExamTypeBreakdown>;
  autoSubmitted?: boolean;
}

export function loadExamResultHistory(storage?: Pick<Storage, 'getItem'>): ExamResultHistoryEntry[] {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return [];
    const raw = store.getItem(EXAM_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistExamResultHistory(
  entries: ExamResultHistoryEntry[],
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return;
    store.setItem(EXAM_HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {
    // Ignore storage quota / restricted storage failures
  }
}

export function appendExamResultHistory(
  entry: ExamResultHistoryEntry,
  storage?: Pick<Storage, 'getItem' | 'setItem'>
): ExamResultHistoryEntry[] {
  const existing = loadExamResultHistory(storage);
  const next = [entry, ...existing.filter(item => item.id !== entry.id)].slice(0, 200);
  persistExamResultHistory(next, storage);
  return next;
}

export function formatExamSubmittedDateTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return isoTimestamp;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date);
}
