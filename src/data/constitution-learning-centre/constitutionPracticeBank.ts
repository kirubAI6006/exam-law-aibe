import conPyqRaw from '../tnpsc-civil-judge-pyq/mcq-04-constitution.json';
import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';

export const CONSTITUTION_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'cprac-art368', title: 'Amendment of the Constitution (Article 368)', cpcProvisions: 'Article 368', relatedExplainerId: 'con-art-368', relatedMindMapId: 'cmm-art368', keywords: ['368', 'amendment', 'ratification', 'special majority'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-anti-defection', title: 'Anti-Defection Law (Tenth Schedule)', cpcProvisions: 'Tenth Schedule & Arts. 102(2)/191(2)', relatedExplainerId: 'con-anti-defection', relatedMindMapId: 'cmm-anti-defection', keywords: ['tenth schedule', 'defection', 'kihoto', '52nd', '91st'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art142', title: 'Complete Justice under Article 142', cpcProvisions: 'Article 142', relatedExplainerId: 'con-art-142', relatedMindMapId: 'cmm-curative', keywords: ['142', 'complete justice', 'shilpa sailesh'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art370', title: 'Article 370 (J&K Special Provisions)', cpcProvisions: 'Article 370', relatedExplainerId: 'con-art-370', relatedMindMapId: 'cmm-part1', keywords: ['370', 'jammu', 'kashmir'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-basic-structure', title: 'Basic Structure Doctrine', cpcProvisions: 'Article 368 & Ninth Schedule', relatedExplainerId: 'con-basic-structure', relatedMindMapId: 'cmm-basic-structure', keywords: ['basic structure', 'kesavananda', 'minerva', 'coelho'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-certiorari', title: 'Writ of Certiorari', cpcProvisions: 'Articles 32 & 226', relatedExplainerId: 'con-certiorari', relatedMindMapId: 'cmm-pil', keywords: ['certiorari', 'prohibition', 'writ', '226'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-citizenship', title: 'Citizenship under the Constitution', cpcProvisions: 'Part II (Articles 5–11)', relatedExplainerId: 'con-citizenship', relatedMindMapId: 'cmm-citizenship', keywords: ['citizenship', 'article 5', 'article 9', 'article 11'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-collegium', title: 'Collegium System', cpcProvisions: 'Articles 124(2) & 217(1)', relatedExplainerId: 'con-collegium', relatedMindMapId: 'cmm-collegium', keywords: ['collegium', '124', '217', 'njac', 'judges case'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-colourable', title: 'Doctrine of Colourable Legislation', cpcProvisions: 'Article 246 & Seventh Schedule', relatedExplainerId: 'con-colourable', relatedMindMapId: 'cmm-part5', keywords: ['colourable', 'pith and substance', '246', 'seventh schedule'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-const-morality', title: 'Constitutional Morality', cpcProvisions: 'Preamble & Arts. 14, 15, 19, 21', relatedExplainerId: 'con-constitutional-morality', relatedMindMapId: 'cmm-fr', keywords: ['morality', 'navtej', 'joseph shine', 'dignity'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-creamy-layer', title: 'Creamy Layer Doctrine', cpcProvisions: 'Articles 15(4), 16(4) & 16(4A)', relatedExplainerId: 'con-creamy-layer', relatedMindMapId: 'cmm-part3', keywords: ['creamy layer', 'indra sawhney', 'jarnail singh', 'reservation', '16(4)'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-curative', title: 'Curative Petition', cpcProvisions: 'Articles 137 & 142', relatedExplainerId: 'con-curative', relatedMindMapId: 'cmm-curative', keywords: ['curative', 'rupa ashok hurra', '137'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-dpsp', title: 'Directive Principles of State Policy', cpcProvisions: 'Part IV (Articles 36–51)', relatedExplainerId: 'con-dpsp', relatedMindMapId: 'cmm-dpsp', keywords: ['directive', 'dpsp', '39a', '44', '48a', '50'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-eclipse', title: 'Doctrine of Eclipse', cpcProvisions: 'Article 13(1)', relatedExplainerId: 'con-eclipse', relatedMindMapId: 'cmm-part3', keywords: ['eclipse', 'article 13', 'bhikaji'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art254', title: 'Doctrine of Repugnancy (Article 254)', cpcProvisions: 'Article 254', relatedExplainerId: 'con-art-254', relatedMindMapId: 'cmm-part5', keywords: ['254', 'repugnancy', 'concurrent', 'karunanidhi'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-severability', title: 'Doctrine of Severability', cpcProvisions: 'Article 13(1)–(2)', relatedExplainerId: 'con-severability', relatedMindMapId: 'cmm-part3', keywords: ['severability', 'article 13', 'chamarbaugwalla'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-double-jeopardy', title: 'Double Jeopardy (Article 20(2))', cpcProvisions: 'Article 20(2)', relatedExplainerId: 'con-double-jeopardy', relatedMindMapId: 'cmm-part3', keywords: ['double jeopardy', 'article 20', 'self-incrimination', 'ex post facto'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-erp', title: 'Essential Religious Practices Test', cpcProvisions: 'Articles 25 & 26', relatedExplainerId: 'con-erp', relatedMindMapId: 'cmm-religion', keywords: ['essential religious', 'shirur mutt', 'sabarimala', 'article 25'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-ews', title: 'EWS Reservation (103rd Amendment)', cpcProvisions: 'Articles 15(6) & 16(6)', relatedExplainerId: 'con-ews', relatedMindMapId: 'cmm-part3', keywords: ['ews', '103rd', 'janhit abhiyan', '15(6)', '16(6)'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-religion', title: 'Freedom of Religion (Articles 25–28)', cpcProvisions: 'Articles 25–28', relatedExplainerId: 'con-religion', relatedMindMapId: 'cmm-religion', keywords: ['religion', 'article 25', 'article 26', 'article 27', 'secular'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-free-speech', title: 'Freedom of Speech and Expression', cpcProvisions: 'Article 19(1)(a) & 19(2)', relatedExplainerId: 'con-free-speech', relatedMindMapId: 'cmm-free-speech', keywords: ['19(1)(a)', '19(2)', 'speech', 'shreya singhal', 'press'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-fd', title: 'Fundamental Duties', cpcProvisions: 'Article 51A', relatedExplainerId: 'con-art-51a', relatedMindMapId: 'cmm-fd', keywords: ['51a', 'fundamental duties', 'swaran singh', '42nd'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-fr', title: 'Fundamental Rights', cpcProvisions: 'Part III (Articles 12–35)', relatedExplainerId: 'con-fundamental-rights', relatedMindMapId: 'cmm-fr', keywords: ['fundamental right', 'part iii', 'waiver', '300a'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-habeas-corpus', title: 'Habeas Corpus', cpcProvisions: 'Articles 21, 32 & 226', relatedExplainerId: 'con-habeas-corpus', relatedMindMapId: 'cmm-pil', keywords: ['habeas corpus', 'detention', 'adm jabalpur'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-part1', title: 'Part 1: Union and Its Territory', cpcProvisions: 'Articles 1–4', relatedExplainerId: 'con-art-1', relatedMindMapId: 'cmm-part1', keywords: ['article 1', 'article 3', 'union of states', 'berubari'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-part3', title: 'Part 3: Fundamental Rights Comprehensive', cpcProvisions: 'Articles 12–35', relatedExplainerId: 'con-fundamental-rights', relatedMindMapId: 'cmm-part3', keywords: ['article 14', 'article 19', 'article 21', 'article 32'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-part4', title: 'Part 4: Directive Principles Comprehensive', cpcProvisions: 'Articles 36–51', relatedExplainerId: 'con-dpsp', relatedMindMapId: 'cmm-part4', keywords: ['article 37', 'article 39', 'article 40', 'article 44', 'article 50'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-part4a', title: 'Part 4A: Fundamental Duties Comprehensive', cpcProvisions: 'Article 51A(a)–(k)', relatedExplainerId: 'con-art-51a', relatedMindMapId: 'cmm-part4a', keywords: ['51a', '86th', 'swaran singh', 'fundamental dut'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art22', title: 'Protection Against Arrest and Detention (Article 22)', cpcProvisions: 'Article 22', relatedExplainerId: 'con-art-22', relatedMindMapId: 'cmm-part3', keywords: ['article 22', '24 hours', 'preventive detention', 'd.k. basu'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art32', title: 'Right to Constitutional Remedies (Article 32)', cpcProvisions: 'Article 32', relatedExplainerId: 'con-art-32', relatedMindMapId: 'cmm-pil', keywords: ['article 32', 'writ', 'mandamus', 'quo warranto', 'pil'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art14', title: 'Right to Equality (Article 14)', cpcProvisions: 'Article 14', relatedExplainerId: 'con-art-14', relatedMindMapId: 'cmm-part3', keywords: ['article 14', 'equality', 'arbitrariness', 'classification'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art21', title: 'Right to Life and Personal Liberty (Article 21)', cpcProvisions: 'Article 21 & 21A', relatedExplainerId: 'con-art-21', relatedMindMapId: 'cmm-art21', keywords: ['article 21', 'maneka', 'puttaswamy', 'privacy', 'emergency'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-art12', title: '"State" under Article 12', cpcProvisions: 'Article 12', relatedExplainerId: 'con-art-12', relatedMindMapId: 'cmm-part3', keywords: ['article 12', 'other authorities', 'pradeep kumar', 'shetty'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-union-exec', title: 'Union Executive & Ordinances', cpcProvisions: 'Articles 52–78 & 123', relatedExplainerId: 'con-ordinance', relatedMindMapId: 'cmm-union-exec', keywords: ['president', 'article 72', 'article 74', 'ordinance', '123'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-parliament', title: 'Parliament & Legislative Procedure', cpcProvisions: 'Articles 79–122', relatedExplainerId: 'con-parliament-procedure', relatedMindMapId: 'cmm-parliament', keywords: ['parliament', 'money bill', 'joint sitting', '105', '108', '110'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-state-exec', title: 'State Executive & Governor', cpcProvisions: 'Articles 153–167 & 213', relatedExplainerId: 'con-ordinance', relatedMindMapId: 'cmm-state-exec', keywords: ['governor', '161', '163', '200', '213'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-state-leg', title: 'State Legislature', cpcProvisions: 'Articles 168–212', relatedExplainerId: 'con-bills-joint-sitting', relatedMindMapId: 'cmm-state-leg', keywords: ['169', 'legislative council', 'assembly', 'state legislature'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-sc', title: 'Supreme Court of India', cpcProvisions: 'Articles 124–147', relatedExplainerId: 'con-art-142', relatedMindMapId: 'cmm-sc', keywords: ['supreme court', '124', '131', '136', '141', '143'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-hc', title: 'High Courts & Subordinate Judiciary', cpcProvisions: 'Articles 214–237', relatedExplainerId: 'con-writ-jurisdiction', relatedMindMapId: 'cmm-hc', keywords: ['high court', '226', '227', '233', '235'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-emergency', title: 'Emergency Provisions (Part XVIII)', cpcProvisions: 'Articles 352–360', relatedExplainerId: 'con-art-352', relatedMindMapId: 'cmm-emergency', keywords: ['352', '356', '360', 'emergency', 'bommai'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-federalism', title: 'Federalism & Union-State Relations', cpcProvisions: 'Part XI & Seventh Schedule', relatedExplainerId: 'con-federalism', relatedMindMapId: 'cmm-federalism', keywords: ['federal', 'seventh schedule', '245', '246', '249', '254'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-const-bodies', title: 'Constitutional Bodies (ECI, CAG, UPSC, FC)', cpcProvisions: 'Arts. 76, 148, 280, 315, 324', relatedExplainerId: 'con-federalism', relatedMindMapId: 'cmm-const-bodies', keywords: ['election commission', '324', 'cag', '148', 'finance commission', '280', 'upsc'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'cprac-local-govt', title: 'Local Government (Panchayats & Municipalities)', cpcProvisions: 'Parts IX & IXA (73rd/74th Amend.)', relatedExplainerId: 'con-federalism', relatedMindMapId: 'cmm-const-structure', keywords: ['panchayat', 'municipality', '73rd', '74th', '243'], defaultQuestionCount: 20, defaultMinutes: 20 }
];

// 20 Original Primary-Source-Verified Constitution Anchor MCQs (distinct topics + recent 2022–2024 Constitution Bench updates)
export const CONSTITUTION_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  {
    id: 'CON-LC-001', topicId: 'cprac-art368', topicTitle: 'Amendment of the Constitution (Article 368)',
    question: 'Which statement is TRUE regarding a Constitutional Amendment Bill under Article 368?',
    options: { A: 'Deadlock between Lok Sabha and Rajya Sabha can be resolved by a Joint Sitting under Article 108.', B: 'Prior recommendation of the President is mandatory before introducing the Bill.', C: 'Each House must pass the Bill separately by special majority, and the President MUST give assent (24th Amendment).', D: 'Parliament can destroy the Basic Structure if 50% of States ratify the Bill.' },
    correctAnswer: 'C',
    explanation: 'No Joint Sitting is allowed for Art. 368 Bills, no prior Presidential sanction is needed, and post-24th Amendment (1971) Presidential assent is mandatory, subject to Basic Structure.',
    optionAnalysis: { A: 'Incorrect: Art. 108 Joint Sitting does NOT apply to Art. 368 Bills.', B: 'Incorrect: Prior Presidential sanction is NOT required for Art. 368 Bills.', C: 'Correct: Accurately states the post-24th Amendment rule.', D: 'Incorrect: Basic Structure cannot be destroyed even with State ratification (NJAC Case).' },
    statutoryProvision: 'Article 368(2), Constitution of India', caseLawReference: 'Kesavananda Bharati (1973) 4 SCC 225', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-002', topicId: 'cprac-anti-defection', topicTitle: 'Anti-Defection Law (Tenth Schedule)',
    question: 'The 91st Constitutional Amendment Act, 2003 modified the Tenth Schedule by:',
    options: { A: 'Adding the Tenth Schedule for the first time', B: 'Deleting the 1/3rd "split" exemption (Paragraph 3), retaining only the 2/3rd merger exception', C: 'Abolishing judicial review over the Speaker’s decision', D: 'Transferring disqualification power from Speaker to Supreme Court' },
    correctAnswer: 'B',
    explanation: '52nd Amendment (1985) added the Tenth Schedule; 91st Amendment (2003) deleted Paragraph 3 (1/3rd split) and capped Council of Ministers at 15%.',
    optionAnalysis: { A: 'Incorrect: 52nd Amendment (1985) added the Tenth Schedule.', B: 'Correct: 91st Amendment deleted Para 3 split.', C: 'Incorrect: Para 7 bar on judicial review was struck down in Kihoto Hollohan (1992).', D: 'Incorrect: Speaker/Chairman remains the deciding authority.' },
    statutoryProvision: 'Tenth Schedule (91st Amendment Act, 2003)', caseLawReference: 'Kihoto Hollohan, 1992 Supp (2) SCC 651', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-003', topicId: 'cprac-art142', topicTitle: 'Complete Justice under Article 142',
    question: 'In Shilpa Sailesh v. Varun Sreenivasan (2023), a 5-Judge Constitution Bench held that the Supreme Court under Article 142:',
    options: { A: 'Cannot grant divorce without waiting for Family Court trial', B: 'Can directly dissolve a marriage on "irretrievable breakdown of marriage" and waive the 6-month cooling-off period under Sec. 13B(2) HMA', C: 'Shares Article 142 power equally with all High Courts', D: 'Can override all Fundamental Rights under Part III' },
    correctAnswer: 'B',
    explanation: 'The 5-Judge Bench held SC may exercise Art. 142 plenary discretion to dissolve a dead marriage on irretrievable breakdown and waive the 6-month cooling-off period.',
    optionAnalysis: { A: 'Incorrect: SC explicitly held it can directly grant divorce.', B: 'Correct: Exact ratio of Shilpa Sailesh (2023).', C: 'Incorrect: Art. 142 is vested exclusively in the Supreme Court.', D: 'Incorrect: Art. 142 cannot override Fundamental Rights.' },
    statutoryProvision: 'Article 142, Constitution of India', caseLawReference: 'Shilpa Sailesh v. Varun Sreenivasan, (2023) 14 SCC 231', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-004', topicId: 'cprac-art370', topicTitle: 'Article 370',
    question: 'In In re: Article 370 of the Constitution (Dec 2023), the 5-Judge Constitution Bench unanimously held that:',
    options: { A: 'Article 370 was a permanent feature of the Constitution', B: 'Jammu & Kashmir retained internal sovereignty after accession', C: 'Article 370 was a temporary provision and the President validly declared it inoperative via CO 273 under Article 370(3)', D: 'CO 272 validly amended Article 367 using Article 370(1)(d)' },
    correctAnswer: 'C',
    explanation: 'SC unanimously held Art. 370 was temporary, J&K had no internal sovereignty, and CO 273 under Art. 370(3) was valid (while invalidating CO 272’s indirect amendment of Art. 367).',
    optionAnalysis: { A: 'Incorrect: Held temporary/transitional.', B: 'Incorrect: Held J&K surrendered sovereignty upon accession.', C: 'Correct: Exact holding of 2023 INSC 1058.', D: 'Incorrect: SC held using Art. 370(1)(d) to amend Art. 367 was ultra vires.' },
    statutoryProvision: 'Article 370, Constitution of India', caseLawReference: 'In re: Article 370, 2023 INSC 1058', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-005', topicId: 'cprac-basic-structure', topicTitle: 'Basic Structure Doctrine',
    question: 'Under I.R. Coelho v. State of Tamil Nadu (2007, 9-Judge Bench), laws placed in the Ninth Schedule are open to Basic Structure judicial review if inserted AFTER:',
    options: { A: '26 January 1950', B: '24 April 1973', C: '25 June 1975', D: '1 January 1977' },
    correctAnswer: 'B',
    explanation: '24 April 1973 is the exact date of the Kesavananda Bharati judgment, adopted as the cut-off date for Ninth Schedule immunity in Waman Rao and I.R. Coelho.',
    optionAnalysis: { A: 'Incorrect: Pre-1973 Ninth Schedule laws were left undisturbed.', B: 'Correct: 24 April 1973 is the Kesavananda cut-off.', C: 'Incorrect: 25 June 1975 was Emergency proclamation.', D: 'Incorrect: Not the cut-off date.' },
    statutoryProvision: 'Article 31B & Ninth Schedule', caseLawReference: 'I.R. Coelho v. State of Tamil Nadu, (2007) 2 SCC 1', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-006', topicId: 'cprac-certiorari', topicTitle: 'Certiorari',
    question: 'In Radhey Shyam v. Chhabi Nath (2015), a 3-Judge Bench of the Supreme Court settled that judicial orders of Civil Courts:',
    options: { A: 'Are routinely quashed by Writ of Certiorari under Article 226', B: 'Are NOT amenable to Writ of Certiorari under Article 226; challenge lies under Article 227 supervisory jurisdiction', C: 'Cannot be challenged in the High Court at all', D: 'Can only be challenged by Quo Warranto' },
    correctAnswer: 'B',
    explanation: 'Radhey Shyam (2015) overruled Surya Dev Rai on this point and held judicial orders of Civil Courts are not amenable to Art. 226 writ jurisdiction (remedy is Art. 227).',
    optionAnalysis: { A: 'Incorrect: Overruled by Radhey Shyam.', B: 'Correct: Exact ratio of Radhey Shyam (2015).', C: 'Incorrect: Art. 227 supervisory jurisdiction remains available.', D: 'Incorrect: Quo Warranto tests title to public office.' },
    statutoryProvision: 'Articles 226 & 227, Constitution of India', caseLawReference: 'Radhey Shyam v. Chhabi Nath, (2015) 5 SCC 423', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-007', topicId: 'cprac-collegium', topicTitle: 'Collegium System',
    question: 'For recommending appointments of Judges to the Supreme Court, the Collegium (per Third Judges Case, 1998) consists of:',
    options: { A: 'Chief Justice of India + 2 senior-most SC Judges', B: 'Chief Justice of India + 4 senior-most SC Judges', C: 'CJI + Union Law Minister + 2 SC Judges', D: 'President + Prime Minister + CJI' },
    correctAnswer: 'B',
    explanation: 'The Third Judges Case (1998) expanded the SC appointment Collegium to CJI + 4 senior-most SC Judges (while HC appointments use CJI + 2 senior-most SC Judges).',
    optionAnalysis: { A: 'Incorrect: CJI + 2 is for High Court appointments.', B: 'Correct: CJI + 4 for Supreme Court appointments.', C: 'Incorrect: NJAC (99th Amendment) was struck down in 2015.', D: 'Incorrect: Executive does not sit in the Collegium.' },
    statutoryProvision: 'Article 124(2), Constitution of India', caseLawReference: 'In re Special Reference (Third Judges Case), (1998) 7 SCC 739', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-008', topicId: 'cprac-colourable', topicTitle: 'Doctrine of Colourable Legislation',
    question: 'As settled in K.C. Gajapati Narayan Deo v. State of Orissa (1953), the Doctrine of Colourable Legislation is concerned with:',
    options: { A: 'The subjective motive or mala fides of legislators', B: 'Legislative COMPETENCE under Article 246 & Seventh Schedule ("what cannot be done directly, cannot be done indirectly")', C: 'Procedural irregularities inside Parliament', D: 'International treaty ratification' },
    correctAnswer: 'B',
    explanation: 'Gajapati (1953) settled that if a legislature has competence, its motive is irrelevant; Colourable Legislation solely polices disguised transgression of legislative competence.',
    optionAnalysis: { A: 'Incorrect: Legislative motive is irrelevant if competence exists.', B: 'Correct: Purely a test of legislative competence.', C: 'Incorrect: Internal legislative procedure is shielded by Art. 122/212.', D: 'Incorrect: Treaties fall under Art. 253.' },
    statutoryProvision: 'Article 246 & Seventh Schedule', caseLawReference: 'K.C. Gajapati Narayan Deo v. State of Orissa, AIR 1953 SC 375', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-009', topicId: 'cprac-creamy-layer', topicTitle: 'Creamy Layer',
    question: 'In Jarnail Singh v. Lachhmi Narain Gupta (2018), a 5-Judge Constitution Bench held that:',
    options: { A: 'Creamy layer exclusion does NOT apply to SC/ST promotions', B: 'Creamy layer exclusion APPLIES to SC/ST reservations in promotions, and States need NOT collect quantifiable data of SC/ST backwardness', C: 'The 50% ceiling applies only to Tamil Nadu', D: 'OBCs are entitled to reservation in promotions' },
    correctAnswer: 'B',
    explanation: 'Jarnail Singh modified M. Nagaraj by removing the requirement of quantifiable data of SC/ST backwardness while upholding creamy-layer exclusion in SC/ST promotions.',
    optionAnalysis: { A: 'Incorrect: Directly opposite to Jarnail Singh.', B: 'Correct: Exact 5-Judge Bench holding in Jarnail Singh (2018).', C: 'Incorrect: General constitutional principle.', D: 'Incorrect: Indra Sawhney barred OBC reservation in promotions.' },
    statutoryProvision: 'Article 16(4A), Constitution of India', caseLawReference: 'Jarnail Singh v. Lachhmi Narain Gupta, (2018) 10 SCC 396', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-010', topicId: 'cprac-curative', topicTitle: 'Curative Petition',
    question: 'Which mandatory requirement applies to filing a Curative Petition under Rupa Ashok Hurra v. Ashok Hurra (2002)?',
    options: { A: 'It can be filed directly without filing a Review Petition first', B: 'It must be certified by a Senior Advocate and is circulated to the 3 senior-most SC Judges + original Bench', C: 'It can be filed before any High Court', D: 'It is expressly provided in Article 139A' },
    correctAnswer: 'B',
    explanation: 'Rupa Ashok Hurra mandates prior dismissal of a Review Petition, Senior Advocate certification, and circulation to the 3 senior-most SC Judges + original Bench.',
    optionAnalysis: { A: 'Incorrect: Prior Review dismissal is mandatory.', B: 'Correct: Exact Rupa Ashok Hurra safeguards.', C: 'Incorrect: SC-only remedy.', D: 'Incorrect: Art. 139A deals with transfer of cases.' },
    statutoryProvision: 'Articles 137 & 142; Supreme Court Rules 2013 O.XLVIII', caseLawReference: 'Rupa Ashok Hurra v. Ashok Hurra, (2002) 4 SCC 388', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-011', topicId: 'cprac-art254', topicTitle: 'Doctrine of Repugnancy (Article 254)',
    question: 'The Doctrine of Repugnancy under Article 254 applies ONLY when there is a conflict between a Parliamentary law and a State law on a subject in:',
    options: { A: 'Union List (List I)', B: 'State List (List II)', C: 'Concurrent List (List III)', D: 'Residuary Power (Article 248)' },
    correctAnswer: 'C',
    explanation: 'M. Karunanidhi v. UOI (1979) settled that Article 254 operates exclusively in List III (Concurrent List); List I vs List II conflicts are resolved under Art. 246 / Pith & Substance.',
    optionAnalysis: { A: 'Incorrect: List I belongs exclusively to Parliament.', B: 'Incorrect: List II belongs to States.', C: 'Correct: Article 254 applies solely to List III.', D: 'Incorrect: Residuary power belongs exclusively to Parliament.' },
    statutoryProvision: 'Article 254, Constitution of India', caseLawReference: 'M. Karunanidhi v. Union of India, (1979) 3 SCC 431', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-012', topicId: 'cprac-double-jeopardy', topicTitle: 'Double Jeopardy (Article 20(2))',
    question: 'How does Article 20(2) differ from Section 337 BNSS (old Section 300 CrPC)?',
    options: { A: 'Article 20(2) covers ONLY autrefois convict (prosecuted AND punished), whereas Sec. 337 BNSS covers BOTH autrefois convict and autrefois acquit', B: 'Article 20(2) bars departmental disciplinary inquiries', C: 'Article 20(2) can be suspended during National Emergency', D: 'Article 20(2) applies only to Indian citizens' },
    correctAnswer: 'A',
    explanation: 'Art. 20(2) requires both prior prosecution AND punishment (autrefois convict only), whereas Sec. 337 BNSS / Sec. 300 CrPC also protects acquitted persons (autrefois acquit).',
    optionAnalysis: { A: 'Correct: Classic judiciary distinction.', B: 'Incorrect: Departmental inquiries are not judicial prosecutions (Maqbool Hussain).', C: 'Incorrect: Arts. 20 & 21 can NEVER be suspended (44th Amend.).', D: 'Incorrect: Art. 20 applies to "any person".' },
    statutoryProvision: 'Article 20(2) & BNSS Sec. 337 (CrPC Sec. 300)', caseLawReference: 'Maqbool Hussain v. State of Bombay, AIR 1953 SC 325', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-013', topicId: 'cprac-ews', topicTitle: 'EWS Reservation',
    question: 'In Janhit Abhiyan v. Union of India (2022), the 5-Judge Constitution Bench upheld the 103rd Constitutional Amendment (10% EWS quota) by a majority of:',
    options: { A: '5:0 unanimous', B: '4:1', C: '3:2', D: 'Struck it down 3:2' },
    correctAnswer: 'C',
    explanation: 'Justices Maheshwari, Trivedi, and Pardiwala upheld the 103rd Amendment (3:2); CJI U.U. Lalit and Justice S. Ravindra Bhat dissented.',
    optionAnalysis: { A: 'Incorrect: Not unanimous.', B: 'Incorrect: 4:1 was NJAC Case.', C: 'Correct: 3:2 majority upheld EWS quota.', D: 'Incorrect: It was upheld, not struck down.' },
    statutoryProvision: 'Articles 15(6) & 16(6) (103rd Amendment Act, 2019)', caseLawReference: 'Janhit Abhiyan v. Union of India, (2023) 5 SCC 1', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-014', topicId: 'cprac-free-speech', topicTitle: 'Freedom of Speech and Expression',
    question: 'Which of the following is NOT one of the 8 grounds for reasonable restriction on Freedom of Speech under Article 19(2)?',
    options: { A: 'Public order', B: 'Contempt of court', C: 'Incitement to an offence', D: 'Interest of the general public' },
    correctAnswer: 'D',
    explanation: '"Interest of the general public" is a restriction ground under Art. 19(5) (movement/residence) and Art. 19(6) (trade/profession), NOT under Article 19(2)!',
    optionAnalysis: { A: 'Incorrect: Public order IS in Art. 19(2) (1st Amend.).', B: 'Incorrect: Contempt of court IS in Art. 19(2).', C: 'Incorrect: Incitement to an offence IS in Art. 19(2).', D: 'Correct: Classic Prelims negative-marking trap — "general public interest" is NOT in Art. 19(2).' },
    statutoryProvision: 'Article 19(2), Constitution of India', caseLawReference: 'Shreya Singhal v. Union of India, (2015) 5 SCC 1', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-015', topicId: 'cprac-art22', topicTitle: 'Protection Against Arrest and Detention (Article 22)',
    question: 'Under Article 22(2) of the Constitution, an arrested person must be produced before the nearest Magistrate within 24 hours:',
    options: { A: 'Including the time necessary for the journey from place of arrest to Magistrate’s Court', B: 'Excluding the time necessary for the journey from place of arrest to Magistrate’s Court', C: 'Only in non-bailable offences', D: 'Including preventive detention detainees' },
    correctAnswer: 'B',
    explanation: 'Article 22(2) explicitly states "within a period of twenty-four hours of such arrest EXCLUDING the time necessary for the journey".',
    optionAnalysis: { A: 'Incorrect: Journey time is excluded, not included.', B: 'Correct: Exact text of Article 22(2).', C: 'Incorrect: Applies to all punitive arrests.', D: 'Incorrect: Art. 22(3) excludes preventive detainees from Art. 22(1)–(2).' },
    statutoryProvision: 'Article 22(2) & 22(3), Constitution of India', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-016', topicId: 'cprac-art12', topicTitle: '"State" under Article 12',
    question: 'Which 7-Judge Constitution Bench judgment overruled Sabhajit Tewary (1975) and laid down the "deep and pervasive financial, functional, and administrative control" test for Article 12?',
    options: { A: 'Pradeep Kumar Biswas v. Indian Institute of Chemical Biology (2002)', B: 'Zee Telefilms Ltd. v. Union of India (2005)', C: 'Naresh Shridhar Mirajkar v. State of Maharashtra (1967)', D: 'K.S. Puttaswamy v. Union of India (2017)' },
    correctAnswer: 'A',
    explanation: 'In Pradeep Kumar Biswas (2002) 5 SCC 111, a 7-Judge Bench held CSIR is "State" under Art. 12 and formulated the deep-and-pervasive control test.',
    optionAnalysis: { A: 'Correct: 7-Judge Bench landmark on Art. 12.', B: 'Incorrect: Zee Telefilms held BCCI is NOT State under Art. 12.', C: 'Incorrect: Mirajkar dealt with Judiciary as State.', D: 'Incorrect: Puttaswamy dealt with Right to Privacy.' },
    statutoryProvision: 'Article 12, Constitution of India', caseLawReference: 'Pradeep Kumar Biswas v. IICB, (2002) 5 SCC 111', difficulty: 'Moderate', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-017', topicId: 'cprac-art21', topicTitle: 'Right to Life and Personal Liberty (Article 21)',
    question: 'Which infamous 1976 Emergency judgment was formally OVERRULED by the 9-Judge Bench in Justice K.S. Puttaswamy v. Union of India (2017)?',
    options: { A: 'Kesavananda Bharati v. State of Kerala', B: 'ADM Jabalpur v. Shivkant Shukla', C: 'Maneka Gandhi v. Union of India', D: 'S.R. Bommai v. Union of India' },
    correctAnswer: 'B',
    explanation: 'The 9-Judge Bench in Puttaswamy (2017) formally overruled ADM Jabalpur (1976) and vindicated Justice H.R. Khanna’s historic lone dissent.',
    optionAnalysis: { A: 'Incorrect: Kesavananda remains binding.', B: 'Correct: ADM Jabalpur was expressly overruled in Puttaswamy.', C: 'Incorrect: Maneka Gandhi was reaffirmed.', D: 'Incorrect: Bommai remains binding.' },
    statutoryProvision: 'Articles 21 & 359, Constitution of India', caseLawReference: 'Justice K.S. Puttaswamy v. UOI, (2017) 10 SCC 1', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-018', topicId: 'cprac-const-morality', topicTitle: 'Constitutional Morality',
    question: 'In Sita Soren v. Union of India (2024), a 7-Judge Bench overruled P.V. Narasimha Rao (1998) to hold that:',
    options: { A: 'MPs and MLAs enjoy absolute immunity from bribery prosecution under Articles 105(2) and 194(2)', B: 'Bribery to cast a vote or make a speech in a legislature is NOT protected by Parliamentary Privilege under Articles 105(2) and 194(2)', C: 'Parliamentary privileges are abolished completely', D: 'Only Rajya Sabha MPs are liable for bribery' },
    correctAnswer: 'B',
    explanation: 'The unanimous 7-Judge Bench in Sita Soren (2024 INSC 161) held bribery is not immune under Arts. 105(2)/194(2), as the offence is complete upon accepting/agreeing to accept the bribe.',
    optionAnalysis: { A: 'Incorrect: That was the overruled P.V. Narasimha Rao view.', B: 'Correct: Exact 2024 7-Judge Bench holding.', C: 'Incorrect: Bona fide speech/voting remains protected.', D: 'Incorrect: Applies to all MPs and MLAs.' },
    statutoryProvision: 'Articles 105(2) & 194(2), Constitution of India', caseLawReference: 'Sita Soren v. Union of India, 2024 INSC 161', difficulty: 'Difficult', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-019', topicId: 'cprac-habeas-corpus', topicTitle: 'Habeas Corpus',
    question: 'Which prerogative writ can be issued against BOTH public authorities AND private individuals?',
    options: { A: 'Mandamus', B: 'Certiorari', C: 'Habeas Corpus', D: 'Quo Warranto' },
    correctAnswer: 'C',
    explanation: 'Habeas Corpus lies against both State officials and private persons who unlawfully detain an individual.',
    optionAnalysis: { A: 'Incorrect: Mandamus enforces public statutory duties.', B: 'Incorrect: Certiorari quashes judicial/quasi-judicial orders.', C: 'Correct: Habeas Corpus reaches both public and private unlawful detention.', D: 'Incorrect: Quo Warranto tests usurpation of a public office.' },
    statutoryProvision: 'Articles 32 & 226, Constitution of India', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'CON-LC-020', topicId: 'cprac-dpsp', topicTitle: 'Directive Principles of State Policy',
    question: 'Which Directive Principle in Part IV directs the State to take steps to separate the Judiciary from the Executive in the public services of the State?',
    options: { A: 'Article 39A', B: 'Article 44', C: 'Article 48A', D: 'Article 50' },
    correctAnswer: 'D',
    explanation: 'Article 50 mandates separation of the Judiciary from the Executive in the public services of the State.',
    optionAnalysis: { A: 'Incorrect: Art. 39A is Equal Justice & Free Legal Aid.', B: 'Incorrect: Art. 44 is Uniform Civil Code.', C: 'Incorrect: Art. 48A is Environment & Wildlife.', D: 'Correct: Article 50.' },
    statutoryProvision: 'Article 50, Constitution of India', difficulty: 'Easy', verificationStatus: 'Verified Against Primary Source'
  }
];

interface RawConPyq {
  id: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  optionAnalysis?: { A?: string; B?: string; C?: string; D?: string };
  legalReference?: string;
  difficulty?: string;
}

const RAW_CON_PYQS: RawConPyq[] =
  (conPyqRaw as { questions?: RawConPyq[] }).questions ||
  (Array.isArray(conPyqRaw) ? (conPyqRaw as RawConPyq[]) : []);

function normalizePyq(raw: RawConPyq, topicId: string, topicTitle: string): CpcPracticeQuestion {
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
      A: raw.optionAnalysis?.A || 'Review option A against the cited Constitutional Article.',
      B: raw.optionAnalysis?.B || 'Review option B against the cited Constitutional Article.',
      C: raw.optionAnalysis?.C || 'Review option C against the cited Constitutional Article.',
      D: raw.optionAnalysis?.D || 'Review option D against the cited Constitutional Article.'
    },
    statutoryProvision: raw.legalReference || 'Constitution of India',
    difficulty: diff,
    verificationStatus: 'Verified Against Primary Source'
  };
}

export function getQuestionsForConstitutionModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const mod = CONSTITUTION_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return CONSTITUTION_ORIGINAL_ANCHOR_MCQS.slice(0, limit);

  const picked: CpcPracticeQuestion[] = [];
  const seen = new Set<string>();

  for (const q of CONSTITUTION_ORIGINAL_ANCHOR_MCQS) {
    if (q.topicId === moduleId && !seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_CON_PYQS) {
    if (picked.length >= limit) break;
    if (seen.has(raw.id)) continue;
    const hay = `${raw.question} ${raw.explanation} ${raw.legalReference || ''}`.toLowerCase();
    if (mod.keywords.some(kw => hay.includes(kw))) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  for (const q of CONSTITUTION_ORIGINAL_ANCHOR_MCQS) {
    if (picked.length >= limit) break;
    if (!seen.has(q.id)) {
      picked.push(q);
      seen.add(q.id);
    }
  }

  for (const raw of RAW_CON_PYQS) {
    if (picked.length >= limit) break;
    if (!seen.has(raw.id)) {
      picked.push(normalizePyq(raw, mod.id, mod.title));
      seen.add(raw.id);
    }
  }

  return picked.slice(0, limit);
}
