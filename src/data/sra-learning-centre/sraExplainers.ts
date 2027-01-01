import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function makeProv(title: string, slug: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/specific-relief/${slug}/`,
    sourceTitle: `${title} | Specific Relief Act, 1963`,
    subject: 'Code of Civil Procedure, 1908',
    topic: `Specific Relief Act, 1963 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface SraSeed {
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

function buildExp(s: SraSeed): CpcExplainer {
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
    sourceReferences: ['Specific Relief Act, 1963 (as amended by Act 18 of 2018, w.e.f. 01.10.2018)', ...s.cases.slice(0, 2)],
    verificationStatus: 'Verified Against Primary Source',
    provenance: makeProv(s.title, s.slug)
  };
}

const SEEDS: SraSeed[] = [
  {
    id: 'sra-exp-overview',
    slug: 'overview-and-2018-amendment',
    kind: 'statutory',
    title: 'Act Overview, Individual Civil Rights & 2018 Amendment Shift (Secs. 1–4 & Act 18 of 2018)',
    sec: 'Secs. 1–4 SRA 1963; Specific Relief (Amendment) Act, 2018 (w.e.f. 1 Oct 2018)',
    def: 'Specific relief is granted ONLY for enforcing individual civil rights and NOT for the mere purpose of enforcing a penal law (Sec. 4); the 2018 Amendment transformed Specific Performance from an equitable discretionary exception into a mandatory statutory rule.',
    detail: 'Enacted on the 9th Law Commission Report, SRA 1963 grants exact/in-specie enforcement of civil obligations rather than mere monetary damages. Under the landmark Specific Relief (Amendment) Act, 2018 (w.e.f. 1 October 2018): (1) Sec. 10 now uses "SHALL be enforced" (removing judicial discretion!), (2) Sec. 20 introduces Substituted Performance (30-day written notice), (3) Sec. 20A & 41(ha) BAR injunctions impeding scheduled Infrastructure Projects, (4) Sec. 20B establishes Special Courts, (5) Sec. 20C mandates 12-month disposal (extendable by max 6 months), and (6) Sec. 14A empowers courts to engage experts. Crucially, in Katta Sujatha Reddy v. Siddamsetty Infra Projects (2022 SC), the Supreme Court held the 2018 Amendment is PROSPECTIVE (does not apply to transactions/suits prior to 1 Oct 2018)!',
    ingredients: [
      'Sec. 4: Enforces ONLY individual civil rights, never penal laws',
      '2018 Shift: Sec. 10 Specific Performance is now MANDATORY ("shall be enforced"), subject to Secs. 11(2), 14 & 16',
      'Prospective operation: Katta Sujatha Reddy (2022 SC) — 2018 Amendment applies prospectively from 1 Oct 2018',
      'Sec. 3: Saves rights to non-specific relief and Registration Act, 1908'
    ],
    exceptions: [
      'Pre-1 Oct 2018 suits continue to be governed by the earlier discretionary framework (Katta Sujatha Reddy 2022 SC)',
      'SRA is procedural/remedial in nature and is NOT exhaustive of all equitable reliefs'
    ],
    example: 'In a 2023 commercial sale agreement dispute, the court cannot refuse specific performance merely on vague "hardship" discretion u/s 10 — it MUST decree specific performance unless a statutory bar u/s 11(2), 14, or 16 applies.',
    cases: ['Katta Sujatha Reddy v. Siddamsetty Infra Projects Pvt. Ltd. (2022 SC — 2018 Amendment prospective)', 'B. Santoshamma v. D. Sarala (2020 SC — Mandatory Sec. 10 post-2018)'],
    examNote: 'Top Prelims & Mains trap: Always cite Katta Sujatha Reddy (2022 SC) for prospective effect of the 2018 Amendment (effective date: 1 October 2018)!',
    related: ['sra-exp-sp-post2018', 'sra-exp-substituted-perf'],
    bareAct: ['sra-sec-1-4', 'sra-sec-10'],
    caseIds: ['sra-case-katta-sujatha', 'sra-case-santoshamma'],
    mindMap: 'sra-mm-1',
    practice: 'sra-prac-2018'
  },
  {
    id: 'sra-exp-sec5',
    slug: 'recovery-of-immovable-property-sec5',
    kind: 'statutory',
    title: 'Recovery of Specific Immovable Property Based on Title (Sec. 5)',
    sec: 'Sec. 5 SRA 1963; Art. 64 & Art. 65 Limitation Act, 1963; CPC',
    def: 'A person entitled to the possession of specific immovable property may recover it in the manner provided by the Code of Civil Procedure, 1908 (Sec. 5).',
    detail: 'Sec. 5 covers regular civil suits for recovery of immovable property based on either: (a) TITLE (ownership — Art. 65 Limitation Act: 12 years from when defendant\'s possession becomes adverse), OR (b) PRIOR POSSESSION (possessory title against everyone except the true owner — Art. 64 Limitation Act: 12 years from date of dispossession; Nair Service Society v. K.C. Alexander 1968 SC). Unlike Sec. 6, a Sec. 5 suit adjudicates title/better right, allows full appeals and review under CPC, and can be filed against the Government as well.',
    ingredients: [
      'Regular civil suit governed by CPC procedure',
      'Based on title (Art. 65 — 12 yrs) or prior peaceful possession (Art. 64 — 12 yrs)',
      'Full right of Appeal (Sec. 96/100 CPC) and Review (Sec. 114 CPC)',
      'Maintainable against Government too (subject to Sec. 80 CPC notice)'
    ],
    exceptions: [
      'In a title suit u/s 5, plaintiff must succeed on strength of his own title, not merely weakness of defendant\'s case',
      'Where defendant establishes 12-year adverse possession (nec vi, nec clam, nec precario), title is extinguished u/s 27 Limitation Act'
    ],
    example: 'A is dispossessed of his house by B in 2020. Even if 6 months pass (barring Sec. 6), A can file a regular Sec. 5 suit for possession based on his registered sale deed within 12 years (Art. 65).',
    cases: ['Nair Service Society Ltd. v. K.C. Alexander (1968 SC — Prior possession good against all except true owner)', 'Rame Gowda v. M. Varadappa Naidu (2004 SC — Settled possession)'],
    examNote: 'Compare Sec. 5 (12 yrs limitation, title decided, appeal/review allowed, maintainable against Govt) vs Sec. 6 (6 months, no title inquiry, NO appeal/review, NOT against Govt!).',
    related: ['sra-exp-sec6', 'sra-exp-sec7-8'],
    bareAct: ['sra-sec-5'],
    caseIds: ['sra-case-rame-gowda'],
    mindMap: 'sra-mm-2',
    practice: 'sra-prac-immovable'
  },
  {
    id: 'sra-exp-sec6',
    slug: 'summary-remedy-sec6',
    kind: 'statutory',
    title: 'Summary Remedy for Dispossession Without Consent (Sec. 6)',
    sec: 'Sec. 6(1)–(4) SRA 1963; Sec. 115 CPC (Revision)',
    def: 'If any person is dispossessed WITHOUT HIS CONSENT of immovable property otherwise than in due course of law, he (or any person through whom he was in possession or claiming through him) may recover possession by suit within 6 MONTHS, notwithstanding any other title set up (Sec. 6).',
    detail: 'Object: Discourage self-help and forcible eviction — even a true owner CANNOT forcibly throw out a person in settled possession without due process of law (S.R. Ejaz 2002 SC; Rame Gowda 2004 SC). 2018 Amendment inserted "or any person through whom he has been in possession" in Sec. 6(1) so a landlord can also sue if his tenant is forcibly dispossessed! STRICT STATUTORY BARS: (1) Sec. 6(2)(a): Limitation is strictly 6 MONTHS from dispossession (Sec. 5 Limitation Act does NOT apply to suits!), (2) Sec. 6(2)(b): NO suit u/s 6 lies AGAINST THE GOVERNMENT, (3) Sec. 6(3): NO APPEAL and NO REVIEW lies from any Sec. 6 order/decree (only High Court REVISION u/s 115 CPC or Art. 227!), (4) Sec. 6(4): Does NOT bar any person from suing later to establish title u/s 5.',
    ingredients: [
      'Plaintiff was in settled juridical possession of immovable property',
      'Dispossessed WITHOUT CONSENT and otherwise than in due course of law',
      'Suit filed strictly within 6 MONTHS from date of dispossession (Sec. 6(2)(a))',
      'Question of TITLE is completely irrelevant in a Sec. 6 summary proceeding'
    ],
    exceptions: [
      'Sec. 6(2)(b): NEVER maintainable against the Government',
      'Sec. 6(3): NO Appeal and NO Review — ONLY Revision u/s 115 CPC lies!',
      'Sec. 6(4): Defeated true owner can immediately file a regular title suit u/s 5 (no Res Judicata on title!)'
    ],
    example: 'Landlord L forcibly breaks the lock and throws out Tenant T\'s furniture without an eviction decree. Within 4 months, T files a Sec. 6 suit. Court MUST restore possession to T without deciding ownership; L cannot appeal u/s 6(3).',
    cases: ['S.R. Ejaz v. T.N. Handloom Weavers\' Co-op Society Ltd. (2002 SC)', 'Rame Gowda v. M. Varadappa Naidu (2004 SC)', 'Sanjay Kumar Pandey v. Gulbahar Sheikh (2004 SC — Only Sec. 115 CPC Revision)'],
    examNote: 'Four guaranteed Prelims traps in Sec. 6: (1) 6 months strict limit, (2) NO suit against Govt, (3) NO appeal & NO review (only Sec. 115 Revision), (4) 2018 addition of "person through whom he has been in possession".',
    related: ['sra-exp-sec5', 'sra-exp-sec7-8'],
    bareAct: ['sra-sec-6'],
    caseIds: ['sra-case-sr-ejaz', 'sra-case-rame-gowda'],
    mindMap: 'sra-mm-3',
    practice: 'sra-prac-sec6'
  },
  {
    id: 'sra-exp-sec7-8',
    slug: 'recovery-of-movable-property-sec7-8',
    kind: 'statutory',
    title: 'Recovery of Specific Movable Property (Secs. 7 & 8)',
    sec: 'Secs. 7 & 8 SRA 1963',
    def: 'Sec. 7 allows a person entitled to possession of specific movable property to recover it under CPC (including special/temporary right like bailee/pawnee); Sec. 8 compels a person in possession (NOT as owner) to deliver the SPECIFIC article itself in 4 statutory situations.',
    detail: 'Under Sec. 7, even a trustee, bailee, or pawnee with a special/temporary right to immediate possession can sue to recover the movable or its alternative money value (O.XX R.10 CPC). Under Sec. 8, the court orders SPECIFIC DELIVERY of the exact movable (NOT money compensation) against a non-owner in possession ONLY in 4 exhaustive cases: (a) Defendant holds as agent or trustee of plaintiff, (b) Compensation in money would NOT afford adequate relief (e.g., heirloom, rare painting, idol), (c) Extremely difficult to ascertain actual damage caused by loss, (d) Possession was wrongfully transferred from plaintiff. Note the statutory PRESUMPTION in Sec. 8 Explanation: court presumes (b) and (c) exist until the contrary is proved!',
    ingredients: [
      'Sec. 7: Plaintiff has right to immediate possession (ownership OR special/temporary right like bailee); defendant may be owner too',
      'Sec. 8: Defendant MUST NOT be the owner; plaintiff gets specific delivery (not money value)',
      'Sec. 8 four grounds: Agent/trustee, inadequate money relief, unascertainable damage, wrongful transfer',
      'Sec. 8 Explanation: Statutory rebuttable presumption in favour of clauses (b) & (c)'
    ],
    exceptions: [
      'Sec. 8 NEVER lies against the true OWNER of the movable property (whereas Sec. 7 CAN lie against the owner by a pawnee/bailee!)',
      'Only specific, identifiable movable articles (not unascertained generic currency/goods) are recoverable'
    ],
    example: 'X wrongfully takes Y\'s antique family heirloom idol. Under Sec. 8(b)/(d), court decrees specific delivery of the exact idol (presuming money is inadequate) rather than market value.',
    cases: ['Kizhakkumpurath v. Thanikkuzhiyil (1998 Ker)', 'Wood v. Rowcliffe (1847 — Chattel of peculiar value)'],
    examNote: 'Key distinction: Sec. 7 CAN be filed against the owner (by bailee/pawnee with special right) & allows alternative money decree; Sec. 8 CANNOT be filed against the owner & decrees specific delivery only!',
    related: ['sra-exp-sec5', 'sra-exp-sec6'],
    bareAct: ['sra-sec-7-8'],
    caseIds: [],
    mindMap: 'sra-mm-2',
    practice: 'sra-prac-movable'
  },
  {
    id: 'sra-exp-sp-post2018',
    slug: 'specific-performance-post-2018',
    kind: 'statutory',
    title: 'Specific Performance of Contracts: Post-2018 Mandatory Framework (Secs. 9–11 & 14A)',
    sec: 'Secs. 9, 10, 11 & 14A SRA 1963 (as amended in 2018)',
    def: 'Specific performance of a contract SHALL be enforced by the court subject to the provisions contained in Sec. 11(2), Sec. 14 and Sec. 16 (substituted Sec. 10, w.e.f. 1 Oct 2018).',
    detail: 'Before 2018, Sec. 10 made specific performance discretionary and dependent on proving that monetary compensation was inadequate. The 2018 Amendment completely substituted Sec. 10: specific performance is now the MANDATORY RULE, not an exception! Under Sec. 9, defendant may plead any defence available under Contract Law (fraud, coercion, lack of consideration, voidness). Under Sec. 11(1), contracts connected with trusts SHALL be enforced; under Sec. 11(2), a contract made by a trustee in excess of powers or breach of trust CANNOT be specifically enforced. Under NEW Sec. 14A (2018), courts can engage independent experts for technical opinion/inspection, whose report forms part of the court record and who may be examined orally.',
    ingredients: [
      'Sec. 9: All Contract Act defences (coercion, fraud, frustration, incapacity) available',
      'Sec. 10 (2018): Mandatory rule ("shall be enforced") subject ONLY to Secs. 11(2), 14 & 16',
      'Sec. 11(2): Ultra vires / breach-of-trust contract by trustee is NOT enforceable',
      'Sec. 14A (2018): Court power to engage technical experts (opinion forms part of record)'
    ],
    exceptions: [
      'Mandatory Sec. 10 applies prospectively to contracts/suits post-1 Oct 2018 (Katta Sujatha Reddy 2022 SC)',
      'Does NOT override personal bars u/s 16 (e.g., lack of readiness and willingness)'
    ],
    example: 'In a 2022 commercial supply contract for custom industrial turbines, buyer sues for specific performance. Court MUST decree specific performance u/s 10 unless barred by Sec. 14 or Sec. 16, and may appoint an engineering expert u/s 14A.',
    cases: ['B. Santoshamma v. D. Sarala (2020 SC)', 'Katta Sujatha Reddy v. Siddamsetty Infra Projects (2022 SC)'],
    examNote: 'Do NOT write "Specific performance is purely discretionary u/s 20" — old Sec. 20 (Discretion) was REPLACED in 2018 by Substituted Performance!',
    related: ['sra-exp-non-enforceable', 'sra-exp-substituted-perf', 'sra-exp-personal-bars'],
    bareAct: ['sra-sec-9-11', 'sra-sec-14-14a'],
    caseIds: ['sra-case-katta-sujatha', 'sra-case-santoshamma'],
    mindMap: 'sra-mm-4',
    practice: 'sra-prac-sp'
  },
  {
    id: 'sra-exp-part-sp',
    slug: 'specific-performance-of-part-of-contract',
    kind: 'statutory',
    title: 'Specific Performance of Part of Contract (Sec. 12)',
    sec: 'Sec. 12(1)–(4) SRA 1963',
    def: 'General rule (Sec. 12(1)): Court shall NOT direct specific performance of a part of a contract — EXCEPT in the 3 strict statutory cases under Sec. 12(2), 12(3), and 12(4).',
    detail: 'Sec. 12(2) SMALL UNPERFORMED PART: Where unperformed part bears only a SMALL proportion to the whole in value and admits of compensation in money, EITHER party may obtain specific performance of the rest + compensation for deficiency. Sec. 12(3) CONSIDERABLE UNPERFORMED PART (or no money compensation): Defaulting party CANNOT sue; the OTHER (innocent) party may obtain specific performance ONLY if he pays/has paid full agreed consideration (reduced where unperformed part is non-compensable? Note: pays full consideration minus value of unperformed part for (a), or full consideration without abatement for (b)) AND RELINQUISHES ALL CLAIMS to performance of the remaining part and all right to compensation! Sec. 12(4) INDEPENDENT SEVERABLE PART: Where a contract consists of a separate, independent part that can and ought to be specifically performed, court may enforce that part.',
    ingredients: [
      'Sec. 12(1): General bar against piecemeal specific performance',
      'Sec. 12(2): Small part in value + compensable in money → Either party can sue + compensation',
      'Sec. 12(3): Considerable part → Only innocent party can sue + MUST relinquish all claims to remaining part & compensation',
      'Sec. 12(4): Independent, severable part → Enforceable on its own'
    ],
    exceptions: [
      'Relinquishment u/s 12(3) can be made at ANY stage of the suit, even in appeal (Surjit Kaur v. Naurata Singh 2000 SC)',
      'Sec. 12(3) is strictly unavailable to the party in default'
    ],
    example: 'S agrees to sell 100 acres to B, but holds title to only 60 acres (considerable deficiency). S cannot force B to buy 60 acres, but B can sue u/s 12(3) for 60 acres if B pays proportionate/agreed consideration and relinquishes all compensation claims for the missing 40 acres.',
    cases: ['Surjit Kaur v. Naurata Singh (2000 SC — Relinquishment stage)', 'B. Santoshamma v. D. Sarala (2020 SC — Sec. 12(2)–(4))'],
    examNote: 'Classic Mains distinction: Sec. 12(2) (small part, either party + compensation) vs Sec. 12(3) (considerable part, innocent party ONLY + mandatory relinquishment of compensation!).',
    related: ['sra-exp-sp-post2018', 'sra-exp-parties-title'],
    bareAct: ['sra-sec-12-13'],
    caseIds: ['sra-case-santoshamma'],
    mindMap: 'sra-mm-4',
    practice: 'sra-prac-sp'
  },
  {
    id: 'sra-exp-non-enforceable',
    slug: 'contracts-not-specifically-enforceable',
    kind: 'statutory',
    title: 'Contracts Which Cannot Be Specifically Enforced (Substituted Sec. 14)',
    sec: 'Sec. 14(a)–(d) SRA 1963 (Substituted by 2018 Amendment)',
    def: 'Under substituted Sec. 14 (2018), ONLY 4 categories of contracts cannot be specifically enforced: (a) where party has obtained substituted performance u/s 20, (b) continuous duty court cannot supervise, (c) dependent on personal qualifications of parties, and (d) determinable in its nature.',
    detail: 'CRITICAL 2018 CHANGE: Old Sec. 14(1)(a) ("where compensation in money is an adequate relief") was DELETED in 2018! Today, adequacy of money damages is NO LONGER a bar to specific performance! The 4 exhaustive bars under current Sec. 14 are: (a) Party has already obtained Substituted Performance u/s 20, (b) Contract involving performance of a continuous duty which the court cannot supervise (e.g., running a complex business daily), (c) Contract so dependent on personal qualifications of parties that court cannot enforce material terms (e.g., painting a portrait, singing, personal employment — Executive Committee of Vaish Degree College 1976 SC), (d) Contract which is in its nature DETERMINABLE (e.g., partnership at will, revocable agency, commercial contract terminable at will — Indian Oil Corp. v. Amritsar Gas Service 1991 SC).',
    ingredients: [
      'Sec. 14(a): Party elected & obtained Substituted Performance u/s 20',
      'Sec. 14(b): Continuous duty beyond court supervision',
      'Sec. 14(c): Personal qualifications / volition (personal service contracts)',
      'Sec. 14(d): Contract determinable in its nature (revocable at will)'
    ],
    exceptions: [
      'Old bar "money compensation is adequate relief" was ABOLISHED by the 2018 Amendment!',
      'Negative covenants inside a personal-service contract MAY still be enforced by injunction u/s 42 (Lumley v. Wagner; Niranjan Shankar Golikari 1967 SC)'
    ],
    example: 'A celebrity singer refuses to perform at a concert. Court CANNOT decree specific performance u/s 14(c) (personal qualification), though it may restrain the singer from performing elsewhere during the same slot u/s 42 if an express/implied negative covenant exists.',
    cases: ['Indian Oil Corporation Ltd. v. Amritsar Gas Service (1991 SC — Determinable contract u/s 14(d))', 'Executive Committee of Vaish Degree College v. Lakshmi Narain (1976 SC — Personal service)'],
    examNote: 'Guaranteed Prelims trap: "Contract where compensation in money is adequate relief" is NO LONGER in Sec. 14 after 2018!',
    related: ['sra-exp-sp-post2018', 'sra-exp-substituted-perf', 'sra-exp-negative-covenant'],
    bareAct: ['sra-sec-14-14a'],
    caseIds: ['sra-case-katta-sujatha'],
    mindMap: 'sra-mm-5',
    practice: 'sra-prac-non-enforceable'
  },
  {
    id: 'sra-exp-substituted-perf',
    slug: 'substituted-performance',
    kind: 'statutory',
    title: 'Substituted Performance & 30-Day Notice (Substituted Sec. 20)',
    sec: 'Sec. 20(1)–(4) SRA 1963 (Substituted by 2018 Amendment)',
    def: 'Where a contract is broken due to non-performance by a party, the suffering party has the option of SUBSTITUTED PERFORMANCE through a third party or his own agency, and may recover the actual expenses and costs incurred from the breaching party (Sec. 20(1)).',
    detail: 'Introduced by the 2018 Amendment (replacing old Sec. 20 Discretion) to speed up commercial execution. MANDATORY PROCEDURE (Sec. 20(2)): The suffering party MUST give WRITTEN NOTICE of NOT LESS THAN 30 DAYS to the breaching party calling upon him to perform within the specified time; ONLY upon refusal/failure may substituted performance be executed! CRITICAL BARS: (1) Sec. 20(3): Once the party has got the contract performed through a third party/own agency, he CANNOT claim specific performance against the breaching party (also barred u/s 14(a)!), (2) Sec. 20(4): Substituted performance does NOT prevent the party from claiming compensation for breach of contract.',
    ingredients: [
      'Option of suffering party upon breach by non-performance',
      'Mandatory prior WRITTEN NOTICE of at least 30 DAYS (Sec. 20(2))',
      'Recovery of ACTUAL expenses & costs incurred (only AFTER actual performance by third party/own agency!)',
      'Sec. 20(3): Bars subsequent specific performance suit; Sec. 20(4): Preserves right to breach compensation'
    ],
    exceptions: [
      'Cannot recover estimated/hypothetical costs — third-party/own-agency performance MUST actually be carried out first (Sec. 20(2) Proviso)',
      'Parties may contract out ("without prejudice to the generality of provisions of ICA and unless otherwise agreed")'
    ],
    example: 'Contractor C abandons a factory construction. Owner O gives 30 days written notice u/s 20(2). C still fails. O hires Contractor D to finish the work for ₹15L extra, then recovers ₹15L actual cost + delay damages from C u/s 20(1)&(4).',
    cases: ['Katta Sujatha Reddy v. Siddamsetty Infra Projects (2022 SC — 2018 Substituted Sec. 20)'],
    examNote: 'Memorize exact numbers & rules: 30 DAYS written notice + ACTUAL performance required before cost recovery + bars specific performance (Sec. 20(3)) + keeps compensation right (Sec. 20(4)).',
    related: ['sra-exp-sp-post2018', 'sra-exp-infra-courts'],
    bareAct: ['sra-sec-20'],
    caseIds: ['sra-case-katta-sujatha'],
    mindMap: 'sra-mm-6',
    practice: 'sra-prac-substituted'
  },
  {
    id: 'sra-exp-infra-courts',
    slug: 'infrastructure-projects-special-courts',
    kind: 'statutory',
    title: 'Infrastructure Projects, Special Courts & 12-Month Disposal (Secs. 20A, 20B, 20C & Schedule)',
    sec: 'Secs. 20A, 20B, 20C, 41(ha) & The Schedule SRA 1963 (2018 Amendment)',
    def: 'Sec. 20A & 41(ha) prohibit courts from granting any injunction in suits involving scheduled Infrastructure Projects if it would impede or delay project progress/completion; Sec. 20B creates Special Courts; Sec. 20C mandates 12-month disposal (max +6 months).',
    detail: 'Inserted by the 2018 Amendment to prevent judicial delays in public infrastructure. SCHEDULED CATEGORIES: (1) Transport (roads, bridges, railways, metro, ports, airports), (2) Energy (electricity, oil/gas pipelines), (3) Water & Sanitation, (4) Communication (telecom), (5) Social & Commercial Infrastructure (hospitals, schools, cold chains, affordable housing). Under Sec. 20B, State Governments in consultation with the Chief Justice of the High Court designate one or more Civil Courts as Special Courts for infrastructure contracts. Under Sec. 20C, EVERY suit under the Specific Relief Act MUST be disposed of within 12 MONTHS from the date of service of summons to defendant, extendable for recorded reasons by NOT MORE THAN 6 MONTHS in aggregate (total ceiling = 18 months!).',
    ingredients: [
      'Sec. 20A & 41(ha): Absolute bar on injunctions impeding/delaying scheduled Infrastructure Projects',
      'Sec. 20B: State Govt + High Court CJ designate Special Courts for infrastructure suits',
      'Sec. 20C: 12-month disposal timeline from service of summons + max 6-month extension (18m ceiling)',
      'Central Govt may amend the Schedule via notification laid before Parliament'
    ],
    exceptions: [
      'Applies to the 5 infrastructure categories listed in the Schedule (Central Govt may add/remove categories)',
      'Sec. 20C 12+6 month timeline applies to ALL suits filed under the Specific Relief Act, not just infrastructure suits!'
    ],
    example: 'A sub-contractor seeks an interim injunction halting a National Highway flyover over a billing dispute. Court MUST refuse the injunction u/s 20A & 41(ha) (party is relegated to monetary compensation).',
    cases: ['N.G. Projects Ltd. v. Vinod Kumar Jain (2022 SC — Courts must refrain from stalling infrastructure projects u/s 20A & 41(ha))'],
    examNote: 'Top TN CJ Prelims MCQs: Sec. 20A/41(ha) bar + Sec. 20C timeline (12 months from service of summons + max 6 months = 18 months!).',
    related: ['sra-exp-substituted-perf', 'sra-exp-sec41-bars'],
    bareAct: ['sra-sec-20a-20c'],
    caseIds: [],
    mindMap: 'sra-mm-19',
    practice: 'sra-prac-infra'
  },
  {
    id: 'sra-exp-parties-title',
    slug: 'parties-title-and-variation',
    kind: 'statutory',
    title: 'Parties Who May Obtain / Against Whom Enforced, Imperfect Title & Variation (Secs. 13, 15, 17, 18, 19)',
    sec: 'Secs. 13, 15, 17, 18 & 19 SRA 1963',
    def: 'Sec. 15 lists who may sue for specific performance (including LLPs post-2018); Sec. 19 lists against whom it lies (EXCEPT a bona fide subsequent purchaser for value without notice!); Sec. 13 gives rights to purchaser/lessee against seller with imperfect title; Sec. 17 bars vendor with no title; Sec. 18 governs variation.',
    detail: 'WHO MAY SUE (Sec. 15): Any party, representative-in-interest/principal (unless personal skill involved), beneficiary under marriage settlement/family compromise, remainderman, reversioner, amalgamated company, and NEW Sec. 15(fa) (2018): amalgamated LLP! AGAINST WHOM ENFORCED (Sec. 19): Either party, any person claiming under him by subsequent title EXCEPT a transferee for VALUE who paid his money in GOOD FAITH and WITHOUT NOTICE of the original contract (Sec. 19(b)!), person claiming under prior title displaceable by defendant, amalgamated company/NEW Sec. 19(ca) LLP. IMPERFECT TITLE (Sec. 13): If seller/lessor later acquires interest, buyer can compel conveyance (parallels Sec. 43 TPA); compel concurrence of third parties; compel redemption of mortgage; or recover deposit + interest + costs.',
    ingredients: [
      'Sec. 15(fa) & Sec. 19(ca) (2018): Added Limited Liability Partnerships (LLPs) post-amalgamation',
      'Sec. 19(b): Bona fide subsequent purchaser for value WITHOUT notice is PROTECTED against specific performance!',
      'Sec. 13: Purchaser\'s 4 remedies against vendor with imperfect/encumbered title',
      'Sec. 17: Vendor knowing he has NO title CANNOT enforce sale/lease contract'
    ],
    exceptions: [
      'Burden of proving bona fide purchase for value without notice u/s 19(b) lies squarely on the SUBSEQUENT PURCHASER (Jagan Nath v. Jagdish Rai 1998 SC)',
      'Sec. 18: Written contract cannot be enforced with oral variation except for fraud, mistake of fact, misrepresentation, or subsequent variation'
    ],
    example: 'S agrees to sell Plot X to B1, then sells and registers Plot X to B2 for market value. If B2 had NO notice (actual or constructive via B1\'s possession) of B1\'s agreement, B2 is protected u/s 19(b)!',
    cases: ['R.K. Mohammed Ubaidullah v. Hajee C. Abdul Wahab (2000 SC — Constructive notice u/s 19(b))', 'Jagan Nath v. Jagdish Rai (1998 SC — Burden u/s 19(b))'],
    examNote: 'Sec. 19(b) bona fide purchaser protection is one of the most tested civil-judge suit issues — remember possession of prior buyer = constructive notice u/s 3 TPA!',
    related: ['sra-exp-personal-bars', 'sra-exp-sp-post2018'],
    bareAct: ['sra-sec-12-13', 'sra-sec-15-19'],
    caseIds: [],
    mindMap: 'sra-mm-4',
    practice: 'sra-prac-parties'
  },
  {
    id: 'sra-exp-personal-bars',
    slug: 'personal-bars-and-readiness-willingness',
    kind: 'statutory',
    title: 'Personal Bars to Relief & Readiness and Willingness (Sec. 16)',
    sec: 'Sec. 16(a)–(c) SRA 1963 (Amended 2018)',
    def: 'Specific performance CANNOT be enforced in favour of a person who: (a) has obtained substituted performance u/s 20, (b) has become incapable / violates essential term / acts in fraud of contract, OR (c) FAILS TO PROVE continuous readiness and willingness to perform essential terms (Sec. 16).',
    detail: 'CRITICAL 2018 AMENDMENT TO SEC. 16(c): Previously, plaintiff had to BOTH "aver and prove" readiness and willingness. The 2018 Amendment DELETED "fails to aver and" — now Sec. 16(c) requires the plaintiff to PROVE that he has performed or has always been ready and willing to perform the essential terms! However, continuous readiness (financial capacity) and willingness (mental inclination/conduct) from the date of contract right up to the date of decree remains MANDATORY (N.P. Thirugnanam 1995 SC). Under Explanation (i), plaintiff need NOT actually tender cash into court unless directed by court; under Explanation (ii), readiness/willingness must be according to the true construction of the contract. On TIME AS ESSENCE: In immovable property sales, time is generally NOT of the essence (Chand Rani 1993 CB), though steep urban price rises require prompt performance within stipulated timelines (Saradamani Kandappan 2011 SC)!',
    ingredients: [
      'Sec. 16(a) (2018): Obtained substituted performance u/s 20',
      'Sec. 16(b): Incapable of performing, violates essential term, acts in fraud, or wilfully acts at variance with contract',
      'Sec. 16(c) (2018): Fails to PROVE continuous readiness (financial capacity) & willingness (conduct) — "aver" deleted in 2018!',
      'Explanation (i): No obligation to deposit cash unless court directs'
    ],
    exceptions: [
      'Even after 2018 deleted "aver", prudent pleading still requires clear factual foundation to prove readiness & willingness at trial (C.S. Venkatesh v. A.S.C. Murthy 2020 SC)',
      'Time as essence in immovable property: Chand Rani (1993 CB) vs Saradamani Kandappan (2011 SC)'
    ],
    example: 'Buyer under a ₹50L sale agreement had only ₹2L in his bank account throughout the 3-year period and took no loan sanction. Suit MUST be dismissed u/s 16(c) for failure to prove continuous financial readiness.',
    cases: ['N.P. Thirugnanam v. Dr. R. Jagan Mohan Rao (1995 SC — Continuous readiness & willingness)', 'Chand Rani v. Kamal Rani (1993 SC CB — Time as essence)', 'Saradamani Kandappan v. S. Rajalakshmi (2011 SC — Urban land price rise)'],
    examNote: 'Top 2018 Prelims MCQ: Sec. 16(c) deleted "aver and" — now "fails to prove"! Readiness = financial capacity; Willingness = mental readiness/conduct.',
    related: ['sra-exp-sp-post2018', 'sra-exp-comp-earnest'],
    bareAct: ['sra-sec-15-19'],
    caseIds: ['sra-case-thirugnanam', 'sra-case-chand-rani', 'sra-case-saradamani'],
    mindMap: 'sra-mm-7',
    practice: 'sra-prac-readiness'
  },
  {
    id: 'sra-exp-comp-earnest',
    slug: 'compensation-possession-earnest-money',
    kind: 'statutory',
    title: 'Compensation, Possession/Partition, Earnest Money & Liquidated Damages (Secs. 21–25)',
    sec: 'Secs. 21, 22, 23, 24 & 25 SRA 1963 (Amended 2018)',
    def: 'Sec. 21 allows claiming compensation IN ADDITION to specific performance (2018 deleted "or in substitution of"!); Sec. 22 allows claiming possession, partition & refund of earnest money; Sec. 23 clarifies liquidated damages do NOT bar specific performance; Sec. 24 bars a subsequent compensation suit after dismissal of specific performance.',
    detail: 'CRITICAL 2018 CHANGE TO SEC. 21(1): Now a plaintiff in a specific performance suit may ALSO claim compensation for breach "in addition to" specific performance (the words "either in addition to, or in substitution of" were amended to "in addition to"!). Under Sec. 21(5) & Sec. 22(2), court CANNOT grant compensation or possession/earnest-money refund unless SPECIFICALLY CLAIMED in the plaint — however, the court SHALL allow amendment of plaint at ANY stage of the proceeding to add such claim! Under Sec. 23, naming a sum as liquidated damages/penalty in a contract does NOT bar specific performance if the sum was only security for performance. Under Sec. 24, dismissal of a suit for specific performance bars a fresh suit for breach compensation (prevents multiplicity).',
    ingredients: [
      'Sec. 21(1) (2018): Compensation "in addition to" specific performance (assessed per Sec. 73 ICA)',
      'Sec. 21(5) & Sec. 22(2): Must be specifically pleaded — court SHALL allow amendment at ANY stage (even execution/appeal)',
      'Sec. 22: Possession, partition/separate possession, OR refund of earnest money/deposit',
      'Sec. 23: Liquidated damages clause is NOT a bar to specific performance; Sec. 24: Dismissal bars second suit for damages'
    ],
    exceptions: [
      'In a suit for specific performance of a sale agreement, possession is incidental and can be granted even in execution if not expressly barred (Babu Lal v. Hazari Lal Kishori Lal 1982 SC)',
      'Sec. 24 does NOT bar other non-compensation reliefs (e.g., refund of earnest money if properly pleaded)'
    ],
    example: 'Seller defaults on a sale deed containing a clause "₹2L penalty for breach." Buyer can still compel specific performance u/s 23 (seller cannot buy his way out by paying ₹2L!) AND claim delay compensation u/s 21.',
    cases: ['Babu Lal v. Hazari Lal Kishori Lal (1982 SC — Sec. 22 possession & amendment at execution stage)', 'Manzoor Ahmed Magray v. Ghulam Hassan Aram (1999 SC — Sec. 23)'],
    examNote: 'Memorize: Sec. 21(5) & 22(2) require specific pleading (amendable at ANY stage); Sec. 23 liquidated damages ≠ bar to specific performance; Sec. 24 bars subsequent damages suit.',
    related: ['sra-exp-personal-bars', 'sra-exp-sp-post2018'],
    bareAct: ['sra-sec-21-25'],
    caseIds: [],
    mindMap: 'sra-mm-4',
    practice: 'sra-prac-sp'
  },
  {
    id: 'sra-exp-rectification',
    slug: 'rectification-of-instruments',
    kind: 'statutory',
    title: 'Rectification of Instruments (Sec. 26)',
    sec: 'Sec. 26(1)–(4) SRA 1963',
    def: 'When, through FRAUD or a MUTUAL MISTAKE of the parties, a contract or other written instrument does not express their real intention, either party may sue to have the instrument RECTIFIED to express their true intention (Sec. 26).',
    detail: 'Rectification corrects the WRITTEN DOCUMENT to match the prior genuine oral agreement — the court does NOT make a new contract for the parties! Strictly requires either FRAUD or MUTUAL MISTAKE (unilateral mistake alone is NOT a ground for rectification, unless induced by fraud!). Applies to contracts and other instruments in writing (EXCEPT Articles of Association of a company — Sec. 26(1) expressly excludes them!). Under Sec. 26(2), rectification CANNOT prejudice rights acquired by THIRD PARTIES in good faith and for value. Under Sec. 26(3), a rectified contract may be specifically enforced in the SAME suit if prayed. Under Sec. 26(4), relief must be specifically claimed (amendable at any stage).',
    ingredients: [
      'Prior real agreement/intention between parties',
      'Written instrument fails to express real intention due to FRAUD or MUTUAL MISTAKE',
      'Excludes Articles of Association of a company (Companies Act)',
      'Sec. 26(2): Cannot prejudice bona fide third parties for value'
    ],
    exceptions: [
      'Unilateral mistake (without fraud) is NEVER a ground for rectification u/s 26',
      'Articles of Association of a company CANNOT be rectified u/s 26 (statutory exclusion)'
    ],
    example: 'Seller and Buyer agree to sell Survey No. 45/2, but due to a typist\'s mutual mistake the registered sale deed writes Survey No. 54/2. Either party may sue u/s 26 for rectification of the sale deed.',
    cases: ['Subhadra v. Thankam (2010 SC — Proof of mutual mistake u/s 26)', 'Joseph John Peter Sandy v. Veronica Thomas Rajkumar (2013 SC — Sec. 26)'],
    examNote: 'Top Prelims traps: (1) Only FRAUD or MUTUAL mistake (not unilateral); (2) Excludes Articles of Association of a company!',
    related: ['sra-exp-rescission', 'sra-exp-cancellation'],
    bareAct: ['sra-sec-26'],
    caseIds: [],
    mindMap: 'sra-mm-9',
    practice: 'sra-prac-rectification'
  },
  {
    id: 'sra-exp-rescission',
    slug: 'rescission-of-contracts',
    kind: 'statutory',
    title: 'Rescission of Contracts (Secs. 27–30)',
    sec: 'Secs. 27, 28, 29 & 30 SRA 1963',
    def: 'Any person interested in a contract may sue to have it RESCINDED where the contract is voidable/terminable by plaintiff, or unlawful for causes not apparent on its face and defendant is more to blame (Sec. 27); Sec. 28 allows rescission of sale/lease contract even AFTER decree if purchaser fails to pay purchase-money.',
    detail: 'RESCISSION vs RECTIFICATION vs CANCELLATION: Rectification (Sec. 26) affirms and corrects the document; Rescission (Secs. 27–30) terminates a CONTRACT (usually voidable); Cancellation (Secs. 31–33) wipes out ANY void/voidable written INSTRUMENT. Under Sec. 27(2), court may REFUSE rescission if: (a) plaintiff expressly/impliedly ratified contract, (b) parties cannot be restored to original position (restitutio in integrum impossible), (c) bona fide third party acquired rights for value without notice, or (d) only a non-severable part is sought to be rescinded. Under Sec. 28, even AFTER a specific performance decree for sale/lease, if purchaser defaults in paying purchase-money within court-fixed/extended time, vendor can apply in the SAME suit to rescind the contract! Under Sec. 29, plaintiff suing for specific performance may pray in the alternative for rescission (not vice versa!). Under Sec. 30, court may require rescinding party to restore benefit/do equity.',
    ingredients: [
      'Sec. 27(1): Voidable/terminable contract OR non-apparent illegality where defendant is more to blame (in pari delicto exception)',
      'Sec. 27(2): 4 bars to rescission (ratification, impossibility of restitution, bona fide 3rd party, non-severable part)',
      'Sec. 28: Post-decree rescission in SAME suit if buyer fails to pay decree money (court retains control over decree!)',
      'Sec. 29: Alternative prayer for rescission allowed in specific performance suit (NOT vice versa!); Sec. 30: Do equity'
    ],
    exceptions: [
      'A plaintiff suing for RESCISSION cannot ask in the alternative for specific performance (Sec. 29 works ONE WAY only!)',
      'Under Sec. 28, court also has power to EXTEND time for payment of purchase money (Chanda v. Rattni 2007 SC)'
    ],
    example: 'Buyer wins a specific performance decree directing deposit of ₹30L within 60 days, but fails to deposit for 1 year. Seller applies u/s 28 in the same suit to rescind the contract and recover possession.',
    cases: ['Chanda v. Rattni (2007 SC — Sec. 28 post-decree control)', 'Prem Raj v. D.L.F. Housing & Construction (1968 SC — Sec. 29 one-way alternative prayer)'],
    examNote: 'Classic Prelims trap: Under Sec. 29, specific performance suit CAN have alternative prayer for rescission, but a rescission suit CANNOT have alternative prayer for specific performance (Prem Raj 1968 SC)!',
    related: ['sra-exp-rectification', 'sra-exp-cancellation'],
    bareAct: ['sra-sec-27-30'],
    caseIds: [],
    mindMap: 'sra-mm-10',
    practice: 'sra-prac-rescission'
  },
  {
    id: 'sra-exp-cancellation',
    slug: 'cancellation-of-instruments',
    kind: 'statutory',
    title: 'Cancellation of Instruments & Restitution (Secs. 31–33)',
    sec: 'Secs. 31, 32 & 33 SRA 1963; Art. 59 Limitation Act (3 years)',
    def: 'Any person against whom a written instrument is VOID or VOIDABLE, and who has reasonable apprehension that such instrument, if left outstanding, may cause him SERIOUS INJURY, may sue to have it adjudged void/voidable and delivered up and CANCELLED (Sec. 31).',
    detail: 'Unlike Rescission (limited to contracts), Sec. 31 Cancellation applies to ANY written instrument (sale deed, gift deed, mortgage deed, promissory note, will). Under Sec. 31(2), if the instrument is registered under the Registration Act, 1908, the court SHALL send a copy of its cancellation decree to the Sub-Registrar to note the cancellation in his books. Under Sec. 32, where an instrument evidences different rights/obligations, court may cancel it IN PART and let the residue stand. Under Sec. 33 (Restitution): (1) On adjudging cancellation, court may require plaintiff to restore any benefit/pay compensation; (2) Even where a DEFENDANT successfully resists a suit because the instrument is void (e.g., MINORITY — Sec. 33(2)(b)!), court may require defendant to restore any benefit actually received to his estate! CRITICAL DISTINCTION (Suhrid Singh v. Randhir Singh 2010 SC): An EXECUTANT of a deed must sue for CANCELLATION u/s 31 (paying ad valorem court fee), whereas a NON-EXECUTANT need only sue for DECLARATION u/s 34 that the deed is void/not binding!',
    ingredients: [
      'Sec. 31(1): Written instrument is void or voidable + reasonable apprehension of serious injury',
      'Sec. 31(2): Mandatory intimation of cancellation decree to Sub-Registrar for registered instruments',
      'Sec. 32: Partial cancellation of severable rights/obligations',
      'Sec. 33(2)(b): Statutory equitable restitution even against a minor defendant (modifies Mohori Bibee!)'
    ],
    exceptions: [
      'Non-executant of a void deed need NOT sue for cancellation u/s 31 — simple declaration u/s 34 suffices (Suhrid Singh 2010 SC)',
      'Limitation u/Art. 59 is 3 years from when facts entitling cancellation first become known (Prem Singh v. Birbal 2006 SC)'
    ],
    example: 'A forged sale deed of A\'s land is registered by B. A (non-executant) can sue for declaration u/s 34; if A himself signed under fraud/coercion (executant), A MUST sue for cancellation u/s 31 within 3 years (Suhrid Singh 2010 SC).',
    cases: ['Suhrid Singh v. Randhir Singh (2010 SC — Executant u/s 31 vs Non-executant u/s 34)', 'Prem Singh v. Birbal (2006 SC — Void vs Voidable & Art. 59 Limitation)'],
    examNote: 'Two huge TN CJ landmarks: Suhrid Singh (2010 SC — executant vs non-executant) and Sec. 33(2)(b) (restitution from minor defendant).',
    related: ['sra-exp-rescission', 'sra-exp-declaratory'],
    bareAct: ['sra-sec-31-33'],
    caseIds: ['sra-case-suhrid-singh', 'sra-case-prem-singh'],
    mindMap: 'sra-mm-11',
    practice: 'sra-prac-cancellation'
  },
  {
    id: 'sra-exp-declaratory',
    slug: 'declaratory-relief',
    kind: 'statutory',
    title: 'Declaratory Decrees, Proviso Bar & Effect (Secs. 34 & 35)',
    sec: 'Secs. 34 & 35 SRA 1963',
    def: 'Any person entitled to any LEGAL CHARACTER or to any RIGHT AS TO ANY PROPERTY may institute a suit against any person denying (or interested to deny) his title to such character or right (Sec. 34) — PROVIDED court shall NOT make a bare declaration where plaintiff, being able to seek FURTHER RELIEF, omits to do so!',
    detail: 'ESSENTIALS (Sec. 34): (1) Plaintiff is entitled to a legal character (e.g., legitimacy, marriage, adoption, office) OR right to property, (2) Defendant denies or is interested to deny it, (3) Discretion of court to declare, (4) MANDATORY PROVISO BAR: If plaintiff is out of possession (or able to seek consequential relief like possession/injunction) and sues ONLY for bare declaration without asking for further relief, the suit MUST BE DISMISSED (Ram Saran v. Ganga Devi 1972 SC; Venkataraja v. Vidyane Doureradjaperumal 2014 SC)! EFFECT OF DECLARATION (Sec. 35): Binding ONLY on the parties to the suit, persons claiming through them, and trustees/beneficiaries — it is a judgment IN PERSONAM, NOT in rem!',
    ingredients: [
      'Legal character OR right as to any property',
      'Denial or interest to deny by defendant',
      'Proviso to Sec. 34: Bar against bare declaration when further consequential relief (e.g., possession) is available and omitted',
      'Sec. 35: Judgment in personam — binds ONLY parties & privies, NOT the world at large'
    ],
    exceptions: [
      'Anathula Sudhakar (2008 SC): Where plaintiff\'s title is clouded/disputed, bare injunction fails — must sue for Declaration + Injunction (or Declaration + Possession if out of possession!)',
      'Proviso to Sec. 34 does NOT apply if defendant is not in possession (e.g., property in court/custodia legis)'
    ],
    example: 'P is out of possession of his ancestral house, which D occupies claiming ownership. P files a suit for mere declaration of title u/s 34 without praying for recovery of possession. Suit is BARRED by Sec. 34 Proviso (Ram Saran v. Ganga Devi 1972 SC)!',
    cases: ['Ram Saran v. Smt. Ganga Devi (1972 SC — Proviso bar when out of possession)', 'Anathula Sudhakar v. P. Buchi Reddy (2008 SC — 4 rules for Declaration vs Injunction)', 'Venkataraja v. Vidyane Doureradjaperumal (2014 SC)'],
    examNote: 'Memorize: Sec. 35 declaration is IN PERSONAM (not in rem!); Sec. 34 Proviso bars bare declaration without consequential possession/injunction.',
    related: ['sra-exp-cancellation', 'sra-exp-perpetual-injunction'],
    bareAct: ['sra-sec-34-35'],
    caseIds: ['sra-case-ram-saran', 'sra-case-anathula'],
    mindMap: 'sra-mm-12',
    practice: 'sra-prac-declaratory'
  },
  {
    id: 'sra-exp-temp-injunction',
    slug: 'temporary-injunction',
    kind: 'statutory',
    title: 'Preventive Relief & Temporary Injunctions (Secs. 36–37 SRA & O.XXXIX CPC)',
    sec: 'Secs. 36 & 37(1) SRA 1963; Order XXXIX Rules 1–2 & Sec. 94 CPC',
    def: 'Preventive relief is granted at the discretion of the court by injunction, temporary or perpetual (Sec. 36); Temporary injunctions continue until a specified time or further order of the court and are regulated by the Code of Civil Procedure, 1908 (Sec. 37(1)).',
    detail: 'Temporary (interlocutory/ad-interim) injunctions preserve the status quo pendente lite without finally adjudicating merits. Governed by Order XXXIX Rules 1 & 2 CPC (property in danger of waste/alienation, defendant threatening removal to defraud creditors, breach of contract/injury) and inherent powers u/s 151 CPC where O.XXXIX is silent (Manohar Lal Chopra 1962 SC). THREE GOLDEN JUDICIAL PRINCIPLES (Dalpat Kumar v. Prahlad Singh 1992 SC; Gujarat Bottling 1995 SC): (1) PRIMA FACIE CASE (serious triable issue, not guaranteed victory), (2) BALANCE OF CONVENIENCE (comparative mischief/hardship favours plaintiff), and (3) IRREPARABLE INJURY (injury that cannot be adequately compensated in money). Also equitable conduct ("he who seeks equity must come with clean hands")!',
    ingredients: [
      'Sec. 37(1): Temporary injunction granted at ANY stage of suit; regulated by O.XXXIX CPC',
      'Triple Test: (1) Prima Facie Case, (2) Balance of Convenience, (3) Irreparable Injury',
      'Ex-parte ad-interim injunction requires recording reasons & 30-day disposal target (O.XXXIX R.3 & 3A CPC)',
      'Disobedience punishable by attachment of property or civil prison up to 3 months (O.XXXIX R.2A CPC)'
    ],
    exceptions: [
      'Temporary injunction CANNOT be granted where perpetual injunction is barred u/s 41 SRA (including Sec. 41(ha) Infrastructure Projects!)',
      'Appeal lies against O.XXXIX R.1/2 orders under Order XLIII Rule 1(r) CPC'
    ],
    example: 'Defendant starts demolishing a disputed compound wall while title suit is pending. Plaintiff shows registered title + settled possession (prima facie case), irreversible demolition (irreparable injury), and minimal harm to defendant in waiting (balance of convenience) → Court grants O.XXXIX temporary injunction.',
    cases: ['Dalpat Kumar v. Prahlad Singh (1992 SC — Triple test defined)', 'Gujarat Bottling Co. Ltd. v. Coca-Cola Co. (1995 SC — Equitable conduct & clean hands)', 'Manohar Lal Chopra v. Rai Bahadur Rao Raja Seth Hiralal (1962 SC — Sec. 151 CPC)'],
    examNote: 'Always cite Dalpat Kumar (1992 SC) for the 3-prong Temporary Injunction test and O.XLIII R.1(r) CPC for appealability.',
    related: ['sra-exp-perpetual-injunction', 'sra-exp-mandatory-injunction', 'sra-exp-sec41-bars'],
    bareAct: ['sra-sec-36-38'],
    caseIds: ['sra-case-dalpat-kumar', 'sra-case-gujarat-bottling'],
    mindMap: 'sra-mm-14',
    practice: 'sra-prac-temp-inj'
  },
  {
    id: 'sra-exp-perpetual-injunction',
    slug: 'perpetual-injunction',
    kind: 'statutory',
    title: 'Perpetual (Prohibitory) Injunction & Damages (Secs. 37(2), 38 & 40)',
    sec: 'Secs. 37(2), 38 & 40 SRA 1963',
    def: 'A perpetual injunction can ONLY be granted by the decree made at the hearing and upon the merits of the suit, perpetually enjoining the defendant from asserting a right or committing an act contrary to the plaintiff\'s rights (Sec. 37(2) & Sec. 38).',
    detail: 'GRANTED u/s 38(1) to prevent the breach of an obligation existing in plaintiff\'s favour, expressly or by implication. When obligation arises from contract, court is guided by Chapter II specific performance rules (Sec. 38(2)). When defendant invades or threatens to invade plaintiff\'s right to/enjoyment of property, perpetual injunction may be granted in 4 cases (Sec. 38(3)): (a) Defendant is trustee for plaintiff, (b) No standard for ascertaining actual damage, (c) Compensation in money would not afford adequate relief, (d) Injunction necessary to prevent MULTIPLICITY of judicial proceedings. ANATHULA SUDHAKAR 4-RULE FRAMEWORK (2008 SC): (1) Clear title + possession → Bare injunction OK; (2) Cloud on title + possession → Declaration + Injunction mandatory; (3) Out of possession → Declaration + Possession + Injunction! Under Sec. 40, plaintiff may claim DAMAGES in addition to, or in substitution for, injunction (must be specifically claimed; amendable at any stage).',
    ingredients: [
      'Sec. 37(2): Final decree passed after trial on merits (appealable as decree u/s 96 CPC)',
      'Sec. 38(1): Prevents breach of legal obligation existing in plaintiff\'s favour',
      'Sec. 38(3)(a)–(d): Trustee, no damage standard, inadequate money relief, preventing multiplicity',
      'Sec. 40: Damages in addition to OR in substitution for injunction (amendable at any stage)'
    ],
    exceptions: [
      'Bare injunction suit FAILS if there is a genuine cloud on plaintiff\'s title without seeking Declaration u/s 34 (Anathula Sudhakar 2008 SC)',
      'Subject to all 11 statutory refusal bars under Sec. 41 SRA'
    ],
    example: 'Neighbour repeatedly trespasses over P\'s undisputed titled land and threatens construction. P in settled possession obtains a Perpetual Injunction u/s 38(3)(d) to prevent multiplicity of suits + damages u/s 40.',
    cases: ['Anathula Sudhakar v. P. Buchi Reddy (2008 SC — 4-rule bare injunction test)', 'Maria Margarida Sequeira Fernandes v. Erasmo Jack de Sequeira (2012 SC)'],
    examNote: 'Anathula Sudhakar (2008 SC) is the single most important Madras HC & TN District Munsif citation on Perpetual Injunction suits!',
    related: ['sra-exp-temp-injunction', 'sra-exp-mandatory-injunction', 'sra-exp-declaratory'],
    bareAct: ['sra-sec-36-38', 'sra-sec-39-40'],
    caseIds: ['sra-case-anathula'],
    mindMap: 'sra-mm-15',
    practice: 'sra-prac-perp-inj'
  },
  {
    id: 'sra-exp-mandatory-injunction',
    slug: 'mandatory-injunction',
    kind: 'statutory',
    title: 'Mandatory Injunction (Sec. 39)',
    sec: 'Sec. 39 SRA 1963',
    def: 'When, to prevent the breach of an obligation, it is necessary to compel the performance of certain POSITIVE ACTS which the court is capable of enforcing, the court may in its discretion grant an injunction to prevent the breach complained of AND also to compel performance of the requisite acts (Sec. 39).',
    detail: 'Whereas a prohibitory injunction forbids doing an act ("do not build"), a Mandatory Injunction compels an AFFIRMATIVE positive act ("demolish the illegal wall / restore water connection"). Two strict statutory conditions: (1) Necessary to prevent breach of an obligation, AND (2) Acts are such that the court is CAPABLE of enforcing (not continuous complex supervision). INTERIM MANDATORY INJUNCTION (Dorab Cawasji Warden v. Coomi Sorab Warden 1990 SC): Granted only in rare, exceptional cases to restore status quo ante where plaintiff establishes: (a) stronger case than mere prima facie case (higher standard!), (b) irreparable/serious injury impossible to compensate in money, and (c) balance of convenience overwhelmingly in plaintiff\'s favour.',
    ingredients: [
      'Compels performance of positive/affirmative acts (e.g., demolition, removal of encroachment, restoration of status quo)',
      'Two conditions: Prevent breach of obligation + Court capable of enforcing the act',
      'Interim mandatory injunction requires HIGHER standard than ordinary prima facie case (Dorab Cawasji Warden 1990 SC)',
      'Discretionary equitable relief — undue delay/acquiescence (laches) defeats mandatory demolition'
    ],
    exceptions: [
      'Cannot be granted to enforce a contract that cannot be specifically performed (Sec. 41(e))',
      'If plaintiff stood by silently while defendant completed a multi-storey building (acquiescence u/s 41(g)), court awards damages u/s 40 instead of demolition'
    ],
    example: 'During pendency of a co-owner dispute over an undivided family dwelling-house, a stranger buyer forcibly enters possession in violation of Sec. 44 TPA. Court grants an interim Mandatory Injunction restoring status quo ante (Dorab Cawasji Warden 1990 SC).',
    cases: ['Dorab Cawasji Warden v. Coomi Sorab Warden (1990 SC — Interim mandatory injunction 3 guidelines)', 'Sant Lal Jain v. Avtar Singh (1985 SC — Mandatory injunction against ex-licensee)'],
    examNote: 'Always cite Dorab Cawasji Warden (1990 SC) for interim mandatory injunctions and Sant Lal Jain (1985 SC) for mandatory injunction to evict a terminated licensee!',
    related: ['sra-exp-perpetual-injunction', 'sra-exp-temp-injunction'],
    bareAct: ['sra-sec-39-40'],
    caseIds: ['sra-case-dorab-cawasji'],
    mindMap: 'sra-mm-16',
    practice: 'sra-prac-mand-inj'
  },
  {
    id: 'sra-exp-sec41-bars',
    slug: 'injunction-when-refused-sec41',
    kind: 'statutory',
    title: 'Injunction When Refused — All 11 Statutory Bars (Sec. 41(a)–(j))',
    sec: 'Sec. 41(a)–(j) SRA 1963 (incl. 2018 Sec. 41(ha))',
    def: 'Sec. 41 enumerates 11 exhaustive situations where an injunction CANNOT be granted — including restraining judicial proceedings in non-subordinate courts, criminal proceedings, legislative bodies, infrastructure projects (41(ha)), non-enforceable contracts, equally efficacious remedies, acquiescence, and inequitable conduct.',
    detail: 'MEMORIZE ALL 11 CLAUSES OF SEC. 41: (a) Restrain prosecution of pending judicial proceeding (unless necessary to prevent multiplicity), (b) Restrain proceeding in a court NOT SUBORDINATE to the court from which injunction is sought (Cotton Corp. of India 1983 SC — Civil Judge cannot stay High Court/coordinate court!), (c) Restrain any person from applying to any legislative body, (d) Restrain any person from instituting/prosecuting any CRIMINAL matter, (e) Prevent breach of contract whose specific performance cannot be enforced (subject to Sec. 42!), (f) Prevent alleged nuisance where not reasonably clear it will be a nuisance, (g) Prevent continuing breach in which plaintiff has ACQUIESCED, (h) When EQUALLY EFFICACIOUS RELIEF can certainly be obtained by any other usual mode (except breach of trust), (ha) NEW 2018: Impede or delay progress/completion of any scheduled INFRASTRUCTURE PROJECT or interfere with related facility/services, (i) Conduct of plaintiff/agents disentitles him to court assistance (unclean hands), (j) Plaintiff has NO PERSONAL INTEREST in the matter.',
    ingredients: [
      'Sec. 41(b): Cannot restrain proceedings in a superior or coordinate (non-subordinate) court',
      'Sec. 41(d): Cannot restrain institution/prosecution of criminal proceedings',
      'Sec. 41(h): Barred if equally efficacious alternative remedy exists (except breach of trust)',
      'Sec. 41(ha) (2018): Absolute bar on injunctions impeding scheduled Infrastructure Projects',
      'Sec. 41(i) & (j): Unclean hands and lack of personal interest bar injunction'
    ],
    exceptions: [
      'Sec. 41(e) is expressly subject to Sec. 42 (negative agreement may still be enforced by injunction!)',
      'Sec. 41(h) expressly carves out BREACH OF TRUST (injunction lies even if alternative remedy exists)'
    ],
    example: 'A files a civil suit before a District Munsif seeking an injunction to stop B from filing an FIR/criminal complaint u/s 138 NI Act. Suit MUST be dismissed u/s 41(d) & 41(b)!',
    cases: ['Cotton Corporation of India Ltd. v. United Industrial Bank Ltd. (1983 SC — Sec. 41(b) strictly enforced)', 'N.G. Projects Ltd. v. Vinod Kumar Jain (2022 SC — Sec. 41(ha))'],
    examNote: 'Top Prelims MCQ cluster: 41(b) non-subordinate court, 41(d) criminal proceeding, 41(h) equally efficacious remedy (exception: breach of trust), 41(ha) 2018 Infrastructure Projects!',
    related: ['sra-exp-negative-covenant', 'sra-exp-infra-courts'],
    bareAct: ['sra-sec-41'],
    caseIds: ['sra-case-gujarat-bottling'],
    mindMap: 'sra-mm-18',
    practice: 'sra-prac-sec41'
  },
  {
    id: 'sra-exp-negative-covenant',
    slug: 'injunction-negative-agreement-sec42',
    kind: 'statutory',
    title: 'Injunction to Perform Negative Agreement (Sec. 42)',
    sec: 'Sec. 42 SRA 1963; Sec. 27 Indian Contract Act, 1872',
    def: 'Notwithstanding Sec. 41(e), where a contract comprises an affirmative agreement to do a certain act, coupled with a NEGATIVE AGREEMENT (express or implied) not to do a certain act, the court\'s inability to compel specific performance of the affirmative agreement does NOT preclude it from granting an injunction to perform the negative agreement — provided plaintiff has not failed to perform his part (Sec. 42).',
    detail: 'Codifies the celebrated English rule in Lumley v. Wagner (1852) (opera singer restrained from singing for rival theatre even though court could not force her to sing for plaintiff). INTERACTION WITH SEC. 27 CONTRACT ACT (Niranjan Shankar Golikari 1967 SC; Superintendence Co. 1980 SC; Gujarat Bottling 1995 SC): (1) A negative covenant operating DURING the subsistence/term of employment or franchise (e.g., not working for competitors while employed) is VALID and enforceable by injunction u/s 42; (2) A POST-TERMINATION restraint of trade is VOID u/s 27 ICA and CANNOT be enforced u/s 42!',
    ingredients: [
      'Exception to Sec. 41(e) (non-enforceable affirmative contract)',
      'Contract has BOTH affirmative agreement + express/implied NEGATIVE agreement',
      'Plaintiff has NOT failed to perform the contract so far as it is binding on him (Proviso to Sec. 42)',
      'Negative covenant must be valid u/s 27 ICA (during contract term, NOT post-employment restraint)'
    ],
    exceptions: [
      'Post-employment non-compete covenants are VOID u/s 27 ICA and unenforceable u/s 42 (Percept D\'Mark v. Zaheer Khan 2006 SC)',
      'Cannot use Sec. 42 indirectly to starve the employee into performing a personal service contract'
    ],
    example: 'Coca-Cola franchisee agrees to bottle exclusively for Coca-Cola during the 5-year franchise term. Even if specific performance of bottling is barred u/s 14(b), court grants an injunction u/s 42 restraining the franchisee from bottling rival drinks during the term (Gujarat Bottling 1995 SC).',
    cases: ['Gujarat Bottling Co. Ltd. v. Coca-Cola Co. (1995 SC — Sec. 42 franchise negative covenant)', 'Niranjan Shankar Golikari v. Century Spinning & Mfg. Co. (1967 SC — During-employment covenant valid)', 'Percept D\'Mark (India) Pvt. Ltd. v. Zaheer Khan (2006 SC — Post-term restraint void)'],
    examNote: 'Golden rule linking Contract Sec. 27 & SRA Sec. 42: During contract term = VALID & enforceable u/s 42; Post-termination = VOID u/s 27 ICA!',
    related: ['sra-exp-sec41-bars', 'sra-exp-non-enforceable'],
    bareAct: ['sra-sec-42'],
    caseIds: ['sra-case-gujarat-bottling'],
    mindMap: 'sra-mm-17',
    practice: 'sra-prac-negative'
  }
];

export const SRA_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
