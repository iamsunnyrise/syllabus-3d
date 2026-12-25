import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  Volume2,
  Star,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Image as ImageIcon,
  Layers,
  ClipboardCheck,
  Clock,
  History,
  Calendar,
  Trash2,
  Flag,
  Send,
  XCircle,
  BookOpen,
  Lightbulb,
  Quote,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Maximize2,
  X,
  Trophy,
  ChevronLeft,
  ChevronRight,
  LayoutGrid
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { PICTURE_VOCAB_WORDS, PictureVocabWord } from '../../data/pictureVocabData';
import {
  generateSetExamQuestions,
  ExamQuestionType,
  ExamResultHistoryEntry,
  loadExamResultHistory,
  appendExamResultHistory,
  persistExamResultHistory,
  formatExamSubmittedDateTime
} from '../../utils/pictureVocabExam';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import { fireCelebration } from '../../utils/confettiHelper';
import { preloadImages, HIGH_FETCH_PRIORITY_ATTR } from '../../utils/imagePreloader';

const MASTERED_STORAGE_KEY = 'syllabus_picture_vocab_mastered_v1';
const STARRED_STORAGE_KEY = 'syllabus_picture_vocab_starred_v1';

const ACCENT_STYLES: Record<
  PictureVocabWord['accentColor'],
  { headerBg: string; border: string; hindiText: string; badgeBg: string }
> = {
  indigo: {
    headerBg: 'from-[#2A3F73] to-[#1E2E57]',
    border: 'border-indigo-300/70 dark:border-indigo-500/30',
    hindiText: 'text-[#2A3F73] dark:text-[#A5B4FC]',
    badgeBg: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-200 border-indigo-500/25'
  },
  purple: {
    headerBg: 'from-[#6D28D9] to-[#5B21B6]',
    border: 'border-purple-300/70 dark:border-purple-500/30',
    hindiText: 'text-[#6D28D9] dark:text-[#D8B4FE]',
    badgeBg: 'bg-purple-500/10 text-purple-700 dark:text-purple-200 border-purple-500/25'
  },
  amber: {
    headerBg: 'from-[#C2410C] to-[#9A3412]',
    border: 'border-amber-300/70 dark:border-amber-500/30',
    hindiText: 'text-[#B45309] dark:text-[#FDE68A]',
    badgeBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-200 border-amber-500/25'
  },
  rose: {
    headerBg: 'from-[#BE185D] to-[#9D174D]',
    border: 'border-rose-300/70 dark:border-rose-500/30',
    hindiText: 'text-[#BE185D] dark:text-[#FDA4AF]',
    badgeBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-200 border-rose-500/25'
  },
  teal: {
    headerBg: 'from-[#0F766E] to-[#115E59]',
    border: 'border-teal-300/70 dark:border-teal-500/30',
    hindiText: 'text-[#0F766E] dark:text-[#5EEAD4]',
    badgeBg: 'bg-teal-500/10 text-teal-700 dark:text-teal-200 border-teal-500/25'
  }
};

export const PictureVocabView: React.FC = () => {
  const { isDark, theme } = useTheme();
  const isWarmCream = theme === 'warm-cream';
  const isLight = !isDark && !isWarmCream;

  const [viewMode, setViewMode] = useState<'cards' | 'flashcards' | 'quiz'>('cards');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'unmastered' | 'mastered' | 'starred'>('all');
  const [batchRange, setBatchRange] = useState<string>('1-20');
  const [isSetGridOpen, setIsSetGridOpen] = useState(false);
  const setRailRef = useRef<HTMLDivElement>(null);

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(MASTERED_STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [starredIds, setStarredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STARRED_STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [playingWordId, setPlayingWordId] = useState<string | null>(null);
  const [zoomedWord, setZoomedWord] = useState<PictureVocabWord | null>(null);

  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);

  // Real Exam Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizMarkedIds, setQuizMarkedIds] = useState<Set<string>>(() => new Set());
  const [quizVisitedIds, setQuizVisitedIds] = useState<Set<string>>(() => new Set());
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizRemainingSec, setQuizRemainingSec] = useState(1800);
  const [examReviewFilter, setExamReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'correct'>('all');
  const [showExamPalette, setShowExamPalette] = useState(true);
  const [examHistory, setExamHistory] = useState<ExamResultHistoryEntry[]>(() => loadExamResultHistory());
  const [showExamHistory, setShowExamHistory] = useState(false);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<string | null>(null);
  const hasRecordedAttemptRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(Array.from(masteredIds)));
    } catch {}
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STARRED_STORAGE_KEY, JSON.stringify(Array.from(starredIds)));
    } catch {}
  }, [starredIds]);

  const speakWord = useCallback((wordText: string, id: string) => {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      setPlayingWordId(id);
      utterance.onend = () => setPlayingWordId(null);
      utterance.onerror = () => setPlayingWordId(null);
      window.speechSynthesis.speak(utterance);
      haptics.selection();
    } catch {
      setPlayingWordId(null);
    }
  }, []);

  const toggleMastered = (id: string) => {
    soundManager.playClick();
    haptics.selection();
    setMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStarred = (id: string) => {
    soundManager.playClick();
    haptics.selection();
    setStarredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const batchWords = useMemo(() => {
    if (batchRange === 'all' || searchQuery.trim()) return PICTURE_VOCAB_WORDS;
    const [minS, maxS] = batchRange.split('-').map(Number);
    return PICTURE_VOCAB_WORDS.filter(w => w.sno >= minS && w.sno <= maxS);
  }, [batchRange, searchQuery]);

  const filteredWords = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return batchWords.filter(item => {
      if (filterMode === 'mastered' && !masteredIds.has(item.id)) return false;
      if (filterMode === 'unmastered' && masteredIds.has(item.id)) return false;
      if (filterMode === 'starred' && !starredIds.has(item.id)) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.hindiMeaning.toLowerCase().includes(q) ||
        item.englishMeaning.toLowerCase().includes(q) ||
        item.trick.toLowerCase().includes(q) ||
        item.synonyms.some(s => s.toLowerCase().includes(q)) ||
        item.antonyms.some(a => a.toLowerCase().includes(q))
      );
    });
  }, [batchWords, searchQuery, filterMode, masteredIds, starredIds]);

  const activeFlashcardList = filteredWords.length > 0 ? filteredWords : batchWords;
  const safeFlashcardIndex = Math.min(flashcardIndex, Math.max(0, activeFlashcardList.length - 1));
  const currentFlashcard = activeFlashcardList[safeFlashcardIndex];

  // Preload & decode images ahead of scroll / Next-Prev card navigation for instant display
  useEffect(() => {
    if (viewMode === 'cards') {
      const cap = Math.min(filteredWords.length, 24);
      preloadImages(
        filteredWords.slice(0, cap).map(w => w.imageUrl),
        { priority: 'low' }
      );
      return;
    }

    if (viewMode === 'flashcards' && activeFlashcardList.length > 0) {
      const upcoming: string[] = [];
      const total = activeFlashcardList.length;
      for (let offset = 1; offset <= 6; offset++) {
        upcoming.push(activeFlashcardList[(safeFlashcardIndex + offset) % total].imageUrl);
      }
      for (let offset = 1; offset <= 2; offset++) {
        upcoming.push(activeFlashcardList[(safeFlashcardIndex - offset + total) % total].imageUrl);
      }
      preloadImages(upcoming, { priority: 'low' });
    }
  }, [viewMode, filteredWords, activeFlashcardList, safeFlashcardIndex]);

  const examSourceWords = useMemo(() => {
    if (batchRange === 'all') return PICTURE_VOCAB_WORDS;
    const [minS, maxS] = batchRange.split('-').map(Number);
    return PICTURE_VOCAB_WORDS.filter(w => w.sno >= minS && w.sno <= maxS);
  }, [batchRange]);

  const quizQuestions = useMemo(() => {
    return generateSetExamQuestions(examSourceWords, PICTURE_VOCAB_WORDS, {
      setId: batchRange,
      seed: quizSeed,
      isAllSet: batchRange === 'all'
    });
  }, [examSourceWords, batchRange, quizSeed]);

  const totalExamSeconds = Math.max(60, quizQuestions.length * 30);
  const safeQuizIndex = Math.min(quizIndex, Math.max(0, quizQuestions.length - 1));
  const currentQuiz = quizQuestions[safeQuizIndex];

  const handleResetQuiz = useCallback((reshuffle = false) => {
    soundManager.playClick();
    if (reshuffle) {
      setQuizSeed(s => s + 1);
    }
    hasRecordedAttemptRef.current = false;
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizMarkedIds(new Set());
    setQuizVisitedIds(new Set());
    setQuizFinished(false);
    setExamReviewFilter('all');
    setShowExamHistory(false);
    setLastSubmittedAt(null);
    setQuizRemainingSec(totalExamSeconds);
  }, [totalExamSeconds]);

  // Keep timer synced when question count changes due to Set change
  useEffect(() => {
    hasRecordedAttemptRef.current = false;
    setQuizRemainingSec(totalExamSeconds);
  }, [totalExamSeconds]);

  // Track visited questions in Exam Quiz for accurate CBT palette status
  useEffect(() => {
    if (viewMode === 'quiz' && !quizFinished && currentQuiz) {
      setQuizVisitedIds(prev => {
        if (prev.has(currentQuiz.id)) return prev;
        const next = new Set(prev);
        next.add(currentQuiz.id);
        return next;
      });
    }
  }, [viewMode, quizFinished, currentQuiz]);

  const examStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const byType: Record<ExamQuestionType, { total: number; correct: number; wrong: number }> = {
      definition: { total: 0, correct: 0, wrong: 0 },
      synonym: { total: 0, correct: 0, wrong: 0 },
      antonym: { total: 0, correct: 0, wrong: 0 }
    };

    for (const q of quizQuestions) {
      byType[q.type].total += 1;
      const chosen = quizAnswers[q.id];
      if (chosen === undefined) {
        skipped += 1;
      } else if (chosen === q.correctOptionIndex) {
        correct += 1;
        byType[q.type].correct += 1;
      } else {
        wrong += 1;
        byType[q.type].wrong += 1;
      }
    }

    const attempted = correct + wrong;
    const marksObtained = Number((correct * 2 - wrong * 0.5).toFixed(2));
    const maxMarks = quizQuestions.length * 2;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return { correct, wrong, skipped, attempted, marksObtained, maxMarks, accuracyPct, byType };
  }, [quizQuestions, quizAnswers]);

  const finalizeAndSaveExam = useCallback((autoSubmitted = false) => {
    if (hasRecordedAttemptRef.current || quizQuestions.length === 0) {
      setQuizFinished(true);
      return;
    }
    hasRecordedAttemptRef.current = true;

    const submittedIso = new Date().toISOString();
    const timeTakenSec = Math.max(0, totalExamSeconds - quizRemainingSec);
    const entry: ExamResultHistoryEntry = {
      id: `exam-${batchRange}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      setId: batchRange,
      setLabel: batchRange === 'all' ? 'Grand Mock' : `Set #${batchRange}`,
      submittedAt: submittedIso,
      totalQuestions: quizQuestions.length,
      correct: examStats.correct,
      wrong: examStats.wrong,
      skipped: examStats.skipped,
      marksObtained: examStats.marksObtained,
      maxMarks: examStats.maxMarks,
      accuracyPct: examStats.accuracyPct,
      timeTakenSec,
      byType: {
        definition: { ...examStats.byType.definition },
        synonym: { ...examStats.byType.synonym },
        antonym: { ...examStats.byType.antonym }
      },
      autoSubmitted
    };

    setExamHistory(appendExamResultHistory(entry));
    setLastSubmittedAt(submittedIso);
    setQuizFinished(true);
    soundManager.playCompleteChime();
    haptics.success();
    if (examStats.correct >= Math.ceil(quizQuestions.length * 0.6)) {
      fireCelebration();
    }
  }, [batchRange, examStats, quizQuestions.length, quizRemainingSec, totalExamSeconds]);

  const handleSubmitExam = useCallback(() => {
    finalizeAndSaveExam(false);
  }, [finalizeAndSaveExam]);

  const handleDeleteHistoryEntry = useCallback((entryId: string) => {
    soundManager.playClick();
    setExamHistory(prev => {
      const next = prev.filter(item => item.id !== entryId);
      persistExamResultHistory(next);
      return next;
    });
  }, []);

  const handleClearAllHistory = useCallback(() => {
    soundManager.playClick();
    persistExamResultHistory([]);
    setExamHistory([]);
    setConfirmClearHistory(false);
  }, []);

  // Live CBT countdown timer while actively taking the Exam Quiz
  useEffect(() => {
    if (viewMode !== 'quiz' || quizFinished || showExamHistory || quizQuestions.length === 0) return;
    const timer = window.setInterval(() => {
      setQuizRemainingSec(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [viewMode, quizFinished, showExamHistory, quizQuestions.length]);

  // Auto-submit and save attempt once when timer reaches 00:00
  useEffect(() => {
    if (viewMode === 'quiz' && !quizFinished && quizRemainingSec === 0 && quizQuestions.length > 0) {
      finalizeAndSaveExam(true);
    }
  }, [viewMode, quizFinished, quizRemainingSec, quizQuestions.length, finalizeAndSaveExam]);

  const handleSelectExamOption = (optionIdx: number) => {
    if (quizFinished || !currentQuiz) return;
    soundManager.playClick();
    haptics.selection();
    setQuizAnswers(prev => ({
      ...prev,
      [currentQuiz.id]: optionIdx
    }));
  };

  const handleClearExamResponse = () => {
    if (!currentQuiz) return;
    soundManager.playClick();
    setQuizAnswers(prev => {
      const next = { ...prev };
      delete next[currentQuiz.id];
      return next;
    });
  };

  const handleToggleMarkForReview = (advance: boolean) => {
    if (!currentQuiz) return;
    soundManager.playClick();
    setQuizMarkedIds(prev => {
      const next = new Set(prev);
      if (advance) next.add(currentQuiz.id);
      else if (next.has(currentQuiz.id)) next.delete(currentQuiz.id);
      else next.add(currentQuiz.id);
      return next;
    });
    if (advance && safeQuizIndex + 1 < quizQuestions.length) {
      setQuizIndex(safeQuizIndex + 1);
    }
  };

  const formatExamClock = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const masteredCount = masteredIds.size;
  const totalCount = PICTURE_VOCAB_WORDS.length;
  const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const batchOptions = useMemo(() => {
    const opts: { id: string; label: string; totalInSet: number; masteredInSet: number }[] = [];
    for (let start = 1; start <= totalCount; start += 20) {
      const end = Math.min(start + 19, totalCount);
      const slice = PICTURE_VOCAB_WORDS.filter(w => w.sno >= start && w.sno <= end);
      const masteredInSlice = slice.reduce((acc, w) => acc + (masteredIds.has(w.id) ? 1 : 0), 0);
      opts.push({
        id: `${start}-${end}`,
        label: `#${start}–${end}`,
        totalInSet: slice.length,
        masteredInSet: masteredInSlice
      });
    }
    opts.push({
      id: 'all',
      label: `All (${totalCount})`,
      totalInSet: totalCount,
      masteredInSet: masteredIds.size
    });
    return opts;
  }, [totalCount, masteredIds]);

  const activeBatchMeta = useMemo(
    () => batchOptions.find(b => b.id === batchRange) || batchOptions[0],
    [batchOptions, batchRange]
  );

  const handleSelectBatch = (batchId: string) => {
    soundManager.playClick();
    setBatchRange(batchId);
    hasRecordedAttemptRef.current = false;
    setFlashcardIndex(0);
    setIsFlashcardFlipped(false);
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizMarkedIds(new Set());
    setQuizVisitedIds(new Set());
    setQuizFinished(false);
    setExamReviewFilter('all');
    setShowExamHistory(false);
    setLastSubmittedAt(null);
  };

  useEffect(() => {
    const rail = setRailRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector(`[data-set-id="${batchRange}"]`) as HTMLElement | null;
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  }, [batchRange]);

  const scrollSetRailBy = (delta: number) => {
    const rail = setRailRef.current;
    if (!rail) return;
    soundManager.playClick();
    rail.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Studio Cockpit Header Banner */}
      <div
        className={`relative overflow-hidden p-4 sm:p-6 rounded-2xl sm:rounded-3xl border transition-all duration-300 space-y-4 ${
          isDark
            ? 'bg-[#242424] border-[#4A4A4A] shadow-none'
            : isWarmCream
              ? 'bg-[#FFFDF8] border-[#E2D1B3] shadow-[0_10px_28px_rgba(56,55,13,0.08)]'
              : 'bg-gradient-to-br from-white via-[#FFFBF7] to-[#FFF2E2] border-orange-200/90 shadow-[0_12px_32px_-8px_rgba(234,88,12,0.12)]'
        }`}
      >
        {isDark && <div className="absolute top-0 inset-x-0 h-[2px] bg-[#FCEB3A] pointer-events-none" />}
        {/* Subtle Ambient Glows (hidden in matte charcoal dark mode) */}
        {!isDark && (
          <>
            <div
              className={`pointer-events-none absolute -top-20 -right-12 w-64 h-64 rounded-full blur-3xl ${
                isWarmCream ? 'bg-[#E1A837]/15' : 'bg-orange-400/20'
              }`}
            />
            <div
              className={`pointer-events-none absolute -bottom-20 left-1/4 w-56 h-56 rounded-full blur-3xl ${
                isWarmCream ? 'bg-amber-400/10' : 'bg-amber-400/15'
              }`}
            />
          </>
        )}

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Brand & Context */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 ${
                isDark
                  ? 'bg-[#1B1B1B] text-[#FCEB3A] border border-[#4A4A4A] shadow-none'
                  : isWarmCream
                    ? 'bg-gradient-to-br from-[#E1A837] to-[#8D7A02] text-white'
                    : 'bg-gradient-to-br from-orange-500 via-[#EA580C] to-[#C2410C] text-white shadow-orange-500/25'
              }`}
            >
              <ImageIcon className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg sm:text-xl font-black tracking-tight text-stone-900 dark:text-white warm-cream:text-[#38370D]">
                  Picture Vocabulary Studio
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
                    isDark
                      ? 'bg-[#1B1B1B] text-[#FCEB3A] border-[#4A4A4A]'
                      : isWarmCream
                        ? 'bg-[#FAF0DC] text-[#7D6C02] border-[#E1A837]/40'
                        : 'bg-orange-100/90 text-orange-800 border-orange-300/70'
                  }`}
                >
                  {totalCount.toLocaleString()} Illustrated Words
                </span>
                <span
                  className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
                    isDark
                      ? 'bg-white/[0.06] text-slate-200 border-white/10'
                      : isWarmCream
                        ? 'bg-white text-[#655602] border-[#E2D1B3]'
                        : 'bg-white/90 text-stone-700 border-orange-200/80'
                  }`}
                >
                  Active: {activeBatchMeta?.label}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-stone-600 dark:text-slate-300 warm-cream:text-[#655602] font-medium">
                Visual memory cards with Hindi meanings, memory tricks, synonyms, antonyms &amp; SSC-pattern exams
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Picture Vocabulary study mode"
            className={`inline-flex items-center gap-1 p-1.5 rounded-2xl border self-start lg:self-auto shrink-0 ${
              isDark
                ? 'bg-[#1B1B1B] border-[#3F3F3F] shadow-none'
                : isWarmCream
                  ? 'bg-[#FAF0DC] border-[#E2D1B3]'
                  : 'bg-white/90 border-orange-200/90 shadow-xs'
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'cards'}
              onClick={() => { soundManager.playClick(); setViewMode('cards'); }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'cards'
                  ? isDark
                    ? 'vocab-tab-selected bg-[#FCEB3A] text-[#141414] font-black shadow-none'
                    : isWarmCream
                      ? 'vocab-tab-selected bg-[#8D7A02] text-white shadow-xs'
                      : 'vocab-tab-selected bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white shadow-[0_4px_12px_rgba(194,65,12,0.3)]'
                  : 'text-stone-600 dark:text-[#D4D4D4] hover:bg-orange-50 dark:hover:bg-[#2E2E2E]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Visual Cards</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'flashcards'}
              onClick={() => {
                soundManager.playClick();
                setViewMode('flashcards');
                setFlashcardIndex(0);
                setIsFlashcardFlipped(false);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'flashcards'
                  ? isDark
                    ? 'vocab-tab-selected bg-[#FCEB3A] text-[#141414] font-black shadow-none'
                    : isWarmCream
                      ? 'vocab-tab-selected bg-[#8D7A02] text-white shadow-xs'
                      : 'vocab-tab-selected bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white shadow-[0_4px_12px_rgba(194,65,12,0.3)]'
                  : 'text-stone-600 dark:text-[#D4D4D4] hover:bg-orange-50 dark:hover:bg-[#2E2E2E]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcards</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'quiz'}
              onClick={() => {
                soundManager.playClick();
                setViewMode('quiz');
                handleResetQuiz(false);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'quiz'
                  ? isDark
                    ? 'vocab-tab-selected bg-[#FCEB3A] text-[#141414] font-black shadow-none'
                    : isWarmCream
                      ? 'vocab-tab-selected bg-[#8D7A02] text-white shadow-xs'
                      : 'vocab-tab-selected bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white shadow-[0_4px_12px_rgba(194,65,12,0.3)]'
                  : 'text-stone-600 dark:text-[#D4D4D4] hover:bg-orange-50 dark:hover:bg-[#2E2E2E]'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Exam Quiz</span>
            </button>
          </div>
        </div>

        {/* Bottom Mastery KPI & Progress Strip */}
        <div
          className={`relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3.5 border-t ${
            isDark
              ? 'border-white/[0.08]'
              : isWarmCream
                ? 'border-[#E2D1B3]'
                : 'border-orange-200/75'
          }`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${
                isDark
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{masteredCount} / {totalCount} Mastered</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${
                isDark
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                  : 'bg-amber-50 text-amber-800 border-amber-200/80'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{starredIds.size} Starred</span>
            </span>

            {activeBatchMeta && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono font-bold border ${
                  isDark
                    ? 'bg-white/[0.05] text-slate-300 border-white/10'
                    : 'bg-white/90 text-stone-700 border-orange-200/80'
                }`}
              >
                <span>Set Progress:</span>
                <strong className={isDark ? 'text-white' : 'text-orange-700'}>
                  {activeBatchMeta.masteredInSet}/{activeBatchMeta.totalInSet}
                </strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full md:w-72">
            <div className="flex-1 h-2.5 rounded-full bg-stone-200/80 dark:bg-white/10 overflow-hidden p-[1px]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isLight
                    ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500'
                    : 'bg-[#FCEB3A]'
                }`}
                style={{ width: `${Math.max(progressPct, progressPct > 0 ? 3 : 0)}%` }}
              />
            </div>
            <span
              className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-black tabular-nums border shrink-0 ${
                isDark
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-white text-emerald-700 border-emerald-200'
              }`}
            >
              {progressPct}%
            </span>
          </div>
        </div>
      </div>

      {/* Unified Studio Command Bar: Single-Row Scrollable Sets Rail + Search & Filters */}
      <div
        className={`p-3 sm:p-4 rounded-2xl border space-y-3 transition-all ${
          isDark
            ? 'bg-[#242424] border-[#3F3F3F] shadow-none'
            : isWarmCream
              ? 'bg-[#FFFDF8] border-[#E2D1B3] shadow-xs'
              : 'bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF6EC] border-orange-200/85 shadow-[0_8px_24px_-6px_rgba(234,88,12,0.09)]'
        }`}
      >
        {/* Row 1: Compact Horizontal Set Rail + All Sets Grid Toggle */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400 shrink-0 flex items-center gap-1.5">
              <span>Sets:</span>
            </span>

            <button
              type="button"
              onClick={() => scrollSetRailBy(-280)}
              className={`h-8 w-8 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-90 ${
                isDark
                  ? 'bg-white/[0.04] hover:bg-white/[0.1] border-white/10 text-slate-300'
                  : 'bg-white hover:bg-orange-50 border-orange-200/80 text-stone-600 hover:text-orange-700'
              }`}
              title="Scroll sets left"
              aria-label="Scroll sets left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={setRailRef}
              className="vocab-scroll-fade-rail flex-1 flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 scroll-smooth"
              style={{ scrollSnapType: 'inline proximity' }}
            >
              {batchOptions.map(b => {
                const isActiveSet = batchRange === b.id && (!searchQuery.trim() || viewMode === 'quiz');
                const isSetComplete = b.id !== 'all' && b.totalInSet > 0 && b.masteredInSet === b.totalInSet;

                return (
                  <button
                    key={b.id}
                    type="button"
                    data-set-id={b.id}
                    onClick={() => handleSelectBatch(b.id)}
                    style={{ scrollSnapAlign: 'start' }}
                    className={`flex-none px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 whitespace-nowrap border ${
                      isActiveSet
                        ? isDark
                          ? 'bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] font-black shadow-none'
                          : isWarmCream
                            ? 'bg-[#8D7A02] text-white border-[#8D7A02] shadow-xs'
                            : 'bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                        : isDark
                          ? 'bg-[#1B1B1B] hover:bg-[#2E2E2E] text-[#D4D4D4] hover:text-white border-[#3F3F3F] hover:border-[#FCEB3A]'
                          : 'bg-white hover:bg-orange-50 text-stone-700 border-orange-200/80 hover:border-orange-400'
                    }`}
                  >
                    <span>{b.label}</span>
                    {isSetComplete && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActiveSet ? 'text-emerald-200' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollSetRailBy(280)}
              className={`h-8 w-8 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-90 ${
                isDark
                  ? 'bg-white/[0.04] hover:bg-white/[0.1] border-white/10 text-slate-300'
                  : 'bg-white hover:bg-orange-50 border-orange-200/80 text-stone-600 hover:text-orange-700'
              }`}
              title="Scroll sets right"
              aria-label="Scroll sets right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsSetGridOpen(prev => !prev);
              }}
              aria-expanded={isSetGridOpen}
              className={`h-8 px-2.5 sm:px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${
                isSetGridOpen
                  ? isDark
                    ? 'bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] font-black'
                    : 'bg-orange-100 text-orange-800 border-orange-300'
                  : isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border-white/10'
                    : 'bg-white hover:bg-orange-50 text-stone-700 border-orange-200/90'
              }`}
              title="Expand or collapse all sets grid"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isSetGridOpen ? 'Compact' : 'All Sets'}</span>
            </button>
          </div>

          {/* Optional Expandable All-Sets Quick Jump Grid */}
          {isSetGridOpen && (
            <div
              className={`p-2.5 rounded-xl border grid grid-cols-4 sm:grid-cols-7 md:grid-cols-10 lg:grid-cols-12 gap-1.5 animate-fade-in ${
                isDark
                  ? 'bg-[#1B1B1B] border-[#3F3F3F]'
                  : 'bg-orange-50/50 border-orange-200/70'
              }`}
            >
              {batchOptions.map(b => {
                const isActiveSet = batchRange === b.id && (!searchQuery.trim() || viewMode === 'quiz');
                const isSetComplete = b.id !== 'all' && b.totalInSet > 0 && b.masteredInSet === b.totalInSet;

                return (
                  <button
                    key={`grid-${b.id}`}
                    type="button"
                    onClick={() => {
                      handleSelectBatch(b.id);
                      setIsSetGridOpen(false);
                    }}
                    className={`px-2 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all flex items-center justify-center gap-1 border ${
                      isActiveSet
                        ? isDark
                          ? 'bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] font-black'
                          : 'bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white border-[#C2410C]'
                        : isDark
                          ? 'bg-[#242424] hover:bg-[#2E2E2E] text-[#D4D4D4] border-[#3F3F3F]'
                          : 'bg-white hover:bg-orange-100/70 text-stone-700 border-orange-200/70'
                    }`}
                  >
                    <span className="truncate">{b.label}</span>
                    {isSetComplete && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Row 2: Search & Filter Pills (Visible in Cards & Flashcards modes) */}
        {viewMode !== 'quiz' && (
          <div
            className={`flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 pt-2.5 border-t ${
              isDark
                ? 'border-white/[0.07]'
                : isWarmCream
                  ? 'border-[#E2D1B3]'
                  : 'border-orange-200/70'
            }`}
          >
            <div className="relative flex-1">
              <Search
                className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                  isDark ? 'text-slate-400' : 'text-orange-500/80'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setFlashcardIndex(0);
                }}
                placeholder="Search word, Hindi meaning, trick, or synonym..."
                className={`w-full pl-10 pr-9 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none transition-all ${
                  isDark
                    ? 'bg-[#1B1B1B] border-[#424242] text-white placeholder:text-[#8F8F8F] focus:border-[#FCEB3A] focus:ring-2 focus:ring-[#FCEB3A]/20'
                    : isWarmCream
                      ? 'bg-white border-[#E2D1B3] text-[#38370D] placeholder:text-[#8D7A02]/60 focus:border-[#E1A837]'
                      : 'bg-white border-orange-200/90 text-stone-900 placeholder:text-stone-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter vocabulary status"
              className="flex items-center gap-1.5 flex-wrap"
            >
              {[
                { id: 'all', label: 'All', count: totalCount },
                { id: 'unmastered', label: 'To Learn', count: totalCount - masteredCount },
                { id: 'mastered', label: 'Mastered', count: masteredCount },
                { id: 'starred', label: 'Starred', count: starredIds.size }
              ].map(tab => {
                const selected = filterMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      soundManager.playClick();
                      setFilterMode(tab.id as any);
                      setFlashcardIndex(0);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 border ${
                      selected
                        ? isDark
                          ? 'vocab-tab-selected bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] font-black shadow-none'
                          : isWarmCream
                            ? 'vocab-tab-selected bg-[#8D7A02] text-white border-[#8D7A02]'
                            : 'vocab-tab-selected bg-gradient-to-r from-[#CC4309] to-[#B83908] text-white border-[#C2410C] shadow-xs'
                        : isDark
                          ? 'bg-[#1B1B1B] hover:bg-[#2E2E2E] text-[#D4D4D4] border-[#3F3F3F] hover:border-[#FCEB3A]'
                          : 'bg-white hover:bg-orange-50 text-stone-700 border-orange-200/80'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-black tabular-nums ${
                        selected
                          ? isDark
                            ? 'bg-black/15 text-[#141414]'
                            : 'bg-white/20 text-white'
                          : isDark
                            ? 'bg-[#2E2E2E] text-[#D4D4D4]'
                            : 'bg-orange-100/90 text-orange-800'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* MODE 1: VISUAL CARDS */}
      {viewMode === 'cards' && (
        filteredWords.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-center space-y-2">
            <Sparkles className="w-8 h-8 text-violet-500 mx-auto" />
            <p className="text-sm font-bold text-slate-800 dark:text-white">No matching words found</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setFilterMode('all'); }}
              className="px-3 py-1.5 rounded-xl bg-violet-600 text-white text-xs font-bold cursor-pointer"
            >
              Show All {totalCount} Words
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredWords.map((item, idx) => {
              const accent = ACCENT_STYLES[item.accentColor];
              const isMastered = masteredIds.has(item.id);
              const isStarred = starredIds.has(item.id);
              const isSpeaking = playingWordId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-3xl overflow-hidden transition-all duration-300 ${
                    isDark
                      ? 'bg-[#242424] border border-[#3F3F3F] hover:border-[#FCEB3A] shadow-none'
                      : isWarmCream
                        ? 'bg-[#FFFDF8] border-2 border-[#E2D1B3] hover:border-[#E1A837] shadow-[0_10px_28px_rgba(56,55,13,0.08)]'
                        : 'bg-gradient-to-br from-white via-[#FFFDFB] to-[#FFF6EC] border border-orange-200/85 hover:border-orange-400/80 shadow-[0_12px_36px_-10px_rgba(234,88,12,0.12),0_4px_12px_rgba(15,23,42,0.03)] hover:shadow-[0_20px_48px_-12px_rgba(234,88,12,0.20)]'
                  } ${isMastered ? 'ring-1 ring-emerald-400/45 dark:ring-emerald-500/35' : ''}`}
                >
                  {/* Word Banner Header */}
                  <div className={`px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3 ${
                    isDark
                      ? 'bg-[#1B1B1B] border-b border-[#3F3F3F] text-white'
                      : `bg-gradient-to-r ${accent.headerBg} text-white border-b border-white/15`
                  }`}>
                    <div className="flex items-center gap-3 sm:gap-3.5 flex-wrap min-w-0">
                      <span
                        className={`min-w-10 h-9 px-2.5 rounded-xl font-mono font-black text-sm flex items-center justify-center shadow-sm shrink-0 tabular-nums border ${
                          isDark
                            ? 'bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] shadow-none'
                            : 'bg-white/95 text-slate-900 border-white'
                        }`}
                      >
                        {item.sno}
                      </span>
                      <h4 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] font-black tracking-tight leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                        {item.word}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-lg bg-white/12 border border-white/15 text-xs sm:text-sm lg:text-base text-white/95 font-mono">
                        {item.phonetic}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakWord(item.word, item.id)}
                        className={`p-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/15 text-white transition-all cursor-pointer active:scale-95 ${
                          isSpeaking ? 'animate-pulse ring-2 ring-white/60 bg-white/25' : ''
                        }`}
                        title="Listen Pronunciation"
                        aria-label={`Pronounce ${item.word}`}
                      >
                        <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold text-white backdrop-blur-xs">
                        {item.partOfSpeech}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleStarred(item.id)}
                        className={`p-2 rounded-xl border transition-all cursor-pointer active:scale-95 ${
                          isStarred
                            ? 'bg-amber-400/20 border-amber-300/60 shadow-2xs'
                            : 'bg-white/15 hover:bg-white/25 border-white/15'
                        }`}
                        title={isStarred ? 'Remove Star' : 'Star Word'}
                        aria-label={isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                      >
                        <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-300 text-amber-300' : 'text-white/90'}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMastered(item.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer active:scale-95 border ${
                          isMastered
                            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 border-emerald-300 shadow-[0_4px_14px_rgba(52,211,153,0.35)]'
                            : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{isMastered ? 'Mastered' : 'Mark Done'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body: Left Picture Frame + Right Editorial Study Panel */}
                  <div className="p-5 sm:p-7 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                    {/* Picture Showcase */}
                    <div className="md:col-span-5 relative group min-w-0">
                      <div
                        onClick={() => { soundManager.playClick(); setZoomedWord(item); }}
                        className={`rounded-2xl overflow-hidden border p-3 sm:p-4 cursor-zoom-in flex flex-col gap-2.5 transition-all ${
                          isDark
                            ? 'border-[#3F3F3F] bg-[#1B1B1B] shadow-none hover:border-[#FCEB3A]'
                            : 'border-orange-200/75 bg-gradient-to-b from-white to-orange-50/50 shadow-inner hover:border-orange-300'
                        }`}
                      >
                        <div className="relative flex items-center justify-center rounded-xl overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={`${item.word} visual mnemonic`}
                            loading={idx < 4 ? 'eager' : 'lazy'}
                            decoding="async"
                            {...(idx === 0 ? HIGH_FETCH_PRIORITY_ATTR : {})}
                            className="block w-full h-60 sm:h-76 lg:h-[21.5rem] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className={`flex items-center justify-between pt-2 border-t ${isDark ? 'border-white/10' : 'border-stone-200/70'}`}>
                          <span className={`text-[11px] font-mono font-bold ${isDark ? 'text-[#CBD5E1]' : 'text-stone-500'}`}>
                            Visual Mnemonic
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
                              isDark
                                ? 'bg-[#2E2E2E] text-[#FFFFFF] group-hover:bg-[#FCEB3A] group-hover:text-[#141414]'
                                : 'bg-orange-100/90 text-orange-800 group-hover:bg-[#CC4309] group-hover:text-white'
                            }`}
                          >
                            <Maximize2 className="w-3 h-3" />
                            <span>Zoom Image</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Meaning, Trick, Synonyms, Antonyms, Example */}
                    <div className="md:col-span-7 space-y-4 sm:space-y-4.5 min-w-0">
                      <div className="space-y-1.5">
                        <div className={`text-[clamp(1.4rem,1.1rem+0.9vw,2rem)] font-black leading-snug ${isDark ? 'text-[#FCEB3A]' : accent.hindiText}`}>
                          {item.hindiMeaning}
                        </div>
                        <p className={`text-sm sm:text-base lg:text-[17px] font-semibold leading-relaxed ${
                          isDark ? 'text-[#F1F5F9]' : 'text-stone-700'
                        }`}>
                          {item.englishMeaning}
                        </p>
                      </div>

                      {/* Memory Trick Callout */}
                      <div
                        className={`p-3.5 sm:p-4 rounded-2xl border flex items-start gap-3 shadow-2xs ${
                          isDark
                            ? 'bg-[#1B1B1B] border-[#4A4A4A] shadow-none'
                            : 'bg-gradient-to-r from-amber-50 via-orange-50/80 to-amber-50/40 border-amber-300/75'
                        }`}
                      >
                        <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black tracking-wider shrink-0 mt-0.5 flex items-center gap-1.5 ${
                          isDark
                            ? 'bg-[#FCEB3A] text-[#141414] shadow-none'
                            : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-2xs'
                        }`}>
                          <Lightbulb className="w-3.5 h-3.5" />
                          TRICK
                        </span>
                        <p className={`text-sm sm:text-base font-semibold leading-relaxed min-w-0 ${
                          isDark ? 'text-[#FFFFFF]' : 'text-stone-800'
                        }`}>
                          {item.trick}
                        </p>
                      </div>

                      {/* Synonyms & Antonyms Lexical Bento */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                          className={`p-3 rounded-2xl border space-y-2 ${
                            isDark
                              ? 'bg-[#091D16] border-emerald-400/30'
                              : 'bg-emerald-50/75 border-emerald-200/85'
                          }`}
                        >
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-emerald-700 text-white text-[10.5px] font-black uppercase tracking-wider">
                            Synonyms
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.synonyms.map(syn => (
                              <button
                                key={syn}
                                type="button"
                                onClick={() => speakWord(syn, `${item.id}-syn-${syn}`)}
                                title={`Pronounce ${syn}`}
                                className={`px-2.5 py-1 rounded-full border text-xs font-bold shadow-2xs transition-colors cursor-pointer ${
                                  isDark
                                    ? 'bg-emerald-950/90 hover:bg-emerald-900 text-[#D1FAE5] border-emerald-400/35'
                                    : 'bg-white hover:bg-emerald-100/80 text-emerald-800 border-emerald-200/90'
                                }`}
                              >
                                {syn}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`p-3 rounded-2xl border space-y-2 ${
                            isDark
                              ? 'bg-[#200E16] border-rose-400/30'
                              : 'bg-rose-50/75 border-rose-200/85'
                          }`}
                        >
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-rose-700 text-white text-[10.5px] font-black uppercase tracking-wider">
                            Antonyms
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.antonyms.map(ant => (
                              <button
                                key={ant}
                                type="button"
                                onClick={() => speakWord(ant, `${item.id}-ant-${ant}`)}
                                title={`Pronounce ${ant}`}
                                className={`px-2.5 py-1 rounded-full border text-xs font-bold shadow-2xs transition-colors cursor-pointer ${
                                  isDark
                                    ? 'bg-rose-950/90 hover:bg-rose-900 text-[#FFE4E6] border-rose-400/35'
                                    : 'bg-white hover:bg-rose-100/80 text-rose-800 border-rose-200/90'
                                }`}
                              >
                                {ant}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Example Box */}
                      <div
                        className={`p-3.5 sm:p-4 rounded-2xl border border-l-4 flex items-start gap-2.5 ${
                          isDark
                            ? 'bg-[#121629] border-white/15 border-l-violet-400'
                            : 'bg-gradient-to-r from-stone-50 to-orange-50/45 border-stone-200/90 border-l-orange-500'
                        }`}
                      >
                        <Quote className={`w-4 h-4 shrink-0 mt-1 ${isDark ? 'text-violet-300' : 'text-orange-500'}`} />
                        <p className={`text-sm sm:text-base italic leading-relaxed [text-wrap:pretty] min-w-0 ${
                          isDark ? 'text-[#E2E8F0]' : 'text-stone-700'
                        }`}>
                          <span
                            className={`not-italic font-black text-[10.5px] uppercase tracking-wider px-2 py-0.5 rounded-md text-white mr-2 ${
                              isDark ? 'bg-violet-600' : 'bg-gradient-to-r from-[#CC4309] to-[#B83908]'
                            }`}
                          >
                            Example
                          </span>
                          {item.example}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* MODE 2: VISUAL FLASHCARDS */}
      {viewMode === 'flashcards' && currentFlashcard && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
            <span>Card {safeFlashcardIndex + 1} of {activeFlashcardList.length}</span>
            <button
              type="button"
              onClick={() => setIsFlashcardFlipped(prev => !prev)}
              className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 cursor-pointer"
            >
              {isFlashcardFlipped ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{isFlashcardFlipped ? 'Hide Answer' : 'Reveal Meaning & Trick'}</span>
            </button>
          </div>

          <div
            onClick={() => {
              soundManager.playClick();
              setIsFlashcardFlipped(prev => !prev);
            }}
            className="rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-violet-300/70 dark:border-violet-500/30 shadow-lg p-6 sm:p-8 cursor-pointer space-y-5 transition-all hover:border-violet-500"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 text-xs sm:text-sm font-black">
                #{currentFlashcard.sno} • {currentFlashcard.partOfSpeech}
              </span>
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  speakWord(currentFlashcard.word, currentFlashcard.id);
                }}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-violet-500 hover:text-white transition-colors cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-4 flex items-center justify-center">
              <img
                src={currentFlashcard.imageUrl}
                alt={currentFlashcard.word}
                loading="eager"
                decoding="async"
                {...HIGH_FETCH_PRIORITY_ATTR}
                className="block w-full h-64 sm:h-80 object-contain mx-auto"
              />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-black text-slate-900 dark:text-white leading-tight">{currentFlashcard.word}</h3>
              <p className="text-sm sm:text-base font-mono text-slate-500 dark:text-slate-400">{currentFlashcard.phonetic}</p>
            </div>

            {isFlashcardFlipped ? (
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3 animate-fade-in text-left">
                <div className="text-xl sm:text-2xl font-black text-violet-700 dark:text-[#C4B5FD] text-center">
                  {currentFlashcard.hindiMeaning}
                </div>
                <p className={`text-sm sm:text-base font-medium text-center ${isDark ? 'text-[#F1F5F9]' : 'text-slate-700'}`}>
                  {currentFlashcard.englishMeaning}
                </p>
                <div
                  className={`p-3.5 rounded-2xl border text-sm sm:text-base font-semibold leading-relaxed ${
                    isDark
                      ? 'bg-[#241A0C] border-amber-400/35 text-[#FEF3C7]'
                      : 'bg-amber-50 border-amber-200 text-slate-800'
                  }`}
                >
                  <strong>TRICK:</strong> {currentFlashcard.trick}
                </div>
                <p className={`text-sm italic text-center [text-wrap:pretty] ${isDark ? 'text-[#E2E8F0]' : 'text-slate-600'}`}>
                  &ldquo;{currentFlashcard.example}&rdquo;
                </p>
              </div>
            ) : (
              <p className="text-center text-xs sm:text-sm font-bold text-slate-400 pt-1">
                Tap card to reveal Hindi meaning, trick & synonyms
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={safeFlashcardIndex <= 0}
              onClick={() => {
                soundManager.playClick();
                setFlashcardIndex(i => Math.max(0, i - 1));
                setIsFlashcardFlipped(false);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => toggleMastered(currentFlashcard.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black cursor-pointer transition-all ${
                masteredIds.has(currentFlashcard.id)
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-violet-600 text-white hover:bg-violet-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{masteredIds.has(currentFlashcard.id) ? 'Mastered' : 'Mark Mastered'}</span>
            </button>

            <button
              type="button"
              disabled={safeFlashcardIndex >= activeFlashcardList.length - 1}
              onClick={() => {
                soundManager.playClick();
                setFlashcardIndex(i => Math.min(activeFlashcardList.length - 1, i + 1));
                setIsFlashcardFlipped(false);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: REAL EXAM QUIZ (SET-WISE CBT: DEFINITIONS + SYNONYMS + ANTONYMS) */}
      {viewMode === 'quiz' && (
        <div className="space-y-5">
          {/* Exam Meta Strip */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">
                  {batchRange === 'all' ? 'Grand Mock Exam' : `Set #${batchRange} CBT Exam`}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold">
                  {quizQuestions.length} Questions ({examSourceWords.length} Words × 3 Types)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 text-xs font-bold">
                  +2.0 / −0.5 Marking
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Real exam format covering Definitions / One-Word Substitutes ({examStats.byType.definition.total}), Synonyms ({examStats.byType.synonym.total}) & Antonyms ({examStats.byType.antonym.total}) — without picture hints.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <div
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-mono font-black ${
                  quizRemainingSec <= 120 && !quizFinished
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-400 animate-pulse'
                    : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatExamClock(quizRemainingSec)}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setShowExamHistory(prev => !prev);
                  setConfirmClearHistory(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
                  showExamHistory
                    ? 'bg-violet-600 text-white border-violet-600 shadow-xs'
                    : 'bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
                }`}
                title="View saved exam attempts with date and time"
              >
                <History className="w-3.5 h-3.5" />
                <span>History ({examHistory.length})</span>
              </button>

              <button
                type="button"
                onClick={() => handleResetQuiz(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors"
                title="Generate a freshly shuffled paper for this set"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>New Paper</span>
              </button>

              {!quizFinished && (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Exam</span>
                </button>
              )}
            </div>
          </div>

          {/* Saved Exam Result History Panel */}
          {showExamHistory && (
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-violet-400/40 dark:border-violet-500/30 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                      Saved Exam Result History ({examHistory.length})
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Every submitted test is saved automatically with date, time, score & section breakdown.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {examHistory.length > 0 && (
                    confirmClearHistory ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleClearAllHistory}
                          className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer"
                        >
                          Confirm Clear All
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClearHistory(false)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearHistory(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/25 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Clear History</span>
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => setShowExamHistory(false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
                  >
                    {quizFinished ? 'Back to Result' : 'Resume Exam'}
                  </button>
                </div>
              </div>

              {examHistory.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No exam attempts saved yet</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Submit any set exam to record your score, accuracy, date & time here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[28rem] overflow-y-auto pr-1">
                  {examHistory.map(entry => (
                    <div
                      key={entry.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-xs font-black">
                            {entry.setLabel}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                            <Calendar className="w-3.5 h-3.5 text-violet-500" />
                            <span>{formatExamSubmittedDateTime(entry.submittedAt)}</span>
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            • Time: <strong className="text-slate-700 dark:text-slate-200">{formatExamClock(entry.timeTakenSec)}</strong>
                          </span>
                          {entry.autoSubmitted && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                              Auto-Submitted
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            Correct: {entry.correct}/{entry.totalQuestions}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="font-bold text-rose-600 dark:text-rose-400">
                            Wrong: {entry.wrong}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="font-bold text-slate-500 dark:text-slate-400">
                            Skipped: {entry.skipped}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            Def {entry.byType.definition.correct}/{entry.byType.definition.total} • Syn {entry.byType.synonym.correct}/{entry.byType.synonym.total} • Ant {entry.byType.antonym.correct}/{entry.byType.antonym.total}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                        <div className="px-3.5 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-right">
                          <div className="text-sm sm:text-base font-black text-indigo-700 dark:text-indigo-300">
                            {entry.marksObtained} / {entry.maxMarks}
                          </div>
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                            Accuracy: {entry.accuracyPct}%
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setBatchRange(entry.setId);
                            hasRecordedAttemptRef.current = false;
                            setQuizIndex(0);
                            setQuizAnswers({});
                            setQuizMarkedIds(new Set());
                            setQuizVisitedIds(new Set());
                            setQuizFinished(false);
                            setExamReviewFilter('all');
                            setShowExamHistory(false);
                            setLastSubmittedAt(null);
                          }}
                          className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Practice Set
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteHistoryEntry(entry.id)}
                          className="p-2 rounded-xl bg-white dark:bg-white/10 hover:bg-rose-500/15 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 border border-slate-200 dark:border-white/10 cursor-pointer"
                          title="Delete this saved result"
                          aria-label="Delete saved exam result"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {quizFinished ? (
            <div className="space-y-6">
              {/* Scorecard Summary */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-indigo-400/50 dark:border-indigo-500/30 shadow-lg space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                      <Trophy className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                        Exam Result — {batchRange === 'all' ? 'Grand Mock' : `Set #${batchRange}`}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2 flex-wrap">
                        <span>
                          Time taken: <strong>{formatExamClock(Math.max(0, totalExamSeconds - quizRemainingSec))}</strong> • SSC Marking (+2 Correct / −0.5 Wrong)
                        </span>
                        {lastSubmittedAt && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                            <Calendar className="w-3 h-3" />
                            Saved: {formatExamSubmittedDateTime(lastSubmittedAt)}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-center shrink-0 shadow-md">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-white/80">Total Score</div>
                    <div className="text-2xl sm:text-3xl font-black">
                      {examStats.marksObtained} <span className="text-sm font-bold text-white/75">/ {examStats.maxMarks}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Correct (+2)</div>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{examStats.correct}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25">
                    <div className="text-xs font-bold text-rose-700 dark:text-rose-300">Wrong (−0.5)</div>
                    <div className="text-2xl font-black text-rose-600 dark:text-rose-400">{examStats.wrong}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Unattempted</div>
                    <div className="text-2xl font-black text-slate-800 dark:text-white">{examStats.skipped}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/25">
                    <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Accuracy</div>
                    <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{examStats.accuracyPct}%</div>
                  </div>
                </div>

                {/* Section-wise Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {([
                    { key: 'definition', label: 'Definitions & One-Word', color: 'text-indigo-600 dark:text-indigo-400' },
                    { key: 'synonym', label: 'Synonyms', color: 'text-emerald-600 dark:text-emerald-400' },
                    { key: 'antonym', label: 'Antonyms', color: 'text-rose-600 dark:text-rose-400' }
                  ] as const).map(sec => {
                    const stat = examStats.byType[sec.key];
                    const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                    return (
                      <div key={sec.key} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">{sec.label}</div>
                          <div className={`text-lg font-black ${sec.color}`}>{stat.correct} / {stat.total}</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 text-xs font-black text-slate-700 dark:text-slate-200">
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 flex-wrap pt-1">
                  <button
                    type="button"
                    onClick={() => handleResetQuiz(false)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake Same Paper</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResetQuiz(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Reshuffle Fresh Paper</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setShowExamHistory(prev => !prev);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-800 dark:text-white text-xs sm:text-sm font-black cursor-pointer"
                  >
                    <History className="w-4 h-4" />
                    <span>{showExamHistory ? 'Hide Result History' : `View Result History (${examHistory.length})`}</span>
                  </button>
                </div>
              </div>

              {/* Solution Review Filter */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  Detailed Solution Review
                </h4>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { id: 'all', label: `All (${quizQuestions.length})` },
                    { id: 'wrong', label: `Wrong (${examStats.wrong})` },
                    { id: 'skipped', label: `Skipped (${examStats.skipped})` },
                    { id: 'correct', label: `Correct (${examStats.correct})` }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setExamReviewFilter(tab.id as any);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                        examReviewFilter === tab.id
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-white dark:bg-[#0E101B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Solution Review Cards */}
              <div className="space-y-4">
                {quizQuestions
                  .filter(q => {
                    const chosen = quizAnswers[q.id];
                    if (examReviewFilter === 'wrong') return chosen !== undefined && chosen !== q.correctOptionIndex;
                    if (examReviewFilter === 'skipped') return chosen === undefined;
                    if (examReviewFilter === 'correct') return chosen === q.correctOptionIndex;
                    return true;
                  })
                  .map(q => {
                    const chosen = quizAnswers[q.id];
                    const isCorrect = chosen === q.correctOptionIndex;
                    const isSkipped = chosen === undefined;
                    const typeLabel = q.type === 'definition' ? 'Definition / One-Word' : q.type === 'synonym' ? 'Synonym' : 'Antonym';

                    return (
                      <div
                        key={q.id}
                        className={`p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0E101B] border space-y-3 ${
                          isSkipped
                            ? 'border-slate-200 dark:border-white/10'
                            : isCorrect
                            ? 'border-emerald-400/60 dark:border-emerald-500/35'
                            : 'border-rose-400/60 dark:border-rose-500/35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white/10 text-white text-xs font-black">
                              Q.{q.qNo}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                              {typeLabel}
                            </span>
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              Word #{q.sourceWord.sno}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {isSkipped ? (
                              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold">
                                Skipped (0)
                              </span>
                            ) : isCorrect ? (
                              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-black">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Correct (+2)
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-black">
                                <XCircle className="w-3.5 h-3.5" />
                                Incorrect (−0.5)
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => setZoomedWord(q.sourceWord)}
                              className="px-2.5 py-1 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-bold cursor-pointer flex items-center gap-1"
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>View Card</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{q.directive}</p>
                          <p className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-0.5">{q.promptMain}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, idx) => {
                            const letter = String.fromCharCode(65 + idx);
                            const optIsCorrect = idx === q.correctOptionIndex;
                            const optIsChosen = idx === chosen;
                            let optStyle = 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300';
                            if (optIsCorrect) {
                              optStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold';
                            } else if (optIsChosen) {
                              optStyle = 'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200 font-bold';
                            }
                            return (
                              <div key={opt} className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2 ${optStyle}`}>
                                <span className="font-black shrink-0">{letter}.</span>
                                <span className="min-w-0">{opt}</span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 space-y-1 text-xs sm:text-sm text-slate-800 dark:text-amber-100">
                          <p><strong>Meaning:</strong> {q.explanation}</p>
                          <p><strong>Trick:</strong> {q.sourceWord.trick}</p>
                          <p className="italic text-slate-600 dark:text-amber-200/80"><strong>Example:</strong> &ldquo;{q.sourceWord.example}&rdquo;</p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ) : currentQuiz && (
            <div
              className={
                showExamPalette
                  ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17.5rem] xl:grid-cols-[minmax(0,1fr)_18.5rem] gap-5 items-start'
                  : 'grid grid-cols-1 gap-5 items-start'
              }
            >
              {/* Left Column: Active Real-Exam Question */}
              <div className="w-full p-6 sm:p-8 lg:p-9 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-slate-200 dark:border-white/10 shadow-md space-y-6 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-black">
                      Question {currentQuiz.qNo} / {quizQuestions.length}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border ${
                        currentQuiz.type === 'definition'
                          ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25'
                          : currentQuiz.type === 'synonym'
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                          : 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25'
                      }`}
                    >
                      {currentQuiz.type === 'definition' ? 'Definition / One-Word' : currentQuiz.type}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold">
                      {currentQuiz.promptSub}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setShowExamPalette(p => !p);
                      }}
                      className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-indigo-400 cursor-pointer transition-all"
                      title={showExamPalette ? 'Hide Question Palette for full width' : 'Show Question Palette'}
                    >
                      {showExamPalette ? <Maximize2 className="w-3.5 h-3.5" /> : <ClipboardCheck className="w-3.5 h-3.5" />}
                      <span>{showExamPalette ? 'Full Width' : 'Show Palette'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleMarkForReview(false)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                        quizMarkedIds.has(currentQuiz.id)
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-purple-400'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>{quizMarkedIds.has(currentQuiz.id) ? 'Marked' : 'Mark Review'}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {currentQuiz.directive}
                  </p>
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                    <h4 className="text-[clamp(1.25rem,1rem+0.9vw,1.875rem)] font-black text-slate-900 dark:text-white leading-snug">
                      {currentQuiz.promptMain}
                    </h4>
                  </div>
                </div>

                {/* 4 Exam Options */}
                <div className="space-y-2.5" role="radiogroup" aria-label={`Options for question ${currentQuiz.qNo}`}>
                  {currentQuiz.options.map((optText, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = quizAnswers[currentQuiz.id] === idx;
                    return (
                      <button
                        key={optText}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectExamOption(idx)}
                        className={`w-full min-h-[3.25rem] px-4 py-3 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600/10 border-indigo-600 text-indigo-950 dark:text-white shadow-xs'
                            : 'bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-white/[0.05]'
                        }`}
                      >
                        <span
                          className={`min-w-8 min-h-8 px-2 py-1 rounded-lg font-black text-xs sm:text-sm flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="text-sm sm:text-base font-bold leading-snug min-w-0">
                          {optText}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* CBT Navigation Footer */}
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      disabled={safeQuizIndex <= 0}
                      onClick={() => {
                        soundManager.playClick();
                        setQuizIndex(i => Math.max(0, i - 1));
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      disabled={quizAnswers[currentQuiz.id] === undefined}
                      onClick={handleClearExamResponse}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      Clear Response
                    </button>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleToggleMarkForReview(true)}
                      className="px-3.5 py-2 rounded-xl bg-purple-600/15 hover:bg-purple-600/25 text-purple-700 dark:text-purple-300 border border-purple-500/30 text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Mark & Next
                    </button>

                    {safeQuizIndex + 1 >= quizQuestions.length ? (
                      <button
                        type="button"
                        onClick={handleSubmitExam}
                        className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                        <span>Finish & Submit</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setQuizIndex(i => Math.min(quizQuestions.length - 1, i + 1));
                        }}
                        className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                      >
                        <span>Save & Next</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Compact Real CBT Question Palette */}
              {showExamPalette && (
                <div className="w-full p-4 rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 shadow-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white">Question Palette</h4>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {examStats.attempted}/{quizQuestions.length} Answered
                  </span>
                </div>

                {/* Legend Counts */}
                <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500 shrink-0" />
                    <span>Answered ({examStats.attempted})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-purple-600 shrink-0" />
                    <span>Marked ({quizMarkedIds.size})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-rose-500/80 shrink-0" />
                    <span>Skipped ({Math.max(0, quizVisitedIds.size - quizQuestions.filter(q => quizVisitedIds.has(q.id) && quizAnswers[q.id] !== undefined).length)})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-slate-200 dark:bg-white/15 shrink-0" />
                    <span>Not Visited ({Math.max(0, quizQuestions.length - quizVisitedIds.size)})</span>
                  </div>
                </div>

                {/* Number Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-80 overflow-y-auto p-0.5">
                  {quizQuestions.map((q, idx) => {
                    const isCurrent = idx === safeQuizIndex;
                    const isAnswered = quizAnswers[q.id] !== undefined;
                    const isMarked = quizMarkedIds.has(q.id);
                    const isVisited = quizVisitedIds.has(q.id);

                    let cellClass = 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10';
                    if (isMarked) {
                      cellClass = 'bg-purple-600 text-white border-purple-600';
                    } else if (isAnswered) {
                      cellClass = 'bg-emerald-500 text-slate-950 border-emerald-500 font-black';
                    } else if (isVisited) {
                      cellClass = 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        aria-current={isCurrent ? 'step' : undefined}
                        onClick={() => {
                          soundManager.playClick();
                          setQuizIndex(idx);
                        }}
                        className={`relative min-h-9 px-1.5 py-1 rounded-lg border text-xs font-bold cursor-pointer transition-all ${cellClass} ${
                          isCurrent ? 'ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-[#0E101B]' : ''
                        }`}
                      >
                        {q.qNo}
                        {isMarked && isAnswered && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white dark:border-slate-950" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Exam ({examStats.attempted}/{quizQuestions.length})</span>
                </button>
              </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Image Zoom Lightbox Modal */}
      {zoomedWord && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[130] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setZoomedWord(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white dark:bg-[#0E101B] rounded-3xl p-4 sm:p-5 border border-white/15 shadow-2xl space-y-3"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  #{zoomedWord.sno} {zoomedWord.word} — {zoomedWord.hindiMeaning}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{zoomedWord.englishMeaning}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedWord(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomedWord.imageUrl}
              alt={zoomedWord.word}
              decoding="async"
              className="w-full max-h-[70vh] object-contain rounded-2xl bg-slate-50 dark:bg-black/40"
            />
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
