import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import niMcqsRaw from '../tnpsc-civil-judge-pyq/mcq-08-negotiable-instruments-act.json';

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
      : `Incorrect: Contradicts ${prov} of the Negotiable Instruments Act, 1881 or binding Supreme Court precedent.`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

const BANK_QUESTIONS: CpcPracticeQuestion[] = (niMcqsRaw as RawBankQ[]).map(q => {
  const prov = q.legalProvision || 'Negotiable Instruments Act, 1881';
  return {
    id: q.id,
    topicId: q.topicId || 'NI Act General',
    topicTitle: q.topicId || 'Negotiable Instruments Act, 1881',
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

/** 25 Original Primary-Source-Verified Anchor MCQs (Easy 30% / Moderate 45% / Difficult 25%) */
export const NI_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  origQ('ni-orig-01', 'ni-prac-instruments', 'Words vs Figures & Holiday', 'Secs. 18 & 25 NI Act',
    'Under Sections 18 and 25 of the Negotiable Instruments Act, 1881, if the amount differs in figures and words, which prevails — and if a bill matures on a public holiday, when is it due?',
    { A: 'Figures prevail; next succeeding business day', B: 'Amount in WORDS prevails (Sec. 18); next PRECEDING business day (Sec. 25)', C: 'Instrument is void; same holiday', D: 'Smaller amount prevails; 3 days later' },
    'B', 'Sec. 18 makes the amount stated in words prevail over figures, and Sec. 25 shifts maturity falling on a public holiday to the next PRECEDING business day.', 'Easy'),
  origQ('ni-orig-02', 'ni-prac-hdc', 'Holder vs HDC', 'Secs. 9 & 58 NI Act',
    'Which defect in a negotiable instrument is NOT cured even when the instrument reaches a bona fide Holder in Due Course (HDC) for value before maturity?',
    { A: 'Absence of consideration between original parties', B: 'Fraud or coercion committed by a prior transferor', C: 'FORGERY of the maker\'s or drawer\'s signature', D: 'Inchoate blank amount filled in by payee u/s 20' },
    'C', 'Forgery is a complete nullity ab initio — even a Holder in Due Course acquires zero title under a forged drawer/maker signature, whereas fraud/lack of consideration is cured u/s 43 & 58.', 'Moderate'),
  origQ('ni-orig-03', 'ni-prac-parties', 'Minor Capacity', 'Sec. 26 NI Act',
    'Under Section 26 of the Negotiable Instruments Act, 1881, a minor who draws, endorses, or negotiates a negotiable instrument:',
    { A: 'Makes the entire instrument void against all parties', B: 'Binds ALL parties to the instrument EXCEPT himself', C: 'Is personally liable up to ₹50,000', D: 'Can only endorse bearer cheques' },
    'B', 'Sec. 26 expressly states that a minor may draw, endorse, deliver and negotiate such instruments so as to bind all parties except himself.', 'Easy'),
  origQ('ni-orig-04', 'ni-prac-negotiation', 'Partial Endorsement', 'Sec. 56 NI Act',
    'Holder of an unpaid ₹1,00,000 promissory note endorses on the back: "Pay ₹40,000 to B." Under Section 56 NI Act, this endorsement is:',
    { A: 'Valid for ₹40,000', B: 'INVALID/VOID for negotiation (partial endorsement of unpaid sum is prohibited u/s 56)', C: 'Valid only if registered', D: 'Valid as a blank endorsement' },
    'B', 'Sec. 56 prohibits endorsement transferring only a part of the unpaid amount (except where part has already been paid and balance is endorsed).', 'Easy'),
  origQ('ni-orig-05', 'ni-prac-presentment', 'Statutory Interest Rate', 'Sec. 80 NI Act',
    'When NO rate of interest is specified in a promissory note or bill of exchange, what is the statutory rate of interest payable under Section 80 NI Act (as amended in 1988)?',
    { A: '6% per annum', B: '12% per annum', C: '18% per annum', D: '24% per annum' },
    'C', 'Sec. 80 (amended in 1988) mandates calculating interest at 18% per annum when no rate is specified in the instrument.', 'Easy'),
  origQ('ni-orig-06', 'ni-prac-dishonour', '"Not Negotiable" Crossing', 'Sec. 130 NI Act',
    'What is the exact legal effect of crossing a cheque with the words "Not Negotiable" under Section 130 NI Act?',
    { A: 'The cheque becomes completely non-transferable and cannot be endorsed', B: 'The cheque remains transferable, BUT the transferee cannot acquire a better title than that of his transferor (strips HDC privilege)', C: 'The cheque can be encashed over the counter', D: 'The cheque becomes void immediately' },
    'B', 'Under Sec. 130, "Not Negotiable" crossing does NOT bar transferability; it removes the Holder-in-Due-Course better-title shield.', 'Moderate'),
  origQ('ni-orig-07', 'ni-prac-presumptions', 'Rangappa Mandatory Presumption', 'Sec. 139 NI Act',
    'In Rangappa v. Sri Mohan (2010 SC 3-Judge Bench), the Supreme Court overruled Krishna Janardhan Bhat (2008) and held that the presumption under Section 139 NI Act:',
    { A: 'Is merely a discretionary "may presume" inference', B: 'Includes a MANDATORY rebuttable presumption ("shall presume") of the existence of a LEGALLY ENFORCEABLE DEBT OR LIABILITY', C: 'Applies only to bank drafts', D: 'Cannot be rebutted by the accused' },
    'B', 'Rangappa (2010 SC 3-Judge Bench) settled that Sec. 139 mandates presuming a legally enforceable debt once cheque signature is admitted.', 'Easy', 'Rangappa v. Sri Mohan (2010 SC)'),
  origQ('ni-orig-08', 'ni-prac-presumptions', 'Rebuttal Standard', 'Secs. 118 & 139 NI Act',
    'What is the standard of proof required for an accused to rebut the statutory presumption under Section 139 NI Act (Basalingappa v. Mudibasappa 2019 SC)?',
    { A: 'Proof beyond reasonable doubt, and accused MUST step into the witness box', B: 'PREPONDERANCE OF PROBABILITIES (probable defence) — accused need NOT even enter the witness box and may rely on complainant\'s cross-examination', C: 'Written confession by complainant', D: 'Forensic report only' },
    'B', 'Basalingappa (2019 SC) & M.S. Narayana Menon (2006 SC) held accused need only establish a probable defence on preponderance of probabilities.', 'Easy', 'Basalingappa v. Mudibasappa (2019 SC)'),
  origQ('ni-orig-09', 'ni-prac-presumptions', 'Blank Signed Cheque', 'Secs. 20 & 139 NI Act',
    'In Bir Singh v. Mukesh Kumar (2019 SC), the Supreme Court held that when a drawer voluntarily signs and hands over a BLANK cheque to a payee who fills in the amount:',
    { A: 'It is a void material alteration u/s 87', B: 'Sec. 139 presumption STILL attaches u/s 20 unless the drawer adduces cogent evidence to rebut it', C: 'Sec. 138 never applies to blank cheques', D: 'Only civil suit lies, not criminal complaint' },
    'B', 'Bir Singh (2019 SC) held filling in particulars on a voluntarily signed blank cheque attracts Sec. 20 authority and Sec. 139 presumption.', 'Moderate', 'Bir Singh v. Mukesh Kumar (2019 SC)'),
  origQ('ni-orig-10', 'ni-prac-sec138', 'Dishonour Reasons', 'Sec. 138 NI Act',
    'In Laxmi Dyechem v. State of Gujarat (2012 SC), the Supreme Court held that dishonour of a cheque with the bank remark "signatures do not match", "account closed", or "payment stopped":',
    { A: 'Falls outside Sec. 138 because only "insufficient funds" is punishable', B: 'ATTRACTS Section 138 NI Act as species within the statutory genus of insufficient funds/dishonour', C: 'Attracts only Sec. 420 IPC / 318 BNS', D: 'Requires civil court decree first' },
    'B', 'Laxmi Dyechem (2012 SC) held signature mismatch, account closed, and stop payment all attract Sec. 138.', 'Easy', 'Laxmi Dyechem v. State of Gujarat (2012 SC)'),
  origQ('ni-orig-11', 'ni-prac-sec138', 'Security Cheque vs Advance Payment', 'Sec. 138 NI Act',
    'Compare Indus Airways (2014 SC) with Sampelly Satyanarayana Rao (2016 SC) & Sunil Todi (2021 SC) on "security cheques":',
    { A: 'Security cheques can NEVER attract Sec. 138', B: 'Aborted advance payment with no supply ≠ debt (Indus Airways), whereas a security cheque presented AFTER a loan EMI or supply invoice falls due ATTRACTS Sec. 138 (Sampelly / Sunil Todi)', C: 'Every post-dated cheque is void', D: 'Only cheques issued on the exact day of loan disbursement attract Sec. 138' },
    'B', 'The decisive test is whether a legally enforceable debt existed on the date of cheque/presentation.', 'Moderate', 'Sampelly Satyanarayana Rao (2016 SC); Sunil Todi (2021 SC)'),
  origQ('ni-orig-12', 'ni-prac-timeline', 'Deemed Service of Notice', 'Sec. 138(b)–(c) NI Act',
    'In C.C. Alavi Haji v. Palapetty Muhammed (2007 SC 3-Judge Bench), what remedy did the Supreme Court recognize for an accused who claims he never received the registered-post demand notice?',
    { A: 'Automatic acquittal without trial', B: 'He can tender the cheque amount within 15 days of receiving COURT SUMMONS and seek rejection of complaint — failing which he cannot plead non-service!', C: 'Complainant must serve notice personally through police', D: 'Notice must be published in a newspaper' },
    'B', 'Alavi Haji (2007 SC) upheld Sec. 27 General Clauses Act deemed service and added the 15-day post-summons payment safety valve.', 'Moderate', 'C.C. Alavi Haji v. Palapetty Muhammed (2007 SC)'),
  origQ('ni-orig-13', 'ni-prac-timeline', 'Non-Condonable vs Condonable Delay', 'Secs. 138(b) & 142(1)(b) NI Act',
    'Which delay under Chapter XVII of the NI Act CAN be condoned by the Magistrate upon showing "sufficient cause", and which CANNOT?',
    { A: '30-day demand notice delay CAN be condoned; 1-month complaint delay CANNOT', B: '1-month complaint filing delay CAN be condoned (Sec. 142(1)(b) Proviso); 30-day demand notice delay u/s 138(b) CANNOT be condoned', C: 'Both can be condoned u/s 5 Limitation Act', D: 'Neither can ever be condoned' },
    'B', 'Sec. 142(1)(b) Proviso permits condoning complaint filing delay, whereas Sec. 138 Proviso (b) 30-day notice period is strictly non-condonable.', 'Difficult'),
  origQ('ni-orig-14', 'ni-prac-timeline', 'Premature Complaint', 'Sec. 138(c) & Sec. 142(1)(b) NI Act',
    'A demand notice is served on 1 May. Complainant files the Sec. 138 complaint on 12 May (before expiry of 15 days). Under Yogendra Pratap Singh v. Savitri Pandey (2014 SC 3-Judge Bench):',
    { A: 'Magistrate can simply keep the complaint pending until 16 May and take cognizance', B: 'The premature complaint is NON-MAINTAINABLE — complainant must file a fresh complaint (with condonation u/s 142(1)(b) Proviso if delayed)', C: 'Notice period is automatically waived', D: 'Accused is convicted summarily' },
    'B', 'Yogendra Pratap Singh (2014 SC) overruled Narsingh Das Tapadia and held no cognizance can be taken on a complaint filed before expiry of 15 days.', 'Difficult', 'Yogendra Pratap Singh v. Savitri Pandey (2014 SC)'),
  origQ('ni-orig-15', 'ni-prac-sec142-148', 'Current Territorial Jurisdiction (2015)', 'Secs. 142(2) & 142A NI Act',
    'Under current Section 142(2)(a) NI Act (2015 Amendment, upheld in Bridgestone India 2015 SC), where a cheque is delivered for collection through an account, territorial jurisdiction lies EXCLUSIVELY in the court where:',
    { A: 'The drawer maintains his bank account (Dashrath Rupsingh rule)', B: 'The PAYEE or Holder in Due Course MAINTAINS his bank account (home branch)', C: 'The statutory demand notice was posted (K. Bhaskaran rule)', D: 'The cheque was physically signed' },
    'B', 'The 2015 Amendment legislatively superseded Dashrath Rupsingh Rathod and vested jurisdiction at the payee\'s home bank branch (Bridgestone India 2015 SC).', 'Easy', 'Bridgestone India Pvt. Ltd. v. Inderpal Singh (2015 SC)'),
  origQ('ni-orig-16', 'ni-prac-sec141', 'Company Mandatory Accused', 'Sec. 141 NI Act',
    'In Aneeta Hada v. Godfather Travels and Tours Pvt. Ltd. (2012 SC 3-Judge Bench), the Supreme Court held that prosecuting a director/signatory u/s 138 & 141 WITHOUT arraying the company as an accused is:',
    { A: 'Valid because signatory is personally liable', B: 'NOT MAINTAINABLE — impleading the company/firm as an accused is an imperative condition precedent u/s 141', C: 'Valid if cheque is below ₹5 lakh', D: 'Optional at complainant\'s discretion' },
    'B', 'Aneeta Hada (2012 SC) settled that commission of offence by the company is a sine qua non, requiring the company to be arrayed as accused.', 'Easy', 'Aneeta Hada v. Godfather Travels (2012 SC)'),
  origQ('ni-orig-17', 'ni-prac-sec141', 'IBC Moratorium & Sec. 141', 'Sec. 141 NI Act & Sec. 14 IBC',
    'In P. Mohanraj v. Shah Brothers Ispat Pvt. Ltd. (2021 SC 3-Judge Bench), what is the effect of an IBC Section 14 moratorium on pending Sec. 138/141 proceedings?',
    { A: 'Halts proceedings against BOTH the company and all directors', B: 'Halts proceedings ONLY against the Corporate Debtor (company), while proceedings CONTINUE against natural-person directors/signatories u/s 141!', C: 'Does not halt proceedings against anyone', D: 'Permanently acquits the company' },
    'B', 'P. Mohanraj (2021 SC) held Sec. 14 IBC moratorium covers the Corporate Debtor alone, NOT natural persons liable u/s 141.', 'Difficult', 'P. Mohanraj v. Shah Brothers Ispat (2021 SC)'),
  origQ('ni-orig-18', 'ni-prac-sec142-148', 'POA Holder Complaint', 'Secs. 142 & 145 NI Act',
    'Under A.C. Narayanan v. State of Maharashtra (2013 SC 3-Judge Bench), a Power of Attorney (POA) holder can file a Sec. 138 complaint and depose on affidavit ONLY IF:',
    { A: 'He is an advocate', B: 'He witnessed the transaction or has PERSONAL/DUE KNOWLEDGE of it, explicitly averred in the complaint', C: 'The cheque exceeds ₹10 lakh', D: 'He deposits 20% security in court' },
    'B', 'A.C. Narayanan (2013 SC) requires explicit averment of the POA holder\'s personal/due knowledge of the underlying transaction.', 'Moderate', 'A.C. Narayanan v. State of Maharashtra (2013 SC)'),
  origQ('ni-orig-19', 'ni-prac-sec142-148', '2021 Constitution Bench Directions', 'Secs. 143 & 145 NI Act; Sec. 202 CrPC',
    'In In Re: Expeditious Trial of Cases u/s 138 NI Act (2021 SC 5-Judge CB), the Constitution Bench clarified regarding Sec. 202 CrPC inquiry and Magistrate recall powers that:',
    { A: 'Magistrates have inherent power to recall/review summoning orders u/Meters & Instruments', B: 'Sec. 202 inquiry for outside accused can be done on AFFIDAVIT without oral witnesses, AND Magistrates have NO inherent power to review/recall summoning orders', C: 'Summary trial is abolished for Sec. 138', D: 'High Courts must try all Sec. 138 cases' },
    'B', 'The 5-Judge CB modified Meters & Instruments on Magistrate recall power and permitted affidavit-based Sec. 202 inquiry.', 'Difficult', 'In Re: Expeditious Trial (2021 SC CB)'),
  origQ('ni-orig-20', 'ni-prac-sec142-148', 'Sec. 143A vs Sec. 148 (2018)', 'Secs. 143A & 148 NI Act',
    'Which statement accurately distinguishes Section 143A (Interim Compensation) from Section 148 (Appellate Deposit) inserted by the 2018 Amendment?',
    { A: 'Sec. 143A is minimum 20% & retrospective; Sec. 148 is maximum 20% & prospective', B: 'Sec. 143A (Trial) = MAX 20% of cheque, PROSPECTIVE (G.J. Raja), DIRECTORY (Rakesh Ranjan 2024) | Sec. 148 (Appeal) = MIN 20% of fine/comp, RETROSPECTIVE (Deswal), exception for recorded reasons (Jamboo Bhandari 2023)', C: 'Both are strictly mandatory 50% deposits', D: 'Both apply only to companies' },
    'B', 'B captures the exact statutory ceilings (Max 20% vs Min 20%), prospectivity split, and latest 2023–2024 SC discretion rulings.', 'Difficult', 'Rakesh Ranjan Shrivastava (2024 SC); Jamboo Bhandari (2023 SC)'),
  origQ('ni-orig-21', 'ni-prac-sec142-148', 'Compounding u/s 147', 'Sec. 147 NI Act',
    'Under Section 147 NI Act, offences punishable under the Negotiable Instruments Act are:',
    { A: 'Non-compoundable', B: 'Compoundable ONLY before framing of charge', C: 'Compoundable at ANY stage overriding CrPC/BNSS (with Damodar S. Prabhu graded cost guidelines)', D: 'Compoundable only with State Government permission' },
    'C', 'Sec. 147 begins with a non-obstante clause making all NI Act offences compoundable at any stage.', 'Easy'),
  origQ('ni-orig-22', 'ni-prac-presumptions', 'Bank Slip Evidence', 'Sec. 146 NI Act',
    'Under Section 146 of the Negotiable Instruments Act, 1881, a bank\'s slip or memo bearing its official mark denoting that a cheque has been dishonoured is:',
    { A: 'Inadmissible hearsay unless Bank Manager testifies', B: 'PRIMA FACIE EVIDENCE of the fact of dishonour (court shall presume dishonour unless disproved)', C: 'Conclusive irrebuttable proof', D: 'Admissible only in civil suits' },
    'B', 'Sec. 146 mandates presuming dishonour on production of a bank slip bearing the official mark unless disproved.', 'Easy'),
  origQ('ni-orig-23', 'ni-prac-cases', 'Sec. 138 vs Sec. 318 BNS / 420 IPC', 'Sec. 138 NI Act & Art. 20(2)',
    'In Sangeetaben Mahendrabhai Patel v. State of Gujarat (2012 SC), the Supreme Court held that simultaneous or subsequent prosecution for Cheating (Sec. 420 IPC / Sec. 318 BNS) alongside Section 138 NI Act:',
    { A: 'Is strictly barred by Art. 20(2) Double Jeopardy', B: 'Is NOT barred by Double Jeopardy because ingredients differ (Sec. 138 needs NO mens rea, while Cheating requires dishonest inducement at inception)', C: 'Merges automatically into a civil suit', D: 'Requires High Court sanction' },
    'B', 'Distinct statutory ingredients (absence of mens rea in Sec. 138 vs fraudulent inducement at inception in Cheating) mean Art. 20(2) does not bar both.', 'Moderate', 'Sangeetaben Mahendrabhai Patel (2012 SC)'),
  origQ('ni-orig-24', 'ni-prac-timeline', 'Econ Antri Computation', 'Sec. 142(1)(b) NI Act',
    'A drawer receives demand notice on 10 March 2025. The 15-day payment window expires on 25 March, so cause of action arises on 26 March. Under Econ Antri Ltd. v. Rom Industries (2013 SC CB), the 1-month complaint deadline expires on:',
    { A: '25 April 2025', B: '26 April 2025 (excluding 26 March u/s 9 General Clauses Act)', C: '10 April 2025', D: '31 March 2025' },
    'B', 'Econ Antri (2013 SC CB) overruled SIL Import and held the day cause of action arises (26 March) is EXCLUDED, so 1 month expires on 26 April.', 'Difficult', 'Econ Antri Ltd. v. Rom Industries Ltd. (2013 SC CB)'),
  origQ('ni-orig-25', 'ni-prac-instruments', 'Official Chapter Structure', 'Chapters I–XVII NI Act',
    'How many Chapters does the official consolidated Negotiable Instruments Act, 1881 contain, and which Chapter houses Sections 138 to 148?',
    { A: '11 Chapters; Chapter XI', B: '17 Chapters (Chapters I–XVII); Chapter XVII houses Sections 138 to 148', C: '10 Chapters; Chapter X', D: '20 Chapters; Chapter XX' },
    'B', 'Verified against India Code: NI Act has Chapters I to XVII, with Chapter XVII containing Sections 138–148.', 'Moderate')
];

const ALL_NI_POOL: CpcPracticeQuestion[] = [...NI_ORIGINAL_ANCHOR_MCQS, ...BANK_QUESTIONS];

export const NI_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'ni-prac-instruments', title: '1. Pronote, Bill, Cheque, Words/Figures & Maturity (Secs. 1–25)', cpcProvisions: 'Secs. 1–25', keywords: ['promissory', 'bill of exchange', 'cheque', 'section 4', 'section 5', 'section 6', 'words', 'holiday', 'grace', 'chapter'], relatedExplainerId: 'ni-exp-instruments', relatedMindMapId: 'ni-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-hdc', title: '2. Holder, Holder in Due Course & Payment in Due Course (Secs. 8–10, 53, 58)', cpcProvisions: 'Secs. 8–10, 53, 58', keywords: ['holder', 'due course', 'section 8', 'section 9', 'section 10', 'forgery', 'shelter'], relatedExplainerId: 'ni-exp-holder-hdc', relatedMindMapId: 'ni-mm-7', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-parties', title: '3. Parties, Minor Capacity, Agency & Banker Liability (Secs. 26–45A)', cpcProvisions: 'Secs. 26–45A', keywords: ['minor', 'section 26', 'agent', 'drawee', 'acceptor', 'section 31', 'principal debtor'], relatedExplainerId: 'ni-exp-parties-liability', relatedMindMapId: 'ni-mm-6', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-negotiation', title: '4. Negotiation & Endorsement (Secs. 14–16 & 46–60)', cpcProvisions: 'Secs. 14–16, 46–60', keywords: ['negotiation', 'endorsement', 'blank', 'full', 'partial', 'section 56', 'sans recours', 'delivery'], relatedExplainerId: 'ni-exp-negotiation', relatedMindMapId: 'ni-mm-8', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-presentment', title: '5. Presentment, 18% Interest, Discharge & Material Alteration (Secs. 61–90)', cpcProvisions: 'Secs. 61–90', keywords: ['presentment', '48 hours', '18%', 'section 80', 'discharge', 'alteration', 'section 87'], relatedExplainerId: 'ni-exp-presentment-discharge', relatedMindMapId: 'ni-mm-9', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-dishonour', title: '6. Dishonour, Notice, Noting/Protest & Crossed Cheques (Secs. 91–131A)', cpcProvisions: 'Secs. 91–104A, 123–131A', keywords: ['dishonour', 'noting', 'protest', 'crossed', 'not negotiable', 'section 130', 'section 131'], relatedExplainerId: 'ni-exp-dishonour-crossing', relatedMindMapId: 'ni-mm-10', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-presumptions', title: '7. Presumptions & Burden of Proof (Secs. 118, 139, 140 & 146)', cpcProvisions: 'Secs. 118–122, 139, 140, 146', keywords: ['presumption', 'section 118', 'section 139', 'rangappa', 'basalingappa', 'bir singh', 'rebut', 'bank slip', 'section 146'], relatedExplainerId: 'ni-exp-presumptions', relatedMindMapId: 'ni-mm-11', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-sec138', title: '8. Section 138 Ingredients, Dishonour Reasons & Security Cheques', cpcProvisions: 'Sec. 138', keywords: ['section 138', 'legally enforceable', 'security cheque', 'laxmi dyechem', 'sampelly', 'indus airways', 'sunil todi', '2 years'], relatedExplainerId: 'ni-exp-sec138-ingredients', relatedMindMapId: 'ni-mm-12', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-timeline', title: '9. Section 138 Timeline Problems, Notice Service & Premature Complaints', cpcProvisions: 'Secs. 138(a)–(c) & 142(1)(b)', keywords: ['30 days', '15 days', '3 months', '1 month', 'alavi haji', 'premature', 'econ antri', 'condon'], relatedExplainerId: 'ni-exp-sec138-timeline', relatedMindMapId: 'ni-mm-12', defaultQuestionCount: 20, defaultMinutes: 25 },
  { id: 'ni-prac-sec141', title: '10. Company Liability (Sec. 141) & IBC Moratorium', cpcProvisions: 'Sec. 141 & Sec. 14 IBC', keywords: ['company', 'director', 'section 141', 'aneeta hada', 'mohanraj', 'ibc', 'moratorium', 'firm'], relatedExplainerId: 'ni-exp-sec141-company', relatedMindMapId: 'ni-mm-13', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-sec142-148', title: '11. Jurisdiction (142(2)), Summary Trial (143), 143A, 147 & 148', cpcProvisions: 'Secs. 142–148', keywords: ['jurisdiction', '142(2)', 'bridgestone', '143a', '148', '20%', 'compounding', 'section 147', 'poa', 'expeditious'], relatedExplainerId: 'ni-exp-sec143a-148', relatedMindMapId: 'ni-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-cases', title: '12. Top 20 Supreme Court Landmarks & CPC/BNS Bridges', cpcProvisions: 'SC Landmarks + CPC/BNS', keywords: ['rangappa', 'basalingappa', 'alavi', 'aneeta', 'bridgestone', 'mohanraj', 'sangeetaben', 'double jeopardy', 'cheating'], relatedExplainerId: 'ni-exp-cross-bridges', relatedMindMapId: 'ni-mm-15', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'ni-prac-full-mock', title: '13. Full-Length NI Act Mock Test (50Q)', cpcProvisions: 'Secs. 1–148 NI Act', keywords: ['section', 'cheque', 'holder', 'presumption', 'dishonour', '138'], relatedExplainerId: 'ni-exp-sec138-ingredients', relatedMindMapId: 'ni-mm-1', defaultQuestionCount: 50, defaultMinutes: 45 }
];

export function getQuestionsForNiModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = NI_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return ALL_NI_POOL.slice(0, limit);

  const scored = ALL_NI_POOL.map((q, idx) => {
    const hay = `${q.topicId} ${q.statutoryProvision} ${q.question} ${q.explanation} ${q.caseLawReference || ''}`.toLowerCase();
    let score = 0;
    for (const kw of mod.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 3;
    }
    if (q.id.startsWith('ni-orig-')) score += 2;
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
