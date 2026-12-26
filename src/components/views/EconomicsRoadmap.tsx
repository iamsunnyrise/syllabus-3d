import React from 'react';
import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck,
  Coins,
  Compass,
  Factory,
  Flame,
  Globe2,
  HeartHandshake,
  Landmark,
  RefreshCw,
  Scale,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  RoadmapChapterItem,
  RoadmapChapterMeta,
  RoadmapPhaseInfo,
  SubjectRoadmap,
} from './SubjectRoadmap';

export type { RoadmapChapterItem };

const ECONOMICS_PHASES: RoadmapPhaseInfo[] = [
  {
    id: 1,
    code: 'PHASE I',
    shortTitle: 'Foundations & Micro',
    fullTitle: 'Foundations & Microeconomics',
    subtitle: 'Scarcity, PPC, Elasticity, Costs & Market Structures',
    accent: '#058C94',
    accentDark: '#2DD4BF',
    gradient: 'linear-gradient(135deg, #069BA3 0%, #056A79 100%)',
    arrow: '#056F7E',
    glow: 'rgba(6, 155, 163, 0.28)',
  },
  {
    id: 2,
    code: 'PHASE II',
    shortTitle: 'Macro & Fiscal',
    fullTitle: 'Macroeconomics, Budget & Inflation',
    subtitle: 'National Income, GST, 16th FC, WPI/CPI & Core Industries',
    accent: '#0E7398',
    accentDark: '#38BDF8',
    gradient: 'linear-gradient(135deg, #0F80A8 0%, #0F5376 100%)',
    arrow: '#0F5A7D',
    glow: 'rgba(15, 128, 168, 0.28)',
  },
  {
    id: 3,
    code: 'PHASE III',
    shortTitle: 'Banking & External',
    fullTitle: 'Banking, Monetary Policy & BoP',
    subtitle: 'RBI, Money Supply M0–M4, MPC, Forex, IMF & FATF',
    accent: '#1E5278',
    accentDark: '#60A5FA',
    gradient: 'linear-gradient(135deg, #215E89 0%, #153A57 100%)',
    arrow: '#194666',
    glow: 'rgba(33, 94, 137, 0.30)',
  },
  {
    id: 4,
    code: 'PHASE IV',
    shortTitle: 'Reforms & Plans',
    fullTitle: 'Welfare, 1991 Reforms & Five-Year Plans',
    subtitle: 'Poverty Committees, LPG, Basel III, MPI, HDR 2025 & FI Index',
    accent: '#46587D',
    accentDark: '#A5B4FC',
    gradient: 'linear-gradient(135deg, #4B5F88 0%, #2E3C59 100%)',
    arrow: '#374768',
    glow: 'rgba(75, 95, 136, 0.30)',
  },
];

const ECONOMICS_META: Record<string, RoadmapChapterMeta> = {
  'ga-economics-basics-of-economy': {
    phase: 1,
    yieldTag: 'Core Base',
    readMins: 16,
    goldenFact: 'Census 2011: Primary LFPR 54.6% • Tertiary GDP 54.15%',
    watermark: 'grid',
  },
  'ga-economics-microeconomics': {
    phase: 1,
    yieldTag: 'High Yield',
    readMins: 20,
    goldenFact: 'PPC concave (↑MRT) • IC convex • e_d = 1 ⇒ Max TR',
    watermark: 'curves',
  },
  'ga-economics-microeconomics-part-2': {
    phase: 1,
    yieldTag: 'Concept Key',
    readMins: 18,
    goldenFact: 'Optimum Profit: MR = MC • Multiplier = 1 / (1 − c)',
    watermark: 'wave',
  },
  'ga-economics-national-income-part-1': {
    phase: 2,
    yieldTag: 'Most Asked',
    readMins: 16,
    goldenFact: 'GDP = C + I + G + (X − M) • GVA adopted CSO 2015',
    watermark: 'loop',
  },
  'ga-economics-national-income-part-2': {
    phase: 2,
    yieldTag: 'Most Asked',
    readMins: 18,
    goldenFact: 'NNP_FC = National Income • Base 2022–23 • India #3 PPP',
    watermark: 'bars',
  },
  'ga-economics-budget-and-taxation': {
    phase: 2,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: 'Art 112 (AFS) • GST Art 279A • 16th FC: 41% Vertical',
    watermark: 'pie',
  },
  'ga-economics-inflation-and-unemployment': {
    phase: 2,
    yieldTag: 'High Yield',
    readMins: 20,
    goldenFact: 'MPFA: CPI 4 ± 2% • WPI Base 2022–23 (excl. services)',
    watermark: 'wave',
  },
  'ga-economics-banking-system-part-1': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 25,
    goldenFact: 'RBI Nat. 1 Jan 1949 • ₹1 Note = MoF • PSL Comm. 40%',
    watermark: 'grid',
  },
  'ga-economics-banking-system-part-2': {
    phase: 3,
    yieldTag: 'High Yield',
    readMins: 18,
    goldenFact: 'M0 Base • M1 Narrow • M3 Broad • NPA > 90 days',
    watermark: 'bars',
  },
  'ga-economics-monetary-policy': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 20,
    goldenFact: 'MPC: Sec 45ZB (6 mem) • SDF Floor • MSF ≤ 2% NDTL',
    watermark: 'curves',
  },
  'ga-economics-balance-of-payments': {
    phase: 3,
    yieldTag: 'High Yield',
    readMins: 20,
    goldenFact: 'FDI ≥10%, FPI <10% • Full CA Conv. 1994 • FEMA 1999',
    watermark: 'globe',
  },
  'ga-economics-poverty': {
    phase: 4,
    yieldTag: 'Most Asked',
    readMins: 22,
    goldenFact: 'Tendulkar: ₹816/₹1000 (21.9%) • SDGs: 17 Goals / 169',
    watermark: 'pie',
  },
  'ga-economics-policies-1991-reforms': {
    phase: 4,
    yieldTag: 'Top SSC',
    readMins: 22,
    goldenFact: 'Basel III RBI: 11.5% • 1991 Gold ~67t • 1966: 36.5%',
    watermark: 'shield',
  },
  'ga-economics-five-year-plans': {
    phase: 4,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: '1st: Harrod-Domar • 2nd: Mahalanobis • HDR 2025: #130',
    watermark: 'timeline',
  },
};

function getEconomicsIcon(id: string) {
  if (id.includes('basics-of-economy')) return Scale;
  if (id.includes('microeconomics-part-2')) return Factory;
  if (id.includes('microeconomics')) return TrendingUp;
  if (id.includes('national-income-part-1')) return RefreshCw;
  if (id.includes('national-income-part-2')) return BarChart3;
  if (id.includes('budget-and-taxation')) return Landmark;
  if (id.includes('inflation-and-unemployment')) return Flame;
  if (id.includes('banking-system-part-1')) return Building2;
  if (id.includes('banking-system-part-2')) return Coins;
  if (id.includes('monetary-policy')) return SlidersHorizontal;
  if (id.includes('balance-of-payments')) return Globe2;
  if (id.includes('poverty')) return HeartHandshake;
  if (id.includes('policies-1991-reforms')) return Compass;
  if (id.includes('five-year-plans')) return CalendarCheck;
  return BookOpen;
}

interface EconomicsRoadmapProps<T extends RoadmapChapterItem> {
  topics: T[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onOpenNotes: (topic: T, lang: 'en' | 'hi') => void;
  onOpenPractice: (topic: T) => void;
  renderExpanded: (topic: T) => React.ReactNode;
}

export function EconomicsRoadmap<T extends RoadmapChapterItem>(props: EconomicsRoadmapProps<T>) {
  return (
    <SubjectRoadmap
      subjectKey="economics"
      storageKey="ssc_economics_roadmap_mastery_v1"
      kicker="ECONOMICS LEARNING PATH"
      heading="Interactive Mastery Roadmap"
      subheading="Click any ring node to mark mastered • Instant EN & हिन्दी notes + SSC PYQ quiz"
      ariaLabel="Economics chapters learning path"
      phases={ECONOMICS_PHASES}
      chapterMeta={ECONOMICS_META}
      getIcon={getEconomicsIcon}
      {...props}
    />
  );
}
