import type { ExamTrack } from '../types';

export interface ThemePalette {
  mode: 'civil-judge' | 'aibe' | 'common';
  heroGradient: string;
  borderTop: string;
  primaryBg: string;
  primaryHover: string;
  primaryText: string;
  softBg: string;
  softBorder: string;
  accentBadge: string;
  pillActive: string;
  cardBorderHover: string;
}

export const CIVIL_JUDGE_THEME: ThemePalette = {
  mode: 'civil-judge',
  heroGradient: 'bg-gradient-to-br from-[#0F3D24] via-[#166534] to-[#14532D] text-white',
  borderTop: 'border-t-[#166534]',
  primaryBg: 'bg-[#166534]',
  primaryHover: 'hover:bg-[#14532D]',
  primaryText: 'text-[#166534]',
  softBg: 'bg-[#E6F4EA]',
  softBorder: 'border-[#166534]/25',
  accentBadge: 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40',
  pillActive: 'bg-[#166534] text-white border-[#166534]',
  cardBorderHover: 'hover:border-[#166534]'
};

export const AIBE_THEME: ThemePalette = {
  mode: 'aibe',
  heroGradient: 'bg-gradient-to-br from-[#7F1D1D] via-[#9B1C31] to-[#1A365D] text-white',
  borderTop: 'border-t-[#C70234]',
  primaryBg: 'bg-[#C70234]',
  primaryHover: 'hover:bg-[#9B1C31]',
  primaryText: 'text-[#C70234]',
  softBg: 'bg-[#FCE8EF]',
  softBorder: 'border-[#C70234]/25',
  accentBadge: 'bg-[#E8F0FE] text-[#1A365D] border-[#1A365D]/25',
  pillActive: 'bg-[#C70234] text-white border-[#C70234]',
  cardBorderHover: 'hover:border-[#C70234]'
};

/**
 * Common Screens Theme: Yellow (#FBBC05 / #FEF7E0) + Blue (#1D4ED8 / #EFF6FF) + Rose (#E11D48 / #FFF1F2)
 */
export const COMMON_THEME: ThemePalette = {
  mode: 'common',
  heroGradient: 'bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#BE123C] text-white',
  borderTop: 'border-t-[#1D4ED8]',
  primaryBg: 'bg-[#1D4ED8]',
  primaryHover: 'hover:bg-[#1E40AF]',
  primaryText: 'text-[#1D4ED8]',
  softBg: 'bg-[#EFF6FF]',
  softBorder: 'border-[#1D4ED8]/25',
  accentBadge: 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/50',
  pillActive: 'bg-[#E11D48] text-white border-[#E11D48]',
  cardBorderHover: 'hover:border-[#E11D48]/60'
};

export function getTrackTheme(examTrack?: ExamTrack): ThemePalette {
  return examTrack === 'tn-civil-judge' ? CIVIL_JUDGE_THEME : AIBE_THEME;
}
