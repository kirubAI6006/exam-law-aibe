import React from 'react';
import type { ExamTrack } from '../types';
import { ChevronRight, Home, ArrowLeft } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  examTrack: ExamTrack;
  items: BreadcrumbItem[];
  onGoHome: () => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  examTrack,
  items,
  onGoHome
}) => {
  if (items.length === 0) return null;
  const isCJ = examTrack === 'tn-civil-judge';

  return (
    <div className="bg-white/90 border-b border-[#E8E2DA] print:hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-1.5 flex items-center justify-between gap-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] font-mono overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={onGoHome}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-bold shrink-0 transition-colors ${
              isCJ
                ? 'text-[#166534] hover:bg-[#E6F4EA]'
                : 'text-[#C70234] hover:bg-[#FCE8EF]'
            }`}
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
                    className={`px-1.5 py-0.5 rounded truncate max-w-[180px] sm:max-w-xs ${
                      isLast
                        ? isCJ
                          ? 'bg-[#FEF7E0] text-[#92400E] font-bold'
                          : 'bg-[#E8F0FE] text-[#1A73E8] font-bold'
                        : 'text-[#5F6368]'
                    }`}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="px-1.5 py-0.5 rounded text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] truncate max-w-[150px] shrink-0 transition-colors"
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
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] shrink-0"
        >
          <ArrowLeft className="w-3 h-3" />
          <span className="hidden sm:inline">Home</span>
        </button>
      </div>
    </div>
  );
};
