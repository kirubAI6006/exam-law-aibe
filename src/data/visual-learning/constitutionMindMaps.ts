import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const CONST_URL = 'https://www.indiacode.nic.in/handle/123456789/15240';
export const CONST_REVIEW_DATE = '2026-12-31';

const meta = (provision: string, lawVersion = 'Constitution of India (Current)'): StatutoryMeta => ({
  actName: 'Constitution of India',
  provision,
  lawVersion,
  sourceUrl: CONST_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: CONST_REVIEW_DATE
});

export const CONSTITUTION_OVERVIEW_MAP: VisualMindNode = {
  id: 'const-root',
  title: 'Constitution of India, 1950 (Complete 19-Part Architecture)',
  level: 'subject',
  shortExplanation: 'A–S Master Map: Historical Development, Preamble, Parts I–XXII, 12 Schedules, Writs, Federalism & Amendments.',
  detailedExplanation:
    'Adopted 26 Nov 1949; commenced 26 Jan 1950. Supreme law establishing sovereign, socialist, secular, democratic republic with federal structure, Fundamental Rights, independent judiciary, and Basic Structure supremacy.',
  statutory: meta('Preamble, Parts I–XXII & Schedules 1–12'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'quick-ref',
  children: [
    {
      id: 'const-a-history',
      title: 'A. Historical Background & Constitutional Development',
      level: 'chapter',
      shortExplanation: 'Regulating Act 1773 · Pitt’s India Act 1784 · GoI Acts 1919/1935 · Independence Act 1947 · Constituent Assembly.',
      detailedExplanation:
        'Regulating Act 1773 created Supreme Court at Calcutta (1774) & Governor-General of Bengal. GoI Act 1919 introduced Dyarchy in Provinces; GoI Act 1935 supplied federal scheme, provincial autonomy, Federal Court & 3 Legislative Lists. Constituent Assembly (Dr. Rajendra Prasad President; Dr. B.R. Ambedkar Drafting Committee Chair) adopted Constitution on 26 Nov 1949.',
      statutory: meta('Art. 394 & 395 (Commencement & Repeal of 1935/1947 Acts)'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Constituent Assembly'
    },
    {
      id: 'const-b-preamble',
      title: 'B. Preamble (Identity & Objectives)',
      level: 'chapter',
      shortExplanation: 'Sovereign, Socialist, Secular, Democratic, Republic · Justice, Liberty, Equality, Fraternity.',
      detailedExplanation:
        '42nd Amendment (1976) inserted "Socialist", "Secular" and "Integrity". Kesavananda Bharati (1973) overruled Berubari Union (1960) to hold Preamble is an integral part of Constitution and subject to Basic Structure.',
      statutory: meta('Preamble (42nd Amendment 1976)'),
      caseLawPrinciples: ['Kesavananda Bharati (1973): Preamble is part of Constitution & key to interpret ambiguous provisions'],
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Preamble'
    },
    {
      id: 'const-c-structure',
      title: 'C. Constitutional Structure (Parts, Schedules & Basic Structure)',
      level: 'chapter',
      shortExplanation: '22 Original Parts (25 numbered) · 12 Schedules · Art. 368 Amendments · Basic Structure.',
      detailedExplanation:
        'Schedules 1–12 cover States/UTs (1), Emoluments (2), Oaths (3), RS Seats (4), Scheduled Areas (5–6), Union/State/Concurrent Lists (7), 22 Languages (8), Protected Acts (9 — post-1973 open to review), Anti-Defection (10), Panchayats (11), Municipalities (12).',
      statutory: meta('Schedules 1–12 & Art. 368'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Schedule'
    },
    {
      id: 'const-d-territory',
      title: 'D. Union & Its Territory (Arts. 1–4)',
      level: 'chapter',
      shortExplanation: 'Art. 1 India = Union of States · Art. 2 Admission · Art. 3 New States/Boundaries · Art. 4 Simple Majority.',
      detailedExplanation:
        'Parliament can form new States or alter boundaries/names by simple majority (Art. 3 & 4 — NOT an Art. 368 amendment; President refers Bill to State Legislature for non-binding opinion). Ceding Indian territory to foreign state DOES require Art. 368 amendment (Berubari Union 1960).',
      statutory: meta('Articles 1–4 (Part I)'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Article 3'
    },
    {
      id: 'const-e-citizenship',
      title: 'E. Citizenship (Arts. 5–11)',
      level: 'chapter',
      shortExplanation: 'Single Citizenship · Domicile (5) · Migration (6–7) · Voluntary foreign citizenship terminates (9) · Parliament power (11).',
      detailedExplanation:
        'Arts. 5–8 determined citizenship at commencement (26 Jan 1950). Art. 9 bars dual citizenship. Art. 11 empowers Parliament to regulate acquisition/termination via Citizenship Act, 1955.',
      statutory: meta('Articles 5–11 (Part II)'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Citizenship'
    },
    {
      id: 'const-fr',
      title: 'F. Fundamental Rights (Arts. 12–35 — Part III)',
      level: 'chapter',
      shortExplanation: 'State (12) · Judicial Review (13) · Equality (14–18) · Freedoms (19–22) · Exploitation (23–24) · Religion (25–28) · Minorities (29–30) · Writs (32).',
      detailedExplanation:
        'Justiciable constitutional rights enforceable directly in Supreme Court (Art. 32) and High Courts (Art. 226). Golden Triangle (Arts. 14, 19, 21) ensures any State deprivation of liberty is fair, just, reasonable, and proportionate. See dedicated Topic Map for all Articles 12–35.',
      statutory: meta('Articles 12–35 (Part III)'),
      caseLawPrinciples: ['Maneka Gandhi (1978) · Puttaswamy (2017) · Indra Sawhney (1992) · Shreya Singhal (2015)'],
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Fundamental Rights'
    },
    {
      id: 'const-g-dpsp',
      title: 'G. Directive Principles of State Policy (Arts. 36–51 — Part IV)',
      level: 'chapter',
      shortExplanation: 'Non-justiciable (37) · Welfare State (38) · Free Legal Aid (39A) · Panchayats (40) · UCC (44) · Separation of Judiciary (50).',
      detailedExplanation:
        'Fundamental in governance of the country (Art. 37). Minerva Mills (1980) held harmony and balance between Fundamental Rights (Part III) and DPSP (Part IV) is a Basic Structure feature.',
      statutory: meta('Articles 36–51 (Part IV)'),
      caseLawPrinciples: ['Minerva Mills v. UOI (1980): FRs and DPSP are two wheels of a chariot'],
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Directive Principles'
    },
    {
      id: 'const-h-duties',
      title: 'H. Fundamental Duties (Art. 51A — Part IVA)',
      level: 'chapter',
      shortExplanation: '10 Duties added by 42nd Amend. (1976, Swaran Singh) + 11th Duty (education 6–14 yrs) by 86th Amend. (2002).',
      detailedExplanation:
        'Applicable ONLY to Citizens. Non-enforceable directly by writ unless backed by statute, but courts use Art. 51A to interpret reasonableness of restrictions under Art. 19.',
      statutory: meta('Article 51A (Part IVA)'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Fundamental Duties'
    },
    {
      id: 'const-i-union-exec',
      title: 'I. Union Executive (Arts. 52–78)',
      level: 'chapter',
      shortExplanation: 'President (52–62) · VP (63–71) · Pardoning (72) · CoM & PM (74–75) · Attorney General (76).',
      detailedExplanation:
        'President is constitutional head bound by aid & advice of Council of Ministers (Art. 74(1) — may send back ONCE for reconsideration). CoM collectively responsible to Lok Sabha (Art. 75(3)). Attorney General (Art. 76) has right of audience in all courts & right to speak (not vote) in Parliament (Art. 88).',
      statutory: meta('Articles 52–78 (Part V Ch. I)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'President'
    },
    {
      id: 'const-j-parliament',
      title: 'J. Parliament (Arts. 79–122)',
      level: 'chapter',
      shortExplanation: 'President + RS + LS (79) · Privileges (105) · Joint Sitting (108) · Money Bill (110) · Assent (111) · Budget (112) · Ordinance (123).',
      detailedExplanation:
        'Money Bill (Art. 110) introduced ONLY in Lok Sabha with President’s recommendation; Speaker’s certification is final; Rajya Sabha can hold max 14 days; NO joint sitting for Money or Constitutional Amendment Bills.',
      statutory: meta('Articles 79–123 (Part V Ch. II–III)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Money Bill'
    },
    {
      id: 'const-k-state-exec',
      title: 'K. State Executive (Arts. 153–167)',
      level: 'chapter',
      shortExplanation: 'Governor (153–161) · Pardoning (161, no death sentence pardon) · CoM & CM (163–164) · Advocate General (165).',
      detailedExplanation:
        'Governor acts on aid & advice of State CoM except narrow constitutional discretion (Art. 163; Nabam Rebia 2016). Governor can commute/remit death sentence but CANNOT pardon death sentence or court-martial (unlike President u/A 72).',
      statutory: meta('Articles 153–167 & 213 (Part VI Ch. II)'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Governor'
    },
    {
      id: 'const-l-state-leg',
      title: 'L. State Legislature (Arts. 168–212)',
      level: 'chapter',
      shortExplanation: 'Legislative Assembly (Vidhan Sabha) · Council (169 Creation/Abolition) · Assent & Reservation for President (200–201).',
      detailedExplanation:
        'Parliament creates/abolishes State Legislative Council u/A 169 upon State Assembly special-majority resolution. Under Art. 200, Governor may assent, withhold, return (non-Money Bill), or reserve Bill for President’s consideration (Art. 201).',
      statutory: meta('Articles 168–212 (Part VI Ch. III)'),
      examImportance: 'Medium',
      difficulty: 'Moderate',
      mcqKeyword: 'State Legislature'
    },
    {
      id: 'const-writs',
      title: 'M. Judiciary: Supreme Court, High Courts & Subordinate Courts',
      level: 'chapter',
      shortExplanation: 'SC (124–147: Original 131, SLP 136, Binding Law 141, Complete Justice 142, Advisory 143) · HCs (214–231: Writs 226, Superintendence 227) · Subordinate (233–237).',
      detailedExplanation:
        'Integrated single judiciary. SC & HC are Courts of Record (Arts. 129, 215). Judicial Review under Arts. 32 & 226 is Basic Structure (L. Chandra Kumar 1997). High Court controls subordinate judiciary (Art. 235).',
      statutory: meta('Articles 124–147, 214–237'),
      caseLawPrinciples: ['L. Chandra Kumar (1997): Art. 226/227 judicial review over tribunals cannot be excluded'],
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Supreme Court'
    },
    {
      id: 'const-n-centre-state',
      title: 'N. Centre-State Relations (Legislative, Administrative & Financial)',
      level: 'chapter',
      shortExplanation: '3 Lists (246) · Residuary (248) · Parliament on State List (249–253) · Repugnancy (254) · Inter-State Council (263) · Finance Comm. (280) · All-India Services (312).',
      detailedExplanation:
        'Union prevails over Concurrent List conflicts unless State law received Presidential assent (Art. 254(2)). Parliament may legislate on State subjects in national interest (Art. 249 RS 2/3rd), during Emergency (250), by State consent (252), or for international treaties (253).',
      statutory: meta('Articles 245–293 & 312 (Parts XI, XII, XIV)'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Repugnancy'
    },
    {
      id: 'const-federal-emerg',
      title: 'O. Emergency Provisions (Arts. 352–360 — Part XVIII)',
      level: 'chapter',
      shortExplanation: 'National Emergency (352 — Armed Rebellion) · President’s Rule (356 — S.R. Bommai) · Financial Emergency (360).',
      detailedExplanation:
        '44th Amendment (1978) replaced "internal disturbance" with "armed rebellion", required written Cabinet recommendation, 1-month parliamentary special-majority approval, and barred suspension of Arts. 20 & 21 (Art. 359). Art. 356 is subject to judicial review & floor test (S.R. Bommai 1994).',
      statutory: meta('Articles 352–360 (Part XVIII)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Emergency'
    },
    {
      id: 'const-p-institutions',
      title: 'P. Constitutional & Statutory Institutions',
      level: 'chapter',
      shortExplanation: 'CAG (148) · Finance Comm. (280) · UPSC/SPSC (315) · ECI (324) · NCSC (338) · NCST (338A) · NCBC (338B).',
      detailedExplanation:
        'Independent constitutional bodies insulated via security of tenure and Consolidated Fund expenditure: CAG audits Union/State accounts (148–151); UPSC/SPSC recruit civil services (315–323); ECI conducts Parliament/State/Presidential elections (324).',
      statutory: meta('Articles 148, 280, 315, 324, 338–338B'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Election Commission'
    },
    {
      id: 'const-q-elections',
      title: 'Q. Elections, Representation & Anti-Defection (Tenth Schedule)',
      level: 'chapter',
      shortExplanation: 'Adult Suffrage (326) · Election Petition Bar (329(b)) · Anti-Defection (10th Sch. — 52nd & 91st Amend.).',
      detailedExplanation:
        'Art. 329(b) bars ordinary court interference in ongoing elections — challenge only via Election Petition in High Court under RPA 1951. Tenth Schedule disqualifies members for voluntary party resignation or defying whip; Speaker’s decision is subject to judicial review (Kihoto Hollohan 1992).',
      statutory: meta('Articles 324–329 & Tenth Schedule'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Anti-Defection'
    },
    {
      id: 'const-amendment',
      title: 'R. Constitutional Amendments (Art. 368 & Basic Structure)',
      level: 'chapter',
      shortExplanation: 'Special Majority (2/3rd present + majority of total) · Federal Provisions (+ ½ States Ratification) · Basic Structure Cap.',
      detailedExplanation:
        'Amendment Bill can start in either House (no prior Presidential permission, no Joint Sitting, President MUST assent post-24th Amend. 1971). Parliament cannot alter Basic Structure (Kesavananda Bharati 1973; Minerva Mills 1980).',
      statutory: meta('Article 368 (Part XX)'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Article 368'
    },
    {
      id: 'const-s-local',
      title: 'S. Local Self-Government (73rd & 74th Amendments)',
      level: 'chapter',
      shortExplanation: 'Panchayats (Part IX, Arts. 243–243O, 11th Sch. 29 items) · Municipalities (Part IXA, Arts. 243P–243ZG, 12th Sch. 18 items).',
      detailedExplanation:
        'Mandates 3-tier Panchayati Raj, Gram Sabha (243A), 5-yr term, 1/3rd reservation for women (243D), State Election Commission (243K), and State Finance Commission (243I).',
      statutory: meta('Parts IX & IXA (73rd & 74th Amendments 1992)'),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Panchayat'
    }
  ]
};

export const CONSTITUTION_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'const-topic-fr-full',
    title: 'Detailed Fundamental Rights Map (Articles 12–35)',
    level: 'subject',
    shortExplanation: 'Complete Article-by-Article interactive map covering Art. 12 through Art. 35.',
    detailedExplanation: 'Granular breakdown of every Fundamental Right, constitutional restriction, exception, and leading Supreme Court test.',
    statutory: meta('Articles 12–35 (Part III)'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'fr-art12', title: 'Article 12 – Definition of "State"', level: 'provision', shortExplanation: 'Union/State Govt & Legislatures, Local Authorities & "Other Authorities" (Ajay Hasia 6-test).', detailedExplanation: 'Includes statutory corporations, govt-controlled societies & instrumentalities (R.D. Shetty 1979; Ajay Hasia 1981; Pradeep Kumar Biswas 2002). BCCI held not "State" (Zee Telefilms 2005).', statutory: meta('Article 12'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art13', title: 'Article 13 – Judicial Review, Severability & Eclipse', level: 'provision', shortExplanation: 'Pre-const. (13(1) Eclipse) & Post-const. (13(2) Void ab initio) laws inconsistent with Part III.', detailedExplanation: 'Law includes ordinances, orders, bye-laws, rules, notifications, customs (13(3)), but NOT Art. 368 constitutional amendments (13(4) — subject instead to Basic Structure).', statutory: meta('Article 13'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art14', title: 'Article 14 – Equality, Reasonable Classification & Non-Arbitrariness', level: 'provision', shortExplanation: 'Equality before law (UK negative) + Equal protection (US positive) · Intelligible Differentia + Rational Nexus.', detailedExplanation: 'Forbids class legislation, permits reasonable classification (Anwar Ali Sarkar). Dynamic facet: Arbitrariness is antithesis of equality (E.P. Royappa 1974; Shayara Bano 2017 Manifest Arbitrariness).', statutory: meta('Article 14'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art15', title: 'Article 15 – Anti-Discrimination & Special Provisions (Citizens Only)', level: 'provision', shortExplanation: 'No discrimination ONLY on Religion, Race, Caste, Sex, Place of Birth · Special provisions: Women/Children (15(3)), SEBC/SC/ST (15(4)-(5)), EWS 10% (15(6)).', detailedExplanation: '103rd Amendment (2019) added 15(6) EWS 10% reservation (upheld 3:2 in Janhit Abhiyan 2022).', statutory: meta('Article 15'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art16', title: 'Article 16 – Public Employment & Reservation Limits', level: 'provision', shortExplanation: 'Equal opportunity (16(1)) · Backward classes (16(4)) · SC/ST promotion (16(4A)) · 50% cap & Creamy Layer (Indra Sawhney).', detailedExplanation: 'Indra Sawhney (1992): 50% ceiling, creamy layer exclusion for OBCs; M. Nagaraj (2006) & Jarnail Singh (2018) govern Art. 16(4A) promotion reservation.', statutory: meta('Article 16'), examImportance: 'Critical', difficulty: 'Difficult' },
      { id: 'fr-art17-18', title: 'Articles 17 & 18 – Untouchability & Titles', level: 'provision', shortExplanation: 'Art. 17: Absolute abolition of untouchability (horizontal right) · Art. 18: No titles except Military/Academic (Bharat Ratna valid — Balaji Raghavan).', detailedExplanation: 'Art. 17 is enforceable even against private individuals (backed by PCRA 1955 & SC/ST Act 1989).', statutory: meta('Articles 17 & 18'), examImportance: 'High', difficulty: 'Easy' },
      { id: 'fr-art19', title: 'Article 19 – Six Freedoms (Citizens Only) & Reasonable Restrictions', level: 'provision', shortExplanation: 'Speech (a), Assembly (b), Association/Co-op (c), Movement (d), Residence (e), Profession (g) · Restrictions in 19(2)–(6).', detailedExplanation: 'Right to Property (19(1)(f)) deleted by 44th Amend. (1978) → Art. 300A legal right. Shreya Singhal (2015) struck down Sec. 66A IT Act for overbreadth & chilling effect under Art. 19(1)(a)/(2).', statutory: meta('Article 19'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art20', title: 'Article 20 – Criminal Conviction Protections (Non-Suspendable)', level: 'provision', shortExplanation: '20(1) Ex-Post Facto · 20(2) Double Jeopardy · 20(3) Self-Incrimination (Selvi 2010).', detailedExplanation: 'Art. 20(1) bars retroactive criminal law/penalty (not civil tax or procedural changes). Art. 20(2) requires BOTH prior prosecution AND punishment. Art. 20(3) bars compelled testimonial evidence.', statutory: meta('Article 20'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art21', title: 'Article 21 & 21A – Life, Personal Liberty, Privacy & Education', level: 'provision', shortExplanation: 'Fair, Just & Reasonable Procedure (Maneka Gandhi) · Privacy (Puttaswamy) · Livelihood (Olga Tellis) · Dignity · Legal Aid · Speedy Trial · 21A Free Education (6–14 yrs).', detailedExplanation: '21A inserted by 86th Amendment (2002) following Unni Krishnan (1993). Non-suspendable even during Emergency.', statutory: meta('Articles 21 & 21A'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art22', title: 'Article 22 – Arrest & Preventive Detention Safeguards', level: 'provision', shortExplanation: '22(1)-(2) Grounds of arrest, Counsel & 24-Hr Magistrate rule · 22(4)-(7) Preventive detention (3-month Advisory Board cap).', detailedExplanation: '24-hour rule excludes journey time (r/w Sec. 58 BNSS / 57 CrPC). Preventive detention cannot exceed 3 months without Advisory Board approval.', statutory: meta('Article 22'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'fr-art23-24', title: 'Articles 23–24 – Against Exploitation (Trafficking, Begar & Child Labour)', level: 'provision', shortExplanation: 'Art. 23: Bars human trafficking & forced labour (incl. paying below minimum wage — PUDR) · Art. 24: Bars child <14 yrs in hazardous work.', detailedExplanation: 'Enforceable against both State and private individuals.', statutory: meta('Articles 23–24'), examImportance: 'High', difficulty: 'Easy' },
      { id: 'fr-art25-28', title: 'Articles 25–28 – Freedom of Religion & Secularism', level: 'provision', shortExplanation: '25 Individual conscience (subject to public order, morality, health) · 26 Denominations · 27 No religious tax · 28 Educational instruction.', detailedExplanation: 'Essential Religious Practices Test (Shirur Mutt 1954; Shayara Bano 2017; Sabarimala 2018).', statutory: meta('Articles 25–28'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'fr-art29-30', title: 'Articles 29–30 – Cultural & Minority Educational Rights', level: 'provision', shortExplanation: '29 Preserve language/script/culture · 30 Religious & linguistic minorities’ right to establish & administer institutions (T.M.A. Pai).', detailedExplanation: 'Minority status determined State-wise for State laws (T.M.A. Pai Foundation 2002).', statutory: meta('Articles 29–30'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'fr-art32-35', title: 'Articles 32 & 33–35 – Constitutional Remedies & Special Provisions', level: 'provision', shortExplanation: '32 Heart & Soul (5 Writs in SC) · 33 Armed forces modification · 34 Martial law · 35 Parliament exclusive power.', detailedExplanation: 'Dr. Ambedkar called Art. 32 the "Heart and Soul of the Constitution". Cannot be suspended except per Art. 359.', statutory: meta('Articles 32–35'), examImportance: 'Critical', difficulty: 'Easy' }
    ]
  },
  {
    id: 'const-topic-authorities',
    title: 'Constitutional Authorities Map (President, Governor, Parliament & Judiciary)',
    level: 'subject',
    shortExplanation: 'Comparative powers, appointment, removal, ordinances, pardons & judicial jurisdiction.',
    detailedExplanation: 'Side-by-side structural hierarchy of Union Executive, State Executive, Parliament, and Integrated Judiciary.',
    statutory: meta('Parts V & VI (Arts. 52–237)'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'auth-pres', title: 'President of India (Arts. 52–74, 123)', level: 'chapter', shortExplanation: 'Electoral College (54) · 35 yrs (58) · Impeachment 2/3rd Total (61) · Pardon (72) · Ordinance (123) · Veto (111) · Emergency (352–360).', detailedExplanation: 'Elected by elected MPs + elected MLAs (incl. Delhi & Puducherry). Impeachment solely for "violation of the Constitution" (Art. 61). Ordinance (123) lapses 6 weeks after Parliament reassembles.', statutory: meta('Articles 52–74, 111, 123'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'auth-gov', title: 'Governor of State (Arts. 153–163, 200, 213)', level: 'chapter', shortExplanation: 'Appointed by President (155) · Pleasure (156, B.P. Singhal) · Pardon except Death (161) · Reserve Bills (200) · Ordinance (213).', detailedExplanation: 'Discretion strictly limited to constitutional express/implied cases (Nabam Rebia 2016). Removal at pleasure cannot be arbitrary/mala fide (B.P. Singhal 2010).', statutory: meta('Articles 153–163, 200–201, 213'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'auth-parl', title: 'Parliament (Arts. 79–122)', level: 'chapter', shortExplanation: 'LS + RS + President · Ordinary/Money/Financial/Amendment Bills · Joint Sitting (108) · Privileges (105) · Committees.', detailedExplanation: 'Joint Sitting (Art. 108) presided by Lok Sabha Speaker; available ONLY for Ordinary & Financial Bills (NEVER Money Bills or Art. 368 Bills).', statutory: meta('Articles 79–122'), examImportance: 'High', difficulty: 'Moderate' },
      { id: 'auth-jud', title: 'Judiciary: SC, High Courts & Subordinate Courts', level: 'chapter', shortExplanation: 'SC Collegium (124) · Removal (124(4)) · Original (131) · Appeal (132–134) · SLP (136) · Review (137) · Curative (Rupa Ashok Hurra) · Advisory (143) · HC Writs/Superintendence (226/227).', detailedExplanation: 'Curative Petition evolved in Rupa Ashok Hurra (2002) to prevent gross miscarriage of justice after Review dismissal. Subordinate judicial officers appointed/controlled under Arts. 233–235.', statutory: meta('Articles 124–147 & 214–237'), examImportance: 'Critical', difficulty: 'Moderate' }
    ]
  }
];
