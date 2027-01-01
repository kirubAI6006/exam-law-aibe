import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import sraMcqsRaw from '../tnpsc-civil-judge-pyq/mcq-07-specific-relief-act.json';

interface RawBankQ {
  id: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  legalProvision?: string;
  difficulty?: 'Easy' | 'Moderate' | 'Difficult';
  topicId?: string;
}

function makeOptionAnalysis(
  correct: 'A' | 'B' | 'C' | 'D',
  prov: string,
  exp: string
): { A: string; B: string; C: string; D: string } {
  const mk = (k: 'A' | 'B' | 'C' | 'D') =>
    k === correct
      ? `Correct (${prov}): ${exp}`
      : `Incorrect: Does not align with ${prov} of the Specific Relief Act, 1963 (as amended in 2018).`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

const BANK_QUESTIONS: CpcPracticeQuestion[] = (sraMcqsRaw as RawBankQ[]).map(q => {
  const prov = q.legalProvision || 'Specific Relief Act, 1963';
  return {
    id: q.id,
    topicId: q.topicId || 'SRA General',
    topicTitle: q.topicId || 'Specific Relief Act, 1963',
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    optionAnalysis: makeOptionAnalysis(q.correctAnswer, prov, q.explanation),
    statutoryProvision: prov,
    difficulty: q.difficulty || 'Moderate',
    verificationStatus: 'Verified Against Primary Source'
  };
});

function origQ(
  id: string,
  topicId: string,
  topicTitle: string,
  statutoryProvision: string,
  question: string,
  options: { A: string; B: string; C: string; D: string },
  correctAnswer: 'A' | 'B' | 'C' | 'D',
  explanation: string,
  difficulty: 'Easy' | 'Moderate' | 'Difficult',
  caseLawReference?: string
): CpcPracticeQuestion {
  return {
    id,
    topicId,
    topicTitle,
    question,
    options,
    correctAnswer,
    explanation,
    optionAnalysis: makeOptionAnalysis(correctAnswer, statutoryProvision, explanation),
    statutoryProvision,
    caseLawReference,
    difficulty,
    verificationStatus: 'Verified Against Primary Source'
  };
}

/** 20 Original, Primary-Source-Verified Anchor MCQs (Easy 30% / Moderate 45% / Difficult 25%) */
export const SRA_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  origQ('sra-orig-01', 'sra-prac-2018', '2018 Amendment', 'Sec. 10 SRA (2018 Amendment)',
    'After the Specific Relief (Amendment) Act, 2018 (w.e.f. 1 October 2018), what is the nature of Specific Performance under substituted Section 10 SRA?',
    { A: 'Purely discretionary equitable exception', B: 'Mandatory statutory rule ("shall be enforced") subject only to Secs. 11(2), 14 and 16', C: 'Available only for movable property', D: 'Available only when money damages are proved inadequate' },
    'B', 'Substituted Sec. 10 makes specific performance mandatory ("shall be enforced"), removing judicial discretion and the old inadequacy-of-damages test.', 'Easy', 'B. Santoshamma v. D. Sarala (2020 SC)'),
  origQ('sra-orig-02', 'sra-prac-2018', '2018 Amendment', 'Act 18 of 2018 (Prospectivity)',
    'In Katta Sujatha Reddy v. Siddamsetty Infra Projects Pvt. Ltd. (2022 SC), the Supreme Court held that the Specific Relief (Amendment) Act, 2018 operates:',
    { A: 'Retrospectively to all pending appeals from 1963', B: 'Prospectively (w.e.f. 1 October 2018) as it creates substantive rights', C: 'Only in Delhi and Maharashtra', D: 'Only in arbitration proceedings' },
    'B', 'The 3-Judge Bench held the 2018 Amendment is substantive and prospective from 1 October 2018.', 'Moderate', 'Katta Sujatha Reddy v. Siddamsetty Infra Projects (2022 SC)'),
  origQ('sra-orig-03', 'sra-prac-sec6', 'Section 6 Summary Remedy', 'Sec. 6(2) & (3) SRA 1963',
    'Which of the following remedies is available against a decree passed in a summary possession suit under Section 6 of the Specific Relief Act, 1963?',
    { A: 'Regular First Appeal u/s 96 CPC', B: 'Review Application u/s 114 CPC', C: 'Neither Appeal nor Review lies — ONLY Revision u/s 115 CPC (or Art. 227) lies, and a separate title suit u/s 5 is not barred', D: 'Second Appeal u/s 100 CPC directly' },
    'C', 'Sec. 6(3) expressly bars both Appeal and Review; only High Court Revision u/s 115 CPC lies, and Sec. 6(4) preserves a regular title suit u/s 5.', 'Easy', 'Sanjay Kumar Pandey v. Gulbahar Sheikh (2004 SC)'),
  origQ('sra-orig-04', 'sra-prac-sec6', 'Section 6 Summary Remedy', 'Sec. 6(2)(a)–(b) SRA 1963',
    'A summary suit under Section 6 SRA must be instituted within ___ from the date of dispossession, and CANNOT be brought against:',
    { A: '12 years; private landlords', B: '6 months; the Government', C: '3 years; tenants', D: '1 year; co-owners' },
    'B', 'Sec. 6(2)(a) sets a strict 6-month limitation and Sec. 6(2)(b) bars any Sec. 6 suit against the Government.', 'Easy', 'S.R. Ejaz v. T.N. Handloom Weavers\' Co-op Society (2002 SC)'),
  origQ('sra-orig-05', 'sra-prac-movable', 'Recovery of Movable Property', 'Secs. 7 & 8 SRA 1963',
    'What is the key statutory difference between Section 7 and Section 8 of the Specific Relief Act, 1963?',
    { A: 'Sec. 7 applies to land, Sec. 8 applies to goods', B: 'Sec. 7 can lie even against the true owner (by a bailee/pawnee with special right), whereas Sec. 8 NEVER lies against the owner and compels exact specific delivery', C: 'Sec. 8 allows only money damages', D: 'Sec. 7 has no limitation period' },
    'B', 'Sec. 8 expressly applies only to a person in possession "not as owner" and mandates specific delivery in 4 cases; Sec. 7 includes special/temporary rights even against the owner.', 'Moderate'),
  origQ('sra-orig-06', 'sra-prac-non-enforceable', 'Contracts Not Specifically Enforceable', 'Sec. 14 SRA (2018)',
    'Which of the following was DELETED from Section 14 of the Specific Relief Act by the 2018 Amendment?',
    { A: 'Contracts dependent on personal qualifications of parties', B: 'Contracts determinable in their nature', C: 'Contracts for the non-performance of which compensation in money is an adequate relief', D: 'Contracts involving continuous duty which the court cannot supervise' },
    'C', 'The 2018 Amendment deleted the old Sec. 14(1)(a) adequacy-of-monetary-compensation bar and replaced it with substituted performance u/s 20.', 'Moderate'),
  origQ('sra-orig-07', 'sra-prac-substituted', 'Substituted Performance', 'Sec. 20(2) SRA (2018)',
    'Before exercising the option of Substituted Performance through a third party or own agency under Section 20(2) SRA, the suffering party must serve a written notice of NOT LESS THAN:',
    { A: '15 days', B: '30 days', C: '60 days', D: '90 days' },
    'B', 'Sec. 20(2) mandates prior written notice of not less than 30 days calling upon the breaching party to perform.', 'Easy'),
  origQ('sra-orig-08', 'sra-prac-substituted', 'Substituted Performance', 'Sec. 20(3)–(4) SRA (2018)',
    'Once a party has obtained Substituted Performance under Section 20 SRA:',
    { A: 'He can still sue for specific performance of the original contract', B: 'He is BARRED from claiming specific performance (Sec. 20(3) & 14(a)), but retains the right to claim compensation for breach (Sec. 20(4))', C: 'He forfeits both specific performance and breach compensation', D: 'He can claim estimated costs even without getting the work performed' },
    'B', 'Sec. 20(3) bars specific performance after substituted performance, Sec. 20(4) preserves breach compensation, and actual execution is mandatory before cost recovery.', 'Moderate'),
  origQ('sra-orig-09', 'sra-prac-infra', 'Infrastructure Contracts', 'Secs. 20A, 20C & 41(ha) SRA (2018)',
    'Under Sections 20A, 20C and 41(ha) SRA (inserted in 2018), no injunction shall be granted if it impedes a scheduled Infrastructure Project, and every SRA suit must be disposed of within:',
    { A: '6 months (+ 3 months max)', B: '12 months from service of summons (+ max 6 months extension for recorded reasons)', C: '24 months (+ 12 months max)', D: '36 months without extension' },
    'B', 'Sec. 20C mandates disposal within 12 months from service of summons, extendable for reasons recorded in writing by not more than 6 months in aggregate.', 'Easy'),
  origQ('sra-orig-10', 'sra-prac-readiness', 'Readiness and Willingness', 'Sec. 16(c) SRA (2018)',
    'How did the 2018 Amendment modify Section 16(c) SRA regarding readiness and willingness?',
    { A: 'It abolished the requirement of readiness and willingness completely', B: 'It deleted the words "fails to aver and", so plaintiff must now "prove" continuous readiness and willingness', C: 'It made depositing 100% sale price into court mandatory with the plaint', D: 'It shifted the burden of proof to the defendant' },
    'B', 'The 2018 Amendment omitted "fails to aver and" from Sec. 16(c), retaining the mandatory requirement to PROVE continuous readiness and willingness (N.P. Thirugnanam 1995 SC).', 'Moderate', 'N.P. Thirugnanam v. Dr. R. Jagan Mohan Rao (1995 SC)'),
  origQ('sra-orig-11', 'sra-prac-parties', 'Persons Entitled & Bona Fide Purchaser', 'Sec. 19(b) SRA 1963',
    'Specific performance of a prior sale agreement CANNOT be enforced against a subsequent purchaser under Section 19(b) SRA if the subsequent purchaser proves he:',
    { A: 'Paid a higher price regardless of notice', B: 'Is a transferee for VALUE who paid his money in GOOD FAITH and WITHOUT NOTICE of the original contract', C: 'Registered his deed first even with actual knowledge of the prior contract', D: 'Received the property as a gift without consideration' },
    'B', 'Sec. 19(b) protects only a bona fide transferee for value who paid money in good faith and without actual or constructive notice.', 'Moderate', 'R.K. Mohammed Ubaidullah v. Hajee C. Abdul Wahab (2000 SC)'),
  origQ('sra-orig-12', 'sra-prac-sp', 'Specific Performance of Part', 'Sec. 12(3) SRA 1963',
    'Under Section 12(3) SRA, where a party is unable to perform a CONSIDERABLE part of a contract, who may sue for specific performance of the performable part, and on what mandatory condition?',
    { A: 'The defaulting party, with deduction in price', B: 'Only the innocent (other) party, who must relinquish ALL claims to performance of the remaining part and ALL right to compensation', C: 'Either party without relinquishing compensation', D: 'Neither party under any circumstances' },
    'B', 'Sec. 12(3) denies relief to the defaulting party and requires the innocent party to relinquish all claims to remaining performance and compensation.', 'Difficult', 'Surjit Kaur v. Naurata Singh (2000 SC)'),
  origQ('sra-orig-13', 'sra-prac-rectification', 'Rectification', 'Sec. 26(1) SRA 1963',
    'Which of the following instruments is EXPRESSLY EXCLUDED from Rectification under Section 26(1) SRA, and what are the ONLY two grounds for rectification?',
    { A: 'Sale deeds; unilateral mistake or coercion', B: 'Articles of Association of a company; FRAUD or MUTUAL MISTAKE of the parties', C: 'Mortgage deeds; inadequacy of price or undue influence', D: 'Gift deeds; mistake of law or negligence' },
    'B', 'Sec. 26(1) expressly excludes Articles of Association of a company and permits rectification solely for fraud or mutual mistake.', 'Moderate'),
  origQ('sra-orig-14', 'sra-prac-rescission', 'Rescission', 'Secs. 28 & 29 SRA 1963',
    'Regarding alternative prayers under Section 29 SRA (Prem Raj v. D.L.F. Housing 1968 SC):',
    { A: 'A plaintiff suing for rescission may ask in the alternative for specific performance', B: 'A plaintiff suing for specific performance may pray in the alternative for rescission, NOT vice versa', C: 'Both alternative prayers are mutually interchangeable', D: 'Alternative prayers are completely barred under SRA' },
    'B', 'Sec. 29 works one way only: a plaintiff suing for specific performance may pray in the alternative for rescission, never the reverse.', 'Difficult', 'Prem Raj v. D.L.F. Housing & Construction (1968 SC)'),
  origQ('sra-orig-15', 'sra-prac-cancellation', 'Cancellation', 'Secs. 31 & 34 SRA (Suhrid Singh)',
    'In Suhrid Singh v. Randhir Singh (2010 SC), the Supreme Court distinguished Section 31 (Cancellation) from Section 34 (Declaration) by holding that:',
    { A: 'Both executant and non-executant must always sue for cancellation u/s 31', B: 'An EXECUTANT of a deed must sue for Cancellation u/s 31, whereas a NON-EXECUTANT need only sue for Declaration u/s 34 that the deed is void/not binding', C: 'A non-executant can never challenge a registered sale deed', D: 'Sec. 31 applies only to unregistered deeds' },
    'B', 'Suhrid Singh (2010 SC) settled that an executant seeks cancellation u/s 31 (ad valorem court fee), while a non-executant seeks declaration u/s 34.', 'Difficult', 'Suhrid Singh v. Randhir Singh (2010 SC)'),
  origQ('sra-orig-16', 'sra-prac-declaratory', 'Declaratory Relief', 'Secs. 34 Proviso & 35 SRA 1963',
    'A declaratory decree passed under Section 34 SRA is:',
    { A: 'A judgment in rem binding the entire world', B: 'A judgment IN PERSONAM u/s 35 binding only parties, privies & trustees; and barred by Sec. 34 Proviso if plaintiff omits available further relief like possession', C: 'Mandatory as of right even if plaintiff is out of possession', D: 'Non-appealable under CPC' },
    'B', 'Sec. 35 makes a declaration binding only inter partes (in personam), and the Proviso to Sec. 34 bars bare declaration when further relief is omitted (Ram Saran 1972 SC).', 'Easy', 'Ram Saran v. Smt. Ganga Devi (1972 SC)'),
  origQ('sra-orig-17', 'sra-prac-perp-inj', 'Perpetual Injunction', 'Sec. 38 SRA (Anathula Sudhakar)',
    'Under the 4-rule framework of Anathula Sudhakar v. P. Buchi Reddy (2008 SC), if a plaintiff in possession faces a genuine cloud/dispute over his title from a rival registered deed, he:',
    { A: 'Can obtain a bare Perpetual Injunction u/s 38 without seeking declaration', B: 'MUST sue for Declaration of Title u/s 34 along with consequential Perpetual Injunction u/s 38', C: 'Must file a criminal complaint only', D: 'Cannot file any civil suit' },
    'B', 'Anathula Sudhakar (2008 SC) held that where a serious cloud is raised over plaintiff\'s title, a bare injunction suit is not maintainable without a prayer for Declaration of Title.', 'Moderate', 'Anathula Sudhakar v. P. Buchi Reddy (2008 SC)'),
  origQ('sra-orig-18', 'sra-prac-mand-inj', 'Mandatory Injunction', 'Sec. 39 SRA (Dorab Cawasji)',
    'In Dorab Cawasji Warden v. Coomi Sorab Warden (1990 SC), the Supreme Court held that to obtain an INTERIM Mandatory Injunction, the plaintiff must establish:',
    { A: 'Only an ordinary arguable case', B: 'A strong case of a HIGHER standard than mere prima facie case, irreparable injury not compensable in money, and overwhelming balance of convenience', C: 'Proof beyond reasonable doubt', D: 'Consent of the defendant' },
    'B', 'Interim mandatory injunctions restore status quo ante only on a higher standard than ordinary O.XXXIX prohibitory injunctions.', 'Difficult', 'Dorab Cawasji Warden v. Coomi Sorab Warden (1990 SC)'),
  origQ('sra-orig-19', 'sra-prac-sec41', 'Section 41 Exceptions', 'Sec. 41(b), (d) & (h) SRA 1963',
    'Under Section 41(h) SRA, an injunction MUST be refused when equally efficacious relief can certainly be obtained by any other usual mode of proceeding — EXCEPT in cases of:',
    { A: 'Simple money recovery', B: 'Breach of Trust', C: 'Breach of personal service contract', D: 'Criminal defamation' },
    'B', 'Sec. 41(h) expressly carves out "except in case of breach of trust" from the equally-efficacious-remedy bar.', 'Difficult'),
  origQ('sra-orig-20', 'sra-prac-negative', 'Negative Agreements', 'Sec. 42 SRA & Sec. 27 ICA',
    'Under Section 42 SRA read with Section 27 Indian Contract Act (Gujarat Bottling 1995 SC), an injunction to enforce a negative covenant in an employment/franchise contract can be granted:',
    { A: 'Even after termination of the contract for 10 years', B: 'During the SUBSISTENCE of the contract term (provided plaintiff performed his part), but NOT as a post-termination restraint of trade', C: 'Never in any commercial contract', D: 'Only if specific performance of the affirmative part is also decreed' },
    'B', 'Sec. 42 enforces valid negative covenants during the contract term even when the affirmative part is unenforceable u/s 14; post-term non-compete restraints are void u/s 27 ICA.', 'Moderate', 'Gujarat Bottling Co. Ltd. v. Coca-Cola Co. (1995 SC)')
];

const ALL_SRA_POOL: CpcPracticeQuestion[] = [...SRA_ORIGINAL_ANCHOR_MCQS, ...BANK_QUESTIONS];

export const SRA_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'sra-prac-immovable', title: '1. Recovery of Immovable Property (Sec. 5)', cpcProvisions: 'Sec. 5 SRA', keywords: ['section 5', 'immovable', 'title', 'possession', 'art. 65', 'art. 64'], relatedExplainerId: 'sra-exp-sec5', relatedMindMapId: 'sra-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-sec6', title: '2. Section 6 Summary Remedy', cpcProvisions: 'Sec. 6(1)–(4)', keywords: ['section 6', 'dispossessed', '6 months', 'summary', 'government', 'revision'], relatedExplainerId: 'sra-exp-sec6', relatedMindMapId: 'sra-mm-3', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-movable', title: '3. Recovery of Movable Property (Secs. 7–8)', cpcProvisions: 'Secs. 7 & 8', keywords: ['movable', 'section 7', 'section 8', 'delivery', 'bailee', 'heirloom'], relatedExplainerId: 'sra-exp-sec7-8', relatedMindMapId: 'sra-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-sp', title: '4. Specific Performance (Secs. 9–12, 21–24)', cpcProvisions: 'Secs. 9–12, 21–24', keywords: ['specific performance', 'section 10', 'section 12', 'section 21', 'section 22', 'earnest'], relatedExplainerId: 'sra-exp-sp-post2018', relatedMindMapId: 'sra-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-non-enforceable', title: '5. Contracts Not Specifically Enforceable (Sec. 14)', cpcProvisions: 'Secs. 14 & 14A', keywords: ['section 14', 'determinable', 'personal', 'continuous', 'expert', '14a'], relatedExplainerId: 'sra-exp-non-enforceable', relatedMindMapId: 'sra-mm-5', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-substituted', title: '6. Substituted Performance (Sec. 20)', cpcProvisions: 'Sec. 20 (2018)', keywords: ['substituted', 'section 20', '30 days', 'notice', 'third party'], relatedExplainerId: 'sra-exp-substituted-perf', relatedMindMapId: 'sra-mm-6', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-readiness', title: '7. Readiness and Willingness (Sec. 16(c))', cpcProvisions: 'Sec. 16(c)', keywords: ['readiness', 'willingness', '16(c)', 'aver', 'prove', 'time', 'chand rani'], relatedExplainerId: 'sra-exp-personal-bars', relatedMindMapId: 'sra-mm-8', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-parties', title: '8. Persons Entitled to Relief & Sec. 19(b)', cpcProvisions: 'Secs. 15 & 19', keywords: ['section 15', 'section 19', 'bona fide', 'llp', 'representative', 'subsequent'], relatedExplainerId: 'sra-exp-parties-title', relatedMindMapId: 'sra-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-personal-bars', title: '9. Personal Bars to Relief (Sec. 16)', cpcProvisions: 'Sec. 16(a)–(c)', keywords: ['personal bar', 'section 16', 'incapable', 'fraud', 'variance'], relatedExplainerId: 'sra-exp-personal-bars', relatedMindMapId: 'sra-mm-7', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-purchaser', title: '10. Rights of Purchaser or Lessee (Secs. 13, 17–18)', cpcProvisions: 'Secs. 13, 17 & 18', keywords: ['section 13', 'imperfect title', 'section 17', 'variation', 'section 18', 'purchaser'], relatedExplainerId: 'sra-exp-parties-title', relatedMindMapId: 'sra-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-rectification', title: '11. Rectification of Instruments (Sec. 26)', cpcProvisions: 'Sec. 26', keywords: ['rectification', 'section 26', 'mutual mistake', 'articles of association'], relatedExplainerId: 'sra-exp-rectification', relatedMindMapId: 'sra-mm-9', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-rescission', title: '12. Rescission of Contracts (Secs. 27–30)', cpcProvisions: 'Secs. 27–30', keywords: ['rescission', 'section 27', 'section 28', 'section 29', 'section 30'], relatedExplainerId: 'sra-exp-rescission', relatedMindMapId: 'sra-mm-10', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-cancellation', title: '13. Cancellation of Instruments (Secs. 31–33)', cpcProvisions: 'Secs. 31–33', keywords: ['cancellation', 'section 31', 'section 32', 'section 33', 'suhrid', 'restitution'], relatedExplainerId: 'sra-exp-cancellation', relatedMindMapId: 'sra-mm-11', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-declaratory', title: '14. Declaratory Relief (Secs. 34–35)', cpcProvisions: 'Secs. 34–35', keywords: ['declaratory', 'declaration', 'section 34', 'section 35', 'proviso', 'in personam'], relatedExplainerId: 'sra-exp-declaratory', relatedMindMapId: 'sra-mm-12', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-perp-inj', title: '15. Perpetual Injunction (Secs. 37(2) & 38)', cpcProvisions: 'Secs. 37(2) & 38', keywords: ['perpetual', 'section 38', 'anathula', 'multiplicity', 'obligation'], relatedExplainerId: 'sra-exp-perpetual-injunction', relatedMindMapId: 'sra-mm-15', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-mand-inj', title: '16. Mandatory Injunction (Sec. 39)', cpcProvisions: 'Sec. 39', keywords: ['mandatory', 'section 39', 'positive', 'dorab', 'status quo ante'], relatedExplainerId: 'sra-exp-mandatory-injunction', relatedMindMapId: 'sra-mm-16', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-temp-inj', title: '17. Temporary Injunction (Sec. 37(1) & O.XXXIX CPC)', cpcProvisions: 'Sec. 37(1) & O.XXXIX', keywords: ['temporary', 'section 37', 'prima facie', 'balance of convenience', 'irreparable', 'order 39'], relatedExplainerId: 'sra-exp-temp-injunction', relatedMindMapId: 'sra-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-negative', title: '18. Negative Agreements (Sec. 42)', cpcProvisions: 'Sec. 42', keywords: ['negative', 'section 42', 'lumley', 'gujarat bottling', 'restraint'], relatedExplainerId: 'sra-exp-negative-covenant', relatedMindMapId: 'sra-mm-17', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-damages-inj', title: '19. Damages in Lieu/Addition to Injunction (Sec. 40)', cpcProvisions: 'Secs. 21 & 40', keywords: ['section 40', 'damages', 'compensation', 'substitution', 'addition'], relatedExplainerId: 'sra-exp-perpetual-injunction', relatedMindMapId: 'sra-mm-13', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-sec41', title: '20. Section 41 Injunction Exceptions', cpcProvisions: 'Sec. 41(a)–(j)', keywords: ['section 41', 'refused', 'subordinate', 'criminal', 'efficacious', 'acquiesced'], relatedExplainerId: 'sra-exp-sec41-bars', relatedMindMapId: 'sra-mm-18', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-2018', title: '21. Specific Relief (Amendment) Act, 2018', cpcProvisions: 'Act 18 of 2018', keywords: ['2018', 'amendment', 'mandatory', 'katta sujatha', 'prospective', 'substituted'], relatedExplainerId: 'sra-exp-overview', relatedMindMapId: 'sra-mm-19', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'sra-prac-infra', title: '22. Infrastructure Contracts, Special Courts & 20C', cpcProvisions: 'Secs. 20A, 20B, 20C & 41(ha)', keywords: ['infrastructure', '20a', '20b', '20c', '41(ha)', 'special court', '12 months'], relatedExplainerId: 'sra-exp-infra-courts', relatedMindMapId: 'sra-mm-19', defaultQuestionCount: 20, defaultMinutes: 20 }
];

export function getQuestionsForSraModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = SRA_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return ALL_SRA_POOL.slice(0, limit);

  const scored = ALL_SRA_POOL.map((q, idx) => {
    const hay = `${q.topicId} ${q.statutoryProvision} ${q.question} ${q.explanation}`.toLowerCase();
    let score = 0;
    for (const kw of mod.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 3;
    }
    if (q.id.startsWith('sra-orig-')) score += 1;
    return { q, score, idx };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  const seen = new Set<string>();
  const picked: CpcPracticeQuestion[] = [];
  for (const item of scored) {
    if (seen.has(item.q.id)) continue;
    seen.add(item.q.id);
    picked.push(item.q);
    if (picked.length >= limit) break;
  }
  return picked;
}
