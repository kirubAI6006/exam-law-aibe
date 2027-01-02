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
  const heroGradient = isCJ
    ? 'bg-gradient-to-r from-[#14532D] via-[#166534] to-[#0F766E]'
    : 'bg-gradient-to-r from-[#881337] via-[#9F1239] to-[#1E3A8A]';

  const getSubjectChipColor = (id: string, active: boolean): string => {
    if (active) {
      return isCJ
        ? 'bg-[#166534] text-white border-[#14532D] shadow-sm ring-2 ring-[#FDE047]'
        : 'bg-[#C70234] text-white border-[#9F1239] shadow-sm ring-2 ring-[#FDE047]';
    }
    if (['constitution', 'gk'].includes(id)) {
      return 'bg-[#EFF6FF] text-[#1E3A8A] border-[#93C5FD] hover:bg-[#DBEAFE]';
    }
    if (['ipc-bns', 'crpc-bnss', 'criminal-minor'].includes(id)) {
      return 'bg-[#FFF1F2] text-[#9F1239] border-[#FDA4AF] hover:bg-[#FFE4E6]';
    }
    if (['cpc', 'evidence-bsa', 'limitation'].includes(id)) {
      return 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7] hover:bg-[#D1FAE5]';
    }
    if (['contract', 'tpa', 'sra', 'ni-act'].includes(id)) {
      return 'bg-[#FEF7E0] text-[#92400E] border-[#FCD34D] hover:bg-[#FDE68A]/70';
    }
    return 'bg-[#EEF2FF] text-[#3730A3] border-[#A5B4FC] hover:bg-[#E0E7FF]';
  };

  const getVisualTabStyle = (tabId: VisualTab, active: boolean): string => {
    const palette: Record<VisualTab, { on: string; off: string }> = {
      mindmap: { on: 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-xs', off: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE] hover:bg-[#DBEAFE]' },
      stories: { on: 'bg-[#E11D48] text-white border-[#E11D48] shadow-xs', off: 'bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3] hover:bg-[#FFE4E6]' },
      'radial-map': { on: 'bg-[#0F766E] text-white border-[#0F766E] shadow-xs', off: 'bg-[#F0FDFA] text-[#115E59] border-[#99F6E4] hover:bg-[#CCFBF1]' },
      flowcharts: { on: 'bg-[#059669] text-white border-[#059669] shadow-xs', off: 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] hover:bg-[#D1FAE5]' },
      calculator: { on: 'bg-[#D97706] text-white border-[#D97706] shadow-xs', off: 'bg-[#FEF7E0] text-[#92400E] border-[#FDE68A] hover:bg-[#FDE68A]/70' },
      'sec138-timeline': { on: 'bg-[#EA580C] text-white border-[#EA580C] shadow-xs', off: 'bg-[#FFF7ED] text-[#9A3412] border-[#FED7AA] hover:bg-[#FFEDD5]' },
      doctrines: { on: 'bg-[#4F46E5] text-white border-[#4F46E5] shadow-xs', off: 'bg-[#EEF2FF] text-[#3730A3] border-[#C7D2FE] hover:bg-[#E0E7FF]' },
      cases: { on: 'bg-[#B45309] text-white border-[#B45309] shadow-xs', off: 'bg-[#FEF7E0] text-[#92400E] border-[#FCD34D] hover:bg-[#FDE68A]/70' },
      connectivity: { on: 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs', off: 'bg-[#F0F9FF] text-[#075985] border-[#BAE6FD] hover:bg-[#E0F2FE]' },
      'decision-trees': { on: 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs', off: 'bg-[#F5F3FF] text-[#5B21B6] border-[#DDD6FE] hover:bg-[#EDE9FE]' },
      comparison: { on: 'bg-[#C2410C] text-white border-[#C2410C] shadow-xs', off: 'bg-[#FFF7ED] text-[#9A3412] border-[#FDBA74] hover:bg-[#FFEDD5]' },
    };
    return active ? palette[tabId].on : palette[tabId].off;
  };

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
      {/* Executive Visual Learning Studio Hero */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className={`${heroGradient} px-4 sm:px-6 py-4 sm:py-5 text-white space-y-3`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[#FDE047] text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Network className="w-3 h-3" />
                  Legal Visual Learning Studio
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#FDE047] text-[#1E293B]">
                  {completedCount}/{VISUAL_SUBJECT_PACKAGES.length} Subjects · {ALL_STORY_ANIMATIONS.length} Animated Stories
                </span>
              </div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                Mind Maps, Flowcharts, Decision Trees &amp; Animated Stories
              </h1>
              <p className="text-xs text-white/85 font-serif max-w-2xl">
                Color-coded legal branch maps, step-by-step procedural flowcharts, Old-vs-New Act bridges, and interactive statutory illustration stories.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 print:hidden w-full lg:w-auto">
              <div className="relative flex-1 min-w-[160px] sm:flex-initial">
                <Search className="w-3.5 h-3.5 text-white/70 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Filter 15 subjects..."
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-white/25 bg-white/15 text-white placeholder-white/70 focus:outline-none focus:bg-white focus:text-[#1E293B] focus:placeholder-[#64748B] w-full sm:w-48 transition-colors"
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
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FDE047] text-[#1E293B] hover:bg-[#FEF08A] inline-flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#BE123C]" />
                <span>Animated Stories ({ALL_STORY_ANIMATIONS.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setRevisionMode(r => !r)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border inline-flex items-center gap-1 transition-colors ${
                  revisionMode
                    ? 'bg-white text-[#1E293B] border-white'
                    : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-[#FDE047]" />
                <span>{revisionMode ? 'Compact ON' : 'Compact Mode'}</span>
              </button>

              <button
                type="button"
                onClick={() => setFullScreen(f => !f)}
                className="p-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white"
                title={fullScreen ? 'Exit Full Screen' : 'Full Screen'}
                aria-label="Toggle Full Screen"
              >
                {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleExportProgress}
                className="p-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white"
                title="Export Study Progress & Bookmarks (JSON Backup)"
                aria-label="Export Study Progress"
              >
                <Download className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="p-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white"
                title="Print Visual Map"
                aria-label="Print Visual Map"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Color-Coded 15-Subject Selector Strip */}
        <div className="p-3 sm:p-4 bg-[#FAF8F5] space-y-2 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold uppercase tracking-wider text-[#475569]">
              Choose Subject (Color-Coded by Law Domain)
            </span>
            <div className="hidden sm:flex items-center gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1 text-[#1E3A8A]"><span className="w-2 h-2 rounded-full bg-[#3B82F6]" />Public/GK</span>
              <span className="inline-flex items-center gap-1 text-[#9F1239]"><span className="w-2 h-2 rounded-full bg-[#E11D48]" />Criminal</span>
              <span className="inline-flex items-center gap-1 text-[#065F46]"><span className="w-2 h-2 rounded-full bg-[#10B981]" />Procedure</span>
              <span className="inline-flex items-center gap-1 text-[#92400E]"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" />Civil/Prop</span>
              <span className="inline-flex items-center gap-1 text-[#3730A3]"><span className="w-2 h-2 rounded-full bg-[#6366F1]" />Family/TN/Logic</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
            {filteredSubjects.map(subj => {
              const active = subj.id === activeSubject.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => handleSelectSubject(subj)}
                  className={`min-w-0 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${getSubjectChipColor(subj.id, active)}`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#FDE047]' : 'opacity-75'}`} />
                  <span className="truncate">{subj.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Subject Banner + Live Visual Stats + Vibrant Sub-Tabs */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 shadow-xs space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-base sm:text-lg font-serif font-bold ${accentText}`}>
                {activeSubject.name}
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#6EE7B7]">
                VERIFIED SYLLABUS
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed max-w-3xl">
              {activeSubject.overviewSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <span className="px-2 py-1 rounded-lg bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] font-bold">
                {allSubjectMaps.length} Maps
              </span>
              <span className="px-2 py-1 rounded-lg bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] font-bold">
                {activeSubject.flowcharts?.length || 0} Flows
              </span>
              <span className="px-2 py-1 rounded-lg bg-[#FFF1F2] text-[#9F1239] border border-[#FECDD3] font-bold">
                {getStoriesForSubject(activeSubject.id).length} Stories
              </span>
            </div>
            {linkedAppSubjectId && relatedMcqCount > 0 && onPracticeSubject && (
              <button
                type="button"
                onClick={() => onPracticeSubject(linkedAppSubjectId, Math.min(20, relatedMcqCount))}
                className={`px-3 py-1.5 rounded-lg ${accentBg} text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 shadow-xs print:hidden`}
              >
                <Play className="w-3.5 h-3.5 text-[#FDE047]" />
                <span>Practise {activeSubject.shortName} ({relatedMcqCount} MCQs)</span>
              </button>
            )}
          </div>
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
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap border transition-all ${getVisualTabStyle(tab.id, active)}`}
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
