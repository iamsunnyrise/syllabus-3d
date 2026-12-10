import React, { useState, useEffect, useMemo, useRef, useCallback, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { Topic, TopicStatus, DifficultyLevel, TopicPdfAttachment, TopicHtmlNoteAttachment, TopicNoteItem } from '../../types/syllabus';
import { useSyllabus } from '../../context/SyllabusContext';
import {
  X,
  Clock,
  Target,
  BookOpen,
  FileText,
  ShieldAlert,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  Plus,
  Edit3,
  Check,
  ListPlus,
  Sparkles,
  Circle,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Printer,
  RotateCw,
  BrainCircuit,
  Calendar,
  Expand,
  Shrink
} from 'lucide-react';
import { getTodayDateString, formatDateReadable } from '../../utils/dateUtils';
import { calculateAdaptiveIntervals } from '../../utils/spacedRepetition';
import { StatusBadge } from '../common/StatusBadge';
import { ViewErrorBoundary } from '../common/ViewErrorBoundary';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';

// Youtube Icon SVG defined locally so TopicLecturesSection can be fully code-split
const YoutubeIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

// Code-Split Heavy Tab Workspaces for Instant 0ms Drawer Open
const ProfessionalNotesEditor = lazy(() =>
  import('../common/ProfessionalNotesEditor').then(m => ({ default: m.ProfessionalNotesEditor }))
);
const AdvancedMistakeJournal = lazy(() =>
  import('../mistakes/AdvancedMistakeJournal').then(m => ({ default: m.AdvancedMistakeJournal }))
);
const TopicPdfAttachmentsSection = lazy(() =>
  import('../common/TopicPdfAttachmentsSection').then(m => ({ default: m.TopicPdfAttachmentsSection }))
);
const TopicLecturesSection = lazy(() =>
  import('../common/TopicLecturesSection').then(m => ({ default: m.TopicLecturesSection }))
);
const TopicAudioMemosSection = lazy(() =>
  import('../common/TopicAudioMemosSection').then(m => ({ default: m.TopicAudioMemosSection }))
);
const TopicPhotoNotesSection = lazy(() =>
  import('../common/TopicPhotoNotesSection').then(m => ({ default: m.TopicPhotoNotesSection }))
);
const TopicHtmlNotesSection = lazy(() =>
  import('../common/TopicHtmlNotesSection').then(m => ({ default: m.TopicHtmlNotesSection }))
);
const SplitScreenPdfStudyModal = lazy(() =>
  import('../common/SplitScreenPdfStudyModal').then(m => ({ default: m.SplitScreenPdfStudyModal }))
);
const SplitScreenLectureStudyModal = lazy(() =>
  import('../common/SplitScreenLectureStudyModal').then(m => ({ default: m.SplitScreenLectureStudyModal }))
);

// High-speed visual skeleton fallback while heavy tabs load
const DrawerTabSkeleton: React.FC<{ label?: string }> = ({ label = 'Loading section...' }) => (
  <div className="p-6 space-y-4 animate-pulse">
    <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-[#272730]">
      <div className="h-5 bg-gray-200 dark:bg-zinc-800 rounded-lg w-40" />
      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-20" />
    </div>
    <div className="h-28 bg-gray-100 dark:bg-[#1E1E24] rounded-2xl border border-gray-200/60 dark:border-zinc-800 flex items-center justify-center text-xs font-semibold text-gray-500 dark:text-gray-400">
      {label}
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded-lg w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded-lg w-1/2" />
    </div>
  </div>
);

const EMPTY_PDF_ATTACHMENTS: TopicPdfAttachment[] = [];
const EMPTY_HTML_NOTES: TopicHtmlNoteAttachment[] = [];

interface TopicDetailDrawerProps {
  topic: Topic | null;
  subjectName?: string;
  chapterName?: string;
  onClose: () => void;
}

export const TopicDetailDrawer: React.FC<TopicDetailDrawerProps> = ({
  topic,
  subjectName,
  chapterName,
  onClose
}) => {
  const {
    exams,
    updateTopicStatus,
    updateTopicNotes,
    logStudySession,
    editTopic,
    deleteTopic,
    addSubtopic,
    addMultipleSubtopics,
    deleteSubtopic,
    updateTopicMetrics,
    addTopicPdfAttachment,
    deleteTopicPdfAttachment,
    addTopicLecture,
    deleteTopicLecture,
    addLectureTimestamp,
    deleteLectureTimestamp,
    addTopicAudioMemo,
    deleteTopicAudioMemo,
    addTopicImageAttachment,
    deleteTopicImageAttachment,
    updateTopicImageTitle,
    addTopicHtmlNote,
    deleteTopicHtmlNote,
    updateTopicHtmlNoteTitle,
    currentExam,
    revisions,
    resyncAllRevisions
  } = useSyllabus();

  // Find live reactive topic from SyllabusContext exams state
  const liveTopic = useMemo(() => {
    if (!topic) return null;
    for (const exam of exams) {
      for (const subj of exam.subjects) {
        for (const chap of subj.chapters) {
          const found = chap.topics.find(t => t.id === topic.id);
          if (found) return found;
        }
      }
    }
    return topic;
  }, [exams, topic]);

  // Reactive Spaced Repetition metadata for this topic
  const topicRevisions = useMemo(() => {
    if (!liveTopic) return [];
    return revisions.filter(r => r.topicId === liveTopic.id);
  }, [revisions, liveTopic?.id]);

  const activeRevisionCard = useMemo(() => {
    return topicRevisions.find(r => !r.completedDate) || topicRevisions[topicRevisions.length - 1] || null;
  }, [topicRevisions]);

  const todayStr = getTodayDateString();

  const adaptiveIntervals = useMemo(() => {
    if (!liveTopic) return [1, 3, 7, 21];
    return calculateAdaptiveIntervals(
      liveTopic.difficulty || 'Medium',
      liveTopic.accuracy,
      liveTopic.isWeak || liveTopic.status === 'weak'
    );
  }, [liveTopic?.difficulty, liveTopic?.accuracy, liveTopic?.isWeak, liveTopic?.status]);

  const [notes, setNotes] = useState<string>(() => {
    const tid = topic?.id || liveTopic?.id;
    const tname = topic?.name || liveTopic?.name;
    if (typeof window !== 'undefined') {
      try {
        if (tid) {
          const atomic = localStorage.getItem(`syllabus3d_topic_notes_${tid}`);
          if (atomic) {
            const parsed = JSON.parse(atomic);
            if (parsed && typeof parsed.notes === 'string' && parsed.notes.trim()) {
              return parsed.notes;
            }
          }
        }
        if (tname) {
          const backup = localStorage.getItem(`syllabus3d_editor_backup_${tname}`);
          if (backup) {
            const parsed = JSON.parse(backup);
            if (parsed && typeof parsed.notes === 'string' && parsed.notes.trim()) {
              return parsed.notes;
            }
          }
        }
      } catch (e) {}
    }
    return liveTopic?.notes || topic?.notes || '';
  });

  const [resolvedNoteItems, setResolvedNoteItems] = useState<TopicNoteItem[]>(() => {
    const tid = topic?.id || liveTopic?.id;
    const tname = topic?.name || liveTopic?.name;
    let candidateItems: TopicNoteItem[] = [];

    if (typeof window !== 'undefined') {
      try {
        if (tid) {
          const atomic = localStorage.getItem(`syllabus3d_topic_notes_${tid}`);
          if (atomic) {
            const parsed = JSON.parse(atomic);
            if (Array.isArray(parsed?.noteItems) && parsed.noteItems.some((i: any) => i.content && i.content.trim())) {
              candidateItems = parsed.noteItems;
            }
          }
        }
        if (candidateItems.length === 0 && tname) {
          const backup = localStorage.getItem(`syllabus3d_editor_backup_${tname}`);
          if (backup) {
            const parsed = JSON.parse(backup);
            if (Array.isArray(parsed?.noteItems) && parsed.noteItems.some((i: any) => i.content && i.content.trim())) {
              candidateItems = parsed.noteItems;
            }
          }
        }
      } catch (e) {}
    }

    if (candidateItems.length === 0) {
      if (Array.isArray(liveTopic?.noteItems) && liveTopic.noteItems.some(i => i.content && i.content.trim())) {
        candidateItems = liveTopic.noteItems;
      } else if (Array.isArray(topic?.noteItems) && topic.noteItems.some(i => i.content && i.content.trim())) {
        candidateItems = topic.noteItems;
      }
    }

    // 🛡️ Consistency safeguard: if notes has text but candidateItems is empty, generate structured item
    const baseNotes = (typeof notes === 'string' && notes.trim()) ? notes : (liveTopic?.notes || topic?.notes || '');
    if (candidateItems.length === 0 && baseNotes.trim()) {
      return [{
        id: 'note_1',
        title: 'Main Notes',
        content: baseNotes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }];
    }

    return candidateItems;
  });
  const [accuracyInput, setAccuracyInput] = useState<number>(0);
  const [studyMinutesInput, setStudyMinutesInput] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'lectures' | 'mistakes'>('overview');

  // Subtopics Mode state (Single vs Bulk Multi-Subtopic)
  const [subtopicMode, setSubtopicMode] = useState<'single' | 'bulk'>('single');
  const [bulkSubtopicsInput, setBulkSubtopicsInput] = useState('');

  // Edit Mode state
  const [isEditing, setIsEditing] = useState(false);
  // Full-Screen Workspace mode (Defaults to true per user request)
  const [isFullScreen, setIsFullScreen] = useState<boolean>(true);
  const [editName, setEditName] = useState('');
  const [editDifficulty, setEditDifficulty] = useState<DifficultyLevel>('Medium');
  const [editWeightage, setEditWeightage] = useState<number | undefined>(undefined);
  const [newSubtopicInput, setNewSubtopicInput] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [accuracySavedNotice, setAccuracySavedNotice] = useState(false);
  const [timeSavedNotice, setTimeSavedNotice] = useState(false);
  const [editSavedNotice, setEditSavedNotice] = useState(false);

  // Cleanup ref for notice timeouts to prevent memory leaks on unmount
  const noticeTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => { noticeTimersRef.current.forEach(clearTimeout); }, []);
  const scheduleNotice = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    noticeTimersRef.current = [...noticeTimersRef.current.filter(t => t !== id), id];
  };

  // In-App Split-Screen PDF Study Mode state
  const [isSplitPdfOpen, setIsSplitPdfOpen] = useState(false);
  const [splitPdfAttachmentId, setSplitPdfAttachmentId] = useState<string | undefined>(undefined);

  // In-App Split-Screen Lecture Timestamp Sync state
  const [isSplitLectureOpen, setIsSplitLectureOpen] = useState(false);
  const [splitLectureId, setSplitLectureId] = useState<string | undefined>(undefined);
  const [splitLectureSeekSeconds, setSplitLectureSeekSeconds] = useState<number>(0);

  // Live Drawer Stopwatch
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Synchronize state with live topic
  useEffect(() => {
    if (liveTopic) {
      let resolvedNotes = liveTopic.notes || '';
      let resolvedItems = Array.isArray(liveTopic.noteItems) ? liveTopic.noteItems : [];

      if (liveTopic.id && typeof window !== 'undefined') {
        try {
          const atomic = localStorage.getItem(`syllabus3d_topic_notes_${liveTopic.id}`);
          if (atomic) {
            const parsed = JSON.parse(atomic);
            if (parsed && typeof parsed.notes === 'string' && parsed.notes.trim()) {
              if (!resolvedNotes || parsed.notes.length >= resolvedNotes.length) {
                resolvedNotes = parsed.notes;
              }
            }
            if (Array.isArray(parsed?.noteItems) && parsed.noteItems.some((i: any) => i.content && i.content.trim())) {
              resolvedItems = parsed.noteItems;
            }
          }
        } catch (e) {}
      }

      if (liveTopic.name && typeof window !== 'undefined') {
        try {
          const backup = localStorage.getItem(`syllabus3d_editor_backup_${liveTopic.name}`);
          if (backup) {
            const parsedBackup = JSON.parse(backup);
            if (typeof parsedBackup?.notes === 'string' && parsedBackup.notes.trim().length > resolvedNotes.length) {
              resolvedNotes = parsedBackup.notes;
            }
            if (Array.isArray(parsedBackup?.noteItems) && parsedBackup.noteItems.some((i: any) => i.content && i.content.trim())) {
              const bkpLen = parsedBackup.noteItems.reduce((acc: number, it: any) => acc + (it.content?.length || 0), 0);
              const curLen = resolvedItems.reduce((acc, it) => acc + (it.content?.length || 0), 0);
              if (bkpLen > curLen) {
                resolvedItems = parsedBackup.noteItems;
              }
            }
          }
        } catch (e) {}
      }

      // 🛡️ Consistency safeguard: if notes has text but resolvedItems has empty content, construct structured item
      if (resolvedNotes.trim().length > 0 && (!resolvedItems.length || resolvedItems.every(i => !i.content || !i.content.trim()))) {
        resolvedItems = [{
          id: 'note_1',
          title: 'Main Notes',
          content: resolvedNotes,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }];
      }

      setNotes(resolvedNotes);
      setResolvedNoteItems(resolvedItems);
      setAccuracyInput(liveTopic.accuracy !== undefined ? liveTopic.accuracy : 0);
      setStudyMinutesInput(liveTopic.studyTimeMinutes || 0);
      setEditName(liveTopic.name);
      setEditDifficulty(liveTopic.difficulty || 'Medium');
      setEditWeightage(liveTopic.weightage !== undefined ? liveTopic.weightage : undefined);
    }
  }, [
    liveTopic?.id,
    liveTopic?.name,
    liveTopic?.difficulty,
    liveTopic?.weightage,
    liveTopic?.accuracy,
    liveTopic?.studyTimeMinutes,
    liveTopic?.notes,
    liveTopic?.noteItems
  ]);

  // Reset stopwatch & edit mode when topic changes
  useEffect(() => {
    setTimerSeconds(0);
    setIsTimerRunning(false);
    setIsEditing(false);
    setShowDeleteConfirm(false);
  }, [topic?.id]);

  // Mark body for isolated print mode when Topic Drawer is open
  useEffect(() => {
    document.body.classList.add('has-topic-drawer-open');
    return () => {
      document.body.classList.remove('has-topic-drawer-open');
    };
  }, []);

  // Mobile Swipe-Down to Dismiss Touch Gesture State
  const touchStartY = useRef<number | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY.current;
    if (diff > 0) {
      setDragOffsetY(diff);
    }
  };

  const handleTouchEnd = () => {
    if (dragOffsetY > 85) {
      soundManager.playClick();
      haptics.light();
      onClose();
    }
    setDragOffsetY(0);
    touchStartY.current = null;
  };

  // ─────────────────────────────────────────────────────────────
  // Mobile Horizontal Swipe Navigation between Drawer Tabs
  // (e.g. Overview & Metrics ⇄ Lectures ⇄ Notes & PDF ⇄ Mistakes)
  // ─────────────────────────────────────────────────────────────
  const DRAWER_TABS: Array<'overview' | 'lectures' | 'notes' | 'mistakes'> = useMemo(
    () => ['overview', 'lectures', 'notes', 'mistakes'],
    []
  );

  const [slideDirection, setSlideDirection] = useState<'forward' | 'backward'>('forward');

  const switchTab = useCallback((targetTab: 'overview' | 'lectures' | 'notes' | 'mistakes') => {
    if (targetTab === activeTab) return;
    const currentIdx = DRAWER_TABS.indexOf(activeTab);
    const targetIdx = DRAWER_TABS.indexOf(targetTab);
    setSlideDirection(targetIdx > currentIdx ? 'forward' : 'backward');
    soundManager.playClick();
    haptics.selection();
    setActiveTab(targetTab);
  }, [activeTab, DRAWER_TABS]);

  const tabBarRef = useRef<HTMLDivElement>(null);

  // Auto-scroll the tab bar horizontally so the active tab stays centered in view
  useEffect(() => {
    if (tabBarRef.current) {
      const activeBtn = tabBarRef.current.querySelector<HTMLElement>(`[data-tab-id="${activeTab}"]`);
      if (activeBtn) {
        const container = tabBarRef.current;
        const left = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
        container.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  // ⌨️ Power User Keyboard Shortcuts for Topic Detail Drawer
  useEffect(() => {
    const handleDrawerKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isTyping = Boolean(
        activeEl && (
          activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.tagName === 'SELECT' ||
          activeEl.getAttribute('contenteditable') === 'true'
        )
      );

      // Ctrl + S / Cmd + S: Instant Quick Save
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        soundManager.playCompleteChime();
        haptics.success();
        if (liveTopic) {
          handleSaveNotes(notes, resolvedNoteItems);
          setEditSavedNotice(true);
          scheduleNotice(() => setEditSavedNotice(false), 2200);
        }
        return;
      }

      // If user is currently typing in an input or textarea, don't hijack single keys
      if (isTyping) return;

      if (e.key === '1') {
        e.preventDefault();
        switchTab('overview');
      } else if (e.key === '2') {
        e.preventDefault();
        switchTab('lectures');
      } else if (e.key === '3') {
        e.preventDefault();
        switchTab('notes');
      } else if (e.key === '4') {
        e.preventDefault();
        switchTab('mistakes');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const currentIdx = DRAWER_TABS.indexOf(activeTab);
        if (currentIdx > 0) {
          switchTab(DRAWER_TABS[currentIdx - 1]);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const currentIdx = DRAWER_TABS.indexOf(activeTab);
        if (currentIdx < DRAWER_TABS.length - 1) {
          switchTab(DRAWER_TABS[currentIdx + 1]);
        }
      }
    };

    window.addEventListener('keydown', handleDrawerKeyDown);
    return () => window.removeEventListener('keydown', handleDrawerKeyDown);
  }, [activeTab, DRAWER_TABS, liveTopic, notes, resolvedNoteItems, switchTab, updateTopicNotes]);

  if (!liveTopic) return null;

  // Accuracy updater
  const handleSaveAccuracy = (newAcc: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(newAcc)));
    setAccuracyInput(clamped);
    if (updateTopicMetrics) {
      updateTopicMetrics(liveTopic.id, { accuracy: clamped });
    } else {
      editTopic(liveTopic.id, { accuracy: clamped });
    }
    soundManager.playCompleteChime();
    setAccuracySavedNotice(true);
    scheduleNotice(() => setAccuracySavedNotice(false), 2000);
  };

  // Study Time Adders (+15m, +30m, etc.)
  const handleAddStudyMinutes = (minsToAdd: number) => {
    const newTotal = (liveTopic.studyTimeMinutes || 0) + minsToAdd;
    setStudyMinutesInput(newTotal);
    if (updateTopicMetrics) {
      updateTopicMetrics(liveTopic.id, { addMinutes: minsToAdd });
    } else {
      logStudySession(minsToAdd, liveTopic.id);
    }
    soundManager.playCompleteChime();
    setTimeSavedNotice(true);
    scheduleNotice(() => setTimeSavedNotice(false), 2000);
  };

  // Stop active Drawer stopwatch & log
  const handleStopAndLogStopwatch = () => {
    if (timerSeconds >= 5) {
      const minutes = Math.max(1, Math.round(timerSeconds / 60));
      handleAddStudyMinutes(minutes);
    }
    setIsTimerRunning(false);
    setTimerSeconds(0);
  };

  const handleSaveNotes = (newNotes: string, noteItems?: TopicNoteItem[]) => {
    setNotes(newNotes);
    let nextNoteItems: TopicNoteItem[] | undefined = noteItems;
    if (noteItems && noteItems.length > 0) {
      setResolvedNoteItems(noteItems);
    } else if (resolvedNoteItems.length > 0) {
      const nowIso = new Date().toISOString();
      const primaryIdx = resolvedNoteItems.findIndex(n => n.id === 'note_1');
      const targetIdx = primaryIdx >= 0 ? primaryIdx : 0;
      nextNoteItems = resolvedNoteItems.map((item, idx) =>
        idx === targetIdx ? { ...item, content: newNotes, updatedAt: nowIso } : item
      );
      setResolvedNoteItems(nextNoteItems);
    }
    if (liveTopic?.id && typeof window !== 'undefined') {
      try {
        const payload = {
          topicId: liveTopic.id,
          topicName: liveTopic.name,
          notes: newNotes,
          noteItems: nextNoteItems || [],
          savedAt: new Date().toISOString()
        };
        localStorage.setItem(`syllabus3d_topic_notes_${liveTopic.id}`, JSON.stringify(payload));
        if (liveTopic.name) {
          localStorage.setItem(`syllabus3d_editor_backup_${liveTopic.name}`, JSON.stringify(payload));
        }
      } catch (e) {}
    }
    updateTopicNotes(liveTopic.id, newNotes, nextNoteItems);
  };

  const handleSaveTopicDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;

    editTopic(liveTopic.id, {
      name: editName.trim(),
      difficulty: editDifficulty,
      weightage: editWeightage !== undefined && !isNaN(Number(editWeightage)) && Number(editWeightage) >= 0 ? Math.min(100, Math.max(0, Number(editWeightage))) : undefined
    });

    soundManager.playCompleteChime();
    setEditSavedNotice(true);
    scheduleNotice(() => setEditSavedNotice(false), 2500);
    setIsEditing(false);
  };

  // Computed parsed bulk subtopics from multi-line text input
  const parsedBulkSubtopics = useMemo(() => {
    return bulkSubtopicsInput
      .split(/[\n,]/)
      .map(line => line.trim().replace(/^[•*]\s*/, '').trim())
      .filter(line => line.length > 0);
  }, [bulkSubtopicsInput]);

  const handleAddBulkSubtopics = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (parsedBulkSubtopics.length === 0) return;
    
    if (addMultipleSubtopics) {
      addMultipleSubtopics(liveTopic.id, parsedBulkSubtopics);
    } else {
      parsedBulkSubtopics.forEach(st => addSubtopic(liveTopic.id, st));
    }

    setBulkSubtopicsInput('');
    soundManager.playCompleteChime();
  };

  const handleAddSubtopicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtopicInput.trim()) return;

    // If user enters multiple comma/newline separated subtopics in the single box
    if (newSubtopicInput.includes(',') || newSubtopicInput.includes('\n')) {
      const parts = newSubtopicInput
        .split(/[\n,]/)
        .map(s => s.trim().replace(/^[•*]\s*/, '').trim())
        .filter(Boolean);
      if (parts.length > 0) {
        if (addMultipleSubtopics) {
          addMultipleSubtopics(liveTopic.id, parts);
        } else {
          parts.forEach(p => addSubtopic(liveTopic.id, p));
        }
        setNewSubtopicInput('');
        soundManager.playCompleteChime();
        return;
      }
    }

    addSubtopic(liveTopic.id, newSubtopicInput.trim());
    setNewSubtopicInput('');
    soundManager.playClick();
  };

  const handleDelete = () => {
    deleteTopic(liveTopic.id);
    onClose();
    soundManager.playClick();
  };

  const mistakesCount = liveTopic.mistakes ? liveTopic.mistakes.length : 0;
  const activeMistakesCount = liveTopic.mistakes ? liveTopic.mistakes.filter(m => !m.resolved).length : 0;
  const pdfCount = liveTopic.pdfAttachments ? liveTopic.pdfAttachments.length : 0;
  const audioCount = liveTopic.audioMemos ? liveTopic.audioMemos.length : 0;
  const lecturesCount = liveTopic.lectures ? liveTopic.lectures.length : 0;
  const imagesCount = liveTopic.images ? liveTopic.images.length : 0;

  // Format Stopwatch Display
  const formatStopwatch = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return createPortal(
    <div className={`fixed inset-0 z-[120] overflow-hidden flex topic-drawer-portal ${
      isFullScreen ? 'justify-center items-center' : 'justify-end'
    }`}>
      {/* Explicit Dark Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in pointer-events-auto transition-opacity topic-drawer-backdrop no-print"
        onClick={onClose}
      />

      <div className={`relative z-10 w-full h-full flex pointer-events-auto transition-all duration-300 ${
        isFullScreen ? 'max-w-full p-0' : activeTab === 'notes' ? 'max-w-5xl sm:pl-4 justify-end' : 'max-w-2xl sm:pl-10 justify-end'
      }`}>
        <div
          onClick={e => e.stopPropagation()}
          onMouseDown={e => e.stopPropagation()}
          style={{
            transform: !isFullScreen && dragOffsetY > 0 ? `translateY(${dragOffsetY}px)` : undefined,
            transition: dragOffsetY === 0 ? 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none'
          }}
          className={`w-full h-full bg-white dark:bg-[#0B0B0D] shadow-2xl flex flex-col justify-between transition-colors topic-drawer-container ${
            isFullScreen
              ? 'rounded-none border-none'
              : 'border-l border-[#E2E8F0] dark:border-[#272730] rounded-t-2xl sm:rounded-t-none'
          }`}
        >
          
          {/* Mobile Pull-Down Drag Handle with Safe-Area Notch Clearance */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="sm:hidden pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-1 flex items-center justify-center cursor-grab active:cursor-grabbing bg-white dark:bg-[#18181D] select-none no-print"
          >
            <div className="w-12 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569] active:scale-95 transition-transform" />
          </div>

          {/* Print-Only Desk Revision Cheatsheet Header */}
          <div className="hidden print:block p-6 pb-4 border-b-2 border-black">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-700 block">
                  {subjectName || 'Subject'} › {chapterName || 'Chapter'}
                </span>
                <h1 className="text-2xl font-black uppercase tracking-tight text-black mt-1">
                  📝 {liveTopic.name} • REVISION CHEATSHEET
                </h1>
                <div className="flex items-center gap-3 text-xs font-mono text-gray-700 mt-2">
                  <span>Status: <strong>{(liveTopic.status || 'not_started').toUpperCase()}</strong></span>
                  {liveTopic.difficulty && <span>• Difficulty: <strong>{liveTopic.difficulty.toUpperCase()}</strong></span>}
                  {liveTopic.weightage !== undefined && <span>• Weightage: <strong>{liveTopic.weightage} Marks</strong></span>}
                  {liveTopic.accuracy !== undefined && <span>• Mock Accuracy: <strong>{liveTopic.accuracy}%</strong></span>}
                </div>
              </div>
              <div className="text-right text-xs font-mono">
                <div className="font-bold text-black uppercase">Study Desk Revision Sheet</div>
                <div className="text-gray-600 mt-1">Printed: {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">Syllabus 3D Precision Desk Tracker</div>
              </div>
            </div>
          </div>

          {/* Interactive Screen Header */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#15161E] flex items-center justify-between gap-3 sm:gap-4 relative overflow-hidden print:hidden transition-all ${
              isFullScreen ? 'p-3.5 sm:px-8 sm:py-5' : 'p-3.5 sm:p-6'
            }`}
          >
            <div className="min-w-0 flex-1">
              {/* Breadcrumb with proper truncation so it never wraps awkwardly */}
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-indigo-600 dark:text-indigo-400 min-w-0 max-w-full">
                <span className="truncate max-w-[45%] shrink-0 text-slate-700 dark:text-slate-300">
                  {subjectName || 'Subject'}
                </span>
                <span className="text-slate-400 dark:text-slate-500 shrink-0">/</span>
                <span className="truncate text-slate-500 dark:text-slate-400">
                  {chapterName || 'Chapter'}
                </span>
              </div>

              {/* Title and Status Badge */}
              <div className="flex items-center gap-2 mt-1 min-w-0">
                <h2 className="text-base sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight break-words leading-tight">
                  {liveTopic.name}
                </h2>
                <div className="shrink-0">
                  <StatusBadge status={liveTopic.status || 'not_started'} size="sm" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  window.print();
                }}
                className="hidden sm:inline-flex btn-icon"
                title="Print Revision Cheatsheet (Ctrl + P)"
                aria-label="Print Revision Cheatsheet"
              >
                <Printer className="w-4 h-4" />
              </button>

              {/* Fullscreen / Side Drawer Toggle Button */}
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.light();
                  setIsFullScreen(p => !p);
                }}
                className="hidden sm:inline-flex btn-icon"
                title={isFullScreen ? "Collapse to side panel" : "Expand to full-screen workspace"}
                aria-label={isFullScreen ? "Collapse to side panel" : "Expand to full-screen workspace"}
              >
                {isFullScreen ? (
                  <Shrink className="w-4 h-4" />
                ) : (
                  <Expand className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setIsEditing(p => !p);
                }}
                className={`p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center active:scale-95 ${
                  isEditing
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm shadow-indigo-600/25'
                    : 'bg-slate-50 dark:bg-[#1E1F2C] border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500 dark:hover:border-indigo-400'
                }`}
                title={isEditing ? 'Close Edit Form' : 'Edit Topic Parameters'}
                aria-label={isEditing ? 'Close Edit Form' : 'Edit Topic Parameters'}
              >
                <Edit3 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  onClose();
                }}
                className="p-2 sm:p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#1E1F2C] text-slate-500 dark:text-slate-400 hover:text-rose-600 hover:border-rose-300 dark:hover:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all cursor-pointer active:scale-95 flex items-center justify-center"
                title="Close (Esc)"
                aria-label="Close topic details"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* EDIT TOPIC FORM PANEL (Appears directly beneath header when pencil is clicked) */}
          {isEditing && (
            <div className="p-4 sm:p-6 bg-white dark:bg-[#18181D] border-b-2 border-blue-600 dark:border-blue-400 shadow-md animate-fade-in no-print">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Topic Parameters</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-xs font-mono text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  Close Form ✕
                </button>
              </div>

              <form onSubmit={handleSaveTopicDetails} className="space-y-3.5">
                {/* Topic Name */}
                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Topic Title
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-darkContainer/50 border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                    placeholder="Topic Name"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Difficulty */}
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                      Difficulty Level
                    </label>
                    <select
                      value={editDifficulty}
                      onChange={e => setEditDifficulty(e.target.value as DifficultyLevel)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-darkContainer/50 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 cursor-pointer"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>

                  {/* Weightage Marks (Optional) */}
                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                      Weightage Marks <span className="text-[10px] text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editWeightage !== undefined ? editWeightage : ''}
                      onChange={e => setEditWeightage(e.target.value === '' ? undefined : Number(e.target.value))}
                      onFocus={e => e.target.select()}
                      placeholder="e.g. 4 (optional)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-darkContainer/50 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                {/* Subtopics Checklist Management */}
                <div>
                  <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                    Subtopics & Concept Checkpoints ({liveTopic.subtopics ? liveTopic.subtopics.length : 0})
                  </label>
                  
                  {/* Existing Subtopics with Delete */}
                  {liveTopic.subtopics && liveTopic.subtopics.length > 0 && (
                    <div className="space-y-1.5 mb-2 max-h-36 overflow-y-auto pr-1">
                      {liveTopic.subtopics.map((st, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-darkContainer/50 border border-slate-200 dark:border-white/10 text-xs"
                        >
                          <span className="truncate text-slate-900 dark:text-slate-100 font-semibold">{st}</span>
                          <button
                            type="button"
                            onClick={() => deleteSubtopic(liveTopic.id, idx)}
                            className="p-1 rounded text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-colors"
                            title="Remove subtopic"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Subtopic Input */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newSubtopicInput}
                      onChange={e => setNewSubtopicInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSubtopicSubmit(e);
                        }
                      }}
                      placeholder="Add subtopic (or comma-separated values)..."
                      className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-darkContainer/50 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                    />
                    <button
                      type="button"
                      onClick={handleAddSubtopicSubmit}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs active:scale-95"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs active:scale-95"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Edit Saved Confirmation Notice */}
          {editSavedNotice && (
            <div className="px-4 sm:px-6 py-2 bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Topic details updated successfully!</span>
            </div>
          )}

          {/* Tab Navigation */}
          <div
            ref={tabBarRef}
            role="tablist"
            aria-label="Topic study tabs"
            className={`flex items-center pt-1.5 pb-0 border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#15161E] gap-1 overflow-x-auto no-scrollbar no-print ${
              isFullScreen ? 'px-4 sm:px-8' : 'px-2.5 sm:px-6'
            }`}
          >
            {[
              { id: 'overview', label: 'Overview & Metrics', mobileLabel: 'Overview', icon: BookOpen },
              {
                id: 'lectures',
                label: 'Lectures',
                mobileLabel: 'Lectures',
                icon: YoutubeIcon,
                badge: lecturesCount > 0 ? `${lecturesCount} Video` : null,
                mobileBadge: lecturesCount > 0 ? `${lecturesCount}` : null,
                badgeColor: 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30'
              },
              {
                id: 'notes',
                label: 'Notes & PDF',
                mobileLabel: 'Notes & PDF',
                icon: FileText,
                badge: (() => {
                  const items: string[] = [];
                  if (pdfCount > 0) items.push(`${pdfCount} PDF`);
                  if (imagesCount > 0) items.push(`${imagesCount} Img`);
                  if (audioCount > 0) items.push(`${audioCount} Memos`);
                  return items.length > 0 ? items.join(' • ') : null;
                })(),
                mobileBadge: (() => {
                  const total = pdfCount + imagesCount + audioCount;
                  return total > 0 ? `${total}` : null;
                })(),
                badgeColor: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
              },
              {
                id: 'mistakes',
                label: 'Mistake & Trap Journal',
                mobileLabel: 'Mistakes',
                icon: ShieldAlert,
                badge: activeMistakesCount > 0 ? `${activeMistakesCount} active` : null,
                mobileBadge: activeMistakesCount > 0 ? `${activeMistakesCount}` : null,
                badgeColor: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
              }
            ].map((tab, tabIdx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  data-tab-id={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => switchTab(tab.id as any)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 border-b-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50/60 dark:bg-indigo-950/25 rounded-t-lg'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title={`${tab.label} (Press ${tabIdx + 1})`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {tab.badge && (
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                      isActive
                        ? tab.badgeColor
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-white/10'
                    }`}>
                      <span className="sm:hidden">{tab.mobileBadge || tab.badge}</span>
                      <span className="hidden sm:inline">{tab.badge}</span>
                    </span>
                  )}
                  <kbd className="hidden md:inline-block ml-0.5 px-1.5 py-0.2 text-[9px] font-mono font-bold rounded bg-black/5 dark:bg-white/10 text-slate-400 dark:text-slate-500 border border-black/10 dark:border-white/10">
                    {tabIdx + 1}
                  </kbd>
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div
            className={`flex-1 overflow-y-auto space-y-5 overscroll-contain pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] topic-drawer-content ${
              isFullScreen ? 'p-3 sm:p-8' : (activeTab === 'notes' ? 'p-2 sm:p-6' : 'p-3.5 sm:p-6')
            }`}
          >
            <div className={isFullScreen ? 'max-w-6xl mx-auto w-full space-y-5' : 'space-y-5'}>
            {/* Print-Only Concept Checkpoints with Physical Pen Checkboxes */}
            {liveTopic.subtopics && liveTopic.subtopics.length > 0 && (
              <div className="hidden print:block p-4 border border-black rounded-lg mb-4 print-avoid-break">
                <div className="flex justify-between items-center border-b border-gray-300 pb-1.5 mb-2.5">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-black">
                    Concept Checkpoints ({liveTopic.subtopics.length})
                  </h3>
                  <span className="text-[10px] font-mono text-gray-600">Tick with pen on desk [✓]</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {liveTopic.subtopics.map((st, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="desk-checkbox" />
                      <span className="text-black font-medium leading-snug">{st}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If in Overview tab during print, also display Study Notes so the student gets a complete cheatsheet */}
            {activeTab === 'overview' && liveTopic.notes && liveTopic.notes.trim().length > 0 && (
              <div className="hidden print:block border-t-2 border-black pt-4 mt-6 print-avoid-break">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-3 border-b border-gray-300 pb-1">
                  Master Study Notes
                </h3>
                <div className="text-xs font-sans text-black whitespace-pre-wrap leading-relaxed">
                  {liveTopic.notes}
                </div>
              </div>
            )}
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div key="overview" className={`space-y-4 sm:space-y-5 ${slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}>
                
                {/* 1. PREPARATION STATUS SELECTOR (Segmented Pill Group) */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-sans text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      Preparation Status
                    </span>
                    <span className="text-[11px] font-sans text-slate-400 dark:text-slate-500">
                      Current mastery level
                    </span>
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Preparation Status"
                    className="p-1 rounded-xl bg-slate-100 dark:bg-[#13141F] border border-slate-200/80 dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-1"
                  >
                    {[
                      { id: 'not_started', label: 'Not Started', icon: Circle, activeClasses: 'bg-white dark:bg-[#20212E] text-slate-900 dark:text-white shadow-xs font-bold ring-1 ring-slate-300 dark:ring-white/20' },
                      { id: 'in_progress', label: 'In Progress', icon: Zap, activeClasses: 'bg-amber-500 text-white shadow-xs font-bold shadow-amber-500/20' },
                      { id: 'completed', label: 'Mastered', icon: CheckCircle2, activeClasses: 'bg-emerald-600 text-white shadow-xs font-bold shadow-emerald-600/20' },
                      { id: 'weak', label: 'Weak Topic', icon: AlertTriangle, activeClasses: 'bg-rose-600 text-white shadow-xs font-bold shadow-rose-600/20' },
                    ].map((st) => {
                      const StatusIcon = st.icon;
                      const isSelected = (liveTopic.status || 'not_started') === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            const targetAcc = st.id === 'completed' ? Math.max(85, liveTopic.accuracy || 85) : liveTopic.accuracy;
                            updateTopicStatus(liveTopic.id, st.id as TopicStatus, targetAcc);
                            soundManager.playCompleteChime();
                            if (st.id === 'completed') {
                              haptics.success();
                            } else {
                              haptics.medium();
                            }
                          }}
                          className={`py-2 px-2.5 rounded-lg text-xs font-sans transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${
                            isSelected
                              ? st.activeClasses
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium'
                          }`}
                        >
                          <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{st.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. TOPIC STATS HERO TILES (ACCURACY % & STUDY TIME) */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {/* Accuracy Tile */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-80" />
                    
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                        <Target className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300 truncate">
                        Mock Accuracy
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-1 mt-3">
                      <span className="text-2xl sm:text-3xl font-black font-sans text-slate-900 dark:text-white tabular-nums leading-none">
                        {liveTopic.accuracy || 0}%
                      </span>
                      <span className={`text-[11px] font-sans font-bold px-2 py-0.5 rounded-md border shrink-0 ${
                        (liveTopic.accuracy || 0) >= 80
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
                          : (liveTopic.accuracy || 0) >= 60
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/25'
                          : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25'
                      }`}>
                        {(liveTopic.accuracy || 0) >= 80 ? 'Mastered' : (liveTopic.accuracy || 0) >= 60 ? 'Moderate' : 'Needs Work'}
                      </span>
                    </div>
                  </div>

                  {/* Study Time Tile */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-80" />
                    
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold font-sans text-slate-700 dark:text-slate-300 truncate">
                        Total Studied
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-1 mt-3">
                      <span className="text-2xl sm:text-3xl font-black font-sans text-slate-900 dark:text-white tabular-nums leading-none">
                        {liveTopic.studyTimeMinutes || 0}m
                      </span>
                      <span className="text-[11px] font-sans font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/[0.06] px-2 py-0.5 rounded-md border border-slate-200/60 dark:border-white/[0.06] shrink-0 tabular-nums">
                        {Math.round(((liveTopic.studyTimeMinutes || 0) / 60) * 10) / 10}h Logged
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. ACCURACY CONTROLLER (SLIDER & PRESET CHIPS) */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 flex items-center justify-center shrink-0">
                        <Target className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-bold font-sans text-slate-900 dark:text-white tracking-tight">
                            Update Mock Test Accuracy
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-sans font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                            ⚡ Linked with Mock Tracker
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-sans truncate mt-0.5">
                          Calibrate question accuracy from latest PYQ mock test
                        </p>
                      </div>
                    </div>
                    {accuracySavedNotice && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-sans font-bold flex items-center gap-1 animate-fade-in shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Saved!</span>
                      </span>
                    )}
                  </div>

                  {/* Accuracy Slider */}
                  <div className="space-y-2 p-3 sm:p-3.5 rounded-xl bg-slate-50/80 dark:bg-[#13141F] border border-slate-200/80 dark:border-white/[0.08]">
                    <div className="flex justify-between items-center text-xs font-sans font-bold text-slate-500 dark:text-slate-400">
                      <span className="text-[11px] font-sans">0% Untested</span>
                      <span className="text-xs sm:text-sm font-sans font-black text-cyan-600 dark:text-cyan-400 tabular-nums px-3 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 shadow-2xs">
                        {accuracyInput}%
                      </span>
                      <span className="text-[11px] font-sans">100% Pro</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={accuracyInput}
                      onChange={e => {
                        const val = Number(e.target.value);
                        setAccuracyInput(val);
                        handleSaveAccuracy(val);
                      }}
                      className="w-full h-2 rounded-lg bg-slate-200 dark:bg-zinc-800 accent-cyan-500 cursor-pointer"
                    />
                  </div>

                  {/* 5-Column Responsive Presets */}
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {[
                      { label: 'Weak', val: 40 },
                      { label: 'Avg', val: 65 },
                      { label: 'Target', val: 80 },
                      { label: 'Good', val: 90 },
                      { label: 'Pro', val: 98 }
                    ].map(chip => {
                      const isSelected = liveTopic.accuracy === chip.val;
                      return (
                        <button
                          key={chip.val}
                          type="button"
                          onClick={() => handleSaveAccuracy(chip.val)}
                          className={`py-2 px-1.5 rounded-xl text-center transition-all cursor-pointer border active:scale-95 flex flex-col items-center justify-center gap-0.5 ${
                            isSelected
                              ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm shadow-cyan-500/30 font-bold'
                              : 'bg-slate-50 dark:bg-[#13141F] text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/[0.08] hover:border-cyan-500/50 hover:bg-cyan-50/50 dark:hover:bg-cyan-950/20'
                          }`}
                        >
                          <span className="text-xs sm:text-sm font-sans font-black tabular-nums leading-none">
                            {chip.val}%
                          </span>
                          <span className={`text-[10px] font-sans font-semibold leading-none ${
                            isSelected ? 'text-cyan-100' : 'text-slate-400 dark:text-slate-500'
                          }`}>
                            {chip.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. STUDY TIME LOGGER (+15M, +30M, STOPWATCH) */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm font-bold font-sans text-slate-900 dark:text-white tracking-tight block">
                          Log Study & Practice Time
                        </span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-sans truncate mt-0.5">
                          Add sprint minutes or track live study with built-in stopwatch
                        </p>
                      </div>
                    </div>
                    {timeSavedNotice && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-sans font-bold flex items-center gap-1 animate-fade-in shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Logged!</span>
                      </span>
                    )}
                  </div>

                  {/* 1-Click Quick Add Buttons - Clean Single Label, No Duplicates! */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold font-sans text-slate-500 dark:text-slate-400 uppercase tracking-wide block">
                      Quick Add Sprint:
                    </span>
                    <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                      {[
                        { mins: 15, label: '+15m' },
                        { mins: 30, label: '+30m' },
                        { mins: 45, label: '+45m' },
                        { mins: 60, label: '+1h' }
                      ].map(item => (
                        <button
                          key={item.mins}
                          type="button"
                          onClick={() => handleAddStudyMinutes(item.mins)}
                          className="py-2.5 px-2 rounded-xl bg-slate-50 dark:bg-[#13141F] hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/30 border border-slate-200/80 dark:border-white/[0.08] text-xs font-bold font-sans text-slate-800 dark:text-slate-100 transition-all cursor-pointer active:scale-95 text-center flex items-center justify-center gap-1 shadow-2xs"
                        >
                          <Plus className="w-3 h-3 text-amber-500 shrink-0" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live Topic Stopwatch */}
                  <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50/80 dark:bg-[#13141F] border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        {isTimerRunning && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                        )}
                        <span className="text-[11px] font-bold font-sans text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          {isTimerRunning ? 'Stopwatch Running' : 'Live Stopwatch'}
                        </span>
                      </div>
                      <span className="text-xl sm:text-2xl font-sans tabular-nums font-black text-slate-900 dark:text-white block mt-0.5">
                        {formatStopwatch(timerSeconds)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isTimerRunning ? (
                        <button
                          type="button"
                          onClick={() => setIsTimerRunning(true)}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold font-sans transition-all shadow-sm shadow-amber-500/25 flex items-center gap-1.5 cursor-pointer active:scale-95"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start Timer</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleStopAndLogStopwatch}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-sans transition-all shadow-sm shadow-emerald-600/25 flex items-center gap-1.5 cursor-pointer active:scale-95"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Save ({Math.max(1, Math.round(timerSeconds / 60))}m)</span>
                        </button>
                      )}

                      {timerSeconds > 0 && !isTimerRunning && (
                        <button
                          type="button"
                          onClick={() => setTimerSeconds(0)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-colors border border-transparent hover:border-rose-500/20"
                          title="Reset Stopwatch"
                          aria-label="Reset Stopwatch"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 5. SPACED REPETITION INTELLIGENCE & RETENTION TILE */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs space-y-3.5 relative overflow-hidden">
                  <div className="flex items-center justify-between gap-2 sm:gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 flex items-center justify-center shrink-0">
                        <RotateCw className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-bold font-sans text-slate-900 dark:text-white tracking-tight">
                            Spaced Repetition & Retention
                          </span>
                          <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                            SM-2 Adaptive
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-sans truncate mt-0.5">
                          Optimal recall curve: {adaptiveIntervals.map(i => `${i}d`).join(' → ')}
                        </p>
                      </div>
                    </div>

                    {/* Live Badge */}
                    <div className="shrink-0">
                      {liveTopic.status === 'completed' && activeRevisionCard?.completedDate ? (
                        <span className="px-2.5 py-1 text-xs font-sans font-bold rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                          ✓ Retained
                        </span>
                      ) : activeRevisionCard ? (
                        <span className="px-2.5 py-1 text-xs font-sans font-bold rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
                          Stage {activeRevisionCard.stage} of 4
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-xs font-sans font-bold rounded-lg bg-slate-100 dark:bg-[#13141F] text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-white/[0.08]">
                          Unscheduled
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 4-Stage Adaptive Interval Progression Visualizer */}
                  <div className="grid grid-cols-4 gap-2">
                    {adaptiveIntervals.map((intervalDays, idx) => {
                      const stageNum = idx + 1;
                      const isPassed = activeRevisionCard ? (activeRevisionCard.stage > stageNum || Boolean(activeRevisionCard.completedDate)) : false;
                      const isCurrent = activeRevisionCard ? activeRevisionCard.stage === stageNum && !activeRevisionCard.completedDate : false;

                      return (
                        <div
                          key={stageNum}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isPassed
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                              : isCurrent
                              ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm shadow-indigo-500/30 font-bold ring-1 ring-indigo-400/50'
                              : 'bg-slate-50 dark:bg-[#13141F] text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/[0.08]'
                          }`}
                        >
                          <div className={`text-[10px] font-sans font-bold uppercase tracking-wider ${
                            isPassed
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : isCurrent
                              ? 'text-indigo-100'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}>
                            Stage {stageNum}
                          </div>
                          <div className={`text-base sm:text-lg font-sans font-black tabular-nums my-0.5 ${
                            isPassed
                              ? 'text-emerald-800 dark:text-emerald-200'
                              : isCurrent
                              ? 'text-white'
                              : 'text-slate-900 dark:text-white'
                          }`}>
                            {intervalDays}d
                          </div>
                          <div className={`text-[10px] font-sans font-semibold leading-none ${
                            isPassed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : isCurrent
                              ? 'text-white font-bold'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}>
                            {isPassed ? '✓ Done' : isCurrent ? '● Active' : 'Upcoming'}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Schedule Details & 1-Click Action */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
                    <div className="text-xs font-sans text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span className="truncate">
                        {activeRevisionCard ? (
                          activeRevisionCard.scheduledDate <= todayStr
                            ? 'Scheduled for review today'
                            : `Next review due on ${formatDateReadable(activeRevisionCard.scheduledDate)}`
                        ) : (
                          'Complete topic to automatically queue active recall'
                        )}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {liveTopic.status !== 'completed' && !activeRevisionCard ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateTopicStatus(liveTopic.id, 'completed', Math.max(85, liveTopic.accuracy || 85));
                            soundManager.playCompleteChime();
                            haptics.success();
                          }}
                          className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-sans shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Mastered & Queue</span>
                        </button>
                      ) : activeRevisionCard && activeRevisionCard.scheduledDate > todayStr ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateTopicStatus(liveTopic.id, 'revision_due');
                            soundManager.playCompleteChime();
                            haptics.medium();
                          }}
                          className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-sans shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-300" />
                          <span>⚡ Revise Today</span>
                        </button>
                      ) : (
                        <span className="w-full sm:w-auto px-3 py-1.5 rounded-xl text-xs font-sans font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 text-center">
                          ✓ Ready in Today's Queue
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 6. Subtopics Checklist */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/[0.08] shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold font-sans text-slate-900 dark:text-white tracking-tight">
                        Subtopics & Concept Checklist
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-sans font-bold bg-indigo-500/15 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
                        {liveTopic.subtopics ? liveTopic.subtopics.length : 0}
                      </span>
                    </div>

                    {/* Mode Toggle Switch (Single vs Bulk Multi-Subtopic) */}
                    <div className="flex items-center rounded-xl bg-slate-100 dark:bg-[#13141F] p-0.5 border border-slate-200/80 dark:border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() => {
                          setSubtopicMode('single');
                          soundManager.playClick();
                        }}
                        className={`px-3 py-1 text-xs font-bold font-sans rounded-lg transition-all cursor-pointer ${
                          subtopicMode === 'single'
                            ? 'bg-white dark:bg-[#1E1F2C] text-slate-900 dark:text-white shadow-xs font-black'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        Single
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubtopicMode('bulk');
                          soundManager.playClick();
                        }}
                        className={`flex items-center gap-1 px-3 py-1 text-xs font-bold font-sans rounded-lg transition-all cursor-pointer ${
                          subtopicMode === 'bulk'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
                            : 'text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Bulk</span>
                      </button>
                    </div>
                  </div>

                  {/* Existing Subtopics List */}
                  <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-0.5">
                    {liveTopic.subtopics && liveTopic.subtopics.length > 0 ? (
                      liveTopic.subtopics.map((sub, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-[#13141F] border border-slate-200/80 dark:border-white/[0.08] hover:border-indigo-500/40 dark:hover:border-indigo-400/40 transition-colors group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                            <span className="text-xs font-semibold font-sans text-slate-800 dark:text-slate-200 truncate">{sub}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteSubtopic(liveTopic.id, idx)}
                            className="text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
                            title="Delete Subtopic"
                            aria-label="Delete Subtopic"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-sans italic py-1">No subtopics added yet.</p>
                    )}
                  </div>

                  {/* Input Form based on Mode */}
                  {subtopicMode === 'single' ? (
                    <div className="space-y-1.5 pt-1">
                      <form onSubmit={handleAddSubtopicSubmit} className="flex gap-2">
                        <input
                          type="text"
                          value={newSubtopicInput}
                          onChange={(e) => setNewSubtopicInput(e.target.value)}
                          placeholder="Add subtopic (or comma-separated)..."
                          className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#13141F] border border-slate-200/80 dark:border-white/10 text-xs font-medium font-sans focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-sans uppercase tracking-wider cursor-pointer transition-all active:scale-95 shrink-0 shadow-sm shadow-indigo-600/25 flex items-center justify-center gap-1"
                        >
                          + Add
                        </button>
                      </form>
                    </div>
                  ) : (
                    /* BULK MULTI-SUBTOPIC MODE */
                    <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#13141F] border border-amber-500/30 space-y-2.5 sm:space-y-3 pt-2.5 sm:pt-3 animate-fade-in">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>Paste Multiple Subtopics:</span>
                        </span>
                        {parsedBulkSubtopics.length > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
                            ✓ {parsedBulkSubtopics.length} Ready
                          </span>
                        )}
                      </div>

                      <textarea
                        value={bulkSubtopicsInput}
                        onChange={(e) => setBulkSubtopicsInput(e.target.value)}
                        placeholder={`Paste multiple subtopics here:\nBasic Concepts & Formulas\nShortcut Techniques\nPYQ Solved Examples\nMock Test Practice`}
                        rows={4}
                        className="w-full p-3 rounded-xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/10 text-xs font-mono font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 leading-relaxed placeholder-slate-400 resize-none"
                      />

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSubtopicMode('single');
                            setBulkSubtopicsInput('');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#181822] border border-slate-200/80 dark:border-white/10 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          Switch to Single
                        </button>

                        <button
                          type="button"
                          disabled={parsedBulkSubtopics.length === 0}
                          onClick={() => handleAddBulkSubtopics()}
                          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-xs active:scale-95 cursor-pointer ${
                            parsedBulkSubtopics.length > 0
                              ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white'
                              : 'bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed opacity-60'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Add All {parsedBulkSubtopics.length > 0 ? `(${parsedBulkSubtopics.length})` : ''}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Danger Zone */}
                <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex justify-between items-center">
                  {showDeleteConfirm ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDelete}
                        className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer transition-all active:scale-95 shadow-sm"
                      >
                        Yes, Delete Topic
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="text-xs font-semibold text-rose-500 hover:text-rose-600 hover:underline flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete this Topic</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* LECTURES TAB */}
            {activeTab === 'lectures' && (
              <div key="lectures" className={`space-y-5 ${slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}>
                <ViewErrorBoundary compact sectionName="Video Lectures">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading Video Lectures..." />}>
                    <TopicLecturesSection
                      topicId={liveTopic.id}
                      topicName={liveTopic.name}
                      lectures={liveTopic.lectures || []}
                      onAddLecture={(lecture) => {
                        if (addTopicLecture) {
                          addTopicLecture(liveTopic.id, lecture);
                        }
                      }}
                      onDeleteLecture={(lectureId) => {
                        if (deleteTopicLecture) {
                          deleteTopicLecture(liveTopic.id, lectureId);
                        }
                      }}
                      onOpenSplitStudy={(lectureId, seekSeconds) => {
                        setSplitLectureId(lectureId);
                        setSplitLectureSeekSeconds(seekSeconds || 0);
                        setIsSplitLectureOpen(true);
                      }}
                      onAddTimestamp={(lectureId, ts) => {
                        if (addLectureTimestamp) {
                          addLectureTimestamp(liveTopic.id, lectureId, ts);
                        }
                      }}
                      onDeleteTimestamp={(lectureId, tsId) => {
                        if (deleteLectureTimestamp) {
                          deleteLectureTimestamp(liveTopic.id, lectureId, tsId);
                        }
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>
              </div>
            )}

            {/* NOTES TAB */}
            {activeTab === 'notes' && (
              <div key="notes" className={`space-y-5 ${slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}>
                <ViewErrorBoundary compact sectionName="Topic Notes Editor">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading Notes Workspace..." />}>
                    <ProfessionalNotesEditor
                      topicId={liveTopic.id}
                      initialContent={notes}
                      initialNoteItems={resolvedNoteItems.length > 0 ? resolvedNoteItems : liveTopic.noteItems}
                      onSave={handleSaveNotes}
                      topicName={liveTopic.name}
                      subjectName={subjectName}
                      chapterName={chapterName}
                      examName={currentExam?.name}
                      onOpenSplitPdf={() => {
                        setSplitPdfAttachmentId(undefined);
                        setIsSplitPdfOpen(true);
                      }}
                      hasPdfAttachments={(liveTopic.pdfAttachments?.length || 0) > 0}
                      lectures={liveTopic.lectures || []}
                      onOpenSplitLecture={(lectureId, seekSeconds) => {
                        setSplitLectureId(lectureId || liveTopic.lectures?.[0]?.id);
                        setSplitLectureSeekSeconds(seekSeconds || 0);
                        setIsSplitLectureOpen(true);
                      }}
                      images={liveTopic.images || []}
                      onAddImage={(img) => {
                        if (addTopicImageAttachment) {
                          addTopicImageAttachment(liveTopic.id, img);
                        }
                      }}
                      onDeleteImage={(imgId) => {
                        if (deleteTopicImageAttachment) {
                          deleteTopicImageAttachment(liveTopic.id, imgId);
                        }
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>

                {/* PICTURE NOTES & DIAGRAMS (BELOW NOTES & ABOVE PDF UPLOAD) */}
                <ViewErrorBoundary compact sectionName="Picture Notes & Diagrams">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading Picture Notes..." />}>
                    <TopicPhotoNotesSection
                      topicId={liveTopic.id}
                      topicName={liveTopic.name}
                      images={liveTopic.images || []}
                      onAddImage={(img) => {
                        if (addTopicImageAttachment) {
                          addTopicImageAttachment(liveTopic.id, img);
                        }
                      }}
                      onDeleteImage={(imgId) => {
                        if (deleteTopicImageAttachment) {
                          deleteTopicImageAttachment(liveTopic.id, imgId);
                        }
                      }}
                      onUpdateImageTitle={(imgId, title) => {
                        if (updateTopicImageTitle) {
                          updateTopicImageTitle(liveTopic.id, imgId, title);
                        }
                      }}
                      onInsertIntoNotes={(markdown) => {
                        const updated = notes ? notes + markdown : markdown;
                        setNotes(updated);
                        handleSaveNotes(updated);
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>

                {/* PDF ATTACHMENTS & SPLIT STUDY */}
                <ViewErrorBoundary compact sectionName="PDF Attachments">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading PDF Attachments..." />}>
                    <TopicPdfAttachmentsSection
                      topicId={liveTopic.id}
                      topicName={liveTopic.name}
                      subjectName={subjectName}
                      chapterName={chapterName}
                      attachments={liveTopic.pdfAttachments || EMPTY_PDF_ATTACHMENTS}
                      onAddAttachment={(newAttachment) => {
                        if (addTopicPdfAttachment) {
                          addTopicPdfAttachment(liveTopic.id, newAttachment);
                        }
                      }}
                      onDeleteAttachment={(attachmentId) => {
                        if (deleteTopicPdfAttachment) {
                          deleteTopicPdfAttachment(liveTopic.id, attachmentId);
                        }
                      }}
                      onOpenSplitStudy={(attachmentId) => {
                        setSplitPdfAttachmentId(attachmentId);
                        setIsSplitPdfOpen(true);
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>

                {/* AUDIO VOICE MEMOS */}
                <ViewErrorBoundary compact sectionName="HTML Notes & Web Sheets">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading HTML Notes..." />}>
                    <TopicHtmlNotesSection
                      topicId={liveTopic.id}
                      topicName={liveTopic.name}
                      subjectName={subjectName}
                      chapterName={chapterName}
                      htmlNotes={liveTopic.htmlNotes || EMPTY_HTML_NOTES}
                      onAddHtmlNote={(htmlNote) => {
                        if (addTopicHtmlNote) {
                          addTopicHtmlNote(liveTopic.id, htmlNote);
                        }
                      }}
                      onDeleteHtmlNote={(noteId) => {
                        if (deleteTopicHtmlNote) {
                          deleteTopicHtmlNote(liveTopic.id, noteId);
                        }
                      }}
                      onUpdateHtmlNoteTitle={(noteId, newTitle) => {
                        if (updateTopicHtmlNoteTitle) {
                          updateTopicHtmlNoteTitle(liveTopic.id, noteId, newTitle);
                        }
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>

                {/* AUDIO VOICE MEMOS */}
                <ViewErrorBoundary compact sectionName="Audio Memos">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading Audio Memos..." />}>
                    <TopicAudioMemosSection
                      topicId={liveTopic.id}
                      topicName={liveTopic.name}
                      audioMemos={liveTopic.audioMemos || []}
                      onAddAudioMemo={(memo) => {
                        if (addTopicAudioMemo) {
                          addTopicAudioMemo(liveTopic.id, memo);
                        }
                      }}
                      onDeleteAudioMemo={(memoId) => {
                        if (deleteTopicAudioMemo) {
                          deleteTopicAudioMemo(liveTopic.id, memoId);
                        }
                      }}
                      onInsertTranscriptToNotes={(text) => {
                        const updated = notes ? notes + '\n' + text : text;
                        setNotes(updated);
                        handleSaveNotes(updated);
                      }}
                    />
                  </Suspense>
                </ViewErrorBoundary>
              </div>
            )}

            {/* ADVANCED MISTAKES & TRAPS TAB */}
            {activeTab === 'mistakes' && (
              <div key="mistakes" className={`animate-fade-in ${slideDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}>
                <ViewErrorBoundary compact sectionName="Mistakes & Traps Journal">
                  <Suspense fallback={<DrawerTabSkeleton label="Loading Mistakes & Traps Journal..." />}>
                    <AdvancedMistakeJournal
                      topic={liveTopic}
                      subjectName={subjectName}
                      chapterName={chapterName}
                    />
                  </Suspense>
                </ViewErrorBoundary>
              </div>
            )}

            </div>
          </div>
        </div>
      </div>

      {/* IN-APP SPLIT-SCREEN PDF STUDY MODAL */}
      {isSplitPdfOpen && (
        <Suspense fallback={null}>
          <SplitScreenPdfStudyModal
            isOpen={isSplitPdfOpen}
            onClose={() => setIsSplitPdfOpen(false)}
            topicName={liveTopic.name}
            subjectName={subjectName}
            chapterName={chapterName}
            initialNotes={notes}
            attachments={liveTopic.pdfAttachments || []}
            initialAttachmentId={splitPdfAttachmentId}
            onSaveNotes={handleSaveNotes}
            images={liveTopic.images || []}
            onAddImage={(img) => {
              if (addTopicImageAttachment) {
                addTopicImageAttachment(liveTopic.id, img);
              }
            }}
            onDeleteImage={(imgId) => {
              if (deleteTopicImageAttachment) {
                deleteTopicImageAttachment(liveTopic.id, imgId);
              }
            }}
          />
        </Suspense>
      )}

      {/* IN-APP SPLIT-SCREEN LECTURE & TIMESTAMP SYNC MODAL */}
      {isSplitLectureOpen && (
        <Suspense fallback={null}>
          <SplitScreenLectureStudyModal
            isOpen={isSplitLectureOpen}
            onClose={() => setIsSplitLectureOpen(false)}
            topicName={liveTopic.name}
            subjectName={subjectName}
            chapterName={chapterName}
            lectures={liveTopic.lectures || []}
            initialLectureId={splitLectureId}
            initialSeekSeconds={splitLectureSeekSeconds}
            initialNotes={notes}
            onSaveNotes={handleSaveNotes}
            onAddTimestamp={(lectureId, ts) => {
              if (addLectureTimestamp) {
                addLectureTimestamp(liveTopic.id, lectureId, ts);
              }
            }}
            onDeleteTimestamp={(lectureId, tsId) => {
              if (deleteLectureTimestamp) {
                deleteLectureTimestamp(liveTopic.id, lectureId, tsId);
              }
            }}
          />
        </Suspense>
      )}
    </div>,
    document.body
  );
};

