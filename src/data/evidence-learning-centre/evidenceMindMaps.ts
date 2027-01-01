import type { VisualMindNode } from '../../types/visualLearning';
import type { CpcMindMapEntry } from '../cpc-learning-centre/types';

function stat(provision: string) {
  return {
    actName: 'BSA 2023 / IEA 1872',
    provision,
    lawVersion: 'BSA 2023 (w.e.f. 1 July 2024) & Historical IEA 1872',
    sourceUrl: 'https://www.indiacode.nic.in/',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-01'
  };
}

function makeMap(
  id: string,
  title: string,
  cpcProvisions: string,
  relatedExplainerId: string,
  relatedPracticeTopicId: string,
  revisionNotes: string[],
  branches: {
    id: string;
    title: string;
    ref: string;
    short: string;
    items: { id: string; title: string; ref: string; short: string; detail: string }[];
  }[]
): CpcMindMapEntry {
  const rootNode: VisualMindNode = {
    id: `${id}-root`,
    title,
    level: 'subject',
    shortExplanation: revisionNotes[0] || title,
    detailedExplanation: revisionNotes.join(' '),
    statutory: stat(cpcProvisions),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: branches.map(b => ({
      id: b.id,
      title: b.title,
      level: 'chapter',
      shortExplanation: b.short,
      detailedExplanation: b.short,
      statutory: stat(b.ref),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children: b.items.map(it => ({
        id: it.id,
        title: it.title,
        level: 'concept',
        shortExplanation: it.short,
        detailedExplanation: it.detail,
        statutory: stat(it.ref),
        examImportance: 'High',
        difficulty: 'Moderate'
      }))
    }))
  };
  return { id, title, cpcProvisions, relatedExplainerId, relatedPracticeTopicId, revisionNotes, rootNode };
}

export const EVIDENCE_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('emm-overview', 'Evidence Law Overview (BSA 2023 & IEA 1872)', 'BSA Secs. 1–170 | IEA Secs. 1–167', 'ev-facts-in-issue', 'eprac-bsa-vs-iea', [
    'BSA 2023 came into force 1 July 2024; Sec. 170(2) saves pending pre-1 July 2024 trials under IEA 1872.',
    'Four pillars: Relevancy (Secs. 3–50) → Proof/Documents/Electronic (51–99) → Burden/Presumptions/Estoppel (104–123) → Witnesses (124–169).'
  ], [
    { id: 'emm-ov-b1', title: 'Four Statutory Parts', ref: 'BSA Parts I–IV', short: 'Relevancy, Proof, Production & Effect.', items: [
      { id: 'emm-ov-1', title: 'Relevancy & Admissibility', ref: 'BSA Secs. 3–50', short: 'Res Gestae, Admissions, Confessions, Dying Declaration, Experts', detail: 'Every admissible fact is relevant, not vice versa.' },
      { id: 'emm-ov-2', title: 'Proof, Burden & Witnesses', ref: 'BSA Secs. 51–169', short: 'Electronic Primary Evidence (57), Sec. 63 Hash Cert, Burden (104–109), Witnesses (124–168)', detail: 'Sec. 170 governs repeal & transitional savings.' }
    ] }
  ]),
  makeMap('emm-relevancy', 'Relevancy of Facts', 'BSA Secs. 3–14 | IEA Secs. 5–16', 'ev-relevant-facts', 'eprac-relevancy', [
    'BSA 4 Res Gestae; BSA 6 Motive/Conduct; BSA 8 Conspiracy; BSA 9 Alibi.'
  ], [
    { id: 'emm-rel-b1', title: 'Core Relevancy Provisions', ref: 'BSA Secs. 4–9', short: 'Same transaction, motive, conspiracy & alibi.', items: [
      { id: 'emm-rel-1', title: 'Res Gestae (BSA 4) & Motive (BSA 6)', ref: 'IEA 6 & 8', short: 'Spontaneous contemporaneous acts; motive, preparation & conduct', detail: 'Gentela Vijayavardhan Rao (1996) spontaneity test.' },
      { id: 'emm-rel-2', title: 'Conspiracy (BSA 8) & Alibi (BSA 9)', ref: 'IEA 10 & 11', short: 'Mutual agency during active conspiracy; Alibi = elsewhere', detail: 'Mirza Akbar (1940) excludes post-arrest narrative.' }
    ] }
  ]),
  makeMap('emm-admissions', 'Admissions (Evidentiary vs Judicial)', 'BSA Secs. 15–21, 25 & 53 | IEA 17–23, 31, 58', 'ev-admissions', 'eprac-admissions', [
    'BSA Sec. 15 includes electronic admissions; Sec. 25: NOT conclusive proof unless estoppel.',
    'Judicial Admissions (BSA 53 / O.12 R.6 CPC) waive proof (Nagindas Ramdas, 1974).'
  ], [
    { id: 'emm-adm-b1', title: 'Scope & Value', ref: 'BSA Secs. 15, 19, 25, 53', short: 'Substantive evidence, exceptions & judicial admissions.', items: [
      { id: 'emm-adm-1', title: 'Who Can Make Admissions', ref: 'BSA Secs. 16–18', short: 'Parties, agents, representatives, referees', detail: 'BSA Sec. 19: 3 exceptions allowing self-serving admission.' },
      { id: 'emm-adm-2', title: 'Judicial vs Evidentiary', ref: 'BSA 53 vs 15', short: 'Formal pleading admission binds; out-of-court admission rebuttable', detail: 'BSA Sec. 21 protects "without prejudice" civil settlement talks.' }
    ] }
  ]),
  makeMap('emm-confessions', 'Confessions & Discovery Statements', 'BSA Secs. 22–24 | IEA Secs. 24–30', 'ev-confession', 'eprac-confessions', [
    'BSA Sec. 22 adds "coercion" (merges IEA 24, 28, 29).',
    'BSA Sec. 23 merges IEA 25, 26 & 27 Discovery Proviso (Pulukuri Kottaya).',
    'BSA Sec. 24 Expl. II adds in-absentia joint trial for absconding co-accused.'
  ], [
    { id: 'emm-cnf-b1', title: 'Bars & Discovery Proviso', ref: 'BSA Secs. 22–24', short: 'Police bar, custody bar, discovery & co-accused.', items: [
      { id: 'emm-cnf-1', title: 'Police & Custody Bar (BSA 23)', ref: 'IEA 25–27', short: 'No police confession; discovery admits ONLY location/knowledge', detail: 'Pulukuri Kottaya (1947) & Aghnoo Nagesia (1966).' },
      { id: 'emm-cnf-2', title: 'Co-accused & Extra-Judicial', ref: 'BSA 24 / IEA 30', short: 'Kashmira Singh (1952): lends assurance only, not sole basis', detail: 'Judicial confession recorded under BNSS Sec. 183.' }
    ] }
  ]),
  makeMap('emm-dying-dec', 'Dying Declaration', 'BSA Sec. 26(a) | IEA Sec. 32(1)', 'ev-dying-declaration', 'eprac-dying-dec', [
    'Civil & criminal; NO expectation of death required in India.',
    'Khushal Rao (1958): sole basis of conviction; Laxman (2002): doctor certificate is caution, not mandatory.'
  ], [
    { id: 'emm-dd-b1', title: 'Conditions & Evidentiary Weight', ref: 'BSA Sec. 26(a)', short: 'Dead declarant + cause/circumstances of death.', items: [
      { id: 'emm-dd-1', title: 'Pakala & Laxman Rules', ref: '1939 & 2002', short: 'Covers circumstances of transaction; Magistrate fitness satisfaction suffices', detail: 'If declarant survives, usable only for corroboration (BSA 160).' }
    ] }
  ]),
  makeMap('emm-electronic', 'Electronic & Digital Evidence (BSA Reform)', 'BSA Secs. 2(1)(d), 57 (Expls. 4–7), 61–63', 'ev-electronic-evidence', 'eprac-electronic', [
    'BSA Sec. 57 Expls. 4–7 elevate multi-file, properly stored, video & server digital records to PRIMARY evidence.',
    'BSA Sec. 63(4) requires Schedule Certificate (Custodian Part A + Expert Part B + Hash Value).'
  ], [
    { id: 'emm-el-b1', title: 'Primary vs Secondary Digital Evidence', ref: 'BSA Secs. 57 & 63', short: 'Original device/Expls 4–7 vs Certified Output.', items: [
      { id: 'emm-el-1', title: 'Primary Digital (BSA 57 Expls. 4–7)', ref: 'Arjun Panditrao (2020)', short: 'Original device / properly stored files need NO Sec. 63 certificate', detail: 'Overruled Shafhi Mohammad (2018).' },
      { id: 'emm-el-2', title: 'Secondary Output (BSA 63 Schedule)', ref: 'Anvar P.V. (2014)', short: 'Printout/CD/CDR REQUIRES Hash Value + Part A & Part B certificate', detail: 'Special code overriding general secondary evidence.' }
    ] }
  ]),
  makeMap('emm-documentary', 'Documentary Evidence & Oral Exclusion', 'BSA Secs. 56–99 | IEA Secs. 61–100', 'ev-documentary-evidence', 'eprac-documentary', [
    'BSA 94–95 (IEA 91–92) exclude oral contradiction of written contracts (6 provisos).',
    'Patent ambiguity (BSA 96, incurable) vs Latent ambiguity (BSA 98–99, curable).'
  ], [
    { id: 'emm-doc-b1', title: 'Proof, Public/Private & Ambiguities', ref: 'BSA Secs. 59, 67, 74, 94–99', short: 'Best Evidence, Attestation & Public Docs.', items: [
      { id: 'emm-doc-1', title: 'Attesting Witness (BSA 67)', ref: 'IEA 68', short: 'Mandatory for Wills even if registered', detail: 'Not needed for registered sale deeds unless specifically denied.' },
      { id: 'emm-doc-2', title: 'Public (74(1)) vs Private (74(2))', ref: 'BSA 74–76', short: 'Public proved by certified copy; Private needs execution proof', detail: '30-yr paper (BSA 92) & 5-yr electronic (BSA 93) presumptions.' }
    ] }
  ]),
  makeMap('emm-primary-secondary', 'Primary vs Secondary Evidence', 'BSA Secs. 57–60 | IEA Secs. 62–65', 'ev-secondary-evidence', 'eprac-secondary', [
    'BSA Sec. 57 has 7 Explanations (4 new digital); BSA Sec. 58 has 8 Secondary categories (3 new).',
    'Smt. J. Yashoda (2007): Photocopies inadmissible without BSA Sec. 60 foundation.'
  ], [
    { id: 'emm-ps-b1', title: 'Foundation & New BSA Additions', ref: 'BSA Secs. 57, 58, 60', short: 'Best Evidence Rule & 7 foundation grounds.', items: [
      { id: 'emm-ps-1', title: 'BSA Sec. 58 New Clauses', ref: 'Clauses (vi)–(viii)', short: 'Adds oral admissions, written admissions & skilled examiner of voluminous docs', detail: 'Notice to produce under BSA Sec. 64 (IEA 66).' }
    ] }
  ]),
  makeMap('emm-burden', 'Burden of Proof & Shifting Onus', 'BSA Secs. 104–114 | IEA Secs. 101–111', 'ev-burden-of-proof', 'eprac-burden', [
    'Legal Burden (BSA 104) never shifts; Evidential Onus (BSA 105) shifts.',
    'Criminal Exceptions (BSA 108) = preponderance; Special Knowledge (BSA 109) = after prima facie proof.'
  ], [
    { id: 'emm-bp-b1', title: 'Civil vs Criminal Standards', ref: 'BSA Secs. 104–114', short: 'Preponderance vs Beyond Reasonable Doubt.', items: [
      { id: 'emm-bp-1', title: 'Sharad Birdhichand Sarda (1984)', ref: '5 Panchsheel', short: 'Unbroken chain excluding every hypothesis except guilt', detail: 'Dahyabhai (1964): accused proves insanity on preponderance.' },
      { id: 'emm-bp-2', title: 'Special Knowledge (BSA 109) & Fiduciary (BSA 114)', ref: 'Shambu Nath Mehra', short: 'BSA 109 does not replace prosecution burden; BSA 114 reverses good-faith burden', detail: 'BSA 113: possession presumes ownership.' }
    ] }
  ]),
  makeMap('emm-presumptions', 'Presumptions (Fact, Law & Conclusive Proof)', 'BSA Secs. 2(1), 78–93, 115–120', 'ev-presumptions', 'eprac-presumptions', [
    'May Presume (fact) → Shall Presume (rebuttable law) → Conclusive Proof (irrebuttable law).',
    'BSA 116 Legitimacy (280d, non-access only); BSA 118 Dowry Death (7 yrs); BSA 120 Rape Consent.'
  ], [
    { id: 'emm-pr-b1', title: 'Three Tiers & Key Criminal/Civil Presumptions', ref: 'BSA Secs. 116–120', short: 'Legitimacy, Dowry Death, Suicide & Ancient Docs.', items: [
      { id: 'emm-pr-1', title: 'BSA 116 Legitimacy & DNA', ref: 'Goutam Kundu & Aparna Firodia', short: 'Strict non-access exception before DNA test', detail: 'BSA 117 Suicide (May); BSA 118 Dowry Death (Shall).' },
      { id: 'emm-pr-2', title: 'Document Presumptions', ref: 'BSA 78–93', short: '78–85 Shall Presume; 86–93 May Presume (30y paper / 5y digital)', detail: '30-year rule does NOT apply to Wills (M.B. Ramesh, 2013).' }
    ] }
  ]),
  makeMap('emm-estoppel', 'Estoppel (Conduct, Promissory & Tenant)', 'BSA Secs. 121–123 | IEA Secs. 115–117', 'ev-estoppel', 'eprac-estoppel', [
    'Representation of fact + reliance + detriment; NO estoppel against a statute or minor.',
    'BSA 122: Tenant cannot deny landlord’s title at commencement (can prove subsequent loss).'
  ], [
    { id: 'emm-es-b1', title: 'Kinds & Limits of Estoppel', ref: 'BSA Secs. 121–123', short: 'Conduct, Promissory & Landlord-Tenant.', items: [
      { id: 'emm-es-1', title: 'General & Promissory Estoppel', ref: 'Motilal Padampat (1979)', short: 'Binds Government without consideration; Sarat Chunder Dey (no fraud needed)', detail: 'Distinguished from Res Judicata & Waiver.' },
      { id: 'emm-es-2', title: 'Tenant/Licensee (BSA 122)', ref: 'Sri Ram Pasricha (1976)', short: 'Must surrender possession before denying landlord’s initial title', detail: 'BSA 123 covers Acceptor of Bill & Bailee.' }
    ] }
  ]),
  makeMap('emm-expert', 'Expert Opinion & Lay Opinion', 'BSA Secs. 39–45 | IEA Secs. 45–51', 'ev-expert-opinion', 'eprac-expert', [
    'BSA Sec. 39(1) adds "any other field"; Sec. 39(2) covers Examiner of Electronic Evidence (Sec. 79A IT Act).',
    'Advisory & corroborative only; credible ocular evidence prevails over conflicting medical opinion.'
  ], [
    { id: 'emm-ex-b1', title: 'Experts vs Non-Experts', ref: 'BSA Secs. 39–45', short: 'Scientific/Digital experts & lay acquaintance.', items: [
      { id: 'emm-ex-1', title: 'Medical, DNA, Handwriting & Digital', ref: 'Jai Lal & Murari Lal', short: 'Handwriting weak without corroboration; DNA/Fingerprint strong', detail: 'BNSS Sec. 329 (CrPC 293) exempts specified Govt experts from routine summoning.' },
      { id: 'emm-ex-2', title: 'Lay Opinion (BSA 41–44)', ref: 'IEA 47–50', short: 'Handwriting acquaintance, custom, relationship (except bigamy/divorce)', detail: 'BSA Sec. 72 allows Judge to compare signatures.' }
    ] }
  ]),
  makeMap('emm-witness-exam', 'Witness Competency & Examination Stages', 'BSA Secs. 124–126, 139–168', 'ev-examination-witnesses', 'eprac-witness', [
    'Competency is universal (voir dire for child; BSA 125 sign-language = oral evidence).',
    'Order: Chief → Cross → Re-examination (BSA 142–143); Judge’s power under BSA 168.'
  ], [
    { id: 'emm-we-b1', title: 'Competency, Order & Memory', ref: 'BSA Secs. 124, 142, 162, 168', short: 'Quality over quantity (BSA 139) + Refreshing Memory.', items: [
      { id: 'emm-we-1', title: 'Chief, Cross & Re-Examination', ref: 'BSA 142–143', short: 'Cross not limited to chief; new matter in re-exam triggers re-cross', detail: 'Vadivelu Thevar (1957): single wholly reliable witness suffices.' },
      { id: 'emm-we-2', title: 'Refreshing Memory (BSA 162–164)', ref: 'IEA 159–161', short: 'Adverse party must be shown writing used to refresh memory', detail: 'BSA Sec. 168 empowers Judge to ask any question to discover truth.' }
    ] }
  ]),
  makeMap('emm-cross-exam', 'Cross-Examination & Leading Questions', 'BSA Secs. 146–158 | IEA Secs. 141–155', 'ev-cross-examination', 'eprac-witness', [
    'BSA Sec. 146 consolidates IEA 141–143 (leading questions barred in chief, freely allowed in cross).',
    'BSA Sec. 148 contradiction procedure; Sec. 149 Proviso protects sexual assault victim.'
  ], [
    { id: 'emm-ce-b1', title: 'Leading Questions & Impeachment', ref: 'BSA Secs. 146–158', short: 'Testing veracity, contradiction & statutory dignity shields.', items: [
      { id: 'emm-ce-1', title: 'Leading Questions (BSA 146)', ref: 'Varkey Joseph (1993)', short: 'Allowed in chief only for introductory, undisputed, or proved facts', detail: 'Freely permitted in cross-examination.' },
      { id: 'emm-ce-2', title: 'Contradiction (148) & Victim Shield (149)', ref: 'Gurmit Singh (1996)', short: 'Confront witness with exact prior written passage; ban victim-shaming', detail: 'BSA 154–155 ban indecent/scandalous/insulting questions.' }
    ] }
  ]),
  makeMap('emm-hostile', 'Hostile Witness', 'BSA Sec. 157 | IEA Sec. 154', 'ev-hostile-witnesses', 'eprac-witness', [
    'Sat Paul (1976) & BSA Sec. 157(2): Testimony is NOT wiped out; corroborated reliable portions remain admissible.',
    'Falsus in uno, falsus in omnibus does NOT apply in India.'
  ], [
    { id: 'emm-hw-b1', title: 'Evidentiary Evaluation', ref: 'BSA Sec. 157(1)–(2)', short: 'Separating grain from chaff.', items: [
      { id: 'emm-hw-1', title: 'Sat Paul Rule', ref: '(1976) 1 SCC 727', short: 'Either party can rely on trustworthy corroborated parts', detail: 'Court grants leave to cross-examine own witness.' }
    ] }
  ]),
  makeMap('emm-accomplice', 'Accomplice Evidence', 'BSA Sec. 138 & Sec. 119 Illus. (b)', 'ev-accomplice', 'eprac-accomplice', [
    'Rule of Law (BSA 138) + Rule of Prudence (BSA 119 Illus. b) harmonised in Dagdu (1977).',
    'Sarwan Singh Double Test; one accomplice CANNOT corroborate another accomplice.'
  ], [
    { id: 'emm-ac-b1', title: 'Competency vs Corroboration', ref: 'Dagdu & Sarwan Singh', short: 'Independent material corroboration connecting accused.', items: [
      { id: 'emm-ac-1', title: 'Double Test & Non-Accomplices', ref: 'BNSS Secs. 343–344', short: 'Reliable witness + independent corroboration; rape victim ≠ accomplice', detail: 'Stronger than co-accused confession (BSA 24) because on oath.' }
    ] }
  ]),
  makeMap('emm-privilege', 'Privileged Communications', 'BSA Secs. 128–134 | IEA Secs. 122–129', 'ev-privileged-comm', 'eprac-privilege', [
    'Marital (128), State Affairs (129), Official (130), Informants (131), Advocate-Client (132).',
    'Advocate-Client privilege belongs ONLY to Client and excludes furtherance of illegal purpose.'
  ], [
    { id: 'emm-pv-b1', title: 'Five Privilege Categories', ref: 'BSA Secs. 128–134', short: 'Public policy exclusions overriding logical relevancy.', items: [
      { id: 'emm-pv-1', title: 'Marital (128) & State (129)', ref: 'M.C. Verghese & S.P. Gupta', short: 'Covers communications during marriage; Court balances State privilege', detail: 'Exception in marital suits/crimes between spouses.' },
      { id: 'emm-pv-2', title: 'Advocate-Client (132)', ref: 'IEA 126', short: 'Survives employment; client alone waives; illegal purpose excluded', detail: 'Extends to interpreters & clerks (BSA 132(2)).' }
    ] }
  ]),
  makeMap('emm-oral', 'Oral Evidence & Hearsay Rule', 'BSA Secs. 54–55 | IEA Secs. 59–60', 'ev-oral-evidence', 'eprac-oral', [
    'Oral evidence must ALWAYS be direct (BSA 55); Hearsay generally excluded (Kalyan Kumar Gogoi).',
    '7 Exceptions: Res Gestae, Admissions/Confessions, Dying Declaration, Former Deposition, Accounts, Public Entries, Treatises.'
  ], [
    { id: 'emm-or-b1', title: 'Direct Rule & Hearsay Exceptions', ref: 'BSA Secs. 54–55', short: 'Seen, heard, perceived, or held opinion.', items: [
      { id: 'emm-or-1', title: 'Why Hearsay Excluded', ref: 'Kalyan Kumar Gogoi (2011)', short: 'No oath, no cross-examination, depreciation in repetition', detail: 'Mute witness signs/writing deemed ORAL evidence (BSA 125).' }
    ] }
  ]),
  makeMap('emm-bsa-vs-iea', 'BSA 2023 vs Indian Evidence Act, 1872', 'BSA Secs. 2, 22–24, 39, 57, 58, 63, 170', 'ev-electronic-evidence', 'eprac-bsa-vs-iea', [
    '1 July 2024 commencement; Sec. 170(2) saves pending pre-1 July proceedings under IEA 1872.',
    'Top 6 Reforms: Sec. 2(1)(d) digital docs, Sec. 22 "coercion", Sec. 24 Expl. II absconder joint trial, Sec. 39 "any other field", Sec. 57 Expls. 4–7 primary digital evidence, Sec. 63 Hash Schedule Certificate.'
  ], [
    { id: 'emm-bi-b1', title: 'Major Statutory Upgrades in BSA 2023', ref: 'Act No. 47 of 2023', short: 'Digital parity, merged confessions & repealed colonial terms.', items: [
      { id: 'emm-bi-1', title: 'Digital & Documentary Upgrades', ref: 'BSA 2(1)(d), 57, 58, 63', short: '4 new Primary Digital Expls + 3 new Secondary clauses + Hash Schedule', detail: 'Modernises Indian trials for WhatsApp, CCTV & cloud logs.' },
      { id: 'emm-bi-2', title: 'Confessions, Experts & Savings', ref: 'BSA 22–24, 39, 52, 170', short: 'Coercion added; IEA 24–27 merged; Sec. 170 transitional rule', detail: 'Removes colonial UK/Crown terms in Sec. 52 Judicial Notice.' }
    ] }
  ]),
  makeMap('emm-elec-admiss', 'Electronic Evidence Admissibility Decision Flow', 'BSA Secs. 57 (Expls. 4–7), 61–63 & Schedule', 'ev-admissibility-electronic', 'eprac-electronic', [
    'Step 1: Is original device / BSA Sec. 57 Expls. 4–7 primary file produced? YES → No Sec. 63 certificate needed.',
    'Step 2: Secondary output (printout/CD/CDR)? → Mandatory BSA Sec. 63(4) Schedule Certificate (Part A Custodian + Part B Expert + Hash Value).'
  ], [
    { id: 'emm-ea-b1', title: 'Courtroom Gatekeeper Checklist', ref: 'Arjun Panditrao & BSA 63', short: 'Primary check → Certificate check → Hash & Chain of Custody → Weight.', items: [
      { id: 'emm-ea-1', title: 'Gate 1: Primary vs Secondary', ref: 'BSA 57 vs 63', short: 'Original phone/server file = Primary; Printout/pen drive copy = Secondary', detail: 'If custodian refuses certificate, Court summons under BSA 168 / BNSS 94.' },
      { id: 'emm-ea-2', title: 'Gate 2: Integrity & Forensic Weight', ref: 'BSA 39(2) & Schedule', short: 'SHA-256 hash value + Sec. 79A Examiner of Electronic Evidence', detail: 'Tomaso Bruno (2015): withholding CCTV attracts adverse inference.' }
    ] }
  ])
];
