import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const INDIA_CODE_CPC = 'https://www.indiacode.nic.in/handle/123456789/2191';
export const CPC_REVIEW_DATE = '2026-12-31';

const cpcMeta = (provision: string): StatutoryMeta => ({
  actName: 'Code of Civil Procedure, 1908',
  provision,
  lawVersion: 'CPC 1908 (Current — incl. 1999/2002 & Commercial Courts Amendments)',
  sourceUrl: INDIA_CODE_CPC,
  verificationStatus: 'Verified',
  lastReviewedDate: CPC_REVIEW_DATE
});

export const CPC_OVERVIEW_MAP: VisualMindNode = {
  id: 'cpc-root',
  title: 'Code of Civil Procedure, 1908 — Complete Civil Litigation Architecture (14-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–N Master Map: Jurisdiction & Res Judicata · Parties/Joinder · Pleadings/O.VII R.11/WS · Summons & Ex Parte (O.IX) · Discovery/Admissions · Issues & Trial · Judgment/Decree · Injunction/Attachment/Receiver/O.37 · Abatement & Compromise · Special Suits (Sec. 80/88/89/O.32/33) · Execution (O.XXI) · Appeals · Reference/Review/Revision · Caveat, Restitution & Sec. 151.',
  detailedExplanation:
    '158 Sections (substantive jurisdictional/appellate rules amendable by Legislature) + 51 Orders in First Schedule (step-by-step court procedure amendable by High Courts u/s 122).',
  statutory: cpcMeta('Secs. 1–158 & Orders I–LI CPC 1908'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'cpc-jurisdiction',
      title: 'A. Jurisdiction, Place of Suing, Res Sub Judice & Res Judicata (Secs. 9–25)',
      level: 'chapter',
      shortExplanation:
        'Sec. 9 Civil Nature (Dhulabhai 7 tests) · Sec. 10 Res Sub Judice (stays trial, NOT institution/O.39!) · Sec. 11 Res Judicata (8 Explanations; Expl. IV Constructive) · Secs. 15–20 Forum · Sec. 21 Waiver · Secs. 22–25 Transfer.',
      detailedExplanation:
        'Lack of inherent subject-matter jurisdiction renders decree a nullity (Kiran Singh v. Chaman Paswan 1954), whereas territorial/pecuniary objections are waived unless raised at earliest opportunity + consequent failure of justice (Sec. 21).',
      statutory: cpcMeta('Secs. 9–25 CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Res Judicata',
      children: [
        {
          id: 'cpc-sec9',
          title: 'Sec. 9 – Courts to Try All Civil Suits Unless Barred',
          level: 'provision',
          shortExplanation: 'Presumption in favour of civil court jurisdiction; Expl. I covers right to property/office.',
          detailedExplanation: 'Express bar (e.g., Sec. 40 TNRRRLT Act, Sec. 34 SARFAESI) or implied bar (complete statutory tribunal remedy — Dhulabhai 1969).',
          statutory: cpcMeta('Section 9 CPC'),
          examImportance: 'Critical',
          difficulty: 'Easy'
        },
        {
          id: 'cpc-sec11',
          title: 'Sec. 11 – Res Judicata & Constructive Res Judicata (Expl. I–VIII)',
          level: 'provision',
          shortExplanation: 'Expl. IV "Might & Ought" · Expl. VI Representative Suits · Expl. VII Execution · Expl. VIII Limited Jurisdiction Courts.',
          detailedExplanation: 'Applies to writ petitions (except Habeas Corpus — Daryao 1961) and bars splitting defences across successive proceedings (Nawab Hussain 1977).',
          statutory: cpcMeta('Section 11 CPC (Expl. I–VIII)'),
          examImportance: 'Critical',
          difficulty: 'Moderate'
        }
      ]
    },
    {
      id: 'cpc-parties',
      title: 'B. Parties to Suits, Representative Suits & Frame of Suit (Orders I & II)',
      level: 'chapter',
      shortExplanation:
        'Necessary vs Proper Party (O.I R.9 — Non-joinder of Necessary Party is FATAL!) · Representative Suit with Court Leave (O.I R.8) · Addition/Striking Out (O.I R.10) · Whole Claim & Relinquishment Bar (O.II R.2!).',
      detailedExplanation:
        'O.II R.2 bars a plaintiff who omits or relinquishes part of a claim arising from the same cause of action from suing for it later without court leave.',
      statutory: cpcMeta('Orders I & II CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Order II'
    },
    {
      id: 'cpc-pleadings',
      title: 'C. Pleadings, Rejection/Return of Plaint & Written Statement (Orders VI, VII & VIII)',
      level: 'chapter',
      shortExplanation:
        'Material Facts Only (O.VI R.2) · Amendment of Pleadings (O.VI R.17 — Due Diligence Proviso post-trial!) · Return of Plaint (O.VII R.10) vs Rejection on 6 Grounds (O.VII R.11 — Plaint Averments ONLY!) · WS 30/90d (Directory: Kailash v. Nanhku; STRICT 120d Commercial: SCG Contracts!) · Set-Off (R.6) & Counter-Claim (R.6A).',
      detailedExplanation:
        'Rejection u/O.VII R.11 is a DECREE u/s 2(2) (appealable!), does NOT bar fresh plaint u/O.VII R.13, and must be decided strictly on plaint reading without looking at written statement (Saleem Bhai 2003).',
      statutory: cpcMeta('Orders VI, VII & VIII CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Plaint'
    },
    {
      id: 'cpc-summons-exparte',
      title: 'D. Summons, Appearance & Setting Aside Ex Parte Decree (Orders V & IX)',
      level: 'chapter',
      shortExplanation:
        'Service of Summons & Substituted Service (O.V R.20) · Dismissal for Default & Restoration (O.IX R.8–9) · Ex Parte Decree & 4 Remedies: O.IX R.13 (30d Art. 123!), First Appeal u/s 96(2), Review u/s 114, or Fraud Suit!',
      detailedExplanation:
        'Under O.IX R.13, defendant must prove either non-service of summons OR sufficient cause for non-appearance (G.P. Srivastava 2000). Note: Appeal u/s 96(2) & R.13 can be pursued, but dismissal of appeal on merits bars R.13 (Explanation to R.13)!',
      statutory: cpcMeta('Orders V & IX CPC · Art. 123 Limitation Act'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Ex parte'
    },
    {
      id: 'cpc-discovery',
      title: 'E. Discovery, Inspection, Admissions & Production of Documents (Orders XI–XIII)',
      level: 'chapter',
      shortExplanation:
        'Interrogatories (O.XI R.1–11) · Discovery/Inspection of Documents (O.XI R.12–21) · Notice to Admit & Judgment on Admissions (O.XII R.6 — Payal Vision!) · Production & Impounding of Original Documents (O.XIII).',
      detailedExplanation:
        'O.XII R.6 empowers the Civil Judge to pass judgment on unequivocal admissions in pleadings or otherwise without waiting for full trial.',
      statutory: cpcMeta('Orders XI, XII & XIII CPC'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Admissions'
    },
    {
      id: 'cpc-trial-decree-exec',
      title: 'F. Settlement of Issues, Trial, Adjournments & Judgment/Decree (Orders XIV–XX, Secs. 33–35)',
      level: 'chapter',
      shortExplanation:
        'Issues of Fact & Law + Preliminary Issue (O.XIV R.2) · Max 3 Adjournments (O.XVII R.1 — Salem Advocate Bar Assn.) · Affidavit Chief Exam (O.XVIII R.4) · Judgment & Decree (O.XX; Preliminary vs Final Decree Sec. 2(2)) · Interest (Sec. 34: 6% post-decree cap unless commercial!) · Costs (Secs. 35, 35A, 35B).',
      detailedExplanation:
        'Decree u/s 2(2) includes O.VII R.11 rejection & Sec. 144 restitution, but excludes appealable orders & dismissal for default. Sec. 34 caps post-decree interest at 6% p.a. except for commercial transactions.',
      statutory: cpcMeta('Secs. 2(2), 33–35B · Orders XIV–XX CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Decree'
    },
    {
      id: 'cpc-interim-summary',
      title: 'G. Interim Reliefs (O.38, O.39, O.40) & Summary Suits (Order XXXVII)',
      level: 'chapter',
      shortExplanation:
        'Arrest & Attachment Before Judgment (O.38 R.1 & R.5 — strict fraud/disposal proof!) · Temporary Injunction Triple Test (O.39 R.1–2: Prima Facie + Balance of Convenience + Irreparable Injury; Ex Parte Notice u/R.3; Disobedience u/R.2A) · Receiver (O.40) · Summary Suits (O.37: 10d appearance + Leave to Defend).',
      detailedExplanation:
        'O.38 R.5 attachment before judgment is an extraordinary remedy, NEVER a routine security tool (Raman Tech & Process Engg. 2008). O.39 R.1–2 follows Dalpat Kumar (1992) triple test.',
      statutory: cpcMeta('Orders XXXVII, XXXVIII, XXXIX & XL CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Injunction'
    },
    {
      id: 'cpc-abatement',
      title: 'H. Death, Abatement, Withdrawal & Compromise of Suits (Orders XXII & XXIII)',
      level: 'chapter',
      shortExplanation:
        'Abatement on Failure to Implead LRs within 90d (O.XXII R.3–4; Art. 120 Limitation) · Setting Aside Abatement 60d (R.9; Art. 121) · Withdrawal With/Without Liberty (O.XXIII R.1) · Lawful Written Signed Compromise (O.XXIII R.3 — NO separate suit u/R.3A, NO appeal u/s 96(3)!).',
      detailedExplanation:
        'CRITICAL TRAP: Under O.XXIII R.3A, no fresh suit lies to set aside a compromise decree on the ground that the compromise was unlawful — aggrieved party must approach the SAME court that recorded it!',
      statutory: cpcMeta('Orders XXII & XXIII CPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Compromise'
    },
    {
      id: 'cpc-special-suits',
      title: 'I. Special Suits & ADR (Sec. 80/O.27, Sec. 88/O.35, Sec. 89, O.32, O.33)',
      level: 'chapter',
      shortExplanation:
        'Suits Against Govt: Mandatory 2-Month Notice (Sec. 80 — Urgent Leave Exemption u/80(2); Bihari Chowdhary!) · Interpleader Suit (Sec. 88 & O.35 — neutral stakeholder!) · ADR Reference: Arbitration, Conciliation, Lok Adalat, Mediation (Sec. 89 — Afcons 2010!) · Minors/Next Friend/Guardian ad Litem (O.32) · Indigent/Pauper Suits (O.33).',
      detailedExplanation:
        'Under Sec. 89 (Afcons Infrastructure 2010), court referral to Arbitration requires consent of ALL parties, whereas Mediation/Lok Adalat referral does NOT require mutual consent.',
      statutory: cpcMeta('Secs. 79–89 · Orders XXVII, XXXII, XXXIII & XXXV CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Section 80'
    },
    {
      id: 'cpc-execution',
      title: 'J. Execution of Decrees, Sec. 47 & Garnishee/Obstruction (Secs. 36–74 & Order XXI)',
      level: 'chapter',
      shortExplanation:
        'Executing Court Cannot Go Behind Decree · All Execution Questions Decided by Executing Court ONLY (Sec. 47 — bars separate suit!) · Modes (Sec. 51: Delivery, Attachment/Sale, Arrest/Detention [NO arrest of woman for money decree Sec. 56!], Receiver) · Salary/Property Exemptions (Sec. 60) · Rateable Distribution (Sec. 73) · Third-Party Obstruction Adjudicated Like a Suit (O.XXI R.97–103) · 6-Month Disposal Mandate (Rahul S. Shah 2021!).',
      detailedExplanation:
        'Order XXI (106 Rules) is the longest Order in CPC. Under Rahul S. Shah v. Jinendra Kumar Gandhi (2021), SC mandated executing courts to dispose of execution proceedings within 6 months.',
      statutory: cpcMeta('Secs. 36–74 & Order XXI (Rules 1–106) CPC'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Execution'
    },
    {
      id: 'cpc-appeals',
      title: 'K. First Appeals, Second Appeals & Appealable Orders (Secs. 96–108 & Orders XLI–XLIII)',
      level: 'chapter',
      shortExplanation:
        'First Appeal: Fact & Law as of Right (Sec. 96; NO appeal from consent decree 96(3) or petty ≤₹10k 96(4) except law) · Second Appeal to HC: ONLY Substantial Question of Law (Sec. 100!) · Appealable Orders (Sec. 104 & O.XLIII R.1) · Stay (O.XLI R.5), Cross-Objections 30d (R.22), Remand (R.23–25), Additional Evidence (R.27).',
      detailedExplanation:
        'Under Sec. 100, High Court MUST formulate a Substantial Question of Law before entertaining a Second Appeal; concurrent findings of fact are ordinarily binding.',
      statutory: cpcMeta('Secs. 96–108 & Orders XLI–XLIII CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Second Appeal'
    },
    {
      id: 'cpc-ref-rev',
      title: 'L. Reference (Sec. 113), Review (Sec. 114) & Revision (Sec. 115)',
      level: 'chapter',
      shortExplanation:
        'Reference to HC (Sec. 113 & O.46: Subordinate court doubts validity of Act/Ordinance) · Review by SAME Court (Sec. 114 & O.47: New evidence, Error apparent on face of record, Sufficient reason — ONLY when no appeal lies/preferred!) · Revision by HC ONLY (Sec. 115: Jurisdictional error — exercised/failed/acted illegally; barred on interlocutory orders unless final disposal!).',
      detailedExplanation:
        '2002 Amendment Proviso to Sec. 115 drastically narrowed Civil Revision: HC shall NOT vary/reverse an interlocutory order unless the order, if made in favour of revisionist, would have finally disposed of the suit! (Art. 227 Constitution remains unaffected — Surya Dev Rai 2003).',
      statutory: cpcMeta('Secs. 113–115 · Orders XLVI & XLVII CPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Revision'
    },
    {
      id: 'cpc-caveat-restit',
      title: 'M. Restitution (Sec. 144), Caveat (Sec. 148A) & Enlargement of Time (Sec. 148)',
      level: 'chapter',
      shortExplanation:
        'Restitution (Sec. 144: Actus curiae neminem gravabit — restore parties when decree reversed; order is a DECREE u/s 2(2)!) · Caveat (Sec. 148A: Right to notice before ex parte interim order; valid for 90 DAYS!) · Time Extension (Sec. 148: max 30 days).',
      detailedExplanation:
        'Caveat u/s 148A stays in force for exactly 90 days from lodging unless extended; applies to civil proceedings (not criminal proceedings).',
      statutory: cpcMeta('Secs. 144, 148 & 148A CPC'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Caveat'
    },
    {
      id: 'cpc-inherent',
      title: 'N. Inherent Powers (Sec. 151) & Clerical Amendments (Secs. 152–153)',
      level: 'chapter',
      shortExplanation:
        'Sec. 151 Inherent Powers: Available to EVERY Civil Court (unlike BNSS Sec. 528 which is HC ONLY!) to meet ends of justice or prevent abuse of process — CANNOT override express statutory prohibition (Manohar Lal Chopra 1962) · Sec. 152 Clerical/Arithmetical Slip Rule.',
      detailedExplanation:
        'Sec. 151 does NOT confer new substantive jurisdiction; it saves pre-existing inherent judicial powers where CPC is silent.',
      statutory: cpcMeta('Secs. 151–153A CPC'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Section 151'
    }
  ]
};

export const CPC_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'cpc-topic-execution',
    title: 'Topic Map 1: Execution of Decrees (Secs. 36–74 & Order XXI)',
    level: 'chapter',
    shortExplanation: 'Modes (Sec. 51) · Arrest/Woman Immunity (56) · Exemptions (60) · Rateable Distribution (73) · Third-Party Obstruction (O.XXI R.97–103).',
    detailedExplanation: 'High-priority Civil Judge trial-court execution reference incorporating Rahul S. Shah (2021) 6-month disposal directions.',
    statutory: cpcMeta('Secs. 36–74 & Order XXI CPC'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'cpc-ex-modes',
        title: '1. Modes of Execution & Statutory Protections (Secs. 51, 55–60)',
        level: 'concept',
        shortExplanation: 'Delivery, Attachment & Sale, Arrest (NO woman arrest in money decree Sec. 56; subsistence allowance; max 3 months >₹5,000), Receiver · Sec. 60 exempts wearing apparel, tools of artisan, 1st ₹1,000 + 2/3rds of non-maintenance salary.',
        detailedExplanation: 'Executing court cannot go behind the decree except when decree is a nullity for inherent lack of jurisdiction (Kiran Singh).',
        statutory: cpcMeta('Secs. 47, 51, 55–60 CPC'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'cpc-ex-obstruction',
        title: '2. Resistance & Third-Party Claims (O.XXI R.58 & R.97–103)',
        level: 'concept',
        shortExplanation: 'Attachment claim (R.58) & Possession obstruction (R.97–101) are adjudicated like a full suit by the Executing Court — order has the force of a DECREE (R.103), barring any separate suit!',
        detailedExplanation: 'Prevents multiplicity of proceedings after decree; appeal lies as from a decree.',
        statutory: cpcMeta('Order XXI Rules 58, 97–103 CPC'),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      }
    ]
  },
  {
    id: 'cpc-topic-special',
    title: 'Topic Map 2: Special Suits & ADR (Sec. 80, Sec. 88/O.35, Sec. 89, O.32, O.33)',
    level: 'chapter',
    shortExplanation: 'Govt 2-Month Notice (80) · Interpleader (88) · ADR Reference (89) · Minors (O.32) · Indigent Persons (O.33).',
    detailedExplanation: 'Covers every special procedural prerequisite a Civil Judge checks at plaint scrutiny stage.',
    statutory: cpcMeta('Secs. 79–89 · Orders XXVII, XXXII, XXXIII & XXXV CPC'),
    examImportance: 'High',
    difficulty: 'Moderate',
    children: [
      {
        id: 'cpc-sp-80-89',
        title: '1. Sec. 80 Govt Notice & Sec. 89 ADR (Afcons Guidelines)',
        level: 'concept',
        shortExplanation: 'Sec. 80: Mandatory 2 months prior notice before suing Govt/Public Officer (urgent interim leave u/80(2)) · Sec. 89: Arbitration needs mutual consent; Mediation/Lok Adalat can be referred without consent.',
        detailedExplanation: 'Court fees refunded u/s 16 Court Fees Act upon Sec. 89 settlement.',
        statutory: cpcMeta('Secs. 80 & 89 CPC'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'cpc-sp-32-35',
        title: '2. Minors (O.32), Indigent (O.33) & Interpleader (Sec. 88 / O.35)',
        level: 'concept',
        shortExplanation: 'Minor sues via Next Friend & defends via Guardian ad Litem (compromise VOIDABLE without Court leave u/O.32 R.7!) · Indigent sues without court fee (O.33) · Interpleader: Tenant CANNOT file interpleader against landlord (O.35 R.5)!',
        detailedExplanation: 'O.35 R.5 bars agents from suing principals and tenants from suing landlords in interpleader.',
        statutory: cpcMeta('Sec. 88 · Orders XXXII, XXXIII & XXXV CPC'),
        examImportance: 'High',
        difficulty: 'Moderate'
      }
    ]
  }
];
