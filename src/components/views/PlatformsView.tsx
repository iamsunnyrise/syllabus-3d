import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  ExternalLink,
  Bookmark,
  Sparkles,
  GraduationCap,
  FileCheck2,
  BookOpen,
  Globe,
  Copy,
  Check,
  Trash2,
  Edit2,
  KeyRound,
  ArrowUpRight,
  Layers,
  PenTool,
  Filter,
  X
} from 'lucide-react';
import { ExternalPlatform, PlatformCategory } from '../../types/syllabus';
import { useSyllabus } from '../../context/SyllabusContext';
import { AddPlatformModal } from '../modals/AddPlatformModal';
import { SectionBadgeIcon } from '../common/SectionBadgeIcon';
import { soundManager } from '../../utils/soundEffects';
import { useTheme } from '../../context/ThemeContext';
import {
  detectExamTrack,
  detectPlatformTrack,
  EXAM_TRACKS,
  ExamTrackCategory
} from '../../data/examPlatformPresets';

export const getTrackBadgeClass = (track: ExamTrackCategory): string => {
  switch (track) {
    case 'coding':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
    case 'ssc':
      return 'bg-orange-500/10 dark:bg-[#1B1B1B] text-orange-800 dark:text-[#FCEB3A] border-orange-500/25 dark:border-[#3F3F3F]';
    case 'banking':
      return 'bg-amber-500/10 dark:bg-[#1B1B1B] text-amber-800 dark:text-[#D4D4D4] border-amber-500/25 dark:border-[#3F3F3F]';
    case 'upsc':
      return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25';
    case 'railway':
      return 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25';
    case 'defence':
      return 'bg-green-500/10 text-green-700 dark:text-green-300 border-green-500/25';
    default:
      return 'bg-orange-50/80 dark:bg-slate-500/10 text-stone-700 dark:text-slate-300 border-orange-200/70 dark:border-slate-500/25';
  }
};

export const stripEmojis = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}✨⭐📚📝🔍🔥🎓🏛️📖📊▶️🏆💻🔬📐🧠🌐🚀✈️]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
};

export const formatTitleCase = (str: string): string => {
  if (!str) return '';
  const trimmed = str.trim();
  if (trimmed.length <= 2) return trimmed.toUpperCase();
  if (trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) {
    return trimmed
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  return trimmed;
};

export interface BrandTheme {
  name: string;
  brandColor: string;
  bannerGradient: string;
  buttonBg?: string;
  buttonStyle?: React.CSSProperties;
  buttonTextColor: string;
  buttonShadow: string;
  renderIcon: (className?: string) => React.ReactNode;
}

export function adjustHexColor(hex: string, amount: number): string {
  try {
    let cleanHex = hex.replace('#', '');
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split('').map(c => c + c).join('');
    }
    const num = parseInt(cleanHex, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00ff) + amount;
    let b = (num & 0x0000ff) + amount;
    r = Math.min(255, Math.max(0, r));
    g = Math.min(255, Math.max(0, g));
    b = Math.min(255, Math.max(0, b));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  } catch {
    return hex;
  }
}

export interface InfographicTheme {
  gradient: string;
  color: string;
  lightBg: string;
}

export const INFOGRAPHIC_STEP_THEMES: InfographicTheme[] = [
  {
    gradient: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 55%, #D97706 100%)',
    color: '#D97706',
    lightBg: '#FEF3C7'
  },
  {
    gradient: 'linear-gradient(135deg, #FB923C 0%, #F97316 55%, #EA580C 100%)',
    color: '#EA580C',
    lightBg: '#FFEDD5'
  },
  {
    gradient: 'linear-gradient(135deg, #F472B6 0%, #EC4899 55%, #DB2777 100%)',
    color: '#DB2777',
    lightBg: '#FCE7F3'
  },
  {
    gradient: 'linear-gradient(135deg, #A3E635 0%, #84CC16 55%, #65A30D 100%)',
    color: '#65A30D',
    lightBg: '#ECFCCB'
  },
  {
    gradient: 'linear-gradient(135deg, #2DD4BF 0%, #14B8A6 55%, #0D9488 100%)',
    color: '#0D9488',
    lightBg: '#CCFBF1'
  }
];

export const getBrandTheme = (
  rawUrl: string,
  rawName: string,
  fallbackColor?: string,
  customIcon?: string
): BrandTheme => {
  const url = (rawUrl || '').toLowerCase();
  const name = (rawName || '').toLowerCase();

  // 0. The Pundits
  if (url.includes('thepunditsofficial.in') || url.includes('thepundits') || name.includes('the pundits') || name.includes('pundits')) {
    return {
      name: 'The Pundits',
      brandColor: '#2563EB',
      bannerGradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #60A5FA 100%)',
      buttonBg: 'bg-blue-600 hover:bg-blue-700',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(37,99,235,0.45)]',
      renderIcon: (cls) => (
        <FileCheck2 className={cls || 'w-6 h-6 stroke-[2]'} />
      )
    };
  }

  // 1. Instagram
  if (url.includes('instagram.com') || name.includes('instagram') || name.includes('insta')) {
    return {
      name: 'Instagram',
      brandColor: '#E1306C',
      bannerGradient: 'linear-gradient(135deg, #833AB4 0%, #C13584 35%, #E1306C 65%, #FD1D1D 85%, #F56040 100%)',
      buttonBg: 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#FD1D1D] hover:opacity-90',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(225,48,108,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
        </svg>
      )
    };
  }

  // 2. Pinterest
  if (url.includes('pinterest.com') || url.includes('pin.it') || name.includes('pinterest')) {
    return {
      name: 'Pinterest',
      brandColor: '#E60023',
      bannerGradient: 'linear-gradient(135deg, #990014 0%, #BD081C 50%, #E60023 100%)',
      buttonBg: 'bg-[#E60023] hover:bg-[#B80018]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(230,0,35,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
        </svg>
      )
    };
  }

  // 3. LinkedIn
  if (url.includes('linkedin.com') || name.includes('linkedin')) {
    return {
      name: 'LinkedIn',
      brandColor: '#0A66C2',
      bannerGradient: 'linear-gradient(135deg, #003668 0%, #004182 45%, #0A66C2 100%)',
      buttonBg: 'bg-[#0A66C2] hover:bg-[#004182]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(10,102,194,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    };
  }

  // 4. X / Twitter
  if (url.includes('x.com') || url.includes('twitter.com') || name === 'x' || name.includes('twitter')) {
    return {
      name: 'X (Twitter)',
      brandColor: '#0F1419',
      bannerGradient: 'linear-gradient(135deg, #000000 0%, #0F1419 55%, #1E293B 100%)',
      buttonBg: 'bg-[#0F1419] hover:bg-black dark:bg-white dark:hover:bg-slate-200',
      buttonTextColor: 'text-white dark:text-black',
      buttonShadow: 'shadow-[0_4px_16px_rgba(0,0,0,0.5)] dark:shadow-[0_4px_16px_rgba(255,255,255,0.25)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    };
  }

  // 5. Screener (screener.in)
  if (url.includes('screener.in') || name.includes('screener')) {
    return {
      name: 'Screener',
      brandColor: '#0284C7',
      bannerGradient: 'linear-gradient(135deg, #034E7B 0%, #0284C7 60%, #38BDF8 100%)',
      buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(2,132,199,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
          <path d="M3 13l5-5 4 4 8-8" strokeWidth="2.5" />
          <polyline points="15 4 20 4 20 9" strokeWidth="2.5" />
        </svg>
      )
    };
  }

  // 6. Tradewise (Paper Trading / Stock Terminal)
  if (url.includes('tradewise') || name.includes('tradewise')) {
    return {
      name: 'Tradewise',
      brandColor: '#6366F1',
      bannerGradient: 'linear-gradient(135deg, #3730A3 0%, #6366F1 50%, #06B6D4 100%)',
      buttonBg: 'bg-[#6366F1] hover:bg-[#4F46E5]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(99,102,241,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="6" y1="3" x2="6" y2="7" />
          <rect x="4.5" y="7" width="3" height="7" rx="0.5" fill="currentColor" fillOpacity="0.4" />
          <line x1="6" y1="14" x2="6" y2="19" />
          <line x1="12" y1="2" x2="12" y2="5" />
          <rect x="10.5" y="5" width="3" height="11" rx="0.5" fill="currentColor" />
          <line x1="12" y1="16" x2="12" y2="21" />
          <line x1="18" y1="5" x2="18" y2="9" />
          <rect x="16.5" y="9" width="3" height="6" rx="0.5" fill="currentColor" fillOpacity="0.4" />
          <line x1="18" y1="15" x2="18" y2="20" />
        </svg>
      )
    };
  }

  // 7. YouTube
  if (url.includes('youtube.com') || url.includes('youtu.be') || name.includes('youtube')) {
    return {
      name: 'YouTube',
      brandColor: '#FF0000',
      bannerGradient: 'linear-gradient(135deg, #8B0000 0%, #CC0000 50%, #FF0000 100%)',
      buttonBg: 'bg-[#FF0000] hover:bg-[#CC0000]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(255,0,0,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    };
  }

  // 8. TradingView
  if (url.includes('tradingview.com') || name.includes('tradingview')) {
    return {
      name: 'TradingView',
      brandColor: '#2962FF',
      bannerGradient: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #2962FF 100%)',
      buttonBg: 'bg-[#2962FF] hover:bg-[#1D4ED8]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(41,98,255,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M3 4h3v16H3zm6 5h3v11H9zm6-3h3v14h-3zm6 6h3v8h-3z" />
        </svg>
      )
    };
  }

  // 9. Telegram
  if (url.includes('t.me') || url.includes('telegram.org') || name.includes('telegram')) {
    return {
      name: 'Telegram',
      brandColor: '#229ED9',
      bannerGradient: 'linear-gradient(135deg, #006699 0%, #229ED9 60%, #5BC0EB 100%)',
      buttonBg: 'bg-[#229ED9] hover:bg-[#0088CC]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(34,158,217,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
      )
    };
  }

  // 10. Physics Wallah
  if (url.includes('pw.live') || name.includes('physics wallah') || name.includes('physicswallah') || /\bpw\b/i.test(name)) {
    return {
      name: 'Physics Wallah',
      brandColor: '#5A4FCF',
      bannerGradient: 'linear-gradient(135deg, #312E81 0%, #5A4FCF 60%, #818CF8 100%)',
      buttonBg: 'bg-[#5A4FCF] hover:bg-[#4338CA]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(90,79,207,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      )
    };
  }

  // 11. Careerwill
  if (url.includes('careerwill.com') || name.includes('careerwill')) {
    return {
      name: 'Careerwill',
      brandColor: '#E11D48',
      bannerGradient: 'linear-gradient(135deg, #881337 0%, #E11D48 60%, #FB7185 100%)',
      buttonBg: 'bg-[#E11D48] hover:bg-[#BE123C]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(225,29,72,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
        </svg>
      )
    };
  }

  // 12. Testbook
  if (url.includes('testbook.com') || name.includes('testbook')) {
    return {
      name: 'Testbook',
      brandColor: '#0284C7',
      bannerGradient: 'linear-gradient(135deg, #075985 0%, #0284C7 60%, #38BDF8 100%)',
      buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(2,132,199,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="M9 15l2 2 4-4" strokeWidth="2.5" />
        </svg>
      )
    };
  }

  // 13. Oliveboard
  if (url.includes('oliveboard.in') || name.includes('oliveboard')) {
    return {
      name: 'Oliveboard',
      brandColor: '#16A34A',
      bannerGradient: 'linear-gradient(135deg, #14532D 0%, #16A34A 60%, #4ADE80 100%)',
      buttonBg: 'bg-[#16A34A] hover:bg-[#15803D]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(22,163,74,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      )
    };
  }

  // 14. Unacademy
  if (url.includes('unacademy.com') || name.includes('unacademy')) {
    return {
      name: 'Unacademy',
      brandColor: '#08BD80',
      bannerGradient: 'linear-gradient(135deg, #047857 0%, #08BD80 60%, #34D399 100%)',
      buttonBg: 'bg-[#08BD80] hover:bg-[#059669]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(8,189,128,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19V9a8 8 0 0 1 16 0v10" />
          <path d="M8 19v-6a4 4 0 0 1 8 0v6" />
          <line x1="2" y1="21" x2="22" y2="21" strokeWidth="2.5" />
        </svg>
      )
    };
  }

  // 15. GitHub
  if (url.includes('github.com') || name.includes('github')) {
    return {
      name: 'GitHub',
      brandColor: '#24292F',
      bannerGradient: 'linear-gradient(135deg, #0D1117 0%, #161B22 50%, #24292F 100%)',
      buttonBg: 'bg-[#24292F] hover:bg-black dark:bg-white dark:hover:bg-slate-200',
      buttonTextColor: 'text-white dark:text-black',
      buttonShadow: 'shadow-[0_4px_16px_rgba(36,41,47,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      )
    };
  }

  // 16. Google / Drive
  if (url.includes('google.com') || name.includes('google') || name.includes('drive')) {
    return {
      name: 'Google',
      brandColor: '#4285F4',
      bannerGradient: 'linear-gradient(135deg, #1A73E8 0%, #4285F4 60%, #34A853 100%)',
      buttonBg: 'bg-[#4285F4] hover:bg-[#1A73E8]',
      buttonTextColor: 'text-white',
      buttonShadow: 'shadow-[0_4px_16px_rgba(66,133,244,0.45)]',
      renderIcon: (cls) => (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor">
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.08 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
        </svg>
      )
    };
  }

  // Fallback: Dynamic Brand Palette based on fallbackColor
  const baseColor = fallbackColor || '#6366F1';
  const darker = adjustHexColor(baseColor, -45);
  const brighter = adjustHexColor(baseColor, 35);

  const isCustomEmoji = customIcon && /[\p{Extended_Pictographic}\u{1F300}-\u{1FAFF}]/u.test(customIcon);

  return {
    name: rawName,
    brandColor: baseColor,
    bannerGradient: `linear-gradient(135deg, ${darker} 0%, ${baseColor} 55%, ${brighter} 100%)`,
    buttonStyle: {
      backgroundColor: baseColor,
      boxShadow: `0 4px 16px ${baseColor}66`
    },
    buttonTextColor: 'text-white',
    buttonShadow: '',
    renderIcon: (cls) => {
      if (isCustomEmoji) {
        return <span className="text-2xl sm:text-3xl select-none filter drop-shadow-sm">{customIcon}</span>;
      }
      return <Globe className={cls || 'w-7 h-7 stroke-[2]'} />;
    }
  };
};

interface PlatformLogoProps {
  url: string;
  name: string;
  accentColor: string;
  theme: BrandTheme;
  customIcon?: string;
  className?: string;
}

export const PlatformLogo: React.FC<PlatformLogoProps> = ({
  url,
  name,
  accentColor,
  theme,
  customIcon,
  className
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const cleanDomain = useMemo(() => {
    try {
      const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  }, [url]);

  const faviconUrl = cleanDomain ? `https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=64` : null;

  return (
    <div
      className={`relative rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-105 shadow-2xs overflow-hidden dark:!bg-white/95 dark:!border-[#4A4A4A] ${className || 'w-11 h-11'}`}
      style={{
        backgroundColor: `${accentColor}12`,
        borderColor: `${accentColor}30`
      }}
    >
      {faviconUrl && !imgFailed ? (
        <img
          src={faviconUrl}
          alt={name}
          className="w-6 h-6 sm:w-6.5 sm:h-6.5 object-contain rounded-md transition-transform group-hover:scale-110"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div style={{ color: accentColor }} className="flex items-center justify-center">
          {theme.renderIcon('w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2]')}
        </div>
      )}
    </div>
  );
};

export const getCategoryMeta = (category: string, customName?: string) => {
  const cleanCustom = stripEmojis(customName || '');
  if (cleanCustom) {
    return {
      label: cleanCustom,
      icon: <PenTool className="w-3 h-3 stroke-[2.2]" />,
      badgeClass: 'bg-amber-500/10 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/30 dark:border-amber-500/35'
    };
  }
  switch (category) {
    case 'course':
      return {
        label: 'Course Batch',
        icon: <GraduationCap className="w-3 h-3 stroke-[2.2]" />,
        badgeClass: 'bg-amber-500/12 dark:!bg-[#1B1B1B] text-amber-900 dark:!text-[#FCEB3A] border-amber-500/30 dark:!border-[#3F3F3F]'
      };
    case 'test_series':
      return {
        label: 'Mock Series',
        icon: <FileCheck2 className="w-3 h-3 stroke-[2.2]" />,
        badgeClass: 'bg-orange-500/12 dark:!bg-[#1B1B1B] text-orange-900 dark:!text-[#FCEB3A] border-orange-500/30 dark:!border-[#3F3F3F]'
      };
    case 'reference':
      return {
        label: 'Reference Tool',
        icon: <BookOpen className="w-3 h-3 stroke-[2.2]" />,
        badgeClass: 'bg-emerald-500/10 dark:bg-[#1B1B1B] text-emerald-800 dark:text-[#D4D4D4] border-emerald-500/30 dark:border-[#3F3F3F]'
      };
    default:
      return {
        label: 'Study Portal',
        icon: <Globe className="w-3 h-3 stroke-[2.2]" />,
        badgeClass: 'bg-orange-50 dark:bg-white/[0.06] text-orange-800 dark:text-slate-300 border-orange-200/80 dark:border-white/10'
      };
  }
};

export const PlatformsView: React.FC = () => {
  const {
    platforms,
    togglePinPlatform,
    deletePlatform,
    currentExam,
    importCuratedPlatformsForExam
  } = useSyllabus();
  const { theme, isDark } = useTheme();
  const isWarmCream = theme === 'warm-cream';
  const isLight = !isDark && !isWarmCream;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [examScope, setExamScope] = useState<string>('active');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPlatform, setEditingPlatform] = useState<ExternalPlatform | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Active Target Exam Track Metadata
  const activeExamTrack = useMemo(() => detectExamTrack(currentExam), [currentExam]);
  const activeTrackMeta = EXAM_TRACKS[activeExamTrack];

  // Scoped platforms based on Target Exam Track
  const scopedPlatforms = useMemo(() => {
    if (examScope === 'all') return platforms;
    const targetTrack = examScope === 'active' ? activeExamTrack : examScope;
    return platforms.filter(p => {
      const pTrack = detectPlatformTrack(p, activeExamTrack);
      return pTrack === targetTrack || p.isUniversal || pTrack === 'general';
    });
  }, [platforms, examScope, activeExamTrack]);

  // Track portal counts for all tracks
  const trackCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: platforms.length,
      active: 0,
      coding: 0,
      ssc: 0,
      banking: 0,
      upsc: 0,
      railway: 0,
      defence: 0
    };
    platforms.forEach(p => {
      const pTrack = detectPlatformTrack(p, activeExamTrack);
      if (pTrack === activeExamTrack || p.isUniversal || pTrack === 'general') {
        counts.active++;
      }
      if (pTrack in counts) {
        counts[pTrack]++;
      }
    });
    return counts;
  }, [platforms, activeExamTrack]);

  // Dynamic custom categories from scoped platforms (Cleaned from emojis)
  const customCategoriesList = useMemo(() => {
    const list = new Set<string>();
    scopedPlatforms.forEach(p => {
      if (p.customCategoryName && p.customCategoryName.trim()) {
        const clean = stripEmojis(p.customCategoryName.trim());
        if (clean) list.add(clean);
      }
    });
    return Array.from(list);
  }, [scopedPlatforms]);

  // Category counts based on scoped platforms
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: scopedPlatforms.length,
      course: 0,
      test_series: 0,
      reference: 0,
      custom: 0,
      pinned: 0
    };

    scopedPlatforms.forEach(p => {
      if (p.pinned) counts.pinned++;
      if (p.category === 'course') counts.course++;
      if (p.category === 'test_series') counts.test_series++;
      if (p.category === 'reference') counts.reference++;
      if (p.category === 'custom' || Boolean(p.customCategoryName)) counts.custom++;

      if (p.customCategoryName && p.customCategoryName.trim()) {
        const cat = stripEmojis(p.customCategoryName.trim());
        if (cat) {
          counts[cat] = (counts[cat] || 0) + 1;
        }
      }
    });

    return counts;
  }, [scopedPlatforms]);

  // Filtered Platforms
  const filteredPlatforms = useMemo(() => {
    return scopedPlatforms.filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.customCategoryName && p.customCategoryName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.url.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'pinned') return p.pinned;
      if (selectedCategory === 'course') return p.category === 'course';
      if (selectedCategory === 'test_series') return p.category === 'test_series';
      if (selectedCategory === 'reference') return p.category === 'reference';
      if (selectedCategory === 'custom') return p.category === 'custom' || Boolean(p.customCategoryName);
      
      // Match by custom category name
      if (p.customCategoryName && stripEmojis(p.customCategoryName).toLowerCase() === selectedCategory.toLowerCase()) return true;

      return p.category === selectedCategory;
    });
  }, [scopedPlatforms, searchQuery, selectedCategory]);

  // Statistics
  const coursesCount = categoryCounts.course;
  const testsCount = categoryCounts.test_series;
  const customCount = categoryCounts.custom;
  const pinnedCount = categoryCounts.pinned;

  const handleCopyHint = (e: React.MouseEvent, platformId: string, hint: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(hint);
    setCopiedId(platformId);
    soundManager.playClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenAdd = () => {
    setEditingPlatform(null);
    setIsAddModalOpen(true);
    soundManager.playClick();
  };

  const handleEdit = (e: React.MouseEvent, p: ExternalPlatform) => {
    e.stopPropagation();
    setEditingPlatform(p);
    setIsAddModalOpen(true);
    soundManager.playClick();
  };

  const handleDelete = (e: React.MouseEvent, p: ExternalPlatform) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to remove "${p.name}" from your Study Station?`)) {
      deletePlatform(p.id);
    }
  };

  const handleTogglePin = (e: React.MouseEvent, platformId: string) => {
    e.stopPropagation();
    togglePinPlatform(platformId);
  };

  const handleDirectLaunch = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    soundManager.playClick();
  };

  const formatCleanDomain = (url: string) => {
    try {
      const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
      return parsed.hostname.replace(/^www\./, '');
    } catch (e) {
      return url.replace(/^https?:\/\//, '').split('/')[0];
    }
  };

  const formatReadableText = (text?: string): string => {
    if (!text) return '';
    // Normalize long all-caps text entered by users into readable sentence case (Issue 6)
    if (text.length > 10 && text === text.toUpperCase() && !/^\d+$/.test(text)) {
      return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }
    return text;
  };

  // Toggle KPI filter
  const handleKpiFilter = (catKey: string) => {
    soundManager.playClick();
    setSelectedCategory(prev => prev === catKey ? 'all' : catKey);
  };

  return (
    <div className="space-y-3.5 sm:space-y-4 animate-fade-in pb-8 sm:pb-12">
      
      {/* 1. HERO BENTO BANNER WITH 3D AMBIENT NODES (Sleek Executive Cockpit) */}
      <div className={`study-hub-hero-banner p-4 sm:p-6 rounded-3xl relative overflow-hidden transition-all duration-500 border ${
        isDark
          ? 'bg-[#242424] border-[#4A4A4A] shadow-none text-white'
          : isWarmCream
            ? 'bg-gradient-to-br from-[#0E111E] via-[#090B15] to-[#060810] border-amber-400/35 shadow-[0_20px_50px_rgba(30,25,8,0.35)] text-white'
            : 'bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#080C17] border-slate-700/60 shadow-[0_16px_40px_rgba(15,23,42,0.22)] text-white'
      }`}>
        {isDark && <div className="absolute top-0 inset-x-0 h-[2px] bg-[#FCEB3A] pointer-events-none z-10" />}
        
        {/* Full High-Fidelity 3D Portal Artwork (Hidden in matte charcoal dark mode) */}
        {!isDark && (
          <>
            <div
              className="absolute right-0 top-0 bottom-0 w-full sm:w-4/5 md:w-3/5 lg:w-[52%] pointer-events-none overflow-hidden flex items-center justify-end z-0"
              style={{
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, black 75%)',
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, black 75%)'
              }}
            >
              <img
                src="/study_hub_banner.png"
                alt="Connected Study Portals"
                className="h-[110%] sm:h-[122%] w-auto max-w-none object-contain object-right-bottom sm:object-right translate-y-1 sm:translate-y-0 opacity-25 sm:opacity-80 select-none transition-opacity duration-700"
                loading="eager"
                decoding="async"
                width={600}
                height={320}
              />
            </div>

            {/* Multi-layered Smooth Vignette & Legibility Gradients */}
            <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-r from-[#090B15] via-[#090B15]/75 md:via-[#090B15]/45 to-transparent" />
            <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-t from-[#060810]/70 via-transparent to-transparent" />
            
            {/* Atmospheric Ambient Glow Accents */}
            <div className="absolute -top-24 left-1/4 w-96 h-96 bg-amber-500/[0.12] rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute -bottom-24 right-16 w-80 h-80 bg-indigo-500/[0.12] rounded-full blur-[100px] pointer-events-none" />
          </>
        )}

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-5">
          <div className="space-y-2.5 max-w-xl">
            {/* Single Clean Target Exam Pill */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-xs select-none border ${
                isDark
                  ? 'bg-[#1B1B1B] border-[#4A4A4A] text-[#FCEB3A]'
                  : 'bg-amber-500/15 border-amber-400/30 text-amber-100'
              }`}>
                <span className="text-sm">{activeTrackMeta.icon}</span>
                <span>Target: <strong className="text-white font-black">{currentExam?.name || 'SSC CGL 2026'}</strong></span>
                <span className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded-md font-black ${
                  isDark
                    ? 'bg-[#FCEB3A] text-[#141414]'
                    : 'bg-amber-400/20 text-amber-300'
                }`}>
                  {activeTrackMeta.shortLabel}
                </span>
              </span>
            </div>

            {/* Title with Badge Icon and Hub Chip */}
            <div className="flex items-center gap-3.5">
              <div className="relative shrink-0">
                {isDark ? (
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#1B1B1B] border border-[#4A4A4A] flex items-center justify-center text-[#FCEB3A]">
                    <Layers className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                  </div>
                ) : (
                  <>
                    <SectionBadgeIcon section="platforms" size="md" />
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/25 to-orange-500/20 blur-sm pointer-events-none -z-10" />
                  </>
                )}
              </div>
              <div>
                <h1 className="study-hub-banner-title text-xl sm:text-2xl md:text-3xl font-black text-white font-sans tracking-tight leading-tight flex items-center gap-2.5">
                  <span style={{ color: '#FFFFFF', textShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.7)' }}>Study Station</span>
                  <span
                    className={`text-[10px] sm:text-xs font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider hidden xs:inline-block border ${
                      isDark
                        ? 'bg-[#1B1B1B] border-[#4A4A4A] text-[#FCEB3A]'
                        : 'bg-amber-500/15 border-amber-400/30'
                    }`}
                    style={{ color: isDark ? '#FCEB3A' : '#FCD34D' }}
                  >
                    HUB
                  </span>
                </h1>
                <p
                  className="study-hub-banner-subtitle text-xs sm:text-[13px] font-medium leading-snug mt-1 max-w-md"
                  style={{ color: isDark ? '#B5B5B5' : '#CBD5E1', textShadow: isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.85)' }}
                >
                  Target-tailored study tools &amp; portals for {currentExam?.name || 'your preparation'}.
                </p>
              </div>
            </div>
          </div>

          {/* CTA: Add Platform Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleOpenAdd}
              className={`study-hub-add-btn group flex items-center gap-2 py-2.5 px-4 sm:px-5 text-xs sm:text-[13px] rounded-xl font-black cursor-pointer active:scale-95 transition-all duration-200 border ${
                isDark
                  ? 'bg-[#FCEB3A] hover:bg-[#FFF370] text-[#141414] border-[#FCEB3A] shadow-none'
                  : 'bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 border-amber-300/50 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.5),0_8px_24px_-4px_rgba(245,158,11,0.45)] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_12px_28px_-4px_rgba(245,158,11,0.6)] hover:brightness-105'
              }`}
            >
              <Plus className="w-4 h-4 stroke-[2.8] transition-transform duration-200 group-hover:rotate-90" />
              <span>Add Platform</span>
            </button>
          </div>
        </div>

        {/* Interactive KPI Filter Tiles */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mt-5 pt-4 border-t relative z-10 ${isDark ? 'border-[#3A3A3A]' : 'border-white/[0.08]'}`}>
          
          {/* 1. Courses Tile */}
          <div
            onClick={() => handleKpiFilter('course')}
            title="Filter by Courses (Video Batches & Lectures)"
            className={`study-hub-bento-tile ${selectedCategory === 'course' ? (isDark ? 'tile-active-course ring-1 ring-[#FCEB3A]' : 'tile-active-course ring-1 ring-purple-400/60 -translate-y-0.5') : 'hover:-translate-y-0.5'} p-3 sm:p-3.5 rounded-2xl transition-all duration-200 flex items-center gap-3 cursor-pointer group active:scale-95 select-none border ${isDark ? 'border-[#3F3F3F] hover:border-[#FCEB3A]' : 'border-white/[0.08] hover:border-purple-400/45 shadow-md backdrop-blur-xl'}`}
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border ${isDark ? 'bg-[#2E2E2E] text-[#FCEB3A] border-[#4A4A4A]' : 'bg-purple-500/20 text-purple-300 border-purple-400/30'}`}>
              <GraduationCap className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span
                  className="study-hub-tile-count text-2xl sm:text-3xl font-black font-sans tabular-nums block leading-tight"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                    fontFeatureSettings: "'zero' 0",
                    fontVariantNumeric: 'normal'
                  }}
                >
                  {coursesCount}
                </span>
                {selectedCategory === 'course' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#C084FC] animate-pulse" />
                )}
              </div>
              <span
                className="study-hub-tile-label tile-label-course text-xs sm:text-sm font-extrabold block truncate leading-tight mt-0.5"
                style={{ color: '#E9D5FF' }}
              >
                Courses
              </span>
              <span
                className="study-hub-tile-sublabel text-[10px] sm:text-[11px] block truncate font-medium mt-0.5"
                style={{ color: '#94A3B8' }}
              >
                Video Batches
              </span>
            </div>
          </div>

          {/* 2. Mock Series Tile */}
          <div
            onClick={() => handleKpiFilter('test_series')}
            title="Filter by Mock Series & Test Portals"
            className={`study-hub-bento-tile ${selectedCategory === 'test_series' ? (isDark ? 'tile-active-test_series ring-1 ring-[#FCEB3A]' : 'tile-active-test_series ring-1 ring-sky-400/60 -translate-y-0.5') : 'hover:-translate-y-0.5'} p-3 sm:p-3.5 rounded-2xl transition-all duration-200 flex items-center gap-3 cursor-pointer group active:scale-95 select-none border ${isDark ? 'border-[#3F3F3F] hover:border-[#FCEB3A]' : 'border-white/[0.08] hover:border-sky-400/45 shadow-md backdrop-blur-xl'}`}
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border ${isDark ? 'bg-[#2E2E2E] text-[#FCEB3A] border-[#4A4A4A]' : 'bg-sky-500/20 text-sky-300 border-sky-400/30'}`}>
              <FileCheck2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span
                  className="study-hub-tile-count text-2xl sm:text-3xl font-black font-sans tabular-nums block leading-tight"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                    fontFeatureSettings: "'zero' 0",
                    fontVariantNumeric: 'normal'
                  }}
                >
                  {testsCount}
                </span>
                {selectedCategory === 'test_series' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8] animate-pulse" />
                )}
              </div>
              <span
                className="study-hub-tile-label tile-label-test_series text-xs sm:text-sm font-extrabold block truncate leading-tight mt-0.5"
                style={{ color: '#BAE6FD' }}
              >
                Mock Series
              </span>
              <span
                className="study-hub-tile-sublabel text-[10px] sm:text-[11px] block truncate font-medium mt-0.5"
                style={{ color: '#94A3B8' }}
              >
                Test Portals
              </span>
            </div>
          </div>

          {/* 3. Pinned Links Tile */}
          <div
            onClick={() => handleKpiFilter('pinned')}
            title="Filter by Pinned Platforms (Priority Access)"
            className={`study-hub-bento-tile ${selectedCategory === 'pinned' ? (isDark ? 'tile-active-pinned ring-1 ring-[#FCEB3A]' : 'tile-active-pinned ring-1 ring-amber-400/60 -translate-y-0.5') : 'hover:-translate-y-0.5'} p-3 sm:p-3.5 rounded-2xl transition-all duration-200 flex items-center gap-3 cursor-pointer group active:scale-95 select-none border ${isDark ? 'border-[#3F3F3F] hover:border-[#FCEB3A]' : 'border-white/[0.08] hover:border-amber-400/45 shadow-md backdrop-blur-xl'}`}
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border ${isDark ? 'bg-[#2E2E2E] text-[#FCEB3A] border-[#4A4A4A]' : 'bg-amber-500/20 text-amber-300 border-amber-400/30'}`}>
              <Bookmark className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span
                  className="study-hub-tile-count text-2xl sm:text-3xl font-black font-sans tabular-nums block leading-tight"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                    fontFeatureSettings: "'zero' 0",
                    fontVariantNumeric: 'normal'
                  }}
                >
                  {pinnedCount}
                </span>
                {selectedCategory === 'pinned' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#FBBF24] animate-pulse" />
                )}
              </div>
              <span
                className="study-hub-tile-label tile-label-pinned text-xs sm:text-sm font-extrabold block truncate leading-tight mt-0.5"
                style={{ color: '#FDE68A' }}
              >
                Pinned
              </span>
              <span
                className="study-hub-tile-sublabel text-[10px] sm:text-[11px] block truncate font-medium mt-0.5"
                style={{ color: '#94A3B8' }}
              >
                Fast Access
              </span>
            </div>
          </div>

          {/* 4. Custom Portals Tile */}
          <div
            onClick={() => handleKpiFilter('custom')}
            title="Filter by Custom Added Portals"
            className={`study-hub-bento-tile ${selectedCategory === 'custom' ? (isDark ? 'tile-active-custom ring-1 ring-[#FCEB3A]' : 'tile-active-custom ring-1 ring-emerald-400/60 -translate-y-0.5') : 'hover:-translate-y-0.5'} p-3 sm:p-3.5 rounded-2xl transition-all duration-200 flex items-center gap-3 cursor-pointer group active:scale-95 select-none border ${isDark ? 'border-[#3F3F3F] hover:border-[#FCEB3A]' : 'border-white/[0.08] hover:border-emerald-400/45 shadow-md backdrop-blur-xl'}`}
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border ${isDark ? 'bg-[#2E2E2E] text-[#FCEB3A] border-[#4A4A4A]' : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'}`}>
              <PenTool className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span
                  className="study-hub-tile-count text-2xl sm:text-3xl font-black font-sans tabular-nums block leading-tight"
                  style={{
                    color: '#FFFFFF',
                    textShadow: '0 2px 8px rgba(0,0,0,0.9)',
                    fontFeatureSettings: "'zero' 0",
                    fontVariantNumeric: 'normal'
                  }}
                >
                  {customCount}
                </span>
                {selectedCategory === 'custom' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399] animate-pulse" />
                )}
              </div>
              <span
                className="study-hub-tile-label tile-label-custom text-xs sm:text-sm font-extrabold block truncate leading-tight mt-0.5"
                style={{ color: '#A7F3D0' }}
              >
                Custom
              </span>
              <span
                className="study-hub-tile-sublabel text-[10px] sm:text-[11px] block truncate font-medium mt-0.5"
                style={{ color: '#94A3B8' }}
              >
                Personal Tools
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* 2. ADVANCED TOOLBAR: PROMINENT SEARCH & SEGMENTED CATEGORY TRACK (Issues 1, 2, 3, 9) */}
      <div 
        className="p-3.5 sm:p-4 rounded-2xl border shadow-lg space-y-3 backdrop-blur-xl transition-all"
        style={{
          background: isDark
            ? '#242424'
            : isWarmCream
              ? '#FFFDF8'
              : 'linear-gradient(135deg, #FFFFFF 0%, #FFFDF9 58%, #FFF4E8 100%)',
          borderColor: isDark
            ? '#3F3F3F'
            : isWarmCream
              ? '#EAD9BC'
              : 'rgba(251, 146, 60, 0.35)',
          boxShadow: isDark
            ? 'none'
            : isWarmCream
              ? '0 8px 24px -4px rgba(56, 55, 13, 0.08)'
              : '0 10px 28px -6px rgba(234, 88, 12, 0.10), 0 2px 6px rgba(15, 23, 42, 0.03)'
        }}
      >
        {/* Row 0: Target Exam Track Scope */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 pb-2.5 border-b border-orange-200/70 dark:border-white/10 warm-cream:border-[#EAD9BC]">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto py-0.5">
            <span className="text-[11px] font-mono font-bold text-stone-600 dark:text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <span>🎯 Exam Track:</span>
            </span>

            {/* 1. Active Target Exam */}
            <button
              type="button"
              onClick={() => {
                setExamScope('active');
                soundManager.playClick();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                examScope === 'active'
                  ? isLight
                    ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                    : 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : isLight
                    ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                    : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-blue-400'
              }`}
            >
              <span>{activeTrackMeta.icon}</span>
              <span>Active: {currentExam?.name || 'Current Exam'}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                examScope === 'active'
                  ? 'bg-white/20 text-white'
                  : isLight
                    ? 'bg-orange-100/90 text-orange-800'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {trackCounts.active}
              </span>
            </button>

            {/* 2. Coding Track Button */}
            <button
              type="button"
              onClick={() => {
                setExamScope('coding');
                soundManager.playClick();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                examScope === 'coding'
                  ? isLight
                    ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                    : 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : isLight
                    ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                    : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-emerald-400'
              }`}
            >
              <span>💻 Coding & Tech</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                examScope === 'coding'
                  ? 'bg-white/20 text-white'
                  : isLight
                    ? 'bg-orange-100/90 text-orange-800'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {trackCounts.coding}
              </span>
            </button>

            {/* 3. SSC Track Button (if not current active) */}
            {activeExamTrack !== 'ssc' && (
              <button
                type="button"
                onClick={() => {
                  setExamScope('ssc');
                  soundManager.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                  examScope === 'ssc'
                    ? isLight
                      ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                      : 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : isLight
                      ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                      : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-sky-400'
                }`}
              >
                <span>🏛️ SSC CGL</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                  examScope === 'ssc'
                    ? 'bg-white/20 text-white'
                    : isLight
                      ? 'bg-orange-100/90 text-orange-800'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {trackCounts.ssc}
                </span>
              </button>
            )}

            {/* 4. Banking Track Button */}
            {activeExamTrack !== 'banking' && (
              <button
                type="button"
                onClick={() => {
                  setExamScope('banking');
                  soundManager.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                  examScope === 'banking'
                    ? isLight
                      ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                      : 'bg-purple-600 text-white border-purple-600 shadow-sm'
                    : isLight
                      ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                      : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-purple-400'
                }`}
              >
                <span>🏦 Banking</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                  examScope === 'banking'
                    ? 'bg-white/20 text-white'
                    : isLight
                      ? 'bg-orange-100/90 text-orange-800'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {trackCounts.banking}
                </span>
              </button>
            )}

            {/* 5. UPSC Track Button */}
            {activeExamTrack !== 'upsc' && (
              <button
                type="button"
                onClick={() => {
                  setExamScope('upsc');
                  soundManager.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                  examScope === 'upsc'
                    ? isLight
                      ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                      : 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : isLight
                      ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                      : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-amber-400'
                }`}
              >
                <span>🇮🇳 UPSC</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                  examScope === 'upsc'
                    ? 'bg-white/20 text-white'
                    : isLight
                      ? 'bg-orange-100/90 text-orange-800'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}>
                  {trackCounts.upsc}
                </span>
              </button>
            )}

            {/* 6. All Platforms Button */}
            <button
              type="button"
              onClick={() => {
                setExamScope('all');
                soundManager.playClick();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                examScope === 'all'
                  ? isLight
                    ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white border-[#C2410C] shadow-[0_4px_12px_rgba(194,65,12,0.28)]'
                    : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-sm'
                  : isLight
                    ? 'bg-gradient-to-b from-white to-[#FFF7ED] text-stone-700 border-orange-200/80 hover:border-orange-400 hover:text-orange-900'
                    : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-400'
              }`}
            >
              <span>🌐 All Portals</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono font-black ${
                examScope === 'all'
                  ? isLight
                    ? 'bg-white/20 text-white'
                    : 'bg-white/20 text-white dark:text-black dark:bg-black/20'
                  : isLight
                    ? 'bg-orange-100/90 text-orange-800'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {trackCounts.all}
              </span>
            </button>
          </div>
        </div>
        
        {/* Row 1: Search Bar + Live Portals Count */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          {/* Prominent Search Bar (Full Width / Never Hidden) */}
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-500/80 dark:text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search platforms or URLs..."
              style={{
                background: isDark
                  ? '#1B1B1B'
                  : isWarmCream
                    ? '#F8FAFC'
                    : 'linear-gradient(180deg, #FFFFFF 0%, #FFF9F2 100%)',
                borderColor: isDark
                  ? '#424242'
                  : isWarmCream
                    ? '#CBD5E1'
                    : '#FED7AA',
                color: isDark ? '#FFFFFF' : '#1C1917'
              }}
              className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-xs sm:text-[13px] font-medium placeholder-stone-400 dark:placeholder-slate-400 focus:outline-none transition-all ${
                isLight
                  ? 'focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20'
                  : 'focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-stone-400 dark:text-slate-400 hover:text-orange-800 dark:hover:text-white hover:bg-orange-100/70 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                title="Clear search"
                aria-label="Clear search query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Metrics & Reset Filter */}
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <span className={`text-xs font-mono font-bold px-3 py-1.5 rounded-xl border ${
              isLight
                ? 'text-orange-900 bg-gradient-to-r from-white to-[#FFF7ED] border-orange-200/90'
                : 'text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#1B1C28] border-slate-200 dark:border-slate-700'
            }`}>
              {filteredPlatforms.length === platforms.length ? (
                <span><strong className="text-orange-700 dark:text-white font-black tabular-nums">{platforms.length}</strong> Portals</span>
              ) : (
                <span><strong className="text-orange-700 dark:text-white font-black tabular-nums">{filteredPlatforms.length}</strong> of {platforms.length} Portals</span>
              )}
            </span>

            {selectedCategory !== 'all' && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  soundManager.playClick();
                }}
                className="text-xs font-bold text-orange-700 dark:text-primary-400 hover:underline cursor-pointer px-2 py-1 active:scale-95 transition-transform"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Category Filter Pills Track with Visible Scroll Cues (Issue 9) */}
        <div className="relative">
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700"
            role="tablist"
            aria-label="Filter study portals by category"
          >
            {[
              { id: 'all', label: 'All', count: categoryCounts.all },
              { id: 'course', label: 'Courses', count: categoryCounts.course },
              { id: 'test_series', label: 'Mock Tests', count: categoryCounts.test_series },
              { id: 'reference', label: 'Tools & Reference', count: categoryCounts.reference },
              ...customCategoriesList.map(cat => ({ 
                id: cat, 
                label: formatTitleCase(cat),
                count: categoryCounts[cat] || 0
              })),
              { id: 'pinned', label: 'Pinned', count: categoryCounts.pinned },
            ].map(tab => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    soundManager.playClick();
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer whitespace-nowrap active:scale-95 flex items-center gap-1.5 shrink-0 border ${
                    isSelected
                      ? isLight
                        ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] text-white shadow-[0_6px_16px_rgba(194,65,12,0.28)] border-[#C2410C]'
                        : isDark
                          ? 'bg-[#FCEB3A] text-[#141414] border-[#FCEB3A] font-black shadow-none'
                          : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 border-blue-400/40'
                      : isDark
                        ? 'bg-[#1B1B1B] hover:bg-[#2E2E2E] text-[#D4D4D4] hover:text-white border-[#3F3F3F] hover:border-[#FCEB3A]'
                        : isLight
                          ? 'bg-gradient-to-b from-white to-[#FFF7ED] hover:from-[#FFF7ED] hover:to-[#FFEDD5] text-stone-700 hover:text-orange-900 border-orange-200/85 hover:border-orange-300'
                          : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 border-slate-200'
                  }`}
                  style={
                    isSelected
                      ? {
                          color: isWarmCream ? '#121104' : (isDark ? '#141414' : '#FFFFFF')
                        }
                      : undefined
                  }
                >
                  <span
                    className="font-bold"
                    style={
                      isSelected
                        ? {
                            color: isWarmCream ? '#121104' : (isDark ? '#141414' : '#FFFFFF')
                          }
                        : undefined
                    }
                  >
                    {tab.label}
                  </span>
                  {tab.count > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono tabular-nums font-black ${
                        isSelected
                          ? isWarmCream
                            ? 'bg-[#121104]/15 text-[#121104]'
                            : isDark
                              ? 'bg-black/15 text-[#141414]'
                              : 'bg-white/25 text-white'
                          : isWarmCream
                            ? 'bg-[#EAD9BC] text-[#38370D]'
                            : isLight
                              ? 'bg-orange-100/85 text-orange-800'
                              : 'bg-[#2E2E2E] text-[#D4D4D4]'
                      }`}
                      style={
                        isSelected
                          ? {
                              color: isWarmCream ? '#121104' : (isDark ? '#141414' : '#FFFFFF')
                            }
                          : undefined
                      }
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* 3. PLATFORM CARDS GRID (Issues 1, 2, 3, 5, 6, 7, 8, 12) */}
      {filteredPlatforms.length === 0 ? (
        <div className={`p-8 sm:p-14 rounded-2xl border text-center space-y-4 shadow-sm ${
          isLight
            ? 'bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF4E8] border-orange-200/85'
            : 'bg-white dark:bg-[#151622] border-slate-200 dark:border-slate-800'
        }`}>
          <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center mx-auto shadow-xs text-2xl sm:text-3xl ${
            isLight
              ? 'bg-orange-50 text-orange-700 border-orange-200/90'
              : 'bg-primary-500/10 text-primary-600 dark:text-primary-400 border-primary-500/20'
          }`}>
            {scopedPlatforms.length === 0 ? activeTrackMeta.icon : <Globe className="w-7 h-7 stroke-[1.8]" />}
          </div>
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-sans">
              {searchQuery.trim() || selectedCategory !== 'all'
                ? 'No study platforms found'
                : scopedPlatforms.length === 0
                  ? `No ${examScope === 'active' ? activeTrackMeta.name : examScope.toUpperCase()} portals linked yet`
                  : 'No Study Platforms Linked'}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 max-w-md mx-auto font-normal">
              {searchQuery.trim() || selectedCategory !== 'all'
                ? `No portals match "${searchQuery || selectedCategory}". Try resetting your filter.`
                : scopedPlatforms.length === 0
                  ? `You are currently viewing ${currentExam?.name || activeTrackMeta.name}. You can 1-click load official recommended portals or add your own.`
                  : 'Link your coaching batches, mock test series, and study portals for 1-click launch.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1 w-full sm:w-auto">
            {scopedPlatforms.length === 0 && (
              <button
                onClick={() => importCuratedPlatformsForExam(examScope === 'active' ? activeExamTrack : examScope)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-md cursor-pointer inline-flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Load Recommended {examScope === 'active' ? activeTrackMeta.shortLabel : examScope.toUpperCase()} Portals</span>
              </button>
            )}
            {(searchQuery.trim() || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  soundManager.playClick();
                }}
                className={`w-full sm:w-auto px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer active:scale-95 transition-all ${
                  isLight
                    ? 'bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-primary-600 dark:text-primary-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                Clear Search & Filter
              </button>
            )}
            <button
              onClick={handleOpenAdd}
              className="btn-primary w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold shadow-sm cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add Platform / Batch</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4.5">
          {filteredPlatforms.map((platform, index) => {
            const hasLoginHint = Boolean(platform.loginHint);
            const isCopied = copiedId === platform.id;
            const cleanDomain = formatCleanDomain(platform.url);
            const theme = getBrandTheme(platform.url, platform.name, platform.color, platform.icon);
            const catMeta = getCategoryMeta(platform.category, platform.customCategoryName);

            // Clean 2-digit index
            const stepNumber = String(index + 1).padStart(2, '0');
            const isKnownBrand = Boolean(theme.brandColor && theme.brandColor !== '#2563EB');
            const accentColor = isKnownBrand ? theme.brandColor : (platform.color || (isLight ? '#EA580C' : '#6366F1'));

            return (
              <div
                key={platform.id}
                tabIndex={0}
                role="button"
                onClick={() => handleDirectLaunch(platform.url)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDirectLaunch(platform.url);
                  }
                }}
                className={`group relative rounded-2xl transition-all duration-200 select-none flex flex-col justify-between p-4 sm:p-4.5 border cursor-pointer active:scale-[0.99] hover:-translate-y-0.5 ${
                  isDark
                    ? 'bg-[#242424] border-[#3F3F3F] hover:border-[#FCEB3A] shadow-none'
                    : isWarmCream
                      ? 'bg-[#FFFDF8] hover:bg-white border-[#EAD9BC] hover:border-[#D49B28] shadow-[0_2px_12px_rgba(28,27,5,0.04)] hover:shadow-[0_10px_24px_rgba(212,155,40,0.12)]'
                      : 'bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF4E8] hover:from-white hover:to-[#FFEDD5]/75 border-orange-200/85 hover:border-orange-400/85 shadow-[0_4px_18px_-4px_rgba(234,88,12,0.09),0_2px_6px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_30px_-6px_rgba(234,88,12,0.18)]'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Header: Platform Identity & Actions */}
                  <div className="flex items-start justify-between gap-3">
                    
                    {/* Left: Avatar & Title & Category */}
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <PlatformLogo
                        url={platform.url}
                        name={platform.name}
                        accentColor={accentColor}
                        theme={theme}
                        customIcon={platform.icon}
                        className="w-11 h-11 sm:w-12 sm:h-12"
                      />

                      <div className="min-w-0 flex-1">
                        {/* Title */}
                        <div className="flex items-center gap-2">
                          <h2
                            className="text-base sm:text-[17px] font-bold text-stone-900 dark:text-white truncate font-sans tracking-tight group-hover:text-orange-700 dark:group-hover:text-[#FCEB3A] transition-colors"
                            title={platform.name}
                          >
                            {formatTitleCase(platform.name)}
                          </h2>
                          {platform.pinned && (
                            <span className="w-2 h-2 rounded-full bg-amber-400 dark:bg-[#FCEB3A] shadow-[0_0_6px_#FBBF24] dark:shadow-none shrink-0" title="Pinned Platform" />
                          )}
                        </div>

                        {/* Category & Track & Step Number Badge */}
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${catMeta.badgeClass}`}>
                            {catMeta.icon}
                            <span className="truncate max-w-[130px] sm:max-w-[180px]">{formatTitleCase(catMeta.label)}</span>
                          </span>

                          {/* Target Exam Track Badge */}
                          {(() => {
                            const pTrack = detectPlatformTrack(platform, activeExamTrack);
                            const pMeta = EXAM_TRACKS[pTrack];
                            return (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${getTrackBadgeClass(pTrack)}`}>
                                <span>{pMeta.icon}</span>
                                <span className="truncate max-w-[90px]">{platform.isUniversal ? 'Universal' : pMeta.shortLabel}</span>
                              </span>
                            );
                          })()}

                          <span className="text-[10px] font-mono font-bold text-orange-800/80 dark:text-slate-500 bg-orange-50/90 dark:bg-white/[0.05] border border-orange-200/75 dark:border-white/[0.06] px-1.5 py-0.5 rounded-md">
                            #{stepNumber}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Quick Action Controls */}
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={(e) => handleTogglePin(e, platform.id)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer active:scale-90 border ${
                          platform.pinned
                            ? 'bg-amber-400 dark:!bg-[#FCEB3A] text-slate-950 dark:!text-[#141414] font-bold border-amber-500 dark:!border-[#FCEB3A] shadow-xs dark:shadow-none'
                            : isLight
                              ? 'bg-orange-50/80 hover:bg-orange-100 text-stone-600 hover:text-orange-800 border-orange-200/80'
                              : 'bg-slate-100/80 hover:bg-amber-50 dark:bg-white/[0.04] dark:hover:bg-amber-950/30 text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-300 border-slate-200/70 dark:border-white/[0.08]'
                        }`}
                        title={platform.pinned ? 'Unpin portal' : 'Pin to top'}
                        aria-label={platform.pinned ? 'Unpin portal' : 'Pin portal to top'}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${platform.pinned ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleEdit(e, platform)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer active:scale-90 ${
                          isLight
                            ? 'bg-orange-50/80 hover:bg-orange-100 text-stone-600 hover:text-orange-800 border-orange-200/80'
                            : 'bg-slate-100/80 hover:bg-blue-50 dark:bg-white/[0.04] dark:hover:bg-blue-950/30 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300 border-slate-200/70 dark:border-white/[0.08]'
                        }`}
                        title="Edit portal"
                        aria-label={`Edit ${platform.name}`}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, platform)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer active:scale-90 ${
                          isLight
                            ? 'bg-orange-50/80 hover:bg-rose-50 text-stone-600 hover:text-rose-600 border-orange-200/80 hover:border-rose-200'
                            : 'bg-slate-100/80 hover:bg-rose-50 dark:bg-white/[0.04] dark:hover:bg-rose-950/30 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-300 border-slate-200/70 dark:border-white/[0.08]'
                        }`}
                        title="Delete portal"
                        aria-label={`Delete ${platform.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Description Text */}
                  {platform.description?.trim() ? (
                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 font-normal line-clamp-2 leading-relaxed">
                      {formatReadableText(platform.description)}
                    </p>
                  ) : null}
                </div>

                {/* Bottom Footer: Domain & Login Hint & Launch Button */}
                <div className="pt-3 border-t border-orange-100 dark:border-white/[0.06] flex items-center justify-between gap-2 mt-3">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border truncate max-w-[150px] sm:max-w-[210px] ${
                        isLight
                          ? 'bg-gradient-to-r from-white to-[#FFF7ED] text-stone-700 border-orange-200/85'
                          : 'bg-slate-100/90 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 border-slate-200/70 dark:border-white/[0.08]'
                      }`}
                      title={`Domain: ${cleanDomain}`}
                    >
                      <Globe className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-orange-500/85' : 'text-slate-400'}`} />
                      <span className="truncate">{cleanDomain}</span>
                    </span>

                    {hasLoginHint && (
                      <button
                        type="button"
                        onClick={(e) => handleCopyHint(e, platform.id, platform.loginHint!)}
                        className="hidden xs:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 dark:!bg-[#1B1B1B] dark:hover:!bg-[#2E2E2E] border border-amber-500/25 dark:!border-[#3F3F3F] text-[10px] font-mono font-bold text-amber-700 dark:!text-[#D4D4D4] transition-all cursor-pointer shadow-2xs dark:shadow-none shrink-0"
                        title={`Click to copy login: ${platform.loginHint}`}
                        aria-label={`Copy credentials: ${platform.loginHint}`}
                      >
                        <KeyRound className="w-3 h-3 text-amber-600 dark:text-[#FCEB3A]" />
                        <span className="truncate max-w-[90px]">{isCopied ? 'Copied!' : platform.loginHint}</span>
                      </button>
                    )}
                  </div>

                  {/* Launch CTA */}
                  <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundManager.playClick()}
                      className={`py-1.5 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 cursor-pointer transition-all duration-200 border ${
                        isLight
                          ? 'bg-gradient-to-r from-[#CC4309] via-[#C2410C] to-[#B83908] hover:from-[#DC4C0E] hover:to-[#C2410C] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_6px_16px_rgba(194,65,12,0.32)] hover:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.55),0_10px_22px_rgba(194,65,12,0.45)] border-orange-400/35'
                          : isDark
                            ? 'bg-[#FCEB3A] hover:bg-[#FFF370] text-[#141414] font-black border-[#FCEB3A] shadow-none'
                            : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-400 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_6px_18px_rgba(37,99,235,0.38)] hover:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.65),0_10px_24px_rgba(37,99,235,0.55)] border-blue-400/30'
                      }`}
                      style={{ color: isDark ? '#141414' : '#FFFFFF' }}
                      aria-label={`Open ${platform.name}`}
                    >
                      <span className={isDark ? 'font-black text-[#141414]' : 'font-bold text-white'}>
                        Open
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 stroke-[2.4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${isDark ? 'text-[#141414]' : 'text-white'}`}
                      />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Platform Modal */}
      {isAddModalOpen && (
        <AddPlatformModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          editPlatformData={editingPlatform}
        />
      )}
    </div>
  );
};

