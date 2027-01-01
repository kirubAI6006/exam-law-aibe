import type { QuickRefCase, QuickRefSection } from '../types';
import type { QuickInfoPayload } from '../components/QuickInfoModal';

export function buildCaseInfoPayload(c: QuickRefCase, subjectId: string): QuickInfoPayload {
  return {
    type: 'case',
    title: c.name,
    subtitle: c.citation,
    badge: 'Landmark Precedent',
    badgeColor: 'purple',
    year: c.year,
    citationOrRef: c.citation,
    bench: c.bench,
    ruleOrHolding: c.holding,
    significance: c.significance,
    examTrap: c.examFrequency ? `Exam Appearance: ${c.examFrequency}` : undefined,
    connectedArticlesOrCases: c.connectedArticles,
    practiceSubjectId: subjectId,
    practiceKeyword: c.name,
    facts: c.facts,
    issues: c.issues,
    legalProvisions: c.legalProvisions,
    reasonsAndApplications: c.reasonsAndApplications,
    summary: c.summary,
  };
}

export function buildSectionInfoPayload(s: QuickRefSection, subjectId: string): QuickInfoPayload {
  return {
    type: 'section',
    title: `${s.articleNumber || s.article || s.sectionNumber || 'Statutory Provision'}: ${s.title || s.topic || ''}`,
    subtitle: s.partOrChapter,
    badge: s.aibeFrequency === 'High' ? 'High Yield Article' : 'Statutory Reference',
    badgeColor: s.aibeFrequency === 'High' ? 'amber' : 'blue',
    citationOrRef: s.articleNumber || s.article || s.sectionNumber,
    ruleOrHolding: s.rule,
    examTrap: s.trap,
    connectedArticlesOrCases: s.leadingCase ? [s.leadingCase] : undefined,
    practiceSubjectId: subjectId,
    practiceKeyword: s.articleNumber || s.article,
  };
}
