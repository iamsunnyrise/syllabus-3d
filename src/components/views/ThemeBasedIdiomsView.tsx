import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Plus,
  Volume2,
  CheckCircle2,
  Check,
  Flame,
  Tag,
  Copy,
  Layers,
  LayoutGrid,
  Bookmark,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  X,
  FileText,
  SlidersHorizontal,
  FolderOpen,
  Eye,
  EyeOff,
  Brain,
  Languages,
  Quote,
  Lightbulb,
  Star
} from 'lucide-react';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import {
  IDIOM_THEMES_DATA,
  IDIOM_THEME_CATEGORIES,
  IdiomTheme
} from '../../data/idiomThemesData';
import { VocabItem } from '../../data/highYieldVocabData';
import { MASTER_THEME_IDIOMS } from '../../data/themeIdiomsData';

const getPosBadgeColor = (pos?: string) => {
  const p = (pos || '').toLowerCase();
  if (p.includes('noun')) return 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30';
  if (p.includes('verb')) return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30';
  if (p.includes('adj')) return 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30';
  if (p.includes('adv')) return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30';
  if (p.includes('idiom') || p.includes('phrase')) return 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30';
  return 'bg-slate-500/15 text-slate-800 dark:text-slate-300 border-slate-500/30';
};

const speakWord = (text: string) => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } catch {}
  }
};

interface ThemeBasedIdiomsViewProps {
  onBackToSets?: () => void;
}

const LOCAL_STORAGE_USER_IDIOMS_KEY = 'custom_user_theme_idioms_v1';
const LOCAL_STORAGE_MASTERED_THEME_IDIOMS_KEY = 'syllabus3d_mastered_theme_idioms';
const LOCAL_STORAGE_STARRED_THEME_IDIOMS_KEY = 'syllabus3d_starred_theme_idioms';

export const ThemeBasedIdiomsView: React.FC<ThemeBasedIdiomsViewProps> = ({
  onBackToSets
}) => {
  const [selectedThemeId, setSelectedThemeId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'study' | 'grid'>('study');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unmastered' | 'mastered' | 'starred'>('all');
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_MASTERED_THEME_IDIOMS_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [starredIds, setStarredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_STARRED_THEME_IDIOMS_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Custom User Idioms Storage for all 89 themes (User additions on top of built-in master curriculum)
  const [userCustomIdioms, setUserCustomIdioms] = useState<Record<number, Partial<VocabItem>[]>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_USER_IDIOMS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Modal State for adding an idiom
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newIdiomWord, setNewIdiomWord] = useState('');
  const [newIdiomHindi, setNewIdiomHindi] = useState('');
  const [newIdiomMeaning, setNewIdiomMeaning] = useState('');
  const [newIdiomExample, setNewIdiomExample] = useState('');
  const [newIdiomMnemonic, setNewIdiomMnemonic] = useState('');
  const [newIdiomFrequency, setNewIdiomFrequency] = useState<'Repeated' | 'High' | 'Very High'>('Repeated');

  // Save user-added idioms, mastered & starred IDs to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_USER_IDIOMS_KEY, JSON.stringify(userCustomIdioms));
    } catch (e) {
      console.warn('Failed to save user custom theme idioms', e);
    }
  }, [userCustomIdioms]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_MASTERED_THEME_IDIOMS_KEY, JSON.stringify([...masteredIds]));
    } catch {}
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_STARRED_THEME_IDIOMS_KEY, JSON.stringify([...starredIds]));
    } catch {}
  }, [starredIds]);

  // Auto-scroll horizontal idiom pill into view
  useEffect(() => {
    const activeEl = document.getElementById(`theme-idiom-pill-${activeCardIndex}`);
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeCardIndex, selectedThemeId]);

  const pillsScrollRef = useRef<HTMLDivElement>(null);

  const scrollPills = (direction: 'left' | 'right') => {
    soundManager.playClick();
    if (pillsScrollRef.current) {
      const offset = direction === 'left' ? -280 : 280;
      pillsScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Current Theme Object
  const currentTheme = useMemo(() => {
    return IDIOM_THEMES_DATA.find(t => t.id === selectedThemeId) || IDIOM_THEMES_DATA[0];
  }, [selectedThemeId]);

  // Filtered Themes for Catalog Grid
  const filteredThemes = useMemo(() => {
    return IDIOM_THEMES_DATA.filter(t => {
      const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQ = !q ||
        t.title.toLowerCase().includes(q) ||
        t.hindiTitle.toLowerCase().includes(q) ||
        String(t.id) === q ||
        String(t.id).padStart(2, '0') === q ||
        t.sampleKeywords.some(k => k.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [searchQuery, selectedCategory]);

  // Combined Idioms list in current theme (Built-in Master Curriculum + User Additions)
  const currentThemeIdioms = useMemo(() => {
    const builtIn = MASTER_THEME_IDIOMS[selectedThemeId] || [];
    const userAdded = userCustomIdioms[selectedThemeId] || [];
    return [...builtIn, ...userAdded];
  }, [userCustomIdioms, selectedThemeId]);

  const themeFilterCounts = useMemo(() => {
    let mastered = 0;
    let starred = 0;
    for (const item of currentThemeIdioms) {
      if (item.id && masteredIds.has(item.id)) mastered++;
      if (item.id && starredIds.has(item.id)) starred++;
    }
    return {
      all: currentThemeIdioms.length,
      unmastered: currentThemeIdioms.length - mastered,
      mastered,
      starred
    };
  }, [currentThemeIdioms, masteredIds, starredIds]);

  const filteredThemeIdioms = useMemo(() => {
    return currentThemeIdioms.filter(item => {
      if (statusFilter === 'unmastered') return !(item.id && masteredIds.has(item.id));
      if (statusFilter === 'mastered') return Boolean(item.id && masteredIds.has(item.id));
      if (statusFilter === 'starred') return Boolean(item.id && starredIds.has(item.id));
      return true;
    });
  }, [currentThemeIdioms, statusFilter, masteredIds, starredIds]);

  const currentIdiom = filteredThemeIdioms[activeCardIndex] || filteredThemeIdioms[0];

  useEffect(() => {
    if (filteredThemeIdioms.length === 0) {
      if (activeCardIndex !== 0) setActiveCardIndex(0);
    } else if (activeCardIndex >= filteredThemeIdioms.length) {
      setActiveCardIndex(filteredThemeIdioms.length - 1);
    }
  }, [filteredThemeIdioms.length, activeCardIndex]);

  const handleSelectTheme = (themeId: number) => {
    soundManager.playClick();
    haptics.selection();
    setSelectedThemeId(themeId);
    setStatusFilter('all');
    setActiveCardIndex(0);
    setIsFlipped(false);
    setViewMode('study');
  };

  const handlePrevTheme = () => {
    soundManager.playClick();
    haptics.light();
    const prevId = selectedThemeId === 1 ? 89 : selectedThemeId - 1;
    setSelectedThemeId(prevId);
    setStatusFilter('all');
    setActiveCardIndex(0);
    setIsFlipped(false);
  };

  const handleNextTheme = () => {
    soundManager.playClick();
    haptics.light();
    const nextId = selectedThemeId === 89 ? 1 : selectedThemeId + 1;
    setSelectedThemeId(nextId);
    setStatusFilter('all');
    setActiveCardIndex(0);
    setIsFlipped(false);
  };

  const handlePrevCard = () => {
    if (filteredThemeIdioms.length === 0) return;
    soundManager.playClick();
    haptics.light();
    setActiveCardIndex(prev => (prev === 0 ? filteredThemeIdioms.length - 1 : prev - 1));
    setIsFlipped(false);
  };

  const handleNextCard = () => {
    if (filteredThemeIdioms.length === 0) return;
    soundManager.playClick();
    haptics.light();
    setActiveCardIndex(prev => (prev === filteredThemeIdioms.length - 1 ? 0 : prev + 1));
    setIsFlipped(false);
  };

  // Mobile Touch Swipe Gesture Navigation
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleCardTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNextCard();
      } else {
        handlePrevCard();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const toggleMastered = (id?: string) => {
    if (!id) return;
    soundManager.playClick();
    haptics.selection();
    setMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStarred = (id?: string) => {
    if (!id) return;
    soundManager.playClick();
    haptics.selection();
    setStarredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Keyboard navigation for active study deck (ArrowLeft, ArrowRight, Space/Enter to flip)
  useEffect(() => {
    if (viewMode !== 'study' || isAddModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        soundManager.playClick();
        setIsFlipped(prev => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextCard();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, isAddModalOpen, filteredThemeIdioms.length]);

  const handleCopyCard = (text: string) => {
    soundManager.playClick();
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveNewIdiom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdiomWord.trim() || !newIdiomMeaning.trim()) {
      alert('Please enter at least the Idiom name and its exam meaning.');
      return;
    }

    soundManager.playClick();
    haptics.success();

    const newItem: Partial<VocabItem> = {
      id: `custom-t${selectedThemeId}-${Date.now()}`,
      word: newIdiomWord.trim(),
      hindi: newIdiomHindi.trim() || 'मुहावरा / लोकोक्ति',
      meaning: newIdiomMeaning.trim(),
      example: newIdiomExample.trim() || 'This idiom is frequently tested in SSC CGL examinations.',
      mnemonic: newIdiomMnemonic.trim() || 'Theme association: ' + currentTheme.title,
      frequency: newIdiomFrequency,
      type: 'idiom',
      partOfSpeech: 'Idiom / Phrase',
      examTags: ['SSC CGL', `Theme ${String(selectedThemeId).padStart(2, '0')}`, currentTheme.title]
    };

    setUserCustomIdioms(prev => {
      const existing = prev[selectedThemeId] || [];
      return {
        ...prev,
        [selectedThemeId]: [...existing, newItem]
      };
    });

    // Reset Form
    setNewIdiomWord('');
    setNewIdiomHindi('');
    setNewIdiomMeaning('');
    setNewIdiomExample('');
    setNewIdiomMnemonic('');
    setIsAddModalOpen(false);
    setStatusFilter('all');
    setActiveCardIndex(currentThemeIdioms.length);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* 1. TOP HEADER & SWITCHER BAR */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#0E101B] border border-amber-500/30 dark:border-amber-500/20 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-amber-500 text-slate-950 uppercase tracking-wider">
                89 Master Topics
              </span>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Theme-Based Idioms & Phrases Curriculum
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              SSC Theme-Based Idioms Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Explore idioms categorized by 89 psychological, behavioral & exam-repeated thematic topics. Click any theme to study or add future idioms!
            </p>
          </div>

          {/* Controls: View Switcher & Back to Sets */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {onBackToSets && (
              <button
                type="button"
                onClick={() => { soundManager.playClick(); onBackToSets(); }}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Level Sets Mode</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setViewMode(viewMode === 'grid' ? 'study' : 'grid');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
              }`}
            >
              {viewMode === 'grid' ? (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Active Theme</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Browse All 89 Themes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1 shrink-0 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          {IDIOM_THEME_CATEGORIES.map(cat => {
            const isCatActive = selectedCategory === cat;
            const count = cat === 'All'
              ? IDIOM_THEMES_DATA.length
              : IDIOM_THEMES_DATA.filter(t => t.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  isCatActive
                    ? 'bg-amber-500 text-slate-950 shadow-2xs font-black'
                    : 'bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isCatActive ? 'bg-black/20 text-slate-950' : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. MAIN VIEW AREA (GRID OR ACTIVE THEME STUDY) */}
      {viewMode === 'grid' ? (
        /* ========================================================
           MODE A: ALL 89 THEMES CATALOG GRID
           ======================================================== */
        <div className="space-y-4 animate-fade-in">
          {/* Search bar inside Catalog */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by theme name, number (#1 to #89), or keywords (e.g., Money, Effort, Anger)..."
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white text-xs p-1"
              >
                ✕
              </button>
            )}
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>Showing <strong className="text-slate-800 dark:text-slate-200">{filteredThemes.length}</strong> of 89 Thematic Topics</span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>

          {/* Single-Row Theme Cards List (1 Card per Row) */}
          {filteredThemes.length > 0 ? (
            <div className="flex flex-col gap-3">
              {filteredThemes.map(theme => {
                const isSelected = selectedThemeId === theme.id;
                const count = (MASTER_THEME_IDIOMS[theme.id]?.length || 0) + (userCustomIdioms[theme.id]?.length || 0);
                const hasIdioms = count > 0;

                return (
                  <div
                    key={theme.id}
                    onClick={() => handleSelectTheme(theme.id)}
                    className={`group p-4 sm:p-5 rounded-2xl sm:rounded-3xl border text-left transition-all duration-200 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden ${
                      isSelected
                        ? 'bg-amber-500/[0.12] dark:bg-amber-500/[0.08] border-amber-500/80 dark:border-amber-400 ring-2 ring-amber-500/40 shadow-md'
                        : 'bg-white dark:bg-[#0E101B] border-slate-200/90 dark:border-white/[0.08] hover:border-amber-500/50 hover:bg-slate-50/90 dark:hover:bg-[#141727] hover:shadow-md'
                    }`}
                  >
                    {/* Left Side: Number Badge + Theme Content Info */}
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                      {/* Number Squircle Badge */}
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105 ${
                        hasIdioms
                          ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-slate-950 font-black border-amber-400/50 shadow-xs'
                          : 'bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10'
                      }`}>
                        <span className="text-[9.5px] sm:text-[10px] font-mono uppercase tracking-wider opacity-80 font-bold leading-tight">Theme</span>
                        <span className="text-sm sm:text-base font-black leading-none font-mono">
                          #{String(theme.id).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Core Text & Details */}
                      <div className="min-w-0 flex-1 space-y-1 sm:space-y-1.5">
                        {/* Top Meta Line: Category Badge + Hindi Meaning */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                            {theme.category}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300/90 bg-amber-500/5 dark:bg-amber-400/10 px-2 py-0.5 rounded-md">
                            {theme.hindiTitle}
                          </span>
                          {hasIdioms && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                              <Flame className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                              Active Master Deck
                            </span>
                          )}
                        </div>

                        {/* Title Line */}
                        <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors tracking-tight flex items-center gap-2">
                          <span>{theme.title}</span>
                        </h3>

                        {/* Theme Description */}
                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl line-clamp-2 md:line-clamp-none">
                          {theme.description}
                        </p>

                        {/* Sample Idioms / Keyword Chips Preview */}
                        {theme.sampleKeywords && theme.sampleKeywords.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                              Key Idioms:
                            </span>
                            {theme.sampleKeywords.slice(0, 4).map((kw, kwIdx) => (
                              <span
                                key={kwIdx}
                                className="px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10"
                              >
                                • {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Side: Stats & Open Button */}
                    <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-white/5 shrink-0 self-stretch md:self-center">
                      <div className="flex flex-col items-start md:items-end">
                        <span className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 border shadow-2xs ${
                          hasIdioms
                            ? 'bg-emerald-500/15 dark:bg-emerald-400/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/30'
                            : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-white/10'
                        }`}>
                          {hasIdioms ? (
                            <>
                              <Flame className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>{count} Idioms</span>
                            </>
                          ) : (
                            <>
                              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                              <span>Ready for Idioms</span>
                            </>
                          )}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 hidden md:block">
                          {hasIdioms ? 'Study Flashcards' : 'Click to preview / add'}
                        </span>
                      </div>

                      <button
                        type="button"
                        className={`px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0 ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 font-black'
                            : 'bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 group-hover:bg-amber-500 group-hover:text-slate-950'
                        }`}
                      >
                        <span>Open Theme</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-10 text-center rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 space-y-3">
              <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
              <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">No themes match your search</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Try searching with a different keyword, category, or theme number.</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      ) : (
        /* ========================================================
           MODE B: ACTIVE THEME STUDY DECK (INTERACTIVE FLASHCARD OR BLUEPRINT)
           ======================================================== */
        <div className="space-y-4 animate-fade-in">

          {/* Theme Stepper Navigation Header */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/90 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center font-black text-sm shrink-0">
                #{String(currentTheme.id).padStart(2, '0')}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    {currentTheme.category} • Theme {currentTheme.id} of 89
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    currentThemeIdioms.length > 0
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  }`}>
                    {currentThemeIdioms.length} Idioms Available
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                  {currentTheme.title} <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">({currentTheme.hindiTitle})</span>
                </h3>
              </div>
            </div>

            {/* Stepper Buttons & Add Idiom Button */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <button
                type="button"
                onClick={handlePrevTheme}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1 cursor-pointer"
                title="Previous Theme"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden xs:inline">Prev Theme</span>
              </button>

              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Idiom</span>
              </button>

              <button
                type="button"
                onClick={handleNextTheme}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1 cursor-pointer"
                title="Next Theme"
              >
                <span className="hidden xs:inline">Next Theme</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Status Filter Pills (All / To Learn / Mastered / Starred) */}
          {currentThemeIdioms.length > 0 && (
            <div className="p-2.5 sm:p-3 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs flex items-center justify-between gap-2 flex-wrap">
              <div
                role="tablist"
                aria-label="Filter theme idioms status"
                className="flex items-center gap-1.5 flex-wrap"
              >
                {([
                  { id: 'all', label: 'All', count: themeFilterCounts.all },
                  { id: 'unmastered', label: 'To Learn', count: themeFilterCounts.unmastered },
                  { id: 'mastered', label: 'Mastered', count: themeFilterCounts.mastered },
                  { id: 'starred', label: 'Starred', count: themeFilterCounts.starred }
                ] as const).map(tab => {
                  const selected = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setStatusFilter(tab.id);
                        setActiveCardIndex(0);
                        setIsFlipped(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 border ${
                        selected
                          ? 'vocab-tab-selected wc-active-pill bg-gradient-to-r from-rose-500 to-pink-500 text-white border-rose-500 shadow-xs font-black'
                          : 'wc-inactive-pill bg-white dark:bg-[#1B1B1B] hover:bg-rose-50 dark:hover:bg-[#2E2E2E] text-slate-700 dark:text-[#D4D4D4] border-slate-200 dark:border-[#3F3F3F] hover:border-rose-300 dark:hover:border-[#FCEB3A]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-black tabular-nums ${
                          selected
                            ? 'wc-active-count bg-white/20 dark:bg-black/15 text-white dark:text-[#141414]'
                            : 'wc-inactive-count bg-slate-100 dark:bg-[#2E2E2E] text-slate-700 dark:text-[#D4D4D4]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                {filteredThemeIdioms.length}/{currentThemeIdioms.length} shown
              </span>
            </div>
          )}

          {/* Horizontal Idioms Strip (One-Tap Navigation for Current Theme with Visible Scrollbar & Arrow Buttons) */}
          {filteredThemeIdioms.length > 0 && (
            <div className="p-2 sm:p-2.5 rounded-2xl bg-white dark:bg-[#0E101B] border border-amber-500/30 dark:border-white/10 shadow-xs flex items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1.5 sm:px-2 shrink-0 flex items-center gap-1.5">
                <span className="text-base">🏛️</span>
                <span className="font-mono whitespace-nowrap">Idioms ({filteredThemeIdioms.length}):</span>
              </span>

              {/* Scroll Left Button */}
              <button
                type="button"
                onClick={() => scrollPills('left')}
                title="Scroll Left"
                aria-label="Scroll left in idioms list"
                className="p-1 sm:p-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Scrollable Pills Container with Visible Scrollbar */}
              <div
                ref={pillsScrollRef}
                tabIndex={0}
                aria-label="Horizontal list of idioms"
                className="flex-1 flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 px-0.5 visible-pill-scrollbar"
              >
                {filteredThemeIdioms.map((item, idx) => {
                  const isSelected = activeCardIndex === idx;
                  const isMastered = item.id && masteredIds.has(item.id);
                  const isStarred = item.id && starredIds.has(item.id);
                  return (
                    <button
                      key={item.id || idx}
                      type="button"
                      id={`theme-idiom-pill-${idx}`}
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setActiveCardIndex(idx);
                        setIsFlipped(false);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 font-black shadow-md ring-2 ring-amber-400/40 scale-[1.02]'
                          : 'bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/15 border border-slate-200/60 dark:border-white/5'
                      }`}
                    >
                      <span className="text-[11px] opacity-75">{idx + 1}.</span>
                      <span className="font-mono tracking-tight truncate max-w-[130px] sm:max-w-[180px]">{item.word}</span>
                      {isStarred && (
                        <Star className={`w-3 h-3 fill-amber-400 ${isSelected ? 'text-slate-950' : 'text-amber-400'} shrink-0`} />
                      )}
                      {isMastered && (
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-emerald-500'} shrink-0`} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Scroll Right Button */}
              <button
                type="button"
                onClick={() => scrollPills('right')}
                title="Scroll Right"
                aria-label="Scroll right in idioms list"
                className="p-1 sm:p-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Flashcard Area or Pristine Future Blueprint */}
          {currentThemeIdioms.length > 0 && filteredThemeIdioms.length === 0 ? (
            <div className="p-10 sm:p-14 text-center rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-dashed border-rose-500/30 dark:border-rose-500/20 shadow-xs space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                {statusFilter === 'starred' ? <Star className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {statusFilter === 'starred'
                    ? 'No Starred Idioms Yet'
                    : statusFilter === 'mastered'
                    ? 'No Mastered Idioms in This Theme'
                    : 'All Idioms Mastered!'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {statusFilter === 'starred'
                    ? 'Kisi bhi idiom card par ⭐ Star button dabakar yahan save kar sakte hain.'
                    : statusFilter === 'mastered'
                    ? 'Is theme me abhi koi mastered idiom nahi hai.'
                    : 'Badhiya! Is theme ke sabhi idioms mastered ho chuke hain.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setStatusFilter('all');
                    setActiveCardIndex(0);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black cursor-pointer wc-active-pill bg-rose-500 text-white shadow-xs transition-all"
                >
                  Show All {currentThemeIdioms.length} Idioms
                </button>
              </div>
            </div>
          ) : currentThemeIdioms.length > 0 ? (
            /* HAS IDIOMS: Render Advanced Standard Flashcard (Full-Width) */
            <div className="w-full relative group/card">
              {/* Ambient Multi-Spectrum Glow Aura for luxury floating depth (hidden in flat matte dark mode) */}
              <div className="absolute -inset-1 sm:-inset-1.5 rounded-3xl sm:rounded-[32px] blur-xl opacity-40 dark:hidden group-hover/card:opacity-60 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-amber-500/25 via-orange-500/15 to-purple-500/25" />

              {/* Full-Width Interactive Word Flashcard with Native Mobile Swipe Gestures */}
              <div
                onTouchStart={handleCardTouchStart}
                onTouchEnd={handleCardTouchEnd}
                className="relative w-full flex flex-col justify-between p-3.5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#242424] backdrop-blur-2xl dark:backdrop-blur-none border border-slate-200/90 dark:border-[#4A4A4A] sm:border-2 dark:sm:border shadow-[0_25px_65px_-12px_rgba(0,0,0,0.35),0_0_25px_rgba(245,158,11,0.06)] dark:shadow-none min-h-[390px] sm:min-h-[490px] lg:min-h-[530px] select-none transition-all duration-300 overflow-hidden"
              >
                {/* Subtle Corner Flare Radiants (hidden in flat matte dark mode) */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/[0.04] dark:hidden rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/[0.04] dark:hidden rounded-full blur-3xl pointer-events-none" />

                {/* 1. Top Card Meta Bar */}
                <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2 border-b border-slate-100 dark:border-[#3F3F3F] pb-3 sm:pb-4">
                  {/* Left Badges: Card Index & High Frequency */}
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-mono font-black tracking-wider bg-slate-100/90 dark:bg-[#1B1B1B] text-slate-800 dark:text-white border border-slate-200/90 dark:border-[#3F3F3F] shadow-2xs dark:shadow-none flex items-center gap-1 shrink-0">
                      <Layers className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A] shrink-0" />
                      <span>CARD {String(activeCardIndex + 1).padStart(2, '0')}/{String(filteredThemeIdioms.length).padStart(2, '0')}</span>
                    </span>

                    <span className="text-[11px] sm:text-xs font-bold text-amber-900 dark:text-[#FCEB3A] px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-xl bg-amber-500/15 dark:bg-[#1B1B1B] border border-amber-500/30 dark:border-[#FCEB3A]/40 flex items-center gap-1 shadow-2xs dark:shadow-none shrink-0">
                      <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A] animate-pulse dark:animate-none shrink-0" />
                      <span>{currentIdiom?.frequency || 'Repeated'}</span>
                      <span className="hidden xs:inline">Freq</span>
                    </span>
                  </div>

                  {/* Right Actions: Star, Copy & Mastered Toggle */}
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleStarred(currentIdiom?.id)}
                      aria-pressed={Boolean(currentIdiom?.id && starredIds.has(currentIdiom.id))}
                      aria-label={currentIdiom?.id && starredIds.has(currentIdiom.id) ? `Unstar ${currentIdiom?.word}` : `Star ${currentIdiom?.word}`}
                      title={currentIdiom?.id && starredIds.has(currentIdiom.id) ? 'Remove Star' : 'Star Idiom'}
                      className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer shadow-2xs dark:shadow-none shrink-0 ${
                        currentIdiom?.id && starredIds.has(currentIdiom.id)
                          ? 'bg-amber-400/20 border-amber-400/60 text-amber-500 dark:text-amber-300'
                          : 'bg-slate-100/90 dark:bg-[#1B1B1B] text-slate-400 dark:text-[#B5B5B5] hover:bg-slate-200 dark:hover:bg-[#2E2E2E] hover:text-amber-500 dark:hover:text-amber-300 border-slate-200/90 dark:border-[#3F3F3F]'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${currentIdiom?.id && starredIds.has(currentIdiom.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyCard(`${currentIdiom?.word} - ${currentIdiom?.meaning} (${currentIdiom?.hindi})`)}
                      className="p-1.5 sm:p-2 rounded-xl bg-slate-100/90 dark:bg-[#1B1B1B] text-slate-700 dark:text-[#D4D4D4] hover:bg-slate-200 dark:hover:bg-[#2E2E2E] dark:hover:text-white border border-slate-200/90 dark:border-[#3F3F3F] transition-colors cursor-pointer shadow-2xs dark:shadow-none shrink-0"
                      title="Copy Idiom"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleMastered(currentIdiom?.id)}
                      className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs dark:shadow-none shrink-0 ${
                        currentIdiom?.id && masteredIds.has(currentIdiom.id)
                          ? 'bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-emerald-500/25 ring-2 ring-emerald-500/40 dark:ring-0'
                          : 'bg-slate-100/90 dark:bg-[#1B1B1B] text-slate-700 dark:text-[#D4D4D4] hover:bg-slate-200 dark:hover:bg-[#2E2E2E] dark:hover:text-white border border-slate-200 dark:border-[#3F3F3F]'
                      }`}
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 ${currentIdiom?.id && masteredIds.has(currentIdiom.id) ? 'text-white' : 'text-slate-400 dark:text-[#B5B5B5]'} shrink-0`} />
                      <span className="hidden xs:inline">{currentIdiom?.id && masteredIds.has(currentIdiom.id) ? 'Mastered ✓' : 'Mark Mastered'}</span>
                      <span className="xs:hidden">{currentIdiom?.id && masteredIds.has(currentIdiom.id) ? 'Mastered ✓' : 'Mastered?'}</span>
                    </button>
                  </div>
                </div>

                {/* 2. Central Word, Pronunciation & Meaning Area */}
                <div className="relative z-10 py-3 sm:py-6 space-y-3 sm:space-y-5 flex-1 flex flex-col justify-center">
                  
                  {/* Word Header Block */}
                  <div className="space-y-2.5 sm:space-y-3.5">
                    {/* Row 1: Word + Part of Speech + Audio Speaker + Phonetic Badge */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3.5">
                      <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 dark:text-white tracking-tight leading-tight drop-shadow-xs">
                        {currentIdiom?.word}
                      </h2>
                      {/* Part of Speech attached directly to the Word */}
                      <span className={`px-2.5 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider border font-mono shadow-xs backdrop-blur-xs ${getPosBadgeColor(currentIdiom?.partOfSpeech)}`}>
                        {currentIdiom?.partOfSpeech || 'Idiom / Phrase'}
                      </span>
                      <button
                        type="button"
                        onClick={() => currentIdiom?.word && speakWord(currentIdiom.word)}
                        title="Pronounce idiom"
                        className="p-2 sm:p-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 dark:bg-[#1B1B1B] dark:hover:bg-[#2E2E2E] active:scale-95 text-amber-700 dark:text-[#FCEB3A] border border-amber-500/30 dark:border-[#4A4A4A] dark:hover:border-[#FCEB3A] transition-all cursor-pointer shadow-xs dark:shadow-none hover:shadow-amber-500/20 group/audio"
                      >
                        <Volume2 className="w-4 h-4 text-amber-700 dark:text-[#FCEB3A] group-hover/audio:scale-110 transition-transform" />
                      </button>
                      {currentIdiom?.phonetic && (
                        <span className="px-2.5 sm:px-3.5 py-1 rounded-xl text-xs sm:text-sm font-mono font-bold bg-slate-100/80 dark:bg-[#1B1B1B] text-slate-600 dark:text-[#D4D4D4] border border-slate-200/80 dark:border-[#3F3F3F] shadow-2xs dark:shadow-none">
                          {currentIdiom.phonetic}
                        </span>
                      )}
                    </div>

                    {/* Mobile & Tablet Gesture Guidance Ribbon */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#B5B5B5] py-1.5 px-3 rounded-xl bg-slate-100/70 dark:bg-[#1B1B1B] border border-slate-200/60 dark:border-[#3F3F3F] backdrop-blur-xs dark:backdrop-blur-none">
                      <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-[#D4D4D4]">
                        <ChevronLeft className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A] shrink-0" />
                        <span>Swipe or Arrow Keys to Navigate</span>
                        <ChevronRight className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A] shrink-0" />
                      </span>
                      <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-[#FCEB3A]">
                        <Sparkles className="w-3 h-3 text-amber-500 dark:text-[#FCEB3A] shrink-0" />
                        <span className="hidden xs:inline">Tap Details Below</span>
                      </span>
                    </div>

                    {/* Row 2: Unified High-Contrast Hindi Meaning Ribbon */}
                    <div className="p-3 sm:p-4 rounded-2xl bg-amber-500/[0.08] dark:bg-[#1B1B1B] border border-amber-500/30 dark:border-[#3F3F3F] shadow-xs dark:shadow-none flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5 transition-colors">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-amber-500/25 dark:bg-[#FCEB3A] text-amber-950 dark:text-[#141414] border border-amber-500/40 dark:border-[#FCEB3A] flex items-center gap-1 shadow-2xs dark:shadow-none">
                          <Languages className="w-3.5 h-3.5" />
                          <span>हिंदी अर्थ</span>
                        </span>
                      </div>
                      <h3 className="text-base sm:text-xl font-bold font-sans text-slate-900 dark:text-white tracking-normal break-words leading-relaxed drop-shadow-xs dark:drop-shadow-none">
                        {currentIdiom?.hindi}
                      </h3>
                    </div>
                  </div>

                  {/* 3. Exam Definition & Synonyms Panel */}
                  <div className="p-3 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl bg-slate-50/90 dark:bg-[#1B1B1B] border border-slate-200/90 dark:border-[#3F3F3F] sm:border-2 dark:sm:border shadow-xs dark:shadow-none space-y-3 sm:space-y-4">
                    {/* Unified Horizontal Header Bar: Section Title + Flip/Hide Action */}
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/60 dark:border-[#3F3F3F] w-full min-w-0">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/15 dark:bg-[#2E2E2E] border border-amber-500/30 dark:border-[#4A4A4A] text-amber-950 dark:text-[#FCEB3A] text-xs font-bold font-sans shadow-2xs dark:shadow-none shrink-0">
                        <BookOpen className="w-3.5 h-3.5 text-amber-700 dark:text-[#FCEB3A] shrink-0" />
                        <span>Exam Meaning & Context</span>
                      </div>
                      
                      {/* High-Contrast Interactive Toggle Button */}
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setIsFlipped(prev => !prev);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-md dark:shadow-none flex items-center gap-1.5 transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0 ${
                          isFlipped
                            ? 'bg-slate-200 dark:bg-[#2E2E2E] hover:bg-slate-300 dark:hover:bg-[#3A3A3A] text-slate-800 dark:text-white border border-slate-300/80 dark:border-[#4A4A4A]'
                            : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 dark:bg-none dark:bg-[#FCEB3A] dark:hover:bg-[#FFF370] text-slate-950 dark:text-[#141414] shadow-amber-500/20'
                        }`}
                      >
                        {isFlipped ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5 text-slate-700 dark:text-[#D4D4D4]" />
                            <span>Hide Details</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5 text-slate-950 dark:text-[#141414]" />
                            <span>Flip to Reveal</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-1">
                      {!isFlipped && (
                        <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-[#FCEB3A] block">
                          Primary Exam Meaning
                        </span>
                      )}
                      <p className="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-950 dark:text-white leading-snug tracking-tight break-words">
                        {currentIdiom?.meaning}
                      </p>
                    </div>

                    {isFlipped ? (
                      <div className="space-y-4 pt-3 sm:pt-4 border-t border-slate-200/80 dark:border-white/10 animate-fade-in text-sm sm:text-base">
                        {/* Elevated Synonyms Matrix */}
                        {currentIdiom?.synonyms && currentIdiom.synonyms.length > 0 && (
                          <div className="p-3.5 sm:p-5 rounded-2xl bg-emerald-500/[0.04] dark:bg-emerald-950/20 border border-emerald-500/25 dark:border-emerald-500/20 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap pb-1.5 border-b border-emerald-500/15">
                              <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                                <span className="font-mono font-black text-xs sm:text-sm uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                                  Synonyms (समानार्थी शब्द)
                                </span>
                              </div>
                              <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-black bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
                                {currentIdiom.synonyms.length} Matching
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {currentIdiom.synonyms.map(syn => (
                                <span
                                  key={syn}
                                  className="px-3 sm:px-4 py-1.5 rounded-xl bg-white dark:bg-emerald-500/15 text-slate-900 dark:text-emerald-100 font-bold text-xs sm:text-sm md:text-base border border-emerald-500/30 dark:border-emerald-500/30 hover:border-emerald-500 hover:scale-105 active:scale-95 transition-all shadow-xs inline-flex items-center"
                                >
                                  {syn}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Elevated Antonyms Matrix */}
                        {currentIdiom?.antonyms && currentIdiom.antonyms.length > 0 && (
                          <div className="p-3.5 sm:p-5 rounded-2xl bg-rose-500/[0.04] dark:bg-rose-950/20 border border-rose-500/25 dark:border-rose-500/20 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap pb-1.5 border-b border-rose-500/15">
                              <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                                <span className="font-mono font-black text-xs sm:text-sm uppercase tracking-wider text-rose-800 dark:text-rose-300">
                                  Antonyms (विलोम शब्द)
                                </span>
                              </div>
                              <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-black bg-rose-500/20 text-rose-800 dark:text-rose-300 border border-rose-500/30">
                                {currentIdiom.antonyms.length} Opposites
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {currentIdiom.antonyms.map(ant => (
                                <span
                                  key={ant}
                                  className="px-3 sm:px-4 py-1.5 rounded-xl bg-white dark:bg-rose-500/15 text-slate-900 dark:text-rose-100 font-bold text-xs sm:text-sm md:text-base border border-rose-500/30 dark:border-rose-500/30 hover:border-rose-500 hover:scale-105 active:scale-95 transition-all shadow-xs inline-flex items-center"
                                >
                                  {ant}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Editorial Usage Example Card */}
                        {currentIdiom?.example && (
                          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/[0.08] via-amber-500/[0.04] to-transparent dark:bg-none dark:bg-[#242424] border-l-4 border-amber-500 dark:border-l-[#FCEB3A] border-y border-r border-amber-500/20 dark:border-[#3F3F3F] shadow-xs dark:shadow-none space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-amber-700 dark:text-[#FCEB3A] flex items-center gap-1.5">
                                <Quote className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A]" />
                                Exam Usage Example
                              </span>
                              <span className="text-[10px] font-mono text-slate-500 dark:text-[#B5B5B5]">Contextual Sentence</span>
                            </div>
                            <p className="text-base sm:text-xl font-medium text-slate-900 dark:text-white italic leading-relaxed">
                              "{currentIdiom.example}"
                            </p>
                          </div>
                        )}

                        {/* Memory Trick / Origin Vault */}
                        {currentIdiom?.mnemonic && (
                          <div className="p-4 sm:p-5 rounded-2xl bg-purple-500/[0.08] dark:bg-[#242424] border border-purple-500/30 dark:border-[#3F3F3F] shadow-xs dark:shadow-none flex items-start gap-3 sm:gap-4">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-500/20 dark:bg-[#1B1B1B] dark:border dark:border-[#3F3F3F] text-purple-700 dark:text-[#FCEB3A] flex items-center justify-center text-lg sm:text-xl shrink-0 shadow-2xs dark:shadow-none">
                              🏛️
                            </div>
                            <div className="space-y-1 flex-1 min-w-0">
                              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-purple-700 dark:text-[#FCEB3A] block">
                                Origin & Memory Trick (Mnemonic Vault)
                              </span>
                              <p className="text-sm sm:text-base md:text-lg font-medium text-purple-950 dark:text-[#D4D4D4] leading-relaxed">
                                {currentIdiom.mnemonic}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* 🌟 TACTILE BENTO ACTIVE RECALL PREVIEW MATRIX */
                      <div
                        onClick={() => {
                          soundManager.playClick();
                          setIsFlipped(true);
                        }}
                        className="mt-3 p-3.5 sm:p-4 rounded-2xl bg-slate-100/70 dark:bg-[#141414] hover:bg-slate-200/60 dark:hover:bg-[#1A1A1A] border border-slate-200/80 dark:border-[#3F3F3F] transition-all cursor-pointer group/teaser shadow-2xs dark:shadow-none"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-200/60 dark:border-[#3F3F3F]">
                          <span className="text-xs font-bold font-sans text-slate-700 dark:text-[#D4D4D4] flex items-center gap-1.5 shrink-0">
                            <Brain className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A] shrink-0" />
                            <span>Active Recall Challenge — Guess before flipping</span>
                          </span>
                          <span className="text-xs font-bold text-amber-600 dark:text-[#FCEB3A] group-hover/teaser:translate-x-0.5 transition-transform flex items-center gap-0.5 shrink-0">
                            <span>Tap to Reveal</span>
                            <ChevronRight className="w-3.5 h-3.5 text-amber-500 dark:text-[#FCEB3A]" />
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/10 dark:bg-[#1B1B1B] border border-emerald-500/25 dark:border-[#3F3F3F] flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">
                              ✓
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">Synonyms</div>
                              <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                                {currentIdiom?.synonyms?.length || 0} Words
                              </div>
                            </div>
                          </div>

                          <div className="p-2 sm:p-2.5 rounded-xl bg-rose-500/10 dark:bg-[#1B1B1B] border border-rose-500/25 dark:border-[#3F3F3F] flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-700 dark:text-rose-400 flex items-center justify-center font-bold text-xs shrink-0">
                              ✕
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">Antonyms</div>
                              <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                                {currentIdiom?.antonyms?.length || 0} Words
                              </div>
                            </div>
                          </div>

                          <div className="p-2 sm:p-2.5 rounded-xl bg-purple-500/10 dark:bg-[#1B1B1B] border border-purple-500/25 dark:border-[#3F3F3F] flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-purple-500/20 dark:bg-[#2E2E2E] text-purple-700 dark:text-[#FCEB3A] flex items-center justify-center text-xs shrink-0">
                              🏛️
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase font-bold text-purple-700 dark:text-[#FCEB3A]">Origin / Trick</div>
                              <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                                {currentIdiom?.mnemonic ? 'Available' : 'Standard'}
                              </div>
                            </div>
                          </div>

                          <div className="p-2 sm:p-2.5 rounded-xl bg-amber-500/10 dark:bg-[#1B1B1B] border border-amber-500/25 dark:border-[#3F3F3F] flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-amber-500/20 dark:bg-[#2E2E2E] text-amber-700 dark:text-[#FCEB3A] flex items-center justify-center text-xs shrink-0">
                              💬
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-[#FCEB3A]">Context</div>
                              <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                                Exam Example
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 4. Bottom Navigation Bar */}
                <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-slate-200/80 dark:border-[#3F3F3F]">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className="flex-1 sm:flex-initial px-4 sm:px-7 py-3 rounded-2xl bg-slate-100 dark:bg-[#1B1B1B] hover:bg-slate-200 dark:hover:bg-[#2E2E2E] text-slate-900 dark:text-white text-xs sm:text-sm font-black transition-all cursor-pointer shadow-xs dark:shadow-none hover:-translate-x-0.5 active:translate-x-0 border border-slate-200/90 dark:border-[#3F3F3F] flex items-center justify-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev Idiom</span>
                  </button>

                  <div className="flex flex-col items-center justify-center gap-0.5 px-2">
                    <div className="text-xs sm:text-sm font-mono font-black text-slate-800 dark:text-white">
                      {activeCardIndex + 1} <span className="text-slate-400 dark:text-[#8E8E8E] font-normal">/</span> {filteredThemeIdioms.length}
                    </div>
                    <div className="text-[10px] sm:text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      <span>{currentThemeIdioms.filter(it => it.id && masteredIds.has(it.id)).length} Mastered</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="flex-1 sm:flex-initial px-5 sm:px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 dark:bg-none dark:bg-[#FCEB3A] dark:hover:bg-[#FFF370] text-slate-950 dark:text-[#141414] text-xs sm:text-sm font-black tracking-wide transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(245,158,11,0.35)] dark:shadow-none"
                  >
                    <span>Next Idiom</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 5. Pro Tip Footer & Add Custom Action */}
                <div className="mt-3.5 pt-3 border-t border-dashed border-slate-200/80 dark:border-[#3F3F3F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-amber-900 dark:text-[#D4D4D4] font-medium bg-amber-500/[0.07] dark:bg-[#1B1B1B] p-3 rounded-2xl border border-amber-500/20 dark:border-[#3F3F3F]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base shrink-0">🎯</span>
                    <span className="leading-relaxed"><strong>Active Recall Pro Tip:</strong> Guess the meaning and Hindi phrase in your head before revealing to increase retention by 300%.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-[#FCEB3A] hover:underline shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Add Custom Idiom</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* NO IDIOMS YET: RENDER PRISTINE MASTER BLUEPRINT */
            <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-dashed border-amber-500/40 dark:border-amber-500/30 space-y-6 text-center">
              
              <div className="max-w-xl mx-auto space-y-3">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center">
                  <FolderOpen className="w-8 h-8" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  Theme #{String(currentTheme.id).padStart(2, '0')} Master Blueprint Ready
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Ready for Future Idioms Addition
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Is topic (<strong>{currentTheme.title} — {currentTheme.hindiTitle}</strong>) ka interactive layout, flashcard engine aur test preview bilkul tayyar hai. Future me jab aap is topic ke idioms provide karenge, wo turant is theme me live show hone lagenge!
                </p>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add 1st Idiom to This Theme</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTheme}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span>Check Next Theme</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Sample Blueprint Card Preview (How added idioms will appear) */}
              <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-slate-50/70 dark:bg-[#141624] border border-slate-200/80 dark:border-white/10 text-left space-y-3 opacity-90">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-200/60 dark:border-white/5 pb-2">
                  <span className="font-bold text-amber-500">SAMPLE CARD PREVIEW</span>
                  <span>CARD 01/XX</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 uppercase">
                    Idiom / Phrase
                  </span>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                    {currentTheme.sampleKeywords[0] || 'Sample Idiom Phrase'}
                  </h4>
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mt-0.5">
                    हिंदी अनुवाद यहाँ दिखेगा
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/5 text-xs text-slate-600 dark:text-slate-300">
                  <strong>Exam Meaning:</strong> Comprehensive English meaning tested in SSC CGL / CHSL papers will appear here.
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200">
                  <strong>Mnemonic Trick:</strong> Origin story & desi memory hook for 100% long-term recall.
                </div>
              </div>

            </div>
          )}
        </div>
      )}

      {/* 3. MODAL: ADD CUSTOM IDIOM TO ACTIVE THEME */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-amber-500/40 p-6 space-y-4 shadow-2xl relative">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wider">
                  Theme #{String(currentTheme.id).padStart(2, '0')} • {currentTheme.title}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  ➕ Add Idiom to Theme
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 text-xs"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewIdiom} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Idiom / Phrase Word <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newIdiomWord}
                  onChange={e => setNewIdiomWord(e.target.value)}
                  placeholder="e.g., Hit the nail on the head"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 font-bold"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Hindi Meaning (हिंदी अर्थ)
                </label>
                <input
                  type="text"
                  value={newIdiomHindi}
                  onChange={e => setNewIdiomHindi(e.target.value)}
                  placeholder="e.g., सटीक बात कहना / सही समय पर सही कदम उठाना"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Primary Exam Meaning <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={newIdiomMeaning}
                  onChange={e => setNewIdiomMeaning(e.target.value)}
                  placeholder="e.g., To say or do something exactly right."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 leading-relaxed"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Example Sentence
                </label>
                <input
                  type="text"
                  value={newIdiomExample}
                  onChange={e => setNewIdiomExample(e.target.value)}
                  placeholder="e.g., Her analysis hit the nail on the head."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Mnemonic Trick / Origin Story
                </label>
                <input
                  type="text"
                  value={newIdiomMnemonic}
                  onChange={e => setNewIdiomMnemonic(e.target.value)}
                  placeholder="e.g., Carpenter ke hathode ka nishana theek keel par lagna..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Exam Frequency
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Repeated', 'High', 'Very High'] as const).map(freq => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setNewIdiomFrequency(freq)}
                      className={`py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        newIdiomFrequency === freq
                          ? 'bg-amber-500 text-slate-950 font-black border-amber-400'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border-transparent'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-md cursor-pointer"
                >
                  Save to Theme #{currentTheme.id}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
