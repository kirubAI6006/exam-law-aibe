import React, { useState, useMemo, useEffect } from 'react';
import type { ExamTrack } from '../../types';
import { VISUAL_SUBJECT_PACKAGES } from '../../data/visual-learning';
import {
  DISCOVERY_INVENTORY,
  LEGAL_LIBRARY_EXPLAINERS,
  REFERENCE_INVENTORY_SUBJECTS,
  TORTS_PRACTICE_QUESTIONS,
  type LegalExplainer,
  type ReferenceInventorySubject
} from '../../data/learning-library';
import { ExamEngine } from '../../services/examEngine';
import {
  BookOpen,
  Search,
  CheckCircle2,
  Play,
  Network,
  Scale,
  AlertTriangle,
  Library,
  Bookmark,
  Layers,
  Info,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCcw,
  Award,
  Sparkles,
  FileText,
  X
} from 'lucide-react';
import { CpcLearningCentreView } from '../cpc-learning-centre/CpcLearningCentreView';
import { CollapsibleSectionCard } from '../ui/CollapsibleSectionCard';
import {
  ConstitutionLearningCentreView,
  EvidenceLearningCentreView,
  ContractLearningCentreView,
  TpaLearningCentreView,
  SraLearningCentreView,
  LimitationLearningCentreView,
  NiActLearningCentreView,
  BnsLearningCentreView,
  BnssLearningCentreView,
  CmaLearningCentreView,
  TenancyLearningCentreView,
  FamilyLearningCentreView,
  GkLearningCentreView,
  ReasoningLearningCentreView
} from '../cpc-learning-centre/SubjectLearningCentreView';

interface LegalLearningLibraryViewProps {
  examTrack?: ExamTrack;
  onOpenVisualSubject?: (visualSubjectId: string) => void;
  onPracticeSubject?: (subjectId: string, limit?: number) => void;
}

type LibraryTab = 'subjects' | 'explainers' | 'practice' | 'mindmaps';
const PAGE_SIZE = 15;

export const LegalLearningLibraryView: React.FC<LegalLearningLibraryViewProps> = ({
  examTrack = 'tn-civil-judge',
  onOpenVisualSubject,
  onPracticeSubject
}) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('subjects');
  const [activeCentre, setActiveCentre] = useState<'none' | 'cpc' | 'constitution' | 'evidence' | 'contract' | 'tpa' | 'sra' | 'limitation' | 'ni-act' | 'bns' | 'bnss' | 'cma' | 'tenancy' | 'family' | 'gk' | 'reasoning'>('none');
  const [selectedSubject, setSelectedSubject] = useState<ReferenceInventorySubject | null>(null);
  const [inAppTopicModal, setInAppTopicModal] = useState<{ title: string; contentType: string; subjectName: string; mappedVisualId: string | null } | null>(null);
  const [dirSearch, setDirSearch] = useState('');
  const [dirTypeFilter, setDirTypeFilter] = useState<'all' | 'explainer' | 'mcq' | 'mind-map'>('all');
  const [dirPage, setDirPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [selectedExplainer, setSelectedExplainer] = useState<LegalExplainer>(LEGAL_LIBRARY_EXPLAINERS[0]);

  const [practiceCount, setPracticeCount] = useState<number>(20);
  const [tortsDiff, setTortsDiff] = useState<'All' | 'Easy' | 'Moderate' | 'Difficult'>('All');
  const [tortsNegMark, setTortsNegMark] = useState(true);
  const [tortsTimed, setTortsTimed] = useState(false);
  const [tortsSecondsLeft, setTortsSecondsLeft] = useState(600);
  const [tortsAnswers, setTortsAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [tortsSubmitted, setTortsSubmitted] = useState(false);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ll_bookmarked_explainers_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ll_completed_explainers_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ll_recent_explainers_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const isCJ = examTrack === 'tn-civil-judge';
  const accentBg = isCJ ? 'bg-[#166534]' : 'bg-[#C70234]';
  const accentText = isCJ ? 'text-[#166534]' : 'text-[#C70234]';
  const accentBorderTop = isCJ ? 'border-t-[#166534]' : 'border-t-[#C70234]';

  // Timer for Torts mini-quiz when timed mode is active
  useEffect(() => {
    if (!tortsTimed || tortsSubmitted || activeTab !== 'practice') return;
    const id = window.setInterval(() => {
      setTortsSecondsLeft(s => {
        if (s <= 1) {
          setTortsSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [tortsTimed, tortsSubmitted, activeTab]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('ll_bookmarked_explainers_v1', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('ll_completed_explainers_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const openExplainer = (exp: LegalExplainer) => {
    setSelectedExplainer(exp);
    setActiveTab('explainers');
    setRecentIds(prev => {
      const next = [exp.id, ...prev.filter(x => x !== exp.id)].slice(0, 5);
      try {
        localStorage.setItem('ll_recent_explainers_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filteredExplainers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEGAL_LIBRARY_EXPLAINERS.filter(item => {
      const matchesSubj = subjectFilter === 'all' || item.subjectId === subjectFilter;
      const matchesBm = !bookmarksOnly || bookmarkedIds.includes(item.id);
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subjectLabel.toLowerCase().includes(q) ||
        item.shortDefinition.toLowerCase().includes(q) ||
        item.statutoryProvisions.some(s => s.toLowerCase().includes(q));
      return matchesSubj && matchesBm && matchesQ;
    });
  }, [searchQuery, subjectFilter, bookmarksOnly, bookmarkedIds]);

  const subjectDirectoryPages = useMemo(() => {
    if (!selectedSubject) return [];
    const q = dirSearch.trim().toLowerCase();
    return DISCOVERY_INVENTORY.pages.filter(p => {
      if (p.subjectSlug !== selectedSubject.slug) return false;
      if (p.contentType === 'subject-landing') return false;
      if (dirTypeFilter !== 'all' && p.contentType !== dirTypeFilter) return false;
      if (!q) return true;
      return p.pageTitle.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q);
    });
  }, [selectedSubject, dirSearch, dirTypeFilter]);

  const totalDirPages = Math.max(1, Math.ceil(subjectDirectoryPages.length / PAGE_SIZE));
  const paginatedDirPages = subjectDirectoryPages.slice((dirPage - 1) * PAGE_SIZE, dirPage * PAGE_SIZE);

  const recommendedNext = useMemo(() => {
    return LEGAL_LIBRARY_EXPLAINERS.find(e => !completedIds.includes(e.id)) || LEGAL_LIBRARY_EXPLAINERS[0];
  }, [completedIds]);

  const filteredTortsQs = useMemo(() => {
    if (tortsDiff === 'All') return TORTS_PRACTICE_QUESTIONS;
    return TORTS_PRACTICE_QUESTIONS.filter(q => q.difficulty === tortsDiff);
  }, [tortsDiff]);

  const tortsScore = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of filteredTortsQs) {
      const chosen = tortsAnswers[q.id];
      if (!chosen) continue;
      if (chosen === q.correctAnswer) correct++;
      else wrong++;
    }
    const net = tortsNegMark ? Number((correct - wrong * 0.25).toFixed(2)) : correct;
    return { correct, wrong, unanswered: filteredTortsQs.length - correct - wrong, net };
  }, [filteredTortsQs, tortsAnswers, tortsNegMark]);

  const practiceModules = useMemo(
    () => [
      { id: 'tn-cj-cpc', label: 'Code of Civil Procedure (CPC)', visualId: 'cpc', count: ExamEngine.getQuestionsBySubject('tn-cj-cpc').length },
      { id: 'tn-cj-constitution', label: 'Constitution of India', visualId: 'constitution', count: ExamEngine.getQuestionsBySubject('tn-cj-constitution').length },
      { id: 'tn-cj-evidence-bsa', label: 'Evidence Act & BSA 2023', visualId: 'evidence-bsa', count: ExamEngine.getQuestionsBySubject('tn-cj-evidence-bsa').length },
      { id: 'tn-cj-contract', label: 'Indian Contract Act', visualId: 'contract', count: ExamEngine.getQuestionsBySubject('tn-cj-contract').length },
      { id: 'tn-cj-tpa', label: 'Transfer of Property Act', visualId: 'tpa', count: ExamEngine.getQuestionsBySubject('tn-cj-tpa').length },
      { id: 'tn-cj-sra', label: 'Specific Relief Act', visualId: 'sra', count: ExamEngine.getQuestionsBySubject('tn-cj-sra').length },
      { id: 'tn-cj-limitation', label: 'Limitation Act', visualId: 'limitation', count: ExamEngine.getQuestionsBySubject('tn-cj-limitation').length },
      { id: 'tn-cj-ni-act', label: 'Negotiable Instruments Act', visualId: 'ni-act', count: ExamEngine.getQuestionsBySubject('tn-cj-ni-act').length },
      { id: 'tn-cj-ipc-bns', label: 'IPC & BNS 2023', visualId: 'ipc-bns', count: ExamEngine.getQuestionsBySubject('tn-cj-ipc-bns').length },
      { id: 'tn-cj-crpc-bnss', label: 'CrPC & BNSS 2023', visualId: 'crpc-bnss', count: ExamEngine.getQuestionsBySubject('tn-cj-crpc-bnss').length },
      { id: 'tn-cj-criminal-minor', label: 'Criminal Minor Acts', visualId: 'criminal-minor', count: ExamEngine.getQuestionsBySubject('tn-cj-criminal-minor').length },
      { id: 'tn-cj-rent-law', label: 'Tamil Nadu Tenancy Laws', visualId: 'tn-tenancy', count: ExamEngine.getQuestionsBySubject('tn-cj-rent-law').length },
      { id: 'tn-cj-family-law', label: 'Family Laws (Hindu, Muslim & Christian)', visualId: 'family-law', count: ExamEngine.getQuestionsBySubject('tn-cj-family-law').length }
    ],
    []
  );

  const readinessPct = Math.round((completedIds.length / LEGAL_LIBRARY_EXPLAINERS.length) * 100);

  if (activeCentre === 'cpc') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <CpcLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'constitution') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <ConstitutionLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'evidence') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <EvidenceLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'contract') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <ContractLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'tpa') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <TpaLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'sra') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <SraLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'limitation') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <LimitationLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'ni-act') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <NiActLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'bns') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <BnsLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'bnss') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <BnssLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'cma') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <CmaLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'tenancy') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <TenancyLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'family') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <FamilyLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'gk') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <GkLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  if (activeCentre === 'reasoning') {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4">
        <ReasoningLearningCentreView onBack={() => setActiveCentre('none')} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 space-y-4">
      {/* Compact Header Banner */}
      <div className={`bg-white border border-[#E8E2DA] border-t-4 ${accentBorderTop} rounded-2xl p-4 sm:p-5 shadow-xs`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#5F6368] mb-1">
              <Library className={`w-3.5 h-3.5 ${accentText}`} />
              <span>Legal Learning Library • 100% In-App Native Popups</span>
            </div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1A365D]">
              Structured Explainers, Topic Directory, Practice &amp; Mind Maps
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5568] mt-1 max-w-3xl">
              {DISCOVERY_INVENTORY.summary.totalPagesDiscovered} topics inventoried across 12 subjects + 5 TN Civil Judge exclusive modules. All explainers, Bare Act provisions, MCQs, case laws, and mind maps open natively inside the app — zero external redirects.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={() => setActiveCentre('cpc')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#166534] hover:bg-[#14532D] text-xs font-semibold text-white shadow-xs"
            >
              <Scale className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>CPC Centre (01)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('constitution')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1A365D] hover:bg-[#2A4A7F] text-xs font-semibold text-white shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Constitution (02)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('evidence')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#92400E] hover:bg-[#78350F] text-xs font-semibold text-white shadow-xs"
            >
              <FileText className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Evidence / BSA (03)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('contract')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-xs font-semibold text-white shadow-xs"
            >
              <Scale className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Contract Act (04)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('tpa')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#5B21B6] hover:bg-[#4C1D95] text-xs font-semibold text-white shadow-xs"
            >
              <Layers className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>TPA 1882 (05)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('sra')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#9D174D] hover:bg-[#831843] text-xs font-semibold text-white shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>SRA 1963 (06)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('limitation')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-xs font-semibold text-white shadow-xs"
            >
              <Clock className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Limitation (07)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('ni-act')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-xs font-semibold text-white shadow-xs"
            >
              <Award className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>NI Act (08)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('bns')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#991B1B] hover:bg-[#7F1D1D] text-xs font-semibold text-white shadow-xs"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>IPC / BNS (09)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('bnss')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0C4A6E] hover:bg-[#075985] text-xs font-semibold text-white shadow-xs"
            >
              <Scale className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>CrPC / BNSS (10)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('cma')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-xs font-semibold text-white shadow-xs"
            >
              <Layers className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Minor Acts (11)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('tenancy')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#115E59] hover:bg-[#134E4A] text-xs font-semibold text-white shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>TN Tenancy (12)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('family')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#6B21A8] hover:bg-[#581C87] text-xs font-semibold text-white shadow-xs"
            >
              <Scale className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Family Laws (13)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('gk')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0E7490] hover:bg-[#155E75] text-xs font-semibold text-white shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>GK &amp; CA (14)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCentre('reasoning')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-semibold text-white shadow-xs"
            >
              <Award className="w-3.5 h-3.5 text-[#FBBC05]" />
              <span>Reasoning (15)</span>
            </button>
          </div>
        </div>

        {/* Phase 7 Personal Study Progress Strip */}
        <div className="mt-3 pt-3 border-t border-[#F0ECE6] flex flex-wrap items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E6F4EA] text-[#166534] font-semibold">
            <Award className="w-3.5 h-3.5" />
            Studied: {completedIds.length}/{LEGAL_LIBRARY_EXPLAINERS.length} ({readinessPct}%)
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FEF7E0] text-[#92400E] font-semibold">
            <Bookmark className="w-3.5 h-3.5" />
            Saved: {bookmarkedIds.length}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] font-mono">
            {DISCOVERY_INVENTORY.summary.totalPagesDiscovered} Inventoried Links • 0 Inaccessible
          </span>
          <button
            type="button"
            onClick={() => openExplainer(recommendedNext)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A365D] text-white font-semibold hover:bg-[#2A4A7F]"
          >
            <Sparkles className="w-3 h-3 text-[#FBBC05]" />
            Next: {recommendedNext.title.slice(0, 32)}{recommendedNext.title.length > 32 ? '…' : ''}
          </button>
          {recentIds.length > 0 && (() => {
            const recent = LEGAL_LIBRARY_EXPLAINERS.find(e => e.id === recentIds[0]);
            if (!recent) return null;
            return (
              <button
                type="button"
                onClick={() => openExplainer(recent)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E8E2DA] text-[#4A5568] hover:text-[#1A365D]"
              >
                <Clock className="w-3 h-3" />
                Recent: {recent.subjectLabel}
              </button>
            );
          })()}
        </div>

        {/* 4-Tab Bar */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-[#F0ECE6]">
          {(
            [
              { id: 'subjects', label: 'Explore Subjects (12 + 5)', icon: Layers },
              { id: 'explainers', label: `Explainer Centre (${LEGAL_LIBRARY_EXPLAINERS.length})`, icon: BookOpen },
              { id: 'practice', label: 'Practice Centre (MCQs)', icon: Play },
              { id: 'mindmaps', label: 'Mind Map Centre (15)', icon: Network }
            ] as const
          ).map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  active
                    ? `${accentBg} text-white shadow-xs`
                    : 'bg-[#FAF8F5] text-[#1A365D] hover:bg-[#F0ECE6] border border-[#E8E2DA]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: EXPLORE SUBJECTS */}
      {activeTab === 'subjects' && !selectedSubject && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {REFERENCE_INVENTORY_SUBJECTS.map(subj => {
              const relatedExplainers = LEGAL_LIBRARY_EXPLAINERS.filter(
                e =>
                  e.subjectId === subj.mappedVisualSubjectId ||
                  (subj.slug === 'torts' && e.subjectId === 'torts')
              );
              const studiedCount = relatedExplainers.filter(e => completedIds.includes(e.id)).length;
              return (
                <div
                  key={subj.slug}
                  className="bg-white border border-[#E8E2DA] rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#166534]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-serif font-bold text-sm text-[#1A365D]">{subj.name}</h2>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                          subj.mappedVisualSubjectId
                            ? 'bg-[#E6F4EA] text-[#166534]'
                            : 'bg-[#FEF7E0] text-[#92400E]'
                        }`}
                      >
                        {subj.mappedVisualSubjectId ? 'Mapped' : 'Gap-Bridge'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2 text-[11px] font-mono text-[#5F6368]">
                      <span>{subj.explainerCount} Explainers</span>
                      <span>•</span>
                      <span>{subj.mcqCount} MCQs</span>
                      <span>•</span>
                      <span>{subj.mindMapCount} Maps</span>
                    </div>
                    {relatedExplainers.length > 0 && (
                      <div className="mt-2 text-[11px] text-[#166534] font-semibold">
                        Progress: {studiedCount}/{relatedExplainers.length} core explainers studied
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F0ECE6]">
                    <button
                      type="button"
                      onClick={() => {
                        if (subj.slug === 'cpc') {
                          setActiveCentre('cpc');
                          return;
                        }
                        if (subj.slug === 'constitution') {
                          setActiveCentre('constitution');
                          return;
                        }
                        if (subj.slug === 'bsa') {
                          setActiveCentre('evidence');
                          return;
                        }
                        if (subj.slug === 'contract') {
                          setActiveCentre('contract');
                          return;
                        }
                        if (subj.slug === 'tpa') {
                          setActiveCentre('tpa');
                          return;
                        }
                        if (subj.slug === 'specific-relief') {
                          setActiveCentre('sra');
                          return;
                        }
                        if (subj.slug === 'limitation') {
                          setActiveCentre('limitation');
                          return;
                        }
                        if (subj.slug === 'bns') {
                          setActiveCentre('bns');
                          return;
                        }
                        if (subj.slug === 'bnss') {
                          setActiveCentre('bnss');
                          return;
                        }
                        if (subj.slug === 'hindu-law' || subj.slug === 'muslim-law') {
                          setActiveCentre('family');
                          return;
                        }
                        setSelectedSubject(subj);
                        setDirSearch('');
                        setDirTypeFilter('all');
                        setDirPage(1);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-white ${accentBg}`}
                    >
                      {subj.slug === 'cpc'
                        ? 'Open CPC Centre'
                        : subj.slug === 'constitution'
                        ? 'Open Constitution Centre'
                        : subj.slug === 'bsa'
                        ? 'Open Evidence / BSA Centre'
                        : subj.slug === 'contract'
                        ? 'Open Contract Centre'
                        : subj.slug === 'tpa'
                        ? 'Open TPA Centre'
                        : subj.slug === 'specific-relief'
                        ? 'Open SRA Centre'
                        : subj.slug === 'limitation'
                        ? 'Open Limitation Centre'
                        : subj.slug === 'bns'
                        ? 'Open IPC / BNS Centre'
                        : subj.slug === 'bnss'
                        ? 'Open CrPC / BNSS Centre'
                        : subj.slug === 'hindu-law' || subj.slug === 'muslim-law'
                        ? 'Open Family Laws Centre'
                        : 'Open Subject Hub'}
                    </button>
                    {subj.mappedVisualSubjectId && onOpenVisualSubject && (
                      <button
                        type="button"
                        onClick={() => onOpenVisualSubject(subj.mappedVisualSubjectId!)}
                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]"
                      >
                        Mind Map
                      </button>
                    )}
                    <span className="ml-auto text-[10px] font-mono text-[#718096]">
                      {subj.slug === 'cpc'
                        ? '35 Explainers • 30 Tests • 17 Maps'
                        : subj.slug === 'constitution'
                        ? '49 Explainers • 43 Tests • 39 Maps • 26 Parts'
                        : subj.slug === 'bsa'
                        ? '34 Explainers • 20 Tests • 20 Maps • BSA/IEA'
                        : subj.slug === 'contract'
                        ? '30 Explainers • 26 Tests • 22 Maps • 11 Chs'
                        : subj.slug === 'tpa'
                        ? '27 Explainers • 31 Tests • 26 Maps • 8 Chs'
                        : subj.slug === 'specific-relief'
                        ? '21 Explainers • 22 Tests • 19 Maps • 2018'
                        : subj.slug === 'limitation'
                        ? '18 Explainers • 16 Tests • 17 Maps • Calc Lab'
                        : subj.slug === 'bns'
                        ? '17 Explainers • 12 Tests • 20 Maps • 20 Chs'
                        : subj.slug === 'bnss'
                        ? '18 Explainers • 12 Tests • 20 Maps • 39 Chs'
                        : subj.slug === 'hindu-law' || subj.slug === 'muslim-law'
                        ? '16 Explainers • 14 Tests • 20 Maps • Calc Lab'
                        : 'In-App Verified'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TN Civil Judge Exclusive Modules (Collapsible Card) */}
          <CollapsibleSectionCard
            title="TN Civil Judge Exclusive Modules"
            subtitle="Retained as full independent in-app Learning Centres for complete TN Civil Judge Prelims & Mains coverage"
            badge="5 Exclusive Modules"
            icon={<Scale className="w-4 h-4" />}
            tone="emerald"
            defaultOpen={true}
          >
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'ni-act', label: 'Negotiable Instruments Act (125 MCQs)' },
                { id: 'criminal-minor', label: 'Criminal Minor Acts (16 Acts • 205 MCQs)' },
                { id: 'tn-tenancy', label: 'TN Tenancy Laws 2017 (140 MCQs)' },
                { id: 'gk', label: 'General Knowledge & Current Affairs (305 MCQs)' },
                { id: 'reasoning', label: 'Reasoning & Mental Ability (510 MCQs)' }
              ].map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() =>
                    m.id === 'ni-act'
                      ? setActiveCentre('ni-act')
                      : m.id === 'criminal-minor'
                      ? setActiveCentre('cma')
                      : m.id === 'tn-tenancy'
                      ? setActiveCentre('tenancy')
                      : m.id === 'gk'
                      ? setActiveCentre('gk')
                      : m.id === 'reasoning'
                      ? setActiveCentre('reasoning')
                      : onOpenVisualSubject?.(m.id)
                  }
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E6F4EA] text-[#166534] hover:bg-[#166534] hover:text-white transition-colors"
                >
                  {m.label}
                </button>
              ))}
            </div>
          </CollapsibleSectionCard>
        </div>
      )}

      {/* TAB 1B: SUBJECT DETAIL HUB (Phase 4A) */}
      {activeTab === 'subjects' && selectedSubject && (() => {
        const subjectExplainers = LEGAL_LIBRARY_EXPLAINERS.filter(
          e =>
            e.subjectId === selectedSubject.mappedVisualSubjectId ||
            (selectedSubject.slug === 'torts' && e.subjectId === 'torts')
        );
        const visualPkg = selectedSubject.mappedVisualSubjectId
          ? VISUAL_SUBJECT_PACKAGES.find(v => v.id === selectedSubject.mappedVisualSubjectId)
          : null;
        const practiceTarget = practiceModules.find(m => m.visualId === selectedSubject.mappedVisualSubjectId);

        return (
          <div className="space-y-4">
            <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSubject(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#F0ECE6]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All 12 Subjects</span>
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedSubject.mappedVisualSubjectId && onOpenVisualSubject && (
                    <button
                      type="button"
                      onClick={() => onOpenVisualSubject(selectedSubject.mappedVisualSubjectId!)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${accentBg} flex items-center gap-1`}
                    >
                      <Network className="w-3.5 h-3.5" />
                      <span>Open Mind Map</span>
                    </button>
                  )}
                  {practiceTarget && onPracticeSubject && (
                    <button
                      type="button"
                      onClick={() => onPracticeSubject(practiceTarget.id, practiceCount)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1A365D] text-white hover:bg-[#2A4A7F] flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Practice ({practiceTarget.count} MCQs)</span>
                    </button>
                  )}
                  {selectedSubject.slug === 'torts' && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('practice')}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1A365D] text-white hover:bg-[#2A4A7F] flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Torts Mini-Quiz (10 MCQs)</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-xl font-bold text-[#1A365D]">{selectedSubject.name}</h2>
                <p className="text-xs text-[#5F6368] mt-1">
                  {visualPkg
                    ? `${visualPkg.overviewSummary} • Mapped to existing Visual Learning & MCQ engine.`
                    : 'Independently authored Law of Torts gap-bridge module with Explainers and original verified MCQs.'}
                </p>
              </div>

              {/* Core Independently Authored Explainers for this Subject */}
              {subjectExplainers.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase text-[#166534]">
                    Independently Authored Explainers ({subjectExplainers.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {subjectExplainers.map(exp => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => openExplainer(exp)}
                        className="text-left p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] hover:border-[#166534] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-xs text-[#1A365D]">{exp.title}</span>
                          {completedIds.includes(exp.id) && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-[#5F6368] mt-1 line-clamp-2">{exp.shortDefinition}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Statutory Provision Directory */}
              {subjectExplainers.length > 0 && (
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                  <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D] mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Key Statutory Provisions Directory</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {subjectExplainers.flatMap(e => e.statutoryProvisions).map((prov, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-[#E8E2DA] text-[#2D3748]"
                      >
                        {prov}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Paginated Nested Topic Directory (from real discoveryInventory.json) */}
              <div className="space-y-3 pt-2 border-t border-[#F0ECE6]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D]">
                      Discovered Reference Topic Directory ({subjectDirectoryPages.length} items)
                    </h3>
                    <p className="text-[11px] text-[#5F6368]">
                      Click any topic to open its in-app study popup, visual mind map, or practice module directly inside this application.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'explainer', 'mcq', 'mind-map'] as const).map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setDirTypeFilter(t);
                          setDirPage(1);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize ${
                          dirTypeFilter === t
                            ? `${accentBg} text-white`
                            : 'bg-[#FAF8F5] text-[#4A5568] border border-[#E8E2DA]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={dirSearch}
                    onChange={e => {
                      setDirSearch(e.target.value);
                      setDirPage(1);
                    }}
                    placeholder={`Filter ${selectedSubject.name} topics...`}
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-[#E8E2DA] focus:outline-none focus:border-[#166534]"
                  />
                </div>

                <div className="divide-y divide-[#F0ECE6] border border-[#E8E2DA] rounded-xl overflow-hidden">
                  {paginatedDirPages.map(page => (
                    <div
                      key={page.sourceUrl}
                      className="p-3 bg-white hover:bg-[#FAF8F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#1A365D] truncate">{page.pageTitle}</div>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px] font-mono text-[#718096]">
                          <span className="px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] uppercase">
                            {page.contentType}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534]">
                            {page.extractionStatus}
                          </span>
                          <span>Checked: {page.extractionDate}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setInAppTopicModal({
                            title: page.pageTitle,
                            contentType: page.contentType,
                            subjectName: selectedSubject.name,
                            mappedVisualId: selectedSubject.mappedVisualSubjectId
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#E6F4EA] border border-[#166534]/30 text-[#166534] hover:bg-[#166534] hover:text-white shrink-0 self-start sm:self-center"
                      >
                        <span>Open In-App</span>
                      </button>
                    </div>
                  ))}
                  {paginatedDirPages.length === 0 && (
                    <p className="p-4 text-xs text-center text-[#718096]">No discovered topics match this filter.</p>
                  )}
                </div>

                {/* Pagination Controls */}
                {totalDirPages > 1 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#5F6368] font-mono">
                      Page {dirPage} of {totalDirPages}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={dirPage <= 1}
                        onClick={() => setDirPage(p => Math.max(1, p - 1))}
                        className="px-2.5 py-1 rounded-lg border border-[#E8E2DA] bg-white disabled:opacity-40 flex items-center gap-1"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Prev
                      </button>
                      <button
                        type="button"
                        disabled={dirPage >= totalDirPages}
                        onClick={() => setDirPage(p => Math.min(totalDirPages, p + 1))}
                        className="px-2.5 py-1 rounded-lg border border-[#E8E2DA] bg-white disabled:opacity-40 flex items-center gap-1"
                      >
                        Next
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* TAB 2: EXPLAINER CENTRE */}
      {activeTab === 'explainers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Sidebar List */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white border border-[#E8E2DA] rounded-xl p-3 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search doctrines, sections, torts..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-[#E8E2DA] focus:outline-none focus:border-[#166534]"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={subjectFilter}
                  onChange={e => setSubjectFilter(e.target.value)}
                  aria-label="Filter explainers by subject"
                  className="flex-1 text-xs px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] text-[#1A365D]"
                >
                  <option value="all">All Subjects ({LEGAL_LIBRARY_EXPLAINERS.length})</option>
                  <option value="torts">Law of Torts (Gap-Bridge)</option>
                  <option value="cpc">Code of Civil Procedure</option>
                  <option value="ipc-bns">IPC &amp; BNS 2023</option>
                  <option value="crpc-bnss">CrPC &amp; BNSS 2023</option>
                  <option value="evidence-bsa">Evidence Act &amp; BSA 2023</option>
                  <option value="constitution">Constitution of India</option>
                  <option value="limitation">Limitation Act</option>
                  <option value="tpa">Transfer of Property Act</option>
                  <option value="sra">Specific Relief Act</option>
                  <option value="contract">Contract Law</option>
                  <option value="family-law">Family Laws</option>
                </select>
                <button
                  type="button"
                  onClick={() => setBookmarksOnly(b => !b)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                    bookmarksOnly
                      ? 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]'
                      : 'bg-white border-[#E8E2DA] text-[#5F6368]'
                  }`}
                  title="Show bookmarked only"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
              {filteredExplainers.map(exp => {
                const active = selectedExplainer.id === exp.id;
                const saved = bookmarkedIds.includes(exp.id);
                const done = completedIds.includes(exp.id);
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => openExplainer(exp)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      active
                        ? 'bg-[#E6F4EA]/70 border-[#166534] shadow-xs'
                        : 'bg-white border-[#E8E2DA] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase text-[#166534] font-bold">
                        {exp.subjectLabel}
                      </span>
                      <div className="flex items-center gap-1">
                        {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#166534]" />}
                        {saved && <Bookmark className="w-3 h-3 text-[#C05621] fill-[#C05621]" />}
                      </div>
                    </div>
                    <div className="font-serif font-bold text-xs sm:text-sm text-[#1A365D] leading-snug">
                      {exp.title}
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {exp.examTags.map(tag => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E2DA] text-[#5F6368]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
              {filteredExplainers.length === 0 && (
                <p className="text-xs text-[#718096] text-center py-6 bg-white rounded-xl border border-[#E8E2DA]">
                  No explainers match your filter.
                </p>
              )}
            </div>
          </div>

          {/* Right Reader Pane */}
          <div className="lg:col-span-8 bg-white border border-[#E8E2DA] rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#F0ECE6] pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold">
                    {selectedExplainer.subjectLabel}
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] text-[#5F6368]">
                    {selectedExplainer.category}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {selectedExplainer.provenance.verificationStatus}
                  </span>
                </div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1A365D]">
                  {selectedExplainer.title}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCompleted(selectedExplainer.id)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 ${
                    completedIds.includes(selectedExplainer.id)
                      ? 'bg-[#166534] border-[#166534] text-white'
                      : 'bg-white border-[#E8E2DA] text-[#166534] hover:bg-[#E6F4EA]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{completedIds.includes(selectedExplainer.id) ? 'Studied' : 'Mark Studied'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(selectedExplainer.id)}
                  className={`p-2 rounded-xl border transition-colors ${
                    bookmarkedIds.includes(selectedExplainer.id)
                      ? 'bg-[#FEF7E0] border-[#F59E0B] text-[#92400E]'
                      : 'bg-[#FAF8F5] border-[#E8E2DA] text-[#5F6368]'
                  }`}
                  title="Bookmark explainer"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Direct Seamless Jump Bar (Explainer -> Mind Map / Practice) */}
            <div className="flex flex-wrap items-center gap-2">
              {selectedExplainer.subjectId !== 'torts' && onOpenVisualSubject && (
                <button
                  type="button"
                  onClick={() => onOpenVisualSubject(selectedExplainer.subjectId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${accentBg} flex items-center gap-1`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Open {selectedExplainer.subjectLabel} Mind Map</span>
                </button>
              )}
              {(() => {
                const pm = practiceModules.find(m => m.visualId === selectedExplainer.subjectId);
                if (pm && onPracticeSubject) {
                  return (
                    <button
                      type="button"
                      onClick={() => onPracticeSubject(pm.id, 10)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1A365D] text-white hover:bg-[#2A4A7F] flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Practice 10 MCQs Now</span>
                    </button>
                  );
                }
                if (selectedExplainer.subjectId === 'torts') {
                  return (
                    <button
                      type="button"
                      onClick={() => setActiveTab('practice')}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1A365D] text-white hover:bg-[#2A4A7F] flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Take Torts Quiz (10 MCQs)</span>
                    </button>
                  );
                }
                return null;
              })()}
            </div>

            {/* Definition & Educational Commentary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <h3 className="text-[11px] font-mono font-bold uppercase text-[#1A365D] mb-1">
                  1. Definition &amp; Legal Meaning
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">
                  {selectedExplainer.shortDefinition}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA]">
                <h3 className="text-[11px] font-mono font-bold uppercase text-[#166534] mb-1">
                  2. Educational Commentary (Why It Matters)
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">
                  {selectedExplainer.whyItMatters}
                </p>
              </div>
            </div>

            {/* Statutory Provisions (Distinct Statutory Wording Layer) */}
            <div>
              <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D] mb-2">
                3. Relevant Statutory Provisions (Primary Source Reference)
              </h3>
              <ul className="space-y-1.5">
                {selectedExplainer.statutoryProvisions.map((s, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-[#2D3748] flex items-start gap-2">
                    <Scale className="w-3.5 h-3.5 text-[#166534] mt-0.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Essential Ingredients & Legal Requirements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-[#E8E2DA]">
                <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D] mb-2">
                  4. Essential Ingredients
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-[#2D3748] list-disc pl-4">
                  {selectedExplainer.essentialIngredients.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3.5 rounded-xl border border-[#E8E2DA]">
                <h3 className="text-xs font-mono font-bold uppercase text-[#1A365D] mb-2">
                  5. Legal Requirements &amp; Exceptions
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-[#2D3748] list-disc pl-4">
                  {selectedExplainer.legalRequirements.map((item, i) => (
                    <li key={`req-${i}`}>{item}</li>
                  ))}
                  {selectedExplainer.exceptionsAndLimitations.map((item, i) => (
                    <li key={`exc-${i}`} className="text-[#92400E]">{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Judicial Interpretation & Landmark Judgments (Distinct Precedent Layer) */}
            <div className="p-4 rounded-xl bg-[#FEF7E0]/40 border border-[#F59E0B]/30 space-y-2">
              <h3 className="text-xs font-mono font-bold uppercase text-[#92400E]">
                6. Judicial Interpretation &amp; Leading Judgments
              </h3>
              <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">
                {selectedExplainer.judicialInterpretation}
              </p>
              <ul className="space-y-1 text-xs text-[#1A365D] font-medium list-disc pl-4">
                {selectedExplainer.landmarkJudgments.map((j, i) => (
                  <li key={i}>{j}</li>
                ))}
              </ul>
            </div>

            {/* Practical Example & Common Exam Traps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#E6F4EA]/40 border border-[#166534]/20">
                <h3 className="text-xs font-mono font-bold uppercase text-[#166534] mb-1.5">
                  7. Practical Courtroom Example
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3748] leading-relaxed">
                  {selectedExplainer.practicalExample}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FCE8EF]/40 border border-[#C70234]/20">
                <h3 className="text-xs font-mono font-bold uppercase text-[#C70234] mb-1.5 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>8. Common Exam Mistakes</span>
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-[#2D3748] list-disc pl-4">
                  {selectedExplainer.commonExamMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prelims & Mains Relevance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]">
                <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Prelims Focus</span>
                <p className="text-[#4A5568]">{selectedExplainer.prelimsRelevance}</p>
              </div>
              <div className="p-3 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]">
                <span className="font-mono font-bold uppercase text-[#1A365D] block mb-1">Mains / Judgment Focus</span>
                <p className="text-[#4A5568]">{selectedExplainer.mainsRelevance}</p>
              </div>
            </div>

            {/* Related Topics / Direct Jump */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0ECE6]">
              <span className="text-[11px] font-mono font-bold text-[#5F6368] uppercase">Related Links:</span>
              {selectedExplainer.relatedTopics.map((rt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => rt.visualSubjectId && onOpenVisualSubject?.(rt.visualSubjectId)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D] hover:bg-[#E6F4EA] hover:text-[#166534]"
                >
                  {rt.label}
                </button>
              ))}
            </div>

            {/* Discreet In-App Verification Footer (Zero External Redirects) */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[11px] text-[#5F6368] space-y-1.5">
              <div className="flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-[#1A365D] shrink-0 mt-0.5" />
                <span>Independently authored original study material verified against official India Code &amp; Supreme Court judgments.</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pl-5 font-mono text-[10px]">
                <span className="text-[#166534] font-semibold">
                  Primary Source: {selectedExplainer.provenance.officialStatuteName}
                </span>
                <span>•</span>
                <span>Status: {selectedExplainer.provenance.verificationStatus}</span>
                <span>•</span>
                <span>Verified: {selectedExplainer.provenance.lastVerifiedDate}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PRACTICE CENTRE */}
      {activeTab === 'practice' && (
        <div className="space-y-4">
          {/* Section A: Original Law of Torts Interactive Practice Quiz */}
          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0ECE6] pb-3">
              <div>
                <div className="text-[10px] font-mono uppercase text-[#92400E] font-bold">
                  Gap-Bridge Original Question Bank • Verified Against Primary Sources
                </div>
                <h2 className="font-serif font-bold text-base text-[#1A365D]">
                  Law of Torts Interactive Practice ({filteredTortsQs.length} Original MCQs)
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <select
                  value={tortsDiff}
                  onChange={e => {
                    setTortsDiff(e.target.value as 'All' | 'Easy' | 'Moderate' | 'Difficult');
                    setTortsAnswers({});
                    setTortsSubmitted(false);
                  }}
                  aria-label="Filter Torts difficulty"
                  className="px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] text-xs"
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Difficult">Difficult</option>
                </select>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tortsNegMark}
                    onChange={e => setTortsNegMark(e.target.checked)}
                  />
                  <span>-0.25 Neg</span>
                </label>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E8E2DA] bg-[#FAF8F5] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tortsTimed}
                    onChange={e => {
                      setTortsTimed(e.target.checked);
                      setTortsSecondsLeft(600);
                    }}
                  />
                  <span>Timed {tortsTimed ? `(${Math.floor(tortsSecondsLeft / 60)}:${String(tortsSecondsLeft % 60).padStart(2, '0')})` : ''}</span>
                </label>
              </div>
            </div>

            {tortsSubmitted && (
              <div className="p-3.5 rounded-xl bg-[#E6F4EA] border border-[#166534]/30 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-3 font-semibold text-[#166534]">
                  <span>Score: {tortsScore.net} / {filteredTortsQs.length}</span>
                  <span>Correct: {tortsScore.correct}</span>
                  <span className="text-[#C70234]">Wrong: {tortsScore.wrong}</span>
                  <span className="text-[#5F6368]">Skipped: {tortsScore.unanswered}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTortsAnswers({});
                    setTortsSubmitted(false);
                    setTortsSecondsLeft(600);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#166534] text-[#166534] font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retry Quiz
                </button>
              </div>
            )}

            <div className="space-y-3">
              {filteredTortsQs.map((q, idx) => {
                const chosen = tortsAnswers[q.id];
                return (
                  <div key={q.id} className="p-3.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]/50 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                      <span className="text-[#1A365D] font-bold">{q.id} • {q.topic}</span>
                      <span className="px-2 py-0.5 rounded bg-white border border-[#E8E2DA] text-[#5F6368]">
                        {q.difficulty} • {q.verificationStatus}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#1A365D]">
                      {idx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(['A', 'B', 'C', 'D'] as const).map(opt => {
                        const isSelected = chosen === opt;
                        const isCorrect = q.correctAnswer === opt;
                        let style = 'bg-white border-[#E8E2DA] text-[#2D3748] hover:border-[#166534]';
                        if (tortsSubmitted) {
                          if (isCorrect) style = 'bg-[#E6F4EA] border-[#166534] text-[#166534] font-semibold';
                          else if (isSelected && !isCorrect) style = 'bg-[#FCE8EF] border-[#C70234] text-[#C70234]';
                        } else if (isSelected) {
                          style = 'bg-[#1A365D] border-[#1A365D] text-white font-semibold';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={tortsSubmitted}
                            onClick={() => setTortsAnswers(prev => ({ ...prev, [q.id]: opt }))}
                            className={`text-left p-2.5 rounded-lg border text-xs transition-colors ${style}`}
                          >
                            <span className="font-mono font-bold mr-1.5">{opt}.</span>
                            {q.options[opt]}
                          </button>
                        );
                      })}
                    </div>

                    {tortsSubmitted && (
                      <div className="p-3 rounded-lg bg-white border border-[#E8E2DA] text-xs space-y-1.5">
                        <p className="text-[#2D3748]">
                          <strong className="text-[#166534]">Explanation:</strong> {q.explanation}
                        </p>
                        <div className="text-[11px] text-[#5F6368] space-y-0.5">
                          <div><strong>A:</strong> {q.optionAnalysis.A}</div>
                          <div><strong>B:</strong> {q.optionAnalysis.B}</div>
                          <div><strong>C:</strong> {q.optionAnalysis.C}</div>
                          <div><strong>D:</strong> {q.optionAnalysis.D}</div>
                        </div>
                        <div className="text-[10px] font-mono text-[#1A365D] pt-1 border-t border-[#F0ECE6]">
                          Ref: {q.statutoryReference} | Case: {q.caseLawReference}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!tortsSubmitted && (
              <button
                type="button"
                onClick={() => setTortsSubmitted(true)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold text-white ${accentBg}`}
              >
                Submit Torts Practice ({Object.keys(tortsAnswers).length}/{filteredTortsQs.length} answered)
              </button>
            )}
          </div>

          {/* Section B: Existing 13-Subject Full TN Civil Judge MCQ Engine */}
          <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-serif font-bold text-base text-[#1A365D]">
                  Full Subject-Wise Practice Engine (1,240 TN Civil Judge + 1,800 AIBE MCQs)
                </h2>
                <p className="text-xs text-[#5F6368]">
                  Timed tests, negative marking, bookmarks, attempt history &amp; per-option explanations via existing ExamEngine.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="font-mono text-[#5F6368]">Questions:</span>
                {[10, 20, 25, 50].map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPracticeCount(n)}
                    className={`px-2.5 py-1 rounded-lg font-mono font-semibold ${
                      practiceCount === n
                        ? `${accentBg} text-white`
                        : 'bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {practiceModules.map(mod => (
                <div
                  key={mod.id}
                  className="p-3.5 rounded-xl border border-[#E8E2DA] bg-[#FAF8F5]/60 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-serif font-bold text-xs sm:text-sm text-[#1A365D]">{mod.label}</div>
                    <div className="text-[11px] font-mono text-[#5F6368] mt-0.5">
                      {mod.count} verified MCQs available
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPracticeSubject?.(mod.id, practiceCount)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white shrink-0 flex items-center gap-1 ${accentBg}`}
                  >
                    <Play className="w-3 h-3" />
                    <span>Start ({practiceCount})</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MIND MAP CENTRE */}
      {activeTab === 'mindmaps' && (
        <div className="bg-white border border-[#E8E2DA] rounded-2xl p-4 sm:p-5 space-y-4">
          <div>
            <h2 className="font-serif font-bold text-base text-[#1A365D]">
              Original Interactive Mind Map Centre (All 15 Civil Judge Subjects)
            </h2>
            <p className="text-xs text-[#5F6368]">
              100% original hierarchical mind maps, procedural flowcharts, judicial decision trees, printable layouts &amp; BNS/BNSS/BSA comparison maps. Zero external branded PDFs copied.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {VISUAL_SUBJECT_PACKAGES.map(pkg => (
              <div
                key={pkg.id}
                className="p-4 rounded-xl border border-[#E8E2DA] hover:border-[#166534]/50 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif font-bold text-sm text-[#1A365D]">{pkg.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534]">
                      Complete
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5F6368] mt-1 line-clamp-2">{pkg.overviewSummary}</p>
                  <div className="flex flex-wrap gap-2 mt-2 text-[10px] font-mono text-[#718096]">
                    <span>{pkg.overviewMindMap?.children?.length || 0} Branches</span>
                    <span>•</span>
                    <span>{pkg.flowcharts?.length || 0} Flowcharts</span>
                    <span>•</span>
                    <span>{pkg.decisionTrees?.length || 0} Judge Trees</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVisualSubject?.(pkg.id)}
                  className={`w-full py-2 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1.5 ${accentBg}`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Open Interactive Map</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Native In-App Quick Topic Popup (Zero External Redirects) */}
      {inAppTopicModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3"
          role="dialog"
          aria-modal="true"
          onClick={e => {
            if (e.target === e.currentTarget) setInAppTopicModal(null);
          }}
        >
          <div className="w-full max-w-lg bg-white rounded-2xl border border-[#E8E2DA] shadow-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#166534] font-bold">
                  {inAppTopicModal.subjectName} • {inAppTopicModal.contentType}
                </span>
                <h3 className="font-serif text-base font-bold text-[#1A365D] mt-1">
                  {inAppTopicModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInAppTopicModal(null)}
                className="p-1.5 rounded-lg border border-[#E8E2DA] text-[#5F6368]"
                aria-label="Close topic popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#4A5568] leading-relaxed">
              This topic is catalogued in our in-app syllabus directory. Launch the interactive visual mind map, core explainers, or subject MCQ practice directly inside this app:
            </p>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0ECE6]">
              {inAppTopicModal.mappedVisualId && onOpenVisualSubject && (
                <button
                  type="button"
                  onClick={() => {
                    const id = inAppTopicModal.mappedVisualId!;
                    setInAppTopicModal(null);
                    onOpenVisualSubject(id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold text-white ${accentBg} flex items-center gap-1`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Open Interactive Mind Map</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setInAppTopicModal(null);
                  setActiveTab('explainers');
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1A365D] text-white flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open Explainers</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInAppTopicModal(null);
                  setActiveTab('practice');
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] border border-[#E8E2DA] text-[#1A365D]"
              >
                Practice MCQs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
