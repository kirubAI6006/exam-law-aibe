import React, { useState, useEffect, Suspense, lazy } from 'react';
import type { 
  Exam, 
  Attempt, 
  Answer, 
  ExamResult,
  ExamTrack,
  MockQuestionCount
} from './types';
import { OFFICIAL_SUBJECTS } from './data/subjects';
import { OFFICIAL_EXAMS } from './data/exams';
import { QUESTIONS_BANK } from './data/questions';
import { TN_CJ_SUBJECTS, TN_CJ_EXAMS, TN_CJ_QUESTIONS } from './data/tnpsc-civil-judge-pyq';
import { StorageService } from './services/storageService';
import { ExamEngine } from './services/examEngine';

import { Navbar } from './components/Navbar';
import { Breadcrumbs, type BreadcrumbItem } from './components/Breadcrumbs';
import { HomeView } from './components/HomeView';
import { CivilJudgeHomeView } from './components/CivilJudgeHomeView';
import { PreviousPapersView } from './components/PreviousPapersView';
import { SubjectsView } from './components/SubjectsView';
import { MockTestView } from './components/MockTestView';
import { PerformanceView } from './components/PerformanceView';
import { QuestionBankSearchView } from './components/QuestionBankSearchView';
import { AboutView } from './components/AboutView';
import { HelpGuideView } from './components/HelpGuideView';
import type { WritingCategoryType } from './data/judiciary-writing';
import { ExamView } from './components/ExamView';
import { ResultView } from './components/ResultView';
import { getQuickRef } from './data/quick-reference';

const StrategyTipsView = lazy(() =>
  import('./components/StrategyTipsView').then(m => ({ default: m.StrategyTipsView }))
);
const LandmarkJudgementsView = lazy(() =>
  import('./components/LandmarkJudgementsView').then(m => ({ default: m.LandmarkJudgementsView }))
);
const JudiciaryWritingView = lazy(() =>
  import('./components/JudiciaryWritingView').then(m => ({ default: m.JudiciaryWritingView }))
);
const QuickReferenceView = lazy(() =>
  import('./components/QuickReferenceView').then(m => ({ default: m.QuickReferenceView }))
);
const QuickReferenceMindMap = lazy(() =>
  import('./components/QuickReferenceMindMap').then(m => ({ default: m.QuickReferenceMindMap }))
);
const MemoryTipsView = lazy(() =>
  import('./components/MemoryTipsView').then(m => ({ default: m.MemoryTipsView }))
);
const MindmapsFlowchartsView = lazy(() =>
  import('./components/MindmapsFlowchartsView').then(m => ({ default: m.MindmapsFlowchartsView }))
);
const SubjectVisualDashboard = lazy(() =>
  import('./components/visual-learning/SubjectVisualDashboard').then(m => ({ default: m.SubjectVisualDashboard }))
);
const LegalLearningLibraryView = lazy(() =>
  import('./components/learning-library/LegalLearningLibraryView').then(m => ({ default: m.LegalLearningLibraryView }))
);
const AnimatedStoriesView = lazy(() =>
  import('./components/story-animations/AnimatedStoriesView').then(m => ({ default: m.AnimatedStoriesView }))
);
const MasterExamPrepView = lazy(() =>
  import('./components/master-prep-centre/MasterExamPrepView').then(m => ({ default: m.MasterExamPrepView }))
);

const ViewFallback = () => (
  <div className="max-w-5xl mx-auto px-4 py-16 text-center text-xs font-mono text-[#718096]">
    Loading study module...
  </div>
);

export function App() {
  const [examTrack, setExamTrack] = useState<ExamTrack>('tn-civil-judge');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [strategySubTab, setStrategySubTab] = useState<string>('how-to-prepare');
  const [writingCategory, setWritingCategory] = useState<WritingCategoryType>('judgment-writing');
  const [quickRefSubjectId, setQuickRefSubjectId] = useState<string | null>(null);
  const [visualSubjectId, setVisualSubjectId] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<Attempt | null>(null);
  const [completedResult, setCompletedResult] = useState<{
    attempt: Attempt;
    result: ExamResult;
  } | null>(null);

  const activeSubjects = examTrack === 'tn-civil-judge' ? TN_CJ_SUBJECTS : OFFICIAL_SUBJECTS;
  const activeExams = examTrack === 'tn-civil-judge' ? TN_CJ_EXAMS : OFFICIAL_EXAMS;
  const activeQuestions = examTrack === 'tn-civil-judge' ? TN_CJ_QUESTIONS : QUESTIONS_BANK;

  // Always land on default Home page on reload/refresh (never hijack into stale unfinished exam)
  useEffect(() => {
    StorageService.saveActiveSession(null);

    const parseHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('quick-ref/')) {
        const parts = hash.split('/');
        setCurrentTab('quick-ref');
        if (parts[1]) {
          setQuickRefSubjectId(parts[1]);
        }
      } else if (hash.startsWith('civil-judge')) {
        setExamTrack('tn-civil-judge');
        setCurrentTab('home');
      } else if (hash === 'aibe') {
        setExamTrack('aibe');
        setCurrentTab('home');
      } else if (hash === 'help') {
        setCurrentTab('help');
      } else if (hash === 'judgements') {
        setCurrentTab('judgements');
      } else if (hash === 'memory-tips') {
        setCurrentTab('memory-tips');
      } else if (hash === 'mindmaps') {
        setCurrentTab('mindmaps');
      } else if (hash.startsWith('visual-learning')) {
        setCurrentTab('visual-learning');
        const sub = hash.split('/')[1];
        if (sub) setVisualSubjectId(sub);
      } else if (hash === 'learning-library') {
        setCurrentTab('learning-library');
      } else if (hash === 'animated-stories') {
        setCurrentTab('animated-stories');
      } else if (hash === 'master-prep') {
        setCurrentTab('master-prep');
      } else if (hash.startsWith('writing')) {
        setCurrentTab('writing');
        const sub = hash.split('/')[1];
        if (sub === 'judgment-writing' || sub === 'english-writing' || sub === 'essay') {
          setWritingCategory(sub);
        }
      }
    };

    // Honor all known deep-link routes on initial load; plain reload (no hash) defaults to Home
    if (window.location.hash) {
      parseHash();
    }

    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const navCounts = {
    aibeExams: OFFICIAL_EXAMS.length,
    aibeQuestions: QUESTIONS_BANK.length,
    aibeSubjects: OFFICIAL_SUBJECTS.filter(s => s.id !== 'general-law').length,
    cjSets: TN_CJ_EXAMS.length,
    cjQuestions: TN_CJ_QUESTIONS.length,
    cjSubjects: TN_CJ_SUBJECTS.length
  };

  const handleSelectTrack = (track: ExamTrack) => {
    if (activeSession) {
      if (!window.confirm("You have an active exam session. Leave and discard this unfinished session?")) {
        return;
      }
      StorageService.saveActiveSession(null);
      setActiveSession(null);
    }
    setCompletedResult(null);
    setExamTrack(track);
    setCurrentTab('home');
    window.location.hash = track === 'tn-civil-judge' ? 'civil-judge' : 'aibe';
  };

  const mistakesList = StorageService.getMistakeQuestionIds();

  // Navigation Handler
  const handleSelectTab = (tab: string, subTab?: string) => {
    if (activeSession) {
      if (window.confirm("You have an active exam session. Leave and discard this unfinished session?")) {
        StorageService.saveActiveSession(null);
        setActiveSession(null);
        routeToTab(tab, subTab);
      }
    } else {
      setCompletedResult(null);
      routeToTab(tab, subTab);
    }
  };

  const routeToTab = (tab: string, subTab?: string) => {
    if (tab === 'strategy' || tab === 'strategy-overview') {
      setCurrentTab('strategy');
      setStrategySubTab(subTab || 'how-to-prepare');
    } else if (tab === 'strategy-priority') {
      setCurrentTab('strategy');
      setStrategySubTab('subject-priority');
    } else if (tab === 'strategy-repeats') {
      setCurrentTab('strategy');
      setStrategySubTab('what-repeats');
    } else if (tab === 'strategy-question-types') {
      setCurrentTab('strategy');
      setStrategySubTab('question-types');
    } else if (tab === 'strategy-exam-day') {
      setCurrentTab('strategy');
      setStrategySubTab('exam-day');
    } else if (tab === 'strategy-plans') {
      setCurrentTab('strategy');
      setStrategySubTab('plans');
    } else if (tab === 'mistakes') {
      handlePracticeMistakes();
    } else if (tab === 'quick-ref') {
      setCurrentTab('quick-ref');
      if (subTab) {
        setQuickRefSubjectId(subTab);
      }
    } else if (tab === 'visual-learning') {
      setCurrentTab('visual-learning');
      if (subTab) setVisualSubjectId(subTab);
    } else if (tab === 'writing') {
      setCurrentTab('writing');
      if (subTab === 'judgment-writing' || subTab === 'english-writing' || subTab === 'essay') {
        setWritingCategory(subTab);
      }
    } else {
      setCurrentTab(tab);
    }
  };

  // Start Previous Paper or Practice Set
  const handleStartExam = (exam: Exam) => {
    const isCJExam = exam.examTrack === 'tn-civil-judge';
    let questions = ExamEngine.getQuestionsByIds(exam.questionIds);
    if (isCJExam) {
      questions = ExamEngine.shuffle(questions);
    }
    const qIds = questions.map(q => q.id);
    const newAttempt: Attempt = {
      id: `attempt-exam-${exam.id}-${Date.now()}`,
      type: "previous-paper",
      title: `${exam.name}${exam.set ? ` (${exam.set})` : ''}`,
      questionIds: qIds,
      answers: {},
      markedForReview: [],
      startedAt: new Date().toISOString(),
      durationSeconds: exam.durationMinutes ? exam.durationMinutes * 60 : undefined,
      totalQuestions: questions.length,
      examId: exam.id,
      examTrack: isCJExam ? 'tn-civil-judge' : 'aibe',
      negativeMarkPerWrong: isCJExam && exam.negativeMarking ? 0.25 : 0,
      optionOrders: isCJExam ? ExamEngine.generateOptionOrders(qIds) : undefined
    };

    setActiveSession(newAttempt);
    setCompletedResult(null);
  };

  // Start Subject Practice
  const handleStartSubjectPractice = (subjectId: string, limit?: number) => {
    const allSubjects = [...OFFICIAL_SUBJECTS, ...TN_CJ_SUBJECTS];
    const sub = allSubjects.find(s => s.id === subjectId);
    const trackForSubject: ExamTrack = subjectId.startsWith('tn-cj-') ? 'tn-civil-judge' : 'aibe';
    const isCJ = trackForSubject === 'tn-civil-judge';
    let questions = ExamEngine.getQuestionsBySubject(subjectId, undefined, trackForSubject);

    if (isCJ) {
      // Unbiased Fisher-Yates shuffle & deduplicate for TN Civil Judge subject practice
      const shuffled = ExamEngine.shuffle(questions);
      const seen = new Set<string>();
      const unique = shuffled.filter(q => {
        const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ');
        if (seen.has(norm)) return false;
        seen.add(norm);
        return true;
      });
      questions = limit && limit > 0 ? unique.slice(0, limit) : unique;
    } else if (limit && limit > 0) {
      questions = questions.slice(0, limit);
    }

    if (questions.length === 0) {
      alert("No questions are currently available for this subject.");
      return;
    }

    const qIds = questions.map(q => q.id);
    const newAttempt: Attempt = {
      id: `attempt-subject-${subjectId}-${Date.now()}`,
      type: "subject",
      title: `${sub?.name || 'Subject'} Practice (${questions.length} Qs)`,
      questionIds: qIds,
      answers: {},
      markedForReview: [],
      startedAt: new Date().toISOString(),
      durationSeconds: isCJ ? Math.max(10, Math.ceil(questions.length * 1.2)) * 60 : undefined,
      totalQuestions: questions.length,
      subjectId,
      examTrack: trackForSubject,
      negativeMarkPerWrong: isCJ ? 0.25 : 0,
      optionOrders: isCJ ? ExamEngine.generateOptionOrders(qIds) : undefined
    };

    setActiveSession(newAttempt);
    setCompletedResult(null);
  };

  // Start Mock Test
  const handleStartMock = (count: MockQuestionCount, selectedSubjectIds?: string[], difficulty?: string) => {
    const questions = ExamEngine.generateMock(activeSubjects, count, selectedSubjectIds, {
      track: examTrack,
      difficulty,
      deduplicate: true
    });

    if (questions.length === 0) {
      alert("No eligible questions found for the selected criteria.");
      return;
    }

    const isCJ = examTrack === 'tn-civil-judge';
    const trackLabel = isCJ ? 'TN Civil Judge' : 'AIBE';
    const diffLabel = difficulty && difficulty !== 'all' ? ` · ${difficulty}` : '';
    const qIds = questions.map(q => q.id);

    const durationMinutes =
      count === 10 ? 12 :
      count === 20 ? 24 :
      count === 25 ? 30 :
      count === 50 ? 60 :
      isCJ ? 120 : 180;

    const newAttempt: Attempt = {
      id: `attempt-mock-${examTrack}-${Date.now()}`,
      type: "mock",
      title: `${trackLabel} Mock Test${diffLabel} (${questions.length} Qs)`,
      questionIds: qIds,
      answers: {},
      markedForReview: [],
      startedAt: new Date().toISOString(),
      durationSeconds: durationMinutes * 60,
      totalQuestions: questions.length,
      examTrack,
      negativeMarkPerWrong: isCJ ? 0.25 : 0,
      optionOrders: isCJ ? ExamEngine.generateOptionOrders(qIds) : undefined
    };

    setActiveSession(newAttempt);
    setCompletedResult(null);
  };

  // Start Mistakes Practice
  const handlePracticeMistakes = (specificIds?: string[]) => {
    const ids = specificIds || mistakesList;
    const questions = ExamEngine.getQuestionsByIds(ids);

    if (questions.length === 0) {
      alert("You have no questions marked for mistake revision right now! Keep attempting tests to identify weak points.");
      return;
    }

    const isCJMistakes = questions.every(q => q.examTrack === 'tn-civil-judge');
    const qIds = questions.map(q => q.id);

    const newAttempt: Attempt = {
      id: `attempt-mistakes-${Date.now()}`,
      type: "mistakes",
      title: `Mistakes Revision Session (${questions.length} Qs)`,
      questionIds: qIds,
      answers: {},
      markedForReview: [],
      startedAt: new Date().toISOString(),
      totalQuestions: questions.length,
      examTrack: isCJMistakes ? 'tn-civil-judge' : 'aibe',
      negativeMarkPerWrong: isCJMistakes ? 0.25 : 0,
      optionOrders: isCJMistakes ? ExamEngine.generateOptionOrders(qIds) : undefined
    };

    setActiveSession(newAttempt);
    setCompletedResult(null);
  };

  // Submit Active Session
  const handleSubmitSession = (answers: Record<string, Answer>, marked: string[]) => {
    if (!activeSession) return;

    // Use calculateResult with Section 5 withdrawn logic + optional negative marking (0 for AIBE, 0.25 for TN CJ)
    const passPct = activeSession.examTrack === 'tn-civil-judge' ? 40 : 45;
    const negMark = activeSession.negativeMarkPerWrong || 0;
    const result = ExamEngine.calculateResult(activeSession.questionIds, answers, passPct, negMark);

    const completed: Attempt = {
      ...activeSession,
      answers,
      markedForReview: marked,
      completedAt: new Date().toISOString(),
      score: result.score,
      scorableQuestions: result.scorableTotal,
      withdrawnQuestions: result.withdrawn,
      result
    };

    // Save to persistent local history
    StorageService.saveAttempt(completed);
    StorageService.saveActiveSession(null);

    // Record question performance outcomes for mastery and mistake tracking
    const questions = ExamEngine.getQuestionsByIds(activeSession.questionIds);
    const outcomes = questions
      .filter(q => q.status !== 'withdrawn' && q.scorable !== false)
      .map(q => ({
        id: q.id,
        correct: ExamEngine.isAnswerCorrect(answers[q.id], q.correctAnswer)
      }));
    StorageService.recordAnswerOutcomes(outcomes);

    // Set view to results
    setCompletedResult({ attempt: completed, result });
    setActiveSession(null);
  };

  // Render Active Exam View
  if (activeSession) {
    const examQuestions = ExamEngine.getQuestionsByIds(activeSession.questionIds);
    const durationMinutes = activeSession.durationSeconds ? Math.floor(activeSession.durationSeconds / 60) : undefined;

    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#2D3748] flex flex-col font-sans">
        <Navbar
          currentTab=""
          onSelectTab={handleSelectTab}
          examTrack={activeSession.examTrack || examTrack}
          onSelectTrack={handleSelectTrack}
          activeExamTitle={activeSession.title}
          counts={navCounts}
        />
        <Breadcrumbs
          examTrack={activeSession.examTrack || examTrack}
          items={[
            {
              label: 'Practice & Mocks',
              onClick: () => {
                if (window.confirm('Exit exam session? Current unsaved answers will be discarded.')) {
                  StorageService.saveActiveSession(null);
                  setActiveSession(null);
                  setCurrentTab('mock');
                }
              }
            },
            { label: activeSession.title }
          ]}
          onGoHome={() => {
            if (window.confirm('Exit exam session? Current unsaved answers will be discarded.')) {
              StorageService.saveActiveSession(null);
              setActiveSession(null);
              setCurrentTab('home');
            }
          }}
        />
        <main className="flex-1">
          <ExamView
            title={activeSession.title}
            questions={examQuestions}
            examTrack={activeSession.examTrack || examTrack}
            durationMinutes={durationMinutes}
            initialAnswers={activeSession.answers}
            initialMarked={activeSession.markedForReview}
            optionOrders={activeSession.optionOrders}
            negativeMarkPerWrong={activeSession.negativeMarkPerWrong}
            onSubmit={handleSubmitSession}
            onExit={() => {
              if (window.confirm("Exit exam session? Current unsaved answers will be discarded.")) {
                StorageService.saveActiveSession(null);
                setActiveSession(null);
                setCurrentTab('home');
              }
            }}
          />
        </main>
      </div>
    );
  }

  // Render Completed Result & Detailed Review
  if (completedResult) {
    const questions = ExamEngine.getQuestionsByIds(completedResult.attempt.questionIds);

    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#2D3748] flex flex-col font-sans">
        <Navbar 
          currentTab=""
          onSelectTab={handleSelectTab}
          examTrack={examTrack}
          onSelectTrack={handleSelectTrack}
          counts={navCounts}
        />
        <Breadcrumbs
          examTrack={examTrack}
          items={[{ label: `Result · ${completedResult.attempt.title}` }]}
          onGoHome={() => {
            setCompletedResult(null);
            setCurrentTab('home');
          }}
        />
        <main className="flex-1 pb-20 lg:pb-0">
          <ResultView
            title={completedResult.attempt.title}
            result={completedResult.result}
            questions={questions}
            answers={completedResult.attempt.answers}
            marked={completedResult.attempt.markedForReview}
            onRetry={() => {
              const prev = completedResult.attempt;
              const isCJRetry = prev.examTrack === 'tn-civil-judge';
              const retryAttempt: Attempt = {
                id: `retry-${Date.now()}`,
                type: prev.type,
                title: `${prev.title} (Reattempt)`,
                questionIds: prev.questionIds,
                answers: {},
                markedForReview: [],
                startedAt: new Date().toISOString(),
                durationSeconds: prev.durationSeconds,
                totalQuestions: prev.totalQuestions,
                examId: prev.examId,
                subjectId: prev.subjectId,
                examTrack: prev.examTrack,
                negativeMarkPerWrong: prev.negativeMarkPerWrong,
                optionOrders: isCJRetry ? ExamEngine.generateOptionOrders(prev.questionIds) : undefined
              };
              setCompletedResult(null);
              setActiveSession(retryAttempt);
            }}
            onExit={() => {
              setCompletedResult(null);
              setCurrentTab('home');
            }}
            onPracticeMistakes={() => {
              const wrongIds = questions
                .filter(q => {
                  const ans = completedResult.attempt.answers[q.id];
                  return !ExamEngine.isAnswerCorrect(ans, q.correctAnswer);
                })
                .map(q => q.id);
              setCompletedResult(null);
              handlePracticeMistakes(wrongIds);
            }}
          />
        </main>
      </div>
    );
  }

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    switch (currentTab) {
      case 'home':
        return [];
      case 'papers':
        return [
          { label: 'Practice', onClick: () => handleSelectTab('mock') },
          { label: examTrack === 'tn-civil-judge' ? 'PYQ & Subject Sets' : 'Previous Year Papers' }
        ];
      case 'subjects':
        return [
          { label: 'Practice', onClick: () => handleSelectTab('mock') },
          { label: 'Subject-Wise Practice' }
        ];
      case 'mock':
        return [{ label: 'Practice' }, { label: 'Mock Test Engine' }];
      case 'performance':
        return [{ label: 'Progress & Analytics' }];
      case 'search':
        return [{ label: 'Common Tools' }, { label: 'Question Bank Search' }];
      case 'judgements':
        return [{ label: 'Common Tools' }, { label: 'Landmark Judgements (933)' }];
      case 'memory-tips':
        return [{ label: 'Visual & Revision' }, { label: 'Memory Tips & Tricks' }];
      case 'mindmaps':
        return [{ label: 'Visual & Revision' }, { label: 'Mind Maps & Flowcharts' }];
      case 'visual-learning':
        return [
          { label: 'Visual & Revision', onClick: () => handleSelectTab('mindmaps') },
          { label: 'Legal Visual Learning (15 Subjects)' }
        ];
      case 'learning-library':
        return [{ label: 'Study Hub' }, { label: 'Legal Learning Library' }];
      case 'animated-stories':
        return [{ label: 'Study Hub' }, { label: 'Animated Stories (86 · 15 Subjects)' }];
      case 'master-prep':
        return [{ label: 'Study Hub' }, { label: 'Master Exam Prep Centre (2027)' }];
      case 'writing': {
        const writingLabels: Record<WritingCategoryType, string> = {
          'judgment-writing': 'Judgment Writing',
          'english-writing': 'English Writing',
          essay: 'Essay Writing'
        };
        return [
          { label: 'Writing Hub', onClick: () => setWritingCategory('judgment-writing') },
          { label: writingLabels[writingCategory] }
        ];
      }
      case 'quick-ref': {
        if (quickRefSubjectId && getQuickRef(quickRefSubjectId)) {
          const subObj = OFFICIAL_SUBJECTS.find(s => s.id === quickRefSubjectId);
          return [
            {
              label: 'Quick Reference',
              onClick: () => {
                setQuickRefSubjectId(null);
                window.location.hash = 'quick-ref';
              }
            },
            { label: subObj?.name || quickRefSubjectId }
          ];
        }
        return [{ label: 'Legal Quick Reference' }];
      }
      case 'strategy':
        return [{ label: 'Strategy & Study Plans' }];
      case 'help':
        return [{ label: 'Help & Study Guide' }];
      case 'about':
        return [{ label: 'About AIBE' }];
      default:
        return [{ label: currentTab }];
    }
  };

  // Render Standard Tabs
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D3748] flex flex-col font-sans">
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        examTrack={examTrack}
        onSelectTrack={handleSelectTrack}
        counts={navCounts}
      />
      <Breadcrumbs
        examTrack={examTrack}
        isCommonScreen={['search', 'judgements', 'memory-tips', 'mindmaps', 'help', 'about'].includes(currentTab)}
        items={getBreadcrumbs()}
        onGoHome={() => handleSelectTab('home')}
      />

      <main className="flex-1 pb-20 lg:pb-0">
        {currentTab === 'home' && examTrack === 'aibe' && (
          <HomeView
            subjects={OFFICIAL_SUBJECTS}
            exams={OFFICIAL_EXAMS}
            questions={QUESTIONS_BANK}
            onNavigate={handleSelectTab}
            onSelectTrack={handleSelectTrack}
            onStartExam={handleStartExam}
            onPracticeMistakes={() => handlePracticeMistakes()}
            mistakesCount={mistakesList.length}
          />
        )}

        {currentTab === 'home' && examTrack === 'tn-civil-judge' && (
          <CivilJudgeHomeView
            subjects={TN_CJ_SUBJECTS}
            exams={TN_CJ_EXAMS}
            questions={TN_CJ_QUESTIONS}
            onNavigate={handleSelectTab}
            onSelectTrack={handleSelectTrack}
            onStartExam={handleStartExam}
            onStartSubjectPractice={handleStartSubjectPractice}
            onStartMock={handleStartMock}
            onPracticeMistakes={() => handlePracticeMistakes()}
            mistakesCount={mistakesList.length}
          />
        )}

        {currentTab === 'papers' && (
          <PreviousPapersView
            exams={activeExams}
            questions={activeQuestions}
            examTrack={examTrack}
            onStartExam={handleStartExam}
          />
        )}

        {currentTab === 'subjects' && (
          <SubjectsView
            subjects={activeSubjects}
            questions={activeQuestions}
            examTrack={examTrack}
            onStartSubjectPractice={handleStartSubjectPractice}
          />
        )}

        {currentTab === 'mock' && (
          <MockTestView
            subjects={activeSubjects}
            questions={activeQuestions}
            examTrack={examTrack}
            onStartMock={handleStartMock}
          />
        )}

        {currentTab === 'strategy' && (
          <Suspense fallback={<ViewFallback />}>
            <StrategyTipsView
              initialTab={strategySubTab}
              onPracticeSubject={handleStartSubjectPractice}
              onPracticeMistakes={() => handlePracticeMistakes()}
              onStartMock={handleStartMock}
              mistakesCount={mistakesList.length}
            />
          </Suspense>
        )}

        {currentTab === 'performance' && (
          <PerformanceView
            subjects={activeSubjects}
            questions={activeQuestions}
            examTrack={examTrack}
            onPracticeMistakes={handlePracticeMistakes}
            onPracticeSubject={handleStartSubjectPractice}
          />
        )}

        {currentTab === 'search' && (
          <QuestionBankSearchView
            questions={activeQuestions}
            subjects={activeSubjects}
          />
        )}

        {currentTab === 'quick-ref' && (
          <Suspense fallback={<ViewFallback />}>
            {quickRefSubjectId && getQuickRef(quickRefSubjectId) ? (
              <QuickReferenceMindMap
                subject={getQuickRef(quickRefSubjectId)!}
                onBackToIndex={() => {
                  setQuickRefSubjectId(null);
                  window.location.hash = 'quick-ref';
                }}
                onStartPractice={(subjId, limit) => handleStartSubjectPractice(subjId, limit)}
                onSelectSubject={(subjId) => {
                  if (getQuickRef(subjId)) {
                    setQuickRefSubjectId(subjId);
                    window.location.hash = `quick-ref/${subjId}`;
                  } else {
                    handleStartSubjectPractice(subjId);
                  }
                }}
              />
            ) : (
              <QuickReferenceView
                examTrack={examTrack}
                onSelectSubject={(subjId) => {
                  setQuickRefSubjectId(subjId);
                  window.location.hash = `quick-ref/${subjId}`;
                }}
                onStartPractice={(subjId, limit) => handleStartSubjectPractice(subjId, limit)}
                onNavigate={handleSelectTab}
              />
            )}
          </Suspense>
        )}

        {currentTab === 'judgements' && (
          <Suspense fallback={<ViewFallback />}>
            <LandmarkJudgementsView />
          </Suspense>
        )}

        {currentTab === 'writing' && (
          <Suspense fallback={<ViewFallback />}>
            <JudiciaryWritingView
              key={writingCategory}
              initialCategory={writingCategory}
              onNavigate={handleSelectTab}
            />
          </Suspense>
        )}

        {currentTab === 'memory-tips' && (
          <Suspense fallback={<ViewFallback />}>
            <MemoryTipsView examTrack={examTrack} />
          </Suspense>
        )}

        {currentTab === 'mindmaps' && (
          <Suspense fallback={<ViewFallback />}>
            <MindmapsFlowchartsView examTrack={examTrack} />
          </Suspense>
        )}

        {currentTab === 'visual-learning' && (
          <Suspense fallback={<ViewFallback />}>
            <SubjectVisualDashboard
              examTrack={examTrack}
              initialSubjectId={visualSubjectId}
              onPracticeSubject={handleStartSubjectPractice}
              onNavigate={handleSelectTab}
            />
          </Suspense>
        )}

        {currentTab === 'learning-library' && (
          <Suspense fallback={<ViewFallback />}>
            <LegalLearningLibraryView
              examTrack={examTrack}
              onOpenVisualSubject={(id) => {
                setVisualSubjectId(id);
                setCurrentTab('visual-learning');
              }}
              onPracticeSubject={handleStartSubjectPractice}
            />
          </Suspense>
        )}

        {currentTab === 'animated-stories' && (
          <Suspense fallback={<ViewFallback />}>
            <AnimatedStoriesView />
          </Suspense>
        )}

        {currentTab === 'master-prep' && (
          <Suspense fallback={<ViewFallback />}>
            <MasterExamPrepView
              onStartMockTest={(count, subjectIds) => handleStartMock(count ?? 100, subjectIds)}
              onStartExam={(examId) => {
                const ex = ExamEngine.getExamById(examId);
                if (ex) handleStartExam(ex);
              }}
              onPracticeSubject={handleStartSubjectPractice}
              onRetryMistakes={() => handlePracticeMistakes()}
              onOpenVisualSubject={(id) => {
                setVisualSubjectId(id);
                setCurrentTab('visual-learning');
              }}
            />
          </Suspense>
        )}

        {currentTab === 'help' && (
          <HelpGuideView
            examTrack={examTrack}
            onSelectTrack={(track) => {
              setExamTrack(track);
            }}
            onNavigate={handleSelectTab}
          />
        )}

        {currentTab === 'about' && (
          <AboutView />
        )}
      </main>

      <footer className="border-t border-[#E8E2DA] bg-white py-4 pb-20 lg:pb-4 mt-6 text-xs text-[#718096] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-sm text-[#1A365D]">Law Exam Prep</span>
            <span className="text-[#A0AEC0]">|</span>
            <span>Indian Legal Examination Study Platform (AIBE & TN Civil Judge)</span>
          </div>
          <div className="text-[11px] text-[#A0AEC0] font-mono">
            Civil Judge (TN): 1,240 MCQs · 31 Writing Modules · 933 Cases • AIBE: 18 Papers (1,800 Qs)
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
