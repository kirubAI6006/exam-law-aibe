import discoveryInventoryRaw from './discoveryInventory.json';
import type { LibraryVerificationStatus } from './tortsQuestions';
export { TORTS_PRACTICE_QUESTIONS, type LibraryPracticeQuestion, type LibraryVerificationStatus } from './tortsQuestions';

export type ExtractionStatus =
  | 'Discovered'
  | 'Accessible'
  | 'Extracted for metadata'
  | 'Content reviewed'
  | 'Inaccessible'
  | 'Requires manual review'
  | 'Permission required';

export interface SourcePageRecord {
  sourceUrl: string;
  pageTitle: string;
  subjectSlug: string;
  subjectName: string;
  topic: string;
  contentType: string;
  parentPage: string | null;
  childCount?: number;
  pdfAvailable: boolean;
  extractionDate: string;
  extractionStatus: ExtractionStatus;
  accessibilityStatus: string;
  copyrightStatus: string;
  sourceAttribution: string;
}

export interface DiscoveryInventory {
  sourceWebsite: {
    name: string;
    baseUrl: string;
    robotsUrl: string;
    robotsStatus: number;
    robotsAllowsCrawl: boolean;
    crawledDate: string;
    policyNote: string;
  };
  summary: {
    totalPagesDiscovered: number;
    pagesFetchedForMetadata: number;
    pagesDiscoveredNested: number;
    pagesInaccessible: number;
    byStatus: Record<string, number>;
    byContentType: Record<string, number>;
    bySubject: Record<string, { total: number; explainer: number; mcq: number; 'mind-map': number; other: number }>;
  };
  inaccessiblePages: { url: string; httpStatus: number; parent: string | null }[];
  pages: SourcePageRecord[];
}

export const DISCOVERY_INVENTORY: DiscoveryInventory = discoveryInventoryRaw as DiscoveryInventory;

export interface ReferenceSourceMeta {
  referencePageTitle: string;
  referenceUrl: string;
  attributionNotice: string;
  officialStatuteUrl: string;
  officialStatuteName: string;
  lastVerifiedDate: string;
  verificationStatus: LibraryVerificationStatus;
  authoredIndependently: true;
}

export interface LegalExplainer {
  id: string;
  subjectId: string; // matches visual-learning id or 'torts'
  subjectLabel: string;
  title: string;
  category: 'Doctrine' | 'Statutory Provision' | 'Procedural Concept' | 'Tortious Liability';
  examTags: ('Prelims' | 'Mains' | 'Viva Voce')[];
  shortDefinition: string;
  whyItMatters: string;
  statutoryProvisions: string[];
  essentialIngredients: string[];
  legalRequirements: string[];
  exceptionsAndLimitations: string[];
  judicialInterpretation: string;
  landmarkJudgments: string[];
  practicalExample: string;
  commonExamMistakes: string[];
  prelimsRelevance: string;
  mainsRelevance: string;
  relatedTopics: { label: string; visualSubjectId?: string }[];
  provenance: ReferenceSourceMeta;
}

export interface ReferenceInventorySubject {
  slug: string;
  name: string;
  explainerCount: number;
  mcqCount: number;
  mindMapCount: number;
  mappedVisualSubjectId: string | null;
  referenceUrl: string;
}

const ATTRIBUTION =
  'Topic discovered through LegalRepublic Student Corner. This learning material is independently prepared and verified against the cited legal sources.';

export const REFERENCE_INVENTORY_SUBJECTS: ReferenceInventorySubject[] = [
  { slug: 'bns', name: 'Bharatiya Nyaya Sanhita (BNS)', explainerCount: 51, mcqCount: 35, mindMapCount: 21, mappedVisualSubjectId: 'ipc-bns', referenceUrl: 'https://www.legalrepublic.in/student-corner/bns/' },
  { slug: 'bnss', name: 'Bharatiya Nagarik Suraksha Sanhita (BNSS)', explainerCount: 41, mcqCount: 17, mindMapCount: 14, mappedVisualSubjectId: 'crpc-bnss', referenceUrl: 'https://www.legalrepublic.in/student-corner/bnss/' },
  { slug: 'bsa', name: 'Bharatiya Sakshya Adhiniyam (BSA)', explainerCount: 32, mcqCount: 23, mindMapCount: 12, mappedVisualSubjectId: 'evidence-bsa', referenceUrl: 'https://www.legalrepublic.in/student-corner/bsa/' },
  { slug: 'constitution', name: 'Constitution of India', explainerCount: 44, mcqCount: 33, mindMapCount: 20, mappedVisualSubjectId: 'constitution', referenceUrl: 'https://www.legalrepublic.in/student-corner/constitution/' },
  { slug: 'cpc', name: 'Code of Civil Procedure (CPC)', explainerCount: 37, mcqCount: 30, mindMapCount: 22, mappedVisualSubjectId: 'cpc', referenceUrl: 'https://www.legalrepublic.in/student-corner/cpc/' },
  { slug: 'contract', name: 'Contract Law', explainerCount: 16, mcqCount: 16, mindMapCount: 14, mappedVisualSubjectId: 'contract', referenceUrl: 'https://www.legalrepublic.in/student-corner/contract/' },
  { slug: 'hindu-law', name: 'Hindu Law', explainerCount: 15, mcqCount: 15, mindMapCount: 14, mappedVisualSubjectId: 'family-law', referenceUrl: 'https://www.legalrepublic.in/student-corner/hindu-law/' },
  { slug: 'muslim-law', name: 'Muslim Law', explainerCount: 16, mcqCount: 15, mindMapCount: 11, mappedVisualSubjectId: 'family-law', referenceUrl: 'https://www.legalrepublic.in/student-corner/muslim-law/' },
  { slug: 'tpa', name: 'Transfer of Property Act (TPA)', explainerCount: 15, mcqCount: 15, mindMapCount: 9, mappedVisualSubjectId: 'tpa', referenceUrl: 'https://www.legalrepublic.in/student-corner/tpa/' },
  { slug: 'specific-relief', name: 'Specific Relief Act (SRA)', explainerCount: 12, mcqCount: 11, mindMapCount: 8, mappedVisualSubjectId: 'sra', referenceUrl: 'https://www.legalrepublic.in/student-corner/specific-relief/' },
  { slug: 'limitation', name: 'Limitation Act', explainerCount: 13, mcqCount: 12, mindMapCount: 7, mappedVisualSubjectId: 'limitation', referenceUrl: 'https://www.legalrepublic.in/student-corner/limitation/' },
  { slug: 'torts', name: 'Law of Torts (New Gap-Bridge)', explainerCount: 16, mcqCount: 15, mindMapCount: 8, mappedVisualSubjectId: null, referenceUrl: 'https://www.legalrepublic.in/student-corner/torts/' }
];

export const LEGAL_LIBRARY_EXPLAINERS: LegalExplainer[] = [
  {
    id: 'exp-torts-absolute',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    title: 'Absolute Liability vs Strict Liability (M.C. Mehta vs Rylands v. Fletcher)',
    category: 'Tortious Liability',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'An enterprise engaged in a hazardous or inherently dangerous industry owes an absolute, non-delegable duty to compensate everyone harmed by an escape, with ZERO exceptions.',
    whyItMatters: 'Bridges Tort Law, Environmental Law & Art. 21 Constitutional Compensation — fills the Law of Torts gap identified during the reference audit.',
    statutoryProvisions: ['Uncodified Tort Principle (Constitutionalized u/Art. 21 & 32)', 'Public Liability Insurance Act, 1991', 'NGT Act, 2010 Sec. 17 (No-Fault Liability)'],
    essentialIngredients: [
      'Enterprise engaged in hazardous or inherently dangerous activity',
      'Harm caused to anyone inside or outside premises due to accident/escape',
      'Enterprise carries absolute, non-delegable liability (no fault proof needed)'
    ],
    legalRequirements: ['Damages must correlate to the magnitude and capacity of the enterprise to have a deterrent effect (Deep Pocket Principle).'],
    exceptionsAndLimitations: [
      'Strict Liability (Rylands v. Fletcher 1868) allows 5 defences: Act of God, Plaintiff\'s own fault, Act of stranger, Consent, Statutory authority',
      'Absolute Liability (M.C. Mehta 1987) allows NONE of those 5 exceptions!'
    ],
    judicialInterpretation: '5-Judge Constitution Bench in M.C. Mehta v. Union of India (Oleum Gas Leak, 1987) evolved indigenous Indian tort law rejecting 19th-century Rylands exceptions.',
    landmarkJudgments: ['M.C. Mehta v. Union of India (1987) 1 SCC 395', 'Rylands v. Fletcher (1868) LR 3 HL 330', 'Indian Council for Enviro-Legal Action (1996)'],
    practicalExample: 'If toxic gas leaks from a chemical plant during an unexpected earthquake (Act of God), Strict Liability might excuse the owner, whereas Indian Absolute Liability STILL holds the enterprise 100% liable.',
    commonExamMistakes: ['Confusing Strict Liability (has 5 exceptions + requires "escape" from land) with Absolute Liability (0 exceptions + applies even inside factory premises!).'],
    prelimsRelevance: 'Direct MCQs on M.C. Mehta (1987), absence of exceptions, and NGT Sec. 17.',
    mainsRelevance: 'Essay & problem questions on industrial disasters, Art. 21 compensation, and Polluter Pays.',
    relatedTopics: [{ label: 'Constitution Art. 21 & 32', visualSubjectId: 'constitution' }, { label: 'Environment & NGT GK', visualSubjectId: 'gk' }],
    provenance: {
      referencePageTitle: 'Absolute Liability | Law of Torts',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/torts/absolute-liability/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.sci.gov.in',
      officialStatuteName: 'Supreme Court of India (Oleum Gas Leak CB 1987)',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-torts-vicarious',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    title: 'Vicarious Liability & State Sovereign Immunity (Art. 300)',
    category: 'Tortious Liability',
    examTags: ['Prelims', 'Mains'],
    shortDefinition: 'Liability imposed on one person (master/principal/State) for a tort committed by another (servant/agent/employee) acting in the course of employment (Qui facit per alium facit per se).',
    whyItMatters: 'Frequently tested in both AIBE and Civil Judge civil-damages suits against employers and Government officers.',
    statutoryProvisions: ['Art. 300 Constitution of India (Suits by/against State)', 'Sec. 80 CPC (2-month notice before suing Govt)'],
    essentialIngredients: ['Master-servant / principal-agent relationship', 'Tort committed within the course of employment (even if mode was unauthorized)'],
    legalRequirements: ['Distinguish Servant (control/integration test → master liable) from Independent Contractor (employer ordinarily NOT liable except non-delegable/extra-hazardous duties).'],
    exceptionsAndLimitations: ['Frolic of his own (employee acting wholly outside scope of employment)', 'Narrow classical sovereign functions (war, treaty, defence) — steadily narrowed by SC in Art. 21 custodial-tort cases!'],
    judicialInterpretation: 'Kasturi Lal (1965) upheld sovereign immunity for police negligence, but N. Nagendra Rao (1994) & Nilabati Behera (1993) drastically restricted sovereign immunity in welfare-state & Art. 21 violation claims.',
    landmarkJudgments: ['State of Rajasthan v. Vidhyawati (1962)', 'Kasturi Lal Ralia Ram Jain v. State of U.P. (1965)', 'N. Nagendra Rao & Co. v. State of A.P. (1994)', 'Nilabati Behera v. State of Orissa (1993)'],
    practicalExample: 'A government hospital doctor\'s negligent surgery is a non-sovereign welfare function — the State is vicariously liable to pay damages (subject to Sec. 80 CPC notice in a civil suit).',
    commonExamMistakes: ['Treating Kasturi Lal (1965) as still granting blanket immunity to police/State in custodial death cases — overruled in public-law Art. 21 compensation by Nilabati Behera!'],
    prelimsRelevance: 'Latin maxims (Respondeat Superior, Qui facit per alium) and Vidhyawati vs Kasturi Lal vs Nagendra Rao.',
    mainsRelevance: 'Civil suits against State Government u/Art. 300 & Sec. 80 CPC.',
    relatedTopics: [{ label: 'CPC Sec. 80 Govt Suits', visualSubjectId: 'cpc' }, { label: 'Constitution Art. 21/300', visualSubjectId: 'constitution' }],
    provenance: {
      referencePageTitle: 'Law of Torts Hub',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in',
      officialStatuteName: 'Constitution of India Art. 300 & SC Precedents',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-cpc-coa',
    subjectId: 'cpc',
    subjectLabel: 'Code of Civil Procedure',
    title: 'Cause of Action (Sec. 20(c), O.II R.2 & O.VII R.11(a) CPC)',
    category: 'Procedural Concept',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'The complete bundle of essential facts which a plaintiff must prove, if traversed, to obtain a judgment from the court.',
    whyItMatters: 'Controls 3 foundational pillars of civil litigation: Territorial Jurisdiction (Sec. 20(c)), Splitting of Claims (O.II R.2), and Plaint Rejection (O.VII R.11(a)).',
    statutoryProvisions: ['Sec. 20(c) CPC', 'Order II Rule 2 CPC', 'Order VII Rule 11(a) CPC'],
    essentialIngredients: ['Material facts establishing plaintiff\'s legal right', 'Facts showing infringement/breach by defendant', 'Independent of the defence pleaded in Written Statement'],
    legalRequirements: ['Plaint MUST disclose a real cause of action on a meaningful reading as a whole (not illusory clever drafting — T. Arivandandam 1977).'],
    exceptionsAndLimitations: ['Mere service of notice or residence of plaintiff alone does NOT create cause of action u/s 20(c)', 'Continuing cause of action (Sec. 22 Limitation Act) gives fresh limitation every moment breach continues.'],
    judicialInterpretation: 'A.B.C. Laminart (1989) defined cause of action as every fact necessary for plaintiff to prove to support right to judgment.',
    landmarkJudgments: ['A.B.C. Laminart Pvt. Ltd. v. A.P. Agencies (1989) 2 SCC 163', 'T. Arivandandam v. T.V. Satyapal (1977) 4 SCC 467', 'Saleem Bhai v. State of Maharashtra (2003)'],
    practicalExample: 'Contract signed in Chennai, goods delivered in Madurai, payment defaulted in Coimbatore → Part of cause of action arose in all 3 cities u/s 20(c) CPC.',
    commonExamMistakes: ['Confusing "cause of action" with "evidence" or "relief claimed", or looking at Written Statement while deciding O.VII R.11(a).'],
    prelimsRelevance: 'O.VII R.11(a) vs O.II R.2 & Sec. 20(c) territorial jurisdiction MCQs.',
    mainsRelevance: 'Mandatory threshold check when drafting Civil Judgments & framing preliminary issues.',
    relatedTopics: [{ label: 'CPC Pleadings & O.VII R.11', visualSubjectId: 'cpc' }, { label: 'Contract Sec. 4 Jurisdiction', visualSubjectId: 'contract' }],
    provenance: {
      referencePageTitle: 'Cause of Action | CPC',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/cpc/cause-of-action/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/2191',
      officialStatuteName: 'Code of Civil Procedure, 1908',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-bns-actus',
    subjectId: 'ipc-bns',
    subjectLabel: 'IPC 1860 & BNS 2023',
    title: 'Actus Reus, Mens Rea & Strict Liability Under BNS 2023',
    category: 'Doctrine',
    examTags: ['Prelims', 'Mains'],
    shortDefinition: 'Criminal liability ordinarily requires both a prohibited physical act/illegal omission (Actus Reus) and a blameworthy mental state (Mens Rea): Actus non facit reum nisi mens sit rea.',
    whyItMatters: 'Anchors grading of every BNS offence (intention vs knowledge vs rashness/negligence) and explains when statutory strict liability dispenses with mens rea.',
    statutoryProvisions: ['Secs. 2(1), 2(7), 2(9), 2(25), 14–44, 100–101, 106 BNS 2023', 'Old Secs. 32–33, 76–106, 299–300, 304A IPC 1860'],
    essentialIngredients: ['Voluntary human act or illegal omission (Sec. 2(25) BNS)', 'Concurrence of statutorily specified mens rea (dishonestly, fraudulently, intentionally, knowingly, rashly)', 'Direct causal nexus to prohibited consequence'],
    legalRequirements: ['In Indian statutory penal law (IPC/BNS), mens rea is built directly into offence definitions and General Exceptions (Secs. 14–44 BNS) rather than vague common-law presumption.'],
    exceptionsAndLimitations: ['Strict-liability statutory offences (food adulteration, public welfare, Sec. 138 NI Act, waging war, kidnapping from lawful guardianship) do NOT require traditional mens rea.'],
    judicialInterpretation: 'Nathulal v. State of M.P. (1966) & State of Maharashtra v. Mayer Hans George (1965): Mens rea is presumed unless excluded expressly or by necessary statutory implication.',
    landmarkJudgments: ['Nathulal v. State of M.P. (1966)', 'State of Maharashtra v. Mayer Hans George (1965)', 'R. v. Prince (1875)'],
    practicalExample: 'Picking up an umbrella believing it to be one\'s own lacks dishonest intention (Sec. 2(7) BNS) → No Theft u/s 303 BNS (mistake of fact u/s 17 BNS).',
    commonExamMistakes: ['Treating Motive as an essential element of crime — Motive is relevant u/s 6 BSA, NEVER an essential ingredient of any BNS offence!'],
    prelimsRelevance: 'Definitions in Sec. 2 BNS, strict liability examples & motive vs intention traps.',
    mainsRelevance: 'Evaluating mens rea in criminal judgment writing (Murder vs CHNM vs Sec. 106 negligent death).',
    relatedTopics: [{ label: 'IPC / BNS Overview Map', visualSubjectId: 'ipc-bns' }, { label: 'BSA Sec. 6 Motive & Conduct', visualSubjectId: 'evidence-bsa' }],
    provenance: {
      referencePageTitle: 'Actus Reus | BNS',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/bns/actus-reus/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/20062',
      officialStatuteName: 'Bharatiya Nyaya Sanhita, 2023',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-bnss-abail',
    subjectId: 'crpc-bnss',
    subjectLabel: 'CrPC 1973 & BNSS 2023',
    title: 'Anticipatory Bail Under Sec. 482 BNSS (Old Sec. 438 CrPC)',
    category: 'Statutory Provision',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'Pre-arrest judicial direction by a Sessions Court or High Court ordering release on bail in the event of arrest for a non-bailable offence.',
    whyItMatters: 'Vital personal-liberty safeguard u/Art. 21 and a top Civil Judge / Sessions Judge bail jurisdiction topic.',
    statutoryProvisions: ['Sec. 482 BNSS 2023 (Effective 01.07.2024)', 'Old Sec. 438 CrPC 1973 (Saved u/s 531 for pending cases)', 'Sec. 18 & 18A SC/ST Act (Statutory Bar)'],
    essentialIngredients: ['Reason to believe person may be arrested on accusation of a NON-BAILABLE offence', 'Application lies ONLY to High Court or Court of Session (NEVER Judicial Magistrate!)', 'Concrete apprehension of arrest (FIR is NOT a condition precedent — Gurbaksh Sibbia)'],
    legalRequirements: ['Sec. 482(4) BNSS bars anticipatory bail in specified aggravated sexual offences against minors (<16/gang rape of minor).'],
    exceptionsAndLimitations: ['Barred under Sec. 18/18A SC/ST Act unless FIR makes out NO prima facie case (Prathvi Raj Chauhan 2020)', 'Not maintainable after person is already arrested (must seek regular bail u/s 480/483 BNSS).'],
    judicialInterpretation: '5-Judge CB in Sushila Aggarwal (2020) held anticipatory bail normally continues till end of trial without automatic expiry upon charge sheet.',
    landmarkJudgments: ['Gurbaksh Singh Sibbia v. State of Punjab (1980 CB)', 'Sushila Aggarwal v. State (NCT of Delhi) (2020 CB)', 'Prathvi Raj Chauhan v. Union of India (2020)'],
    practicalExample: 'Business partner falsely accused of cheating (Sec. 318 BNS) before FIR is even registered may apply to Sessions Court u/s 482 BNSS showing concrete police summons/threat of arrest.',
    commonExamMistakes: ['Thinking JMFC can grant anticipatory bail (ONLY Sessions/HC!), or thinking FIR registration is mandatory before applying.'],
    prelimsRelevance: 'Sec. 482 BNSS vs 438 CrPC numbering, Sibbia/Sushila Aggarwal holdings, and SC/ST Sec. 18 bar.',
    mainsRelevance: 'Drafting reasoned bail orders balancing Art. 21 liberty with investigation needs.',
    relatedTopics: [{ label: 'CrPC / BNSS Bail Flowchart', visualSubjectId: 'crpc-bnss' }, { label: 'SC/ST Act Sec. 18 Bar', visualSubjectId: 'criminal-minor' }],
    provenance: {
      referencePageTitle: 'Anticipatory Bail | BNSS',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/bnss/anticipatory-bail/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialStatuteName: 'Bharatiya Nagarik Suraksha Sanhita, 2023',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-bsa-confession',
    subjectId: 'evidence-bsa',
    subjectLabel: 'Evidence Act / BSA 2023',
    title: 'Confessions & Discovery of Fact Under Secs. 22–24 BSA (Old Secs. 24–30 IEA)',
    category: 'Statutory Provision',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'A voluntary admission of guilt by an accused; confessions to police or in police custody are strictly barred EXCEPT the distinct portion leading to discovery of a material fact.',
    whyItMatters: 'Core criminal trial admissibility gatekeeper — BNSS/BSA consolidated old Secs. 25, 26 & 27 IEA into ONE single section: Sec. 23 BSA!',
    statutoryProvisions: ['Sec. 22 BSA (Inducement/Threat/Coercion — old 24/28/29 IEA)', 'Sec. 23(1)-(2) & Proviso BSA (Consolidated old Secs. 25, 26 & 27 IEA!)', 'Sec. 24 BSA (Co-accused confession — old Sec. 30 IEA)'],
    essentialIngredients: ['Must admit the offence or substantially all facts constituting it (Pakala Narayana Swami 1939)', 'Sec. 23 Proviso Discovery: Accused in custody + information given + distinct fact discovered in consequence → ONLY that exact discovery portion is admissible!'],
    legalRequirements: ['Judicial confession recorded by Magistrate u/s 183 BNSS (164 CrPC) requires mandatory voluntariness warning & reflection time.'],
    exceptionsAndLimitations: ['Confession to NDPS officers u/s 67 NDPS is ALSO barred as police confession (Tofan Singh 2020)', 'Co-accused confession u/s 24 BSA is weak corroborative evidence, NEVER sole basis for conviction (Kashmira Singh 1952).'],
    judicialInterpretation: 'Pulukuri Kottaya (1947 PC) strictly excluded confessional parts ("with which I murdered X") while admitting only the discovery link ("I hid the knife in the bush").',
    landmarkJudgments: ['Pakala Narayana Swami v. Emperor (1939 PC)', 'Pulukuri Kottaya v. King Emperor (1947 PC)', 'Kashmira Singh v. State of M.P. (1952)', 'Tofan Singh v. State of T.N. (2020)'],
    practicalExample: 'Accused in custody says "I killed A with this iron rod and buried it behind my shed" → ONLY "I buried the iron rod behind my shed" is admissible u/s 23 Proviso BSA if rod is recovered there.',
    commonExamMistakes: ['Forgetting that BSA 2023 merged Secs. 25, 26 & 27 IEA into Sec. 23 BSA, or treating Sec. 24 co-accused confession as substantive proof.'],
    prelimsRelevance: 'BSA Sec. 23 consolidation trap + Pulukuri Kottaya + Pakala Narayana Swami.',
    mainsRelevance: 'Marking admissible vs inadmissible portions of recovery mahazars in Criminal Judgments.',
    relatedTopics: [{ label: 'Evidence / BSA Confession Map', visualSubjectId: 'evidence-bsa' }, { label: 'NDPS Sec. 67 Tofan Singh', visualSubjectId: 'criminal-minor' }],
    provenance: {
      referencePageTitle: 'Confession | BSA',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/bsa/confession/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/20063',
      officialStatuteName: 'Bharatiya Sakshya Adhiniyam, 2023',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-const-basic',
    subjectId: 'constitution',
    subjectLabel: 'Constitution of India',
    title: 'Basic Structure Doctrine (Art. 368 & Judicial Review)',
    category: 'Doctrine',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'Parliament\'s constituent power u/Art. 368 can amend any part of the Constitution including Fundamental Rights, EXCEPT it cannot destroy or abrogate its "Basic Structure".',
    whyItMatters: 'Supreme constitutional limitation safeguarding judicial independence, federalism, secularism, democracy and rule of law.',
    statutoryProvisions: ['Article 368 Constitution of India', 'Article 13(4) & Article 31B / Ninth Schedule'],
    essentialIngredients: ['Applies strictly to Constitutional Amendments (and Executive/Governor actions impacting basic features), ordinarily NOT to ordinary statutes unless violating constitutional limits', 'Basic features are non-exhaustive and evolved case-by-case'],
    legalRequirements: ['Even laws inserted into the Ninth Schedule AFTER 24 April 1973 are open to Basic Structure review (I.R. Coelho 2007 9-Judge CB).'],
    exceptionsAndLimitations: ['Kesavananda Bharati (1973) did NOT freeze the Constitution — Parliament remains free to amend non-basic provisions following Art. 368 procedure.'],
    judicialInterpretation: '13-Judge Bench (7:6) in Kesavananda Bharati (1973) overruled Golak Nath (1967) and established Basic Structure; Minerva Mills (1980) struck down Art. 368(4)&(5).',
    landmarkJudgments: ['Kesavananda Bharati v. State of Kerala (1973) 4 SCC 225', 'Indira Nehru Gandhi v. Raj Narain (1975)', 'Minerva Mills Ltd. v. Union of India (1980)', 'I.R. Coelho v. State of T.N. (2007)'],
    practicalExample: 'The 99th Constitutional Amendment (NJAC) was struck down in 2015 because it undermined judicial primacy & independence — a Basic Structure feature.',
    commonExamMistakes: ['Forgetting the exact Ninth Schedule cutoff date: 24 April 1973 (date of Kesavananda Bharati judgment)!'],
    prelimsRelevance: 'Bench strength (13 Judges), Minerva Mills, I.R. Coelho cutoff date, and list of basic features.',
    mainsRelevance: 'Constitutional essays on Judicial Independence, Federalism & Amending Power.',
    relatedTopics: [{ label: 'Constitution 19-Part Map', visualSubjectId: 'constitution' }, { label: 'GK 2023–24 SC Benches', visualSubjectId: 'gk' }],
    provenance: {
      referencePageTitle: 'Basic Structure Doctrine | Constitution',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/constitution/basic-structure-doctrine/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in',
      officialStatuteName: 'Constitution of India Art. 368',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-lim-sec5',
    subjectId: 'limitation',
    subjectLabel: 'Limitation Act, 1963',
    title: 'Condonation of Delay Under Sec. 5 Limitation Act ("Sufficient Cause")',
    category: 'Statutory Provision',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'Discretionary judicial power to admit an Appeal or Application after expiry of the prescribed limitation period upon showing "sufficient cause" — NEVER applicable to Original Suits!',
    whyItMatters: 'One of the highest-frequency interlocutory petitions handled daily by Tamil Nadu Civil Judges and Appellate Courts.',
    statutoryProvisions: ['Sec. 5 Limitation Act, 1963', 'Sec. 3 Mandatory Bar', 'Sec. 29(2) Special Law Applicability'],
    essentialIngredients: ['Proceeding must be an APPEAL or APPLICATION (NOT a suit, and NOT an O.XXI execution application!)', 'Applicant must show bona fide "sufficient cause" for the delay', 'Discretion exercised liberally to advance substantial justice unless mala fide/gross negligence (Collector, Land Acquisition v. Katiji 1987)'],
    legalRequirements: ['Explain day-to-day / reasonable cause convincingly with supporting affidavit & documents.'],
    exceptionsAndLimitations: ['STRICT BAR 1: Sec. 5 NEVER applies to Original Suits!', 'STRICT BAR 2: Sec. 5 NEVER applies to Execution Applications under Order XXI CPC!', 'STRICT BAR 3: Excluded where special statute prescribes an outer ceiling (e.g., Sec. 34(3) Arbitration Act: 3m + max 30d).'],
    judicialInterpretation: 'Katiji (1987) favoured justice-oriented liberal approach; Postmaster General v. Living Media (2012) held Government departments get NO special excuse for bureaucratic lethargy.',
    landmarkJudgments: ['Collector, Land Acquisition, Anantnag v. Mst. Katiji (1987)', 'N. Balakrishnan v. M. Krishnamurthy (1998)', 'Postmaster General v. Living Media India Ltd. (2012)'],
    practicalExample: 'A plaintiff filing a money recovery suit 5 days after the 3-year period CANNOT invoke Sec. 5 — the suit MUST be dismissed u/s 3 Limitation Act!',
    commonExamMistakes: ['Applying Sec. 5 to a belated civil suit or an Order XXI execution application — guaranteed −0.25 negative marking trap!'],
    prelimsRelevance: 'Exact scope of Sec. 5 (Appeals & Applications excluding O.XXI) + Sec. 29(2) special laws.',
    mainsRelevance: 'Writing reasoned IA orders allowing/dismissing Sec. 5 condonation petitions.',
    relatedTopics: [{ label: 'Limitation Interactive Date Calc', visualSubjectId: 'limitation' }, { label: 'CPC Appeals & O.XXI Execution', visualSubjectId: 'cpc' }],
    provenance: {
      referencePageTitle: 'Condonation of Delay | Limitation Act',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/limitation/condonation-of-delay/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/1565',
      officialStatuteName: 'Limitation Act, 1963 Sec. 5',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-tpa-clog',
    subjectId: 'tpa',
    subjectLabel: 'Transfer of Property Act',
    title: 'Right of Redemption & Clog on Redemption (Sec. 60 TPA)',
    category: 'Doctrine',
    examTags: ['Prelims', 'Mains'],
    shortDefinition: 'Once a mortgage, always a mortgage — any stipulation in a mortgage deed that prevents, obstructs, or renders illusory the mortgagor\'s statutory right to redeem is void as a "clog on redemption".',
    whyItMatters: 'Classic property-litigation doctrine protecting vulnerable borrowers from oppressive mortgage clauses.',
    statutoryProvisions: ['Sec. 60 Transfer of Property Act, 1882', 'Sec. 67 Right to Foreclosure/Sale', 'Art. 61(a) Limitation Act (30 years to redeem)'],
    essentialIngredients: ['Valid subsisting mortgage', 'Mortgage money has become due', 'Condition in mortgage deed fettering/preventing redemption is void'],
    legalRequirements: ['Right of redemption can be extinguished ONLY by act of parties subsequent to mortgage (independent transaction) OR by a court decree of foreclosure/sale.'],
    exceptionsAndLimitations: ['Long term alone (e.g., 99 years) is NOT automatically a clog unless coupled with oppressive/unconscionable terms (Gangadhar v. Shankar Lal 1958; Seth Ganga Dhar).'],
    judicialInterpretation: 'Indian Sec. 60 is a statutory right (not merely English equity) and cannot be contracted out by the words "in the absence of a contract to the contrary".',
    landmarkJudgments: ['Seth Ganga Dhar v. Shankar Lal (1958)', 'Pomal Kanji Govindji v. Vrajlal Karsandas Purohit (1989)', 'Noakes & Co. v. Rice (1902)'],
    practicalExample: 'A clause stating "if mortgagor fails to pay on exact due date, mortgage automatically becomes an absolute sale" is a textbook Clog on Redemption and VOID u/s 60 TPA.',
    commonExamMistakes: ['Assuming every long-duration mortgage (like 50+ years) is automatically a clog without examining oppressive circumstances.'],
    prelimsRelevance: 'Sec. 60 statutory nature, "Once a mortgage always a mortgage", and Art. 61(a) 30-year limitation.',
    mainsRelevance: 'Redemption vs Foreclosure civil suits in Tamil Nadu courts.',
    relatedTopics: [{ label: 'TPA 6-Type Mortgage Map', visualSubjectId: 'tpa' }, { label: 'Limitation Art. 61 (30 Yrs)', visualSubjectId: 'limitation' }],
    provenance: {
      referencePageTitle: 'Clog on Redemption | TPA',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/tpa/clog-on-redemption/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/2338',
      officialStatuteName: 'Transfer of Property Act, 1882 Sec. 60',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-sra-injunction',
    subjectId: 'sra',
    subjectLabel: 'Specific Relief Act, 1963',
    title: 'Perpetual Injunction & Statutory Bars (Secs. 38 & 41 SRA)',
    category: 'Statutory Provision',
    examTags: ['Prelims', 'Mains'],
    shortDefinition: 'A final preventive decree granted after full trial permanently restraining the defendant from asserting a right or committing an act contrary to the plaintiff\'s legal rights.',
    whyItMatters: 'The most frequently filed civil suit in District Munsif Courts across Tamil Nadu.',
    statutoryProvisions: ['Sec. 38 Perpetual Injunction', 'Sec. 39 Mandatory Injunction', 'Sec. 41(a)–(j) Bars (incl. NEW Sec. 41(ha) Infrastructure Projects 2018!)', 'Sec. 42 Negative Agreement'],
    essentialIngredients: ['Existing legal obligation in plaintiff\'s favour', 'Actual or threatened invasion by defendant', 'No statutory bar under Sec. 41 applies'],
    legalRequirements: ['Where plaintiff\'s title itself is seriously disputed/clouded, a bare injunction suit without seeking Declaration of Title u/s 34 is NOT maintainable (Anathula Sudhakar 2008)!'],
    exceptionsAndLimitations: ['Sec. 41(ha) (2018 Amendment): NO injunction that impedes progress/completion of scheduled Infrastructure Projects!', 'Sec. 41(h): Refused when equally efficacious alternative remedy exists.'],
    judicialInterpretation: 'Anathula Sudhakar v. P. Buchi Reddy (2008) laid down the definitive 4-rule framework for bare injunction vs declaration + possession suits.',
    landmarkJudgments: ['Anathula Sudhakar v. P. Buchi Reddy (2008) 4 SCC 594', 'Maria Margarida Sequeira Fernandes (2012)'],
    practicalExample: 'A plaintiff in settled possession whose title deed is challenged by a rival registered sale deed MUST sue for Declaration + Injunction (not bare injunction alone).',
    commonExamMistakes: ['Missing the 2018 Sec. 41(ha) Infrastructure Project bar or forgetting Anathula Sudhakar\'s cloud-on-title rule!'],
    prelimsRelevance: 'Sec. 41(a)–(j) bars, Sec. 41(ha) 2018 Amendment, and Sec. 37(1) CPC link.',
    mainsRelevance: 'Core Civil Judgment Writing topic in Tamil Nadu District Munsif suits.',
    relatedTopics: [{ label: 'SRA 8-Branch Map & 2018 Amend', visualSubjectId: 'sra' }, { label: 'CPC O.XXXIX Temp Injunction', visualSubjectId: 'cpc' }],
    provenance: {
      referencePageTitle: 'Perpetual Injunction | Specific Relief Act',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/specific-relief/perpetual-injunction/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/1583',
      officialStatuteName: 'Specific Relief Act, 1963 Secs. 38 & 41',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-contract-breach',
    subjectId: 'contract',
    subjectLabel: 'Indian Contract Act, 1872',
    title: 'Breach of Contract & Assessment of Damages (Secs. 39, 73 & 74 ICA)',
    category: 'Statutory Provision',
    examTags: ['Prelims', 'Mains'],
    shortDefinition: 'Failure or refusal to perform a contractual obligation entitles the innocent party to compensatory damages under Sec. 73 (unliquidated) or reasonable compensation up to the named ceiling under Sec. 74.',
    whyItMatters: 'Every commercial and property breach decree requires exact judicial quantification under Secs. 73 & 74.',
    statutoryProvisions: ['Sec. 39 Anticipatory Breach', 'Sec. 73 Unliquidated Damages', 'Sec. 74 Liquidated Damages / Penalty Ceiling', 'Sec. 75 Party Rightfully Rescinding'],
    essentialIngredients: ['Valid enforceable contract', 'Actual or anticipatory breach', 'Direct natural loss or special loss contemplated by both parties at contract formation'],
    legalRequirements: ['Plaintiff has a statutory duty to mitigate loss (Explanation to Sec. 73); no remote or indirect damages allowed.'],
    exceptionsAndLimitations: ['Indian Sec. 74 abolishes the English penalty vs liquidated damages split — proof of actual loss is mandatory whenever quantifiable (Kailash Nath 2015).'],
    judicialInterpretation: 'Hadley v. Baxendale (1854) underpins Sec. 73; Fateh Chand (1963 CB), ONGC v. Saw Pipes (2003) & Kailash Nath (2015) govern Sec. 74.',
    landmarkJudgments: ['Hadley v. Baxendale (1854)', 'Fateh Chand v. Balkishan Dass (1963 CB)', 'ONGC v. Saw Pipes (2003)', 'Kailash Nath Associates v. DDA (2015)'],
    practicalExample: 'Seller forfeits ₹5L earnest money after buyer defaults, then resells plot at ₹8L profit → Zero actual loss proved → Seller cannot retain forfeiture u/s 74 (Kailash Nath).',
    commonExamMistakes: ['Awarding full named liquidated damages automatically without checking whether actual loss was proved/quantifiable.'],
    prelimsRelevance: 'Sec. 73 vs Sec. 74 distinctions, Hadley 2 limbs, and earnest money forfeiture.',
    mainsRelevance: 'Computing money decrees & damages in Civil Judgment Writing.',
    relatedTopics: [{ label: 'Contract Act 10-Branch Map', visualSubjectId: 'contract' }, { label: 'SRA Sec. 21 Compensation', visualSubjectId: 'sra' }],
    provenance: {
      referencePageTitle: 'Breach of Contract | Contract Law',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/contract/breach-of-contract/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/2187',
      officialStatuteName: 'Indian Contract Act, 1872 Secs. 73–75',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  },
  {
    id: 'exp-family-coparcenary-mahr',
    subjectId: 'family-law',
    subjectLabel: 'Family Laws (Hindu & Muslim)',
    title: 'Mitakshara Coparcenary (Sec. 6 HSA) & Muslim Mahr (Dower)',
    category: 'Doctrine',
    examTags: ['Prelims', 'Mains', 'Viva Voce'],
    shortDefinition: 'Comparative personal-law property pillars: Hindu Mitakshara Coparcenary confers equal birthright on daughters (Sec. 6 HSA), while Muslim Mahr is an obligatory matrimonial debt owed by husband to wife.',
    whyItMatters: 'Two of the most frequently tested personal-law property doctrines across both Hindu and Muslim Law papers.',
    statutoryProvisions: ['Sec. 6 Hindu Succession Act, 1956 (2005 Amendment)', 'Muslim Personal Law (Shariat Application Act, 1937)', 'Sec. 3(1)(c) MWA 1986'],
    essentialIngredients: ['Hindu Coparcenary: 4-generation lineal group; daughter = coparcener by birth regardless of father\'s date of death (Vineeta Sharma 2020 CB)', 'Muslim Mahr: Prompt (Muajjal — payable on demand) vs Deferred (Muwajjal — payable on death/divorce); wife\'s right of retention over husband\'s estate for unpaid Mahr'],
    legalRequirements: ['Only registered partition deeds or final court decrees before 20 Dec 2004 are saved u/s 6(1) Proviso HSA.', 'Unpaid Mahr is an unsecured debt ranking ahead of heirs\' inheritance shares!'],
    exceptionsAndLimitations: ['Prakash v. Phulavati (2015) is OVERRULED by Vineeta Sharma (2020)!', 'Mahr is NOT "dowry" under Sec. 2 Dowry Prohibition Act 1961 (express statutory exclusion!).'],
    judicialInterpretation: 'Vineeta Sharma (2020 3-Judge CB) settled daughter\'s retroactive birthright; Maina Bibi v. Chaudhri Vakil Ahmad (1925 PC) defined widow\'s non-transferable right of retention for unpaid dower.',
    landmarkJudgments: ['Vineeta Sharma v. Rakesh Sharma (2020 CB)', 'Maina Bibi v. Chaudhri Vakil Ahmad (1925 PC)', 'Danial Latifi v. Union of India (2001 CB)'],
    practicalExample: 'If a Muslim husband dies owing ₹5 lakh deferred Mahr, the widow\'s ₹5 lakh debt is paid FIRST from the estate before dividing the remaining property among Quranic Sharers and Residuaries.',
    commonExamMistakes: ['Citing overruled Prakash v. Phulavati, or confusing Muslim Mahr with illegal Dowry u/s 2 DPA 1961!'],
    prelimsRelevance: 'Vineeta Sharma cutoff date (20 Dec 2004), Prompt vs Deferred Mahr, Sec. 2 DPA exclusion.',
    mainsRelevance: 'Partition decrees (Hindu) & estate administration/maintenance orders (Muslim).',
    relatedTopics: [{ label: 'Family Law 10-Branch + Radial Map', visualSubjectId: 'family-law' }, { label: 'Dowry Prohibition Act Sec. 2', visualSubjectId: 'criminal-minor' }],
    provenance: {
      referencePageTitle: 'Coparcenary (Hindu Law) & Mahr (Muslim Law)',
      referenceUrl: 'https://www.legalrepublic.in/student-corner/hindu-law/coparcenary/',
      attributionNotice: ATTRIBUTION,
      officialStatuteUrl: 'https://www.indiacode.nic.in/handle/123456789/1713',
      officialStatuteName: 'Hindu Succession Act, 1956 & Shariat Act, 1937',
      lastVerifiedDate: '2026-12-31',
      verificationStatus: 'Verified against primary source',
      authoredIndependently: true
    }
  }
];
