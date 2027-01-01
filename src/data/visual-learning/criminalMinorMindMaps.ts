import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const INDIA_CODE_BASE = 'https://www.indiacode.nic.in';
export const POCSO_URL = 'https://www.indiacode.nic.in/handle/123456789/2079';
export const PWDVA_URL = 'https://www.indiacode.nic.in/handle/123456789/2021';
export const SCST_URL = 'https://www.indiacode.nic.in/handle/123456789/15338';
export const PCA_URL = 'https://www.indiacode.nic.in/handle/123456789/1558';
export const IT_ACT_URL = 'https://www.indiacode.nic.in/handle/123456789/1999';
export const JJ_ACT_URL = 'https://www.indiacode.nic.in/handle/123456789/2148';
export const NDPS_URL = 'https://www.indiacode.nic.in/handle/123456789/18974';
export const UAPA_URL = 'https://www.indiacode.nic.in/handle/123456789/1470';
export const MINOR_REVIEW_DATE = '2026-12-31';

const actMeta = (
  actName: string,
  provision: string,
  sourceUrl = INDIA_CODE_BASE,
  lawVersion = 'Current Central / TN Statute'
): StatutoryMeta => ({
  actName,
  provision,
  lawVersion,
  sourceUrl,
  verificationStatus: 'Verified',
  lastReviewedDate: MINOR_REVIEW_DATE
});

export const CRIMINAL_MINOR_OVERVIEW_MAP: VisualMindNode = {
  id: 'minor-root',
  title: 'Criminal Minor Acts & Tamil Nadu Special Legislation (10-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–J Master Map: POCSO 2012 · Dowry Prohibition 1961 · Domestic Violence 2005 · SC/ST Atrocities 1989 · Prevention of Corruption 1988 · IT Act 2000 · Juvenile Justice 2015 · NDPS 1985 · UAPA 1967 · Tamil Nadu Special Acts & Probation.',
  detailedExplanation:
    'Under Sec. 5 BNSS (5 CrPC), special criminal statutes prevail over general criminal law to the extent of special offences, special courts, reverse presumptions & strict bail bars; general BNS/BNSS/BSA apply where the special Act is silent.',
  statutory: actMeta('Special Criminal Statutes (Central & Tamil Nadu)', 'Sec. 5 BNSS r/w Special Enactments'),
  examImportance: 'Critical',
  difficulty: 'Difficult',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'minor-a-pocso',
      title: 'A. Protection of Children from Sexual Offences Act, 2012 (POCSO)',
      level: 'chapter',
      shortExplanation:
        'Child <18 (2(1)(d)) · PSA (3–4), Aggravated PSA (5–6, 2019 Death/20y min), SA (7–8), Aggravated SA (9–10), Harassment (11–12), CSAM (13–15) · Mandatory Reporting (19–21) · Reverse Presumptions (29–30) · Special Courts & Child-Friendly Trial (28–38) · Higher Punishment Rule (42).',
      detailedExplanation:
        'Gender-neutral protection for biological/chronological child <18 (Eera 2017). Skin-to-skin contact is NOT required for sexual assault u/s 7 (AG v. Satish 2021). Sec. 29 presumes guilt for Secs. 3, 5, 7, 9 once foundational facts are proved; Sec. 30 presumes culpable mental state.',
      statutory: actMeta('POCSO Act, 2012 (as amended 2019)', 'Secs. 2–46 POCSO', POCSO_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'POCSO'
    },
    {
      id: 'minor-b-dowry',
      title: 'B. Dowry Prohibition Act, 1961',
      level: 'chapter',
      shortExplanation:
        'Dowry "in connection with marriage" excluding Maher/Dower (Sec. 2) · Giving/Taking min 5 yrs (3) · Demanding (4) · Ban on Ads (4A) · Property Held in Trust for Wife (6) · Cognizable/Non-bailable/Non-compoundable (8) · Reverse Burden (8A).',
      detailedExplanation:
        'Customary wedding gifts of reasonable value entered in list u/s 3(2) are excluded. Sec. 8A shifts burden of proving no offence u/s 3 or 4 onto accused. Bridges directly to BNS Sec. 80 (Dowry Death) & Sec. 85–86 (Cruelty) + BSA Sec. 118 presumption.',
      statutory: actMeta('Dowry Prohibition Act, 1961', 'Secs. 2–10 DPA · r/w Secs. 80, 85 BNS'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Dowry'
    },
    {
      id: 'minor-c-pwdva',
      title: 'C. Protection of Women from Domestic Violence Act, 2005 (PWDVA)',
      level: 'chapter',
      shortExplanation:
        'Predominantly CIVIL Remedies in Magistrate Court! Aggrieved Person (2(a)) · Shared Household (2(s)) · 4 Forms of Abuse (3) · Orders: Protection (18), Residence (19), Monetary (20), Custody (21), Compensation (22), Interim (23) · Appeal 30d (29) · Criminal Offence ONLY on Breach (31)!',
      detailedExplanation:
        'Do NOT confuse DV Act application (Sec. 12) with criminal prosecution: reliefs u/s 18–22 are civil in nature. Criminality arises ONLY on breach of Protection Order u/s 31 (cognizable & non-bailable u/s 32). "Adult male" struck down in Hiral P. Harsora (2016); shared household expanded in Satish Chander Ahuja (2020).',
      statutory: actMeta('Protection of Women from Domestic Violence Act, 2005', 'Secs. 2–3, 12, 17–23, 29, 31–32', PWDVA_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Domestic Violence'
    },
    {
      id: 'minor-d-scst',
      title: 'D. SC & ST (Prevention of Atrocities) Act, 1989',
      level: 'chapter',
      shortExplanation:
        'Accused must be Non-SC/ST · Atrocities (Sec. 3(1)-(2), "public view" for 3(1)(r)/(s)) · Exclusive Special Courts (14) · Victim/Witness Rights (15A) · Anticipatory Bail Bar (18 & 18A — Prathvi Raj Chauhan exception!) · DSP Investigation (Rule 7) · Appeal to HC 90d (14A).',
      detailedExplanation:
        '2018 Amendment inserted Sec. 18A restoring strict Sec. 18 bar on Anticipatory Bail (overruling Subhash Kashinath Mahajan). Prathvi Raj Chauhan (2020) upheld 18A while clarifying courts may grant anticipatory bail ONLY if complaint makes out NO prima facie case under the Act.',
      statutory: actMeta('SC/ST (Prevention of Atrocities) Act, 1989 (as amended 2015 & 2018)', 'Secs. 3, 14, 14A, 15A, 18, 18A', SCST_URL),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Atrocities'
    },
    {
      id: 'minor-e-pca',
      title: 'E. Prevention of Corruption Act, 1988 (Pre & Post 2018 Amendment)',
      level: 'chapter',
      shortExplanation:
        'Public Servant (2(c)) · Undue Advantage (7) · Bribe-Giver 7d Coerced Exception (8) · Commercial Org (9–10) · Criminal Misconduct Narrowed (13) · Prior Approval for Enquiry/Probe (17A — 3+1m) · Sanction incl. Retired (19) · Presumption (20 — Neeraj Dutta).',
      detailedExplanation:
        '2018 Amendment replaced "illegal gratification" with "undue advantage", criminalised bribe-giving (Sec. 8), narrowed Sec. 13 misconduct (omitted 13(1)(d)(iii)), added Sec. 17A pre-enquiry approval, and extended Sec. 19 sanction to retired public servants. Proof of demand is sine qua non (circumstantial proof allowed per Neeraj Dutta 2022 CB).',
      statutory: actMeta('Prevention of Corruption Act, 1988 (as amended 2018)', 'Secs. 2(c), 7–13, 17A, 19, 20', PCA_URL),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Corruption'
    },
    {
      id: 'minor-f-itact',
      title: 'F. Information Technology Act, 2000',
      level: 'chapter',
      shortExplanation:
        'Civil Damages (43) · Computer Offences (66) · Sec. 66A STRUCK DOWN (Shreya Singhal — VOID!) · Identity Theft (66C) · Cheating by Personation (66D) · Privacy (66E) · Cyber Terrorism (66F) · Obscene/Explicit/CSAM (67, 67A, 67B) · Intermediary Safe Harbour (79).',
      detailedExplanation:
        'Sec. 66A was struck down unconditionally in Shreya Singhal (2015) and is NOT an enforceable offence. Sec. 67B punishes viewing, storing, or transmitting child sexual exploitative material (Just Rights for Children Alliance v. S. Harish 2024 SC). Bridges to BSA Sec. 63 electronic certificate.',
      statutory: actMeta('Information Technology Act, 2000 (as amended 2008)', 'Secs. 43, 66, 66C–66F, 67–67B, 79', IT_ACT_URL),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Information Technology'
    },
    {
      id: 'minor-g-jjact',
      title: 'G. Juvenile Justice (Care and Protection of Children) Act, 2015',
      level: 'chapter',
      shortExplanation:
        'CCL → Juvenile Justice Board (Sec. 4) vs CNCP → Child Welfare Committee (27) · Petty (≤3y) / Serious (3–7y) / Heinous (≥7y min) · Sec. 15 Preliminary Assessment (16–18 yrs Heinous) · Sec. 12 Bail as of Right · No Death/Life without Release (21) · Confidentiality (74).',
      detailedExplanation:
        'Rehabilitative jurisprudence: Sec. 12 grants bail as of right to a CCL irrespective of whether offence is bailable or non-bailable, refused ONLY if release brings child into association with criminals, exposes to moral/physical/psychological danger, or defeats ends of justice.',
      statutory: actMeta('Juvenile Justice (Care and Protection of Children) Act, 2015', 'Secs. 2, 4, 12, 14–15, 18, 21, 27, 74', JJ_ACT_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Juvenile'
    },
    {
      id: 'minor-h-ndps',
      title: 'H. Narcotic Drugs and Psychotropic Substances Act, 1985 (NDPS)',
      level: 'chapter',
      shortExplanation:
        'Small / Intermediate / Commercial Quantity (per Official Central Govt. Notification!) · Premises Search (42) · Personal Search Right Before Gazetted Officer/Magistrate (50) · Magistrate Sampling (52A) · Twin Bail Bar (37) · Sec. 67 Confession INADMISSIBLE (Tofan Singh!).',
      detailedExplanation:
        'Sec. 50 mandatory compliance applies strictly to PERSONAL search (not bag/vehicle search — Baldev Singh; Vijaysinh Jadeja). Sec. 37 bars bail for commercial quantity unless PP is heard AND court is satisfied accused is not guilty & unlikely to commit offence while on bail. Tofan Singh (2020) held NDPS officers are police officers u/s 25 IEA/23 BSA.',
      statutory: actMeta('NDPS Act, 1985', 'Secs. 2, 8, 15–32, 35, 37, 42, 50, 52A, 54, 67', NDPS_URL),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'NDPS'
    },
    {
      id: 'minor-i-uapa',
      title: 'I. Unlawful Activities (Prevention) Act, 1967 (UAPA)',
      level: 'chapter',
      shortExplanation:
        'Unlawful Association (3) · Terrorist Act (15) · Funding (17) · Conspiracy (18) · Membership (20/38/39) · Extended Investigation 90→180d (43D(2)) · Strict Bail Bar "Prima Facie True" (43D(5) — Watali vs K.A. Najeeb Art. 21!) · Sanction & Review (45).',
      detailedExplanation:
        'Sec. 43D(5) bars bail if perusal of Case Diary/Charge Sheet shows accusation is prima facie true (NIA v. Zahoor Ahmad Shah Watali 2019). HOWEVER, Constitutional Courts retain Art. 21 power to grant bail on prolonged incarceration without likelihood of early trial (Union of India v. K.A. Najeeb 2021).',
      statutory: actMeta('Unlawful Activities (Prevention) Act, 1967', 'Secs. 3, 15–20, 38–39, 43D(2)&(5), 45', UAPA_URL),
      examImportance: 'High',
      difficulty: 'Difficult',
      mcqKeyword: 'UAPA'
    },
    {
      id: 'minor-j-tn-other',
      title: 'J. Tamil Nadu Special Criminal Acts & Syllabus Minor Acts',
      level: 'chapter',
      shortExplanation:
        'TN Prohibition of Harassment of Woman Act 1998 (Secs. 4, 4A, 4B) · TNPPDL Act 1992 (Public/Private Property Damage) · TN Gaming Act 1930 / Online Gambling Act 2022 (Madras HC skill-game check!) · Probation of Offenders Act 1958 (Secs. 3, 4, 6, 12) · Legal Services Authorities Act 1987 · Arms Act · ITP Act.',
      detailedExplanation:
        'High-yield Tamil Nadu Civil Judge exam laws: TNPHW Act 1998 punishes harassment of women in public/educational/work spaces; TNPPDL Act 1992 covers damage to public & notified property; Probation of Offenders Act 1958 Sec. 6 restricts imprisonment of offenders under 21 years & Sec. 12 removes disqualification.',
      statutory: actMeta('Tamil Nadu Special Acts & Central Minor Acts', 'TNPHW 1998 · TNPPDL 1992 · POA 1958 · LSA 1987 · Arms Act 1959', INDIA_CODE_BASE, 'Tamil Nadu State & Central Statutes'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Probation'
    }
  ]
};

export const CRIMINAL_MINOR_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'minor-topic-bail-presump',
    title: 'Topic Map 1: Special Bail Restrictions & Reverse Presumptions Matrix',
    level: 'chapter',
    shortExplanation: 'Side-by-side judicial grid of bail standards & reverse burdens across NDPS, UAPA, SC/ST, POCSO, JJ Act & PC Act.',
    detailedExplanation: 'A Civil Judge / Special Judge must immediately identify whether ordinary BNSS bail applies or a statutory non-obstante bail bar overrides it.',
    statutory: actMeta('Special Statutes Bail & Presumption Grid', 'NDPS 37 · UAPA 43D(5) · SC/ST 18 · JJ 12 · POCSO 29–30 · PC 20'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'minor-bp-ndps',
        title: 'NDPS Sec. 37 Twin Conditions & Secs. 35/54 Presumptions',
        level: 'concept',
        shortExplanation: 'Applies to Commercial Quantity & Secs. 19/24/27A: PP heard + Reasonable grounds NOT guilty + Unlikely to re-offend.',
        detailedExplanation: 'Stricter than ordinary BNSS bail; conscious possession must still be proved as foundational fact before Secs. 35/54 presumptions trigger.',
        statutory: actMeta('NDPS Act, 1985', 'Secs. 35, 37, 54', NDPS_URL),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      },
      {
        id: 'minor-bp-uapa',
        title: 'UAPA Sec. 43D(5) "Prima Facie True" vs Art. 21 (K.A. Najeeb)',
        level: 'concept',
        shortExplanation: 'Statutory bar on Case Diary prima facie truth (Watali) tempered by Constitutional Courts for prolonged detention (K.A. Najeeb).',
        detailedExplanation: 'Trial court cannot conduct mini-trial at bail stage; extended 180-day investigation u/s 43D(2) requires PP report indicating progress.',
        statutory: actMeta('UAPA, 1967', 'Sec. 43D(2) & 43D(5)', UAPA_URL),
        examImportance: 'High',
        difficulty: 'Difficult'
      },
      {
        id: 'minor-bp-scst-jj',
        title: 'SC/ST Sec. 18/18A Anticipatory Bail Bar vs JJ Act Sec. 12 Bail as of Right',
        level: 'concept',
        shortExplanation: 'Opposite ends of bail spectrum: SC/ST bars Anticipatory Bail (except no prima facie case — Prathvi Raj Chauhan); JJ Act mandates bail to CCL unless 3 proviso risks.',
        detailedExplanation: 'Under SC/ST Act, regular bail u/s 483 BNSS remains available with mandatory victim hearing u/s 15A(3)&(5).',
        statutory: actMeta('SC/ST Act 1989 & JJ Act 2015', 'Secs. 15A, 18, 18A SC/ST · Sec. 12 JJ Act', SCST_URL),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'minor-bp-pocso-pc',
        title: 'Reverse Presumptions: POCSO (29–30), DPA (8A) & PC Act (20)',
        level: 'concept',
        shortExplanation: 'Foundational facts MUST first be proved by prosecution; then rebuttable presumption shifts evidential burden to accused (preponderance of probabilities).',
        detailedExplanation: 'POCSO Sec. 29 applies to Secs. 3, 5, 7, 9; PC Act Sec. 20 triggers ONLY after demand & acceptance of undue advantage is proved (Neeraj Dutta).',
        statutory: actMeta('POCSO 2012 · DPA 1961 · PC Act 1988', 'Secs. 29–30 POCSO · Sec. 8A DPA · Sec. 20 PC Act', POCSO_URL),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      }
    ]
  },
  {
    id: 'minor-topic-tn-acts',
    title: 'Topic Map 2: Tamil Nadu Special Criminal Legislation & Probation',
    level: 'chapter',
    shortExplanation: 'TNPHW Act 1998 · TNPPDL Act 1992 · TN Gaming / Online Gambling Legal Status · Probation of Offenders Act 1958.',
    detailedExplanation: 'Dedicated Tamil Nadu-specific criminal statutes tested in TNPSC Civil Judge Prelims & Mains. State notifications & Madras High Court rulings must be checked separately from central statutes.',
    statutory: actMeta('Tamil Nadu Special Criminal Acts', 'TNPHW 1998 · TNPPDL 1992 · TN Gaming 1930 · POA 1958', INDIA_CODE_BASE, 'Tamil Nadu State & Central Law'),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: [
      {
        id: 'minor-tn-harass',
        title: 'Tamil Nadu Prohibition of Harassment of Woman Act, 1998 (TNPHW)',
        level: 'concept',
        shortExplanation: 'Sec. 2(a) Harassment · Sec. 4 Penalty (up to 3 yrs + min ₹10,000 fine) · Sec. 4A Harassment Death · Sec. 4B Harassment Suicide · Sec. 5–7 Management Duty.',
        detailedExplanation: 'Enacted by Tamil Nadu Legislature; applies to harassment in educational institutions, temples, public transport, public places, etc. Check latest Tamil Nadu Amendment updates for enhanced penalties.',
        statutory: actMeta('TN Prohibition of Harassment of Woman Act, 1998', 'Secs. 2–7 TNPHW Act', INDIA_CODE_BASE, 'Tamil Nadu State Act — Amendment check advised'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'minor-tn-ppdl',
        title: 'Tamil Nadu Property (Prevention of Damage and Loss) Act, 1992 (TNPPDL)',
        level: 'concept',
        shortExplanation: 'Punishes mischief causing damage/loss ≥₹100 to public/private property during agitations/riots (Sec. 3: 1–5 yrs + fine; fire/explosive Sec. 4: 2–10 yrs) · Compensation assessment.',
        detailedExplanation: 'Widely invoked in Tamil Nadu trial courts; bail applications often require proportionate compensation deposit per Madras HC guidelines.',
        statutory: actMeta('TN Property (Prevention of Damage & Loss) Act, 1992', 'Secs. 2–5 TNPPDL Act', INDIA_CODE_BASE, 'Tamil Nadu State Act'),
        examImportance: 'High',
        difficulty: 'Easy'
      },
      {
        id: 'minor-tn-gaming',
        title: 'TN Gaming Act, 1930 & TN Online Gambling Act, 2022 (Constitutional Status)',
        level: 'concept',
        shortExplanation: 'Madras HC (All India Gaming Federation 2023): Upheld ban on online games of CHANCE, but read down prohibition on real-money online games of SKILL (rummy/poker).',
        detailedExplanation: 'Distinguishes "game of mere skill" (protected u/Art. 19(1)(g)) from "game of chance" (gambling). Subject to pending Supreme Court proceedings — verify current status.',
        statutory: actMeta('TN Gaming Act, 1930 / TN Online Gambling Act, 2022', 'Skill vs Chance Constitutional Rule', INDIA_CODE_BASE, 'Tamil Nadu State Act — Sub judice check'),
        examImportance: 'High',
        difficulty: 'Moderate'
      },
      {
        id: 'minor-tn-poa',
        title: 'Probation of Offenders Act, 1958 (Secs. 3, 4, 6, 12)',
        level: 'concept',
        shortExplanation: 'Admonition (Sec. 3) · Good Conduct Bond (Sec. 4, not for death/life) · Mandatory Restriction on Imprisoning <21 Yrs (Sec. 6) · Removal of Disqualification (Sec. 12).',
        detailedExplanation: 'Rehabilitative statute overriding BNSS Sec. 401 (360 CrPC) where in force; court MUST call Probation Officer report before refusing Sec. 6 benefit to under-21 offender.',
        statutory: actMeta('Probation of Offenders Act, 1958', 'Secs. 3, 4, 6, 12 POA 1958'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      }
    ]
  }
];
