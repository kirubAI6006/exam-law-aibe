import React from 'react';
import type { ExamTrack } from '../types';
import { ChevronRight, Home, ArrowLeft } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  examTrack: ExamTrack;
  isCommonScreen?: boolean;
  items: BreadcrumbItem[];
  onGoHome: () => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  examTrack,
  isCommonScreen = false,
  items,
  onGoHome
}) => {
  if (items.length === 0) return null;
  const isCJ = examTrack === 'tn-civil-judge';

  const homeBtnCls = isCommonScreen
    ? 'text-[#1D4ED8] hover:bg-[#EFF6FF]'
    : isCJ
    ? 'text-[#166534] hover:bg-[#E6F4EA]'
    : 'text-[#C70234] hover:bg-[#FCE8EF]';

  const activePillCls = isCommonScreen
    ? 'bg-[#FFF1F2] text-[#E11D48] border border-[#E11D48]/25 font-bold'
    : isCJ
    ? 'bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 font-bold'
    : 'bg-[#FCE8EF] text-[#C70234] border border-[#C70234]/25 font-bold';

  return (
    <div className="bg-white/95 border-b border-[#E8E2DA] print:hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-2 flex items-center justify-between gap-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] font-mono overflow-x-auto no-scrollbar min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold shrink-0 transition-colors ${homeBtnCls}`}
          >
            <Home className="w-3 h-3" />
            <span>{isCJ ? 'Civil Judge (TN)' : 'AIBE'}</span>
          </button>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={`${item.label}-${idx}`}>
                <ChevronRight className="w-3 h-3 text-[#A0AEC0] shrink-0" />
                {isLast || !item.onClick ? (
                  <span
                    className={`px-2 py-0.5 rounded-md truncate max-w-[190px] sm:max-w-sm ${
                      isLast ? activePillCls : 'text-[#5F6368]'
                    }`}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="px-2 py-0.5 rounded-md text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] truncate max-w-[160px] shrink-0 transition-colors"
                  >
                    {item.label}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold text-[#5F6368] hover:text-[#202124] bg-[#FAF8F5] hover:bg-[#EFECE6] border border-[#E8E2DA] shrink-0"
        >
          <ArrowLeft className="w-3 h-3" />
          <span className="hidden sm:inline">Home</span>
        </button>
      </div>
    </div>
  );
};
