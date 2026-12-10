import React, { useState, useEffect, useRef } from 'react';
import { useSyllabus } from '../../context/SyllabusContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { usePWA } from '../../hooks/usePWA';
import { haptics } from '../../utils/haptics';
import {
  Sun,
  Moon,
  ChevronDown,
  Menu,
  PanelLeftOpen,
  GraduationCap,
  WifiOff,
  Download,
  Settings2,
  Sparkles,
  Lock,
  Plus,
  Trash2,
  Check,
  Target,
  User,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { usePinLock } from '../../context/PinLockContext';
import { soundManager } from '../../utils/soundEffects';
import { EditExamTargetModal } from '../modals/EditExamTargetModal';
import { AddExamTargetModal } from '../modals/AddExamTargetModal';
import { PWAInstallModal } from '../modals/PWAInstallModal';
import type { AppView } from './Sidebar';

export interface HeaderProps {
  onOpenSearch?: () => void;
  onOpenSettings: () => void;
  onOpenMobileMenu?: () => void;
  isSidebarCollapsed?: boolean;
  onToggleDesktopSidebar?: () => void;
  currentViewTitle?: string;
  currentView?: AppView;
  onNavigate?: (view: AppView) => void;
  onOpenFocusModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch: _onOpenSearch,
  onOpenSettings,
  onOpenMobileMenu,
  isSidebarCollapsed = false,
  onToggleDesktopSidebar,
  currentViewTitle: _currentViewTitle = 'SYLLABUS 3D',
  currentView: _currentView,
  onNavigate: _onNavigate,
  onOpenFocusModal: _onOpenFocusModal
}) => {
  const {
    currentExam,
    exams,
    setSelectedExamId,
    deleteExam,
    profile,
    plannerTasks,
    dueRevisions,
    weakTopics
  } = useSyllabus();
  const { user } = useAuth();
  const { isConfigured, lockApp } = usePinLock();
  const {
    isDark,
    theme,
    toggleTheme: handleThemeToggle,
  } = useTheme();
  const isWarmCream = theme === 'warm-cream';
  const { isInstallable, isInstalled, triggerInstall } = usePWA();
  const [isExamMenuOpen, setIsExamMenuOpen] = useState(false);
  const examMenuRef = useRef<HTMLDivElement>(null);
  const [isEditExamModalOpen, setIsEditExamModalOpen] = useState(false);
  const [isAddExamModalOpen, setIsAddExamModalOpen] = useState(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() => typeof navigator !== 'undefined' ? navigator.onLine : true);
  const getFullscreenElement = () =>
    typeof document !== 'undefined'
      ? document.fullscreenElement ||
        (document as Document & { webkitFullscreenElement?: Element | null }).webkitFullscreenElement ||
        null
      : null;
  const isFullscreenSupported =
    typeof document !== 'undefined' &&
    Boolean(
      document.fullscreenEnabled ??
        (document as Document & { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled ??
        document.documentElement?.requestFullscreen ??
        (document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> })?.webkitRequestFullscreen
    );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => Boolean(getFullscreenElement()));

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(getFullscreenElement()));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    soundManager.playClick();
    haptics.light();
    try {
      if (!getFullscreenElement()) {
        const root = document.documentElement as HTMLElement & {
          webkitRequestFullscreen?: () => Promise<void> | void;
        };
        if (root.requestFullscreen) {
          await root.requestFullscreen();
        } else if (root.webkitRequestFullscreen) {
          await root.webkitRequestFullscreen();
        }
      } else {
        const doc = document as Document & {
          webkitExitFullscreen?: () => Promise<void> | void;
        };
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      }
    } catch {
      // Ignore browser-blocked or user-cancelled fullscreen transitions
    }
  };

  const dueRevisionsSafe = Array.isArray(dueRevisions) ? dueRevisions : [];
  const dueRevisionCount = dueRevisionsSafe.length;
  const weakTopicsSafe = Array.isArray(weakTopics) ? weakTopics : [];
  const weakTopicsCount = weakTopicsSafe.length;
  const examsSafe = Array.isArray(exams) ? exams : [];
  const profileSafe = profile || {
    currentStreak: 0,
    avatarColor: 'from-blue-600 to-indigo-600',
    avatarUrl: '',
    avatarEmoji: '',
    name: 'Aspirant'
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (examMenuRef.current && !examMenuRef.current.contains(target)) {
        setIsExamMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isExamMenuOpen) setIsExamMenuOpen(false);
      }
    };
    if (isExamMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isExamMenuOpen]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleTheme = (e?: React.MouseEvent) => {
    soundManager.playClick();
    haptics.light();
    handleThemeToggle(e);
  };

  const getExamDaysRemaining = (examDateStr?: string, targetYr?: number) => {
    if (!examDateStr) return null;
    const now = new Date().getTime();
    let y = targetYr || 2026;
    let m = 9;
    let d = 15;
    if (examDateStr.includes('-')) {
      const parts = examDateStr.split('-').map(Number);
      if (parts.length >= 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
        y = parts[0];
        m = parts[1] - 1;
        d = parts[2];
      }
    }
    const targetTime = new Date(y, m, d, 9, 0, 0).getTime();
    if (isNaN(targetTime)) return null;
    const diff = targetTime - now;
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const rawExamName = currentExam?.name || 'Syllabus Exam';
  const hasTrailingYear = /\s+(20\d{2})$/.test(rawExamName);
  const trailingYearMatch = rawExamName.match(/\s+(20\d{2})$/)?.[1];
  const targetYear = currentExam?.targetYear || (trailingYearMatch ? Number(trailingYearMatch) : (currentExam?.examDate && !isNaN(new Date(currentExam.examDate).getTime()) ? new Date(currentExam.examDate).getFullYear() : 2026));
  const examDisplayName = hasTrailingYear ? rawExamName.replace(/\s+20\d{2}$/, '') : rawExamName;
  const activeDaysRemaining = getExamDaysRemaining(currentExam?.examDate, targetYear);

  return (
    <header className={
      isWarmCream
        ? "sticky top-0 z-30 h-14 w-full bg-[#FFFDF8]/95 backdrop-blur-xl border-b border-[#E2D1B3] shadow-[0_1px_4px_rgba(56,55,13,0.05)] px-3 sm:px-6 flex items-center transition-colors print:hidden"
        : "sticky top-0 z-30 h-14 w-full bg-gradient-to-r from-white/95 via-[#FFFBF7]/95 to-[#FFF7ED]/95 dark:from-[#090A12]/95 dark:via-[#090A12]/95 dark:to-[#090A12]/95 backdrop-blur-xl border-b border-orange-200/75 dark:border-white/[0.08] shadow-[0_1px_10px_rgba(234,88,12,0.05)] dark:shadow-xs px-3 sm:px-6 flex items-center transition-colors print:hidden"
    }>
      <div className="flex items-center justify-between gap-1 sm:gap-3 w-full min-w-0">
        
        {/* Left Side: Mobile Menu Button, Desktop Sidebar Toggle & Brand Seal */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-initial md:pl-2">
          {/* Mobile Drawer Button (< md) */}
          <button
            onClick={() => {
              soundManager.playClick();
              haptics.light();
              onOpenMobileMenu?.();
            }}
            className={`md:hidden h-9 w-9 rounded-xl transition-all cursor-pointer shrink-0 tap-bounce shadow-subtle-depth active:scale-95 flex items-center justify-center ${
              isWarmCream
                ? 'bg-[#FFFDF8] border border-[#E2D1B3] text-[#38370D] hover:bg-[#FAF4E6]'
                : 'bg-white dark:bg-[#131522] border border-orange-200/80 dark:border-white/[0.08] text-stone-800 dark:text-[#F5F5F7] hover:bg-orange-50/80 dark:hover:bg-white/[0.06]'
            }`}
            title="Open Navigation Menu"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>


          {/* Desktop Sidebar Toggle (>= md): Cleanly placed just to the right of the Home logo, before Exam Selector */}
          {isSidebarCollapsed && onToggleDesktopSidebar && (
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.light();
                onToggleDesktopSidebar();
              }}
              className={`hidden md:flex items-center justify-center h-9 w-9 rounded-xl transition-all cursor-pointer shrink-0 shadow-subtle-depth active:scale-95 animate-fade-in ${
                isWarmCream
                  ? 'bg-[#FFFDF8] border border-[#E2D1B3] text-[#38370D] hover:text-[#8D7A02] hover:border-[#E1A837] hover:bg-[#FAF4E6]'
                  : 'bg-white dark:bg-[#131522] border border-orange-200/80 dark:border-white/[0.08] text-stone-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-amber-400 hover:border-orange-400/70 dark:hover:border-amber-500/40 hover:bg-orange-50/80 dark:hover:bg-white/[0.06]'
              }`}
              title="Expand sidebar (Ctrl+B)"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4 stroke-[2.2]" />
            </button>
          )}

          {/* Responsive Exam Selector (Mobile & Desktop) with Target Year & Live Countdown */}
          <div className="relative min-w-0 flex-1 sm:flex-initial" ref={examMenuRef}>
            <button
              onClick={() => setIsExamMenuOpen(prev => !prev)}
              className={`flex items-center gap-1.5 sm:gap-2 h-9 px-2 sm:px-3 rounded-xl transition-all cursor-pointer text-xs sm:text-sm font-bold shadow-subtle-depth active:scale-95 group min-w-0 ${
                isWarmCream
                  ? 'bg-[#FFFDF8] border border-[#E2D1B3] hover:border-[#E1A837] text-[#38370D]'
                  : 'bg-gradient-to-r from-white to-[#FFF8F1] dark:from-[#131522] dark:to-[#131522] border border-orange-200/90 dark:border-white/[0.08] hover:border-orange-400 dark:hover:border-blue-400 text-stone-900 dark:text-white'
              }`}
              title={`Switch Exam Target: ${rawExamName} (${targetYear})`}
            >
              <GraduationCap className={`w-3.5 sm:w-4 h-3.5 sm:h-4 shrink-0 group-hover:scale-110 transition-transform ${isWarmCream ? 'text-[#8D7A02]' : 'text-orange-600 dark:text-blue-400'}`} />
              <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                <span className="truncate max-w-[120px] min-[360px]:max-w-[145px] min-[390px]:max-w-[170px] sm:max-w-[220px] font-bold tracking-tight">
                  {examDisplayName}
                </span>
                <span className={`px-1.5 py-0.5 rounded-lg text-xs font-mono font-black shrink-0 tabular-nums leading-none ${
                  isWarmCream
                    ? 'bg-[#FAF0DC] text-[#7D6C02] border border-[#E1A837]/30'
                    : 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-blue-900/30 dark:to-blue-900/30 text-orange-700 dark:text-blue-400 border border-orange-200/90 dark:border-blue-700/50'
                }`}>
                  {targetYear}
                </span>
                {activeDaysRemaining !== null && activeDaysRemaining > 0 && (
                  <span className={`hidden md:inline-flex items-center px-1.5 py-0.5 rounded-lg text-xs font-mono font-bold shrink-0 tabular-nums ${
                    isWarmCream
                      ? 'bg-[#FAF0DC] text-[#B45309] border border-[#E1A837]/30'
                      : 'bg-orange-500/10 text-orange-800 dark:text-amber-400 border border-orange-500/25 dark:border-amber-500/25'
                  }`}>
                    ⏳ {activeDaysRemaining}d
                  </span>
                )}
              </div>
              <ChevronDown className={`w-3 sm:w-3.5 h-3 sm:h-3.5 shrink-0 transition-transform duration-200 ${isExamMenuOpen ? 'rotate-180' : ''} ${isWarmCream ? 'text-[#8D7A02]' : 'text-slate-400'}`} />
            </button>

            {isExamMenuOpen && (
              <div className={`absolute top-full left-0 mt-2 w-80 sm:w-96 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in divide-y ${
                isWarmCream
                  ? 'bg-[#FFFDF8] border border-[#E2D1B3] divide-[#E2D1B3]/50'
                  : 'bg-white dark:bg-[#131522] border border-orange-200/80 dark:border-white/[0.08] divide-orange-100/80 dark:divide-white/[0.06]'
              }`}>
                {/* Header */}
                <div className="px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Target className={`w-4 h-4 ${isWarmCream ? 'text-[#8D7A02]' : 'text-orange-600 dark:text-blue-400'}`} />
                    <span className={`text-xs font-bold font-sans ${isWarmCream ? 'text-[#38370D]' : 'text-slate-800 dark:text-slate-200'}`}>
                      Target Exams ({examsSafe.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setIsExamMenuOpen(false);
                      setIsAddExamModalOpen(true);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer font-sans ${
                      isWarmCream
                        ? 'text-[#8D7A02] hover:bg-[#FAF0DC]'
                        : 'text-orange-600 dark:text-blue-400 hover:bg-orange-50 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Exam</span>
                  </button>
                </div>

                {/* Enrolled Exams List */}
                <div className="py-1.5 space-y-1 max-h-64 overflow-y-auto">
                  {examsSafe.map(ex => {
                    const isCurrent = ex.id === currentExam?.id;
                    const exHasYear = /\s+(20\d{2})$/.test(ex.name);
                    const exYearMatch = ex.name.match(/\s+(20\d{2})$/)?.[1];
                    const exTargetYear = ex.targetYear || (exYearMatch ? Number(exYearMatch) : (ex.examDate && !isNaN(new Date(ex.examDate).getTime()) ? new Date(ex.examDate).getFullYear() : 2026));
                    const exDisplayName = exHasYear ? ex.name.replace(/\s+20\d{2}$/, '') : ex.name;
                    const daysLeft = getExamDaysRemaining(ex.examDate, exTargetYear);
                    const totalSubjs = ex.subjects?.length || 0;

                    return (
                      <div
                        key={ex.id}
                        className={`w-full group rounded-xl p-2.5 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isCurrent
                            ? 'bg-gradient-to-r from-orange-50/90 to-amber-50/70 dark:from-blue-950/30 dark:to-blue-950/30 border border-orange-200/90 dark:border-blue-500/20 text-stone-900 dark:text-white shadow-2xs'
                            : 'hover:bg-orange-50/50 dark:hover:bg-white/[0.04] border border-transparent text-stone-700 dark:text-slate-300'
                        }`}
                        onClick={() => {
                          soundManager.playClick();
                          setSelectedExamId(ex.id);
                          setIsExamMenuOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
                            isCurrent
                              ? 'bg-gradient-to-br from-orange-500 to-orange-600 dark:from-blue-600 dark:to-blue-600 text-white'
                              : 'bg-orange-50/80 dark:bg-white/[0.06] text-orange-600/80 dark:text-slate-400'
                          }`}>
                            {isCurrent ? (
                              <Check className="w-4 h-4 stroke-[2.5]" />
                            ) : (
                              <GraduationCap className="w-4 h-4" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs sm:text-sm font-bold truncate font-sans text-slate-900 dark:text-white">
                                {exDisplayName}
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md text-[11px] font-sans font-semibold bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/10 shrink-0 tabular-nums">
                                {exTargetYear}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5 whitespace-nowrap">
                              {daysLeft !== null && (
                                <span className={`inline-flex items-center gap-1 ${daysLeft <= 30 ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-600 dark:text-slate-300 font-medium'}`}>
                                  ⏳ {daysLeft}d left
                                </span>
                              )}
                              <span className="text-slate-300 dark:text-slate-600">•</span>
                              <span>{totalSubjs} {totalSubjs === 1 ? 'Subject' : 'Subjects'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Quick Actions for this Exam */}
                        <div className="flex items-center gap-1 shrink-0" onClick={e => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedExamId(ex.id);
                              setIsExamMenuOpen(false);
                              setIsEditExamModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                            title="Edit Target Date & Countdown"
                          >
                            <Settings2 className="w-3.5 h-3.5" />
                          </button>
                          {examsSafe.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Remove "${ex.name}" from your active exam targets?`)) {
                                  deleteExam(ex.id);
                                }
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                              title="Remove this exam"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Quick Actions */}
                <div className="p-1.5 space-y-1">
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-orange-600 dark:text-blue-400 hover:bg-orange-50 dark:hover:bg-blue-950/30 flex items-center gap-2 transition-colors cursor-pointer font-sans"
                    onClick={() => {
                      soundManager.playClick();
                      setIsExamMenuOpen(false);
                      setIsAddExamModalOpen(true);
                    }}
                  >
                    <Plus className="w-3.5 h-3.5 text-orange-600 dark:text-blue-400 shrink-0" />
                    <span>Enroll New Exam Target...</span>
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] flex items-center gap-2 transition-colors cursor-pointer font-sans"
                    onClick={() => {
                      soundManager.playClick();
                      setIsExamMenuOpen(false);
                      setIsEditExamModalOpen(true);
                    }}
                  >
                    <Settings2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Customize Active Exam & Timer...</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>



        {/* Right Side Tools */}
        <div className="flex items-center gap-2 shrink-0">
          {!isOnline && (
            <div
              className="h-9 flex items-center gap-1 px-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold animate-pulse cursor-help shrink-0"
              title="100% Offline Ready: All syllabus topics, notes, PDF highlights, and flashcards are cached locally."
            >
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Offline</span>
            </div>
          )}

          {/* Quick Safety PIN Lock Trigger */}
          {isConfigured && (
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.medium();
                lockApp();
              }}
              className={`hidden md:flex h-9 w-9 rounded-xl transition-all cursor-pointer shadow-subtle-depth active:scale-90 shrink-0 items-center justify-center ${
                isWarmCream
                  ? 'bg-[#FFFDF8] border border-[#E2D1B3] text-[#8D7A02] hover:bg-[#FAF0DC] hover:border-[#E1A837]'
                  : 'bg-white dark:bg-[#131522] border border-slate-200/80 dark:border-white/[0.08] text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/30'
              }`}
              title="Lock App Now (Safety PIN)"
              aria-label="Lock app now"
            >
              <Lock className="w-4 h-4" />
            </button>
          )}

          {/* Install App Trigger (PWA) */}
          {!isInstalled && (
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.medium();
                setIsPwaModalOpen(true);
              }}
              className={`h-9 px-2 sm:px-2.5 rounded-xl transition-all cursor-pointer shadow-subtle-depth active:scale-95 shrink-0 flex items-center gap-1.5 text-xs font-bold ${
                isWarmCream
                  ? 'bg-[#FAF0DC] text-[#8D7A02] border border-[#E1A837]/30 hover:bg-[#F3E5CF]'
                  : 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-blue-950/30 dark:to-blue-950/30 hover:from-orange-100 hover:to-amber-100 dark:hover:from-blue-900/40 dark:hover:to-blue-900/40 border border-orange-300/60 dark:border-blue-400/20 text-orange-700 dark:text-blue-400'
              }`}
              title="Install Syllabus 3D App on Device"
              aria-label="Install App"
            >
              <Download className={`w-3.5 h-3.5 ${isWarmCream ? "text-[#8D7A02]" : "text-orange-600 dark:text-blue-400"}`} />
              <span className="hidden sm:inline">Install App</span>
            </button>
          )}

          {/* Full Screen Mode Toggle */}
          {isFullscreenSupported && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className={`group relative h-9 w-9 rounded-full transition-all cursor-pointer shadow-2xs active:scale-90 shrink-0 flex items-center justify-center overflow-hidden ${
                isWarmCream
                  ? isFullscreen
                    ? 'bg-[#FAF0DC] border border-[#E1A837] text-[#8D7A02] shadow-[0_0_12px_rgba(225,168,55,0.25)]'
                    : 'bg-[#FFFDF8] border border-[#E2D1B3] hover:border-[#E1A837] text-[#8D7A02]'
                  : isFullscreen
                    ? 'bg-gradient-to-br from-[#CC4309] to-[#B83908] dark:from-amber-500/20 dark:to-orange-500/20 border border-orange-500/60 dark:border-amber-400/50 text-white dark:text-amber-300 shadow-[0_4px_12px_rgba(194,65,12,0.28)] dark:shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                    : 'bg-gradient-to-b from-white to-orange-50/70 dark:from-[#131522] dark:to-[#131522] border border-orange-200/90 dark:border-white/10 text-orange-600 hover:text-orange-700 dark:text-slate-300 dark:hover:text-white hover:border-orange-400/70 dark:hover:border-white/30'
              }`}
              title={isFullscreen ? "Exit Full Screen (Esc)" : "Enter Full Screen"}
              aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
              aria-pressed={isFullscreen}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 transition-transform duration-300 group-hover:scale-95" />
              ) : (
                <Maximize2 className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              )}
            </button>
          )}

          {/* Theme Toggle (Light <-> Dark) - Styled matching Reference Screenshot */}
          <button
            type="button"
            onClick={(e) => {
              soundManager.playClick();
              haptics.light();
              handleThemeToggle(e);
            }}
            className={`group relative h-9 w-9 rounded-full transition-all cursor-pointer shadow-2xs active:scale-90 shrink-0 flex items-center justify-center overflow-hidden ${
              isWarmCream
                ? 'bg-[#FFFDF8] border border-[#E2D1B3] hover:border-[#E1A837] text-[#8D7A02]'
                : 'bg-gradient-to-b from-white to-orange-50/70 dark:from-[#131522] dark:to-[#131522] border border-orange-200/90 dark:border-white/10 text-orange-600 hover:text-orange-700 dark:text-slate-400 dark:hover:text-white hover:border-orange-400/70 dark:hover:border-white/30'
            }`}
            title={
              theme === 'dark'
                ? "Switch to Pure Pro Light"
                : theme === 'light'
                ? "Switch to Warm Parchment Gold (#FAEED9)"
                : "Switch to Tokyo Night Dark"
            }
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FF6105] transition-transform duration-500 group-hover:rotate-45" />
            ) : theme === 'warm-cream' ? (
              <Sparkles className="w-4 h-4 text-[#E1A837] transition-transform duration-500 group-hover:rotate-45" />
            ) : (
              <Sun className="w-4 h-4 text-[#EA580C] transition-transform duration-500 group-hover:rotate-45" />
            )}
          </button>

          {/* User Profile Avatar Button - Picture Only (No Name) */}
          <button
            type="button"
            onClick={onOpenSettings}
            className={`group relative h-9 w-9 rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-90 shadow-2xs overflow-hidden shrink-0 ${
              isWarmCream
                ? 'bg-[#FFFDF8] border border-[#E2D1B3] hover:border-[#E1A837]'
                : 'bg-gradient-to-b from-white to-orange-50/80 hover:from-orange-50 hover:to-orange-100/70 dark:from-white/[0.06] dark:to-white/[0.06] dark:hover:from-white/10 dark:hover:to-white/10 border border-orange-200/90 dark:border-white/10 hover:border-orange-400/70 dark:hover:border-white/30'
            }`}
            title={`Profile: ${user?.name || profileSafe.name || 'Guest User'}`}
            aria-label="Open profile settings"
          >
            <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden shrink-0 border border-black/5 dark:border-white/10">
              {profileSafe.avatarUrl || user?.avatarUrl ? (
                <img
                  src={profileSafe.avatarUrl || user?.avatarUrl}
                  alt={profileSafe.name || user?.name || 'User'}
                  className="w-full h-full object-cover"
                />
              ) : profileSafe.avatarEmoji ? (
                <span className="text-sm leading-none">{profileSafe.avatarEmoji}</span>
              ) : (
                <User className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Edit Target Exam Modal */}
      <EditExamTargetModal
        isOpen={isEditExamModalOpen}
        onClose={() => setIsEditExamModalOpen(false)}
        onOpenAddModal={() => setIsAddExamModalOpen(true)}
      />

      {/* Add Target Exam Modal */}
      <AddExamTargetModal
        isOpen={isAddExamModalOpen}
        onClose={() => setIsAddExamModalOpen(false)}
      />

      {/* PWA Install Modal */}
      <PWAInstallModal
        isOpen={isPwaModalOpen}
        onClose={() => setIsPwaModalOpen(false)}
      />
    </header>
  );
};

