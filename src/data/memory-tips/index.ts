export interface SubjectMemoryTip {
  id: string;
  subject: string;
  shortName: string;
  category: string;
  mnemonic: string;
  mnemonicExpansion: string;
  numberAnchors: string[];
  examTraps: string[];
  quickRule: string;
}

export interface JudgmentMemoryFormula {
  id: string;
  title: string;
  track: 'Criminal' | 'Civil' | 'Common';
  acronym: string;
  steps: { code: string; name: string; tip: string }[];
  goldenChecklist: string[];
}

export interface CaseMemoryPair {
  id: string;
  subject: string;
  caseName: string;
  year: number;
  provision: string;
  memoryHook: string;
  oneLineRule: string;
}

export const SUBJECT_MEMORY_TIPS: SubjectMemoryTip[] = [
  {
    id: 'mem-constitution',
    subject: 'Constitution of India',
    shortName: 'Constitution',
    category: 'Core Law',
    mnemonic: 'E-F-E-R-C-C (Fundamental Rights 14–32)',
    mnemonicExpansion: 'Equality (14–18) · Freedom (19–22) · Exploitation (23–24) · Religion (25–28) · Cultural (29–30) · Constitutional Remedies (32)',
    numberAnchors: [
      'Golden Triangle = Art. 14 + 19 + 21 (Maneka Gandhi)',
      'Writs = Art. 32 (SC — FR only) vs Art. 226 (HC — FR + Legal Rights)',
      'Emergency = 352 (National) · 356 (State) · 360 (Financial)',
      'Basic Structure = Art. 368 cannot destroy core (Kesavananda 1973)'
    ],
    examTraps: [
      'Art. 226 is WIDER than Art. 32, but Art. 32 is itself a Fundamental Right.',
      'Art. 20 & 21 can NEVER be suspended even during National Emergency (44th Amendment).'
    ],
    quickRule: 'Remember "14–19–21 = Fair, Just & Reasonable" and "5 Writs = H-M-P-C-Q" (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto).'
  },
  {
    id: 'mem-cpc',
    subject: 'Code of Civil Procedure, 1908',
    shortName: 'CPC',
    category: 'Civil & Procedural',
    mnemonic: '9-10-11-15-16 (Jurisdiction Ladder)',
    mnemonicExpansion: 'Sec. 9 Civil Nature · Sec. 10 Res Sub Judice (Stay) · Sec. 11 Res Judicata (Bar) · Sec. 15 Lowest Competent Court · Sec. 16 Immovable Property Situs',
    numberAnchors: [
      'Written Statement = 30 days (extendable up to 90 days, Order VIII Rule 1)',
      'Caveat Validity = 90 days (Sec. 148A)',
      'Govt. Suit Notice = 2 months (Sec. 80)',
      'Rejection of Plaint = Order VII Rule 11 (6 grounds)'
    ],
    examTraps: [
      'Sec. 10 (Res Sub Judice) stays TRIAL only — NOT institution of suit or interim orders.',
      'Sec. 11 (Res Judicata) applies to execution proceedings (Explanation VII) and writ petitions (except Habeas Corpus).'
    ],
    quickRule: 'Orders 1–10 = Parties & Pleadings · Orders 11–20 = Discovery, Issues & Judgment · Order 21 = Execution · Order 39 = Temporary Injunction.'
  },
  {
    id: 'mem-crpc',
    subject: 'Criminal Procedure (CrPC / BNSS)',
    shortName: 'CrPC / BNSS',
    category: 'Criminal & Procedural',
    mnemonic: 'F-I-C-C-T-J (Criminal Case Flow)',
    mnemonicExpansion: 'FIR (154/173 BNSS) → Investigation → Chargesheet (173/193) → Cognizance (190/210) → Trial → Judgment',
    numberAnchors: [
      'Default Bail = 60 days (offences <10 yrs) / 90 days (death, life, ≥10 yrs) — Sec. 167(2) / 187 BNSS',
      'Police Custody = Max 15 days; Arrested person before Magistrate within 24 hours (Sec. 57 / Art. 22)',
      'Anticipatory Bail = Sec. 438 CrPC / Sec. 482 BNSS (Sessions & HC only)',
      'Inherent Powers = Sec. 482 CrPC / Sec. 528 BNSS (High Court only)'
    ],
    examTraps: [
      'FIR is NOT substantive evidence — used only for corroboration (Sec. 157 IEA) or contradiction (Sec. 145 IEA).',
      'Zero FIR can be registered at ANY police station irrespective of territorial jurisdiction (now statutory under Sec. 173 BNSS).'
    ],
    quickRule: '24 hrs (Magistrate) · 15 days (Police Custody) · 60/90 days (Default Bail) · 482/528 (HC Inherent Power).'
  },
  {
    id: 'mem-evidence',
    subject: 'Evidence Law (IEA / BSA)',
    shortName: 'Evidence / BSA',
    category: 'Procedural Law',
    mnemonic: 'R-A-C-D-E (Core Relevancy Pillars)',
    mnemonicExpansion: 'Res Gestae (Sec. 6/4 BSA) · Admissions (17–23) · Confessions (24–30) · Dying Declaration (32(1)/26 BSA) · Electronic Evidence (65B/63 BSA)',
    numberAnchors: [
      'Sec. 25–26 = Confession to Police INADMISSIBLE · Sec. 27 = Discovery of Fact ADMISSIBLE',
      'Sec. 32(1) = Dying Declaration (sole basis of conviction if voluntary & truthful)',
      'Sec. 101–102 = Burden of Proof (never shifts vs onus shifts)',
      'Sec. 113A/113B = Presumption as to Abetment of Suicide (7 yrs) / Dowry Death'
    ],
    examTraps: [
      'Sec. 65B(4) / Sec. 63 BSA certificate is MANDATORY for secondary electronic evidence (Arjun Panditrao 2020).',
      'Hostile witness testimony (Sec. 154) is NOT washed off completely — reliable part can still be relied upon.'
    ],
    quickRule: '25 No Police · 27 Discovery Yes · 32(1) Dying Declaration · 65B/63 Electronic Certificate · 115 Estoppel.'
  },
  {
    id: 'mem-contract',
    subject: 'Indian Contract Act, 1872',
    shortName: 'Contract Act',
    category: 'Civil & Commercial',
    mnemonic: 'O-A-C-C-F-L (Valid Contract Sec. 10)',
    mnemonicExpansion: 'Offer + Acceptance → Consideration → Capacity (11) → Free Consent (14) → Lawful Object (23) → Not Expressly Void',
    numberAnchors: [
      '5 Vitiating Factors (Sec. 15–22) = Coercion (15) · Undue Influence (16) · Fraud (17) · Misrepresentation (18) · Mistake (20–22)',
      'Minor Agreement = Void ab initio (Mohori Bibee 1903)',
      'Doctrine of Frustration = Sec. 56 (Supervening Impossibility)',
      'Damages = Sec. 73 (Ordinary/Special — Hadley v. Baxendale) · Sec. 74 (Liquidated/Penalty)'
    ],
    examTraps: [
      'Bilateral Mistake of Fact (Sec. 20) = VOID; Unilateral Mistake of Fact (Sec. 22) = NOT voidable.',
      'Agreement in Restraint of Trade (Sec. 27) is VOID except sale of goodwill.'
    ],
    quickRule: 'Sec. 2(h) Contract · Sec. 10 Essentials · Sec. 15–18 Voidable · Sec. 20/23–30 Void · Sec. 56 Frustration · Sec. 73–74 Damages.'
  },
  {
    id: 'mem-limitation',
    subject: 'Limitation Act, 1963',
    shortName: 'Limitation Act',
    category: 'Procedural Law',
    mnemonic: '3-5-6-12-18-27 (Golden Sections)',
    mnemonicExpansion: 'Sec. 3 Bar of Limitation (Mandatory) · Sec. 5 Condonation (Appeals/Apps ONLY) · Sec. 6 Legal Disability · Sec. 12 Exclusion of Time · Sec. 18 Written Acknowledgement · Sec. 27 Extinguishment of Right',
    numberAnchors: [
      'Money / Contract Suit = 3 Years · Immovable Property Possession = 12 Years · Govt. Suit = 30 Years',
      'Sec. 5 DOES NOT apply to original Suits or Order 21 Execution Applications!',
      'Sec. 14 = Bona fide proceeding in wrong court (time excluded)',
      'Sec. 18 Acknowledgement MUST be made BEFORE expiry of limitation period'
    ],
    examTraps: [
      'Limitation bars the REMEDY, not the RIGHT — EXCEPT Sec. 27 (adverse possession extinguishes title itself!).',
      'Sec. 9: Once time begins to run, no subsequent disability stops it.'
    ],
    quickRule: '3 Bars · 5 Condones Appeals (Never Suits) · 9 Never Stops · 18 Before Expiry · 27 Kills Right.'
  },
  {
    id: 'mem-ni-act',
    subject: 'Negotiable Instruments Act, 1881',
    shortName: 'NI Act',
    category: 'Commercial & Criminal',
    mnemonic: '3m – 30d – 15d – 30d (Sec. 138 Clock)',
    mnemonicExpansion: 'Cheque validity 3 months → Demand Notice within 30 days of bank memo → Drawer gets 15 days to pay → Complaint within 30 days of cause of action',
    numberAnchors: [
      'Sec. 138 Punishment = Up to 2 years imprisonment or twice cheque amount or both',
      'Sec. 139 = Statutory Presumption of legally enforceable debt (rebuttable on preponderance of probabilities)',
      'Sec. 141 = Offences by Companies (vicarious liability of person in charge)',
      'Sec. 143A = Interim Compensation up to 20% · Sec. 148 = Appellate Deposit min. 20%'
    ],
    examTraps: [
      'Premature complaint filed BEFORE expiry of 15-day notice period is NOT maintainable (Yogendra Pratap Singh 2014).',
      'Jurisdiction lies where the PAYEE maintains his bank account (Sec. 142(2)).'
    ],
    quickRule: '3m Present → 30d Notice → 15d Grace → 30d File Complaint · 139 Presumption · 143A/148 = 20%.'
  },
  {
    id: 'mem-tpa-sra',
    subject: 'TPA 1882 & Specific Relief Act 1963',
    shortName: 'TPA & SRA',
    category: 'Civil & Property',
    mnemonic: '52-53A-54-58-105-122 (TPA) + 6-10-14-34 (SRA)',
    mnemonicExpansion: 'TPA: 52 Lis Pendens · 53A Part Performance · 54 Sale · 58 Mortgage (6 types) · 105 Lease · 122 Gift | SRA: 6 Dispossession (6m) · 10 Specific Performance · 14 Non-enforceable · 34 Declaratory Decree',
    numberAnchors: [
      'SRA 2018 Amendment: Specific Performance is now the RULE (Sec. 10), not discretionary exception',
      'Sec. 6 SRA Suit = Within 6 months of dispossession (NO appeal, NO review; NO suit against Govt.)',
      'Sec. 53A TPA (Part Performance) = Shield only, NOT a sword',
      '6 Mortgages (Sec. 58) = S-C-U-E-T-A (Simple, Conditional Sale, Usufructuary, English, Title Deeds, Anomalous)'
    ],
    examTraps: [
      'Sec. 6 TPA: Spes Successionis (chance of heir-apparent) CANNOT be transferred.',
      'Sec. 20A SRA (2018): No injunction to delay infrastructure projects.'
    ],
    quickRule: 'TPA: 52 Lis Pendens · 53A Shield · 58 S-C-U-E-T-A | SRA: 6 = 6m No Appeal · 10 Rule · 34 Declaration.'
  },
  {
    id: 'mem-tn-rent',
    subject: 'Tamil Nadu Tenancy & Rent Laws',
    shortName: 'TN Rent Law',
    category: 'State Local Law',
    mnemonic: 'A-R-A-T (TN RRLT Act 2017 Pillars)',
    mnemonicExpansion: 'Written Agreement Mandatory (Sec. 4) → Rent Authority Registration → Rent Court (Eviction Sec. 21) → Rent Tribunal (Appeal)',
    numberAnchors: [
      'Security Deposit Cap = Max 3 months rent (residential)',
      'Sec. 21(2) Eviction Grounds = Non-payment (2 months), sub-letting, misuse, structural alteration, bona fide need',
      'Rent Authority = Deputy Collector rank · Rent Court = Civil Judge · Rent Tribunal = District Judge',
      'Civil Court jurisdiction is BARRED on matters under Rent Court/Authority (Sec. 40)'
    ],
    examTraps: [
      'Under TN RRLT Act 2017, failure to execute a written tenancy agreement itself is a ground for eviction under Sec. 21(2)(a)!',
      'Notice period for revision of rent or termination must strictly follow agreement terms & statutory notice.'
    ],
    quickRule: 'Sec. 4 Written Agreement + Registration · Sec. 21 Eviction · Sec. 40 Civil Court Bar.'
  }
];

export const JUDGMENT_MEMORY_FORMULAS: JudgmentMemoryFormula[] = [
  {
    id: 'jw-criminal-formula',
    title: 'Criminal Judgment Formula — C-F-C-P-E-R-O',
    track: 'Criminal',
    acronym: 'C-F-C-P-E-R-O',
    steps: [
      { code: 'C', name: 'Cause Title & Court Header', tip: 'IN THE COURT OF JUDICIAL MAGISTRATE / SESSIONS, Case No., State vs. Accused, Offence u/s IPC/BNS.' },
      { code: 'F', name: 'Facts of Prosecution Case', tip: '2 concise paragraphs: Date, Place, Incident, FIR, Investigation & Chargesheet.' },
      { code: 'C', name: 'Charge & Plea of Accused', tip: 'State charges framed, accused pleaded "Not Guilty" and claimed trial, Sec. 313 CrPC / 351 BNSS statement.' },
      { code: 'P', name: 'Points for Determination', tip: 'Frame crisp numbered points: "Whether prosecution proved beyond reasonable doubt that..."' },
      { code: 'E', name: 'Evidence Appraisal', tip: 'Evaluate PW-1..PW-n, Exhibits (P-1..), Medical/FSL/65B certificate, and Defence witnesses/alibi.' },
      { code: 'R', name: 'Reasons & Legal Findings', tip: 'Apply statutory ingredients + burden of proof (beyond reasonable doubt) + benefit of doubt if chain incomplete.' },
      { code: 'O', name: 'Final Order & Sentence', tip: 'Convict u/s ___ & hear on sentence (Sec. 235(2)) OR Acquit giving benefit of doubt + bail bond/property disposal.' }
    ],
    goldenChecklist: [
      'Never use first-person ("I think"); write "This Court finds..."',
      'Always address standard of proof: Beyond Reasonable Doubt.',
      'Mention Sec. 313 CrPC / 351 BNSS examination and disposal of muddemal/property.'
    ]
  },
  {
    id: 'jw-civil-formula',
    title: 'Civil Judgment Formula — C-P-I-E-F-D',
    track: 'Civil',
    acronym: 'C-P-I-E-F-D',
    steps: [
      { code: 'C', name: 'Cause Title & Suit Header', tip: 'IN THE COURT OF DISTRICT MUNSIF / SUB-JUDGE, O.S. No. ___, Plaintiff vs. Defendant, Suit for ___.' },
      { code: 'P', name: 'Pleadings (Plaint vs. Written Statement)', tip: 'Summarize Plaintiff claim/cause of action first, then Defendant objections (limitation, maintainability, denial).' },
      { code: 'I', name: 'Issues Framed (Order XIV)', tip: 'List numbered Issues: "1. Whether plaintiff is entitled to... 2. Whether suit is barred by limitation... 3. Relief & costs."' },
      { code: 'E', name: 'Evidence (Oral & Documentary)', tip: 'Summarize PW-1/DW-1 depositions and Ex. A-1 / Ex. B-1 documents objectively.' },
      { code: 'F', name: 'Issue-Wise Findings & Reasons', tip: 'Decide EACH issue explicitly on Preponderance of Probabilities citing exact statutory provisions.' },
      { code: 'D', name: 'Operative Order & Decree', tip: 'Suit Decreed (with interest/costs/time limit) OR Dismissed. Sign off with Presiding Judge designation & date.' }
    ],
    goldenChecklist: [
      'Civil standard of proof = Preponderance of Probabilities.',
      'Decide EVERY framed issue separately (Order XX Rule 5 CPC).',
      'End with clear operative relief + costs direction.'
    ]
  }
];

export const CASE_MEMORY_PAIRS: CaseMemoryPair[] = [
  { id: 'cm-01', subject: 'Constitution', caseName: 'Kesavananda Bharati v. State of Kerala', year: 1973, provision: 'Art. 368', memoryHook: '13 Judges = Basic Structure Shield', oneLineRule: 'Parliament can amend any part of Constitution but cannot destroy its Basic Structure.' },
  { id: 'cm-02', subject: 'Constitution', caseName: 'Maneka Gandhi v. Union of India', year: 1978, provision: 'Art. 14, 19, 21', memoryHook: 'Passport = Golden Triangle + Due Process', oneLineRule: 'Procedure established by law under Art. 21 must be fair, just, and reasonable.' },
  { id: 'cm-03', subject: 'Constitution', caseName: 'Justice K.S. Puttaswamy v. Union of India', year: 2017, provision: 'Art. 21', memoryHook: '9 Judges = Privacy is Fundamental Right', oneLineRule: 'Right to Privacy is an intrinsic part of Art. 21; 3-fold proportionality test applies.' },
  { id: 'cm-04', subject: 'Constitution', caseName: 'S.R. Bommai v. Union of India', year: 1994, provision: 'Art. 356', memoryHook: 'Floor Test + Secularism = Basic Structure', oneLineRule: 'President’s Rule under Art. 356 is subject to judicial review; majority tested on Assembly floor.' },
  { id: 'cm-05', subject: 'CrPC / BNSS', caseName: 'Lalita Kumari v. Govt. of U.P.', year: 2014, provision: 'Sec. 154 CrPC / 173 BNSS', memoryHook: 'Cognizable = Mandatory FIR', oneLineRule: 'Police must register FIR immediately on disclosure of cognizable offence; limited preliminary inquiry.' },
  { id: 'cm-06', subject: 'CrPC / BNSS', caseName: 'Arnesh Kumar v. State of Bihar', year: 2014, provision: 'Sec. 41 / 41A CrPC', memoryHook: '≤7 Yrs = Notice First, No Auto-Arrest', oneLineRule: 'No mechanical arrest for offences punishable up to 7 years; Sec. 41A notice mandatory.' },
  { id: 'cm-07', subject: 'CrPC / BNSS', caseName: 'D.K. Basu v. State of West Bengal', year: 1997, provision: 'Art. 21, 22', memoryHook: '11 Arrest Guidelines (Memo + Relative + Medical)', oneLineRule: 'Laid down binding arrest & detention safeguards to prevent custodial torture.' },
  { id: 'cm-08', subject: 'Evidence / BSA', caseName: 'Pulukuri Kottaya v. King Emperor', year: 1947, provision: 'Sec. 27 IEA / 23 BSA', memoryHook: 'Fact Discovered ≠ Physical Object Only', oneLineRule: 'Only that portion of confession distinctly leading to discovery of fact is admissible.' },
  { id: 'cm-09', subject: 'Evidence / BSA', caseName: 'Arjun Panditrao Khotkar v. Kailash Kushanrao', year: 2020, provision: 'Sec. 65B IEA / 63 BSA', memoryHook: 'Secondary Electronic = 65B Certificate Mandatory', oneLineRule: 'Sec. 65B(4) certificate is condition precedent for secondary electronic evidence (not required if original produced).' },
  { id: 'cm-10', subject: 'Evidence / BSA', caseName: 'Sharad Birdhichand Sarda v. State of Maharashtra', year: 1984, provision: 'Circumstantial Evidence', memoryHook: '5 Golden Principles (Panchsheel)', oneLineRule: 'Circumstantial chain must be complete and exclude every hypothesis except guilt.' },
  { id: 'cm-11', subject: 'Contract Act', caseName: 'Mohori Bibee v. Dharmodas Ghose', year: 1903, provision: 'Sec. 11 Contract Act', memoryHook: 'Minor Contract = Void Ab Initio', oneLineRule: 'Agreement with a minor is void from inception; no restitution under Sec. 64/65.' },
  { id: 'cm-12', subject: 'NI Act', caseName: 'Yogendra Pratap Singh v. Savitri Pandey', year: 2014, provision: 'Sec. 138(c), 142 NI Act', memoryHook: 'Before 15 Days = Premature Complaint', oneLineRule: 'Complaint filed before expiry of 15 days from receipt of demand notice is not maintainable.' },
  { id: 'cm-13', subject: 'CPC', caseName: 'Dhulabhai v. State of M.P.', year: 1969, provision: 'Sec. 9 CPC', memoryHook: '7 Principles of Civil Court Bar', oneLineRule: 'Exclusion of civil court jurisdiction is not readily inferred unless statute gives adequate remedy.' },
  { id: 'cm-14', subject: 'Limitation Act', caseName: 'Collector, Land Acquisition v. Mst. Katiji', year: 1987, provision: 'Sec. 5 Limitation Act', memoryHook: 'Sufficient Cause = Liberal Approach', oneLineRule: 'Substantial justice prevails over technical delay; adopt liberal approach under Sec. 5.' }
];
