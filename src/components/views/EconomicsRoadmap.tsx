import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  ClipboardCheck,
  Coins,
  Compass,
  Factory,
  Flame,
  Globe2,
  HeartHandshake,
  Landmark,
  RefreshCw,
  RotateCcw,
  Scale,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { soundManager } from '../../utils/soundEffects';

export interface RoadmapChapterItem {
  id: string;
  subject: string;
  title: string;
  badge: string;
  htmlFile?: string;
  htmlFileHi?: string;
  quizAnchor?: string;
  keyPoints: Array<{ label: string; detail: string }>;
  summaryNote: string;
}

interface EconomicsRoadmapProps<T extends RoadmapChapterItem> {
  topics: T[];
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onOpenNotes: (topic: T, lang: 'en' | 'hi') => void;
  onOpenPractice: (topic: T) => void;
  renderExpanded: (topic: T) => React.ReactNode;
}

type PhaseId = 1 | 2 | 3 | 4;

interface PhaseInfo {
  id: PhaseId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  accent: string;
  accentDark: string;
  gradient: string;
  arrow: string;
  glow: string;
}

const PHASES: PhaseInfo[] = [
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

type WatermarkKind = 'curves' | 'bars' | 'loop' | 'pie' | 'wave' | 'grid' | 'globe' | 'shield' | 'timeline';

interface ChapterMeta {
  phase: PhaseId;
  yieldTag: string;
  readMins: number;
  goldenFact: string;
  watermark: WatermarkKind;
}

const CHAPTER_META: Record<string, ChapterMeta> = {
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

const MASTERY_STORAGE_KEY = 'ssc_economics_roadmap_mastery_v1';

function getChapterIcon(id: string) {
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

function splitChapterTitle(title: string): { heading: string; subtitle: string } {
  const parenMatch = title.match(/^(.+?)\s*\((.+)\)\s*$/);
  if (parenMatch) {
    return {
      heading: parenMatch[1].trim(),
      subtitle: parenMatch[2].trim(),
    };
  }
  const commaIdx = title.indexOf(',');
  if (commaIdx > 0) {
    return {
      heading: title.slice(0, commaIdx).trim(),
      subtitle: title.slice(commaIdx + 1).trim(),
    };
  }
  return { heading: title, subtitle: '' };
}

function getStepNumber(badge: string, fallbackIndex: number): string {
  const m = badge.match(/Chapter\s+(\d+)/i);
  const n = m ? Number(m[1]) : fallbackIndex + 1;
  return String(n).padStart(2, '0');
}

function CardWatermark({ kind }: { kind: WatermarkKind }) {
  return (
    <svg
      viewBox="0 0 180 110"
      className="eco-step-watermark"
      aria-hidden="true"
      focusable="false"
    >
      {kind === 'curves' && (
        <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 92 Q 68 82, 168 18" />
          <path d="M12 22 Q 86 30, 168 92" strokeDasharray="5 5" />
          <circle cx="90" cy="56" r="5" fill="currentColor" />
        </g>
      )}
      {kind === 'bars' && (
        <g fill="currentColor">
          <rect x="24" y="66" width="18" height="32" rx="4" />
          <rect x="52" y="48" width="18" height="50" rx="4" />
          <rect x="80" y="34" width="18" height="64" rx="4" />
          <rect x="108" y="18" width="18" height="80" rx="4" />
          <rect x="136" y="42" width="18" height="56" rx="4" />
        </g>
      )}
      {kind === 'loop' && (
        <g fill="none" stroke="currentColor" strokeWidth="2.6">
          <circle cx="90" cy="55" r="36" strokeDasharray="10 7" />
          <circle cx="90" cy="55" r="20" />
          <circle cx="126" cy="55" r="5" fill="currentColor" />
          <circle cx="54" cy="55" r="5" fill="currentColor" />
        </g>
      )}
      {kind === 'pie' && (
        <g fill="none" stroke="currentColor" strokeWidth="10">
          <circle cx="118" cy="55" r="32" strokeOpacity="0.45" />
          <path d="M118 23 A32 32 0 0 1 150 55" />
          <path d="M118 87 A32 32 0 0 1 86 55" />
        </g>
      )}
      {kind === 'wave' && (
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <path d="M6 74 Q 36 24, 68 58 T 130 50 T 174 28" />
          <path d="M6 88 Q 40 44, 78 72 T 150 62" strokeDasharray="4 6" />
        </g>
      )}
      {kind === 'grid' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20 20 H160 M20 45 H160 M20 70 H160 M20 95 H160" />
          <path d="M40 12 V100 M80 12 V100 M120 12 V100 M160 12 V100" />
        </g>
      )}
      {kind === 'globe' && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="122" cy="55" r="36" />
          <ellipse cx="122" cy="55" rx="16" ry="36" />
          <path d="M86 55 H158 M92 38 H152 M92 72 H152" />
        </g>
      )}
      {kind === 'shield' && (
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M122 14 L156 26 V54 C156 76 140 90 122 98 C104 90 88 76 88 54 V26 Z" />
          <path d="M108 55 L118 65 L138 43" />
        </g>
      )}
      {kind === 'timeline' && (
        <g fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M16 55 H164" strokeDasharray="5 5" />
          <circle cx="38" cy="55" r="8" fill="currentColor" />
          <circle cx="90" cy="55" r="8" />
          <circle cx="142" cy="55" r="8" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

export function EconomicsRoadmap<T extends RoadmapChapterItem>({
  topics,
  expandedId,
  onToggleExpand,
  onOpenNotes,
  onOpenPractice,
  renderExpanded,
}: EconomicsRoadmapProps<T>) {
  const [activePhase, setActivePhase] = useState<'all' | PhaseId>('all');
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(MASTERY_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore storage quota errors
    }
  }, [masteredIds]);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const toggleMastered = (id: string) => {
    soundManager.playClick();
    setMasteredIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const resetMastery = () => {
    soundManager.playClick();
    setMasteredIds([]);
  };

  const visibleTopics = useMemo(() => {
    if (activePhase === 'all') return topics;
    return topics.filter(t => (CHAPTER_META[t.id]?.phase ?? 1) === activePhase);
  }, [topics, activePhase]);

  const totalMastered = useMemo(
    () => topics.filter(t => masteredSet.has(t.id)).length,
    [topics, masteredSet]
  );

  const progressPct = topics.length > 0 ? Math.round((totalMastered / topics.length) * 100) : 0;
  const nextTopic = useMemo(() => topics.find(t => !masteredSet.has(t.id)) ?? null, [topics, masteredSet]);
  const nextStepNum = nextTopic ? getStepNumber(nextTopic.badge, topics.indexOf(nextTopic)) : null;

  const isFilteredBySearch = topics.length < 14;
  const showPhaseDividers = activePhase === 'all' && !isFilteredBySearch;

  const scrollToStep = (topicId: string) => {
    soundManager.playClick();
    const target = document.getElementById(`eco-step-${topicId}`);
    if (!target) {
      setActivePhase('all');
      requestAnimationFrame(() => {
        document.getElementById(`eco-step-${topicId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Ring math for circular progress SVG (r=22 => C=138.23)
  const ringCircumference = 2 * Math.PI * 22;
  const ringDashOffset = ringCircumference * (1 - progressPct / 100);

  return (
    <div className="eco-roadmap-shell">
      {/* Ambient architectural backdrop glow layers */}
      <div className="eco-roadmap-ambient" aria-hidden="true" />

      {/* COMMAND HEADER WITH LIVE MASTERY RING & CONTINUE CTA */}
      <div className="eco-roadmap-header">
        <div className="eco-roadmap-header-main">
          <div className="eco-mastery-ring-wrap" aria-label={`Progress: ${progressPct}% completed`}>
            <svg viewBox="0 0 56 56" className="eco-mastery-ring-svg" aria-hidden="true">
              <circle cx="28" cy="28" r="22" className="eco-mastery-ring-track" />
              <circle
                cx="28"
                cy="28"
                r="22"
                className="eco-mastery-ring-fill"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringDashOffset}
              />
            </svg>
            <span className="eco-mastery-ring-text">{progressPct}%</span>
          </div>

          <div className="eco-roadmap-header-copy">
            <div className="eco-roadmap-kicker-row">
              <span className="eco-roadmap-kicker">
                <Sparkles className="w-3 h-3" />
                ECONOMICS LEARNING PATH
              </span>
              <span className="eco-roadmap-done-pill">
                {totalMastered} / {topics.length} Mastered
              </span>
            </div>
            <h3 className="eco-roadmap-heading">
              Interactive Mastery Roadmap
            </h3>
            <p className="eco-roadmap-sub">
              Click any ring node to mark mastered • Instant EN &amp; हिन्दी notes + SSC PYQ quiz
            </p>
          </div>
        </div>

        <div className="eco-roadmap-header-cta">
          {nextTopic ? (
            <button
              type="button"
              onClick={() => scrollToStep(nextTopic.id)}
              className="eco-continue-btn"
            >
              <span>Continue • CH {nextStepNum}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="eco-complete-badge">
              <Check className="w-3.5 h-3.5" />
              All Chapters Mastered!
            </span>
          )}
          {totalMastered > 0 && (
            <button
              type="button"
              onClick={resetMastery}
              className="eco-reset-btn"
              title="Reset chapter completion tracker"
              aria-label="Reset progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* PHASE FILTER TABS + COMPACT 14-DOT QUICK JUMP RAIL */}
      <div className="eco-roadmap-controls">
        {!isFilteredBySearch && (
          <div className="eco-phase-tabs" role="tablist" aria-label="Economics syllabus phases">
            <button
              type="button"
              role="tab"
              aria-selected={activePhase === 'all'}
              onClick={() => {
                soundManager.playClick();
                setActivePhase('all');
              }}
              className={`eco-phase-tab ${activePhase === 'all' ? 'is-active' : ''}`}
            >
              <span>All Phases</span>
              <span className="eco-phase-count">{topics.length}</span>
            </button>
            {PHASES.map(phase => {
              const count = topics.filter(t => (CHAPTER_META[t.id]?.phase ?? 1) === phase.id).length;
              const isAct = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  style={{ '--tab-accent': phase.accent } as React.CSSProperties}
                  onClick={() => {
                    soundManager.playClick();
                    setActivePhase(phase.id);
                  }}
                  className={`eco-phase-tab ${isAct ? 'is-active' : ''}`}
                >
                  <span className="eco-phase-dot" aria-hidden="true" />
                  <span>{phase.shortTitle}</span>
                  <span className="eco-phase-count">{count}</span>
                </button>
              );
            })}
          </div>
        )}

        <nav className="eco-quick-rail" aria-label="Economics chapters quick jump">
          {topics.map((t, i) => {
            const num = getStepNumber(t.badge, i);
            const done = masteredSet.has(t.id);
            const isNext = nextTopic?.id === t.id;
            const phase = PHASES[(CHAPTER_META[t.id]?.phase ?? 1) - 1];
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => scrollToStep(t.id)}
                style={{ '--dot-accent': phase.accent } as React.CSSProperties}
                className={`eco-rail-chip ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''}`}
                title={`Jump to CH ${num}: ${t.title}${done ? ' (Mastered)' : isNext ? ' (Next Up)' : ''}`}
                aria-label={`Jump to chapter ${num}${done ? ', mastered' : isNext ? ', next up' : ''}`}
              >
                {done ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : num}
              </button>
            );
          })}
        </nav>
      </div>

      {/* SERPENTINE S-CURVE ROADMAP */}
      <ol className="eco-roadmap-list" aria-label="Economics chapters learning path">
        {visibleTopics.map((topic, idx) => {
          const isLeft = idx % 2 === 0;
          const isFirst = idx === 0;
          const isLast = idx === visibleTopics.length - 1;
          const isExpanded = expandedId === topic.id;
          const isMastered = masteredSet.has(topic.id);
          const isNextUp = nextTopic?.id === topic.id;
          const meta = CHAPTER_META[topic.id];
          const phase = PHASES[(meta?.phase ?? 1) - 1];
          const prevMeta = idx > 0 ? CHAPTER_META[visibleTopics[idx - 1].id] : undefined;
          const isPhaseStart = showPhaseDividers && (idx === 0 || prevMeta?.phase !== meta?.phase);

          const Icon = getChapterIcon(topic.id);
          const stepNum = getStepNumber(topic.badge, idx);
          const { heading, subtitle } = splitChapterTitle(topic.title);

          // Mathematically exact C1 S-curve in 156x204 viewBox:
          // half-length = 111.33, total = 222.66 => N=16 intervals => step=13.916, offset=6.958
          const pathD = isLeft
            ? 'M 78 0 C 78 44, 116 44, 116 102 C 116 160, 78 160, 78 204'
            : 'M 78 0 C 78 44, 40 44, 40 102 C 40 160, 78 160, 78 204';
          const nodeX = isLeft ? 116 : 40;

          const styleVars = {
            '--step-bg': phase.gradient,
            '--step-accent': phase.accent,
            '--step-accent-dark': phase.accentDark,
            '--step-arrow': phase.arrow,
            '--step-glow': phase.glow,
          } as React.CSSProperties;

          const cardMarkup = (
            <article
              className={`eco-step-card ${isLeft ? 'eco-step-card-left' : 'eco-step-card-right'} ${isMastered ? 'is-mastered' : ''} ${isNextUp ? 'is-next-up' : ''}`}
              style={styleVars}
              aria-label={`Step ${stepNum}: ${topic.title}`}
            >
              {/* Soft internal diagonal micro-chart watermark */}
              {meta && <CardWatermark kind={meta.watermark} />}

              {/* Pointer triangle aiming directly into the concentric node ring */}
              <span className="eco-step-pointer" aria-hidden="true" />

              {/* Raised 3D circular icon medallion */}
              <div className="eco-step-medallion" aria-hidden="true">
                <div className="eco-step-medallion-inner">
                  <Icon className="eco-step-icon" strokeWidth={1.9} />
                </div>
                {isMastered && (
                  <span className="eco-medallion-done">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>

              {/* Card Text & Actions */}
              <div className="eco-step-body">
                <div className="eco-step-mobile-badge">
                  <span>STEP {stepNum}</span>
                  {isNextUp && <span className="eco-inline-next">NEXT UP</span>}
                  {isMastered && <span className="eco-inline-done">DONE</span>}
                  {meta && <span>• {meta.readMins} min</span>}
                </div>

                <h4 className="eco-step-title" title={topic.title}>
                  {heading}
                </h4>
                {subtitle && (
                  <p className="eco-step-subtitle" title={subtitle}>
                    {subtitle}
                  </p>
                )}

                <div className="eco-step-actions">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      onOpenNotes(topic, 'en');
                    }}
                    className="eco-step-btn eco-step-btn-notes"
                    aria-label={`Open English Notes for ${heading}`}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Notes</span>
                  </button>

                  {topic.htmlFileHi && (
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        onOpenNotes(topic, 'hi');
                      }}
                      className="eco-step-btn eco-step-btn-hi"
                      aria-label={`Open Hindi Notes for ${heading}`}
                    >
                      <span>हिन्दी</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      onOpenPractice(topic);
                    }}
                    className="eco-step-btn eco-step-btn-practice"
                    aria-label={`Practice quiz for ${heading}`}
                  >
                    <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Practice</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playClick();
                      onToggleExpand(topic.id);
                    }}
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? `Hide modules for ${heading}` : `Show modules for ${heading}`}
                    title={isExpanded ? 'Hide key modules' : 'Preview key modules & mnemonic'}
                    className={`eco-step-btn-expand ${isExpanded ? 'is-open' : ''}`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          );

          const labelMarkup = (
            <div
              className={`eco-step-label ${isLeft ? 'eco-step-label-right' : 'eco-step-label-left'}`}
              style={styleVars}
            >
              <div className="eco-step-label-top">
                <span className="eco-step-label-word">STEP</span>
                {isNextUp && <span className="eco-next-badge">NEXT UP</span>}
                {isMastered && <span className="eco-done-badge">MASTERED</span>}
                {!isNextUp && !isMastered && meta && (
                  <span className="eco-yield-badge">{meta.yieldTag}</span>
                )}
              </div>

              <div className="eco-step-label-num-row">
                <span className="eco-step-label-num">{stepNum}</span>
                <span className="eco-step-label-meta">
                  {topic.keyPoints.length} Modules{meta ? ` • ${meta.readMins}m` : ''}
                </span>
              </div>

              {meta && (
                <div className="eco-golden-fact">
                  <span className="eco-golden-dot" aria-hidden="true" />
                  <span>{meta.goldenFact}</span>
                </div>
              )}
            </div>
          );

          return (
            <li
              key={topic.id}
              id={`eco-step-${topic.id}`}
              className={`eco-roadmap-item ${isMastered ? 'is-mastered' : ''} ${isNextUp ? 'is-next-up' : ''}`}
              style={styleVars}
            >
              {isPhaseStart && (
                <div className="eco-phase-divider" role="presentation">
                  <span className="eco-phase-divider-line" />
                  <div className="eco-phase-divider-pill">
                    <span className="eco-phase-divider-code">{phase.code}</span>
                    <span className="eco-phase-divider-title">{phase.fullTitle}</span>
                  </div>
                  <span className="eco-phase-divider-line" />
                </div>
              )}

              {/* Mobile left rail & interactive mastery toggle dot */}
              <div className="eco-mobile-rail">
                {!isFirst && <span className="eco-mobile-line-top" aria-hidden="true" />}
                <button
                  type="button"
                  onClick={() => toggleMastered(topic.id)}
                  aria-pressed={isMastered}
                  aria-label={isMastered ? `Unmark ${heading} as mastered` : `Mark ${heading} as mastered`}
                  className={`eco-mobile-dot ${isMastered ? 'is-done' : ''} ${isNextUp ? 'is-next' : ''}`}
                >
                  {isMastered && <Check className="w-3 h-3 stroke-[3]" />}
                </button>
                {(!isLast || isExpanded) && <span className="eco-mobile-line-bottom" aria-hidden="true" />}
              </div>

              <div className="eco-roadmap-row">
                {/* Desktop Left Track */}
                <div className="eco-roadmap-col eco-roadmap-col-left">
                  {isLeft ? cardMarkup : labelMarkup}
                </div>

                {/* Desktop Center Mathematically Exact S-Curve Spine + Clickable Mastery Node */}
                <div className="eco-roadmap-spine">
                  <svg
                    viewBox="0 0 156 204"
                    className="eco-roadmap-svg"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d={pathD}
                      fill="none"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeDasharray="0.01 13.916"
                      strokeDashoffset="6.958"
                      className={`eco-spine-dots ${isMastered ? 'is-lit' : ''}`}
                    />
                    {isMastered && (
                      <path
                        d={pathD}
                        fill="none"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="eco-spine-glow-rail"
                      />
                    )}
                    {isFirst && <circle cx="78" cy="7" r="4.5" className="eco-spine-anchor" />}
                    {isLast && !isExpanded && <circle cx="78" cy="197" r="4.5" className="eco-spine-anchor" />}
                  </svg>

                  {/* Interactive Concentric Target Node Button */}
                  <button
                    type="button"
                    onClick={() => toggleMastered(topic.id)}
                    aria-pressed={isMastered}
                    aria-label={
                      isMastered
                        ? `Chapter ${stepNum} ${heading} mastered — click to unmark`
                        : `Mark chapter ${stepNum} ${heading} as mastered`
                    }
                    title={isMastered ? 'Mastered! Click to unmark' : 'Click to mark chapter as mastered'}
                    style={{ insetInlineStart: `${(nodeX / 156) * 100}%` }}
                    className={`eco-node-btn ${isMastered ? 'is-done' : ''} ${isNextUp ? 'is-next' : ''}`}
                  >
                    <span className="eco-node-btn-core">
                      {isMastered && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>
                </div>

                {/* Desktop Right Track */}
                <div className="eco-roadmap-col eco-roadmap-col-right">
                  {isLeft ? labelMarkup : cardMarkup}
                </div>
              </div>

              {/* Expandable key modules & mnemonic drawer */}
              {isExpanded && (
                <div className="eco-roadmap-expanded-wrap">
                  {!isLast && <div className="eco-expanded-connector" aria-hidden="true" />}
                  <div className="eco-roadmap-expanded-panel">
                    {renderExpanded(topic)}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
