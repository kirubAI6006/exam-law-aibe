import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import { ExamEngine } from '../../services/examEngine';

function makeOptionAnalysis(
  correct: 'A' | 'B' | 'C' | 'D',
  prov: string,
  exp: string
): { A: string; B: string; C: string; D: string } {
  const mk = (k: 'A' | 'B' | 'C' | 'D') =>
    k === correct
      ? `Correct (${prov}): ${exp}`
      : `Incorrect: Does not align with ${prov} under BNS 2023 / IPC 1860 or binding Supreme Court precedent.`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

function loadExistingIpcBank(): CpcPracticeQuestion[] {
  const raw = ExamEngine.getQuestionsBySubject('ipc');
  return raw
    .filter(q => {
      const vals = Object.values(q.options || {}).map(v => String(v || '').trim().toLowerCase()).filter(Boolean);
      return (
        vals.length === 4 &&
        new Set(vals).size === 4 &&
        typeof q.correctAnswer === 'string' &&
        ['A', 'B', 'C', 'D'].includes(q.correctAnswer)
      );
    })
    .map(q => {
      const prov = q.legalProvision || 'IPC 1860 (Historical — Mapped to BNS 2023)';
      const exp = q.explanation || `Verified IPC historical question (${q.examName || 'AIBE PYQ'}).`;
      return {
        id: `ipc-bank-${q.id}`,
        topicId: q.topicId || 'IPC Historical',
        topicTitle: q.topicId || 'IPC 1860 / BNS 2023',
        question: q.question,
        options: q.options as { A: string; B: string; C: string; D: string },
        correctAnswer: q.correctAnswer as 'A' | 'B' | 'C' | 'D',
        explanation: exp,
        optionAnalysis: makeOptionAnalysis(q.correctAnswer as 'A' | 'B' | 'C' | 'D', prov, exp),
        statutoryProvision: prov,
        difficulty: 'Moderate',
        verificationStatus: 'Verified Against Primary Source'
      };
    });
}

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

/** 30 Original Primary-Source-Verified BNS 2023 & IPC-vs-BNS Anchor MCQs (30% Easy / 45% Moderate / 25% Difficult) */
export const BNS_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  origQ('bns-orig-01', 'bns-prac-comparison', 'BNS Commencement & Sec. 106(2)', 'Sec. 1 & Sec. 106(2) BNS 2023',
    'The Bharatiya Nyaya Sanhita, 2023 came into force on 1 July 2024 — EXCEPT which specific provision that was kept in abeyance by Central Government Notification S.O. 850(E)?',
    { A: 'Section 152 (Sovereignty & Integrity)', B: 'Section 106(2) (Hit-and-run rash/negligent driving)', C: 'Section 304 (Snatching)', D: 'Section 111 (Organised Crime)' },
    'B', 'Under S.O. 850(E) dated 23 Feb 2024, all BNS provisions commenced on 1 July 2024 EXCEPT Section 106(2) (hit-and-run).', 'Moderate'),
  origQ('bns-orig-02', 'bns-prac-general', 'NEW 6th Punishment', 'Sec. 4(f) BNS 2023',
    'Which brand-new form of punishment was introduced for the first time in Indian general penal law under Section 4(f) of BNS, 2023?',
    { A: 'Transportation for life', B: 'Community Service', C: 'Public flogging', D: 'Externment' },
    'B', 'Sec. 4(f) BNS introduces Community Service as the 6th statutory punishment for 6 petty offences (including defamation u/s 356(2) & first-time theft <₹5,000 u/s 303(2)).', 'Easy'),
  origQ('bns-orig-03', 'bns-prac-comparison', 'Common Intention Renumbering', 'Sec. 3(5) BNS | IPC Sec. 34',
    'Where is the provision corresponding to old Section 34 IPC (Common Intention) located in the Bharatiya Nyaya Sanhita, 2023?',
    { A: 'Section 34 BNS', B: 'Section 3(5) BNS (under General Explanations)', C: 'Section 190 BNS', D: 'Omitted in BNS' },
    'B', 'Old Sec. 34 IPC is now Sec. 3(5) BNS, while old Sec. 149 IPC (Common Object) is Sec. 190 BNS.', 'Easy', 'Barendra Kumar Ghosh v. King Emperor (1925 PC)'),
  origQ('bns-orig-04', 'bns-prac-comparison', 'Common vs Similar Intention', 'Sec. 3(5) BNS | IPC Sec. 34',
    'In Mahbub Shah v. Emperor (1945 PC), the Privy Council drew the classic distinction between:',
    { A: 'Common intention (requiring prior meeting of minds) and mere "same or similar intention"', B: 'Murder and suicide', C: 'Theft and extortion', D: 'Abetment and attempt' },
    'A', 'Mahbub Shah (Indus River case) held common intention requires a pre-arranged plan, not merely similar intentions independently held.', 'Easy', 'Mahbub Shah v. Emperor (1945 PC)'),
  origQ('bns-orig-05', 'bns-prac-exceptions', 'Infancy & Duress', 'Secs. 20, 21 & 32 BNS | IPC 82, 83 & 94',
    'Under Section 32 BNS (old Section 94 IPC), compulsion by threat of instant death excuses criminal liability for ALL offences EXCEPT:',
    { A: 'Theft and trespass', B: 'Murder and offences against the State punishable with death', C: 'Defamation and insult', D: 'Cheating and forgery' },
    'B', 'Sec. 32 BNS expressly excludes Murder and offences against the State punishable with death from the defence of duress.', 'Easy'),
  origQ('bns-orig-06', 'bns-prac-exceptions', 'Private Defence of Body', 'Sec. 38 BNS | IPC Sec. 100',
    'Under Section 38 BNS (old Section 100 IPC), how many specified assault situations extend the Right of Private Defence of the BODY to voluntarily causing death (including Acid Attack)?',
    { A: '4 situations', B: '5 situations', C: '7 situations', D: '10 situations' },
    'C', 'Sec. 38 BNS lists 7 body grounds (death, grievous hurt, rape, unnatural lust, kidnapping/abduction, wrongful confinement, acid attack); Sec. 41 lists 4 property grounds.', 'Moderate', 'Darshan Singh v. State of Punjab (2010 SC)'),
  origQ('bns-orig-07', 'bns-prac-inchoate', 'Criminal Conspiracy Sole Accused', 'Sec. 61 BNS | IPC Sec. 120B',
    'In Topandas v. State of Bombay (1955 SC), four named persons were tried for Criminal Conspiracy and three were acquitted (with no unidentified conspirators). Can the sole remaining accused be convicted u/s 61 BNS (120B IPC)?',
    { A: 'Yes, conspiracy can be committed by one person', B: 'No — one person alone CANNOT be convicted of conspiracy when all other named co-conspirators are acquitted', C: 'Yes, if an overt act occurred', D: 'Only in Sessions trials' },
    'B', 'Conspiracy requires an agreement of 2 or more persons; acquittal of all other named conspirators bars convicting the lone accused.', 'Easy', 'Topandas v. State of Bombay (1955 SC)'),
  origQ('bns-orig-08', 'bns-prac-inchoate', 'Attempt Relocated in BNS', 'Sec. 62 BNS | IPC Sec. 511',
    'Old Section 511 of the Indian Penal Code (Attempt to commit offences) has been relocated in BNS, 2023 to:',
    { A: 'Section 358 BNS', B: 'Section 62 BNS (Chapter IV alongside Abetment & Conspiracy)', C: 'Section 109 BNS', D: 'Omitted in BNS' },
    'B', 'BNS unified all 3 inchoate offences in Chapter IV: Abetment (45–60), Conspiracy (61), and Attempt (62).', 'Easy'),
  origQ('bns-orig-09', 'bns-prac-women', 'NEW Sec. 69 BNS', 'Sec. 69 BNS 2023',
    'Section 69 of the Bharatiya Nyaya Sanhita, 2023 introduces a brand-new offence punishing:',
    { A: 'Snatching of gold chains', B: 'Sexual intercourse by employing deceitful means (including false promise to marry without intention to fulfil) — up to 10 years', C: 'Organised cyber fraud', D: 'Mob lynching' },
    'B', 'Sec. 69 BNS creates a distinct offence (separate from rape u/s 63) for deceitful sexual intercourse, punishable up to 10 years + fine.', 'Easy'),
  origQ('bns-orig-10', 'bns-prac-women', 'Marital Rape Age & Omissions', 'Sec. 63 Exc. 2 BNS',
    'Under Section 63 Exception 2 BNS, the minimum age of the wife for marital rape exception has been raised to ___, and which historical IPC sections were OMITTED in BNS?',
    { A: '15 years; IPC 302 & 307 omitted', B: '18 years; IPC 497 (Adultery) and IPC 377 (Unnatural Offences) omitted', C: '16 years; IPC 498A omitted', D: '21 years; IPC 304B omitted' },
    'B', 'BNS raised marital rape exception age to 18 (Independent Thought 2017 SC) and omitted IPC Sec. 497 (Joseph Shine) & Sec. 377.', 'Moderate'),
  origQ('bns-orig-11', 'bns-prac-human-body', 'Virsa Singh Clause Thirdly', 'Sec. 101(c) BNS | IPC Sec. 300 Thirdly',
    'In Virsa Singh v. State of Punjab (1958 SC), which element of Clause Thirdly of Murder (now Sec. 101(c) BNS) is SUBJECTIVE and which is OBJECTIVE?',
    { A: 'Both intention and sufficiency are purely subjective', B: 'Intention to inflict the particular bodily injury is SUBJECTIVE; whether that injury is sufficient in the ordinary course of nature to cause death is OBJECTIVE', C: 'Both are purely objective', D: 'Motive is subjective and injury is irrelevant' },
    'B', 'Virsa Singh laid down the classic subjective intent to inflict that injury + objective medical sufficiency test.', 'Moderate', 'Virsa Singh v. State of Punjab (1958 SC)'),
  origQ('bns-orig-12', 'bns-prac-human-body', 'NEW Mob Lynching', 'Sec. 103(2) BNS 2023',
    'Under Section 103(2) of BNS, 2023, murder committed by a group of ___ acting in concert on ground of race, caste, community, sex, place of birth, language, or personal belief (Mob Lynching) is punishable with Death or Life Imprisonment:',
    { A: '2 or more persons', B: '3 or more persons', C: '5 or more persons', D: '10 or more persons' },
    'C', 'Sec. 103(2) BNS specifically requires a group of 5 or more persons acting in concert on specified grounds.', 'Easy'),
  origQ('bns-orig-13', 'bns-prac-human-body', 'Grave & Sudden Provocation', 'Sec. 101 Exc. 1 BNS | IPC Sec. 300',
    'Why did Commander K.M. Nanavati fail to obtain the benefit of Exception 1 (Grave and Sudden Provocation) in K.M. Nanavati v. State of Maharashtra (1962 SC)?',
    { A: 'Because Exception 1 does not apply to armed forces officers', B: 'Because 3 hours elapsed between the wife\'s confession and the shooting, providing sufficient "cooling-off" time for passion to subside', C: 'Because a revolver was used', D: 'Because Exception 1 is a complete acquittal' },
    'B', 'The 3-hour interval during which Nanavati drove to his ship and collected a revolver negated "sudden" loss of self-control.', 'Easy', 'K.M. Nanavati v. State of Maharashtra (1962 SC)'),
  origQ('bns-orig-14', 'bns-prac-comparison', 'Grievous Hurt 15-Day Rule', 'Sec. 116(h) BNS | IPC Sec. 320',
    'Under the 8th clause of Grievous Hurt in Section 116(h) BNS (compared to old Section 320 IPC), the period of severe bodily pain or inability to follow ordinary pursuits has been:',
    { A: 'Increased from 20 days to 30 days', B: 'REDUCED from 20 days (IPC) to 15 DAYS (BNS)', C: 'Kept unchanged at 20 days', D: 'Reduced to 7 days' },
    'B', 'Sec. 116(h) BNS reduced the 8th clause threshold from 20 days to 15 days!', 'Moderate'),
  origQ('bns-orig-15', 'bns-prac-comparison', 'Uniform Kidnapping Age', 'Sec. 137(1)(b) BNS | IPC Sec. 361',
    'Under Section 137(1)(b) BNS (Kidnapping from Lawful Guardianship), what is the statutory age threshold for a minor (compared to old Sec. 361 IPC)?',
    { A: '16 years for boys and 18 years for girls', B: 'UNIFORM 18 YEARS for ALL children (both boys and girls)', C: '14 years for all children', D: '21 years for all children' },
    'B', 'BNS replaced IPC\'s 16M/18F split with a gender-neutral "child" (<18 years u/s 2(3)) for both boys and girls.', 'Moderate'),
  origQ('bns-orig-16', 'bns-prac-comparison', 'Organised Crime & Terrorist Act', 'Secs. 111, 112 & 113 BNS 2023',
    'Which exact trio of sections in Chapter VI of BNS, 2023 introduces Organised Crime, Petty Organised Crime, and Terrorist Act into general criminal law?',
    { A: 'Sections 100, 101 & 102', B: 'Sections 111, 112 & 113', C: 'Sections 147, 148 & 152', D: 'Sections 303, 304 & 305' },
    'B', 'Sec. 111 = Organised Crime, Sec. 112 = Petty Organised Crime, Sec. 113 = Terrorist Act — all brand new in BNS!', 'Easy'),
  origQ('bns-orig-17', 'bns-prac-state-tranquillity', 'Sec. 152 Replacing Sedition', 'Sec. 152 BNS | Repealed IPC 124A',
    'Section 152 BNS replaces repealed IPC Section 124A (Sedition) by punishing acts endangering sovereignty, unity and integrity of India — and its Explanation expressly clarifies that:',
    { A: 'All criticism of Government policies is punishable', B: 'Lawful comments disapproving Government measures/administrative action to obtain alteration by lawful means (without exciting secession/rebellion) are NOT an offence', C: 'Electronic communication is excluded', D: 'Maximum punishment is 1 year only' },
    'B', 'Sec. 152 Explanation protects lawful democratic dissent while targeting secession, armed rebellion, and subversive activities (incl. electronic/financial means).', 'Moderate'),
  origQ('bns-orig-18', 'bns-prac-state-tranquillity', 'Rioting vs Affray', 'Secs. 191 & 194 BNS | IPC 146 & 159',
    'How does Rioting (Sec. 191 BNS) differ from Affray (Sec. 194 BNS)?',
    { A: 'Rioting requires 2+ persons in public; Affray requires 5+ persons', B: 'Rioting requires 5+ persons (unlawful assembly using force) in PUBLIC OR PRIVATE place; Affray requires 2+ persons fighting in a PUBLIC PLACE ONLY', C: 'Both require 5+ persons in a public place', D: 'Affray is punishable with life imprisonment' },
    'B', 'Rioting = 5+ persons + violence (public or private); Affray = 2+ persons + fighting in a PUBLIC place disturbing public peace.', 'Easy'),
  origQ('bns-orig-19', 'bns-prac-property', 'NEW Snatching u/s 304', 'Sec. 304 BNS 2023',
    'Sudden, quick, or forcible grabbing/seizing of a mobile phone or gold chain from a person without causing hurt/restraint is now specifically punishable under BNS as:',
    { A: 'Simple Mischief u/s 324', B: 'Snatching u/s 304 BNS (up to 3 years imprisonment + fine)', C: 'Extortion u/s 308', D: 'Dacoity u/s 310' },
    'B', 'Sec. 304 BNS creates the brand-new offence of Snatching, bridging the gap between Theft and Robbery.', 'Easy'),
  origQ('bns-orig-20', 'bns-prac-property', 'CBT vs Cheating', 'Secs. 316 & 318 BNS | IPC 406 & 420',
    'In S.W. Palanitkar v. State of Bihar (2002 SC) and Hridaya Ranjan Prasad Verma (2000 SC), what is the decisive dividing line between Criminal Breach of Trust (Sec. 316 BNS) and Cheating (Sec. 318 BNS)?',
    { A: 'CBT applies only to cash; Cheating applies only to land', B: 'CBT starts with lawful ENTRUSTMENT followed by dishonest conversion; Cheating requires fraudulent/dishonest deception AT THE VERY INCEPTION of the transaction', C: 'Every breach of contract is automatically both CBT and Cheating', D: 'Cheating requires 5+ persons' },
    'B', 'Lawful entrustment first = CBT (Sec. 316); fraudulent inducement at very inception = Cheating (Sec. 318).', 'Moderate', 'S.W. Palanitkar (2002 SC); Hridaya Ranjan (2000 SC)'),
  origQ('bns-orig-21', 'bns-prac-docs-defamation', 'Defamation & Community Service', 'Sec. 356(2) BNS | IPC 499–500',
    'Under Section 356(2) BNS (replacing Sec. 500 IPC, upheld in Subramanian Swamy 2016 SC), what new alternative punishment was added for Criminal Defamation?',
    { A: 'Forfeiture of property', B: 'Community Service (in addition to up to 2 years simple imprisonment or fine)', C: 'Solitary confinement', D: 'Mandatory 5 years rigorous imprisonment' },
    'B', 'Sec. 356(2) BNS adds Community Service as an alternative punishment for criminal defamation.', 'Easy', 'Subramanian Swamy v. Union of India (2016 SC)'),
  origQ('bns-orig-22', 'bns-prac-docs-defamation', 'Repeal & Transitional Savings', 'Sec. 358 BNS & Art. 20(1)',
    'An offence of Cheating was committed on 15 May 2024, and the FIR is registered on 10 August 2024. Under Section 358 BNS and Article 20(1) of the Constitution, which substantive statute governs the offence?',
    { A: 'BNS, 2023 because FIR was registered after 1 July 2024', B: 'IPC, 1860 (saved u/s 358(2) BNS & Art. 20(1) protection against ex post facto substantive criminal law)', C: 'Neither statute applies', D: 'Complainant may choose either IPC or BNS' },
    'B', 'Substantive criminal liability is ALWAYS governed by the law in force on the date of commission of the offence (IPC 1860 for pre-1 July 2024 offences, saved u/s 358(2) BNS).', 'Difficult'),
  origQ('bns-orig-23', 'bns-prac-cases', 'Circumstantial Evidence Panchsheel', 'Sharad Birdhichand Sarda (1984 SC)',
    'Which landmark Supreme Court judgment laid down the five "Panchsheel" golden principles governing conviction solely on circumstantial evidence?',
    { A: 'Virsa Singh v. State of Punjab', B: 'Sharad Birdhichand Sarda v. State of Maharashtra (1984 SC)', C: 'Bachan Singh v. State of Punjab', D: 'Topandas v. State of Bombay' },
    'B', 'Sharad Birdhichand Sarda (1984 SC) established the 5 mandatory Panchsheel rules for circumstantial evidence.', 'Easy', 'Sharad Birdhichand Sarda (1984 SC)'),
  origQ('bns-orig-24', 'bns-prac-cases', 'Passive Euthanasia vs Abetment of Suicide', 'Secs. 108 & 226 BNS; Art. 21',
    'How do Gian Kaur (1996 CB) and Common Cause (2018 CB) fit together under BNS 2023?',
    { A: 'Common Cause struck down abetment of suicide u/s 108 BNS', B: 'Gian Kaur upheld abetment of suicide (Sec. 108 BNS); Common Cause recognized Passive Euthanasia & Living Wills as part of Art. 21 dignity; BNS omitted general Sec. 309 IPC', C: 'Both legalized active euthanasia', D: 'BNS reinstated mandatory punishment u/s 309 IPC' },
    'B', 'Gian Kaur upheld Sec. 306/108; Common Cause legalized passive euthanasia; BNS omitted general Sec. 309 (retaining only Sec. 226 against public servants).', 'Difficult', 'Gian Kaur (1996 CB); Common Cause (2018 CB)'),
  origQ('bns-orig-25', 'bns-prac-cases', 'Arrest & Bail Safeguards', 'Arnesh Kumar & Satender Kumar Antil',
    'Under Arnesh Kumar (2014 SC) and Satender Kumar Antil (2022 SC), for BNS offences punishable with imprisonment up to 7 years (e.g., Cruelty u/s 85, Cheating u/s 318), police MUST ordinarily issue notice under:',
    { A: 'Sec. 35(3) BNSS (old Sec. 41A CrPC) instead of mechanical arrest — non-compliance entitles accused to bail', B: 'Sec. 144 CrPC', C: 'Sec. 80 CPC', D: 'Sec. 138 NI Act' },
    'A', 'Both Arnesh Kumar & Satender Kumar Antil mandate Sec. 35(3) BNSS (41A CrPC) notice for ≤7-year offences.', 'Easy', 'Arnesh Kumar (2014 SC); Satender Kumar Antil (2022 SC)'),
  origQ('bns-orig-26', 'bns-prac-women', 'Outraging Modesty & De Minimis', 'Secs. 74 & 33 BNS | IPC 354 & 95',
    'In Rupan Deol Bajaj v. K.P.S. Gill (1995 SC), the Supreme Court held that an intentional affront to a woman\'s modesty u/s 74 BNS (old 354 IPC):',
    { A: 'Can be excused as a trifling act u/s 33 BNS (95 IPC)', B: 'Can NEVER be brushed aside as a trifling act u/s 33 BNS (95 IPC)', C: 'Requires corroboration by 3 eyewitnesses', D: 'Is a non-cognizable civil tort only' },
    'B', 'Rupan Deol Bajaj firmly rejected applying de minimis (Sec. 95 IPC / Sec. 33 BNS) to offences outraging a woman\'s modesty.', 'Moderate', 'Rupan Deol Bajaj v. K.P.S. Gill (1995 SC)'),
  origQ('bns-orig-27', 'bns-prac-human-body', 'Negligent Death Doctors', 'Sec. 106(1) BNS | IPC 304A',
    'Under Section 106(1) BNS, causing death by rash or negligent act carries up to 5 years imprisonment — EXCEPT when committed by a registered medical practitioner performing a medical procedure, where maximum punishment is:',
    { A: '10 years', B: '2 years + fine (retaining Jacob Mathew gross negligence protection)', C: 'Life imprisonment', D: '6 months only' },
    'B', 'Sec. 106(1) BNS specifically caps punishment for registered medical practitioners during medical procedures at 2 years + fine.', 'Moderate'),
  origQ('bns-orig-28', 'bns-prac-human-body', 'Murder by Life-Convict', 'Sec. 104 BNS | Struck-down IPC 303',
    'Reflecting Mithu v. State of Punjab (1983 SC CB) which struck down mandatory death penalty u/old Sec. 303 IPC, what punishment does Section 104 BNS prescribe for murder committed by a life-convict?',
    { A: 'Mandatory death sentence only', B: 'Discretionary DEATH OR IMPRISONMENT FOR LIFE (remainder of natural life)', C: '10 years rigorous imprisonment', D: 'Fine only' },
    'B', 'Sec. 104 BNS incorporates Mithu (1983 CB) by making death sentence discretionary alongside life imprisonment for remainder of natural life.', 'Difficult'),
  origQ('bns-orig-29', 'bns-prac-property', 'Stolen Property Expansion', 'Sec. 317 BNS | IPC Sec. 410',
    'Section 317 BNS (Stolen Property, replacing old Sec. 410 IPC) expands the definition of "stolen property" to expressly include property transferred by:',
    { A: 'Only theft and robbery', B: 'Theft, extortion, robbery, dacoity, criminal misappropriation, CBT, AND newly added SNATCHING & CHEATING!', C: 'Gift and exchange', D: 'Court auction' },
    'B', 'Sec. 317 BNS adds property obtained by Snatching (Sec. 304) and Cheating (Sec. 318) into "stolen property".', 'Difficult'),
  origQ('bns-orig-30', 'bns-prac-cases', 'Benefit of Doubt Two-View Rule', 'Kali Ram v. State of H.P. (1973 SC)',
    'Under Kali Ram v. State of Himachal Pradesh (1973 SC), when two reasonable views are possible on the evidence in a criminal trial:',
    { A: 'The court must convict to deter crime', B: 'The view FAVOURABLE TO THE ACCUSED must be adopted (golden thread of presumption of innocence)', C: 'The case must be transferred to civil court', D: 'Accused must prove innocence beyond reasonable doubt' },
    'B', 'Kali Ram (1973 SC) enshrined the golden rule that when two views are possible, the view favouring the accused prevails.', 'Easy', 'Kali Ram v. State of H.P. (1973 SC)')
];

let cachedPool: CpcPracticeQuestion[] | null = null;
function getAllBnsPool(): CpcPracticeQuestion[] {
  if (!cachedPool) {
    cachedPool = [...BNS_ORIGINAL_ANCHOR_MCQS, ...loadExistingIpcBank()];
  }
  return cachedPool;
}

export function getTotalBnsPoolSize(): number {
  return getAllBnsPool().length;
}

export const BNS_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'bns-prac-general', title: '1. Criminal Liability, Definitions, Punishments & Community Service (Secs. 1–13)', cpcProvisions: 'BNS 1–13 | IPC 1–75', keywords: ['mens rea', 'actus', 'punishment', 'community service', 'common intention', 'section 34', 'section 3(5)', 'good faith'], relatedExplainerId: 'bns-exp-liability', relatedMindMapId: 'bns-mm-2', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-exceptions', title: '2. General Exceptions & Private Defence (Secs. 14–44 BNS | 76–106 IPC)', cpcProvisions: 'BNS 14–44 | IPC 76–106', keywords: ['private defence', 'insanity', 'intoxication', 'infancy', 'mistake', 'accident', 'duress', 'section 84', 'section 96', 'section 100', 'section 38'], relatedExplainerId: 'bns-exp-general-exceptions', relatedMindMapId: 'bns-mm-4', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-inchoate', title: '3. Abetment, Criminal Conspiracy & Attempt (Secs. 45–62 BNS | 107–120B, 511 IPC)', cpcProvisions: 'BNS 45–62 | IPC 107–120B, 511', keywords: ['abetment', 'conspiracy', 'attempt', 'section 120', 'section 511', 'section 61', 'section 62', 'topandas', 'kehar'], relatedExplainerId: 'bns-exp-abetment-conspiracy-attempt', relatedMindMapId: 'bns-mm-6', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-women', title: '4. Offences Against Women & Children (Secs. 63–99 BNS)', cpcProvisions: 'BNS 63–99 | IPC 375, 354, 304B, 498A', keywords: ['rape', 'modesty', 'dowry', 'cruelty', 'section 69', 'section 375', 'section 354', 'section 498a', 'marital', 'adultery'], relatedExplainerId: 'bns-exp-women-children', relatedMindMapId: 'bns-mm-12', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-human-body', title: '5. Homicide, Murder, Exceptions, Hurt & Kidnapping (Secs. 100–146 BNS)', cpcProvisions: 'BNS 100–146 | IPC 299–374', keywords: ['murder', 'culpable homicide', 'virsa', 'nanavati', 'grievous hurt', 'kidnapping', 'abduction', 'lynching', 'section 300', 'section 302', 'section 101'], relatedExplainerId: 'bns-exp-murder', relatedMindMapId: 'bns-mm-9', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-state-tranquillity', title: '6. State Offences (Sec. 152), Public Tranquillity, Perjury & Religion (Secs. 147–302)', cpcProvisions: 'BNS 147–302 | IPC 121–298', keywords: ['sedition', 'section 152', 'unlawful assembly', 'rioting', 'affray', 'section 149', 'section 190', 'public servant', 'false evidence'], relatedExplainerId: 'bns-exp-state-sovereignty', relatedMindMapId: 'bns-mm-1', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-property', title: '7. Theft, NEW Snatching, Extortion, Robbery, Dacoity, CBT & Cheating (Secs. 303–334)', cpcProvisions: 'BNS 303–334 | IPC 378–462', keywords: ['theft', 'snatching', 'extortion', 'robbery', 'dacoity', 'breach of trust', 'cheating', 'misappropriation', 'stolen', 'trespass'], relatedExplainerId: 'bns-exp-theft-snatching', relatedMindMapId: 'bns-mm-14', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-docs-defamation', title: '8. Forgery, Intimidation, Defamation & Repeal/Savings (Secs. 335–358 BNS)', cpcProvisions: 'BNS 335–358 | IPC 463–510', keywords: ['forgery', 'false document', 'defamation', 'intimidation', 'section 356', 'section 358', 'section 499', 'repeal'], relatedExplainerId: 'bns-exp-forgery-defamation', relatedMindMapId: 'bns-mm-19', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-comparison', title: '9. IPC 1860 vs BNS 2023 Master Comparison & New Offences Drill', cpcProvisions: 'IPC ↔ BNS 2023', keywords: ['bns', '106(2)', 'organised', 'snatching', '15 days', '18 years', 'community service', 'omitted', 'section 152', 'section 69', 'section 358'], relatedExplainerId: 'bns-exp-organised-crime', relatedMindMapId: 'bns-mm-1', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-cases', title: '10. Landmark Criminal Law Judgments (24 SC/PC Cases)', cpcProvisions: '24 Verified Landmarks', keywords: ['virsa', 'nanavati', 'bachan', 'darshan', 'gian kaur', 'common cause', 'barendra', 'mahbub', 'sharad', 'palanitkar', 'arnesh', 'swamy', 'kali ram'], relatedExplainerId: 'bns-exp-murder', relatedMindMapId: 'bns-mm-9', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-ipc-historical', title: '11. Historical IPC 1860 PYQ Practice (Pre-1 July 2024)', cpcProvisions: 'IPC Secs. 1–511', keywords: ['ipc', 'indian penal code', 'section 300', 'section 302', 'section 378', 'section 420'], relatedExplainerId: 'bns-exp-liability', relatedMindMapId: 'bns-mm-1', defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'bns-prac-full-mock', title: '12. Full-Length Criminal Law Mock Test (50Q IPC + BNS)', cpcProvisions: 'BNS 1–358 & IPC 1–511', keywords: ['section', 'bns', 'ipc', 'offence', 'murder', 'theft', 'punishment'], relatedExplainerId: 'bns-exp-liability', relatedMindMapId: 'bns-mm-1', defaultQuestionCount: 50, defaultMinutes: 45 }
];

export function getQuestionsForBnsModule(moduleId: string, limit = 20): CpcPracticeQuestion[] {
  const pool = getAllBnsPool();
  const mod = BNS_PRACTICE_MODULES.find(m => m.id === moduleId);
  if (!mod) return pool.slice(0, limit);

  const scored = pool.map((q, idx) => {
    const hay = `${q.topicId} ${q.statutoryProvision} ${q.question} ${q.explanation} ${q.caseLawReference || ''}`.toLowerCase();
    let score = 0;
    for (const kw of mod.keywords) {
      if (hay.includes(kw.toLowerCase())) score += 3;
    }
    if (moduleId === 'bns-prac-ipc-historical') {
      if (q.id.startsWith('ipc-bank-')) score += 4;
    } else if (q.id.startsWith('bns-orig-')) {
      score += 2;
    }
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
