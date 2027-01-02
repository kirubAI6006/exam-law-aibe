import React, { useState, useMemo } from 'react';
import type { ExamTrack } from '../../types';
import type { VisualMindNode, VisualSubjectPackage } from '../../types/visualLearning';
import {
  VISUAL_SUBJECT_PACKAGES,
  LEGAL_CONNECTIVITY_EDGES,
  getVisualSubjectById
} from '../../data/visual-learning';
import { ExamEngine } from '../../services/examEngine';
import { MindMapViewer } from './MindMapViewer';
import { FlowchartViewer } from './FlowchartViewer';
import { LegalConnectivityGraph } from './LegalConnectivityGraph';
import { JudicialDecisionTree } from './JudicialDecisionTree';
import { LegalNodeDetailsPanel } from './LegalNodeDetailsPanel';
import { LimitationCalculator } from './LimitationCalculator';
import { Sec138Timeline } from './Sec138Timeline';
import { StoryAnimationPlayer } from '../story-animations/StoryAnimationPlayer';
import { getStoriesForSubject, ALL_STORY_ANIMATIONS } from '../../data/story-animations';
import { CollapsibleSectionCard } from '../ui/CollapsibleSectionCard';
import {
  Network,
  GitBranch,
  Link2,
  Gavel,
  Scale,
  Search,
  Zap,
  Maximize2,
  Minimize2,
  Printer,
  CheckCircle2,
  Clock,
  Play,
  ExternalLink,
  BookOpen,
  Award,
  Calculator,
  Download,
  Sparkles
} from 'lucide-react';

interface SubjectVisualDashboardProps {
  examTrack?: ExamTrack;
  initialSubjectId?: string | null;
  onPracticeSubject?: (subjectId: string, limit?: number) => void;
  onNavigate?: (tab: string) => void;
}

type VisualTab = 'mindmap' | 'stories' | 'radial-map' | 'flowcharts' | 'calculator' | 'sec138-timeline' | 'doctrines' | 'cases' | 'connectivity' | 'decision-trees' | 'comparison';

function findNodeById(root: VisualMindNode | undefined, id: string): VisualMindNode | null {
  if (!root) return null;
  if (root.id === id) return root;
  for (const child of root.children || []) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  return null;
}

export const SubjectVisualDashboard: React.FC<SubjectVisualDashboardProps> = ({
  examTrack = 'tn-civil-judge',
  initialSubjectId,
  onPracticeSubject,
  onNavigate
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    initialSubjectId && getVisualSubjectById(initialSubjectId) ? initialSubjectId : 'cpc'
  );
  const [activeTab, setActiveTab] = useState<VisualTab>('mindmap');
  const [selectedMapIndex, setSelectedMapIndex] = useState<number>(0);
  const [selectedNode, setSelectedNode] = useState<VisualMindNode | null>(
    getVisualSubjectById(selectedSubjectId)?.overviewMindMap || null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [revisionMode, setRevisionMode] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [bookmarkedNodeIds, setBookmarkedNodeIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('vl_bookmarked_nodes_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const handleToggleBookmark = (nodeId: string) => {
    setBookmarkedNodeIds(prev => {
      const next = prev.includes(nodeId) ? prev.filter(id => id !== nodeId) : [...prev, nodeId];
      try {
        localStorage.setItem('vl_bookmarked_nodes_v1', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleExportProgress = () => {
    try {
      const snapshot: Record<string, string | null> = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k) snapshot[k] = localStorage.getItem(k);
      }
      const blob = new Blob(
        [JSON.stringify({ exportedAt: new Date().toISOString(), app: 'tn-civil-judge-aibe', data: snapshot }, null, 2)],
        { type: 'application/json' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `law-exam-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // ignore export errors in restricted environments
    }
  };

  const isCJ = examTrack === 'tn-civil-judge';
  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  const activeSubject: VisualSubjectPackage =
    getVisualSubjectById(selectedSubjectId) || VISUAL_SUBJECT_PACKAGES[0];

  const completedCount = useMemo(
    () => VISUAL_SUBJECT_PACKAGES.filter(s => s.status === 'complete').length,
    []
  );

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return VISUAL_SUBJECT_PACKAGES;
    return VISUAL_SUBJECT_PACKAGES.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.overviewSummary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const subjectEdges = useMemo(
    () =>
      LEGAL_CONNECTIVITY_EDGES.filter(
        e => e.fromSubjectId === activeSubject.id || e.toSubjectId === activeSubject.id
      ),
    [activeSubject.id]
  );

  const nodeEdges = useMemo(() => {
    if (!selectedNode) return [];
    return LEGAL_CONNECTIVITY_EDGES.filter(e => e.fromNodeId === selectedNode.id);
  }, [selectedNode]);

  const linkedAppSubjectId = isCJ
    ? activeSubject.tnCjSubjectId || activeSubject.aibeSubjectId
    : activeSubject.aibeSubjectId || activeSubject.tnCjSubjectId;

  const relatedMcqCount = useMemo(() => {
    if (!linkedAppSubjectId) return 0;
    return ExamEngine.getQuestionsBySubject(linkedAppSubjectId).length;
  }, [linkedAppSubjectId]);

  const handleSelectSubject = (subj: VisualSubjectPackage, targetNodeId?: string) => {
    setSelectedSubjectId(subj.id);
    setSelectedMapIndex(0);
    setMobileDetailOpen(false);
    if (targetNodeId && subj.overviewMindMap) {
      setSelectedNode(findNodeById(subj.overviewMindMap, targetNodeId) || subj.overviewMindMap);
      setActiveTab('mindmap');
    } else {
      setSelectedNode(subj.overviewMindMap || null);
      if (subj.status === 'complete') setActiveTab('mindmap');
    }
  };

  const handleSelectMindNode = (node: VisualMindNode) => {
    setSelectedNode(node);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileDetailOpen(true);
    }
  };

  const allSubjectMaps = useMemo(() => {
    const list: VisualMindNode[] = [];
    if (activeSubject.overviewMindMap) list.push(activeSubject.overviewMindMap);
    if (activeSubject.topicMindMaps) list.push(...activeSubject.topicMindMaps);
    return list;
  }, [activeSubject]);

  const currentMindMap = allSubjectMaps[selectedMapIndex] || activeSubject.overviewMindMap;

  return (
    <div
      className={`${
        fullScreen ? 'fixed inset-0 z-50 bg-[#FAF8F5] overflow-y-auto overflow-x-hidden p-3 sm:p-5' : 'max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-3 sm:py-5 overflow-x-hidden'
      } space-y-4 font-sans`}
    >
      {/* Top Global Visual Learning Header */}
      <div className={`bg-white rounded-xl border border-[#DADCE0] border-t-4 ${accentBorderTop} p-4 shadow-xs space-y-3`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] border border-[#166534]/20 text-[10px] font-mono font-bold uppercase">
                <Network className="w-3 h-3" />
                Legal Visual Learning System
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40">
                {completedCount} / {VISUAL_SUBJECT_PACKAGES.length} Subjects Complete · All Live
              </span>
            </div>
            <h1 className="font-serif text-lg sm:text-2xl font-bold text-[#202124] leading-snug">
              Subject Mind Maps, Flowcharts &amp; Judicial Decision Trees
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 print:hidden w-full lg:w-auto">
            <div className="relative flex-1 min-w-[160px] sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-[#718096] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search subject or topic..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#DADCE0] bg-[#FAF8F5] focus:outline-none focus:border-[#166534] w-full sm:w-56"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                if (getStoriesForSubject(activeSubject.id).length > 0) {
                  setActiveTab('stories');
                } else {
                  const bns = getVisualSubjectById('ipc-bns');
                  if (bns) {
                    handleSelectSubject(bns);
                    setActiveTab('stories');
                  }
                }
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#E11D48]/35 bg-[#FFF1F2] text-[#9F1239] hover:bg-[#FFE4E6] inline-flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
              <span>Animated Stories ({ALL_STORY_ANIMATIONS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setRevisionMode(r => !r)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1 transition-colors ${
                revisionMode
                  ? 'bg-[#FBBC05] text-[#202124] border-[#D97706]'
                  : 'bg-white text-[#4A5568] border-[#DADCE0] hover:border-[#166534]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{revisionMode ? 'Revision ON' : 'Revision Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => setFullScreen(f => !f)}
              className="p-1.5 rounded-lg border border-[#DADCE0] bg-white hover:border-[#166534] text-[#4A5568]"
              title={fullScreen ? 'Exit Full Screen' : 'Full Screen'}
              aria-label="Toggle Full Screen"
            >
              {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleExportProgress}
              className="p-1.5 rounded-lg border border-[#DADCE0] bg-white hover:border-[#166534] text-[#4A5568]"
              title="Export Study Progress & Bookmarks (JSON Backup)"
              aria-label="Export Study Progress"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="p-1.5 rounded-lg border border-[#DADCE0] bg-white hover:border-[#166534] text-[#4A5568]"
              title="Print Visual Map"
              aria-label="Print Visual Map"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 15-Subject Pill Selector (Clean 2-Col Grid on Mobile, Wrapped Pills on Tablet/Desktop) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 pt-2 border-t border-[#F0ECE6] print:hidden">
          {filteredSubjects.map(subj => {
            const active = subj.id === activeSubject.id;
            const isComplete = subj.status === 'complete';
            const hasInteractiveMap = Boolean(subj.interactiveMapPath);
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => handleSelectSubject(subj)}
                className={`min-w-0 px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-semibold border transition-all inline-flex items-center gap-1 ${
                  active
                    ? `${accentBg} text-white border-transparent shadow-xs`
                    : isComplete
                    ? 'bg-[#E6F4EA]/60 text-[#166534] border-[#166534]/30 hover:bg-[#E6F4EA]'
                    : hasInteractiveMap
                    ? 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/50 hover:bg-[#FBBC05]/40'
                    : 'bg-[#F8F9FA] text-[#5F6368] border-[#DADCE0] hover:border-[#166534]/40'
                }`}
              >
                {isComplete ? (
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                ) : hasInteractiveMap ? (
                  <Network className="w-3 h-3 shrink-0" />
                ) : (
                  <Clock className="w-3 h-3 shrink-0 opacity-70" />
                )}
                <span className="truncate">{subj.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Subject Banner + Sub-Tabs */}
      <div className="bg-white rounded-xl border border-[#DADCE0] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`text-sm sm:text-base font-serif font-bold ${accentText}`}>
                {activeSubject.name}
              </span>
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                  activeSubject.status === 'complete'
                    ? 'bg-[#E6F4EA] text-[#166534] border-[#166534]/30'
                    : 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/40'
                }`}
              >
                {activeSubject.status === 'complete'
                  ? 'COMPLETE · VERIFIED'
                  : `PHASE ${activeSubject.phase} SCHEDULED`}
              </span>
            </div>
            <p className="text-xs text-[#5F6368] mt-0.5">{activeSubject.overviewSummary}</p>
          </div>

          {linkedAppSubjectId && relatedMcqCount > 0 && onPracticeSubject && (
            <button
              type="button"
              onClick={() => onPracticeSubject(linkedAppSubjectId, Math.min(20, relatedMcqCount))}
              className={`px-3 py-1.5 rounded-lg ${accentBg} text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 print:hidden`}
            >
              <Play className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Practise {activeSubject.shortName} ({relatedMcqCount} MCQs)</span>
            </button>
          )}
        </div>

        {/* Sub-module Tabs (Wrapped cleanly on mobile, zero horizontal overflow) */}
        {activeSubject.status === 'complete' && (() => {
          const subjectStories = getStoriesForSubject(activeSubject.id);
          return (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F0ECE6] pt-2.5 print:hidden">
            {[
              { id: 'mindmap' as VisualTab, label: `Mind Maps (${allSubjectMaps.length})`, icon: Network },
              ...(subjectStories.length > 0
                ? [{ id: 'stories' as VisualTab, label: `Animated Stories (${subjectStories.length})`, icon: Sparkles }]
                : []),
              ...(activeSubject.interactiveMapPath
                ? [{ id: 'radial-map' as VisualTab, label: 'Radial SVG Map', icon: Network }]
                : []),
              { id: 'flowcharts' as VisualTab, label: `Flowcharts (${activeSubject.flowcharts?.length || 0})`, icon: GitBranch },
              ...(activeSubject.id === 'limitation'
                ? [{ id: 'calculator' as VisualTab, label: 'Date Calculator', icon: Calculator }]
                : []),
              ...(activeSubject.id === 'ni-act'
                ? [{ id: 'sec138-timeline' as VisualTab, label: 'Sec. 138 Clock', icon: Clock }]
                : []),
              ...(activeSubject.doctrines?.length
                ? [{ id: 'doctrines' as VisualTab, label: `Doctrines (${activeSubject.doctrines.length})`, icon: BookOpen }]
                : []),
              ...(activeSubject.landmarkCases?.length
                ? [{ id: 'cases' as VisualTab, label: `Cases (${activeSubject.landmarkCases.length})`, icon: Award }]
                : []),
              { id: 'connectivity' as VisualTab, label: `Connectivity (${subjectEdges.length})`, icon: Link2 },
              { id: 'decision-trees' as VisualTab, label: `Decision Trees (${activeSubject.decisionTrees?.length || 0})`, icon: Gavel },
              ...(activeSubject.actComparisons?.length
                ? [{ id: 'comparison' as VisualTab, label: 'Old vs New Act Map', icon: Scale }]
                : [])
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap border transition-colors ${
                    active
                      ? `${accentBg} text-white border-transparent`
                      : 'bg-[#F8F9FA] text-[#4A5568] border-[#DADCE0] hover:border-[#166534]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
          );
        })()}
      </div>

      {/* Main Content Area */}
      {activeSubject.status === 'planned' && activeSubject.interactiveMapPath ? (
        <div className="bg-white rounded-xl border border-[#DADCE0] overflow-hidden shadow-xs">
          <div className="px-4 py-2.5 bg-[#E6F4EA]/60 border-b border-[#DADCE0] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
              <Network className="w-4 h-4" />
              <span>Interactive Radial Mindmap &amp; Flowchart Hybrid — {activeSubject.name}</span>
            </div>
            <a
              href={`${import.meta.env.BASE_URL}${activeSubject.interactiveMapPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold transition-colors"
            >
              <span>Open Full-Page Map</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <iframe
            src={`${import.meta.env.BASE_URL}${activeSubject.interactiveMapPath}`}
            title={`${activeSubject.name} Interactive Mindmap`}
            className="w-full h-[78vh] min-h-[640px] border-0 bg-[#FAF8F5]"
          />
        </div>
      ) : activeSubject.status === 'planned' ? (
        <div className="bg-white rounded-xl border border-[#DADCE0] p-6 text-center space-y-2.5">
          <Clock className="w-7 h-7 text-[#B45309] mx-auto" />
          <h2 className="font-serif text-base font-bold text-[#202124]">
            {activeSubject.name} — Scheduled for Phase {activeSubject.phase}
          </h2>
          <p className="text-xs text-[#5F6368] max-w-xl mx-auto">
            In line with legal-accuracy standards, this subject is marked <strong>Planned</strong> until its verified overview mind map, procedural flowchart, provision connectivity, and judicial decision tree are authored.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('memory-tips')}
                className="px-3 py-1.5 rounded-lg bg-[#E6F4EA] text-[#166534] border border-[#166534]/30 text-xs font-semibold"
              >
                Open Memory Tips
              </button>
            )}
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('mindmaps')}
                className="px-3 py-1.5 rounded-lg bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 text-xs font-semibold"
              >
                Open Quick Flowcharts
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Quick Revision Strip (Collapsible Card) */}
          {activeSubject.quickRevisionPoints && activeSubject.quickRevisionPoints.length > 0 && (
            <CollapsibleSectionCard
              title={`Quick Revision Anchors (${activeSubject.shortName})`}
              subtitle="High-yield exam hooks — collapse anytime for full-height mind map focus"
              badge={`${activeSubject.quickRevisionPoints.length} Anchors`}
              icon={<Zap className="w-4 h-4" />}
              tone="amber"
              defaultOpen={true}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs text-[#78350F]">
                {activeSubject.quickRevisionPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="font-mono font-bold text-[#B45309]">{idx + 1}.</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </CollapsibleSectionCard>
          )}

          {activeTab === 'mindmap' && currentMindMap && (
            <div className="space-y-3">
              {allSubjectMaps.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 print:hidden">
                  {allSubjectMaps.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedMapIndex(idx);
                        setSelectedNode(m);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        selectedMapIndex === idx
                          ? `${accentBg} text-white border-transparent`
                          : 'bg-white text-[#4A5568] border-[#DADCE0] hover:border-[#166534]'
                      }`}
                    >
                      {idx === 0 ? 'Overview Map' : m.title.replace(/ Map.*$/, '')}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-xl border border-[#DADCE0] p-2.5 sm:p-4 overflow-hidden">
                  <MindMapViewer
                    rootNode={currentMindMap}
                    selectedNodeId={selectedNode?.id || null}
                    onSelectNode={handleSelectMindNode}
                    revisionMode={revisionMode}
                    bookmarkedNodeIds={bookmarkedNodeIds}
                  />
                </div>
                <div className="hidden lg:block lg:col-span-5 xl:col-span-4 lg:sticky lg:top-16">
                  <LegalNodeDetailsPanel
                    node={selectedNode}
                    connectedEdges={nodeEdges}
                    relatedMcqCount={relatedMcqCount}
                    isBookmarked={Boolean(selectedNode && bookmarkedNodeIds.includes(selectedNode.id))}
                    onToggleBookmark={handleToggleBookmark}
                    onPracticeTopic={
                      linkedAppSubjectId && onPracticeSubject
                        ? () => onPracticeSubject(linkedAppSubjectId, Math.min(15, relatedMcqCount))
                        : undefined
                    }
                    onNavigateSubjectNode={(targetSubjId, targetNodeId) => {
                      const targetSubj = getVisualSubjectById(targetSubjId);
                      if (targetSubj) handleSelectSubject(targetSubj, targetNodeId);
                    }}
                    onOpenNotesTab={tab => onNavigate?.(tab)}
                  />
                </div>
              </div>

              {/* Mobile / Tablet Slide-Up Details Sheet */}
              {mobileDetailOpen && selectedNode && (
                <div
                  className="lg:hidden fixed inset-0 z-50 bg-black/45 flex items-end justify-center p-2 sm:p-4"
                  onClick={() => setMobileDetailOpen(false)}
                >
                  <div
                    className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-xl"
                    onClick={e => e.stopPropagation()}
                  >
                    <LegalNodeDetailsPanel
                      node={selectedNode}
                      connectedEdges={nodeEdges}
                      relatedMcqCount={relatedMcqCount}
                      isBookmarked={Boolean(selectedNode && bookmarkedNodeIds.includes(selectedNode.id))}
                      onToggleBookmark={handleToggleBookmark}
                      onPracticeTopic={
                        linkedAppSubjectId && onPracticeSubject
                          ? () => {
                              setMobileDetailOpen(false);
                              onPracticeSubject(linkedAppSubjectId, Math.min(15, relatedMcqCount));
                            }
                          : undefined
                      }
                      onNavigateSubjectNode={(targetSubjId, targetNodeId) => {
                        setMobileDetailOpen(false);
                        const targetSubj = getVisualSubjectById(targetSubjId);
                        if (targetSubj) handleSelectSubject(targetSubj, targetNodeId);
                      }}
                      onOpenNotesTab={tab => {
                        setMobileDetailOpen(false);
                        onNavigate?.(tab);
                      }}
                      onClose={() => setMobileDetailOpen(false)}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'doctrines' && activeSubject.doctrines && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSubject.doctrines.map(doc => (
                <div key={doc.id} className="bg-white rounded-xl border border-[#DADCE0] border-l-4 border-l-[#166534] p-3.5 space-y-2 text-xs overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5">
                    <h3 className="font-serif font-bold text-sm text-[#202124] break-words">{doc.name}</h3>
                    <span className="self-start font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-bold break-words">
                      {doc.constitutionalBasis}
                    </span>
                  </div>
                  <p className="text-[#2D3748] leading-relaxed">{doc.meaning}</p>
                  <div className="p-2 rounded-lg bg-[#F8F9FA] border border-[#E8E2DA] space-y-1">
                    <div><strong className="text-[#166534]">Legal Test:</strong> {doc.legalTest}</div>
                    <div><strong className="text-[#92400E]">Hypothetical:</strong> {doc.hypotheticalExample}</div>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {doc.keyCases.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 text-[10px] font-semibold">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'cases' && activeSubject.landmarkCases && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeSubject.landmarkCases.map(c => (
                <div key={c.id} className="bg-white rounded-xl border border-[#DADCE0] border-l-4 border-l-[#D97706] p-3.5 space-y-1.5 text-xs overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#FEF7E0] text-[#92400E] border border-[#F59E0B]/40 shrink-0">
                      SC {c.year}
                    </span>
                    <span className="font-mono text-[10px] text-[#166534] font-bold break-words">{c.articles}</span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#202124]">{c.name}</h3>
                  <p className="text-[#5F6368]"><strong>Facts:</strong> {c.factsBrief}</p>
                  <p className="text-[#202124]"><strong>Principle:</strong> {c.principle}</p>
                  <p className="text-[#166534]"><strong>Significance:</strong> {c.significance}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {c.connectedDoctrines.map((d, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#E6F4EA] text-[#166534] text-[10px] font-mono font-semibold">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stories' && getStoriesForSubject(activeSubject.id).length > 0 && (
            <StoryAnimationPlayer
              stories={getStoriesForSubject(activeSubject.id)}
              subjectTitle={activeSubject.name}
            />
          )}

          {activeTab === 'flowcharts' && (
            <FlowchartViewer flowcharts={activeSubject.flowcharts || []} />
          )}

          {activeTab === 'calculator' && activeSubject.id === 'limitation' && (
            <LimitationCalculator />
          )}

          {activeTab === 'sec138-timeline' && activeSubject.id === 'ni-act' && (
            <Sec138Timeline />
          )}

          {activeTab === 'radial-map' && activeSubject.interactiveMapPath && (
            <div className="bg-white rounded-xl border border-[#DADCE0] overflow-hidden shadow-xs">
              <div className="px-4 py-2.5 bg-[#E6F4EA]/60 border-b border-[#DADCE0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
                  <Network className="w-4 h-4" />
                  <span>Interactive Radial Mindmap — {activeSubject.name}</span>
                </div>
                <a
                  href={`${import.meta.env.BASE_URL}${activeSubject.interactiveMapPath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold transition-colors"
                >
                  <span>Open Full-Page Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                src={`${import.meta.env.BASE_URL}${activeSubject.interactiveMapPath}`}
                title={`${activeSubject.name} Radial Mindmap`}
                className="w-full h-[72vh] min-h-[460px] sm:min-h-[640px] border-0 bg-[#FAF8F5]"
              />
            </div>
          )}

          {activeTab === 'connectivity' && (
            <LegalConnectivityGraph
              edges={subjectEdges}
              onNavigateSubject={(targetSubjId, targetNodeId) => {
                const targetSubj = getVisualSubjectById(targetSubjId);
                if (targetSubj) handleSelectSubject(targetSubj, targetNodeId);
              }}
            />
          )}

          {activeTab === 'decision-trees' && (
            <JudicialDecisionTree trees={activeSubject.decisionTrees || []} />
          )}

          {activeTab === 'comparison' && activeSubject.actComparisons && (
            <div className="space-y-2.5">
              {/* Mobile Stacked Cards */}
              <div className="sm:hidden space-y-2.5">
                {activeSubject.actComparisons.map((row, idx) => (
                  <div key={idx} className="bg-white rounded-xl border border-[#DADCE0] p-3 space-y-1.5 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-[#202124]">{row.topic}</div>
                      <span className="px-1.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold shrink-0">
                        {row.verificationStatus}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-1 pt-1 border-t border-[#F0ECE6] font-mono text-[11px]">
                      <div className="text-[#5F6368]">
                        <span className="font-semibold">Old / Historical:</span> {row.historicalAct} {row.historicalSection}
                      </div>
                      <div className="text-[#166534] font-bold">
                        <span>Current:</span> {row.currentAct} {row.currentSection}
                      </div>
                    </div>
                    <p className="text-[#2D3748] leading-relaxed">{row.keyChange}</p>
                  </div>
                ))}
              </div>

              {/* Tablet / Desktop Table */}
              <div className="hidden sm:block bg-white rounded-xl border border-[#DADCE0] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#E6F4EA] text-[#166534] font-mono uppercase text-[10px] border-b border-[#DADCE0]">
                      <tr>
                        <th className="px-3 py-2">Topic</th>
                        <th className="px-3 py-2">Historical Act</th>
                        <th className="px-3 py-2">Current Act</th>
                        <th className="px-3 py-2">Key Legislative Change</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0ECE6]">
                      {activeSubject.actComparisons.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#FAF8F5]">
                          <td className="px-3 py-2 font-bold text-[#202124]">{row.topic}</td>
                          <td className="px-3 py-2 font-mono text-[#5F6368]">
                            {row.historicalAct} {row.historicalSection}
                          </td>
                          <td className="px-3 py-2 font-mono font-bold text-[#166534]">
                            {row.currentAct} {row.currentSection}
                          </td>
                          <td className="px-3 py-2 text-[#2D3748]">{row.keyChange}</td>
                          <td className="px-3 py-2">
                            <span className="px-1.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] font-mono text-[10px] font-bold">
                              {row.verificationStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
