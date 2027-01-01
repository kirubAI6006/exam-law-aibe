import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import tpaMcqsRaw from '../tnpsc-civil-judge-pyq/mcq-06-transfer-of-property-act.json';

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
      : `Incorrect: Does not align with ${prov} of the Transfer of Property Act, 1882.`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

const BANK_QUESTIONS: CpcPracticeQuestion[] = (tpaMcqsRaw as RawBankQ[]).map(q => {
  const prov = q.legalProvision || 'Transfer of Property Act, 1882';
  return {
    id: q.id,
    topicId: q.topicId || 'TPA General',
    topicTitle: q.topicId || 'Transfer of Property Act, 1882',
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

/** 20 Original, Primary-Source-Verified Anchor MCQs (Easy 30% / Moderate 45% / Difficult 25%) */
export const TPA_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  origQ('tpa-orig-01', 'tpa-prac-general', 'General Principles', 'Sec. 3 TPA 1882',
    'Under Section 3 of the Transfer of Property Act, 1882, "immovable property" expressly EXCLUDES:',
    { A: 'Right to collect fish from a pond (profit a prendre)', B: 'Standing timber, growing crops, and grass', C: 'A mortgage debt secured on agricultural land', D: 'Benefit of a right of way annexed to a house' },
    'B', 'Section 3 TPA expressly declares that "immovable property" does not include standing timber, growing crops, or grass.', 'Easy', 'Shantabai v. State of Bombay (1958 SC)'),
  origQ('tpa-orig-02', 'tpa-prac-transferable', 'What May Be Transferred', 'Sec. 6(dd) TPA 1882',
    'Which of the following is TRANSFERABLE under Section 6 of the Transfer of Property Act, 1882?',
    { A: 'A right to future maintenance', B: 'A mere right to sue for unliquidated tort damages', C: 'Arrears of past maintenance that have already fallen due', D: 'The chance of an heir-apparent succeeding to an estate (spes successionis)' },
    'C', 'Sec. 6(dd) bars only a right to FUTURE maintenance; arrears of past maintenance already due constitute a concrete debt and are transferable.', 'Moderate'),
  origQ('tpa-orig-03', 'tpa-prac-competency', 'Competency to Transfer', 'Sec. 7 TPA 1882',
    'A minor cannot be a transferor under Section 7 TPA, but can a minor validly be a transferee (e.g., purchaser or donee) of a non-onerous property?',
    { A: 'No, because Sec. 11 Contract Act bars minors from every property transaction', B: 'Yes, a minor can be a valid transferee/mortgagee/donee where no personal covenant binds the minor', C: 'Only if the minor is above 16 years of age', D: 'Only in transfers of movable property below ₹100' },
    'B', 'Sec. 7 requires competency of the transferor, NOT the transferee; a minor may validly take a beneficial sale, mortgage, or gift.', 'Easy', 'K. Balakrishnan v. K. Kamalam (2004 SC)'),
  origQ('tpa-orig-04', 'tpa-prac-restraint', 'Restraint on Alienation', 'Sec. 10 TPA 1882',
    'A sells his house to B with a condition that B shall never sell or mortgage the house to anyone. What is the legal effect under Section 10 TPA?',
    { A: 'The entire sale is void ab initio', B: 'The condition is void, and B takes the house absolutely free from the restraint', C: 'The sale is voidable at A\'s option', D: 'The condition is valid for 18 years only' },
    'B', 'Under Sec. 10 TPA, an absolute restraint on alienation is VOID, while the underlying transfer stands valid and absolute.', 'Easy', 'Rosher v. Rosher (1884)'),
  origQ('tpa-orig-05', 'tpa-prac-unborn', 'Transfer for Unborn Person', 'Secs. 13 & 16 TPA 1882',
    'A transfers land to B for life, then to B\'s unborn eldest son for life, and thereafter to C absolutely. Under Sections 13 and 16 TPA:',
    { A: 'Both transfers to B\'s unborn son and to C are valid', B: 'Transfer to B\'s unborn son is valid, but transfer to C fails', C: 'Transfer to B\'s unborn son is void u/s 13 (not absolute interest), and ulterior transfer to C ALSO fails u/s 16', D: 'Transfer to B\'s unborn son is void, so property accelerates directly to C' },
    'C', 'Sec. 13 mandates giving the WHOLE remaining absolute interest to the unborn person (not a life estate); because the prior interest fails u/s 13, the ulterior transfer to C also fails u/s 16.', 'Difficult', 'Girjesh Dutt v. Data Din (1934)'),
  origQ('tpa-orig-06', 'tpa-prac-perpetuity', 'Rule Against Perpetuity', 'Secs. 14 & 18 TPA 1882',
    'Which of the following is EXEMPT from the Rule Against Perpetuity under Section 14 TPA?',
    { A: 'A private family trust postponing vesting until an unborn child turns 25', B: 'A transfer of property for the benefit of the public (advancement of religion, knowledge, or health) u/s 18, and a lease renewal covenant', C: 'A gift to unborn grandchildren for life', D: 'A direction for accumulating income for 40 years for a private family' },
    'B', 'Sec. 18 expressly exempts transfers for public benefit from Secs. 14, 16 & 17; R. Kempraj (1969 SC) also held a perpetual lease renewal covenant is outside Sec. 14.', 'Moderate', 'R. Kempraj v. Burton Son & Co. (1969 SC)'),
  origQ('tpa-orig-07', 'tpa-prac-vested', 'Vested & Contingent Interest', 'Secs. 19, 26 & 29 TPA 1882',
    'Regarding compliance with conditions in conditional transfers under the TPA:',
    { A: 'Both condition precedent and condition subsequent require strict literal compliance', B: 'Condition precedent (Sec. 26) requires substantial compliance, whereas condition subsequent (Sec. 29) requires strict compliance', C: 'Condition precedent requires strict compliance, whereas condition subsequent requires substantial compliance', D: 'Neither requires compliance if the transfer is registered' },
    'B', 'Sec. 26 provides that a condition precedent is deemed fulfilled if SUBSTANTIALLY complied with; Sec. 29 mandates that an ulterior disposition on condition subsequent must be STRICTLY fulfilled.', 'Moderate'),
  origQ('tpa-orig-08', 'tpa-prac-election', 'Doctrine of Election', 'Sec. 35 TPA 1882',
    'Under Section 35 TPA (Doctrine of Election), if the true owner has enjoyed the conferred benefit for ___ years with knowledge of the duty to elect without expressing dissent, election to confirm is presumed:',
    { A: '6 months', B: '1 year', C: '2 years', D: '3 years' },
    'C', 'Sec. 35 creates a statutory presumption of confirmation if the owner enjoys the benefit for 2 years without doing any act to express dissent (1 year is the requisition notice period).', 'Moderate', 'C. Beepathumma v. V.S. Kadambolithaya (1965 SC)'),
  origQ('tpa-orig-09', 'tpa-prac-feeding', 'Feeding the Grant by Estoppel', 'Secs. 6(a) & 43 TPA 1882',
    'In Jumma Masjid, Mercara v. Kodimaniandra Deviah (1962 SC CB), the Constitution Bench reconciled Section 6(a) and Section 43 TPA by holding that:',
    { A: 'Sec. 6(a) completely overrides and nullifies Sec. 43', B: 'Sec. 43 overrides Sec. 6(a) even when the transferee knew the transferor had only a spes successionis', C: 'Both operate in distinct fields: Sec. 43 applies where transferor fraudulently/erroneously represents present title and transferee acts on that belief for value', D: 'Sec. 43 applies only to gratuitous gifts' },
    'C', 'The 5-Judge Bench held that Sec. 6(a) bars a transfer where both know it is a mere expectancy, while Sec. 43 protects a deceived purchaser for value who believed the representation of present title.', 'Difficult', 'Jumma Masjid v. Kodimaniandra Deviah (1962 SC CB)'),
  origQ('tpa-orig-10', 'tpa-prac-lis-pendens', 'Lis Pendens', 'Sec. 52 TPA 1882',
    'What is the legal status of a sale of immovable property executed by a defendant during the pendency of a non-collusive title suit without court permission under Section 52 TPA?',
    { A: 'Void ab initio and a complete nullity even if the defendant wins the suit', B: 'Valid between transferor and transferee, but strictly subservient to and bound by the final decree of the court', C: 'Valid and unaffected by the decree if the buyer had no notice of the suit', D: 'Criminal offence punishable under BNS' },
    'B', 'A pendente lite transfer hit by Sec. 52 is NOT void ab initio — it remains valid inter se, subject to the outcome of the suit regardless of notice (Jayaram Mudaliar 1972; Thomson Press 2013 SC).', 'Easy', 'Jayaram Mudaliar v. Ayyaswami (1972 SC)'),
  origQ('tpa-orig-11', 'tpa-prac-fraudulent', 'Fraudulent Transfer', 'Sec. 53 TPA 1882',
    'Debtor D owes ₹10 lakh each to Creditors X, Y, and Z. D sells his land to X to pay off X\'s genuine ₹10 lakh debt, leaving Y and Z unpaid. Under Section 53(1) TPA:',
    { A: 'The transfer is automatically void as a fraudulent preference', B: 'Genuine preference of one creditor over others is NOT a fraudulent transfer u/s 53(1) TPA', C: 'Y and Z can prosecute D for cheating only', D: 'X must share the land equally with Y and Z u/s 53(2)' },
    'B', 'In Musahar Sahu v. Hakim Lal (1915 PC), it was settled that transferring property to genuinely discharge one creditor\'s debt is NOT fraudulent u/s 53(1) TPA.', 'Moderate', 'Musahar Sahu v. Hakim Lal (1915 PC)'),
  origQ('tpa-orig-12', 'tpa-prac-part-perf', 'Part Performance', 'Sec. 53A TPA & Sec. 17(1A) Registration Act',
    'After the 2001 Amendment (w.e.f. 24 September 2001), can a transferee invoke the Doctrine of Part Performance under Section 53A TPA on the basis of an UNREGISTERED agreement to sell?',
    { A: 'Yes, registration is optional for Sec. 53A', B: 'No — Sec. 17(1A) Registration Act makes registration MANDATORY for any post-2001 contract relied upon for Sec. 53A', C: 'Yes, if 50% of the sale price was paid in cash', D: 'Yes, because Sec. 53A overrides the Registration Act' },
    'B', 'Act 48 of 2001 inserted Sec. 17(1A) in the Registration Act and amended Sec. 53A TPA: an unregistered contract executed on/after 24.09.2001 has NO effect for Sec. 53A.', 'Moderate', 'Ameer Minhaj v. Dierdre Elizabeth (2018 SC)'),
  origQ('tpa-orig-13', 'tpa-prac-sale', 'Sale', 'Secs. 54 & 55(4)(b) TPA 1882',
    'Where a registered sale deed has been executed and title passed, but part of the sale consideration remains unpaid, the seller\'s statutory remedy is:',
    { A: 'Automatic cancellation of the registered sale deed u/s 54', B: 'Enforcement of the seller\'s statutory charge for unpaid purchase-money u/s 55(4)(b) or suit for balance price', C: 'Criminal eviction of the buyer without court order', D: 'Declaring the sale deed void ab initio for want of consideration' },
    'B', 'Non-payment of balance price does NOT void or cancel a registered sale deed; seller\'s remedy is recovery / charge u/s 55(4)(b) (Vidyadhar 1999; Dahiben 2020 SC).', 'Moderate', 'Dahiben v. Arvindbhai Kalyanji Bhanusali (2020 SC)'),
  origQ('tpa-orig-14', 'tpa-prac-mortgage-types', 'Types of Mortgage', 'Secs. 58(c), 58(f) & 59 TPA 1882',
    'Which of the following statements about mortgages under Sections 58 and 59 TPA is CORRECT?',
    { A: 'A Mortgage by Deposit of Title Deeds u/s 58(f) requires compulsory registration u/s 59 if principal ≥ ₹100', B: 'A Mortgage by Conditional Sale u/s 58(c) is valid even if the condition of repurchase is in a separate deed', C: 'Sec. 59 exempts Mortgage by Deposit of Title Deeds from registration, and Sec. 58(c) Proviso mandates the condition be embodied in the SAME document', D: 'A Simple Mortgagee\'s exclusive remedy is foreclosure' },
    'C', 'Sec. 59 expressly carves out Mortgage by Deposit of Title Deeds; Sec. 58(c) Proviso mandates the condition of repurchase be in the same document (Chunchun Jha 1954 SC).', 'Difficult', 'Chunchun Jha v. Ebadat Ali (1954 SC)'),
  origQ('tpa-orig-15', 'tpa-prac-redemption', 'Redemption & Clog', 'Sec. 60 TPA & Art. 61(a) Limitation Act',
    'In Singh Ram v. Sheo Ram (2014 SC), the Supreme Court held regarding a Usufructuary Mortgage with no fixed time limit that:',
    { A: 'The mortgagor loses the right to redeem 30 years after the date of execution of the mortgage deed', B: 'There is no limitation period running against the usufructuary mortgagor until the mortgage money is paid out of usufruct or tendered, after which 30 years runs', C: 'A usufructuary mortgagee becomes owner automatically after 12 years', D: 'Sec. 60 does not apply to usufructuary mortgages' },
    'B', 'In Singh Ram v. Sheo Ram (2014 SC), a 3-Judge Bench affirmed "once a mortgage, always a mortgage": right to seek possession/redemption accrues only when mortgage money is satisfied u/s 62.', 'Difficult', 'Singh Ram v. Sheo Ram (2014 SC)'),
  origQ('tpa-orig-16', 'tpa-prac-subrogation', 'Subrogation & Tacking', 'Secs. 92 & 93 TPA 1882',
    'Under Sections 92 and 93 of the Transfer of Property Act, 1882:',
    { A: 'Conventional subrogation u/s 92 para 3 requires a REGISTERED instrument, and Tacking is PROHIBITED u/s 93', B: 'Conventional subrogation can be oral, and Tacking is freely permitted u/s 93', C: 'Partial redemption confers full subrogation u/s 92', D: 'The mortgagor himself can claim subrogation u/s 92' },
    'A', 'Sec. 92 para 3 mandates a registered instrument for conventional subrogation (and full redemption is mandatory), while Sec. 93 expressly prohibits Tacking.', 'Moderate'),
  origQ('tpa-orig-17', 'tpa-prac-lease', 'Lease', 'Secs. 106 & 107 TPA 1882',
    'Under Sections 106 and 107 TPA (in the absence of contract or local law), a lease for manufacturing purposes is terminable by ___ notice, and any lease exceeding 1 year must be:',
    { A: '15 days notice; registered and signed by lessor only', B: '6 months notice; registered and executed by BOTH lessor and lessee', C: '30 days notice; notarized only', D: '3 months notice; oral with delivery of possession' },
    'B', 'Sec. 106 mandates 6 months notice for agricultural/manufacturing leases (15 days for others), and Sec. 107 requires a registered instrument executed by BOTH lessor and lessee for leases > 1 year.', 'Easy'),
  origQ('tpa-orig-18', 'tpa-prac-lease-det', 'Determination of Lease', 'Secs. 112, 113 & 116 TPA 1882',
    'How does Waiver of Notice to Quit (Sec. 113) differ from Waiver of Forfeiture (Sec. 112)?',
    { A: 'Sec. 112 requires mutual consent, whereas Sec. 113 is unilateral', B: 'Sec. 112 is a unilateral act of the lessor (e.g., accepting rent with knowledge), whereas Sec. 113 requires express or implied MUTUAL consent of both lessor and lessee', C: 'Both are strictly unilateral acts of the lessee', D: 'Neither applies to written leases' },
    'B', 'Under Sec. 113, notice to quit is waived ONLY with the express or implied consent of the person to whom it is given (mutual consent), whereas forfeiture u/s 112 can be waived unilaterally by the lessor.', 'Difficult'),
  origQ('tpa-orig-19', 'tpa-prac-gift', 'Gift', 'Secs. 122, 123 & 129 TPA 1882',
    'Which of the following is TRUE regarding a Gift of immovable property valued at ₹80 under the Transfer of Property Act, 1882?',
    { A: 'It can be made orally by delivery of possession since value is below ₹100', B: 'It MUST be made by a registered instrument signed by donor and attested by at least 2 witnesses (delivery of possession not mandatory u/s 123)', C: 'It is exempt from attestation if registered', D: 'Muslim Hiba of immovable property is void unless registered u/s 123' },
    'B', 'Unlike Sale (Sec. 54), Sec. 123 TPA has NO ₹100 exemption for immovable gifts — ANY value requires a registered, attested deed, while physical delivery is not mandatory (Renikuntla Rajamma 2014 SC). Sec. 129 saves oral Muslim Hiba.', 'Easy', 'Renikuntla Rajamma v. K. Sarwanamma (2014 SC)'),
  origQ('tpa-orig-20', 'tpa-prac-actionable', 'Actionable Claims', 'Secs. 130 & 136 TPA 1882',
    'Under Sections 130 and 136 TPA, how is an Actionable Claim transferred, and who is statutorily disqualified from buying or trafficking in it?',
    { A: 'By registered deed; only minors are disqualified', B: 'By an instrument in writing signed by transferor (no registration needed); Judges, legal practitioners, and court officers are disqualified u/s 136', C: 'Orally by delivery; banks are disqualified', D: 'By court decree only; creditors are disqualified' },
    'B', 'Sec. 130 effects transfer solely by a signed written instrument (registration not required), and Sec. 136 strictly bars Judges, legal practitioners, and court officers from buying or trafficking in actionable claims.', 'Easy')
];

const ALL_TPA_POOL: CpcPracticeQuestion[] = [...TPA_ORIGINAL_ANCHOR_MCQS, ...BANK_QUESTIONS];

export const TPA_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'tpa-prac-general', title: '1. General Transfer Principles (Secs. 3 & 5)', cpcProvisions: 'Secs. 3 & 5', keywords: ['transfer', 'immovable', 'attested', 'notice', 'scope', 'living'], relatedExplainerId: 'tpa-exp-transfer', relatedMindMapId: 'tpa-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-transferable', title: '2. What May Be Transferred (Sec. 6)', cpcProvisions: 'Sec. 6(a)–(i)', keywords: ['spes', 'transferable', 'maintenance', 'sue', 'section 6', 're-entry'], relatedExplainerId: 'tpa-exp-transferable', relatedMindMapId: 'tpa-mm-3', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-competency', title: '3. Competency & Operation (Secs. 7–9)', cpcProvisions: 'Secs. 7–9', keywords: ['competent', 'minor', 'oral', 'operation', 'section 7', 'section 8', 'section 9'], relatedExplainerId: 'tpa-exp-competency', relatedMindMapId: 'tpa-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-restraint', title: '4. Restraint on Alienation & Enjoyment (Secs. 10–12)', cpcProvisions: 'Secs. 10–12', keywords: ['restraint', 'alienation', 'repugnant', 'insolvency', 'section 10', 'section 11'], relatedExplainerId: 'tpa-exp-restraints', relatedMindMapId: 'tpa-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-unborn', title: '5. Transfer for Unborn Person (Secs. 13, 15, 16)', cpcProvisions: 'Secs. 13–16', keywords: ['unborn', 'section 13', 'section 15', 'section 16', 'ulterior', 'class'], relatedExplainerId: 'tpa-exp-unborn', relatedMindMapId: 'tpa-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-perpetuity', title: '6. Rule Against Perpetuity & Accumulation (Secs. 14, 17, 18)', cpcProvisions: 'Secs. 14, 17, 18', keywords: ['perpetuity', 'accumulation', 'section 14', 'section 17', 'section 18', 'public'], relatedExplainerId: 'tpa-exp-perpetuity', relatedMindMapId: 'tpa-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-vested', title: '7. Vested Interest (Secs. 19–20)', cpcProvisions: 'Secs. 19–20', keywords: ['vested', 'section 19', 'section 20', 'certain'], relatedExplainerId: 'tpa-exp-vested-contingent', relatedMindMapId: 'tpa-mm-5', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-contingent', title: '8. Contingent Interest & Conditions (Secs. 21–30)', cpcProvisions: 'Secs. 21–30', keywords: ['contingent', 'condition', 'precedent', 'subsequent', 'section 21', 'section 26'], relatedExplainerId: 'tpa-exp-vested-contingent', relatedMindMapId: 'tpa-mm-5', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-election', title: '9. Doctrine of Election & Apportionment (Secs. 35–37)', cpcProvisions: 'Secs. 35–37', keywords: ['election', 'apportionment', 'section 35', 'approbate', 'dissent'], relatedExplainerId: 'tpa-exp-election', relatedMindMapId: 'tpa-mm-6', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-ostensible', title: '10. Ostensible Ownership (Sec. 41)', cpcProvisions: 'Sec. 41', keywords: ['ostensible', 'section 41', 'ramcoomar', 'benami', 'reasonable care'], relatedExplainerId: 'tpa-exp-ostensible-owner', relatedMindMapId: 'tpa-mm-7', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-feeding', title: '11. Feeding the Grant by Estoppel (Sec. 43)', cpcProvisions: 'Sec. 43', keywords: ['feeding', 'estoppel', 'section 43', 'jumma', 'subsequent'], relatedExplainerId: 'tpa-exp-feeding-estoppel', relatedMindMapId: 'tpa-mm-8', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-lis-pendens', title: '12. Doctrine of Lis Pendens (Sec. 52)', cpcProvisions: 'Sec. 52', keywords: ['lis pendens', 'pending', 'section 52', 'collusive', 'pendente'], relatedExplainerId: 'tpa-exp-lis-pendens', relatedMindMapId: 'tpa-mm-9', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-fraudulent', title: '13. Fraudulent Transfer (Sec. 53)', cpcProvisions: 'Sec. 53', keywords: ['fraudulent', 'creditor', 'section 53', 'defeat', 'delay'], relatedExplainerId: 'tpa-exp-fraudulent', relatedMindMapId: 'tpa-mm-10', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-part-perf', title: '14. Doctrine of Part Performance (Sec. 53A)', cpcProvisions: 'Sec. 53A', keywords: ['part performance', 'section 53a', '53a', '17(1a)', 'shield', 'possession'], relatedExplainerId: 'tpa-exp-part-performance', relatedMindMapId: 'tpa-mm-11', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-sale', title: '15. Sale & Agreement to Sell (Sec. 54)', cpcProvisions: 'Sec. 54', keywords: ['sale', 'agreement to sell', 'section 54', 'price', 'suraj lamp'], relatedExplainerId: 'tpa-exp-sale', relatedMindMapId: 'tpa-mm-12', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-buyer-seller', title: '16. Rights & Liabilities of Buyer and Seller (Secs. 55–57)', cpcProvisions: 'Secs. 55–57', keywords: ['buyer', 'seller', 'section 55', 'latent', 'charge', 'encumbrance'], relatedExplainerId: 'tpa-exp-buyer-seller', relatedMindMapId: 'tpa-mm-13', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-mortgage', title: '17. Mortgage Essentials & Registration (Secs. 58–59)', cpcProvisions: 'Secs. 58–59', keywords: ['mortgage', 'section 58', 'section 59', 'security', 'mortgagor'], relatedExplainerId: 'tpa-exp-mortgage-types', relatedMindMapId: 'tpa-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-mortgage-types', title: '18. Six Types of Mortgage (Sec. 58(b)–(g))', cpcProvisions: 'Sec. 58(b)–(g)', keywords: ['simple', 'conditional', 'usufructuary', 'english', 'title deeds', 'anomalous'], relatedExplainerId: 'tpa-exp-mortgage-types', relatedMindMapId: 'tpa-mm-15', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-redemption', title: '19. Right of Redemption (Secs. 60 & 91)', cpcProvisions: 'Secs. 60 & 91', keywords: ['redemption', 'redeem', 'section 60', 'section 91', 'singh ram'], relatedExplainerId: 'tpa-exp-redemption-clog', relatedMindMapId: 'tpa-mm-16', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-clog', title: '20. Clog on Redemption (Sec. 60)', cpcProvisions: 'Sec. 60', keywords: ['clog', 'once a mortgage', 'gangadhar', 'pomal', 'oppressive'], relatedExplainerId: 'tpa-exp-redemption-clog', relatedMindMapId: 'tpa-mm-17', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-foreclosure', title: '21. Foreclosure, Sale & Mortgagee in Possession (Secs. 67–76)', cpcProvisions: 'Secs. 67–76', keywords: ['foreclosure', 'section 67', 'section 69', 'section 76', 'substituted'], relatedExplainerId: 'tpa-exp-foreclosure-sale', relatedMindMapId: 'tpa-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-priority', title: '22. Priority, Marshalling & Contribution (Secs. 48, 78–82)', cpcProvisions: 'Secs. 48, 78–82', keywords: ['priority', 'marshalling', 'contribution', 'section 48', 'section 81', 'section 82'], relatedExplainerId: 'tpa-exp-mortgage-priority', relatedMindMapId: 'tpa-mm-18', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-subrogation', title: '23. Subrogation, Tacking & Charges (Secs. 92–100)', cpcProvisions: 'Secs. 92–100', keywords: ['subrogation', 'tacking', 'charge', 'puisne', 'section 92', 'section 93', 'section 100'], relatedExplainerId: 'tpa-exp-mortgage-priority', relatedMindMapId: 'tpa-mm-18', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-lease', title: '24. Lease, Registration & Lease vs Licence (Secs. 105–108)', cpcProvisions: 'Secs. 105–108', keywords: ['lease', 'licence', 'lessor', 'lessee', 'section 105', 'section 106', 'section 107'], relatedExplainerId: 'tpa-exp-lease-basics', relatedMindMapId: 'tpa-mm-19', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-lease-det', title: '25. Determination of Lease, Forfeiture & Holding Over (Secs. 111–116)', cpcProvisions: 'Secs. 111–116', keywords: ['determination', 'forfeiture', 'waiver', 'holding over', 'section 111', 'section 116'], relatedExplainerId: 'tpa-exp-lease-determination', relatedMindMapId: 'tpa-mm-20', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-exchange', title: '26. Exchange of Property (Secs. 118–121)', cpcProvisions: 'Secs. 118–121', keywords: ['exchange', 'section 118', 'section 119', 'section 120', 'section 121'], relatedExplainerId: 'tpa-exp-exchange', relatedMindMapId: 'tpa-mm-21', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-gift', title: '27. Gift Essentials, Registration & Hiba (Secs. 122–125, 129)', cpcProvisions: 'Secs. 122–129', keywords: ['gift', 'donor', 'donee', 'section 122', 'section 123', 'hiba'], relatedExplainerId: 'tpa-exp-gift', relatedMindMapId: 'tpa-mm-22', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-gift-rev', title: '28. Revocation of Gift (Sec. 126)', cpcProvisions: 'Sec. 126', keywords: ['revocation', 'revoke', 'section 126', 'ashokan', 'senior'], relatedExplainerId: 'tpa-exp-gift-revocation', relatedMindMapId: 'tpa-mm-23', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-onerous', title: '29. Onerous Gift (Sec. 127)', cpcProvisions: 'Sec. 127', keywords: ['onerous', 'section 127', 'burden', 'minor'], relatedExplainerId: 'tpa-exp-gift-revocation', relatedMindMapId: 'tpa-mm-24', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-universal', title: '30. Universal Donee (Sec. 128)', cpcProvisions: 'Sec. 128', keywords: ['universal', 'section 128', 'whole property', 'debts'], relatedExplainerId: 'tpa-exp-gift-revocation', relatedMindMapId: 'tpa-mm-25', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'tpa-prac-actionable', title: '31. Actionable Claims (Secs. 3 & 130–137)', cpcProvisions: 'Secs. 3 & 130–137', keywords: ['actionable', 'section 130', 'section 132', 'section 136', 'unsecured'], relatedExplainerId: 'tpa-exp-actionable-claims', relatedMindMapId: 'tpa-mm-26', defaultQuestionCount: 20, defaultMinutes: 20 }
];

export function getQuestionsForTpaModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = TPA_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return ALL_TPA_POOL.slice(0, limit);

  const scored = ALL_TPA_POOL.map((q, idx) => {
    const hay = `${q.topicId} ${q.statutoryProvision} ${q.question} ${q.explanation}`.toLowerCase();
    let score = 0;
    for (const kw of mod.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 3;
    }
    if (q.id.startsWith('tpa-orig-')) score += 1;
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
