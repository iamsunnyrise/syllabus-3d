import React from 'react';
import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck,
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
  Scale,
  SlidersHorizontal,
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

const STEP_THEMES = [
  {
    name: 'teal',
    bg: 'linear-gradient(135deg, #05939B 0%, #066F7F 100%)',
    accent: '#06919B',
    accentDark: '#2DD4BF',
    arrow: '#067382',
  },
  {
    name: 'ocean',
    bg: 'linear-gradient(135deg, #0E7498 0%, #12567A 100%)',
    accent: '#0E7498',
    accentDark: '#38BDF8',
    arrow: '#125A7F',
  },
  {
    name: 'steel',
    bg: 'linear-gradient(135deg, #1E4E6E 0%, #163952 100%)',
    accent: '#23597C',
    accentDark: '#60A5FA',
    arrow: '#1A435F',
  },
  {
    name: 'slate',
    bg: 'linear-gradient(135deg, #435473 0%, #303E59 100%)',
    accent: '#4A5D80',
    accentDark: '#93A8D1',
    arrow: '#364663',
  },
] as const;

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

export function EconomicsRoadmap<T extends RoadmapChapterItem>({
  topics,
  expandedId,
  onToggleExpand,
  onOpenNotes,
  onOpenPractice,
  renderExpanded,
}: EconomicsRoadmapProps<T>) {
  return (
    <div className="eco-roadmap-shell">
      <div className="eco-roadmap-header">
        <div className="eco-roadmap-header-copy">
          <span className="eco-roadmap-kicker">ECONOMICS LEARNING PATH</span>
          <h3 className="eco-roadmap-heading">
            Step-by-Step Master Notes Roadmap
          </h3>
        </div>
        <div className="eco-roadmap-meta">
          <span className="eco-roadmap-pill-stat">
            {topics.length} {topics.length === 1 ? 'Step' : 'Steps'}
          </span>
          <span className="eco-roadmap-pill-stat eco-roadmap-pill-accent">
            EN + हिन्दी • PYQ Quiz
          </span>
        </div>
      </div>

      <ol className="eco-roadmap-list" aria-label="Economics chapters learning path">
        {topics.map((topic, idx) => {
          const isLeft = idx % 2 === 0;
          const isFirst = idx === 0;
          const isLast = idx === topics.length - 1;
          const isExpanded = expandedId === topic.id;
          const theme = STEP_THEMES[idx % STEP_THEMES.length];
          const Icon = getChapterIcon(topic.id);
          const stepNum = getStepNumber(topic.badge, idx);
          const { heading, subtitle } = splitChapterTitle(topic.title);

          const nodeX = isLeft ? 100 : 28;
          const pathD = isLeft
            ? isFirst
              ? 'M 64 14 C 64 34, 100 40, 100 96 C 100 152, 64 158, 64 192'
              : isLast && !isExpanded
                ? 'M 64 0 C 64 34, 100 40, 100 96 C 100 148, 64 158, 64 178'
                : 'M 64 0 C 64 34, 100 40, 100 96 C 100 152, 64 158, 64 192'
            : isLast && !isExpanded
              ? 'M 64 0 C 64 34, 28 40, 28 96 C 28 148, 64 158, 64 178'
              : 'M 64 0 C 64 34, 28 40, 28 96 C 28 152, 64 158, 64 192';

          const styleVars = {
            '--step-bg': theme.bg,
            '--step-accent': theme.accent,
            '--step-accent-dark': theme.accentDark,
            '--step-arrow': theme.arrow,
          } as React.CSSProperties;

          const cardMarkup = (
            <article
              className={`eco-step-card ${isLeft ? 'eco-step-card-left' : 'eco-step-card-right'}`}
              style={styleVars}
              aria-label={`Step ${stepNum}: ${topic.title}`}
            >
              {/* Pointer triangle toward the target node */}
              <span className="eco-step-pointer" aria-hidden="true" />

              {/* Raised 3D circular icon medallion */}
              <div className="eco-step-medallion" aria-hidden="true">
                <div className="eco-step-medallion-inner">
                  <Icon className="eco-step-icon" strokeWidth={1.9} />
                </div>
              </div>

              {/* Card Text & Actions */}
              <div className="eco-step-body">
                <div className="eco-step-mobile-badge">
                  <span>STEP {stepNum}</span>
                  <span>• {topic.keyPoints.length} Modules</span>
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
              aria-hidden="true"
            >
              <span className="eco-step-label-word">STEP</span>
              <span className="eco-step-label-num">{stepNum}</span>
              <span className="eco-step-label-meta">
                {topic.keyPoints.length} Modules
              </span>
            </div>
          );

          return (
            <li key={topic.id} className="eco-roadmap-item" style={styleVars}>
              {/* Mobile left spine & target node */}
              <div className="eco-mobile-rail" aria-hidden="true">
                {!isFirst && <span className="eco-mobile-line-top" />}
                <span className="eco-mobile-dot" />
                {(!isLast || isExpanded) && <span className="eco-mobile-line-bottom" />}
              </div>

              <div className="eco-roadmap-row">
                {/* Desktop Left Track */}
                <div className="eco-roadmap-col eco-roadmap-col-left">
                  {isLeft ? cardMarkup : labelMarkup}
                </div>

                {/* Desktop Center Serpentine Dotted S-Curve */}
                <div className="eco-roadmap-spine" aria-hidden="true">
                  <svg
                    viewBox="0 0 128 192"
                    className="eco-roadmap-svg"
                    focusable="false"
                  >
                    <path
                      d={pathD}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeDasharray="0.1 12.5"
                      className="eco-spine-dots"
                    />
                    {isFirst && (
                      <circle cx="64" cy="10" r="6" className="eco-spine-anchor" />
                    )}
                    {isLast && !isExpanded && (
                      <circle cx="64" cy="182" r="6" className="eco-spine-anchor" />
                    )}
                    {/* Concentric target ring node */}
                    <circle
                      cx={nodeX}
                      cy="96"
                      r="14"
                      className="eco-node-halo"
                    />
                    <circle
                      cx={nodeX}
                      cy="96"
                      r="10.5"
                      stroke="var(--step-accent)"
                      strokeWidth="3"
                      className="eco-node-ring"
                    />
                    <circle
                      cx={nodeX}
                      cy="96"
                      r="4.8"
                      fill="var(--step-accent)"
                    />
                  </svg>
                </div>

                {/* Desktop Right Track */}
                <div className="eco-roadmap-col eco-roadmap-col-right">
                  {isLeft ? labelMarkup : cardMarkup}
                </div>
              </div>

              {/* Expandable key modules & mnemonic drawer */}
              {isExpanded && (
                <div className="eco-roadmap-expanded-wrap">
                  {!isLast && (
                    <div className="eco-expanded-connector" aria-hidden="true" />
                  )}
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
