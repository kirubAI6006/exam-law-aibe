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

  const renderNode = (node: VisualMindNode, depth: number) => {
    const isCollapsed = Boolean(collapsedIds[node.id]);
    const isSelected = selectedNodeId === node.id;
    const hasChildren = Boolean(node.children && node.children.length > 0);

    const levelStyle =
      node.level === 'subject'
        ? 'bg-[#166534] text-white border-[#166534]'
        : node.level === 'chapter'
        ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/40'
        : 'bg-white text-[#202124] border-[#DADCE0]';

    const visibleChildren =
      node.level === 'subject' && focusBranchId
        ? (node.children || []).filter(c => c.id === focusBranchId)
        : node.children || [];

    return (
      <div key={node.id} className={depth > 0 ? 'ml-2.5 sm:ml-6 pl-2 sm:pl-3 border-l-2 border-[#DADCE0] mt-2' : ''}>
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
          className={`rounded-xl border p-2.5 sm:p-3 cursor-pointer transition-all overflow-hidden ${levelStyle} ${
            isSelected ? 'ring-2 ring-[#FBBC05] shadow-sm' : 'hover:border-[#166534]'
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
                    <span className="text-[#D97706] mr-1" aria-label="Bookmarked">★</span>
                  )}
                  {node.title}
                </div>
                {!revisionMode && (
                  <p className={`text-[13px] sm:text-xs mt-1 leading-relaxed break-words ${node.level === 'subject' ? 'text-white/95' : 'text-[#4A5568]'}`}>
                    {node.shortExplanation}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-1 sm:shrink-0 sm:max-w-[42%] sm:justify-end">
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded border break-words leading-tight ${
                  node.level === 'subject'
                    ? 'bg-white/15 border-white/30 text-white'
                    : 'bg-[#FEF7E0] border-[#F59E0B]/40 text-[#92400E]'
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
                  className={`p-1 rounded border text-[10px] shrink-0 ${
                    focusBranchId === node.id
                      ? 'bg-[#166534] text-white border-[#166534]'
                      : 'bg-white text-[#166534] border-[#166534]/30 hover:bg-[#166534] hover:text-white'
                  }`}
                >
                  <Focus className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {!revisionMode && node.statutory.verificationStatus === 'Verified' && node.level !== 'subject' && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono text-[#5F6368]">
              <span className="inline-flex items-center gap-0.5 text-[#166534]">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span className="break-words">{node.statutory.lawVersion}</span>
              </span>
              <span>· {node.examImportance}</span>
            </div>
          )}
        </div>

        {hasChildren && !isCollapsed && (
          <div role="group">
            {visibleChildren.map(child => renderNode(child, depth + 1))}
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
