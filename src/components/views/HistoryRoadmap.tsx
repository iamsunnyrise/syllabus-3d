import React from 'react';
import {
  Anchor,
  Award,
  BookOpen,
  Coins,
  Crown,
  Feather,
  Flag,
  Flame,
  Hammer,
  Landmark,
  LayoutGrid,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  RoadmapChapterItem,
  RoadmapChapterMeta,
  RoadmapPhaseInfo,
  SubjectRoadmap,
} from './SubjectRoadmap';

const HISTORY_PHASES: RoadmapPhaseInfo[] = [
  {
    id: 1,
    code: 'PHASE I',
    shortTitle: 'Pre-History & Vedic',
    fullTitle: 'Pre-History, IVC, Vedic & Heterodox Sects',
    subtitle: 'Stone Age, Harappa, Early/Later Vedic, Jainism & Buddhism',
    accent: '#B45309',
    accentDark: '#FBBF24',
    gradient: 'linear-gradient(135deg, #C25E0A 0%, #7C2D12 100%)',
    arrow: '#9A3412',
    glow: 'rgba(194, 94, 10, 0.30)',
  },
  {
    id: 2,
    code: 'PHASE II',
    shortTitle: 'Magadha & Maurya',
    fullTitle: 'Mahajanapadas, Mauryan & Sangam Era',
    subtitle: 'H-S-N Dynasties, Ashoka Edicts, Indo-Greeks, Kushans & Sangam',
    accent: '#9F1239',
    accentDark: '#FB7185',
    gradient: 'linear-gradient(135deg, #B91C4A 0%, #6B1D14 100%)',
    arrow: '#7F1233',
    glow: 'rgba(185, 28, 74, 0.30)',
  },
  {
    id: 3,
    code: 'PHASE III',
    shortTitle: 'Gupta, Art & Cholas',
    fullTitle: 'Classical Age, Temples & Chola Empire',
    subtitle: 'Guptas, Post-Gupta Battles, UNESCO Temples & Tripartite Struggle',
    accent: '#6D28D9',
    accentDark: '#C4B5FD',
    gradient: 'linear-gradient(135deg, #6D28D9 0%, #3B0764 100%)',
    arrow: '#4C1D95',
    glow: 'rgba(109, 40, 217, 0.32)',
  },
  {
    id: 4,
    code: 'PHASE IV',
    shortTitle: 'Modern India',
    fullTitle: 'Modern Indian Freedom Struggle (1885–1947)',
    subtitle: 'Governor-Generals, National Movement & Constitutional Milestones',
    accent: '#0E7490',
    accentDark: '#38BDF8',
    gradient: 'linear-gradient(135deg, #0E7490 0%, #0E3B4B 100%)',
    arrow: '#155E75',
    glow: 'rgba(14, 116, 144, 0.30)',
  },
];

const HISTORY_META: Record<string, RoadmapChapterMeta> = {
  'ga-history-stone-age': {
    phase: 1,
    yieldTag: 'Core Base',
    readMins: 20,
    goldenFact: 'Burzahom: Dogs w/ masters • Rice: Koldihwa (7000 BC)',
    watermark: 'timeline',
  },
  'ga-history-indus-valley-civilization': {
    phase: 1,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: 'Largest: Rakhigarhi • Oldest: Bhirrana • 3 Parts: Dholavira',
    watermark: 'grid',
  },
  'ga-history-vedic-age': {
    phase: 1,
    yieldTag: 'Most Asked',
    readMins: 22,
    goldenFact: 'Priests: R-H, S-U, Y-A, A-B • Vitasta=Jhelum, Askini=Chenab',
    watermark: 'wave',
  },
  'ga-history-jainism-buddhism': {
    phase: 1,
    yieldTag: 'Top SSC',
    readMins: 26,
    goldenFact: 'Councils: R-V-P-K • Patrons: A-K-A-K • Prakrit / Pali',
    watermark: 'loop',
  },
  'ga-history-mahajanapada-magadha': {
    phase: 2,
    yieldTag: 'High Yield',
    readMins: 18,
    goldenFact: 'H-S-N Dynasties • Bhaga 1/6th tax • Hydaspes (326 BC)',
    watermark: 'bars',
  },
  'ga-history-maurya-empire': {
    phase: 2,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: 'Name Edicts: M-N-B-G • Kalinga: Edict 13 • Prinsep (1837)',
    watermark: 'shield',
  },
  'ga-history-post-maurya-empire': {
    phase: 2,
    yieldTag: 'High Yield',
    readMins: 18,
    goldenFact: 'Gold: Indo-Greek (1st), Kushans (Max) • Saka: 78 AD',
    watermark: 'pie',
  },
  'ga-history-sangam-age': {
    phase: 2,
    yieldTag: 'Most Asked',
    readMins: 18,
    goldenFact: 'Chera=Bow • Chola=Tiger • Pandya=Fish • M-K-M',
    watermark: 'curves',
  },
  'ga-history-gupta-dynasty': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 22,
    goldenFact: 'Nalanda: Kumaragupta I • 1st Sati: Eran (Bhanugupta)',
    watermark: 'pie',
  },
  'ga-history-post-gupta-dynasties': {
    phase: 3,
    yieldTag: 'High Yield',
    readMins: 20,
    goldenFact: 'Narmada 618 • Vatapi 642 • Ellora Kailasa: Krishna I',
    watermark: 'shield',
  },
  'ga-history-temple-architecture': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 22,
    goldenFact: 'Ellora 1983 (₹20) • Khajuraho/Hampi 1986 • Rani ki Vav ₹100',
    watermark: 'grid',
  },
  'ga-history-tripartite-and-cholas': {
    phase: 3,
    yieldTag: 'High Yield',
    readMins: 20,
    goldenFact: 'Vikramshila: Dharmapala • Vetti / Kadamai • Kudavolai',
    watermark: 'globe',
  },
  ga2: {
    phase: 4,
    yieldTag: 'Quick Ref',
    readMins: 12,
    goldenFact: '1885–1947 • Hastings (1st GG B) → Bentinck → Canning',
    watermark: 'timeline',
  },
};

function getHistoryIcon(id: string) {
  if (id === 'ga-history-stone-age') return Hammer;
  if (id === 'ga-history-indus-valley-civilization') return LayoutGrid;
  if (id === 'ga-history-vedic-age') return Flame;
  if (id === 'ga-history-jainism-buddhism') return Sparkles;
  if (id === 'ga-history-mahajanapada-magadha') return Swords;
  if (id === 'ga-history-maurya-empire') return Crown;
  if (id === 'ga-history-post-maurya-empire') return Coins;
  if (id === 'ga-history-sangam-age') return Feather;
  if (id === 'ga-history-gupta-dynasty') return Award;
  if (id === 'ga-history-post-gupta-dynasties') return Shield;
  if (id === 'ga-history-temple-architecture') return Landmark;
  if (id === 'ga-history-tripartite-and-cholas') return Anchor;
  if (id === 'ga2') return Flag;
  return BookOpen;
}

interface HistoryRoadmapProps<T extends RoadmapChapterItem> {
  topics: T[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onOpenNotes: (topic: T, lang: 'en' | 'hi') => void;
  onOpenPractice: (topic: T) => void;
  renderExpanded: (topic: T) => React.ReactNode;
}

export function HistoryRoadmap<T extends RoadmapChapterItem>(props: HistoryRoadmapProps<T>) {
  return (
    <SubjectRoadmap
      subjectKey="history"
      storageKey="ssc_history_roadmap_mastery_v1"
      kicker="INDIAN HISTORY LEARNING PATH"
      heading="Interactive Chronology Roadmap"
      subheading="Click any ring node to mark mastered • Stone Age to Modern India, CBT Mock & SSC PYQ quizzes"
      ariaLabel="Indian History chapters learning path"
      phases={HISTORY_PHASES}
      chapterMeta={HISTORY_META}
      getIcon={getHistoryIcon}
      {...props}
    />
  );
}
