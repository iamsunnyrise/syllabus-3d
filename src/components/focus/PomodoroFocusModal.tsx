import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useSyllabus } from '../../context/SyllabusContext';
import { useTimer } from '../../context/TimerContext';
import { useTheme } from '../../context/ThemeContext';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Square,
  GraduationCap,
  Coffee,
  TreePine,
  Settings,
  Target,
  Check,
  Music,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Waves,
  Volume2,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  PictureInPicture2,
  Plus,
  ExternalLink,
  BarChart3,
  Search,
  Zap,
  Timer as StopwatchIcon,
  Hourglass,
  Calendar,
  ChevronDown,
  Folder,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { ambientEngine, AmbientSoundType } from '../../utils/ambientSounds';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import { mediaSessionManager } from '../../utils/mediaSession';
import { TimerMode, TimerFontFamily } from '../../types/timer';
import { SessionHistoryModal } from './SessionHistoryModal';
import {
  FocusSessionLog,
  getFocusSessionLogs,
  filterFocusSessions,
  calculateSessionStats,
  formatDateLabel,
  getLocalDateString
} from '../../utils/focusSessionStorage';

interface PomodoroFocusModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopicId?: string;
}

const SOUND_TRACKS: { id: AmbientSoundType; label: string; tag: string }[] = [
  { id: 'binaural', label: 'Lo-Fi', tag: 'Alpha Waves' },
  { id: 'rain', label: 'Rain', tag: 'Gentle Downpour' },
  { id: 'ocean', label: 'Ocean', tag: 'Surf' },
  { id: 'fireplace', label: 'Campfire', tag: 'Cozy Crackle' },
  { id: 'none', label: 'Mute', tag: 'Silent' }
];

export const PomodoroFocusModal: React.FC<PomodoroFocusModalProps> = ({
  isOpen,
  onClose,
  defaultTopicId
}) => {
  const { allTopics, plannerTasks, togglePlannerTask, activityHistory } = useSyllabus();
  const {
    session,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    setSessionMode,
    setSessionTopic,
    requestPictureInPicture,
    exitPictureInPicture,
    isPiPActive,
    showFloatingOverlay,
    openPermissionModal
  } = useTimer();
  const { theme, isDark, toggleTheme } = useTheme();
  const isSepia = theme === 'warm-cream';

  const [enableWallpaper, setEnableWallpaper] = useState<boolean>(() => {
    try {
      return localStorage.getItem('syllabus3d_focus_wallpaper') !== 'false';
    } catch {
      return true;
    }
  });

  const [darkWallpaperChoice, setDarkWallpaperChoice] = useState<'day' | 'night'>(() => {
    try {
      const saved = localStorage.getItem('syllabus3d_focus_dark_wallpaper');
      return (saved === 'night' || saved === 'day') ? saved : 'day';
    } catch {
      return 'day';
    }
  });

  const [wallpaperOpacity, setWallpaperOpacity] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('syllabus3d_focus_wallpaper_opacity');
      if (saved) {
        const parsed = parseFloat(saved);
        if (!isNaN(parsed) && parsed >= 0.25 && parsed <= 1.0) {
          return parsed;
        }
      }
      return 1.0; // 100% full opacity so the entire wallpaper is completely visible
    } catch {
      return 1.0;
    }
  });

  const handleSetWallpaperOpacity = useCallback((val: number) => {
    const clamped = Math.max(0.25, Math.min(1.0, val));
    setWallpaperOpacity(clamped);
    try {
      localStorage.setItem('syllabus3d_focus_wallpaper_opacity', clamped.toFixed(2));
    } catch {}
  }, []);

  const [hideSideCards, setHideSideCards] = useState<boolean>(() => {
    try {
      return localStorage.getItem('syllabus3d_focus_hide_side_cards') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleSideCards = useCallback(() => {
    setHideSideCards(prev => {
      const next = !prev;
      try {
        localStorage.setItem('syllabus3d_focus_hide_side_cards', String(next));
      } catch {}
      return next;
    });
    soundManager.playClick();
    haptics.selection();
  }, []);

  const handleToggleWallpaper = useCallback(() => {
    setEnableWallpaper(prev => {
      const next = !prev;
      try {
        localStorage.setItem('syllabus3d_focus_wallpaper', String(next));
      } catch {}
      return next;
    });
  }, []);

  const handleSelectDarkWallpaper = useCallback((choice: 'day' | 'night') => {
    setDarkWallpaperChoice(choice);
    try {
      localStorage.setItem('syllabus3d_focus_dark_wallpaper', choice);
    } catch {}
  }, []);

  const cardBaseStyle = useMemo(() => {
    if (enableWallpaper) {
      if (isSepia) {
        return 'bg-[#FFFDF8]/92 hover:bg-[#FFFDF8]/96 border border-[#E2D1B3] text-[#2D2414] shadow-[0_20px_50px_-12px_rgba(74,53,30,0.16),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-2xl transition-all duration-300';
      }
      if (isDark) {
        return 'bg-[#0C101E]/90 hover:bg-[#0E1324]/95 border border-white/[0.10] text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl transition-all duration-300';
      }
      return 'bg-gradient-to-b from-white/95 via-[#FFFDF9]/92 to-[#FFF5EB]/90 hover:to-[#FFF2E4]/95 border border-orange-200/85 text-stone-900 shadow-[0_20px_50px_-12px_rgba(234,88,12,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-2xl transition-all duration-300';
    }
    if (isSepia) {
      return 'bg-[#FFFDF8]/95 border border-[#E2D1B3] text-[#2D2414] shadow-[0_16px_45px_rgba(180,140,80,0.14)] backdrop-blur-2xl';
    }
    if (isDark) {
      return 'bg-[#101424]/95 border border-white/[0.09] text-white shadow-[0_20px_55px_rgba(0,0,0,0.65)] backdrop-blur-2xl';
    }
    return 'bg-gradient-to-b from-white/95 via-[#FFFDF9]/95 to-[#FFF5EB]/95 border border-orange-200/85 text-stone-900 shadow-[0_16px_45px_rgba(234,88,12,0.09)] backdrop-blur-2xl';
  }, [enableWallpaper, isSepia, isDark]);

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false);

  const [focusDurationMinutes, setFocusDurationMinutes] = useState<number>(() => {
    return session.mode === 'pomodoro' ? Math.max(1, Math.round(session.totalDurationSec / 60)) : 25;
  });
  const [breakDurationMinutes, setBreakDurationMinutes] = useState<number>(() => {
    return session.mode === 'break' ? Math.max(1, Math.round(session.totalDurationSec / 60)) : 5;
  });
  const [customTimerMinutes, setCustomTimerMinutes] = useState<number>(() => {
    return session.mode === 'timer' ? Math.max(1, Math.round(session.totalDurationSec / 60)) : 45;
  });

  const [selectedTopicId, setSelectedTopicId] = useState<string>(defaultTopicId || session.topicId || '');
  const [isTopicSearchOpen, setIsTopicSearchOpen] = useState(false);
  const [topicSearchTerm, setTopicSearchTerm] = useState('');

  const [activeSound, setActiveSound] = useState<AmbientSoundType>('binaural');
  const [soundVolume, setSoundVolume] = useState<number>(0.5);

  // Mobile lower section active tab ('tasks' | 'music' | 'stats')
  const [mobileTab, setMobileTab] = useState<'tasks' | 'music' | 'stats'>('tasks');

  // Timer Typography Font Selection
  const [timerFont, setTimerFont] = useState<TimerFontFamily>(() => {
    return (localStorage.getItem('syllabus3d_timer_font') as TimerFontFamily) || 'roboto-mono';
  });

  const handleSelectTimerFont = useCallback((font: TimerFontFamily) => {
    setTimerFont(font);
    try {
      localStorage.setItem('syllabus3d_timer_font', font);
      window.dispatchEvent(new Event('syllabus3d_timer_font_change'));
    } catch {}
  }, []);

  useEffect(() => {
    const handleFontSync = () => {
      const saved = localStorage.getItem('syllabus3d_timer_font') as TimerFontFamily;
      if (saved && (saved === 'jetbrains' || saved === 'roboto-mono' || saved === 'orbitron')) {
        setTimerFont(saved);
      }
    };
    window.addEventListener('storage', handleFontSync);
    window.addEventListener('syllabus3d_timer_font_change', handleFontSync);
    return () => {
      window.removeEventListener('storage', handleFontSync);
      window.removeEventListener('syllabus3d_timer_font_change', handleFontSync);
    };
  }, []);

  // Lock body scroll when Focus Chamber is open to guarantee rock-solid non-scroll stability
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Session History & Stats state
  const [isSessionHistoryModalOpen, setIsSessionHistoryModalOpen] = useState(false);
  const [statsDateFilter, setStatsDateFilter] = useState<'today' | 'yesterday' | 'week' | 'month' | 'all'>('today');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [focusLogs, setFocusLogs] = useState<FocusSessionLog[]>([]);

  // Load and refresh session logs
  useEffect(() => {
    const refreshLogs = () => {
      setFocusLogs(getFocusSessionLogs());
    };
    refreshLogs();
    window.addEventListener('syllabus3d_focus_session_logged', refreshLogs);
    return () => window.removeEventListener('syllabus3d_focus_session_logged', refreshLogs);
  }, []);

  // Sync default topic
  useEffect(() => {
    if (defaultTopicId) {
      setSelectedTopicId(defaultTopicId);
      const top = allTopics.find(t => t?.topic?.id === defaultTopicId);
      if (top?.topic) setSessionTopic(top.topic.id, top.topic.name, top.subjectName, top.chapterName, top.subjectColor);
    } else if (allTopics.length > 0 && !selectedTopicId) {
      const first = allTopics[0];
      if (first?.topic) {
        setSelectedTopicId(first.topic.id);
        setSessionTopic(first.topic.id, first.topic.name, first.subjectName, first.chapterName, first.subjectColor);
      }
    }
  }, [defaultTopicId, allTopics]);

  // Track browser native fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsBrowserFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    soundManager.playClick();
    haptics.light();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  // Ambient Audio Engine Control (Continuous background playback)
  useEffect(() => {
    if (session.status === 'running' && activeSound !== 'none') {
      ambientEngine.play(activeSound);
      ambientEngine.setVolume(soundVolume);
    } else {
      ambientEngine.stop();
    }
  }, [session.status, activeSound, soundVolume]);

  const isRunning = session.status === 'running';
  const isPaused = session.status === 'paused';

  // Format 3-part timer digits matching Image 2 (00:20:28)
  const formatTimerParts = (secs: number) => {
    const totalSecs = Math.max(0, Math.floor(secs));
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return {
      hStr: String(h).padStart(2, '0'),
      mStr: String(m).padStart(2, '0'),
      sStr: String(s).padStart(2, '0')
    };
  };

  const handleTogglePlay = useCallback(() => {
    haptics.medium();
    if (isRunning) {
      soundManager.playClick();
      pauseTimer();
    } else if (isPaused) {
      soundManager.playPomodoroBell();
      resumeTimer();
    } else {
      soundManager.playPomodoroBell();
      if (
        window.AndroidFloatingTimer &&
        window.AndroidFloatingTimer.isOverlayPermissionGranted &&
        !window.AndroidFloatingTimer.isOverlayPermissionGranted()
      ) {
        openPermissionModal();
      }
      const top = allTopics.find(t => t.topic.id === selectedTopicId);
      let dur = focusDurationMinutes;
      if (session.mode === 'break') dur = breakDurationMinutes;
      else if (session.mode === 'timer') dur = customTimerMinutes;
      else if (session.mode === 'stopwatch') dur = 0;

      startTimer({
        mode: session.mode,
        durationMinutes: dur,
        topicId: top?.topic.id,
        topicName: top?.topic.name,
        subjectName: top?.subjectName,
        chapterName: top?.chapterName,
        subjectColor: top?.subjectColor,
        currentLoop: session.currentLoop || 1,
        targetLoops: session.targetLoops || 4,
        isLoopActive: session.isLoopActive
      });
    }
  }, [isRunning, isPaused, session.mode, session.currentLoop, session.targetLoops, session.isLoopActive, allTopics, selectedTopicId, focusDurationMinutes, breakDurationMinutes, customTimerMinutes, pauseTimer, resumeTimer, startTimer, openPermissionModal]);

  const handleResetOrStop = useCallback(() => {
    soundManager.playClick();
    haptics.medium();
    resetTimer();
  }, [resetTimer]);

  const handleAddMinutes = useCallback((deltaMins: number) => {
    soundManager.playClick();
    haptics.selection();
    if (session.status === 'idle') {
      const curMins = Math.max(1, Math.round(session.totalDurationSec / 60));
      const nextMins = Math.max(1, Math.min(180, curMins + deltaMins));
      if (session.mode === 'pomodoro') setFocusDurationMinutes(nextMins);
      else if (session.mode === 'break') setBreakDurationMinutes(nextMins);
      else if (session.mode === 'timer') setCustomTimerMinutes(nextMins);
      setSessionMode(session.mode, nextMins);
    } else {
      const addSec = deltaMins * 60;
      const nextRemainingSec = Math.max(1, session.remainingSec + addSec);
      const top = allTopics.find(t => t.topic.id === selectedTopicId);
      startTimer({
        mode: session.mode,
        durationMinutes: Math.round(nextRemainingSec / 60),
        topicId: top?.topic.id,
        topicName: top?.topic.name,
        subjectName: top?.subjectName,
        chapterName: top?.chapterName,
        subjectColor: top?.subjectColor,
        currentLoop: session.currentLoop,
        targetLoops: session.targetLoops,
        isLoopActive: session.isLoopActive
      });
    }
  }, [session, allTopics, selectedTopicId, setSessionMode, startTimer]);

  // MediaSession API Integration for Lock-Screen and Earbud Controls
  useEffect(() => {
    if (!isOpen && session.status === 'idle') {
      mediaSessionManager.setActionHandlers({});
      mediaSessionManager.clear();
      return;
    }

    const top = allTopics.find(t => t?.topic?.id === selectedTopicId);
    const minsLeft = Math.ceil(session.remainingSec / 60);
    const track = SOUND_TRACKS.find(s => s.id === activeSound);

    mediaSessionManager.updateMetadata({
      title: session.mode === 'stopwatch'
        ? `Stopwatch (${formatTimerParts(session.stopwatchElapsedSec).mStr}:${formatTimerParts(session.stopwatchElapsedSec).sStr})`
        : `${session.mode.toUpperCase()} • ${minsLeft}m left`,
      artist: top?.topic?.name ? `${top.topic.name} • ${top.subjectName}` : 'Deep Study Mode',
      album: track ? `Music: ${track.label}` : 'Deep Focus'
    });

    mediaSessionManager.setPlaybackState(
      isRunning ? 'playing' : isPaused ? 'paused' : 'none'
    );

    mediaSessionManager.setActionHandlers({
      onPlay: () => {
        if (!isRunning) handleTogglePlay();
      },
      onPause: () => {
        if (isRunning) handleTogglePlay();
      },
      onStop: () => {
        resetTimer();
      }
    });

    return () => {
      mediaSessionManager.setActionHandlers({});
      mediaSessionManager.clear();
    };
  }, [isOpen, session.status, session.remainingSec, session.stopwatchElapsedSec, session.mode, activeSound, selectedTopicId, isRunning, isPaused, handleTogglePlay, resetTimer, allTopics]);

  // Keyboard shortcut listener (Space = Play/Pause, Esc = Close, F = Fullscreen, D = Theme)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'Escape') {
        if (isTopicSearchOpen) {
          setIsTopicSearchOpen(false);
        } else if (isSettingsOpen) {
          setIsSettingsOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        handleResetOrStop();
      } else if (e.key === 'f' || e.key === 'F') {
        handleToggleFullscreen();
      } else if (e.key === 'd' || e.key === 'D') {
        toggleTheme();
      } else if (e.key === 'z' || e.key === 'Z') {
        handleToggleSideCards();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleTogglePlay, handleResetOrStop, handleToggleFullscreen, toggleTheme, handleToggleSideCards, isTopicSearchOpen, isSettingsOpen, onClose]);

  // Today's Focus Checklist from Planner or Syllabus
  const todayTasks = useMemo(() => {
    const list = plannerTasks.filter(t => t.status === 'today' || t.status === 'in_progress' || t.status === 'completed');
    if (list.length > 0) {
      return list.slice(0, 5).map(t => ({
        ...t,
        title: (t as any).title || (t as any).topicName || 'Study Target'
      }));
    }
    return allTopics.slice(0, 5).map(t => ({
      id: t.topic.id,
      title: t.topic.name,
      status: t.topic.status === 'completed' ? ('completed' as const) : ('today' as const),
      topicId: t.topic.id,
      subjectName: t.subjectName
    }));
  }, [plannerTasks, allTopics]);

  const completedCount = todayTasks.filter(t => t.status === 'completed').length;
  const totalTasksCount = Math.max(1, todayTasks.length);
  const taskProgressPercent = Math.round((completedCount / totalTasksCount) * 100);

  // Filtered session logs for selected date filter
  const filteredLogsForStats = useMemo(() => {
    return filterFocusSessions(focusLogs, { dateFilter: statsDateFilter });
  }, [focusLogs, statsDateFilter]);

  const statsDateFilterLabel = useMemo(() => {
    switch (statsDateFilter) {
      case 'today': return 'Today';
      case 'yesterday': return 'Yesterday';
      case 'week': return 'Last 7 Days';
      case 'month': return 'This Month';
      case 'all': return 'All Time';
      default: return 'Today';
    }
  }, [statsDateFilter]);

  // Session Statistics Calculation (Dynamic & Date-Wise)
  const statsMetrics = useMemo(() => {
    const computed = calculateSessionStats(filteredLogsForStats);

    // If today is selected and session is currently running, add current session elapsed minutes
    let additionalMins = 0;
    if (statsDateFilter === 'today' && (session.status === 'running' || session.status === 'paused')) {
      const activeSec = session.mode === 'stopwatch'
        ? session.stopwatchElapsedSec
        : Math.max(0, session.totalDurationSec - session.remainingSec);
      additionalMins = Math.floor(activeSec / 60);
    }

    const totalMins = computed.totalMinutes + additionalMins;
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;

    return {
      focusTime: `${h}h ${m < 10 ? '0' : ''}${m}m`,
      sessionsCount: computed.sessionsCount || (statsDateFilter === 'today' ? 1 : 0),
      focusRate: computed.sessionsCount > 0 ? computed.focusRate : (todayTasks.length > 0 ? `${taskProgressPercent}%` : '100%'),
      dailyGoal: computed.dailyGoal,
      uniqueTopics: computed.uniqueTopicsCount
    };
  }, [filteredLogsForStats, statsDateFilter, session.status, session.mode, session.stopwatchElapsedSec, session.totalDurationSec, session.remainingSec, todayTasks, taskProgressPercent]);

  // Music Selector Handlers
  const currentSoundTrack = SOUND_TRACKS.find(s => s.id === activeSound) || SOUND_TRACKS[0];

  const handlePrevSound = () => {
    soundManager.playClick();
    haptics.selection();
    const curIdx = SOUND_TRACKS.findIndex(s => s.id === activeSound);
    const prevIdx = (curIdx - 1 + SOUND_TRACKS.length) % SOUND_TRACKS.length;
    setActiveSound(SOUND_TRACKS[prevIdx].id);
  };

  const handleNextSound = () => {
    soundManager.playClick();
    haptics.selection();
    const curIdx = SOUND_TRACKS.findIndex(s => s.id === activeSound);
    const nextIdx = (curIdx + 1) % SOUND_TRACKS.length;
    setActiveSound(SOUND_TRACKS[nextIdx].id);
  };

  // Progress Percent (0 to 1) for Radial Gauge
  const progressPercent = useMemo(() => {
    if (session.mode === 'stopwatch') {
      // In stopwatch mode, loop progress smoothly each minute (0-60s)
      return (session.stopwatchElapsedSec % 60) / 60;
    }
    if (session.totalDurationSec === 0) return 0;
    return Math.min(1, Math.max(0, (session.totalDurationSec - session.remainingSec) / session.totalDurationSec));
  }, [session.mode, session.stopwatchElapsedSec, session.remainingSec, session.totalDurationSec]);

  const selectedTopic = allTopics.find(t => t.topic.id === selectedTopicId);

  const filteredTopics = useMemo(() => {
    if (!topicSearchTerm.trim()) return allTopics;
    const q = topicSearchTerm.toLowerCase();
    return allTopics.filter(t =>
      t.topic.name.toLowerCase().includes(q) ||
      t.subjectName.toLowerCase().includes(q)
    );
  }, [allTopics, topicSearchTerm]);

  if (!isOpen) return null;

  // Active seconds for digital display
  const activeDisplaySeconds = session.mode === 'stopwatch'
    ? session.stopwatchElapsedSec
    : session.remainingSec;

  const { hStr, mStr, sStr } = formatTimerParts(activeDisplaySeconds);

  // Mode-specific visual identity, ambient aura & unified luxury palette
  const modeTheme = useMemo(() => {
    switch (session.mode) {
      case 'break':
        return {
          name: 'break',
          label: session.totalDurationSec > 10 * 60 ? 'Long Break' : 'Break Timer',
          subLabel: 'Recharge & Breathe',
          icon: Coffee,
          primary: '#10B981',
          accent: '#34D399',
          glow: 'rgba(16, 185, 129, 0.38)',
          gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
          badgeBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
          ringColor: '#10B981',
          pulseColor: 'bg-emerald-400',
          tickActiveGrad: 'activeTickGreenGrad',
          btnGrad: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
          btnTextClass: 'text-white',
          btnGlow: '0 0 28px rgba(16, 185, 129, 0.45), 0 0 50px rgba(5, 150, 105, 0.25)'
        };
      case 'timer':
        return {
          name: 'timer',
          label: 'Countdown',
          subLabel: 'Timed Sprint',
          icon: Hourglass,
          primary: '#EA580C',
          accent: '#F97316',
          glow: 'rgba(234, 88, 12, 0.36)',
          gradient: 'from-orange-500 via-[#EA580C] to-[#C2410C]',
          badgeBg: 'bg-orange-50 dark:bg-orange-500/15 text-[#C2410C] dark:text-orange-300 border-orange-200/80 dark:border-orange-500/30',
          ringColor: '#EA580C',
          pulseColor: 'bg-orange-500',
          tickActiveGrad: 'activeTickAmberGrad',
          btnGrad: 'linear-gradient(135deg, #F97316 0%, #EA580C 55%, #C2410C 100%)',
          btnTextClass: 'text-white',
          btnGlow: '0 8px 24px rgba(234, 88, 12, 0.34), 0 0 42px rgba(249, 115, 22, 0.18)'
        };
      case 'stopwatch':
        return {
          name: 'stopwatch',
          label: 'Stopwatch',
          subLabel: 'Open Focus Flow',
          icon: StopwatchIcon,
          primary: '#8B5CF6',
          accent: '#A78BFA',
          glow: 'rgba(139, 92, 246, 0.40)',
          gradient: 'from-violet-400 via-purple-500 to-indigo-500',
          badgeBg: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
          ringColor: '#8B5CF6',
          pulseColor: 'bg-purple-400',
          tickActiveGrad: 'activeTickPurpleGrad',
          btnGrad: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
          btnTextClass: 'text-white',
          btnGlow: '0 0 28px rgba(139, 92, 246, 0.45), 0 0 50px rgba(124, 58, 237, 0.25)'
        };
      case 'pomodoro':
      default:
        return {
          name: 'pomodoro',
          label: 'Deep Focus',
          subLabel: 'Zero Distraction Flow',
          icon: GraduationCap,
          primary: '#F59E0B',
          accent: '#FBBF24',
          glow: 'rgba(245, 158, 11, 0.42)',
          gradient: 'from-amber-400 via-orange-500 to-amber-500',
          badgeBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
          ringColor: '#F59E0B',
          pulseColor: 'bg-amber-400',
          tickActiveGrad: 'activeTickAmberGrad',
          btnGrad: 'linear-gradient(135deg, #F97316 0%, #EA580C 55%, #C2410C 100%)',
          btnTextClass: 'text-white',
          btnGlow: '0 0 28px rgba(245, 158, 11, 0.45), 0 0 50px rgba(234, 88, 12, 0.25)'
        };
    }
  }, [session.mode, session.totalDurationSec]);

  // Adaptive background palette tailored cleanly to Warm Cream, Obsidian Night & Clean Light
  const bgThemeStyles = useMemo(() => {
    if (theme === 'warm-cream') {
      return {
        containerClass: 'bg-gradient-to-br from-[#FDF6E7] via-[#F6E9D0] to-[#EFE0C2] text-[#2D2414]',
        centerAura: 'radial-gradient(ellipse at 50% 45%, rgba(245, 158, 11, 0.16) 0%, rgba(246, 235, 212, 0.4) 42%, transparent 72%)',
        cornerAura1: 'radial-gradient(circle at 12% 10%, rgba(245, 158, 11, 0.14) 0%, transparent 55%)',
        cornerAura2: 'radial-gradient(circle at 88% 90%, rgba(234, 88, 12, 0.10) 0%, transparent 55%)',
        dotPattern: 'rgba(56, 55, 13, 0.04)',
        runningAura: 'rgba(245, 158, 11, 0.26)'
      };
    }

    if (isDark) {
      return {
        containerClass: 'bg-[#090B14] text-white',
        centerAura: `radial-gradient(ellipse at 50% 45%, ${modeTheme.glow.replace('0.42', '0.15').replace('0.38', '0.15').replace('0.40', '0.15')} 0%, rgba(16, 20, 36, 0.45) 45%, transparent 75%)`,
        cornerAura1: 'radial-gradient(circle at 10% 10%, rgba(245, 158, 11, 0.09) 0%, transparent 55%)',
        cornerAura2: 'radial-gradient(circle at 90% 90%, rgba(59, 130, 246, 0.09) 0%, transparent 55%)',
        dotPattern: 'rgba(255, 255, 255, 0.025)',
        runningAura: modeTheme.glow
      };
    }

    // Default Light (White & Warm Orange Studio)
    return {
      containerClass: 'bg-gradient-to-br from-white via-[#FFFBF6] to-[#FFF2E4] text-stone-900',
      centerAura: `radial-gradient(ellipse at 50% 45%, ${modeTheme.glow.replace('0.42', '0.11')} 0%, rgba(255, 244, 232, 0.55) 45%, transparent 74%)`,
      cornerAura1: 'radial-gradient(circle at 10% 10%, rgba(249, 115, 22, 0.11) 0%, transparent 55%)',
      cornerAura2: 'radial-gradient(circle at 90% 90%, rgba(251, 146, 60, 0.09) 0%, transparent 55%)',
      dotPattern: 'rgba(234, 88, 12, 0.045)',
      runningAura: modeTheme.glow.replace('0.42', '0.18')
    };
  }, [theme, isDark, modeTheme]);

  const hasHours = Number(hStr) > 0 || session.mode === 'stopwatch';

  const getTimerFontClass = () => {
    if (timerFont === 'orbitron') return 'font-orbitron tracking-wider';
    if (timerFont === 'jetbrains') return 'font-mono tracking-tight';
    return 'font-roboto-mono tracking-tight';
  };

  // 60-Division Watchmaker Precision Chronometer Ticks (Outer ring r=148..162 — Zero overlap with numerals!)
  const renderDialTicks = () => {
    const ticks = [];
    const cx = 180;
    const cy = 180;
    const totalTicks = 60;
    const activeCount = Math.round(progressPercent * totalTicks);

    for (let i = 0; i < totalTicks; i++) {
      const angleDeg = -90 + i * (360 / totalTicks);
      const angleRad = (angleDeg * Math.PI) / 180;

      const isCardinal = i % 15 === 0;
      const isFiveMin = i % 5 === 0;

      const outerR = 149;
      const innerR = isCardinal ? 137 : isFiveMin ? 140 : 143;

      const x1 = cx + innerR * Math.cos(angleRad);
      const y1 = cy + innerR * Math.sin(angleRad);
      const x2 = cx + outerR * Math.cos(angleRad);
      const y2 = cy + outerR * Math.sin(angleRad);

      const isActive = i <= activeCount && progressPercent > 0;

      ticks.push(
        <line
          key={`tick_${i}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={isActive ? `url(#${modeTheme.tickActiveGrad})` : 'currentColor'}
          strokeWidth={isCardinal ? 2.6 : isFiveMin ? 2 : 1.1}
          strokeLinecap="round"
          className={
            isActive
              ? 'transition-all duration-200'
              : isCardinal
              ? 'text-slate-400 dark:text-white/35 transition-colors'
              : isFiveMin
              ? 'text-slate-300 dark:text-white/20 transition-colors'
              : 'text-slate-200/90 dark:text-white/10 transition-colors'
          }
        />
      );
    }
    return ticks;
  };

  // Sub-timer Card 1: Today's Focus Checklist
  const renderTodayFocusCard = () => (
    <div className={`rounded-3xl ${cardBaseStyle} p-4 sm:p-5 space-y-3.5`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-xs ${
            isSepia
              ? 'bg-amber-500/15 text-amber-800 border border-amber-500/25'
              : 'bg-gradient-to-br from-orange-500 to-[#C2410C] text-white shadow-orange-500/25 dark:from-orange-500/20 dark:to-amber-500/10 dark:text-orange-300 dark:border dark:border-orange-500/25 dark:shadow-none'
          }`}>
            <Target className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black tracking-tight">Today&apos;s Focus</span>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
          isSepia
            ? 'bg-amber-500/15 text-amber-900 border-amber-500/25'
            : 'bg-orange-50 dark:bg-orange-500/15 text-[#C2410C] dark:text-orange-300 border-orange-200/80 dark:border-orange-500/30'
        }`}>
          {completedCount}/{totalTasksCount}
        </span>
      </div>

      {/* Gradient Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-orange-100/80 dark:bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] shadow-[0_0_10px_rgba(234,88,12,0.35)] transition-all duration-500"
          style={{ width: `${taskProgressPercent}%` }}
        />
      </div>

      {/* Task Checklist Items */}
      <div className="space-y-2 pt-0.5 max-h-48 overflow-y-auto no-scrollbar">
        {todayTasks.map((t, idx) => {
          const isDone = t.status === 'completed';
          const taskTitle = t.title || (t as any).topicName || `Study Target #${idx + 1}`;
          const isSelected = selectedTopicId === (t.topicId || t.id);
          return (
            <div
              key={t.id || idx}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl transition-all cursor-pointer group border ${
                isSelected
                  ? 'bg-gradient-to-r from-orange-50 to-amber-50/80 dark:from-orange-500/18 dark:to-amber-500/10 border-orange-400/70 dark:border-orange-500/45 shadow-xs'
                  : isSepia
                  ? 'bg-[#FAF2E4]/95 hover:bg-[#F5E8CF] border-[#E5D5B8]'
                  : 'bg-white/95 dark:bg-white/[0.04] hover:bg-orange-50/70 dark:hover:bg-white/[0.08] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_2px_rgba(234,88,12,0.03)]'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlannerTask(t.id);
                }}
                className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90 ${
                  isDone
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'border-2 border-amber-500/50 dark:border-amber-400/40 group-hover:border-amber-500'
                }`}
                title={isDone ? "Mark as in-progress" : "Mark as completed"}
              >
                {isDone && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </button>

              <span
                onClick={() => {
                  const targetId = t.topicId || t.id;
                  setSelectedTopicId(targetId);
                  const matching = allTopics.find(at => at.topic.id === targetId);
                  if (matching) {
                    setSessionTopic(matching.topic.id, matching.topic.name, matching.subjectName, matching.chapterName, matching.subjectColor);
                  } else {
                    setSessionTopic(targetId, taskTitle, t.subjectName);
                  }
                  soundManager.playClick();
                }}
                className={`text-xs font-semibold truncate select-none flex-1 ${
                  isDone
                    ? 'line-through opacity-55'
                    : isSelected
                    ? 'text-amber-600 dark:text-amber-400 font-black'
                    : ''
                }`}
              >
                {taskTitle}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  // Sub-timer Card 2: Current Focus Target Topic
  const renderCurrentTaskCard = () => (
    <div className={`rounded-3xl ${cardBaseStyle} p-4 sm:p-5 space-y-3`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-xs ${
            isSepia
              ? 'bg-amber-500/15 text-amber-800 border border-amber-500/25'
              : 'bg-gradient-to-br from-orange-500 to-[#C2410C] text-white shadow-orange-500/25 dark:from-orange-500/20 dark:to-amber-500/10 dark:text-orange-300 dark:border dark:border-orange-500/25 dark:shadow-none'
          }`}>
            <Target className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black tracking-tight">Current Target</span>
        </div>

        <button
          type="button"
          onClick={() => setIsTopicSearchOpen(true)}
          className="px-2.5 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer active:scale-95"
          title="Change Study Task"
          aria-label="Change Topic"
        >
          <Plus className="w-3 h-3" />
          <span>Switch</span>
        </button>
      </div>

      {/* Active Task Banner */}
      <div
        onClick={() => setIsTopicSearchOpen(true)}
        className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer group ${
          isSepia
            ? 'bg-[#FAF2E4]/95 border-[#E5D5B8] hover:border-amber-600/40'
            : 'bg-gradient-to-r from-white to-orange-50/60 dark:from-white/[0.04] dark:to-orange-500/[0.04] border-orange-200/80 dark:border-white/[0.09] hover:border-orange-400 dark:hover:border-orange-500/50 shadow-[0_1px_4px_rgba(234,88,12,0.05)]'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
          <div className="min-w-0">
            <span className="text-xs font-black block truncate">
              {selectedTopic ? selectedTopic.topic.name : 'Choose Topic to Focus'}
            </span>
            {selectedTopic?.subjectName && (
              <span className="text-[10px] opacity-65 block truncate">
                {selectedTopic.subjectName}
              </span>
            )}
          </div>
        </div>

        <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:text-amber-500 transition-all shrink-0 ml-2" />
      </div>
    </div>
  );

  // Sub-timer Card 3: Focus Music & Waveform Ambience (Clean 2x2 Grid — Zero Horizontal Clipping)
  const renderFocusMusicCard = () => (
    <div className={`rounded-3xl ${cardBaseStyle} p-4 sm:p-5 space-y-3`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-xs ${
            isSepia
              ? 'bg-amber-500/15 text-amber-800 border border-amber-500/25'
              : 'bg-gradient-to-br from-orange-500 to-[#C2410C] text-white shadow-orange-500/25 dark:from-orange-500/20 dark:to-amber-500/10 dark:text-orange-300 dark:border dark:border-orange-500/25 dark:shadow-none'
          }`}>
            <Music className="w-4 h-4" />
          </div>
          <h3 className="text-xs sm:text-sm font-black tracking-tight leading-tight">Focus Ambience</h3>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              haptics.selection();
              setActiveSound(activeSound === 'none' ? 'binaural' : 'none');
            }}
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold transition-all cursor-pointer border ${
              activeSound === 'none'
                ? 'bg-slate-500/15 text-slate-500 dark:text-slate-400 border-slate-500/20'
                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
            }`}
            title={activeSound === 'none' ? 'Enable Ambience' : 'Mute Ambience'}
          >
            {activeSound === 'none' ? 'Muted' : `${currentSoundTrack.label} On`}
          </button>
          <button
            type="button"
            onClick={handlePrevSound}
            className="p-1 rounded-lg opacity-60 hover:opacity-100 cursor-pointer active:scale-95"
            title="Previous Track"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNextSound}
            className="p-1 rounded-lg opacity-60 hover:opacity-100 cursor-pointer active:scale-95"
            title="Next Track"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2x2 Sound Grid (Replaces overflowing horizontal track list) */}
      <div className="grid grid-cols-2 gap-1.5">
        {SOUND_TRACKS.filter(t => t.id !== 'none').map(t => {
          const isSelected = activeSound === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                setActiveSound(isSelected ? 'none' : t.id);
              }}
              className={`py-2 px-2.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer border text-center truncate ${
                isSelected
                  ? 'bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] text-white font-black border-transparent shadow-[0_6px_14px_rgba(234,88,12,0.28)]'
                  : isSepia
                  ? 'bg-[#FAF2E4]/95 hover:bg-[#F5E8CF] border-[#E5D5B8] text-[#2D2414]'
                  : 'bg-white/95 dark:bg-white/[0.04] hover:bg-orange-50/75 dark:hover:bg-white/[0.08] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_2px_rgba(234,88,12,0.03)]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 16-Bar Animated Live Equalizer Waveform */}
      <div className={`h-8 flex items-center justify-center gap-1 px-3 py-1 rounded-xl border ${
        isSepia
          ? 'bg-[#FAF2E4]/70 border-[#E5D5B8]'
          : 'bg-black/[0.04] dark:bg-black/30 border-black/[0.05] dark:border-white/5'
      }`}>
        {[40, 75, 50, 90, 100, 45, 65, 85, 95, 55, 70, 80, 60, 90, 50, 75].map((h, idx) => (
          <span
            key={idx}
            className={`w-1 rounded-full bg-gradient-to-t from-amber-500 via-orange-500 to-amber-300 transition-all duration-300 ${
              isRunning && activeSound !== 'none' ? 'animate-bounce shadow-[0_0_6px_rgba(245,158,11,0.45)]' : 'h-2 opacity-30'
            }`}
            style={{
              height: isRunning && activeSound !== 'none' ? `${h}%` : '5px',
              animationDelay: `${(idx % 5) * 0.12}s`,
              animationDuration: '0.9s'
            }}
          />
        ))}
      </div>

      {/* Volume Slider */}
      <div className="flex items-center justify-between text-xs pt-0.5">
        <div className="flex items-center gap-2 w-full">
          <Volume2 className="w-3.5 h-3.5 opacity-60 shrink-0" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={soundVolume}
            onChange={e => setSoundVolume(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-300/70 dark:bg-white/15 rounded-lg appearance-none cursor-pointer accent-amber-500"
            title={`Volume: ${Math.round(soundVolume * 100)}%`}
          />
          <span className="text-[10px] font-mono opacity-75 shrink-0 w-7 text-right">
            {Math.round(soundVolume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );

  // Sub-timer Card 4: Advanced Session Stats 2x2 Bento Grid + Compact Timeline CTA
  const renderSessionStatsCard = () => (
    <div className={`rounded-3xl ${cardBaseStyle} p-4 sm:p-5 space-y-3.5 relative`}>
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <BarChart3 className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-black tracking-tight">Session Stats</span>
        </div>

        {/* Right: Date selector dropdown trigger */}
        <div className="flex items-center gap-1.5 relative">
          <button
            type="button"
            onClick={() => setIsDateDropdownOpen(prev => !prev)}
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-all cursor-pointer active:scale-95 ${
              isSepia
                ? 'bg-[#FAF2E4] hover:bg-[#F5E8CF] border-[#E2D1B3] text-[#2D2414]'
                : 'bg-slate-100/90 hover:bg-slate-200/80 dark:bg-white/[0.06] dark:hover:bg-white/10 border-slate-200 dark:border-white/10'
            }`}
            title="Switch date filter"
          >
            <span>{statsDateFilterLabel}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${isDateDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Date Dropdown Popover */}
          {isDateDropdownOpen && (
            <div
              className="absolute right-0 top-full mt-1.5 z-40 w-36 rounded-2xl bg-white dark:bg-[#16192B] border border-slate-200 dark:border-white/15 shadow-xl p-1.5 space-y-1 animate-scale-up"
              onClick={e => e.stopPropagation()}
            >
              {[
                { id: 'today', label: 'Today' },
                { id: 'yesterday', label: 'Yesterday' },
                { id: 'week', label: 'Last 7 Days' },
                { id: 'month', label: 'This Month' },
                { id: 'all', label: 'All Time' }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setStatsDateFilter(opt.id as any);
                    setIsDateDropdownOpen(false);
                  }}
                  className={`w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                    statsDateFilter === opt.id
                      ? 'bg-amber-500 text-slate-950 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span>{opt.label}</span>
                  {statsDateFilter === opt.id && <Check className="w-3 h-3 stroke-[3]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2x2 Bento Metrics */}
      <div className="grid grid-cols-2 gap-2">
        {/* Metric 1: Focus Time */}
        <div className={`p-2.5 rounded-2xl border ${
          isSepia
            ? 'bg-[#FAF2E4]/95 border-[#E5D5B8]'
            : 'bg-white/95 dark:bg-white/[0.04] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_3px_rgba(234,88,12,0.04)] transition-colors'
        }`}>
          <span className="text-[10px] font-bold uppercase opacity-60 block">Focus Time</span>
          <span className="text-sm sm:text-base font-black font-mono tabular-nums mt-0.5 block">
            {statsMetrics.focusTime}
          </span>
        </div>

        {/* Metric 2: Sessions */}
        <div className={`p-2.5 rounded-2xl border ${
          isSepia
            ? 'bg-[#FAF2E4]/95 border-[#E5D5B8]'
            : 'bg-white/95 dark:bg-white/[0.04] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_3px_rgba(234,88,12,0.04)] transition-colors'
        }`}>
          <span className="text-[10px] font-bold uppercase opacity-60 block">Sessions</span>
          <span className="text-sm sm:text-base font-black font-mono tabular-nums mt-0.5 block">
            {statsMetrics.sessionsCount} {statsMetrics.sessionsCount === 1 ? 'Log' : 'Logs'}
          </span>
        </div>

        {/* Metric 3: Focus Rate */}
        <div className={`p-2.5 rounded-2xl border ${
          isSepia
            ? 'bg-[#FAF2E4]/95 border-[#E5D5B8]'
            : 'bg-white/95 dark:bg-white/[0.04] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_3px_rgba(234,88,12,0.04)] transition-colors'
        }`}>
          <span className="text-[10px] font-bold uppercase opacity-60 block">Focus Rate</span>
          <span className="text-sm sm:text-base font-black font-mono text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5 block">
            {statsMetrics.focusRate}
          </span>
        </div>

        {/* Metric 4: Daily Goal */}
        <div className={`p-2.5 rounded-2xl border ${
          isSepia
            ? 'bg-[#FAF2E4]/95 border-[#E5D5B8]'
            : 'bg-white/95 dark:bg-white/[0.04] border-orange-100/90 hover:border-orange-300/80 dark:border-white/[0.08] shadow-[0_1px_3px_rgba(234,88,12,0.04)] transition-colors'
        }`}>
          <span className="text-[10px] font-bold uppercase opacity-60 block">Daily Goal</span>
          <span className="text-sm sm:text-base font-black font-mono text-amber-600 dark:text-amber-400 tabular-nums mt-0.5 block">
            {statsMetrics.dailyGoal}
          </span>
        </div>
      </div>

      {/* Compact Recent Log List (Only shown when logs exist) */}
      {filteredLogsForStats.length > 0 && (
        <div className="space-y-1.5 max-h-36 overflow-y-auto pr-0.5 no-scrollbar pt-1 border-t border-slate-200/70 dark:border-white/[0.08]">
          {filteredLogsForStats.slice(0, 2).map(log => (
            <div
              key={log.id}
              className={`p-2 rounded-xl border text-left space-y-0.5 ${
                isSepia
                  ? 'bg-[#FAF2E4]/75 border-[#E5D5B8]'
                  : 'bg-slate-50/80 dark:bg-black/25 border-slate-200/60 dark:border-white/5'
              }`}
            >
              <div className="flex items-center justify-between text-[10.5px]">
                <span className="font-mono font-bold opacity-75">
                  {log.formattedStartTime} → {log.formattedEndTime}
                </span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                  {log.durationMinutes}m
                </span>
              </div>
              <div className="text-xs font-bold truncate">
                {log.topicName || 'General Deep Study'}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sleek Timeline & History CTA */}
      <button
        type="button"
        onClick={() => {
          soundManager.playClick();
          setIsSessionHistoryModalOpen(true);
        }}
        className="w-full py-2 px-3 rounded-xl border border-orange-200/90 bg-gradient-to-r from-orange-50 to-amber-50/80 hover:from-orange-100/80 hover:to-amber-100/70 text-[#C2410C] shadow-2xs dark:border-orange-500/25 dark:from-orange-500/12 dark:to-amber-500/10 dark:hover:from-orange-500/20 dark:hover:to-amber-500/15 dark:text-orange-300 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>View Session Timeline &amp; Logs</span>
      </button>
    </div>
  );

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] w-full h-[100dvh] min-h-[100dvh] ${enableWallpaper ? (isDark ? 'bg-[#090A12] text-white' : isSepia ? 'bg-[#FAEED9] text-[#38370D]' : 'bg-[#F8FAFC] text-slate-900') : bgThemeStyles.containerClass} flex flex-col overflow-hidden font-sans select-none animate-fade-in transition-colors duration-500 pomodoro-focus-chamber`}
      onClick={e => e.stopPropagation()}
    >
      {/* 🌌 Contained Atmospheric Background System (Zero Bleed, Theme-Cohesive) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        {/* 🖼️ Realistic Study Desk Ambience Wallpaper (Dark, Sepia & Light) - 100% Crisp & Unobstructed */}
        {enableWallpaper && (
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
            {isDark ? (
              <img
                src={darkWallpaperChoice === 'night' ? "/focus-desk-night.png" : "/focus-desk-day.jpg"}
                alt="Dark Study Desk Ambience"
                className="w-full h-full object-cover object-center transform scale-[1.01] transition-all duration-700 ease-out"
                style={{
                  opacity: wallpaperOpacity,
                  filter: darkWallpaperChoice === 'night'
                    ? 'brightness(0.98) contrast(1.04) saturate(1.05)'
                    : 'brightness(0.72) contrast(1.15) saturate(0.95)'
                }}
              />
            ) : isSepia ? (
              <img
                src="/focus-desk-day.jpg"
                alt="Sepia Study Desk Ambience"
                className="w-full h-full object-cover object-center transform scale-[1.01] transition-all duration-700 ease-out"
                style={{
                  opacity: wallpaperOpacity,
                  filter: 'sepia(0.04) saturate(1.06) brightness(1.0) contrast(1.02)'
                }}
              />
            ) : (
              <img
                src="/focus-desk-day.jpg"
                alt="Daylight Study Desk Ambience"
                className="w-full h-full object-cover object-center transform scale-[1.01] transition-all duration-700 ease-out"
                style={{
                  opacity: wallpaperOpacity,
                  filter: 'brightness(1.0) contrast(1.02) saturate(1.04)'
                }}
              />
            )}

            {/* Balanced studio scrim over wallpaper to calm background visual noise & maximize card readability */}
            <div
              className={`absolute inset-0 pointer-events-none ${
                isDark
                  ? 'bg-[#090B14]/45 backdrop-blur-[2px]'
                  : isSepia
                  ? 'bg-[#FAF0DC]/35 backdrop-blur-[2px]'
                  : 'bg-[#F8FAFC]/30 backdrop-blur-[2px]'
              }`}
            />
          </div>
        )}

        {/* Procedural Atmospheric Vignettes - Only rendered when wallpaper is disabled to keep photo crystal clear */}
        {!enableWallpaper && (
          <>
            {/* 1. Primary Center Atmosphere Vignette */}
            <div
              className="absolute inset-0 transition-all duration-1000"
              style={{ background: bgThemeStyles.centerAura }}
            />

            {/* 2. Top-Left Ambient Radiance (Zero Viewport Bleed) */}
            <div
              className="absolute inset-0 transition-all duration-1000"
              style={{ background: bgThemeStyles.cornerAura1 }}
            />

            {/* 3. Bottom-Right Ambient Radiance (Zero Viewport Bleed) */}
            <div
              className="absolute inset-0 transition-all duration-1000"
              style={{ background: bgThemeStyles.cornerAura2 }}
            />

            {/* 4. Minimalist Precision Dot Grid Texture */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-500"
              style={{
                backgroundImage: `radial-gradient(${bgThemeStyles.dotPattern} 1px, transparent 1px)`,
                backgroundSize: '24px 24px'
              }}
            />
          </>
        )}

        {/* Active Chrono Dial Aura (Soft breathing glow centered on chronometer when running) */}
        {isRunning && (
          <div
            className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[340px] xs:w-[380px] sm:w-[480px] md:w-[540px] h-[340px] xs:h-[380px] sm:h-[480px] md:h-[540px] rounded-full blur-3xl pointer-events-none transition-all duration-1000 animate-pulse"
            style={{
              background: `radial-gradient(circle, ${bgThemeStyles.runningAura} 0%, transparent 70%)`,
              opacity: isDark ? 0.35 : 0.18
            }}
          />
        )}
      </div>

      {/* 1. TOP UTILITY HEADER (Clean, Responsive, Mobile-Stable - Hidden in Fullscreen) */}
      {!isBrowserFullscreen && (
        <header
          className={`relative z-30 shrink-0 h-14 sm:h-16 px-3.5 sm:px-8 border-b backdrop-blur-2xl flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(234,88,12,0.06)] ${
            isSepia
              ? 'bg-[#FFFBF2]/92 border-[#E2D1B3]'
              : 'bg-gradient-to-r from-white/95 via-[#FFFBF7]/95 to-[#FFF5EA]/95 dark:from-[#0B0E18]/90 dark:via-[#0B0E18]/90 dark:to-[#0B0E18]/90 border-orange-200/80 dark:border-white/[0.08]'
          }`}
        >
          {/* Left Branding */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white shadow-md shadow-orange-500/20 bg-gradient-to-br from-orange-500 to-[#C2410C] shrink-0">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <div className="truncate">
              <h1 className="text-xs sm:text-sm font-black tracking-tight text-stone-900 dark:text-white truncate">
                Focus Studio
              </h1>
            </div>
          </div>

          {/* Center Zen View Quick Switcher Pill (Desktop / Tablet) */}
          <div className="hidden sm:flex items-center">
            <button
              type="button"
              onClick={handleToggleSideCards}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer active:scale-95 border ${
                hideSideCards
                  ? 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-amber-500/20 dark:to-amber-500/15 text-orange-800 dark:text-amber-300 border-orange-300/80 dark:border-amber-500/40 shadow-xs'
                  : isSepia
                  ? 'bg-[#FFFDF8] hover:bg-[#FAF0DC] text-[#4A3B22] border-[#E2D1B3] shadow-2xs'
                  : 'bg-white/90 hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/10 text-stone-700 dark:text-slate-200 border-orange-200/80 dark:border-white/10 shadow-2xs'
              }`}
              title={hideSideCards ? "Switch to Studio View (Z)" : "Switch to Zen Clean View (Z)"}
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500 dark:text-amber-400" />
              <span>{hideSideCards ? 'Zen View Active' : 'Zen View'}</span>
            </button>
          </div>

          {/* Right Tools & Navigation */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className={`flex w-8 h-8 sm:w-9 sm:h-9 rounded-xl items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 border ${
                isBrowserFullscreen
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                  : 'bg-white/85 hover:bg-orange-50 dark:bg-white/[0.05] dark:hover:bg-white/10 text-stone-700 hover:text-orange-700 dark:text-slate-300 border-orange-200/80 dark:border-white/10'
              }`}
              title={isBrowserFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
              aria-label="Toggle Fullscreen"
            >
              {isBrowserFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Panoramic / Zen Background View (Hide/Show Side Cards) */}
            <button
              type="button"
              onClick={handleToggleSideCards}
              className={`flex w-8 h-8 sm:w-9 sm:h-9 rounded-xl items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 border ${
                hideSideCards
                  ? 'bg-gradient-to-br from-[#CC4309] to-[#B83908] dark:from-amber-500 dark:to-orange-600 text-white dark:text-slate-950 border-orange-500 shadow-md shadow-orange-500/25'
                  : 'bg-white/85 hover:bg-orange-50 dark:bg-white/[0.05] dark:hover:bg-white/10 text-stone-700 hover:text-orange-700 dark:text-slate-300 border-orange-200/80 dark:border-white/10'
              }`}
              title={hideSideCards ? "Show Side Cards (Z)" : "Panoramic Background View (Z)"}
              aria-label="Toggle Side Cards"
            >
              {hideSideCards ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>

            {/* Ambience Theme Toggle (Dark / Sepia / Light) */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                toggleTheme();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/85 hover:bg-orange-50 dark:bg-white/[0.05] dark:hover:bg-white/10 text-stone-700 hover:text-orange-700 dark:text-slate-300 border border-orange-200/80 dark:border-white/10 flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
              title={
                theme === 'dark'
                  ? 'Switch to Day Ambience (D)'
                  : theme === 'light'
                  ? 'Switch to Sepia Ambience (D)'
                  : 'Switch to Night Ambience (D)'
              }
              aria-label="Toggle Ambience Mode"
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-indigo-400" />
              ) : theme === 'warm-cream' ? (
                <Coffee className="w-4 h-4 text-amber-600" />
              ) : (
                <Sun className="w-4 h-4 text-orange-600" />
              )}
            </button>

            {/* Picture-in-Picture (Hidden on small mobile screens) */}
            <button
              type="button"
              onClick={async () => {
                soundManager.playClick();
                if (isPiPActive) {
                  await exitPictureInPicture();
                } else {
                  await requestPictureInPicture();
                }
              }}
              className={`hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-xl items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 border ${
                isPiPActive
                  ? 'bg-gradient-to-br from-[#CC4309] to-[#B83908] text-white border-orange-500 shadow-md'
                  : 'bg-white/85 hover:bg-orange-50 dark:bg-white/[0.05] dark:hover:bg-white/10 text-stone-700 hover:text-orange-700 dark:text-slate-300 border-orange-200/80 dark:border-white/10'
              }`}
              title="Popout Floating Window"
              aria-label="Picture-in-Picture"
            >
              <PictureInPicture2 className="w-4 h-4" />
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setIsSettingsOpen(prev => !prev);
              }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer active:scale-95 border ${
                isSettingsOpen
                  ? 'bg-gradient-to-br from-[#CC4309] to-[#B83908] text-white border-orange-500 shadow-md'
                  : 'bg-white/85 hover:bg-orange-50 dark:bg-white/[0.05] dark:hover:bg-white/10 text-stone-700 hover:text-orange-700 dark:text-slate-300 border-orange-200/80 dark:border-white/10 shadow-2xs'
              }`}
              title="Timer Settings"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Close / Exit */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                if (isRunning || isPaused) {
                  showFloatingOverlay();
                }
                onClose();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow-2xs"
              title="Exit Focus Mode (Esc)"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>
      )}

      {/* Floating Exit Fullscreen Button (Only appears in fullscreen mode for quick exit) */}
      {isBrowserFullscreen && (
        <button
          type="button"
          onClick={handleToggleFullscreen}
          className="fixed top-4 right-4 z-50 p-2.5 rounded-2xl bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/15 opacity-40 hover:opacity-100 transition-all cursor-pointer shadow-xl active:scale-95 group"
          title="Exit Fullscreen (F / Esc)"
          aria-label="Exit Fullscreen"
        >
          <Minimize2 className="w-4 h-4 transition-transform group-hover:scale-110" />
        </button>
      )}

      {/* 2. MAIN CONTENT (Ultra-Stable, Single-Viewport Fit in Zen View, Zero-Jank) */}
      <main
        className={`pomodoro-focus-main focus-chamber-main flex-1 min-h-0 relative z-20 ${
          isBrowserFullscreen || hideSideCards
            ? 'overflow-hidden flex flex-col justify-between items-center px-3.5 sm:px-6 py-2 sm:py-3 w-full h-full max-w-5xl mx-auto'
            : 'overflow-y-auto no-scrollbar px-3.5 sm:px-6 py-3 sm:py-4 space-y-4 max-w-7xl mx-auto w-full pb-8 sm:pb-6'
        }`}
        style={{
          backgroundColor: 'transparent',
          backgroundImage: 'none'
        }}
      >
        
        {/* TOP SEGMENTED CAPSULE BAR (Unified Studio Preset Control) */}
        {!isBrowserFullscreen && (
          <div className="flex items-center justify-center px-1 shrink-0">
            <div
              className={`inline-flex items-center p-1 sm:p-1.5 rounded-full border backdrop-blur-2xl shadow-sm max-w-full overflow-x-auto no-scrollbar gap-1 sm:gap-1.5 ${
                isSepia
                  ? 'bg-[#FFFDF8]/92 border-[#E2D1B3]'
                  : 'bg-white/95 dark:bg-[#101424]/90 border-orange-200/85 dark:border-white/12 shadow-[0_8px_24px_-6px_rgba(234,88,12,0.10)]'
              }`}
            >
              {[
                { id: 'focus', label: 'Focus', icon: GraduationCap, mins: focusDurationMinutes, mode: 'pomodoro' as TimerMode },
                { id: 'short', label: 'Short Break', icon: Coffee, mins: 5, mode: 'break' as TimerMode },
                { id: 'long', label: 'Long Break', icon: TreePine, mins: 15, mode: 'break' as TimerMode },
                { id: 'custom', label: 'Custom', icon: Settings, mins: customTimerMinutes, mode: 'timer' as TimerMode }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = (tab.id === 'focus' && session.mode === 'pomodoro') ||
                  (tab.id === 'short' && session.mode === 'break' && session.totalDurationSec <= 10 * 60) ||
                  (tab.id === 'long' && session.mode === 'break' && session.totalDurationSec > 10 * 60) ||
                  (tab.id === 'custom' && session.mode === 'timer');

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      haptics.selection();
                      if (tab.id === 'custom') {
                        setIsSettingsOpen(true);
                      } else {
                        setSessionMode(tab.mode, tab.mins);
                      }
                    }}
                    className={`flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer active:scale-95 shrink-0 whitespace-nowrap ${
                      isActive
                        ? `${modeTheme.btnTextClass} font-black shadow-md`
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/[0.08]'
                    }`}
                    style={{
                      background: isActive ? modeTheme.btnGrad : undefined,
                      boxShadow: isActive ? `0 4px 14px ${modeTheme.glow}` : undefined
                    }}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden xs:inline">{tab.label}</span>
                    <span className="xs:hidden">{tab.id === 'short' ? 'Short' : tab.id === 'long' ? 'Long' : tab.label}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? modeTheme.btnTextClass === 'text-slate-950'
                          ? 'bg-black/15 text-slate-950'
                          : 'bg-white/20 text-white'
                        : 'bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}>
                      {tab.mins}m
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3-COLUMN STUDIO LAYOUT ON DESKTOP / STABLE STACK ON MOBILE */}
        <div className={`w-full items-center ${
          isBrowserFullscreen || hideSideCards
            ? 'flex-1 min-h-0 flex flex-col items-center justify-center my-auto'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6'
        }`}>
          
          {/* 🎯 CENTER COLUMN: HERO 3D CHRONOMETER DIAL */}
          <div className={`flex flex-col items-center justify-center ${
            isBrowserFullscreen || hideSideCards
              ? 'w-full my-auto'
              : 'lg:col-span-6 order-1 lg:order-2 my-1 sm:my-3'
          }`}>
            
            {/* 3D Elevated Chronograph Chassis */}
            <div
              onClick={handleTogglePlay}
              className={`relative rounded-full ${
                enableWallpaper
                  ? 'bg-gradient-to-b from-white/95 via-white/85 to-orange-50/90 dark:from-[#111426]/90 dark:via-[#0D0F1E]/85 dark:to-[#070810]/90 backdrop-blur-3xl'
                  : 'bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF4E8] dark:from-[#121424] dark:via-[#0E101D] dark:to-[#080912]'
              } shadow-[0_28px_70px_-15px_rgba(234,88,12,0.16),0_10px_25px_-5px_rgba(15,23,42,0.06),inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(234,88,12,0.05)] dark:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] ring-1 ring-orange-200/80 dark:ring-white/10 flex items-center justify-center p-3 sm:p-5 transition-all duration-500 cursor-pointer select-none group/chassis aspect-square shrink-0 ${
                isBrowserFullscreen || hideSideCards
                  ? 'w-[clamp(270px,46vh,435px)] h-[clamp(270px,46vh,435px)]'
                  : 'w-[min(86vw,340px)] h-[min(86vw,340px)] sm:w-[370px] sm:h-[370px] lg:w-[388px] lg:h-[388px] xl:w-[412px] xl:h-[412px]'
              } ${
                isRunning ? 'ring-2 sm:ring-4 ring-offset-2 dark:ring-offset-black' : ''
              }`}
              style={{
                borderColor: isRunning ? modeTheme.primary : undefined,
                boxShadow: isRunning ? `0 0 50px ${modeTheme.glow}` : undefined
              }}
              title={isRunning ? "Click to Pause (Space)" : "Click to Start (Space)"}
            >
              {/* Native Semantic Progress Foundation for Assistive Tech */}
              <progress
                value={Math.round(progressPercent * 100)}
                max={100}
                aria-label={`${modeTheme.label} progress`}
                aria-valuetext={`${hasHours ? `${hStr}:` : ''}${mStr}:${sStr} remaining, ${Math.round(progressPercent * 100)}% complete`}
                className="sr-only"
              />

              {/* Secondary precision bezel groove */}
              <div className="absolute inset-2 sm:inset-3 rounded-full border border-orange-200/60 dark:border-white/[0.06] pointer-events-none" />

              {/* SVG 360x360 Chronometer Gauge */}
              <svg aria-hidden="true" className="w-full h-full overflow-visible" viewBox="0 0 360 360">
                <defs>
                  {/* Mode Gradients */}
                  <linearGradient id="activeTickBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D2FF" />
                    <stop offset="50%" stopColor="#0066FF" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>

                  <linearGradient id="activeTickGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="50%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>

                  <linearGradient id="activeTickAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCD34D" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>

                  <linearGradient id="activeTickPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="50%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>

                  {/* Glass Specular Reflection Gradient */}
                  <linearGradient id="sapphireGlassSheen" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.10" />
                    <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.01" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>

                  <filter id="dialSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>

                  <filter id="laserHalo" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Outer Micro-Bezel Circle */}
                <circle
                  cx="180"
                  cy="180"
                  r="174"
                  fill="none"
                  className="stroke-orange-200/75 dark:stroke-white/10"
                  strokeWidth="1.2"
                />

                {/* 60 Precision Radial Watchmaking Ticks */}
                {renderDialTicks()}

                {/* Cardinal Numeral Markers (Placed on outer dial r=162 — Zero overlap with center timer!) */}
                <text x="180" y="22" textAnchor="middle" className="text-[10px] font-mono font-black tracking-widest fill-stone-500 dark:fill-white/45 select-none">60</text>
                <text x="342" y="183.5" textAnchor="middle" className="text-[10px] font-mono font-black tracking-widest fill-stone-500 dark:fill-white/45 select-none">15</text>
                <text x="180" y="344" textAnchor="middle" className="text-[10px] font-mono font-black tracking-widest fill-stone-500 dark:fill-white/45 select-none">30</text>
                <text x="18" y="183.5" textAnchor="middle" className="text-[10px] font-mono font-black tracking-widest fill-stone-500 dark:fill-white/45 select-none">45</text>

                {/* Concentric Lathe Sunburst Rings (Swiss Chronometer Texture) */}
                <circle cx="180" cy="180" r="108" fill="none" className="stroke-orange-200/55 dark:stroke-white/[0.05]" strokeWidth="0.9" />
                <circle cx="180" cy="180" r="92" fill="none" className="stroke-orange-200/45 dark:stroke-white/[0.04]" strokeWidth="0.8" />

                {/* Continuous Liquid-Laser Progress Track (Radius = 127, Circumference = 797.96) */}
                <circle
                  cx="180"
                  cy="180"
                  r="127"
                  fill="none"
                  className="stroke-orange-100 dark:stroke-white/10"
                  strokeWidth="5.5"
                />

                {/* Active Dynamic Progress Arc */}
                <circle
                  cx="180"
                  cy="180"
                  r="127"
                  fill="none"
                  stroke={`url(#${modeTheme.tickActiveGrad})`}
                  strokeWidth="5.5"
                  strokeDasharray={797.96}
                  strokeDashoffset={797.96 * (1 - progressPercent)}
                  strokeLinecap="round"
                  transform="rotate(-90 180 180)"
                  className="transition-all duration-300"
                  filter="url(#laserHalo)"
                />

                {/* Glowing Laser Comet Head */}
                {progressPercent > 0.003 && (
                  <g className="transition-all duration-150">
                    <circle
                      cx={180 + 127 * Math.cos((-90 + progressPercent * 360) * (Math.PI / 180))}
                      cy={180 + 127 * Math.sin((-90 + progressPercent * 360) * (Math.PI / 180))}
                      r="7.5"
                      fill={modeTheme.primary}
                      opacity="0.6"
                      filter="url(#dialSoftGlow)"
                    />
                    <circle
                      cx={180 + 127 * Math.cos((-90 + progressPercent * 360) * (Math.PI / 180))}
                      cy={180 + 127 * Math.sin((-90 + progressPercent * 360) * (Math.PI / 180))}
                      r="3.2"
                      fill="#FFFFFF"
                    />
                  </g>
                )}

                {/* Sapphire Glass Specular Sheen Arc */}
                <path
                  d="M 50 160 A 130 130 0 0 1 310 160 Z"
                  fill="url(#sapphireGlassSheen)"
                  className="pointer-events-none select-none"
                />
              </svg>

              {/* Inside Disc Typography & Status Display */}
              <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none px-4">
                
                {/* Header Mode Pill */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider mb-1 sm:mb-2 border shadow-2xs ${modeTheme.badgeBg}`}>
                  <modeTheme.icon className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{modeTheme.label}</span>
                </div>

                {/* Giant Bold Digits (Dynamic Typography) */}
                <div className={`my-1 sm:my-1.5 flex items-baseline justify-center ${getTimerFontClass()} tabular-nums`}>
                  {hasHours ? (
                    <div className="flex items-baseline justify-center gap-0.5">
                      <span className="text-[clamp(1.35rem,2vw,2.1rem)] font-extrabold opacity-45 text-slate-700 dark:text-slate-300">
                        {hStr}:
                      </span>
                      <span className="text-[clamp(2rem,2.85vw,3.1rem)] font-black text-slate-950 dark:text-white drop-shadow-sm">
                        {mStr}
                      </span>
                      <span className={`text-[clamp(1.7rem,2.45vw,2.65rem)] font-black px-0.5 transition-colors ${isRunning ? 'animate-pulse text-orange-500' : 'text-slate-400 dark:text-slate-500'}`}>
                        :
                      </span>
                      <span className="text-[clamp(2rem,2.85vw,3.1rem)] font-black text-slate-950 dark:text-white drop-shadow-sm">
                        {sStr}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-center gap-0.5">
                      <span className="text-[clamp(2.4rem,3.3vw,3.7rem)] font-black text-slate-950 dark:text-white drop-shadow-sm">
                        {mStr}
                      </span>
                      <span className={`text-[clamp(2rem,2.8vw,3.15rem)] font-black px-0.5 transition-colors ${isRunning ? 'animate-pulse text-orange-500' : 'text-slate-400 dark:text-slate-500'}`}>
                        :
                      </span>
                      <span className="text-[clamp(2.4rem,3.3vw,3.7rem)] font-black text-slate-950 dark:text-white drop-shadow-sm">
                        {sStr}
                      </span>
                    </div>
                  )}
                </div>

                {/* Live Status Badge Pill */}
                <div className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1 rounded-full bg-white/80 dark:bg-white/[0.08] border border-slate-200/80 dark:border-white/12 mt-1.5 sm:mt-2 shadow-[0_2px_8px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isRunning
                        ? `${modeTheme.pulseColor} animate-ping`
                        : isPaused
                        ? 'bg-amber-400'
                        : 'bg-emerald-500'
                    }`}
                  />
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    {isRunning
                      ? session.mode === 'stopwatch'
                        ? 'Running'
                        : `${Math.round(progressPercent * 100)}% Complete`
                      : isPaused
                      ? 'Paused'
                      : 'Ready'}
                  </span>
                </div>
              </div>
            </div>

            {/* Zen Mode Study Goal Pill */}
            {hideSideCards && (
              <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-white to-[#FFF7ED] dark:from-[#12162A] dark:to-[#12162A] border border-orange-200/90 dark:border-white/10 backdrop-blur-xl shadow-xs text-xs font-semibold text-stone-800 dark:text-slate-200 animate-fade-in max-w-sm shrink-0">
                <span className="w-2 h-2 rounded-full bg-orange-500 dark:bg-amber-400 animate-pulse shrink-0" />
                <span className="text-stone-500 dark:text-slate-400 font-medium shrink-0">Focusing:</span>
                <span className="truncate font-bold text-stone-900 dark:text-white">
                  {selectedTopic ? selectedTopic.topic.name : session.topicName || (todayTasks.length > 0 ? todayTasks[0].title : 'General Study Session')}
                </span>
              </div>
            )}

            {/* TACTILE HARDWARE DOCK & MODE CONTROLS */}
            <div className={`transition-all duration-300 shrink-0 ${
              isBrowserFullscreen
                ? 'fixed bottom-8 left-1/2 -translate-x-1/2 z-40 opacity-0 hover:opacity-100 focus-within:opacity-100 flex flex-col items-center gap-2.5'
                : 'flex flex-col items-center gap-2 sm:gap-2.5 mt-2 sm:mt-3 w-full'
            }`}>
              {/* Hardware Button Dock: Reset | -1m | Play/Pause | +5m | Stop */}
              <div
                className={`inline-flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-full border backdrop-blur-2xl shadow-[0_14px_34px_-8px_rgba(234,88,12,0.16)] dark:shadow-lg ${
                  isSepia
                    ? 'bg-[#FFFDF8]/92 border-[#E2D1B3]'
                    : 'bg-gradient-to-b from-white to-[#FFF8F1] dark:from-[#101424]/90 dark:to-[#101424]/90 border-orange-200/85 dark:border-white/12'
                }`}
              >
                
                {/* Reset / Rewind */}
                <button
                  type="button"
                  onClick={handleResetOrStop}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] text-stone-700 hover:text-orange-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-95 group border border-orange-200/80 dark:border-white/10 shadow-2xs"
                  title="Reset Timer (R)"
                  aria-label="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4 group-hover:-rotate-90 transition-transform duration-300" />
                </button>

                {/* Quick -1m (when idle) */}
                {session.status === 'idle' && (
                  <button
                    type="button"
                    onClick={() => handleAddMinutes(-1)}
                    className="px-2.5 h-8 rounded-full bg-white hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] text-[11px] font-mono font-bold text-stone-700 hover:text-orange-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90 border border-orange-200/80 dark:border-white/10 shadow-2xs"
                    title="Subtract 1 minute"
                  >
                    -1m
                  </button>
                )}

                {/* HERO PLAY/PAUSE TRIGGER BUTTON */}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className={`relative group w-14 h-14 sm:w-15 sm:h-15 rounded-full flex items-center justify-center ${
                    isRunning ? 'text-white' : modeTheme.btnTextClass
                  } transition-all cursor-pointer active:scale-92 shadow-xl p-1`}
                  style={{
                    background: isRunning
                      ? 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)'
                      : modeTheme.btnGrad,
                    boxShadow: isRunning
                      ? '0 0 28px rgba(239, 68, 68, 0.45), inset 0 1px 2px rgba(255, 255, 255, 0.4)'
                      : `${modeTheme.btnGlow}, inset 0 1.5px 2px rgba(255, 255, 255, 0.4)`
                  }}
                  title={isRunning ? "Pause (Space)" : "Start (Space)"}
                  aria-label={isRunning ? "Pause Timer" : "Start Timer"}
                >
                  <span className="absolute inset-1 rounded-full border border-white/30 pointer-events-none" />
                  
                  {isRunning ? (
                    <Pause className="w-6 h-6 fill-current drop-shadow-xs" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5 drop-shadow-xs" />
                  )}
                </button>

                {/* Quick +5m Nudge */}
                <button
                  type="button"
                  onClick={() => handleAddMinutes(5)}
                  className="px-2.5 h-8 rounded-full bg-white hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] text-[11px] font-mono font-bold text-stone-700 hover:text-orange-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-90 border border-orange-200/80 dark:border-white/10 shadow-2xs"
                  title="Add 5 minutes"
                >
                  +5m
                </button>

                {/* Stop / End Session */}
                <button
                  type="button"
                  onClick={handleResetOrStop}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-orange-50 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] text-stone-700 hover:text-orange-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer active:scale-95 border border-orange-200/80 dark:border-white/10 shadow-2xs"
                  title="Stop Session"
                  aria-label="Stop Session"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>

              {/* Mode Selector Capsule (Pomodoro | Countdown | Stopwatch — Subtle Unified Studio Pill) */}
              {!isBrowserFullscreen && (
                <div className="w-[calc(100%-2rem)] max-w-xs sm:max-w-sm pointer-events-auto">
                  <div
                    className={`flex items-center p-1 rounded-full border shadow-sm backdrop-blur-2xl ${
                      isSepia
                        ? 'bg-[#FFFDF8]/92 border-[#E2D1B3]'
                        : 'bg-white/95 dark:bg-[#101424]/90 border-orange-200/85 dark:border-white/12'
                    }`}
                  >
                    {[
                      { id: 'pomodoro', label: 'Pomodoro', icon: Zap, mode: 'pomodoro' },
                      { id: 'countdown', label: 'Countdown', icon: Hourglass, mode: 'timer' },
                      { id: 'stopwatch', label: 'Stopwatch', icon: StopwatchIcon, mode: 'stopwatch' },
                    ].map(tool => {
                      const Icon = tool.icon;
                      const isActive = (tool.id === 'pomodoro' && session.mode === 'pomodoro') ||
                        (tool.id === 'countdown' && session.mode === 'timer') ||
                        (tool.id === 'stopwatch' && session.mode === 'stopwatch');

                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            haptics.selection();
                            if (tool.id === 'countdown') {
                              setSessionMode('timer', customTimerMinutes);
                            } else if (tool.id === 'stopwatch') {
                              setSessionMode('stopwatch', 0);
                            } else {
                              setSessionMode('pomodoro', focusDurationMinutes);
                            }
                          }}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer active:scale-95 whitespace-nowrap ${
                            isActive
                              ? 'bg-gradient-to-r from-[#CC4309] to-[#B83908] dark:from-amber-500/20 dark:to-amber-500/15 text-white dark:text-amber-300 border border-[#C2410C] dark:border-amber-500/35 font-black shadow-2xs'
                              : 'text-stone-600 dark:text-slate-400 hover:text-orange-800 dark:hover:text-white hover:bg-orange-50 dark:hover:bg-white/[0.06] border border-transparent'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{tool.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Keyboard Shortcut Hint (Desktop only) */}
              {!isBrowserFullscreen && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] font-medium text-stone-500 dark:text-slate-500">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-white/10 border border-orange-200/80 dark:border-white/10 text-stone-700 dark:text-slate-300 font-mono text-[10px]">Space</kbd> {isRunning ? 'pause' : 'start'} · <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-white/10 border border-orange-200/80 dark:border-white/10 text-stone-700 dark:text-slate-300 font-mono text-[10px]">R</kbd> reset · <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-white/10 border border-orange-200/80 dark:border-white/10 text-stone-700 dark:text-slate-300 font-mono text-[10px]">Z</kbd> zen view
                </span>
              )}

              {/* Mobile Live Flow Indicator Pill (Mobile only) */}
              {!isBrowserFullscreen && (
                <div className="sm:hidden flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/10 text-[11px] font-bold text-slate-700 dark:text-slate-200 shadow-2xs">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: modeTheme.primary }} />
                  <span>
                    {isRunning
                      ? session.mode === 'stopwatch'
                        ? 'Stopwatch'
                        : 'Focusing'
                      : isPaused
                      ? 'Paused'
                      : 'Ready'}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600">•</span>
                  <span className="text-slate-500 dark:text-slate-400 font-mono">
                    {completedCount}/{totalTasksCount} Tasks
                  </span>
                </div>
              )}
            </div>

            {/* MOBILE SUB-TIMER DECK (Sleek Segmented Tabs for Tasks, Ambience, and Stats) */}
            {!isBrowserFullscreen && !hideSideCards && (
              <div className="lg:hidden w-full max-w-md mx-auto space-y-3 pt-3 animate-fade-in">
                {/* Mobile Segmented Switcher */}
                <div className="flex items-center justify-center">
                  <div
                    className={`flex items-center p-1 rounded-2xl border shadow-sm backdrop-blur-2xl w-full gap-1 ${
                      isSepia
                        ? 'bg-[#FFFDF8]/92 border-[#E2D1B3]'
                        : 'bg-white/90 dark:bg-[#101424]/90 border-slate-200/80 dark:border-white/12'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setMobileTab('tasks');
                      }}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        mobileTab === 'tasks'
                          ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Target className="w-3.5 h-3.5" />
                      <span>Tasks ({completedCount}/{totalTasksCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setMobileTab('music');
                      }}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        mobileTab === 'music'
                          ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span>Ambience</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setMobileTab('stats');
                      }}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        mobileTab === 'stats'
                          ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>Stats</span>
                    </button>
                  </div>
                </div>

                {/* Mobile Tab 1: Tasks */}
                {mobileTab === 'tasks' && (
                  <div className="space-y-3 animate-fade-in">
                    {renderCurrentTaskCard()}
                    {renderTodayFocusCard()}
                  </div>
                )}

                {/* Mobile Tab 2: Ambience */}
                {mobileTab === 'music' && (
                  <div className="animate-fade-in">
                    {renderFocusMusicCard()}
                  </div>
                )}

                {/* Mobile Tab 3: Stats */}
                {mobileTab === 'stats' && (
                  <div className="animate-fade-in">
                    {renderSessionStatsCard()}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ◀️ LEFT COLUMN (Desktop Studio Layout): Today's Focus & Ambience */}
          {!isBrowserFullscreen && !hideSideCards && (
            <div className="hidden lg:block lg:col-span-3 space-y-4 order-2 lg:order-1 animate-fade-in">
              {renderTodayFocusCard()}
              {renderFocusMusicCard()}
            </div>
          )}

          {/* ▶️ RIGHT COLUMN (Desktop Studio Layout): Session Stats & Current Task */}
          {!isBrowserFullscreen && !hideSideCards && (
            <div className="hidden lg:block lg:col-span-3 space-y-4 order-3 animate-fade-in">
              {renderSessionStatsCard()}
              {renderCurrentTaskCard()}
            </div>
          )}
        </div>
      </main>

      {/* TOPIC SEARCH MODAL OVERLAY */}
      {isTopicSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#131522] border border-slate-200 dark:border-white/15 shadow-2xl p-5 space-y-3 animate-scale-up text-slate-900 dark:text-white">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <h3 className="text-sm font-black">Choose Study Target Topic</h3>
              <button
                type="button"
                onClick={() => setIsTopicSearchOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search topic or subject..."
                value={topicSearchTerm}
                onChange={e => setTopicSearchTerm(e.target.value)}
                autoFocus
                className="w-full bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="max-h-60 overflow-y-auto space-y-1 no-scrollbar">
              {filteredTopics.length === 0 ? (
                <div className="p-3 text-center text-xs text-slate-400">No matching topics found</div>
              ) : (
                filteredTopics.map(t => (
                  <button
                    key={t.topic.id}
                    type="button"
                    onClick={() => {
                      setSelectedTopicId(t.topic.id);
                      setSessionTopic(t.topic.id, t.topic.name, t.subjectName, t.chapterName, t.subjectColor);
                      setIsTopicSearchOpen(false);
                      soundManager.playClick();
                    }}
                    className={`w-full p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.08] flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                      selectedTopicId === t.topic.id ? 'bg-[#0066FF]/15 text-[#0066FF] dark:text-[#38BDF8] font-bold' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="truncate">{t.topic.name}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono ml-2 shrink-0">{t.subjectName}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROTOCOL SETTINGS MODAL */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#131522] border border-slate-200 dark:border-white/15 shadow-2xl p-6 space-y-4 animate-scale-up text-slate-900 dark:text-white">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#0066FF]" />
                <h3 className="text-sm font-black">Timer Protocols</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Focus Duration</span>
                  <span className="font-mono text-[#0066FF] dark:text-[#38BDF8]">{focusDurationMinutes} min</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="120"
                  step="5"
                  value={focusDurationMinutes}
                  onChange={e => setFocusDurationMinutes(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-white/15 rounded-lg appearance-none cursor-pointer accent-[#0066FF]"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Break Duration</span>
                  <span className="font-mono text-amber-500">{breakDurationMinutes} min</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  step="1"
                  value={breakDurationMinutes}
                  onChange={e => setBreakDurationMinutes(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-white/15 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Custom Countdown Duration</span>
                  <span className="font-mono text-emerald-500">{customTimerMinutes} min</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="180"
                  step="5"
                  value={customTimerMinutes}
                  onChange={e => setCustomTimerMinutes(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-white/15 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Timer Digits Typography
                </label>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
                  {[
                    { id: 'jetbrains', label: 'Executive', sub: 'Clean Open 0', fontClass: 'font-mono' },
                    { id: 'roboto-mono', label: 'Digital', sub: 'Pure Round 0', fontClass: 'font-roboto-mono' },
                    { id: 'orbitron', label: 'Orbitron', sub: 'Futuristic', fontClass: 'font-orbitron' }
                  ].map(f => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        handleSelectTimerFont(f.id as TimerFontFamily);
                        soundManager.playClick();
                        haptics.selection();
                      }}
                      className={`px-1.5 py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                        timerFont === f.id
                          ? 'bg-white dark:bg-[#1E2235] text-[#0066FF] dark:text-[#38BDF8] shadow-xs font-black border border-blue-500/30'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span className={`block text-xs ${f.fontClass} font-bold leading-tight`}>{f.label}</span>
                      <span className="block text-[9px] text-slate-400 dark:text-slate-500 leading-tight mt-0.5">{f.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Study Desk Ambience Wallpaper Toggle */}
              <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block font-bold text-xs text-slate-900 dark:text-white">Study Desk Wallpaper</span>
                    <span className="block text-[10px] text-slate-400 dark:text-slate-500">Realistic study desk background</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleWallpaper}
                    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      enableWallpaper ? 'bg-[#0066FF] justify-end' : 'bg-slate-300 dark:bg-white/20 justify-start'
                    }`}
                    title={enableWallpaper ? "Disable Desk Wallpaper" : "Enable Desk Wallpaper"}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>

                {/* Wallpaper Opacity Interactive Slider & Quick Presets */}
                {enableWallpaper && (
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        Background Opacity
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-[#0066FF] dark:text-[#38BDF8]">
                        {Math.round(wallpaperOpacity * 100)}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0.30"
                      max="1.0"
                      step="0.05"
                      value={wallpaperOpacity}
                      onChange={(e) => handleSetWallpaperOpacity(parseFloat(e.target.value))}
                      className="w-full accent-[#0066FF] h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg cursor-pointer"
                    />

                    {/* Quick Opacity Presets */}
                    <div className="grid grid-cols-4 gap-1 pt-0.5">
                      {[
                        { label: '50%', val: 0.50 },
                        { label: '75%', val: 0.75 },
                        { label: '90%', val: 0.90 },
                        { label: '100%', val: 1.0 }
                      ].map(preset => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            handleSetWallpaperOpacity(preset.val);
                            soundManager.playClick();
                            haptics.selection();
                          }}
                          className={`py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                            Math.abs(wallpaperOpacity - preset.val) < 0.03
                              ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-xs'
                              : 'bg-white dark:bg-white/[0.05] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Dark Mode Wallpaper Switcher */}
                {isDark && enableWallpaper && (
                  <div className="pt-1">
                    <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Dark Mode Wallpaper Style:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => handleSelectDarkWallpaper('day')}
                        className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          darkWallpaperChoice === 'day'
                            ? 'bg-white dark:bg-[#1E2235] text-[#0066FF] dark:text-[#38BDF8] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        ☀️ Sunlit Desk
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectDarkWallpaper('night')}
                        className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          darkWallpaperChoice === 'night'
                            ? 'bg-white dark:bg-[#1E2235] text-[#0066FF] dark:text-[#38BDF8] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        🌙 Nocturnal Lamp
                      </button>
                    </div>
                  </div>
                )}
                {/* Panoramic Desk View (Hide Side Cards) */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-white/10">
                  <div>
                    <span className="block font-bold text-xs text-slate-900 dark:text-white">Panoramic Desk View</span>
                    <span className="block text-[10px] text-slate-400 dark:text-slate-500">Hide side panels to view full wallpaper (Z)</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleSideCards}
                    className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      hideSideCards ? 'bg-[#0066FF] justify-end' : 'bg-slate-300 dark:bg-white/20 justify-start'
                    }`}
                    title={hideSideCards ? "Show Side Panels" : "Hide Side Panels for Full Background"}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (session.mode === 'timer') {
                  setSessionMode('timer', customTimerMinutes);
                } else if (session.mode === 'break') {
                  setSessionMode('break', breakDurationMinutes);
                } else {
                  setSessionMode('pomodoro', focusDurationMinutes);
                }
                setIsSettingsOpen(false);
                soundManager.playClick();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#2563EB] text-white font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Apply Protocols
            </button>
          </div>
        </div>
      )}

      {/* FULL SESSION HISTORY AUDIT MODAL */}
      <SessionHistoryModal
        isOpen={isSessionHistoryModalOpen}
        onClose={() => setIsSessionHistoryModalOpen(false)}
        availableSubjects={allTopics.map(t => t.subjectName)}
      />
    </div>,
    document.body
  );
};
