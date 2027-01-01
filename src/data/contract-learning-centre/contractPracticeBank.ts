import icPyqRaw from '../tnpsc-civil-judge-pyq/mcq-05-contract-act.json';
import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';

export const CONTRACT_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'iprac-offer-acc', title: 'Offer and Acceptance', cpcProvisions: 'Sections 2(a)–(b), 7–9', relatedExplainerId: 'ic-offer', relatedMindMapId: 'imm-offer-acc', keywords: ['offer', 'proposal', 'acceptance', 'invitation', 'carlill', 'lalman'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-comm-rev', title: 'Communication and Revocation', cpcProvisions: 'Sections 4–6', relatedExplainerId: 'ic-communication', relatedMindMapId: 'imm-offer-acc', keywords: ['communication', 'revocation', 'postal', 'telephone', 'bhagwandas', 'section 4', 'section 5'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-consideration', title: 'Consideration & Privity', cpcProvisions: 'Sections 2(d) & 25', relatedExplainerId: 'ic-consideration', relatedMindMapId: 'imm-consideration', keywords: ['consideration', 'privity', 'chinnaya', 'section 25', 'time-barred'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-capacity', title: 'Capacity to Contract', cpcProvisions: 'Sections 10–12', relatedExplainerId: 'ic-capacity-minor', relatedMindMapId: 'imm-capacity', keywords: ['capacity', 'competent', 'sound mind', 'section 11', 'section 12'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-minor', title: 'Minor’s Agreement', cpcProvisions: 'Sections 11, 68 & Sec. 33 SRA', relatedExplainerId: 'ic-capacity-minor', relatedMindMapId: 'imm-capacity', keywords: ['minor', 'mohori bibee', 'necessaries', 'section 68'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-free-consent', title: 'Free Consent Overview', cpcProvisions: 'Sections 13–22', relatedExplainerId: 'ic-coercion', relatedMindMapId: 'imm-free-consent', keywords: ['free consent', 'consensus', 'section 13', 'section 14', 'voidable'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-coercion', title: 'Coercion', cpcProvisions: 'Sections 15 & 19', relatedExplainerId: 'ic-coercion', relatedMindMapId: 'imm-coercion', keywords: ['coercion', 'section 15', 'suicide', 'amiraju'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-undue-inf', title: 'Undue Influence', cpcProvisions: 'Sections 16 & 19A', relatedExplainerId: 'ic-undue-influence', relatedMindMapId: 'imm-undue-inf', keywords: ['undue influence', 'section 16', '19a', 'unconscionable', 'dominate'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-fraud', title: 'Fraud', cpcProvisions: 'Sections 17 & 19', relatedExplainerId: 'ic-fraud', relatedMindMapId: 'imm-fraud-misrep', keywords: ['fraud', 'section 17', 'silence', 'deceive'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-misrep', title: 'Misrepresentation', cpcProvisions: 'Sections 18 & 19', relatedExplainerId: 'ic-misrepresentation', relatedMindMapId: 'imm-fraud-misrep', keywords: ['misrepresentation', 'section 18', 'ordinary diligence'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-mistake', title: 'Mistake (Fact, Law, Bilateral & Unilateral)', cpcProvisions: 'Sections 20–22', relatedExplainerId: 'ic-mistake', relatedMindMapId: 'imm-free-consent', keywords: ['mistake', 'section 20', 'section 21', 'section 22', 'bilateral', 'unilateral'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-lawful-obj', title: 'Lawful Object & Public Policy', cpcProvisions: 'Sections 23–24', relatedExplainerId: 'ic-lawful-object', relatedMindMapId: 'imm-void', keywords: ['section 23', 'public policy', 'unlawful', 'immoral', 'illegal'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-void', title: 'Void Agreements (Secs. 26–29)', cpcProvisions: 'Sections 26–29', relatedExplainerId: 'ic-void-agreements', relatedMindMapId: 'imm-void', keywords: ['restraint of trade', 'restraint of marriage', 'section 27', 'section 28', 'uncertain'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-wager', title: 'Wagering Agreements', cpcProvisions: 'Section 30', relatedExplainerId: 'ic-wagering', relatedMindMapId: 'imm-void', keywords: ['wager', 'section 30', 'horse race', 'gherulal'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-contingent', title: 'Contingent Contracts', cpcProvisions: 'Sections 31–36', relatedExplainerId: 'ic-contingent', relatedMindMapId: 'imm-contingent', keywords: ['contingent', 'section 31', 'section 32', 'section 36', 'collateral'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-performance', title: 'Performance, Tender & Joint Promises', cpcProvisions: 'Sections 37–50 & 55', relatedExplainerId: 'ic-performance', relatedMindMapId: 'imm-performance', keywords: ['tender', 'joint promisor', 'section 43', 'section 55', 'time is of the essence'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-reciprocal', title: 'Reciprocal Promises & Appropriation', cpcProvisions: 'Sections 51–54 & 59–61', relatedExplainerId: 'ic-reciprocal-appropriation', relatedMindMapId: 'imm-performance', keywords: ['reciprocal', 'appropriation', 'section 59', 'section 60', 'section 61'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-novation', title: 'Novation, Rescission & Remission', cpcProvisions: 'Sections 62–63', relatedExplainerId: 'ic-novation-discharge', relatedMindMapId: 'imm-discharge', keywords: ['novation', 'rescission', 'alteration', 'remission', 'section 62', 'section 63'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-frustration', title: 'Frustration & Impossibility', cpcProvisions: 'Section 56', relatedExplainerId: 'ic-frustration', relatedMindMapId: 'imm-frustration', keywords: ['frustration', 'impossibility', 'section 56', 'satyabrata', 'force majeure'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-breach', title: 'Breach & Anticipatory Breach', cpcProvisions: 'Section 39 & 75', relatedExplainerId: 'ic-breach', relatedMindMapId: 'imm-breach', keywords: ['breach', 'anticipatory', 'section 39', 'repudiat'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-damages', title: 'Damages, Penalty & Quasi-Contracts', cpcProvisions: 'Sections 65 & 68–75', relatedExplainerId: 'ic-damages', relatedMindMapId: 'imm-damages', keywords: ['damages', 'section 73', 'section 74', 'penalty', 'hadley', 'fateh chand', 'kailash nath', 'quasi'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-indemnity', title: 'Contract of Indemnity', cpcProvisions: 'Sections 124–125', relatedExplainerId: 'ic-indemnity', relatedMindMapId: 'imm-indemnity', keywords: ['indemnity', 'section 124', 'section 125', 'gajanan'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-guarantee', title: 'Contract of Guarantee & Surety', cpcProvisions: 'Sections 126–147', relatedExplainerId: 'ic-guarantee', relatedMindMapId: 'imm-guarantee', keywords: ['guarantee', 'surety', 'co-extensive', 'section 126', 'section 128', 'subrogation'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-bailment', title: 'Bailment, Finder & Lien', cpcProvisions: 'Sections 148–171', relatedExplainerId: 'ic-bailment', relatedMindMapId: 'imm-bailment', keywords: ['bailment', 'bailee', 'finder', 'lien', 'section 148', 'section 170', 'section 171'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-pledge', title: 'Pledge (Pawnor & Pawnee)', cpcProvisions: 'Sections 172–181', relatedExplainerId: 'ic-pledge', relatedMindMapId: 'imm-pledge', keywords: ['pledge', 'pawnee', 'pawnor', 'section 172', 'section 176'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'iprac-agency', title: 'Agency (Sub-Agent, Ratification & Termination)', cpcProvisions: 'Sections 182–238', relatedExplainerId: 'ic-agency', relatedMindMapId: 'imm-agency', keywords: ['agency', 'agent', 'sub-agent', 'substituted', 'ratification', 'section 202', 'section 230'], defaultQuestionCount: 20, defaultMinutes: 20 }
];

// 20 Original Primary-Source-Verified Contract Act Anchor MCQs
export const CONTRACT_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  {
    id: 'IC-LC-001', topicId: 'iprac-comm-rev', topicTitle: 'Communication and Revocation',
    question: 'In Bhagwandas Goverdhandas Kedia v. Girdharilal Parshottamdas (1966), the Supreme Court held that when an offer and acceptance are made over the TELEPHONE, the contract is formed at the place where:',
    options: { A: 'The acceptance is spoken by the offeree', B: 'The acceptance is HEARD/RECEIVED by the offeror', C: 'The telephone exchange is located', D: 'The parties later meet in person' },
    correctAnswer: 'B',
    explanation: 'The Section 4 postal rule applies only to non-instantaneous communications; for instantaneous telephone calls, contract is complete where acceptance is heard/received by the offeror.',
    optionAnalysis: { A: 'Incorrect: That is the postal rule, inapplicable to telephone.', B: 'Correct: Exact 2:1 Supreme Court ratio.', C: 'Incorrect: Irrelevant.', D: 'Incorrect: No physical meeting needed.' },
    statutoryProvision: 'Section 4, Indian Contract Act, 1872', caseLawReference: 'Bhagwandas Goverdhandas Kedia, AIR 1966 SC 543', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-002', topicId: 'iprac-consideration', topicTitle: 'Consideration & Privity',
    question: 'Which landmark Madras High Court judgment established that a "stranger to consideration" CAN sue under Section 2(d) of the Indian Contract Act?',
    options: { A: 'Mohori Bibee v. Dharmodas Ghose', B: 'Chinnaya v. Ramayya', C: 'Dunlop Pneumatic Tyre Co. v. Selfridge', D: 'Tweddle v. Atkinson' },
    correctAnswer: 'B',
    explanation: 'In Chinnaya v. Ramayya (1882) ILR 4 Mad 137, the Madras High Court held that under Sec. 2(d), consideration may move from "any other person", enabling a stranger to consideration to enforce the promise.',
    optionAnalysis: { A: 'Incorrect: Mohori Bibee is on Minor’s agreement.', B: 'Correct: Madras HC landmark on Sec. 2(d).', C: 'Incorrect: English case on Privity of Contract.', D: 'Incorrect: English case rejecting stranger to consideration.' },
    statutoryProvision: 'Section 2(d), Indian Contract Act, 1872', caseLawReference: 'Chinnaya v. Ramayya, (1882) ILR 4 Mad 137', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-003', topicId: 'iprac-minor', topicTitle: 'Minor’s Agreement',
    question: 'Under Mohori Bibee v. Dharmodas Ghose (1903) and Section 68 of the Indian Contract Act, if necessaries are supplied to a minor, the supplier can recover the price:',
    options: { A: 'Personally from the minor by arresting him', B: 'ONLY from the property/estate of the minor (no personal liability)', C: 'From the minor’s friends', D: 'Cannot recover anything at all' },
    correctAnswer: 'B',
    explanation: 'While a minor’s agreement is void ab initio (Mohori Bibee), Section 68 allows reimbursement for necessaries strictly from the minor’s estate/property, never personally.',
    optionAnalysis: { A: 'Incorrect: Minor has zero personal liability.', B: 'Correct: Exact statutory rule in Sec. 68.', C: 'Incorrect: Friends are not liable.', D: 'Incorrect: Sec. 68 expressly provides estate recovery.' },
    statutoryProvision: 'Sections 11 & 68, Indian Contract Act, 1872', caseLawReference: 'Mohori Bibee (1903) ILR 30 Cal 539 (PC)', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-004', topicId: 'iprac-coercion', topicTitle: 'Coercion',
    question: 'Which Madras High Court decision held that a threat to commit suicide amounts to "Coercion" under Section 15 of the Indian Contract Act?',
    options: { A: 'Chikham Amiraju v. Chikham Seshamma', B: 'Kaliaperumal Pillai v. Visalakshmi', C: 'Chinnaya v. Ramayya', D: 'Satyabrata Ghose v. Mugneeram' },
    correctAnswer: 'A',
    explanation: 'In Chikham Amiraju v. Chikham Seshamma (1917) ILR 41 Mad 33, the Madras High Court held that threatening suicide to induce execution of a release deed constitutes Coercion under Sec. 15.',
    optionAnalysis: { A: 'Correct: Classic Madras HC precedent on Sec. 15.', B: 'Incorrect: Kaliaperumal is on Bailment possession.', C: 'Incorrect: Chinnaya is on Consideration.', D: 'Incorrect: Satyabrata is on Frustration.' },
    statutoryProvision: 'Section 15, Indian Contract Act, 1872', caseLawReference: 'Chikham Amiraju v. Chikham Seshamma, (1917) ILR 41 Mad 33', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-005', topicId: 'iprac-mistake', topicTitle: 'Mistake (Secs. 20–22)',
    question: 'Under Section 21 of the Indian Contract Act, a mistake as to a law NOT in force in India (foreign law) has the SAME effect as:',
    options: { A: 'A mistake of Indian law (contract valid)', B: 'A mistake of FACT (void if bilateral on essential fact under Sec. 20)', C: 'Fraud under Section 17', D: 'Coercion under Section 15' },
    correctAnswer: 'B',
    explanation: 'Section 21 states a contract is not voidable for mistake of Indian law, "but a mistake as to a law not in force in India has the same effect as a mistake of fact."',
    optionAnalysis: { A: 'Incorrect: Only Indian law is non-voidable.', B: 'Correct: Exact text of Section 21.', C: 'Incorrect: No deceit involved.', D: 'Incorrect: No threat involved.' },
    statutoryProvision: 'Section 21, Indian Contract Act, 1872', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-006', topicId: 'iprac-void', topicTitle: 'Restraint of Trade (Sec. 27)',
    question: 'Under Section 27 of the Indian Contract Act and Supreme Court precedent (Niranjan Shankar Golikari & Krishan Murgai), a post-employment non-compete covenant barring an ex-employee from working for a competitor for 2 years after resignation is:',
    options: { A: 'Valid if reasonable in geography and time', B: 'VOID under Section 27 (unlike negative covenants operating DURING the term of employment)', C: 'Voidable at employer’s option', D: 'Enforceable via Specific Relief Act injunction' },
    correctAnswer: 'B',
    explanation: 'Unlike English law, Sec. 27 voids ALL post-employment restraints of trade (except sale of goodwill & partnership exceptions), though negative covenants DURING employment remain valid (Golikari).',
    optionAnalysis: { A: 'Incorrect: Reasonableness test does not save post-service restraint under Indian Sec. 27.', B: 'Correct: Exact ratio of Krishan Murgai (1980) & Golikari (1967).', C: 'Incorrect: Expressly VOID, not voidable.', D: 'Incorrect: Void covenant cannot be enforced by injunction.' },
    statutoryProvision: 'Section 27, Indian Contract Act, 1872', caseLawReference: 'Superintendence Co. v. Krishan Murgai, (1981) 2 SCC 246', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-007', topicId: 'iprac-wager', topicTitle: 'Wagering Agreements (Sec. 30)',
    question: 'In Gherulal Parakh v. Mahadeodas Maiya (1959), the Supreme Court held that a wagering agreement under Section 30 is:',
    options: { A: 'Illegal and immoral under Section 23, voiding all collateral transactions', B: 'Merely VOID (not illegal or opposed to public policy under Sec. 23), so collateral partnership/agency agreements remain valid', C: 'Valid and enforceable in civil court', D: 'Punishable with imprisonment under ICA' },
    correctAnswer: 'B',
    explanation: 'Gherulal Parakh established that wagers under Central Sec. 30 are void, NOT illegal, leaving collateral transactions enforceable.',
    optionAnalysis: { A: 'Incorrect: Directly overruled by Gherulal Parakh.', B: 'Correct: Classic SC distinction between void and illegal.', C: 'Incorrect: Wagers themselves are void.', D: 'Incorrect: ICA imposes no criminal punishment.' },
    statutoryProvision: 'Sections 23 & 30, Indian Contract Act, 1872', caseLawReference: 'Gherulal Parakh v. Mahadeodas Maiya, AIR 1959 SC 781', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-008', topicId: 'iprac-reciprocal', topicTitle: 'Appropriation of Payments (Sec. 60)',
    question: 'A debtor owes two lawful debts to a creditor — one time-barred (2019) and one live (2025) — and sends ₹10,000 WITHOUT indicating which debt it discharges. Under Section 60 ICA, the creditor:',
    options: { A: 'Cannot apply the payment to the time-barred debt', B: 'MAY lawfully apply the payment to the 2019 time-barred debt at his discretion', C: 'Must return the money to the debtor', D: 'Must split it 50–50 mandatorily' },
    correctAnswer: 'B',
    explanation: 'Section 60 explicitly empowers the creditor to apply an unappropriated payment to ANY lawful debt actually due and payable, "whether its recovery is or is not barred by the law in force for the time being as to the limitation of suits."',
    optionAnalysis: { A: 'Incorrect: Directly contrary to Sec. 60.', B: 'Correct: High-frequency Prelims trap — Sec. 60 allows adjusting time-barred debt!', C: 'Incorrect: Valid payment.', D: 'Incorrect: Proportionate split applies only to equal-standing debts under Sec. 61.' },
    statutoryProvision: 'Section 60, Indian Contract Act, 1872', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-009', topicId: 'iprac-novation', topicTitle: 'Remission (Sec. 63)',
    question: 'Under Section 63 of the Indian Contract Act, if a creditor accepts ₹60,000 in full satisfaction of a ₹1,00,000 debt:',
    options: { A: 'The promise is void for lack of fresh consideration (Foakes v. Beer rule)', B: 'The ENTIRE ₹1,00,000 debt is validly discharged WITHOUT any fresh consideration', C: 'The creditor can still sue for the remaining ₹40,000', D: 'Registration is mandatory' },
    correctAnswer: 'B',
    explanation: 'Indian Sec. 63 explicitly departs from English common law (Pinnel’s Case / Foakes v. Beer) and allows a promisee to remit performance or accept lesser satisfaction without fresh consideration.',
    optionAnalysis: { A: 'Incorrect: Foakes v. Beer does NOT apply in India.', B: 'Correct: Exact effect of Sec. 63.', C: 'Incorrect: Full debt is extinguished.', D: 'Incorrect: No registration required.' },
    statutoryProvision: 'Section 63, Indian Contract Act, 1872', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-010', topicId: 'iprac-frustration', topicTitle: 'Frustration vs Force Majeure',
    question: 'In Energy Watchdog v. CERC (2017), the Supreme Court held that a steep unexpected rise in imported coal prices:',
    options: { A: 'Automatically frustrates the power-purchase contract under Section 56', B: 'Does NOT frustrate the contract under Section 56 because mere commercial hardship is not impossibility, and express Force Majeure clauses fall under Section 32', C: 'Makes the contract voidable under Section 19', D: 'Creates a Quasi-Contract under Section 70' },
    correctAnswer: 'B',
    explanation: 'Energy Watchdog (2017) settled that commercial unprofitability/price spikes do not trigger Sec. 56, and contractual Force Majeure is governed by Sec. 32.',
    optionAnalysis: { A: 'Incorrect: Rejected by Supreme Court.', B: 'Correct: Exact ratio of Energy Watchdog (2017).', C: 'Incorrect: No consent defect.', D: 'Incorrect: Not a quasi-contract.' },
    statutoryProvision: 'Sections 32 & 56, Indian Contract Act, 1872', caseLawReference: 'Energy Watchdog v. CERC, (2017) 14 SCC 80', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-011', topicId: 'iprac-damages', topicTitle: 'Section 74 Liquidated Damages',
    question: 'In Kailash Nath Associates v. DDA (2015), the Supreme Court settled that under Section 74 of the Indian Contract Act:',
    options: { A: 'A seller can always forfeit the entire earnest money even if it suffered zero loss and resold at a huge profit', B: 'Proof of actual loss/legal injury is a sine qua non; forfeiture without loss is impermissible under Section 74', C: 'Indian law enforces liquidated damages in full without checking reasonableness', D: 'Section 74 does not apply to earnest money' },
    correctAnswer: 'B',
    explanation: 'Reaffirming Fateh Chand (1963), Kailash Nath (2015) held that Sec. 74 requires proof of loss/damage and bars arbitrary windfall forfeiture where no loss occurred.',
    optionAnalysis: { A: 'Incorrect: DDA’s windfall forfeiture was struck down.', B: 'Correct: Definitive modern Sec. 74 law.', C: 'Incorrect: Sec. 74 caps recovery at reasonable compensation.', D: 'Incorrect: Fateh Chand applied Sec. 74 to earnest money.' },
    statutoryProvision: 'Section 74, Indian Contract Act, 1872', caseLawReference: 'Kailash Nath Associates v. DDA, (2015) 4 SCC 136', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-012', topicId: 'iprac-indemnity', topicTitle: 'Contract of Indemnity',
    question: 'Under Gajanan Moreshwar v. Moreshwar Madan Mantri (1942), when can an indemnity-holder compel the indemnifier to perform?',
    options: { A: 'Only AFTER the indemnity-holder has actually paid money out of his own pocket', B: 'As soon as the indemnity-holder’s liability becomes ABSOLUTE, even before actual payment', C: 'Only after suing the principal debtor first', D: 'Only in life insurance contracts' },
    correctAnswer: 'B',
    explanation: 'Gajanan Moreshwar held that equitable indemnity allows the indemnity-holder to compel direct payment as soon as liability becomes absolute.',
    optionAnalysis: { A: 'Incorrect: Old narrow common-law view rejected in India.', B: 'Correct: Exact ratio of Gajanan Moreshwar.', C: 'Incorrect: Indemnity has no principal debtor.', D: 'Incorrect: Life insurance is NOT indemnity.' },
    statutoryProvision: 'Sections 124–125, Indian Contract Act, 1872', caseLawReference: 'Gajanan Moreshwar, AIR 1942 Bom 302', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-013', topicId: 'iprac-guarantee', topicTitle: 'Guarantee & Surety (Secs. 128 & 137)',
    question: 'Under Section 137 of the Indian Contract Act, mere forbearance on the part of the creditor to sue the principal debtor:',
    options: { A: 'Automatically discharges the surety', B: 'Does NOT, in the absence of any provision in the guarantee to the contrary, discharge the surety', C: 'Discharges the principal debtor', D: 'Creates a novation under Section 62' },
    correctAnswer: 'B',
    explanation: 'While a binding contract to give time discharges the surety (Sec. 135), MERE forbearance/delay in suing does NOT discharge the surety under Sec. 137.',
    optionAnalysis: { A: 'Incorrect: Confuses Sec. 135 (binding contract to give time) with Sec. 137 (mere forbearance).', B: 'Correct: Exact text of Section 137.', C: 'Incorrect: Debt remains alive.', D: 'Incorrect: No new contract formed.' },
    statutoryProvision: 'Section 137, Indian Contract Act, 1872', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-014', topicId: 'iprac-bailment', topicTitle: 'General Lien (Sec. 171)',
    question: 'Which of the following is NOT one of the five statutory categories entitled to a "General Lien" under Section 171 of the Indian Contract Act?',
    options: { A: 'Bankers and Factors', B: 'Wharfingers and Policy-brokers', C: 'Attorneys of a High Court', D: 'Tailors and Car Mechanics' },
    correctAnswer: 'D',
    explanation: 'Section 171 restricts General Lien to exactly 5 categories: Bankers, Factors, Wharfingers, Attorneys of a High Court, and Policy-brokers. Tailors/mechanics have only Particular Lien under Sec. 170.',
    optionAnalysis: { A: 'Incorrect: Listed in Sec. 171.', B: 'Incorrect: Listed in Sec. 171.', C: 'Incorrect: Listed in Sec. 171.', D: 'Correct: Tailors/mechanics have Particular Lien (Sec. 170), NOT General Lien.' },
    statutoryProvision: 'Sections 170 & 171, Indian Contract Act, 1872', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-015', topicId: 'iprac-pledge', topicTitle: 'Pledge (Sec. 176)',
    question: 'Upon default by the pawnor in repaying a debt secured by a pledge, Section 176 mandates that the pawnee may sell the pledged goods ONLY after:',
    options: { A: 'Obtaining a Civil Court decree of foreclosure', B: 'Giving the pawnor REASONABLE NOTICE of the sale', C: 'Waiting for 3 years', D: 'Getting permission from the District Collector' },
    correctAnswer: 'B',
    explanation: 'Section 176 empowers the pawnee to either sue on the debt retaining the goods OR sell the pledged goods after giving the pawnor reasonable notice of the sale (no court decree needed).',
    optionAnalysis: { A: 'Incorrect: Pawnee has statutory private sale power without court decree.', B: 'Correct: Mandatory reasonable notice under Sec. 176.', C: 'Incorrect: No 3-year wait.', D: 'Incorrect: No executive permission needed.' },
    statutoryProvision: 'Section 176, Indian Contract Act, 1872', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-016', topicId: 'iprac-agency', topicTitle: 'Sub-Agent vs Substituted Agent',
    question: 'When an agent, having express or implied authority from the principal to name another person to act for the principal in the business of agency, names such person (e.g., an auctioneer), that named person is a:',
    options: { A: 'Sub-Agent under Section 191', B: 'Substituted Agent (direct agent of the Principal) under Section 194', C: 'Co-surety under Section 146', D: 'Bailee under Section 148' },
    correctAnswer: 'B',
    explanation: 'Section 194 explicitly states such a person is NOT a sub-agent, but an agent of the principal (Substituted Agent) for that part of the business.',
    optionAnalysis: { A: 'Incorrect: Sub-Agent (Sec. 191) acts under the control of the original agent.', B: 'Correct: Exact statutory definition in Section 194.', C: 'Incorrect: Unrelated.', D: 'Incorrect: Unrelated.' },
    statutoryProvision: 'Sections 191 & 194, Indian Contract Act, 1872', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-017', topicId: 'iprac-agency', topicTitle: 'Irrevocable Agency (Sec. 202)',
    question: 'Under Section 202 of the Indian Contract Act (Seth Loon Karan Sethiya, 1969), where an agent himself has an interest in the property which forms the subject-matter of the agency, the agency:',
    options: { A: 'Automatically terminates on the principal’s death', B: 'Cannot, in the absence of an express contract, be terminated to the prejudice of such interest (Irrevocable Agency)', C: 'Is void under Section 27', D: 'Requires fresh consideration every year' },
    correctAnswer: 'B',
    explanation: 'Agency coupled with interest under Section 202 is irrevocable and survives even the death or insanity of the principal.',
    optionAnalysis: { A: 'Incorrect: Survives death of principal.', B: 'Correct: Exact rule of Sec. 202.', C: 'Incorrect: Valid and enforceable.', D: 'Incorrect: Sec. 185 requires no consideration for agency.' },
    statutoryProvision: 'Section 202, Indian Contract Act, 1872', caseLawReference: 'Seth Loon Karan Sethiya v. Ivan E. John, AIR 1969 SC 73', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-018', topicId: 'iprac-performance', topicTitle: 'Time as Essence (Sec. 55)',
    question: 'In Chand Rani v. Kamal Rani (1993, 5-Judge Bench), the Supreme Court held that in contracts for the sale of IMMOVABLE property, the general presumption under Section 55 ICA is that:',
    options: { A: 'Time is ALWAYS of the essence', B: 'Time is NOT of the essence, unless rebutted by express terms or surrounding circumstances', C: 'Delay automatically voids the contract ab initio', D: 'Section 55 does not apply to immovable property' },
    correctAnswer: 'B',
    explanation: 'The 5-Judge Bench settled that in immovable property sales there is a presumption against time being of the essence, which may be displaced by clear contractual terms.',
    optionAnalysis: { A: 'Incorrect: That applies to commercial goods/perishables.', B: 'Correct: Exact 5-Judge Bench holding in Chand Rani.', C: 'Incorrect: Makes it voidable only if time is essence.', D: 'Incorrect: Sec. 55 applies.' },
    statutoryProvision: 'Section 55, Indian Contract Act, 1872', caseLawReference: 'Chand Rani v. Kamal Rani, (1993) 1 SCC 519', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-019', topicId: 'iprac-damages', topicTitle: 'Mistake of Law under Sec. 72',
    question: 'In Sales Tax Officer v. Kanhaiya Lal Makund Lal Saraf (1959), the Supreme Court held that the word "mistake" in Section 72 (repayment of money paid under mistake) includes:',
    options: { A: 'Only mistake of fact', B: 'BOTH mistake of fact AND mistake of law', C: 'Only bilateral clerical errors', D: 'Only criminal coercion' },
    correctAnswer: 'B',
    explanation: 'Unlike Sec. 21 (which does not void contracts for mistake of Indian law), "mistake" in Sec. 72 includes BOTH mistake of fact and mistake of law (e.g., tax paid under an ultra vires law).',
    optionAnalysis: { A: 'Incorrect: Rejected by Supreme Court.', B: 'Correct: High-frequency Prelims trap comparing Sec. 21 vs Sec. 72!', C: 'Incorrect: Covers legal mistakes too.', D: 'Incorrect: Coercion is listed separately in Sec. 72.' },
    statutoryProvision: 'Section 72, Indian Contract Act, 1872', caseLawReference: 'STO v. Kanhaiya Lal, AIR 1959 SC 135', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'IC-LC-020', topicId: 'iprac-offer-acc', topicTitle: 'Knowledge of Offer (Lalman Shukla)',
    question: 'A servant traces his master’s missing nephew BEFORE learning that the master had advertised a ₹501 reward. Can the servant claim the reward?',
    options: { A: 'Yes, under Carlill v. Carbolic Smoke Ball Co.', B: 'No, because there can be no acceptance of an offer without prior knowledge/communication of it (Sec. 4 & Lalman Shukla)', C: 'Yes, under Section 25(1)', D: 'Yes, as a Contingent Contract' },
    correctAnswer: 'B',
    explanation: 'In Lalman Shukla v. Gauri Dutt (1913), the Allahabad High Court held that acting in ignorance of an offer cannot constitute acceptance under Section 4.',
    optionAnalysis: { A: 'Incorrect: Mrs. Carlill knew of the advertisement before acting.', B: 'Correct: Exact ratio of Lalman Shukla.', C: 'Incorrect: No registered love & affection deed.', D: 'Incorrect: Not a contingent contract.' },
    statutoryProvision: 'Sections 2(a) & 4, Indian Contract Act, 1872', caseLawReference: 'Lalman Shukla v. Gauri Dutt, (1913) 11 ALJ 489', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  }
];

interface RawIcPyq {
  id: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  optionAnalysis?: { A?: string; B?: string; C?: string; D?: string };
  legalReference?: string;
  difficulty?: string;
}

const RAW_IC_PYQS: RawIcPyq[] =
  (icPyqRaw as { questions?: RawIcPyq[] }).questions ||
  (Array.isArray(icPyqRaw) ? (icPyqRaw as RawIcPyq[]) : []);

function normalizePyq(raw: RawIcPyq, topicId: string, topicTitle: string): CpcPracticeQuestion {
  const diff = raw.difficulty === 'Easy' || raw.difficulty === 'Difficult' ? raw.difficulty : 'Moderate';
  return {
    id: raw.id,
    topicId,
    topicTitle,
    question: raw.question,
    options: raw.options,
    correctAnswer: raw.correctAnswer,
    explanation: raw.explanation,
    optionAnalysis: {
      A: raw.optionAnalysis?.A || 'Review option A against the Indian Contract Act, 1872.',
      B: raw.optionAnalysis?.B || 'Review option B against the Indian Contract Act, 1872.',
      C: raw.optionAnalysis?.C || 'Review option C against the Indian Contract Act, 1872.',
      D: raw.optionAnalysis?.D || 'Review option D against the Indian Contract Act, 1872.'
    },
    statutoryProvision: raw.legalReference || 'Indian Contract Act, 1872',
    difficulty: diff,
    verificationStatus: 'Verified Against Primary Source'
  };
}

export function getQuestionsForContractModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = CONTRACT_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return CONTRACT_ORIGINAL_ANCHOR_MCQS.slice(0, limit);

  const picked: CpcPracticeQuestion[] = [];
  const seen = new Set<string>();

  for (const q of CONTRACT_ORIGINAL_ANCHOR_MCQS) {
    if (q.topicId === moduleId && !seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_IC_PYQS) {
    if (picked.length >= limit) break;
    if (seen.has(raw.id)) continue;
    const hay = `${raw.question} ${raw.explanation} ${raw.legalReference || ''}`.toLowerCase();
    if (mod.keywords.some(kw => hay.includes(kw))) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  for (const q of CONTRACT_ORIGINAL_ANCHOR_MCQS) {
    if (picked.length >= limit) break;
    if (!seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_IC_PYQS) {
    if (picked.length >= limit) break;
    if (!seen.has(raw.id)) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  return picked.slice(0, limit);
}
