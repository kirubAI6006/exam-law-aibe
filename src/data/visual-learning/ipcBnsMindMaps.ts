import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const BNS_URL = 'https://www.indiacode.nic.in/handle/123456789/20062';
export const IPC_URL = 'https://www.indiacode.nic.in/handle/123456789/2263';
export const PENAL_REVIEW_DATE = '2026-12-31';

const bnsMeta = (
  provision: string,
  lawVersion = 'BNS 2023 (Current w.e.f. 01.07.2024) & IPC 1860 (Historical)'
): StatutoryMeta => ({
  actName: 'Bharatiya Nyaya Sanhita, 2023 / Indian Penal Code, 1860',
  provision,
  lawVersion,
  sourceUrl: BNS_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: PENAL_REVIEW_DATE
});

export const IPC_BNS_OVERVIEW_MAP: VisualMindNode = {
  id: 'penal-root',
  title: 'Indian Penal Law: IPC 1860 (Historical) & BNS 2023 (Current — 10-Branch Map)',
  level: 'subject',
  shortExplanation: 'A–J Master Map: General Principles → Definitions → Exceptions → Abetment/Conspiracy/Attempt → State/Order → Human Body → Women/Children → Property → Documents/Currency → Defamation/Marriage.',
  detailedExplanation:
    'BNS 2023 (358 Sections, 20 Chapters) replaced IPC 1860 (511 Sections, 23 Chapters) w.e.f. 1 July 2024. Under Sec. 358 BNS Savings + Art. 20(1) Constitution, offences committed BEFORE 1 July 2024 remain governed substantively by IPC 1860 (no retroactive enhanced punishment).',
  statutory: bnsMeta('Secs. 1–358 BNS 2023 (Sec. 358 Savings) / Secs. 1–511 IPC 1860'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'penal-a-principles',
      title: 'A. Introduction, Mens Rea, Joint Liability & Stages of Crime',
      level: 'chapter',
      shortExplanation: 'Actus Reus + Mens Rea · Intention vs Knowledge vs Negligence vs Motive · Common Intention (3(5) BNS / 34 IPC) · 4 Stages.',
      detailedExplanation:
        'Actus non facit reum nisi mens sit rea (except strict-liability statutory offences). Sec. 3(5) BNS (old 34 IPC) codifies joint liability via pre-arranged plan + participation (Barendra Kumar Ghosh; Mahbub Shah).',
      statutory: bnsMeta('Secs. 1, 3(5)–3(8) BNS / Secs. 1–5, 34–38 IPC'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Common intention'
    },
    {
      id: 'penal-b-definitions',
      title: 'B. General Explanations & Alphabetical Definitions (Sec. 2 BNS)',
      level: 'chapter',
      shortExplanation: 'All 39 definitions consolidated in Sec. 2 BNS: Child <18 (2(3)), Electronic Document (2(8)), Gender/Transgender (2(10)), Dishonestly (2(7)), Fraudulently (2(9)), Good Faith (2(11)), Public Servant (2(28)).',
      detailedExplanation:
        'BNS replaces scattered IPC Secs. 6–52A with alphabetical Sec. 2. "Movable property" (2(21)) drops corporeal limitation; "Document" (2(8)) explicitly embeds electronic & digital records.',
      statutory: bnsMeta('Sec. 2(1)–(39) BNS / Secs. 6–52A IPC'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Dishonestly'
    },
    {
      id: 'penal-c-exceptions',
      title: 'C. General Exceptions & Private Defence (Secs. 14–44 BNS / 76–106 IPC)',
      level: 'chapter',
      shortExplanation: 'Mistake of Fact (14/17) · Accident (18) · Necessity (19) · Infancy <7/7–12 (20–21) · Insanity (22) · Intoxication (23–24) · Consent (25–30) · Private Defence Body/Property (34–44).',
      detailedExplanation:
        'Accused bears evidential burden (preponderance of probabilities) u/s 108 BSA / 105 IEA (Dahyabhai Chhaganbhai Thakkar 1964). Private defence is strictly defensive & proportional, NEVER unrestricted retaliation (Darshan Singh 2010).',
      statutory: bnsMeta('Secs. 14–44 BNS / Secs. 76–106 IPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Private defence'
    },
    {
      id: 'penal-d-inchoate',
      title: 'D. Abetment, Criminal Conspiracy & Attempt (Secs. 45–62 BNS)',
      level: 'chapter',
      shortExplanation: 'Abetment (45–60: Instigation, Conspiracy, Intentional Aid) · Criminal Conspiracy (61 = old 120A/B) · Attempt (62 = old 511).',
      detailedExplanation:
        'Sec. 48 BNS adds abetment outside India for offence in India. Sec. 61 requires 2+ persons agreeing to illegal act (overt act needed only for non-offence illegal acts). Sec. 62 punishes attempt up to ½ imprisonment term.',
      statutory: bnsMeta('Secs. 45–62 BNS / Secs. 107–120B & 511 IPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Conspiracy'
    },
    {
      id: 'penal-e-state',
      title: 'E. Offences Against State & Public Tranquillity (Secs. 147–158 & 189–197 BNS)',
      level: 'chapter',
      shortExplanation: 'Waging War (147–149) · Sovereignty Offence (152 replacing repealed Sedition 124A) · Unlawful Assembly (189, 5+) · Common Object (190) · Rioting (191) · Affray (194, 2+) · Enmity (196).',
      detailedExplanation:
        'Old Sec. 124A Sedition is repealed; Sec. 152 BNS punishes acts endangering sovereignty, unity & integrity of India (Explanation protects lawful policy criticism).',
      statutory: bnsMeta('Secs. 147–158 & 189–197 BNS / Secs. 121–160 IPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Unlawful assembly'
    },
    {
      id: 'penal-f-body',
      title: 'F. Offences Against Human Body (Secs. 100–146 BNS)',
      level: 'chapter',
      shortExplanation: 'CH (100) vs Murder (101) · Mob Lynching (103(2)) · Negligent Death / Hit-and-Run (106) · Organised Crime (111–112) · Terrorist Act (113) · Hurt/Grievous 15d (114–116) · Acid (124) · Kidnapping <18 (137).',
      detailedExplanation:
        'Core homicide & bodily injury offences. Grievous hurt duration reduced from 20 days (IPC 320) to 15 days (BNS 116(h)). Kidnapping age unified to <18 for both genders (Sec. 137 r/w 2(3)).',
      statutory: bnsMeta('Secs. 100–146 BNS / Secs. 299–374 IPC'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Murder'
    },
    {
      id: 'penal-g-women',
      title: 'G. Offences Against Women & Children (Ch. V BNS: Secs. 63–99 + POCSO)',
      level: 'chapter',
      shortExplanation: 'Rape (63–66) · NEW Deceitful Sex (69) · Gang Rape (70) · Harassment/Voyeurism/Stalking (75–78) · Dowry Death (80) · Cruelty (85–86) · POCSO 2012 Special Override.',
      detailedExplanation:
        'Moved to Chapter V in BNS. Marital rape exception age raised to 18 yrs (Independent Thought 2017). For victims <18 yrs, POCSO Act 2012 applies alongside BNS (higher punishment u/s 42 POCSO prevails).',
      statutory: bnsMeta('Secs. 63–99 BNS / Secs. 304B, 354, 375–376E, 498A IPC + POCSO'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Dowry death'
    },
    {
      id: 'penal-h-property',
      title: 'H. Offences Against Property (Secs. 303–334 BNS)',
      level: 'chapter',
      shortExplanation: 'Theft (303) · NEW Snatching (304) · Extortion (308) · Robbery (309) · Dacoity (310, 5+) · Misappropriation (314) · CBT (316) · Stolen Prop. (317) · Cheating (318) · Mischief (324) · Trespass (329).',
      detailedExplanation:
        'Theft <₹5,000 first offence allows Community Service (303(2)). Snatching (304) is a brand-new standalone offence. Cheating (318) requires deception from very inception (Hridaya Ranjan 2000).',
      statutory: bnsMeta('Secs. 303–334 BNS / Secs. 378–462 IPC'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Theft'
    },
    {
      id: 'penal-i-docs',
      title: 'I. Documents, Electronic Records & Currency (Secs. 335–350 & 178–188 BNS)',
      level: 'chapter',
      shortExplanation: 'False Document/Electronic Record (335) · Forgery (336) · Valuable Security/Will (338) · Using Forged (340) · Unified Currency/Coin/Stamps Ch. X (178–188).',
      detailedExplanation:
        'Executing a sale deed of another’s land in one’s OWN name is NOT making a false document u/s 335 (Mohd. Ibrahim 2009). Currency counterfeiting moved from old 489A–E into Ch. X (178–188).',
      statutory: bnsMeta('Secs. 178–188 & 335–350 BNS / Secs. 230–263A & 463–489E IPC'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Forgery'
    },
    {
      id: 'penal-j-defam',
      title: 'J. Defamation, Criminal Intimidation & Marriage Offences (Secs. 81–86 & 351–356)',
      level: 'chapter',
      shortExplanation: 'Bigamy (82) · Adultery 497 & Sec. 377 OMITTED · Criminal Intimidation (351) · Intentional Insult (352) · Defamation (356 — 10 Exceptions + Community Service).',
      detailedExplanation:
        'Sec. 356 consolidates old IPC 499–502 and introduces Community Service option. Truth alone is NOT defence to defamation — must be Truth + For Public Good (Exception 1).',
      statutory: bnsMeta('Secs. 81–86 & 351–356 BNS / Secs. 493–509 IPC'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Defamation'
    }
  ]
};

export const IPC_BNS_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'penal-topic-exceptions',
    title: 'General Exceptions & Private Defence Deep Map (Secs. 14–44 BNS / 76–106 IPC)',
    level: 'subject',
    shortExplanation: 'Excusable (Mistake, Accident, Infancy, Insanity, Intoxication) vs Justifiable (Judicial, Necessity, Consent, Private Defence).',
    detailedExplanation: 'Every exception requires accused to discharge Sec. 108 BSA / 105 IEA burden on preponderance of probabilities.',
    statutory: bnsMeta('Secs. 14–44 BNS / Secs. 76–106 IPC'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      { id: 'ex-mistake-inf', title: 'Mistake of Fact (14/17), Accident (18), Necessity (19) & Infancy (20–21)', level: 'provision', shortExplanation: 'Mistake of fact excuses (NOT mistake of law) · Infancy: <7 absolute doli incapax (20); 7–12 maturity test (21) · Necessity ≠ Murder (Dudley & Stephens).', detailedExplanation: 'Trifling acts (de minimis non curat lex) covered by Sec. 33 BNS / 95 IPC.', statutory: bnsMeta('Secs. 14–21 & 33 BNS / Secs. 76–83 & 95 IPC'), examImportance: 'Critical', difficulty: 'Easy' },
      { id: 'ex-insan-intox', title: 'Unsoundness of Mind (22 BNS / 84 IPC) & Intoxication (23–24 BNS / 85–86 IPC)', level: 'provision', shortExplanation: 'Legal insanity (incapable of knowing nature/wrongfulness at time of act — Dahyabhai) ≠ Medical insanity · Involuntary intoxication excuses (23); Voluntary intoxication negates specific intent only (Basdev 1956).', detailedExplanation: 'Voluntary drunkenness is NEVER a defence for knowledge offences (Sec. 24 BNS / 86 IPC).', statutory: bnsMeta('Secs. 22–24 BNS / Secs. 84–86 IPC'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'ex-rpd', title: 'Right of Private Defence of Body & Property (Secs. 34–44 BNS / 96–106 IPC)', level: 'provision', shortExplanation: 'Proportional & preventive only · Sec. 37 Limits (no RPD vs public servant / when time to seek public authority) · Body death in 7 cases (38) · Property death in 4 cases (41: Robbery, Night House-Breaking, Arson, Mischief/Trespass fearing death/GH).', detailedExplanation: 'Darshan Singh (2010): Right commences on reasonable apprehension & ends when danger ceases; never weigh in golden scales, but aggressor has no RPD.', statutory: bnsMeta('Secs. 34–44 BNS / Secs. 96–106 IPC'), examImportance: 'Critical', difficulty: 'Moderate' }
    ]
  },
  {
    id: 'penal-topic-transition',
    title: 'BNS-Specific New Offences & Temporal Transition Map (Sec. 358 BNS + Art. 20(1))',
    level: 'subject',
    shortExplanation: 'Genuinely NEW Offences (4(f), 69, 103(2), 111–113, 304) vs Modified vs Omitted + Pre/Post-1 July 2024 Savings Rules.',
    detailedExplanation: 'Strict separation between substantive law transition (date of offence + Art. 20(1) Constitution + Sec. 358 BNS) vs procedural transition (Sec. 531 BNSS / Sec. 170 BSA).',
    statutory: bnsMeta('Secs. 4(f), 69, 103(2), 111–113, 152, 304 & 358 BNS'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      { id: 'tr-new', title: 'Genuinely NEW BNS Offences & Punishments', level: 'chapter', shortExplanation: 'Community Service (4(f)) · Deceitful Sex (69) · Mob Lynching (103(2)) · Organised Crime (111) · Petty Organised Crime (112) · Terrorist Act (113) · Snatching (304).', detailedExplanation: 'Do not confuse mere renumbering (e.g., Cheating 420→318) with genuinely new offences!', statutory: bnsMeta('Secs. 4(f), 69, 103(2), 111–113, 304 BNS'), examImportance: 'Critical', difficulty: 'Moderate' },
      { id: 'tr-temporal', title: 'Temporal Applicability & Sec. 358 BNS Savings + Art. 20(1)', level: 'chapter', shortExplanation: 'Offence BEFORE 1 July 2024 → Charge under IPC 1860 (Art. 20(1) bars retroactive enhanced penalty!) · Offence ON/AFTER 1 July 2024 → BNS 2023 · Continuing offence straddling date → examine statutory context.', detailedExplanation: 'Sec. 358(2) BNS saves all previous IPC rights, liabilities, penalties, investigations & trials initiated before commencement.', statutory: bnsMeta('Sec. 358 BNS r/w Art. 20(1) Constitution'), examImportance: 'Critical', difficulty: 'Difficult' }
    ]
  }
];
