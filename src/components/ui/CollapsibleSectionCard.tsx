import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export type CardTone = 'emerald' | 'crimson' | 'navy' | 'amber' | 'common';

interface CollapsibleSectionCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: React.ReactNode;
  tone?: CardTone;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (nextOpen: boolean) => void;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<
  CardTone,
  { borderTop: string; headerBg: string; titleText: string; badgeClass: string; iconWrap: string }
> = {
  emerald: {
    borderTop: 'border-t-[#166534]',
    headerBg: 'bg-[#F8FBF9] hover:bg-[#E6F4EA]/55',
    titleText: 'text-[#166534]',
    badgeClass: 'bg-[#E6F4EA] text-[#166534] border-[#166534]/25',
    iconWrap: 'bg-[#E6F4EA] text-[#166534]'
  },
  crimson: {
    borderTop: 'border-t-[#C70234]',
    headerBg: 'bg-[#FDF9FA] hover:bg-[#FCE8EF]/55',
    titleText: 'text-[#9B1C31]',
    badgeClass: 'bg-[#FCE8EF] text-[#C70234] border-[#C70234]/25',
    iconWrap: 'bg-[#FCE8EF] text-[#C70234]'
  },
  navy: {
    borderTop: 'border-t-[#1A365D]',
    headerBg: 'bg-[#F8FAFC] hover:bg-[#EFF6FF]/60',
    titleText: 'text-[#1A365D]',
    badgeClass: 'bg-[#E8F0FE] text-[#1A365D] border-[#1A365D]/20',
    iconWrap: 'bg-[#E8F0FE] text-[#1A365D]'
  },
  amber: {
    borderTop: 'border-t-[#D97706]',
    headerBg: 'bg-[#FFFDF7] hover:bg-[#FEF7E0]/60',
    titleText: 'text-[#92400E]',
    badgeClass: 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40',
    iconWrap: 'bg-[#FEF7E0] text-[#B45309]'
  },
  common: {
    borderTop: 'border-t-[#E11D48]',
    headerBg: 'bg-gradient-to-r from-[#EFF6FF]/70 via-[#FEF7E0]/60 to-[#FFF1F2]/70 hover:from-[#EFF6FF] hover:to-[#FFF1F2]',
    titleText: 'text-[#1E3A8A]',
    badgeClass: 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/50',
    iconWrap: 'bg-[#FFE4E6] text-[#E11D48]'
  }
};

export const CollapsibleSectionCard: React.FC<CollapsibleSectionCardProps> = ({
  title,
  subtitle,
  badge,
  icon,
  tone = 'emerald',
  defaultOpen = true,
  open: controlledOpen,
  onToggle,
  headerAction,
  children,
  className = ''
}) => {
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const styles = TONE_MAP[tone];

  const handleToggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onToggle?.(next);
  };

  return (
    <section
      className={`bg-white rounded-2xl border border-[#E2DDD5] border-t-[3px] ${styles.borderTop} shadow-xs overflow-hidden ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 transition-colors ${styles.headerBg} ${
          isOpen ? 'border-b border-[#EFECE6]' : ''
        }`}
      >
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          className="flex items-center gap-2.5 min-w-0 flex-1 text-left focus:outline-none group min-h-[36px]"
        >
          {icon && (
            <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${styles.iconWrap}`}>
              {icon}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className={`font-serif font-bold text-sm sm:text-base leading-snug ${styles.titleText}`}>
                {title}
              </h2>
              {badge && (
                <span
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wide shrink-0 ${styles.badgeClass}`}
                >
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-[#5F6368] mt-0.5 line-clamp-1">{subtitle}</p>
            )}
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {headerAction && <div onClick={e => e.stopPropagation()}>{headerAction}</div>}
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isOpen ? `Collapse ${title}` : `Expand ${title}`}
            aria-expanded={isOpen}
            className="w-8 h-8 rounded-lg border border-[#DADCE0] bg-white hover:bg-[#FAF8F5] text-[#4A5568] flex items-center justify-center transition-colors shrink-0"
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && <div className="p-3.5 sm:p-5">{children}</div>}
    </section>
  );
};
