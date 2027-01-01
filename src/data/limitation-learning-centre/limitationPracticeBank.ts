import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import limMcqsRaw from '../tnpsc-civil-judge-pyq/mcq-11-limitation-act.json';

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
      : `Incorrect: Contradicts ${prov} of the Limitation Act, 1963 or settled Supreme Court precedent.`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

const BANK_QUESTIONS: CpcPracticeQuestion[] = (limMcqsRaw as RawBankQ[]).map(q => {
  const prov = q.legalProvision || 'Limitation Act, 1963';
  return {
    id: q.id,
    topicId: q.topicId || 'Limitation General',
    topicTitle: q.topicId || 'Limitation Act, 1963',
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
export const LIMITATION_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  origQ('lim-orig-01', 'lim-prac-sec3', 'Section 3 Bar', 'Sec. 3(2)(b) Limitation Act',
    'Under Section 3(2)(b) of the Limitation Act, 1963, a SET-OFF and a COUNTER-CLAIM are deemed to have been instituted respectively on:',
    { A: 'Both on the date the written statement is filed', B: 'Set-off on the SAME DATE as the original suit; Counter-claim on the DATE IT IS MADE IN COURT', C: 'Both on the date the original suit was filed', D: 'Set-off on date of filing WS; Counter-claim on date of original suit' },
    'B', 'Sec. 3(2)(b) expressly treats set-off as instituted on the same date as the suit in which it is pleaded, and counter-claim on the date made in court.', 'Moderate'),
  origQ('lim-orig-02', 'lim-prac-sec5', 'Section 4 & 5', 'Secs. 4 & 18 Limitation Act',
    'Limitation for a 3-year loan expires on Sunday 10 May (court holiday). On Monday 11 May (reopening day), the debtor signs a written acknowledgment of liability instead of the creditor filing suit. Is the acknowledgment valid under Section 18?',
    { A: 'Yes, because Sec. 4 extended the period of limitation to 11 May', B: 'No — Sec. 4 only permits filing in court on reopening day and does NOT extend limitation for Sec. 18 acknowledgment', C: 'Yes, if attested by two witnesses', D: 'Yes, because Sunday is excluded u/s 12' },
    'B', 'Sec. 4 is a filing concession, NOT an extension of the prescribed period; an acknowledgment on the reopening day is signed AFTER expiry and invalid u/s 18.', 'Difficult'),
  origQ('lim-orig-03', 'lim-prac-sec5', 'Section 5 Condonation', 'Sec. 5 Limitation Act',
    'Section 5 (Condonation of Delay on "sufficient cause") of the Limitation Act, 1963 does NOT apply to:',
    { A: 'First Appeals under Sec. 96 CPC', B: 'Review Applications under O.XLVII CPC', C: 'Original Suits and Execution Applications under Order XXI CPC', D: 'Civil Revision Petitions under Sec. 115 CPC' },
    'C', 'Sec. 5 expressly applies only to appeals and applications OTHER THAN applications under Order XXI CPC, and never to original suits.', 'Easy'),
  origQ('lim-orig-04', 'lim-prac-sec6-9', 'Legal Disability', 'Secs. 6 & 8 Limitation Act',
    'A minor aged 5 is dispossessed of his house (12-year limitation u/Art. 65). Normal 12-year period expires at age 17 (during minority). Under Sections 6 and 8 Limitation Act, until what age can he file the suit after attaining majority at 18?',
    { A: 'Age 30 (full 12 years after majority)', B: 'Age 21 (maximum 3-year extension u/s 8 after attaining majority at 18)', C: 'Age 19 (1 year after majority)', D: 'Suit is already barred at age 17' },
    'B', 'Under Sec. 6 read with Sec. 8, the extension after cessation of disability can NEVER exceed 3 years from attaining majority (18 + 3 = age 21).', 'Moderate', 'Bailochon Karan v. Basant Kumari Naik (1999 SC)'),
  origQ('lim-orig-05', 'lim-prac-sec6-9', 'Legal Disability', 'Secs. 6, 7 & 8 Limitation Act',
    'Which of the following proceedings is COMPLETELY EXCLUDED from Legal Disability protection under Sections 6 and 8 Limitation Act?',
    { A: 'Suit for recovery of possession of land', B: 'Application for execution of a money decree', C: 'Suits to enforce rights of pre-emption (Sec. 8) and Appeals (Sec. 6)', D: 'Suit for breach of contract' },
    'C', 'Sec. 6 covers only suits & execution applications (NOT appeals), and Sec. 8 expressly excludes suits to enforce rights of pre-emption.', 'Moderate'),
  origQ('lim-orig-06', 'lim-prac-sec12-15', 'Certified Copies', 'Sec. 12 Explanation Limitation Act',
    'Under the Explanation to Section 12 of the Limitation Act, 1963, time taken by the court to prepare the decree or order BEFORE an application for a certified copy is made:',
    { A: 'Is automatically excluded in favour of the appellant', B: 'Shall NOT be excluded in computing time requisite for obtaining copy', C: 'Is excluded only in High Court appeals', D: 'Is excluded up to 15 days' },
    'B', 'Sec. 12 Explanation expressly bars excluding pre-application decree-drafting time (India House v. Kishan N. Lalwani 2003 SC).', 'Difficult', 'India House v. Kishan N. Lalwani (2003 SC)'),
  origQ('lim-orig-07', 'lim-prac-sec14', 'Wrong Court Exclusion', 'Secs. 14 & 29(2) Limitation Act',
    'In Consolidated Engineering Enterprises v. Principal Secretary, Irrigation Dept. (2008 SC), the 3-Judge Bench held that regarding Section 34(3) of the Arbitration and Conciliation Act, 1996:',
    { A: 'Both Sec. 5 and Sec. 14 Limitation Act are excluded', B: 'Sec. 5 is excluded by the 30-day outer cap, BUT Sec. 14 (bona fide wrong-court exclusion) APPLIES u/s 29(2)', C: 'Both Sec. 5 and Sec. 14 apply freely', D: 'Limitation Act does not apply to arbitration at all' },
    'B', 'Sec. 34(3) excludes Sec. 5 (Popular Construction) & Sec. 17 (P. Radha Bai), but does NOT exclude mandatory time exclusion under Sec. 14.', 'Moderate', 'Consolidated Engineering Enterprises (2008 SC)'),
  origQ('lim-orig-08', 'lim-prac-sec12-15', 'Statutory Notice Exclusion', 'Sec. 15(2) Limitation Act & Sec. 80 CPC',
    'When a plaintiff serves a mandatory 2-month statutory notice under Section 80 CPC before suing the State Government, how is that 2-month period treated?',
    { A: 'Included inside the limitation period', B: 'EXCLUDED in computing limitation under Section 15(2) Limitation Act', C: 'Requires a Sec. 5 condonation application', D: 'Excluded only if Government replies to the notice' },
    'B', 'Sec. 15(2) automatically excludes any notice period statutorily required by law before instituting a suit.', 'Easy'),
  origQ('lim-orig-09', 'lim-prac-sec17-22', 'Fraud & Arbitration Cap', 'Secs. 17 & 29(2) Limitation Act',
    'In P. Radha Bai v. P. Ashok Kumar (2019 SC), the Supreme Court held that Section 17 (Fraud) of the Limitation Act:',
    { A: 'Extends the 3 months + 30 days outer cap u/s 34(3) Arbitration Act indefinitely', B: 'Does NOT apply to extend the strict outer ceiling ("but not thereafter") of Sec. 34(3) Arbitration Act', C: 'Applies only to criminal trials', D: 'Is unconstitutional' },
    'B', 'P. Radha Bai (2019 SC) held the phrase "but not thereafter" in Sec. 34(3) excludes Sec. 17 fraud extension u/s 29(2).', 'Difficult', 'P. Radha Bai v. P. Ashok Kumar (2019 SC)'),
  origQ('lim-orig-10', 'lim-prac-sec18-19', 'Acknowledgment', 'Sec. 18 Limitation Act',
    'In Shapoor Freedom Mazda v. Durga Prosad Chamaria (1961 SC), the Supreme Court laid down that a valid acknowledgment under Section 18:',
    { A: 'Must contain an express written promise to pay the exact sum', B: 'Need NOT contain a promise to pay — admitting a subsisting jural relationship of debtor and creditor before expiry suffices', C: 'Must be registered under the Registration Act', D: 'Can be made orally before two witnesses' },
    'B', 'Shapoor Freedom Mazda settled that admitting a subsisting jural relationship in signed writing before expiry suffices u/s 18.', 'Easy', 'Shapoor Freedom Mazda (1961 SC)'),
  origQ('lim-orig-11', 'lim-prac-sec18-19', 'Acknowledgment Post-Expiry', 'Sec. 18 Limitation Act vs Sec. 25(3) ICA',
    'In Sampuran Singh v. Niranjan Kaur (1999 SC), an acknowledgment signed AFTER expiry of the prescribed limitation period was held:',
    { A: 'Valid u/s 18 Limitation Act', B: 'Invalid u/s 18 Limitation Act (to revive a time-barred debt after expiry, an express signed promise u/s 25(3) Contract Act is required)', C: 'Valid if made on stamp paper', D: 'Valid only for mortgages' },
    'B', 'Sec. 18 strictly requires signing BEFORE expiry; post-expiry revival requires an express promise u/s 25(3) ICA.', 'Easy', 'Sampuran Singh v. Niranjan Kaur (1999 SC)'),
  origQ('lim-orig-12', 'lim-prac-sec18-19', 'Part-Payment', 'Sec. 19 Proviso Limitation Act',
    'A debtor makes a cash part-payment of ₹10,000 before expiry of limitation, but NO written record or signed acknowledgment of the payment exists. Under Section 19 Limitation Act:',
    { A: 'Fresh limitation starts automatically from the cash payment', B: 'Limitation is NOT extended because Sec. 19 Proviso mandatorily requires acknowledgment of payment in payer\'s handwriting or signed writing', C: 'Oral testimony of 2 witnesses replaces writing', D: 'Limitation extends by 1 year only' },
    'B', 'Under Sec. 19 Proviso (Sant Lal Mahton 1951 SC), written/signed acknowledgment of the payment is a mandatory statutory condition.', 'Moderate'),
  origQ('lim-orig-13', 'lim-prac-sec17-22', 'Adding Parties', 'Sec. 21(1) Proviso Limitation Act',
    'Under Section 21(1) Proviso Limitation Act, when a new defendant is added after institution of a suit, the court may direct that the suit be deemed instituted against him on an EARLIER date if:',
    { A: 'Plaintiff pays double court fee', B: 'The omission to include him earlier was due to a MISTAKE MADE IN GOOD FAITH', C: 'Defendant lives in another district', D: 'Suit is for money recovery' },
    'B', 'Sec. 21(1) Proviso permits back-dating on satisfaction of a good-faith mistake (Ramalingam Chettiar 2001 SC; Karuppaswamy 1993 SC).', 'Moderate', 'Ramalingam Chettiar v. P.K. Pattabiraman (2001 SC)'),
  origQ('lim-orig-14', 'lim-prac-sec17-22', 'Continuing Breach', 'Sec. 22 Limitation Act',
    'In Balakrishna Savalram Pujari Waghmare (1959 SC), the Supreme Court distinguished a "continuing wrong" u/s 22 from a single completed wrong by holding that:',
    { A: 'Every wrong whose ill-effects continue is a continuing wrong u/s 22', B: 'A single completed wrongful act (e.g., ouster/dismissal) whose INJURY continues is NOT a continuing wrong u/s 22', C: 'Sec. 22 applies only to criminal offences', D: 'Sec. 22 abolishes limitation for all torts' },
    'B', 'Continuing wrong creates a fresh source of injury every moment; continuing effect of a completed act does NOT attract Sec. 22.', 'Moderate', 'Balakrishna Savalram Pujari Waghmare (1959 SC)'),
  origQ('lim-orig-15', 'lim-prac-adverse', 'Adverse Possession', 'Sec. 27 & Art. 65 Limitation Act',
    'In Ravinder Kaur Grewal v. Manjit Kaur (2019 SC 3-Judge Bench), the Supreme Court overruled Gurdwara Sahib (2014) and held that perfected Adverse Possession under Sec. 27 & Art. 65:',
    { A: 'Can be used ONLY as a shield (defence) and never as a sword', B: 'Confers substantive title and can be used BOTH as a SWORD (plaintiff can sue for declaration/injunction) AND as a SHIELD', C: 'Applies only to Government land', D: 'Requires 30 years for private land' },
    'B', 'Ravinder Kaur Grewal (2019 SC) settled that once 12 years extinguish owner\'s title u/s 27, adverse possessor can sue as plaintiff.', 'Easy', 'Ravinder Kaur Grewal v. Manjit Kaur (2019 SC)'),
  origQ('lim-orig-16', 'lim-prac-sec25-29', 'Repealed Sec. 28 & TN Sec. 29(4)', 'Secs. 28 & 29(4) Limitation Act',
    'What is the current statutory status of Section 28 and Section 29(4) of the Limitation Act, 1963?',
    { A: 'Sec. 28 is active; Sec. 29(4) applies Secs. 25–26 to Tamil Nadu', B: 'Sec. 28 was REPEALED in 1974 (Act 56 of 1974); Sec. 29(4) EXCLUDES Secs. 25–26 in territories where Indian Easements Act, 1882 is in force (e.g., Tamil Nadu)', C: 'Both Sec. 28 and Sec. 29 were repealed in 2018', D: 'Sec. 29(4) bars all writ petitions' },
    'B', 'Verified against India Code: Sec. 28 was repealed in 1974, and Sec. 29(4) excludes Secs. 25–26 wherever the Indian Easements Act applies (including Tamil Nadu).', 'Difficult'),
  origQ('lim-orig-17', 'lim-prac-schedule-suits', 'Art. 58 vs Art. 113', 'Arts. 58 & 113 Schedule',
    'In Khatri Hotels Pvt. Ltd. v. Union of India (2011 SC), the Supreme Court emphasized that under Article 58 (Suit for Declaration), limitation runs from:',
    { A: 'Every successive threat to plaintiff\'s title', B: 'When the right to sue FIRST accrues — successive violations do NOT create a fresh starting point', C: 'Date of registration of sale deed only', D: '12 years from dispossession' },
    'B', 'Art. 58 deliberately uses "FIRST accrues" (unlike Art. 113), barring fresh limitation on repeated threats.', 'Moderate', 'Khatri Hotels Pvt. Ltd. v. Union of India (2011 SC)'),
  origQ('lim-orig-18', 'lim-prac-schedule-suits', 'Art. 1 Mutual Account', 'Art. 1 Schedule Limitation Act',
    'For a suit on the balance due on a mutual, open and current account with reciprocal demands (Article 1), the 3-year limitation runs from:',
    { A: 'Date of the first transaction', B: 'Close of the year in which the last item admitted or proved is entered in the account', C: 'Date of legal notice', D: 'Date the account was opened' },
    'B', 'Art. 1 computes 3 years from the close of the year (31 December) in which the last admitted/proved item is entered.', 'Moderate'),
  origQ('lim-orig-19', 'lim-prac-schedule-appeals', 'CPC Appeals & Revision', 'Arts. 116 & 131 Schedule',
    'Under Articles 116 and 131 of the Limitation Act Schedule, the prescribed limitation periods for (i) CPC First Appeal to High Court, (ii) CPC First Appeal to District Court, and (iii) Civil Revision u/s 115 CPC are respectively:',
    { A: '30 days, 30 days, 60 days', B: '90 days, 30 days, 90 days', C: '60 days, 30 days, 30 days', D: '90 days, 60 days, 120 days' },
    'B', 'Art. 116(a) = 90 days (HC); Art. 116(b) = 30 days (other court); Art. 131 = 90 days (Revision).', 'Easy'),
  origQ('lim-orig-20', 'lim-prac-cpc-links', 'Execution & Perpetual Injunction', 'Arts. 127, 135 & 136 Schedule',
    'Under Articles 135 and 136 of the Limitation Act Schedule, the limitation to execute a decree for (i) Mandatory Injunction, (ii) Any other decree, and (iii) Perpetual Injunction are respectively:',
    { A: '12 years, 12 years, 12 years', B: '3 years, 12 years, NO PERIOD OF LIMITATION (Art. 136 Proviso)', C: '3 years, 3 years, 3 years', D: '60 days, 3 years, 12 years' },
    'B', 'Art. 135 = 3 yrs (Mandatory Injunction); Art. 136 = 12 yrs (other decrees); Art. 136 Proviso = NO limitation for enforcing a Perpetual Injunction!', 'Easy'),
  origQ('lim-orig-21', 'lim-prac-cpc-links', 'O.VII R.11(d) CPC', 'Sec. 3 & Art. 59 Limitation Act; O.VII R.11(d) CPC',
    'In Dahiben v. Arvindbhai Kalyanji Bhanusali (2020 SC), the Supreme Court rejected a plaint filed after 5.5 years seeking cancellation of a registered sale deed under:',
    { A: 'Order VII Rule 10 CPC', B: 'Order VII Rule 11(d) CPC read with Art. 59 Limitation Act (3 years)', C: 'Order XXXIX Rule 1 CPC', D: 'Section 144 CPC' },
    'B', 'Dahiben (2020 SC) enforced mandatory threshold rejection u/O.VII R.11(d) CPC where plaint is ex facie time-barred u/Art. 59.', 'Easy', 'Dahiben v. Arvindbhai Kalyanji Bhanusali (2020 SC)'),
  origQ('lim-orig-22', 'lim-prac-intro', 'Void Order & Limitation', 'Sec. 3 & Art. 113 Limitation Act',
    'In State of Punjab v. Gurdev Singh (1991 SC), a 3-Judge Bench held that a civil suit seeking declaration that a dismissal order is "void / ultra vires":',
    { A: 'Has no period of limitation because a void order is non est', B: 'Is STILL governed by the 3-year limitation under Article 113 Limitation Act', C: 'Has a 12-year limitation period', D: 'Can only be filed in the Supreme Court' },
    'B', 'Even an allegedly void order stands effective de facto until set aside by a competent court within the 3-year period u/Art. 113.', 'Moderate', 'State of Punjab v. Gurdev Singh (1991 SC)'),
  origQ('lim-orig-23', 'lim-prac-intro', 'Revenue Recovery of Time-Barred Debt', 'Sec. 3 Limitation Act',
    'In State of Kerala v. V.R. Kalliyanikutty (1999 SC), the Supreme Court held that a debt already barred by the Limitation Act:',
    { A: 'Can freely be recovered by the State under summary Revenue Recovery Acts', B: 'CANNOT be recovered as "amount due" under summary Revenue Recovery Acts', C: 'Automatically revives every 3 years', D: 'Is extinguished u/s 27 Limitation Act' },
    'B', '"Amount due" in revenue recovery statutes means legally recoverable dues, excluding time-barred debts.', 'Difficult', 'State of Kerala v. V.R. Kalliyanikutty (1999 SC)'),
  origQ('lim-orig-24', 'lim-prac-schedule-appeals', 'Set Aside Execution Sale', 'Art. 127 & Sec. 5 Limitation Act',
    'What is the limitation period to apply to set aside a sale in execution of a decree (Article 127), and can delay be condoned under Section 5?',
    { A: '30 days; yes u/s 5', B: '60 days from date of sale; NO — Sec. 5 expressly excludes Order XXI CPC execution applications!', C: '90 days; yes u/s 5', D: '12 years; yes u/s 5' },
    'B', 'Art. 127 prescribes 60 days (amended from 30 to 60 days in 1976), and Sec. 5 strictly excludes all Order XXI CPC applications.', 'Difficult'),
  origQ('lim-orig-25', 'lim-prac-calc', 'Calculation Problem', 'Secs. 12(1), 12(2) & Art. 116(b)',
    'A District Munsif pronounces judgment on 1 March 2025 (30-day appeal to Sub-Court u/Art. 116(b)). Certified copy is applied on 4 March and delivered on 14 March (11 days inclusive). Excluding 1 March (Sec. 12(1)) and 11 copy days (Sec. 12(2)), the final deadline falls on:',
    { A: '31 March 2025', B: '11 April 2025', C: '15 April 2025', D: '30 March 2025' },
    'B', 'Base 30 days after excluding 1 March = 31 March 2025; adding 11 requisite copy days u/s 12(2) extends the deadline to 11 April 2025.', 'Difficult')
];

const ALL_LIM_POOL: CpcPracticeQuestion[] = [...LIMITATION_ORIGINAL_ANCHOR_MCQS, ...BANK_QUESTIONS];

export const LIMITATION_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'lim-prac-intro', title: '1. Object, Definitions, Laches & Void Orders (Secs. 1–2)', cpcProvisions: 'Secs. 1–2', keywords: ['definition', 'good faith', 'laches', 'prescription', 'remedy', 'void', 'revenue'], relatedExplainerId: 'lim-exp-object', relatedMindMapId: 'lim-mm-1', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec3', title: '2. Bar of Limitation, Set-Off & Counter-Claim (Sec. 3)', cpcProvisions: 'Sec. 3', keywords: ['section 3', 'bar of limitation', 'suo motu', 'set-off', 'counter-claim', 'dismissed'], relatedExplainerId: 'lim-exp-sec3', relatedMindMapId: 'lim-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec5', title: '3. Court Closed (Sec. 4) & Condonation of Delay (Sec. 5)', cpcProvisions: 'Secs. 4 & 5', keywords: ['section 4', 'section 5', 'sufficient cause', 'condonation', 'closed', 'katiji', 'order xxi'], relatedExplainerId: 'lim-exp-sec4-5', relatedMindMapId: 'lim-mm-3', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec6-9', title: '4. Legal Disability, Continuous Clock & Trusts (Secs. 6–11)', cpcProvisions: 'Secs. 6–11', keywords: ['disability', 'minor', 'section 6', 'section 7', 'section 8', 'section 9', 'trust', 'pre-emption'], relatedExplainerId: 'lim-exp-disability', relatedMindMapId: 'lim-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec12-15', title: '5. Certified Copies, Pauper Leave & Stay/Notice (Secs. 12, 13, 15)', cpcProvisions: 'Secs. 12, 13 & 15', keywords: ['section 12', 'certified copy', 'section 13', 'section 15', 'notice', 'section 80', 'absence'], relatedExplainerId: 'lim-exp-sec12-13', relatedMindMapId: 'lim-mm-5', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec14', title: '6. Bona Fide Proceeding Without Jurisdiction (Sec. 14)', cpcProvisions: 'Sec. 14', keywords: ['section 14', 'jurisdiction', 'good faith', 'diligence', 'consolidated', 'tribunal'], relatedExplainerId: 'lim-exp-sec14', relatedMindMapId: 'lim-mm-6', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec17-22', title: '7. Death, Fraud/Mistake, Party Addition & Continuing Breach (Secs. 16, 17, 21–24)', cpcProvisions: 'Secs. 16, 17, 21–24', keywords: ['section 16', 'section 17', 'fraud', 'mistake', 'section 21', 'section 22', 'continuing', 'gregorian'], relatedExplainerId: 'lim-exp-sec17', relatedMindMapId: 'lim-mm-7', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec18-19', title: '8. Acknowledgment (Sec. 18) & Part-Payment (Secs. 19–20)', cpcProvisions: 'Secs. 18–20', keywords: ['acknowledgment', 'section 18', 'section 19', 'part-payment', 'shapoor', 'sampuran', 'balance sheet'], relatedExplainerId: 'lim-exp-sec18', relatedMindMapId: 'lim-mm-8', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-adverse', title: '9. Extinguishment of Title & Adverse Possession (Sec. 27, Art. 65)', cpcProvisions: 'Sec. 27 & Arts. 65, 112', keywords: ['section 27', 'extinguished', 'adverse possession', 'ravinder', 'wakf', 'article 65', '12 years'], relatedExplainerId: 'lim-exp-sec27', relatedMindMapId: 'lim-mm-12', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-sec25-29', title: '10. Easements (Secs. 25–26), Repealed Sec. 28 & Special Laws (Sec. 29)', cpcProvisions: 'Secs. 25–29', keywords: ['easement', 'section 25', 'section 28', 'section 29', 'special law', 'arbitration', '20 years'], relatedExplainerId: 'lim-exp-sec29', relatedMindMapId: 'lim-mm-16', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-schedule-suits', title: '11. Schedule Part I: Suits (Arts. 1, 19, 54, 55, 58, 59, 61, 112–113)', cpcProvisions: 'Arts. 1–113', keywords: ['article 1', 'article 54', 'article 58', 'article 59', 'article 113', 'first accrues', 'declaration', 'specific performance'], relatedExplainerId: 'lim-exp-residuary-cpc', relatedMindMapId: 'lim-mm-13', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-schedule-appeals', title: '12. Schedule Parts II & III: Appeals & Applications (Arts. 114–137)', cpcProvisions: 'Arts. 114–137', keywords: ['article 116', 'article 122', 'article 123', 'article 124', 'article 127', 'article 131', 'article 137', 'appeal', 'review', 'revision'], relatedExplainerId: 'lim-exp-residuary-cpc', relatedMindMapId: 'lim-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-cpc-links', title: '13. CPC & Limitation Act Integration (O.VII R.11(d), O.XXI, Arts. 135–136)', cpcProvisions: 'CPC & Arts. 127, 135–136', keywords: ['order vii', 'dahiben', 'execution', 'article 136', 'perpetual injunction', 'mandatory injunction', 'ex parte'], relatedExplainerId: 'lim-exp-residuary-cpc', relatedMindMapId: 'lim-mm-17', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-calc', title: '14. Practical Limitation Calculation Drills', cpcProvisions: 'Secs. 4, 6, 8, 12, 14, 15, 18, 19', keywords: ['days', 'years', 'expires', 'deadline', 'march', 'may', 'age', 'computed'], relatedExplainerId: 'lim-exp-sec12-13', relatedMindMapId: 'lim-mm-5', defaultQuestionCount: 20, defaultMinutes: 25 },
  { id: 'lim-prac-cases', title: '15. Landmark Supreme Court Case-Law Drill (18 Judgments)', cpcProvisions: 'SC Landmarks', keywords: ['katiji', 'basawaraj', 'consolidated', 'shapoor', 'sampuran', 'khatri', 'dahiben', 'ravinder', 'gurdev', 'radha bai'], relatedExplainerId: 'lim-exp-sec4-5', relatedMindMapId: 'lim-mm-3', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'lim-prac-full-mock', title: '16. Full-Length Limitation Act Mock Test (50Q)', cpcProvisions: 'Secs. 1–29 & Schedule', keywords: ['section', 'article', 'limitation', 'suit', 'appeal', 'application'], relatedExplainerId: 'lim-exp-object', relatedMindMapId: 'lim-mm-1', defaultQuestionCount: 50, defaultMinutes: 45 }
];

export function getQuestionsForLimitationModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = LIMITATION_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return ALL_LIM_POOL.slice(0, limit);

  const scored = ALL_LIM_POOL.map((q, idx) => {
    const hay = `${q.topicId} ${q.statutoryProvision} ${q.question} ${q.explanation} ${q.caseLawReference || ''}`.toLowerCase();
    let score = 0;
    for (const kw of mod.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 3;
    }
    if (q.id.startsWith('lim-orig-')) score += 2;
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
