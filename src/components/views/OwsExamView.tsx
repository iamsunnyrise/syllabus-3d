import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Clock,
  History,
  Calendar,
  Trash2,
  Flag,
  Send,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  ClipboardCheck,
  Trophy,
  BookOpen
} from 'lucide-react';
import { VocabItem } from '../../data/highYieldVocabData';
import {
  generateOwsSetExamQuestions,
  OwsExamQuestionFormat,
  OwsExamHistoryEntry,
  loadOwsExamHistory,
  appendOwsExamHistory,
  persistOwsExamHistory,
  formatExamSubmittedDateTime
} from '../../utils/owsExam';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import { fireCelebration } from '../../utils/confettiHelper';

interface OwsExamViewProps {
  setId: string;
  setLabel: string;
  setOws: VocabItem[];
  allOws: VocabItem[];
  onSelectSet?: (targetSetId: string) => void;
  onBackToCards?: () => void;
}

const FORMAT_LABELS: Record<OwsExamQuestionFormat, string> = {
  'one-word': 'One-Word Substitute',
  'context-blank': 'Sentence Blank',
  'word-meaning': 'Word → Meaning'
};

const FORMAT_BADGE_CLASSES: Record<OwsExamQuestionFormat, string> = {
  'one-word': 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25',
  'context-blank': 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  'word-meaning': 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25'
};

export const OwsExamView: React.FC<OwsExamViewProps> = ({
  setId,
  setLabel,
  setOws,
  allOws,
  onSelectSet,
  onBackToCards
}) => {
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizMarkedIds, setQuizMarkedIds] = useState<Set<string>>(() => new Set());
  const [quizVisitedIds, setQuizVisitedIds] = useState<Set<string>>(() => new Set());
  const [quizFinished, setQuizFinished] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'correct'>('all');
  const [showPalette, setShowPalette] = useState(true);
  const [history, setHistory] = useState<OwsExamHistoryEntry[]>(() => loadOwsExamHistory());
  const [showHistory, setShowHistory] = useState(false);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<string | null>(null);
  const hasRecordedRef = useRef(false);

  const questions = useMemo(() => {
    return generateOwsSetExamQuestions(setOws, allOws, {
      setId,
      seed: quizSeed
    });
  }, [setOws, allOws, setId, quizSeed]);

  const totalExamSeconds = Math.max(60, questions.length * 30);
  const [remainingSec, setRemainingSec] = useState(totalExamSeconds);

  const safeIndex = Math.min(quizIndex, Math.max(0, questions.length - 1));
  const currentQ = questions[safeIndex];

  const resetAttemptState = useCallback((reshuffle = false) => {
    soundManager.playClick();
    if (reshuffle) {
      setQuizSeed(s => s + 1);
    }
    hasRecordedRef.current = false;
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizMarkedIds(new Set());
    setQuizVisitedIds(new Set());
    setQuizFinished(false);
    setReviewFilter('all');
    setShowHistory(false);
    setLastSubmittedAt(null);
    setRemainingSec(totalExamSeconds);
  }, [totalExamSeconds]);

  // Reset attempt when user switches OWS Sets
  useEffect(() => {
    hasRecordedRef.current = false;
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizMarkedIds(new Set());
    setQuizVisitedIds(new Set());
    setQuizFinished(false);
    setReviewFilter('all');
    setShowHistory(false);
    setLastSubmittedAt(null);
    setRemainingSec(totalExamSeconds);
  }, [setId, totalExamSeconds]);

  // Track visited questions for CBT palette status
  useEffect(() => {
    if (!quizFinished && !showHistory && currentQ) {
      setQuizVisitedIds(prev => {
        if (prev.has(currentQ.id)) return prev;
        const next = new Set(prev);
        next.add(currentQ.id);
        return next;
      });
    }
  }, [quizFinished, showHistory, currentQ]);

  const examStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const byFormat: Record<OwsExamQuestionFormat, { total: number; correct: number; wrong: number }> = {
      'one-word': { total: 0, correct: 0, wrong: 0 },
      'context-blank': { total: 0, correct: 0, wrong: 0 },
      'word-meaning': { total: 0, correct: 0, wrong: 0 }
    };

    for (const q of questions) {
      byFormat[q.format].total += 1;
      const chosen = quizAnswers[q.id];
      if (chosen === undefined) {
        skipped += 1;
      } else if (chosen === q.correctOptionIndex) {
        correct += 1;
        byFormat[q.format].correct += 1;
      } else {
        wrong += 1;
        byFormat[q.format].wrong += 1;
      }
    }

    const attempted = correct + wrong;
    const marksObtained = Number((correct * 2 - wrong * 0.5).toFixed(2));
    const maxMarks = questions.length * 2;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return { correct, wrong, skipped, attempted, marksObtained, maxMarks, accuracyPct, byFormat };
  }, [questions, quizAnswers]);

  const finalizeAndSaveExam = useCallback((autoSubmitted = false) => {
    if (hasRecordedRef.current || questions.length === 0) {
      setQuizFinished(true);
      return;
    }
    hasRecordedRef.current = true;

    const submittedIso = new Date().toISOString();
    const timeTakenSec = Math.max(0, totalExamSeconds - remainingSec);
    const entry: OwsExamHistoryEntry = {
      id: `ows-exam-${setId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      setId,
      setLabel,
      submittedAt: submittedIso,
      totalQuestions: questions.length,
      correct: examStats.correct,
      wrong: examStats.wrong,
      skipped: examStats.skipped,
      marksObtained: examStats.marksObtained,
      maxMarks: examStats.maxMarks,
      accuracyPct: examStats.accuracyPct,
      timeTakenSec,
      byFormat: {
        'one-word': { ...examStats.byFormat['one-word'] },
        'context-blank': { ...examStats.byFormat['context-blank'] },
        'word-meaning': { ...examStats.byFormat['word-meaning'] }
      },
      autoSubmitted
    };

    setHistory(appendOwsExamHistory(entry));
    setLastSubmittedAt(submittedIso);
    setQuizFinished(true);
    soundManager.playCompleteChime();
    haptics.success();
    if (examStats.correct >= Math.ceil(questions.length * 0.6)) {
      fireCelebration();
    }
  }, [examStats, questions.length, remainingSec, setId, setLabel, totalExamSeconds]);

  // Countdown timer
  useEffect(() => {
    if (quizFinished || showHistory || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setRemainingSec(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizFinished, showHistory, questions.length]);

  // Auto-submit on 00:00
  useEffect(() => {
    if (!quizFinished && remainingSec === 0 && questions.length > 0) {
      finalizeAndSaveExam(true);
    }
  }, [quizFinished, remainingSec, questions.length, finalizeAndSaveExam]);

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIdx: number) => {
    if (quizFinished || !currentQ) return;
    soundManager.playClick();
    haptics.selection();
    setQuizAnswers(prev => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    soundManager.playClick();
    setQuizAnswers(prev => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  };

  const handleToggleMark = (advance: boolean) => {
    if (!currentQ) return;
    soundManager.playClick();
    setQuizMarkedIds(prev => {
      const next = new Set(prev);
      if (advance) next.add(currentQ.id);
      else if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      return next;
    });
    if (advance && safeIndex + 1 < questions.length) {
      setQuizIndex(safeIndex + 1);
    }
  };

  const handleDeleteHistory = (entryId: string) => {
    soundManager.playClick();
    setHistory(prev => {
      const next = prev.filter(item => item.id !== entryId);
      persistOwsExamHistory(next);
      return next;
    });
  };

  const handleClearAllHistory = () => {
    soundManager.playClick();
    persistOwsExamHistory([]);
    setHistory([]);
    setConfirmClearHistory(false);
  };

  if (questions.length === 0) {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-center space-y-2">
        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
          No OWS terms available in {setLabel} to generate an exam.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top CBT Exam Control Strip */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0E101B] border border-blue-500/25 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">
              {setLabel} • SSC CGL OWS Exam
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 text-xs font-bold">
              {questions.length} Questions
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 text-xs font-bold">
              +2.0 / −0.5 SSC Marking
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            SSC CGL mix: One-Word Substitution ({examStats.byFormat['one-word'].total}) • Sentence Blank ({examStats.byFormat['context-blank'].total}) • Word → Meaning ({examStats.byFormat['word-meaning'].total})
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <div
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-mono font-black ${
              remainingSec <= 120 && !quizFinished
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-400 animate-pulse'
                : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatClock(remainingSec)}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              setShowHistory(prev => !prev);
              setConfirmClearHistory(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
              showHistory
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                : 'bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>History ({history.length})</span>
          </button>

          <button
            type="button"
            onClick={() => resetAttemptState(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer transition-colors"
            title="Shuffle fresh SSC CGL question formats and distractors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Paper</span>
          </button>

          {!quizFinished && (
            <button
              type="button"
              onClick={() => finalizeAndSaveExam(false)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Exam</span>
            </button>
          )}
        </div>
      </div>

      {/* Saved OWS Exam Result History Panel */}
      {showHistory && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-blue-400/40 dark:border-blue-500/30 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  OWS Exam Result History ({history.length})
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Every submitted OWS test is saved automatically with date, time, score &amp; accuracy.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {history.length > 0 && (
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
                onClick={() => setShowHistory(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
              >
                {quizFinished ? 'Back to Result' : 'Resume Exam'}
              </button>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No OWS exam results saved yet</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Submit any set exam to record your score, accuracy, date &amp; time here.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[28rem] overflow-y-auto pr-1">
              {history.map(entry => (
                <div
                  key={entry.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-black">
                        {entry.setLabel}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        <span>{formatExamSubmittedDateTime(entry.submittedAt)}</span>
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        • Time: <strong className="text-slate-700 dark:text-slate-200">{formatClock(entry.timeTakenSec)}</strong>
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
                      <span className="font-bold text-rose-600 dark:text-rose-400">Wrong: {entry.wrong}</span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="font-bold text-slate-500 dark:text-slate-400">Skipped: {entry.skipped}</span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        OWS {entry.byFormat['one-word'].correct}/{entry.byFormat['one-word'].total} • Blank {entry.byFormat['context-blank'].correct}/{entry.byFormat['context-blank'].total} • Def {entry.byFormat['word-meaning'].correct}/{entry.byFormat['word-meaning'].total}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                    <div className="px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-right">
                      <div className="text-sm sm:text-base font-black text-blue-700 dark:text-blue-300">
                        {entry.marksObtained} / {entry.maxMarks}
                      </div>
                      <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        Accuracy: {entry.accuracyPct}%
                      </div>
                    </div>

                    {onSelectSet && (
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          onSelectSet(entry.setId);
                          setShowHistory(false);
                        }}
                        className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Practice Set
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDeleteHistory(entry.id)}
                      className="p-2 rounded-xl bg-white dark:bg-white/10 hover:bg-rose-500/15 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 border border-slate-200 dark:border-white/10 cursor-pointer"
                      aria-label="Delete saved OWS exam result"
                      title="Delete saved result"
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
          {/* Result Scorecard */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-blue-400/50 dark:border-blue-500/30 shadow-lg space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                  <Trophy className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    OWS Exam Result — {setLabel}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2 flex-wrap">
                    <span>
                      Time taken: <strong>{formatClock(Math.max(0, totalExamSeconds - remainingSec))}</strong> • SSC Marking (+2 Correct / −0.5 Wrong)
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

              <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center shrink-0 shadow-md">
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
              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/25">
                <div className="text-xs font-bold text-blue-700 dark:text-blue-300">Accuracy</div>
                <div className="text-2xl font-black text-blue-600 dark:text-blue-400">{examStats.accuracyPct}%</div>
              </div>
            </div>

            {/* Format-wise Performance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {([
                { key: 'one-word', label: 'One-Word Substitution', color: 'text-blue-600 dark:text-blue-400' },
                { key: 'context-blank', label: 'Sentence Blank Context', color: 'text-indigo-600 dark:text-indigo-400' },
                { key: 'word-meaning', label: 'Word → Meaning', color: 'text-amber-600 dark:text-amber-400' }
              ] as const).map(sec => {
                const stat = examStats.byFormat[sec.key];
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
                onClick={() => resetAttemptState(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Same Paper</span>
              </button>
              <button
                type="button"
                onClick={() => resetAttemptState(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Reshuffle Fresh Paper</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setShowHistory(prev => !prev);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-800 dark:text-white text-xs sm:text-sm font-black cursor-pointer"
              >
                <History className="w-4 h-4" />
                <span>{showHistory ? 'Hide Result History' : `View Result History (${history.length})`}</span>
              </button>
              {onBackToCards && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    onBackToCards();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Study Flashcards</span>
                </button>
              )}
            </div>
          </div>

          {/* Solution Review Filter */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Detailed Solution Review
            </h4>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', label: `All (${questions.length})` },
                { id: 'wrong', label: `Wrong (${examStats.wrong})` },
                { id: 'skipped', label: `Skipped (${examStats.skipped})` },
                { id: 'correct', label: `Correct (${examStats.correct})` }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setReviewFilter(tab.id as any);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                    reviewFilter === tab.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-[#0E101B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Solution Review List */}
          <div className="space-y-4">
            {questions
              .filter(q => {
                const chosen = quizAnswers[q.id];
                if (reviewFilter === 'wrong') return chosen !== undefined && chosen !== q.correctOptionIndex;
                if (reviewFilter === 'skipped') return chosen === undefined;
                if (reviewFilter === 'correct') return chosen === q.correctOptionIndex;
                return true;
              })
              .map(q => {
                const chosen = quizAnswers[q.id];
                const isCorrect = chosen === q.correctOptionIndex;
                const isSkipped = chosen === undefined;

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
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${FORMAT_BADGE_CLASSES[q.format]}`}>
                          {FORMAT_LABELS[q.format]}
                        </span>
                      </div>
                      <div>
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
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{q.directive}</p>
                      {q.format === 'context-blank' ? (
                        <div className="space-y-1.5">
                          <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                            {q.sentenceBefore}
                            <span className="inline-block px-2 py-0.5 mx-0.5 rounded bg-blue-500/15 text-blue-700 dark:text-blue-200 font-black border border-blue-500/30">
                              ______
                            </span>
                            {q.sentenceAfter}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                            Group of words: {q.promptMeaning}
                          </p>
                        </div>
                      ) : (
                        <p className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                          {q.promptWord || q.promptMeaning}
                        </p>
                      )}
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
                      <p><strong>One Word &amp; Hindi:</strong> {q.sourceItem.word} ({q.sourceItem.partOfSpeech}) — <span className="font-bold">{q.sourceItem.hindi}</span></p>
                      <p><strong>Meaning:</strong> {q.sourceItem.meaning}</p>
                      <p className="italic text-slate-600 dark:text-amber-200/80"><strong>Example:</strong> &ldquo;{q.sourceItem.example}&rdquo;</p>
                      <p><strong>Synonyms:</strong> {q.sourceItem.synonyms.join(', ')}</p>
                      <p><strong>Trick / Origin:</strong> {q.sourceItem.mnemonic}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      ) : currentQ && (
        <div
          className={
            showPalette
              ? 'grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17.5rem] xl:grid-cols-[minmax(0,1fr)_18.5rem] gap-5 items-start'
              : 'grid grid-cols-1 gap-5 items-start'
          }
        >
          {/* Left Panel: Wide OWS Exam Question */}
          <div className="w-full p-6 sm:p-8 lg:p-9 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-slate-200 dark:border-white/10 shadow-md space-y-6 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-black">
                  Question {currentQ.qNo} / {questions.length}
                </span>
                <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider border ${FORMAT_BADGE_CLASSES[currentQ.format]}`}>
                  {FORMAT_LABELS[currentQ.format]}
                </span>
                {currentQ.promptSub && (
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-bold">
                    {currentQ.promptSub}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setShowPalette(p => !p);
                  }}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-blue-400 cursor-pointer transition-all"
                  title={showPalette ? 'Hide Question Palette for full width' : 'Show Question Palette'}
                >
                  {showPalette ? <Maximize2 className="w-3.5 h-3.5" /> : <ClipboardCheck className="w-3.5 h-3.5" />}
                  <span>{showPalette ? 'Full Width' : 'Show Palette'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleMark(false)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                    quizMarkedIds.has(currentQ.id)
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-purple-400'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{quizMarkedIds.has(currentQ.id) ? 'Marked' : 'Mark Review'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                {currentQ.directive}
              </p>
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3">
                {currentQ.format === 'context-blank' ? (
                  <>
                    <p className="text-[clamp(1.0625rem,0.95rem+0.55vw,1.375rem)] font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {currentQ.sentenceBefore}
                      <span className="inline-block px-3 py-0.5 mx-1 rounded-lg bg-blue-500/15 text-blue-700 dark:text-blue-200 font-black border border-blue-500/35">
                        ________
                      </span>
                      {currentQ.sentenceAfter}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-xl px-3.5 py-2">
                      Clue: {currentQ.promptMeaning}
                    </p>
                  </>
                ) : currentQ.format === 'word-meaning' ? (
                  <h4 className="text-[clamp(1.5rem,1.2rem+0.9vw,2.125rem)] font-black text-slate-900 dark:text-white leading-snug">
                    {currentQ.promptWord}
                  </h4>
                ) : (
                  <p className="text-[clamp(1.125rem,0.98rem+0.6vw,1.5rem)] font-bold text-slate-900 dark:text-white leading-relaxed">
                    {currentQ.promptMeaning}
                  </p>
                )}
              </div>
            </div>

            {/* A-D Exam Options */}
            <div className="space-y-2.5" role="radiogroup" aria-label={`Options for question ${currentQ.qNo}`}>
              {currentQ.options.map((optText, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = quizAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={optText}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[3.25rem] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/10 border-blue-500 text-blue-950 dark:text-white shadow-xs'
                        : 'bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    <span
                      className={`min-w-8 min-h-8 px-2 py-1 rounded-lg font-black text-xs sm:text-sm flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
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

            {/* CBT Action Footer */}
            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  disabled={safeIndex <= 0}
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
                  disabled={quizAnswers[currentQ.id] === undefined}
                  onClick={handleClearResponse}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => handleToggleMark(true)}
                  className="px-3.5 py-2 rounded-xl bg-purple-600/15 hover:bg-purple-600/25 text-purple-700 dark:text-purple-300 border border-purple-500/30 text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Mark &amp; Next
                </button>

                {safeIndex + 1 >= questions.length ? (
                  <button
                    type="button"
                    onClick={() => finalizeAndSaveExam(false)}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Finish &amp; Submit</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setQuizIndex(i => Math.min(questions.length - 1, i + 1));
                    }}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm"
                  >
                    <span>Save &amp; Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel: Compact Question Palette */}
          {showPalette && (
            <div className="w-full p-4 rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 shadow-sm space-y-3.5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-slate-900 dark:text-white">Question Palette</h4>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {examStats.attempted}/{questions.length} Answered
                </span>
              </div>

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
                  <span>Skipped ({Math.max(0, quizVisitedIds.size - questions.filter(q => quizVisitedIds.has(q.id) && quizAnswers[q.id] !== undefined).length)})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-200 dark:bg-white/15 shrink-0" />
                  <span>Not Visited ({Math.max(0, questions.length - quizVisitedIds.size)})</span>
                </div>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-80 overflow-y-auto p-0.5">
                {questions.map((q, idx) => {
                  const isCurrent = idx === safeIndex;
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
                        isCurrent ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-[#0E101B]' : ''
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
                onClick={() => finalizeAndSaveExam(false)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Exam ({examStats.attempted}/{questions.length})</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
