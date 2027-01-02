import React, { useState } from 'react';
import type { VisualMindNode } from '../../types/visualLearning';
import {
  ChevronDown,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Focus,
  CheckCircle2
} from 'lucide-react';

interface MindMapViewerProps {
  rootNode: VisualMindNode;
  selectedNodeId: string | null;
  onSelectNode: (node: VisualMindNode) => void;
  revisionMode?: boolean;
  bookmarkedNodeIds?: string[];
}

const BRANCH_PALETTES = [
  {
    chapter: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#93C5FD] border-l-4 border-l-[#2563EB]',
    rail: 'border-l-[#93C5FD]',
    child: 'bg-white text-[#1E293B] border-[#DBEAFE] hover:border-[#3B82F6]',
    focusBtn: 'bg-white text-[#1D4ED8] border-[#93C5FD] hover:bg-[#1D4ED8] hover:text-white',
    focusBtnOn: 'bg-[#1D4ED8] text-white border-[#1D4ED8]',
  },
  {
    chapter: 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7] border-l-4 border-l-[#059669]',
    rail: 'border-l-[#6EE7B7]',
    child: 'bg-white text-[#1E293B] border-[#D1FAE5] hover:border-[#10B981]',
    focusBtn: 'bg-white text-[#047857] border-[#6EE7B7] hover:bg-[#059669] hover:text-white',
    focusBtnOn: 'bg-[#059669] text-white border-[#059669]',
  },
  {
    chapter: 'bg-[#FEF7E0] text-[#92400E] border-[#FCD34D] border-l-4 border-l-[#D97706]',
    rail: 'border-l-[#FCD34D]',
    child: 'bg-white text-[#1E293B] border-[#FEF3C7] hover:border-[#F59E0B]',
    focusBtn: 'bg-white text-[#B45309] border-[#FCD34D] hover:bg-[#D97706] hover:text-white',
    focusBtnOn: 'bg-[#D97706] text-white border-[#D97706]',
  },
  {
    chapter: 'bg-[#FFF1F2] text-[#9F1239] border-[#FDA4AF] border-l-4 border-l-[#E11D48]',
    rail: 'border-l-[#FDA4AF]',
    child: 'bg-white text-[#1E293B] border-[#FFE4E6] hover:border-[#F43F5E]',
    focusBtn: 'bg-white text-[#BE123C] border-[#FDA4AF] hover:bg-[#E11D48] hover:text-white',
    focusBtnOn: 'bg-[#E11D48] text-white border-[#E11D48]',
  },
  {
    chapter: 'bg-[#EEF2FF] text-[#3730A3] border-[#A5B4FC] border-l-4 border-l-[#4F46E5]',
    rail: 'border-l-[#A5B4FC]',
    child: 'bg-white text-[#1E293B] border-[#E0E7FF] hover:border-[#6366F1]',
    focusBtn: 'bg-white text-[#4338CA] border-[#A5B4FC] hover:bg-[#4F46E5] hover:text-white',
    focusBtnOn: 'bg-[#4F46E5] text-white border-[#4F46E5]',
  },
  {
    chapter: 'bg-[#F0FDFA] text-[#115E59] border-[#5EEAD4] border-l-4 border-l-[#0D9488]',
    rail: 'border-l-[#5EEAD4]',
    child: 'bg-white text-[#1E293B] border-[#CCFBF1] hover:border-[#14B8A6]',
    focusBtn: 'bg-white text-[#0F766E] border-[#5EEAD4] hover:bg-[#0D9488] hover:text-white',
    focusBtnOn: 'bg-[#0D9488] text-white border-[#0D9488]',
  },
];

function getImportanceBadge(imp: string): string {
  if (imp === 'Critical') return 'bg-[#FFF1F2] text-[#BE123C] border-[#FDA4AF]';
  if (imp === 'High') return 'bg-[#FEF7E0] text-[#92400E] border-[#FCD34D]';
  return 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]';
}

export const MindMapViewer: React.FC<MindMapViewerProps> = ({
  rootNode,
  selectedNodeId,
  onSelectNode,
  revisionMode = false,
  bookmarkedNodeIds = []
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [focusBranchId, setFocusBranchId] = useState<string | null>(null);
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

  const toggleCollapse = (id: string) => {
    setCollapsedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderNode = (node: VisualMindNode, depth: number, branchIdx = 0) => {
    const isCollapsed = Boolean(collapsedIds[node.id]);
    const isSelected = selectedNodeId === node.id;
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const palette = BRANCH_PALETTES[branchIdx % BRANCH_PALETTES.length];

    const levelStyle =
      node.level === 'subject'
        ? 'bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#0F766E] text-white border-[#1E3A8A] shadow-sm'
        : node.level === 'chapter'
        ? palette.chapter
        : palette.child;

    const visibleChildren =
      node.level === 'subject' && focusBranchId
        ? (node.children || []).filter(c => c.id === focusBranchId)
        : node.children || [];

    return (
      <div
        key={node.id}
        className={depth > 0 ? `ml-2.5 sm:ml-6 pl-2.5 sm:pl-3.5 border-l-2 ${palette.rail} mt-2` : ''}
      >
        <div
          role="treeitem"
          aria-expanded={hasChildren ? !isCollapsed : undefined}
          tabIndex={0}
          onClick={() => onSelectNode(node)}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectNode(node);
            } else if (e.key === 'ArrowRight' && hasChildren && isCollapsed) {
              e.preventDefault();
              toggleCollapse(node.id);
            } else if (e.key === 'ArrowLeft' && hasChildren && !isCollapsed) {
              e.preventDefault();
              toggleCollapse(node.id);
            }
          }}
          className={`rounded-xl border p-2.5 sm:p-3.5 cursor-pointer transition-all overflow-hidden ${levelStyle} ${
            isSelected ? 'ring-2 ring-[#F59E0B] shadow-md' : 'shadow-2xs'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-2">
            <div className="flex items-start gap-1.5 min-w-0 flex-1">
              {hasChildren && (
                <button
                  type="button"
                  aria-label={isCollapsed ? `Expand ${node.title}` : `Collapse ${node.title}`}
                  onClick={e => {
                    e.stopPropagation();
                    toggleCollapse(node.id);
                  }}
                  className="p-0.5 rounded hover:bg-black/10 shrink-0 mt-0.5"
                >
                  {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-serif font-bold text-[14px] sm:text-[15px] leading-snug break-words">
                  {bookmarkedNodeIds.includes(node.id) && (
                    <span className="text-[#F59E0B] mr-1" aria-label="Bookmarked">★</span>
                  )}
                  {node.title}
                </div>
                {!revisionMode && (
                  <p className={`text-[13px] sm:text-xs mt-1 leading-relaxed break-words ${node.level === 'subject' ? 'text-white/95' : 'text-[#334155]'}`}>
                    {node.shortExplanation}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-1 sm:shrink-0 sm:max-w-[44%] sm:justify-end">
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border break-words leading-tight ${
                  node.level === 'subject'
                    ? 'bg-white/20 border-white/30 text-[#FDE047]'
                    : 'bg-[#FEF7E0] border-[#F59E0B]/50 text-[#92400E]'
                }`}
              >
                {node.statutory.provision}
              </span>
              {node.level === 'chapter' && (
                <button
                  type="button"
                  title={focusBranchId === node.id ? 'Exit Focus' : 'Focus This Branch'}
                  onClick={e => {
                    e.stopPropagation();
                    setFocusBranchId(prev => (prev === node.id ? null : node.id));
                  }}
                  className={`p-1 rounded-md border text-[10px] shrink-0 transition-colors ${
                    focusBranchId === node.id ? palette.focusBtnOn : palette.focusBtn
                  }`}
                >
                  <Focus className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {!revisionMode && node.statutory.verificationStatus === 'Verified' && node.level !== 'subject' && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                <CheckCircle2 className="w-3 h-3 shrink-0 text-emerald-600" />
                <span className="break-words">{node.statutory.lawVersion}</span>
              </span>
              <span className={`px-1.5 py-0.5 rounded border font-bold ${getImportanceBadge(node.examImportance)}`}>
                {node.examImportance}
              </span>
            </div>
          )}
        </div>

        {hasChildren && !isCollapsed && (
          <div role="group">
            {visibleChildren.map((child, idx) =>
              renderNode(child, depth + 1, depth === 0 ? idx : branchIdx)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {/* Zoom / Focus Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F8F9FA] px-3 py-2 rounded-xl border border-[#DADCE0] print:hidden">
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setZoom(z => Math.max(0.8, +(z - 0.1).toFixed(2)))}
            className="p-1.5 rounded-lg bg-white border border-[#DADCE0] hover:border-[#166534]"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 text-[11px] font-bold text-[#202124]">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom(z => Math.min(1.2, +(z + 0.1).toFixed(2)))}
            className="p-1.5 rounded-lg bg-white border border-[#DADCE0] hover:border-[#166534]"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setFocusBranchId(null);
              setCollapsedIds({});
            }}
            className="px-2 py-1 rounded-lg bg-white border border-[#DADCE0] hover:border-[#166534] text-[11px] inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="text-[11px] font-mono text-[#5F6368]">
          {focusBranchId ? 'Focus Mode Active · Click Reset to view all chapters' : 'Click any node for full legal breakdown'}
        </div>
      </div>

      {/* Scrollable Zoom Stage */}
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div
          role="tree"
          aria-label={rootNode.title}
          style={
            zoom === 1
              ? undefined
              : {
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                  width: `${(100 / zoom).toFixed(1)}%`
                }
          }
          className="transition-transform duration-150 min-w-0"
        >
          {renderNode(rootNode, 0)}
        </div>
      </div>
    </div>
  );
};
