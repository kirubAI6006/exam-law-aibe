import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const BSA_URL = 'https://www.indiacode.nic.in/handle/123456789/20063';
export const IEA_URL = 'https://www.indiacode.nic.in/handle/123456789/2188';
export const EV_REVIEW_DATE = '2026-12-31';

const bsaMeta = (
  provision: string,
  lawVersion = 'BSA 2023 (Current) & IEA 1872 (Historical)'
): StatutoryMeta => ({
  actName: 'Bharatiya Sakshya Adhiniyam, 2023 / Indian Evidence Act, 1872',
  provision,
  lawVersion,
  sourceUrl: BSA_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: EV_REVIEW_DATE
});

export const EVIDENCE_OVERVIEW_MAP: VisualMindNode = {
  id: 'ev-root',
  title: 'Evidence Law: IEA 1872 (Historical) & BSA 2023 (Current — 14-Part Map)',
  level: 'subject',
  shortExplanation: 'A–N Master Map: Relevancy → Admissions/Confessions → Documentary/Electronic → Burden/Presumptions → Witnesses & Trial.',
  detailedExplanation:
    'BSA 2023 (170 Sections) replaced IEA 1872 (167 Sections) effective 1 July 2024. Under Sec. 170(2) BSA savings clause, trials/inquiries/proceedings pending immediately before 1 July 2024 continue under IEA 1872; fresh proceedings initiated on/after 1 July 2024 are governed by BSA 2023 (do not classify solely by offence date).',
  statutory: bsaMeta('Sec. 1–170 BSA 2023 / Sec. 1–167 IEA 1872 (Sec. 170 Savings)'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'ev-a-intro',
      title: 'A. Introduction, Definitions & Scope (Lex Fori)',
      level: 'chapter',
      shortExplanation: 'Evidence (Oral, Documentary, Electronic) · Facts in Issue · Relevant Facts · Proved / Disproved / Not Proved.',
      detailedExplanation:
        'Applies to all judicial proceedings in or before any court (including court-martials), NOT to affidavits or arbitration proceedings (Sec. 1 BSA / Sec. 1 IEA). Sec. 2(1)(e) BSA explicitly includes electronic/digital statements & electronic records within "Evidence".',
      statutory: bsaMeta('Sec. 1–2 BSA (Historical: Sec. 1–4 IEA)'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Evidence'
    },
    {
      id: 'ev-relevancy',
      title: 'B. Relevancy of Facts (Res Gestae, Motive, TIP, Conspiracy, Alibi)',
      level: 'chapter',
      shortExplanation: 'Sec. 3–14 BSA ↔ Sec. 5–16 IEA · Same transaction (4/6) · Motive/Conduct (6/8) · TIP (7/9) · Conspiracy (8/10) · Alibi (9/11).',
      detailedExplanation:
        'Only facts in issue and legally relevant facts may be proved. See dedicated Relevancy Topic Map for full statutory conditions & examples.',
      statutory: bsaMeta('Sec. 3–14 BSA (Historical: Sec. 5–16 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Res Gestae'
    },
    {
      id: 'ev-c-admissions',
      title: 'C. Admissions (Civil & Criminal Evidentiary Value)',
      level: 'chapter',
      shortExplanation: 'Sec. 15–21, 25 BSA ↔ Sec. 17–23, 31 IEA · Self-harming statements · Not conclusive, may operate as Estoppel.',
      detailedExplanation:
        'Statement (oral/documentary/electronic) suggesting inference as to fact in issue or relevant fact. Sec. 25 BSA / 31 IEA: Admissions are NOT conclusive proof, though they may operate as estoppel.',
      statutory: bsaMeta('Sec. 15–21, 25 BSA (Historical: Sec. 17–23, 31 IEA)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Admission'
    },
    {
      id: 'ev-confession',
      title: 'D. Confessions (Police Bar, Custody, Discovery & Co-Accused)',
      level: 'chapter',
      shortExplanation: 'Sec. 22–24 BSA ↔ Sec. 24–30 IEA · Police Bar (23(1)-(2)/25–26) · Discovery (23 Proviso/27) · Co-accused (24/30).',
      detailedExplanation:
        'Every confession is an admission, but not every admission is a confession (Pakala Narayana Swami 1939). Inducement/threat/coercion (added in BSA Sec. 22) vitiates confession. Only discovery portion distinctly leading to discovered fact is admissible (Pulukuri Kottaya 1947).',
      statutory: bsaMeta('Sec. 22–24 BSA (Historical: Sec. 24–30 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Confession'
    },
    {
      id: 'ev-dying-decl',
      title: 'E. Statements by Persons Who Cannot Be Called as Witnesses',
      level: 'chapter',
      shortExplanation: 'Sec. 26 BSA ↔ Sec. 32 IEA · Dying Declaration (26(a)/32(1)) · Business Records (26(b)) · Against Interest (26(c)).',
      detailedExplanation:
        '8 statutory exceptions to Hearsay Rule when maker is dead, cannot be found, incapable, or attendance causes unreasonable delay. Truthful dying declaration can be sole basis of conviction (Khushal Rao 1958).',
      statutory: bsaMeta('Sec. 26–27 BSA (Historical: Sec. 32–33 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Dying Declaration'
    },
    {
      id: 'ev-f-special',
      title: 'F. Special Relevance: Judgments, Expert Opinion & Character',
      level: 'chapter',
      shortExplanation: 'Judgments in Rem (35/41) · Expert Opinion (39/45) · Character in Civil (46/52) vs Criminal (47–48/53–54).',
      detailedExplanation:
        'Sec. 39 BSA expands Expert Opinion beyond science/art/handwriting/fingerprints to "any other field" + Sec. 39(2) Examiner of Electronic Evidence (79A IT Act). Good character relevant in criminal trials; bad character irrelevant unless accused leads good character.',
      statutory: bsaMeta('Sec. 34–50 BSA (Historical: Sec. 40–55 IEA)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Expert'
    },
    {
      id: 'ev-g-documentary',
      title: 'G. Documentary Evidence (Primary, Secondary, Public & Private)',
      level: 'chapter',
      shortExplanation: 'Primary (57/62) · Secondary (58/63) · When Secondary Permitted (60/65) · Public vs Private (74–77/74–78) · Oral Exclusion (94–95/91–92).',
      detailedExplanation:
        'Contents of documents must be proved by primary evidence except in 7 statutory contingencies u/s 60 BSA / 65 IEA. Certified copies prove public documents (Sec. 75–76 BSA).',
      statutory: bsaMeta('Sec. 56–98 BSA (Historical: Sec. 61–100 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Secondary Evidence'
    },
    {
      id: 'ev-electronic',
      title: 'H. Electronic Evidence & Digital Forensics',
      level: 'chapter',
      shortExplanation: 'Primary Electronic (57 Expl. 4–7 BSA) · Sec. 63 BSA + Schedule (old 65B IEA) · Hash Value & Chain of Custody.',
      detailedExplanation:
        'BSA Sec. 57 Expl. 4–7 recognizes electronic files stored/transmitted simultaneously or from proper custody as Primary Evidence. Secondary electronic outputs strictly require Sec. 63(4) BSA Schedule certificate (Part A + Part B expert + Hash value).',
      statutory: bsaMeta('Sec. 57, 61, 63 & Schedule BSA (Historical: Sec. 65A–65B IEA)'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: '65B'
    },
    {
      id: 'ev-burden',
      title: 'I. Burden of Proof (Legal vs Evidential, Civil vs Criminal)',
      level: 'chapter',
      shortExplanation: 'General Burden (104/101) · Onus (105/102) · Exceptions on Accused (108/105) · Special Knowledge (109/106).',
      detailedExplanation:
        'Legal burden (Sec. 104 BSA / 101 IEA) never shifts; evidential onus (Sec. 105 BSA / 102 IEA) shifts. Civil standard = Preponderance of Probabilities; Criminal = Beyond Reasonable Doubt. Sec. 109 BSA / 106 IEA (last-seen theory — State of Rajasthan v. Kashi Ram 2006) does not relieve prosecution of prima facie burden.',
      statutory: bsaMeta('Sec. 104–113 BSA (Historical: Sec. 101–110 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Burden of Proof'
    },
    {
      id: 'ev-j-presumptions',
      title: 'J. Presumptions (May Presume, Shall Presume & Conclusive Proof)',
      level: 'chapter',
      shortExplanation: 'Sec. 2(1)(h)/(l)/(b) BSA (old Sec. 4 IEA) · Legitimacy 280d (116/112) · Dowry Death (118/113B) · Rape Consent (120/114A).',
      detailedExplanation:
        'May Presume = discretionary presumption of fact (Sec. 119 BSA / 114 IEA). Shall Presume = mandatory rebuttable presumption of law (Sec. 118 Dowry Death, Sec. 120 Rape Consent). Conclusive Proof = irrebuttable statutory bar (Sec. 116 Legitimacy unless non-access proved).',
      statutory: bsaMeta('Sec. 2, 78–93, 114–120 BSA (Historical: Sec. 4, 79–90A, 111A–114A IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Presumption'
    },
    {
      id: 'ev-k-estoppel',
      title: 'K. Estoppel (Representation, Reliance & Alteration)',
      level: 'chapter',
      shortExplanation: 'Sec. 121–123 BSA ↔ Sec. 115–117 IEA · Rule of evidence (not cause of action) · No estoppel against statute/minor.',
      detailedExplanation:
        'Prevents a party from denying truth of a representation intentionally caused to be believed and acted upon to another’s detriment. Covers Tenant/Licensee (Sec. 122) & Acceptor/Bailee (Sec. 123).',
      statutory: bsaMeta('Sec. 121–123 BSA (Historical: Sec. 115–117 IEA)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Estoppel'
    },
    {
      id: 'ev-l-witnesses',
      title: 'L. Witnesses: Competency, Privileges, Child & Accomplice',
      level: 'chapter',
      shortExplanation: 'All competent if able to understand (124/118) · Privileges (128–134/122–129) · Accomplice (138/133 r/w 119 Ill. b).',
      detailedExplanation:
        'No minimum age for child witness (voir dire competency check). Privileges: spousal (128), affairs of State (129), professional advocate-client (132). Accomplice testimony is legally admissible (138 BSA / 133 IEA) but prudence requires material corroboration (119 Ill. b BSA / 114 Ill. b IEA).',
      statutory: bsaMeta('Sec. 124–139 BSA (Historical: Sec. 118–134 IEA)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Accomplice'
    },
    {
      id: 'ev-m-exam',
      title: 'M. Examination of Witnesses (Chief, Cross, Re-Exam, Hostile)',
      level: 'chapter',
      shortExplanation: 'Order (143/138) · Leading Qs (146/141–143) · Contradiction (148/145) · Hostile Witness (157/154) · Refreshing Memory (162/159).',
      detailedExplanation:
        'Leading questions barred in Chief/Re-exam (except introductory/undisputed) but freely allowed in Cross-examination. Hostile witness testimony is NOT wiped out completely — reliable portion can still be relied upon (Sat Paul v. Delhi Admn.).',
      statutory: bsaMeta('Sec. 140–168 BSA (Historical: Sec. 135–166 IEA)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Cross-examination'
    },
    {
      id: 'ev-n-improper',
      title: 'N. Improper Admission & Rejection of Evidence',
      level: 'chapter',
      shortExplanation: 'Sec. 169 BSA ↔ Sec. 167 IEA · Not by itself ground for new trial/reversal if sufficient independent evidence exists.',
      detailedExplanation:
        'Appellate court will not order retrial merely for improper admission or rejection unless the error caused failure of justice or altered the final decision.',
      statutory: bsaMeta('Sec. 169 BSA (Historical: Sec. 167 IEA)'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Improper admission'
    }
  ]
};

export const EVIDENCE_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'ev-topic-relevancy',
    title: 'Relevancy of Facts Map (Sec. 3–14 BSA / Sec. 5–16 IEA)',
    level: 'subject',
    shortExplanation: 'Res Gestae, Occasion/Cause, Motive/Conduct, TIP, Conspiracy, Alibi, State of Mind & Custom.',
    detailedExplanation: 'Every statutory relevancy gateway connecting circumstantial and direct facts to the fact in issue.',
    statutory: bsaMeta('Sec. 3–14 BSA / Sec. 5–16 IEA'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'rel-resgestae', title: 'Res Gestae – Same Transaction (Sec. 4 BSA / 6 IEA)', level: 'provision', shortExplanation: 'Spontaneous acts/utterances closely connected in time, place & continuity (Ratten; Gentela Vijayavardhan Rao).', detailedExplanation: 'Excludes fabricated afterthoughts; hearsay exception because spontaneity eliminates concoction.', statutory: bsaMeta('Sec. 4 BSA / Sec. 6 IEA'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'rel-motive', title: 'Occasion/Cause (5/7) & Motive, Preparation, Conduct (6/8)', level: 'provision', shortExplanation: 'Motive relevant (not mandatory if eyewitness exists); absconding/destroying evidence = subsequent conduct.', detailedExplanation: 'Statements accompanying & explaining conduct are relevant (Expl. 1–2); mere complaints vs bare statements distinguished.', statutory: bsaMeta('Sec. 5–6 BSA / Sec. 7–8 IEA'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'rel-tip', title: 'Explanatory Facts & Test Identification Parade (Sec. 7 BSA / 9 IEA)', level: 'provision', shortExplanation: 'TIP is corroborative only, NEVER substantive evidence (dock identification is substantive).', detailedExplanation: 'Conducted promptly during investigation to test witness memory where accused was previously unknown.', statutory: bsaMeta('Sec. 7 BSA / Sec. 9 IEA'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'rel-conspiracy', title: 'Things Said/Done by Conspirator (Sec. 8 BSA / 10 IEA)', level: 'provision', shortExplanation: 'Agency principle: acts/words during subsistence of conspiracy bind co-conspirators (Mirza Akbar 1940).', detailedExplanation: 'Statements made AFTER conspiracy ended (e.g., post-arrest confession) are NOT relevant u/s 8 BSA / 10 IEA!', statutory: bsaMeta('Sec. 8 BSA / Sec. 10 IEA'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'rel-alibi', title: 'Plea of Alibi & Inconsistent Facts (Sec. 9 BSA / 11 IEA)', level: 'provision', shortExplanation: 'Accused was elsewhere making presence at crime scene impossible; burden strictly on accused.', detailedExplanation: 'Failure of alibi does not automatically prove guilt — prosecution must still prove its own case.', statutory: bsaMeta('Sec. 9 BSA / Sec. 11 IEA'), examImportance: 'High', difficulty: 'Easy' },
      { id: 'rel-custom-mind', title: 'Custom (11/13), State of Mind (12/14) & Course of Business (14/16)', level: 'provision', shortExplanation: 'Proof of ancient/continuous custom; intention/knowledge/good faith; routine business dispatch.', detailedExplanation: 'State of mind must relate to the specific matter in question, not general disposition.', statutory: bsaMeta('Sec. 11–14 BSA / Sec. 13–16 IEA'), examImportance: 'Medium', difficulty: 'Moderate' }
    ]
  },
  {
    id: 'ev-topic-adm-conf',
    title: 'Admissions vs Confessions Dual Map (Sec. 15–25 BSA / 17–31 IEA)',
    level: 'subject',
    shortExplanation: 'Every Confession is an Admission, but NOT every Admission is a Confession.',
    detailedExplanation: 'Separate structural breakdown of Civil/Criminal Admissions vs Police/Judicial/Retracted/Co-Accused Confessions.',
    statutory: bsaMeta('Sec. 15–25 BSA / Sec. 17–31 IEA'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'adm-core', title: 'Admissions: Parties, Agents, Privies & Civil "Without Prejudice" (15–21, 25 BSA)', level: 'chapter', shortExplanation: 'Applies to civil & criminal cases; admissible against maker; NOT conclusive proof (25/31) but may operate as estoppel.', detailedExplanation: 'Sec. 21 BSA / 23 IEA protects civil settlement negotiations made "without prejudice". Self-serving admissions barred u/s 19 BSA / 21 IEA except 3 statutory exceptions.', statutory: bsaMeta('Sec. 15–21, 25 BSA / Sec. 17–23, 31 IEA'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'conf-types', title: 'Confessions: Judicial (Sec. 183 BNSS / 164 CrPC) vs Extra-Judicial & Retracted', level: 'chapter', shortExplanation: 'Judicial confession voluntary → strong; Extra-judicial → weak piece requiring corroboration; Retracted → needs independent corroboration.', detailedExplanation: 'Confession must admit the offence in terms or substantially all facts constituting the offence (Pakala Narayana Swami 1939).', statutory: bsaMeta('Sec. 22–24 BSA / Sec. 24–30 IEA'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'conf-police', title: 'Police Bar (23(1)-(2) BSA / 25–26 IEA) & Discovery (23 Proviso / 27 IEA)', level: 'chapter', shortExplanation: 'Confession to police or in police custody barred UNLESS leading distinctly to discovered fact (Pulukuri Kottaya).', detailedExplanation: 'BSA merges Sec. 25, 26 & 27 IEA into single Sec. 23 with Proviso; adds "coercion" alongside inducement/threat/promise in Sec. 22.', statutory: bsaMeta('Sec. 22–23 BSA / Sec. 24–27 IEA'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'conf-coaccused', title: 'Confession of Co-Accused (Sec. 24 BSA / Sec. 30 IEA)', level: 'provision', shortExplanation: 'Joint trial for same offence + implicates maker equally → NOT substantive evidence, only corroborative (Kashmira Singh 1952).', detailedExplanation: 'BSA Sec. 24 Explanation explicitly clarifies that a joint trial includes an absconding accused tried in absentia u/s 356 BNSS.', statutory: bsaMeta('Sec. 24 BSA / Sec. 30 IEA'), examImportance: 'High', difficulty: 'Difficult' }
    ]
  },
  {
    id: 'ev-topic-electronic',
    title: 'Electronic Evidence & Digital Forensics Map (Sec. 57, 61, 63 BSA / 65B IEA)',
    level: 'subject',
    shortExplanation: '14 Digital Sources · Hash/Chain of Custody · Primary vs Secondary Route · Judicial Evaluation.',
    detailedExplanation: 'Comprehensive map bridging digital forensics (WhatsApp, CCTV, server logs, cloud, GPS, metadata) with statutory admissibility. Hash value & forensic report prove INTEGRITY/AUTHENTICATION — they do NOT bypass mandatory Sec. 63(4) BSA / 65B(4) IEA certification for secondary copies!',
    statutory: bsaMeta('Sec. 57 Expl. 4–7, 61, 63 & Schedule BSA / Sec. 65A–65B IEA'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      { id: 'el-sources', title: 'A. Electronic Record Identification (14 Digital Artifacts)', level: 'concept', shortExplanation: 'Emails, WhatsApp/SMS, CCTV, Audio/Video, Server/Cloud Logs, Websites, Social Media, Digital Photos, GPS, Metadata, Databases.', detailedExplanation: 'All constitute "document" and "evidence" u/s 2(1)(d) & 2(1)(e) BSA 2023.', statutory: bsaMeta('Sec. 2(1)(d)-(e) & 61 BSA'), examImportance: 'High', difficulty: 'Easy' },
      { id: 'el-forensics', title: 'B. Digital Forensics, Hash Value & Chain of Custody', level: 'concept', shortExplanation: 'Source ID → Seizure/Imaging → SHA-256/MD5 Hash → Chain of Custody → Sec. 39(2) BSA / 79A IT Act Expert.', detailedExplanation: 'Hash value verifies bit-for-bit integrity (no tampering post-seizure), NOT automatic legal admissibility.', statutory: bsaMeta('Sec. 39(2) & Schedule BSA r/w Sec. 79A IT Act'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'el-admissibility', title: 'C. Legal Admissibility: Primary (Sec. 57) vs Secondary (Sec. 63 + Schedule)', level: 'provision', shortExplanation: 'Primary device/automated proper-custody file = No certificate; Secondary copy (CD/pendrive/printout) = Mandatory Certificate (Part A + Part B).', detailedExplanation: 'Arjun Panditrao Khotkar (2020) confirmed certificate is condition precedent for secondary copies; BSA adds mandatory Schedule format with Hash Value.', statutory: bsaMeta('Sec. 57 Expl. 4–7 & Sec. 63(4) BSA / Sec. 65B(4) IEA'), examImportance: 'Critical', difficulty: 'Difficult' }
    ]
  },
  {
    id: 'ev-topic-expert-estoppel',
    title: 'Expert Evidence (Sec. 39 BSA) & Estoppel (Sec. 121–123 BSA) Map',
    level: 'subject',
    shortExplanation: 'Medical, Forensic, DNA, Ballistics, Handwriting, Voice Experts (Advisory Only) + Estoppel Conditions & Exceptions.',
    detailedExplanation: 'Expert opinion assists court under Sec. 39 BSA / 45 IEA and NEVER binds the judge automatically. Estoppel u/s 121 BSA / 115 IEA bars inconsistent denial after induced reliance.',
    statutory: bsaMeta('Sec. 39–45 & 121–123 BSA / Sec. 45–51 & 115–117 IEA'),
    examImportance: 'High',
    difficulty: 'Moderate',
    children: [
      { id: 'exp-types', title: 'Expert Evidence Domains & Judicial Weight (Sec. 39 BSA / 45 IEA)', level: 'chapter', shortExplanation: 'Medical, Forensic, Handwriting, Fingerprint, Digital (39(2)), DNA, Ballistics, Voice ID · Advisory, requires corroboration.', detailedExplanation: 'Direct eyewitness account generally prevails over medical opinion unless medical evidence completely rules out ocular version (Solanki Chimanbhai).', statutory: bsaMeta('Sec. 39–45 BSA / Sec. 45–51 IEA'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'est-core', title: 'Estoppel Elements, Types & Exceptions (Sec. 121–123 BSA / 115–117 IEA)', level: 'chapter', shortExplanation: 'Representation + Reliance + Alteration of Position · Promissory Estoppel · Tenant/Bailee Estoppel.', detailedExplanation: 'NO estoppel against: (1) a statute, (2) a minor (Mohori Bibee), (3) pure point of law, or (4) where both parties knew the true facts. Connects with Contract Act, TPA Sec. 43 (Feeding Grant by Estoppel) & CPC.', statutory: bsaMeta('Sec. 121–123 BSA / Sec. 115–117 IEA'), examImportance: 'High', difficulty: 'Moderate' }
    ]
  }
];
