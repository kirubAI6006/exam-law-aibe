import type { Subject } from '../../types';

export const TN_CJ_SUBJECTS: Subject[] = [
  {
    id: 'tn-cj-cpc',
    name: 'Code of Civil Procedure, 1908',
    shortName: 'CPC',
    weightageQuestions: 20,
    priority: 'Critical',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Civil Law',
    description: 'Jurisdiction, Res Judicata, Pleadings, Execution, Injunctions, Appeals & Orders'
  },
  {
    id: 'tn-cj-crpc-bnss',
    name: 'Criminal Procedure (CrPC / BNSS)',
    shortName: 'CrPC / BNSS',
    weightageQuestions: 20,
    priority: 'Critical',
    examTrack: 'tn-civil-judge',
    category: 'Part B · Criminal Law',
    description: 'Arrest, Bail, FIR, Cognizance, Framing of Charges, Trial & Maintenance'
  },
  {
    id: 'tn-cj-evidence',
    name: 'Evidence Law (IEA / BSA)',
    shortName: 'Evidence / BSA',
    weightageQuestions: 100,
    priority: 'Critical',
    examTrack: 'tn-civil-judge',
    category: 'Part A & B · Procedural Law',
    description: 'Relevancy, Admissions, Confessions, Dying Declaration, Electronic Evidence & Burden of Proof'
  },
  {
    id: 'tn-cj-constitution',
    name: 'Constitution of India',
    shortName: 'Constitution',
    weightageQuestions: 100,
    priority: 'Critical',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Core Law',
    description: 'Fundamental Rights, Writs, Judiciary, Federalism, Amendments & Constitutional Bodies'
  },
  {
    id: 'tn-cj-contract',
    name: 'Indian Contract Act, 1872',
    shortName: 'Contract Act',
    weightageQuestions: 100,
    priority: 'Critical',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Civil Law',
    description: 'Formation, Void & Voidable Agreements, Breach, Damages, Indemnity, Guarantee & Agency'
  },
  {
    id: 'tn-cj-tpa',
    name: 'Transfer of Property Act, 1882',
    shortName: 'TPA',
    weightageQuestions: 100,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Civil Law',
    description: 'Sale, Mortgage, Lease, Gift, Exchange, Lis Pendens, Part Performance & Actionable Claims'
  },
  {
    id: 'tn-cj-sra',
    name: 'Specific Relief Act, 1963',
    shortName: 'Specific Relief',
    weightageQuestions: 100,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Civil Law',
    description: 'Recovery of Possession, Specific Performance, Rectification, Cancellation, Declaratory Decrees & Injunctions'
  },
  {
    id: 'tn-cj-ni-act',
    name: 'Negotiable Instruments Act, 1881',
    shortName: 'NI Act',
    weightageQuestions: 100,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part B · Criminal & Commercial',
    description: 'Cheque Dishonour (Sec. 138–148), Presumptions, Holder in Due Course, Notice & Jurisdiction'
  },
  {
    id: 'tn-cj-rent-law',
    name: 'Tamil Nadu Tenancy & Rent Laws',
    shortName: 'TN Rent Law',
    weightageQuestions: 100,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part A · State Local Law',
    description: 'TN Regulation of Rights & Responsibilities of Landlords and Tenants Act, Eviction & Rent Court'
  },
  {
    id: 'tn-cj-criminal-minor',
    name: 'Criminal Minor Acts',
    shortName: 'Minor Acts',
    weightageQuestions: 100,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part B · Criminal Law',
    description: 'JJ Act, POCSO, NDPS, Arms Act, DV Act, Probation of Offenders & SC/ST Atrocities Act'
  },
  {
    id: 'tn-cj-limitation',
    name: 'Limitation Act, 1963',
    shortName: 'Limitation Act',
    weightageQuestions: 200,
    priority: 'High',
    examTrack: 'tn-civil-judge',
    category: 'Part A · Procedural Law',
    description: 'Bar of Limitation, Condonation (Sec. 5), Legal Disability, Computation, Acknowledgement & Schedule'
  },
  {
    id: 'tn-cj-gk',
    name: 'General Knowledge',
    shortName: 'General Knowledge',
    weightageQuestions: 100,
    priority: 'Medium',
    examTrack: 'tn-civil-judge',
    category: 'Part C · General Studies',
    description: 'Tamil Nadu History, Indian Polity, Geography, Economy, Current Affairs & Legal GK'
  },
  {
    id: 'tn-cj-reasoning',
    name: 'Reasoning & Mental Ability',
    shortName: 'Reasoning & Aptitude',
    weightageQuestions: 100,
    priority: 'Medium',
    examTrack: 'tn-civil-judge',
    category: 'Part C · Aptitude',
    description: 'Logical Deduction, Syllogisms, Analogies, Number Series, Coding-Decoding & Analytical Reasoning'
  }
];
