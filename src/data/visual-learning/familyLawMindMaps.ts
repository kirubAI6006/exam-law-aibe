import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const HMA_URL = 'https://www.indiacode.nic.in/handle/123456789/1560';
export const HSA_URL = 'https://www.indiacode.nic.in/handle/123456789/1713';
export const HAMA_URL = 'https://www.indiacode.nic.in/handle/123456789/1638';
export const HMGA_URL = 'https://www.indiacode.nic.in/handle/123456789/1649';
export const SMA_URL = 'https://www.indiacode.nic.in/handle/123456789/1548';
export const FCA_URL = 'https://www.indiacode.nic.in/handle/123456789/1813';
export const MWA2019_URL = 'https://www.indiacode.nic.in/handle/123456789/11564';
export const IDA_URL = 'https://www.indiacode.nic.in/handle/123456789/2280';
export const GWA_URL = 'https://www.indiacode.nic.in/handle/123456789/2318';
export const FAMILY_REVIEW_DATE = '2026-12-31';

const famMeta = (
  actName: string,
  provision: string,
  sourceUrl = HMA_URL,
  lawVersion = 'Current Statutory / Personal Law'
): StatutoryMeta => ({
  actName,
  provision,
  lawVersion,
  sourceUrl,
  verificationStatus: 'Verified',
  lastReviewedDate: FAMILY_REVIEW_DATE
});

export const FAMILY_LAW_OVERVIEW_MAP: VisualMindNode = {
  id: 'fam-root',
  title: 'Indian Family Laws: Personal Laws, Matrimonial Remedies & Succession (10-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–J Master Map: HMA 1955 · HSA 1956 · HAMA 1956 · HMGA 1956 · Muslim Personal Law & 2019 Act · Special Marriage Act 1954 · Indian Divorce Act 1869 · Guardians & Wards Act 1890 · Family Courts Act 1984 · Unified Maintenance.',
  detailedExplanation:
    'Covers statutory personal laws (Hindu, Christian, Secular SMA/GWA/FCA) and uncodified/partially codified Muslim personal law (Sunni & Shia schools), explicitly separating statutory text, personal-law doctrine, and Supreme Court constitutional/judicial interpretation.',
  statutory: famMeta('Indian Family & Personal Law Statutes', 'HMA · HSA · HAMA · HMGA · SMA · IDA · GWA · FCA · BNSS 144'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'fam-a-hma',
      title: 'A. Hindu Marriage Act, 1955 (Secs. 5–27)',
      level: 'chapter',
      shortExplanation:
        'Conditions (Sec. 5) · Ceremonies/Saptapadi (7) · Registration (8 — Seema v. Ashwani) · RCR (9) · Judicial Separation (10) · Void (11) vs Voidable (12) · Divorce (13) · Mutual Consent (13B — Amardeep waiver!) · 1-Yr Bar (14) · Legitimacy (16) · Bigamy (17) · Maintenance/Alimony/Custody (24–27).',
      detailedExplanation:
        'Void marriages u/s 11 violate Sec. 5(i) bigamy, 5(iv) prohibited degrees, or 5(v) sapinda; Voidable marriages u/s 12 cover impotency, unsoundness/5(ii), force/fraud, or pre-marital pregnancy. Sec. 16 confers legitimacy on children of void/voidable marriages (inheriting parents\' property — Revanasiddappa 2023 CB).',
      statutory: famMeta('Hindu Marriage Act, 1955', 'Secs. 5, 7–18, 24–27 HMA', HMA_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Hindu Marriage'
    },
    {
      id: 'fam-b-hsa',
      title: 'B. Hindu Succession Act, 1956 (Secs. 6, 8–10, 14–16, 25–30)',
      level: 'chapter',
      shortExplanation:
        'Daughter Coparcener by Birth (Sec. 6 — Vineeta Sharma 2020 CB!) · Male Intestate: Class I → Class II → Agnates → Cognates (8–10) · Female Absolute Ownership (14) · Female Intestate Source-Based Rule (15–16) · Disqualifications: Murderer (25), Convert\'s Descendants (26) · Disease NOT bar (28) · Will (30).',
      detailedExplanation:
        'Vineeta Sharma v. Rakesh Sharma (2020 3-Judge CB) overruled Prakash v. Phulavati: daughter\'s coparcenary right u/s 6 (2005 Amendment) is by birth regardless of whether father was alive on 9 Sept 2005 (saving only registered partitions/decrees before 20 Dec 2004).',
      statutory: famMeta('Hindu Succession Act, 1956 (as amended 2005)', 'Secs. 6, 8–10, 14–16, 25–30 HSA', HSA_URL),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Succession'
    },
    {
      id: 'fam-c-hama',
      title: 'C. Hindu Adoption & Maintenance Act, 1956 (Secs. 6–12 & 18–23)',
      level: 'chapter',
      shortExplanation:
        'Adoption Requisites (Sec. 6) · Male/Female Capacity with Spouse Consent (7–8) · Giving in Adoption (9) · Child <15 yrs & 21-Yr Age Gap for Opposite Sex (10–11) · Irrevocable Severance (12/15) · Maintenance: Wife (18), Widowed Daughter-in-Law (19), Children/Parents (20), Dependants (21–22).',
      detailedExplanation:
        'Valid adoption u/s 12 severs all ties with birth family and transplants child into adoptive family irrevocably (Sec. 15). Under Sec. 11(iii)-(iv), if male adopts female or female adopts male, minimum 21-year age gap is mandatory. Note secular JJ Act adoption option (Shabnam Hashmi 2014).',
      statutory: famMeta('Hindu Adoption and Maintenance Act, 1956', 'Secs. 6–15, 18–23 HAMA', HAMA_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Adoption'
    },
    {
      id: 'fam-d-hmga',
      title: 'D. Hindu Minority & Guardianship Act, 1956 (Secs. 6–13)',
      level: 'chapter',
      shortExplanation:
        'Natural Guardian: Father, "after" him Mother = "in absence of" (Sec. 6 — Githa Hariharan 1999!) · Custody <5 yrs ordinarily with Mother · Alienation of Minor\'s Immovable Property Voidable Without Court Permission (8) · Testamentary (9) · De Facto Guardian Barred (11) · Paramount Welfare (13).',
      detailedExplanation:
        'Githa Hariharan v. RBI (1999) read down "after" in Sec. 6(a) to mean "in the absence of" (physical absence or indifference) so mother can act as natural guardian even during father\'s lifetime. Sec. 11 strictly bars de facto guardians from alienating minor\'s property (VOID ab initio).',
      statutory: famMeta('Hindu Minority and Guardianship Act, 1956', 'Secs. 6–13 HMGA', HMGA_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Guardian'
    },
    {
      id: 'fam-e-muslim',
      title: 'E. Muslim Personal Law (Sunni & Shia) + 1939, 1986 & 2019 Acts',
      level: 'chapter',
      shortExplanation:
        'Civil Contract Nikah: Sahih / Batil / Fasid · Mahr (Prompt/Deferred) · Talaq-e-Ahsan & Hasan vs Instant Triple Talaq VOID & Offence (Shayara Bano + 2019 Act!) · Khula & Mubarat · DMMA 1939 · MWA 1986 Fair Provision (Danial Latifi) · Hiba, Wasiyat (1/3rd) & Inheritance (Sharers/Residuaries/Distant Kindred).',
      detailedExplanation:
        'Distinguish Sunni (Hanafi) vs Shia (Ithna Ashari) rules: e.g., Shia requires NO witnesses for Nikah but REQUIRES 2 witnesses for Talaq (opposite of Sunni!); Sunni inheritance follows Sharers → Residuaries → Distant Kindred, whereas Shia classifies heirs by Classes I–III. Shamim Ara (2002) mandated reasonable cause & reconciliation before Talaq.',
      statutory: famMeta('Muslim Personal Law · DMMA 1939 · MWA 1986 · MWPRMA 2019', 'Uncodified Personal Law + Statutory Enactments', MWA2019_URL, 'Personal Law & Central Statutes'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Muslim'
    },
    {
      id: 'fam-f-sma',
      title: 'F. Special Marriage Act, 1954 (Secular Civil Marriage)',
      level: 'chapter',
      shortExplanation:
        'Inter-faith / Civil Marriage (Sec. 4: 21M/18F, Monogamy) · 30-Day Public Notice (5) · Objections (7) · Solemnisation & Certificate (12–13) · Registration of Existing Marriage (15) · Succession u/Indian Succession Act (21) · Void/Voidable (24–25) · Divorce & Mutual Consent (27–28).',
      detailedExplanation:
        'Provides a secular civil marriage framework without requiring conversion. Note Sec. 19 severance from Hindu undivided family (except where both spouses are Hindu/Buddhist/Jain/Sikh u/s 21A!).',
      statutory: famMeta('Special Marriage Act, 1954', 'Secs. 4–15, 19, 21, 21A, 24–28 SMA', SMA_URL),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Special Marriage'
    },
    {
      id: 'fam-g-christian',
      title: 'G. Indian Divorce Act, 1869 & Christian Matrimonial Law',
      level: 'chapter',
      shortExplanation:
        'Post-2001 Amendment Gender-Equal Grounds (Sec. 10) · Mutual Consent Divorce (Sec. 10A — 2-yr separation read down to 1 yr by HC/SC jurisprudence!) · Nullity (18–19) · Judicial Separation (22) · Alimony & Custody (36–44).',
      detailedExplanation:
        '2001 Amendment removed discriminatory requirement forcing Christian wives to prove adultery coupled with cruelty/desertion, and deleted old Sec. 17 High Court confirmation of District Court divorce decrees.',
      statutory: famMeta('Indian Divorce Act, 1869 (as amended 2001)', 'Secs. 10, 10A, 18–22, 36–44 IDA', IDA_URL),
      examImportance: 'Medium',
      difficulty: 'Easy',
      mcqKeyword: 'Christian'
    },
    {
      id: 'fam-h-gwa',
      title: 'H. Guardians and Wards Act, 1890 (Secular Custody & Guardianship)',
      level: 'chapter',
      shortExplanation:
        'Umbrella Secular Act (Sec. 2 HMGA says HMGA is in addition to GWA!) · Appointment/Declaration (Sec. 7) · Paramount Welfare of Minor (17) · Return of Ward / Custody (25) · Property Alienation Permission (29) · Removal (39).',
      detailedExplanation:
        'Governs custody & guardianship across all religions (especially Muslim/Christian/Parsi/SMA cases). Child\'s welfare (moral, educational, emotional, stability) overrides statutory/parental technicalities (Gaurav Nagpal 2009; Nil Ratan Kundu 2008).',
      statutory: famMeta('Guardians and Wards Act, 1890', 'Secs. 7, 17, 25, 29, 39 GWA', GWA_URL),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Custody'
    },
    {
      id: 'fam-i-fca',
      title: 'I. Family Courts Act, 1984 (Exclusive Jurisdiction & Conciliation)',
      level: 'chapter',
      shortExplanation:
        'Exclusive Jurisdiction over Matrimonial, Maintenance, Custody & Spousal Property (Sec. 7) · Civil Court Exclusion (8) · Mandatory Conciliation Effort (9) · In-Camera (11) · Lawyer Only as Amicus/Leave (13) · Flexible Evidence (14) · Appeal to HC Division Bench in 30d (19).',
      detailedExplanation:
        'Sec. 7(1) Explanation lists 7 exclusive civil categories; Sec. 7(2) vests Magistrate maintenance powers (Sec. 144 BNSS / 125 CrPC). Sec. 19(2) bars appeal from consent decrees & Sec. 19(1) excludes interlocutory orders.',
      statutory: famMeta('Family Courts Act, 1984', 'Secs. 7–14, 19 FCA', FCA_URL),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Family Court'
    },
    {
      id: 'fam-j-maintenance',
      title: 'J. Multi-Statute Maintenance & Rajnesh v. Neha (2021) Guidelines',
      level: 'chapter',
      shortExplanation:
        'HMA (24–25) · HAMA (18–23) · MWA 1986 (Danial Latifi) · BNSS Sec. 144 / CrPC 125 (Secular, Summary) · PWDVA Sec. 20 · Mandatory Affidavit of Disclosure of Assets & Liabilities + Adjustment/Set-Off + From Date of Application (Rajnesh v. Neha).',
      detailedExplanation:
        'Claimant can pursue maintenance under multiple statutes, BUT MUST disclose prior orders so subsequent court adjusts/sets off amounts (Rajnesh v. Neha 2021). Maintenance is awarded from DATE OF APPLICATION.',
      statutory: famMeta('Unified Maintenance Laws', 'HMA 24–25 · HAMA 18–22 · BNSS 144 · PWDVA 20 · MWA 1986', HMA_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Maintenance'
    }
  ]
};

export const FAMILY_LAW_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'fam-topic-hsa',
    title: 'Topic Map 1: Hindu Succession Trees (Coparcenary, Male Intestate & Female Intestate)',
    level: 'chapter',
    shortExplanation: 'Sec. 6 Coparcenary Daughter Rights (Vineeta Sharma) · Sec. 8–10 Male Intestate · Sec. 14–16 Female Intestate Source Rule.',
    detailedExplanation: 'Always separate (1) Mitakshara Coparcenary devolution u/s 6 (notional partition) from (2) Separate/Self-acquired Male Intestate succession u/s 8, and (3) Female Intestate source-sensitive succession u/s 15.',
    statutory: famMeta('Hindu Succession Act, 1956 (Amended 2005)', 'Secs. 6, 8–10, 14–16, 25–30 HSA', HSA_URL),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'fam-hsa-cop',
        title: '1. Sec. 6 Mitakshara Coparcenary (Post-2005 & Vineeta Sharma 2020)',
        level: 'concept',
        shortExplanation: 'Daughter = Coparcener by Birth with equal rights & liabilities · Father need NOT be alive on 09.09.2005 · Oral partition NOT accepted unless proved by public docs; registered partition/decree pre-20.12.2004 saved.',
        detailedExplanation: 'Notional partition u/s 6(3) fixes deceased coparcener\'s share, which then devolves by testamentary (Sec. 30) or intestate (Sec. 8) succession — NOT by survivorship.',
        statutory: famMeta('Hindu Succession Act, 1956', 'Sec. 6 HSA · Vineeta Sharma (2020)', HSA_URL),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      },
      {
        id: 'fam-hsa-male',
        title: '2. Male Hindu Dying Intestate (Secs. 8–10 HSA)',
        level: 'concept',
        shortExplanation: 'Priority: Class I Heirs (simultaneous — Widow, Son, Daughter, Mother, predeceased branches) → Class II (Entries I–IX) → Agnates (wholly through males) → Cognates → Government (Sec. 29 Escheat).',
        detailedExplanation: 'Under Sec. 10: Widow(s) take 1 share collectively; each surviving son, daughter & mother takes 1 share; heirs of each predeceased son/daughter take 1 share per stirpes.',
        statutory: famMeta('Hindu Succession Act, 1956', 'Secs. 8–10 & Schedule HSA', HSA_URL),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'fam-hsa-female',
        title: '3. Female Hindu Absolute Property (Sec. 14) & Intestate Succession (Secs. 15–16)',
        level: 'concept',
        shortExplanation: 'Sec. 14(1): Limited estate blossoms into absolute ownership (except restricted gift/will u/s 14(2)). Sec. 15(1): (a) Sons, daughters & husband → (b) Husband\'s heirs → (c) Parents → (d) Father\'s heirs → (e) Mother\'s heirs.',
        detailedExplanation: 'CRITICAL TRAP — Sec. 15(2) Source Rule: If childless female dies intestate, property inherited from PARENTS reverts to father\'s heirs (15(2)(a)); property inherited from HUSBAND/FATHER-IN-LAW reverts to husband\'s heirs (15(2)(b))!',
        statutory: famMeta('Hindu Succession Act, 1956', 'Secs. 14, 15 & 16 HSA', HSA_URL),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      }
    ]
  },
  {
    id: 'fam-topic-muslim',
    title: 'Topic Map 2: Muslim Personal Law — Marriage, Divorce (Post-2019) & Inheritance',
    level: 'chapter',
    shortExplanation: 'Sunni vs Shia Distinctions · Talaq Validity (Shamim Ara & Shayara Bano) · MWA 1986 & BNSS 144 · Inheritance Rules.',
    detailedExplanation: 'Never treat Sunni and Shia personal laws as identical; verify school before determining marriage witnesses, talaq validity, or inheritance shares.',
    statutory: famMeta('Muslim Personal Law · DMMA 1939 · MWA 1986 · MWPRMA 2019', 'Sunni (Hanafi) & Shia (Ithna Ashari) Rules', MWA2019_URL, 'Personal Law & Central Acts'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'fam-mus-mar',
        title: '1. Classification of Nikah: Sahih (Valid), Batil (Void) & Fasid (Irregular — Sunni Only)',
        level: 'concept',
        shortExplanation: 'Batil (consanguinity/affinity/fosterage) creates NO rights/legitimacy; Fasid (temporary bar like 5th wife or absence of witnesses in Sunni) — children legitimate, wife gets dower if consummated; Shia recognises ONLY Sahih or Batil!',
        detailedExplanation: 'Ijab (offer) + Qubul (acceptance) in one meeting + Mahr (dower). Sunni requires 2 adult witnesses; Shia requires NO witnesses for Nikah.',
        statutory: famMeta('Muslim Personal Law', 'Sunni vs Shia Nikah Classification', MWA2019_URL, 'Personal Law'),
        examImportance: 'High',
        difficulty: 'Moderate'
      },
      {
        id: 'fam-mus-div',
        title: '2. Divorce Methods & 2019 Triple Talaq Ban',
        level: 'concept',
        shortExplanation: 'Talaq-e-Ahsan (most approved, single pronouncement + 1 tuhr/iddat) · Talaq-e-Hasan (3 tuhrs) · Talaq-e-Biddat (Instant Triple Talaq) = VOID & Cognizable Offence up to 3 yrs (Shayara Bano 2017 + 2019 Act)! · Khula (wife initiated) · Mubarat (mutual) · DMMA 1939 (judicial).',
        detailedExplanation: 'Shamim Ara (2002): Arbitrary unilateral talaq without reasonable cause and prior reconciliation effort is invalid. Under MWPRMA 2019, Magistrate may grant bail ONLY after hearing the married Muslim woman.',
        statutory: famMeta('MWPRMA 2019 & DMMA 1939', 'Secs. 3–7 MWPRMA 2019 · Sec. 2 DMMA 1939', MWA2019_URL),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'fam-mus-inh',
        title: '3. Muslim Inheritance (Sunni vs Shia) & Wasiyat 1/3rd Limit',
        level: 'concept',
        shortExplanation: 'No birthright / No joint family coparcenary (estate opens ONLY on death) · Sunni: Sharers (12 Quranic) → Residuaries (Asaba) → Distant Kindred · Shia: Class I, II, III (rule of proximity) · Will (Wasiyat) capped at 1/3rd without heirs\' consent!',
        detailedExplanation: 'Rule of Exclusion (nearer excludes remoter; no automatic representation for predeceased son\'s children in classical Sunni law). Doctrine of Aul (proportionate abatement) & Radd (return) govern share adjustments.',
        statutory: famMeta('Muslim Personal Law (Shariat Application Act, 1937)', 'Sunni & Shia Inheritance & Wasiyat', MWA2019_URL, 'Personal Law'),
        examImportance: 'High',
        difficulty: 'Difficult'
      }
    ]
  }
];
