import React, { useMemo } from 'react';
import {
  Sparkles,
  Layers,
  Award,
  Timer,
  Target,
  TrendingUp,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export interface CircularMetricItem {
  id: string;
  label: string;
  subtext?: string;
  topValue: string | number;
  bottomValue: string | number;
  colorTheme: 'slate' | 'indigo' | 'amber' | 'rose' | 'sky' | 'emerald';
  badgeTag?: string;
  progressPercent?: number; // 0 to 100 for SVG circular progress meter
  icon?: React.ReactNode;
  interactiveHint?: string;
  onClick?: () => void;
}

export interface SyllabusCircularProgressWidgetProps {
  title?: string;
  subtitle?: string;
  completionText?: string;
  completionPercentage?: number;
  items: CircularMetricItem[];
  className?: string;
  onOverallClick?: () => void;
}

interface ThemeVisualConfig {
  gradient: [string, string];
  glow: string;
  ambientBlob: string;
  barClass: string;
  trackColor: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  badge: string;
  cardSurface: string;
  cardHover: string;
  defaultIcon: React.ReactNode;
}

const getThemeConfig = (theme: CircularMetricItem['colorTheme']): ThemeVisualConfig => {
  switch (theme) {
    case 'amber':
      return {
        gradient: ['#FBBF24', '#EA580C'],
        glow: 'rgba(245, 158, 11, 0.35)',
        ambientBlob: 'bg-amber-500/12 dark:bg-amber-500/10',
        barClass: 'from-amber-400 to-orange-500',
        trackColor: 'text-amber-500/15 dark:text-amber-400/15',
        accentText: 'text-amber-600 dark:text-amber-400',
        accentBg: 'bg-amber-500/12 dark:bg-amber-500/15',
        accentBorder: 'border-amber-500/35 dark:border-amber-400/30',
        badge: 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30',
        cardSurface: 'from-amber-50/60 via-white to-white dark:from-amber-950/15 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10',
        defaultIcon: <Layers className="w-4 h-4 text-amber-500" />
      };
    case 'rose':
      return {
        gradient: ['#FB7185', '#E11D48'],
        glow: 'rgba(244, 63, 94, 0.35)',
        ambientBlob: 'bg-rose-500/12 dark:bg-rose-500/10',
        barClass: 'from-rose-400 to-pink-600',
        trackColor: 'text-rose-500/15 dark:text-rose-400/15',
        accentText: 'text-rose-600 dark:text-rose-400',
        accentBg: 'bg-rose-500/12 dark:bg-rose-500/15',
        accentBorder: 'border-rose-500/35 dark:border-rose-400/30',
        badge: 'bg-rose-500/12 text-rose-800 dark:text-rose-300 border-rose-500/30',
        cardSurface: 'from-rose-50/60 via-white to-white dark:from-rose-950/15 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-rose-500/50 hover:shadow-lg hover:shadow-rose-500/10',
        defaultIcon: <Award className="w-4 h-4 text-rose-500" />
      };
    case 'sky':
      return {
        gradient: ['#38BDF8', '#2563EB'],
        glow: 'rgba(14, 165, 233, 0.35)',
        ambientBlob: 'bg-sky-500/12 dark:bg-sky-500/10',
        barClass: 'from-sky-400 to-blue-600',
        trackColor: 'text-sky-500/15 dark:text-sky-400/15',
        accentText: 'text-sky-600 dark:text-sky-400',
        accentBg: 'bg-sky-500/12 dark:bg-sky-500/15',
        accentBorder: 'border-sky-500/35 dark:border-sky-400/30',
        badge: 'bg-sky-500/12 text-sky-800 dark:text-sky-300 border-sky-500/30',
        cardSurface: 'from-sky-50/60 via-white to-white dark:from-sky-950/15 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10',
        defaultIcon: <Timer className="w-4 h-4 text-sky-500" />
      };
    case 'emerald':
      return {
        gradient: ['#34D399', '#059669'],
        glow: 'rgba(16, 185, 129, 0.35)',
        ambientBlob: 'bg-emerald-500/12 dark:bg-emerald-500/10',
        barClass: 'from-emerald-400 to-teal-500',
        trackColor: 'text-emerald-500/15 dark:text-emerald-400/15',
        accentText: 'text-emerald-600 dark:text-emerald-400',
        accentBg: 'bg-emerald-500/12 dark:bg-emerald-500/15',
        accentBorder: 'border-emerald-500/35 dark:border-emerald-400/30',
        badge: 'bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
        cardSurface: 'from-emerald-50/60 via-white to-white dark:from-emerald-950/15 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10',
        defaultIcon: <Target className="w-4 h-4 text-emerald-500" />
      };
    case 'indigo':
      return {
        gradient: ['#818CF8', '#4F46E5'],
        glow: 'rgba(99, 102, 241, 0.35)',
        ambientBlob: 'bg-indigo-500/12 dark:bg-indigo-500/10',
        barClass: 'from-indigo-400 to-violet-600',
        trackColor: 'text-indigo-500/15 dark:text-indigo-400/15',
        accentText: 'text-indigo-600 dark:text-indigo-400',
        accentBg: 'bg-indigo-500/12 dark:bg-indigo-500/15',
        accentBorder: 'border-indigo-500/35 dark:border-indigo-400/30',
        badge: 'bg-indigo-500/12 text-indigo-800 dark:text-indigo-300 border-indigo-500/30',
        cardSurface: 'from-indigo-50/60 via-white to-white dark:from-indigo-950/15 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10',
        defaultIcon: <TrendingUp className="w-4 h-4 text-indigo-500" />
      };
    case 'slate':
    default:
      return {
        gradient: ['#94A3B8', '#475569'],
        glow: 'rgba(100, 116, 139, 0.3)',
        ambientBlob: 'bg-slate-500/10',
        barClass: 'from-slate-400 to-slate-600',
        trackColor: 'text-slate-500/15 dark:text-slate-400/15',
        accentText: 'text-slate-900 dark:text-white',
        accentBg: 'bg-slate-500/10 dark:bg-slate-500/15',
        accentBorder: 'border-slate-500/30',
        badge: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25',
        cardSurface: 'from-slate-50/80 via-white to-white dark:from-slate-900/40 dark:via-[#16192C] dark:to-[#131626]',
        cardHover: 'hover:border-slate-400 dark:hover:border-slate-500 hover:shadow-lg',
        defaultIcon: <Sparkles className="w-4 h-4 text-slate-500" />
      };
  }
};

function computeItemPercent(item: CircularMetricItem, overallPct: number): number {
  if (typeof item.progressPercent === 'number') {
    return Math.min(100, Math.max(0, item.progressPercent));
  }
  if (item.id === 'completion-rate' || item.id === 'chapter-mastery' || item.id === 'subject-mastery') {
    return Math.min(100, Math.max(0, overallPct));
  }
  if (item.id === 'mastered-topics') {
    const top = Number(item.topValue) || 0;
    const bottom = Number(item.bottomValue) || 0;
    return bottom > 0 ? Math.min(100, Math.round((top / bottom) * 100)) : 0;
  }
  if (item.id === 'total-topics' || item.id === 'chapter-topics' || item.id === 'total-chapters' || item.id === 'subject-topics') {
    return Number(item.topValue) > 0 ? 100 : 0;
  }
  if (item.id === 'exam-runway') {
    const days = Number(item.topValue) || 0;
    return days > 0 ? Math.min(100, Math.max(15, Math.round((days / 180) * 100))) : 0;
  }
  return 0;
}

export const SyllabusCircularProgressWidget: React.FC<SyllabusCircularProgressWidgetProps> = ({
  title = 'SYLLABUS PROGRESS',
  subtitle,
  completionText,
  completionPercentage,
  items,
  className = '',
  onOverallClick
}) => {
  const calculatedPercentage = useMemo(() => {
    if (typeof completionPercentage === 'number') return completionPercentage;
    const rateItem = items.find(
      i => i.id === 'completion-rate' || i.id === 'chapter-mastery' || i.id === 'subject-mastery'
    );
    if (rateItem) {
      const parsed = parseFloat(String(rateItem.topValue).replace('%', ''));
      if (!Number.isNaN(parsed)) return parsed;
    }
    const masteredItem = items.find(i => i.id === 'mastered-topics');
    if (masteredItem) {
      const top = Number(masteredItem.topValue) || 0;
      const bottom = Number(masteredItem.bottomValue) || 0;
      return bottom > 0 ? Math.round((top / bottom) * 100) : 0;
    }
    return 0;
  }, [completionPercentage, items]);

  const clampedOverall = Math.min(100, Math.max(0, calculatedPercentage));

  return (
    <section
      aria-label={title}
      className={`relative overflow-hidden rounded-3xl p-4 sm:p-6 bg-white/95 dark:bg-[#0D101E]/95 warm-cream:bg-[#FFFDF8] border border-slate-200/90 dark:border-white/10 shadow-md dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-all duration-300 print:hidden ${className}`}
    >
      {/* Top Aurora Accent Hairline */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-amber-400 via-rose-500 via-sky-400 to-emerald-400 opacity-95" />

      {/* Soft Ambient Mesh Highlights */}
      <div className="absolute -top-24 -left-24 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Executive Header + Overall Progress Track */}
      <div className="relative z-10 space-y-3.5 pb-4 sm:pb-5 border-b border-slate-200/75 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 ring-2 ring-emerald-400/30" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xs sm:text-sm font-black tracking-wider text-slate-900 dark:text-white uppercase truncate">
                  {title}
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-mono">
                  Live Tracker
                </span>
              </div>
              {subtitle && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {completionText && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 font-mono tabular-nums">
                  {completionText}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onOverallClick}
              disabled={!onOverallClick}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-mono font-black text-xs sm:text-sm shadow-sm shadow-emerald-500/20 tabular-nums ${
                onOverallClick ? 'cursor-pointer hover:brightness-110 active:scale-95 transition-all' : 'cursor-default'
              }`}
            >
              <span>{clampedOverall}%</span>
            </button>
          </div>
        </div>

        {/* High-Craft Overall Progress Rail with Milestone Markers */}
        <div className="relative pt-0.5">
          <div className="h-2.5 w-full bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden relative border border-slate-200/60 dark:border-white/[0.06]">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-rose-500 via-sky-400 to-emerald-400 rounded-full transition-all duration-1000 ease-out relative shadow-[0_0_12px_rgba(16,185,129,0.45)]"
              style={{ width: `${clampedOverall > 0 ? Math.max(clampedOverall, 2) : 0}%` }}
            >
              {clampedOverall > 0 && (
                <div className="absolute right-0 top-0 bottom-0 w-3 bg-white/75 rounded-full blur-[1px]" />
              )}
            </div>
            {/* Milestone ticks (25%, 50%, 75%) */}
            {[25, 50, 75].map(mark => (
              <span
                key={mark}
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-px bg-slate-300/60 dark:bg-white/15 pointer-events-none"
                style={{ left: `${mark}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 4 Interactive Bento KPI Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 pt-4 items-stretch">
        {items.map((item, index) => {
          const theme = getThemeConfig(item.colorTheme);
          const radius = 23;
          const circumference = 2 * Math.PI * radius;
          const clampedPercent = computeItemPercent(item, clampedOverall);
          const strokeDashoffset = circumference - (clampedPercent / 100) * circumference;
          const gradientId = `bento-gauge-grad-${item.id}-${index}`;
          const isInteractive = Boolean(item.onClick);

          const cardClasses = `relative overflow-hidden flex flex-col justify-between text-left p-4 sm:p-5 rounded-2xl bg-gradient-to-br ${theme.cardSurface} border border-slate-200/85 dark:border-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-200 group min-w-0 ${
            theme.cardHover
          } ${
            isInteractive
              ? 'cursor-pointer hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
              : ''
          }`;

          const cardInner = (
            <>
              {/* Subtle Corner Radial Tint */}
              <div
                aria-hidden="true"
                className={`absolute -top-10 -right-10 w-28 h-28 ${theme.ambientBlob} rounded-full blur-2xl pointer-events-none opacity-75 group-hover:opacity-100 transition-opacity`}
              />

              {/* Top Header Row: Badge Tag + Icon Tile */}
              <div className="relative z-10 w-full flex items-center justify-between gap-2 mb-3.5">
                <span
                  className={`text-[10px] font-black uppercase font-mono tracking-wider px-2.5 py-1 rounded-lg border ${theme.badge}`}
                >
                  {item.badgeTag || (index === 0 ? 'Curriculum' : index === 1 ? 'Mastery' : index === 2 ? 'Runway' : 'Overall')}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl ${theme.accentBg} ${theme.accentBorder} border flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform duration-200`}
                >
                  {item.icon || theme.defaultIcon}
                </div>
              </div>

              {/* Hero KPI Row: Big Typography Value + Crisp SVG Progress Ring */}
              <div className="relative z-10 w-full flex items-center justify-between gap-3 my-0.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span
                      className={`text-[clamp(1.65rem,1.35rem+0.85vw,2.2rem)] font-black tracking-tight leading-none ${theme.accentText} tabular-nums`}
                    >
                      {item.topValue}
                    </span>
                    <span className="text-xs sm:text-[13px] font-bold font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.bottomValue}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-[15px] font-black text-slate-900 dark:text-white tracking-tight truncate mt-2 leading-tight">
                    {item.label}
                  </h4>
                  {item.subtext && (
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate mt-0.5 leading-snug">
                      {item.subtext}
                    </p>
                  )}
                </div>

                {/* Compact High-Glow Radial Meter */}
                <div className="relative shrink-0 flex items-center justify-center">
                  <svg
                    className="w-14 h-14 sm:w-16 sm:h-16 transform -rotate-90"
                    viewBox="0 0 60 60"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={theme.gradient[0]} />
                        <stop offset="100%" stopColor={theme.gradient[1]} />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="30"
                      cy="30"
                      r={radius}
                      strokeWidth="4.5"
                      fill="none"
                      stroke="currentColor"
                      className={theme.trackColor}
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r={radius}
                      strokeWidth="4.8"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      fill="none"
                      stroke={`url(#${gradientId})`}
                      style={{
                        transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                        filter: `drop-shadow(0 2px 6px ${theme.glow})`
                      }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono font-black text-slate-800 dark:text-slate-200 tabular-nums pointer-events-none">
                    {item.id === 'exam-runway' && clampedPercent === 0 ? '--' : `${Math.round(clampedPercent)}%`}
                  </span>
                </div>
              </div>

              {/* Card Bottom Rail & Interactive CTA Pill */}
              <div className="relative z-10 w-full mt-3.5 pt-3 border-t border-slate-200/70 dark:border-white/[0.06] space-y-2">
                <div className="h-1 w-full rounded-full bg-slate-200/70 dark:bg-white/[0.06] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${theme.barClass} transition-all duration-700`}
                    style={{ width: `${clampedPercent > 0 ? Math.max(clampedPercent, 4) : 0}%` }}
                  />
                </div>

                {isInteractive && (
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    <span>{item.interactiveHint || 'Tap to manage'}</span>
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-md ${theme.accentBg} ${theme.accentText} group-hover:translate-x-0.5 transition-transform`}>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                )}
              </div>
            </>
          );

          return isInteractive ? (
            <button key={item.id} type="button" onClick={item.onClick} className={cardClasses}>
              {cardInner}
            </button>
          ) : (
            <article key={item.id} className={cardClasses}>
              {cardInner}
            </article>
          );
        })}
      </div>
    </section>
  );
};
