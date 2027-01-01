export interface FlowStepNode {
  step: string;
  title: string;
  provision?: string;
  detail: string;
  trap?: string;
}

export interface SubjectFlowchart {
  id: string;
  subject: string;
  shortName: string;
  kind: 'flowchart' | 'mindmap';
  title: string;
  subtitle: string;
  nodes: FlowStepNode[];
}

export interface JudgementChain {
  id: string;
  subject: string;
  title: string;
  theme: string;
  cases: {
    year: number;
    name: string;
    provision: string;
    shift: string;
  }[];
}

export const SUBJECT_FLOWCHARTS: SubjectFlowchart[] = [
  {
    id: 'flow-cpc-suit',
    subject: 'Code of Civil Procedure (CPC)',
    shortName: 'CPC',
    kind: 'flowchart',
    title: 'Civil Suit Lifecycle Flowchart',
    subtitle: 'From Plaint Institution to Execution & Appeal',
    nodes: [
      { step: '01', title: 'Institution of Suit (Plaint)', provision: 'Sec. 26 · Order IV & VII', detail: 'File plaint in lowest competent court (Sec. 15) with territorial/pecuniary jurisdiction (Sec. 16–20).', trap: 'Plaint rejected on 6 grounds under Order VII Rule 11.' },
      { step: '02', title: 'Issue of Summons', provision: 'Sec. 27 · Order V', detail: 'Court serves summons on defendant to appear and answer within 30 days.' },
      { step: '03', title: 'Written Statement & Counter-Claim', provision: 'Order VIII Rule 1, 6, 6A', detail: 'Defendant files defence within 30 days (extendable up to 90 days) + set-off or counter-claim.' },
      { step: '04', title: 'Framing of Issues & ADR', provision: 'Sec. 89 · Order XIV', detail: 'Court explores ADR settlement (Sec. 89) and frames issues of fact & law (Order XIV).' },
      { step: '05', title: 'Trial — Evidence & Arguments', provision: 'Order XVI–XVIII', detail: 'Plaintiff leads evidence first (PW-1..), cross-examination, Defendant evidence (DW-1..), final arguments.' },
      { step: '06', title: 'Judgment & Decree', provision: 'Sec. 33 · Order XX', detail: 'Court pronounces reasoned judgment on each issue and draws formal Decree.' },
      { step: '07', title: 'Execution / Appeal / Review / Revision', provision: 'Order XXI · Sec. 96, 100, 114, 115', detail: 'Execute decree (Order XXI), First Appeal (Sec. 96), Second Appeal on substantial question of law (Sec. 100), Revision (Sec. 115).' }
    ]
  },
  {
    id: 'flow-crpc-trial',
    subject: 'Criminal Procedure (CrPC / BNSS)',
    shortName: 'CrPC / BNSS',
    kind: 'flowchart',
    title: 'Criminal Case & Bail Lifecycle',
    subtitle: 'FIR → Arrest → Remand/Bail → Cognizance → Trial → Judgment',
    nodes: [
      { step: '01', title: 'FIR / Information', provision: 'Sec. 154 CrPC / 173 BNSS', detail: 'Mandatory FIR for cognizable offences (Lalita Kumari); Zero FIR at any station.' },
      { step: '02', title: 'Investigation & Arrest Safeguards', provision: 'Sec. 41, 41A, 57 / Art. 22', detail: 'Notice first for ≤7 yr offences (Arnesh Kumar); produce before Magistrate within 24 hours.' },
      { step: '03', title: 'Remand & Default Bail Clock', provision: 'Sec. 167(2) CrPC / 187 BNSS', detail: 'Max 15d police custody; statutory default bail if chargesheet not filed in 60d / 90d.', trap: 'Default bail is an indefeasible right once period expires & accused applies.' },
      { step: '04', title: 'Police Report (Chargesheet) & Cognizance', provision: 'Sec. 173, 190 CrPC / 193, 210 BNSS', detail: 'Magistrate takes cognizance on police report, complaint, or own knowledge.' },
      { step: '05', title: 'Framing of Charge & Plea', provision: 'Sec. 228 / 240 CrPC', detail: 'Discharge if no prima facie case; otherwise frame charge and record plea.' },
      { step: '06', title: 'Prosecution Evidence → Sec. 313 → Defence', provision: 'Sec. 313 CrPC / 351 BNSS', detail: 'Put incriminating circumstances personally to accused under Sec. 313 before defence evidence.' },
      { step: '07', title: 'Judgment (Acquittal / Conviction & Sentence)', provision: 'Sec. 235 / 353 CrPC', detail: 'Conviction requires proof beyond reasonable doubt; separate hearing on sentence.' }
    ]
  },
  {
    id: 'flow-evidence-map',
    subject: 'Evidence Law (IEA / BSA)',
    shortName: 'Evidence / BSA',
    kind: 'mindmap',
    title: 'Evidence Admissibility Decision Map',
    subtitle: 'Relevancy → Exclusion Rules → Proof → Burden',
    nodes: [
      { step: '01', title: 'Relevancy Gate', provision: 'Sec. 5–16 IEA / 3–14 BSA', detail: 'Facts in issue, Res Gestae (Sec. 6), Motive/Preparation/Conduct (Sec. 8), TIP (Sec. 9), Conspiracy (Sec. 10).' },
      { step: '02', title: 'Statements: Admissions & Confessions', provision: 'Sec. 17–30 IEA', detail: 'Police confession barred (Sec. 25–26); Discovery fact admissible (Sec. 27); Retracted confession needs corroboration.' },
      { step: '03', title: 'Persons Who Cannot Be Called', provision: 'Sec. 32–33 IEA / 26–27 BSA', detail: 'Dying Declaration Sec. 32(1) — admissible without corroboration if wholly reliable.' },
      { step: '04', title: 'Documentary & Electronic Proof', provision: 'Sec. 61–65B IEA / 56–63 BSA', detail: 'Primary vs Secondary evidence; Sec. 65B(4)/63 BSA certificate mandatory for electronic copies.' },
      { step: '05', title: 'Burden of Proof & Presumptions', provision: 'Sec. 101–114A IEA', detail: 'Who asserts must prove (101); Special knowledge (106); Dowry death presumption (113B); Estoppel (115).' }
    ]
  },
  {
    id: 'flow-constitution-map',
    subject: 'Constitution of India',
    shortName: 'Constitution',
    kind: 'mindmap',
    title: 'Constitutional Architecture Mindmap',
    subtitle: 'Fundamental Rights · Writs · Amendment · Emergency',
    nodes: [
      { step: '01', title: 'State & Judicial Review', provision: 'Art. 12 & Art. 13', detail: 'Definition of State (Ajay Hasia) + Pre/Post-constitutional laws void if violating Part III (Eclipse, Severability).' },
      { step: '02', title: 'Golden Triangle of Rights', provision: 'Art. 14 · Art. 19 · Art. 21', detail: 'Equality & non-arbitrariness (14) · 6 Freedoms & reasonable restrictions (19) · Life, Liberty, Privacy & Dignity (21).' },
      { step: '03', title: 'Constitutional Writs', provision: 'Art. 32 (SC) · Art. 226 (HC)', detail: 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.' },
      { step: '04', title: 'Amendment & Basic Structure', provision: 'Art. 368', detail: 'Special majority (+ state ratification for federal features); cannot alter Basic Structure.' },
      { step: '05', title: 'Emergency Provisions', provision: 'Art. 352 · 356 · 360', detail: 'National, State (S.R. Bommai review), Financial; Art. 20 & 21 non-suspendable.' }
    ]
  },
  {
    id: 'flow-ni-act',
    subject: 'Negotiable Instruments Act, 1881',
    shortName: 'NI Act',
    kind: 'flowchart',
    title: 'Sec. 138 Cheque Dishonour Timeline',
    subtitle: 'Strict Statutory Deadlines (3m → 30d → 15d → 30d)',
    nodes: [
      { step: '01', title: 'Cheque Presentation', provision: 'Sec. 138(a)', detail: 'Present cheque within validity period of 3 months from date on cheque.' },
      { step: '02', title: 'Dishonour Memo from Bank', provision: 'Sec. 138', detail: 'Bank returns cheque unpaid for insufficient funds / exceeds arrangement / stop payment.' },
      { step: '03', title: 'Statutory Demand Notice', provision: 'Sec. 138(b)', detail: 'Payee sends written demand notice within 30 days of receiving bank return memo.' },
      { step: '04', title: '15-Day Payment Window', provision: 'Sec. 138(c)', detail: 'Drawer has 15 days from receipt of notice to pay. No offence completes before 15 days expire!', trap: 'Filing before 15 days = premature complaint (Yogendra Pratap Singh).' },
      { step: '05', title: 'Filing Criminal Complaint', provision: 'Sec. 142(1)(b)', detail: 'File complaint before Magistrate within 30 days of cause of action (condonation allowed on sufficient cause).' }
    ]
  },
  {
    id: 'flow-contract',
    subject: 'Indian Contract Act, 1872',
    shortName: 'Contract Act',
    kind: 'flowchart',
    title: 'Contract Formation to Remedies Flow',
    subtitle: 'Offer → Validity Filter → Performance / Frustration → Damages',
    nodes: [
      { step: '01', title: 'Offer + Acceptance = Promise', provision: 'Sec. 2(a), 2(b), 4–7', detail: 'Absolute & unqualified acceptance communicated; postal rule differs for proposer vs acceptor.' },
      { step: '02', title: 'Consideration & Competency', provision: 'Sec. 2(d), 11, 25', detail: 'Past/present/future consideration valid; Minor contract void ab initio; Sec. 25 exceptions (love/affection, past voluntary, time-barred debt).' },
      { step: '03', title: 'Free Consent Check', provision: 'Sec. 14–22', detail: 'Coercion/UI/Fraud/Misrep = Voidable (19/19A); Bilateral Mistake of Fact = Void (20).' },
      { step: '04', title: 'Discharge & Frustration', provision: 'Sec. 37, 56, 62', detail: 'Performance, Novation/Rescission (62), Supervening Impossibility / Frustration (56).' },
      { step: '05', title: 'Breach & Remedies', provision: 'Sec. 73–75 & SRA', detail: 'Unliquidated damages (73), Liquidated/Reasonable compensation (74), Specific Performance & Injunction (SRA).' }
    ]
  },
  {
    id: 'flow-limitation',
    subject: 'Limitation Act, 1963',
    shortName: 'Limitation Act',
    kind: 'flowchart',
    title: 'Limitation Computation Flowchart',
    subtitle: 'Check Bar → Exclusions → Extensions → Extinguishment',
    nodes: [
      { step: '01', title: 'Check Prescribed Period', provision: 'Sec. 3 & Schedule', detail: 'Court MUST dismiss time-barred suit even if defence not raised (Sec. 3).' },
      { step: '02', title: 'Check Legal Disability & Court Closed', provision: 'Sec. 4, 6–9', detail: 'Expires on holiday → file on reopening day (Sec. 4); Once time runs, never stops (Sec. 9).' },
      { step: '03', title: 'Apply Time Exclusions', provision: 'Sec. 12–15', detail: 'Exclude day of cause of action, certified copy time (Sec. 12), bona fide wrong court (Sec. 14).' },
      { step: '04', title: 'Fresh Period Extensions', provision: 'Sec. 18 & 19', detail: 'Written signed acknowledgement (18) or part payment (19) BEFORE expiry starts fresh period.' },
      { step: '05', title: 'Condonation vs Extinguishment', provision: 'Sec. 5 & Sec. 27', detail: 'Sec. 5 condones appeals/apps only (never suits); Sec. 27 extinguishes property title after 12 yrs.' }
    ]
  },
  {
    id: 'flow-tpa-sra',
    subject: 'Property (TPA) & Specific Relief (SRA)',
    shortName: 'TPA & SRA',
    kind: 'mindmap',
    title: 'Property Transfers & Equitable Remedies Map',
    subtitle: 'Transfer Rules → 6 Mortgages → Part Performance → Specific Performance',
    nodes: [
      { step: '01', title: 'What Can Be Transferred?', provision: 'Sec. 5 & 6 TPA', detail: 'Living person to living person; Sec. 6 bars transfer of Spes Successionis, mere right to sue, public office.', trap: 'Sec. 52 Lis Pendens: Transfer during pending suit is NOT void, only subservient to decree.' },
      { step: '02', title: 'Doctrine of Election & Part Performance', provision: 'Sec. 35 & 53A TPA', detail: 'Cannot approbate & reprobate (35); Written contract + possession + readiness shields transferee (53A).', trap: 'Sec. 53A is a SHIELD only, never a sword to claim title.' },
      { step: '03', title: 'Sale, Mortgage, Lease & Gift', provision: 'Sec. 54, 58, 105, 122 TPA', detail: 'Sale ≥ ₹100 needs registration; 6 Mortgages (S-C-U-E-T-A); Lease > 1 yr registered; Gift needs acceptance.' },
      { step: '04', title: 'Specific Performance (2018 Rule)', provision: 'Sec. 10, 14, 16, 20A SRA', detail: 'Post-2018 amendment, Specific Performance is mandatory rule unless barred u/s 14 or 16.', trap: 'Sec. 20A bars injunctions delaying infrastructure projects.' },
      { step: '05', title: 'Possession, Declaration & Injunction', provision: 'Sec. 6, 34, 38 SRA', detail: 'Sec. 6 summary possession within 6 months (no appeal/review); Sec. 34 declaration needs further relief if able.' }
    ]
  },
  {
    id: 'flow-adr',
    subject: 'Arbitration & Conciliation Act, 1996',
    shortName: 'ADR / Arbitration',
    kind: 'flowchart',
    title: 'Arbitration Lifecycle Flowchart',
    subtitle: 'Agreement → Reference → Interim Relief → Award → Sec. 34 Challenge → Execution',
    nodes: [
      { step: '01', title: 'Valid Arbitration Agreement', provision: 'Sec. 7', detail: 'Must be in writing (clause or separate agreement, including exchange of emails/letters).' },
      { step: '02', title: 'Judicial Reference & Appointment', provision: 'Sec. 8 & Sec. 11', detail: 'Court refers parties u/s 8; HC/SC appoints arbitrator u/s 11 if parties fail to agree.' },
      { step: '03', title: 'Interim Measures & Jurisdiction', provision: 'Sec. 9, 16, 17', detail: 'Court (Sec. 9) or Tribunal (Sec. 17) grants interim protection; Tribunal rules on own jurisdiction (Sec. 16).' },
      { step: '04', title: 'Arbitral Award (12-Month Clock)', provision: 'Sec. 29A & 31', detail: 'Reasoned signed award within 12 months of pleadings completion (+6m by mutual consent).' },
      { step: '05', title: 'Setting Aside & Enforcement', provision: 'Sec. 34 & 36', detail: 'Challenge within 3 months (+30 days max) only on limited grounds; enforced as CPC decree u/s 36.', trap: 'Sec. 5 Limitation Act CANNOT condone delay beyond 3m + 30d.' }
    ]
  },
  {
    id: 'flow-family',
    subject: 'Family Law (Hindu & Muslim)',
    shortName: 'Family Law',
    kind: 'mindmap',
    title: 'Matrimonial Relief & Succession Map',
    subtitle: 'Validity → Remedies (RCR/JS/Divorce) → Maintenance → Coparcenary',
    nodes: [
      { step: '01', title: 'Marriage Validity Check', provision: 'Sec. 5, 11, 12 HMA', detail: 'Bigamy, Sapinda, Prohibited degrees = Void (11); Impotency, Fraud, Unsound mind = Voidable (12).' },
      { step: '02', title: 'Matrimonial Remedies', provision: 'Sec. 9, 10, 13, 13B HMA', detail: 'RCR (9), Judicial Separation (10), Fault Divorce (13), Mutual Consent (13B — 6m cooling off waivable).' },
      { step: '03', title: 'Maintenance & Alimony', provision: 'Sec. 24, 25 HMA · Sec. 125 CrPC / 144 BNSS', detail: 'Pendente lite (24), Permanent alimony (25), Secular summary maintenance for all religions (125/144).' },
      { step: '04', title: 'Hindu Succession & Coparcenary', provision: 'Sec. 6, 8, 14 HSA 1956', detail: 'Daughter is coparcener by birth (Vineeta Sharma 2020); Hindu female is absolute owner (Sec. 14).' },
      { step: '05', title: 'Muslim Personal Law Essentials', provision: 'Mahr, Iddat, Talaq, Hiba', detail: 'Triple Talaq unconstitutional (Shayara Bano 2017); Hiba = Declaration + Acceptance + Delivery of Possession.' }
    ]
  },
  {
    id: 'flow-company-ipr',
    subject: 'Company Law, IPR & Cyber Law',
    shortName: 'Corporate / IPR / Cyber',
    kind: 'mindmap',
    title: 'Corporate, IPR & Cyber Law Quick Map',
    subtitle: 'Doctrines, Statutory Durations & IT Act Liability Split',
    nodes: [
      { step: '01', title: 'Company Core Doctrines', provision: 'Companies Act, 2013', detail: 'Separate Entity (Salomon), Ultra Vires (Ashbury), Indoor Management (Turquand), Lifting Corporate Veil.' },
      { step: '02', title: 'Corporate Governance & NCLT', provision: 'Sec. 135, 149, 241', detail: 'CSR 2% rule (500/1000/5 Cr); Independent & Woman Directors; Oppression/Mismanagement before NCLT → NCLAT (45d).' },
      { step: '03', title: 'IPR Protection Durations', provision: 'Patents / TM / Copyright', detail: 'Patent 20 yrs (Sec. 3(d) Novartis); Trademark 10 yrs ∞; Copyright Life+60 yrs (expression only); Design 10+5 yrs.' },
      { step: '04', title: 'Cyber Liability & Safe Harbour', provision: 'Sec. 43, 66, 79 IT Act', detail: 'Sec. 43 Civil compensation vs Sec. 66 Criminal fraud; Sec. 66A struck down (Shreya Singhal); Sec. 79 Intermediary immunity.' }
    ]
  },
  {
    id: 'flow-tn-local',
    subject: 'TN Local Acts & Civil Appeals',
    shortName: 'TN Rent & Local',
    kind: 'flowchart',
    title: 'TN RRLT Act 2017 Tenancy Dispute Flow',
    subtitle: 'Written Agreement → Rent Authority → Rent Court → Rent Tribunal',
    nodes: [
      { step: '01', title: 'Mandatory Written Agreement', provision: 'Sec. 4 TN RRLT Act', detail: 'All tenancies must be in writing and registered with Rent Authority; security deposit capped at 3 months (residential).' },
      { step: '02', title: 'Rent Authority (Admin & Registration)', provision: 'Sec. 30–31', detail: 'Deputy Collector rank; registers agreements, resolves rent revision & essential service disputes.' },
      { step: '03', title: 'Rent Court (Eviction Proceedings)', provision: 'Sec. 21 & 32', detail: 'Civil Judge rank; handles eviction for default (2m), sub-letting, misuse, bona fide requirement, or no written agreement.', trap: 'Sec. 21(2)(a): Failure to execute written agreement itself is an eviction ground!' },
      { step: '04', title: 'Rent Tribunal & Civil Court Bar', provision: 'Sec. 38 & 40', detail: 'Appeal lies to Rent Tribunal (District Judge) within 30 days; Civil Court jurisdiction barred u/s 40.' }
    ]
  }
];

export const JUDGEMENT_CHAINS: JudgementChain[] = [
  {
    id: 'chain-basic-structure',
    subject: 'Constitution of India',
    title: 'Evolution of Basic Structure Doctrine (Art. 368)',
    theme: 'Parliamentary Amending Power vs. Constitutional Supremacy',
    cases: [
      { year: 1951, name: 'Shankari Prasad v. Union of India', provision: 'Art. 13 & 368', shift: 'Held constitutional amendment is NOT "law" u/A 13; Parliament can amend FRs.' },
      { year: 1967, name: 'I.C. Golaknath v. State of Punjab', provision: 'Art. 13(2) & 368', shift: 'Overruled Shankari Prasad; Parliament CANNOT amend Fundamental Rights (prospective overruling).' },
      { year: 1973, name: 'Kesavananda Bharati v. State of Kerala', provision: 'Art. 368', shift: '13-judge bench: Parliament can amend FRs, but CANNOT destroy Basic Structure.' },
      { year: 1980, name: 'Minerva Mills v. Union of India', provision: '42nd Amendment', shift: 'Struck down unlimited amending power; Judicial Review & FR–DPSP balance are Basic Structure.' },
      { year: 2007, name: 'I.R. Coelho v. State of Tamil Nadu', provision: 'Ninth Schedule', shift: 'Post-24 Apr 1973 Ninth Schedule laws remain open to Basic Structure judicial review.' }
    ]
  },
  {
    id: 'chain-art-21',
    subject: 'Constitution of India',
    title: 'Expansion of Article 21 (Life & Personal Liberty)',
    theme: 'From Narrow Procedure to Substantive Due Process & Privacy',
    cases: [
      { year: 1950, name: 'A.K. Gopalan v. State of Madras', provision: 'Art. 21', shift: 'Narrow view: "Procedure established by law" meant any enacted statute; FRs read in silos.' },
      { year: 1978, name: 'Maneka Gandhi v. Union of India', provision: 'Art. 14, 19, 21', shift: 'Overruled Gopalan; linked 14–19–21 (Golden Triangle) — procedure must be fair, just & reasonable.' },
      { year: 1981, name: 'Francis Coralie Mullin v. UT of Delhi', provision: 'Art. 21', shift: 'Right to life includes right to live with human dignity, not mere animal existence.' },
      { year: 2017, name: 'Justice K.S. Puttaswamy v. Union of India', provision: 'Art. 21', shift: '9-judge bench unanimously recognized Right to Privacy as a Fundamental Right.' },
      { year: 2018, name: 'Navtej Singh Johar v. Union of India', provision: 'Art. 14, 15, 19, 21', shift: 'Decriminalized consensual adult same-sex relations; affirmed autonomy & dignity.' }
    ]
  },
  {
    id: 'chain-arrest-bail',
    subject: 'Criminal Procedure (CrPC / BNSS)',
    title: 'FIR, Arrest & Bail Safeguards Evolution',
    theme: 'Balancing Police Investigation Power with Personal Liberty',
    cases: [
      { year: 1978, name: 'Gurbaksh Singh Sibbia v. State of Punjab', provision: 'Sec. 438 CrPC', shift: 'Anticipatory bail should not be hedged with rigid restrictions; wide judicial discretion.' },
      { year: 1997, name: 'D.K. Basu v. State of West Bengal', provision: 'Art. 21 & 22', shift: '11 mandatory arrest & custody guidelines (arrest memo, relative intimation, medical exam).' },
      { year: 2014, name: 'Lalita Kumari v. Govt. of U.P.', provision: 'Sec. 154 CrPC', shift: 'Registration of FIR is mandatory if information discloses a cognizable offence.' },
      { year: 2014, name: 'Arnesh Kumar v. State of Bihar', provision: 'Sec. 41 / 41A CrPC', shift: 'No automatic arrest for offences punishable up to 7 years; Sec. 41A notice mandatory.' },
      { year: 2022, name: 'Satender Kumar Antil v. CBI', provision: 'Sec. 41A & Bail', shift: 'Reinforced "Bail is the rule, jail is the exception"; non-compliance with 41A entitles bail.' }
    ]
  },
  {
    id: 'chain-electronic-evidence',
    subject: 'Evidence Law (IEA / BSA)',
    title: 'Electronic Evidence Admissibility Chain',
    theme: 'Journey of Section 65B IEA / Section 63 BSA Certificate',
    cases: [
      { year: 2005, name: 'State (NCT of Delhi) v. Navjot Sandhu', provision: 'Sec. 63 & 65B IEA', shift: 'Allowed secondary electronic evidence even without Sec. 65B(4) certificate.' },
      { year: 2014, name: 'Anvar P.V. v. P.K. Basheer', provision: 'Sec. 65B IEA', shift: 'Overruled Navjot Sandhu; Sec. 65B is a complete code — certificate mandatory.' },
      { year: 2018, name: 'Shafhi Mohammad v. State of H.P.', provision: 'Sec. 65B(4)', shift: 'Relaxed certificate requirement where party is not in possession of device.' },
      { year: 2020, name: 'Arjun Panditrao Khotkar v. Kailash Kushanrao', provision: 'Sec. 65B / 63 BSA', shift: 'Overruled Shafhi Mohammad; reaffirmed Anvar P.V. — certificate mandatory for secondary copies.' }
    ]
  },
  {
    id: 'chain-federalism-356',
    subject: 'Constitution (Federalism & Secularism)',
    title: 'President’s Rule (Art. 356) & Judicial Review Chain',
    theme: 'From Non-Justiciable Political Question to Strict Floor Test',
    cases: [
      { year: 1977, name: 'State of Rajasthan v. Union of India', provision: 'Art. 356', shift: 'Wide executive latitude, but held mala fide or wholly extraneous proclamation can be reviewed.' },
      { year: 1994, name: 'S.R. Bommai v. Union of India', provision: 'Art. 356 & Secularism', shift: '9-judge bench: Art. 356 is justiciable; majority proved only via Floor Test; Secularism & Federalism are Basic Structure.' },
      { year: 2006, name: 'Rameshwar Prasad v. Union of India', provision: 'Art. 356', shift: 'Struck down dissolution of Bihar Assembly based on Governor’s unverified report of horse-trading.' },
      { year: 2016, name: 'Nabam Rebia v. Deputy Speaker', provision: 'Art. 163 & 174', shift: 'Governor cannot summon/advance Assembly session at own discretion bypassing Council of Ministers.' }
    ]
  },
  {
    id: 'chain-env-torts',
    subject: 'Environmental & Tort Liability',
    title: 'Strict Liability to Absolute Liability & Public Trust',
    theme: 'Evolution of Industrial & Environmental Accountability in India',
    cases: [
      { year: 1868, name: 'Rylands v. Fletcher', provision: 'Strict Liability', shift: 'Escape of non-natural dangerous thing creates liability, subject to Act of God / third-party exceptions.' },
      { year: 1987, name: 'M.C. Mehta v. Union of India (Oleum Gas)', provision: 'Art. 21 & 32', shift: 'Created Absolute Liability in India — NO exceptions for hazardous industries; compensation scales with capacity.' },
      { year: 1996, name: 'Vellore Citizens Welfare Forum v. UOI', provision: 'Art. 21 & EPA', shift: 'Incorporated Precautionary Principle & Polluter Pays Principle into Indian municipal law.' },
      { year: 1997, name: 'M.C. Mehta v. Kamal Nath', provision: 'Public Trust Doctrine', shift: 'State holds natural resources (rivers, forests, air) as trustee for the public; cannot alienate for private gain.' }
    ]
  }
];
