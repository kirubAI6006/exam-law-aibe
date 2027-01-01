import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { BNSS_URL } from './crpcBnssMindMaps';

export const CRPC_BNSS_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'proc-fc-lifecycle',
    title: '1. Complete Criminal Justice Lifecycle (Offence → Execution)',
    subtitle: 'End-to-end BNSS 2023 / CrPC 1973 map with alternative branches (Complaint, Closure, Discharge, Plea Bargaining)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'lc-1',
        shape: 'terminator',
        title: 'Offence Reported: Police (FIR) or Magistrate (Complaint)?',
        statutoryRef: 'Secs. 173, 174, 223 BNSS / Secs. 154, 155, 200 CrPC',
        description: 'Cognizable offence → Police register FIR/Zero FIR/e-FIR u/s 173. Private complaint → Magistrate examines complainant & hears accused u/s 223(1) Proviso.',
        branches: [
          { label: 'POLICE ROUTE (FIR)', targetStepId: 'lc-2', tone: 'positive' },
          { label: 'PRIVATE COMPLAINT ROUTE', targetStepId: 'lc-4', tone: 'neutral' }
        ]
      },
      {
        id: 'lc-2',
        shape: 'process',
        title: 'Investigation, Forensics, Arrest/Bail & Remand',
        statutoryRef: 'Secs. 35, 105, 175–192 BNSS / Secs. 41, 156–172 CrPC',
        description: 'Police visit spot (mandatory forensics ≥7 yrs u/s 176(3)), record 180/183 statements, audio-video search/seizure (105), produce arrested accused within 24 hrs (58), remand/default bail (187: 60/90 days).',
        timeLimit: '24h production · 60/90d default bail · 90d victim update (193)',
        nextStepId: 'lc-3'
      },
      {
        id: 'lc-3',
        shape: 'decision',
        title: 'Police Final Report (Sec. 193 BNSS / 173 CrPC)',
        statutoryRef: 'Sec. 193 BNSS / Sec. 173 CrPC',
        description: 'Charge Sheet (sufficient evidence) OR Closure/Final Report (insufficient evidence). Magistrate can accept, order further investigation u/s 175(3)/193(9), or take cognizance disagreeing with closure.',
        branches: [
          { label: 'CHARGE SHEET → COGNIZANCE', targetStepId: 'lc-4', tone: 'positive' },
          { label: 'CLOSURE ACCEPTED (NOTICE TO INFORMANT)', targetStepId: 'lc-end-close', tone: 'neutral' }
        ]
      },
      {
        id: 'lc-4',
        shape: 'process',
        title: 'Cognizance, Process (Summons/Warrant) & Committal',
        statutoryRef: 'Secs. 210, 223–232 BNSS / Secs. 190, 200–209 CrPC',
        description: 'Magistrate takes cognizance u/s 210, supplies copies within 14d (230), issues summons/warrant (227), and commits Sessions-triable cases u/s 232 (within 90d).',
        timeLimit: 'Supply docs 14d · Committal 90d (extendable to 180d)',
        nextStepId: 'lc-5'
      },
      {
        id: 'lc-5',
        shape: 'decision',
        title: 'Charge Hearing: Discharge, Plea Bargaining, Compounding or Frame Charge?',
        statutoryRef: 'Secs. 250–251, 262–263, 289, 359 BNSS',
        description: 'Discharge if no ground (60d application window); Compoundable offence u/s 359 or Plea Bargaining u/s 289 (within 30d of charge); else frame Charge within 60d.',
        branches: [
          { label: 'CHARGE FRAMED → TRIAL', targetStepId: 'lc-6', tone: 'positive' },
          { label: 'DISCHARGED / COMPOUNDED', targetStepId: 'lc-end-close', tone: 'neutral' }
        ]
      },
      {
        id: 'lc-6',
        shape: 'process',
        title: 'Trial: Pros Evidence → Sec. 351 (313) Exam → Defence → Arguments',
        statutoryRef: 'Secs. 248–288, 351, 356, 358 BNSS',
        description: 'Prosecution witnesses (cross-exam), accused personal examination u/s 351 BNSS (313 CrPC), defence evidence, final arguments (or Trial in Absentia u/s 356 for proclaimed offender).',
        nextStepId: 'lc-7'
      },
      {
        id: 'lc-7',
        shape: 'outcome',
        title: 'Judgment (45d), Sentencing, Victim Compensation, Appeal/Revision & Execution',
        statutoryRef: 'Secs. 392–446, 453–477 BNSS / Secs. 353–435 CrPC',
        description: 'Pronounce judgment within 45 days & upload within 7 days (392). Conviction → pre-sentence hearing, victim compensation (395–396), set-off (468), death confirmation by HC (407), appeal (413–419) or revision (438).',
        remedyOrAppeal: 'Appeal (Conviction 415 / Victim 413 Proviso / Acquittal 419) · Revision (438) · Inherent Power (528)'
      },
      {
        id: 'lc-end-close',
        shape: 'terminator',
        title: 'Proceeding Terminated (Closure / Discharge / Compounded)',
        statutoryRef: 'Secs. 193, 250, 262, 359 BNSS',
        description: 'Discharge does NOT bar fresh prosecution on new material (Sec. 337 Expl.); lawful Compounding u/s 359 has the effect of Acquittal.'
      }
    ]
  },
  {
    id: 'proc-fc-fir',
    title: '2. FIR, Zero FIR, e-FIR & Preliminary Inquiry',
    subtitle: 'Sec. 173–175 BNSS (Old Sec. 154–156 CrPC) & Lalita Kumari (2014)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'fir-1',
        shape: 'terminator',
        title: 'Information Received at Police Station (Oral / Written / Electronic)',
        statutoryRef: 'Sec. 173(1) BNSS / Sec. 154(1) CrPC',
        description: 'Irrespective of territorial jurisdiction (Zero FIR mandatory). If electronic (e-FIR), informant must sign within 3 days for formal record.',
        timeLimit: 'e-FIR signature within 3 days',
        nextStepId: 'fir-2'
      },
      {
        id: 'fir-2',
        shape: 'decision',
        title: 'Does Information Disclose a COGNIZABLE Offence?',
        statutoryRef: 'Sec. 2(1)(g) & 173 vs 174 BNSS',
        description: 'Check First Schedule BNSS / Special Act.',
        branches: [
          { label: 'YES — COGNIZABLE', targetStepId: 'fir-3', tone: 'positive' },
          { label: 'NO — NON-COGNIZABLE', targetStepId: 'fir-nc', tone: 'negative' }
        ]
      },
      {
        id: 'fir-3',
        shape: 'decision',
        title: 'Punishable 3 to <7 Years? (Preliminary Inquiry Window)',
        statutoryRef: 'Sec. 173(3) BNSS (NEW) & Lalita Kumari',
        description: 'For cognizable offences punishable 3 yrs to <7 yrs, SHO may (with PRIOR DSP permission) conduct preliminary inquiry within 14 days to check prima facie case.',
        timeLimit: '14 days max with DSP permission',
        branches: [
          { label: 'OFFENCE ≥7 YRS OR PRIMA FACIE MADE OUT', targetStepId: 'fir-reg', tone: 'positive' },
          { label: 'NO PRIMA FACIE / SHO REFUSES', targetStepId: 'fir-refuse', tone: 'negative' }
        ]
      },
      {
        id: 'fir-reg',
        shape: 'outcome',
        title: 'Register FIR Immediately & Free Copy to Informant/Victim',
        statutoryRef: 'Sec. 173(1)–(2) & 176(3) BNSS',
        description: 'Read over, sign, give free copy forthwith. Woman officer records sexual/women-offence FIRs. Mandatory forensic team if punishable ≥7 yrs (176(3)).'
      },
      {
        id: 'fir-refuse',
        shape: 'process',
        title: 'Remedy Against Refusal: SP (173(4)) → Magistrate (175(3))',
        statutoryRef: 'Secs. 173(4) & 175(3) BNSS / Secs. 154(3) & 156(3) CrPC',
        description: 'Send substance in writing to SP u/s 173(4); if still unregistered, apply to Magistrate u/s 175(3) supported by affidavit (Priyanka Srivastava 2015 codified!).'
      },
      {
        id: 'fir-nc',
        shape: 'outcome',
        title: 'Non-Cognizable Report (NCR) — No Investigation Without Magistrate Order',
        statutoryRef: 'Sec. 174 BNSS / Sec. 155 CrPC',
        description: 'Enter in daily diary, refer informant to Magistrate, forward diary fortnightly. Police CANNOT investigate or arrest without Magistrate order u/s 174(2).'
      }
    ]
  },
  {
    id: 'proc-fc-arrest',
    title: '3. Arrest Without Warrant & Constitutional Safeguards',
    subtitle: 'Secs. 35, 36, 43, 47–58 BNSS (Old 41, 41A, 46, 50–57 CrPC) · Arts. 21 & 22',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'ar-1',
        shape: 'decision',
        title: 'Is Offence Cognizable & Punishable ≤7 Years or >7 Years?',
        statutoryRef: 'Sec. 35(1)(b) & (ba) BNSS / Sec. 41 CrPC',
        description: 'Arnesh Kumar (2014) + Satender Kumar Antil (2022) strict necessity check.',
        branches: [
          { label: '≤7 YEARS (NECESSITY CHECKLIST MANDATORY)', targetStepId: 'ar-2', tone: 'neutral' },
          { label: '>7 YEARS (CREDIBLE INFORMATION)', targetStepId: 'ar-3', tone: 'positive' }
        ]
      },
      {
        id: 'ar-2',
        shape: 'decision',
        title: 'Are Sec. 35(1)(b)(ii) Necessity Grounds Met? (Or Infirm/>60 yrs <3 yrs?)',
        statutoryRef: 'Sec. 35(1)(b)(ii), 35(3) & 35(7) BNSS',
        description: 'Check: prevent further offence, proper investigation, prevent evidence tampering, prevent witness threat, ensure court presence. If infirm or >60 yrs & offence <3 yrs → DSP prior permission mandatory (35(7)).',
        branches: [
          { label: 'NO — ISSUE NOTICE OF APPEARANCE (35(3))', targetStepId: 'ar-notice', tone: 'positive' },
          { label: 'YES — RECORD WRITTEN REASONS & ARREST', targetStepId: 'ar-3', tone: 'negative' }
        ]
      },
      {
        id: 'ar-notice',
        shape: 'outcome',
        title: 'Serve Sec. 35(3) Notice (Old 41A CrPC) — Do NOT Arrest if Complies',
        statutoryRef: 'Sec. 35(3)–(6) BNSS',
        description: 'If person complies with notice, police SHALL NOT arrest unless written reasons recorded. Non-compliance with 35(3) entitles accused to bail (Satender Kumar Antil).'
      },
      {
        id: 'ar-3',
        shape: 'process',
        title: 'Execute Mandatory Arrest Safeguards (D.K. Basu + Arts. 21 & 22)',
        statutoryRef: 'Secs. 36, 38, 43(3)&(5), 47, 48, 53, 58 BNSS · Art. 22',
        description: 'Officer visible ID + Arrest Memo attested by family/respectable witness (36) · Inform grounds & bail right (47) · Inform nominated friend/relative (48) · No sunset-sunrise arrest of woman without JMFC nod (43(5)) · Handcuffing ONLY for 43(3) listed offences · Medical exam (53) · Produce before Magistrate within 24 HOURS (58 + Art. 22(2)).',
        timeLimit: 'Strict 24 hours (excluding journey time)'
      }
    ]
  },
  {
    id: 'proc-fc-bail',
    title: '4. Comprehensive Bail Decision Flowchart',
    subtitle: 'Bailable (478), Regular Non-Bailable (480/483), Anticipatory (482), Default (187(3)) & Undertrial 1/3rd (479)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'bl-1',
        shape: 'decision',
        title: 'Identify Bail Category: Anticipatory, Default, Bailable or Non-Bailable?',
        statutoryRef: 'Secs. 187(3), 478, 479, 480, 482, 483 BNSS',
        description: 'Route application to correct statutory standard.',
        branches: [
          { label: 'BAILABLE OFFENCE (478)', targetStepId: 'bl-bailable', tone: 'positive' },
          { label: 'DEFAULT BAIL 60/90d (187(3))', targetStepId: 'bl-default', tone: 'positive' },
          { label: 'ANTICIPATORY BAIL (482)', targetStepId: 'bl-ab', tone: 'neutral' },
          { label: 'NON-BAILABLE REGULAR (480/483)', targetStepId: 'bl-nb', tone: 'negative' }
        ]
      },
      {
        id: 'bl-bailable',
        shape: 'outcome',
        title: 'Mandatory Bail as of Right (Sec. 478 BNSS / 436 CrPC)',
        statutoryRef: 'Sec. 478 BNSS',
        description: 'Police or Court MUST release on bail; indigent accused unable to furnish surety within 1 week MUST be discharged on personal bond without sureties.'
      },
      {
        id: 'bl-default',
        shape: 'outcome',
        title: 'Indefeasible Statutory / Default Bail (60 / 90 Days)',
        statutoryRef: 'Sec. 187(3) BNSS / Sec. 167(2) CrPC · Rakesh Kumar Paul',
        description: 'Charge sheet not filed within 90d (Death/Life/min ≥10 yrs) or 60d (all other offences, incl. "up to 10 yrs") + accused applies before filing → Court MUST grant bail irrespective of merits.'
      },
      {
        id: 'bl-ab',
        shape: 'outcome',
        title: 'Anticipatory Bail — Sessions Court or High Court (Sec. 482 BNSS)',
        statutoryRef: 'Sec. 482 BNSS · Gurbaksh Sibbia · Sushila Aggarwal',
        description: 'Apprehension of arrest in non-bailable offence (FIR not mandatory). Normally continues till end of trial. Check special-Act bars (e.g., Sec. 18 SC/ST Act, Sec. 482(4) BNSS rape of child <16).'
      },
      {
        id: 'bl-nb',
        shape: 'outcome',
        title: 'Non-Bailable Triple Test + Statutory Exceptions (479 / 480 / 483)',
        statutoryRef: 'Secs. 479, 480, 483 BNSS · Satender Kumar Antil',
        description: 'Assess: (1) Flight risk, (2) Evidence tampering, (3) Witness intimidation + gravity of offence & special-Act twin conditions (NDPS 37 / PMLA 45 / UAPA 43D(5)). Proviso to 480(1) favours child <18, woman, sick/infirm; Sec. 479 releases first-time undertrial after 1/3rd max term.'
      }
    ]
  },
  {
    id: 'proc-fc-cognizance',
    title: '5. Cognizance, Private Complaint Hearing & Jurisdiction',
    subtitle: 'Secs. 197–226 BNSS (Old Secs. 177–203 CrPC) — Highlighting NEW Sec. 223(1) Proviso',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'cg-1',
        shape: 'decision',
        title: 'Check Territorial Jurisdiction (197–209), Limitation (514) & Sanction (218)',
        statutoryRef: 'Secs. 197, 218, 514 BNSS',
        description: 'Ordinary place = local jurisdiction where offence committed (197). Public servant sanction u/s 218 deemed granted if Government fails to decide within 120 days.',
        timeLimit: '120 days deemed sanction (Sec. 218)',
        branches: [
          { label: 'NO BAR / SANCTION OK', targetStepId: 'cg-2', tone: 'positive' },
          { label: 'BARRED / NO SANCTION', targetStepId: 'cg-bar', tone: 'negative' }
        ]
      },
      {
        id: 'cg-2',
        shape: 'decision',
        title: 'Source of Cognizance: Police Report (210(1)(b)) or Private Complaint (210(1)(a))?',
        statutoryRef: 'Secs. 210 & 223 BNSS',
        description: 'Major BNSS divergence between police report and private complaint!',
        branches: [
          { label: 'POLICE REPORT → COGNIZANCE DIRECTLY', targetStepId: 'cg-proc', tone: 'positive' },
          { label: 'PRIVATE COMPLAINT → EXAMINE + HEAR ACCUSED (223 PROVISO!)', targetStepId: 'cg-comp', tone: 'neutral' }
        ]
      },
      {
        id: 'cg-comp',
        shape: 'process',
        title: 'NEW Sec. 223(1) Proviso: Mandatory Pre-Cognizance Hearing to Accused',
        statutoryRef: 'Sec. 223(1) Proviso, 225, 226 BNSS',
        description: 'Examine complainant & witnesses on oath → Issue notice & hear ACCUSED before taking cognizance → Postpone process for inquiry u/s 225 if accused resides outside jurisdiction → Dismiss u/s 226 if no ground OR issue process u/s 227.',
        nextStepId: 'cg-proc'
      },
      {
        id: 'cg-proc',
        shape: 'outcome',
        title: 'Issue Process (227) → Supply Copies (230) → Commit if Sessions Case (232)',
        statutoryRef: 'Secs. 227, 230, 232 BNSS',
        description: 'Sessions Court takes cognizance ONLY upon committal u/s 213 BNSS (193 CrPC) unless special statute expressly empowers direct cognizance.'
      },
      {
        id: 'cg-bar',
        shape: 'terminator',
        title: 'Return / Refuse Cognizance (Unless Condoned u/s 519 BNSS)',
        statutoryRef: 'Secs. 218, 514, 519 BNSS',
        description: 'Proceedings without mandatory sanction or beyond limitation (without Sec. 519 condonation) are vitiated.'
      }
    ]
  },
  {
    id: 'proc-fc-trial',
    title: '6. Charge vs Discharge & Trial Procedure Selector',
    subtitle: 'Sessions (248) · Warrant Police (261) · Warrant Complaint (267) · Summons (274) · Summary (283) · Absentia (356)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'tr-1',
        shape: 'decision',
        title: 'What is the Maximum Punishment & Mode of Institution?',
        statutoryRef: 'Secs. 2(1)(w), 2(1)(z), 248–288 BNSS',
        description: 'Warrant case = Death / Life / >2 yrs. Summons case = ≤2 yrs.',
        branches: [
          { label: 'EXCLUSIVELY SESSIONS TRIABLE', targetStepId: 'tr-sess', tone: 'negative' },
          { label: 'WARRANT (>2 YRS) — POLICE OR COMPLAINT', targetStepId: 'tr-warr', tone: 'neutral' },
          { label: 'SUMMONS (≤2 YRS) / SUMMARY (≤3 YRS SPECIFIED)', targetStepId: 'tr-summ', tone: 'positive' }
        ]
      },
      {
        id: 'tr-sess',
        shape: 'process',
        title: 'Sessions Trial (248–260) — Discharge 60d (250) → Charge 60d (251)',
        statutoryRef: 'Secs. 248–260 BNSS',
        description: 'PP opens case → Judge hears discharge (grave suspicion test — Amit Kapoor) → Frame charge in 60d → Record plea → Pros evidence → No-evidence acquittal (255) → Sec. 351 exam → Defence → Judgment & sentence hearing (258).'
      },
      {
        id: 'tr-warr',
        shape: 'process',
        title: 'Warrant Trial: Police Report (261–266) vs Complaint (267–270)',
        statutoryRef: 'Secs. 261–270 BNSS',
        description: 'Police Report: Discharge (262) / Charge (263) directly on record within 60d. Complaint Case: Mandatory pre-charge evidence (267) BEFORE discharge (268) / charge (269). Plea bargaining available within 30d of charge (290).'
      },
      {
        id: 'tr-summ',
        shape: 'outcome',
        title: 'Summons Trial (274–282) / Summary Trial (283–288)',
        statutoryRef: 'Secs. 274–288 BNSS',
        description: 'NO formal charge framed — state substance of accusation (274). Summary trial max sentence = 3 months (285). For absconding proclaimed offender, check NEW Sec. 356 Trial in Absentia after 90d.'
      }
    ]
  },
  {
    id: 'proc-fc-judgment',
    title: '7. Judgment, Pre-Sentence Hearing, Compensation & Execution',
    subtitle: 'Secs. 258, 392–412, 468, 472 BNSS (Old 235, 353–371, 428 CrPC)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'jg-1',
        shape: 'process',
        title: 'Pronounce Reasoned Judgment Within 45 Days of Trial Termination',
        statutoryRef: 'Sec. 392(1) & (4) BNSS / Sec. 353 CrPC',
        description: 'Must contain points for determination, decision & reasons (393). Upload copy online within 7 days of pronouncement (392(4)).',
        timeLimit: '45 days pronouncement · 7 days online upload',
        nextStepId: 'jg-2'
      },
      {
        id: 'jg-2',
        shape: 'decision',
        title: 'Verdict: Acquittal or Conviction?',
        statutoryRef: 'Secs. 258, 393, 395–407 BNSS',
        description: 'Acquittal releases accused forthwith (bond u/s 481 for appeal appearance); Conviction triggers sentencing stage.',
        branches: [
          { label: 'CONVICTION → SENTENCE HEARING', targetStepId: 'jg-conv', tone: 'negative' },
          { label: 'ACQUITTAL → RELEASE / APPEAL', targetStepId: 'jg-acq', tone: 'positive' }
        ]
      },
      {
        id: 'jg-conv',
        shape: 'outcome',
        title: 'Sentencing, Probation (401), Compensation (395–396), Set-off (468) & Death Confirmation (407)',
        statutoryRef: 'Secs. 258(2), 395–396, 401, 407, 468, 472 BNSS',
        description: 'Hear accused on sentence; consider Probation (401) or Community Service (BNS 4(f)); award Victim Compensation (395–396); grant undertrial set-off (468); submit Death Sentence to High Court for confirmation (407).'
      },
      {
        id: 'jg-acq',
        shape: 'terminator',
        title: 'Acquittal Recorded — Autrefois Acquit (Sec. 337 BNSS) & Appeal Rights',
        statutoryRef: 'Secs. 337, 413 Proviso, 419 BNSS',
        description: 'Victim may appeal acquittal u/s 413 Proviso; State appeals u/s 419.'
      }
    ]
  },
  {
    id: 'proc-fc-appeal',
    title: '8. Appeal vs Revision vs Reference vs Inherent Power (Sec. 528)',
    subtitle: 'Choosing the Exact Post-Order Remedy (Secs. 413–446 & 528 BNSS / 372–405 & 482 CrPC)',
    verificationStatus: 'Verified',
    sourceUrl: BNSS_URL,
    steps: [
      {
        id: 'ap-1',
        shape: 'decision',
        title: 'Does BNSS / Special Act Expressly Provide an APPEAL?',
        statutoryRef: 'Secs. 413–419 BNSS / Secs. 372–378 CrPC',
        description: 'Sec. 413: No appeal lies unless expressly provided by law (including Victim appeal against acquittal/lesser offence/inadequate compensation).',
        branches: [
          { label: 'YES — FILE APPEAL (NOT REVISION!)', targetStepId: 'ap-yes', tone: 'positive' },
          { label: 'NO EXPRESS APPEAL', targetStepId: 'ap-2', tone: 'neutral' }
        ]
      },
      {
        id: 'ap-yes',
        shape: 'outcome',
        title: 'Statutory Appeal + Suspension of Sentence & Bail (Sec. 430 BNSS)',
        statutoryRef: 'Secs. 413–435 BNSS',
        description: 'Appellate court re-appreciates both facts & law. Note petty-case bar (417) and plead-guilty bar except legality/extent of sentence (416). Revision barred where appeal lies (442(4)).'
      },
      {
        id: 'ap-2',
        shape: 'decision',
        title: 'Is the Impugned Order Purely INTERLOCUTORY?',
        statutoryRef: 'Sec. 438(2) BNSS / Sec. 397(2) CrPC · Madhu Limaye',
        description: 'Revision u/s 438 is BARRED against purely interlocutory orders (e.g., adjournment), but maintainable against intermediate orders affecting substantial rights (e.g., framing of charge).',
        branches: [
          { label: 'NO (FINAL / INTERMEDIATE) → REVISION (438)', targetStepId: 'ap-rev', tone: 'positive' },
          { label: 'YES / PATENT ABUSE → HC INHERENT POWER (528)', targetStepId: 'ap-inh', tone: 'neutral' }
        ]
      },
      {
        id: 'ap-rev',
        shape: 'outcome',
        title: 'Revisional Jurisdiction — Sessions Court or High Court (Secs. 438–442)',
        statutoryRef: 'Secs. 438–442 BNSS · Amit Kapoor',
        description: 'Checks legality, correctness or propriety. Strict bars: (1) Cannot convert Acquittal into Conviction (442(3)); (2) No second revision by same party (438(3)).'
      },
      {
        id: 'ap-inh',
        shape: 'outcome',
        title: 'High Court Inherent Power (Sec. 528 BNSS / 482 CrPC) or Reference (436)',
        statutoryRef: 'Secs. 436 & 528 BNSS · Bhajan Lal · Gian Singh',
        description: 'ONLY High Court possesses Sec. 528 inherent power (NOT Sessions/Magistrate) to prevent abuse of process or secure ends of justice (e.g., quashing FIR/compromise in non-heinous disputes). Subordinate court refers Act validity question to HC u/s 436.'
      }
    ]
  }
];

export const CRPC_BNSS_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'proc-dt-1',
    title: 'Judge Scenario 1: Police Refuse FIR & Informant Moves Magistrate u/s 175(3) BNSS',
    materialFacts:
      'Informant alleges cognizable cheating/forgery against local official; SHO refuses to register FIR. Informant files application before JMFC u/s 175(3) BNSS without first writing to SP and without a sworn affidavit.',
    legalIssue: 'Can JMFC straightaway direct police to register FIR and investigate u/s 175(3) BNSS?',
    applicableProvision: 'Secs. 173(4), 175(3) & 175(4) BNSS 2023 (Old Secs. 154(3) & 156(3) CrPC)',
    statutorySourceUrl: BNSS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Prior application to SP u/s 173(4) BNSS upon SHO refusal',
      'Application u/s 175(3) supported by sworn affidavit',
      'Allegations prima facie disclose a cognizable offence',
      'Magistrate conducts necessary inquiry & considers submissions made by police officer (NEW BNSS mandate!)',
      'If against public servant for official act → Sec. 175(4) report from superior officer + hearing public servant'
    ],
    burdenOfProof: 'Applicant must place affidavit and proof of prior Sec. 173(4) approach to SP on record.',
    evidenceRequired: ['Written complaint to SHO', 'Postal/acknowledged copy sent to SP u/s 173(4)', 'Sworn affidavit verifying facts'],
    availableDefences: ['Purely civil dispute dressed as criminal offence', 'Non-compliance with Sec. 173(4) & affidavit requirement'],
    exceptions: ['Magistrate may treat complaint u/s 223 BNSS instead of ordering police investigation'],
    judicialInterpretation:
      'Priyanka Srivastava v. State of U.P. (2015) made prior SP approach + sworn affidavit mandatory to curb mechanical Sec. 156(3) orders — now EXPRESSLY codified into Sec. 175(3) BNSS.',
    possibleFindings: [
      { condition: 'No prior SP approach u/s 173(4) or missing affidavit', finding: 'Application defective at threshold', consequenceAndRemedy: 'Reject / return u/s 175(3) with liberty to comply with Sec. 173(4) & file affidavit.' },
      { condition: 'Complied + discloses cognizable offence (not public servant bar)', finding: 'Direction for investigation warranted', consequenceAndRemedy: 'Pass reasoned order u/s 175(3) directing SHO to register FIR & investigate (or proceed u/s 223 complaint).' }
    ]
  },
  {
    id: 'proc-dt-2',
    title: 'Judge Scenario 2: Remand Production — Police Arrested Accused Without Necessity (≤7 Yr Offence)',
    materialFacts:
      'Police arrest accused for offence punishable with 5 years imprisonment without serving Sec. 35(3) BNSS notice and produce accused before JMFC seeking 5 days police custody. Remand papers contain only a rubber-stamped line "for interrogation".',
    legalIssue: 'Should JMFC authorise detention/remand u/s 187 BNSS or release the accused?',
    applicableProvision: 'Secs. 35(1)(b), 35(3), 58 & 187 BNSS 2023 (Old Secs. 41, 41A, 57 & 167 CrPC) · Art. 22',
    statutorySourceUrl: BNSS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Police must furnish written checklist of Sec. 35(1)(b)(ii) necessity reasons',
      'Magistrate must NOT mechanically sign remand — must record independent satisfaction',
      'Verify 24-hour production compliance & medical exam (Secs. 53, 58 BNSS)'
    ],
    burdenOfProof: 'Investigating Officer must justify necessity of arrest & custody with case-diary materials.',
    evidenceRequired: ['Case diary u/s 192 BNSS', 'Arrest memo u/s 36', 'Sec. 35(1)(b) checklist', 'Medical report u/s 53'],
    availableDefences: ['Violation of Arnesh Kumar & Satender Kumar Antil renders arrest unlawful'],
    exceptions: ['Genuine flight risk or active witness intimidation proved in case diary'],
    judicialInterpretation:
      'Arnesh Kumar (2014) & Satender Kumar Antil (2022): Remand Magistrate failing to verify Sec. 35 compliance faces departmental action; accused is entitled to bail/release.',
    possibleFindings: [
      { condition: 'Checklist missing / reasons cyclostyled & no Sec. 35(3) notice', finding: 'Arrest violates Sec. 35 BNSS & Arnesh Kumar', consequenceAndRemedy: 'Refuse police custody remand; release accused on bail/bond and record reasons.' },
      { condition: 'Valid written necessity + case diary supports custodial interrogation', finding: 'Remand justified', consequenceAndRemedy: 'Authorise limited police custody within 15-day aggregate cap (in parts within initial 40d/60d window u/s 187(2)).' }
    ]
  },
  {
    id: 'proc-dt-3',
    title: 'Judge Scenario 3: Default Bail (Sec. 187(3) BNSS) vs Same-Day Charge Sheet',
    materialFacts:
      'Accused arrested for offence punishable "with imprisonment up to 10 years". On Day 61 at 10:30 AM, accused files default bail application offering sureties. At 3:00 PM same day, Police file Charge Sheet.',
    legalIssue: 'Does 60-day or 90-day period apply, and does the 3:00 PM charge sheet defeat default bail?',
    applicableProvision: 'Sec. 187(3) BNSS 2023 / Sec. 167(2) Proviso CrPC 1973 · Art. 21',
    statutorySourceUrl: BNSS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      '90 days applies ONLY to Death, Life, or MINIMUM imprisonment ≥10 years',
      '"Up to 10 years" (no 10-yr minimum) falls in the 60-day bracket!',
      'Accused must apply (even orally) & be prepared to furnish bail BEFORE charge sheet is filed'
    ],
    burdenOfProof: 'Court verifies custody start date (excluding date of arrest/first remand? Check settled computation) & exact filing timestamp.',
    evidenceRequired: ['First remand order date', 'Timestamped default bail application', 'Charge sheet filing timestamp'],
    availableDefences: ['Prosecution argues offence carries 10 years so 90 days apply — LEGALLY UNSUSTAINABLE per Rakesh Kumar Paul!'],
    exceptions: ['If accused did NOT apply before 3:00 PM charge sheet, indefeasible right extinguishes (Sanjay Dutt 1994)'],
    judicialInterpretation:
      'Rakesh Kumar Paul v. State of Assam (2017) settled 60-day rule for "up to 10 years". Uday Mohanlal Acharya (2001) held subsequent charge sheet CANNOT defeat an already-availed default bail right.',
    possibleFindings: [
      { condition: '60 days expired & application filed at 10:30 AM before 3:00 PM charge sheet', finding: 'Indefeasible right to Default Bail accrued & availed', consequenceAndRemedy: 'MANDATORY release on default bail u/s 187(3) BNSS — merits of case irrelevant!' },
      { condition: 'Accused applied at 4:00 PM AFTER 3:00 PM charge sheet', finding: 'Indefeasible right extinguished (Sanjay Dutt)', consequenceAndRemedy: 'Decide bail strictly on merits u/s 480/483 BNSS.' }
    ]
  },
  {
    id: 'proc-dt-4',
    title: 'Judge Scenario 4: Magistrate Disagrees with Police Closure Report',
    materialFacts:
      'After investigating cognizable offence, Police file Closure / Final Report u/s 193 BNSS stating "no offence made out". Informant files a Protest Petition alleging eye-witnesses were ignored.',
    legalIssue: 'What options does a Judicial Magistrate have when disagreeing with a police closure report?',
    applicableProvision: 'Secs. 175(3), 193, 210(1)(a)-(b), 223 BNSS / Secs. 156(3), 173, 190, 200 CrPC',
    statutorySourceUrl: BNSS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Mandatory notice to informant before accepting closure report (Bhagwant Singh v. Commr. of Police 1985)',
      'Magistrate is NOT bound by police opinion',
      'Four distinct judicial options available'
    ],
    burdenOfProof: 'Magistrate applies independent judicial mind to case diary & protest petition materials.',
    evidenceRequired: ['Final/Closure Report & Sec. 180 statements', 'Notice to informant', 'Protest Petition (if filed)'],
    availableDefences: ['No cognizable offence disclosed even on uncontroverted record'],
    exceptions: ['If Magistrate proceeds on Protest Petition as a private complaint u/s 223 BNSS, NEW Proviso to Sec. 223(1) requires hearing the accused before taking cognizance!'],
    judicialInterpretation:
      'Bhagwant Singh (1985) & Vishnu Kumar Tiwari (2019): Magistrate may (1) Accept closure after hearing informant, (2) Disagree & take cognizance straightaway u/s 210(1)(b) on police record, (3) Order further investigation u/s 175(3), or (4) Treat Protest Petition as complaint u/s 223.',
    possibleFindings: [
      { condition: 'Police record itself discloses prima facie offence', finding: 'Reject closure opinion', consequenceAndRemedy: 'Take cognizance u/s 210(1)(b) BNSS & issue process u/s 227.' },
      { condition: 'Investigation incomplete / key witnesses ignored', finding: 'Further probe needed', consequenceAndRemedy: 'Direct further investigation u/s 175(3) BNSS (or proceed on Protest Petition u/s 223 with accused hearing).' }
    ]
  },
  {
    id: 'proc-dt-5',
    title: 'Judge Scenario 5: Temporal Transition — Offence in May 2024, FIR in August 2024',
    materialFacts:
      'Alleged cheating occurred on 10 May 2024 (before 1 July 2024). Victim registers FIR on 15 August 2024 (after 1 July 2024). Defence challenges both BNS charges and BNSS investigation procedure.',
    legalIssue: 'Which substantive code (IPC vs BNS) and which procedural code (CrPC vs BNSS) govern this case?',
    applicableProvision: 'Sec. 531 BNSS 2023 · Sec. 358 BNS 2023 · Art. 20(1) Constitution',
    statutorySourceUrl: BNSS_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Substantive offence & punishment depend strictly on DATE OF COMMISSION OF OFFENCE (Art. 20(1))',
      'Procedural law u/s 531(2)(a) BNSS depends on whether investigation/inquiry/trial was PENDING immediately before 01.07.2024'
    ],
    burdenOfProof: 'Court verifies offence date from FIR/record and checks whether any proceeding was pending on 30.06.2024.',
    evidenceRequired: ['Date of alleged commission of offence', 'Date of FIR registration / complaint institution'],
    availableDefences: ['Applying BNS substantive punishment retroactively violates Art. 20(1)'],
    exceptions: ['If FIR was already registered on 20 May 2024 (pending on 30.06.2024), BOTH IPC 1860 AND CrPC 1973 apply!'],
    judicialInterpretation:
      'No vested right exists in procedure unless saved by statute; Sec. 531(2)(a) saves CrPC ONLY for proceedings pending on 30 June 2024, whereas Art. 20(1) locks substantive liability to IPC 1860 for pre-July 2024 acts.',
    possibleFindings: [
      { condition: 'Offence 10 May 2024 + Fresh FIR 15 Aug 2024', finding: 'Hybrid Regime: IPC 1860 Substantive + BNSS 2023 Procedure', consequenceAndRemedy: 'Direct framing/correction of substantive sections to IPC 1860 (Sec. 420), while conducting investigation, remand & trial under BNSS 2023.' },
      { condition: 'Both Offence & FIR before 01.07.2024', finding: 'Saved Old Regime', consequenceAndRemedy: 'Continue entire proceeding under IPC 1860 + CrPC 1973 + IEA 1872 u/s 531(2)(a).' }
    ]
  }
];

export const CRPC_BNSS_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-proc-penal',
    fromSubjectId: 'crpc-bnss',
    fromNodeId: 'proc-d-fir',
    fromLabel: 'BNSS First Schedule, FIR & Trial Procedure (Secs. 173, 248–288)',
    relation: 'procedure_under',
    toSubjectId: 'ipc-bns',
    toNodeId: 'penal-f-body',
    toLabel: 'BNS / IPC Substantive Offences & Punishments',
    legalExplanation:
      'BNSS First Schedule classifies every BNS offence as cognizable/non-cognizable, bailable/non-bailable, and fixes triable Court; Sec. 531 BNSS interacts with Sec. 358 BNS for transition.',
    sourceReference: 'Secs. 4, 21, 531 & First Schedule BNSS 2023'
  },
  {
    id: 'edge-proc-evidence',
    fromSubjectId: 'crpc-bnss',
    fromNodeId: 'proc-j-evidence',
    fromLabel: 'BNSS Statements, Confessions & E-Trials (Secs. 180–183, 105, 530)',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-d-confessions',
    toLabel: 'BSA 2023 Confessions, Electronic Proof & Witness Contradiction (Secs. 22–24, 63, 148)',
    legalExplanation:
      'Sec. 181 BNSS (162 CrPC) bars police statements except for contradiction u/s 148 BSA (145 IEA) & dying declarations/discoveries u/s 26/23(2) BSA; audio-video search u/s 105 BNSS requires Sec. 63 BSA certification.',
    sourceReference: 'Secs. 105, 180–183 BNSS r/w Secs. 23, 63, 148 BSA 2023'
  },
  {
    id: 'edge-proc-const',
    fromSubjectId: 'crpc-bnss',
    fromNodeId: 'proc-c-arrest',
    fromLabel: 'Arrest Safeguards, 24-Hr Production, Legal Aid & Fair Trial (Secs. 35–58, 341, 479)',
    relation: 'constitutional_basis',
    toSubjectId: 'constitution',
    toNodeId: 'const-f-fr',
    toLabel: 'Constitution Arts. 20, 21, 22 & 39A',
    legalExplanation:
      'D.K. Basu arrest rules, 24-hour Magistrate production (Art. 22(2)), double jeopardy bar (Art. 20(2) / Sec. 337 BNSS), speedy trial & free legal aid (Art. 21/39A / Secs. 341, 479 BNSS) directly enforce constitutional guarantees.',
    sourceReference: 'Arts. 20, 21, 22, 39A Constitution r/w Secs. 35–58, 337, 341, 479 BNSS'
  },
  {
    id: 'edge-proc-cpc',
    fromSubjectId: 'crpc-bnss',
    fromNodeId: 'proc-f-complaints',
    fromLabel: 'Summons, Service, Revision & Inherent Powers (Secs. 63–71, 438, 528 BNSS)',
    relation: 'compared_with',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-root',
    toLabel: 'CPC Summons (O.V), Revision (Sec. 115) & Inherent Power (Sec. 151)',
    legalExplanation:
      'Compare criminal inherent power (ONLY High Court u/s 528 BNSS) vs civil inherent power (EVERY civil court u/s 151 CPC), and criminal revision (Sessions + HC u/s 438) vs civil revision (ONLY HC u/s 115 CPC).',
    sourceReference: 'Secs. 438 & 528 BNSS vs Secs. 115 & 151 CPC'
  },
  {
    id: 'edge-proc-minor',
    fromSubjectId: 'crpc-bnss',
    fromNodeId: 'proc-h-bail',
    fromLabel: 'BNSS General Procedure & Saving Clause (Secs. 4–5 & 480–483 BNSS)',
    relation: 'governed_also_by',
    toSubjectId: 'criminal-minor',
    toLabel: 'Special Criminal Statutes (POCSO, NDPS, SC/ST Act, JJ Act, DV Act, UAPA)',
    legalExplanation:
      'Under Sec. 5 BNSS (5 CrPC), special procedural rules prevail over general BNSS provisions — e.g., NDPS Sec. 37 twin bail bar, SC/ST Sec. 18 anticipatory bail bar, POCSO child-friendly trial, JJ Act bail.',
    sourceReference: 'Secs. 4–5 BNSS 2023 · Special Criminal Acts'
  }
];
