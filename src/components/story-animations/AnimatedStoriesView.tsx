import React, { useState } from 'react';
import {
  ALL_STORY_ANIMATIONS,
  getStoriesForSubject,
} from '../../data/story-animations';
import { StoryAnimationPlayer } from './StoryAnimationPlayer';
import {
  Clapperboard,
  Sparkles,
  Scale,
  Gavel,
  BookOpen,
  FileText,
  Landmark,
  Clock,
  CreditCard,
  ShieldAlert,
  Home,
  Users,
  Globe,
  Brain,
  ScrollText,
  Building2,
} from 'lucide-react';

interface StorySubjectMeta {
  id: string;
  shortName: string;
  fullName: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STORY_SUBJECTS: StorySubjectMeta[] = [
  { id: 'ipc-bns', shortName: 'BNS / IPC', fullName: 'Bharatiya Nyaya Sanhita, 2023 & IPC', icon: Gavel },
  { id: 'cpc', shortName: 'CPC 1908', fullName: 'Code of Civil Procedure, 1908', icon: Scale },
  { id: 'constitution', shortName: 'Constitution', fullName: 'Constitution of India', icon: Landmark },
  { id: 'evidence-bsa', shortName: 'Evidence / BSA', fullName: 'Indian Evidence Act & BSA, 2023', icon: FileText },
  { id: 'crpc-bnss', shortName: 'BNSS / CrPC', fullName: 'Bharatiya Nagarik Suraksha Sanhita, 2023', icon: ShieldAlert },
  { id: 'contract', shortName: 'Contract Act', fullName: 'Indian Contract Act, 1872', icon: ScrollText },
  { id: 'tpa', shortName: 'TPA 1882', fullName: 'Transfer of Property Act, 1882', icon: Building2 },
  { id: 'sra', shortName: 'Specific Relief', fullName: 'Specific Relief Act, 1963 (2018 Amend)', icon: BookOpen },
  { id: 'limitation', shortName: 'Limitation Act', fullName: 'Limitation Act, 1963', icon: Clock },
  { id: 'ni-act', shortName: 'NI Act 1881', fullName: 'Negotiable Instruments Act, 1881', icon: CreditCard },
  { id: 'criminal-minor', shortName: 'Minor Acts', fullName: 'Criminal Minor Acts (POCSO, NDPS, JJ, DV, SC/ST)', icon: ShieldAlert },
  { id: 'tn-tenancy', shortName: 'TN Tenancy', fullName: 'Tamil Nadu Tenancy Laws (TNRRRLT Act, 2017)', icon: Home },
  { id: 'family-law', shortName: 'Family Laws', fullName: 'Hindu, Muslim & Personal Laws', icon: Users },
  { id: 'gk', shortName: 'GK & Affairs', fullName: 'General Knowledge & Current Affairs', icon: Globe },
  { id: 'reasoning', shortName: 'Reasoning', fullName: 'Reasoning & Mental Ability', icon: Brain },
];

export const AnimatedStoriesView: React.FC = () => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('ipc-bns');

  const activeMeta = STORY_SUBJECTS.find(s => s.id === selectedSubjectId) || STORY_SUBJECTS[0];
  const stories = getStoriesForSubject(activeMeta.id);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-5 space-y-4 font-sans overflow-x-hidden">
      {/* Common Yellow + Blue + Rose Hero Header */}
      <div className="bg-white rounded-2xl border border-[#E8E2DA] border-t-4 border-t-[#E11D48] p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#F59E0B]/50 text-[#92400E] text-[10px] font-mono font-bold">
              <Clapperboard className="w-3 h-3 text-[#E11D48]" />
              <span>Interactive Statutory Illustration Storyboard Lab</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#1E3A8A] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E11D48] shrink-0" />
              <span>Animated Legal Stories</span>
            </h1>
            <p className="text-xs text-[#5F6368] font-serif max-w-2xl">
              Learn statutory illustrations, clocks, and doctrines visually across all {STORY_SUBJECTS.length} subjects with Predict-Before-Reveal recall gates &amp; live What-If fact mutations.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 shrink-0">
            <div className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8]/20 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#1D4ED8]">
                {ALL_STORY_ANIMATIONS.length}
              </span>
              <span className="text-[10px] font-mono text-[#1E3A8A] uppercase">Stories</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-[#FFF1F2] border border-[#E11D48]/20 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#E11D48]">
                {STORY_SUBJECTS.length}
              </span>
              <span className="text-[10px] font-mono text-[#9F1239] uppercase">Subjects</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF7E0] border border-[#F59E0B]/40 text-center">
              <span className="block font-serif text-base sm:text-lg font-bold text-[#B45309]">
                4
              </span>
              <span className="text-[10px] font-mono text-[#92400E] uppercase">Modes</span>
            </div>
          </div>
        </div>

        {/* 15-Subject Icon Switcher Grid */}
        <div className="pt-2.5 border-t border-[#F0ECE6] space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#718096]">
            Select Subject ({STORY_SUBJECTS.length} Live)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5">
            {STORY_SUBJECTS.map(sub => {
              const Icon = sub.icon;
              const count = getStoriesForSubject(sub.id).length;
              const active = sub.id === activeMeta.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className={`px-2.5 py-2 rounded-xl border text-left transition-all flex items-center justify-between gap-1.5 ${
                    active
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-xs'
                      : 'bg-[#FAF8F5] text-[#1E3A8A] border-[#E8E2DA] hover:bg-white hover:border-[#1D4ED8]/40'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#FDE047]' : 'text-[#E11D48]'}`} />
                    <span className="text-xs font-semibold truncate">{sub.shortName}</span>
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded shrink-0 ${
                      active ? 'bg-white/20 text-[#FDE047]' : 'bg-white text-[#5F6368] border border-[#E8E2DA]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Key resets player state cleanly when switching subjects */}
      <StoryAnimationPlayer
        key={activeMeta.id}
        stories={stories}
        subjectTitle={activeMeta.fullName}
      />
    </div>
  );
};
