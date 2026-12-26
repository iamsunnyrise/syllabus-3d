import React from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  BookOpen,
  Building2,
  Compass,
  Crown,
  FileText,
  Gavel,
  Globe2,
  HeartHandshake,
  History,
  Landmark,
  Network,
  Scale,
  ScrollText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  RoadmapChapterItem,
  RoadmapChapterMeta,
  RoadmapPhaseInfo,
  SubjectRoadmap,
} from './SubjectRoadmap';

const POLITY_PHASES: RoadmapPhaseInfo[] = [
  {
    id: 1,
    code: 'PHASE I',
    shortTitle: 'Foundations',
    fullTitle: 'Constitutional Foundations & Citizenship',
    subtitle: 'Making, Salient Features, Preamble, Part I & Part II',
    accent: '#B45309',
    accentDark: '#FBBF24',
    gradient: 'linear-gradient(135deg, #C25E0A 0%, #8A3A0A 100%)',
    arrow: '#92400E',
    glow: 'rgba(194, 94, 10, 0.30)',
  },
  {
    id: 2,
    code: 'PHASE II',
    shortTitle: 'Rights & DPSP',
    fullTitle: 'Fundamental Rights, DPSP & Duties',
    subtitle: 'Part III, IV, IV-A, Landmark Cases & Constitutional Amendments',
    accent: '#9F1239',
    accentDark: '#FB7185',
    gradient: 'linear-gradient(135deg, #B91C4A 0%, #730F2D 100%)',
    arrow: '#7F1233',
    glow: 'rgba(185, 28, 74, 0.30)',
  },
  {
    id: 3,
    code: 'PHASE III',
    shortTitle: 'Union & States',
    fullTitle: 'Union & State Governance',
    subtitle: 'President, VP, PM, Parliament & State Legislatures',
    accent: '#1D4ED8',
    accentDark: '#60A5FA',
    gradient: 'linear-gradient(135deg, #2563EB 0%, #172E6E 100%)',
    arrow: '#1E3A8A',
    glow: 'rgba(37, 99, 235, 0.32)',
  },
  {
    id: 4,
    code: 'PHASE IV',
    shortTitle: 'Courts & Bodies',
    fullTitle: 'Judiciary, Federalism, Bodies & History',
    subtitle: 'SC/HC, PRI/ULGs, Centre-State, Emergency, 1600–1947 & Articles',
    accent: '#0F766E',
    accentDark: '#2DD4BF',
    gradient: 'linear-gradient(135deg, #0D9488 0%, #134E4A 100%)',
    arrow: '#115E59',
    glow: 'rgba(13, 148, 136, 0.30)',
  },
];

const POLITY_META: Record<string, RoadmapChapterMeta> = {
  'ga-polity-making-constitution': {
    phase: 1,
    yieldTag: 'Core Base',
    readMins: 20,
    goldenFact: '389 → 299 seats • 284 signers (15 women) • Flag: 22 Jul 1947',
    watermark: 'timeline',
  },
  'ga-polity-salient-features-constitution': {
    phase: 1,
    yieldTag: 'Top SSC',
    readMins: 20,
    goldenFact: 'TEARS OF OLD PM (12 Sch.) • Art 254(1) • I. R. Coelho (2007)',
    watermark: 'grid',
  },
  'ga-polity-preamble': {
    phase: 1,
    yieldTag: 'Most Asked',
    readMins: 16,
    goldenFact: '5 Scholar Quotes • w.e.f. 3 Jan 1977 • All 25 Parts',
    watermark: 'shield',
  },
  'ga-polity-part1-part2-citizenship': {
    phase: 1,
    yieldTag: 'High Yield',
    readMins: 22,
    goldenFact: '100th CAA • Art 371–J • Sec 6B CAA 2019 & Sec 6A Assam',
    watermark: 'globe',
  },
  'ga-polity-fundamentals': {
    phase: 2,
    yieldTag: 'Top SSC',
    readMins: 28,
    goldenFact: 'RC Cooper • Sabarimala • Shayara Bano • AMU (2024)',
    watermark: 'shield',
  },
  'ga-polity-dpsp': {
    phase: 2,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: 'Swaran Singh (8→5/3) • Art 368 • 4 Majorities & UCC',
    watermark: 'bars',
  },
  'ga-polity-president-vice-president': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 22,
    goldenFact: 'PrEEM TReQing (Art 52–62) • 15 Presidents & 15 VPs',
    watermark: 'loop',
  },
  'ga-polity-pm-com': {
    phase: 3,
    yieldTag: 'Most Asked',
    readMins: 20,
    goldenFact: 'Art 74–78 & 165 • 91st CAA (15% cap) • 4 RS PMs',
    watermark: 'pie',
  },
  'ga-polity-parliament-part1': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 26,
    goldenFact: '30 RS + 36 LS • RPA Sec 8(1–3) • Art 105 vs 361',
    watermark: 'grid',
  },
  'ga-polity-parliament-part2': {
    phase: 3,
    yieldTag: 'Top SSC',
    readMins: 25,
    goldenFact: 'D.C. Wadhwa (1986) • 24 DRSCs • Acworth/Bibek Debroy',
    watermark: 'curves',
  },
  'ga-polity-state-legislature': {
    phase: 3,
    yieldTag: 'High Yield',
    readMins: 24,
    goldenFact: 'Part VI • KUMBAT • Art 171 • NO Joint Sitting',
    watermark: 'bars',
  },
  'ga-polity-courts-in-india': {
    phase: 4,
    yieldTag: 'Top SSC',
    readMins: 26,
    goldenFact: '25 HCs • Permanent Lok Adalat (₹1 Cr) • CAT (323A)',
    watermark: 'shield',
  },
  'ga-polity-local-government': {
    phase: 4,
    yieldTag: 'Top SSC',
    readMins: 24,
    goldenFact: '73rd/74th/97th CAAs • PESA 1996 • Ripon 1882 • A–O',
    watermark: 'loop',
  },
  'ga-polity-centre-state': {
    phase: 4,
    yieldTag: 'High Yield',
    readMins: 22,
    goldenFact: 'Art 245–279 • Sarkaria/Punchhi • 41% & 5 Zonal Councils',
    watermark: 'wave',
  },
  'ga-polity-bodies': {
    phase: 4,
    yieldTag: 'Top SSC',
    readMins: 26,
    goldenFact: 'ECI • UPSC • 16th FC • GST 279A • CAG/CVC/Lokpal',
    watermark: 'pie',
  },
  'ga-polity-emergency-uts': {
    phase: 4,
    yieldTag: 'Most Asked',
    readMins: 24,
    goldenFact: 'Art 352–360 • Bommai • Part XVII (343–351) • AMTM',
    watermark: 'globe',
  },
  'ga-polity-historical-background': {
    phase: 4,
    yieldTag: 'High Yield',
    readMins: 22,
    goldenFact: '1600–1947 • Hastings → Rajagopalachari • GoI Act 1935',
    watermark: 'timeline',
  },
  ga1: {
    phase: 4,
    yieldTag: 'Quick Ref',
    readMins: 10,
    goldenFact: 'Art 14–51A • 12 Schedules: "TEARS OF OLD PM"',
    watermark: 'grid',
  },
};

function getPolityIcon(id: string) {
  if (id === 'ga-polity-making-constitution') return ScrollText;
  if (id === 'ga-polity-salient-features-constitution') return BookMarked;
  if (id === 'ga-polity-preamble') return Award;
  if (id === 'ga-polity-part1-part2-citizenship') return Globe2;
  if (id === 'ga-polity-fundamentals') return ShieldCheck;
  if (id === 'ga-polity-dpsp') return HeartHandshake;
  if (id === 'ga-polity-president-vice-president') return Crown;
  if (id === 'ga-polity-pm-com') return Users;
  if (id === 'ga-polity-parliament-part1') return Landmark;
  if (id === 'ga-polity-parliament-part2') return Building2;
  if (id === 'ga-polity-state-legislature') return Compass;
  if (id === 'ga-polity-courts-in-india') return Gavel;
  if (id === 'ga-polity-local-government') return Scale;
  if (id === 'ga-polity-centre-state') return Network;
  if (id === 'ga-polity-bodies') return FileText;
  if (id === 'ga-polity-emergency-uts') return AlertTriangle;
  if (id === 'ga-polity-historical-background') return History;
  return BookOpen;
}

interface PolityRoadmapProps<T extends RoadmapChapterItem> {
  topics: T[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onOpenNotes: (topic: T, lang: 'en' | 'hi') => void;
  onOpenPractice: (topic: T) => void;
  renderExpanded: (topic: T) => React.ReactNode;
}

export function PolityRoadmap<T extends RoadmapChapterItem>(props: PolityRoadmapProps<T>) {
  return (
    <SubjectRoadmap
      subjectKey="polity"
      storageKey="ssc_polity_roadmap_mastery_v1"
      kicker="INDIAN POLITY LEARNING PATH"
      heading="Interactive Constitution Roadmap"
      subheading="Click any ring node to mark mastered • Master Notes, Landmark Cases & SSC PYQ quizzes"
      ariaLabel="Indian Polity chapters learning path"
      phases={POLITY_PHASES}
      chapterMeta={POLITY_META}
      getIcon={getPolityIcon}
      {...props}
    />
  );
}
