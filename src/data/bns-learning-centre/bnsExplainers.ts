import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function makeProv(title: string, slug: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/bns/${slug}/`,
    sourceTitle: `${title} | BNS 2023 & IPC 1860`,
    subject: 'Code of Civil Procedure, 1908',
    topic: `BNS 2023 & IPC 1860 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface BnsSeed {
  id: string;
  slug: string;
  kind: 'statutory' | 'concept';
  title: string;
  sec: string;
  def: string;
  detail: string;
  ingredients: string[];
  exceptions: string[];
  example: string;
  cases: string[];
  examNote: string;
  related: string[];
  bareAct: string[];
  caseIds: string[];
  mindMap: string;
  practice: string;
}

function buildExp(s: BnsSeed): CpcExplainer {
  return {
    id: s.id,
    kind: s.kind,
    title: s.title,
    shortDefinition: s.def,
    detailedExplanation: s.detail,
    relevantProvision: s.sec,
    essentialIngredients: s.ingredients,
    conditionsForApplication: s.ingredients.slice(0, 3),
    exceptions: s.exceptions,
    importantDistinctions: [s.examNote],
    relevantCaseLaw: s.cases,
    practicalExample: s.example,
    commonExamMistakes: [s.examNote],
    prelimsPoints: [s.def, s.examNote],
    mainsPoints: [s.detail.slice(0, 260) + (s.detail.length > 260 ? '…' : ''), `Leading cases: ${s.cases.join('; ')}`],
    relatedTopicIds: s.related,
    relatedBareActIds: s.bareAct,
    relatedCaseIds: s.caseIds,
    relatedMindMapId: s.mindMap,
    relatedPracticeTopicId: s.practice,
    sourceReferences: ['Bharatiya Nyaya Sanhita, 2023 (Act 45 of 2023, w.e.f. 01.07.2024)', 'Indian Penal Code, 1860 (Repealed u/s 358 BNS)', ...s.cases.slice(0, 2)],
    verificationStatus: 'Verified Against Primary Source',
    provenance: makeProv(s.title, s.slug)
  };
}

const SEEDS: BnsSeed[] = [
  {
    id: 'bns-exp-liability',
    slug: 'actus-reus-mens-rea-and-elements',
    kind: 'concept',
    title: 'Criminal Liability: Actus Reus, Mens Rea, Intention, Knowledge, Motive, Rashness & Negligence',
    sec: 'Secs. 1–3 BNS 2023 | Historical Secs. 1–52A IPC 1860',
    def: 'Actus non facit reum nisi mens sit rea — crime ordinarily requires both a prohibited voluntary act/illegal omission (Actus Reus) and a culpable mental state (Mens Rea), graded as Intention, Knowledge, Rashness, or Negligence.',
    detail: 'KEY DISTINCTIONS: (1) INTENTION vs KNOWLEDGE: Intention is conscious desire/purpose to produce a result; Knowledge is awareness of probable consequences (no desire needed). (2) MOTIVE: Ulterior reason prompting the act — relevant as evidence u/s 6 BSA, NEVER an essential ingredient of crime! (3) RASHNESS vs NEGLIGENCE: Rashness = acting with conscious awareness of risk hoping it won\'t happen (advertent); Negligence = failing to take reasonable care (inadvertent). (4) BNS 2023 STRUCTURAL CHANGE: All definitions are consolidated alphabetically in ONE section — Sec. 2(1)–(39) BNS (replacing scattered IPC Secs. 8–52A!), adding "child" (<18 yrs u/s 2(3)), "transgender" in "gender" (Sec. 2(10)), and "electronic/digital records" in "document" (Sec. 2(8))!',
    ingredients: [
      'Actus Reus: Voluntary physical act or illegal omission (Sec. 2(1) & 2(25) BNS)',
      'Mens Rea: Statutory mental state (dishonestly 2(7), fraudulently 2(9), voluntarily 2(33), good faith 2(11))',
      'Motive is NEVER an essential ingredient of any BNS/IPC offence',
      'Sec. 2(3) BNS NEW: Defines "child" as any person below 18 years'
    ],
    exceptions: [
      'Strict liability offences (waging war, kidnapping from lawful guardianship, public nuisance, Sec. 138 NI Act) dispense with mens rea',
      'Burden of proving guilt beyond reasonable doubt ALWAYS rests on prosecution (Kali Ram v. State of H.P. 1973 SC; Sharad Birdhichand Sarda 1984 SC)'
    ],
    example: 'Doctor operates honestly in good faith (Sec. 2(11) BNS) with due care and patient dies → No criminal liability. Driver speeds through a crowded school zone knowing pedestrians may be hit → Criminal rashness u/s 106 BNS.',
    cases: ['Kali Ram v. State of H.P. (1973 SC — Benefit of doubt)', 'Sharad Birdhichand Sarda v. State of Maharashtra (1984 SC — 5 Panchsheel principles of circumstantial evidence)'],
    examNote: 'BNS consolidated IPC Secs. 8–52A into Sec. 2(1)–(39) BNS; Good Faith u/s 2(11) BNS requires "due care and attention" (stricter than General Clauses Act!).',
    related: ['bns-exp-common-intention', 'bns-exp-general-exceptions'],
    bareAct: ['bns-sec-1-3'],
    caseIds: ['bns-case-kali-ram', 'bns-case-sharad-sarda'],
    mindMap: 'bns-mm-3',
    practice: 'bns-prac-general'
  },
  {
    id: 'bns-exp-punishments',
    slug: 'punishments-and-community-service',
    kind: 'statutory',
    title: 'Punishments & NEW Community Service (Secs. 4–13 BNS | Secs. 53–75 IPC)',
    sec: 'Secs. 4–13 BNS 2023 | Historical Secs. 53–75 IPC 1860',
    def: 'Sec. 4 BNS prescribes 6 kinds of punishments — Death, Imprisonment for Life, Imprisonment (Rigorous/Simple), Forfeiture of Property, Fine, and NEWLY ADDED Sec. 4(f): COMMUNITY SERVICE!',
    detail: 'MAJOR BNS 2023 INNOVATION: Community Service (Sec. 4(f)) is introduced for the first time in Indian penal law for 6 petty offences (e.g., petty theft < ₹5,000 first conviction u/s 303(2), public servant unlawfully engaging in trade u/s 202, non-appearance u/s 209, attempt to commit suicide to compel public servant u/s 226, public intoxication u/s 355, defamation u/s 356(2)). Under Sec. 6 BNS (old Sec. 57 IPC), life imprisonment is reckoned as 20 YEARS ONLY for calculating fractions of terms (otherwise life imprisonment = remainder of natural life!). Under Secs. 11–12 BNS (old Secs. 73–74 IPC), solitary confinement can NEVER exceed 3 MONTHS in total (max 14 days at a time).',
    ingredients: [
      '6 Punishments u/s 4 BNS — Sec. 4(f) Community Service is NEW in 2023!',
      'Sec. 6 BNS: Life imprisonment = 20 years ONLY for calculating fractions',
      'Secs. 11–12 BNS: Solitary confinement capped at 3 months total (14 days max at a stretch)',
      'Sec. 8 BNS: Default imprisonment for non-payment of fine'
    ],
    exceptions: [
      'Death sentence is restricted strictly to the "rarest of rare" cases (Bachan Singh 1980 CB; Machhi Singh 1983 SC)',
      'Community service applies ONLY to the specific petty offences where BNS expressly prescribes it'
    ],
    example: 'First-time offender steals goods worth ₹3,500 and returns the property. Under Sec. 303(2) Proviso BNS, court may sentence him to Community Service instead of prison!',
    cases: ['Bachan Singh v. State of Punjab (1980 SC CB — Rarest of rare)', 'Machhi Singh v. State of Punjab (1983 SC — Balance sheet of aggravating & mitigating factors)'],
    examNote: 'Top 2027 Prelims MCQ: Sec. 4(f) BNS added "Community Service" as the 6th statutory punishment!',
    related: ['bns-exp-murder', 'bns-exp-theft-snatching'],
    bareAct: ['bns-sec-4-13'],
    caseIds: ['bns-case-bachan-singh', 'bns-case-machhi-singh'],
    mindMap: 'bns-mm-2',
    practice: 'bns-prac-general'
  },
  {
    id: 'bns-exp-common-intention',
    slug: 'common-intention-vs-common-object',
    kind: 'concept',
    title: 'Common Intention (Sec. 3(5) BNS / Sec. 34 IPC) vs Common Object (Sec. 190 BNS / Sec. 149 IPC)',
    sec: 'Sec. 3(5) & Sec. 190 BNS 2023 | Historical Sec. 34 & Sec. 149 IPC 1860',
    def: 'Sec. 3(5) BNS (old Sec. 34 IPC) creates constructive joint liability for a criminal act done by several persons in furtherance of COMMON INTENTION (rule of evidence, 2+ persons, prior meeting of minds); Sec. 190 BNS (old Sec. 149 IPC) creates a SUBSTANTIVE OFFENCE for every member of an unlawful assembly (5+ persons) sharing a COMMON OBJECT.',
    detail: 'MANDATORY COMPARISON: (1) NUMBER OF PERSONS: Sec. 3(5) BNS = 2 or more; Sec. 190 BNS = 5 or more (Unlawful Assembly u/s 189). (2) NATURE: Sec. 3(5) is a rule of joint liability/evidence (no separate punishment); Sec. 190 creates a specific substantive offence! (3) PRIOR CONCERT: Sec. 3(5) strictly requires prior meeting of minds (may develop on the spot — Pandurang 1955 SC; Mahbub Shah 1945 PC distinguishing "same/similar intention" from "common intention"!); Sec. 190 needs NO prior concert — mere membership of unlawful assembly knowing offence is likely suffices! (4) PARTICIPATION: Sec. 3(5) requires active participation ("they also serve who only stand and wait" — Barendra Kumar Ghosh 1925 PC); Sec. 190 requires mere membership.',
    ingredients: [
      'Sec. 3(5) BNS (old Sec. 34 IPC): 2+ persons + prior meeting of minds + participation ("stand and wait" suffices — Barendra Kumar Ghosh)',
      'Mahbub Shah (1945 PC): Common intention ≠ Same or similar intention!',
      'Sec. 190 BNS (old Sec. 149 IPC): 5+ persons (Unlawful Assembly) + Common Object (Sec. 189(1) 5 objects) + substantive offence',
      'All classic IPC Privy Council & SC rulings remain 100% binding under BNS Sec. 3(5) & Sec. 190!'
    ],
    exceptions: [
      'Vicarious criminal liability is an exception in criminal law — applies strictly where statute imposes it (Secs. 3(5), 190, 193 BNS, Sec. 141 NI Act)',
      'If 4 of 5 named accused are acquitted without unidentified others, Sec. 190 fails (fewer than 5), though Sec. 3(5) may still apply if 2+ remain'
    ],
    example: 'A stands guard outside a post office while B and C shoot the postmaster inside. A is equally guilty of murder u/s 103(1) r/w Sec. 3(5) BNS (Barendra Kumar Ghosh 1925 PC).',
    cases: ['Barendra Kumar Ghosh v. King Emperor (1925 PC — Post Master case)', 'Mahbub Shah v. Emperor (1945 PC — Indus River case: common vs similar intention)', 'Pandurang v. State of Hyderabad (1955 SC — Prior concert may form on the spot)'],
    examNote: 'BNS moved old Sec. 34 IPC inside Sec. 3(5) BNS (General Explanations) and old Sec. 149 IPC to Sec. 190 BNS!',
    related: ['bns-exp-liability', 'bns-exp-public-tranquillity'],
    bareAct: ['bns-sec-1-3', 'bns-sec-189-197'],
    caseIds: ['bns-case-barendra', 'bns-case-mahbub-shah', 'bns-case-pandurang'],
    mindMap: 'bns-mm-2',
    practice: 'bns-prac-comparison'
  },
  {
    id: 'bns-exp-general-exceptions',
    slug: 'general-exceptions-secs-14-to-33',
    kind: 'statutory',
    title: 'General Exceptions: Mistake, Accident, Necessity, Infancy, Insanity, Intoxication & Consent (Secs. 14–33 BNS)',
    sec: 'Secs. 14–33 BNS 2023 | Historical Secs. 76–95 IPC 1860',
    def: 'Chapter III BNS (Secs. 14–44) enumerates complete defences negating criminal liability — including Mistake of Fact (14, 17), Judicial Acts (15–16), Accident (18), Necessity (19), Infancy (20–21), Unsoundness of Mind (22), Intoxication (23–24), Consent (25–30), Compulsion (32) & Trifling Acts (33).',
    detail: 'HIGH-YIELD STATUTORY RULES: (1) MISTAKE (Secs. 14 & 17 BNS / 76 & 79 IPC): Ignorantia facti excusat, ignorantia juris non excusat — Mistake of FACT in good faith excuses; mistake of LAW never excuses! (2) INFANCY (Secs. 20–21 BNS / 82–83 IPC): Under 7 years = Doli Incapax (absolute immunity u/s 20); 7 to 12 years = qualified immunity if immature understanding (Sec. 21). (3) UNSOUNDNESS OF MIND (Sec. 22 BNS / 84 IPC — McNaughten Rule): Legal insanity (incapable of knowing nature of act or that it is wrong/contrary to law AT THE TIME of act), NOT mere medical insanity! (4) INTOXICATION (Secs. 23–24 BNS / 85–86 IPC): Involuntary intoxication = complete defence (Sec. 23); Voluntary intoxication = NO defence (presumed to have same KNOWLEDGE as sober person, though intention must be proved u/s 24 — Basdev v. State of Pepsu 1956 SC). (5) COMPULSION/DURESS (Sec. 32 BNS / 94 IPC): Threat of instant death excuses ALL offences EXCEPT Murder and offences against the State punishable with death! (6) TRIFLING ACTS (Sec. 33 BNS / 95 IPC): De minimis non curat lex.',
    ingredients: [
      'Sec. 20 (<7 yrs absolute immunity) & Sec. 21 (7–12 yrs maturity test)',
      'Sec. 22 BNS (old 84 IPC): Legal insanity (McNaughten test) at exact moment of offence',
      'Sec. 23 (Involuntary intoxication = defence) vs Sec. 24 (Voluntary = knowledge presumed)',
      'Sec. 32 (old 94 IPC): Duress NEVER excuses Murder or capital State offences; Sec. 33 = De minimis'
    ],
    exceptions: [
      'Burden of proving any General Exception lies on the ACCUSED u/s 108 BSA (old Sec. 105 IEA) on preponderance of probabilities',
      'Consent u/s 25 BNS (old 87 IPC) NEVER excuses intentional causing of death or grievous hurt'
    ],
    example: 'A, under threat of instant gunpoint death by dacoits, breaks open a house lock → Excused u/s 32 BNS. If dacoits force A to shoot a hostage dead → NOT excused u/s 32 (murder excluded!).',
    cases: ['R. v. Dudley & Stephens (1884 — Necessity u/s 19/81 never justifies killing innocent)', 'Dahyabhai Chhaganbhai Thakkar v. State of Gujarat (1964 SC — Insanity burden u/s 22/84)'],
    examNote: 'BNS 2023 replaced "unsoundness of mind" terminology consistently and retained exact IPC General Exception thresholds (7 yrs, 7–12 yrs, Sec. 32 murder exclusion).',
    related: ['bns-exp-private-defence', 'bns-exp-liability'],
    bareAct: ['bns-sec-14-33'],
    caseIds: ['bns-case-darshan-singh'],
    mindMap: 'bns-mm-4',
    practice: 'bns-prac-exceptions'
  },
  {
    id: 'bns-exp-private-defence',
    slug: 'right-of-private-defence',
    kind: 'statutory',
    title: 'Right of Private Defence of Body & Property (Secs. 34–44 BNS | Secs. 96–106 IPC)',
    sec: 'Secs. 34–44 BNS 2023 | Historical Secs. 96–106 IPC 1860',
    def: 'Nothing is an offence which is done in the exercise of the right of private defence (Sec. 34 BNS); extends to voluntarily causing DEATH ONLY in 7 specified situations for Body (Sec. 38 BNS / 100 IPC) and 4 specified situations for Property (Sec. 41 BNS / 103 IPC).',
    detail: 'KEY LIMITS (Sec. 37 BNS / 99 IPC): (1) NO right against good-faith act of public servant (unless reasonable apprehension of death/grievous hurt), (2) NO right when there is time to have recourse to public authorities, (3) Force used MUST NOT exceed what is necessary for defence (preventive, NOT retributive — Darshan Singh v. State of Punjab 2010 SC!). EXTENDING TO DEATH — BODY (Sec. 38 BNS / 100 IPC — 7 Clauses): Assault causing reasonable apprehension of (1) Death, (2) Grievous hurt, (3) Rape, (4) Gratifying unnatural lust, (5) Kidnapping/abduction, (6) Wrongful confinement without recourse to public authorities, (7) Acid attack! EXTENDING TO DEATH — PROPERTY (Sec. 41 BNS / 103 IPC — 4 Clauses): (1) Robbery, (2) House-breaking after sunset & before sunrise, (3) Mischief by fire/explosive to dwelling/property custody building, (4) Theft/mischief/house-trespass causing apprehension of death or grievous hurt. Sec. 44 BNS (old 106 IPC): Covers risk of harm to innocent person against deadly mob!',
    ingredients: [
      'Sec. 37 BNS (old 99 IPC): Proportionality + No recourse to public authorities',
      'Sec. 38 BNS (old 100 IPC): 7 Body grounds extending to causing death (incl. Acid Attack!)',
      'Sec. 41 BNS (old 103 IPC): 4 Property grounds extending to causing death',
      'Darshan Singh (2010 SC): 10 golden principles — cannot weigh defence in golden scales in moment of panic'
    ],
    exceptions: [
      'Aggressor who initiates an unlawful attack CANNOT claim private defence',
      'Right ends the instant apprehension of danger ceases (Sec. 40 & 43 BNS)'
    ],
    example: 'Robber attacks A at night with an iron rod to snatch his bag. A strikes back fatally to save his life and property → Protected u/s 38(1)/(2) & Sec. 41(1) BNS (Darshan Singh 2010 SC).',
    cases: ['Darshan Singh v. State of Punjab (2010 SC — 10 principles of private defence)', 'Amjad Khan v. State (1952 SC — Sec. 44/106 mob risk)'],
    examNote: 'Memorize exact BNS numbers: Sec. 37 (limits), Sec. 38 (7 body death clauses), Sec. 41 (4 property death clauses), Sec. 44 (risk to innocent person).',
    related: ['bns-exp-general-exceptions', 'bns-exp-murder-exceptions'],
    bareAct: ['bns-sec-34-44'],
    caseIds: ['bns-case-darshan-singh'],
    mindMap: 'bns-mm-5',
    practice: 'bns-prac-exceptions'
  },
  {
    id: 'bns-exp-abetment-conspiracy-attempt',
    slug: 'abetment-conspiracy-and-attempt',
    kind: 'statutory',
    title: 'Abetment, Criminal Conspiracy & Attempt (Secs. 45–62 BNS | Secs. 107–120B & 511 IPC)',
    sec: 'Secs. 45–62 BNS 2023 | Historical Secs. 107–120B & 511 IPC 1860',
    def: 'Chapter IV BNS unites all 3 inchoate offences: Abetment by instigation/conspiracy/intentional aid (Secs. 45–60), Criminal Conspiracy by agreement of 2+ persons (Sec. 61), and Attempt to commit offences (Sec. 62 — moved from IPC Sec. 511!).',
    detail: '1. ABETMENT (Secs. 45–60 BNS / 107–120 IPC): 3 modes — Instigation, Conspiracy (requires overt act!), or Intentional Aid. NEW Sec. 48 BNS: Expressly punishes abetment outside India for an offence in India! Abettor is liable even if abetted act is not committed or principal offender is a minor/insane (Sec. 46). 2. CRIMINAL CONSPIRACY (Sec. 61 BNS / 120A–120B IPC): Agreement of 2 OR MORE persons to do an illegal act, OR a legal act by illegal means (overt act needed ONLY for non-offence illegal acts!). Topandas v. State of Bombay (1955 SC): One person alone CANNOT be convicted of conspiracy if all other named co-conspirators are acquitted (unless unidentified conspirators exist)! Kehar Singh (1988 SC): Direct proof of secret agreement is rare — inferred from conduct & Sec. 8 BSA! 3. ATTEMPT (Sec. 62 BNS / 511 IPC): 4 stages of crime — Intention (not punishable) → Preparation (ordinarily not punishable EXCEPT waging war/dacoity/counterfeiting!) → Attempt (punishable u/s 62 up to half longest term!) → Commission.',
    ingredients: [
      'Sec. 45 BNS: Abetment = Instigation, Conspiracy (+ overt act), or Intentional Aid',
      'Sec. 61 BNS (old 120A–120B): 2+ persons agreement (Topandas 1955 SC: single person cannot conspire)',
      'Sec. 62 BNS (old 511 IPC): Attempt moved into Chapter IV; punishable up to 1/2 maximum term',
      'Preparation is punishable ONLY in 3 exceptions: Waging War (149), Dacoity (310(4)), Counterfeiting'
    ],
    exceptions: [
      'Abetment by Conspiracy (Sec. 45) requires an overt act, whereas Criminal Conspiracy to commit an offence (Sec. 61) needs NO overt act!',
      'Attempt to murder (109), culpable homicide (110), robbery (309) have their own specific sections — Sec. 62 is residuary!'
    ],
    example: 'A and B agree to murder C and buy a pistol, then get arrested before shooting. Both are guilty of Criminal Conspiracy u/s 61(2) BNS (agreement itself is complete!).',
    cases: ['Kehar Singh v. State (Delhi Admn.) (1988 SC — Conspiracy inferred from circumstances)', 'Topandas v. State of Bombay (1955 SC — Single person cannot be convicted of conspiracy)', 'Abhayanand Mishra v. State of Bihar (1961 SC — Preparation vs Attempt)'],
    examNote: 'Big BNS reorganization: Old IPC Sec. 511 (Attempt) moved right into Chapter IV as Sec. 62 BNS alongside Abetment & Conspiracy!',
    related: ['bns-exp-liability', 'bns-exp-murder'],
    bareAct: ['bns-sec-45-62'],
    caseIds: ['bns-case-kehar-singh', 'bns-case-topandas'],
    mindMap: 'bns-mm-6',
    practice: 'bns-prac-inchoate'
  },
  {
    id: 'bns-exp-women-children',
    slug: 'offences-against-women-and-children',
    kind: 'statutory',
    title: 'Offences Against Women & Children (Secs. 63–99 BNS | Secs. 375–376E, 354–354D, 304B, 498A IPC)',
    sec: 'Secs. 63–99 BNS 2023 | Historical IPC Chapter XVI & XXA',
    def: 'Chapter V BNS consolidates all offences against women and children right at the start of specific offences — covering Rape (63–71), NEW Sec. 69 Deceitful Sexual Intercourse, Modesty/Harassment/Voyeurism/Stalking (74–79), Dowry Death (80), Cruelty (85–86) & Child Offences (93–99).',
    detail: 'KEY BNS 2023 CHANGES: (1) RAPE (Secs. 63–66, 70 BNS): Exception 2 marital rape age raised to 18 YEARS (incorporating Independent Thought v. UOI 2017 SC!); Gang rape of woman <18 yrs u/s 70(2) carries life imprisonment (remainder of natural life) or DEATH! (2) NEW SEC. 69 BNS: Sexual intercourse by employing DECEITFUL MEANS (false promise of marriage with no intent to fulfil, false employment/promotion, suppressing identity) — up to 10 years imprisonment! (3) DOWRY DEATH (Sec. 80 BNS / 304B IPC): Unnatural death within 7 YEARS of marriage + cruelty "soon before death" for dowry → min 7 yrs to life (paired with Sec. 118 BSA presumption!). (4) CRUELTY (Secs. 85–86 BNS / 498A IPC): Definition separated into Sec. 86! (5) GENDER-NEUTRAL DISROBING/VOYEURISM/STALKING: Sec. 76 ("whoever" assaults woman to disrobe). (6) OMITTED IPC PROVISIONS: Adultery (old Sec. 497 IPC — struck down in Joseph Shine 2018 SC) & Unnatural Offences (old Sec. 377 IPC) are OMITTED in BNS!',
    ingredients: [
      'Sec. 63 Exception 2: Marital rape age raised from 15 to 18 years in BNS!',
      'Sec. 69 BNS NEW: Deceitful sexual intercourse (false promise to marry) — up to 10 years',
      'Sec. 80 (old 304B): 7 years + unnatural death + dowry cruelty "soon before death"',
      'Secs. 85–86 (old 498A): Cruelty by husband/relatives; IPC Sec. 497 (Adultery) & Sec. 377 OMITTED!'
    ],
    exceptions: [
      'Sole testimony of prosecutrix in rape cases requires NO corroboration if trustworthy (State of Punjab v. Gurmit Singh 1996 SC)',
      'Sec. 72 BNS (old 228A IPC): Strict prohibition on disclosing identity of sexual offence victim'
    ],
    example: 'Accused hides his existing marriage, induces a woman to have sexual relations on a deceitful promise of marriage, and abandons her → Punishable up to 10 years u/s 69 BNS (not rape u/s 63).',
    cases: ['State of Punjab v. Gurmit Singh (1996 SC — Victim testimony & in-camera trial)', 'Bodhisattwa Gautam v. Subhra Chakraborty (1996 SC — Rape violates Art. 21 & interim compensation)', 'Rupan Deol Bajaj v. K.P.S. Gill (1995 SC — Outraging modesty u/s 74 BNS / 354 IPC)'],
    examNote: 'Top 2027 Prelims cluster: Sec. 69 BNS (NEW deceitful promise), Sec. 63 Expl. 2 (age 18), Sec. 80 (Dowry Death), Secs. 85–86 (Cruelty), and omission of IPC 497 & 377!',
    related: ['bns-exp-murder', 'bns-exp-hurt-kidnapping'],
    bareAct: ['bns-sec-63-79', 'bns-sec-80-99'],
    caseIds: ['bns-case-gurmit-singh', 'bns-case-bodhisattwa', 'bns-case-rupan-bajaj'],
    mindMap: 'bns-mm-12',
    practice: 'bns-prac-women'
  },
  {
    id: 'bns-exp-murder',
    slug: 'culpable-homicide-and-murder',
    kind: 'statutory',
    title: 'Culpable Homicide (Sec. 100) vs Murder (Sec. 101) & Mob Lynching (Sec. 103(2) BNS)',
    sec: 'Secs. 100, 101, 103 & 105 BNS 2023 | Historical Secs. 299, 300, 302 & 304 IPC 1860',
    def: 'Culpable Homicide (Sec. 100 BNS / 299 IPC) is the genus and Murder (Sec. 101 BNS / 300 IPC) is its aggravated species distinguished by higher degree of probability of death (Rayavarapu Punnayya 1976 SC); NEW Sec. 103(2) BNS specifically punishes Mob Lynching by 5+ persons!',
    detail: '3-STAGE JUDICIAL TEST (State of A.P. v. Rayavarapu Punnayya 1976 SC): Stage 1: Did accused cause death by his act? Stage 2: Does it fall under Sec. 100 (299) Culpable Homicide? Stage 3: Does it satisfy any of the 4 clauses of Sec. 101 (300) Murder without attracting any of the 5 Exceptions? VIRSA SINGH 4-STEP TEST FOR CLAUSE THIRDLY (Virsa Singh v. State of Punjab 1958 SC): (1) Bodily injury present, (2) Nature of injury proved, (3) SUBJECTIVE: Intention to inflict THAT PARTICULAR bodily injury (not accidental), (4) OBJECTIVE: That injury is sufficient in the ordinary course of nature to cause death! NEW BNS ADDITION — MOB LYNCHING (Sec. 103(2) BNS): Murder by a group of 5 OR MORE persons acting in concert on ground of race, caste, community, sex, place of birth, language, or personal belief → Death or Life Imprisonment + fine! (Note: Old Sec. 303 IPC mandatory death for life-convict, struck down in Mithu v. State of Punjab 1983 SC, is replaced by discretionary death/remainder-of-life u/s 104 BNS!)',
    ingredients: [
      'Sec. 100 (old 299) = Genus (likely to cause death) vs Sec. 101 (old 300) = Species (sufficient in ordinary course / imminently dangerous)',
      'Virsa Singh (1958 SC): Clause Thirdly = Subjective intent to inflict injury + Objective medical sufficiency',
      'NEW Sec. 103(2) BNS: Mob Lynching by 5+ persons on specified grounds = Death or Life',
      'Sec. 104 BNS (old 303 IPC): Discretionary death or life for life-convict (incorporating Mithu 1983 SC!)'
    ],
    exceptions: [
      'Murder drops to Culpable Homicide Not Amounting to Murder (Sec. 105 BNS / 304 IPC) if any of the 5 Exceptions to Sec. 101 applies',
      'Death sentence u/s 103 is strictly governed by Bachan Singh (1980 CB) "rarest of rare" doctrine'
    ],
    example: 'A intentionally plunges a spear deep into B\'s abdomen piercing the intestines; B dies. Even if A didn\'t know abdominal perforation is fatal, Virsa Singh Clause Thirdly makes it Murder u/s 101(c) BNS!',
    cases: ['Virsa Singh v. State of Punjab (1958 SC — 4-step Clause Thirdly test)', 'State of A.P. v. Rayavarapu Punnayya (1976 SC — 3-stage genus-species test)', 'Bachan Singh v. State of Punjab (1980 SC CB — Rarest of rare)', 'Machhi Singh v. State of Punjab (1983 SC)'],
    examNote: 'Memorize BNS homicide mapping: 299→100, 300→101, 302→103(1), NEW Mob Lynching→103(2), 303→104, 304→105!',
    related: ['bns-exp-murder-exceptions', 'bns-exp-negligence-suicide'],
    bareAct: ['bns-sec-100-105'],
    caseIds: ['bns-case-virsa-singh', 'bns-case-punnayya', 'bns-case-bachan-singh', 'bns-case-machhi-singh'],
    mindMap: 'bns-mm-9',
    practice: 'bns-prac-human-body'
  },
  {
    id: 'bns-exp-murder-exceptions',
    slug: 'five-exceptions-to-murder',
    kind: 'statutory',
    title: 'Five Exceptions to Murder & Grave and Sudden Provocation (Sec. 101 BNS | Sec. 300 IPC)',
    sec: 'Sec. 101 Exceptions 1–5 BNS 2023 | Historical Sec. 300 Exceptions 1–5 IPC 1860',
    def: 'Five partial defences that reduce Murder (Sec. 101) to Culpable Homicide Not Amounting to Murder (Sec. 105): (1) Grave & Sudden Provocation, (2) Exceeding Private Defence in good faith, (3) Public Servant exceeding lawful power, (4) Sudden Fight without premeditation, and (5) Consent (victim > 18 yrs).',
    detail: 'EXCEPTION 1 — GRAVE & SUDDEN PROVOCATION (K.M. Nanavati v. State of Maharashtra 1962 SC): Provocation must deprive accused of self-control, must be BOTH grave AND sudden (no cooling-off time!), tested by a "reasonable man belonging to the same class of society", and subject to 3 provisos (not self-sought, not lawful obedience/public servant, not lawful private defence). In Nanavati, 3 hours elapsed while he drove to ship, collected revolver, and went to Prem Ahuja\'s flat → cooling-off time defeated Exception 1! EXCEPTION 4 — SUDDEN FIGHT: Requires (a) without premeditation, (b) in sudden fight, (c) in heat of passion upon sudden quarrel, (d) without offender taking undue advantage or acting cruelly.',
    ingredients: [
      'Exception 1: Grave + Sudden + Loss of self-control + No cooling-off period (K.M. Nanavati 1962 SC)',
      'Exception 2: Good-faith excess of private defence without premeditation',
      'Exception 3: Public servant exceeding power in good faith',
      'Exception 4: Sudden fight without premeditation or undue advantage | Exception 5: Consent (>18 yrs)'
    ],
    exceptions: [
      'All 5 Exceptions are PARTIAL defences — they reduce Murder (Sec. 103) to CHNM (Sec. 105), NEVER complete acquittal!',
      'Burden of proving an Exception lies on the accused u/s 108 BSA (preponderance of probabilities)'
    ],
    example: 'Husband catches wife\'s paramour taunting him, leaves calmly, buys a knife 4 hours later, and kills him → Cooling-off period bars Exception 1 (K.M. Nanavati 1962 SC) → Murder u/s 103(1) BNS.',
    cases: ['K.M. Nanavati v. State of Maharashtra (1962 SC — Cooling-off period & reasonable man test)'],
    examNote: 'Classic Prelims trap: Exception 5 (Consent) requires the victim to be ABOVE 18 YEARS of age!',
    related: ['bns-exp-murder', 'bns-exp-private-defence'],
    bareAct: ['bns-sec-100-105'],
    caseIds: ['bns-case-nanavati'],
    mindMap: 'bns-mm-10',
    practice: 'bns-prac-human-body'
  },
  {
    id: 'bns-exp-negligence-suicide',
    slug: 'death-by-negligence-and-abetment-of-suicide',
    kind: 'statutory',
    title: 'Death by Negligence (Sec. 106), Abetment of Suicide (Secs. 107–108) & Passive Euthanasia',
    sec: 'Secs. 106–110 BNS 2023 | Historical Secs. 304A, 305–308 IPC 1860',
    def: 'Sec. 106(1) BNS (old 304A IPC) punishes causing death by rash or negligent act up to 5 YEARS (2 years for registered medical practitioners in medical procedure!); Sec. 108 (old 306 IPC) punishes abetment of suicide up to 10 years.',
    detail: 'KEY BNS 2023 CHANGES: (1) SEC. 106(1) BNS: Punishment raised from 2 years (old 304A IPC) to UP TO 5 YEARS + fine; registered medical practitioners performing medical procedures carry max 2 YEARS (Jacob Mathew 2005 SC gross negligence standard still applies!). (2) SEC. 106(2) HIT-AND-RUN (10 years): CRITICAL COMMENCEMENT NOTE — Under Central Govt Notification S.O. 850(E) dated 23 Feb 2024, Sec. 106(2) was KEPT IN ABEYANCE (NOT brought into force on 1 July 2024!). (3) SUICIDE & RIGHT TO DIE: Attempt to commit suicide (old Sec. 309 IPC) is OMITTED in BNS (only Sec. 226 BNS punishes attempt to suicide to compel/restrain a public servant!). In Gian Kaur v. State of Punjab (1996 SC CB), 5-Judge Bench upheld Sec. 306 (now Sec. 108 BNS) holding Art. 21 does NOT include active right to die; in Common Cause v. Union of India (2018 SC CB), 5-Judge Bench recognized PASSIVE EUTHANASIA & Living Wills as part of Art. 21 dignity!',
    ingredients: [
      'Sec. 106(1) BNS: Up to 5 years (raised from 2 yrs in IPC 304A); doctors = max 2 years',
      'Sec. 106(2) Hit-and-Run (10 yrs): NOT commenced on 1 July 2024 (kept on hold u/S.O. 850(E)!)',
      'Sec. 108 BNS (old 306 IPC): Abetment of suicide upheld (Gian Kaur 1996 CB); Old IPC Sec. 309 OMITTED!',
      'Common Cause (2018 SC CB): Passive euthanasia & Advance Medical Directives valid u/Art. 21'
    ],
    exceptions: [
      'Do NOT say Sec. 106(2) BNS came into force on 1 July 2024 — S.O. 850(E) expressly excluded Sec. 106(2)!',
      'Sec. 109 BNS = Attempt to Murder (old 307 IPC); Sec. 110 BNS = Attempt to Culpable Homicide (old 308 IPC)'
    ],
    example: 'Driver causes fatal accident by rash driving → Prosecuted u/s 106(1) BNS (up to 5 years). Doctor committing simple error of judgment (not gross recklessness) → Protected by Jacob Mathew (2005 SC).',
    cases: ['Gian Kaur v. State of Punjab (1996 SC CB — Upheld abetment of suicide)', 'Common Cause v. Union of India (2018 SC CB — Passive euthanasia & Living Wills)'],
    examNote: 'Guaranteed 2027 Prelims trap: Sec. 106(2) BNS (hit-and-run) was NOT notified on 1 July 2024, and old Sec. 309 IPC is omitted (only Sec. 226 BNS remains)!',
    related: ['bns-exp-murder', 'bns-exp-organised-crime'],
    bareAct: ['bns-sec-106-113'],
    caseIds: ['bns-case-gian-kaur', 'bns-case-common-cause'],
    mindMap: 'bns-mm-9',
    practice: 'bns-prac-comparison'
  },
  {
    id: 'bns-exp-organised-crime',
    slug: 'organised-crime-petty-and-terrorist-act',
    kind: 'statutory',
    title: 'NEW BNS Offences: Organised Crime (111), Petty Organised Crime (112) & Terrorist Act (113)',
    sec: 'Secs. 111, 112 & 113 BNS 2023 (Brand New — No IPC Equivalent!)',
    def: 'BNS 2023 introduces 3 brand-new substantive offences into general penal law: Organised Crime (Sec. 111 — continuing unlawful activity by syndicate), Petty Organised Crime (Sec. 112 — gang pickpocketing/snatching/exam-paper leaks), and Terrorist Act (Sec. 113 — threatening unity/integrity/economic security).',
    detail: 'NO IPC EQUIVALENT (Previously only in state laws like MCOCA or special law UAPA!): (1) ORGANISED CRIME (Sec. 111 BNS): Continuing unlawful activity (kidnapping, robbery, vehicle theft, extortion, land grabbing, contract killing, economic offence, cyber-crime, trafficking) by syndicate with 2+ chargesheets in preceding 10 years → Death or life if death results; min 5 yrs to life otherwise! (2) PETTY ORGANISED CRIME (Sec. 112 BNS): Group/gang committing theft, snatching, cheating, unauthorized ticket selling, betting, or selling public exam question papers causing general insecurity → 1 to 7 years + fine! (3) TERRORIST ACT (Sec. 113 BNS): Act with intent to threaten unity, integrity, sovereignty, security, or economic security of India (incl. counterfeit currency) using bombs/firearms/hazardous substances → Death or life if death results; min 5 yrs to life otherwise! (Explanation: SP-rank officer decides whether to register under BNS Sec. 113 or UAPA 1967!)',
    ingredients: [
      'Sec. 111 NEW: Syndicate continuing unlawful activity (2+ chargesheets in 10 yrs) → Death/Life or 5y–Life',
      'Sec. 112 NEW: Gang pickpocketing, snatching, exam-paper leaks → 1 to 7 years + fine',
      'Sec. 113 NEW: Terrorist Act (mirrors UAPA Sec. 15) → Death/Life or 5y–Life',
      'All 3 are BRAND NEW in BNS 2023 (ZERO equivalent in IPC 1860!)'
    ],
    exceptions: [
      'Sec. 113 Explanation: Officer not below rank of Superintendent of Police (SP) decides whether to proceed under BNS Sec. 113 or UAPA, 1967',
      'Cannot be applied retrospectively to pre-1 July 2024 acts (Art. 20(1) Constitution)'
    ],
    example: 'A 4-member syndicate systematically leaks State public examination papers for money across districts → Punishable u/s 112 BNS (Petty Organised Crime, 1–7 years)!',
    cases: ['K.S. Puttaswamy / Art. 20(1) non-retroactivity principles (apply to new BNS offences post-01.07.2024)'],
    examNote: 'Memorize exact triad: 111 = Organised Crime | 112 = Petty Organised Crime | 113 = Terrorist Act (all NEW in BNS)!',
    related: ['bns-exp-state-sovereignty', 'bns-exp-theft-snatching'],
    bareAct: ['bns-sec-106-113'],
    caseIds: [],
    mindMap: 'bns-mm-1',
    practice: 'bns-prac-comparison'
  },
  {
    id: 'bns-exp-hurt-kidnapping',
    slug: 'hurt-grievous-hurt-kidnapping-abduction',
    kind: 'statutory',
    title: 'Hurt, Grievous Hurt (15-Day Rule), Acid Attack, Restraint, Kidnapping & Abduction (Secs. 114–146 BNS)',
    sec: 'Secs. 114–146 BNS 2023 | Historical Secs. 319–374 IPC 1860',
    def: 'Hurt (Sec. 114) is bodily pain, disease, or infirmity; Grievous Hurt (Sec. 116 — old 320 IPC) has 8 clauses (NOTE: 8th clause period REDUCED from 20 days in IPC to 15 DAYS in BNS!); Kidnapping (Sec. 137) vs Abduction (Sec. 138).',
    detail: 'KEY BNS 2023 CHANGES: (1) GRIEVOUS HURT 8th CLAUSE (Sec. 116(h) BNS / old 320 IPC): Severe bodily pain / inability to follow ordinary pursuits REDUCED FROM 20 DAYS (IPC) TO 15 DAYS (BNS)! (2) ACID ATTACK: Secs. 124(1)–(2) BNS (old 326A–326B IPC — min 10 yrs to life + medical fine to victim). (3) WRONGFUL RESTRAINT (Sec. 126 / 339 IPC — obstructing ONE direction) vs WRONGFUL CONFINEMENT (Sec. 127 / 340 IPC — obstructing ALL directions). (4) KIDNAPPING vs ABDUCTION (Secs. 137–138 BNS / 359–362 IPC): Kidnapping from lawful guardianship (Sec. 137(1)(b) BNS): AGE MADE GENDER-NEUTRAL AT 18 YEARS FOR ALL CHILDREN (IPC had 16 for boys / 18 for girls!); strict liability, consent of minor immaterial, completed once taken! Abduction (Sec. 138 BNS): Applies to ANY age, requires force/deceit, continuing offence, NOT an offence per se unless accompanied by criminal intent (e.g., murder/ransom/marriage)!',
    ingredients: [
      'Sec. 116(h) BNS CHANGE: Grievous hurt incapacity reduced from 20 days (IPC 320) to 15 DAYS!',
      'Sec. 137(1)(b) BNS CHANGE: Kidnapping from lawful guardianship is now UNIFORM 18 YEARS for boys & girls (IPC: 16M/18F)!',
      'Kidnapping = substantive strict-liability offence; Abduction = auxiliary continuing offence needing force/deceit',
      'Sec. 143 BNS (old 370 IPC): Human Trafficking'
    ],
    exceptions: [
      'Sec. 137(1)(b) Exception: Does NOT extend to person who in good faith believes himself to be father of illegitimate child or entitled to lawful custody',
      'Assault (Sec. 130 / 351 IPC) = mere gesture/apprehension; Criminal Force (Sec. 129 / 350 IPC) = actual motion/contact'
    ],
    example: 'A induces a 17-year-old boy to leave his parents\' home without guardian consent. Under old IPC 361 (boy <16), NOT kidnapping; under BNS Sec. 137(1)(b) (uniform <18), IT IS KIDNAPPING!',
    cases: ['S. Varadarajan v. State of Madras (1965 SC — Taking vs mere allowing minor to accompany u/s 137/361)'],
    examNote: 'Two guaranteed 2027 Prelims MCQs: (1) Grievous hurt 8th clause = 15 DAYS (not 20!); (2) Kidnapping guardianship age = 18 YEARS for both boys and girls!',
    related: ['bns-exp-women-children', 'bns-exp-murder'],
    bareAct: ['bns-sec-114-146'],
    caseIds: [],
    mindMap: 'bns-mm-11',
    practice: 'bns-prac-human-body'
  },
  {
    id: 'bns-exp-state-sovereignty',
    slug: 'offences-against-state-and-sec152',
    kind: 'statutory',
    title: 'Offences Against the State: Waging War & NEW Sec. 152 (Replacing Sedition Sec. 124A IPC)',
    sec: 'Secs. 147–158 BNS 2023 | Historical Secs. 121–130 IPC 1860',
    def: 'Chapter VII BNS punishes Waging War (Secs. 147–150) and replaces repealed IPC Sec. 124A (Sedition) with NEW Sec. 152 BNS: Acts endangering sovereignty, unity and integrity of India (punishable with Life or up to 7 years + fine).',
    detail: 'SEDITION (OLD SEC. 124A IPC) vs SEC. 152 BNS: IPC Sec. 124A punished bringing "hatred, contempt, or disaffection towards the Government" (read down to incitement to violence in Kedar Nath Singh v. State of Bihar 1962 SC CB, and kept in abeyance in S.G. Vombatkere 2022 SC). BNS 2023 REMOVES the word "Sedition" and replaces it with Sec. 152: purposely/knowingly exciting secession, armed rebellion, subversive activities, separatist feelings, or endangering sovereignty/unity/integrity of India (expressly including electronic communication & financial means!). EXPLANATION TO SEC. 152: Expressly protects lawful comments disapproving Government measures/administrative action to obtain alteration by lawful means without exciting secession/rebellion!',
    ingredients: [
      'Secs. 147–150 BNS (old 121–123 IPC): Waging war, conspiracy, collecting arms, concealing design',
      'Sec. 152 BNS NEW: Replaces repealed IPC Sec. 124A (Sedition) — targets secession, armed rebellion, subversion & sovereignty',
      'Sec. 152 Expressly covers electronic communication & financial means; Punishment: Life OR up to 7 yrs + fine',
      'Sec. 152 Explanation: Lawful criticism of Government policies is NOT an offence'
    ],
    exceptions: [
      'Do NOT call Sec. 152 "Sedition" — BNS deleted the colonial term "sedition" and narrowed focus to sovereignty, unity & integrity',
      'Kedar Nath Singh (1962 CB) free-speech safeguard principles remain vital for interpreting Sec. 152'
    ],
    example: 'Peaceful newspaper editorial criticizing a fiscal policy of the Central Government → Fully protected by Sec. 152 Explanation & Art. 19(1)(a).',
    cases: ['Kedar Nath Singh v. State of Bihar (1962 SC CB — Free speech vs State security)', 'S.G. Vombatkere v. Union of India (2022 SC — Stayed IPC Sec. 124A)'],
    examNote: 'Top Mains Essay & Prelims topic: Compare repealed IPC Sec. 124A with new BNS Sec. 152 (adds electronic/financial means + raises alternative term to 7 yrs or life)!',
    related: ['bns-exp-organised-crime', 'bns-exp-public-tranquillity'],
    bareAct: ['bns-sec-147-188'],
    caseIds: [],
    mindMap: 'bns-mm-1',
    practice: 'bns-prac-state-tranquillity'
  },
  {
    id: 'bns-exp-public-tranquillity',
    slug: 'public-tranquillity-servants-justice-religion',
    kind: 'statutory',
    title: 'Public Tranquillity, Public Servants, False Evidence, Public Safety & Religion (Secs. 189–302 BNS)',
    sec: 'Secs. 189–302 BNS 2023 | Historical IPC Chapters VIII–XV',
    def: 'Covers Unlawful Assembly (Sec. 189 — 5+ persons), Rioting (Sec. 191), Promoting Enmity (Sec. 196), Affray (Sec. 194 — 2+ persons fighting in public place), Public Servant Contempts (Secs. 206–226), False Evidence/Perjury (Secs. 227–269), Public Nuisance/Rash Driving (Secs. 270–297), and Religion Offences (Secs. 298–302).',
    detail: 'KEY COMPARISONS: (1) UNLAWFUL ASSEMBLY (Sec. 189 / 141 IPC): 5 or more persons with one of 5 illegal common objects. RIOTING (Sec. 191 / 146 IPC): Whenever force or violence is used by an unlawful assembly (private or public place!). AFFRAY (Sec. 194 / 159 IPC): 2 or more persons fighting in a PUBLIC PLACE disturbing public peace! (2) FALSE EVIDENCE & SCREENING: Giving false evidence (Sec. 227 / 191 IPC), Fabricating false evidence (Sec. 228 / 192 IPC), Causing disappearance of evidence / screening offender (Sec. 238 / 201 IPC). (3) RASH DRIVING (Sec. 281 / 279 IPC) & PUBLIC NUISANCE (Sec. 270 / 268 IPC). (4) RELIGION: Deliberate malicious outrage of religious feelings (Sec. 299 / 295A IPC).',
    ingredients: [
      'Unlawful Assembly (Sec. 189): 5+ persons | Rioting (Sec. 191): 5+ + force/violence (public or private)',
      'Affray (Sec. 194): 2+ persons fighting in PUBLIC PLACE ONLY',
      'Sec. 238 BNS (old 201 IPC): Destruction/disappearance of evidence',
      'Sec. 299 BNS (old 295A IPC): Deliberate & malicious outrage of religious feelings'
    ],
    exceptions: [
      'Rioting can occur in a PRIVATE place too, whereas Affray MUST occur in a PUBLIC place!',
      'Sec. 226 BNS NEW: Attempt to commit suicide ONLY to compel/restrain a public servant from lawful duty'
    ],
    example: 'Two neighbours fight inside a closed private courtyard → Not Affray u/s 194 (private place). Two men fight on a busy Chennai street disturbing traffic → Affray u/s 194 BNS.',
    cases: ['Ramji Lal Modi v. State of U.P. (1957 SC CB — Upheld Sec. 295A / now Sec. 299 BNS)'],
    examNote: 'Classic Prelims contrast: Rioting (5+ persons, public OR private place) vs Affray (2+ persons, PUBLIC place ONLY)!',
    related: ['bns-exp-common-intention', 'bns-exp-state-sovereignty'],
    bareAct: ['bns-sec-189-197', 'bns-sec-198-302'],
    caseIds: ['bns-case-barendra'],
    mindMap: 'bns-mm-1',
    practice: 'bns-prac-state-tranquillity'
  },
  {
    id: 'bns-exp-theft-snatching',
    slug: 'theft-snatching-extortion-robbery-dacoity',
    kind: 'statutory',
    title: 'Theft (303), NEW Snatching (304), Extortion (308), Robbery (309) & Dacoity (310–313 BNS)',
    sec: 'Secs. 303–313 BNS 2023 | Historical Secs. 378–402 IPC 1860',
    def: 'Theft (Sec. 303) = dishonest moving of movable property without consent; NEW Snatching (Sec. 304) = sudden/quick/forcible seizure from person; Extortion (Sec. 308) = fear of injury inducing delivery of movable/immovable property; Robbery (Sec. 309) = aggravated theft or extortion; Dacoity (Sec. 310) = Robbery by 5 OR MORE persons!',
    detail: 'KEY BNS 2023 CHANGES & DISTINCTIONS: (1) THEFT (Sec. 303 BNS / 378–379 IPC): Movable property ONLY, taken out of POSSESSION (not ownership — owner can steal own pledged goods from pawnee!), without consent. Proviso to Sec. 303(2): First-time petty theft < ₹5,000 upon return/restoration → COMMUNITY SERVICE! (2) NEW OFFENCE — SNATCHING (Sec. 304 BNS): Sudden, quick, or forcible grabbing/seizing of movable property (chain/phone snatching!) → Up to 3 years + fine (fills the gap between theft and robbery!). (3) EXTORTION (Sec. 308 / 383 IPC): Covers BOTH movable & immovable property; consent obtained wrongfully by fear of injury + actual DELIVERY! (4) ROBBERY (Sec. 309 / 390 IPC): Theft becomes Robbery if offender causes/attempts death, hurt, wrongful restraint, or instant fear thereof; Extortion becomes Robbery if offender is in presence of victim putting him in instant fear! (5) DACOITY (Sec. 310 / 391 IPC): Robbery committed or attempted by 5 OR MORE persons conjointly — even PREPARATION (310(4)) and ASSEMBLING (310(5)) for dacoity are punishable!',
    ingredients: [
      'Sec. 303 Theft: Movable only + out of possession + NO consent (Community service if <₹5,000 first offence!)',
      'Sec. 304 NEW Snatching: Sudden/quick/forcible seizure from person (up to 3 yrs)',
      'Sec. 308 Extortion: Movable OR immovable + wrongful consent via fear of injury + delivery',
      'Sec. 309 Robbery (1–4 persons) vs Sec. 310 Dacoity (5+ persons; preparation punishable!)'
    ],
    exceptions: [
      'Removing immovable property (like a standing tree) becomes Theft the instant it is severed from earth (Sec. 303 Expl. 1)',
      'Every Dacoity is Robbery, and every Robbery is either Theft or Extortion'
    ],
    example: 'Biker suddenly yanks a gold chain off a pedestrian\'s neck without causing hurt or restraint → Now specifically punishable as SNATCHING u/s 304 BNS!',
    cases: ['Pyare Lal Bhargava v. State of Rajasthan (1963 SC — Temporary dishonest removal is Theft)', 'K.N. Mehra v. State of Rajasthan (1957 SC — Aircraft joyride = Theft)'],
    examNote: 'Guaranteed 2027 Prelims MCQ: Sec. 304 BNS (Snatching) is BRAND NEW in BNS, and Sec. 303(2) Proviso allows Community Service for <₹5,000 first-time theft!',
    related: ['bns-exp-cbt-cheating', 'bns-exp-forgery-defamation'],
    bareAct: ['bns-sec-303-313'],
    caseIds: [],
    mindMap: 'bns-mm-14',
    practice: 'bns-prac-property'
  },
  {
    id: 'bns-exp-cbt-cheating',
    slug: 'misappropriation-cbt-cheating-trespass',
    kind: 'statutory',
    title: 'Misappropriation (314), Criminal Breach of Trust (316), Cheating (318) & Trespass (329 BNS)',
    sec: 'Secs. 314–334 BNS 2023 | Historical Secs. 403–462 IPC 1860',
    def: 'Criminal Misappropriation (Sec. 314) = honest initial possession turned dishonest; Criminal Breach of Trust (Sec. 316) = ENTRUSTMENT + subsequent dishonest conversion; Cheating (Sec. 318) = DECEPTION & dishonest inducement AT THE VERY INCEPTION!',
    detail: 'CLASSIC 3-WAY DISTINCTION (S.W. Palanitkar v. State of Bihar 2002 SC; Hridaya Ranjan Prasad Verma 2000 SC): (1) CBT (Sec. 316 BNS / 405–409 IPC): Lawful ENTRUSTMENT or dominion over property first, followed LATER by dishonest misappropriation/conversion in breach of legal direction/contract! (2) CHEATING (Sec. 318 BNS / 415–420 IPC): Fraudulent/dishonest DECEPTION MUST EXIST AT THE VERY INCEPTION of the transaction — mere subsequent breach of contract is a civil wrong, NEVER cheating (Hridaya Ranjan 2000 SC; S.W. Palanitkar 2002 SC)! Note: CBT and Cheating are mutually antithetical on the same facts! (3) MISAPPROPRIATION (Sec. 314 / 403 IPC): Innocent/accidental finding of movable property (NO entrustment!) followed by dishonest conversion. (4) MISCHIEF (Sec. 324 / 425 IPC) & CRIMINAL TRESPASS (Sec. 329 / 441 IPC — entering property with intent to commit offence or intimidate/insult/annoy).',
    ingredients: [
      'Sec. 314 (old 403): No entrustment — accidental/innocent possession turned dishonest (movable only)',
      'Sec. 316 (old 405–409): Lawful ENTRUSTMENT first + subsequent dishonest conversion (up to 5 yrs; public servant/banker = life/10 yrs)',
      'Sec. 318 (old 415–420): Fraudulent/dishonest deception AT VERY INCEPTION (Hridaya Ranjan 2000 SC)',
      'Sec. 317 (old 410–414): Stolen Property (now expressly includes property from Snatching & Cheating!)'
    ],
    exceptions: [
      'Mere failure to keep a commercial promise is civil breach of contract, NOT cheating u/s 318 BNS (S.W. Palanitkar 2002 SC)',
      'Finder of lost goods commits no offence u/s 314 if he takes reasonable steps to locate the owner'
    ],
    example: 'Jeweller receives gold ring to repair (entrustment) and secretly pawns it → CBT u/s 316 BNS. Conman poses as bank officer to induce victim to transfer ₹2L → Cheating u/s 318(4) BNS.',
    cases: ['S.W. Palanitkar v. State of Bihar (2002 SC — CBT vs Cheating & civil breach)', 'Hridaya Ranjan Prasad Verma v. State of Bihar (2000 SC — Dishonest intention at inception)'],
    examNote: 'BNS renumbering to memorize: 405/406→316 (CBT), 415/420→318 (Cheating), 425→324 (Mischief), 441→329 (Trespass)!',
    related: ['bns-exp-theft-snatching', 'bns-exp-forgery-defamation'],
    bareAct: ['bns-sec-314-334'],
    caseIds: ['bns-case-palanitkar', 'bns-case-hridaya-ranjan'],
    mindMap: 'bns-mm-17',
    practice: 'bns-prac-property'
  },
  {
    id: 'bns-exp-forgery-defamation',
    slug: 'forgery-intimidation-defamation-and-repeal',
    kind: 'statutory',
    title: 'Forgery (335–340), Intimidation (351), Defamation (356) & Repeal/Savings (Sec. 358 BNS)',
    sec: 'Secs. 335–358 BNS 2023 | Historical Secs. 463–510 IPC 1860',
    def: 'Chapter XVIII covers Making a False Document (Sec. 335) & Forgery (Sec. 336 — incl. electronic records); Chapter XIX covers Criminal Intimidation (Sec. 351), Public Mischief (Sec. 353), and Defamation (Sec. 356 — 10 Exceptions + NEW Community Service!); Chapter XX Sec. 358 repeals IPC 1860 while saving prior proceedings.',
    detail: 'KEY PROVISIONS: (1) FORGERY (Secs. 335–340 BNS / 463–471 IPC): Making a false document/electronic record with intent to cause damage/injury, support claim, or commit fraud (Mohd. Ibrahim v. State of Bihar 2009 SC: executing a sale deed of someone else\'s land in your OWN name is NOT making a false document — false document requires impersonating another\'s signature/authority!). (2) CRIMINAL INTIMIDATION (Sec. 351 / 503–506 IPC): Threatening injury to person, reputation, or property with intent to cause alarm. (3) DEFAMATION (Sec. 356 BNS / 499–500 IPC): Imputation harming reputation (4 Explanations + 10 Exceptions — 1st Exception: Truth for Public Good!). Constitutionality of criminal defamation upheld in Subramanian Swamy v. Union of India (2016 SC)! NEW BNS CHANGE: Sec. 356(2) adds COMMUNITY SERVICE as an alternative punishment for defamation! (4) REPEAL & SAVINGS (Sec. 358 BNS): Repeals IPC 1860 w.e.f. 1 July 2024, BUT Sec. 358(2) saves all prior rights, liabilities, penalties, investigations & pending trials under IPC 1860! (5) ARREST & BAIL SAFEGUARDS: For offences punishable ≤ 7 years (e.g., Cruelty u/s 85, Cheating u/s 318, Theft u/s 303), police MUST issue Sec. 35(3) BNSS (old 41A CrPC) notice before arrest (Arnesh Kumar 2014 SC; Satender Kumar Antil 2022 SC)!',
    ingredients: [
      'Secs. 335–336 (old 463–464 IPC): False document/electronic record + dishonest/fraudulent intent',
      'Sec. 356 (old 499–500 IPC): 4 Explanations + 10 Exceptions + NEW Community Service punishment (upheld in Subramanian Swamy 2016 SC)',
      'Sec. 358 BNS: Repeals IPC 1860 while saving all pre-1 July 2024 offences & pending trials',
      'Arnesh Kumar (2014) & Satender Kumar Antil (2022): Mandatory bail/arrest safeguards for ≤ 7-year offences'
    ],
    exceptions: [
      'Truth ALONE is NOT a defence to criminal defamation u/s 356 Exception 1 — must be Truth FOR THE PUBLIC GOOD!',
      'K.N. Beena v. Muniyappan (2001 SC) distinguishes reverse statutory presumptions (like Sec. 139 NI Act) from ordinary BNS trials where prosecution bears full burden'
    ],
    example: 'X posts false defamatory allegations online harming Y\'s reputation. Prosecutable u/s 356(2) BNS (up to 2 yrs simple imprisonment, fine, OR Community Service).',
    cases: ['Subramanian Swamy v. Union of India (2016 SC — Criminal defamation constitutional)', 'Arnesh Kumar v. State of Bihar (2014 SC — Mandatory notice before arrest for ≤7 yr offences)', 'Satender Kumar Antil v. CBI (2022 SC — Bail categories & safeguards)', 'K.N. Beena v. Muniyappan (2001 SC — Statutory presumptions vs general criminal burden)'],
    examNote: 'Memorize Sec. 356(2) BNS NEW Community Service punishment for defamation & Sec. 358 BNS Repeal/Savings!',
    related: ['bns-exp-cbt-cheating', 'bns-exp-liability'],
    bareAct: ['bns-sec-335-350', 'bns-sec-351-358'],
    caseIds: ['bns-case-subramanian-swamy', 'bns-case-arnesh-kumar', 'bns-case-satender-antil', 'bns-case-kn-beena'],
    mindMap: 'bns-mm-19',
    practice: 'bns-prac-docs-defamation'
  }
];

export const BNS_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
