import React, { useState, useMemo, useEffect, useCallback } from 'react';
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
  HelpCircle,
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
  Copy,
  Check
} from 'lucide-react';
import { PICTURE_VOCAB_WORDS, PictureVocabWord } from '../../data/pictureVocabData';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import { fireCelebration } from '../../utils/confettiHelper';

const MASTERED_STORAGE_KEY = 'syllabus_picture_vocab_mastered_v1';
const STARRED_STORAGE_KEY = 'syllabus_picture_vocab_starred_v1';

const ACCENT_STYLES: Record<
  PictureVocabWord['accentColor'],
  { headerBg: string; border: string; hindiText: string; badgeBg: string }
> = {
  indigo: {
    headerBg: 'from-[#2A3F73] to-[#1E2E57]',
    border: 'border-indigo-300/70 dark:border-indigo-500/30',
    hindiText: 'text-[#2A3F73] dark:text-indigo-300',
    badgeBg: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25'
  },
  purple: {
    headerBg: 'from-[#6D28D9] to-[#5B21B6]',
    border: 'border-purple-300/70 dark:border-purple-500/30',
    hindiText: 'text-[#6D28D9] dark:text-purple-300',
    badgeBg: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25'
  },
  amber: {
    headerBg: 'from-[#C2410C] to-[#9A3412]',
    border: 'border-amber-300/70 dark:border-amber-500/30',
    hindiText: 'text-[#B45309] dark:text-amber-300',
    badgeBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25'
  },
  rose: {
    headerBg: 'from-[#BE185D] to-[#9D174D]',
    border: 'border-rose-300/70 dark:border-rose-500/30',
    hindiText: 'text-[#BE185D] dark:text-rose-300',
    badgeBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25'
  },
  teal: {
    headerBg: 'from-[#0F766E] to-[#115E59]',
    border: 'border-teal-300/70 dark:border-teal-500/30',
    hindiText: 'text-[#0F766E] dark:text-teal-300',
    badgeBg: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/25'
  }
};

export const PictureVocabView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'cards' | 'flashcards' | 'quiz'>('cards');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'unmastered' | 'mastered' | 'starred'>('all');
  const [batchRange, setBatchRange] = useState<string>('1-20');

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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [zoomedWord, setZoomedWord] = useState<PictureVocabWord | null>(null);

  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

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

  const handleCopyWord = (item: PictureVocabWord) => {
    const summary = `${item.word} (${item.partOfSpeech}) ${item.phonetic}\nHindi: ${item.hindiMeaning}\nMeaning: ${item.englishMeaning}\nTrick: ${item.trick}\nExample: ${item.example}`;
    navigator.clipboard.writeText(summary);
    soundManager.playClick();
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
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

  const quizQuestions = useMemo(() => {
    const pool = batchWords.length >= 4 ? batchWords : PICTURE_VOCAB_WORDS;
    return pool.map((target, idx) => {
      const distractors = PICTURE_VOCAB_WORDS.filter(w => w.id !== target.id)
        .slice((idx * 3) % Math.max(1, PICTURE_VOCAB_WORDS.length - 4), (idx * 3) % Math.max(1, PICTURE_VOCAB_WORDS.length - 4) + 3);
      const fallbackDistractors = distractors.length === 3 ? distractors : PICTURE_VOCAB_WORDS.filter(w => w.id !== target.id).slice(0, 3);
      const options = [target.word, ...fallbackDistractors.map(d => d.word)].sort((a, b) =>
        ((a.charCodeAt(0) + a.length + target.sno) % 11) - ((b.charCodeAt(0) + b.length + target.sno) % 11)
      );
      return { target, options };
    });
  }, [batchWords]);

  const currentQuiz = quizQuestions[quizIndex];

  const handleSelectQuizOption = (optionWord: string) => {
    if (selectedQuizAnswer || !currentQuiz) return;
    setSelectedQuizAnswer(optionWord);
    const isCorrect = optionWord === currentQuiz.target.word;
    if (isCorrect) {
      soundManager.playCompleteChime();
      haptics.success();
      setQuizScore(prev => prev + 1);
    } else {
      soundManager.playClick();
    }
  };

  const handleNextQuiz = () => {
    soundManager.playClick();
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      if (quizScore >= Math.ceil(quizQuestions.length * 0.6)) {
        fireCelebration();
      }
    } else {
      setQuizIndex(prev => prev + 1);
      setSelectedQuizAnswer(null);
    }
  };

  const handleResetQuiz = () => {
    soundManager.playClick();
    setQuizIndex(0);
    setSelectedQuizAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const masteredCount = masteredIds.size;
  const totalCount = PICTURE_VOCAB_WORDS.length;
  const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const batchOptions = useMemo(() => {
    const opts: { id: string; label: string }[] = [];
    for (let start = 1; start <= totalCount; start += 20) {
      const end = Math.min(start + 19, totalCount);
      opts.push({ id: `${start}-${end}`, label: `#${start}–${end}` });
    }
    opts.push({ id: 'all', label: `All (${totalCount})` });
    return opts;
  }, [totalCount]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-amber-500/10 dark:from-violet-950/35 dark:via-indigo-950/30 dark:to-[#121424] border border-violet-300/70 dark:border-violet-500/25 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-md shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white warm-cream:text-[#38370D]">
                  Picture Vocabulary Studio
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30">
                  {totalCount} Illustrated Words
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 warm-cream:text-[#655602]">
                Visual memory cards with Hindi meanings, memory tricks, synonyms, antonyms & real examples
              </p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/90 dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => { soundManager.playClick(); setViewMode('cards'); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'cards'
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Visual Cards</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setViewMode('flashcards');
                setFlashcardIndex(0);
                setIsFlashcardFlipped(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'flashcards'
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcards</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setViewMode('quiz');
                handleResetQuiz();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                viewMode === 'quiz'
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Picture Quiz</span>
            </button>
          </div>
        </div>

        {/* Progress Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-violet-200/70 dark:border-white/10">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{masteredCount}/{totalCount} Mastered ({progressPct}%)</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{starredIds.size} Starred</span>
            </span>
          </div>
          <div className="w-full sm:w-48 h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 via-indigo-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Batch Range Pills (Applies to Cards, Flashcards & Quiz) */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
          Set:
        </span>
        {batchOptions.map(b => (
          <button
            key={b.id}
            type="button"
            onClick={() => {
              soundManager.playClick();
              setBatchRange(b.id);
              setFlashcardIndex(0);
              setIsFlashcardFlipped(false);
              setQuizIndex(0);
              setSelectedQuizAnswer(null);
              setQuizScore(0);
              setQuizFinished(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              batchRange === b.id && !searchQuery.trim()
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#0E101B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-indigo-400'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Search & Filter Row (Visible in Cards & Flashcards modes) */}
      {viewMode !== 'quiz' && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setFlashcardIndex(0);
              }}
              placeholder="Search word, Hindi meaning, trick, or synonym..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: `All (${totalCount})` },
              { id: 'unmastered', label: `To Learn (${totalCount - masteredCount})` },
              { id: 'mastered', label: `Mastered (${masteredCount})` },
              { id: 'starred', label: `Starred (${starredIds.size})` }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setFilterMode(tab.id as any);
                  setFlashcardIndex(0);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  filterMode === tab.id
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#0E101B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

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
            {filteredWords.map(item => {
              const accent = ACCENT_STYLES[item.accentColor];
              const isMastered = masteredIds.has(item.id);
              const isStarred = starredIds.has(item.id);
              const isSpeaking = playingWordId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-3xl overflow-hidden bg-white dark:bg-[#0E101B] warm-cream:bg-[#FFFDF8] border-2 ${accent.border} shadow-md hover:shadow-xl transition-all`}
                >
                  {/* Word Banner Header (Matching PDF Visual Style) */}
                  <div className={`px-5 sm:px-7 py-4 bg-gradient-to-r ${accent.headerBg} text-white flex flex-wrap items-center justify-between gap-3`}>
                    <div className="flex items-center gap-3 sm:gap-3.5 flex-wrap min-w-0">
                      <span className="min-w-10 min-h-9 px-2.5 py-1 rounded-xl bg-white text-slate-900 font-black text-sm flex items-center justify-center shadow-sm shrink-0">
                        {item.sno}
                      </span>
                      <h4 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] font-black tracking-tight leading-tight">
                        {item.word}
                      </h4>
                      <span className="text-sm sm:text-base lg:text-lg text-white/90 font-mono">
                        {item.phonetic}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakWord(item.word, item.id)}
                        className={`p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer ${isSpeaking ? 'animate-pulse ring-2 ring-white/50' : ''}`}
                        title="Listen Pronunciation"
                      >
                        <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold">
                        {item.partOfSpeech}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleStarred(item.id)}
                        className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                        title={isStarred ? 'Remove Star' : 'Star Word'}
                      >
                        <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-300 text-amber-300' : 'text-white/85'}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyWord(item)}
                        className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                        title="Copy Word Notes"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4 text-white/85" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMastered(item.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          isMastered
                            ? 'bg-emerald-400 text-slate-950 shadow-xs'
                            : 'bg-white/15 hover:bg-white/25 text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{isMastered ? 'Mastered' : 'Mark Done'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Body: Left Picture Frame + Right Details */}
                  <div className="p-5 sm:p-7 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                    {/* Picture Showcase */}
                    <div className="md:col-span-5 relative group min-w-0">
                      <div
                        onClick={() => { soundManager.playClick(); setZoomedWord(item); }}
                        className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-black/30 p-3 sm:p-4 cursor-zoom-in relative flex items-center justify-center"
                      >
                        <img
                          src={item.imageUrl}
                          alt={`${item.word} visual mnemonic`}
                          loading="lazy"
                          className="block w-full h-64 sm:h-80 lg:h-[23rem] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-3.5 right-3.5 px-2.5 py-1.5 rounded-xl bg-slate-900/80 text-white text-xs font-bold flex items-center gap-1.5 opacity-85 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Zoom</span>
                        </span>
                      </div>
                    </div>

                    {/* Meaning, Trick, Synonyms, Antonyms, Example */}
                    <div className="md:col-span-7 space-y-4 sm:space-y-5 min-w-0">
                      <div>
                        <div className={`text-[clamp(1.375rem,1.1rem+0.9vw,2rem)] font-black leading-snug ${accent.hindiText}`}>
                          {item.hindiMeaning}
                        </div>
                        <p className="text-sm sm:text-base lg:text-lg font-semibold text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                          {item.englishMeaning}
                        </p>
                      </div>

                      {/* Memory Trick Callout */}
                      <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 flex items-start gap-3">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-amber-400 text-amber-300 dark:text-slate-950 text-xs font-black tracking-wider shrink-0 mt-0.5 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5" />
                          TRICK
                        </span>
                        <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-amber-100 leading-relaxed min-w-0">
                          {item.trick}
                        </p>
                      </div>

                      {/* Synonyms & Antonyms */}
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shrink-0">
                            Synonyms
                          </span>
                          {item.synonyms.map(syn => (
                            <span
                              key={syn}
                              className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs sm:text-sm font-bold"
                            >
                              {syn}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-1 rounded-lg bg-rose-700 text-white text-xs font-black uppercase tracking-wider shrink-0">
                            Antonyms
                          </span>
                          {item.antonyms.map(ant => (
                            <span
                              key={ant}
                              className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25 text-xs sm:text-sm font-bold"
                            >
                              {ant}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Example Box */}
                      <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/15 flex items-start gap-2.5">
                        <Quote className="w-4 h-4 text-violet-500 shrink-0 mt-1" />
                        <p className="text-sm sm:text-base italic text-slate-700 dark:text-slate-300 leading-relaxed [text-wrap:pretty] min-w-0">
                          <span className="not-italic font-black text-xs uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-600 text-white mr-2">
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
                className="block w-full h-64 sm:h-80 object-contain mx-auto"
              />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-black text-slate-900 dark:text-white leading-tight">{currentFlashcard.word}</h3>
              <p className="text-sm sm:text-base font-mono text-slate-500 dark:text-slate-400">{currentFlashcard.phonetic}</p>
            </div>

            {isFlashcardFlipped ? (
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3 animate-fade-in text-left">
                <div className="text-xl sm:text-2xl font-black text-violet-700 dark:text-violet-300 text-center">
                  {currentFlashcard.hindiMeaning}
                </div>
                <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 text-center">
                  {currentFlashcard.englishMeaning}
                </p>
                <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-sm sm:text-base font-semibold text-slate-800 dark:text-amber-100 leading-relaxed">
                  <strong>TRICK:</strong> {currentFlashcard.trick}
                </div>
                <p className="text-sm italic text-slate-600 dark:text-slate-300 text-center [text-wrap:pretty]">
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

      {/* MODE 3: VISUAL PICTURE QUIZ */}
      {viewMode === 'quiz' && (
        <div className="max-w-3xl mx-auto">
          {quizFinished ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E101B] border border-violet-300/70 dark:border-violet-500/30 text-center space-y-4 shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Picture Quiz Completed!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                You scored <strong className="text-violet-600 dark:text-violet-400">{quizScore} / {quizQuestions.length}</strong> ({Math.round((quizScore / quizQuestions.length) * 100)}%)
              </p>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-black cursor-pointer shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
            </div>
          ) : currentQuiz && (
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-slate-200 dark:border-white/10 space-y-5 shadow-md">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
                <span className="text-emerald-600 dark:text-emerald-400">Score: {quizScore}</span>
              </div>

              <div className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 p-4 flex items-center justify-center">
                <img
                  src={currentQuiz.target.imageUrl}
                  alt="Guess the vocabulary word"
                  className="block w-full h-64 sm:h-80 object-contain mx-auto"
                />
              </div>

              <div className="text-center space-y-1.5">
                <p className="text-base sm:text-xl font-black text-slate-900 dark:text-white">
                  {currentQuiz.target.hindiMeaning}
                </p>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  {currentQuiz.target.englishMeaning}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQuiz.options.map(optionWord => {
                  const isSelected = selectedQuizAnswer === optionWord;
                  const isCorrect = optionWord === currentQuiz.target.word;
                  let btnClass = 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:border-violet-500';
                  if (selectedQuizAnswer) {
                    if (isCorrect) {
                      btnClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
                    } else if (isSelected) {
                      btnClass = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                    }
                  }

                  return (
                    <button
                      key={optionWord}
                      type="button"
                      disabled={Boolean(selectedQuizAnswer)}
                      onClick={() => handleSelectQuizOption(optionWord)}
                      className={`p-3 rounded-xl border text-sm font-black transition-all cursor-pointer ${btnClass}`}
                    >
                      {optionWord}
                    </button>
                  );
                })}
              </div>

              {selectedQuizAnswer && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-slate-800 dark:text-amber-100">
                    <strong>Trick:</strong> {currentQuiz.target.trick}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-black cursor-pointer shrink-0"
                  >
                    {quizIndex + 1 >= quizQuestions.length ? 'Finish Quiz' : 'Next Word →'}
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
              className="w-full max-h-[70vh] object-contain rounded-2xl bg-slate-50 dark:bg-black/40"
            />
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
