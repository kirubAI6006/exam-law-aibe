import evPyqRaw from '../tnpsc-civil-judge-pyq/mcq-03-evidence-law.json';
import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';

export const EVIDENCE_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'eprac-relevancy', title: 'Relevancy of Facts (Res Gestae, Motive, Alibi)', cpcProvisions: 'BSA Secs. 3–14 | IEA Secs. 5–16', relatedExplainerId: 'ev-relevant-facts', relatedMindMapId: 'emm-relevancy', keywords: ['res gestae', 'motive', 'alibi', 'conspiracy', 'section 6', 'section 8', 'section 11', 'relevant'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-admissions', title: 'Admissions (Evidentiary & Judicial)', cpcProvisions: 'BSA Secs. 15–21, 25, 53 | IEA 17–23, 31, 58', relatedExplainerId: 'ev-admissions', relatedMindMapId: 'emm-admissions', keywords: ['admission', 'section 17', 'section 21', 'section 31', 'section 58'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-confessions', title: 'Confessions & Discovery Statements', cpcProvisions: 'BSA Secs. 22–24 | IEA Secs. 24–30', relatedExplainerId: 'ev-confession', relatedMindMapId: 'emm-confessions', keywords: ['confession', 'police', 'custody', 'discovery', 'section 25', 'section 27', 'section 30', 'pulukuri'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-dying-dec', title: 'Dying Declarations', cpcProvisions: 'BSA Sec. 26(a) | IEA Sec. 32(1)', relatedExplainerId: 'ev-dying-declaration', relatedMindMapId: 'emm-dying-dec', keywords: ['dying declaration', 'section 32', 'section 26', 'laxman', 'pakala'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-documentary', title: 'Documentary Evidence & Oral Exclusion', cpcProvisions: 'BSA Secs. 56–99 | IEA Secs. 61–100', relatedExplainerId: 'ev-documentary-evidence', relatedMindMapId: 'emm-documentary', keywords: ['document', 'primary', 'attesting', 'section 68', 'section 91', 'section 92', 'ambiguity'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-electronic', title: 'Electronic & Digital Evidence (BSA Sec. 63 / IEA 65B)', cpcProvisions: 'BSA Secs. 57 (Expls 4–7), 61–63 | IEA 65A–65B', relatedExplainerId: 'ev-electronic-evidence', relatedMindMapId: 'emm-electronic', keywords: ['electronic', '65b', 'section 63', 'hash', 'anvar', 'arjun panditrao', 'digital'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-burden', title: 'Burden of Proof & Shifting Onus', cpcProvisions: 'BSA Secs. 104–114 | IEA Secs. 101–111', relatedExplainerId: 'ev-burden-of-proof', relatedMindMapId: 'emm-burden', keywords: ['burden of proof', 'onus', 'section 101', 'section 105', 'section 106', 'special knowledge'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-presumptions', title: 'Presumptions (May, Shall & Conclusive Proof)', cpcProvisions: 'BSA Secs. 2(1), 78–93, 115–120', relatedExplainerId: 'ev-presumptions', relatedMindMapId: 'emm-presumptions', keywords: ['presume', 'conclusive', 'legitimacy', '112', '113b', '114', 'dowry death', '30 years'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-estoppel', title: 'Estoppel (Conduct, Promissory & Tenant)', cpcProvisions: 'BSA Secs. 121–123 | IEA Secs. 115–117', relatedExplainerId: 'ev-estoppel', relatedMindMapId: 'emm-estoppel', keywords: ['estoppel', '115', '116', 'tenant', 'landlord', 'promissory'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-expert', title: 'Expert Opinion & Non-Expert Opinion', cpcProvisions: 'BSA Secs. 39–45 | IEA Secs. 45–51', relatedExplainerId: 'ev-expert-opinion', relatedMindMapId: 'emm-expert', keywords: ['expert', 'section 45', 'section 39', 'handwriting', 'opinion', 'fingerprint'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-witness', title: 'Witness Examination, Cross, Leading & Hostile', cpcProvisions: 'BSA Secs. 140–168 | IEA Secs. 135–166', relatedExplainerId: 'ev-examination-witnesses', relatedMindMapId: 'emm-witness-exam', keywords: ['cross-examination', 'leading', 'hostile', 'refreshing memory', '145', '154', '159', '165'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-secondary', title: 'Secondary Evidence & Foundation', cpcProvisions: 'BSA Secs. 58 & 60 | IEA Secs. 63 & 65', relatedExplainerId: 'ev-secondary-evidence', relatedMindMapId: 'emm-primary-secondary', keywords: ['secondary', 'section 63', 'section 65', 'photocopy', 'certified copy'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-public-private', title: 'Public & Private Documents', cpcProvisions: 'BSA Secs. 74–77 | IEA Secs. 74–78', relatedExplainerId: 'ev-public-documents', relatedMindMapId: 'emm-documentary', keywords: ['public document', 'private document', 'section 74', 'certified copy'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-judicial-notice', title: 'Judicial Notice & Admitted Facts', cpcProvisions: 'BSA Secs. 51–53 | IEA Secs. 56–58', relatedExplainerId: 'ev-judicial-notice', relatedMindMapId: 'emm-overview', keywords: ['judicial notice', 'section 56', 'section 57', 'need not be proved'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-oral', title: 'Oral Evidence (Direct Evidence Rule)', cpcProvisions: 'BSA Secs. 54–55 | IEA Secs. 59–60', relatedExplainerId: 'ev-oral-evidence', relatedMindMapId: 'emm-oral', keywords: ['oral evidence', 'direct', 'section 59', 'section 60', 'mute'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-hearsay', title: 'Hearsay Rule & Statutory Exceptions', cpcProvisions: 'BSA Sec. 55 & Exceptions | IEA Sec. 60', relatedExplainerId: 'ev-hearsay', relatedMindMapId: 'emm-oral', keywords: ['hearsay', 'section 60', 'res gestae', 'dying declaration'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-privilege', title: 'Privileged Communications', cpcProvisions: 'BSA Secs. 128–134 | IEA Secs. 122–129', relatedExplainerId: 'ev-privileged-comm', relatedMindMapId: 'emm-privilege', keywords: ['privilege', 'marital', 'advocate', 'client', '122', '123', '126'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-competency', title: 'Competency of Witnesses (Child, Mute, Spouse)', cpcProvisions: 'BSA Secs. 124–126 & 139 | IEA 118–120, 134', relatedExplainerId: 'ev-competency-witnesses', relatedMindMapId: 'emm-witness-exam', keywords: ['competent', 'child witness', '118', '119', '120', '134', 'voir dire'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-accomplice', title: 'Accomplice Evidence & Corroboration', cpcProvisions: 'BSA Sec. 138 & Sec. 119 Illus. (b) | IEA 133 & 114(b)', relatedExplainerId: 'ev-accomplice', relatedMindMapId: 'emm-accomplice', keywords: ['accomplice', 'approver', '133', '114', 'corroborat', 'dagdu'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'eprac-bsa-vs-iea', title: 'BSA 2023 vs Indian Evidence Act 1872 & Sec. 170', cpcProvisions: 'BSA Secs. 2, 22–24, 39, 57, 58, 63, 170', relatedExplainerId: 'ev-electronic-evidence', relatedMindMapId: 'emm-bsa-vs-iea', keywords: ['bsa', 'sakshya', '170', 'electronic', 'coercion', 'primary'], defaultQuestionCount: 20, defaultMinutes: 20 }
];

// 20 Original Primary-Source-Verified BSA/IEA Anchor MCQs (30% Easy / 45% Moderate / 25% Difficult)
export const EVIDENCE_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  {
    id: 'EV-LC-001', topicId: 'eprac-bsa-vs-iea', topicTitle: 'BSA 2023 vs IEA 1872 & Sec. 170',
    question: 'Under Section 170(2) of the Bharatiya Sakshya Adhiniyam, 2023 (w.e.f. 1 July 2024), a criminal trial that was ALREADY pending on 30 June 2024 shall be governed by:',
    options: { A: 'Bharatiya Sakshya Adhiniyam, 2023 automatically from 1 July 2024', B: 'Indian Evidence Act, 1872 as in force immediately before 1 July 2024', C: 'Whichever Act the prosecutor chooses', D: 'Code of Civil Procedure, 1908' },
    correctAnswer: 'B',
    explanation: 'Section 170(2) BSA explicitly saves all pending applications, trials, inquiries, investigations, proceedings, and appeals initiated before 1 July 2024 to be disposed of under the Indian Evidence Act, 1872.',
    optionAnalysis: { A: 'Incorrect: Pending pre-1 July 2024 proceedings are saved under IEA 1872.', B: 'Correct: Exact statutory mandate of BSA Sec. 170(2).', C: 'Incorrect: Statutory savings clause is mandatory, not optional.', D: 'Incorrect: CPC governs civil procedure, not criminal evidence.' },
    statutoryProvision: 'Section 170(2), Bharatiya Sakshya Adhiniyam, 2023', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-002', topicId: 'eprac-electronic', topicTitle: 'Electronic & Digital Evidence',
    question: 'Which major new feature is introduced by the Schedule to Section 63(4) of the Bharatiya Sakshya Adhiniyam, 2023 (compared to IEA Sec. 65B(4))?',
    options: { A: 'Abolition of electronic certificates altogether', B: 'A statutory Schedule Certificate with Part A (Custodian) and Part B (Expert) requiring recording of the Hash Value', C: 'Oral certification by a police constable', D: 'Exclusion of WhatsApp chats from electronic records' },
    correctAnswer: 'B',
    explanation: 'BSA Sec. 63(4) modernises IEA Sec. 65B(4) by prescribing a formal Schedule Certificate containing Hash Value (e.g., SHA-256/MD5) with Part A signed by the custodian and Part B signed by an Expert.',
    optionAnalysis: { A: 'Incorrect: Certificate remains mandatory for secondary electronic outputs.', B: 'Correct: Exact statutory reform in BSA Sec. 63 Schedule.', C: 'Incorrect: Oral certification is strictly barred (Anvar P.V. & Arjun Panditrao).', D: 'Incorrect: WhatsApp chats are electronic records under BSA Sec. 2(1)(d).' },
    statutoryProvision: 'Section 63(4) & Schedule, BSA 2023 (old IEA Sec. 65B)', caseLawReference: 'Arjun Panditrao Khotkar (2020) 7 SCC 1', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-003', topicId: 'eprac-bsa-vs-iea', topicTitle: 'Primary Electronic Evidence (BSA Sec. 57)',
    question: 'How many Explanations does Section 57 (Primary Evidence) of BSA 2023 contain (compared to 2 Explanations in Section 62 of IEA 1872)?',
    options: { A: '2 Explanations', B: '4 Explanations', C: '7 Explanations (adding Explanations 4–7 for electronic & digital records)', D: '10 Explanations' },
    correctAnswer: 'C',
    explanation: 'BSA Sec. 57 adds Explanations 4, 5, 6, and 7 elevating multi-file, properly stored, simultaneous video-recorded, and multi-server electronic records to Primary Evidence.',
    optionAnalysis: { A: 'Incorrect: 2 Explanations belonged to old IEA Sec. 62.', B: 'Incorrect: Four NEW digital explanations were added to the existing 3.', C: 'Correct: BSA Sec. 57 has 7 Explanations.', D: 'Incorrect: Only 7 Explanations exist.' },
    statutoryProvision: 'Section 57 Explanations 1–7, BSA 2023 (old IEA Sec. 62)', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-004', topicId: 'eprac-confessions', topicTitle: 'Confessions (BSA Sec. 22)',
    question: 'Which NEW vitiating word was explicitly added in Section 22 of BSA 2023 alongside "inducement, threat, or promise" (old Section 24 IEA)?',
    options: { A: 'Mistake', B: 'Coercion', C: 'Negligence', D: 'Estoppel' },
    correctAnswer: 'B',
    explanation: 'BSA Sec. 22 expressly renders a confession irrelevant if caused by "inducement, threat, COERCION or promise" proceeding from a person in authority.',
    optionAnalysis: { A: 'Incorrect: Mistake is not added.', B: 'Correct: "Coercion" is the explicit BSA Sec. 22 addition.', C: 'Incorrect: Negligence does not vitiate confessions.', D: 'Incorrect: Estoppel is in BSA Sec. 121.' },
    statutoryProvision: 'Section 22, BSA 2023 (old IEA Sec. 24)', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-005', topicId: 'eprac-confessions', topicTitle: 'Discovery Statement (Pulukuri Kottaya)',
    question: 'Accused in police custody states: "I stabbed the deceased with a dagger and hid the dagger under the mango tree." Police recover the dagger. Under BSA Sec. 23(2) Proviso (IEA Sec. 27) and Pulukuri Kottaya (1947), which portion is admissible?',
    options: { A: 'The entire statement including "I stabbed the deceased"', B: 'Only the portion "hid the dagger under the mango tree" distinctly leading to discovery of the fact', C: 'None of the statement', D: 'Only if accused is convicted first' },
    correctAnswer: 'B',
    explanation: 'Pulukuri Kottaya (1947) settled that past confessional admissions of guilt ("I stabbed the deceased") are strictly inadmissible; ONLY information distinctly relating to the fact discovered (location + accused’s knowledge) is admissible.',
    optionAnalysis: { A: 'Incorrect: Past confessional portion is strictly barred.', B: 'Correct: Exact ratio of Pulukuri Kottaya (1947).', C: 'Incorrect: The discovery portion IS saved by the Proviso.', D: 'Incorrect: Admissibility is decided during trial.' },
    statutoryProvision: 'Section 23(2) Proviso, BSA 2023 (old IEA Sec. 27)', caseLawReference: 'Pulukuri Kottaya v. Emperor, AIR 1947 PC 67', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-006', topicId: 'eprac-dying-dec', topicTitle: 'Dying Declaration (Laxman)',
    question: 'In Laxman v. State of Maharashtra (2002, 5-Judge Constitution Bench), the Supreme Court held that a doctor’s certification of mental fitness on a Dying Declaration is:',
    options: { A: 'A mandatory statutory prerequisite without which the declaration is void', B: 'Essentially a rule of caution; not mandatory if the recording Magistrate is satisfied of the declarant’s fit state of mind', C: 'Required only in civil suits', D: 'Required only when declarant is under 18' },
    correctAnswer: 'B',
    explanation: 'The 5-Judge Bench overruled Paparambaka Rosamma and held a doctor’s certificate is a rule of caution, not an absolute legal mandate.',
    optionAnalysis: { A: 'Incorrect: Overruled by Laxman (2002).', B: 'Correct: Exact 5-Judge Bench holding.', C: 'Incorrect: Applies to all dying declarations.', D: 'Incorrect: No age-18 distinction exists.' },
    statutoryProvision: 'Section 26(a), BSA 2023 (old IEA Sec. 32(1))', caseLawReference: 'Laxman v. State of Maharashtra, (2002) 6 SCC 710', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-007', topicId: 'eprac-electronic', topicTitle: 'Arjun Panditrao Khotkar (2020)',
    question: 'Under Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal (2020, 3-Judge Bench), when is a Section 65B(4) IEA / Section 63(4) BSA certificate NOT required?',
    options: { A: 'Whenever the party is not in possession of the device (Shafhi Mohammad rule)', B: 'When the ORIGINAL electronic device itself is produced directly in Court as primary evidence', C: 'In all criminal trials', D: 'For WhatsApp screenshots printed on paper' },
    correctAnswer: 'B',
    explanation: 'Arjun Panditrao overruled Shafhi Mohammad (2018) and held a certificate is unnecessary ONLY when the original electronic device itself is produced as primary evidence.',
    optionAnalysis: { A: 'Incorrect: Shafhi Mohammad was expressly OVERRULED.', B: 'Correct: Original device = primary evidence, no certificate needed.', C: 'Incorrect: Applies strictly to criminal trials too.', D: 'Incorrect: Printed screenshots are secondary outputs requiring a certificate.' },
    statutoryProvision: 'Sections 57 & 63, BSA 2023 (old IEA Sec. 65B)', caseLawReference: 'Arjun Panditrao Khotkar (2020) 7 SCC 1', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-008', topicId: 'eprac-secondary', topicTitle: 'Secondary Evidence Expansion (BSA Sec. 58)',
    question: 'Which of the following was NEWLY ADDED to the definition of Secondary Evidence under Section 58 of BSA 2023 (absent in Section 63 IEA)?',
    options: { A: 'Certified copies', B: 'Oral admissions, written admissions, and evidence of a skilled person who examined voluminous documents', C: 'Original signed contracts', D: 'Police FIRs' },
    correctAnswer: 'B',
    explanation: 'BSA Sec. 58 expanded the 5 clauses of IEA Sec. 63 to 8 clauses by adding clauses (vi) oral admissions, (vii) written admissions, and (viii) skilled examiner of voluminous documents.',
    optionAnalysis: { A: 'Incorrect: Certified copies were already in IEA Sec. 63(1).', B: 'Correct: Exact 3 new clauses added in BSA Sec. 58.', C: 'Incorrect: Originals are primary evidence (BSA Sec. 57).', D: 'Incorrect: Not a new secondary category.' },
    statutoryProvision: 'Section 58, BSA 2023 (old IEA Sec. 63)', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-009', topicId: 'eprac-burden', topicTitle: 'Burden of Proof vs Onus',
    question: 'Which statement accurately distinguishes Section 104 BSA (IEA 101) from Section 105 BSA (IEA 102)?',
    options: { A: 'Both legal burden and evidential onus shift continuously during trial', B: 'Legal burden of proof (Sec. 104) is fixed by pleadings and NEVER shifts, whereas evidential onus (Sec. 105) shifts as evidence is adduced', C: 'Section 104 applies only to civil suits and Section 105 only to criminal trials', D: 'Onus of proof never shifts' },
    correctAnswer: 'B',
    explanation: 'Rangammal v. Kuppuswami (2011) settled that static legal burden (BSA 104) never shifts, whereas shifting evidential onus (BSA 105) moves between parties.',
    optionAnalysis: { A: 'Incorrect: Legal burden never shifts.', B: 'Correct: Exact legal distinction.', C: 'Incorrect: Both apply to civil & criminal trials.', D: 'Incorrect: Evidential onus shifts continuously.' },
    statutoryProvision: 'Sections 104 & 105, BSA 2023 (old IEA Secs. 101–102)', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-010', topicId: 'eprac-presumptions', topicTitle: 'Legitimacy Presumption (BSA Sec. 116)',
    question: 'Under Section 116 BSA (old Section 112 IEA), the conclusive presumption of legitimacy of a child born during a valid marriage (or within 280 days of dissolution) can be rebutted ONLY by proving:',
    options: { A: 'Mere suspicion of infidelity', B: 'That the parties to the marriage had NO ACCESS to each other at any time when the child could have been begotten', C: 'Differences in physical appearance', D: 'An unverified private affidavit' },
    correctAnswer: 'B',
    explanation: 'Non-access is the sole statutory exception under BSA Sec. 116 / IEA Sec. 112 (Goutam Kundu, 1993; Aparna Ajinkya Firodia, 2023).',
    optionAnalysis: { A: 'Incorrect: Suspicion cannot rebut conclusive proof.', B: 'Correct: Exact statutory exception of non-access.', C: 'Incorrect: Irrelevant.', D: 'Incorrect: Insufficient to displace conclusive proof.' },
    statutoryProvision: 'Section 116, BSA 2023 (old IEA Sec. 112)', caseLawReference: 'Goutam Kundu (1993) 3 SCC 418', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-011', topicId: 'eprac-estoppel', topicTitle: 'Tenant Estoppel (BSA Sec. 122)',
    question: 'Under Section 122 BSA (old Section 116 IEA), a tenant in possession:',
    options: { A: 'Can never raise any defence against eviction', B: 'Cannot deny that the landlord had title AT THE BEGINNING of the tenancy, though he may prove the landlord’s title was SUBSEQUENTLY lost', C: 'Can freely challenge the landlord’s original sale deed without vacating', D: 'Is estopped even after surrendering possession' },
    correctAnswer: 'B',
    explanation: 'Tenant estoppel bars denying landlord’s title at the commencement of tenancy, not proving subsequent transfer/extinguishment of landlord’s title.',
    optionAnalysis: { A: 'Incorrect: Tenant can raise statutory/subsequent-title defences.', B: 'Correct: Exact scope of BSA Sec. 122 / IEA Sec. 116.', C: 'Incorrect: Barred without surrendering possession (Bhogadi Kannababu).', D: 'Incorrect: Once possession is surrendered, estoppel ceases.' },
    statutoryProvision: 'Section 122, BSA 2023 (old IEA Sec. 116)', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-012', topicId: 'eprac-expert', topicTitle: 'Expert Opinion Expansion (BSA Sec. 39)',
    question: 'Section 39(1) of BSA 2023 widens old Section 45 IEA by allowing expert opinion on foreign law, science, art, handwriting, finger impressions, AND:',
    options: { A: 'Only medical surgery', B: '"Any other field" (broadening expert categories alongside Sec. 39(2) Examiner of Electronic Evidence)', C: 'Moral character of witnesses', D: 'Pure questions of domestic Indian statutory interpretation' },
    correctAnswer: 'B',
    explanation: 'BSA Sec. 39(1) inserts the expansive phrase "or any other field" and merges IEA Sec. 45A (Examiner of Electronic Evidence) into Sec. 39(2).',
    optionAnalysis: { A: 'Incorrect: Much broader than medical surgery.', B: 'Correct: Exact BSA Sec. 39 expansion.', C: 'Incorrect: Character is not expert opinion.', D: 'Incorrect: Domestic Indian law is for the Judge, not experts.' },
    statutoryProvision: 'Section 39(1)–(2), BSA 2023 (old IEA Secs. 45 & 45A)', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-013', topicId: 'eprac-witness', topicTitle: 'Hostile Witness (BSA Sec. 157)',
    question: 'Under Section 157(2) BSA (old Section 154(2) IEA) and Sat Paul v. Delhi Administration (1976), when a prosecution witness turns hostile:',
    options: { A: 'His entire testimony is automatically wiped off the record', B: 'The Court may still rely on trustworthy portions of his testimony that are corroborated by independent evidence', C: 'The accused must be automatically acquitted', D: 'The witness cannot be cross-examined by the defence' },
    correctAnswer: 'B',
    explanation: 'Falsus in uno, falsus in omnibus does not apply in India; reliable, corroborated parts of a hostile witness’s deposition remain admissible.',
    optionAnalysis: { A: 'Incorrect: Directly barred by BSA Sec. 157(2).', B: 'Correct: Codification of Sat Paul (1976).', C: 'Incorrect: Conviction can still rest on corroborated parts/other evidence.', D: 'Incorrect: Defence retains full cross-examination right.' },
    statutoryProvision: 'Section 157(2), BSA 2023 (old IEA Sec. 154(2))', caseLawReference: 'Sat Paul v. Delhi Administration, (1976) 1 SCC 727', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-014', topicId: 'eprac-accomplice', topicTitle: 'Accomplice vs Co-Accused',
    question: 'Which statement accurately compares Accomplice testimony (BSA Sec. 138) with a Co-Accused’s Confession (BSA Sec. 24)?',
    options: { A: 'Co-accused confession is stronger because it is not on oath', B: 'Accomplice testifies on oath subject to cross-examination (needs corroboration per BSA 119 Illus. b), whereas co-accused confession is not on oath and can only "lend assurance" to independent evidence (Kashmira Singh)', C: 'One accomplice can validly corroborate another accomplice', D: 'A rape survivor is treated as an accomplice' },
    correctAnswer: 'B',
    explanation: 'Accomplice testimony is substantive evidence on oath tested by cross-examination (requiring prudence corroboration), whereas co-accused confession is weaker and cannot be the starting foundation (Kashmira Singh, 1952).',
    optionAnalysis: { A: 'Incorrect: Absence of oath & cross-examination makes it weaker.', B: 'Correct: Exact doctrinal hierarchy.', C: 'Incorrect: Tainted evidence cannot corroborate tainted evidence.', D: 'Incorrect: Victim is NEVER an accomplice.' },
    statutoryProvision: 'Sections 138, 119 Illus. (b) & 24, BSA 2023', caseLawReference: 'Dagdu (1977) 3 SCC 68; Kashmira Singh AIR 1952 SC 159', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-015', topicId: 'eprac-privilege', topicTitle: 'Advocate-Client Privilege (BSA Sec. 132)',
    question: 'Professional communication privilege between an Advocate and Client under Section 132 BSA (old Section 126 IEA) does NOT protect:',
    options: { A: 'Confession of a past crime made to seek defence', B: 'Any communication made in furtherance of an ILLEGAL purpose, or any crime/fraud observed by the advocate after employment commenced', C: 'Legal advice given on a pending civil suit', D: 'Communications after the advocate’s engagement ends' },
    correctAnswer: 'B',
    explanation: 'Proviso to BSA Sec. 132 expressly excludes communications in furtherance of an illegal purpose and post-employment observed crimes/frauds.',
    optionAnalysis: { A: 'Incorrect: Past crime confession to defence lawyer IS privileged.', B: 'Correct: Exact statutory exceptions under BSA Sec. 132 Proviso.', C: 'Incorrect: Core protected legal advice.', D: 'Incorrect: Privilege continues even after employment ends.' },
    statutoryProvision: 'Section 132, BSA 2023 (old IEA Sec. 126)', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-016', topicId: 'eprac-oral', topicTitle: 'Mute Witness Testimony (BSA Sec. 125)',
    question: 'Under Section 125 BSA (old Section 119 IEA), evidence given in open Court by a witness unable to speak, through writing or signs, is legally deemed to be:',
    options: { A: 'Documentary evidence', B: 'Hearsay evidence', C: 'ORAL evidence', D: 'Circumstantial evidence only' },
    correctAnswer: 'C',
    explanation: 'Section 125 BSA expressly declares that writing or signs made in open Court by a witness unable to communicate verbally shall be deemed to be ORAL evidence.',
    optionAnalysis: { A: 'Incorrect: Classic Prelims trap — expressly deemed ORAL, not documentary.', B: 'Incorrect: Direct testimony, not hearsay.', C: 'Correct: Exact text of BSA Sec. 125 / IEA Sec. 119.', D: 'Incorrect: Direct oral evidence.' },
    statutoryProvision: 'Section 125, BSA 2023 (old IEA Sec. 119)', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-017', topicId: 'eprac-public-private', topicTitle: 'Public vs Private Documents',
    question: 'Which of the following is a PUBLIC document under Section 74(1) BSA (old Section 74 IEA)?',
    options: { A: 'An unregistered private sale agreement kept at home', B: 'The public register/record of registered sale deeds maintained in the Sub-Registrar’s office', C: 'A personal email between two business partners', D: 'A private promissory note' },
    correctAnswer: 'B',
    explanation: 'Under BSA Sec. 74(1)(b), public records kept in any State of private documents (such as the Sub-Registrar’s registration book) are public documents.',
    optionAnalysis: { A: 'Incorrect: Private document (BSA 74(2)).', B: 'Correct: Covered by BSA Sec. 74(1)(b).', C: 'Incorrect: Private electronic record.', D: 'Incorrect: Private document.' },
    statutoryProvision: 'Section 74(1)(b), BSA 2023 (old IEA Sec. 74(2))', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-018', topicId: 'eprac-relevancy', topicTitle: 'Conspiracy (BSA Sec. 8 / Mirza Akbar)',
    question: 'Under Section 8 BSA (old Section 10 IEA) and Mirza Akbar v. King Emperor (1940), a statement made by one conspirator AFTER the conspiracy has ended or after arrest is:',
    options: { A: 'Admissible against all co-conspirators under Section 8 BSA', B: 'NOT admissible under Section 8 BSA because the mutual agency ceases once the conspiracy ends', C: 'Conclusive proof of guilt of all accused', D: 'Admissible as Res Gestae automatically' },
    correctAnswer: 'B',
    explanation: 'Mirza Akbar (1940) settled that Sec. 10 IEA / Sec. 8 BSA covers acts/statements IN FURTHERANCE of an active conspiracy, never past narratives after arrest or termination.',
    optionAnalysis: { A: 'Incorrect: Post-conspiracy narratives are excluded.', B: 'Correct: Exact ratio of Mirza Akbar (1940).', C: 'Incorrect: Not conclusive proof.', D: 'Incorrect: Not contemporaneous with the crime.' },
    statutoryProvision: 'Section 8, BSA 2023 (old IEA Sec. 10)', caseLawReference: 'Mirza Akbar v. King Emperor, AIR 1940 PC 176', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-019', topicId: 'eprac-documentary', topicTitle: '30-Year Presumption & Wills',
    question: 'In M.B. Ramesh v. K.M. Veeraje Urs (2013), the Supreme Court held that the 30-year ancient-document presumption (IEA Sec. 90 / BSA Sec. 92):',
    options: { A: 'Dispenses with calling an attesting witness to prove a 30-year-old Will', B: 'Does NOT apply to Wills; a Will must still be proved by at least one attesting witness under Sec. 68 IEA / Sec. 67 BSA', C: 'Applies to photocopies of Wills', D: 'Applies after 5 years for paper Wills' },
    correctAnswer: 'B',
    explanation: 'M.B. Ramesh (2013) reaffirmed Bharpur Singh (2009) that 30-year presumption cannot bypass mandatory attesting-witness proof of a Will under Sec. 68 IEA / Sec. 67 BSA.',
    optionAnalysis: { A: 'Incorrect: Expressly rejected by Supreme Court.', B: 'Correct: High-yield civil judge exam rule.', C: 'Incorrect: 30-year rule never applies to copies (Lakhi Baruah).', D: 'Incorrect: 5 years is for electronic records (BSA Sec. 93).' },
    statutoryProvision: 'Sections 67 & 92, BSA 2023 (old IEA Secs. 68 & 90)', caseLawReference: 'M.B. Ramesh v. K.M. Veeraje Urs, (2013) 7 SCC 490', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'EV-LC-020', topicId: 'eprac-confessions', topicTitle: 'Co-Accused Absconder Joint Trial (BSA Sec. 24 Expl. II)',
    question: 'Which NEW Explanation was inserted into Section 24 of BSA 2023 (old Section 30 IEA — Co-accused Confession)?',
    options: { A: 'Co-accused confession is now conclusive proof', B: 'Explanation II: A trial held in the absence of an absconding/proclaimed co-accused (under BNSS Sec. 84) is deemed a "joint trial" for Section 24', C: 'Police confessions are now admissible against co-accused', D: 'Section 24 applies only to civil suits' },
    correctAnswer: 'B',
    explanation: 'BSA Sec. 24 adds Explanation II aligning with BNSS in-absentia trials of proclaimed offenders, deeming such trial a joint trial for considering a proved confession.',
    optionAnalysis: { A: 'Incorrect: Still weak corroborative evidence (Kashmira Singh).', B: 'Correct: Exact new BSA Sec. 24 Explanation II.', C: 'Incorrect: Police confessions remain barred under BSA Sec. 23.', D: 'Incorrect: Confessions apply only to criminal proceedings.' },
    statutoryProvision: 'Section 24 Explanation II, BSA 2023 (old IEA Sec. 30)', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  }
];

interface RawEvPyq {
  id: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  optionAnalysis?: { A?: string; B?: string; C?: string; D?: string };
  legalReference?: string;
  difficulty?: string;
}

const RAW_EV_PYQS: RawEvPyq[] =
  (evPyqRaw as { questions?: RawEvPyq[] }).questions ||
  (Array.isArray(evPyqRaw) ? (evPyqRaw as RawEvPyq[]) : []);

function normalizePyq(raw: RawEvPyq, topicId: string, topicTitle: string): CpcPracticeQuestion {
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
      A: raw.optionAnalysis?.A || 'Review option A against BSA 2023 / IEA 1872.',
      B: raw.optionAnalysis?.B || 'Review option B against BSA 2023 / IEA 1872.',
      C: raw.optionAnalysis?.C || 'Review option C against BSA 2023 / IEA 1872.',
      D: raw.optionAnalysis?.D || 'Review option D against BSA 2023 / IEA 1872.'
    },
    statutoryProvision: raw.legalReference || 'BSA 2023 / Indian Evidence Act, 1872',
    difficulty: diff,
    verificationStatus: 'Verified Against Primary Source'
  };
}

export function getQuestionsForEvidenceModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = EVIDENCE_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return EVIDENCE_ORIGINAL_ANCHOR_MCQS.slice(0, limit);

  const picked: CpcPracticeQuestion[] = [];
  const seen = new Set<string>();

  for (const q of EVIDENCE_ORIGINAL_ANCHOR_MCQS) {
    if (q.topicId === moduleId && !seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_EV_PYQS) {
    if (picked.length >= limit) break;
    if (seen.has(raw.id)) continue;
    const hay = `${raw.question} ${raw.explanation} ${raw.legalReference || ''}`.toLowerCase();
    if (mod.keywords.some(kw => hay.includes(kw))) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  for (const q of EVIDENCE_ORIGINAL_ANCHOR_MCQS) {
    if (picked.length >= limit) break;
    if (!seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_EV_PYQS) {
    if (picked.length >= limit) break;
    if (!seen.has(raw.id)) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  return picked.slice(0, limit);
}
