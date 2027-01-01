import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const BNSS_URL = 'https://www.indiacode.nic.in/handle/123456789/20099';
export const CRPC_URL = 'https://www.indiacode.nic.in/handle/123456789/1611';
export const CRPC_REVIEW_DATE = '2026-12-31';

const bnssMeta = (
  provision: string,
  lawVersion = 'BNSS 2023 (Current w.e.f. 01.07.2024) & CrPC 1973 (Historical)'
): StatutoryMeta => ({
  actName: 'Bharatiya Nagarik Suraksha Sanhita, 2023 / Code of Criminal Procedure, 1973',
  provision,
  lawVersion,
  sourceUrl: BNSS_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: CRPC_REVIEW_DATE
});

export const CRPC_BNSS_OVERVIEW_MAP: VisualMindNode = {
  id: 'proc-root',
  title: 'Criminal Procedure: CrPC 1973 (Historical) & BNSS 2023 (Current — 14-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–N Master Map: Courts → Police/Magistrate Powers → Arrest → FIR & Investigation → Cognizance → Complaints/Process → Charge → Bail → Trials → Evidence → Judgment/Sentencing → Appeals/Revision → Maintenance/Preventive → Compounding, Limitation & Sec. 531 Savings.',
  detailedExplanation:
    'BNSS 2023 (Act 46 of 2023; 531 Sections, 39 Chapters) replaced CrPC 1973 (484 Sections, 37 Chapters) w.e.f. 1 July 2024. Sec. 531(2)(a) BNSS preserves CrPC 1973 for any appeal, application, trial, inquiry or investigation pending immediately before 1 July 2024; fresh proceedings initiated on/after 1 July 2024 follow BNSS 2023.',
  statutory: bnssMeta('Secs. 1–531 BNSS 2023 (Sec. 531 Savings) / Secs. 1–484 CrPC 1973'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'proc-a-courts',
      title: 'A. Preliminary Provisions, Definitions & Criminal Courts (Secs. 1–29 BNSS / 1–35 CrPC)',
      level: 'chapter',
      shortExplanation:
        'Classes of Courts (Sec. 6: Sessions, JMFC, JMSC, Executive Magistrate — Metropolitan Magistrate & Asst. Sessions Judge OMITTED in BNSS!) · Sentencing Powers (22–23 BNSS) · Public Prosecutors & Directorate (18–20 BNSS).',
      detailedExplanation:
        'BNSS abolishes Metropolitan Areas/Magistrates and Assistant Sessions Judges. JMFC fine power increased from ₹10,000 to ₹50,000 + Community Service (Sec. 23(2)); JMSC fine raised to ₹10,000 + Community Service (Sec. 23(3)); CJM up to 7 yrs. Audio-video electronic means defined in Sec. 2(1)(a).',
      statutory: bnssMeta('Secs. 2, 6–29 BNSS / Secs. 2, 6–35 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Magistrate'
    },
    {
      id: 'proc-b-powers',
      title: 'B. Powers of Courts, Police & Preventive Action (Secs. 30–34, 63–110, 125–172 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Judicial Powers (Summons, Warrants, Search Warrants, Attachment of Proceeds of Crime Sec. 107) vs Executive Magistrate Powers (Peace/Good Behaviour 125–143, Unlawful Assembly 148, Public Nuisance 152, Urgent Orders 163) vs Police Powers (Cognizable Investigation 175, Preventive Arrest 170).',
      detailedExplanation:
        'Strict separation of powers: Judicial Magistrates try offences, issue warrants & remand; Executive Magistrates maintain public order & peace; Police investigate cognizable offences & execute lawful process. Sec. 105 BNSS mandates audio-video recording of search & seizure.',
      statutory: bnssMeta('Secs. 63–110, 125–172 BNSS / Secs. 61–105, 106–153 CrPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Search warrant'
    },
    {
      id: 'proc-c-arrest',
      title: 'C. Arrest & Rights of Arrested Persons (Secs. 35–62 BNSS / 41–60A CrPC)',
      level: 'chapter',
      shortExplanation:
        'Arrest without Warrant & Notice of Appearance (Sec. 35 = old 41+41A) · Arrest Memo (36) · Handcuffing statutory scope (43(3)) · Woman arrest ban sunset–sunrise (43(5)) · Grounds & Inform Relative (47–48) · Medical Exam (51–53) · 24-Hr Production (57–58).',
      detailedExplanation:
        'Sec. 35(3) codifies Arnesh Kumar notice for offences ≤7 yrs. NEW Sec. 35(7): no arrest without DSP permission for infirm or >60-yr person in offences <3 yrs. NEW Sec. 43(3) lists specific serious/habitual offences where handcuffing is permitted. Backed by Arts. 21 & 22.',
      statutory: bnssMeta('Secs. 35–62 BNSS / Secs. 41–60A CrPC · Arts. 21 & 22'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Arrest'
    },
    {
      id: 'proc-d-fir',
      title: 'D. FIR & Investigation Lifecycle (Secs. 173–196 BNSS / 154–176 CrPC)',
      level: 'chapter',
      shortExplanation:
        'Zero FIR & e-FIR (173(1), sign within 3d) · Preliminary Inquiry 3–<7 yrs within 14d with DSP nod (173(3)) · Non-Cognizable (174) · Mandatory Forensics ≥7 yrs (176(3)) · 161/164 Statements (180/183) · Remand & Default Bail (187) · Charge Sheet & 90d Victim Update (193).',
      detailedExplanation:
        'Sec. 187(2) BNSS allows 15 days police custody in whole or in parts during first 40 days (of 60) or 60 days (of 90); default bail (60/90 days) retained in Sec. 187(3). Sec. 193(9) caps further investigation during trial to 90 days (extendable by court).',
      statutory: bnssMeta('Secs. 173–196 BNSS / Secs. 154–176 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'FIR'
    },
    {
      id: 'proc-e-cognizance',
      title: 'E. Territorial Jurisdiction & Cognizance (Secs. 197–222 BNSS / 177–199 CrPC)',
      level: 'chapter',
      shortExplanation:
        'Ordinary Place of Inquiry/Trial (197) · Continuing/Multi-place Offences (198–202) · Offences Outside India (208) · Cognizance by Magistrate (210: Complaint/Police Report/Suo Motu) · Sessions Cognizance via Committal (213) · Public Servant Sanction 120d Deemed Grant (218).',
      detailedExplanation:
        'Cognizance = judicial application of mind to suspected offence (not offender). Under Sec. 218(1) BNSS (old 197 CrPC), Government must decide sanction within 120 days, failing which sanction is DEEMED granted.',
      statutory: bnssMeta('Secs. 197–222 BNSS / Secs. 177–199 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Cognizance'
    },
    {
      id: 'proc-f-complaints',
      title: 'F. Complaints, Summons, Warrants & Process (Secs. 223–233 & 63–93 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Complaint Exam (223 — NEW Proviso: Accused MUST be heard before cognizance!) · Inquiry/Postponement (225) · Dismissal (226) · Issue of Process (227) · Electronic Summons (64/70/71) · Proclamation & Attachment (84–86).',
      detailedExplanation:
        'Major BNSS shift: Proviso to Sec. 223(1) bars Magistrate from taking cognizance on a private complaint without giving the accused an opportunity of being heard. Electronic summons bearing court seal now valid u/s 64 & 71 BNSS.',
      statutory: bnssMeta('Secs. 223–233, 63–93 BNSS / Secs. 200–210, 61–90 CrPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Complaint'
    },
    {
      id: 'proc-g-charge',
      title: 'G. Charge, Discharge, Alteration & Joinder (Secs. 234–247, 250–251, 262–263 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Contents & Particulars (234–236) · Alteration before Judgment (239) · Separate Charges & Joinder Exceptions (241–246) · Discharge vs Acquittal · 60-Day Timelines for Discharge Application (250/262) & Framing of Charge (251/263).',
      detailedExplanation:
        'Discharge occurs BEFORE charge is framed when no sufficient ground exists (bar does NOT trigger Art. 20(2) double jeopardy). Acquittal occurs AFTER charge & trial (triggers Sec. 337 BNSS / 300 CrPC autrefois acquit). Error in charge invalidates trial only if failure of justice (Sec. 238/510 BNSS).',
      statutory: bnssMeta('Secs. 234–247, 250–251, 262–263 BNSS / Secs. 211–224, 227–228, 239–240 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Charge'
    },
    {
      id: 'proc-h-bail',
      title: 'H. Bail, Anticipatory Bail, Default Bail & Bonds (Secs. 478–496 & 187(3) BNSS)',
      level: 'chapter',
      shortExplanation:
        'Bailable as of Right (478) · Undertrial Max Detention 1/3rd First-Time / 1/2 General (479) · Non-Bailable Magistrate (480) · Anticipatory Bail (482) · HC/Sessions Bail & Cancellation (483) · Default Bail 60/90d (187(3)).',
      detailedExplanation:
        'BNSS Sec. 479 introduces landmark relief: first-time offenders detained for 1/3rd of maximum imprisonment (except death/life offences) must be released on bond; jail superintendent must apply to court. Sec. 482 BNSS retains Anticipatory Bail (omitting old 438(1A)/(1B) conditions).',
      statutory: bnssMeta('Secs. 478–496, 187(3) BNSS / Secs. 436–450, 167(2) CrPC'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Bail'
    },
    {
      id: 'proc-i-trials',
      title: 'I. Criminal Trials & Plea Bargaining (Secs. 248–300 & 356 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Sessions Trial (248–260) · Warrant on Police Report (261–266) · Warrant on Complaint (267–270) · Summons Trial (274–282) · Summary Trial up to 3 yrs (283–288) · Plea Bargaining within 30d (289–300) · NEW Trial in Absentia (356).',
      detailedExplanation:
        'Every criminal trial follows statutory sequence: Opening/Charge → Prosecution Evidence → Accused Exam (Sec. 351 BNSS / 313 CrPC) → Defence Evidence → Arguments → Judgment & Sentencing. NEW Sec. 356 BNSS permits trial in absentia of proclaimed offenders after 90 days with safeguards.',
      statutory: bnssMeta('Secs. 248–300, 351, 356 BNSS / Secs. 225–265L, 313 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Trial'
    },
    {
      id: 'proc-j-evidence',
      title: 'J. Evidence, Witness Examination & Electronic Proceedings (Secs. 307–336, 351, 358, 530 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Presence of Accused / Video-Conference Evidence (308/310) · Commissions (319) · Expert Reports (329) · Formal Proof by Affidavit (330/332) · Additional Accused (358 = old 319 CrPC) · Witness Protection Scheme (398) · All Electronic Trials (530).',
      detailedExplanation:
        'Sec. 308 BNSS permits evidence recording in presence of accused via audio-video electronic means. Sec. 398 BNSS mandates every State Government to prepare and notify a Witness Protection Scheme. Bridges directly to BSA 2023 (Secs. 57–63 electronic evidence, 140–168 witness exam).',
      statutory: bnssMeta('Secs. 307–336, 358, 398, 530 BNSS / Secs. 272–299, 319 CrPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Witness'
    },
    {
      id: 'proc-k-judgment',
      title: 'K. Judgment, Sentencing, Compensation & Execution (Secs. 392–412, 453–477 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Pronouncement within 45 Days & Online Upload 7d (392) · Acquittal/Conviction/Sentencing Hearing (258/393) · Victim Compensation (395–396) · Probation (401) · Death Confirmation by HC (407–412) · Set-off (468) · Mercy Petition Timeline (472).',
      detailedExplanation:
        'Sec. 392(1) BNSS mandates judgment within 45 days after termination of trial. Separate pre-sentence hearing mandatory in Sessions convictions (Sec. 258(2) BNSS / 235(2) CrPC). Death sentence by Sessions Court cannot be executed unless confirmed by High Court (Sec. 407 BNSS / 366 CrPC).',
      statutory: bnssMeta('Secs. 392–412, 453–477 BNSS / Secs. 353–371, 413–435 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Judgment'
    },
    {
      id: 'proc-l-appeals',
      title: 'L. Appeals, Reference, Revision & Inherent Powers (Secs. 413–446 & 528 BNSS)',
      level: 'chapter',
      shortExplanation:
        'No Appeal Unless Provided (413 + Victim Appeal Proviso) · Conviction (415) · State Enhancement (418) · Acquittal (419) · Petty Cases Bar (417) · Suspension of Sentence (430) · Reference to HC (436) · Revision (438–442) · Inherent Power HC (528 = old 482 CrPC).',
      detailedExplanation:
        'Appeal is a statutory continuation of trial on facts & law; Revision tests legality, correctness or propriety (barred against interlocutory orders u/s 438(2) BNSS / 397(2) CrPC and cannot convert acquittal into conviction u/s 442(3)); Sec. 528 BNSS preserves HC inherent power to prevent abuse of process.',
      statutory: bnssMeta('Secs. 413–446, 528 BNSS / Secs. 372–405, 482 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Appeal'
    },
    {
      id: 'proc-m-maintenance',
      title: 'M. Maintenance & Preventive Proceedings (Secs. 144–147 & 125–172 BNSS)',
      level: 'chapter',
      shortExplanation:
        'Maintenance of Wife, Children & Parents (144 = old 125 CrPC, secular & summary!) · Alteration (146) · Enforcement (147) · Peace/Good Behaviour Bonds (125–143) · Public Nuisance (152) · Urgent Orders (163 = old 144 CrPC) · Land/Water Disputes (164 = old 145 CrPC).',
      detailedExplanation:
        'Sec. 144 BNSS (old 125 CrPC) is a secular, religion-neutral social-justice remedy to prevent vagrancy (Shah Bano; Danial Latifi; Rajnesh v. Neha affidavit of assets). Order u/s 163 BNSS (old 144 CrPC) max 2 months (State extendable up to 6 months).',
      statutory: bnssMeta('Secs. 144–147, 125–172 BNSS / Secs. 125–128, 106–153 CrPC'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Maintenance'
    },
    {
      id: 'proc-n-other',
      title: 'N. Compounding, Withdrawal, Limitation, Irregularities & Sec. 531 Savings',
      level: 'chapter',
      shortExplanation:
        'Compounding (359 = old 320 CrPC) · Withdrawal with Victim Hearing (360 = old 321) · Pardon to Accomplice (343) · Transfer (446–452) · Irregularities Curable vs Vitiating (506–507) · Limitation for Cognizance 6m/1y/3y (514 = old 468) · Repeal & Savings (531).',
      detailedExplanation:
        'NEW Proviso to Sec. 360 BNSS: Court shall NOT allow withdrawal from prosecution without giving victim an opportunity of being heard! Sec. 514 BNSS computes limitation from date of FIR/complaint filing (codifying Sarah Mathew 2014).',
      statutory: bnssMeta('Secs. 343, 359–360, 446–452, 506–519, 531 BNSS / Secs. 306, 320–321, 460–473 CrPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Compounding'
    }
  ]
};

export const CRPC_BNSS_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'proc-topic-transition',
    title: 'Topic Map 1: CrPC 1973 vs BNSS 2023 Temporal Applicability (Sec. 531 BNSS)',
    level: 'chapter',
    shortExplanation:
      'Cutoff Date: 1 July 2024 · Why Date of Offence ALONE Does Not Decide Procedure · Pending vs Fresh Proceedings Matrix.',
    detailedExplanation:
      'Unlike substantive penal law (IPC vs BNS, governed strictly by date of offence under Art. 20(1)), procedural law under Sec. 531(2)(a) BNSS depends on whether the appeal, application, trial, inquiry or investigation was PENDING immediately before 1 July 2024.',
    statutory: bnssMeta('Sec. 531 BNSS 2023 · Sec. 358 BNS · Sec. 170 BSA · Art. 20(1)'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'proc-tr-1',
        title: 'Scenario 1: FIR Registered BEFORE 01.07.2024 (Pending Investigation / Trial)',
        level: 'concept',
        shortExplanation: 'Substantive = IPC 1860 · Procedure = CrPC 1973 (Saved u/s 531(2)(a) BNSS) · Evidence = IEA 1872.',
        detailedExplanation:
          'Because investigation/trial was already pending on 30 June 2024, Sec. 531(2)(a) directs continuation under CrPC 1973 as if BNSS had not come into force.',
        statutory: bnssMeta('Sec. 531(2)(a) BNSS 2023'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'proc-tr-2',
        title: 'Scenario 2: Offence BEFORE 01.07.2024, but FIR / Complaint Filed ON/AFTER 01.07.2024',
        level: 'concept',
        shortExplanation: 'Substantive Charges = IPC 1860 (Art. 20(1)!) · Investigation & Trial Procedure = BNSS 2023!',
        detailedExplanation:
          'TRAP! Substantive offence & punishment MUST be under IPC 1860 (Art. 20(1) bars retroactive criminal law), but since NO proceeding was pending before 1 July 2024, the new FIR/investigation/trial proceeds under BNSS 2023.',
        statutory: bnssMeta('Sec. 531 BNSS + Art. 20(1) Constitution'),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      },
      {
        id: 'proc-tr-3',
        title: 'Scenario 3: Offence & FIR BOTH ON/AFTER 01.07.2024',
        level: 'concept',
        shortExplanation: 'Substantive = BNS 2023 · Procedure = BNSS 2023 · Evidence = BSA 2023.',
        detailedExplanation:
          'Complete new criminal code triad applies: BNS charges, BNSS timelines/forensics/e-trials, BSA electronic evidence.',
        statutory: bnssMeta('BNS 2023 + BNSS 2023 + BSA 2023 (w.e.f. 01.07.2024)'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'proc-tr-4',
        title: 'Scenario 4: Appeal / Revision Filed AFTER 01.07.2024 Against Pre-01.07.2024 Trial',
        level: 'concept',
        shortExplanation: 'Judicial Divergence Watch — Check Controlling High Court / SC View on Fresh Appeals.',
        detailedExplanation:
          'High Courts (e.g., P&H, Kerala, Rajasthan) have differed on whether an appeal filed after 01.07.2024 from a CrPC trial is a fresh proceeding (BNSS) or continuation of vested right of appeal (CrPC). Always verify latest SC/Madras HC ruling.',
        statutory: bnssMeta('Sec. 531(2)(a) BNSS — Judicial Interpretation Check', 'BNSS 2023 (Current)'),
        examImportance: 'High',
        difficulty: 'Difficult'
      }
    ]
  },
  {
    id: 'proc-topic-trials',
    title: 'Topic Map 2: Criminal Trial Procedures & Court Sentencing Matrix',
    level: 'chapter',
    shortExplanation: 'Sessions (248–260) · Warrant Police (261–266) · Warrant Complaint (267–270) · Summons (274–282) · Summary (283–288) · Plea Bargaining (289–300) · Absentia (356).',
    detailedExplanation:
      'Selecting the exact trial chapter is a core Civil Judge (Junior Division) / Judicial Magistrate skill. Misapplying summons procedure to a warrant case is a material irregularity affecting fair trial.',
    statutory: bnssMeta('Secs. 22–23, 248–300, 356 BNSS / Secs. 28–29, 225–265L CrPC'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      {
        id: 'proc-tr-sessions',
        title: '1. Sessions Trial (Secs. 248–260 BNSS / 225–237 CrPC)',
        level: 'concept',
        shortExplanation: 'PP Opens (249) → Discharge 60d (250) → Charge 60d (251) → Plea (252) → Pros Evidence (254) → No-Evidence Acquittal (255) → Defence (256) → Arguments (257) → Judgment + Sentence Hearing (258).',
        detailedExplanation: 'Triable exclusively by Court of Session after committal u/s 232 BNSS (209 CrPC). Death sentence requires High Court confirmation u/s 407 BNSS.',
        statutory: bnssMeta('Secs. 248–260 BNSS / Secs. 225–237 CrPC'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'proc-tr-warrant-pol',
        title: '2. Warrant Trial on Police Report (Secs. 261–266 BNSS / 238–243 CrPC)',
        level: 'concept',
        shortExplanation: 'Offences >2 yrs · Supply Docs 14d (230/261) → Discharge 60d (262) → Charge 60d (263) → Pros Evidence (265) → Defence (266) → Judgment (271).',
        detailedExplanation: 'Documents u/s 230 BNSS (207 CrPC) must be supplied within 14 days of appearance. Discharge considered on police report & hearing both sides.',
        statutory: bnssMeta('Secs. 261–266 BNSS / Secs. 238–243 CrPC'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'proc-tr-warrant-comp',
        title: '3. Warrant Trial on Private Complaint (Secs. 267–270 BNSS / 244–247 CrPC)',
        level: 'concept',
        shortExplanation: 'Pre-Charge Evidence (267) → Discharge (268) → Charge (269) → Recall Witnesses for Cross-Exam → Defence (270).',
        detailedExplanation: 'Key difference from police report: Prosecution MUST lead pre-charge evidence u/s 267 BEFORE framing of charge.',
        statutory: bnssMeta('Secs. 267–270 BNSS / Secs. 244–247 CrPC'),
        examImportance: 'High',
        difficulty: 'Moderate'
      },
      {
        id: 'proc-tr-summons-summary',
        title: '4. Summons (274–282), Summary (283–288) & Plea Bargaining (289–300)',
        level: 'concept',
        shortExplanation: 'Summons (≤2 yrs): NO formal charge, only Substance of Accusation (274) · Summary: max 3 months sentence, expanded to ≤3 yr offences (283) · Plea Bargaining: ≤7 yr offences (not socio-economic/women/children), apply within 30d (290).',
        detailedExplanation: 'In Summons cases, Magistrate may stop proceedings u/s 281 BNSS (258 CrPC) in non-complaint cases, or convert Summons to Warrant trial u/s 282 BNSS (259 CrPC) for offences >6 months.',
        statutory: bnssMeta('Secs. 274–300 BNSS / Secs. 251–265L CrPC'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      }
    ]
  }
];
