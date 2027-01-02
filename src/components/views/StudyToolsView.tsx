import React, { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  BookCheck,
  TreePine,
  Calculator,
  Compass,
  Search,
  Sparkles,
  RotateCw,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Brain,
  Zap,
  Flame,
  Award,
  Layers,
  Landmark,
  HelpCircle,
  BookMarked,
  Filter,
  Bookmark,
  Share2,
  Play,
  RotateCcw,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeftRight,
  Globe2,
  Hash,
  Boxes,
  Volume2,
  Percent,
  Triangle,
  ShieldCheck,
  Maximize2,
  Minimize2,
  ExternalLink,
  Grid,
  ChevronUp,
  SlidersHorizontal,
  CheckSquare,
  Languages,
  Lightbulb,
  Quote,
  HardDrive,
  WifiOff,
  Download,
  RefreshCw,
  X,
  Image as ImageIcon,
  ClipboardCheck,
  Star
} from 'lucide-react';
import { AppView } from '../layout/Sidebar';
import { EconomicsRoadmap } from './EconomicsRoadmap';
import { PolityRoadmap } from './PolityRoadmap';
import { HistoryRoadmap } from './HistoryRoadmap';
import { soundManager } from '../../utils/soundEffects';
import { haptics } from '../../utils/haptics';
import { preloadImages, HIGH_FETCH_PRIORITY_ATTR } from '../../utils/imagePreloader';
import {
  initBackgroundVocabCache,
  syncAllVocabForOffline,
  getVocabOfflineStatus,
  VocabOfflineStatus,
  VOCAB_MODULE_STATS
} from '../../utils/offlineVocabManager';

// 🛡️ Error-resilient lazy loader for offline vocabulary chunks
function lazyWithOfflineRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (error) {
      console.warn('[OfflineLazy] Initial bundle fetch failed, attempting cache retry...', error);
      try {
        await new Promise(r => setTimeout(r, 250));
        return await factory();
      } catch (retryError) {
        console.error('[OfflineLazy] Failed to load offline chunk:', retryError);
        throw retryError;
      }
    }
  });
}

// ⚡ Fast Dynamic Code Splitting for Study Tools sub-views & calculators
const CalculationBoosterAddition = lazy(() => import('./CalculationBoosterAddition').then(m => ({ default: m.CalculationBoosterAddition })));
const CalculationBoosterSubtraction = lazy(() => import('./CalculationBoosterSubtraction').then(m => ({ default: m.CalculationBoosterSubtraction })));
const CalculationBoosterMultiplication = lazy(() => import('./CalculationBoosterMultiplication').then(m => ({ default: m.CalculationBoosterMultiplication })));
const CalculationBoosterDivision = lazy(() => import('./CalculationBoosterDivision').then(m => ({ default: m.CalculationBoosterDivision })));
const CalculationBoosterTables = lazy(() => import('./CalculationBoosterTables').then(m => ({ default: m.CalculationBoosterTables })));
const CalculationBoosterSquares = lazy(() => import('./CalculationBoosterSquares').then(m => ({ default: m.CalculationBoosterSquares })));
const CalculationBoosterCubes = lazy(() => import('./CalculationBoosterCubes').then(m => ({ default: m.CalculationBoosterCubes })));
const CalculationBoosterFractions = lazy(() => import('./CalculationBoosterFractions').then(m => ({ default: m.CalculationBoosterFractions })));
const CalculationBoosterTriplets = lazy(() => import('./CalculationBoosterTriplets').then(m => ({ default: m.CalculationBoosterTriplets })));
const CalculationBoosterPowers = lazy(() => import('./CalculationBoosterPowers').then(m => ({ default: m.CalculationBoosterPowers })));
const CalculationBoosterPrimes = lazy(() => import('./CalculationBoosterPrimes').then(m => ({ default: m.CalculationBoosterPrimes })));
const SscSpecialVocabView = lazyWithOfflineRetry(() => import('./SscSpecialVocabView').then(m => ({ default: m.SscSpecialVocabView })));
const HomophonesView = lazyWithOfflineRetry(() => import('./HomophonesView').then(m => ({ default: m.HomophonesView })));
const HomographsView = lazyWithOfflineRetry(() => import('./HomographsView').then(m => ({ default: m.HomographsView })));
const FixedPrepositionsView = lazyWithOfflineRetry(() => import('./FixedPrepositionsView').then(m => ({ default: m.FixedPrepositionsView })));
const ThemeBasedIdiomsView = lazyWithOfflineRetry(() => import('./ThemeBasedIdiomsView').then(m => ({ default: m.ThemeBasedIdiomsView })));
const PictureVocabView = lazyWithOfflineRetry(() => import('./PictureVocabView').then(m => ({ default: m.PictureVocabView })));
const IdiomsExamView = lazyWithOfflineRetry(() => import('./IdiomsExamView').then(m => ({ default: m.IdiomsExamView })));
const OwsExamView = lazyWithOfflineRetry(() => import('./OwsExamView').then(m => ({ default: m.OwsExamView })));
const CoreVocabExamView = lazyWithOfflineRetry(() => import('./CoreVocabExamView').then(m => ({ default: m.CoreVocabExamView })));
import { 
  LEVEL_1_SET_01_WORDS, 
  LEVEL_1_SET_02_WORDS, 
  LEVEL_1_SET_03_WORDS, 
  LEVEL_1_SET_04_WORDS, 
  LEVEL_1_SET_05_WORDS,
  LEVEL_1_SET_06_WORDS,
  LEVEL_1_SET_07_WORDS,
  LEVEL_1_SET_08_WORDS,
  LEVEL_1_SET_09_WORDS,
  LEVEL_1_SET_10_WORDS,
  LEVEL_2_SET_01_WORDS,
  LEVEL_2_SET_02_WORDS,
  LEVEL_2_SET_03_WORDS,
  LEVEL_2_SET_04_WORDS,
  LEVEL_2_SET_05_WORDS,
  LEVEL_2_SET_06_WORDS,
  LEVEL_2_SET_07_WORDS,
  LEVEL_2_SET_08_WORDS,
  LEVEL_2_SET_09_WORDS,
  LEVEL_2_SET_10_WORDS,
  LEVEL_2_SET_11_WORDS,
  LEVEL_2_SET_12_WORDS,
  LEVEL_2_SET_13_WORDS,
  LEVEL_2_SET_14_WORDS,
  LEVEL_3_SET_01_WORDS,
  LEVEL_3_SET_02_WORDS,
  LEVEL_3_SET_03_WORDS,
  LEVEL_3_SET_04_WORDS,
  LEVEL_3_SET_05_WORDS,
  LEVEL_3_SET_06_WORDS,
  LEVEL_3_SET_07_WORDS,
  LEVEL_3_SET_08_WORDS,
  LEVEL_3_SET_09_WORDS,
  LEVEL_3_SET_10_WORDS,
  VocabItem, 
  VocabLevel 
} from '../../data/highYieldVocabData';
import { 
  LEVEL_1_SET_01_IDIOMS, 
  LEVEL_1_SET_02_IDIOMS,
  LEVEL_1_SET_03_IDIOMS,
  LEVEL_1_SET_04_IDIOMS,
  LEVEL_1_SET_05_IDIOMS,
  LEVEL_1_SET_06_IDIOMS,
  LEVEL_1_SET_07_IDIOMS,
  LEVEL_1_SET_08_IDIOMS,
  LEVEL_1_SET_09_IDIOMS,
  LEVEL_1_SET_10_IDIOMS,
  LEVEL_1_SET_11_IDIOMS,
  LEVEL_1_SET_12_IDIOMS,
  LEVEL_1_SET_13_IDIOMS,
  LEVEL_1_SET_14_IDIOMS,
  LEVEL_1_SET_15_IDIOMS,
  LEVEL_1_SET_16_IDIOMS,
  LEVEL_1_SET_17_IDIOMS,
  LEVEL_1_SET_18_IDIOMS,
  LEVEL_1_SET_19_IDIOMS,
  LEVEL_1_SET_20_IDIOMS,
  LEVEL_1_SET_21_IDIOMS,
  LEVEL_1_SET_22_IDIOMS,
  LEVEL_1_SET_23_IDIOMS,
  LEVEL_1_SET_24_IDIOMS,
  LEVEL_1_SET_25_IDIOMS,
  LEVEL_1_SET_26_IDIOMS
} from '../../data/highYieldIdiomsData';
import { 
  LEVEL_1_SET_01_OWS,
  LEVEL_1_SET_02_OWS,
  LEVEL_1_SET_03_OWS,
  LEVEL_1_SET_04_OWS,
  LEVEL_1_SET_05_OWS,
  LEVEL_1_SET_06_OWS,
  LEVEL_1_SET_07_OWS,
  LEVEL_1_SET_08_OWS,
  LEVEL_1_SET_09_OWS,
  LEVEL_1_SET_10_OWS,
  LEVEL_1_SET_11_OWS,
  LEVEL_1_SET_12_OWS,
  LEVEL_1_SET_13_OWS
} from '../../data/highYieldOwsData';
import { HIGH_YIELD_ROOT_WORDS } from '../../data/highYieldRootData';

export type { VocabItem, VocabLevel };

export type StudyToolTab = 'vocab' | 'maths' | 'ga';
export type VocabSubTab = 'core' | 'picture-vocab' | 'roots' | 'ows' | 'idioms' | 'homophones' | 'homographs' | 'fixed-prepositions' | 'ssc-special';
export type MathsSubTab = 'overview' | 'calc-booster';
export type CalcBoosterTool = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'tables' | 'squares' | 'cubes' | 'fractions' | 'triplets' | 'powers' | 'primes';

interface StudyToolsViewProps {
  initialTab?: StudyToolTab;
  initialVocabTab?: VocabSubTab;
  initialMathsTab?: MathsSubTab;
  initialCalcBoosterTool?: CalcBoosterTool;
  onNavigate?: (view: AppView) => void;
}

// -------------------------------------------------------------
// VOCABULARY DATA
// -------------------------------------------------------------

interface VocabLevelConfig {
  id: VocabLevel;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
  sets: { id: string; label: string }[];
}

const HIGH_YIELD_LEVELS: VocabLevelConfig[] = [
  {
    id: 'level-1',
    label: 'Level 1',
    shortLabel: 'L1',
    badge: 'Foundation',
    description: 'High-frequency core words essential for tier-1 exam scoring.',
    sets: [
      { id: 'set-01', label: 'Set 01' },
      { id: 'set-02', label: 'Set 02' },
      { id: 'set-03', label: 'Set 03' },
      { id: 'set-04', label: 'Set 04' },
      { id: 'set-05', label: 'Set 05' },
      { id: 'set-06', label: 'Set 06' },
      { id: 'set-07', label: 'Set 07' },
      { id: 'set-08', label: 'Set 08' },
      { id: 'set-09', label: 'Set 09' },
      { id: 'set-10', label: 'Set 10' },
      { id: 'set-11', label: 'Set 11' },
      { id: 'set-12', label: 'Set 12' },
      { id: 'set-13', label: 'Set 13' },
      { id: 'set-14', label: 'Set 14' },
      { id: 'set-15', label: 'Set 15' },
      { id: 'set-16', label: 'Set 16' },
      { id: 'set-17', label: 'Set 17' },
      { id: 'set-18', label: 'Set 18' },
      { id: 'set-19', label: 'Set 19' },
      { id: 'set-20', label: 'Set 20' },
      { id: 'set-21', label: 'Set 21' },
      { id: 'set-22', label: 'Set 22' },
      { id: 'set-23', label: 'Set 23' },
      { id: 'set-24', label: 'Set 24' },
      { id: 'set-25', label: 'Set 25' },
      { id: 'set-26', label: 'Set 26' }
    ]
  },
  {
    id: 'level-2',
    label: 'Level 2',
    shortLabel: 'L2',
    badge: 'Intermediate',
    description: 'Moderate difficulty words frequently tested in Cloze tests & Error spotting.',
    sets: [
      { id: 'set-01', label: 'Set 01' },
      { id: 'set-02', label: 'Set 02' },
      { id: 'set-03', label: 'Set 03' },
      { id: 'set-04', label: 'Set 04' },
      { id: 'set-05', label: 'Set 05' },
      { id: 'set-06', label: 'Set 06' },
      { id: 'set-07', label: 'Set 07' },
      { id: 'set-08', label: 'Set 08' },
      { id: 'set-09', label: 'Set 09' },
      { id: 'set-10', label: 'Set 10' },
      { id: 'set-11', label: 'Set 11' },
      { id: 'set-12', label: 'Set 12' },
      { id: 'set-13', label: 'Set 13' },
      { id: 'set-14', label: 'Set 14' },
      { id: 'set-15', label: 'Set 15' },
      { id: 'set-16', label: 'Set 16' },
      { id: 'set-17', label: 'Set 17' },
      { id: 'set-18', label: 'Set 18' },
      { id: 'set-19', label: 'Set 19' }
    ]
  },
  {
    id: 'level-3',
    label: 'Level 3',
    shortLabel: 'L3',
    badge: 'Exam Hard',
    description: 'Tough, nuanced vocabulary tested in Mains and high-cutoff shifts.',
    sets: [
      { id: 'set-01', label: 'Set 01' },
      { id: 'set-02', label: 'Set 02' },
      { id: 'set-03', label: 'Set 03' },
      { id: 'set-04', label: 'Set 04' },
      { id: 'set-05', label: 'Set 05' },
      { id: 'set-06', label: 'Set 06' },
      { id: 'set-07', label: 'Set 07' },
      { id: 'set-08', label: 'Set 08' },
      { id: 'set-09', label: 'Set 09' },
      { id: 'set-10', label: 'Set 10' },
      { id: 'set-11', label: 'Set 11' },
      { id: 'set-12', label: 'Set 12' },
      { id: 'set-13', label: 'Set 13' },
      { id: 'set-14', label: 'Set 14' },
      { id: 'set-15', label: 'Set 15' },
      { id: 'set-16', label: 'Set 16' },
      { id: 'set-17', label: 'Set 17' },
      { id: 'set-18', label: 'Set 18' },
      { id: 'set-19', label: 'Set 19' }
    ]
  },
  {
    id: 'advanced',
    label: 'Advanced Level',
    shortLabel: 'ADV',
    badge: 'Mastery',
    description: 'Top-tier editorial & critical reading vocabulary for 100% accuracy.',
    sets: [
      { id: 'set-01', label: 'Set 01' },
      { id: 'set-02', label: 'Set 02' },
      { id: 'set-03', label: 'Set 03' },
      { id: 'set-04', label: 'Set 04' },
      { id: 'set-05', label: 'Set 05' },
      { id: 'set-06', label: 'Set 06' },
      { id: 'set-07', label: 'Set 07' },
      { id: 'set-08', label: 'Set 08' },
      { id: 'set-09', label: 'Set 09' },
      { id: 'set-10', label: 'Set 10' }
    ]
  }
];

const DEFAULT_VOCAB_DATA: VocabItem[] = [
  ...LEVEL_1_SET_01_WORDS,
  ...LEVEL_1_SET_02_WORDS,
  ...LEVEL_1_SET_03_WORDS,
  ...LEVEL_1_SET_04_WORDS,
  ...LEVEL_1_SET_05_WORDS,
  ...LEVEL_1_SET_06_WORDS,
  ...LEVEL_1_SET_07_WORDS,
  ...LEVEL_1_SET_08_WORDS,
  ...LEVEL_1_SET_09_WORDS,
  ...LEVEL_1_SET_10_WORDS,
  ...LEVEL_2_SET_01_WORDS,
  ...LEVEL_2_SET_02_WORDS,
  ...LEVEL_2_SET_03_WORDS,
  ...LEVEL_2_SET_04_WORDS,
  ...LEVEL_2_SET_05_WORDS,
  ...LEVEL_2_SET_06_WORDS,
  ...LEVEL_2_SET_07_WORDS,
  ...LEVEL_2_SET_08_WORDS,
  ...LEVEL_2_SET_09_WORDS,
  ...LEVEL_2_SET_10_WORDS,
  ...LEVEL_2_SET_11_WORDS,
  ...LEVEL_2_SET_12_WORDS,
  ...LEVEL_2_SET_13_WORDS,
  ...LEVEL_2_SET_14_WORDS,
  ...LEVEL_3_SET_01_WORDS,
  ...LEVEL_3_SET_02_WORDS,
  ...LEVEL_3_SET_03_WORDS,
  ...LEVEL_3_SET_04_WORDS,
  ...LEVEL_3_SET_05_WORDS,
  ...LEVEL_3_SET_06_WORDS,
  ...LEVEL_3_SET_07_WORDS,
  ...LEVEL_3_SET_08_WORDS,
  ...LEVEL_3_SET_09_WORDS,
  ...LEVEL_3_SET_10_WORDS,
  ...LEVEL_1_SET_01_IDIOMS,
  ...LEVEL_1_SET_02_IDIOMS,
  ...LEVEL_1_SET_03_IDIOMS,
  ...LEVEL_1_SET_04_IDIOMS,
  ...LEVEL_1_SET_05_IDIOMS,
  ...LEVEL_1_SET_06_IDIOMS,
  ...LEVEL_1_SET_07_IDIOMS,
  ...LEVEL_1_SET_08_IDIOMS,
  ...LEVEL_1_SET_09_IDIOMS,
  ...LEVEL_1_SET_10_IDIOMS,
  ...LEVEL_1_SET_11_IDIOMS,
  ...LEVEL_1_SET_12_IDIOMS,
  ...LEVEL_1_SET_13_IDIOMS,
  ...LEVEL_1_SET_14_IDIOMS,
  ...LEVEL_1_SET_15_IDIOMS,
  ...LEVEL_1_SET_16_IDIOMS,
  ...LEVEL_1_SET_17_IDIOMS,
  ...LEVEL_1_SET_18_IDIOMS,
  ...LEVEL_1_SET_19_IDIOMS,
  ...LEVEL_1_SET_20_IDIOMS,
  ...LEVEL_1_SET_21_IDIOMS,
  ...LEVEL_1_SET_22_IDIOMS,
  ...LEVEL_1_SET_23_IDIOMS,
  ...LEVEL_1_SET_24_IDIOMS,
  ...LEVEL_1_SET_25_IDIOMS,
  ...LEVEL_1_SET_26_IDIOMS,
  ...LEVEL_1_SET_01_OWS,
  ...LEVEL_1_SET_02_OWS,
  ...LEVEL_1_SET_03_OWS,
  ...LEVEL_1_SET_04_OWS,
  ...LEVEL_1_SET_05_OWS,
  ...LEVEL_1_SET_06_OWS,
  ...LEVEL_1_SET_07_OWS,
  ...LEVEL_1_SET_08_OWS,
  ...LEVEL_1_SET_09_OWS,
  ...LEVEL_1_SET_10_OWS,
  ...LEVEL_1_SET_11_OWS,
  ...LEVEL_1_SET_12_OWS,
  ...LEVEL_1_SET_13_OWS,
  ...HIGH_YIELD_ROOT_WORDS
];



// -------------------------------------------------------------
// GENERAL AWARENESS (GA) DATA
// -------------------------------------------------------------
interface GaTopic {
  id: string;
  subject: 'Polity' | 'History' | 'Economics' | 'Geography' | 'Science' | 'Static GK';
  subCategory?: 'Ancient History' | 'Medieval History' | 'Modern History';
  title: string;
  badge: string;
  keyPoints: { label: string; detail: string }[];
  summaryNote: string;
  htmlFile?: string;
  htmlFileHi?: string;
  chapterTag?: string;
  isInteractiveMasterChapter?: boolean;
  coverImage?: string;
  quizAnchor?: string;
  practiceHtmlFile?: string;
}

const renderGaPosterFallback = (topicId: string) => {
  if (topicId === 'ga-polity-pm-com') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A1812" />
            <stop offset="52%" stopColor="#3B2E14" />
            <stop offset="100%" stopColor="#8A6015" />
          </linearGradient>
          <radialGradient id="pm-glow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.58" />
            <stop offset="58%" stopColor="#E1A837" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1A1812" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#pm-bg)" />
        <rect width="640" height="400" fill="url(#pm-glow)" />
        <circle cx="320" cy="186" r="118" fill="none" stroke="#F6C86E" strokeWidth="2.2" strokeOpacity="0.26" />
        <circle cx="320" cy="186" r="84" fill="none" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.34" />
        <circle cx="320" cy="186" r="52" fill="#E1A837" fillOpacity="0.22" stroke="#FDE68A" strokeWidth="2.4" />
        <circle cx="320" cy="186" r="24" fill="#FEF3C7" stroke="#38370D" strokeWidth="2.5" />
        <circle cx="236" cy="186" r="9" fill="#FDE68A" fillOpacity="0.88" />
        <circle cx="404" cy="186" r="9" fill="#FDE68A" fillOpacity="0.88" />
        <circle cx="320" cy="102" r="9" fill="#FDE68A" fillOpacity="0.88" />
        <circle cx="261" cy="127" r="7" fill="#5EEAD4" fillOpacity="0.82" />
        <circle cx="379" cy="127" r="7" fill="#5EEAD4" fillOpacity="0.82" />
        <circle cx="261" cy="245" r="7" fill="#5EEAD4" fillOpacity="0.82" />
        <circle cx="379" cy="245" r="7" fill="#5EEAD4" fillOpacity="0.82" />
        <path d="M120 318 H520 L548 344 H92 Z" fill="#1F190E" fillOpacity="0.72" />
        <path d="M210 294 H430 L452 318 H188 Z" fill="#92400E" fillOpacity="0.55" stroke="#FDE68A" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (topicId === 'ga-polity-fundamentals') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="fr-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B1926" />
            <stop offset="48%" stopColor="#3B251A" />
            <stop offset="100%" stopColor="#9A531C" />
          </linearGradient>
          <radialGradient id="fr-glow" cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1B1926" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#fr-bg)" />
        <rect width="640" height="400" fill="url(#fr-glow)" />
        <path d="M90 360 V180 Q320 20 550 180 V360" fill="none" stroke="#F6C86E" strokeWidth="2.5" strokeOpacity="0.28" />
        <path d="M135 360 V192 Q320 68 505 192 V360" fill="none" stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.22" />
        <line x1="210" y1="150" x2="430" y2="150" stroke="#F6C86E" strokeWidth="6" strokeLinecap="round" />
        <line x1="320" y1="104" x2="320" y2="275" stroke="#F6C86E" strokeWidth="6" strokeLinecap="round" />
        <circle cx="320" cy="100" r="10" fill="#FEF3C7" />
        <line x1="226" y1="152" x2="196" y2="220" stroke="#FDE68A" strokeWidth="2" />
        <line x1="226" y1="152" x2="256" y2="220" stroke="#FDE68A" strokeWidth="2" />
        <path d="M188 220 Q226 250 264 220 Z" fill="#F59E0B" fillOpacity="0.92" stroke="#FEF3C7" strokeWidth="1.5" />
        <line x1="414" y1="152" x2="384" y2="220" stroke="#FDE68A" strokeWidth="2" />
        <line x1="414" y1="152" x2="444" y2="220" stroke="#FDE68A" strokeWidth="2" />
        <path d="M376 220 Q414 250 452 220 Z" fill="#F59E0B" fillOpacity="0.92" stroke="#FEF3C7" strokeWidth="1.5" />
        <path d="M276 276 H364 L382 308 H258 Z" fill="#D97706" stroke="#FEF3C7" strokeWidth="1.5" />
        <circle cx="320" cy="150" r="11" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
        <circle cx="105" cy="95" r="2" fill="#FEF3C7" fillOpacity="0.55" />
        <circle cx="535" cy="88" r="2.5" fill="#FEF3C7" fillOpacity="0.45" />
        <circle cx="490" cy="140" r="1.8" fill="#FDE68A" fillOpacity="0.5" />
      </svg>
    );
  }
  if (topicId === 'ga-polity-dpsp') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="dpsp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D2B28" />
            <stop offset="48%" stopColor="#9A5B25" />
            <stop offset="100%" stopColor="#F4B860" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#dpsp-sky)" />
        <circle cx="320" cy="182" r="76" fill="#FEF3C7" fillOpacity="0.88" />
        <circle cx="320" cy="182" r="112" fill="#FDE68A" fillOpacity="0.22" />
        <path d="M0 245 Q150 185 320 228 Q490 175 640 232 V400 H0 Z" fill="#2A4036" />
        <path d="M0 278 Q190 226 365 268 Q510 230 640 262 V400 H0 Z" fill="#1E2F26" />
        <path d="M295 256 C270 295 360 322 250 400 H365 C430 330 315 298 338 256 Z" fill="#F59E0B" fillOpacity="0.48" />
        <path d="M168 254 L168 182 M168 182 L152 152 M168 182 L188 158 M168 182 L166 146" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" />
        <path d="M472 250 L472 192 M472 192 L456 168 M472 192 L492 172" stroke="#FDE68A" strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.72" />
        <path d="M0 326 Q320 290 640 326 V400 H0 Z" fill="#141C17" fillOpacity="0.72" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-microeconomics') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="micro-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#132624" />
            <stop offset="52%" stopColor="#26403B" />
            <stop offset="100%" stopColor="#9A5B25" />
          </linearGradient>
          <radialGradient id="micro-glow" cx="52%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="58%" stopColor="#E1A837" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#132624" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#micro-bg)" />
        <rect width="640" height="400" fill="url(#micro-glow)" />
        <g stroke="#FDE68A" strokeOpacity="0.12" strokeWidth="1.2">
          <line x1="110" y1="60" x2="530" y2="60" /><line x1="110" y1="115" x2="530" y2="115" />
          <line x1="110" y1="170" x2="530" y2="170" /><line x1="110" y1="225" x2="530" y2="225" />
          <line x1="190" y1="50" x2="190" y2="275" /><line x1="275" y1="50" x2="275" y2="275" />
          <line x1="360" y1="50" x2="360" y2="275" /><line x1="445" y1="50" x2="445" y2="275" />
        </g>
        <line x1="110" y1="275" x2="545" y2="275" stroke="#FEF3C7" strokeWidth="3.5" strokeOpacity="0.72" strokeLinecap="round" />
        <line x1="110" y1="275" x2="110" y2="48" stroke="#FEF3C7" strokeWidth="3.5" strokeOpacity="0.72" strokeLinecap="round" />
        <path d="M130 92 Q290 96 420 272" fill="none" stroke="#F6C86E" strokeWidth="3" strokeDasharray="8 6" strokeOpacity="0.58" />
        <line x1="158" y1="74" x2="486" y2="252" stroke="#FDE68A" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="158" y1="252" x2="486" y2="74" stroke="#5EEAD4" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="110" y1="163" x2="322" y2="163" stroke="#FEF3C7" strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.65" />
        <line x1="322" y1="163" x2="322" y2="275" stroke="#FEF3C7" strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.65" />
        <circle cx="322" cy="163" r="14" fill="#FDE68A" fillOpacity="0.32" />
        <circle cx="322" cy="163" r="7.5" fill="#FEF3C7" stroke="#132624" strokeWidth="2.5" />
        <path d="M0 302 Q320 276 640 302 V400 H0 Z" fill="#0E1715" fillOpacity="0.68" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-microeconomics-part-2') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="micro2-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A211F" />
            <stop offset="50%" stopColor="#2E3B33" />
            <stop offset="100%" stopColor="#8C5219" />
          </linearGradient>
          <radialGradient id="micro2-glow" cx="50%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#E1A837" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#1A211F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#micro2-bg)" />
        <rect width="640" height="400" fill="url(#micro2-glow)" />
        <g fill="#E1A837" fillOpacity="0.16" stroke="#FDE68A" strokeOpacity="0.22" strokeWidth="1.5">
          <rect x="400" y="210" width="38" height="72" rx="6" />
          <rect x="448" y="160" width="38" height="122" rx="6" />
          <rect x="496" y="112" width="38" height="170" rx="6" />
          <rect x="544" y="148" width="38" height="134" rx="6" />
        </g>
        <line x1="92" y1="282" x2="365" y2="282" stroke="#FEF3C7" strokeWidth="3.2" strokeOpacity="0.72" strokeLinecap="round" />
        <line x1="92" y1="282" x2="92" y2="54" stroke="#FEF3C7" strokeWidth="3.2" strokeOpacity="0.72" strokeLinecap="round" />
        <path d="M112 72 Q154 222 350 256" fill="none" stroke="#FDE68A" strokeWidth="4.8" strokeLinecap="round" />
        <path d="M118 148 Q210 286 346 92" fill="none" stroke="#5EEAD4" strokeWidth="4.8" strokeLinecap="round" />
        <circle cx="212" cy="212" r="11" fill="#FDE68A" fillOpacity="0.28" />
        <circle cx="212" cy="212" r="6" fill="#FEF3C7" stroke="#1A211F" strokeWidth="2.2" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#101715" fillOpacity="0.70" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-national-income-part-1') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ni1-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#142228" />
            <stop offset="50%" stopColor="#1E3A34" />
            <stop offset="100%" stopColor="#8A5218" />
          </linearGradient>
          <radialGradient id="ni1-glow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.46" />
            <stop offset="58%" stopColor="#E1A837" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#142228" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#ni1-bg)" />
        <rect width="640" height="400" fill="url(#ni1-glow)" />
        <circle cx="320" cy="176" r="108" fill="none" stroke="#FDE68A" strokeWidth="4" strokeOpacity="0.32" strokeDasharray="20 12" />
        <circle cx="320" cy="176" r="76" fill="none" stroke="#5EEAD4" strokeWidth="3.5" strokeOpacity="0.48" />
        <path d="M225 142 Q320 64 415 142" fill="none" stroke="#FDE68A" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M415 210 Q320 288 225 210" fill="none" stroke="#FDE68A" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="196" cy="176" r="32" fill="#2A4036" stroke="#FDE68A" strokeWidth="3" />
        <circle cx="444" cy="176" r="32" fill="#2A4036" stroke="#5EEAD4" strokeWidth="3" />
        <circle cx="320" cy="176" r="36" fill="#E1A837" fillOpacity="0.26" stroke="#FEF3C7" strokeWidth="2.5" />
        <path d="M310 162 H332 M310 172 H332 M312 162 C328 162 328 178 312 178 L329 194" fill="none" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0D1719" fillOpacity="0.72" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-national-income-part-2') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ni2-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B1F2A" />
            <stop offset="52%" stopColor="#2A3E36" />
            <stop offset="100%" stopColor="#9A5B25" />
          </linearGradient>
          <radialGradient id="ni2-glow" cx="55%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="58%" stopColor="#E1A837" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#1B1F2A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#ni2-bg)" />
        <rect width="640" height="400" fill="url(#ni2-glow)" />
        <g stroke="#FDE68A" strokeOpacity="0.12" strokeWidth="1.2">
          <line x1="90" y1="80" x2="550" y2="80" /><line x1="90" y1="145" x2="550" y2="145" />
          <line x1="90" y1="210" x2="550" y2="210" /><line x1="90" y1="275" x2="550" y2="275" />
        </g>
        <rect x="128" y="190" width="54" height="85" rx="8" fill="#5EEAD4" fillOpacity="0.45" stroke="#5EEAD4" strokeWidth="2" />
        <rect x="200" y="152" width="54" height="123" rx="8" fill="#FDE68A" fillOpacity="0.6" stroke="#FDE68A" strokeWidth="2" />
        <rect x="272" y="176" width="54" height="99" rx="8" fill="#5EEAD4" fillOpacity="0.5" stroke="#5EEAD4" strokeWidth="2" />
        <rect x="344" y="112" width="54" height="163" rx="8" fill="#E1A837" fillOpacity="0.82" stroke="#FEF3C7" strokeWidth="2" />
        <rect x="416" y="72" width="54" height="203" rx="8" fill="#FDE68A" fillOpacity="0.9" stroke="#FEF3C7" strokeWidth="2.5" />
        <path d="M138 176 L227 138 L299 160 L371 96 L443 56" fill="none" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="443" cy="56" r="8" fill="#FEF3C7" stroke="#1B1F2A" strokeWidth="2.5" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#11151C" fillOpacity="0.72" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-budget-and-taxation') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bt-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16212C" />
            <stop offset="52%" stopColor="#1D403B" />
            <stop offset="100%" stopColor="#85511E" />
          </linearGradient>
          <radialGradient id="bt-glow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.42" />
            <stop offset="58%" stopColor="#E1A837" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#16212C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bt-bg)" />
        <rect width="640" height="400" fill="url(#bt-glow)" />
        <circle cx="210" cy="175" r="78" fill="none" stroke="#FDE68A" strokeOpacity="0.22" strokeWidth="28" />
        <circle cx="210" cy="175" r="78" fill="none" stroke="#34D399" strokeWidth="28" strokeDasharray="118 372" strokeDashoffset="0" transform="rotate(-90 210 175)" />
        <circle cx="210" cy="175" r="78" fill="none" stroke="#60A5FA" strokeWidth="28" strokeDasharray="103 387" strokeDashoffset="-118" transform="rotate(-90 210 175)" />
        <circle cx="210" cy="175" r="78" fill="none" stroke="#FBBF24" strokeWidth="28" strokeDasharray="88 402" strokeDashoffset="-221" transform="rotate(-90 210 175)" />
        <circle cx="210" cy="175" r="78" fill="none" stroke="#F87171" strokeWidth="28" strokeDasharray="74 416" strokeDashoffset="-309" transform="rotate(-90 210 175)" />
        <path d="M198 156 H224 M198 168 H224 M200 156 C218 156 218 175 200 175 L220 194" fill="none" stroke="#FEF3C7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(350,86)">
          <rect x="0" y="0" width="180" height="178" rx="14" fill="#0F172A" fillOpacity="0.55" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="2" />
          <line x1="28" y1="42" x2="152" y2="42" stroke="#FDE68A" strokeWidth="3" strokeOpacity="0.85" />
          <line x1="28" y1="74" x2="132" y2="74" stroke="#5EEAD4" strokeWidth="3" strokeOpacity="0.7" />
          <line x1="28" y1="106" x2="146" y2="106" stroke="#60A5FA" strokeWidth="3" strokeOpacity="0.75" />
          <line x1="28" y1="138" x2="112" y2="138" stroke="#FBBF24" strokeWidth="3" strokeOpacity="0.8" />
        </g>
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0D141C" fillOpacity="0.72" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-inflation-and-unemployment') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="iu-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#26171C" />
            <stop offset="52%" stopColor="#3B2320" />
            <stop offset="100%" stopColor="#8F4C1D" />
          </linearGradient>
          <radialGradient id="iu-glow" cx="56%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.40" />
            <stop offset="58%" stopColor="#F87171" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#26171C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#iu-bg)" />
        <rect width="640" height="400" fill="url(#iu-glow)" />
        <g stroke="#FDE68A" strokeOpacity="0.12" strokeWidth="1.2">
          <line x1="90" y1="80" x2="550" y2="80" /><line x1="90" y1="145" x2="550" y2="145" />
          <line x1="90" y1="210" x2="550" y2="210" /><line x1="90" y1="275" x2="550" y2="275" />
        </g>
        <path d="M126 78 C156 174 268 238 498 258" fill="none" stroke="#5EEAD4" strokeWidth="5" strokeLinecap="round" />
        <circle cx="192" cy="156" r="10" fill="#FDE68A" stroke="#26171C" strokeWidth="3" />
        <circle cx="358" cy="236" r="10" fill="#5EEAD4" stroke="#26171C" strokeWidth="3" />
        <path d="M148 254 L232 206 L310 218 L404 140 L488 76" fill="none" stroke="#FCA5A5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M466 76 H488 V98" fill="none" stroke="#FCA5A5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#170E12" fillOpacity="0.72" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-banking-system-part-1') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bank1-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#101D2D" />
            <stop offset="52%" stopColor="#18364A" />
            <stop offset="100%" stopColor="#7C5221" />
          </linearGradient>
          <radialGradient id="bank1-glow" cx="50%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="58%" stopColor="#60A5FA" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#101D2D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bank1-bg)" />
        <rect width="640" height="400" fill="url(#bank1-glow)" />
        {/* Classical Central Bank Facade */}
        <polygon points="150,148 320,66 490,148" fill="#1E293B" stroke="#FDE68A" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="320" cy="118" r="14" fill="#FDE68A" fillOpacity="0.88" />
        <rect x="166" y="148" width="308" height="16" rx="3" fill="#E1A837" />
        <g fill="#FEF3C7" fillOpacity="0.88">
          <rect x="188" y="164" width="26" height="96" rx="3" />
          <rect x="242" y="164" width="26" height="96" rx="3" />
          <rect x="372" y="164" width="26" height="96" rx="3" />
          <rect x="426" y="164" width="26" height="96" rx="3" />
        </g>
        <rect x="288" y="176" width="64" height="84" rx="8" fill="#0F172A" stroke="#FDE68A" strokeWidth="2.5" />
        <path d="M308 198 H332 M308 210 H332 M310 198 C328 198 328 218 310 218 L328 238" fill="none" stroke="#FDE68A" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="150" y="260" width="340" height="16" rx="3" fill="#E1A837" />
        <rect x="132" y="276" width="376" height="14" rx="3" fill="#FDE68A" fillOpacity="0.72" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0A121C" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-banking-system-part-2') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bank2-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#121B28" />
            <stop offset="52%" stopColor="#262F44" />
            <stop offset="100%" stopColor="#6D2E2E" />
          </linearGradient>
          <radialGradient id="bank2-glow" cx="52%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.38" />
            <stop offset="58%" stopColor="#5EEAD4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#121B28" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bank2-bg)" />
        <rect width="640" height="400" fill="url(#bank2-glow)" />
        <g stroke="#FDE68A" strokeOpacity="0.12" strokeWidth="1.2">
          <line x1="90" y1="80" x2="550" y2="80" /><line x1="90" y1="145" x2="550" y2="145" />
          <line x1="90" y1="210" x2="550" y2="210" /><line x1="90" y1="275" x2="550" y2="275" />
        </g>
        {/* Liquidity Trap Curve */}
        <path d="M128 74 C148 182 222 238 352 246 L516 246" fill="none" stroke="#5EEAD4" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="352" y="218" width="164" height="44" rx="10" fill="#F87171" fillOpacity="0.22" stroke="#FCA5A5" strokeWidth="2" />
        {/* Vault Shield */}
        <g transform="translate(362,74)">
          <circle cx="56" cy="56" r="46" fill="#0F172A" fillOpacity="0.72" stroke="#FDE68A" strokeWidth="3.5" />
          <circle cx="56" cy="56" r="24" fill="none" stroke="#E1A837" strokeWidth="3" />
          <line x1="56" y1="24" x2="56" y2="88" stroke="#FDE68A" strokeWidth="2.5" />
          <line x1="24" y1="56" x2="88" y2="56" stroke="#FDE68A" strokeWidth="2.5" />
        </g>
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0B111A" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-monetary-policy') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="mp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#13221F" />
            <stop offset="52%" stopColor="#1E3A3D" />
            <stop offset="100%" stopColor="#855C1F" />
          </linearGradient>
          <radialGradient id="mp-glow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.42" />
            <stop offset="58%" stopColor="#34D399" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#13221F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#mp-bg)" />
        <rect width="640" height="400" fill="url(#mp-glow)" />
        {/* LAF Corridor Bars */}
        <rect x="112" y="88" width="416" height="44" rx="10" fill="#FCA5A5" fillOpacity="0.28" stroke="#FCA5A5" strokeWidth="2.5" />
        <rect x="112" y="150" width="416" height="44" rx="10" fill="#FDE68A" fillOpacity="0.34" stroke="#FDE68A" strokeWidth="3" />
        <rect x="112" y="212" width="416" height="44" rx="10" fill="#5EEAD4" fillOpacity="0.28" stroke="#5EEAD4" strokeWidth="2.5" />
        {/* Slider Nodes */}
        <circle cx="432" cy="110" r="14" fill="#FCA5A5" stroke="#13221F" strokeWidth="3" />
        <circle cx="316" cy="172" r="16" fill="#FDE68A" stroke="#13221F" strokeWidth="3" />
        <circle cx="212" cy="234" r="14" fill="#5EEAD4" stroke="#13221F" strokeWidth="3" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0B1514" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-balance-of-payments') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bop-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#101B2E" />
            <stop offset="52%" stopColor="#1B3654" />
            <stop offset="100%" stopColor="#0F5156" />
          </linearGradient>
          <radialGradient id="bop-glow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.40" />
            <stop offset="58%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#101B2E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bop-bg)" />
        <rect width="640" height="400" fill="url(#bop-glow)" />
        {/* Globe & Exchange Arrows */}
        <circle cx="320" cy="172" r="96" fill="none" stroke="#FDE68A" strokeOpacity="0.72" strokeWidth="3.5" />
        <ellipse cx="320" cy="172" rx="44" ry="96" fill="none" stroke="#5EEAD4" strokeOpacity="0.58" strokeWidth="2.5" />
        <ellipse cx="320" cy="172" rx="96" ry="30" fill="none" stroke="#60A5FA" strokeOpacity="0.58" strokeWidth="2.5" />
        <path d="M136 142 H242 M226 128 L244 142 L226 156" fill="none" stroke="#34D399" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M504 202 H398 M414 188 L396 202 L414 216" fill="none" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0B1320" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-poverty') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pov-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E1826" />
            <stop offset="52%" stopColor="#3B253A" />
            <stop offset="100%" stopColor="#804B2C" />
          </linearGradient>
          <radialGradient id="pov-glow" cx="54%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.38" />
            <stop offset="58%" stopColor="#F472B6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1E1826" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#pov-bg)" />
        <rect width="640" height="400" fill="url(#pov-glow)" />
        {/* Lorenz Curve & Gini Area */}
        <polygon points="156,268 484,74 484,268" fill="#FDE68A" fillOpacity="0.16" />
        <path d="M156,268 C294,258 416,222 484,74 L484,268 Z" fill="#34D399" fillOpacity="0.28" />
        <line x1="156" y1="268" x2="484" y2="74" stroke="#FDE68A" strokeWidth="3.5" strokeDasharray="10 7" />
        <path d="M156,268 C294,258 416,222 484,74" fill="none" stroke="#FCA5A5" strokeWidth="5.5" />
        <line x1="156" y1="268" x2="484" y2="268" stroke="#FEF3C7" strokeWidth="2.5" strokeOpacity="0.7" />
        <line x1="156" y1="268" x2="156" y2="74" stroke="#FEF3C7" strokeWidth="2.5" strokeOpacity="0.7" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#140F1A" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-policies-1991-reforms') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ref91-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#141C2B" />
            <stop offset="52%" stopColor="#1F3B3A" />
            <stop offset="100%" stopColor="#8B5A1E" />
          </linearGradient>
          <radialGradient id="ref91-glow" cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="58%" stopColor="#34D399" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#141C2B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#ref91-bg)" />
        <rect width="640" height="400" fill="url(#ref91-glow)" />
        {/* 3 LPG Pillars */}
        <rect x="136" y="156" width="96" height="114" rx="12" fill="#60A5FA" fillOpacity="0.4" stroke="#93C5FD" strokeWidth="2.5" />
        <rect x="272" y="114" width="96" height="156" rx="12" fill="#FDE68A" fillOpacity="0.45" stroke="#FEF3C7" strokeWidth="3" />
        <rect x="408" y="76" width="96" height="194" rx="12" fill="#34D399" fillOpacity="0.45" stroke="#6EE7B7" strokeWidth="2.5" />
        <path d="M122 142 L320 96 L496 58" fill="none" stroke="#FDE68A" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="8 6" />
        <circle cx="496" cy="58" r="10" fill="#FDE68A" stroke="#141C2B" strokeWidth="3" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0C121C" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-economics-five-year-plans') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="fyp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#122320" />
            <stop offset="52%" stopColor="#26402B" />
            <stop offset="100%" stopColor="#7C5E1F" />
          </linearGradient>
          <radialGradient id="fyp-glow" cx="55%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.44" />
            <stop offset="58%" stopColor="#86EFAC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#122320" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#fyp-bg)" />
        <rect width="640" height="400" fill="url(#fyp-glow)" />
        {/* 12 Plan Stepping Bars */}
        <g>
          <rect x="92" y="220" width="28" height="52" rx="4" fill="#86EFAC" fillOpacity="0.55" />
          <rect x="132" y="206" width="28" height="66" rx="4" fill="#FDE68A" fillOpacity="0.55" />
          <rect x="172" y="232" width="28" height="40" rx="4" fill="#FCA5A5" fillOpacity="0.55" />
          <rect x="212" y="218" width="28" height="54" rx="4" fill="#FCA5A5" fillOpacity="0.6" />
          <rect x="252" y="186" width="28" height="86" rx="4" fill="#86EFAC" fillOpacity="0.65" />
          <rect x="292" y="164" width="28" height="108" rx="4" fill="#86EFAC" fillOpacity="0.72" />
          <rect x="332" y="152" width="28" height="120" rx="4" fill="#86EFAC" fillOpacity="0.78" />
          <rect x="372" y="130" width="28" height="142" rx="4" fill="#FDE68A" fillOpacity="0.86" />
          <rect x="412" y="156" width="28" height="116" rx="4" fill="#FBBF24" fillOpacity="0.7" />
          <rect x="452" y="114" width="28" height="158" rx="4" fill="#6EE7B7" fillOpacity="0.82" />
          <rect x="492" y="96" width="28" height="176" rx="4" fill="#FDE68A" fillOpacity="0.92" />
        </g>
        <path d="M98 206 L186 218 L306 150 L386 116 L506 78" fill="none" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 306 Q320 278 640 306 V400 H0 Z" fill="#0B1614" fillOpacity="0.74" />
      </svg>
    );
  }
  if (topicId === 'ga-history-vedic-age') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="vedic-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E1410" />
            <stop offset="48%" stopColor="#692B14" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <radialGradient id="vedic-fire" cx="50%" cy="62%" r="42%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
            <stop offset="40%" stopColor="#F97316" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1E1410" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#vedic-bg)" />
        <rect width="640" height="400" fill="url(#vedic-fire)" />
        <circle cx="320" cy="155" r="95" fill="none" stroke="#FDE68A" strokeWidth="1.5" strokeOpacity="0.28" strokeDasharray="6 6" />
        <circle cx="320" cy="155" r="68" fill="none" stroke="#FDE68A" strokeWidth="1.5" strokeOpacity="0.2" />
        <path d="M320 112 C348 168 386 196 368 250 C354 274 286 274 272 250 C254 196 292 168 320 112 Z" fill="#F97316" fillOpacity="0.92" />
        <path d="M320 148 C340 186 356 208 344 246 C334 260 306 260 296 246 C284 208 300 186 320 148 Z" fill="#FEF08A" />
        <rect x="206" y="256" width="228" height="26" rx="4" fill="#3B1D14" stroke="#F6C86E" strokeWidth="1.5" />
        <rect x="176" y="282" width="288" height="32" rx="4" fill="#2A140E" stroke="#E5B662" strokeWidth="1.5" />
        <rect x="148" y="314" width="344" height="36" rx="4" fill="#1C0D09" stroke="#C28238" strokeWidth="1.2" />
      </svg>
    );
  }
  if (topicId === 'ga-history-jainism-buddhism') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="jb-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A1520" />
            <stop offset="50%" stopColor="#5E2D16" />
            <stop offset="100%" stopColor="#D98A2B" />
          </linearGradient>
          <radialGradient id="jb-sun" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1A1520" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#jb-bg)" />
        <rect width="640" height="400" fill="url(#jb-sun)" />
        <circle cx="320" cy="184" r="108" fill="none" stroke="#FDE68A" strokeWidth="2" strokeOpacity="0.26" />
        <circle cx="320" cy="184" r="82" fill="#FEF3C7" fillOpacity="0.16" />
        <path d="M188 292 A132 104 0 0 1 452 292 Z" fill="#2A1C16" stroke="#F6C86E" strokeWidth="2" />
        <rect x="292" y="168" width="56" height="22" rx="3" fill="#3B2418" stroke="#FDE68A" strokeWidth="1.5" />
        <line x1="320" y1="136" x2="320" y2="168" stroke="#FEF3C7" strokeWidth="3.5" />
        <ellipse cx="320" cy="136" rx="18" ry="5" fill="#FDE68A" />
        <rect x="148" y="292" width="344" height="28" rx="4" fill="#1F1511" stroke="#E5B662" strokeWidth="1.5" />
        <rect x="116" y="320" width="408" height="80" fill="#140D0B" fillOpacity="0.85" />
      </svg>
    );
  }
  if (topicId === 'ga-history-mahajanapada-magadha') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="mj-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D1720" />
            <stop offset="48%" stopColor="#5C2E14" />
            <stop offset="100%" stopColor="#CA7B24" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#mj-bg)" />
        <circle cx="320" cy="140" r="88" fill="#FEF3C7" fillOpacity="0.2" />
        <path d="M0 285 Q120 175 235 240 Q320 155 415 238 Q520 170 640 280 V400 H0 Z" fill="#2A1C16" fillOpacity="0.72" />
        <rect x="165" y="198" width="310" height="120" fill="#3B2418" stroke="#F6C86E" strokeWidth="1.8" />
        {[165, 225, 285, 345, 405, 445].map((x) => (
          <rect key={x} x={x} y="176" width="30" height="24" fill="#4A2E1E" stroke="#F6C86E" strokeWidth="1.5" />
        ))}
        <path d="M286 318 V262 Q320 232 354 262 V318 Z" fill="#17100D" stroke="#FDE68A" strokeWidth="1.8" />
        <rect x="0" y="318" width="640" height="82" fill="#140E0B" fillOpacity="0.86" />
      </svg>
    );
  }
  if (topicId === 'ga-history-maurya-empire') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="maurya-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#171420" />
            <stop offset="48%" stopColor="#5D2B14" />
            <stop offset="100%" stopColor="#D68726" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#maurya-bg)" />
        <circle cx="320" cy="145" r="96" fill="#FEF3C7" fillOpacity="0.2" />
        <circle cx="320" cy="145" r="56" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeOpacity="0.55" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line key={deg} x1="320" y1="89" x2="320" y2="201" stroke="#FDE68A" strokeWidth="1.4" strokeOpacity="0.4" transform={`rotate(${deg} 320 145)`} />
        ))}
        <path d="M276 206 Q320 180 364 206 L348 228 H292 Z" fill="#E5B662" stroke="#3B1D14" strokeWidth="1.5" />
        <rect x="292" y="228" width="56" height="118" fill="#D49A43" stroke="#3B1D14" strokeWidth="1.5" />
        <rect x="108" y="294" width="424" height="106" fill="#18110D" fillOpacity="0.82" />
      </svg>
    );
  }
  if (topicId === 'ga-history-post-maurya-empire') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A151B" />
            <stop offset="50%" stopColor="#613314" />
            <stop offset="100%" stopColor="#E0A030" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#pm-bg)" />
        <circle cx="320" cy="175" r="88" fill="#F6C86E" fillOpacity="0.22" stroke="#FDE68A" strokeWidth="2.5" strokeOpacity="0.65" />
        <circle cx="320" cy="175" r="70" fill="#B45309" fillOpacity="0.38" stroke="#FEF3C7" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.7" />
        <path d="M120 260 Q320 205 520 260" fill="none" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.38" />
        <path d="M90 310 Q320 245 550 310" fill="none" stroke="#FDE68A" strokeWidth="1.6" strokeOpacity="0.3" />
        <rect x="0" y="318" width="640" height="82" fill="#130E0A" fillOpacity="0.85" />
      </svg>
    );
  }
  if (topicId === 'ga-history-sangam-age') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sg-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E2733" />
            <stop offset="52%" stopColor="#16505E" />
            <stop offset="100%" stopColor="#D98A2B" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#sg-bg)" />
        <circle cx="485" cy="110" r="56" fill="#FDE68A" fillOpacity="0.28" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.55" />
        <path d="M120 250 C175 180, 265 180, 320 250 C375 180, 465 180, 520 250" fill="none" stroke="#FEF3C7" strokeWidth="2.2" strokeOpacity="0.45" />
        <path d="M70 285 Q195 250 320 285 T570 285" fill="none" stroke="#FDE68A" strokeWidth="2" strokeOpacity="0.35" />
        <path d="M40 315 Q180 285 320 315 T600 315" fill="none" stroke="#E0F2FE" strokeWidth="1.6" strokeOpacity="0.3" />
        <path d="M180 185 L220 120 L260 185 Z" fill="#F6C86E" fillOpacity="0.22" stroke="#FDE68A" strokeWidth="1.6" strokeOpacity="0.6" />
        <rect x="0" y="318" width="640" height="82" fill="#0B1318" fillOpacity="0.88" />
      </svg>
    );
  }
  if (topicId === 'ga-history-gupta-dynasty') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="gp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B120C" />
            <stop offset="50%" stopColor="#6D3C12" />
            <stop offset="100%" stopColor="#E6A93B" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#gp-bg)" />
        <circle cx="320" cy="145" r="78" fill="#FDE68A" fillOpacity="0.2" stroke="#FEF3C7" strokeWidth="2.2" strokeOpacity="0.6" />
        <rect x="298" y="88" width="44" height="230" rx="8" fill="#2A1D12" fillOpacity="0.72" stroke="#F6C86E" strokeWidth="1.8" strokeOpacity="0.68" />
        <rect x="276" y="78" width="88" height="16" rx="4" fill="#B45309" fillOpacity="0.68" stroke="#FDE68A" strokeWidth="1.4" strokeOpacity="0.7" />
        <path d="M120 265 Q320 205 520 265" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeOpacity="0.38" />
        <rect x="0" y="318" width="640" height="82" fill="#120C08" fillOpacity="0.88" />
      </svg>
    );
  }
  if (topicId === 'ga-history-post-gupta-dynasties') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pg-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D1626" />
            <stop offset="52%" stopColor="#5C2D22" />
            <stop offset="100%" stopColor="#D69032" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#pg-bg)" />
        <polygon points="320,62 390,145 250,145" fill="#FDE68A" fillOpacity="0.18" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.6" />
        <rect x="262" y="145" width="116" height="173" fill="#231618" fillOpacity="0.68" stroke="#F6C86E" strokeWidth="1.6" strokeOpacity="0.55" />
        <path d="M165 210 L215 150 L262 210 M378 210 L425 150 L475 210" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeOpacity="0.52" />
        <rect x="0" y="318" width="640" height="82" fill="#130D14" fillOpacity="0.88" />
      </svg>
    );
  }
  if (topicId === 'ga-history-temple-architecture') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ta-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B120F" />
            <stop offset="52%" stopColor="#7C3415" />
            <stop offset="100%" stopColor="#F0B143" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#ta-bg)" />
        <path d="M220 318 L245 145 Q280 78 320 62 Q360 78 395 145 L420 318 Z" fill="#2A1710" fillOpacity="0.72" stroke="#FDE68A" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M135 318 L155 210 L185 165 L215 210 L235 318" fill="#3B1E12" fillOpacity="0.55" stroke="#F6C86E" strokeWidth="1.4" strokeOpacity="0.48" />
        <path d="M405 318 L425 210 L455 165 L485 210 L505 318" fill="#3B1E12" fillOpacity="0.55" stroke="#F6C86E" strokeWidth="1.4" strokeOpacity="0.48" />
        <circle cx="320" cy="54" r="9" fill="#FEF3C7" fillOpacity="0.82" />
        <rect x="0" y="318" width="640" height="82" fill="#130C09" fillOpacity="0.88" />
      </svg>
    );
  }
  if (topicId === 'ga-history-tripartite-and-cholas') {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="tc-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#141824" />
            <stop offset="48%" stopColor="#5E2914" />
            <stop offset="100%" stopColor="#D99426" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#tc-bg)" />
        <circle cx="320" cy="178" r="98" fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeDasharray="10 6" strokeOpacity="0.72" />
        <circle cx="320" cy="178" r="68" fill="#B45309" fillOpacity="0.24" stroke="#FEF3C7" strokeWidth="1.6" strokeOpacity="0.58" />
        <polygon points="320,86 402,226 238,226" fill="none" stroke="#FEF3C7" strokeWidth="2.2" strokeOpacity="0.62" />
        <path d="M90 278 Q205 246 320 278 T550 278" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeOpacity="0.4" />
        <rect x="0" y="318" width="640" height="82" fill="#0F0E12" fillOpacity="0.88" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 400" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pres-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B1622" />
          <stop offset="52%" stopColor="#6D2E1E" />
          <stop offset="100%" stopColor="#D97724" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#pres-bg)" />
      <circle cx="320" cy="170" r="105" fill="#FDE68A" fillOpacity="0.22" />
      <path d="M235 232 Q235 128 320 118 Q405 128 405 232 Z" fill="#2A1C15" stroke="#F6C86E" strokeWidth="2" />
      <line x1="320" y1="90" x2="320" y2="120" stroke="#FEF3C7" strokeWidth="3" />
      <circle cx="320" cy="86" r="6" fill="#FEF3C7" />
      <rect x="115" y="230" width="410" height="86" rx="4" fill="#241712" stroke="#E5B662" strokeWidth="1.5" />
      {[148, 190, 232, 274, 316, 358, 400, 442, 484].map((x) => (
        <rect key={x} x={x} y="246" width="12" height="58" rx="2" fill="#F6C86E" fillOpacity="0.45" />
      ))}
      <rect x="65" y="316" width="510" height="84" fill="#171110" fillOpacity="0.82" />
      <rect x="215" y="324" width="210" height="42" rx="8" fill="#FDE68A" fillOpacity="0.22" />
    </svg>
  );
};

const GA_TOPICS: GaTopic[] = [
  {
    id: 'ga-polity-making-constitution',
    subject: 'Polity',
    title: 'Making of Indian Constitution',
    badge: 'Chapter 01 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/making_of_indian_constitution.html',
    htmlFileHi: '/study-tools-ga/polity/making_of_indian_constitution_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/making-of-constitution.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/making-of-constitution-mock/index.html',
    keyPoints: [
      { label: '01. Basics, 4 Govt Forms & Timeline', detail: 'USA Constitution (1787; Ind. 4 Jul 1776). Communist, Oligarchic, Monarchic, Totalitarian. 1928 Nehru Report (Motilal Nehru), 1934 M.N. Roy, 1935 INC demand, 1938 J.L. Nehru adult franchise declaration.' },
      { label: '02. British Offers & Cabinet Mission', detail: 'August Offer (1940), Cripps (1942 — Gandhi: "post-dated cheque on a crashing bank"), Wavell Plan (1945). Cabinet Mission (1946: Pethick-Lawrence, Cripps, Alexander). 389 seats = 296 Elected (292 Gov + 4 CC) + 93 Princely.' },
      { label: '03. Elections, Praja Mandal & Interim', detail: 'PR + STV (Jul–Aug 1946): INC 208, ML 73, Ind 15. After partition: 299 (229 Elected + 70 Nominated). Praja Mandal (1920s–40s). Interim Govt: announced 24 Aug, formed 2 Sept 1946 (Wavell → Mountbatten; C-in-C Auchinleck).' },
      { label: '04. 13 Portfolios & Objective Res.', detail: 'All 13 Interim Ministers incl. Nehru (Ext Affairs), Patel (Home/IB), Prasad (Agri), Liaquat (Finance), Jogendra Nath Mandal (Law), Bhabha (Works/Mines). 1st meeting 9 Dec 1946 (211/207); Dual role (Prasad / Mavalankar). Objective Res: 13 Dec 1946 → 22 Jan 1947.' },
      { label: '05. 8 Major & 13 Minor Committees', detail: 'Major: Nehru (Union Powers/Const/States), Patel (Provincial/Advisory "Bismarck"), Ambedkar (Drafting), Prasad (Rules/Steering) + 3 sub-comm (Kripalani, Mukherjee, Thakkar). All 13 Minor incl. S.K. Dhar, S. Varadachariar, Usha Nath Sen.' },
      { label: '06. Drafting, 3 Drafts & Readings', detail: '29 Aug 1947 (7 members, 141 days; Mitter→N. Madhav Rau, Khaitan→TTK). B.N. Rau (Advisor), S.N. Mukherjee (Chief Draftsman). Drafts: 21 Feb, 21 Oct, 4 Nov 1948. Readings: 1st (5d), 2nd (11m 2d), 3rd (26 Nov 1949). 11 sessions (165d), ₹64L, 2Y 11M 18D.' },
      { label: '07. Enforcement & Key Facts', detail: '26 Jan 1950 (1930 Purna Swaraj Day). Early 26 Nov 1949: Art 5–9, 324–329, Provisional Parliament. Original: 395 Art, 8 Sch, 22 Parts. Flag (22 Jul 1947, Pingali Venkayya 3:2), Anthem/Song (24 Jan 1950), Somnath Lahiri (Samyobad), H.M. Seervai, 12 Volumes.' },
      { label: '08. Calligraphers & Female Members', detail: 'English: Prem Bihari Narain Raizada; Hindi: Vasant Krishan Vaidya; Decorated: Nand Lal Bose & Beohar Rammanohar Sinha; Sec: H.V.R. Iyengar; Symbol: Elephant. Women: Rajkumari Amrit Kaur, Sucheta Kripalani, Sarojini Naidu.' }
    ],
    summaryNote: 'Latest Edition (Pages 2–9): 389 → 299 seats (229E+70N). 8 Major + 13 Minor Committees. 3 Drafts & 3 Readings. 284 signers (15 women), ₹64 Lakhs, 12 Volumes. Flag = 22 Jul 1947 (3:2); Symbol = Elephant. 84 MCQs (64 PYQs + 20 Core).'
  },
  {
    id: 'ga-polity-salient-features-constitution',
    subject: 'Polity',
    title: 'Salient Features of Constitution',
    badge: 'Chapter 02 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/salient_features_of_constitution.html',
    htmlFileHi: '/study-tools-ga/polity/salient_features_of_constitution_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/salient-features.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/salient-features-mock/index.html',
    keyPoints: [
      { label: '01. Lengthiest, 4 Added Parts & Written', detail: '395 Articles, 22 Parts, 8 Schedules (1950) → >448 Articles, 25 Parts, 12 Schedules. Added Parts: IV-A (42nd), IX-A (74th), IX-B (97th), XIV-A (42nd); Part VII repealed (7th CAA 1956). Written (India) vs Unwritten (UK, Israel — Knesset).' },
      { label: '02. Federalism & 4 Scholar Quotes', detail: '3-Tier Govt (Union, States, Local Bodies); borrowed from Canada. K.C. Wheare: "Quasi Federal"; Morris Jones: "Bargaining"; Granville Austin: "Cooperative"; Ivor Jennings: "Centralising tendency".' },
      { label: '03. Federal vs Unitary & 3 Organs', detail: '7 Federal vs 7 Unitary features. Parliamentary form (UK: no strict separation) vs USA (strict separation). 3 Organs: Legislative (makes laws), Executive (carries out), Judiciary (evaluates).' },
      { label: '04. Schedules 1–6 & Bodo Council', detail: 'Sch 1–4 (States/UTs, Emoluments, Oaths, RS seats). Sch 5: TAC 20 (3/4th ST MLAs), Art 244(1), 10 States. Sch 6: "ATM without Money" (no Manipur) — ADC 30 (26+4); Bodo Territorial Council 46 (40+6).' },
      { label: '05. Schedule 7: Union, State & 5 Scenarios', detail: 'Union List (97→100), State List (66→61). Parliament legislates on State List: Art 250 (Emergency), Art 356 (President\'s Rule), Art 252 (2+ States), Art 253 (Treaty), Art 249 (RS Nat\'l Interest).' },
      { label: '06. Concurrent, Repugnancy & 42nd CAA', detail: 'Concurrent List (47→52) + Doctrine of Repugnancy [Art 254(1)] + Residuary Powers (Parliament). 42nd CAA 1976 moved 5 subjects: Education, Forests, Weights/Measures, Wild Animals/Birds, Admin of Justice.' },
      { label: '07. Schedules 8–12 & I. R. Coelho (2007)', detail: 'Sch 8 (14→22: 21st, 71st KMN, 92nd BDSM, 96th Odia). Sch 9 (1st CAA 1951; I. R. Coelho 2007 — review post-24 Apr 1973). Sch 10 (52nd Defection), Sch 11 (73rd, 29 matters), Sch 12 (74th, 18 matters).' },
      { label: '08. Master Trick: "TEARS OF OLD PM"', detail: 'T-Territory (1), E-Emoluments (2), A-Affirmation (3), R-Rajya Sabha (4), S-Scheduled Areas (5), O-Other Tribal (6), F-Federal Lists (7), O-Official Langs (8), L-Land (9), D-Defection (10), P-Panchayats (11), M-Municipalities (12).' }
    ],
    summaryNote: 'Latest Edition (Pages 2–8): 4 Added Parts + Part VII repealed; Israel Knesset; Bodo Council 46 (40+6); 5 State-List Scenarios (Art 249/250/252/253/356); Art 254(1) Repugnancy; I. R. Coelho (2007); TEARS OF OLD PM.'
  },
  {
    id: 'ga-polity-preamble',
    subject: 'Polity',
    title: 'Preamble',
    badge: 'Chapter 03 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/preamble.html',
    htmlFileHi: '/study-tools-ga/polity/preamble_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/preamble.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/preamble-mock/index.html',
    keyPoints: [
      { label: '01. Official Text & w.e.f. 3 Jan 1977', detail: 'Adopted 26 Nov 1949 (Miti Margashirsha Shukla Saptami, Samvat 2006). 42nd CAA 1976 Sec. 2 took effect w.e.f. 3.1.1977. "We the People of India" = source of power.' },
      { label: '02. Origins & 5 Scholar Quotes', detail: 'Concept: USA; Language: Australia; Decorated by Beohar Rammanohar Sinha & Nand Lal Bose. Palkhivala ("ID Card"), Munshi ("Horoscope"), Barker ("Keynote"), Thakur Das ("Jewel Set/Yardstick"), Hidayatullah ("more than a Declaration").' },
      { label: '03. Socialism Types & Karl Marx', detail: 'Socialist (Russia), Capitalistic (USA), Mixed (India). Radical (classless), Gandhian (decentralised/village), Nehruvian (centralised/mixed). Marx & Engels: Bourgeoisie vs Proletariat; Communist Manifesto (1848), Das Kapital (1867).' },
      { label: '04. Secular, Democratic & Republic', detail: 'Positive Secularism (India) vs Negative (USA). John Locke ("Govt by consent", Two Treatises 1689). Direct Democracy (Switzerland, Uruguay, Latvia, Lithuania). Non-Republics: UK (Const. Monarchy), Saudi Arabia, UAE.' },
      { label: '05. 4 Objectives (J-L-E-F)', detail: '3 Justice (Social, Economic, Political — USSR/Russia). 5 Liberty (Thought, Expression, Belief, Faith, Worship), 2 Equality (Status, Opportunity), Fraternity & Republic (France).' },
      { label: '06. SC Cases & Nov 2024 Judgment', detail: 'Berubari (1960: NOT a part). Kesavananda Bharati (1973: IS a part, Art 368, Basic Structure). LIC (1995). Ashwini Kumar Upadhyay v. UOI (Nov 2024): SC rejected challenge to "Socialist" & "Secular".' },
      { label: '07. Cheat Sheet & Enforceability', detail: 'Non-justiciable (neither source of power nor restriction; aid to interpretation). 42nd CAA added Integrity, Socialist, Secular (ISS / SIS) only once.' },
      { label: '08. All 25 Parts & Articles Table', detail: 'Parts 1–22 (incl. 4A, 9A [243P–ZG], 9B [243ZH–ZT], 14A [323A–B]; Part 7 repealed by 7th CAA 1956). Articles 1 to 395.' }
    ],
    summaryNote: 'Latest Edition (Pages 2–7): 5 Scholar Quotes, 3 Types of Socialism & Marx, John Locke (1689), Direct Democracy (4 nations), Ashwini Kumar Upadhyay (Nov 2024), w.e.f. 3 Jan 1977 & All 25 Parts Table.'
  },
  {
    id: 'ga-polity-part1-part2-citizenship',
    subject: 'Polity',
    title: 'Part I (Union) & Part II (Citizenship)',
    badge: 'Chapter 04 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/part1_part2_union_citizenship.html',
    htmlFileHi: '/study-tools-ga/polity/part1_part2_union_citizenship_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/union-citizenship.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/part1-union-mock/index.html',
    keyPoints: [
      { label: '01. Articles 1–4 & 5th/9th/100th CAAs', detail: 'Union of States (no secession; "federation" absent). Art 2 (External) vs Art 3 (Internal; 5th CAA time limit). Art 4(2) Simple Majority. Berubari (1960) → 9th CA; 100th CA (2015): 111 to BD, 51 to India.' },
      { label: '02. Princely States & 1950 Part A–D', detail: '562/565 joined. J&K (26 Oct 1947, Hari Singh), Junagarh (Referendum), Hyderabad (Op POLO, Sept 1948). 1950: Part A (Governors), B (Princely), C (Chief Comm.), D (Andaman & Nicobar).' },
      { label: '03. Committees & 1956 Reorg Act', detail: 'Dhar & JVP (1948) rejected language. Potti Sriramulu (1952) → Andhra (1953). Fazl Ali (Panikkar, Kunzru) rejected tribal/Sikh states. 7th CA 1956: 14 States + 6 UTs; North Hindi belt = Bihar, UP, MP, Raj.' },
      { label: '04. State Chronology & Sikkim', detail: 'Trick: "AAM GUNAH HAI MAIM TUSSI GAO AUR MOJ LO" (1956–87; 53rd/55th/56th CAAs). 1 Nov: 7 States + 2 UTs. Sikkim (Chogyal; 35th CA Art 2A; 36th CA 1975 22nd state). 2000 (CG/UK/JH), 2014 (Telangana).' },
      { label: '05. UTs, Art 239/A/AA & J&K 2019', detail: 'Art 239 (President), 239A (14th CA Puducherry), 239AA (69th CA NCT Delhi: excl. land/police/order). D&NH merged w/ D&D (26 Jan 2020). 31 Oct 2019: J&K/Ladakh UTs, LC abolished, 107 seats (24 PoK).' },
      { label: '06. Special Provisions: Art 371–371J', detail: 'Trick: "N-A-M-A-A-S-M-A-G-K". 371 (Vidarbha/Marathwada/Saurashtra/Kutch), 371A (Nagaland customary law), 371B/C (Assam/Manipur committees), 371D/E (AP/TS & Central Univ), 371J (Kalyana-Karnataka).' },
      { label: '07. Part II: Art 5–11 & Permit System', detail: 'Single Citizenship (UK). Art 5 (Domicile), Art 6 (Pak→IN before 19 Jul 1948, Permit), Art 7 (IN→Pak after 1 Mar 1947), Art 8 (Embassy reg.), Art 9 (No dual), Art 10 (Continuance), Art 11 (Parliament).' },
      { label: '08. 1955 Act, OCI, CAA 2019, 6A & NRC', detail: 'Sec 3–10 (Jus Soli <1 Jul 1987, Sanguinis >3 Dec 2004, 3rd Sch, CAA 2003 NRC base, Sec 10: 7y/2y in 5y). OCI (2005/PIO merge 2015). CAA 2019 (Sec 6B, 31 Dec 2014, 5y vs 11y). Assam Accord Sec 6A (24 Mar 1971); NRC (1951 / 31 Aug 2019); President (IN vs USA).' }
    ],
    summaryNote: 'Latest Lectures 4 & 5 Complete: Part I (5th/9th/100th/53rd/55th/56th CAAs, Art 239A/AA, J&K 107/24, Art 371–J) + Part II (19 Jul 1948, 1987/2004, Sec 3–10, CAA 2003, OCI 2005/2015, Sec 6B CAA 2019, Sec 6A Assam & NRC).'
  },
  {
    id: 'ga-polity-fundamentals',
    subject: 'Polity',
    title: 'Fundamentals',
    badge: 'Chapter 05 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/fundamentals.html',
    htmlFileHi: '/study-tools-ga/polity/fundamentals_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/fundamentals.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/fundamental-rights-mock/index.html',
    keyPoints: [
      { label: '01. Basics, Art 12–13 & Champakam', detail: '7→6 FRs (44th CA 1978 → Art 300-A). Doctrine of Waiver, Severability & Eclipse (13(1–4), 24th CA 1971). BCCI/NCERT ≠ State. Marbury v. Madison (1803). Champakam (9 Apr 1951 → 1st CA, Art 15(4)).' },
      { label: '02. Amendability Quartet (1951–73)', detail: 'Sankari Prasad (1951, 1st CA 31A/B), Sajjan Singh (1964, 3:2, 17th CA), I.C. Golaknath (1967, 6:5), Kesavananda Bharati (1973, 24th/25th/29th CA, Basic Structure).' },
      { label: '03. Equality: Art 14–15 & Art 16–18', detail: 'Dicey Rule of Law; Anwar Ali Sarkar (1952); 15(5) 93rd, 15(6)/16(6) 103rd EWS; 16(4A) 77th, 16(4B) 81st Carry Forward. Kalelkar (1953), Mandal (1979), Indra Sawhney (1992). PIL (P.N. Bhagwati; Hussainara 1979). Art 17 (Civil Rights Act 1976); Art 18 (Balaji Raghavan 1996).' },
      { label: '04. Art 19 (SAAMRO) & Landmark Cases', detail: '97th CA co-op societies; 44th CA omitted 19(1)(f). Romesh Thappar (Cross Roads, 1950); BNSS Sec 163 (CrPC 144); Anuradha Bhasin (2020); Raj Narain (1975, Jagmohan Lal Sinha); Shreya Singhal (Sec 66A); PUCL (2004).' },
      { label: '05. Art 20, Art 21 & Harish Rana (2026)', detail: '20(1) Ratan Lal, 20(2) Maqbool Hussain, 20(3) blood/thumbprints. Golden Triangle (14,19,21). Gopalan, RC Cooper (1970, Effects Test, 25th CA), Maneka Gandhi, Puttaswamy, M.C. Mehta (1987), Joseph Shine (497), Navtej (377), Gian Kaur (1996), Common Cause (2018), Harish Rana (2026).' },
      { label: '06. Art 21A & Art 22 (Arrest & UAPA)', detail: 'Art 21A (86th CA 2002, Mohini Jain 1992 & Unnikrishnan 1993). Art 22(1–7): 24 hrs, max 3 mo preventive detention, MISA, Judicial Custody & UAPA 1967.' },
      { label: '07. Art 23–28 (Exploitation & Religion)', detail: 'Art 23 (Bonded Labour 1976, Min Wages 1948, SITA→ITPA 1956/1986). Art 24 (Child Labour Act 1986). Art 25–28: Sabarimala (2018, 4:1, Indu Malhotra), Shayara Bano (2017, 3:2), Shirur Mutt (1954, ERP Doctrine), Tax vs Fee.' },
      { label: '08. Art 29–35, AMU (2024) & 5 Writs', detail: 'St. Stephen\'s (1992, 50%). AMU (1967 Basha → 2024 7-judge 4:3 Genesis Test). Art 31A/B/C. Art 32 vs 226 (5 Writs; Certiorari 1991 +Admin). Art 33 (50th CA 1984), 34 (Martial Law UK), 35 (16(3),17,23,32(3),33,34). Citizens-only: 15,16,19,29,30.' }
    ],
    summaryNote: 'Lectures 6, 7 & 8 Complete (Zero Omission): 12 Modules, 4 Diagrams, 30 MCQs — incl. RC Cooper, Raj Narain, Ratan Lal, Maqbool, BNSS 163, Harish Rana (2026), Sabarimala, Shayara Bano, Shirur Mutt & AMU (2024 Genesis Test).'
  },
  {
    id: 'ga-polity-dpsp',
    subject: 'Polity',
    title: 'DPSP',
    badge: 'Chapter 06 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/dpsp.html',
    htmlFileHi: '/study-tools-ga/polity/dpsp_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/dpsp.jpg',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/polity/dpsp-mock/index.html',
    keyPoints: [
      { label: '01. Features, 6 Quotes & Art 36–38', detail: 'Ireland, non-justiciable Welfare State. Quotes: Austin, Wheare ("manifesto"), K.T. Shah, B.N. Rau, T. Krishnamachari ("dustbin"), L.M. Singhvi ("life-giving"). Art 38(b) 44th CA 1978.' },
      { label: '02. Art 39–41, Oxfam, NALSA & VB-G RAM G', detail: '39 ("LDC goes to PHC"). Oxfam: top 1% >40.5%, bottom 50% = 3%. 39A: Legal Services Act 1987 (Nov 9, 1995 NALSA). 41: VB-G RAM G Act 2025 (Jul 1, 2026; 100→125 days replacing MGNREGA).' },
      { label: '03. Art 42–44 & UCC (2025–26 Status)', detail: '42: Factories 1948, Maternity 2017 (26 wks). 43A (42nd), 43B (97th). 44 UCC: Uttarakhand (Jan 27, 2025), Goa (1867), Gujarat (Mar 2026), Assam (May 2026, 1st NE), MP (Jul 2026).' },
      { label: '04. Art 45–51 & 3 Classifications', detail: '45 (86th CA), 48A (42nd), 51(a–d, arbitration). Socialistic, Gandhian & Liberal-Intellectual (NOT in Constitution).' },
      { label: '05. FR vs DPSP & Basic Structure', detail: 'Champakam, Golaknath→24th, 25th CA Art 31C, Kesavananda (13 judges), Minerva Mills (1980). 31A/B/C/300A, 6 Basic Structure elements & 6-row table.' },
      { label: '06. Fundamental Duties (Art 51A a–k)', detail: 'USSR, Swaran Singh (1976: 8 proposed → 5 accepted, 3 rejected incl. taxes). 42nd CA (10), 86th CA (11th). Citizens only.' },
      { label: '07. Verma, 7 Acts & Venkatachaliah', detail: 'UAPA 1967, Nat\'l Honour 1971, Wildlife 1972, Forest Conservation 1980, RPA 1951, IPC, Civil Rights 1955. H.R. Gokhale, UDHR & Venkatachaliah (2002).' },
      { label: '08. 4 Majorities & Part XX (Art 368)', detail: 'Simple, Absolute (272/543), Effective (VP/Speaker), Special (249/312, 368, 368+States, 61). Art 368 (South Africa): 24th CA no veto, no joint sitting, 3 amendment types.' }
    ],
    summaryNote: 'Lectures 9 & 10 Complete: 10 Modules, 4 Diagrams, 25 MCQs — DPSP (VB-G RAM G 2026, UCC 2025–26, Oxfam, NALSA), Duties (Swaran Singh 8→5/3, 7 Acts) + 4 Majorities & Part XX (Art 368).'
  },
  {
    id: 'ga-polity-president-vice-president',
    subject: 'Polity',
    title: 'President & Vice-President',
    badge: 'Chapter 07 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/president_and_vice_president.html',
    htmlFileHi: '/study-tools-ga/polity/president_and_vice_president_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/president-vice-president.jpg',
    quizAnchor: '#quiz-section',
    keyPoints: [
      { label: '01. Part V Chapters & Art 52-53', detail: 'Part V has 5 chapters (Executive, Parliament, Pres. Legislative Art 123, Judiciary, CAG). President is Head of Union Executive, First Citizen, De jure head & Supreme Commander.' },
      { label: '02. Election & Vote Value (Art 54-55)', detail: 'Electoral College: Elected MPs (LS+RS) + Elected MLAs (States, Delhi, Puducherry). Nominated MPs & MLCs do NOT vote. Formulas for MLA vote value, MP vote value, and Electoral Quota.' },
      { label: '03. Term, Oath & Qualifications (Art 56-60)', detail: 'Term 5 yrs (resigns to VP). Eligible for re-election any number of times (naturalised citizen eligible). Min 35 yrs, LS qualified, no office of profit. Oath administered by CJI / Senior-most SC judge.' },
      { label: '04. Art 61 Impeachment & Vacancy (Art 62)', detail: 'Ground: Violation of Constitution. Initiated in either House by 1/4th members with 14 days notice; passed by 2/3rd of TOTAL membership of each House. Vacancy filled in 6 mos; Acting Pres: VP -> CJI -> Senior-most judge.' },
      { label: '05. Mnemonic Trick: "PrEEM TReQing..."', detail: '52-President, 53-Executive, 54-Election, 55-Manner, 56-Term, 57-Re-election, 58-Qualification, 59-Conditions, 60-Oath, 61-Impeachment, 62-Time to fill vacancy.' },
      { label: '06. Vice-President (Art 63–71)', detail: 'Ex-officio Chairman RS (Art 64), acting Pres max 6 mos. ALL MPs (elected+nominated), 20+20, ₹15k deposit, RS-qualified. Resigns to Pres (Jagdeep Dhankhar). Removal (67b): RS only (Eff. RS + Simple LS). Art 71(1–4) SC final.' },
      { label: '07. Pardons (Art 72), Cases & Art 73', detail: '5 Pardons (Respite = pregnancy). Pres pardons death & court-martial (Gov Art 161 cannot). Maru Ram (1980) & Kehar Singh (1988). Judicial powers (non-binding SC advice, 2 mo civil notice). Art 73: Union exec power.' },
      { label: '08. 15 Presidents & 15 VPs (2025)', detail: 'Rajendra Prasad longest; Zakir Husain & Fakhruddin died (B.D. Jatti acted); Reddy unopposed; Murmu 1st Tribal/15th Pres. VPs: Krishan Kant died; Hamid Ansari (2007–17, 3 Pres); Jagdeep Dhankhar (2022–25); C.P. Radhakrishnan (2025–Present).' }
    ],
    summaryNote: 'Lecture 11 Complete: 9 Modules, 4 Diagrams, 25 MCQs — PrEEM TReQing (Art 52–62), 1969 Chain, Maru Ram & Kehar Singh, 15 Presidents, 15 VPs (C.P. Radhakrishnan 2025–Present) & Art 73.'
  },
  {
    id: 'ga-polity-pm-com',
    subject: 'Polity',
    title: 'PM, Council of Ministers & AG',
    badge: 'Chapter 08 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/pm_and_council_of_ministers.html',
    htmlFileHi: '/study-tools-ga/polity/pm_and_council_of_ministers_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/pm-council-of-ministers.jpg',
    quizAnchor: '#quiz-section',
    keyPoints: [
      { label: '01. PM Chairmanships & Art 74', detail: 'Real/De facto head. Chairs NITI Aayog, Inter-State Council & NDMA. Art 74(1–2): no court inquiry. 42nd CA (1976): binding; 44th CA (1978): one reconsideration + inserted "Cabinet" in Art 352(3).' },
      { label: '02. Art 75, UNR Rao & 91st CA (2003)', detail: '75(1–6): collective responsibility to LS; 6-month non-member rule. U.N.R. Rao (1971): CoM stays on LS dissolution. 91st CA: 75(1A) 15% cap; 75(1B) defection bar (52nd CA, 10th Sch).' },
      { label: '03. 3 Types of Ministers', detail: 'Not mentioned in Constitution: Cabinet Ministers (attend meetings; Art 352), Ministers of State (no Cabinet meetings), Deputy Ministers (assist both).' },
      { label: '04. Attorney General (Art 76)', detail: '1st Law Officer, SC judge qual. (no age criteria), right of audience in all courts, pleasure of Pres. 1st: M.C. Setalvad (longest); Current (Oct 2026): R. Venkataramani.' },
      { label: '05. SG & Advocate General (Art 165)', detail: 'SG: 2nd Law Officer, non-constitutional, 3 yrs via ACC (PM), Tushar Mehta. Advocate General (Art 165): State highest law officer, Gov appt, HC judge qual.' },
      { label: '06. Dissolution, 4 RS PMs & Art 77', detail: 'PM resign/death → entire CoM ends. 4 RS PMs: Indira Gandhi, Manmohan Singh, H.D. Deve Gowda (no prior Cabinet post), I.K. Gujral. 1st to resign: Morarji Desai. Art 77: President name.' },
      { label: '07. Art 78, Quotes & 9 Powers', detail: '78(a–c): PM duties to President. Ambedkar ("instrumentality"), Nehru ("Linchpin of Government"). 9 core powers & functions.' },
      { label: '08. All PMs & Tenure Records (1947–Now)', detail: 'Nehru (16y 286d longest), Vajpayee initial (13d), Charan Singh (170d), Chandra Shekhar (7m shortest full-term), Deve Gowda (10m), V.P. Singh & Gujral (11m), Modi (2014–Present).' }
    ],
    summaryNote: 'Lecture 12 Complete: 8 Modules, 3 Diagrams, 25 MCQs — Art 74–78 & 165, 91st CA (15% cap), U.N.R. Rao (1971), R. Venkataramani, Tushar Mehta, 4 RS PMs & all PM terms (1947–Present).'
  },
  {
    id: 'ga-polity-parliament-part1',
    subject: 'Polity',
    title: 'Parliament (Part-1)',
    badge: 'Chapter 09 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/parliament_part_1.html',
    htmlFileHi: '/study-tools-ga/polity/parliament_part_1_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/parliament-part-1.jpg',
    quizAnchor: '#quiz-section',
    keyPoints: [
      { label: '01. Art 79 & New Parliament Building', detail: 'Westminster (UK), 1954 Hindi names. RS (3 Apr 1952), LS (17 Apr 1952), 1st sit (13 May 1952). New triangular 4-story complex (May 28, 2023, Bimal Patel): Gaja (N), Ashva (S), Garuda (E); Peacock (LS) & Lotus (RS).' },
      { label: '02. Art 80–81: All 30 RS & 36 LS Seats', detail: 'RS: 250 max / 245 present (233E+12N LISAS, open ballot, S. Africa/Ireland). LS: 550 max / 543E (104th CA 2019 removed Anglo-Indians Art 331). Colors: Green (LS), Red (RS).' },
      { label: '03. Art 82–85: Delimitation & Motions', detail: '4 Acts (1952/62/72/2002); 84th CA till 2026; 12th LS shortest (13m 4d); 2003 RS elector rule removed. Sessions, Adjournment Motion (50 MPs), Closure, Call Attention, Point of Order (no debate), Censure vs No-Confidence.' },
      { label: '04. Questions & Art 86–88', detail: 'Starred (Green/oral), Unstarred (White/written), Short Notice (Pink/10d). 11–12 Question Hr, 12–1 Zero Hr. Art 87 (1 Apr–31 Mar). Art 88 (AG no vote; RS PM cannot vote on LS No-Confidence).' },
      { label: '05. Officers (Art 89–98) & Secretariat', detail: 'RS: Harivansh Narayan Singh, Panel max 6. LS: Mavalankar, Ayyangar, Meira Kumar, no Dy Speaker since 2019, IPG, Panel max 10, Art 96 no casting vote, Cabinet Secretariat (5 functions).' },
      { label: '06. Art 99–106: Quorum, RPA, Whip & Privileges', detail: 'Pro-tem: Bhartruhari Mahtab (18th LS), Somnath Chatterjee caption. Quorum 1/10th, 60d absent, RPA Sec 8(1–3), Whip 15d (2/3rd 91st CA), Art 103 (EC) vs Kihoto Hollohan, ₹500/day, 40d civil immunity vs Art 361.' }
    ],
    summaryNote: 'Lectures 13 & 14 Complete: 12 Modules, 4 Diagrams, 30 MCQs — Bimal Patel (3 Gates, Peacock/Lotus), 30 RS + 36 LS seats, 12th LS (13m 4d), Question Colors, Harivansh, IPG, Cabinet Sec., RPA Sec 8(1–3) & Art 105 vs 361.'
  },
  {
    id: 'ga-polity-parliament-part2',
    subject: 'Polity',
    title: 'Parliament Part 02',
    badge: 'Chapter 10 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/parliament_part_2.html',
    htmlFileHi: '/study-tools-ga/polity/parliament_part_2_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/parliament-part-2.jpg',
    quizAnchor: '#quiz-section',
    keyPoints: [
      { label: '01. Art 107–108: Bills, Stages & Joint Sitting', detail: 'Public (1 wk) vs Private (1 mo); 3 stages (Gazette, Select/Joint Comm., Art 100(1)). Joint Sitting (Australia): DBP (1960, 1977, 2002); VP cannot preside; 3 non-lapsing conditions.' },
      { label: '02. Art 109–110: Money Bill & SC Cases', detail: 'LS only, 14 days RS, 7 provisions (fines/local taxes excluded). Aadhaar (2018 limited review). Rojer Mathew (2019): Finance Act 2017 Tribunal Rules struck down → 7-judge bench.' },
      { label: '03. Art 111: 3 Vetoes (No Qualified Veto)', detail: 'Absolute (PEPSU 1954; Salaries 1991), Suspensive (not Money Bill), Pocket (Post Office 1986; deeper than USA 10d). 24th CA (1971): no veto on CAB.' },
      { label: '04. Art 112–116: Budget, CEA, Funds & Cuts', detail: 'Acworth (1924) & Bibek Debroy (2017). Economic Survey: CEA V. Anantha Nageswaran. 3 Funds (266(1), 266(2), 267). PET Cut Motions; Vote on Account, Votes on Credit (blank cheque), Exceptional.' },
      { label: '05. PDS DAF, Art 117–123 & RS Powers', detail: '6 Budget stages (PDS DAF). Cat I (117(1)) vs Cat II (117(3)). Art 120–122. Ordinance Art 123 (vs 213; Cooper 1970, D.C. Wadhwa 1986). RS: Art 249 & 312 (IAS, IPS, IFoS).' },
      { label: '06. Committees & State Assembly Seats', detail: 'PAC (22, 1921, CAG), Estimates (30 LS, John Mathai, 1956), COPU (22, Krishna Menon, 1974), Ethics (RS 1997 / LS 2000), 24 DRSCs (31), Speaker/Dy Speaker chairs + complete 28 States & 8 UTs table.' }
    ],
    summaryNote: 'Lecture 15 Complete: 11 Modules, 4 Diagrams, 30 MCQs — Rojer Mathew (2019), PEPSU/Salaries/Post Office vetoes, Acworth/Bibek Debroy, CEA V. Anantha Nageswaran, PDS DAF, D.C. Wadhwa (1986), Ethics/24 DRSCs & full Assembly Seats table.'
  },
  {
    id: 'ga-polity-state-legislature',
    subject: 'Polity',
    title: 'State Legislature & Executive',
    badge: 'Chapter 11 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/state_legislature.html',
    htmlFileHi: '/study-tools-ga/polity/state_legislature_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/state-legislature.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. Part VI (6 Chapters) & +89/+90 Mapping', detail: 'Art 152–237 (6 Chapters: General, State Exec, Legislature, Gov Ordinance, HC, Subordinate Courts). +89 (73–111) & +90 (112–123 → 202–213). Art 153: common Gov (7th CA 1956); Art 154: exec power.' },
      { label: '02. Art 155–167: Governor, CM, Hung Assembly & Adv. Gen.', detail: 'Art 156 pleasure (unitary), 35 yrs, oath CJ of HC, Art 161 (no death/martial court). Art 163 discretion (42nd CA not binding on Gov); Hung Assembly; Art 164 (6 mos); Art 165 Adv. Gen.; Art 166–167.' },
      { label: '03. Art 168–170: KUMBAT & Delimitation (Art 329(a))', detail: '6 Bicameral (KUMBAT) + 3 UTs (DL, PY, J&K). Art 169 NOT Art 368. LA 60–500 (UP 403, WB 294, MH 288, BR 243, TN 234). Delimitation: 1952/1963/1973/2002; 42nd/84th (2026)/87th CAs; Art 329(a).' },
      { label: '04. Art 171–172: Vidhan Parishad 5-Way Split', detail: 'Max 1/3 LA, min 40. 1/3 Local bodies (NO Panchayat!), 1/12 Graduates (3+ yrs), 1/12 Teachers (3+ yrs), 1/3 MLAs, 1/6 Gov (LISAS + Cooperative). LC permanent: 1/3 retire / 2 yrs, 6-yr term.' },
      { label: '05. Art 173–197: Sessions, Disqual. & 4-Mo Delay', detail: 'MLA 25 / MLC 30; gap 6 mos; Quorum 10% (or 10); Art 191–192 (Gov + ECI). NO Joint Sitting! LC delay max 4 months (3+1); LC-origin rejected by LA lapses. Art 189(2) casting vote clarified.' },
      { label: '06. Art 198–213: 2025 SC Ruling & Ordinance', detail: 'Money Bill LA only (14d LC). Art 200 (4 options). Art 201 Tamil Nadu v. Governor (April 2025): 5-judge bench — NO rigid timelines on Pres/Gov. Art 202–213 + Permanent executive: IAS, IPS, IRS.' }
    ],
    summaryNote: 'Lecture 16 Complete: 11 Modules, 4 Diagrams, 30 MCQs — Part VI (6 Chapters), +89/+90, KUMBAT, Delimitation (1952–2002 & Art 329(a)), Art 171 (No Panchayat), NO Joint Sitting (4-mo delay), April 2025 TN v. Governor 5-judge bench & IAS/IPS/IRS.'
  },
  {
    id: 'ga-polity-courts-in-india',
    subject: 'Polity',
    title: 'Courts in India (Supreme Court, High Court & Lok Adalat)',
    badge: 'Chapter 12 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/courts_in_india.html',
    htmlFileHi: '/study-tools-ga/polity/courts_in_india_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/courts-in-india.jpg',
    quizAnchor: '#practice-quiz',
    keyPoints: [
      { label: '01. SC Basics, ADM Jabalpur & Collegium', detail: 'GoI Act 1935 (Federal Ct 1937); 1st sitting 28 Jan 1950; 1+7=8 → 1+33=34 (increase by law, reduce by CAA). Longest CJI Y.V. Chandrachud, shortest K.N. Singh. ADM Jabalpur (1976, H.R. Khanna dissent; 44th CAA). 4 Judges Cases (1982, 1993, 1998, 2015 NJAC 124A struck down).' },
      { label: '02. Sapru Committee, Quals, Removal & Pay', detail: 'Sapru Comm. (1944–45). Art 124(2A) 15th CAA 1963. Quals: 5y HC judge / 10y adv / Dist. Jurist. Judges Inquiry Act 1968 (50 RS / 100 LS; 3-member comm.). V. Ramaswami (1991). Salary ₹2.5L / CJI ₹2.8L (CFI).' },
      { label: '03. Art 126–147 & "SAARC" Trick', detail: '126 Acting CJ, 127 Ad Hoc, 128 Retired, 129 Record, 130 Delhi. 131 Original (excludes treaties/water/FC; 131A repealed 43rd CAA). 134A (44th CAA). 136 SLP (no martial). 137 Review (Quadri 3 types). 139A (42nd CAA). 143 Advisory (Canada). Fathima Beevi (1989), B.V. Nagarathna (2027), 52nd Gavai, 53rd Surya Kant.' },
      { label: '04. High Courts (Art 214–231) & "NHRC" Trick', detail: '25 HCs (Delhi only independent UT HC; J&K+Ladakh common). Max 62, NO Dist. Jurist. Oath Governor, Resign Pres. Pay State / Pension India. Art 224 Addl. (≤2 yrs). 226 wider writs (Chandra Kumar 1997). 5 UT mappings; 1st HC Calcutta (1862); Allahabad (17 Mar 1866); Anna Chandy; Leila Seth.' },
      { label: '05. Subordinate, Family, Small & Lok Adalat', detail: 'Art 232 repealed (7th CAA). Art 233 (7y adv), 233A (20th CAA 1966), 235 (Sec. 366 CrPC death confirmation), 236, 241. Family Courts 1984 (>1M, 2+ HC bench). Small Causes 1887. Lok Adalat (LSA 1987 / 9 Nov 1995; Permanent ₹1 Cr).' },
      { label: '06. PIL, Part XIV-A Tribunals, CAT & Facts', detail: 'PIL (Bhagwati/Krishna Iyer; S.P. Gupta 1981). 42nd CAA (Swaran Singh): 323A (CAT, 1985 Act) & 323B. Arthur Schlesinger Jr. (Judicial Activism), B.R. Gavai (Bombay HC), Munsiff Court, Delhi HC→HP till 25 Jan 1971, Curative Petition (Rupa Ashok Hurra 2002).' }
    ],
    summaryNote: 'Lectures 17 & 18 Complete: 12 Modules, 4 Diagrams, 30 MCQs — ADM Jabalpur, Sapru Comm., V. Ramaswami, Quadri 3 Reviews, 25 HCs, 233A/Sec. 366 CrPC, Family Courts 1984, Permanent Lok Adalat (₹1 Cr), PIL, CAT (323A) & Curative Petition (2002).'
  },
  {
    id: 'ga-polity-local-government',
    subject: 'Polity',
    title: 'Local Government (Panchayati Raj, Municipalities & Co-ops)',
    badge: 'Chapter 13 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/local_government.html',
    htmlFileHi: '/study-tools-ga/polity/local_government_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/local-government.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. Vision (Art 40) & 6 PRI Committees', detail: 'Gandhi\'s Gram Swaraj. Balwant Rai Mehta (1957, 3-tier; Nagaur 2 Oct 1959, AP 11 Oct 1959), Ashok Mehta (1977, 2-tier), G.V.K. Rao (1985), L.M. Singhvi (1986, constitutional status), Thungon (1988) & Gadgil (1988).' },
      { label: '02. 73rd CAA 1992 (Part IX • 243–243O)', detail: '11th Schedule (29 items), enforced 24 Apr 1993 (P.V. Narasimha Rao). Art 243A (2 meetings/yr), 243B (≤20L no intermediate), 243C–D (1/3rd women), 243E (6-mo rule, remainder), 243F (min age 21).' },
      { label: '03. Village Courts, Art 243H–M & PESA 1996', detail: 'Gram Nyayalayas Act 2008 (eff. 2 Oct 2009; Nyayadhikari) vs Nyaya Panchayat. 243K SEC (Gov appt, Pres removal). 243M exempt: Nagaland, Meghalaya, Mizoram & Manipur hills. PESA 1996 (5th Sch; ST ≥50%, Gram Sabha mining nod).' },
      { label: '04. 74th CAA 1992 (Part IXA • 243P–243ZG)', detail: '12th Schedule (18 items). Madras 1687–88, Calcutta/Bombay 1726, Mayo 1870, Ripon 1882 (Magna Carta). 8 ULG types; 3 types (Corp./Council/Nagar Panchayat). 243ZD (4/5th) & 243ZE (2/3rd).' },
      { label: '05. Co-operative Societies (97th CAA, 2011)', detail: 'Part IXB (Art 243ZH–243ZT). Amul, IFFCO, Lijjat Papad. Art 243ZM (apex audit before State Legislature); Art 243ZT (inconsistent state law max 1 year).' }
    ],
    summaryNote: 'Lecture 19 Complete: 11 Modules, 4 Diagrams, 30 MCQs — 6 PRI Committees, 73rd/74th/97th CAAs, Gram Nyayalaya, PESA 1996, full A–O trick, Ripon 1882, 8 ULGs, 243ZD/ZE & Co-operatives.'
  },
  {
    id: 'ga-polity-centre-state',
    subject: 'Polity',
    title: 'Centre-State Relations & Zonal Councils',
    badge: 'Chapter 14 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/centre_state_relations.html',
    htmlFileHi: '/study-tools-ga/polity/centre_state_relations_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/centre-state-relations.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. Legislative Relations (Part XI • 245–255)', detail: 'Canada strong-Centre model. Art 245(2) extra-territorial (FEOA 2018). 246A GST, 248 residuary, 249 RS 2/3 (1 yr), 250 Emergency (6 mos), 252–253, 254(2) Repugnancy, 255 subsequent assent.' },
      { label: '02. Administrative & Water (Part XI • 256–262)', detail: '256 compliance (CAA), 257 highways/railways, 258(1) agreement vs 258(2) law (no consent). 259 repealed (7th CAA). 260–261. 262 Inter-State River Water Disputes Act 1956 (Cauvery, Krishna) & River Boards Act 1956.' },
      { label: '03. Inter-State Council (263) & 3 Commissions', detail: 'Est. 28 May 1990 (PM + CMs + Admins + 6 Cabinet Min.). Rajmannar (1969 TN), Sarkaria (1983, Art 356 sparingly) & Punchhi (2007, 6-mo reserved bill limit).' },
      { label: '04. Financial (Part XII • 264–279) & Art 302', detail: '265 no tax w/o law (Centre/Railways elec. exempt), 266–267 Funds, 268/269/269A (101st CAA), 270 Vertical 41% & Horizontal, 271 Cess/Surcharge (not shared), 272 repealed (80th CAA), 279 net proceeds, 302 trade.' },
      { label: '05. 5 Zonal Councils (1956) & NEC (1971)', detail: 'Statutory (Home Minister chair; CM rotating 1 yr). Northern (Delhi), Southern (Chennai), Central (Prayagraj), Eastern (Kolkata — no Sikkim!), Western (Mumbai) & NEC (Shillong, 1971 Act, 8 states incl. Sikkim).' }
    ],
    summaryNote: 'Lecture 20 Complete: 10 Modules, 4 Diagrams, 30 MCQs — Art 245–279 & 302, FEOA 2018, Water Disputes 1956, Inter-State Council (1990), Rajmannar/Sarkaria/Punchhi, 41% Vertical Devolution & 5 Zonal Councils + NEC (1971).'
  },
  {
    id: 'ga-polity-bodies',
    subject: 'Polity',
    title: 'Constitutional & Non-Constitutional Bodies',
    badge: 'Chapter 15 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/constitutional_non_constitutional_bodies.html',
    htmlFileHi: '/study-tools-ga/polity/constitutional_non_constitutional_bodies_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/constitutional-bodies.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. ECI (Art 324–329) & Services (308–314)', detail: 'Est. 26 Jan 1950; EPIC 1993; 61st CAA (21→18); 19th CAA; Sukumar Sen (1st) & Gyanesh Kumar (26th). Art 312 AIS (IAS/IPS/IFoS; RS 2/3); 28th CAA 1972 (312A & repealed 314).' },
      { label: '02. UPSC / SPSC / JPSC (Art 315–323)', detail: 'UPSC 6/65 (CFI); SPSC 6/62 (Gov appt, Pres removal); JPSC statutory (PB Reorg 1966, reports to Govs). Art 317 removal via SC enquiry.' },
      { label: '03. 16th FC (2026–31), GST & SC/ST/BC', detail: 'Art 280–281: Arvind Panagariya (42.5% Income, 17.5% Pop., 10% Area/Demo/Forest/GDP, Tax/Fiscal 0% removed!). GST Council (279A, 33 members, 3/4 vote). NCSC 338, NCST 338A (89th CAA), NCBC 338B (102nd CAA).' },
      { label: '04. CAG (148–151, 279), AG & Statutory', detail: 'V. Narahari Rao (1st), K. Sanjay Murthy (current); CGA compiles Centre. AG (76), SG, Adv. Gen. (165). NHRC/SHRC (1993, 3/70, V. Ramasubramanian), CIC (2005), CVC (1964/2003, 4/65), Lokpal (2013/2014, A.M. Khanwilkar), Lokayukta (MH 1971).' },
      { label: '05. NCW, UGC, NIA, CBI, Law Comm., NITI & ED', detail: 'NCW (1992, Vijaya Kishor Rahatkar), UGC (1956), NIA (2008), CBI (1963, DSPE 1946), 23rd Law Comm. (Dinesh Maheshwari), NITI Aayog (1 Jan 2015, Suman Bery & B.V.R. Subrahmanyam), ED (FEMA 1999, PMLA 2002, FEOA 2018).' }
    ],
    summaryNote: 'Lecture 21 Complete: 12 Modules, 4 Diagrams, 30 MCQs — ECI, UPSC/SPSC/JPSC, 16th FC (Feb 2026), GST 279A, NCSC/NCST/NCBC, CAG/CGA, NHRC/CIC/CVC/Lokpal (slide typo flagged!), NCW/UGC/NIA, CBI, Law Comm., NITI Aayog & ED.'
  },
  {
    id: 'ga-polity-emergency-uts',
    subject: 'Polity',
    title: 'Emergency, Official Language, UTs & Tribal Areas',
    badge: 'Chapter 16 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/emergency_language_uts.html',
    htmlFileHi: '/study-tools-ga/polity/emergency_language_uts_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/emergency-language-uts.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. Emergency Basics (Part XVIII • 352–360)', detail: 'Weimar Germany + GoI Act 1935. 3 grounds (Armed Rebellion, 44th CAA). 1962/1971/1975 (25 June Samvidhan Hatya Diwas). Operation Gibraltar (1965), Tashkent (1966), Shimla (2 July 1972), Bangladesh PM Tarique Rahman (17 Feb 2026).' },
      { label: '02. Art 352–353 & Art 358 vs 359', detail: '1 mo special majority, indefinite; LS simple maj. revokes. Minerva Mills (1980). Art 358: Art 19 (NO Armed Rebellion). Art 359: Art 20 & 21 NEVER suspended!' },
      { label: '03. Art 356, S.R. Bommai (1994) & Art 360', detail: '2 mos simple majority, max 3 yrs; Art 365. Bommai (9-judge bench, floor test). PB 1951 (1st), MN (11 most), UP (10), CG & TS (0). Art 360 Financial: never imposed!' },
      { label: '04. Official Language (Part XVII • 343–351)', detail: 'Hindi Devanagari; Official Languages Act 1963; 1st Comm. B.G. Kher (1955); Art 348 English courts; 350A & 350B (7th CAA 1956); 351 Hindi.' },
      { label: '05. UTs (239–242) & Part X (244 & 244A)', detail: '239A (14th CAA 1962), 239AA/AB Delhi (69th CAA; land/police/public order), 239B (27th CAA 1971 — slide slip fixed!), 242 Coorg repealed. 5th Sch vs 6th Sch (AMTM) & 244A Assam.' }
    ],
    summaryNote: 'Lecture 22 Complete: 11 Modules, 4 Diagrams, 30 MCQs — Art 352–360, Tashkent/Shimla/Tarique Rahman (2026), Minerva Mills & Bommai, Part XVII (343–351), UTs (239–242, 239B fixed!) & 5th/6th Schedules (AMTM).'
  },
  {
    id: 'ga-polity-historical-background',
    subject: 'Polity',
    title: 'Historical Background (1600–1947)',
    badge: 'Chapter 17 • Master Notes',
    chapterTag: 'Polity Masterclass',
    htmlFile: '/study-tools-ga/polity/historical_background.html',
    htmlFileHi: '/study-tools-ga/polity/historical_background_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/historical-background.jpg',
    quizAnchor: '#sec-quiz',
    keyPoints: [
      { label: '01. EIC & 1773–1793 Acts', detail: 'Charter 1600; Masulipatnam 1611, Surat 1613 (Jahangir). 1773: Warren Hastings, SC Calcutta 1774 (Elijah Impey). 1781 Settlement. 1784 Pitt\'s India (Dual Control). 1793 (+20 yrs).' },
      { label: '02. Charter Acts: 1813, 1833 & 1853', detail: '1813: tea/China kept, ₹1L edu, William Carey (1800) & Thomas Apostle. 1833 St. Helena: William Bentinck, Macaulay. 1853: open ICS (Satyendranath Tagore 1863).' },
      { label: '03. Crown Rule: 1858, Peel, 1861 & 1892', detail: '1858: Canning 1st Viceroy, Sec. of State (15-member). Peel Comm. (1858). 1861: 3 Indians (1862), Portfolio (1859), 6-mo ordinance. 1892: indirect elections, budget talk (no vote/supp.).' },
      { label: '04. 1909 Morley-Minto & 1919 Mont-Ford', detail: '1909: 16→60, S.P. Sinha, Minto communal electorate. 1919: Provincial Dyarchy, bicameralism, CPSC 1926 (Ross Barker), High Comm. London, sep. electorate extended.' },
      { label: '05. GoI Act 1935 & Independence Act 1947', detail: '1935: 6/11 bicameral, 14% vote, RBI, Federal Ct 1937, Burma sep., lists 59/54/36, Sindh/Orissa. 1947 June 3rd Plan: Mountbatten (1st GG), C. Rajagopalachari (1st Indian GG).' }
    ],
    summaryNote: 'Lecture 23 Complete: 10 Modules, 4 Diagrams, 30 MCQs — 1600–1947 full ladder (Hastings → Bentinck → Canning → Mountbatten → Rajagopalachari), Peel Comm., CPSC 1926 & GoI Act 1935.'
  },
  {
    id: 'ga1',
    subject: 'Polity',
    title: 'Most Repeated Constitutional Articles',
    badge: 'Articles 14-51A',
    coverImage: '/ga-covers/constitutional-articles.jpg',
    keyPoints: [
      { label: 'Article 14', detail: 'Equality before law and equal protection of the laws.' },
      { label: 'Article 19', detail: 'Protection of 6 fundamental freedoms (Speech, Assembly, Association, Movement, Residence, Profession).' },
      { label: 'Article 21', detail: 'Protection of Life and Personal Liberty (includes Right to Privacy - Puttaswamy case).' },
      { label: 'Article 21A', detail: 'Right to Education (6 to 14 years) added by 86th Constitutional Amendment 2002.' },
      { label: 'Article 32', detail: 'Right to Constitutional Remedies (5 Writs: Habeas Corpus, Mandamus, Prohibition, Quo-Warranto, Certiorari) - Heart and Soul of Constitution.' },
      { label: 'Article 44', detail: 'Uniform Civil Code (UCC) under Directive Principles of State Policy.' },
      { label: 'Article 51A', detail: '11 Fundamental Duties (Added on recommendation of Swaran Singh Committee via 42nd Amendment 1976).' }
    ],
    summaryNote: 'Trick for 12 Schedules: "TEARS OF OLD PM" (Territories, Emoluments, Affirmations, Rajya Sabha, Scheduled areas, Other tribal areas, Federal lists, Official Languages, Land reforms, Defection, Panchayats, Municipalities).'
  },
  {
    id: 'ga-history-stone-age',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Stone Age (Pre-History & Chalcolithic)',
    badge: 'Chapter 01 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/stone_age.html',
    htmlFileHi: '/study-tools-ga/history/stone_age_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/stone-age.jpg?v=2',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/history/stone-age-mock/index.html',
    keyPoints: [
      { label: '01. Timeline & History Division', detail: 'BC/BCE decreases ahead in time, AD/CE increases (8th C BC = 700–800 BC; 3rd C AD = 200–300 AD). Earth is 4.5 billion yrs old. James Mill (1817, "The History of British India") split history into Hindu, Muslim & British.' },
      { label: '02. Pre, Proto & Three-Age System', detail: 'Archaeology (no written proof): Pre-history (Stone & Copper), Proto-history (Bronze). History: deciphered writing. C.J. Thomsen Three-Age System: Stone (Pre-history), Bronze (Proto-history), Iron (History).' },
      { label: '03. Stone Age Tool Overview', detail: 'Palaeolithic = large rough stone tools (5L–10k BC); Mesolithic = tiny sharp microliths (9k–7k BC / SSC: 12k–10k BC); Neolithic = polished stone tools (7k–1k BC); Chalcolithic = Copper + stone (3.5k–1k BC).' },
      { label: '04. Lower / Early Palaeolithic', detail: '5 Lakh–50,000 BC (Pleistocene / Ice Age). Cleavers & hand axes. Key sites: Soan/Sohan Valley (PB), Belan Valley (UP), Bori (MH, earliest), Didwana (RJ), Hunasagi (KA), Pahalgam (JK), Patne (MH, 1st ostrich eggshell), Mangar Bani (HR), Chirki-Nevasa (H.D. Sankalia).' },
      { label: '05. Middle Palaeolithic', detail: '50,000–40,000 BC. Flake technology (Levallois technique — striking a stone core to remove flakes). Hunting & food gathering. Sites: Attirampakkam (TN, animal footprints) & Sanghao Caves (Pakistan).' },
      { label: '06. Upper Palaeolithic', detail: '40,000–10,000 BC (last phase of Pleistocene). Era of Homo Sapiens (modern man). Flint stone; blade & burins. Sites: Bhimbetka (MP), Inamgaon & Nevasa (MH), Didwana (RJ), Baghor (MP).' },
      { label: '07. Evolution of Man & Bhimbetka', detail: 'Sequence: Australopithecus -> Homo Habilis -> Homo Erectus -> Homo Neanderthalensis -> Homo Sapiens Sapiens. Homo Erectus skull: Hathnora (Narmada, MP). Bhimbetka discovered 1957 by V.S. Wakankar (Raisen, Vindhyachal, 40 km SE of Bhopal).' },
      { label: '08. Mesolithic (Microlithic) Period', detail: 'Transitional phase; warmer climate increased flora & fauna; hunters & herders. Earliest animal domestication: Bagor (RJ, largest microlithic site) & Adamgarh (MP). Also Langhnaj (GJ), Chopani Mando (UP), Sanganakallu (KA), Tuticorin (TN).' },
      { label: '09. Neolithic Period (7000–1000 BC)', detail: 'Circular (communal) & rectangular (individual) houses; polished tools (celt, chisels, adzes); cord-impressed pottery invented. Mehrgarh (oldest; wheat, barley, cotton), Burzahom (dogs buried with masters), Gufkral, Chirand (bone tools), Hallur (millet), Utnur, Koldihwa/Mahagara (rice), Daojali Hading (Jadeite), Catal Huyuk.' },
      { label: '10. Chalcolithic & Regional Cultures', detail: '1st metal: Copper (3500–1000 BC). Rural communities, BRW & OCP pottery, urn burial. TRAP: Did NOT know horses or burnt bricks. Cultures: Jorwe (MH — Daimabad largest), Ahar–Banas–Gilund (RJ; Ganeshwar copper), Kayatha/Malwa/Eran (MP), Prabhash & Rangpur (GJ).' },
      { label: '11. All-Maps Sites Directory & 18 PYQs', detail: 'Includes filterable directory of all Palaeolithic, Mesolithic, Neolithic & Chalcolithic map sites plus 18 SSC PYQ practice MCQs with live scoring and Hinglish explanations.' }
    ],
    summaryNote: 'SSC Traps: Earliest animal domestication = Bagor & Adamgarh. Rice = Koldihwa (7000 BC). Ostrich eggshell = Patne. Dogs with masters = Burzahom. Chalcolithic people did NOT know Horses & Burnt Bricks.'
  },
  {
    id: 'ga-history-indus-valley-civilization',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Indus Valley Civilization (Harappan)',
    badge: 'Chapter 02 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/indus_valley_civilization.html',
    htmlFileHi: '/study-tools-ga/history/indus_valley_civilization_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/indus-valley-civilization.jpg?v=2',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Phases, ASI & 4 Boundaries', detail: '2500–1750 BCE (Bronze Age). Named by John Marshall. Harappa (1921, Dayaram Sahni) & Mohenjodaro (1922, R.D. Banerjee — Oasis of Sindh). ASI 1st Chair: Alexander Cunningham; 1st Female Director: Debala Mitra. Boundaries: N-Manda, S-Daimabad, E-Alamgirpur, W-Sutkagendor.' },
      { label: '02. Agriculture & Animal Trap', detail: 'Wheat, Barley, Cotton (Sindon), Rice, Millet, Sesame, Garlic. Ploughed field: Kalibangan (right-angle furrows). Terracotta plough: Cholistan & Banawali. Horse/Cow NOT found generally — exception: Horse bone at Surkotada (GJ).' },
      { label: '03. Town Planning & Exceptions', detail: 'Standardised burnt bricks 1:2:4. Citadel (west, small/high) & Lower Town (large/low), both fortified. Exceptions: Dholavira (3 parts, 40th UNESCO 2021), Chanhudaro (NO Citadel), Lothal (raised mud-brick platform).' },
      { label: '04. Great Bath, Granaries & Drains', detail: 'Great Bath (Mohenjodaro): 12×7×2.4 m, gypsum-based mortar. Great Granary = largest building in Mohenjodaro. Harappa: 12 brick granaries (6 per row) + circular platform. Drainage with sumps/cesspits & limestone covers.' },
      { label: '05. Architecture & Canals', detail: '90° grid streets (Lothal), bathrooms & private wells, wooden doors, saddle querns, faience luxury pots (ground silica), stone foundations (Dholavira), canal traces at Shortugai.' },
      { label: '06. Burials & Social Differences', detail: 'Dogs with masters: Ropar (PB). Double/joint burial: Lothal. Coffin burial: Harappa. Extended burial: Sanauli (UP). Urn burial & copper mirrors. No precious goods buried; male skull with 3 shell rings + Jasper bead at Harappa.' },
      { label: '07. Crafts & Mesopotamian Trade', detail: 'Chanhudaro (bead/shell/seal/weight factory). Nageshwar & Balakot (shell work). Lapis Lazuli (Shortugai), Steatite (S-RJ/N-GJ), Carnelian (Ratnapur), Gold (Kolar), Copper (RJ & Magan/Oman). Trade: Dilmun, Magan, Meluhha (Tigris–Euphrates).' },
      { label: '08. Seals, Script & Weights', detail: 'Steatite seals; ships portrayed; NOT aware of Lion. Boustrophedon pictographic script (~26 signs max, undeciphered). Uniform Chert weights in multiples of 16 (lower=Binary, higher=Decimal); Sukkur & Rohri hills blades.' },
      { label: '09. Art, Religion & Pashupati Seal', detail: 'Dancing Girl: 10.5 cm bronze (Tribhanga Mudra). Priest-King: 17.5 cm steatite. Male Torso: red sandstone (Harappa). Mother Goddess terracotta. Fire altars: Kalibangan & Lothal. Pashupati 5 animals: Bull, Elephant, Tiger, Rhino, Deer.' },
      { label: '10. Pottery & Decline Factors', detail: 'OCP, Black–Red Ware (BRW), Painted Grey Ware (PGW), Early Hakra pottery (Cholistan). Decline: Climate change, Deforestation, Floods, Shifting/Drying rivers (Hakra), Foreign invasion.' },
      { label: '11. Master 11-Sites Table & 20 PYQs', detail: 'Interactive India/Pakistan filter table covering Harappa, Mohenjodaro, Chanhudaro, Lothal, Kalibangan, Rakhigarhi (largest), Dholavira, Banawali, Bhirrana (oldest), Ropar, Sonauli + 20 SSC PYQ MCQs.' }
    ],
    summaryNote: 'SSC Traps: Lion & generally Horse/Cow absent (exception: Surkotada horse bone). Largest IVC = Rakhigarhi, Oldest = Bhirrana, No Citadel = Chanhudaro, 3 Parts & 40th UNESCO = Dholavira.'
  },
  {
    id: 'ga-history-vedic-age',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Vedic Age (Early & Later Vedic)',
    badge: 'Chapter 03 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/vedic_age.html',
    htmlFileHi: '/study-tools-ga/history/vedic_age_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/vedic-age.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Origin, Boghazkoi & Vedas', detail: '1500–500 BCE (Iron Age). Early Vedic (1500–1000 BCE, pastoral); Later Vedic (1000–600 BCE). Boghazkoi Inscription (Türkiye) mentions Indra & Varun. Tilak: "The Arctic Home in the Vedas". Veda = "Vid" (to know); Shruti & Apaurusheya; 4 parts: Samhita, Brahmanas, Aranyakas, Upanishads.' },
      { label: '02. Rigveda & 10 Mandalas', detail: '1028 hymns, 10,600 verses, recited by Hotri. 10 Mandalas (2–7 oldest). 3rd: Gayatri Mantra (Vishwamitra → Savitri). 7th: Battle of 10 Kings. 9th: Lord Soma. 10th: Purusha Sukta (4 Varnas). 4 branches: Shakakala, Baskala, Mandukeya, Ashvalayana/Shankhayana.' },
      { label: '03. Sama Veda & Vedanta', detail: 'Book of Music; recited by Udgatri; Upaveda = Gandharvaveda. Upanishads = Chandogya & Kena (108 total, called Vedanta). 3 shakhas: Kauthuma, Ranayaniya, Jaiminiya.' },
      { label: '04. Yajur, Atharva & 4 Ashramas', detail: 'Yajur Veda (Adhvaryu): Shukla & Krishna; Shatapatha (largest) & Taittiriya Brahmanas; Brihadaranyaka (oldest), Katha (Nachiketa–Yama), Jabala. Atharva Veda (20 khandas, Brahman priest, Gopatha): Mundaka (Satyameva Jayate), Maha Upanishad (Vasudhaiva Kutumbakam). 4 Ashramas.' },
      { label: '05. 6 Darshanas & 6 Vedangas', detail: 'Samkhya (Kapila), Nyaya (Gautam), Vaisheshika (Kanada), Yoga (Patanjali), Uttar Mimansa (Badrayana), Purva Mimansa (Jaimini). Vedangas: Siksha, Kalpa, Vyakarana, Nirukta, Jyotisha, Chhanda.' },
      { label: '06. Rivers & Battle of 10 Kings', detail: 'Indus=Sindhu, Jhelum=Vitasta, Chenab=Askini, Ravi=Purushini, Beas=Bipasha, Sutlej=Shutudri. Ganga=1, Yamuna=3, Saraswati=>50 mentions. Dasarajna Yuddha (7th Mandala): Bharata (Sudas) beat 10 kings on Purushini (Ravi).' },
      { label: '07. Early Society, Polity & Officials', detail: 'Rashtra→Jana→Visa→Grama→Kula. Cow=Aghanya, wealthy=Gomat, cattle war=Gavisthi. Women joined BOTH Sabha & Samiti. Officials: Rajana, Purohit, Senani, Sangrihitri, Shresthin, Gramani, Yajamana.' },
      { label: '08. Deities & 3 Political Yajnas', detail: 'No idol/animal worship. Indra (Purandara), Agni, Soma, Rudra, Aditi, Savitri, Sinivali, Raka. Yajnas: Rajsuya (coronation), Vajpeya (Drink of Strength), Ashwamedha (expansion).' },
      { label: '09. Later Vedic Expansion & Crops', detail: 'Kuru–Panchal, Iron 1st time (Krishna/Shyam Ayas) + horses. Crops: Vrihi (rice), Godhuma (wheat), Yava (barley), Dhanya (grains). Pottery: PGW (Painted Grey Ware).' },
      { label: '10. Later Polity, 8 Marriages & Gods', detail: 'Vidhata disappeared; women barred from Sabha; hereditary Varna & Gotra emerged. Anuloma/Pratiloma + 8 Vivaha types. Rudra, Pushan (God of Shudras), Prajapati gained prominence.' },
      { label: '11. Early vs Later Contrast & 20 PYQs', detail: 'Side-by-side 6-point revision table + 20 interactive SSC PYQ MCQs with live scoring and Hinglish explanations.' }
    ],
    summaryNote: 'Priests Trick: R-H, S-U, Y-A, A-B (Rig=Hotri, Sama=Udgatri, Yajur=Adhvaryu, Atharva=Brahman). Rivers: Vitasta=Jhelum, Askini=Chenab, Purushini=Ravi, Bipasha=Beas, Shutudri=Sutlej.'
  },
  {
    id: 'ga-history-jainism-buddhism',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Jainism & Buddhism',
    badge: 'Chapter 04 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/jainism_and_buddhism.html',
    htmlFileHi: '/study-tools-ga/history/jainism_and_buddhism_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/jainism-buddhism.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Reasons for Origin', detail: 'Opposition to Brahmanical dominance, agrarian economy & punch-marked coins (Vaishyas), rejection of birth-based Varna, Ahimsa, Kshatriya leadership, Nastika philosophy, no supreme creator God.' },
      { label: '02. 24 Tirthankaras & Mahavir', detail: '1st Rishabh Dev (Bull), 22nd Arishtanemi (Shankh), 23rd Parshvanath (Serpent), 24th Mahavir (Lion). Rigveda mentions only 1st & 22nd. Ajivika founder: Makkhali Gosala.' },
      { label: '03. Triratnas, Panch Vrata & Sects', detail: 'Jain Triratnas (K-F-C). 5 vows (Brahmacharya added by Mahavir). Digambaras (Bhadrabahu, Shravanabelagola, Sallekhana by Chandragupta Maurya) vs Shwetambaras (Sthulabhadra).' },
      { label: '04. Jain Councils, Books & Statues', detail: '1st: Pataliputra 298 BC (12 Angas, Sthulabhadra); 2nd: Valabhi 512 AD. Prakrit texts (Bhagavati Sutra, Kalpa Sutra). Ahimsa Statue 108 ft (Mangi Tungi), Bahubali 57 ft (Shravanabelagola).' },
      { label: '05. Buddha & 5 Life Symbols', detail: '563–483 BC (Lumbini to Kushinagara). 1st teacher Alara Kalama. Birth=Lotus/Bull, Departure=Horse (Kanthak), Nirvana=Bodhi tree, 1st Sermon=Wheel, Death=Stupa. Eightfold Path.' },
      { label: '06. 4 Councils & Mudras', detail: 'Rajgriha (Ajatshatru), Vaishali (Kalashoka), Pataliputra (Ashoka), Kundalvana 72 AD (Kanishka — Mahayana/Hinayana split). 6 Mudras (Bhumisparsha=Enlightenment).' },
      { label: '07. Sects & Tripitaka', detail: 'Hinayana (Pali, Theravada), Mahayana (Sanskrit, idols), Vajrayana (Tibet/Tantric). Sutta (Ananda, 5 Nikayas), Vinaya (rules), Abhidhamma (philosophy).' },
      { label: '08. Literature & Bodhisattvas', detail: 'Pali: Milindpanho (Nagasena), Visuddhimagga, Dipavamsa, Mahavamsa. Skt: Buddhacharita (Ashvaghosha), Jataka Tales. Bodhisattvas: Avalokitesvara, Manjusri, Vajrapani, Maitreya.' },
      { label: '09. 10 Stupas & Sanchi Anatomy', detail: 'Kesariya (largest in India), Sanchi (oldest, Ashoka/Shunga/Satavahana), Borobudur (largest in world), Amaravati, Chir Tope, Piprahwa. Anda, Torana, Medhi, Harmika, Chattra.' },
      { label: '10. Monasteries & 8 Holy Places', detail: 'Thiksey, Hemis, Alchi (Ladakh), Rumtek (Sikkim), Key Gompa (HP), Namdroling ("Golden Temple", KA). 8 pilgrimage sites.' },
      { label: '11. 5 Yakshis & 25 SSC PYQs', detail: 'Hariti, Gaj Lakshmi, Didarganj Yakshi (Chauri & Antari, Patna Museum), Salabhanjika, Prajnaparamita + 25 interactive SSC PYQ MCQs.' }
    ],
    summaryNote: 'Councils Trick: R-V-P-K (Rajgriha, Vaishali, Pataliputra, Kundalvana) | Patrons: A-K-A-K (Ajatshatru, Kalashoka, Ashoka, Kanishka). Jain lang = Prakrit; Early Buddhist = Pali.'
  },
  {
    id: 'ga-history-mahajanapada-magadha',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Mahajanapada & Magadha',
    badge: 'Chapter 05 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/mahajanapada_and_magadha.html',
    htmlFileHi: '/study-tools-ga/history/mahajanapada_and_magadha_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/mahajanapada-magadha.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Origin & Sources', detail: 'Aryans → Tribes → Jana → Janapadas → Mahajanapadas. Panini\'s Ashtadhyayi (Sanskrit grammar, 600–300 BC). Anguttara Nikaya (16), Digha Nikaya (12), Bhagavati Sutra (Monarchical vs Republic).' },
      { label: '02. All 16 Mahajanapadas Table', detail: 'Searchable capitals & rivers (Anga-Champa, Magadha-Rajagir/Pataliputra, Avanti-Ujjain/Mahismati, Asmaka-Paithan, Vajji-Vaishali [8 clans], Malla-Kusinara). Power shift: Kasi → Kosala → Magadha.' },
      { label: '03. Rise Factors & Magadha', detail: 'Iron tools, urbanisation, trade, military & fertile Ganga plain. Magadha advantages: Rajgriha (5 hills), Pataliputra (Ganga–Son), elephants, Jharkhand iron mines.' },
      { label: '04. Haryanka Dynasty', detail: 'Bimbisara (544–492 BC, "Seniya", physician Jivaka sent to Pradyota). Ajatshatru (1st Council, Mahashilakantaka & Rathmoosal, 2nd capital Pataliputra). Udayin (capital Rajgriha→Pataliputra). Last: Nagadasaka.' },
      { label: '05. Shishunaga & Nanda Dynasties', detail: 'Shishunaga defeated Nagadasaka & merged Avanti; Kalashoka (2nd Council). Mahapadmananda ("Ekrat"); Dhanananda (last, Alexander invaded 326 BC).' },
      { label: '06. Hydaspes, NBPW & Coins', detail: 'Battle of Hydaspes (326 BC): Alexander vs Porus on Jhelum. NBPW pottery, Shrenis (guilds) / Nigama (town), 2nd urbanization, punch-marked silver coins, gold Nishka & Satmana.' },
      { label: '07. Posts, Taxes & 18 PYQs', detail: 'Bhojaka (village head), Bhaga (1/6th tax), Gahapatis (landowners), Bali (voluntary offering), Shaulkika/Shulkadhyaksha (toll collector) + 18 SSC PYQ MCQs.' }
    ],
    summaryNote: 'Magadha Dynasties: H-S-N (Haryanka → Shishunaga → Nanda). Bhaga = 1/6th compulsory tax vs Bali = voluntary offering. Hydaspes (326 BC) on Jhelum.'
  },
  {
    id: 'ga-history-maurya-empire',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Maurya Empire',
    badge: 'Chapter 06 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/maurya_empire.html',
    htmlFileHi: '/study-tools-ga/history/maurya_empire_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/maurya-empire.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. 5 Sources', detail: 'Arthashastra (15 Adhikaranas: 5 Tantra, 8 Avapa, 2 misc; Machiavelli comparison), Mudrarakshasa (Gupta era — NOT contemporary), Indica, Buddhist texts, Kumrahar/Bulandibagh (L.A. Waddell).' },
      { label: '02. Chandragupta (322–298 BC)', detail: 'Defeated Dhanananda with Kautilya. Koshthagara (Sohgaura plate). Seleucus Nicator defeated → married Helena. Jainism via Bhadrabahu → Sallekhana at Shravanabelagola.' },
      { label: '03. Bindusara & Ashoka', detail: 'Bindusara: Amitrochates/Amitraghata, Deimachus, Antiochus I. Ashoka (268–232 BC): Kalinga War 261 BC (Daya River, Bherighosha→Dhammaghosha), Mahendra/Sanghamitra, Karuvaki (only queen named).' },
      { label: '04. Barabar & Nagarjuni Caves', detail: 'Ajivika caves in Bihar: Barabar (Ashoka — Karna Chaupar, Sudama, Lomas Rishi, Vishva Jhopri) & Nagarjuni (Dasharatha — Gopika, Vahiyaka, Vadathika).' },
      { label: '05–07. Edicts (MRE vs MiRE)', detail: 'William Jones (1784), James Prinsep (1837). 14 MREs (3 lang, 4 scripts; Edict 13 = Kalinga, Edict 4 = Dhammaghosha). 4 Name Edicts: Maski, Nettur, Brahmagiri, Gujjara.' },
      { label: '08. Pillars & Nepal Edicts', detail: 'Delhi Topra (7 edicts, Firoz Shah Tughlaq), Sarnath (Emblem 26 Jan 1950; Lion/Elephant/Horse/Bull), Rampurva Bull (President House), Nigali Sagar, Rummindei (tax cut).' },
      { label: '09–11. Admin, Provinces & Megasthenes', detail: 'Saptanga (7 elements), 2 courts (Vyavaharika/Pradeshta), 5 taxes (Hiranya/Pranaya/Pindakara/Senabhaktam/Parsvam), 5 provinces, 11 officers, 7 classes (PCS TWO C), ports (Bharuch, Sopara, Tamralipti) + 25 PYQs.' }
    ],
    summaryNote: '4 Ashoka-name edicts: M-N-B-G (Maski, Nettur, Brahmagiri, Gujjara). Megasthenes 7 classes: PCS TWO C. Kalinga = Edict 13; Deciphered = James Prinsep (1837).'
  },
  {
    id: 'ga-history-post-maurya-empire',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Post-Maurya Empire',
    badge: 'Chapter 07 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/post_maurya_empire.html',
    htmlFileHi: '/study-tools-ga/history/post_maurya_empire_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/post-maurya-empire.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Shunga & Kanva', detail: 'Pushyamitra Shunga (185 BCE), Agnimitra (Malavikagnimitra), Patanjali Mahabhashya (2 Ashvamedhas, Ayodhya/Dhanadeva), Bharhut (Dhanabhuti). Vasudeva Kanva ("Shungabhritya").' },
      { label: '02–03. Satavahanas, Amaravati & Chedi', detail: 'Simuka (Naneghat), Paithan, matriarchal, land grants, lead coins, Gautamiputra Satakarni (Nashik/Nahapana). Amaravati white limestone art. Chedi Kharavela (Hathigumpha).' },
      { label: '04. Indo-Greeks & Garuda Pillar', detail: 'Menander/Milinda (Milindapanho, Sialkot), 1st gold & portrait coins, Demetrius bilingual. Heliodorus Garuda Pillar (Besnagar/Vidisha, Bhagabhadra).' },
      { label: '05. Shakas & Sudarshana Lake', detail: 'Rudradaman I Junagadh (1st pure Sanskrit inscription, Brahmi). Sudarshana Lake: Pushyagupta→Tushaspha→Rudradaman I→Skandagupta. Vikram Samvat (57 BC).' },
      { label: '06. Parthians & Kushans', detail: 'St. Thomas during Gondophernes. Kushans (Yuezhi, Silk Route, Devaputra, largest gold coins). Kanishka: Saka Era 78 AD, purest gold, 4th Council, Rabatak (Bactrian).' },
      { label: '07–09. Satrap, Science & Gandhara vs Mathura', detail: 'Strategos/Mahakshatrapa, Charaka Samhita, Sushruta, Kamasutra. Gandhara (Grey schist, half-closed, opaque) vs Mathura (Red sandstone, open, Abhaya, transparent) + 22 PYQs.' }
    ],
    summaryNote: 'Gold Coins: Indo-Greeks (1st), Kushans (largest no.), Kanishka (purest). Calendars: Vikram Samvat 57 BC vs Saka Era 78 AD.'
  },
  {
    id: 'ga-history-sangam-age',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Sangam Age',
    badge: 'Chapter 08 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/sangam_age.html',
    htmlFileHi: '/study-tools-ga/history/sangam_age_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/sangam-age.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Megalithic (Iron) Age', detail: '2500–500 BC; South India skipped Bronze Age → Iron/Megalithic Age. Dolmen (graves), Menhir, BRW pottery; pastoral community knew agriculture but did not practise it.' },
      { label: '02. 3 Sangams (Muchchangam)', detail: '3rd c. BCE–3rd c. CE, south of Krishna–Tungabhadra; patronized by Pandyas. 1st: Madurai (Agastya, no text), 2nd: Kapadapuram (Tolkappiyar), 3rd: Madurai (Nakkirar).' },
      { label: '03. Literature & Epics', detail: 'Melkannakku (18 major narrative: Ettuthokai, Pattupattu), Kilkanakku (18 minor didactic: Akam/Puram — Tirukkural, Naladiyar). Tolkappiyam (2nd Sangam). Silappathikaram (Ilango Adigal) & Manimekalai (Chithalai Chathanar).' },
      { label: '04. Five Thinais', detail: 'Chief: Muvendar. Kurinci (hunting/gathering), Mullai (animal husbandry), Palai (cattle lifters/plunderers), Marutam (agriculture), Neytal (fishing & salt collection).' },
      { label: '05. Cheras, Cholas & Pandyas', detail: 'Chera (Vanji, Muziris/Tondi, Bow & Arrow, Senguttuvan "Red Chera", Pattini/Kannagi, Pugalar). Chola (Puhar/Uraiyur, Tiger, Elara, Karikala Battle of Venni, cotton, Navy). Pandya (Madurai/Vaigai, Korkai pearls, Fish, Roman trade).' },
      { label: '06–09. Society, Polity & 20 PYQs', detail: 'Arasar, Vaishiyar, Vellalar (rich landlords), Kadaisiyar/Adimai, Uzhavur. Vattakirutal ritual suicide, Aimperumkuzhu council, Hereditary monarchy, Periplus of the Erythraean Sea (1st c. AD Greek text).' }
    ],
    summaryNote: 'Emblems: Chera = Bow & Arrow, Chola = Tiger, Pandya = Fish. Sangams (M-K-M / A-T-N): Madurai (Agastya) → Kapadapuram (Tolkappiyar) → Madurai (Nakkirar).'
  },
  {
    id: 'ga-history-gupta-dynasty',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Gupta Dynasty',
    badge: 'Chapter 09 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/gupta_dynasty.html',
    htmlFileHi: '/study-tools-ga/history/gupta_dynasty_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/gupta-dynasty.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Origin & Chandragupta I', detail: '320–543 AD ("Golden Age"), Founder: Sri Gupta (son Ghatotkacha), Sanskrit official language. Chandragupta I (real founder, Maharajadhiraja, Kumaradevi, Gupta Era 319/320 AD, Dinar gold coins).' },
      { label: '02. Samudragupta & Allahabad Pillar', detail: 'Lichchhavi Dauhitra, Napoleon of India (V.A. Smith), Veena coins, Anukampavan (Meghavarman). Prayag Prashasti by Harishena (Sanskrit Champu). 3 rulers: Ashoka, Samudragupta, Jahangir.' },
      { label: '03–04. Chandragupta II, Navratnas & Books', detail: 'Vikramaditya / Shakari, 1st silver coins (Rudrasimha III), Fa-Hien, Mehrauli Iron Pillar (Anangpal Tomar II, 1052 CE). 9 Navratnas, Kalidasa, Aryabhata (Surya Siddhanta), Shudraka (Mrichchhakatik).' },
      { label: '05–08. Later Rulers, Admin & 9 Taxes', detail: 'Kumaragupta I (Nalanda), Skandagupta (Bhitari Pillar, Sudarshana Lake). Bhukti→Vishaya→Vithi→Village, Chata-Bhata, Adhisthana Adhikarana (10 officers, Damodarpur plates), 9 taxes (Bhaga, Vishti, Udakabhaga, Chikara).' },
      { label: '09–11. Culture, Vakatakas & Ajanta', detail: 'Varah (Udayagiri), Dasavatara (Deogarh), Bhitargaon Brick Temple, Bagh Caves, Eran Pillar (1st Sati, Bhanugupta), 18 Puranas (Vyasa). Vakatakas (Vindhyashakti, Pravarasena I "Samrat"), Ajanta (29 caves, UNESCO 1983, Padmapani Cave 1).' }
    ],
    summaryNote: 'Founder: Sri Gupta | Real: Chandragupta I (Dinar) | 1st Silver: Chandragupta II | Nalanda: Kumaragupta I | Huns resisted: Skandagupta | 1st Sati: Eran (Bhanugupta).'
  },
  {
    id: 'ga-history-post-gupta-dynasties',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Post-Gupta Dynasties',
    badge: 'Chapter 10 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/post_gupta_dynasties.html',
    htmlFileHi: '/study-tools-ga/history/post_gupta_dynasties_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/post-gupta-dynasties.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01–02. Pushyabhuti, Harsha & Hiuen Tsang', detail: 'Thanesar → Kannauj (606–647 AD), Sakalottarapathanatha, defeated by Pulakeshin II (Narmada 618 AD). Hiuen Tsang (Si-Yu-Ki), Ratnavali/Nagananda/Priyadarsika, Banabhatta (Harshacharita), Banskhera (628 CE).' },
      { label: '03. Maukhari, Ikshvaku & Vishnukundin', detail: 'Ishanavarman (Maharajadhiraja). Ikshvakus (Chamtamula I, Vijayapuri/Nagarjunakonda — Amaravati art zenith). Vishnukundins (Amarpur/Amaravati).' },
      { label: '04. Chalukyas & Badami Rulers', detail: '3 branches: Vatapi, Vengi, Kalyani. Jayasimha, Pulakeshin I (real founder), Pulakeshin II (Dakshinapatheshwara, Aihole Prashasti by Ravikirti, Pollilur win, Vatapi 642 loss).' },
      { label: '05. Pallavas & Five Rathas', detail: 'Simha Vishnu, Kanchipuram, Dravida style. Mahendravarman I, Narasimhavarman I (Mahamalla/Vatapikonda, Mahabalipuram), Aparajitavarman (897 AD). 5 distinct Ratha plans.' },
      { label: '06–07. Rashtrakutas (Manyakheta)', detail: 'Dantidurga (Hiranyagarbha), Krishna I (Ellora Kailasanatha), Dhruva (Tripartite start), Govinda III (Sarvabhauma), Amoghavarsha I (Ashoka of South, Kavirajamarga), Indra III (Al-Masudi), Krishna III (Takkolam 949), Indra IV (Sallekhana).' },
      { label: '08–11. Successors & 25 PYQs', detail: 'Western Chalukyas (Kalyani), Paramaras (Dhara, Raja Bhoja, Bhojatal), Kalachuris (Tripuri, Lakshmikarna), Yadavas, Hoysalas (Belur/Halebid, Vishnuvardhana, Gadag style).' }
    ],
    summaryNote: 'Battles: Narmada 618 (Pulakeshin II > Harsha), Vatapi 642 (Narasimhavarman I > Pulakeshin II), Takkolam 949 (Krishna III > Parantaka I). Ellora Kailasa = Krishna I.'
  },
  {
    id: 'ga-history-temple-architecture',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Temple Architecture',
    badge: 'Chapter 11 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/temple_architecture.html',
    htmlFileHi: '/study-tools-ga/history/temple_architecture_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/temple-architecture.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01–02. Nagara, Khajuraho, Bhumija & Mitaoli', detail: 'Amalaka, Kalasha, Urushringa, Jagati. Kandariya Mahadeva (Vidyadhara, 84 spires), Lakshmana (complete Panchayatana). Bhumija (Samarangana Sutradhara, star-shaped). Chausath Yogini (Devapala, Old Parliament).' },
      { label: '03. Kalinga Style (Odisha)', detail: 'Rekha, Pidha & Khakhara Deulas. Lingaraja (Yayati Kesari), Mukteswara ("Gem of Odisha"), Rajarani (no deity), Jagannath ("White Pagoda"), Konark ("Black Pagoda", 24 wheels, 7 horses), Vaital Deula (Chamunda).' },
      { label: '04. Maru-Gurjara & Martand', detail: 'Coined by M. A. Dhaky. Modhera (Bhima I, Surya Kund), Dilwara (Mount Abu), Rani ki Vav (Udayamati, UNESCO 2014, ₹100), Ranakpur (1,444 pillars), Martand Sun Temple (Lalitaditya, J&K).' },
      { label: '05–06. Pallava, Chola & Nayaka', detail: '7 Rathas (Draupadi smallest, Dharmaraja largest), Shore & Kanchi Kailasanathar (Rajasimha). Brihadisvara (Rajaraja I, 216-ft granite, UNESCO 1987). Meenakshi Amman (985 pillars, 14 Gopurams).' },
      { label: '07–08. Chalukya, Aihole & Pattadakal', detail: 'Aihole (Cradle/Lab: Durga/Surya, Lad Khan, Meguti 634 CE). Pattadakal (Malaprabha, UNESCO 1987, Virupaksha/Lokamahadevi) vs Hampi Virupaksha (Tungabhadra, UNESCO 1986).' },
      { label: '09–11. Ellora, Elephanta & UNESCO', detail: 'Ellora (34 caves, 1983, ₹20, Cave 10 Chaitya, Cave 16 Kailasa/Krishna I). Elephanta (7 caves, 1987, 20-ft Trimurti).' }
    ],
    summaryNote: 'UNESCO: Ellora 1983 (₹20) | Mahabalipuram 1984 | Khajuraho & Hampi 1986 | Brihadisvara, Pattadakal & Elephanta 1987 | Rani ki Vav 2014 (₹100).'
  },
  {
    id: 'ga-history-tripartite-and-cholas',
    subject: 'History',
    subCategory: 'Ancient History',
    title: 'Tripartite Struggle & Cholas',
    badge: 'Chapter 12 • Master Notes',
    chapterTag: 'History Masterclass',
    htmlFile: '/study-tools-ga/history/tripartite_and_cholas.html',
    htmlFileHi: '/study-tools-ga/history/tripartite_and_cholas_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/tripartite-and-cholas.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01–02. Tripartite, Palas & Senas', detail: '8th–10th c. CE for Kannauj (Palas, Pratiharas, Rashtrakutas). Gopala (Odantapuri), Dharmapala (Vikramshila, Somapura, Uttarapath Swami), Devapala (5 villages/Balaputradeva). Senas: Vijayasena, Ballala Sena (Kulinism), Jayadeva (Gita Govinda), Bakhtiyar Khilji (1204).' },
      { label: '03–04. Gurjara-Pratiharas & Rajashekhara', detail: 'Nagabhatta I (Bhinmal/Kannauj, Agnikul), Mihira Bhoja (Adivaraha, Suleiman), Mahendrapala → Rajashekhara ("Kalidasa of Pratiharas": Karpuramanjari, Kavyamimamsa, Bhuvanakosha & 4 more). Rajyapala (Ghazni 1018).' },
      { label: '05–07. Imperial Cholas & Successors', detail: 'Vijayalaya (Thanjavur, Narkesari), Aditya I (Maduraikonda), Parantaka I (Takkolam, Uttiramerur), Rajaraja I (Maldives, Chudamani Vihara, PWD), Rajendra I ("Napoleon of South India", Gangaikondachola, Srivijaya). Later: Yadavas, Hoysalas, Kakatiyas.' },
      { label: '08–09. Local Self-Govt, Taxes & Land Grants', detail: 'Mandalam→Valandu→Nadu→Kurram→Ur. 30 wards (Kudumbus), Variyam, Kudavolai lottery (3-yr tenure). 4 committees (Eri, Totta, Pon, Nyaya). Taxes: Vetti, Kadamai. 5 grants: Brahmadeya, Vellanvagi, Devadana, Pallichchhadam, Shalabhoga.' },
      { label: '10. Chola Bronze Nataraja', detail: 'Ananda Tandava in Prabhamandala. Damaru (creation), Agni (destruction), Abhaya (preservation), Gajahasta (grace), Apasmara (ego), Kunchita Pada (moksha).' }
    ],
    summaryNote: 'Universities: Gopala=Odantapuri, Dharmapala=Vikramshila & Somapura. Chola Taxes: Vetti (forced labour), Kadamai (land revenue). Kudavolai = lottery election.'
  },
  {
    id: 'ga2',
    subject: 'History',
    subCategory: 'Modern History',
    title: 'Modern Indian Freedom Struggle Milestones',
    badge: '1885 - 1947',
    coverImage: '/ga-covers/freedom-struggle.jpg',
    keyPoints: [
      { label: '1885', detail: 'Indian National Congress formed by A.O. Hume. 1st President: W.C. Bonnerjee (Bombay, 72 delegates).' },
      { label: '1905', detail: 'Partition of Bengal announced by Lord Curzon. Swadeshi & Boycott movement launched.' },
      { label: '1907', detail: 'Surat Split between Moderates (led by Gokhale) and Extremists (Lal-Bal-Pal).' },
      { label: '1919', detail: 'Jallianwala Bagh Massacre (13 April) ordered by General Dyer. Montagu-Chelmsford Reforms.' },
      { label: '1920-22', detail: 'Non-Cooperation Movement launched by Mahatma Gandhi. Suspended after Chauri Chaura incident.' },
      { label: '1930', detail: 'Dandi March (12 March - 6 April 1930) from Sabarmati to Dandi (240 miles) launching Civil Disobedience.' },
      { label: '1931', detail: 'Gandhi-Irwin Pact signed; Bhagat Singh, Sukhdev & Rajguru martyred on 23 March 1931.' },
      { label: '1942', detail: 'Quit India Movement launched on 8 August ("Do or Die" call by Gandhi).' }
    ],
    summaryNote: 'Governor-Generals: Warren Hastings (1st GG of Bengal), William Bentinck (1st GG of India), Lord Canning (1st Viceroy of India).'
  },
  {
    id: 'ga-economics-basics-of-economy',
    subject: 'Economics',
    title: 'Basics of Economy (Micro, Macro & Sectors)',
    badge: 'Chapter 01 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/basics_of_economy.html',
    htmlFileHi: '/study-tools-ga/economics/basics_of_economy_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/basics-of-economy.jpg?v=2',
    quizAnchor: '#quick-quiz',
    practiceHtmlFile: '/study-tools-ga/economics/basics-of-economy-mock/index.html',
    keyPoints: [
      { label: '01. Scarcity & Animal Spirits', detail: 'Lionel Robbins: relationship between limited resources & unlimited wants. Animal spirits quotes: J. M. Keynes (decisions result of animal spirits), Robert J. Shiller (active govt role), Manmohan Singh (revive animal spirit).' },
      { label: '02. Micro vs Macro Economics', detail: 'Macro = Top-down, entire economy (GDP, inflation, fiscal policy, unemployment); Father: J. M. Keynes (England, 1936). Micro = Bottom-up, individuals/firms (pricing, demand-supply); Adam Smith (1776) & Alfred Marshall (1890).' },
      { label: '03. 3 Economic Systems', detail: 'Capitalist (USA: private, profit, market, unequal), Socialist / Central Planned (USSR, N. Korea: state, welfare; Karl Marx — Das Kapital & Communist Manifesto), Mixed (India: public + private, limited freedom). Spillover effect: Great US Depression.' },
      { label: '04. 3 Pioneer Economists', detail: 'Adam Smith (Wealth of Nations 1776: Invisible Hand, Laissez-faire), Alfred Marshall (Principles of Economics 1890: elasticity, consumer surplus, partial equilibrium), J. M. Keynes (General Theory 1936: fiscal policy & public spending).' },
      { label: '05. 4 Types of Goods (2×2)', detail: 'Private (Excl+Rival: food, car), Club (Excl+Non-Rival: cinema, Netflix), Common Pool (Non-Excl+Rival: ocean fish, timber, coal), Public (Non-Excl+Non-Rival: defense, air, street lights). Opportunity Cost (sunlight ≈ 0) & Free Rider Problem.' },
      { label: '06. 5 Sectors & Census 2011', detail: 'Primary (Red Collar; agri 70–75% colonial), Secondary (Blue Collar; manufacturing), Tertiary (White Collar; Transport = Derived Service), Quaternary (Knowledge), Quinary (Gold Collar). Census 2011: Primary LFPR 54.6% (14.39% GDP), Secondary 24.3% (31.46%), Tertiary 21.1% (54.15% GDP). Female Primary: 62.8% vs men 43.6%.' },
      { label: '07. Organized/Unorganized & Real/Financial', detail: 'Organized follows Factories, Minimum Wages, Gratuity & Shops Acts; PF/paid leave & trade unions. Unorganized lacks rules & unions. Real sector = physical production (land, labour); Financial = stocks, mutual funds, banking.' },
      { label: '08. Ownership, Views & Parallel Economy', detail: 'Public (BHEL, SAIL, ONGC — taxes/welfare; free-rider challenge) vs Private (Reliance, Wipro, ITC — profit/innovation; job insecurity). Normative ("what ought to be", opinions) vs Positive ("what is", verifiable facts). Parallel Economy = illicit black money.' }
    ],
    summaryNote: 'SSC Traps: Transport = Derived Service. Census 2011: Highest LFPR = Primary (54.6%), Highest GDP = Tertiary (54.15%). Netflix = Club Good; Ocean fish = Common Pool; Street light = Public Good (Free Rider). Normative = should / ought to be; Positive = verifiable data.'
  },
  {
    id: 'ga-economics-microeconomics',
    subject: 'Economics',
    title: 'Microeconomics (PPC, Demand, Supply & Elasticity)',
    badge: 'Chapter 02 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/microeconomics.html',
    htmlFileHi: '/study-tools-ga/economics/microeconomics_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/microeconomics.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. PPC / PPF & Opportunity Cost', detail: 'Concave to origin (increasing MRT = ΔY sacrificed / ΔX gained). On curve = full ₹6000; Inside (X) = under-used (₹4000); Outside (Y) = unattainable (₹7000). Free goods (air, sunlight) have zero opportunity cost.' },
      { label: '02. Utility & Marginal Curves', detail: 'Cardinal (quantitative/numerical, less realistic) vs Ordinal (qualitative/ranked, more realistic). Includes MU, MP (inverted-U graph), MC (U-shaped graph), and MR.' },
      { label: '03. DMU & Indifference Curve (IC)', detail: 'Law of DMU (Golgappa example). IC = equal satisfaction, convex to origin (decreasing MRS: Chai–Samosa 6→2→1), two ICs NEVER intersect.' },
      { label: '04. Isoquant & Budget Line', detail: 'Isoquant (iso=same, quant=quantity; q=275, 375, 450) slope = MRTS. Budget Line = straight downward line P(0,12) to V(6,0) for fixed income.' },
      { label: '05. Demand, Shifts & Exceptions', detail: 'Inverse P vs Q (Ceteris Paribus). Rightward shift = increase, Leftward = decrease. Exceptions: Giffen Goods (rice/bread) & Veblen Goods (Snob: iPhone, Mercedes). Hicks & Allen (1934): Price = Substitution + Income Effect. AD = C + I.' },
      { label: '06. Supply & Market Equilibrium', detail: 'Direct positive slope (P↑ ⇒ S↑). Equilibrium = Demand intersects Supply (Market Clearing Price & Quantity).' },
      { label: '07. Price Elasticity (5 SVG Curves)', detail: 'e_d = %ΔD / %ΔP (car: 15%/5% = 3, Elastic). Perfectly Elastic (e=∞, horizontal), Relatively Elastic (e>1), Relatively Inelastic (e<1), Perfectly Inelastic (e=0, vertical: water/wheat/rice), Unitary (e=1, rectangular hyperbola, TR MAX).' },
      { label: '08. Income & Cross-Price Elasticity', detail: 'Luxury (YED>1) vs Inferior (YED<0). 3 Income graphs (elastic, inelastic, inverted-U). Cross-Price: Substitutes (+, Pepsi↑→Coke↑) vs Complements (−, P_Y↑→Qty X↓).' }
    ],
    summaryNote: 'SSC Traps: PPC = Concave (↑MRT); IC = Convex (↓MRS), never intersects; Isoquant slope = MRTS. Unitary e_d=1 = Rectangular Hyperbola (Max Total Revenue). Hicks & Allen = 1934. Giffen = essentials; Veblen = status luxury.'
  },
  {
    id: 'ga-economics-microeconomics-part-2',
    subject: 'Economics',
    title: 'Microeconomics Part-2 (Costs, Returns, Markets & MPC)',
    badge: 'Chapter 03 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/microeconomics_part_2.html',
    htmlFileHi: '/study-tools-ga/economics/microeconomics_part_2_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/microeconomics-part-2.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Cross-Price, MP, MC & MR', detail: 'Substitutes (competitive demand, + slope: Tea/Coffee, Pepsi/Coke) vs Complements (joint demand, − slope: Tea/Sugar, Car/Petrol). Includes MP (negative zone), MC (U-shaped) & MR.' },
      { label: '02. 6 Cost Concepts & Break-Even', detail: 'Fixed (rent, license), Variable (raw materials, shipping), Explicit (wages, rent), Sunk (past unrecoverable: ads, legal fees), Break-Even (TR = TC: no profit, no loss), Production Function.' },
      { label: '03. AFC, AVC & ATC Curves', detail: 'AFC = TFC / Units (rectangular hyperbola asymptotic to both axes). AVC = TVC / Units (U-shaped). ATC = AVC + AFC.' },
      { label: '04. Diminishing Returns & Scale', detail: 'Short-run Law of Diminishing Returns (3 stages: Most Productive → Diminishing → Negative). Returns to Scale (0–3 Increasing, 3–6 Constant, 6–10 Diminishing).' },
      { label: '05. Profits & Bandwagon vs Snob', detail: 'Abnormal (above opportunity cost), Optimum (MR = MC), Regulated (govt caps). Bandwagon/Demonstration (buy because others buy) vs Snob Effect (avoid because others buy).' },
      { label: '06. 4 Types of Market', detail: 'Monopoly (1 seller: Indian Railways), Oligopoly (few firms: Telecom, laptops), Monopolistic (differentiated, toothpaste, highly elastic), Perfect Competition (homogeneous, agriculture, perfectly elastic).' },
      { label: '07. MPC, MPS & Multiplier', detail: 'MPC = ΔC/ΔY (0<MPC<1; lower at higher income; ₹10k→₹1k = 0.1). C = A + cY (autonomous A + induced cY). MPS = 1 − c, Multiplier = 1/(1−c), MPC + MPS = 1.' },
      { label: '08. Total Revenue Maximization', detail: 'TR peak when MR = 0 & Unitary Elasticity |e| = 1. Elastic (|e|>1): lower price raises TR. Inelastic (|e|<1): raise price raises TR.' }
    ],
    summaryNote: 'SSC Traps: AFC = rectangular hyperbola asymptotic to axes. Optimum Profit = MR = MC. TR Max = MR = 0 (|e| = 1). Perfect Competition = Perfectly Elastic. Multiplier = 1 / (1 − c).'
  },
  {
    id: 'ga-economics-national-income-part-1',
    subject: 'Economics',
    title: 'National Income Part-1 (Circular Flow, GVA & 3 Methods)',
    badge: 'Chapter 04 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/national_income_part_1.html',
    htmlFileHi: '/study-tools-ga/economics/national_income_part_1_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/national-income-part-1.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Definition & Key Pioneers', detail: 'Macroeconomic concept (total goods/services by residents in a year). 1st concept: Dadabhai Naoroji. National Income Committee (1949): P.C. Mahalanobis. Scientific method + 2-sector (Agricultural, Corporate): V.K.R.V. Rao.' },
      { label: '02. Circular Flow & Factor Payments', detail: 'Households ↔ Firms continuous loop (Product, Expenditure & Income methods). Land→Rent, Labour→Wages, Capital→Interest, Entrepreneurs→Profit.' },
      { label: '03. Leakages, Injections & Flows', detail: 'Leakages (OUT): Savings, Taxes, Imports. Injections (IN): Investment, Govt. Spending, Exports. Real Flow (goods/factors) vs Money Flow (payments).' },
      { label: '04. 2 / 3 / 4-Sector Models', detail: '2-sector (Households + Firms), 3-sector (+ Government), 4-sector / Open economy (+ Foreign trade X−M).' },
      { label: '05. Value Added & GVA (CSO 2015)', detail: 'VA = Output − Intermediate Input. Cotton(100)→Yarn(200)→Fabric(400)→Shirt(800): true sum = ₹800 (NOT ₹1,500 double counting). GVA adopted by CSO in 2015.' },
      { label: '06. Expenditure Method (GDP)', detail: 'Most common method: GDP = C + I + G + (X − M). Imports (M) subtracted since money leaves economy.' },
      { label: '07. Income Method Components', detail: 'NI = Compensation of Employees (wages/allowances) + Operating Surplus (profit, rent, interest) + Mixed Income (self-employed e.g. doctor running own clinic).' }
    ],
    summaryNote: 'SSC Traps: 1st NI concept = Dadabhai Naoroji; Scientific = V.K.R.V. Rao; 1949 head = P.C. Mahalanobis; GVA adopted = CSO 2015. Leakages = S,T,M; Injections = I,G,X. Doctor own clinic = Mixed Income.'
  },
  {
    id: 'ga-economics-national-income-part-2',
    subject: 'Economics',
    title: 'National Income Part-2 (GDP, GNP, NNP, Real/Nominal & PPP)',
    badge: 'Chapter 05 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/national_income_part_2.html',
    htmlFileHi: '/study-tools-ga/economics/national_income_part_2_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/national-income-part-2.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. 3 Problems & Goods Tree', detail: 'What (resource allocation), How (labor vs capital intensive), For Whom (price/planning/mixed). Final (Consumer Durable/Non-Durable + Capital) vs Intermediate (book paper vs printing machine; tea personal vs hotel).' },
      { label: '02. Depreciation, Asset & Liability', detail: 'Depreciation = wear & tear on fixed capital assets; tax deduction under Income Tax Act ONLY on capital goods. Assets (cash, machinery, patents) vs Liabilities (bank loan, creditors, taxes payable).' },
      { label: '03. Stock vs Flow & Inventory', detail: 'Stock (static, point of time: wealth, loan, inventory, Money Supply) vs Flow (dynamic, period of time: income, expenditure, change in inventory, depreciation). Furniture inventory stages.' },
      { label: '04. GDP, Welfare & Green GDP', detail: 'Simon Kuznets (1934); FY 1 Apr–31 Mar; no second-hand goods; foreign cos inside India included. 5 welfare limits. Green GDP = Traditional GDP − (env. degradation + resource depletion).' },
      { label: '05. GNP, NDP, NNP & Bridge', detail: 'Gross→Net (−Depr), Domestic→National (+NFIA), MP→FC (−NIT). NNP_FC = National Income. Basic Price = FC + Net Production Tax.' },
      { label: '06. Real vs Nominal & Deflator', detail: 'Pizza example: Yr1 $500k=$500k; Yr2 Nominal $900k (+80%) vs Real $600k (+20%). Deflator = Nominal/Real. NSO (MoSPI); Base Year 2022–23 (replaced 2011–12 in Feb 2026).' },
      { label: '07. Per Capita Income & PPP', detail: 'PCI = NI / Population. As of 2026: India #5 GDP, #3 PPP (after USA & China). Basket $1,000 US vs ₹20,000 India ⇒ PPP = ₹20/$1.' },
      { label: '08. PI, PDI, Potential & GDCF', detail: 'PI adds Transfer Payments (PM-KISAN, pension, scholarship) & subtracts corporate tax/undistributed profit. PDI = after taxes. Potential GDP − Real GDP = Recessionary GDP. GDCF = physical assets.' }
    ],
    summaryNote: 'SSC Traps: NNP_FC = National Income. GDP base year = 2022–23 (NSO/MoSPI). India rank (2026) = #5 GDP, #3 PPP. Money Supply = Stock; Income/Depreciation = Flow. Second-hand goods NEVER in GDP.'
  },
  {
    id: 'ga-economics-budget-and-taxation',
    subject: 'Economics',
    title: 'Budget and Taxation (Art 112, GST, 16th FC, Deficits & FRBM)',
    badge: 'Chapter 06 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/budget_and_taxation.html',
    htmlFileHi: '/study-tools-ga/economics/budget_and_taxation_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/budget-and-taxation.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Budget Basics & Articles', detail: 'Art 112 (AFS), Art 114 (Appropriation Bill), Art 117 (Finance Bill). 1st: R.K. Shanmukham Chetty; 2nd: John Mathai. Morarji Desai (10, record); Nirmala Sitharaman (9, 1st full-time woman FM). Railway merger: 1921 Acworth separated, 2016 Bibek Debroy merged (2017–18).' },
      { label: '02. Revenue & Capital Tree', detail: 'Revenue (recurring; no asset/liability change) vs Capital (disinvestment/borrowings, roads/PSUs/loans). Interest payment = largest component of non-plan revenue exp.' },
      { label: '03. Tax System & Laffer Curve', detail: 'Direct (progressive, cannot pass on; 2–3% pay) vs Indirect (regressive/proportional, can pass on). New Tax Regime: Sec 87A rebate ₹12L + ₹75k std deduction = ₹12.75L tax-free. Laffer Curve: bell-shaped Tax Revenue vs Rate.' },
      { label: '04. GST & Special Taxes', detail: '101st CAA (1 Jul 2017), Art 279A GST Council (33 members), Art 246A. Slabs: 0%, 5%, 18%, 40% (sin/luxury). Petrol & Alcohol excluded. Surcharge & Cess NOT shared with states. Pigouvian tax on negative externalities.' },
      { label: '05. Rupee Comes From / Goes To', detail: 'Comes From: Borrowings 24%, Income Tax 21%, Corp Tax 18%, GST 15%, Non-Tax 10%, Excise 6%, Customs 4%, Non-Debt Cap 2%. Goes To: States Share 22%, Interest 20%, Central Sector 17%, Defence 11%, CSS 8%, FC 7%, Other 7%, Subsidies 6%, Civil Pension 2%.' },
      { label: '06. 16th Finance Commission', detail: 'Art 280(1), 31 Dec 2023, Arvind Panagariya (1+4), 2026–31. Vertical share = 41%. Horizontal: Income Distance 42.5%, Pop 17.5%, Demo 10%, Area 10%, Forest 10%, Contribution to GDP 10% (NEW). Debt target 50±1% by 2030.' },
      { label: '07. 5 Deficit Formulas', detail: 'Budgetary = TE − TR; Revenue = RE − RR; Effective RD = RD − dev. grants; Fiscal = TE − (RR + Non-debt CR); Primary = FD − Interest Payment (prev. yr).' },
      { label: '08. FRBM, WMA & Operation Twist', detail: 'N.K. Singh Committee (2016): Debt 60% (40% Centre + 20% States), FD 2.5% by 2023, 0.5% escape clause. WMA (1997): temp cash-flow mismatch. Operation Twist: buy long-term G-secs, sell short-term.' }
    ],
    summaryNote: 'SSC Traps: Art 112 = AFS; Art 279A = GST Council; Art 280 = FC. Petrol & Alcohol outside GST. Surcharge & Cess NOT shared with states. 16th FC adds Contribution to GDP (10%). Primary Deficit = FD − Interest.'
  },
  {
    id: 'ga-economics-inflation-and-unemployment',
    subject: 'Economics',
    title: 'Inflation and Unemployment (WPI, CPI, Phillips Curve & Core Industries)',
    badge: 'Chapter 07 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/inflation_and_unemployment.html',
    htmlFileHi: '/study-tools-ga/economics/inflation_and_unemployment_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/inflation-and-unemployment.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Basics & Fisher MV=PT', detail: 'Debtors (borrowers) BENEFIT, Creditors (lenders) LOSE. Real Rate = Nominal − Inflation. Irving Fisher: Money Illusion & MV = PT. Seigniorage = Face Value − Cost of Production. Oct 2026 CPI: 6.09%.' },
      { label: '02. 5 Types by Rate', detail: 'Creeping (3–4%, healthy like salt), Walking (4–10%, warning), Running (10–20%, intervention), Galloping (20–100%), Hyper (>100%, Zimbabwe 2008 & Venezuela).' },
      { label: '03. Causes & Shrinkflation', detail: 'Demand-Pull ("too much money chasing too few goods") vs Cost-Push (wages/inputs/tax). Shrinkflation ($5 for 2L → 1.75L), Bottleneck, Skewflation (food), Imported (crude oil).' },
      { label: '04. Disinflation & Deflation', detail: 'Disinflation = slowing inflation RATE (10%→8%→7%→5%, prices still rise). Deflation = negative inflation (falling prices, delayed demand, job loss).' },
      { label: '05. Phillips Curve & Stagflation', detail: 'Phillips Curve: inverse Inflation vs Unemployment (A: 6%, 2.5%; B: 3%, 5.5%). Stagflation = Stagnation + Inflation (GDP↓, Demand↓, Unemp↑, Infl↑) — DEFIES Phillips Curve.' },
      { label: '06. WPI, CPI, PPI & MPFA', detail: 'WPI (OEA, goods only, Base 2022–23; Mfg 63.13%, Primary 22.76%, Fuel 14.11%). CPI (NSO, incl. services, Food 45.8%; 4 types: IW/AL/RL/Combined). MPFA (Feb 2015): 4 ± 2%. Core = Headline − Volatile. IIP Base: 2022–23.' },
      { label: '07. Core Industries (Base 2022–23)', detail: '~40.27% of IIP. Electricity 30.9% (highest), Refinery 22.5%, Steel 17.5%, Crude Oil 7.4%, Coal 5.5%, Iron ore (added new) 4.9%, Cement 4.4%, Natural Gas 3.8%, Fertilizers 2.7%.' },
      { label: '08. Unemployment & 8 Types', detail: 'NSO: Usual Status (PS+SS, ≥30d), CWS (≥1hr in 7d), CDS (>4h=100%, 1–4h=50%). 8 Types incl. Disguised (MP=0). Marginal (<183d) vs Main Worker (>183d).' }
    ],
    summaryNote: 'SSC Traps: Borrowers benefit in inflation. WPI excludes services (Base 2022–23). MPFA target = CPI 4 ± 2%. Stagflation defies Phillips Curve. Disguised MP = 0. Main Worker > 183 days.'
  },
  {
    id: 'ga-economics-banking-system-part-1',
    subject: 'Economics',
    title: 'Banking System Part-1 (RBI, Money, Banks, NABARD, SEBI, MUDRA & PSL)',
    badge: 'Chapter 08 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/banking_system_part_1.html',
    htmlFileHi: '/study-tools-ga/economics/banking_system_part_1_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/banking-system-part-1.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. RBI History & Central Board', detail: 'Hilton Young (1926), RBI Act 1934, operations 1 Apr 1935 (Calcutta), HQ Mumbai 1937, Nationalised 1 Jan 1949 (Act 1948). 1st Gov: Osborne Smith; 1st Indian: C.D. Deshmukh; Current (PDF): Sanjay Malhotra. Board = 21 members (1+4+10+2+4). Ombudsman (1995) & RB-IOS (2021).' },
      { label: '02. Functions, Presses & Mints', detail: 'Bank of Banks (Banking Reg. Act 1949), Monetary Authority, Lender of Last Resort, Currency Printing (excl. ₹1 note & coins by MoF; 100% cotton). Presses: Nasik, Dewas, Mysore, Salboni. Mints: Mumbai (◆), Hyderabad (★), Kolkata (blank), Noida (●).' },
      { label: '03. Money Functions & History', detail: '4 functions: Medium of Exchange, Store of Value, Unit of Account, Deferred Payments. Punch-marked (6th c. BCE), Sher Shah Rupiya, Full-bodied vs Token. Paper Currency Act 1861; Ashoka Pillar 1949–50; Gandhi series 1969/1987/1996. 17 languages (2+15). Numismatics.' },
      { label: '04. Demonetization & Money Types', detail: '1978 (16 Jan; ₹1k/5k/10k; Morarji/I.G. Patel) vs 2016 (8 Nov; ₹500/1k; Modi/Urjit Patel). Fiat (legal tender), Fiduciary (trust, cheques), Plastic (cards), Hot Money (FII/speculative). Clean Note Policy 1999 (Sec 35A).' },
      { label: '05. Classification & Nationalisation', detail: 'RBI Act 1934: Scheduled (Commercial → Profit → 12 PSBs & Private) vs Non-scheduled (Co-op → Non-profit). Nationalised: 14 in 1969 (>₹50cr), 6 in 1980 (>₹200cr). 1770 Hindustan, 1921 Imperial, 1955 SBI, 1865 Allahabad, 1975 Pratham Grameen (1st RRB).' },
      { label: '06. Commercial, RRBs & NABARD', detail: 'RRB split: 50% Centre / 35% Sponsor / 15% State; Narsimham, Vyas (2001), Kelkar (1986). NABARD (12 Jul 1982, B. Sivaraman 1979, Mumbai): SHG-Bank Linkage 1992, E-Shakti 2015, no direct public lending.' },
      { label: '07. Apex Financial Institutions', detail: 'NHB (1988, New Delhi), SIDBI (2 Apr 1990, Lucknow), SEBI (1988/Act 1992, Mumbai, Tuhin Kanta Pandey), IRDAI (2000, Hyderabad), NAFED (1958, New Delhi), IDBI (1964, Mumbai, LIC 51%).' },
      { label: '08. MFI, MUDRA, PSL & UCBs', detail: 'MFI (income ≤₹3L/yr; Muhammad Yunus 2006 Nobel; SEWA Bank 1974). SHG (10–20 BPL), JLG (4–10). PMMY MUDRA (8 Apr 2015, 100% SIDBI): Shishu ≤₹50k, Kishor ₹50k–5L, Tarun ₹5L–10L, Tarun Plus ₹10L–20L. PSL: Comm. 40%, SFB 60%, RRB 75% (Agri 18%, Weaker 12%; shortfall → RIDF/NABARD). UCBs: RBI + RCS.' }
    ],
    summaryNote: 'SSC Traps: RBI HQ Mumbai (1937), Nationalised 1 Jan 1949. ₹1 note & coins = Min. of Finance. Star mark = Hyderabad mint. 17 languages on notes. 1st RRB = Pratham Grameen Bank (2 Oct 1975). PSL shortfall → RIDF (NABARD).'
  },
  {
    id: 'ga-economics-banking-system-part-2',
    subject: 'Economics',
    title: 'Banking System Part-2 (Liquidity, Money Supply M0–M4, NPAs, Bad Banks & IBC)',
    badge: 'Chapter 09 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/banking_system_part_2.html',
    htmlFileHi: '/study-tools-ga/economics/banking_system_part_2_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/banking-system-part-2.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Liquidity, Banks & Spread', detail: 'Liquidity order: Cash > Gold > Cheque > Bond; Demand Deposit > Term Deposit. Deposit = Bank Liability (Saving 3–4%, FD 6–7%); Loan = Bank Asset. Spread = Lending Rate − Deposit Rate (9% − 4% = 5%).' },
      { label: '02. Preference Theory & 3 Motives', detail: 'Keynes Liquidity Preference Theory; Cambridge Cash Balance (Marshall, Pigou, Keynes). 3 motives: Transaction, Precautionary, Speculative (Keynes). Speculative Demand ∝ 1 / Interest Rate.' },
      { label: '03. Liquidity Trap & Thrift', detail: 'Very low r → horizontal curve, infinitely/perfectly elastic, Monetary Policy ineffective (people hoard cash). Paradox of Thrift (Keynes): more saving in downturn → lower AD & less total savings.' },
      { label: '04. Recession & Money Types', detail: 'Technical recession = negative GDP growth for 2 consecutive quarters (6 months). Currency in circulation, Bank Deposits, RBI Deposits (CRR on NDTL), Postal Deposits (POSB). CDR = Currency / Deposits.' },
      { label: '05. Money Aggregates (M0–M4)', detail: 'M0 = High-Powered/Base/Reserve Money (printed by RBI). M1 = Narrow Money (C + OD + DD). M2 = M1 + PO saving. M3 = Broad Money / Aggregate Monetary Resource (M1 + net time deposits). M4 = M3 + total PO deposits.' },
      { label: '06. Bank Assets & NPAs', detail: 'Regular (on time), Stressed (<90 days overdue), NPA (>90 days overdue): Substandard (>90d to <12m), Doubtful (>12m), Loss Assets (uncollectible).' },
      { label: '07. Bad Banks & Haircut', detail: 'Budget 2021 announced NARCL & IDRCL. Haircut = accepted loss on defaulted loan (₹100 cr settled for ₹40 cr ⇒ 60% haircut).' },
      { label: '08. SARFAESI 2002 & IBC 2016', detail: 'SARFAESI 2002: seize secured properties without court permission. IBC 2016: resolves Twin Balance Sheet Problem via CIRP; 180-day moratorium (ext. 270/330d); NCLT (initial) & NCLAT (appeals).' }
    ],
    summaryNote: 'SSC Traps: Deposit = Bank Liability; Loan = Bank Asset. Liquidity Trap = horizontal & perfectly elastic (monetary policy fails). M0 = Base Money; M1 = Narrow; M3 = Broad. NPA > 90 days. SARFAESI = no court needed. IBC moratorium = 180 days.'
  },
  {
    id: 'ga-economics-monetary-policy',
    subject: 'Economics',
    title: 'Monetary Policy (CRR, SLR, MPC, Repo, OMO, MSF, Money Multiplier & Fiscal Policy)',
    badge: 'Chapter 10 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/monetary_policy.html',
    htmlFileHi: '/study-tools-ga/economics/monetary_policy_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/monetary-policy.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Balance Sheet, NDTL & Reserves', detail: 'Deposits = Liabilities (Demand: Saving/Current; Time: FD/RD); Loans = Assets. NDTL = deposits excl. interbank holdings. CRR = cash ONLY with RBI (₹0 int.). SLR = cash/gold/G-Secs with bank itself.' },
      { label: '02. ₹100 Split & MPC (2016)', detail: 'At 3% CRR & 18% SLR: ₹3 CRR (RBI), ₹18 SLR (bank), ₹79 Loans. MPC: Urjit Patel Comm (2014, 5 proposed); RBI Act 1934 Sec 45ZB (2016, 6 members: 3 RBI + 3 External for 4 yrs, no re-appointment).' },
      { label: '03. Bank Rate, OMO & 4 G-Secs', detail: 'BR = long-term, no collateral. OMO = buy/sell G-secs; Sterilization neutralizes forex flows. T-Bills (91/182/364d), CMBs (<91d), Dated G-Secs (1–40y), SDLs (States). LAF = Repo + SDF (no collateral).' },
      { label: '04. MSF, Call Money & LAF Corridor', detail: 'MSF: emergency overnight, uses SLR quota, only SCBs, limit 2% NDTL. Penal int: +3% (1st day), +5% (subsequent) over BR. Call (1d), Notice (2–14d), Term (>14d). Corridor: MSF (ceiling) — Repo (target) — SDF (floor, since 2022).' },
      { label: '05. Hawkish vs Dovish & MCLR', detail: 'Inflation → ↑rates → Contractionary/Tight/Dear/Hawkish. Deflation → ↓rates → Expansionary/Easy/Dovish. MCLR introduced April 2016.' },
      { label: '06. Money Multiplier & NBFCs', detail: 'MM = 1 / CRR (↑CRR ⇒ ↓MM). NBFC & NBFC-MFI: NO CRR/SLR, NO demand deposits, NO self-drawn cheques.' },
      { label: '07. 4 Qualitative Tools', detail: 'Changing Margin Requirements, Consumer Credit Regulation, Moral Suasion (persuasion/implicit threats), Credit Rationing.' },
      { label: '08. Fiscal Policy & Inflation', detail: 'Monetary = RBI; Fiscal = Govt. Anti-inflation: ↑Taxes, ↓Subsidies, Restrained MSP (lowers benchmark/procurement cost, not supply).' }
    ],
    summaryNote: 'SSC Traps: CRR = cash only with RBI. MPC = Sec 45ZB (6 members, external 4 yrs no re-appt). CMBs < 91 days. SDF floor replaced Reverse Repo (2022). MSF limit = 2% NDTL. MM = 1/CRR. NBFCs cannot accept demand deposits.'
  },
  {
    id: 'ga-economics-balance-of-payments',
    subject: 'Economics',
    title: 'Balance of Payments (BoP, FDI/FPI, Forex, IMF, Exchange Rate & FATF)',
    badge: 'Chapter 11 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/balance_of_payments.html',
    htmlFileHi: '/study-tools-ga/economics/balance_of_payments_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/balance-of-payments.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. BoP Tree & Current Account', detail: 'Visible (Goods) + Invisible (Services) + Unilateral Transfers (Remittances/Aid). India #1 remittances (#2 Mexico). Top 5: USA 27.7%, UAE 19.2%, UK 10.8%, Saudi 6.7%, Singapore 6.6%.' },
      { label: '02. Capital Account: FDI vs FPI', detail: 'FDI (long-term, ≥10% equity; Walmart-Flipkart; Tata-JLR OFDI). FPI/FII (short-term, <10%, Hot Money). Defence 74% auto, Insurance 100% auto. Prohibited: Lottery, gambling, chit funds, Nidhi, TDR.' },
      { label: '03. Deficits & 1991 BoP Crisis', detail: 'BoT = Exports − Imports. Twin Deficit = CAD + Fiscal Deficit. 1991: 2 weeks forex left; PM Rao & FM Manmohan Singh → LPG reforms.' },
      { label: '04. Forex Reserves & SDR', detail: 'FCA + Gold + SDR (Paper Gold) + RTP in IMF. 5-currency SDR basket: USD, Euro, Yen, Yuan, Pound.' },
      { label: '05. IMF, World Bank & Nostro', detail: 'Bretton Woods (1944; 44 nations, 730 delegates; HQ Washington D.C.; collapsed 1971). India voting rank #8. Washington Consensus (1989, John Williamson). Nostro = our account in your bank.' },
      { label: '06. Exchange Rates & FEMA', detail: 'Fixed (Reval/Deval) vs Floating (Apprec/Deprec — helps exporters). Full CA Conv. 1994 (IMF Art VIII). Tarapore (1997/2006). FERA 1973 (criminal) → FEMA 1999 (civil). LERMS 1992 → Floating 1993.' },
      { label: '07. NEER, REER & 6 Currencies', detail: 'NEER (no inflation adj.) vs REER (inflation adj.). Hard, Soft, Hot, Heated, Cheap, Dear.' },
      { label: '08. BEPS, FATF & Laundering', detail: 'Base Erosion & Profit Shifting, Round Tripping, Shell Co. FATF (Paris, July 1989): Blacklist = North Korea, Iran, Myanmar. Laundering: Placement → Layering → Integration.' }
    ],
    summaryNote: 'SSC Traps: FDI ≥10%, FPI <10% (Hot Money). India #1 remittances (USA 27.7%). SDR = Paper Gold (5 currencies). IMF voting #8. Full CA Conv = 1994. FEMA 1999 = civil offence. FATF Blacklist = N. Korea, Iran, Myanmar.'
  },
  {
    id: 'ga-economics-poverty',
    subject: 'Economics',
    title: 'Poverty & Development Indices (Committees, MPI, EPI, MVI, HDI, SDGs, SEZ & Gini)',
    badge: 'Chapter 12 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/poverty.html',
    htmlFileHi: '/study-tools-ga/economics/poverty_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/poverty-and-indices.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Types & Agency', detail: 'Absolute, Relative & Subjective poverty. Estimated by NITI Aayog task force using NSSO (MoSPI) data.' },
      { label: '02. Poverty Committees', detail: 'Naoroji (Prisoner Menu, ₹16–35/yr), NPC 1938 (₹15–20/m), Bombay 1944 (₹75/yr), Dandekar-Rath 1971 (2250 cal), Alagh 1979 (2400/2100), Lakdawala 1993 (CPI-IW/AL), Tendulkar 2005 (URP→MRP, ₹816/₹1000, 21.9%), Rangarajan 2012 (MMRP, ₹972/₹1407).' },
      { label: '03. Trends & Churning Wave', detail: '2004–05: 407M (37.2%) → 2011–12: 270M. Highest: Chhattisgarh 39.9%; Lowest: Goa 5.09%. Usually/Churning/Occasionally Poor.' },
      { label: '04. MPI, EPI & MVI', detail: 'Global MPI (2010, UNDP/OPHI, 10 ind.). National MPI (NITI, Nov 2021, 12 ind.; 24.82 cr escaped; Bihar highest, Kerala lowest). EPI (4 pillars, Business Eco 40%). MVI (UNGA).' },
      { label: '05. HDI, HCR & 17 SDGs', detail: 'HDI 1990 (Mahbub ul Haq & Amartya Sen, 1998 Nobel). UN SDGs (2016–2030): 17 Goals & 169 Targets.' },
      { label: '06. MPC & Multiplier', detail: 'MPC = ΔC/ΔY (0–1). C = A + cY; Savings = 1 − c; Multiplier = 1/(1 − c).' },
      { label: '07. SEZ & NIP', detail: 'SEZ Policy 2000, Act 2005, Asia 1st EPZ Kandla 1965. MAT & Sec 10AA Sunset (1 Apr 2020). NIP 2020–25: ₹111 Lakh Cr.' },
      { label: '08. Lorenz Curve & Gini', detail: '45° Line of Equality; Gini = A/(A+B), range 0 (perfect equality) to 1 (perfect inequality).' }
    ],
    summaryNote: 'SSC Traps: Tendulkar = URP→MRP, ₹816/₹1000 (21.9%). Rangarajan = ₹972/₹1407. Highest 2011–12 poverty = Chhattisgarh; Lowest = Goa. Global MPI = 10 ind., National MPI = 12 ind. SDGs = 17 Goals, 169 Targets. Gini 0 = equal.'
  },
  {
    id: 'ga-economics-policies-1991-reforms',
    subject: 'Economics',
    title: 'Economic Policies & 1991 Reforms (Basel Norms, IPRs, CPSEs, LPG & LERMS)',
    badge: 'Chapter 13 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/economic_policies_1991_reforms.html',
    htmlFileHi: '/study-tools-ga/economics/economic_policies_1991_reforms_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/economic-policies-1991-reforms.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Basel I, II & III', detail: 'BCBS/BIS (Basel, Switzerland). CRAR = (Tier 1+2)/RWA × 100. Basel I (1988), II (2004, 3 pillars), III (2010).' },
      { label: '02. RBI Basel III Norms', detail: 'CET1 5.5% (BCBS 4.5%), Tier 1 7% (6%), CRAR 9% (8%), +CCB 2.5% = 11.5% (10.5%). Leverage: 4% D-SIBs, 3.5% others. LCR 30d, NSFR 1yr.' },
      { label: '03. IPR 1948, Karve & 1956', detail: '1948 (Shyama Prasad Mukherjee, Mixed Eco, License Raj). Karve 1955 (SSI). 1956 ("Economic Constitution", Lenin Commanding Heights, Sch A 17 / B 12 / C rest).' },
      { label: '04. CPSE Tiers', detail: 'Maharatna (14; ₹5,000 cr), Navratna (26; ₹1,000 cr), Miniratna (~58; Cat I & II).' },
      { label: '05. IPR 1977 & 1980', detail: '1977 (Morarji; Tiny Unit ₹1L). 1980 (Indira; Tiny ₹2L; MRTP 1969 → Competition Act 2002).' },
      { label: '06. 1991 Crisis & Rescue', detail: '4 causes (Twin Deficit, Gulf War, USSR collapse, Instability). Forex ~$1.1 Bn. Gold pledge ~67t (~$605M). 2-phase deval ~18–19% (₹21→₹26). NIP: 24 Jul 1991.' },
      { label: '07. LPG, DIPAM & 1966 Deval.', detail: 'Minority (>51%), Majority (<51%), Strategic (50%+ mgmt), Complete (100%). 6 Jun 1966 devaluation: 36.5% (₹4.76→₹7.50).' },
      { label: '08. LERMS & Joint Sector', detail: 'LERMS Mar 1992 → unified Mar 1993. 1st pvt bank post-91: HDFC Bank. Services 39%→55–60%; Agri 30%→15–18%. Dutta Comm. (1973).' }
    ],
    summaryNote: 'SSC Traps: RBI Basel III effective CRAR = 11.5% (BCBS 10.5%). IPR 1956 = Economic Constitution. 1991 gold pledge ~67t; 2-phase deval ~18–19%. 1966 deval = 36.5%. MRTP → Competition Act 2002. 1st post-91 pvt bank = HDFC.'
  },
  {
    id: 'ga-economics-five-year-plans',
    subject: 'Economics',
    title: 'Five-Year Plans, National MPI, HDR 2025, FI Index & Gini',
    badge: 'Chapter 14 • Master Notes',
    chapterTag: 'Economics Masterclass',
    htmlFile: '/study-tools-ga/economics/five_year_plans.html',
    htmlFileHi: '/study-tools-ga/economics/five_year_plans_hi.html',
    isInteractiveMasterChapter: true,
    coverImage: '/ga-covers/five-year-plans.jpg',
    quizAnchor: '#quick-quiz',
    keyPoints: [
      { label: '01. Pre-1950 Plans & PC/NDC', detail: 'Visvesvaraya (1934), NPC (1938), Bombay (1944), Gandhian (1944), People Plan (1945, M.N. Roy), Sarvodaya (1950, JP). PC (Mar 1950), NDC (6 Aug 1952).' },
      { label: '02. 12 FYP Targets vs Actual', detail: '1st (2.1/3.6), 2nd (4.5/4.3), 3rd (5.6/2.8), 4th (5.6/3.3), 5th (4.4/4.8), 6th (5.2/5.7), 7th (5/6), 8th (5.6/6.8), 9th (6.5/5.4), 10th (8/7.6), 11th (9/8), 12th (8/—).' },
      { label: '03. 1st–3rd FYPs', detail: '1st Harrod-Domar (Dams, IIT KGP 1951); 2nd Mahalanobis (Rourkela/GER, Durgapur/UK, Bhilai/USSR; 29 June Stats Day); 3rd Gadgil (1962/65 wars, PL-480). UTI/IDBI/CACP/FCI.' },
      { label: '04. Holiday, 4th, 5th & Rolling', detail: 'Plan Holiday 1966–69 (Green Rev). 4th (14 banks, Smiling Buddha 1974). 5th D.P. Dhar (Garibi Hatao, Prathama Bank 2 Oct 1975). Rolling 1978–80.' },
      { label: '05. 6th–7th & RLEGP/MGNREGA', detail: 'Hindu Rate of Growth (Prof. Raj Krishna). NABARD 1982. RLEGP (15 Aug 1983) vs MGNREGA (2 Feb 2006; 100d right, 75:25 material). JRY 1989.' },
      { label: '06. 8th–12th & Pokhran-II', detail: 'Annual Plans 1990–92. 8th Indicative Policy (6.8%). 9th Pokhran-II (May 1998, NPT/CTBT). 11th inclusive, 12th sustainable.' },
      { label: '07. National MPI (12 Ind.)', detail: 'India MPI 0.069. Health 1/3 (Nutr 1/6, Child 1/12, Maternal 1/12), Edu 1/3 (2×1/6), Living 1/3 (7×1/21 incl. Bank Account).' },
      { label: '08. HDR 2025 & FI Index', detail: 'HDR 2025 (2023 data): India #130/193, HDI 0.685 (Iceland 0.972, S. Sudan 0.388). RBI FI-Index (July, no base yr): Access 35%, Usage 45%, Quality 20%.' }
    ],
    summaryNote: 'SSC Traps: 1st FYP = Harrod-Domar; 2nd = Mahalanobis (Rourkela=GER); 5th = D.P. Dhar (Garibi Hatao). Plan Holiday 1966–69; Rolling 1978–80. HDR 2025 India = #130 (0.685). FI-Index Usage = 45%.'
  },
  {
    id: 'ga3',
    subject: 'Geography',
    title: 'Indian Rivers & Tributaries Master Chart',
    badge: 'River Systems',
    keyPoints: [
      { label: 'Indus System', detail: 'Origin: Bokhar Chu (Tibet). Left Bank Tributaries: Jhelum, Chenab (largest), Ravi, Beas, Sutlej.' },
      { label: 'Ganga System', detail: 'Formed by confluence of Bhagirathi and Alaknanda at Devprayag. Left Bank: Ramganga, Gomti, Ghaghara, Gandak, Kosi. Right Bank: Yamuna, Son.' },
      { label: 'Brahmaputra', detail: 'Origin: Chemayungdung glacier (Tibet as Tsangpo). Enters India via Dihang gorge. Largest river island: Majuli (Assam).' },
      { label: 'Godavari (Dakshin Ganga)', detail: 'Longest peninsular river (1,465 km). Origin: Trimbakeshwar (Nashik). Tributaries: Penganga, Wainganga, Indravati, Manjira.' },
      { label: 'West-Flowing Rivers', detail: 'Narmada (Rift Valley, Dhuandhar falls, Amarkantak) and Tapti (Betul, MP) drain into Arabian Sea forming estuaries, not deltas.' }
    ],
    summaryNote: 'Highest Peak in India: Kanchenjunga (8,586 m) in Sikkim. Oldest mountain range: Aravalli.'
  },
  {
    id: 'ga4',
    subject: 'Science',
    title: 'Common Chemical Formulas & Vitamin Deficiencies',
    badge: 'General Science',
    keyPoints: [
      { label: 'Baking Soda', detail: 'Sodium Bicarbonate: NaHCO₃' },
      { label: 'Washing Soda', detail: 'Sodium Carbonate Decahydrate: Na₂CO₃·10H₂O' },
      { label: 'Bleaching Powder', detail: 'Calcium Hypochlorite / Oxychloride: CaOCl₂' },
      { label: 'Plaster of Paris', detail: 'Calcium Sulphate Hemihydrate: CaSO₄·½H₂O (Gypsum is CaSO₄·2H₂O)' },
      { label: 'Vitamin A (Retinol)', detail: 'Deficiency leads to Night Blindness (Nyctalopia) and Xerophthalmia.' },
      { label: 'Vitamin B1 (Thiamine)', detail: 'Deficiency causes Beri-Beri.' },
      { label: 'Vitamin C (Ascorbic Acid)', detail: 'Deficiency causes Scurvy (bleeding gums).' },
      { label: 'Vitamin D (Calciferol)', detail: 'Deficiency causes Rickets in children and Osteomalacia in adults.' }
    ],
    summaryNote: 'Blood Group: Karl Landsteiner discovered ABO blood groups. Universal Donor: O negative. Universal Recipient: AB positive.'
  },
  {
    id: 'ga5',
    subject: 'Static GK',
    title: '8 Classical Dances of India & State Festivals',
    badge: 'Art & Culture',
    keyPoints: [
      { label: 'Bharatnatyam', detail: 'Tamil Nadu (Oldest classical dance, associated with Devadasis).' },
      { label: 'Kathak', detail: 'Uttar Pradesh / North India (Gharanas: Lucknow, Jaipur, Banaras).' },
      { label: 'Kathakali', detail: 'Kerala (Dramatic makeup, character colors: green for noble, black for evil).' },
      { label: 'Kuchipudi', detail: 'Andhra Pradesh (Originates from Kuchelapuram village, brass plate dance).' },
      { label: 'Mohiniyattam', detail: 'Kerala (Dance of the enchantress, white and gold costume).' },
      { label: 'Odissi', detail: 'Odisha (Tribhanga posture, mentions in Natya Shastra).' },
      { label: 'Manipuri', detail: 'Manipur (Theme: Raas Leela of Radha-Krishna).' },
      { label: 'Sattriya', detail: 'Assam (Introduced by saint Srimanta Sankardev in 15th century).' }
    ],
    summaryNote: 'Key Festivals: Hornbill (Nagaland), Losar (Ladakh/Arunachal), Onam (Kerala), Chapchar Kut (Mizoram), Bihu (Assam).'
  }
];

const getPosBadgeColor = (pos: string) => {
  const p = (pos || '').toLowerCase();
  if (p.includes('noun')) return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30';
  if (p.includes('verb') && !p.includes('adverb')) return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30';
  if (p.includes('adjective') || p.includes('adj')) return 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30';
  if (p.includes('adverb') || p.includes('adv')) return 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30';
  if (p.includes('preposition') || p.includes('prep')) return 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-500/30';
  if (p.includes('conjunction') || p.includes('conj')) return 'bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-500/30';
  if (p.includes('pronoun') || p.includes('determiner')) return 'bg-pink-500/15 text-pink-800 dark:text-pink-300 border-pink-500/30';
  if (p.includes('idiom')) return 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30';
  if (p.includes('root') || p.includes('prefix')) return 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/30';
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

export const StudyToolsView: React.FC<StudyToolsViewProps> = ({
  initialTab = 'vocab',
  initialVocabTab = 'core',
  initialMathsTab = 'overview',
  initialCalcBoosterTool = 'addition',
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<StudyToolTab>(initialTab);
  const [vocabSubTab, setVocabSubTab] = useState<VocabSubTab>(initialVocabTab);
  const [mathsSubTab, setMathsSubTab] = useState<MathsSubTab>(initialMathsTab);
  const [calcBoosterTool, setCalcBoosterTool] = useState<CalcBoosterTool>(initialCalcBoosterTool);

  // Sync when initialTab prop updates
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Sync when initialVocabTab prop updates
  useEffect(() => {
    if (initialVocabTab) {
      setVocabSubTab(initialVocabTab);
      if (initialVocabTab === 'roots') {
        setVocabTypeFilter('root');
        setActiveLevel('level-1');
        setActiveSet('set-01');
      } else if (initialVocabTab === 'ows') {
        setVocabTypeFilter('ows');
        setActiveLevel('level-1');
        setActiveSet('set-01');
      } else if (initialVocabTab === 'idioms') {
        setVocabTypeFilter('idiom');
        setIdiomSubMode('themes');
      } else if (initialVocabTab === 'core') {
        setVocabTypeFilter('word');
      }
    }
  }, [initialVocabTab]);

  // Sync when initialMathsTab prop updates
  useEffect(() => {
    if (initialMathsTab) {
      setMathsSubTab(initialMathsTab);
    }
  }, [initialMathsTab]);

  // Sync when initialCalcBoosterTool prop updates
  useEffect(() => {
    if (initialCalcBoosterTool) {
      setCalcBoosterTool(initialCalcBoosterTool);
    }
  }, [initialCalcBoosterTool]);

  // -------------------------------------------------------------
  // VOCAB STATE
  // -------------------------------------------------------------
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabTypeFilter, setVocabTypeFilter] = useState<'all' | 'word' | 'ows' | 'idiom' | 'root'>('word');
  const [idiomSubMode, setIdiomSubMode] = useState<'themes' | 'sets'>('themes');
  const [idiomSetsViewMode, setIdiomSetsViewMode] = useState<'cards' | 'exam'>('cards');
  const [owsViewMode, setOwsViewMode] = useState<'cards' | 'exam'>('cards');
  const [owsStatusFilter, setOwsStatusFilter] = useState<'all' | 'unmastered' | 'mastered' | 'starred'>('all');
  const [idiomStatusFilter, setIdiomStatusFilter] = useState<'all' | 'unmastered' | 'mastered' | 'starred'>('all');
  const [coreViewMode, setCoreViewMode] = useState<'cards' | 'exam'>('cards');
  const [activeLevel, setActiveLevel] = useState<VocabLevel>('level-1');
  const [activeSet, setActiveSet] = useState<string>('set-01');
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [zoomedVocabImage, setZoomedVocabImage] = useState<{
    url: string;
    word: string;
    hindi: string;
    meaning: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomedVocabImage) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedVocabImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomedVocabImage]);
  const [masteredVocabIds, setMasteredVocabIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('syllabus3d_mastered_vocab');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [starredOwsIds, setStarredOwsIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('syllabus3d_starred_ows');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [starredIdiomIds, setStarredIdiomIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('syllabus3d_starred_idioms');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // 📱 Mobile UX Enhancement State
  const [showMobileCategorySheet, setShowMobileCategorySheet] = useState(false);
  const [showMobileSetModal, setShowMobileSetModal] = useState(false);
  const [showWordListModal, setShowWordListModal] = useState(false);
  const [showMathToolModal, setShowMathToolModal] = useState(false);

  // 💾 Offline Vocabulary Vault Status & Sync State
  const [isDeviceOffline, setIsDeviceOffline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? !navigator.onLine : false;
  });
  const [offlineStatus, setOfflineStatus] = useState<VocabOfflineStatus>(() => getVocabOfflineStatus());
  const [showOfflineVocabModal, setShowOfflineVocabModal] = useState(false);
  const [isSyncingOffline, setIsSyncingOffline] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncProgressLabel, setSyncProgressLabel] = useState('');

  // 🚀 Initialize background vocabulary cache on mount & listen to connectivity
  useEffect(() => {
    initBackgroundVocabCache();

    const handleOnline = () => setIsDeviceOffline(false);
    const handleOffline = () => setIsDeviceOffline(true);
    const handleVocabReady = () => setOfflineStatus(getVocabOfflineStatus());

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('syllabus3d:vocab-offline-ready', handleVocabReady);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('syllabus3d:vocab-offline-ready', handleVocabReady);
    };
  }, []);

  const handleManualSyncOffline = async () => {
    soundManager.playClick();
    haptics.selection();
    setIsSyncingOffline(true);
    setSyncProgress(5);
    setSyncProgressLabel('Initializing Vault...');

    await syncAllVocabForOffline((progress, label) => {
      setSyncProgress(progress);
      setSyncProgressLabel(label);
    });

    haptics.success();
    setIsSyncingOffline(false);
    setOfflineStatus(getVocabOfflineStatus());
  };

  // 👆 Mobile Touch Swipe Gestures for Flashcard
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

    // Detect horizontal swipe if deltaX > 45px and dominant over vertical deltaY
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) {
        handleNextCard();
      } else {
        handlePrevCard();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  // Auto-scroll horizontal vocabulary pill into view
  useEffect(() => {
    const activeEl = document.getElementById(`vocab-pill-${activeCardIndex}`);
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeCardIndex, vocabTypeFilter, activeSet, activeLevel]);

  const pillsScrollRef = useRef<HTMLDivElement>(null);
  const vocabNavScrollRef = useRef<HTMLDivElement>(null);

  const scrollPills = (direction: 'left' | 'right') => {
    soundManager.playClick();
    if (pillsScrollRef.current) {
      const offset = direction === 'left' ? -280 : 280;
      pillsScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const scrollVocabNav = (direction: 'left' | 'right') => {
    soundManager.playClick();
    haptics.selection();
    if (vocabNavScrollRef.current) {
      const offset = direction === 'left' ? -240 : 240;
      vocabNavScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Auto-scroll active subtab into view
  useEffect(() => {
    if (activeTab === 'vocab') {
      const activeTabEl = document.getElementById(`vocab-subtab-${vocabSubTab}`);
      if (activeTabEl && vocabNavScrollRef.current) {
        activeTabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [vocabSubTab, activeTab]);

  const currentLevelConfig = useMemo(() => {
    return HIGH_YIELD_LEVELS.find(lvl => lvl.id === activeLevel) || HIGH_YIELD_LEVELS[0];
  }, [activeLevel]);

  const allOwsItems = useMemo(() => {
    return DEFAULT_VOCAB_DATA.filter(item => item.type === 'ows');
  }, []);

  const activeOwsSetItems = useMemo(() => {
    return allOwsItems.filter(item => item.level === 'level-1' && item.set === activeSet);
  }, [allOwsItems, activeSet]);

  const owsScopeItems = useMemo(() => {
    const q = vocabSearch.toLowerCase().trim();
    if (!q) return activeOwsSetItems;
    return allOwsItems.filter(item =>
      item.word.toLowerCase().includes(q) ||
      item.hindi.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.partOfSpeech.toLowerCase().includes(q) ||
      (item.collocation && item.collocation.toLowerCase().includes(q)) ||
      (item.derivatives && item.derivatives.toLowerCase().includes(q)) ||
      item.synonyms.some(s => s.toLowerCase().includes(q))
    );
  }, [allOwsItems, activeOwsSetItems, vocabSearch]);

  const owsFilterCounts = useMemo(() => {
    let mastered = 0;
    let starred = 0;
    for (const item of owsScopeItems) {
      if (masteredVocabIds.has(item.id)) mastered++;
      if (starredOwsIds.has(item.id)) starred++;
    }
    return {
      all: owsScopeItems.length,
      unmastered: owsScopeItems.length - mastered,
      mastered,
      starred
    };
  }, [owsScopeItems, masteredVocabIds, starredOwsIds]);

  const totalStarredOwsCount = useMemo(() => {
    let count = 0;
    for (const item of allOwsItems) {
      if (starredOwsIds.has(item.id)) count++;
    }
    return count;
  }, [allOwsItems, starredOwsIds]);

  const allIdiomItems = useMemo(() => {
    return DEFAULT_VOCAB_DATA.filter(item => item.type === 'idiom');
  }, []);

  const activeIdiomSetItems = useMemo(() => {
    return allIdiomItems.filter(item => item.level === activeLevel && item.set === activeSet);
  }, [allIdiomItems, activeLevel, activeSet]);

  const idiomScopeItems = useMemo(() => {
    const q = vocabSearch.toLowerCase().trim();
    if (!q) return activeIdiomSetItems;
    return allIdiomItems.filter(item =>
      item.word.toLowerCase().includes(q) ||
      item.hindi.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.partOfSpeech.toLowerCase().includes(q) ||
      (item.collocation && item.collocation.toLowerCase().includes(q)) ||
      (item.derivatives && item.derivatives.toLowerCase().includes(q)) ||
      item.synonyms.some(s => s.toLowerCase().includes(q))
    );
  }, [allIdiomItems, activeIdiomSetItems, vocabSearch]);

  const idiomFilterCounts = useMemo(() => {
    let mastered = 0;
    let starred = 0;
    for (const item of idiomScopeItems) {
      if (masteredVocabIds.has(item.id)) mastered++;
      if (starredIdiomIds.has(item.id)) starred++;
    }
    return {
      all: idiomScopeItems.length,
      unmastered: idiomScopeItems.length - mastered,
      mastered,
      starred
    };
  }, [idiomScopeItems, masteredVocabIds, starredIdiomIds]);

  const totalStarredIdiomCount = useMemo(() => {
    let count = 0;
    for (const item of allIdiomItems) {
      if (starredIdiomIds.has(item.id)) count++;
    }
    return count;
  }, [allIdiomItems, starredIdiomIds]);

  const filteredVocab = useMemo(() => {
    if (vocabSubTab === 'ows') {
      return owsScopeItems.filter(item => {
        if (owsStatusFilter === 'unmastered' && masteredVocabIds.has(item.id)) return false;
        if (owsStatusFilter === 'mastered' && !masteredVocabIds.has(item.id)) return false;
        if (owsStatusFilter === 'starred' && !starredOwsIds.has(item.id)) return false;
        return true;
      });
    }
    if (vocabSubTab === 'idioms') {
      return idiomScopeItems.filter(item => {
        if (idiomStatusFilter === 'unmastered' && masteredVocabIds.has(item.id)) return false;
        if (idiomStatusFilter === 'mastered' && !masteredVocabIds.has(item.id)) return false;
        if (idiomStatusFilter === 'starred' && !starredIdiomIds.has(item.id)) return false;
        return true;
      });
    }
    const q = vocabSearch.toLowerCase().trim();
    return DEFAULT_VOCAB_DATA.filter(item => {
      if (vocabSubTab === 'roots') {
        if (item.type !== 'root') return false;
        if (!q && (item.level !== activeLevel || item.set !== activeSet)) return false;
      } else {
        // vocabSubTab === 'core'
        if (vocabTypeFilter === 'all') {
          if (item.type !== 'word' && item.type !== 'root') return false;
          if (!q && (item.level !== activeLevel || item.set !== activeSet)) return false;
        } else if (vocabTypeFilter === 'word' || vocabTypeFilter === 'root') {
          if (item.type !== vocabTypeFilter) return false;
          if (!q && (item.level !== activeLevel || item.set !== activeSet)) return false;
        } else {
          if (item.type !== vocabTypeFilter) return false;
        }
      }
      return !q ||
        item.word.toLowerCase().includes(q) ||
        item.hindi.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.partOfSpeech.toLowerCase().includes(q) ||
        (item.collocation && item.collocation.toLowerCase().includes(q)) ||
        (item.derivatives && item.derivatives.toLowerCase().includes(q)) ||
        item.synonyms.some(s => s.toLowerCase().includes(q));
    });
  }, [vocabSearch, vocabTypeFilter, vocabSubTab, activeLevel, activeSet, owsScopeItems, owsStatusFilter, idiomScopeItems, idiomStatusFilter, masteredVocabIds, starredOwsIds, starredIdiomIds]);

  const allCoreWords = useMemo(() => {
    return DEFAULT_VOCAB_DATA.filter(item => item.type === 'word');
  }, []);

  const activeCoreSetWords = useMemo(() => {
    return allCoreWords.filter(item => item.level === activeLevel && item.set === activeSet);
  }, [allCoreWords, activeLevel, activeSet]);

  const currentFlashcard = filteredVocab[activeCardIndex] || filteredVocab[0];

  useEffect(() => {
    if (filteredVocab.length === 0) {
      if (activeCardIndex !== 0) setActiveCardIndex(0);
    } else if (activeCardIndex >= filteredVocab.length) {
      setActiveCardIndex(filteredVocab.length - 1);
    }
  }, [filteredVocab.length, activeCardIndex]);

  // Preload & decode neighboring illustrated vocab cards (OWS / Idioms) for instant Next/Prev display
  useEffect(() => {
    if (
      activeTab !== 'vocab' ||
      vocabSubTab === 'picture-vocab' ||
      filteredVocab.length === 0
    ) {
      return;
    }

    const total = filteredVocab.length;
    const urls: string[] = [];
    const currentUrl = filteredVocab[activeCardIndex]?.imageUrl;
    if (currentUrl) urls.push(currentUrl);

    for (let offset = 1; offset <= 6; offset++) {
      const nextUrl = filteredVocab[(activeCardIndex + offset) % total]?.imageUrl;
      if (nextUrl) urls.push(nextUrl);
    }
    for (let offset = 1; offset <= 2; offset++) {
      const prevUrl = filteredVocab[(activeCardIndex - offset + total) % total]?.imageUrl;
      if (prevUrl) urls.push(prevUrl);
    }

    if (urls.length > 0) {
      preloadImages(urls, { priority: 'low' });
    }
  }, [activeTab, vocabSubTab, filteredVocab, activeCardIndex]);

  const handleNextCard = () => {
    soundManager.playClick();
    setIsCardFlipped(false);
    setActiveCardIndex(prev => (prev + 1) % Math.max(1, filteredVocab.length));
  };

  const handlePrevCard = () => {
    soundManager.playClick();
    setIsCardFlipped(false);
    setActiveCardIndex(prev => (prev - 1 + filteredVocab.length) % Math.max(1, filteredVocab.length));
  };

  const toggleMastered = (id: string) => {
    soundManager.playSuccess();
    haptics.success();
    setMasteredVocabIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('syllabus3d_mastered_vocab', JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const toggleStarredOws = (id: string) => {
    soundManager.playClick();
    haptics.selection();
    setStarredOwsIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('syllabus3d_starred_ows', JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const toggleStarredIdiom = (id: string) => {
    soundManager.playClick();
    haptics.selection();
    setStarredIdiomIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('syllabus3d_starred_idioms', JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  // Keyboard navigation for Vocabulary flashcards (Space to Flip, Arrow keys to navigate)
  useEffect(() => {
    if (
      activeTab !== 'vocab' ||
      vocabSubTab === 'picture-vocab' ||
      (vocabSubTab === 'core' && coreViewMode === 'exam') ||
      (vocabSubTab === 'ows' && owsViewMode === 'exam') ||
      (vocabSubTab === 'idioms' && (idiomSubMode === 'themes' || idiomSetsViewMode === 'exam'))
    ) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        soundManager.playClick();
        setIsCardFlipped(prev => !prev);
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
  }, [activeTab, idiomSubMode, vocabTypeFilter, filteredVocab.length]);



  // -------------------------------------------------------------
  // GA STATE
  // -------------------------------------------------------------
  const [gaSearch, setGaSearch] = useState('');
  const [gaSubject, setGaSubject] = useState<string>('All');
  const [economicsLayout, setEconomicsLayout] = useState<'roadmap' | 'grid'>('roadmap');
  const [historySubCategory, setHistorySubCategory] = useState<'All' | 'Ancient History' | 'Medieval History' | 'Modern History'>('All');
  const [expandedGaId, setExpandedGaId] = useState<string | null>(null);
  const [gaRecallIds, setGaRecallIds] = useState<Record<string, boolean>>({});
  const [gaRevealedPoints, setGaRevealedPoints] = useState<Record<string, boolean>>({});
  const [interactiveGaModal, setInteractiveGaModal] = useState<{
    url: string;
    urlHi?: string;
    lang?: 'en' | 'hi';
    sectionHash?: string;
    title: string;
    quizAnchor?: string;
    practiceHtmlFile?: string;
    mode: 'notes' | 'practice';
  } | null>(null);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    const handleGaMessage = (event: MessageEvent) => {
      if (!event.data || event.data.type !== 'ga-switch-lang') return;
      const nextLang = event.data.lang === 'hi' ? 'hi' : 'en';
      const nextHash = typeof event.data.hash === 'string' && event.data.hash.startsWith('#') ? event.data.hash : '';
      setIframeLoading(true);
      setInteractiveGaModal(prev => {
        if (!prev || !prev.urlHi) return prev;
        if (prev.lang === nextLang && (prev.sectionHash || '') === nextHash) return prev;
        return { ...prev, lang: nextLang, sectionHash: nextHash, mode: nextHash === prev.quizAnchor ? 'practice' : 'notes' };
      });
    };
    window.addEventListener('message', handleGaMessage);
    return () => window.removeEventListener('message', handleGaMessage);
  }, []);

  // Background prefetch for instant 0.01s opening of current & future GA interactive capsules
  useEffect(() => {
    if (activeTab === 'ga') {
      GA_TOPICS.forEach(topic => {
        if (topic.htmlFile) {
          const prefetchLink = document.createElement('link');
          prefetchLink.rel = 'prefetch';
          prefetchLink.href = topic.htmlFile;
          prefetchLink.as = 'document';
          document.head.appendChild(prefetchLink);
        }
        if (topic.htmlFileHi) {
          const prefetchHi = document.createElement('link');
          prefetchHi.rel = 'prefetch';
          prefetchHi.href = topic.htmlFileHi;
          prefetchHi.as = 'document';
          document.head.appendChild(prefetchHi);
        }
      });
    }
  }, [activeTab]);

  const filteredGaTopics = useMemo(() => {
    return GA_TOPICS.filter(item => {
      const matchesSubj = gaSubject === 'All' || item.subject === gaSubject;
      const matchesHistorySub =
        gaSubject !== 'History' ||
        historySubCategory === 'All' ||
        item.subCategory === historySubCategory;
      const q = gaSearch.toLowerCase().trim();
      const matchesQ = !q ||
        item.title.toLowerCase().includes(q) ||
        item.summaryNote.toLowerCase().includes(q) ||
        (item.subCategory?.toLowerCase().includes(q) ?? false) ||
        item.keyPoints.some(kp => kp.label.toLowerCase().includes(q) || kp.detail.toLowerCase().includes(q));
      return matchesSubj && matchesHistorySub && matchesQ;
    });
  }, [gaSubject, historySubCategory, gaSearch]);

  // Preload & decode GA chapter cover posters when GA tab is active
  useEffect(() => {
    if (activeTab !== 'ga') return;
    const coverUrls = filteredGaTopics
      .map(t => t.coverImage)
      .filter((u): u is string => Boolean(u));
    if (coverUrls.length > 0) {
      preloadImages(coverUrls, { priority: 'low' });
    }
  }, [activeTab, filteredGaTopics]);

  return (
    <div className="w-full max-w-[1920px] mx-auto space-y-4 sm:space-y-6 pb-36 sm:pb-16 pt-1 sm:pt-2 px-2.5 sm:px-4 lg:px-6 animate-view-fade">
      
      {/* 🌟 Mobile-Optimized Sleek Header Bar (Saves 150px+ vertical space for mobile studying) */}
      <div className="sm:hidden p-3 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/90 dark:border-white/10 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center font-black">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-black text-slate-950 dark:text-white leading-tight">Study Tools</h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Vocab • Speed Maths • GA Notes</p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
            {activeTab === 'vocab' ? `${filteredVocab.length} Items` : activeTab === 'maths' ? '11 Tools' : `${filteredGaTopics.length} Topics`}
          </span>
        </div>

        {/* 3 Main Tool Selector Tabs (Sleek Segmented Control on Mobile) */}
        <div className="grid grid-cols-3 p-1 rounded-xl bg-slate-100 dark:bg-[#141624] border border-slate-200/80 dark:border-white/10 gap-1">
          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              haptics.selection();
              setActiveTab('vocab');
              onNavigate?.('study-tools-vocab');
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'vocab'
                ? 'bg-amber-500 text-slate-950 font-black shadow-xs ring-1 ring-amber-400/50'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Vocab</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              haptics.selection();
              setActiveTab('maths');
              onNavigate?.('study-tools-calc-booster');
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'maths'
                ? 'bg-blue-600 text-white font-black shadow-xs ring-1 ring-blue-400/50'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Maths</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.playClick();
              haptics.selection();
              setActiveTab('ga');
              onNavigate?.('study-tools-ga');
            }}
            className={`flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'ga'
                ? 'bg-purple-600 text-white font-black shadow-xs ring-1 ring-purple-400/50'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>GA Notes</span>
          </button>
        </div>
      </div>

      {/* 🌟 Desktop Hero Portal Banner */}
      <div className="wc-hero-banner hidden sm:block relative overflow-hidden rounded-3xl bg-white dark:bg-[#111319] border border-slate-200/90 dark:border-white/[0.08] p-5 sm:p-7 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_10px_28px_-14px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_48px_-16px_rgba(0,0,0,0.75)]">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#EA580C]/70 to-transparent pointer-events-none" />
        <div className="wc-hero-glow absolute top-0 right-0 -mr-16 -mt-16 w-72 h-72 bg-gradient-to-br from-orange-400/12 via-amber-300/8 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="wc-hero-glow absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-gradient-to-tr from-amber-300/8 via-orange-200/6 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="wc-freq-chip inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF7ED] dark:bg-amber-500/12 text-[#9A3412] dark:text-amber-300 border border-[#FED7AA] dark:border-amber-400/25 shadow-2xs">
              <Sparkles className="wc-accent-icon w-3.5 h-3.5 text-[#EA580C] dark:text-amber-400" />
              <span>Exam Practice Tools</span>
            </div>
            <h1 className="wc-word-title text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
              Study Tools
            </h1>
            <p className="wc-muted-text text-xs sm:text-sm text-slate-600 dark:text-zinc-400 font-medium leading-relaxed">
              Practice Vocabulary, Speed Maths, and General Awareness for competitive exams.
            </p>
          </div>

          {/* 3 Main Tool Selector Tabs */}
          <div className="wc-tool-tabs grid grid-cols-3 w-full md:flex md:w-auto p-1 sm:p-1.5 rounded-2xl bg-slate-100 dark:bg-[#171A22] border border-slate-200/80 dark:border-white/[0.08] shadow-xs gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                setActiveTab('vocab');
                onNavigate?.('study-tools-vocab');
              }}
              className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                activeTab === 'vocab'
                  ? 'wc-tool-tab-active bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white font-bold shadow-sm'
                  : 'wc-tool-tab-inactive text-slate-600 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.06]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">Vocabulary</span>
              <span className="sm:hidden">Vocab</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                setActiveTab('maths');
                onNavigate?.('study-tools-calc-booster');
              }}
              className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                activeTab === 'maths'
                  ? 'wc-tool-tab-active bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white font-bold shadow-sm'
                  : 'wc-tool-tab-inactive text-slate-600 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.06]'
              }`}
            >
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">Calculation Booster</span>
              <span className="sm:hidden">Math Booster</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                setActiveTab('ga');
                onNavigate?.('study-tools-ga');
              }}
              className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                activeTab === 'ga'
                  ? 'wc-tool-tab-active bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white font-bold shadow-sm'
                  : 'wc-tool-tab-inactive text-slate-600 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.06]'
              }`}
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">General Awareness</span>
              <span className="sm:hidden">GA Notes</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
          MODULE 1: VOCABULARY ENGINE
          ========================================================= */}
      {activeTab === 'vocab' && (
        <div className="space-y-4 sm:space-y-6 animate-fade-in">

          {/* ⚡ Offline Vocabulary Engine Status Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/25 dark:border-amber-500/20 shadow-xs">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-black text-base shrink-0 shadow-xs">
                {isDeviceOffline ? (
                  <WifiOff className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 animate-pulse" />
                ) : (
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                    Offline Vocabulary Vault
                  </h4>
                  {isDeviceOffline ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40">
                      ⚡ Active Offline
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      100% Offline Ready
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                  {isDeviceOffline
                    ? 'Working completely offline • 5,200+ words, idioms, homophones & rules cached'
                    : 'All 9 modules, flashcards & native speech work anywhere without internet'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              {isSyncingOffline ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-bold animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-500" />
                  <span>{syncProgress}% {syncProgressLabel || 'Syncing...'}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setShowOfflineVocabModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 hover:bg-slate-50 dark:hover:bg-white/15 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 text-xs font-black transition-all shadow-2xs hover:scale-[1.02] cursor-pointer"
                >
                  <HardDrive className="w-3.5 h-3.5 text-amber-500" />
                  <span>Offline Vault Status</span>
                </button>
              )}
            </div>
          </div>
          
          {/* Mobile Quick Category Switcher Bar */}
          <div className="sm:hidden flex items-center justify-between p-2.5 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xl shrink-0">
                {vocabSubTab === 'core' ? '📖' : vocabSubTab === 'picture-vocab' ? '🖼️' : vocabSubTab === 'roots' ? '🌳' : vocabSubTab === 'ows' ? '🎯' : vocabSubTab === 'idioms' ? '🔥' : vocabSubTab === 'homophones' ? '🔊' : vocabSubTab === 'homographs' ? '📑' : vocabSubTab === 'fixed-prepositions' ? '🧭' : '✨'}
              </span>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-500 dark:text-slate-400 block leading-tight">Module</span>
                <span className="text-xs font-black text-slate-900 dark:text-white truncate block">
                  {vocabSubTab === 'core' ? 'Core Vocabulary' : vocabSubTab === 'picture-vocab' ? 'Picture Vocabulary' : vocabSubTab === 'roots' ? 'Root Words (30 Roots)' : vocabSubTab === 'ows' ? 'One Word Substitution' : vocabSubTab === 'idioms' ? 'Idioms & Phrases' : vocabSubTab === 'homophones' ? 'Homophones' : vocabSubTab === 'homographs' ? 'Homographs' : vocabSubTab === 'fixed-prepositions' ? 'Fixed Prepositions' : 'SSC Special'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                haptics.selection();
                setShowMobileCategorySheet(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-black shrink-0 shadow-xs active:scale-95 transition-all"
            >
              <span>All 9 Modules</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Sub Navigation: Core Vocabulary vs Root Words vs OWS vs Idioms vs Homophones vs Homographs vs SSC Special */}
          <div className="relative flex items-center gap-1.5 sm:gap-2 border-b border-slate-200/80 dark:border-white/10 pb-2.5 sm:pb-3">
            {/* Scroll Left Button */}
            <button
              type="button"
              onClick={() => scrollVocabNav('left')}
              title="Scroll Tabs Left"
              aria-label="Scroll vocabulary tabs left"
              className="hidden sm:flex p-2 sm:p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 transition-all cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95 items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrollable Tabs Track */}
            <div
              ref={vocabNavScrollRef}
              className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
            >
              {/* 1. Core Vocabulary */}
              <button
                id="vocab-subtab-core"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('core');
                  setVocabTypeFilter('word');
                  setActiveLevel('level-1');
                  setActiveSet('set-01');
                  setOwsStatusFilter('all');
                  setActiveCardIndex(0);
                }}
                className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'core'
                    ? 'bg-amber-500 text-slate-950 shadow-xs font-black'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Core Vocabulary</span>
              </button>

              {/* 2. Picture Vocabulary */}
              <button
                id="vocab-subtab-picture-vocab"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('picture-vocab');
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'picture-vocab'
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xs font-black ring-1 ring-violet-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <ImageIcon className="w-4 h-4 text-violet-500 shrink-0" />
                <span>Picture Vocab</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'picture-vocab'
                    ? 'bg-white/20 text-white font-black'
                    : 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20'
                }`}>
                  1,018 Words
                </span>
              </button>

              {/* 2. Root Words */}
              <button
                id="vocab-subtab-roots"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('roots');
                  setVocabTypeFilter('root');
                  setActiveLevel('level-1');
                  setActiveSet('set-01');
                  setOwsStatusFilter('all');
                  setActiveCardIndex(0);
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'roots'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs font-black ring-1 ring-emerald-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <TreePine className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Root Words</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'roots'
                    ? 'bg-white/20 text-white font-black'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                }`}>
                  30 Roots
                </span>
              </button>

              {/* 3. One Word Substitution (OWS) */}
              <button
                id="vocab-subtab-ows"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('ows');
                  setVocabTypeFilter('ows');
                  setActiveLevel('level-1');
                  setActiveSet('set-01');
                  setOwsStatusFilter('all');
                  setActiveCardIndex(0);
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'ows'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs font-black ring-1 ring-blue-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <BookCheck className="w-4 h-4 text-blue-500 shrink-0" />
                <span>One Word Substitution</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'ows'
                    ? 'bg-white/20 text-white font-black'
                    : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                }`}>
                  1400+ Terms
                </span>
              </button>

              {/* 4. Idioms & Phrases */}
              <button
                id="vocab-subtab-idioms"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('idioms');
                  setVocabTypeFilter('idiom');
                  setIdiomSubMode('themes');
                  setIdiomStatusFilter('all');
                  setActiveCardIndex(0);
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'idioms'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs font-black ring-1 ring-rose-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Flame className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Idioms & Phrases</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'idioms'
                    ? 'bg-white/20 text-white font-black'
                    : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                }`}>
                  89 Themes
                </span>
              </button>

              {/* 5. Homophones */}
              <button
                id="vocab-subtab-homophones"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('homophones');
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'homophones'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-xs font-black ring-1 ring-emerald-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Volume2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Homophones</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'homophones'
                    ? 'bg-black/20 text-slate-950 font-black'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                }`}>
                  Top 400
                </span>
              </button>

              {/* 6. Homographs */}
              <button
                id="vocab-subtab-homographs"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('homographs');
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'homographs'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-xs font-black ring-1 ring-amber-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Layers className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Homographs</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'homographs'
                    ? 'bg-black/20 text-slate-950 font-black'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                }`}>
                  603 Groups
                </span>
              </button>

              {/* 7. Fixed Prepositions */}
              <button
                id="vocab-subtab-fixed-prepositions"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('fixed-prepositions');
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'fixed-prepositions'
                    ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 text-white shadow-xs font-black ring-1 ring-sky-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Compass className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Fixed Prepositions</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'fixed-prepositions'
                    ? 'bg-white/20 text-white font-black'
                    : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20'
                }`}>
                  295+ Rules (Part A & B)
                </span>
              </button>

              {/* 8. SSC Special */}
              <button
                id="vocab-subtab-ssc-special"
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  haptics.selection();
                  setVocabSubTab('ssc-special');
                }}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center whitespace-nowrap shrink-0 ${
                  vocabSubTab === 'ssc-special'
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-xs font-black ring-1 ring-pink-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
                <span>SSC Special</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  vocabSubTab === 'ssc-special'
                    ? 'bg-white/20 text-white'
                    : 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20'
                }`}>
                  7 Modules
                </span>
              </button>
            </div>

            {/* Scroll Right Button */}
            <button
              type="button"
              onClick={() => scrollVocabNav('right')}
              title="Scroll Tabs Right"
              aria-label="Scroll vocabulary tabs right"
              className="hidden sm:flex p-2 sm:p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 transition-all cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95 items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {vocabSubTab === 'picture-vocab' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <ImageIcon className="w-8 h-8 text-violet-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Picture Vocabulary Studio...</span>
              </div>
            }>
              <PictureVocabView />
            </Suspense>
          ) : vocabSubTab === 'fixed-prepositions' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <Compass className="w-8 h-8 text-sky-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Fixed Prepositions Mastery...</span>
              </div>
            }>
              <FixedPrepositionsView />
            </Suspense>
          ) : vocabSubTab === 'homophones' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <Volume2 className="w-8 h-8 text-emerald-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Homophones Mastery...</span>
              </div>
            }>
              <HomophonesView />
            </Suspense>
          ) : vocabSubTab === 'homographs' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <Layers className="w-8 h-8 text-amber-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Homographs Mastery...</span>
              </div>
            }>
              <HomographsView />
            </Suspense>
          ) : vocabSubTab === 'ssc-special' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <BookOpen className="w-8 h-8 text-amber-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading SSC Modules...</span>
              </div>
            }>
              <SscSpecialVocabView />
            </Suspense>
          ) : vocabSubTab === 'idioms' && idiomSubMode === 'themes' ? (
            <div className="space-y-4 animate-fade-in">
              {/* Idioms Curriculum Mode Toggle Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 sm:p-3.5 rounded-2xl bg-rose-500/10 dark:bg-rose-500/5 border border-rose-500/20 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center font-black text-sm shrink-0">
                    🔥
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                      Idioms & Phrases
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Explore 89 Theme Topics or practice standard Level Sets
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shrink-0 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setIdiomSubMode('themes');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer bg-rose-500 text-white font-black shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>89 Theme Topics</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/15 font-mono">89</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setIdiomSubMode('sets');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Level Sets Mode</span>
                  </button>
                </div>
              </div>

              <Suspense fallback={
                <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                  <Flame className="w-8 h-8 text-rose-500 animate-spin mb-3" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Idioms & Phrases...</span>
                </div>
              }>
                <ThemeBasedIdiomsView onBackToSets={() => setIdiomSubMode('sets')} />
              </Suspense>
            </div>
          ) : (
            <>
              {/* Back to 89 Theme Topics Banner if viewing idioms in sets mode */}
              {vocabSubTab === 'idioms' && idiomSubMode === 'sets' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 sm:p-3.5 rounded-2xl bg-rose-500/10 dark:bg-rose-500/5 border border-rose-500/20 shadow-xs animate-fade-in">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center font-black text-sm shrink-0">
                      🏛️
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                        Idioms & Phrases (Sets Mode)
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Study Level Sets or take Set-Wise CBT Exam Tests (Sentence Context, Direct Meaning &amp; Reverse Idiom).
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap shrink-0 self-start sm:self-auto">
                    <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setIdiomSetsViewMode('cards');
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          idiomSetsViewMode === 'cards'
                            ? 'bg-rose-500 text-white shadow-xs font-black'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Study Cards</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setIdiomSetsViewMode('exam');
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          idiomSetsViewMode === 'exam'
                            ? 'bg-indigo-600 text-white shadow-xs font-black'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                        }`}
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        <span>Set Exam Test</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setIdiomSetsViewMode('cards');
                        setIdiomSubMode('themes');
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-all cursor-pointer shadow-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>← Back to 89 Themes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Top Control Bar: Search + Category Pills (Hidden inside Exam Modes) */}
              {!(
                (vocabSubTab === 'idioms' && idiomSubMode === 'sets' && idiomSetsViewMode === 'exam') ||
                (vocabSubTab === 'ows' && owsViewMode === 'exam') ||
                (vocabSubTab === 'core' && coreViewMode === 'exam')
              ) && (
                <div className="flex flex-col md:flex-row md:items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
                  {/* Search Input */}
                  <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={vocabSearch}
                      onChange={e => {
                        setVocabSearch(e.target.value);
                        setActiveCardIndex(0);
                      }}
                      placeholder={
                        vocabSubTab === 'roots'
                          ? 'Search root words, prefixes, suffixes, meanings...'
                          : vocabSubTab === 'ows'
                          ? 'Search 1,200+ One Word Substitutions, meanings, Hindi...'
                          : vocabSubTab === 'idioms'
                          ? 'Search idioms & phrases, meanings, Hindi...'
                          : 'Search core words, hindi meanings...'
                      }
                      className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#161826] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-2xs"
                    />
                    {vocabSearch && (
                      <button
                        type="button"
                        onClick={() => setVocabSearch('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white text-xs p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {(vocabSubTab === 'ows' || (vocabSubTab === 'idioms' && idiomSubMode === 'sets')) && (() => {
                    const isOws = vocabSubTab === 'ows';
                    const counts = isOws ? owsFilterCounts : idiomFilterCounts;
                    const activeFilter = isOws ? owsStatusFilter : idiomStatusFilter;
                    const setFilter = isOws ? setOwsStatusFilter : setIdiomStatusFilter;
                    return (
                      <div
                        role="tablist"
                        aria-label={isOws ? 'Filter OWS status' : 'Filter idioms status'}
                        className="flex items-center gap-1.5 flex-wrap shrink-0"
                      >
                        {([
                          { id: 'all', label: 'All', count: counts.all },
                          { id: 'unmastered', label: 'To Learn', count: counts.unmastered },
                          { id: 'mastered', label: 'Mastered', count: counts.mastered },
                          { id: 'starred', label: 'Starred', count: counts.starred }
                        ] as const).map(tab => {
                          const selected = activeFilter === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => {
                                soundManager.playClick();
                                haptics.selection();
                                setFilter(tab.id);
                                setActiveCardIndex(0);
                                setIsCardFlipped(false);
                              }}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 border ${
                                selected
                                  ? isOws
                                    ? 'vocab-tab-selected wc-active-pill bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-xs font-black'
                                    : 'vocab-tab-selected wc-active-pill bg-gradient-to-r from-rose-500 to-pink-500 text-white border-rose-500 shadow-xs font-black'
                                  : isOws
                                    ? 'wc-inactive-pill bg-white dark:bg-[#1B1B1B] hover:bg-blue-50 dark:hover:bg-[#2E2E2E] text-slate-700 dark:text-[#D4D4D4] border-slate-200 dark:border-[#3F3F3F] hover:border-blue-300 dark:hover:border-[#FCEB3A]'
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
                    );
                  })()}
                </div>
              )}

              {/* OWS Set Navigation (10 High-Yield Sets) */}
              {vocabSubTab === 'ows' && (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-transparent border border-blue-500/20 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black text-lg shrink-0">
                        🎯
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                          <span>One Word Substitution (OWS)</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30">
                            1400+ Terms
                          </span>
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          13 Sets from SSC CGL, CHSL, MTS & CPO past year papers
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
                      <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setOwsViewMode('cards');
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            owsViewMode === 'cards'
                              ? 'bg-blue-600 text-white shadow-xs font-black'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Study Cards</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setOwsViewMode('exam');
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            owsViewMode === 'exam'
                              ? 'bg-indigo-600 text-white shadow-xs font-black'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>SSC Exam Test</span>
                        </button>
                      </div>

                      <span className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold shadow-2xs">
                        ✓ {DEFAULT_VOCAB_DATA.filter(w => w.type === 'ows' && masteredVocabIds.has(w.id)).length} Mastered
                      </span>
                    </div>
                  </div>

                  {/* Sets Selector */}
                  <div className="wc-pill-bar flex items-center gap-2 overflow-x-auto visible-pill-scrollbar-indigo pb-1.5 p-2 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-200 px-2 shrink-0 flex items-center gap-1.5">
                      <Layers className="wc-accent-icon w-3.5 h-3.5 text-blue-500" />
                      <span>Sets:</span>
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {HIGH_YIELD_LEVELS[0].sets
                        .map(s => ({
                          ...s,
                          countInSet: DEFAULT_VOCAB_DATA.filter(
                            w => w.type === 'ows' && w.level === 'level-1' && w.set === s.id
                          ).length
                        }))
                        .filter(s => s.countInSet > 0)
                        .map(s => {
                          const isSetSelected = activeSet === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                soundManager.playClick();
                                haptics.selection();
                                setActiveSet(s.id);
                                setActiveCardIndex(0);
                              }}
                              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                isSetSelected
                                  ? 'wc-active-pill bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs font-black ring-1 ring-blue-400/40'
                                  : 'wc-inactive-pill bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/15'
                              }`}
                            >
                              <span>{s.label}</span>
                              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                                isSetSelected
                                  ? 'wc-active-count bg-white/20 text-white font-bold'
                                  : 'wc-inactive-count bg-slate-200/80 dark:bg-white/15 text-slate-700 dark:text-slate-200 font-bold'
                              }`}>
                                {s.countInSet}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* Root Words Levels & Set Navigation */}
              {vocabSubTab === 'roots' && (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent border border-emerald-500/20 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-lg shrink-0">
                        🌳
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                          <span>Root Words</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                            3 Levels • 300+ Words
                          </span>
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Latin & Greek roots, prefixes, and suffixes to easily learn new words
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600 dark:text-slate-300 self-start sm:self-auto">
                      <span className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 text-emerald-600 dark:text-emerald-400 shadow-2xs">
                        ✓ {DEFAULT_VOCAB_DATA.filter(w => w.type === 'root' && masteredVocabIds.has(w.id)).length} Mastered
                      </span>
                    </div>
                  </div>

                  {/* 3 Thematic Levels Grid */}
                  <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-3">
                    {HIGH_YIELD_LEVELS.filter(l => l.id !== 'advanced').map(lvl => {
                      const isSelected = activeLevel === lvl.id;
                      const totalLevelRoots = DEFAULT_VOCAB_DATA.filter(
                        w => w.type === 'root' && w.level === lvl.id
                      ).length;
                      const levelBadgeLabel = lvl.id === 'level-1' ? 'Human Nature & Actions'
                         : lvl.id === 'level-2' ? 'Science, Time & Body'
                         : 'Power, Society & Beliefs';

                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            haptics.selection();
                            setActiveLevel(lvl.id);
                            setActiveSet('set-01');
                            setActiveCardIndex(0);
                          }}
                          className={`flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black shadow-md border-emerald-400 ring-2 ring-emerald-400/40'
                              : 'bg-white dark:bg-[#0E101B] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-2 min-w-0">
                            <span className={`px-2 py-0.5 rounded-lg text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider truncate ${
                              isSelected ? 'bg-white/20 text-white font-black' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20'
                            }`}>
                              {levelBadgeLabel}
                            </span>
                            <span className={`text-[10px] sm:text-[11px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap ${
                              isSelected ? 'bg-white/20 text-white font-black' : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200'
                            }`}>
                              {totalLevelRoots} roots
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-black tracking-tight leading-snug">
                            {lvl.label}
                          </h4>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Core Vocabulary Level & Sets Navigation */}
              {vocabSubTab === 'core' && (
                <div className="space-y-3 animate-fade-in">
                  {/* Core Vocabulary Banner + Mode Switcher */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border border-amber-500/20 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-black text-lg shrink-0">
                        📖
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                          <span>Core Vocabulary</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                            1,700 Words • 3 Levels
                          </span>
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Study Flashcards or take Set-Wise CBT Exam Tests (Definitions, Synonyms &amp; Antonyms) across all 3 levels
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
                      <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setCoreViewMode('cards');
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            coreViewMode === 'cards'
                              ? 'bg-amber-500 text-slate-950 shadow-xs font-black'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Study Cards</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setCoreViewMode('exam');
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            coreViewMode === 'exam'
                              ? 'bg-indigo-600 text-white shadow-xs font-black'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>Set Exam Test</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Levels Grid (Adaptable 2 or 3 Cards) */}
                  <div className="hidden sm:grid gap-2.5 sm:gap-3 grid-cols-2 md:grid-cols-3">
                    {HIGH_YIELD_LEVELS.filter(lvl =>
                      DEFAULT_VOCAB_DATA.some(w => w.type === 'word' && w.level === lvl.id)
                    ).map(lvl => {
                      const isSelected = activeLevel === lvl.id;
                      const totalLevelWords = DEFAULT_VOCAB_DATA.filter(
                        w => w.type === 'word' && w.level === lvl.id
                      ).length;

                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            haptics.selection();
                            setActiveLevel(lvl.id);
                            setActiveSet('set-01');
                            setActiveCardIndex(0);
                          }}
                          className={`flex flex-col justify-between p-3 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 font-black shadow-md border-amber-400 ring-2 ring-amber-400/40'
                              : 'bg-white dark:bg-[#0E101B] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-amber-500/40 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-2 min-w-0">
                            <span className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider truncate ${
                              isSelected ? 'bg-black/15 text-slate-950 font-black' : 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20'
                            }`}>
                              {lvl.badge}
                            </span>
                            <span className={`text-[10px] sm:text-[11px] font-mono font-bold px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap ${
                              isSelected ? 'bg-black/15 text-slate-950 font-black' : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200'
                            }`}>
                              {totalLevelWords} words
                            </span>
                          </div>
                          <div className="min-w-0">
                            <h4 className={`text-sm sm:text-base font-black tracking-tight leading-snug break-words ${
                              isSelected ? 'text-slate-950' : 'text-slate-900 dark:text-white'
                            }`}>
                              {lvl.label}
                            </h4>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Mobile High-End Segmented Level Switcher (Supports All Available Levels, Zero Truncation) */}
                  <div className="sm:hidden grid grid-cols-3 p-1 rounded-xl bg-slate-100 dark:bg-[#141624] border border-slate-200/80 dark:border-white/10 gap-1">
                    {HIGH_YIELD_LEVELS.filter(lvl =>
                      DEFAULT_VOCAB_DATA.some(w => w.type === 'word' && w.level === lvl.id)
                    ).map(lvl => {
                      const isSelected = activeLevel === lvl.id;
                      const totalLevelWords = DEFAULT_VOCAB_DATA.filter(
                        w => w.type === 'word' && w.level === lvl.id
                      ).length;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            haptics.selection();
                            setActiveLevel(lvl.id);
                            setActiveSet('set-01');
                            setActiveCardIndex(0);
                          }}
                          className={`py-2 px-1.5 rounded-lg text-xs font-bold transition-all text-center flex flex-col items-center justify-center gap-0.5 min-w-0 ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <span className="truncate text-[11px] font-bold">{lvl.label}</span>
                          <span className={`text-[9.5px] font-mono px-1.5 py-0.2 rounded-full shrink-0 ${
                            isSelected ? 'bg-black/15 text-slate-950 font-black' : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                          }`}>
                            {totalLevelWords}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Sets Selector */}
                  <div className="wc-pill-bar flex items-center gap-2 overflow-x-auto visible-pill-scrollbar pb-1.5 p-2 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
                    {/* Mobile Quick Set Button */}
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setShowMobileSetModal(true);
                      }}
                      className="sm:hidden px-2.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/30 text-xs font-black flex items-center gap-1 shrink-0 active:scale-95 transition-all"
                    >
                      <Layers className="w-3.5 h-3.5 text-amber-500" />
                      <span>{currentLevelConfig.sets.find(s => s.id === activeSet)?.label || 'Set 01'} ▾</span>
                    </button>

                    <span className="hidden sm:flex text-xs font-bold text-slate-600 dark:text-slate-200 px-2 shrink-0 items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-500" />
                      <span>Sets:</span>
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {currentLevelConfig.sets
                        .map(s => ({
                          ...s,
                          countInSet: DEFAULT_VOCAB_DATA.filter(
                            w => w.type === 'word' && w.level === activeLevel && w.set === s.id
                          ).length
                        }))
                        .filter(s => s.countInSet > 0)
                        .map(s => {
                          const isSetSelected = activeSet === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                soundManager.playClick();
                                haptics.selection();
                                setActiveSet(s.id);
                                setActiveCardIndex(0);
                              }}
                              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                isSetSelected
                                  ? 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-xs font-black'
                                  : 'bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/15'
                              }`}
                            >
                              <span>{s.label}</span>
                              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                                isSetSelected
                                  ? 'bg-white/20 dark:bg-black/20 text-white dark:text-slate-900 font-bold'
                                  : 'bg-slate-200/80 dark:bg-white/15 text-slate-700 dark:text-slate-200 font-bold'
                              }`}>
                                {s.countInSet}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* Idioms Level & Sets Navigation */}
              {vocabSubTab === 'idioms' && idiomSubMode === 'sets' && (
                <div className="space-y-3 animate-fade-in">
                  <div className="grid gap-2.5 sm:gap-3 grid-cols-2">
                    {HIGH_YIELD_LEVELS.filter(lvl =>
                      DEFAULT_VOCAB_DATA.some(w => w.type === 'idiom' && w.level === lvl.id)
                    ).map(lvl => {
                      const isSelected = activeLevel === lvl.id;
                      const totalLevelWords = DEFAULT_VOCAB_DATA.filter(
                        w => w.type === 'idiom' && w.level === lvl.id
                      ).length;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            haptics.selection();
                            setActiveLevel(lvl.id);
                            setActiveSet('set-01');
                            setActiveCardIndex(0);
                          }}
                          className={`flex flex-col justify-between p-3 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-rose-500 text-white font-black shadow-md border-rose-400 ring-2 ring-rose-400/40'
                              : 'bg-white dark:bg-[#0E101B] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-rose-500/40 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-2 min-w-0">
                            <span className={`px-1.5 sm:px-2 py-0.5 rounded-lg text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-wider truncate ${
                              isSelected ? 'bg-white/20 text-white font-black' : 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/20'
                            }`}>
                              {lvl.badge}
                            </span>
                            <span className={`text-[10px] sm:text-[11px] font-mono font-bold px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap ${
                              isSelected ? 'bg-white/20 text-white font-black' : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-200'
                            }`}>
                              {totalLevelWords} idioms
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-black tracking-tight leading-snug">
                            {lvl.label}
                          </h4>
                        </button>
                      );
                    })}
                  </div>

                  <div className="wc-pill-bar flex items-center gap-2 overflow-x-auto visible-pill-scrollbar pb-1.5 p-2 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-200 px-2 shrink-0 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-rose-500" />
                      <span>Sets:</span>
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {currentLevelConfig.sets
                        .map(s => ({
                          ...s,
                          countInSet: DEFAULT_VOCAB_DATA.filter(
                            w => w.type === 'idiom' && w.level === activeLevel && w.set === s.id
                          ).length
                        }))
                        .filter(s => s.countInSet > 0)
                        .map(s => {
                          const isSetSelected = activeSet === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                soundManager.playClick();
                                haptics.selection();
                                setActiveSet(s.id);
                                setActiveCardIndex(0);
                              }}
                              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                isSetSelected
                                  ? 'bg-rose-500 text-white shadow-xs font-black'
                                  : 'bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/15'
                              }`}
                            >
                              <span>{s.label}</span>
                              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                                isSetSelected
                                  ? 'bg-white/20 text-white font-bold'
                                  : 'bg-slate-200/80 dark:bg-white/15 text-slate-700 dark:text-slate-200 font-bold'
                              }`}>
                                {s.countInSet}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

          {vocabSubTab === 'idioms' && idiomSubMode === 'sets' && idiomSetsViewMode === 'exam' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <ClipboardCheck className="w-8 h-8 text-rose-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Set-Wise Idioms Exam...</span>
              </div>
            }>
              <IdiomsExamView
                setId={activeSet}
                setLabel={currentLevelConfig.sets.find(s => s.id === activeSet)?.label || activeSet}
                setIdioms={activeIdiomSetItems}
                allIdioms={allIdiomItems}
                onSelectSet={(targetSetId) => {
                  setActiveSet(targetSetId);
                  setActiveCardIndex(0);
                }}
                onBackToCards={() => setIdiomSetsViewMode('cards')}
              />
            </Suspense>
          ) : vocabSubTab === 'ows' && owsViewMode === 'exam' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <ClipboardCheck className="w-8 h-8 text-blue-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading SSC CGL OWS Exam...</span>
              </div>
            }>
              <OwsExamView
                setId={activeSet}
                setLabel={HIGH_YIELD_LEVELS[0].sets.find(s => s.id === activeSet)?.label || activeSet}
                setOws={activeOwsSetItems}
                allOws={allOwsItems}
                onSelectSet={(targetSetId) => {
                  setActiveSet(targetSetId);
                  setActiveCardIndex(0);
                }}
                onBackToCards={() => setOwsViewMode('cards')}
              />
            </Suspense>
          ) : vocabSubTab === 'core' && coreViewMode === 'exam' ? (
            <Suspense fallback={
              <div className="w-full h-72 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                <ClipboardCheck className="w-8 h-8 text-amber-500 animate-spin mb-3" />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Core Vocabulary CBT Exam...</span>
              </div>
            }>
              <CoreVocabExamView
                levelId={activeLevel}
                levelLabel={currentLevelConfig.label}
                setId={activeSet}
                setLabel={currentLevelConfig.sets.find(s => s.id === activeSet)?.label || activeSet}
                setWords={activeCoreSetWords}
                allCoreWords={allCoreWords}
                onSelectLevelAndSet={(targetLevelId, targetSetId) => {
                  setActiveLevel(targetLevelId);
                  setActiveSet(targetSetId);
                  setActiveCardIndex(0);
                }}
                onBackToCards={() => setCoreViewMode('cards')}
              />
            </Suspense>
          ) : (
            <>
              {/* Universal Horizontal Vocabulary Strip (One-Tap Navigation for All Categories with Mobile List Drawer Trigger) */}
              {filteredVocab.length > 0 && (
            <div className={`wc-pill-bar p-2 sm:p-2.5 rounded-2xl bg-white dark:bg-[#0E101B] ${
              vocabTypeFilter === 'root' ? 'border-emerald-500/30' : 'border-amber-500/30'
            } border dark:border-white/10 shadow-xs flex items-center gap-1.5 sm:gap-2`}>
              
              {/* Category Pill Indicator + Mobile Word List Drawer Trigger */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 px-1 sm:px-2 shrink-0 flex items-center gap-1">
                  <span className="text-sm">
                    {vocabTypeFilter === 'root' ? '🌳' : vocabTypeFilter === 'ows' ? '🎯' : vocabTypeFilter === 'idiom' ? '🏛️' : '📚'}
                  </span>
                  <span className="font-mono whitespace-nowrap text-[11px] sm:text-xs">
                    {activeCardIndex + 1}/{filteredVocab.length}
                  </span>
                </span>
                
                {/* Mobile Quick Word List Modal Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setShowWordListModal(true);
                  }}
                  title="Open Word List Modal"
                  className="sm:hidden px-2 py-1 rounded-lg bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/30 text-[11px] font-black flex items-center gap-1 shrink-0 active:scale-95 transition-all"
                >
                  <Grid className="w-3 h-3" />
                  <span>List</span>
                </button>
              </div>

              {/* Scroll Left Button (Desktop only, mobile swipes) */}
              <button
                type="button"
                onClick={() => scrollPills('left')}
                title="Scroll Left"
                aria-label="Scroll left in word list"
                className="wc-scroll-arrow hidden sm:flex p-1 sm:p-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95 items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Scrollable Pills Container with Visible Native Horizontal Scrollbar */}
              <div
                ref={pillsScrollRef}
                tabIndex={0}
                aria-label="Horizontal list of vocabulary words"
                className={`flex-1 flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 px-0.5 ${
                  vocabTypeFilter === 'root' ? 'visible-pill-scrollbar-emerald' : 'visible-pill-scrollbar'
                }`}
              >
                {filteredVocab.map((item, idx) => {
                  const isSelected = activeCardIndex === idx;
                  const isMastered = masteredVocabIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      id={`vocab-pill-${idx}`}
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setActiveCardIndex(idx);
                        setIsCardFlipped(false);
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? vocabTypeFilter === 'root'
                            ? 'bg-emerald-500 text-slate-950 font-black shadow-md ring-2 ring-emerald-400/40 scale-[1.02]'
                            : 'wc-active-pill bg-amber-500 text-slate-950 font-black shadow-md ring-2 ring-amber-400/40 scale-[1.02]'
                          : 'wc-inactive-pill bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/15 border border-slate-200/60 dark:border-white/5'
                      }`}
                    >
                      <span className="text-[11px] opacity-75">{idx + 1}.</span>
                      <span className="font-mono tracking-tight truncate max-w-[130px] sm:max-w-[180px]">{item.word}</span>
                      {item.rootFamily && (
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                          isSelected ? 'bg-black/20 text-slate-950 font-black' : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-bold'
                        }`}>
                          {item.rootFamily.derivatives.length}w
                        </span>
                      )}
                      {((item.type === 'ows' && starredOwsIds.has(item.id)) || (item.type === 'idiom' && starredIdiomIds.has(item.id))) && (
                        <Star className={`w-3 h-3 fill-amber-400 ${isSelected ? 'text-slate-950' : 'text-amber-400'} shrink-0`} />
                      )}
                      {isMastered && (
                        <CheckCircle2 className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-emerald-500'} shrink-0`} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Scroll Right Button (Desktop only, mobile swipes) */}
              <button
                type="button"
                onClick={() => scrollPills('right')}
                title="Scroll Right"
                aria-label="Scroll right in word list"
                className="wc-scroll-arrow hidden sm:flex p-1 sm:p-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0 border border-slate-200/80 dark:border-white/10 shadow-2xs hover:scale-105 active:scale-95 items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Flashcard Active Recall Spotlight */}
          {currentFlashcard ? (
            <div className="w-full relative group/card">
              {/* Ambient Multi-Spectrum Glow Aura for luxury floating depth */}
              <div
                className={`${
                  currentFlashcard.type === 'idiom' ? 'wc-idiom-aura' : 'wc-card-aura'
                } absolute -inset-1 sm:-inset-1.5 rounded-3xl sm:rounded-[32px] blur-xl opacity-35 dark:opacity-30 group-hover/card:opacity-55 transition-opacity duration-500 pointer-events-none ${
                  vocabTypeFilter === 'root'
                    ? 'bg-gradient-to-r from-emerald-500/25 via-teal-500/20 to-cyan-500/25'
                    : currentFlashcard.type === 'idiom'
                      ? 'bg-gradient-to-r from-rose-500/25 via-pink-500/18 to-fuchsia-500/20'
                      : 'bg-gradient-to-r from-orange-400/25 via-amber-400/15 to-orange-500/20'
                }`}
              />

              {/* Full-Width Interactive Word Flashcard with Native Mobile Swipe Gestures */}
              <div
                onTouchStart={handleCardTouchStart}
                onTouchEnd={handleCardTouchEnd}
                className={`${
                  currentFlashcard.type === 'idiom' ? 'wc-idiom-card' : 'wc-flashcard'
                } relative w-full flex flex-col justify-between p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl backdrop-blur-2xl ${
                  vocabTypeFilter === 'root'
                    ? 'bg-white/95 dark:bg-[#242424] border-emerald-500/40 dark:border-emerald-500/40 shadow-[0_20px_50px_rgba(16,185,129,0.12)] dark:shadow-none'
                    : currentFlashcard.type === 'idiom'
                      ? 'bg-gradient-to-br from-white via-[#FFF9FA] to-[#FFF0F3] dark:bg-none dark:bg-[#242424] border-rose-200/90 dark:border-[#4A4A4A] shadow-[0_20px_50px_-15px_rgba(225,29,72,0.14)] dark:shadow-none'
                      : 'bg-gradient-to-br from-white via-[#FFFDF9] to-[#FFF5EA] dark:bg-none dark:bg-[#242424] border-orange-200/85 dark:border-[#4A4A4A] shadow-[0_20px_50px_-15px_rgba(234,88,12,0.13)] dark:shadow-none'
                } border sm:border-2 min-h-[390px] sm:min-h-[480px] lg:min-h-[515px] select-none transition-all duration-300 overflow-hidden`}
              >
                {/* Subtle Corner Flare Radiants */}
                {currentFlashcard.type === 'idiom' ? (
                  <>
                    <div className="absolute top-0 left-0 w-96 h-96 bg-rose-500/[0.07] dark:bg-rose-500/[0.06] rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-500/[0.06] dark:bg-fuchsia-500/[0.05] rounded-full blur-3xl pointer-events-none" />
                  </>
                ) : (
                  <>
                    <div className="absolute top-0 right-0 w-80 h-80 bg-orange-400/[0.06] dark:bg-amber-400/[0.03] rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/[0.05] dark:bg-indigo-500/[0.03] rounded-full blur-3xl pointer-events-none" />
                  </>
                )}

                {/* 1. Top Card Meta Bar + Set Progress Line */}
                <div className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-divider border-rose-200/70 dark:border-rose-500/15' : 'wc-card-divider border-orange-100/90 dark:border-white/10'} relative z-10 space-y-3 border-b pb-3.5 sm:pb-4`}>
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                    {/* Left Badges: Card Index & High Frequency */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <span className={`${
                        currentFlashcard.type === 'idiom'
                          ? 'wc-idiom-meta bg-rose-50/95 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200 border-rose-200/90 dark:border-rose-400/25'
                          : vocabTypeFilter === 'root'
                            ? 'wc-meta-chip bg-emerald-50/90 dark:bg-white/[0.08] text-emerald-950 dark:text-slate-100 border-emerald-200/90 dark:border-white/15'
                            : 'wc-meta-chip bg-orange-50/90 dark:bg-white/[0.08] text-stone-800 dark:text-slate-100 border-orange-200/80 dark:border-white/15'
                      } px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-mono font-black tracking-wider border shadow-2xs flex items-center gap-1.5 shrink-0`}>
                        {currentFlashcard.type === 'idiom' ? (
                          <Quote className="wc-idiom-icon w-3.5 h-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                        ) : (
                          <Layers className={`wc-accent-icon w-3.5 h-3.5 shrink-0 ${vocabTypeFilter === 'root' ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#EA580C] dark:text-amber-400'}`} />
                        )}
                        <span>{vocabTypeFilter === 'root' ? 'ROOT' : currentFlashcard.type === 'idiom' ? 'IDIOM' : 'CARD'} {String(activeCardIndex + 1).padStart(2, '0')}/{String(filteredVocab.length).padStart(2, '0')}</span>
                      </span>

                      <span className={`${
                        currentFlashcard.type === 'idiom'
                          ? 'wc-idiom-freq text-rose-800 dark:text-pink-300 bg-pink-50/90 dark:bg-pink-500/12 border-pink-200/85 dark:border-pink-400/25'
                          : 'wc-freq-chip text-[#C2410C] dark:text-amber-300 bg-orange-50/90 dark:bg-amber-400/15 border-orange-200/80 dark:border-amber-400/30'
                      } text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border flex items-center gap-1 shadow-2xs shrink-0`}>
                        <Flame className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-icon text-rose-500 dark:text-pink-400' : 'wc-accent-icon text-[#EA580C] dark:text-amber-400'} w-3.5 h-3.5 shrink-0`} />
                        <span>{currentFlashcard.frequency}</span>
                      </span>
                    </div>

                    {/* Right Action: Star (OWS/Idiom) & Mastered Toggle */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      {(currentFlashcard.type === 'ows' || currentFlashcard.type === 'idiom') && (() => {
                        const isOwsCard = currentFlashcard.type === 'ows';
                        const isStarred = isOwsCard
                          ? starredOwsIds.has(currentFlashcard.id)
                          : starredIdiomIds.has(currentFlashcard.id);
                        const onToggleStar = isOwsCard ? toggleStarredOws : toggleStarredIdiom;
                        return (
                          <button
                            type="button"
                            onClick={() => onToggleStar(currentFlashcard.id)}
                            aria-pressed={isStarred}
                            aria-label={isStarred ? `Unstar ${currentFlashcard.word}` : `Star ${currentFlashcard.word}`}
                            title={isStarred ? 'Remove Star' : isOwsCard ? 'Star OWS Term' : 'Star Idiom'}
                            className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer active:scale-95 shrink-0 ${
                              isStarred
                                ? 'bg-amber-400/20 border-amber-400/60 text-amber-500 dark:text-amber-300'
                                : isOwsCard
                                  ? 'bg-white dark:bg-white/[0.08] border-orange-200/80 dark:border-white/15 text-stone-400 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-white/15 hover:text-amber-500 dark:hover:text-amber-300'
                                  : 'bg-white dark:bg-white/[0.06] border-rose-200/80 dark:border-rose-400/20 text-rose-400 dark:text-rose-300/70 hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:text-amber-500 dark:hover:text-amber-300'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                          </button>
                        );
                      })()}
                      <button
                        type="button"
                        onClick={() => toggleMastered(currentFlashcard.id)}
                        className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-xs shrink-0 ${
                          masteredVocabIds.has(currentFlashcard.id)
                            ? 'wc-mastered-btn bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-black shadow-emerald-500/25 ring-2 ring-emerald-500/25'
                            : currentFlashcard.type === 'idiom'
                              ? 'wc-unmastered-btn bg-white dark:bg-white/[0.06] text-stone-700 dark:text-rose-100 hover:bg-rose-50 dark:hover:bg-rose-500/15 border border-rose-200/80 dark:border-rose-400/20'
                              : 'wc-unmastered-btn bg-white dark:bg-white/[0.08] text-stone-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-white/15 border border-orange-200/80 dark:border-white/15'
                        }`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 ${masteredVocabIds.has(currentFlashcard.id) ? 'text-white' : currentFlashcard.type === 'idiom' ? 'text-rose-400 dark:text-rose-300/70' : 'text-stone-400 dark:text-slate-500'} shrink-0`} />
                        <span className="hidden xs:inline">{masteredVocabIds.has(currentFlashcard.id) ? 'Mastered' : 'Mark Mastered'}</span>
                        <span className="xs:hidden">{masteredVocabIds.has(currentFlashcard.id) ? 'Mastered' : 'Master?'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Thin Deck Progress Bar */}
                  <div className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-progress-track bg-rose-100/90 dark:bg-rose-500/10' : 'wc-progress-track bg-orange-100/80 dark:bg-white/[0.07]'} w-full h-1 rounded-full overflow-hidden`}>
                    <div
                      className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-progress-fill' : 'wc-progress-fill'} h-full rounded-full transition-all duration-300 ${
                        vocabTypeFilter === 'root'
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                          : currentFlashcard.type === 'idiom'
                            ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 dark:bg-none dark:bg-[#FCEB3A]'
                            : 'bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] dark:bg-none dark:bg-[#FCEB3A]'
                      }`}
                      style={{ width: `${Math.max(2, Math.round(((activeCardIndex + 1) / Math.max(1, filteredVocab.length)) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* 2. Central Word / Idiom Storyboard Layout */}
                {currentFlashcard.type === 'idiom' ? (
                  <div className={`relative z-10 py-4 sm:py-5 flex-1 ${
                    currentFlashcard.imageUrl
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center'
                      : 'space-y-5 flex flex-col justify-center'
                  }`}>
                    {/* Left Cinema Artwork Frame (Reversed from Word/OWS cards) */}
                    {currentFlashcard.imageUrl && (
                      <div className="lg:col-span-7 flex">
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            setZoomedVocabImage({
                              url: currentFlashcard.imageUrl!,
                              word: currentFlashcard.word,
                              hindi: currentFlashcard.hindi,
                              meaning: currentFlashcard.meaning
                            });
                          }}
                          aria-label={`Open full-size visual story for ${currentFlashcard.word}`}
                          className="wc-idiom-frame group/img relative w-full aspect-[16/9] min-h-[220px] sm:min-h-[290px] lg:min-h-[345px] rounded-[24px] overflow-hidden border-2 border-rose-200/80 dark:border-rose-400/25 ring-1 ring-rose-500/10 dark:ring-white/10 shadow-[0_20px_48px_-16px_rgba(190,18,60,0.22),0_4px_14px_-4px_rgba(15,23,42,0.08)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] hover:border-rose-400/90 dark:hover:border-rose-400/50 transition-all duration-300 cursor-zoom-in text-left bg-slate-950/5"
                        >
                          <img
                            src={currentFlashcard.imageUrl}
                            alt={`Visual story for idiom ${currentFlashcard.word}: ${currentFlashcard.meaning}`}
                            loading="eager"
                            decoding="async"
                            {...HIGH_FETCH_PRIORITY_ATTR}
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.035]"
                          />
                          {/* Subtle bottom gradient scrim so floating glass badges stay crisp on any scene */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
                          <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/20" />

                          {/* Floating Glass Corner Badges (No bulky bar below image) */}
                          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold uppercase tracking-wider text-rose-100 shadow-sm">
                              <Sparkles className="w-3 h-3 text-rose-300" />
                              Visual Story
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white group-hover/img:bg-rose-600/85 group-hover/img:border-rose-300/60 transition-colors shadow-sm">
                              <Maximize2 className="w-3 h-3" />
                              Zoom
                            </span>
                          </div>
                        </button>
                      </div>
                    )}

                    {/* Right Literary Expression Stack (No IDIOM/PHRASE badge, No IPA phonetic pill) */}
                    <div className={`${currentFlashcard.imageUrl ? 'lg:col-span-5' : 'max-w-4xl'} flex flex-col justify-center gap-4 sm:gap-5 min-w-0`}>
                      {/* Quoted Idiom Headline */}
                      <div className="space-y-3">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <span
                            aria-hidden="true"
                            className="wc-idiom-quote-mark font-serif text-5xl sm:text-6xl leading-[0.75] text-rose-500/45 dark:text-rose-400/50 select-none shrink-0 pt-1"
                          >
                            &ldquo;
                          </span>
                          <div className="space-y-2.5 min-w-0">
                            <h2 className={`wc-word-title font-black tracking-tight text-slate-950 dark:text-white leading-[1.08] break-words ${
                              currentFlashcard.imageUrl
                                ? 'text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[2.95rem]'
                                : 'text-3xl sm:text-5xl md:text-[3.4rem]'
                            }`}>
                              {currentFlashcard.word}
                            </h2>
                            <button
                              type="button"
                              onClick={() => speakWord(currentFlashcard.word)}
                              title="Listen to idiom pronunciation"
                              aria-label={`Pronounce ${currentFlashcard.word}`}
                              className="wc-idiom-listen inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 border border-rose-200/90 dark:border-rose-400/30 text-xs font-bold text-rose-700 dark:text-rose-200 transition-all cursor-pointer active:scale-95 group/audio shadow-2xs"
                            >
                              <Volume2 className="w-3.5 h-3.5 group-hover/audio:scale-110 transition-transform" />
                              <span>Listen</span>
                            </button>
                          </div>
                        </div>

                        {/* Mobile-Only Gesture Guidance Ribbon */}
                        <div className="sm:hidden flex items-center justify-between text-[11px] text-stone-600 dark:text-rose-200/75 py-1.5 px-3 rounded-xl bg-rose-50/75 dark:bg-rose-500/[0.08] border border-rose-200/75 dark:border-rose-400/15">
                          <span className="flex items-center gap-1 font-semibold">
                            <ChevronLeft className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                            <span>Swipe to Navigate</span>
                            <ChevronRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                          </span>
                          <span className="flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>Tap to Reveal</span>
                          </span>
                        </div>
                      </div>

                      {/* Minimalist Literary Hindi Callout (Clean left-rule, distinct from Word box) */}
                      <div className="wc-idiom-hindi pl-4 border-l-[3px] border-rose-500 dark:border-rose-400 py-0.5 space-y-0.5">
                        <span className="wc-idiom-eyebrow inline-flex items-center gap-1 text-[10px] font-mono font-black uppercase tracking-widest text-rose-600 dark:text-rose-300">
                          <Languages className="w-3 h-3" />
                          हिंदी भावार्थ
                        </span>
                        <h3 className="wc-hindi-text text-lg sm:text-xl lg:text-[1.35rem] font-bold font-sans text-slate-900 dark:text-rose-50 leading-relaxed break-words">
                          {currentFlashcard.hindi}
                        </h3>
                      </div>

                      {/* Open Editorial Figurative Meaning Block */}
                      <div className="wc-idiom-divider-top pt-3.5 border-t border-rose-200/70 dark:border-rose-500/15 space-y-3">
                        <div className="space-y-1.5">
                          <span className="wc-idiom-eyebrow text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-rose-600 dark:text-rose-300 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            Figurative Meaning
                          </span>
                          <p className={`wc-meaning-text font-semibold text-slate-900 dark:text-slate-100 leading-relaxed break-words ${
                            currentFlashcard.imageUrl
                              ? 'text-base sm:text-lg lg:text-[1.18rem]'
                              : 'text-lg sm:text-2xl'
                          }`}>
                            {currentFlashcard.meaning}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              soundManager.playClick();
                              setIsCardFlipped(prev => !prev);
                            }}
                            className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-95 ${
                              isCardFlipped
                                ? 'wc-idiom-ghost-btn bg-rose-50 dark:bg-rose-500/15 hover:bg-rose-100 dark:hover:bg-rose-500/25 text-rose-800 dark:text-rose-100 border border-rose-200/90 dark:border-rose-400/30 shadow-2xs'
                                : 'wc-idiom-primary-btn bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-[0_8px_20px_rgba(225,29,72,0.3)]'
                            }`}
                          >
                            {isCardFlipped ? (
                              <>
                                <EyeOff className="w-4 h-4" />
                                <span>Hide Story Details</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4" />
                                <span>Reveal Origin &amp; Usage</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                <div className={`relative z-10 py-3 sm:py-4 flex-1 ${
                  currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-x-6 lg:gap-y-4 items-stretch'
                    : 'space-y-3 sm:space-y-4 flex flex-col justify-center'
                }`}>
                  
                  {/* Word Header Block */}
                  <div className={
                    currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                      ? 'space-y-3 lg:col-span-5 lg:col-start-1 lg:row-start-1 flex flex-col justify-center'
                      : 'space-y-3'
                  }>
                    {/* Row 1: Word + Part of Speech + Audio Speaker + Phonetic Badge */}
                    <div className={`flex flex-wrap items-center gap-2.5 ${currentFlashcard.imageUrl && currentFlashcard.type !== 'root' ? 'lg:flex-col lg:items-start lg:gap-3' : 'sm:gap-3.5'}`}>
                      <h2 className={`wc-word-title font-black text-[#0F172A] dark:text-white tracking-tight leading-none drop-shadow-2xs ${
                        currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                          ? 'text-4xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem]'
                          : 'text-3xl sm:text-5xl md:text-6xl'
                      }`}>
                        {currentFlashcard.word}
                      </h2>

                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        <span className={`wc-pos-badge px-2.5 sm:px-3 py-1 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider border font-mono shadow-2xs backdrop-blur-xs ${getPosBadgeColor(currentFlashcard.partOfSpeech)}`}>
                          {currentFlashcard.partOfSpeech}
                        </span>

                        <button
                          type="button"
                          onClick={() => speakWord(currentFlashcard.word)}
                          title="Pronounce word"
                          aria-label={`Pronounce ${currentFlashcard.word}`}
                          className="wc-primary-btn p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-[#F97316] to-[#C2410C] hover:from-[#FB923C] hover:to-[#EA580C] active:scale-95 text-white shadow-sm shadow-orange-500/25 dark:bg-none dark:bg-[#1B1B1B] dark:hover:bg-[#2E2E2E] dark:text-[#FCEB3A] dark:border dark:border-[#4A4A4A] dark:hover:border-[#FCEB3A] dark:shadow-none transition-all cursor-pointer group/audio"
                        >
                          <Volume2 className="w-4 h-4 group-hover/audio:scale-110 transition-transform" />
                        </button>

                        {currentFlashcard.phonetic && (
                          <span className="wc-phonetic-chip px-3 sm:px-3.5 py-1 rounded-xl text-xs sm:text-sm font-mono font-bold bg-[#F8FAFC] dark:bg-white/[0.07] text-[#334155] dark:text-amber-200/90 border border-[#E5E7EB] dark:border-white/10 shadow-2xs">
                            {currentFlashcard.phonetic}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Mobile-Only Gesture Guidance Ribbon */}
                    <div className="sm:hidden flex items-center justify-between text-[11px] text-stone-600 dark:text-slate-400 py-1.5 px-3 rounded-xl bg-orange-50/70 dark:bg-white/[0.04] border border-orange-200/70 dark:border-white/[0.06]">
                      <span className="flex items-center gap-1 font-semibold text-stone-700 dark:text-slate-300">
                        <ChevronLeft className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                        <span>Swipe to Navigate</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                      </span>
                      <span className="flex items-center gap-1 font-bold text-[#C2410C] dark:text-amber-400">
                        <Sparkles className="w-3 h-3 text-[#EA580C] shrink-0" />
                        <span>Tap Card to Flip</span>
                      </span>
                    </div>

                    {/* Row 2: Unified High-Contrast Hindi Meaning Ribbon */}
                    <div className={`wc-hindi-ribbon relative overflow-hidden p-3 sm:p-3.5 pl-4 sm:pl-5 rounded-2xl ${
                      vocabTypeFilter === 'root'
                        ? 'bg-gradient-to-r from-emerald-50 via-white to-white dark:bg-none dark:bg-emerald-500/[0.10] border-emerald-500/35'
                        : 'bg-gradient-to-r from-[#FFF7ED] via-[#FFFBF6] to-white dark:bg-none dark:bg-amber-500/[0.09] border-orange-200/85 dark:border-amber-400/25'
                    } border shadow-[0_2px_10px_-4px_rgba(234,88,12,0.08)] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5 transition-colors`}>
                      <div className={`wc-accent-bar absolute inset-y-0 left-0 w-1.5 ${
                        vocabTypeFilter === 'root'
                          ? 'bg-gradient-to-b from-emerald-500 to-teal-600'
                          : 'bg-gradient-to-b from-[#F97316] to-[#C2410C] dark:bg-none dark:bg-[#FCEB3A]'
                      }`} />
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider ${
                          vocabTypeFilter === 'root'
                            ? 'bg-emerald-600 text-white shadow-xs shadow-emerald-600/20'
                            : 'wc-primary-btn bg-gradient-to-r from-[#F97316] to-[#C2410C] dark:bg-none dark:bg-[#FCEB3A] text-white dark:text-[#141414] shadow-xs shadow-orange-500/20 dark:shadow-none'
                        } flex items-center gap-1.5`}>
                          <Languages className="w-3.5 h-3.5" />
                          <span>हिंदी अर्थ</span>
                        </span>
                      </div>
                      <h3 className="wc-hindi-text text-base sm:text-xl font-bold font-sans text-slate-900 dark:text-slate-50 tracking-normal break-words leading-relaxed">
                        {currentFlashcard.hindi}
                      </h3>
                    </div>
                  </div>

                  {/* Large Museum-Grade Visual Memory Gallery Frame (when imageUrl exists) */}
                  {currentFlashcard.imageUrl && currentFlashcard.type !== 'root' && (
                    <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 flex">
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setZoomedVocabImage({
                            url: currentFlashcard.imageUrl!,
                            word: currentFlashcard.word,
                            hindi: currentFlashcard.hindi,
                            meaning: currentFlashcard.meaning
                          });
                        }}
                        aria-label={`Open full-size visual mnemonic for ${currentFlashcard.word}`}
                        className="wc-gallery-mat group/img w-full h-full rounded-[26px] p-2 sm:p-2.5 bg-gradient-to-br from-white via-[#F9FAFB] to-[#F1F5F9] dark:from-[#1B1B1B] dark:via-[#1B1B1B] dark:to-[#1B1B1B] border border-[#E2E8F0] dark:border-[#4A4A4A] ring-1 ring-black/[0.03] dark:ring-transparent shadow-[0_18px_42px_-16px_rgba(15,23,42,0.18),0_4px_12px_-4px_rgba(15,23,42,0.06)] dark:shadow-none hover:border-orange-300/90 dark:hover:border-[#FCEB3A] hover:shadow-[0_24px_52px_-14px_rgba(234,88,12,0.20)] transition-all duration-300 flex flex-col justify-between gap-2.5 cursor-zoom-in text-left"
                      >
                        <div className="wc-gallery-img-wrap relative w-full flex-1 aspect-[16/9] min-h-[210px] sm:min-h-[280px] lg:min-h-[325px] rounded-[18px] overflow-hidden ring-1 ring-black/10 dark:ring-white/10 bg-slate-900/5">
                          <img
                            src={currentFlashcard.imageUrl}
                            alt={`Visual memory aid for ${currentFlashcard.word}: ${currentFlashcard.meaning}`}
                            loading="eager"
                            decoding="async"
                            {...HIGH_FETCH_PRIORITY_ATTR}
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/25 dark:ring-white/10" />
                        </div>

                        <div className="px-2 pt-0.5 pb-0.5 flex items-center justify-between gap-2 w-full">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="wc-freq-chip inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF7ED] dark:bg-amber-500/15 border border-[#FED7AA] dark:border-amber-400/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[#C2410C] dark:text-amber-300 shrink-0">
                              <Sparkles className="wc-accent-icon w-3 h-3" />
                              Visual Memory
                            </span>
                            <span className="wc-muted-text hidden sm:inline text-[11px] font-medium text-[#64748B] dark:text-slate-400 truncate">
                              Click artwork to enlarge
                            </span>
                          </div>
                          <span className="wc-zoom-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.08] border border-[#E2E8F0] dark:border-white/15 text-[11px] font-bold text-[#0F172A] dark:text-white shadow-2xs group-hover/img:bg-[#FFF7ED] group-hover/img:border-orange-300 group-hover/img:text-[#C2410C] dark:group-hover/img:bg-amber-500/20 dark:group-hover/img:text-amber-200 transition-colors shrink-0">
                            <Maximize2 className="w-3 h-3" />
                            Zoom
                          </span>
                        </div>
                      </button>
                    </div>
                  )}

                  {/* 3. Exam Definition & Synonyms Panel */}
                  <div className={
                    currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                      ? 'contents'
                      : `p-3.5 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl ${
                          vocabTypeFilter === 'root'
                            ? 'bg-white/95 dark:bg-[#1B1B1B] border-emerald-500/35 dark:border-emerald-500/35 shadow-emerald-500/5 dark:shadow-none'
                            : 'bg-white/95 dark:bg-[#1B1B1B] border-orange-200/80 dark:border-[#3F3F3F] shadow-[0_6px_22px_-8px_rgba(234,88,12,0.08)] dark:shadow-none'
                        } border sm:border-2 space-y-3.5 sm:space-y-4`
                  }>
                    <div className={
                      currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                        ? 'wc-def-panel lg:col-span-5 lg:col-start-1 lg:row-start-2 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1B1B1B] border border-[#E5E7EB] dark:border-[#3F3F3F] shadow-[0_6px_22px_-8px_rgba(15,23,42,0.07)] dark:shadow-none flex flex-col justify-between gap-3.5'
                        : 'space-y-3.5 sm:space-y-4'
                    }>
                    {/* Unified Horizontal Header Bar: Section Title + Flip/Hide Action */}
                    <div className="wc-card-divider flex items-center justify-between gap-2 pb-2.5 border-b border-orange-100/90 dark:border-white/10 w-full min-w-0">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl ${
                        currentFlashcard.type === 'root'
                          ? 'bg-emerald-50 dark:bg-emerald-400/20 border-emerald-200/80 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-200'
                          : 'wc-freq-chip bg-orange-50 dark:bg-amber-400/20 border-orange-200/80 dark:border-amber-500/30 text-[#C2410C] dark:text-amber-200'
                      } border text-xs font-bold font-sans shadow-2xs shrink-0`}>
                        {currentFlashcard.type === 'root' ? (
                          <TreePine className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-300 shrink-0" />
                        ) : (
                          <BookOpen className="wc-accent-icon w-3.5 h-3.5 text-[#EA580C] dark:text-amber-300 shrink-0" />
                        )}
                        <span>
                          {currentFlashcard.type === 'ows'
                            ? 'OWS Definition'
                            : currentFlashcard.type === 'root'
                              ? 'Root Family'
                              : 'Exam Meaning'}
                        </span>
                      </div>
                      
                      {/* High-Contrast Interactive Toggle Button - Guaranteed Fit */}
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setIsCardFlipped(prev => !prev);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-[1.03] active:scale-95 shrink-0 ${
                          isCardFlipped
                            ? 'bg-orange-50 dark:bg-white/10 hover:bg-orange-100/80 dark:hover:bg-white/15 text-[#C2410C] dark:text-slate-100 border border-orange-200/80 dark:border-white/15 shadow-2xs'
                            : currentFlashcard.type === 'root'
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-[0_6px_16px_rgba(16,185,129,0.28)]'
                              : 'wc-primary-btn bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] hover:from-[#FB923C] hover:to-[#EA580C] text-white shadow-[0_6px_18px_rgba(234,88,12,0.28)]'
                        }`}
                      >
                        {isCardFlipped ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>{currentFlashcard.type === 'root' ? 'Hide Tree' : 'Hide Details'}</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5 text-white" />
                            <span>{currentFlashcard.type === 'root' ? 'Explore Tree' : 'Flip to Reveal'}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Content Section: Root Word Bespoke Etymology Card vs Standard Meaning */}
                    {currentFlashcard.type === 'root' ? (
                      <div className="p-3.5 sm:p-5 rounded-2xl bg-white dark:bg-[#0E101B]/90 border border-emerald-500/30 dark:border-white/10 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap pb-1 border-b border-slate-100 dark:border-white/10">
                          <div className="flex items-center gap-1.5 text-[10.5px] sm:text-xs font-mono font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>Root Concept & Linguistic Foundation</span>
                          </div>
                          {currentFlashcard.rootFamily?.origin && (
                            <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 shadow-2xs">
                              {currentFlashcard.rootFamily.origin} Origin
                            </span>
                          )}
                        </div>

                        {/* Core Stem Meaning Headline */}
                        {currentFlashcard.rootFamily?.coreMeaning && (
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-[10px] font-mono font-black text-emerald-900 dark:text-emerald-200 uppercase tracking-wider shrink-0">
                              Core Stem
                            </span>
                            <span className="text-base sm:text-xl md:text-2xl font-black text-slate-950 dark:text-white font-sans tracking-tight">
                              {currentFlashcard.rootFamily.coreMeaning}
                            </span>
                          </div>
                        )}

                        {/* Etymology & Exam Significance Quote Callout */}
                        <div className="p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border-l-4 border-emerald-500">
                          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                            {currentFlashcard.meaning}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5 flex-1 min-w-0">
                        {!isCardFlipped && (
                          <span className="wc-eyebrow text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#C2410C] dark:text-amber-300 block">
                            Primary Exam Meaning
                          </span>
                        )}
                        <p className={`wc-meaning-text font-extrabold text-[#0F172A] dark:text-white leading-snug tracking-tight break-words ${
                          currentFlashcard.imageUrl
                            ? 'text-lg sm:text-xl lg:text-[1.45rem]'
                            : 'text-lg sm:text-2xl md:text-3xl'
                        }`}>
                          {currentFlashcard.meaning}
                        </p>
                      </div>
                    )}

                    {/* Root Word Quick Badges (Origin, Core Stem & Counter Root) */}
                    {currentFlashcard.type === 'root' && currentFlashcard.rootFamily && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
                        <div className="p-2.5 sm:p-3 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/25 flex items-center gap-2.5 shadow-2xs hover:border-indigo-500/40 transition-colors">
                          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                            <Globe2 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-bold block">
                              Language Origin
                            </span>
                            <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate block">
                              {currentFlashcard.rootFamily.origin || 'Classical'} Language
                            </span>
                          </div>
                        </div>

                        <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 flex items-center gap-2.5 shadow-2xs hover:border-emerald-500/40 transition-colors">
                          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                            <TreePine className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block">
                              Root Stem Meaning
                            </span>
                            <span className="text-xs sm:text-sm font-black text-emerald-950 dark:text-emerald-200 truncate block">
                              {currentFlashcard.rootFamily.coreMeaning}
                            </span>
                          </div>
                        </div>

                        {currentFlashcard.rootFamily.counterRoot ? (
                          <div className="p-2.5 sm:p-3 rounded-2xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/25 flex items-center gap-2.5 shadow-2xs hover:border-rose-500/40 transition-colors">
                            <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                              <ArrowLeftRight className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400 font-bold block">
                                Antonym Stem
                              </span>
                              <span className="text-xs sm:text-sm font-black text-rose-950 dark:text-rose-200 truncate block">
                                {currentFlashcard.rootFamily.counterRoot.root} ({currentFlashcard.rootFamily.counterRoot.meaning})
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-2.5 sm:p-3 rounded-2xl bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 flex items-center gap-2.5 shadow-2xs hover:border-amber-500/40 transition-colors">
                            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                              <Zap className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
                                Vocabulary Power
                              </span>
                              <span className="text-xs sm:text-sm font-black text-amber-950 dark:text-amber-200 truncate block">
                                {currentFlashcard.rootFamily.derivatives.length} Derived Exam Words
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    </div>
                    </div>
                  </div>
                )}

                {/* Shared Full-Width Active Recall / Flipped Details Section */}
                <div className={`relative z-10 ${
                  currentFlashcard.type === 'idiom'
                    ? isCardFlipped
                      ? 'wc-idiom-flipped-panel mb-4 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/90 dark:bg-[#16101B] border border-rose-200/85 dark:border-rose-500/20 shadow-[0_8px_28px_-10px_rgba(190,18,60,0.12)] dark:shadow-none'
                      : 'mb-4'
                    : currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                      ? isCardFlipped
                        ? 'mb-4 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1B1B1B] border border-[#E5E7EB] dark:border-[#3F3F3F] shadow-[0_6px_22px_-8px_rgba(15,23,42,0.07)] dark:shadow-none'
                        : 'mb-4'
                      : isCardFlipped
                        ? 'mb-4 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#1B1B1B] border border-slate-200/80 dark:border-[#3F3F3F] shadow-xs dark:shadow-none'
                        : 'mb-3'
                }`}>
                    {isCardFlipped ? (
                      <div className={`space-y-4 animate-fade-in text-sm sm:text-base ${
                        currentFlashcard.imageUrl && currentFlashcard.type !== 'root'
                          ? ''
                          : 'pt-3 sm:pt-4 border-t border-slate-200/80 dark:border-white/10'
                      }`}>
                        {/* 🌳 Interactive Word Family Tree (एक रूट, अनेक शब्द Matrix) */}
                        {currentFlashcard.rootFamily && (
                          <div className="p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-emerald-500/[0.05] dark:bg-emerald-950/20 border border-emerald-500/30 sm:border-2 shadow-xs space-y-3 sm:space-y-4">
                            {/* Family Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 sm:pb-3 border-b border-emerald-500/20">
                              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-base sm:text-lg shadow-xs shrink-0">
                                  🌳
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="text-sm sm:text-lg font-black text-slate-950 dark:text-white leading-tight">
                                      Word Family Tree <span className="text-emerald-700 dark:text-emerald-400 font-sans font-bold text-xs sm:text-base">(एक Root, अनेक शब्द)</span>
                                    </h4>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-black bg-emerald-500 text-slate-950 shadow-xs shrink-0">
                                      {currentFlashcard.rootFamily.derivatives.length} Exam Words
                                    </span>
                                  </div>
                                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium leading-normal mt-0.5">
                                    Iss root stem se bane sabhi exam words aur unka breakdown
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Interactive Derivative Cards Grid */}
                            <div className={`grid gap-2.5 sm:gap-3.5 pt-1 ${vocabTypeFilter === 'root' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
                              {currentFlashcard.rootFamily.derivatives.map((deriv, dIdx) => (
                                <div
                                  key={deriv.word}
                                  className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white dark:bg-[#0E101B] border border-emerald-500/25 dark:border-white/10 hover:border-emerald-500/60 dark:hover:border-emerald-500/50 shadow-2xs hover:shadow-md transition-all space-y-2 group"
                                >
                                  {/* Top Row: Word Name + Speaker Button + Grammar Tag + Exam Tag */}
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-[11px] sm:text-xs font-mono font-black flex items-center justify-center shrink-0">
                                        {dIdx + 1}
                                      </span>
                                      <h5 className="text-base sm:text-lg font-black text-slate-950 dark:text-white tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
                                        {deriv.word}
                                      </h5>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          soundManager.playClick();
                                          speakWord(deriv.word);
                                        }}
                                        title={`Pronounce ${deriv.word}`}
                                        className="p-1 sm:p-1.5 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-emerald-500/20 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all cursor-pointer shrink-0"
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-1 shrink-0 ml-auto">
                                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-black uppercase bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                                        {deriv.partOfSpeech}
                                      </span>
                                      {deriv.examTag && (
                                        <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap">
                                          {deriv.examTag}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Morphology Formula Breakdown */}
                                  <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-200 text-xs font-mono font-bold border border-emerald-500/20 flex-wrap">
                                    <span className="px-1.5 py-0.2 rounded-md bg-emerald-500/20 text-[9.5px] text-emerald-800 dark:text-emerald-300 font-mono uppercase tracking-wider font-black shrink-0">
                                      FORMULA
                                    </span>
                                    <span className="break-words leading-relaxed text-[11px] sm:text-xs">{deriv.breakdown}</span>
                                  </div>

                                  {/* Hindi Translation */}
                                  <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-black uppercase bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30 shrink-0">
                                      हिंदी अर्थ
                                    </span>
                                    <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white break-words">
                                      {deriv.hindi}
                                    </span>
                                  </div>

                                  {/* Meaning */}
                                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium break-words">
                                    {deriv.meaning}
                                  </p>

                                  {/* Real Exam Example Sentence */}
                                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border-l-4 border-emerald-500 text-xs sm:text-sm text-slate-800 dark:text-slate-200 italic leading-relaxed break-words">
                                    "{deriv.example}"
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Balanced 2-Column Synonyms & Antonyms Matrix */}
                        <div className={`grid grid-cols-1 gap-3 ${currentFlashcard.antonyms.length > 0 ? 'lg:grid-cols-2' : ''}`}>
                          {/* Elevated Synonyms Card */}
                          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-emerald-50/75 via-white to-white dark:bg-none dark:bg-emerald-950/20 border border-emerald-200/85 dark:border-emerald-500/25 shadow-[0_2px_10px_-4px_rgba(16,185,129,0.09)] flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-200/60 dark:border-emerald-500/15">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                                </span>
                                <span className="font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider text-emerald-900 dark:text-emerald-300 truncate">
                                  Synonyms
                                </span>
                              </div>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-black bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/30 shrink-0">
                                {currentFlashcard.synonyms.length} Matches
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {currentFlashcard.synonyms.map(syn => (
                                <span
                                  key={syn}
                                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-emerald-500/15 text-slate-900 dark:text-emerald-100 font-bold text-xs sm:text-sm border border-emerald-200/90 dark:border-emerald-500/30 hover:border-emerald-400 hover:-translate-y-0.5 transition-all shadow-[0_1px_3px_rgba(16,185,129,0.08)] inline-flex items-center"
                                >
                                  {syn}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Elevated Antonyms Card */}
                          {currentFlashcard.antonyms.length > 0 && (
                            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-rose-50/75 via-white to-white dark:bg-none dark:bg-rose-950/20 border border-rose-200/85 dark:border-rose-500/25 shadow-[0_2px_10px_-4px_rgba(244,63,94,0.09)] flex flex-col gap-3">
                              <div className="flex items-center justify-between gap-2 pb-2 border-b border-rose-200/60 dark:border-rose-500/15">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-6 h-6 rounded-lg bg-rose-100 dark:bg-rose-500/25 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                                    <XCircle className="w-3.5 h-3.5" />
                                  </span>
                                  <span className="font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider text-rose-900 dark:text-rose-300 truncate">
                                    Antonyms
                                  </span>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-black bg-rose-100/90 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300 border border-rose-200/80 dark:border-rose-500/30 shrink-0">
                                  {currentFlashcard.antonyms.length} Opposites
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                {currentFlashcard.antonyms.map(ant => (
                                  <span
                                    key={ant}
                                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-rose-500/15 text-slate-900 dark:text-rose-100 font-bold text-xs sm:text-sm border border-rose-200/90 dark:border-rose-500/30 hover:border-rose-400 hover:-translate-y-0.5 transition-all shadow-[0_1px_3px_rgba(244,63,94,0.08)] inline-flex items-center"
                                  >
                                    {ant}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Collocation & Word Family */}
                        {currentFlashcard.type !== 'root' && (currentFlashcard.collocation || currentFlashcard.derivatives) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                            {currentFlashcard.collocation && (
                              <div className="px-3.5 py-2.5 rounded-xl bg-sky-50/75 dark:bg-blue-500/12 border border-sky-200/80 dark:border-blue-500/25 text-sky-950 dark:text-blue-200 flex items-start gap-2">
                                <BookMarked className="w-4 h-4 text-sky-600 dark:text-blue-300 shrink-0 mt-0.5" />
                                <span><strong className="font-bold">Collocation / Prep:</strong> {currentFlashcard.collocation}</span>
                              </div>
                            )}
                            {currentFlashcard.derivatives && (
                              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/75 dark:bg-emerald-500/12 border border-emerald-200/80 dark:border-emerald-500/25 text-emerald-950 dark:text-emerald-200 flex items-start gap-2">
                                <TreePine className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0 mt-0.5" />
                                <span><strong className="font-bold">Word Family:</strong> {currentFlashcard.derivatives}</span>
                              </div>
                            )}
                          </div>
                        )}
                        {currentFlashcard.type === 'root' && currentFlashcard.collocation && (
                          <div className="px-3.5 py-2.5 rounded-xl bg-sky-50/75 dark:bg-blue-500/12 border border-sky-200/80 dark:border-blue-500/25 text-sky-950 dark:text-blue-200 text-xs sm:text-sm flex items-start gap-2">
                            <BookMarked className="w-4 h-4 text-sky-600 dark:text-blue-300 shrink-0 mt-0.5" />
                            <span><strong className="font-bold">Root Collocations:</strong> {currentFlashcard.collocation}</span>
                          </div>
                        )}

                        {/* Balanced 2-Column Exam Example & Memory Trick */}
                        <div className={`grid grid-cols-1 gap-3 ${currentFlashcard.mnemonic ? 'lg:grid-cols-2' : ''}`}>
                          {/* Editorial Usage Example Card */}
                          <div className="relative overflow-hidden p-4 pl-5 rounded-2xl bg-gradient-to-br from-[#FFF7ED] via-[#FFFBF6] to-white dark:bg-none dark:bg-amber-500/[0.06] border border-orange-200/85 dark:border-amber-500/25 shadow-[0_2px_10px_-4px_rgba(234,88,12,0.08)] flex flex-col gap-2.5 h-full">
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#F97316] to-[#C2410C]" />
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#C2410C] dark:text-amber-400 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#F97316] to-[#C2410C] text-white flex items-center justify-center shrink-0 shadow-xs shadow-orange-500/20">
                                  <Quote className="w-3.5 h-3.5" />
                                </span>
                                Exam Usage Example
                              </span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold text-[#C2410C]/80 dark:text-amber-300/80 bg-orange-100/70 dark:bg-amber-500/15 shrink-0">
                                Context
                              </span>
                            </div>
                            <p className="text-sm sm:text-base lg:text-[17px] font-medium text-slate-900 dark:text-slate-100 italic leading-relaxed">
                              &ldquo;{currentFlashcard.example}&rdquo;
                            </p>
                          </div>

                          {/* Glowing Memory Trick / Mnemonic Vault */}
                          {currentFlashcard.mnemonic && (
                            <div className="relative overflow-hidden p-4 pl-5 rounded-2xl bg-gradient-to-br from-purple-50/90 via-[#FCF9FF] to-white dark:bg-none dark:bg-purple-950/30 border border-purple-200/85 dark:border-purple-500/25 shadow-[0_2px_10px_-4px_rgba(168,85,247,0.09)] flex flex-col gap-2.5 h-full">
                              <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-purple-500 to-violet-600" />
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-mono font-black uppercase tracking-wider text-purple-800 dark:text-purple-300 flex items-center gap-2">
                                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs shadow-purple-500/20">
                                    <Lightbulb className="w-3.5 h-3.5" />
                                  </span>
                                  {currentFlashcard.type === 'idiom' ? 'Origin & Trick' : currentFlashcard.type === 'ows' ? 'OWS Memory Trick' : currentFlashcard.type === 'root' ? 'Root Origin & Trick' : 'Memory Trick'}
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold text-purple-700/85 dark:text-purple-300/85 bg-purple-100/80 dark:bg-purple-500/20 shrink-0">
                                  Mnemonic
                                </span>
                              </div>
                              <p className="text-sm sm:text-base lg:text-[17px] font-medium text-purple-950 dark:text-purple-100 leading-relaxed">
                                {currentFlashcard.mnemonic}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      /* 🌟 UN-FLIPPED ACTIVE RECALL PROMPT & WORD FAMILY TEASER */
                      vocabTypeFilter === 'root' && currentFlashcard.rootFamily ? (
                        <div
                          onClick={() => {
                            soundManager.playClick();
                            setIsCardFlipped(true);
                          }}
                          className="group mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/[0.08] via-slate-100/60 dark:via-white/[0.03] to-teal-500/[0.08] hover:from-emerald-500/[0.14] hover:to-teal-500/[0.14] border border-emerald-500/35 dark:border-emerald-500/30 transition-all cursor-pointer shadow-xs hover:shadow-md space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 flex items-center justify-center font-black shadow-xs group-hover:scale-105 transition-transform shrink-0">
                                <TreePine className="w-5 h-5 text-slate-950" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-sm sm:text-base font-black text-slate-950 dark:text-white leading-tight">
                                    Word Family Tree <span className="text-emerald-700 dark:text-emerald-400 font-sans font-bold text-xs sm:text-sm">(एक Root, अनेक शब्द)</span>
                                  </h4>
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-black bg-emerald-500 text-slate-950 shadow-2xs shrink-0">
                                    {currentFlashcard.rootFamily.derivatives.length} Words
                                  </span>
                                </div>
                                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                                  Click to explore formulas, Hindi meanings, exam examples & audio pronunciation
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-xs transition-all group-hover:translate-x-0.5 shrink-0 w-full sm:w-auto text-center">
                              <span>Explore All Derivatives</span>
                              <ArrowRight className="w-4 h-4 text-slate-950" />
                            </div>
                          </div>

                          {/* Quick Interactive Derived Words Strip */}
                          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap pt-2 border-t border-emerald-500/20">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 shrink-0">
                              Derivatives:
                            </span>
                            {currentFlashcard.rootFamily.derivatives.slice(0, 6).map((deriv) => (
                              <span
                                key={deriv.word}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-white/[0.08] text-slate-900 dark:text-slate-100 border border-emerald-500/25 group-hover:border-emerald-500/40 shadow-2xs transition-colors flex items-center gap-1.5"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                <span>{deriv.word}</span>
                                <span className="text-[10px] text-slate-600 dark:text-slate-300 font-normal">({deriv.partOfSpeech})</span>
                              </span>
                            ))}
                            {currentFlashcard.rootFamily.derivatives.length > 6 && (
                              <span className="px-2 py-0.5 rounded-lg text-[11px] font-bold font-mono bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                                +{currentFlashcard.rootFamily.derivatives.length - 6} more
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        /* 🌟 TACTILE BENTO ACTIVE RECALL PREVIEW MATRIX */
                        <div
                          onClick={() => {
                            soundManager.playClick();
                            setIsCardFlipped(true);
                          }}
                          className={`${
                            currentFlashcard.type === 'idiom'
                              ? 'wc-idiom-recall-tray bg-rose-50/75 dark:bg-rose-500/[0.05] hover:bg-rose-50 dark:hover:bg-rose-500/[0.08] border-rose-200/80 dark:border-rose-400/20'
                              : 'wc-recall-tray bg-[#FFF9F2] dark:bg-white/[0.03] hover:bg-[#FFF3E4] dark:hover:bg-white/[0.06] border-orange-200/75 dark:border-white/10'
                          } p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer group/teaser shadow-2xs`}
                        >
                          <div className={`${
                            currentFlashcard.type === 'idiom'
                              ? 'wc-idiom-divider border-rose-200/65 dark:border-rose-500/15'
                              : 'wc-card-divider border-orange-200/60 dark:border-white/5'
                          } flex items-center justify-between gap-2 pb-2.5 mb-3 border-b`}>
                            <span className="text-xs font-bold font-sans text-stone-700 dark:text-slate-200 flex items-center gap-1.5 shrink-0">
                              <Brain className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-icon text-rose-500 dark:text-rose-400' : 'wc-accent-icon text-[#EA580C] dark:text-amber-400'} w-4 h-4 shrink-0`} />
                              <span>{currentFlashcard.type === 'idiom' ? 'Story & Origin Recall' : 'Active Recall Challenge'}</span>
                            </span>
                            <span className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-eyebrow text-rose-700 dark:text-rose-300' : 'wc-eyebrow text-[#C2410C] dark:text-amber-400'} text-xs font-bold group-hover/teaser:translate-x-0.5 transition-transform flex items-center gap-0.5 shrink-0`}>
                              <span>Tap to Reveal</span>
                              <ChevronRight className={`${currentFlashcard.type === 'idiom' ? 'wc-idiom-icon text-rose-500 dark:text-rose-400' : 'wc-accent-icon text-[#EA580C] dark:text-amber-400'} w-3.5 h-3.5`} />
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div className="wc-recall-tile p-2.5 sm:p-3 rounded-xl bg-white dark:bg-emerald-500/12 border border-emerald-200/80 dark:border-emerald-500/25 group-hover/teaser:border-emerald-300 transition-colors flex items-center gap-2.5 shadow-[0_1px_4px_rgba(16,185,129,0.06)]">
                              <div className="wc-tile-sage w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                                <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                              </div>
                              <div className="min-w-0">
                                <div className="wc-label-sage text-[10px] font-mono uppercase font-bold text-emerald-700 dark:text-emerald-400">Synonyms</div>
                                <div className="wc-word-title text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">{currentFlashcard.synonyms.length} Words</div>
                              </div>
                            </div>

                            <div className="wc-recall-tile p-2.5 sm:p-3 rounded-xl bg-white dark:bg-rose-500/12 border border-rose-200/80 dark:border-rose-500/25 group-hover/teaser:border-rose-300 transition-colors flex items-center gap-2.5 shadow-[0_1px_4px_rgba(244,63,94,0.06)]">
                              <div className="wc-tile-garnet w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-500/25 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                                <XCircle className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="wc-label-garnet text-[10px] font-mono uppercase font-bold text-rose-700 dark:text-rose-400">Antonyms</div>
                                <div className="wc-word-title text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">{currentFlashcard.antonyms.length} Words</div>
                              </div>
                            </div>

                            <div className="wc-recall-tile p-2.5 sm:p-3 rounded-xl bg-white dark:bg-purple-500/12 border border-purple-200/80 dark:border-purple-500/25 group-hover/teaser:border-purple-300 transition-colors flex items-center gap-2.5 shadow-[0_1px_4px_rgba(168,85,247,0.06)]">
                              <div className="wc-tile-plum w-7 h-7 rounded-lg bg-purple-100 dark:bg-purple-500/25 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
                                <Lightbulb className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="wc-label-plum text-[10px] font-mono uppercase font-bold text-purple-700 dark:text-purple-400">{currentFlashcard.type === 'idiom' ? 'Origin & Trick' : 'Memory Trick'}</div>
                                <div className="wc-word-title text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">{currentFlashcard.mnemonic ? 'Available' : 'Standard'}</div>
                              </div>
                            </div>

                            <div className="wc-recall-tile p-2.5 sm:p-3 rounded-xl bg-white dark:bg-amber-500/12 border border-orange-200/85 dark:border-amber-500/25 group-hover/teaser:border-orange-300 transition-colors flex items-center gap-2.5 shadow-[0_1px_4px_rgba(234,88,12,0.06)]">
                              <div className="wc-tile-amber w-7 h-7 rounded-lg bg-orange-100 dark:bg-amber-500/25 text-[#C2410C] dark:text-amber-300 flex items-center justify-center shrink-0">
                                <Quote className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <div className="wc-eyebrow text-[10px] font-mono uppercase font-bold text-[#C2410C] dark:text-amber-400">Context</div>
                                <div className="wc-word-title text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">Exam Example</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                </div>

                {/* 4. Bottom Navigation Bar */}
                <div className={`${
                  currentFlashcard.type === 'idiom'
                    ? 'wc-idiom-divider-top border-rose-200/70 dark:border-rose-500/15'
                    : 'wc-card-divider-top border-orange-100/90 dark:border-white/10'
                } relative z-10 flex items-center justify-between gap-2 sm:gap-4 pt-4 sm:pt-5 border-t`}>
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className={`${
                      currentFlashcard.type === 'idiom'
                        ? 'wc-idiom-secondary-btn hover:bg-rose-50 dark:hover:bg-rose-500/15 border-rose-200/85 dark:border-rose-400/20'
                        : 'wc-secondary-btn hover:bg-orange-50/90 dark:hover:bg-white/15 border-orange-200/85 dark:border-white/15'
                    } flex-1 sm:flex-initial px-4 sm:px-7 py-3 rounded-2xl bg-white dark:bg-white/[0.08] text-stone-900 dark:text-white text-xs sm:text-sm font-black transition-all cursor-pointer shadow-2xs hover:-translate-x-0.5 active:translate-x-0 border flex items-center justify-center gap-1.5`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  <div className="flex flex-col items-center justify-center gap-1 px-2">
                    <div className="wc-word-title text-xs sm:text-sm font-mono font-black text-slate-800 dark:text-slate-200">
                      {activeCardIndex + 1} <span className="text-stone-400 dark:text-slate-500 font-normal">/</span> {filteredVocab.length}
                    </div>
                    <div className="wc-pos-badge text-[10px] sm:text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-500/30 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      <span>{filteredVocab.filter(v => masteredVocabIds.has(v.id)).length} Mastered</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    className={`flex-1 sm:flex-initial px-5 sm:px-8 py-3 rounded-2xl ${
                      vocabTypeFilter === 'root'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-[0_8px_20px_rgba(16,185,129,0.28)]'
                        : currentFlashcard.type === 'idiom'
                          ? 'wc-idiom-primary-btn bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-[0_8px_22px_rgba(225,29,72,0.3)]'
                          : 'wc-primary-btn bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#C2410C] hover:from-[#FB923C] hover:to-[#EA580C] text-white shadow-[0_8px_22px_rgba(234,88,12,0.3)]'
                    } text-xs sm:text-sm font-black tracking-wide transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 5. Quick Tip Footer */}
                <div className={`${
                  currentFlashcard.type === 'idiom'
                    ? 'wc-idiom-tip text-rose-900 dark:text-rose-200 bg-gradient-to-r from-rose-50 via-[#FFF8F9] to-white dark:bg-none dark:bg-rose-500/[0.06] border-rose-200/80 dark:border-rose-400/20'
                    : 'wc-tip-banner text-[#9A3412] dark:text-amber-300 bg-gradient-to-r from-[#FFF7ED] via-[#FFFBF6] to-white dark:bg-none dark:bg-amber-500/[0.04] border-orange-200/80 dark:border-amber-500/20'
                } relative z-10 mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs font-medium p-3.5 rounded-2xl border`}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`${
                      currentFlashcard.type === 'idiom'
                        ? 'wc-idiom-primary-btn bg-gradient-to-br from-rose-600 to-pink-600 dark:bg-none dark:bg-rose-500/25 dark:text-rose-200'
                        : 'wc-primary-btn bg-gradient-to-br from-[#F97316] to-[#EA580C] dark:bg-none dark:bg-amber-500/20 dark:text-amber-400'
                    } w-7 h-7 rounded-lg text-white flex items-center justify-center shrink-0 shadow-2xs`}>
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <span className="leading-relaxed">
                      {currentFlashcard.type === 'idiom' ? (
                        <><strong>Story Recall Tip:</strong> Visualize the scene first and guess the figurative meaning before tapping &quot;Reveal Origin &amp; Usage&quot;.</>
                      ) : (
                        <><strong>Active Recall Tip:</strong> Guess the Hindi meaning and at least 2 synonyms in your mind before tapping &quot;Flip to Reveal&quot;.</>
                      )}
                    </span>
                  </div>
                  <div className={`${
                    currentFlashcard.type === 'idiom'
                      ? 'wc-idiom-kbd-wrap border-rose-200/75 dark:border-rose-400/15'
                      : 'wc-kbd-wrap border-orange-200/75 dark:border-white/10'
                  } hidden lg:flex items-center gap-2 shrink-0 text-[11px] font-mono text-stone-600 dark:text-slate-400 bg-white dark:bg-white/[0.05] px-2.5 py-1 rounded-xl border shadow-2xs`}>
                    <kbd className={`${
                      currentFlashcard.type === 'idiom'
                        ? 'wc-idiom-kbd bg-rose-50 border-rose-200/80 text-rose-700 dark:text-rose-200'
                        : 'wc-kbd bg-orange-50 border-orange-200/80 text-[#C2410C] dark:text-slate-200'
                    } px-1.5 py-0.5 rounded dark:bg-white/10 dark:border-white/10 font-bold`}>Space</kbd>
                    <span>Flip</span>
                    <span className="opacity-40">•</span>
                    <kbd className={`${
                      currentFlashcard.type === 'idiom'
                        ? 'wc-idiom-kbd bg-rose-50 border-rose-200/80 text-rose-700 dark:text-rose-200'
                        : 'wc-kbd bg-orange-50 border-orange-200/80 text-[#C2410C] dark:text-slate-200'
                    } px-1.5 py-0.5 rounded dark:bg-white/10 dark:border-white/10 font-bold`}>←</kbd>
                    <kbd className={`${
                      currentFlashcard.type === 'idiom'
                        ? 'wc-idiom-kbd bg-rose-50 border-rose-200/80 text-rose-700 dark:text-rose-200'
                        : 'wc-kbd bg-orange-50 border-orange-200/80 text-[#C2410C] dark:text-slate-200'
                    } px-1.5 py-0.5 rounded dark:bg-white/10 dark:border-white/10 font-bold`}>→</kbd>
                    <span>Navigate</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            (vocabTypeFilter === 'word' || vocabTypeFilter === 'idiom' || vocabTypeFilter === 'ows' || vocabTypeFilter === 'root') ? (
              <div className="p-10 sm:p-14 text-center rounded-3xl bg-white dark:bg-[#0E101B] border-2 border-dashed border-amber-500/30 dark:border-amber-500/20 shadow-xs space-y-4">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <BookOpen className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-900 dark:text-amber-300 font-mono border border-amber-500/30">
                    <span>{currentLevelConfig.label}</span>
                    <span>•</span>
                    <span>{currentLevelConfig.sets.find(s => s.id === activeSet)?.label || activeSet}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                    {vocabTypeFilter === 'idiom'
                      ? idiomStatusFilter === 'starred'
                        ? 'No Starred Idioms Yet'
                        : idiomStatusFilter === 'mastered'
                        ? 'No Mastered Idioms in This Filter'
                        : idiomStatusFilter === 'unmastered'
                        ? 'All Idioms Mastered!'
                        : 'No Idioms Available'
                      : vocabTypeFilter === 'ows'
                      ? owsStatusFilter === 'starred'
                        ? 'No Starred OWS Yet'
                        : owsStatusFilter === 'mastered'
                        ? 'No Mastered OWS in This Filter'
                        : owsStatusFilter === 'unmastered'
                        ? 'All OWS Terms Mastered!'
                        : 'No OWS Available'
                      : vocabTypeFilter === 'root'
                      ? 'No Root Words Available'
                      : 'No Words in This Set'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {vocabTypeFilter === 'idiom'
                      ? idiomStatusFilter === 'starred'
                        ? totalStarredIdiomCount > 0
                          ? `Is set me koi starred idiom nahi hai (doosre sets me ${totalStarredIdiomCount} starred idioms hain).`
                          : 'Kisi bhi idiom card par ⭐ Star button dabakar yahan save kar sakte hain.'
                        : idiomStatusFilter === 'mastered'
                        ? 'Is set/search me abhi koi mastered idiom nahi hai.'
                        : idiomStatusFilter === 'unmastered'
                        ? 'Badhiya! Is set ke sabhi idioms mastered ho chuke hain.'
                        : 'Is set me abhi koi idiom available nahi hai.'
                      : vocabTypeFilter === 'ows'
                      ? owsStatusFilter === 'starred'
                        ? totalStarredOwsCount > 0
                          ? `Is set me koi starred term nahi hai (doosre sets me ${totalStarredOwsCount} starred terms hain).`
                          : 'Kisi bhi OWS card par ⭐ Star button dabakar yahan save kar sakte hain.'
                        : owsStatusFilter === 'mastered'
                        ? 'Is set/search me abhi koi mastered OWS term nahi hai.'
                        : owsStatusFilter === 'unmastered'
                        ? 'Badhiya! Is set ke sabhi OWS terms mastered ho chuke hain.'
                        : 'Is set me abhi koi OWS available nahi hai.'
                      : vocabTypeFilter === 'root'
                      ? 'Is set me abhi koi root word available nahi hai.'
                      : 'Is set me abhi koi word available nahi hai.'}
                  </p>
                  {vocabSubTab === 'ows' && (owsStatusFilter !== 'all' || vocabSearch.trim()) && (
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setOwsStatusFilter('all');
                        setVocabSearch('');
                        setActiveCardIndex(0);
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black cursor-pointer wc-active-pill bg-blue-600 text-white shadow-xs transition-all"
                    >
                      Show All {activeOwsSetItems.length} Terms
                    </button>
                  )}
                  {vocabSubTab === 'idioms' && idiomSubMode === 'sets' && (idiomStatusFilter !== 'all' || vocabSearch.trim()) && (
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setIdiomStatusFilter('all');
                        setVocabSearch('');
                        setActiveCardIndex(0);
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black cursor-pointer wc-active-pill bg-rose-500 text-white shadow-xs transition-all"
                    >
                      Show All {activeIdiomSetItems.length} Idioms
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 space-y-2">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No words match your search filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setVocabSearch('');
                    if (vocabSubTab === 'roots') {
                      setVocabTypeFilter('root');
                      setActiveLevel('level-1');
                      setActiveSet('set-01');
                    } else if (vocabSubTab === 'ows') {
                      setVocabTypeFilter('ows');
                      setActiveSet('set-01');
                    } else if (vocabSubTab === 'idioms') {
                      setVocabTypeFilter('idiom');
                      setActiveSet('set-01');
                    } else {
                      setVocabTypeFilter('word');
                      setActiveSet('set-01');
                    }
                  }}
                  className="text-xs text-amber-600 dark:text-amber-400 font-bold underline cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            )
          )}
            </>
          )}
            </>
          )}
        </div>
      )}

      {/* =========================================================
          MODULE 2: CALCULATION BOOSTER (7 SPEED MATHS TOOLS)
          ========================================================= */}
      {activeTab === 'maths' && (
        <div className="space-y-4 sm:space-y-6 animate-fade-in">
              {/* Mobile Tool Selector Pill */}
              <div className="sm:hidden flex items-center justify-between p-2.5 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center font-black shrink-0">
                    ⚡
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-mono font-bold text-slate-500 dark:text-slate-400 block leading-tight">Selected Tool</span>
                    <span className="text-xs font-black text-slate-900 dark:text-white capitalize truncate block">
                      {calcBoosterTool} Mastery
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setShowMathToolModal(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-black shrink-0 shadow-xs active:scale-95 transition-all"
                >
                  <span>All 11 Tools</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Calculation Booster Tool Sub-Navigation (Horizontal Scroll) */}
              <div className="flex items-center p-1.5 pb-2.5 rounded-2xl bg-white dark:bg-[#0E101B] border border-slate-200/80 dark:border-white/10 shadow-xs gap-1.5 self-start max-w-full overflow-x-auto visible-pill-scrollbar-indigo">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('addition');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'addition'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs font-black ring-1 ring-indigo-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Addition Mastery ⚡</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('subtraction');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'subtraction'
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-xs font-black ring-1 ring-rose-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Minus className="w-4 h-4" />
                  <span>Subtraction Mastery ⚡</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('multiplication');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'multiplication'
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xs font-black ring-1 ring-amber-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="font-mono font-black text-sm leading-none">×</span>
                  <span>Multiplication Mastery ⚡</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('division');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'division'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs font-black ring-1 ring-emerald-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="font-mono font-black text-sm leading-none">÷</span>
                  <span>Division Mastery ⚡</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('tables');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'tables'
                      ? 'bg-blue-600 text-white shadow-xs font-black ring-1 ring-blue-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Hash className="w-4 h-4" />
                  <span>Tables (1 to 40)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('squares');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'squares'
                      ? 'bg-purple-600 text-white shadow-xs font-black ring-1 ring-purple-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Squares & Roots (1 to 60)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('cubes');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'cubes'
                      ? 'bg-cyan-600 text-white shadow-xs font-black ring-1 ring-cyan-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Boxes className="w-4 h-4" />
                  <span>Cubes & Roots (1 to 30)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('fractions');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'fractions'
                      ? 'bg-emerald-600 text-white shadow-xs font-black ring-1 ring-emerald-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Percent className="w-4 h-4" />
                  <span>Percentage to Fraction</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('triplets');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'triplets'
                      ? 'bg-indigo-600 text-white shadow-xs font-black ring-1 ring-indigo-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Triangle className="w-4 h-4 rotate-90" />
                  <span>Pythagorean Triplets</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('powers');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'powers'
                      ? 'bg-violet-600 text-white shadow-xs font-black ring-1 ring-violet-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="font-mono font-black text-xs">xʸ</span>
                  <span>Higher Powers</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    haptics.selection();
                    setCalcBoosterTool('primes');
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    calcBoosterTool === 'primes'
                      ? 'bg-purple-600 text-white shadow-xs font-black ring-1 ring-purple-400/40'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Prime Numbers</span>
                </button>
              </div>

              <Suspense fallback={
                <div className="w-full h-64 flex flex-col items-center justify-center rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 animate-pulse">
                  <Calculator className="w-8 h-8 text-blue-500 animate-spin mb-3" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Loading Calculation Tool...</span>
                </div>
              }>
                {calcBoosterTool === 'addition' ? (
                  <CalculationBoosterAddition />
                ) : calcBoosterTool === 'subtraction' ? (
                  <CalculationBoosterSubtraction />
                ) : calcBoosterTool === 'multiplication' ? (
                  <CalculationBoosterMultiplication />
                ) : calcBoosterTool === 'division' ? (
                  <CalculationBoosterDivision />
                ) : calcBoosterTool === 'tables' ? (
                  <CalculationBoosterTables />
                ) : calcBoosterTool === 'squares' ? (
                  <CalculationBoosterSquares />
                ) : calcBoosterTool === 'cubes' ? (
                  <CalculationBoosterCubes />
                ) : calcBoosterTool === 'fractions' ? (
                  <CalculationBoosterFractions />
                ) : calcBoosterTool === 'triplets' ? (
                  <CalculationBoosterTriplets />
                ) : calcBoosterTool === 'powers' ? (
                  <CalculationBoosterPowers />
                ) : (
                  <CalculationBoosterPrimes />
                )}
              </Suspense>
        </div>
      )}

      {/* =========================================================
          MODULE 3: GENERAL AWARENESS (GA) REVISION HUB
          ========================================================= */}
      {activeTab === 'ga' && (
        <div className="space-y-4 sm:space-y-5 animate-fade-in">

          {/* Controls: Search + Subject Pills with Live Counts */}
          <div className="wc-pill-bar flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#111319] border border-slate-200/85 dark:border-white/[0.08] shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="relative flex-1 max-w-md">
              <Search className="wc-muted-text w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={gaSearch}
                onChange={e => setGaSearch(e.target.value)}
                placeholder="Search polity, history, economics, geography, science..."
                aria-label="Search General Awareness chapters"
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#171A22] border border-slate-200/90 dark:border-white/[0.09] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C] transition-all"
              />
              {gaSearch && (
                <button
                  type="button"
                  onClick={() => setGaSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Subject Filter Pills with Live Counts */}
            <div className="flex flex-wrap items-center gap-1.5 py-0.5">
              {(['All', 'Polity', 'History', 'Economics', 'Geography', 'Science', 'Static GK'] as const).map(subj => {
                const count = subj === 'All'
                  ? GA_TOPICS.length
                  : GA_TOPICS.filter(t => t.subject === subj).length;
                const isSelected = gaSubject === subj;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setGaSubject(subj);
                      if (subj !== 'History') {
                        setHistorySubCategory('All');
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      isSelected
                        ? 'wc-active-pill bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white border-[#C2410C]/40 shadow-sm'
                        : 'wc-inactive-pill bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-300 border-slate-200/80 dark:border-white/[0.08] hover:border-orange-300 dark:hover:border-orange-400/35 hover:bg-white dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>{subj}</span>
                    <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono tabular-nums font-bold ${
                      isSelected
                        ? 'wc-active-count bg-white/22 text-white'
                        : 'wc-inactive-count bg-slate-200/75 dark:bg-white/10 text-slate-600 dark:text-zinc-300'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* History-Only Sub-Category Bar (Ancient / Medieval / Modern) */}
          {gaSubject === 'History' && (
            <div
              role="tablist"
              aria-label="History sub-categories"
              className="wc-toolbar flex flex-wrap items-center justify-between gap-2.5 p-2.5 sm:px-3.5 rounded-2xl bg-white dark:bg-[#1B1B1B] border border-slate-200/80 dark:border-white/[0.08] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-zinc-400 px-1">
                <Landmark className="wc-accent-icon w-3.5 h-3.5 text-[#EA580C] dark:text-[#FCEB3A]" />
                <span>History Era</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Ancient History', 'Medieval History', 'Modern History'] as const).map(era => {
                  const historyAll = GA_TOPICS.filter(t => t.subject === 'History');
                  const count = era === 'All'
                    ? historyAll.length
                    : historyAll.filter(t => t.subCategory === era).length;
                  const isActive = historySubCategory === era;
                  return (
                    <button
                      key={era}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        setHistorySubCategory(era);
                        setExpandedGaId(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                        isActive
                          ? 'wc-active-pill bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white border-[#C2410C]/40 shadow-sm'
                          : 'wc-inactive-pill bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-300 border-slate-200/80 dark:border-white/[0.08] hover:border-orange-300 dark:hover:border-amber-400/35 hover:bg-white dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <span>{era}</span>
                      <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono tabular-nums font-bold ${
                        isActive
                          ? 'wc-active-count bg-white/22 text-white'
                          : 'wc-inactive-count bg-slate-200/75 dark:bg-white/10 text-slate-600 dark:text-zinc-300'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Results Summary Header */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-zinc-400">
              <Layers className="wc-accent-icon w-3.5 h-3.5 text-[#EA580C] dark:text-amber-400" />
              <span>
                Showing <strong className="wc-word-title text-slate-900 dark:text-white font-bold tabular-nums">{filteredGaTopics.length}</strong>{' '}
                {filteredGaTopics.length === 1 ? 'chapter' : 'chapters'}
                {gaSubject !== 'All' ? ` in ${gaSubject}` : ''}
                {gaSubject === 'History' && historySubCategory !== 'All' ? ` • ${historySubCategory}` : ''}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {(gaSubject === 'Economics' || gaSubject === 'Polity' || gaSubject === 'History') && (
                <div
                  role="group"
                  aria-label={`${gaSubject} layout view`}
                  className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.10]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setEconomicsLayout('roadmap');
                    }}
                    aria-pressed={economicsLayout === 'roadmap'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      economicsLayout === 'roadmap'
                        ? gaSubject === 'Polity'
                          ? 'bg-[#B45309] text-white shadow-xs'
                          : gaSubject === 'History'
                            ? 'bg-[#9A3412] text-white shadow-xs'
                            : 'bg-[#067382] text-white shadow-xs'
                        : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Roadmap</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      setEconomicsLayout('grid');
                    }}
                    aria-pressed={economicsLayout === 'grid'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      economicsLayout === 'grid'
                        ? gaSubject === 'Polity'
                          ? 'bg-[#B45309] text-white shadow-xs'
                          : gaSubject === 'History'
                            ? 'bg-[#9A3412] text-white shadow-xs'
                            : 'bg-[#067382] text-white shadow-xs'
                        : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Grid className="w-3 h-3" />
                    <span>Grid</span>
                  </button>
                </div>
              )}
              {(gaSubject !== 'All' || historySubCategory !== 'All' || gaSearch.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setGaSubject('All');
                    setHistorySubCategory('All');
                    setGaSearch('');
                  }}
                  className="wc-eyebrow text-xs font-bold text-[#C2410C] dark:text-amber-400 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* GA Chapter Library: Poster Cards (Polity & History) + Classic Cards (Other Subjects) */}
          {filteredGaTopics.length === 0 ? (
            <div className="wc-flashcard p-10 sm:p-12 text-center rounded-3xl bg-white dark:bg-[#1B1B1B] border border-dashed border-slate-300 dark:border-white/[0.12] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-[#FCEB3A]/12 text-[#EA580C] dark:text-[#FCEB3A] flex items-center justify-center mx-auto border border-orange-200/70 dark:border-[#FCEB3A]/25">
                {gaSubject === 'History' && historySubCategory !== 'All' && !gaSearch.trim() ? (
                  <Landmark className="w-5 h-5" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="wc-word-title text-base font-extrabold text-slate-900 dark:text-white">
                  {gaSubject === 'History' && historySubCategory !== 'All' && !gaSearch.trim()
                    ? `${historySubCategory} notes coming soon`
                    : 'No chapters found'}
                </h3>
                <p className="wc-muted-text text-xs text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
                  {gaSubject === 'History' && historySubCategory !== 'All' && !gaSearch.trim()
                    ? `Abhi ${historySubCategory} mein koi notes add nahi kiye gaye hain. PDF upload karte hi yahan chapters dikhne lagenge.`
                    : 'Try another keyword or switch back to All subjects to browse every master note.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setGaSearch('');
                  if (gaSubject === 'History' && historySubCategory !== 'All') {
                    setHistorySubCategory('Ancient History');
                  } else {
                    setGaSubject('All');
                    setHistorySubCategory('All');
                  }
                }}
                className="wc-primary-btn mt-1 px-4 py-2 rounded-xl bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white text-xs font-bold cursor-pointer active:scale-95 transition-all"
              >
                {gaSubject === 'History' && historySubCategory !== 'All' && !gaSearch.trim()
                  ? 'Browse Ancient History'
                  : 'Show All Chapters'}
              </button>
            </div>
          ) : (() => {
            const posterTopics = filteredGaTopics.filter(t => t.subject === 'Polity' || t.subject === 'History' || t.subject === 'Economics');
            const otherTopics = filteredGaTopics.filter(t => t.subject !== 'Polity' && t.subject !== 'History' && t.subject !== 'Economics');
            const openGaModal = (topic: GaTopic, mode: 'notes' | 'practice') => {
              if (!topic.htmlFile) {
                setExpandedGaId(topic.id);
                if (mode === 'practice') {
                  setGaRecallIds(prev => ({ ...prev, [topic.id]: true }));
                } else {
                  setGaRecallIds(prev => ({ ...prev, [topic.id]: false }));
                }
                return;
              }
              setIframeLoading(true);
              setInteractiveGaModal({
                url: topic.htmlFile,
                urlHi: topic.htmlFileHi,
                lang: 'en',
                sectionHash: '',
                title: topic.title,
                quizAnchor: topic.quizAnchor,
                practiceHtmlFile: topic.practiceHtmlFile,
                mode,
              });
            };

            const renderExpandedDetails = (topic: GaTopic, embedded = false) => {
              const isRecallActive = Boolean(gaRecallIds[topic.id]);
              return (
                <div className={embedded
                  ? 'wc-ga-expanded-panel p-4 sm:p-5 border-t border-slate-100 dark:border-white/[0.06] bg-white dark:bg-[#1B1B1B] space-y-4 animate-fade-in'
                  : 'wc-ga-expanded-panel mt-3 p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1B1B1B] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_12px_32px_-16px_rgba(15,23,42,0.16)] space-y-4 animate-fade-in'}>
                  {topic.htmlFile ? (
                    <div className="wc-hindi-ribbon p-4 rounded-2xl bg-gradient-to-r from-[#FFF7ED] via-[#FFFBF6] to-white dark:from-orange-500/[0.09] dark:via-[#171A22] dark:to-[#13161E] border border-[#FED7AA] dark:border-orange-400/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="wc-primary-btn px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#EA580C] text-white uppercase tracking-wider">
                            Interactive Master Chapter
                          </span>
                          <span className="wc-eyebrow text-xs text-[#9A3412] dark:text-amber-300 font-semibold">
                            {topic.keyPoints.length} Modules • PYQ Quiz • Self-Test Mode
                          </span>
                        </div>
                        <p className="wc-muted-text text-xs text-slate-600 dark:text-zinc-300">
                          Complete high-yield Hinglish notes with interactive self-testing, PYQ practice quiz, and student note taking.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                        <button
                          type="button"
                          onClick={() => {
                            soundManager.playClick();
                            openGaModal(topic, 'notes');
                          }}
                          className="wc-primary-btn flex-1 sm:flex-initial px-4 py-2 rounded-full bg-gradient-to-b from-[#F97316] to-[#C2410C] hover:from-[#FB923C] hover:to-[#EA580C] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Notes</span>
                        </button>
                        {topic.htmlFileHi && (
                          <button
                            type="button"
                            onClick={() => {
                              soundManager.playClick();
                              setIframeLoading(true);
                              setInteractiveGaModal({
                                url: topic.htmlFile!,
                                urlHi: topic.htmlFileHi,
                                lang: 'hi',
                                sectionHash: '',
                                title: topic.title,
                                quizAnchor: topic.quizAnchor,
                                practiceHtmlFile: topic.practiceHtmlFile,
                                mode: 'notes',
                              });
                            }}
                            className="px-3.5 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-400/50 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0"
                            title="हिन्दी नोट्स खोलें"
                          >
                            <span>हिन्दी</span>
                          </button>
                        )}
                        {topic.quizAnchor && (
                          <button
                            type="button"
                            onClick={() => {
                              soundManager.playClick();
                              openGaModal(topic, 'practice');
                            }}
                            className="wc-ga-practice-btn flex-1 sm:flex-initial px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 border border-slate-900 dark:border-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shrink-0"
                          >
                            <ClipboardCheck className="wc-ga-practice-icon w-3.5 h-3.5" />
                            <span>Practice</span>
                          </button>
                        )}
                        <a
                          href={topic.htmlFile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wc-secondary-btn px-3 py-2 rounded-full bg-white dark:bg-white/[0.08] hover:bg-orange-50 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                          title="Open in new tab"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                      <div className="flex items-center gap-2">
                        <span className="wc-primary-btn px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#EA580C] text-white uppercase tracking-wider">
                          Quick Revision Capsule
                        </span>
                        <span className="wc-muted-text text-xs text-slate-500 dark:text-zinc-400">
                          {isRecallActive ? 'Tap any blurred card to reveal the answer' : 'Switch to Practice to blur answers for active recall'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundManager.playClick();
                          setGaRecallIds(prev => ({ ...prev, [topic.id]: !isRecallActive }));
                        }}
                        className="wc-ga-practice-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-white/[0.07] border border-slate-200 dark:border-white/12 text-xs font-bold text-slate-800 dark:text-white cursor-pointer transition-colors"
                      >
                        {isRecallActive ? <Eye className="w-3.5 h-3.5 text-[#EA580C]" /> : <EyeOff className="w-3.5 h-3.5 text-[#EA580C]" />}
                        <span>{isRecallActive ? 'Recall Mode: ON' : 'Recall Mode: OFF'}</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {topic.keyPoints.map((kp, kpIdx) => {
                      const revealKey = `${topic.id}:${kpIdx}`;
                      const isRevealed = Boolean(gaRevealedPoints[revealKey]);
                      const blurred = !topic.htmlFile && isRecallActive && !isRevealed;
                      return (
                        <div
                          key={kpIdx}
                          onClick={() => {
                            if (!topic.htmlFile && isRecallActive) {
                              soundManager.playClick();
                              setGaRevealedPoints(prev => ({ ...prev, [revealKey]: !isRevealed }));
                            }
                          }}
                          className={`wc-def-panel p-3.5 rounded-2xl bg-slate-50/90 dark:bg-[#171A22] border border-slate-200/75 dark:border-white/[0.07] space-y-1 transition-all ${
                            !topic.htmlFile && isRecallActive ? 'cursor-pointer hover:border-orange-300 dark:hover:border-orange-400/35' : ''
                          }`}
                        >
                          <span className="wc-eyebrow text-xs font-bold text-[#C2410C] dark:text-amber-300 block">
                            {kp.label}
                          </span>
                          <p className={`wc-muted-text text-xs text-slate-700 dark:text-zinc-300 leading-relaxed transition-all duration-200 ${
                            blurred ? 'blur-[5px] select-none opacity-80' : ''
                          }`}>
                            {kp.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="wc-tip-banner p-3.5 rounded-2xl bg-[#FFF7ED] dark:bg-amber-500/[0.08] border border-[#FED7AA] dark:border-amber-400/20 text-xs text-[#7C2D12] dark:text-amber-200 leading-relaxed flex items-start gap-2.5">
                    <div className="wc-primary-btn w-6 h-6 rounded-lg bg-[#EA580C] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                    </div>
                    <span><strong>Memory Mnemonic / Quick Note:</strong> {topic.summaryNote}</span>
                  </div>
                </div>
              );
            };

            return (
              <div className="space-y-6">
                {/* Economics Serpentine Step-by-Step Roadmap */}
                {gaSubject === 'Economics' && economicsLayout === 'roadmap' && posterTopics.length > 0 && (
                  <EconomicsRoadmap
                    topics={posterTopics}
                    expandedId={expandedGaId}
                    onToggleExpand={(id) => setExpandedGaId(expandedGaId === id ? null : id)}
                    onOpenNotes={(topic, lang) => {
                      if (!topic.htmlFile) {
                        setExpandedGaId(topic.id);
                        setGaRecallIds(prev => ({ ...prev, [topic.id]: false }));
                        return;
                      }
                      setIframeLoading(true);
                      setInteractiveGaModal({
                        url: topic.htmlFile,
                        urlHi: topic.htmlFileHi,
                        lang,
                        sectionHash: '',
                        title: topic.title,
                        quizAnchor: topic.quizAnchor,
                        practiceHtmlFile: topic.practiceHtmlFile,
                        mode: 'notes',
                      });
                    }}
                    onOpenPractice={(topic) => openGaModal(topic, 'practice')}
                    renderExpanded={(topic) => renderExpandedDetails(topic, true)}
                  />
                )}

                {/* Polity Serpentine Step-by-Step Roadmap */}
                {gaSubject === 'Polity' && economicsLayout === 'roadmap' && posterTopics.length > 0 && (
                  <PolityRoadmap
                    topics={posterTopics}
                    expandedId={expandedGaId}
                    onToggleExpand={(id) => setExpandedGaId(expandedGaId === id ? null : id)}
                    onOpenNotes={(topic, lang) => {
                      if (!topic.htmlFile) {
                        setExpandedGaId(topic.id);
                        setGaRecallIds(prev => ({ ...prev, [topic.id]: false }));
                        return;
                      }
                      setIframeLoading(true);
                      setInteractiveGaModal({
                        url: topic.htmlFile,
                        urlHi: topic.htmlFileHi,
                        lang,
                        sectionHash: '',
                        title: topic.title,
                        quizAnchor: topic.quizAnchor,
                        practiceHtmlFile: topic.practiceHtmlFile,
                        mode: 'notes',
                      });
                    }}
                    onOpenPractice={(topic) => openGaModal(topic, 'practice')}
                    renderExpanded={(topic) => renderExpandedDetails(topic, true)}
                  />
                )}

                {/* History Serpentine Step-by-Step Roadmap */}
                {gaSubject === 'History' && economicsLayout === 'roadmap' && posterTopics.length > 0 && (
                  <HistoryRoadmap
                    topics={posterTopics}
                    expandedId={expandedGaId}
                    onToggleExpand={(id) => setExpandedGaId(expandedGaId === id ? null : id)}
                    onOpenNotes={(topic, lang) => {
                      if (!topic.htmlFile) {
                        setExpandedGaId(topic.id);
                        setGaRecallIds(prev => ({ ...prev, [topic.id]: false }));
                        return;
                      }
                      setIframeLoading(true);
                      setInteractiveGaModal({
                        url: topic.htmlFile,
                        urlHi: topic.htmlFileHi,
                        lang,
                        sectionHash: '',
                        title: topic.title,
                        quizAnchor: topic.quizAnchor,
                        practiceHtmlFile: topic.practiceHtmlFile,
                        mode: 'notes',
                      });
                    }}
                    onOpenPractice={(topic) => openGaModal(topic, 'practice')}
                    renderExpanded={(topic) => renderExpandedDetails(topic, true)}
                  />
                )}

                {/* Flagship 2-Column Cinema Poster Cards Grid for Polity, History & Economics (Grid mode / All) */}
                {!((gaSubject === 'Economics' || gaSubject === 'Polity' || gaSubject === 'History') && economicsLayout === 'roadmap') && posterTopics.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch">
                    {posterTopics.map((topic, idx) => {
                      const isExpanded = expandedGaId === topic.id;
                      const chapterMatch = topic.badge.match(/Chapter\s+(\d+)/i);
                      const chapterLabel = chapterMatch
                        ? `CH ${chapterMatch[1].padStart(2, '0')}`
                        : topic.badge;
                      const isPolity = topic.subject === 'Polity';
                      const parenMatch = topic.title.match(/^(.+?)\s*\((.+)\)\s*$/);
                      const cardHeading = parenMatch ? parenMatch[1].trim() : topic.title;
                      const cardSubtitle = parenMatch ? parenMatch[2].trim() : '';

                      return (
                        <article
                          key={topic.id}
                          className={`ga-poster-card wc-ga-poster-card group flex flex-col rounded-[26px] overflow-hidden bg-white dark:bg-[#1B1B1B] border border-slate-200/90 dark:border-white/[0.10] shadow-[0_2px_8px_rgba(15,23,42,0.05),0_18px_36px_-22px_rgba(15,23,42,0.22)] dark:shadow-[0_20px_44px_-22px_rgba(0,0,0,0.82)] transition-all duration-300 hover:border-orange-400/70 dark:hover:border-[#FCEB3A]/45 motion-safe:hover:-translate-y-0.5 ${
                            isExpanded ? 'md:col-span-2' : ''
                          }`}
                        >
                          {/* Unobstructed 16:9 Cinema Cover Artwork */}
                          <div className="wc-ga-poster-frame relative overflow-hidden bg-[#0D1117] border-b border-slate-100 dark:border-white/[0.06] aspect-[16/9] w-full">
                            {topic.coverImage ? (
                              <img
                                src={topic.coverImage}
                                alt={topic.title}
                                loading={idx < 4 ? 'eager' : 'lazy'}
                                decoding="async"
                                {...(idx === 0 ? HIGH_FETCH_PRIORITY_ATTR : {})}
                                className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.035]"
                              />
                            ) : (
                              <div className="w-full h-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
                                {renderGaPosterFallback(topic.id)}
                              </div>
                            )}

                            {/* Subtle top scrim for corner badges only — artwork stays crystal clear */}
                            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/50 via-black/15 to-transparent" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/28 to-transparent" />

                            {/* Clickable artwork overlay to open Notes */}
                            <button
                              type="button"
                              onClick={() => {
                                soundManager.playClick();
                                openGaModal(topic, 'notes');
                              }}
                              aria-label={`Open ${topic.title} notes`}
                              className="absolute inset-0 z-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
                            />

                            {/* Minimal Corner Badges + Preview Toggle */}
                            <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider backdrop-blur-md border shadow-xs ${
                                  isPolity
                                    ? 'bg-[#EA580C]/92 text-white border-orange-200/40 dark:bg-[#FCEB3A] dark:text-[#141414] dark:border-[#FCEB3A]'
                                    : topic.subject === 'Economics'
                                      ? 'bg-teal-600/92 text-white border-teal-200/40 dark:bg-[#2DD4BF] dark:text-[#042F2E] dark:border-[#5EEAD4]'
                                      : 'bg-amber-600/92 text-white border-amber-200/40 dark:bg-[#FCEB3A] dark:text-[#141414] dark:border-[#FCEB3A]'
                                }`}>
                                  {topic.subject}
                                </span>
                                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wide bg-black/62 text-white backdrop-blur-md border border-white/20 tabular-nums">
                                  {chapterLabel}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  soundManager.playClick();
                                  setExpandedGaId(isExpanded ? null : topic.id);
                                }}
                                aria-expanded={isExpanded}
                                aria-label={isExpanded ? `Hide ${topic.title} preview` : `Preview ${topic.title} modules`}
                                title={isExpanded ? 'Hide key points preview' : 'Preview key modules & mnemonic'}
                                className={`pointer-events-auto w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer active:scale-95 ${
                                  isExpanded
                                    ? 'bg-[#EA580C] text-white border-orange-200/60 shadow-md'
                                    : 'bg-black/60 text-white border-white/25 hover:bg-black/80'
                                }`}
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                              </button>
                            </div>
                          </div>

                          {/* Editorial Content Band Below Artwork (inherits card surface seamlessly) */}
                          <div className="flex flex-col flex-1 px-5 pt-4 pb-3.5 bg-transparent">
                            <div className="min-w-0 space-y-1">
                              <h4 className="wc-word-title text-[18px] sm:text-[19px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug line-clamp-2 group-hover:text-[#EA580C] dark:group-hover:text-[#FCEB3A] transition-colors">
                                {cardHeading}
                              </h4>
                              {cardSubtitle && (
                                <p className="wc-muted-text text-xs sm:text-[13px] font-medium text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-1">
                                  {cardSubtitle}
                                </p>
                              )}
                            </div>

                            <div className="mt-3 flex items-center flex-wrap gap-2 text-[11px] font-semibold">
                              <span className="wc-muted-text px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-zinc-300 border border-slate-200/70 dark:border-white/[0.08]">
                                {topic.keyPoints.length} Modules
                              </span>
                              {topic.htmlFileHi && (
                                <span className="px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-[#2A2416] text-amber-800 dark:text-[#FCEB3A] border border-amber-200/80 dark:border-[#FCEB3A]/25">
                                  EN + हिन्दी
                                </span>
                              )}
                              {topic.quizAnchor && (
                                <span className="px-2.5 py-0.5 rounded-md bg-teal-50 dark:bg-[#132928] text-teal-800 dark:text-[#5EEAD4] border border-teal-200/70 dark:border-[#2DD4BF]/25">
                                  PYQ Quiz
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Seamless Aligned Action Footer */}
                          <footer className="wc-ga-poster-footer mt-auto px-5 py-3.5 border-t border-slate-100 dark:border-white/[0.07] bg-transparent flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  soundManager.playClick();
                                  openGaModal(topic, 'notes');
                                }}
                                className="wc-primary-btn h-10 inline-flex items-center justify-center gap-1.5 px-5 rounded-full bg-gradient-to-b from-[#F97316] via-[#EA580C] to-[#C2410C] hover:from-[#FB923C] hover:to-[#EA580C] text-white text-[13px] font-extrabold tracking-tight border border-[#C2410C]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_-4px_rgba(234,88,12,0.5)] transition-all cursor-pointer active:scale-95 min-w-[108px]"
                              >
                                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                <span>Notes</span>
                              </button>

                              {topic.htmlFileHi && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    soundManager.playClick();
                                    setIframeLoading(true);
                                    setInteractiveGaModal({
                                      url: topic.htmlFile!,
                                      urlHi: topic.htmlFileHi,
                                      lang: 'hi',
                                      sectionHash: '',
                                      title: topic.title,
                                      quizAnchor: topic.quizAnchor,
                                      practiceHtmlFile: topic.practiceHtmlFile,
                                      mode: 'notes',
                                    });
                                  }}
                                  aria-label={`Open Hindi Notes for ${cardHeading}`}
                                  title="हिन्दी मास्टर नोट्स खोलें"
                                  className="h-10 inline-flex items-center justify-center px-4 rounded-full bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F] border border-[#F59E0B]/45 dark:bg-[#2A2416] dark:hover:bg-[#3A311D] dark:text-[#FCEB3A] dark:border-[#FCEB3A]/35 text-[13px] font-extrabold transition-all cursor-pointer active:scale-95"
                                >
                                  <span>हिन्दी</span>
                                </button>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                soundManager.playClick();
                                openGaModal(topic, 'practice');
                              }}
                              className="wc-ga-practice-btn h-10 inline-flex items-center justify-center gap-1.5 px-5 rounded-full bg-slate-50 dark:bg-[#252525] hover:bg-slate-900 dark:hover:bg-white text-slate-900 dark:text-white hover:text-white dark:hover:text-slate-950 text-[13px] font-extrabold tracking-tight border border-slate-300/85 dark:border-white/[0.15] hover:border-slate-900 dark:hover:border-white transition-all cursor-pointer active:scale-95 min-w-[114px] group/prac"
                            >
                              <ClipboardCheck className="wc-ga-practice-icon w-3.5 h-3.5 text-[#EA580C] dark:text-[#FCEB3A] group-hover/prac:text-amber-300 dark:group-hover/prac:text-[#EA580C] shrink-0 transition-colors" />
                              <span>Practice</span>
                            </button>
                          </footer>

                          {/* Expandable Key Modules & Mnemonic Preview Drawer */}
                          {isExpanded && renderExpandedDetails(topic, true)}
                        </article>
                      );
                    })}
                  </div>
                )}

                {/* Other GA Subjects (Geography, Science, Static GK) */}
                {otherTopics.length > 0 && (
                  <div className="space-y-3">
                    {posterTopics.length > 0 && (
                      <div className="flex items-center gap-2 pt-2 px-1">
                        <span className="wc-muted-text text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          More Revision Capsules
                        </span>
                        <div className="flex-1 h-px bg-slate-200/80 dark:bg-white/[0.07]" />
                      </div>
                    )}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
                      {otherTopics.map((topic, idx) => {
                        const isExpanded = expandedGaId === topic.id;
                        const chapterNum = String(idx + 1).padStart(2, '0');
                        const subjChipClass =
                          topic.subject === 'Geography'
                            ? 'wc-pos-badge bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-400/25'
                            : topic.subject === 'Science'
                              ? 'wc-ga-chip-science bg-sky-50 text-sky-800 border-sky-200/80 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-400/25'
                              : 'wc-ga-chip-static bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-400/25';

                        return (
                          <div
                            key={topic.id}
                            className={`wc-ga-card group rounded-2xl sm:rounded-3xl bg-white dark:bg-[#111319] border border-slate-200/85 dark:border-white/[0.08] hover:border-orange-300/90 dark:hover:border-orange-400/35 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-14px_rgba(15,23,42,0.08)] overflow-hidden transition-all duration-200 flex flex-col justify-between ${
                              isExpanded ? 'lg:col-span-2 ring-1 ring-[#EA580C]/20' : ''
                            }`}
                          >
                            <div
                              onClick={() => {
                                soundManager.playClick();
                                setExpandedGaId(isExpanded ? null : topic.id);
                              }}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  soundManager.playClick();
                                  setExpandedGaId(isExpanded ? null : topic.id);
                                }
                              }}
                              className="p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 text-left cursor-pointer hover:bg-orange-50/[0.25] dark:hover:bg-white/[0.02] transition-colors flex-1"
                            >
                              <div className="relative shrink-0">
                                <div className="wc-freq-chip w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/12 text-[#C2410C] dark:text-amber-300 border border-orange-200/80 dark:border-orange-400/25 flex items-center justify-center font-bold transition-transform duration-300 group-hover:scale-105">
                                  <Compass className="w-5 h-5" />
                                </div>
                                <span className="wc-ga-num absolute -bottom-1.5 -right-1.5 px-1.5 py-0.2 rounded-md text-[9.5px] font-mono font-black bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs tabular-nums">
                                  {chapterNum}
                                </span>
                              </div>
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${subjChipClass}`}>
                                    {topic.subject}
                                  </span>
                                  <span className="wc-muted-text text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                                    {topic.badge}
                                  </span>
                                </div>
                                <h4 className="wc-word-title text-base sm:text-[17px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-[#C2410C] dark:group-hover:text-amber-300 transition-colors">
                                  {topic.title}
                                </h4>
                                <p className="wc-muted-text text-xs text-slate-500 dark:text-zinc-400 line-clamp-1">
                                  {topic.keyPoints.length} key facts • Quick mnemonic
                                </p>
                              </div>
                            </div>
                            <div className="wc-card-divider-top px-4 sm:px-5 py-2.5 border-t border-slate-100 dark:border-white/[0.06] bg-slate-50/60 dark:bg-white/[0.015] flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  soundManager.playClick();
                                  setExpandedGaId(isExpanded ? null : topic.id);
                                }}
                                className="wc-muted-text inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                              >
                                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180 text-[#EA580C]' : 'rotate-0'
                                }`} />
                                <span>{isExpanded ? 'Hide Notes' : `View Notes (${topic.keyPoints.length})`}</span>
                              </button>
                            </div>
                            {isExpanded && (
                              <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                                {renderExpandedDetails(topic)}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Interactive GA Document Fullscreen Modal */}
      {interactiveGaModal && createPortal(
        <div
          className="fixed inset-0 z-[9999] h-[100dvh] flex flex-col bg-slate-950/95 backdrop-blur-md animate-fade-in"
          style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
        >
          {/* Header Bar: compact 2-row layout on mobile, single h-14 row on desktop */}
          <div className="bg-[#101217]/95 border-b border-white/10 shrink-0">
            <div className="h-12 sm:h-14 px-3 sm:px-6 flex items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                {interactiveGaModal.url.includes('polity') ? (
                  <img
                    src="/polity-constitution-icon.jpg"
                    alt="Constitution of India"
                    className="w-8 h-8 rounded-lg object-cover shadow-sm border border-amber-400/40 shrink-0 transform scale-[1.05]"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-400/25 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    {interactiveGaModal.title}
                  </h3>
                  <span className="text-[11px] text-amber-300/90 font-medium hidden sm:inline">
                    {interactiveGaModal.mode === 'practice'
                      ? (interactiveGaModal.practiceHtmlFile ? 'TCS iON CBT Mock Test • Bilingual PYQs' : (interactiveGaModal.lang === 'hi' ? 'अभ्यास क्विज़ • हिन्दी + English Terms' : 'Practice Quiz • SSC PYQs'))
                      : (interactiveGaModal.lang === 'hi' ? 'हिन्दी मास्टर नोट्स • English Terms सहित' : 'Interactive Study Capsule • Hinglish Notes')}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {interactiveGaModal.urlHi && (
                  <div className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-white/[0.08] border border-amber-400/40" role="group" aria-label="Switch notes language">
                    <button
                      type="button"
                      onClick={() => {
                        if ((interactiveGaModal.lang || 'en') === 'en') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, lang: 'en', sectionHash: '' });
                      }}
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                        (interactiveGaModal.lang || 'en') === 'en'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.lang === 'hi') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, lang: 'hi', sectionHash: '' });
                      }}
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                        interactiveGaModal.lang === 'hi'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                )}
                {(interactiveGaModal.quizAnchor || interactiveGaModal.practiceHtmlFile) && (
                  <div className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-white/[0.08] border border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.mode === 'notes') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, mode: 'notes' });
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        interactiveGaModal.mode === 'notes'
                          ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.mode === 'practice') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, mode: 'practice' });
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        interactiveGaModal.mode === 'practice'
                          ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Practice
                    </button>
                  </div>
                )}
                <a
                  href={(() => {
                    const baseUrl = interactiveGaModal.lang === 'hi' && interactiveGaModal.urlHi ? interactiveGaModal.urlHi : interactiveGaModal.url;
                    if (interactiveGaModal.mode === 'practice' && interactiveGaModal.practiceHtmlFile) return interactiveGaModal.practiceHtmlFile;
                    if (interactiveGaModal.mode === 'practice' && interactiveGaModal.quizAnchor) return `${baseUrl}${interactiveGaModal.quizAnchor}`;
                    return interactiveGaModal.sectionHash ? `${baseUrl}${interactiveGaModal.sectionHash}` : baseUrl;
                  })()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-w-[36px] min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium transition-colors"
                  title="Open in new tab"
                  aria-label="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playClick();
                    setInteractiveGaModal(null);
                  }}
                  className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] p-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors cursor-pointer"
                  aria-label="Close reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Row 2: spacious EN/हिन्दी & Notes/Practice pills */}
            {(interactiveGaModal.urlHi || interactiveGaModal.quizAnchor || interactiveGaModal.practiceHtmlFile) && (
              <div className="sm:hidden px-3 py-2 border-t border-white/10 flex items-center justify-between gap-2 bg-[#0c0e13]">
                {interactiveGaModal.urlHi ? (
                  <div className="inline-flex items-center p-0.5 rounded-full bg-white/[0.08] border border-amber-400/40" role="group" aria-label="Switch notes language">
                    <button
                      type="button"
                      onClick={() => {
                        if ((interactiveGaModal.lang || 'en') === 'en') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, lang: 'en', sectionHash: '' });
                      }}
                      className={`min-h-[32px] px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                        (interactiveGaModal.lang || 'en') === 'en'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.lang === 'hi') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, lang: 'hi', sectionHash: '' });
                      }}
                      className={`min-h-[32px] px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                        interactiveGaModal.lang === 'hi'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                ) : <div />}

                {(interactiveGaModal.quizAnchor || interactiveGaModal.practiceHtmlFile) && (
                  <div className="inline-flex items-center p-0.5 rounded-full bg-white/[0.08] border border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.mode === 'notes') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, mode: 'notes' });
                      }}
                      className={`min-h-[32px] px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        interactiveGaModal.mode === 'notes'
                          ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (interactiveGaModal.mode === 'practice') return;
                        soundManager.playClick();
                        setIframeLoading(true);
                        setInteractiveGaModal({ ...interactiveGaModal, mode: 'practice' });
                      }}
                      className={`min-h-[32px] px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        interactiveGaModal.mode === 'practice'
                          ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-xs'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Practice
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Iframe Viewport */}
          <div className="flex-1 min-h-0 w-full relative bg-slate-100 dark:bg-[#090A12]">
            {iframeLoading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-100 dark:bg-[#090A12] text-slate-800 dark:text-white transition-opacity duration-200">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 dark:bg-orange-500/20 text-[#EA580C] dark:text-amber-400 border border-orange-400/30 flex items-center justify-center shadow-lg animate-pulse mb-3">
                  <BookOpen className="w-6 h-6 animate-spin text-[#EA580C] dark:text-amber-400" />
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {interactiveGaModal.mode === 'practice' ? 'Opening Practice Quiz...' : 'Loading Master Notes...'}
                </p>
                <span className="text-[11px] text-[#C2410C] dark:text-amber-400 font-semibold mt-1">Instant Pre-cached Engine</span>
              </div>
            )}
            <iframe
              key={`${interactiveGaModal.url}:${interactiveGaModal.lang || 'en'}:${interactiveGaModal.mode}:${interactiveGaModal.sectionHash || ''}`}
              src={(() => {
                const baseUrl = interactiveGaModal.lang === 'hi' && interactiveGaModal.urlHi ? interactiveGaModal.urlHi : interactiveGaModal.url;
                if (interactiveGaModal.mode === 'practice' && interactiveGaModal.practiceHtmlFile) {
                  return `${interactiveGaModal.practiceHtmlFile}?theme=${document.documentElement.classList.contains('dark') ? 'dark' : 'light'}`;
                }
                if (interactiveGaModal.mode === 'practice' && interactiveGaModal.quizAnchor) {
                  return `${baseUrl}${interactiveGaModal.quizAnchor}`;
                }
                return interactiveGaModal.sectionHash ? `${baseUrl}${interactiveGaModal.sectionHash}` : baseUrl;
              })()}
              title={interactiveGaModal.title}
              onLoad={(e) => {
                setIframeLoading(false);
                try {
                  if (interactiveGaModal.mode === 'notes') {
                    e.currentTarget.contentDocument?.documentElement.classList.add('ga-embedded');
                  }
                } catch {
                  // Ignore cross-origin frame access if ever applicable
                }
              }}
              className="w-full h-full border-none"
            />
          </div>
        </div>,
        document.body
      )}

      {/* 📱 Mobile Modal 1: 8 Vocab Modules Quick Sheet */}
      {showMobileCategorySheet && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-slate-950/80 backdrop-blur-xs animate-fade-in sm:hidden">
          <div 
            className="fixed inset-0" 
            onClick={() => setShowMobileCategorySheet(false)} 
            aria-hidden="true" 
          />
          <div className="relative z-10 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white dark:bg-[#0E101B] border-t border-slate-200 dark:border-white/10 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Select Vocab Module</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">9 specialized vocabulary learning systems</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMobileCategorySheet(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'core', label: 'Core Vocabulary', badge: 'L1, L2 & L3 (1700 Words)', icon: '📖', desc: 'High-frequency exam words with Hindi & definitions' },
                { id: 'picture-vocab', label: 'Picture Vocabulary', badge: '1,018 Words', icon: '🖼️', desc: 'Visual mnemonic pictures with Hindi meanings & tricks' },
                { id: 'roots', label: 'Root Words & Etymology', badge: '30 Roots', icon: '🌳', desc: 'Latin & Greek roots to decode unfamiliar words' },
                { id: 'ows', label: 'One Word Substitution', badge: '1400+ Terms', icon: '🎯', desc: 'Frequently asked single-word substitutes for SSC/Bank' },
                { id: 'idioms', label: 'Idioms & Phrases', badge: '89 Themes / 800+', icon: '🔥', desc: 'Color, Body, Animal, Action themed idioms' },
                { id: 'homophones', label: 'Homophones', badge: 'Top 400', icon: '🔊', desc: 'Same pronunciation, different spelling & meanings' },
                { id: 'homographs', label: 'Homographs', badge: '603 Groups', icon: '📑', desc: 'Same spelling, multiple distinct contexts' },
                { id: 'fixed-prepositions', label: 'Fixed Prepositions', badge: '295+ Rules', icon: '🧭', desc: 'Critical preposition combos tested in error spotting' },
                { id: 'ssc-special', label: 'SSC Special Module', badge: '7 Modules', icon: '✨', desc: 'Targeted compilation for SSC CGL / CHSL' },
              ].map(cat => {
                const isSelected = vocabSubTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      haptics.selection();
                      setVocabSubTab(cat.id as any);
                      if (cat.id === 'core') {
                        setVocabTypeFilter('word');
                        setActiveLevel('level-1');
                        setActiveSet('set-01');
                      } else if (cat.id === 'roots') {
                        setVocabTypeFilter('root');
                        setActiveLevel('level-1');
                        setActiveSet('set-01');
                      } else if (cat.id === 'ows') {
                        setVocabTypeFilter('ows');
                        setActiveLevel('level-1');
                        setActiveSet('set-01');
                      } else if (cat.id === 'idioms') {
                        setVocabTypeFilter('idiom');
                        setIdiomSubMode('themes');
                      }
                      setActiveCardIndex(0);
                      setShowMobileCategorySheet(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500/40 text-slate-950 dark:text-white'
                        : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl shrink-0">{cat.icon}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black truncate">{cat.label}</span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{cat.desc}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-200 dark:bg-white/10 shrink-0 ml-2">
                      {cat.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 📱 Mobile Modal 2: Quick Set Selector Modal */}
      {showMobileSetModal && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-slate-950/80 backdrop-blur-xs animate-fade-in sm:hidden">
          <div 
            className="fixed inset-0" 
            onClick={() => setShowMobileSetModal(false)} 
            aria-hidden="true" 
          />
          <div className="relative z-10 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white dark:bg-[#0E101B] border-t border-slate-200 dark:border-white/10 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Jump to Set ({activeLevel === 'level-1' ? 'Level 1' : 'Level 2'})
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Select any set to instantly practice its flashcards</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMobileSetModal(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {currentLevelConfig.sets
                .map(s => {
                  const countInSet = DEFAULT_VOCAB_DATA.filter(w => {
                    if (vocabSubTab === 'roots') return w.type === 'root' && w.level === activeLevel && w.set === s.id;
                    if (vocabSubTab === 'ows') return w.type === 'ows' && w.level === activeLevel && w.set === s.id;
                    if (vocabSubTab === 'idioms') return w.type === 'idiom' && w.level === activeLevel && w.set === s.id;
                    return (w.type === 'word' || !w.type) && w.level === activeLevel && w.set === s.id;
                  }).length;
                  return { ...s, countInSet };
                })
                .filter(s => s.countInSet > 0)
                .map(s => {
                  const isSetSelected = activeSet === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        haptics.selection();
                        setActiveSet(s.id);
                        setActiveCardIndex(0);
                        setShowMobileSetModal(false);
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                        isSetSelected
                          ? 'bg-amber-500 text-slate-950 font-black border-amber-400 shadow-md ring-2 ring-amber-400/30'
                          : 'bg-slate-50 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200 border-slate-200/80 dark:border-white/5 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-xs font-bold">{s.label}</span>
                      <span className={`text-[10px] font-mono mt-0.5 px-2 py-0.2 rounded-full ${
                        isSetSelected ? 'bg-black/20 text-slate-950 font-black' : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                      }`}>
                        {s.countInSet} words
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 📱 Mobile Modal 3: Full Word List Modal for Active Set */}
      {showWordListModal && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-slate-950/80 backdrop-blur-xs animate-fade-in sm:hidden">
          <div 
            className="fixed inset-0" 
            onClick={() => setShowWordListModal(false)} 
            aria-hidden="true" 
          />
          <div className="relative z-10 max-h-[85vh] flex flex-col rounded-t-3xl bg-white dark:bg-[#0E101B] border-t border-slate-200 dark:border-white/10 shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
                  <Grid className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Words in {currentLevelConfig.sets.find(s => s.id === activeSet)?.label || 'Current Set'}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {filteredVocab.length} words • {filteredVocab.filter(v => masteredVocabIds.has(v.id)).length} Mastered
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowWordListModal(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable list */}
            <div className="p-3 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5">
              {filteredVocab.map((w, idx) => {
                const isSelected = activeCardIndex === idx;
                const isMastered = masteredVocabIds.has(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      haptics.selection();
                      setActiveCardIndex(idx);
                      setIsCardFlipped(false);
                      setShowWordListModal(false);
                    }}
                    className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 text-amber-900 dark:text-amber-300 font-bold'
                        : 'hover:bg-slate-50 dark:hover:bg-white/[0.03] text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[11px] font-mono text-slate-400 w-6 shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-black truncate">{w.word}</span>
                          {w.partOfSpeech && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 dark:bg-white/10 text-slate-500">
                              {w.partOfSpeech}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {w.hindi || w.meaning}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {((w.type === 'ows' && starredOwsIds.has(w.id)) || (w.type === 'idiom' && starredIdiomIds.has(w.id))) && (
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                      )}
                      {isMastered && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 📱 Mobile Modal 4: 11 Calculation Booster Tools Modal */}
      {showMathToolModal && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col justify-end bg-slate-950/80 backdrop-blur-xs animate-fade-in sm:hidden">
          <div 
            className="fixed inset-0" 
            onClick={() => setShowMathToolModal(false)} 
            aria-hidden="true" 
          />
          <div className="relative z-10 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white dark:bg-[#0E101B] border-t border-slate-200 dark:border-white/10 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center font-bold">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Calculation Booster</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">11 speed maths & mental calculation tools</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMathToolModal(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'addition', label: 'Addition Mastery', icon: '➕', desc: 'Fast 2-digit & 3-digit mental addition' },
                { id: 'subtraction', label: 'Subtraction Mastery', icon: '➖', desc: 'Reflex subtraction & complement drills' },
                { id: 'multiplication', label: 'Multiplication Mastery', icon: '✖️', desc: 'Cross-multiplication & Vedic techniques' },
                { id: 'division', label: 'Division Mastery', icon: '➗', desc: 'Approximations & quick remainder drills' },
                { id: 'tables', label: 'Multiplication Tables', icon: '🔢', desc: 'Drills for tables 1 to 30' },
                { id: 'squares', label: 'Squares (1-100)', icon: '📐', desc: 'Fast squaring & base 50/100 tricks' },
                { id: 'cubes', label: 'Cubes (1-50)', icon: '🧊', desc: 'Cube memorization & rapid checks' },
                { id: 'fractions', label: 'Fraction to Percentage', icon: '🍕', desc: 'Crucial 1/2 to 1/25 percentage conversions' },
                { id: 'triplets', label: 'Pythagorean Triplets', icon: '🔺', desc: 'Geometry & Mensuration standard triplets' },
                { id: 'powers', label: 'Powers & Exponents', icon: '⚡', desc: 'Powers of 2, 3, 5 memorization' },
                { id: 'primes', label: 'Prime Numbers', icon: '🎯', desc: 'Primes up to 1000 & divisibility rules' },
              ].map(tool => {
                const isSelected = calcBoosterTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      haptics.selection();
                      setCalcBoosterTool(tool.id as any);
                      setShowMathToolModal(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-blue-600/15 border-blue-500/40 text-slate-950 dark:text-white'
                        : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl shrink-0 w-7 text-center">{tool.icon}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black truncate">{tool.label}</span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{tool.desc}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 💾 Offline Vocabulary Vault Modal */}
      {showOfflineVocabModal && createPortal(
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div 
            className="fixed inset-0" 
            onClick={() => !isSyncingOffline && setShowOfflineVocabModal(false)} 
            aria-hidden="true" 
          />
          <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0E101B] border border-slate-200 dark:border-white/10 p-5 sm:p-6 shadow-2xl space-y-4">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold text-lg shrink-0">
                  <HardDrive className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Offline Vocabulary Vault</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      100% Offline
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    All 9 vocabulary systems are saved on your device storage
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isSyncingOffline}
                onClick={() => setShowOfflineVocabModal(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 hover:bg-slate-200 cursor-pointer disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Offline Status Callout */}
            <div className={`p-3.5 rounded-2xl border ${
              isDeviceOffline
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
            }`}>
              <div className="flex items-center gap-2.5">
                {isDeviceOffline ? (
                  <WifiOff className="w-4 h-4 text-amber-500 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                )}
                <div className="text-xs font-bold leading-relaxed">
                  {isDeviceOffline ? (
                    <span>Your device is currently <strong>Offline</strong>. All flashcards, quizzes, audio pronunciation, and tracking work seamlessly with 0ms delay.</span>
                  ) : (
                    <span>All <strong>5,200+ Vocabulary items</strong> are cached on this device. You can turn off Wi-Fi or go into Airplane mode anytime and continue studying without interruption.</span>
                  )}
                </div>
              </div>
            </div>

            {/* 9 Module Offline Checklist */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Cached Offline Modules (9 Systems)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { icon: '📖', label: 'Core Vocabulary', count: '1,700 Words (L1, L2, L3)' },
                  { icon: '🖼️', label: 'Picture Vocabulary', count: '1,018 Visual Cards' },
                  { icon: '🌳', label: 'Root Words & Etymology', count: '30 Master Roots' },
                  { icon: '🎯', label: 'One Word Substitution', count: '1,400+ Terms' },
                  { icon: '🔥', label: 'Idioms & Phrases', count: '800+ (89 Themes)' },
                  { icon: '🔊', label: 'Homophones Mastery', count: '400 Exam Pairs' },
                  { icon: '📑', label: 'Homographs Mastery', count: '603 Groups' },
                  { icon: '🧭', label: 'Fixed Prepositions', count: '295+ Rules / 335+ Combos' },
                  { icon: '✨', label: 'SSC Special Modules', count: '8 Interactive HTML Portals' },
                ].map((mod, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base">{mod.icon}</span>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 dark:text-slate-200 block truncate">{mod.label}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{mod.count}</span>
                      </div>
                    </div>
                    <span className="text-emerald-500 font-bold shrink-0 text-xs">✓ Cached</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Offline Features Pill Bar */}
            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 text-center text-[11px]">
              <div>
                <span className="font-black text-slate-900 dark:text-white block">Device Speech</span>
                <span className="text-slate-500 text-[10px]">Native Offline Audio</span>
              </div>
              <div>
                <span className="font-black text-slate-900 dark:text-white block">Local Progress</span>
                <span className="text-slate-500 text-[10px]">Mastery & Bookmarks</span>
              </div>
              <div>
                <span className="font-black text-slate-900 dark:text-white block">0ms Latency</span>
                <span className="text-slate-500 text-[10px]">Instant Local Search</span>
              </div>
            </div>

            {/* Sync Progress or Action Button */}
            {isSyncingOffline ? (
              <div className="space-y-2 p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-center">
                <div className="flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-300">
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{syncProgressLabel || 'Syncing Vault...'}</span>
                  </span>
                  <span>{syncProgress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-sky-500 to-amber-500 transition-all duration-300"
                    style={{ width: `${syncProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3 pt-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {offlineStatus.lastSynced ? `Last verified: ${offlineStatus.lastSynced}` : 'Cache verified on device'}
                </span>
                <button
                  type="button"
                  onClick={handleManualSyncOffline}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Re-Sync / Verify Vault</span>
                </button>
              </div>
            )}

          </div>
        </div>,
        document.body
      )}

      {/* Full-Size Visual Mnemonic Image Lightbox */}
      {zoomedVocabImage && createPortal(
        <div
          className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setZoomedVocabImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Visual mnemonic for ${zoomedVocabImage.word}`}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-white dark:bg-[#0D101D] border border-[#E5E7EB] dark:border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedVocabImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-full aspect-[16/9] bg-slate-950 overflow-hidden">
              <img
                src={zoomedVocabImage.url}
                alt={`Visual memory aid for ${zoomedVocabImage.word}`}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#E5E7EB] dark:border-white/10">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white">
                    {zoomedVocabImage.word}
                  </h3>
                  <span className="text-sm sm:text-base font-semibold text-[#C2410C] dark:text-amber-300">
                    {zoomedVocabImage.hindi}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300">
                  {zoomedVocabImage.meaning}
                </p>
              </div>
              <span className="text-[11px] font-mono text-slate-400 shrink-0">
                Press Esc or click outside
              </span>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};
