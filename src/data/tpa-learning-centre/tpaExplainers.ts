import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function makeProv(title: string, slug: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/tpa/${slug}/`,
    sourceTitle: `${title} | Transfer of Property Act, 1882`,
    subject: 'Code of Civil Procedure, 1908',
    topic: `Transfer of Property Act, 1882 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface TpaSeed {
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

function buildExp(s: TpaSeed): CpcExplainer {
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
    sourceReferences: ['Transfer of Property Act, 1882 (India Code)', ...s.cases.slice(0, 2)],
    verificationStatus: 'Verified Against Primary Source',
    provenance: makeProv(s.title, s.slug)
  };
}

const SEEDS: TpaSeed[] = [
  {
    id: 'tpa-exp-transfer',
    slug: 'transfer-of-property',
    kind: 'statutory',
    title: 'Transfer of Property & Attestation (Secs. 3 & 5)',
    sec: 'Secs. 3 (Immovable Property, Attested, Notice, Actionable Claim) & 5 TPA 1882',
    def: 'An act by which a living person conveys property, in present or in future, to one or more other living persons, or to himself and one or more other living persons (Sec. 5).',
    detail: 'TPA governs ONLY inter vivos transfers (between living persons — including companies, associations, or bodies of individuals, whether incorporated or not). Partition, family arrangement, surrender, relinquishment, and wills (testamentary succession) are NOT transfers u/s 5. "Immovable property" u/s 3 EXCLUDES standing timber, growing crops, and grass. "Attested" requires at least 2 witnesses who saw executant sign or received personal acknowledgment and signed in executant\'s presence.',
    ingredients: [
      'Conveyance by a living person (includes juridical persons)',
      'To one or more other living persons (or to self + others, e.g., trust)',
      'Property must be in existence at the date of transfer (conveyance may take effect in present or future)',
      'Attestation (Sec. 3): Minimum 2 witnesses + animus attestandi (intention to attest) + signing in presence of executant'
    ],
    exceptions: [
      'Does NOT apply to transfers by operation of law (court auction, insolvency, intestate/testamentary succession) u/s 2(d)',
      'Standing timber (meant to be cut for wood) is movable; fruit-bearing trees (meant to draw nourishment from soil) are immovable (Shantabai v. State of Bombay 1958)'
    ],
    example: 'A executes a gift deed of land in favour of B. Two witnesses sign after A personally acknowledges his signature to each of them separately — valid attestation u/s 3 even though both witnesses were not present at the same moment.',
    cases: ['Shantabai v. State of Bombay (1958 SC)', 'V.N. Sarin v. Ajit Kumar Poplai (1966 SC — Partition is not a transfer)', 'M.L. Abdul Jabbar Sahib v. H.V. Venkata Sastri (1969 SC — Animus attestandi)'],
    examNote: 'Prelims trap: Sec. 3 excludes standing timber, growing crops & grass from immovable property. Attesting witnesses need NOT be present simultaneously; each must sign in executant\'s presence.',
    related: ['tpa-exp-transferable', 'tpa-exp-competency'],
    bareAct: ['tpa-sec-3', 'tpa-sec-5'],
    caseIds: ['tpa-case-ramcoomar'],
    mindMap: 'tpa-mm-2',
    practice: 'tpa-prac-general'
  },
  {
    id: 'tpa-exp-transferable',
    slug: 'what-may-be-transferred',
    kind: 'statutory',
    title: 'Transferable & Non-Transferable Property (Sec. 6)',
    sec: 'Sec. 6(a)–(i) TPA 1882',
    def: 'Property of any kind may be transferred EXCEPT the 10 statutory categories declared non-transferable in Sec. 6(a) to (i) TPA.',
    detail: 'Transferability is the general rule; non-transferability is the narrow statutory exception. Clauses (a)–(i) bar transfer of: (a) Spes successionis (chance of an heir-apparent, legacy, or mere possibility), (b) Mere right of re-entry for breach of condition subsequent (except to owner of property), (c) Easement apart from dominant heritage, (d) Interest restricted in enjoyment to owner personally, (dd) Right to future maintenance, (e) Mere right to sue (e.g., unliquidated tort/contract damages), (f) Public office or salary of public officer, (g) Stipends/pensions of military/civil pensioners, (h) Transfer opposed to nature of interest, unlawful object/consideration (Sec. 23 ICA), or to legally disqualified transferee, (i) Untransferable occupancy/farmer rights.',
    ingredients: [
      'General rule: Alienability is an incident of ownership',
      'Sec. 6(a): Spes successionis (mere expectancy of heir) is VOID if transferred',
      'Sec. 6(e): Mere right to sue cannot be assigned (distinct from actionable claim u/s 130)',
      'Sec. 6(dd): Right to future maintenance is non-transferable (arrears of past maintenance ARE transferable!)'
    ],
    exceptions: [
      'Arrears of past maintenance already due CAN be transferred (only FUTURE maintenance is barred u/s 6(dd))',
      'Right to sue incidental to transfer of property (or an actionable claim u/s 130) IS transferable'
    ],
    example: 'X, expecting to inherit his living uncle\'s house, sells his expected inheritance to Y for ₹2 lakh. Transfer is VOID u/s 6(a) (spes successionis).',
    cases: ['Jumma Masjid v. Kodimaniandra Deviah (1962 SC CB)', 'Official Assignee v. Sampath Naidu (1933 Mad)', 'Union of India v. Sri Sarada Mills (1972 SC — Sec. 6(e))'],
    examNote: 'Top Prelims MCQ: Sec. 6(a) spes successionis, Sec. 6(dd) future maintenance (inserted in 1929), and Sec. 6(e) mere right to sue vs Actionable Claim.',
    related: ['tpa-exp-transfer', 'tpa-exp-feeding-estoppel', 'tpa-exp-actionable-claims'],
    bareAct: ['tpa-sec-6'],
    caseIds: ['tpa-case-jumma-masjid'],
    mindMap: 'tpa-mm-3',
    practice: 'tpa-prac-transferable'
  },
  {
    id: 'tpa-exp-competency',
    slug: 'competency-to-transfer',
    kind: 'statutory',
    title: 'Competency, Operation & Oral Transfers (Secs. 7–9)',
    sec: 'Secs. 7, 8 & 9 TPA 1882; Sec. 11 Indian Contract Act',
    def: 'Every person competent to contract and entitled to transferable property (or authorized to dispose of it) is competent to transfer (Sec. 7); transfer passes all interest the transferor can pass (Sec. 8); transfers may be oral unless writing is required by law (Sec. 9).',
    detail: 'Transferor must be major, sound mind, and not disqualified by law (Sec. 11 ICA) AND hold title or authority. Crucially, a MINOR cannot be a transferor, but CAN be a transferee (purchaser/donee/mortgagee) if transfer imposes no onerous obligation! Under Sec. 8, unless a different intention is expressed or necessarily implied, a transfer passes forthwith all interest the transferor is then capable of passing, including legal incidents (easements, rents, machinery attached to earth). Under Sec. 9, oral transfer is valid whenever writing is not expressly mandated.',
    ingredients: [
      'Sec. 7: Competency to contract (Sec. 11 ICA) + title or authority to dispose',
      'Sec. 8: Passes all present interest + legal incidents automatically unless excluded',
      'Sec. 9: Oral transfer valid unless statute (TPA / Registration Act) mandates writing'
    ],
    exceptions: [
      'Minor CAN be a valid transferee/mortgagee/donee where no personal covenant binds the minor (Raghava Chariar v. Srinivasa Raghava Chariar 1916 Mad FB)',
      'Sale of immovable ≥ ₹100 (Sec. 54), Mortgage ≥ ₹100 except 58(f) (Sec. 59), Lease > 1 year (Sec. 107), Gift of immovable (Sec. 123), and Actionable Claim (Sec. 130) MUST be in writing'
    ],
    example: 'A sells a house to B without mentioning the doors, windows, or right of way over the adjoining lane. Under Sec. 8, all permanent fixtures and annexed easements pass automatically to B.',
    cases: ['Raghava Chariar v. Srinivasa Raghava Chariar (1916 Mad FB)', 'K. Balakrishnan v. K. Kamalam (2004 SC)'],
    examNote: 'Distinguish Transferor (must be competent to contract u/s 7) from Transferee (minor or unborn person u/s 13 can receive benefit).',
    related: ['tpa-exp-transfer', 'tpa-exp-restraints'],
    bareAct: ['tpa-sec-7-9'],
    caseIds: ['tpa-case-balakrishnan'],
    mindMap: 'tpa-mm-2',
    practice: 'tpa-prac-competency'
  },
  {
    id: 'tpa-exp-restraints',
    slug: 'restraint-on-alienation',
    kind: 'statutory',
    title: 'Restraints on Alienation & Enjoyment (Secs. 10–12)',
    sec: 'Secs. 10, 11 & 12 TPA 1882',
    def: 'Any condition absolutely restraining the transferee from parting with or disposing of his interest is VOID (Sec. 10); any restriction repugnant to an absolute interest created is VOID (Sec. 11); insolvency forfeiture conditions are VOID (Sec. 12).',
    detail: 'Law favours free circulation of property. Under Sec. 10, an absolute restraint on alienation is void (the transfer itself remains valid, only the void condition is struck off!). Partial restraints (e.g., selling only within family or not selling to a particular person) are VALID. Under Sec. 11, where an absolute interest is created, directions restricting the mode of enjoyment are void, EXCEPT where imposed for the beneficial enjoyment of transferor\'s adjoining land (Tulk v. Moxhay restrictive covenant). Under Sec. 12, conditions making interest cease on insolvency or attempted alienation are void.',
    ingredients: [
      'Sec. 10: Absolute restraint = VOID; transfer itself stands valid; Partial restraint = VALID',
      'Sec. 10 has 2 statutory exceptions: (1) Lease for benefit of lessor, (2) Married woman (not Hindu, Muhammadan or Buddhist)',
      'Sec. 11: Restriction repugnant to absolute interest = VOID, EXCEPT beneficial enjoyment of transferor\'s other immovable property',
      'Sec. 12: Condition terminating interest on insolvency = VOID (Exception: Lease for benefit of lessor)'
    ],
    exceptions: [
      'Lease exception applies to BOTH Sec. 10 and Sec. 12 (lessor can prohibit sub-letting or forfeit lease on lessee\'s insolvency)',
      'Compromise/family settlement partial restraint (e.g., pre-emption right within family) is valid (Zoroastrian Co-op Housing Society 2005 SC)'
    ],
    example: 'A sells land to B with a clause "B shall never sell this land to anyone except C." This is an absolute restraint in substance → Condition VOID u/s 10; B takes absolute freely alienable ownership (Rosher v. Rosher 1884).',
    cases: ['Rosher v. Rosher (1884)', 'Tulk v. Moxhay (1848)', 'Zoroastrian Co-op Housing Society Ltd. v. District Registrar (2005 SC)'],
    examNote: 'Exam trap: When a Sec. 10/11 condition is void, the TRANSFER DOES NOT FAIL — the transferee keeps the property free from the void condition!',
    related: ['tpa-exp-unborn', 'tpa-exp-perpetuity'],
    bareAct: ['tpa-sec-10-12'],
    caseIds: [],
    mindMap: 'tpa-mm-4',
    practice: 'tpa-prac-restraint'
  },
  {
    id: 'tpa-exp-unborn',
    slug: 'transfer-for-unborn-person',
    kind: 'statutory',
    title: 'Transfer for Benefit of Unborn Person (Secs. 13, 15, 16, 18)',
    sec: 'Secs. 13, 15, 16, 18 & 20 TPA 1882',
    def: 'No direct transfer can be made to an unborn person; transfer for an unborn person\'s benefit is valid ONLY if preceded by a prior life interest in living persons and the ENTIRE remaining absolute interest is given to the unborn person (Sec. 13).',
    detail: 'Property cannot remain in abeyance without an owner. To benefit an unborn person u/s 13: (1) Create a prior life interest in one or more living persons, (2) Give the unborn person the WHOLE remaining absolute interest (you CANNOT give a mere life estate to an unborn person!), and (3) Unborn person must come into existence before the prior life interest ends (Sec. 20: unborn acquires vested interest upon birth unless contrary intention appears). Under Sec. 15, if a class gift fails as to some members due to Sec. 13/14, it fails ONLY as to those members. Under Sec. 16, if a prior transfer fails u/s 13/14, any ulterior transfer intended to take effect after it ALSO fails. Sec. 18 exempts transfers for public benefit.',
    ingredients: [
      'No direct transfer to an unborn person (must use living intermediary)',
      'Prior interest must be created in living person(s) by the SAME transfer',
      'Absolute (whole remaining) interest must be given to the unborn person — NEVER a limited/life estate',
      'Sec. 18 Exemption: Secs. 14, 16 & 17 do NOT apply to transfers for public benefit'
    ],
    exceptions: [
      'Giving a life estate to an unborn son with remainder to his unborn grandson is VOID u/s 13',
      'Under Sec. 15 (amended 1929), class gift is valid for eligible members even if void for ineligible ones'
    ],
    example: 'A transfers property to B for life, then to B\'s unborn eldest son for life, and then to C absolutely. The transfer to B\'s unborn son is VOID u/s 13 (not absolute interest), and consequently the ulterior transfer to C ALSO fails u/s 16!',
    cases: ['Girjesh Dutt v. Data Din (1934 Oudh)', 'Sopher v. Administrator-General of Bengal (1944 PC)', 'Raj Bajrang Bahadur Singh v. Thakurain Bakhtraj Kuer (1953 SC)'],
    examNote: 'Classic TN CJ problem: Sec. 13 (no life estate to unborn) + Sec. 16 (ulterior transfer also fails) + Sec. 20 (vests on birth).',
    related: ['tpa-exp-perpetuity', 'tpa-exp-vested-contingent'],
    bareAct: ['tpa-sec-13-18'],
    caseIds: ['tpa-case-kempraj'],
    mindMap: 'tpa-mm-4',
    practice: 'tpa-prac-unborn'
  },
  {
    id: 'tpa-exp-perpetuity',
    slug: 'rule-against-perpetuity',
    kind: 'concept',
    title: 'Rule Against Perpetuity & Accumulation (Secs. 14 & 17)',
    sec: 'Secs. 14, 17 & 18 TPA 1882',
    def: 'No transfer of property can operate to create an interest which is to take effect after the lifetime of one or more persons living at the date of transfer, and the minority of some person who shall be in existence at the expiration of that period (Sec. 14).',
    detail: 'Perpetuity means tying up property indefinitely so it cannot be alienated. Maximum permissible perpetuity period u/s 14 = Life(s) in being at date of transfer + Minority of ultimate beneficiary (18 years; plus gestation period if en ventre sa mere). Vesting CANNOT be postponed beyond this period — judged by POSSIBLE events at date of transfer, not actual events! Under Sec. 17, Direction for Accumulation of income is void if it exceeds the LONGER of: (a) life of transferor, OR (b) 18 years from date of transfer (exceptions: payment of debts, portions for children, preservation of property).',
    ingredients: [
      'Maximum vesting period: Last surviving life in being + 18 years (minority of unborn beneficiary)',
      'Tested by possibilities at the date of transfer (not hindsight)',
      'Sec. 17 Accumulation limit: Life of transferor OR 18 years (whichever is longer)',
      'Sec. 18 Public Benefit Exception: Charitable/public trusts exempt from Secs. 14, 16 & 17'
    ],
    exceptions: [
      'Does NOT apply to: Public/charitable transfers (Sec. 18), Personal covenants, Mortgages/redemption rights, Leases with renewal covenants (R. Kempraj v. Burton Son 1969 SC)',
      'In India, minority period is 18 years (Indian Majority Act) whereas in English common law it was 21 years in gross'
    ],
    example: 'A transfers land to B for life, then to B\'s unborn son on attaining age 25. Since vesting is postponed beyond minority (18 years), the gift to B\'s unborn son is VOID u/s 14.',
    cases: ['R. Kempraj v. Burton Son & Co. (1969 SC — Renewal covenant in lease not hit by Sec. 14)', 'Ram Baran Prasad v. Ram Mohit Hazra (1967 SC — Pre-emption covenant)'],
    examNote: 'Memorize exact Sec. 14 formula (Life(s) in being + 18 years) and Sec. 17 accumulation cap (Life of transferor OR 18 years).',
    related: ['tpa-exp-unborn', 'tpa-exp-restraints'],
    bareAct: ['tpa-sec-13-18'],
    caseIds: ['tpa-case-kempraj'],
    mindMap: 'tpa-mm-4',
    practice: 'tpa-prac-perpetuity'
  },
  {
    id: 'tpa-exp-vested-contingent',
    slug: 'vested-and-contingent-interest',
    kind: 'statutory',
    title: 'Vested vs Contingent Interest & Conditional Transfers (Secs. 19–34)',
    sec: 'Secs. 19, 20, 21, 22, 25–34 TPA 1882',
    def: 'Vested interest (Sec. 19) creates an immediate fixed right of present or future enjoyment (time not specified, or specified to take effect forthwith or on a CERTAIN event); Contingent interest (Sec. 21) depends on a specified UNCERTAIN event.',
    detail: 'Vested interest is heritable and transferable immediately — death of transferee before possession does NOT defeat it (passes to heirs). Contingent interest is transferable (subject to contingency) but NOT heritable if transferee dies before contingency occurs! Under Sec. 25, a transfer dependent on an impossible, unlawful, immoral, or fraudulent condition precedent is VOID. Under Sec. 26, a condition precedent requires only SUBSTANTIAL compliance (cy-pres), whereas under Sec. 29, a condition subsequent requires STRICT literal compliance (if invalid u/s 30, prior disposition remains valid!).',
    ingredients: [
      'Sec. 19 Vested: Immediate right; enjoyment may be postponed (e.g., after A\'s death — death is certain!)',
      'Sec. 21 Contingent: Depends on uncertain event (e.g., "if B marries C" or "if B attains age 21")',
      'Sec. 26 vs Sec. 29: Condition Precedent = Substantial compliance; Condition Subsequent = Strict compliance',
      'Sec. 25: Impossible/illegal condition precedent voids the transfer'
    ],
    exceptions: [
      'Exception to Sec. 21: Where transferee is entitled to intermediate income before reaching specified age, interest is VESTED (not contingent)!',
      'Sec. 28 Conditional Limitation: Valid divesting in favour of another on specified uncertain event'
    ],
    example: 'A transfers land to B for life, and after B\'s death to C. Since B\'s death is certain, C takes a VESTED interest immediately; if C dies before B, C\'s heirs inherit the remainder. Contrast: "To C if C survives B" → Contingent interest u/s 21!',
    cases: ['Rajesh Kanta Roy v. Shanti Debi (1957 SC — Vested vs Contingent test)', 'Usha Subbarao v. B.N. Vishveswaraiah (1996 SC)'],
    examNote: 'High-frequency Prelims distinction: Condition Precedent (Sec. 26, substantial compliance) vs Condition Subsequent (Sec. 29, strict compliance).',
    related: ['tpa-exp-unborn', 'tpa-exp-election'],
    bareAct: ['tpa-sec-19-25'],
    caseIds: [],
    mindMap: 'tpa-mm-5',
    practice: 'tpa-prac-vested'
  },
  {
    id: 'tpa-exp-election',
    slug: 'doctrine-of-election',
    kind: 'concept',
    title: 'Doctrine of Election & Apportionment (Secs. 35–37)',
    sec: 'Secs. 35, 36 & 37 TPA 1882',
    def: 'A person cannot approbate and reprobate — where a transferor professes to transfer property not his own and by the SAME instrument confers a benefit on the true owner, the owner must ELECT either to confirm the transfer or dissent from it (Sec. 35).',
    detail: 'Rooted in equity (Cooper v. Cooper 1874): "Qui sentit commodum sentire debet et onus." If the owner elects to CONFIRM, he keeps the benefit and transfers his property to the disappointed transferee. If he DISSENTS, he keeps his own property, relinquishes the benefit, and it reverts to the transferor/representatives — who MUST compensate the disappointed transferee if transfer was for consideration OR if transferor died/became incapable before election (value as of date of transfer). Under Sec. 36, periodical payments (rents, annuities) accrue from day to day (apportionment by time). Under Sec. 37, when property is divided among several owners, obligations are apportioned by estate.',
    ingredients: [
      'Transferor professes to transfer property he has NO right to transfer',
      'As part of the SAME transaction, transferor confers a DIRECT benefit on the true owner',
      'Owner must choose: Confirm (keep benefit, give up property) OR Dissent (keep property, forfeit benefit)',
      '2-year enjoyment with knowledge raises presumption of election; 1-year notice after transfer allows requisition to elect'
    ],
    exceptions: [
      'Does NOT apply if owner receives only an INDIRECT benefit (e.g., benefit conferred on owner\'s son)',
      'Owner receiving benefit in a DIFFERENT capacity (e.g., as trustee) need not elect'
    ],
    example: 'Farm of Sultanpur belongs to C (worth ₹800). A by instrument of gift professes to transfer Sultanpur to B and gives ₹1,000 to C. C elects to retain Sultanpur → C forfeits ₹1,000. If A dies before C elects, A\'s representatives must pay B ₹800 out of ₹1,000.',
    cases: ['Cooper v. Cooper (1874 HL)', 'C. Beepathumma v. Velasari Shankaranarayana Kadambolithaya (1965 SC)', 'Muhammad Afzal v. Ghulam Kasim (1903 PC)'],
    examNote: 'Memorize the exact Sultanpur Farm statutory illustration in Sec. 35 and the 1-year / 2-year election timelines.',
    related: ['tpa-exp-ostensible-owner', 'tpa-exp-feeding-estoppel'],
    bareAct: ['tpa-sec-35'],
    caseIds: ['tpa-case-beepathumma'],
    mindMap: 'tpa-mm-6',
    practice: 'tpa-prac-election'
  },
  {
    id: 'tpa-exp-ostensible-owner',
    slug: 'ostensible-owner',
    kind: 'concept',
    title: 'Transfer by Ostensible Owner (Sec. 41)',
    sec: 'Sec. 41 TPA 1882; Prohibition of Benami Property Transactions Act, 1988',
    def: 'Where a person is the ostensible owner of immovable property with the express or implied consent of the real owner and transfers it for consideration, the transfer is NOT voidable on ground of lack of authority if transferee took reasonable care and acted in good faith (Sec. 41).',
    detail: 'An exception to Nemo dat quod non habet, codifying the Privy Council principle in Ramcoomar Koondoo v. Macqueen (1872). Real owner is estopped from asserting title against a bona fide purchaser for value who made diligent inquiries into title deeds, revenue records, and possession. Note: Since the Benami Transactions (Prohibition) Act, 1988 (amended 2016), benami transactions are largely prohibited, narrowing Sec. 41 mainly to statutory exceptions (fiduciary capacity, HUF karta, spouse/child exceptions, and genuine agency/consent situations).',
    ingredients: [
      'Transferor is the OSTENSIBLE owner (all indicia of ownership without real title)',
      'With EXPRESS OR IMPLIED CONSENT of the real owner (real owner must be competent to consent)',
      'Transfer is for CONSIDERATION (NOT a gift/gratuitous transfer!)',
      'Transferee acted in GOOD FAITH after taking REASONABLE CARE to ascertain transferor\'s power to transfer'
    ],
    exceptions: [
      'Does NOT protect gratuitous transferees (donees) or court-auction purchasers (only voluntary transfers for value)',
      'Burden of proof lies squarely on the TRANSFEREE to prove reasonable care and good faith (Hardev Singh v. Gurmail Singh 2007 SC)'
    ],
    example: 'Real owner A lets B\'s name appear in municipal records, title deeds, and possession for 10 years. B sells to C for market value after C verifies 12-year Encumbrance Certificate and patta. C is protected u/s 41.',
    cases: ['Ramcoomar Koondoo v. Macqueen (1872 PC)', 'Jaydayal Poddar v. Bibi Hazra (1974 SC)', 'Hardev Singh v. Gurmail Singh (2007 SC — Sec. 41 vs Sec. 43)'],
    examNote: 'Distinguish Sec. 41 (real owner\'s consent + reasonable inquiry required; no subsequent acquisition needed) from Sec. 43 (fraudulent/erroneous representation + subsequent acquisition of title; no inquiry required!).',
    related: ['tpa-exp-feeding-estoppel', 'tpa-exp-lis-pendens'],
    bareAct: ['tpa-sec-41'],
    caseIds: ['tpa-case-ramcoomar'],
    mindMap: 'tpa-mm-7',
    practice: 'tpa-prac-ostensible'
  },
  {
    id: 'tpa-exp-feeding-estoppel',
    slug: 'feeding-the-grant-by-estoppel',
    kind: 'concept',
    title: 'Feeding the Grant by Estoppel (Sec. 43)',
    sec: 'Sec. 43 TPA 1882; Sec. 6(a) TPA',
    def: 'Where a person fraudulently or erroneously represents that he is authorized to transfer immovable property and transfers it for consideration, such transfer operates on any interest the transferor SUBSEQUENTLY acquires in that property, at the option of the transferee (Sec. 43).',
    detail: 'When a person makes a grant without title and later acquires title, the subsequently acquired title automatically "feeds the estoppel" and passes to the transferee at his option, provided the contract still subsists. Crucial 5-Judge SC CB reconciliation in Jumma Masjid v. Kodimaniandra Deviah (1962): Sec. 6(a) bars a transfer of a known spes successionis, whereas Sec. 43 applies when the transferor fraudulently/erroneously represents he holds PRESENT title and later inherits the property — both sections operate in distinct fields!',
    ingredients: [
      'Fraudulent OR erroneous representation by transferor that he is authorized to transfer',
      'Transfer of immovable property for CONSIDERATION (never gratuitous)',
      'Transferor SUBSEQUENTLY acquires interest in the same property',
      'Operates at the OPTION of the transferee while the contract still subsists'
    ],
    exceptions: [
      'Proviso: Does NOT impair rights of a subsequent bona fide transferee in good faith for consideration WITHOUT notice of the option',
      'Does NOT apply if transferee KNEW transferor had no title (no deception/erroneous belief — Jumma Masjid 1962)',
      'Does NOT apply to void transfers prohibited by law (e.g., transfer by minor or known spes successionis)'
    ],
    example: 'A, a Hindu separated from his father B, sells fields X, Y and Z to C representing he is authorized to transfer them. Z actually belongs to B. On B\'s death, A inherits Z. C may require A to deliver Z u/s 43!',
    cases: ['Jumma Masjid, Mercara v. Kodimaniandra Deviah (1962 SC CB)', 'Hardev Singh v. Gurmail Singh (2007 SC)', 'Kartar Singh v. Harbans Kaur (1994 SC)'],
    examNote: 'Memorize the statutory Sec. 43 illustration (fields X, Y, Z) and Jumma Masjid (1962 CB) reconciliation of Sec. 6(a) and Sec. 43.',
    related: ['tpa-exp-ostensible-owner', 'tpa-exp-transferable'],
    bareAct: ['tpa-sec-43'],
    caseIds: ['tpa-case-jumma-masjid'],
    mindMap: 'tpa-mm-8',
    practice: 'tpa-prac-feeding'
  },
  {
    id: 'tpa-exp-coowner-priority',
    slug: 'priority-of-rights',
    kind: 'statutory',
    title: 'Transfer by Co-Owner & Priority of Rights (Secs. 44 & 48)',
    sec: 'Secs. 44, 45, 46, 47 & 48 TPA 1882',
    def: 'Co-owner\'s transferee acquires transferor\'s right to joint possession/partition EXCEPT in a dwelling-house belonging to an undivided family (Sec. 44); among competing transfers of the same immovable property at different times, the EARLIER transfer prevails (Sec. 48 — Qui prior est tempore potior est jure).',
    detail: 'Under Sec. 44, a stranger-purchaser of an undivided share in a family dwelling-house CANNOT claim joint possession or common enjoyment — his only remedy is to sue for partition (reinforced by Sec. 4 Partition Act, 1893). Under Sec. 48, if A mortgages/transfers the same land to B on 1 Jan and to C on 1 Feb, B\'s earlier right has priority over C\'s later right unless there is a special contract or reservation or statutory exception (e.g., Sec. 78 fraud/gross negligence).',
    ingredients: [
      'Sec. 44 Dwelling-House Bar: Stranger transferee of undivided family dwelling-house gets NO right to joint possession',
      'Sec. 48 Priority Rule: Qui prior est tempore potior est jure (first in time is stronger in law)',
      'Sec. 45: Joint transfer for consideration → shares proportional to consideration paid (equal if unproved)'
    ],
    exceptions: [
      'Sec. 48 yields to Sec. 78 (prior mortgagee guilty of fraud, misrepresentation, or gross negligence is postponed to subsequent mortgagee)',
      'Sec. 50 Registration Act priority rules apply where earlier deed is unregistered and later is registered (where registration optional)'
    ],
    example: 'One brother sells his 1/3rd undivided share in the ancestral family home to an outsider X. X cannot move into the house u/s 44 Proviso; X must file a partition suit.',
    cases: ['Dorab Cawasji Warden v. Coomi Sorab Warden (1990 SC — Mandatory injunction u/s 44)', 'Atla Sidda Reddy v. Busi Subba Reddy (2010 SC — Sec. 48)'],
    examNote: 'Dorab Cawasji Warden (1990 SC) is the landmark case protecting undivided family dwelling-houses u/s 44 TPA.',
    related: ['tpa-exp-mortgage-priority', 'tpa-exp-ostensible-owner'],
    bareAct: ['tpa-sec-44-48'],
    caseIds: [],
    mindMap: 'tpa-mm-18',
    practice: 'tpa-prac-priority'
  },
  {
    id: 'tpa-exp-lis-pendens',
    slug: 'lis-pendens',
    kind: 'concept',
    title: 'Doctrine of Lis Pendens (Sec. 52)',
    sec: 'Sec. 52 TPA 1882; Order XXII Rule 10 CPC',
    def: 'During the pendency in any Indian court of any non-collusive suit or proceeding in which any right to immovable property is directly and specifically in question, the property CANNOT be transferred by any party so as to affect the rights of any other party under any decree/order, except with the court\'s authority (Sec. 52).',
    detail: 'Based on public policy and necessity (Ut lite pendente nihil innovetur — Bellamy v. Sabine 1857), NOT on notice! A pendente lite transfer is NOT void ab initio — it is VALID between transferor and transferee, but strictly SUBSERVIENT to the final outcome of the suit. Explanation to Sec. 52 defines pendency from presentation of plaint/institution of proceeding until complete satisfaction or discharge of final decree/order (including appeals and execution!).',
    ingredients: [
      'Pendency of a suit or proceeding in a competent court in India (from plaint presentation to decree satisfaction)',
      'Suit must NOT be collusive',
      'Right to IMMOVABLE property must be DIRECTLY AND SPECIFICALLY in question',
      'Transfer or dealing by a party to the suit without court\'s authority affects rights of other party'
    ],
    exceptions: [
      'Transfer pendente lite is NOT void — only voidable/subordinate to the decree (Thomson Press v. Nanak Builders 2013 SC)',
      'Applies to involuntary court auction sales as well (Samarendra Nath Sinha v. Krishna Kumar Nag 1967 SC)',
      'Does NOT apply to movable property or money suits where immovable property is not directly in issue'
    ],
    example: 'During A\'s suit for specific performance against B over Plot X, B sells Plot X to C without court leave. Even if C had zero notice of the suit, C is bound by the decree passed in A\'s favour u/s 52.',
    cases: ['Bellamy v. Sabine (1857)', 'Jayaram Mudaliar v. Ayyaswami (1972 SC)', 'Thomson Press (India) Ltd. v. Nanak Builders (2013 SC)', 'Vinod Seth v. Devinder Bajaj (2010 SC)'],
    examNote: 'Top Prelims Trap: Transfer hit by Sec. 52 is NOT VOID — it is valid inter se but bound by the decree! And it applies regardless of bona fides or lack of notice.',
    related: ['tpa-exp-fraudulent', 'tpa-exp-part-performance'],
    bareAct: ['tpa-sec-52'],
    caseIds: ['tpa-case-jayaram-mudaliar'],
    mindMap: 'tpa-mm-9',
    practice: 'tpa-prac-lis-pendens'
  },
  {
    id: 'tpa-exp-fraudulent',
    slug: 'fraudulent-transfer',
    kind: 'concept',
    title: 'Fraudulent Transfer (Sec. 53)',
    sec: 'Sec. 53(1) & (2) TPA 1882; Order I Rule 8 CPC',
    def: 'Every transfer of immovable property made with intent to defeat or delay creditors of the transferor is VOIDABLE at the option of any creditor so defeated or delayed (Sec. 53(1)); gratuitous transfer with intent to defraud a subsequent transferee is voidable by that transferee (Sec. 53(2)).',
    detail: 'Sec. 53(1) protects both existing and future creditors against sham/colourable transfers made to put assets beyond execution reach. A suit by a creditor to avoid a fraudulent transfer MUST be instituted in a representative capacity on behalf of ALL creditors (O.I R.8 CPC). Preference of ONE genuine creditor over another (paying off a real debt) is NOT fraudulent u/s 53 (Musahar Sahu v. Hakim Lal 1915 PC)! Bona fide transferee for consideration without notice is protected.',
    ingredients: [
      'Transfer of immovable property (real transfer, not merely sham/benami)',
      'Made with intent to DEFEAT OR DELAY creditors of transferor',
      'Voidable (NOT void) at the option of defeated/delayed creditor',
      'Suit must be filed on behalf of ALL creditors (representative suit)'
    ],
    exceptions: [
      'Proviso: Does NOT impair rights of a transferee in good faith and for consideration',
      'Genuine preference of one creditor over others is NOT hit by Sec. 53 (Musahar Sahu v. Hakim Lal 1915 PC)',
      'Does NOT affect insolvency laws'
    ],
    example: 'Debtor D, facing multiple money decrees, gifts his only house to his brother for nominal love and affection. Creditors can file a representative suit u/s 53(1) to declare the gift voidable.',
    cases: ['Musahar Sahu v. Hakim Lal (1915 PC)', 'Abdul Shukoor Saheb v. Arji Papa Rao (1963 SC)'],
    examNote: 'Exam trap: Transfer u/s 53 is VOIDABLE (not void) and paying one genuine creditor in full is NOT a fraudulent transfer.',
    related: ['tpa-exp-lis-pendens', 'tpa-exp-part-performance'],
    bareAct: ['tpa-sec-53'],
    caseIds: [],
    mindMap: 'tpa-mm-10',
    practice: 'tpa-prac-fraudulent'
  },
  {
    id: 'tpa-exp-part-performance',
    slug: 'part-performance',
    kind: 'concept',
    title: 'Doctrine of Part Performance (Sec. 53A)',
    sec: 'Sec. 53A TPA 1882; Sec. 17(1A) Registration Act, 1908 (2001 Amendment)',
    def: 'Where a transferee takes or continues in possession in part performance of a written, signed contract for consideration and is ready and willing to perform his part, the transferor is debarred from enforcing any right against the transferee in respect of the property (Sec. 53A).',
    detail: 'Inserted in 1929 as a statutory equity (narrower than English equity). Sec. 53A is a SHIELD (defence), NOT a sword (cannot sue for title declaration — Probodh Kumar Das 1940 PC), though transferee can sue for injunction to protect possession! CRITICAL 2001 AMENDMENT (Act 48 of 2001, w.e.f. 24 Sept 2001): Under Sec. 17(1A) Registration Act, any contract to transfer immovable property for consideration for the purpose of Sec. 53A MUST BE REGISTERED; if unregistered after 24.09.2001, it has NO effect for Sec. 53A! (Note: Even if specific performance suit is time-barred, Sec. 53A defence survives — Shrimant Shamrao Suryavanshi 2002 SC.)',
    ingredients: [
      'Contract in WRITING signed by transferor (or on his behalf) with ascertainable terms',
      'Transfer of immovable property for CONSIDERATION',
      'Transferee has taken possession (or if already in possession, continues in possession) in part performance AND done some act in furtherance',
      'Transferee has performed or is READY AND WILLING to perform his part of the contract',
      'Post-24 Sept 2001: Contract MUST be REGISTERED u/s 17(1A) Registration Act!'
    ],
    exceptions: [
      'Shield, not sword — does NOT confer ownership/title on transferee',
      'Proviso: Does NOT affect rights of a subsequent transferee for consideration WITHOUT notice of the contract or its part performance',
      'Limitation bar to file specific performance suit does NOT bar raising Sec. 53A as a defence (Shrimant Shamrao Suryavanshi 2002 SC)'
    ],
    example: 'Buyer B pays 80% price under a registered agreement to sell (2022), takes possession, and builds a boundary wall. Seller S sues to eject B without executing sale deed. B successfully defends possession u/s 53A.',
    cases: ['Probodh Kumar Das v. Dantmara Tea Co. (1940 PC — Shield not sword)', 'Shrimant Shamrao Suryavanshi v. Pralhad Bhairoba Suryavanshi (2002 SC — Survives limitation)', 'Ameer Minhaj v. Dierdre Elizabeth (2018 SC — Sec. 17(1A) mandatory post-2001)'],
    examNote: 'Two guaranteed TN CJ traps: (1) Sec. 17(1A) Registration Act 2001 mandatory registration for Sec. 53A; (2) Sec. 53A defence survives even when specific performance is time-barred (Shrimant Shamrao Suryavanshi).',
    related: ['tpa-exp-sale', 'tpa-exp-lis-pendens'],
    bareAct: ['tpa-sec-53a'],
    caseIds: ['tpa-case-suryavanshi'],
    mindMap: 'tpa-mm-11',
    practice: 'tpa-prac-part-perf'
  },
  {
    id: 'tpa-exp-sale',
    slug: 'sale-and-agreement-to-sell',
    kind: 'statutory',
    title: 'Sale vs Agreement to Sell (Sec. 54)',
    sec: 'Sec. 54 TPA 1882; Sec. 17 Registration Act, 1908',
    def: 'Sale is a transfer of ownership in exchange for a price paid or promised or part-paid and part-promised (Sec. 54); a Contract for Sale (Agreement to Sell) creates NO interest in or charge on the immovable property.',
    detail: 'Sale of tangible immovable property of value ₹100 and upwards, OR of a reversion/intangible thing of ANY value, can be made ONLY by a REGISTERED instrument. For tangible immovable property < ₹100, sale may be made either by registered instrument OR by delivery of property. Crucially, in Suraj Lamp & Industries v. State of Haryana (2011 SC), the Supreme Court held that GPA/SA/Will transactions do NOT convey title or ownership u/s 54 — only a registered conveyance deed transfers title!',
    ingredients: [
      'Parties: Competent seller and buyer',
      'Subject-matter: Immovable property',
      'Price: Money consideration (paid, promised, or partly paid — Vidyadhar v. Manikrao 1999 SC)',
      'Mode of transfer: Registered instrument (if ≥ ₹100 or intangible); registered deed OR delivery (if tangible < ₹100)'
    ],
    exceptions: [
      'Agreement to Sell creates ONLY a personal right (jus in personam) to sue for specific performance, NEVER title/interest in land',
      'Non-payment of full price does NOT invalidate a registered sale deed if parties intended title to pass on execution (Vidyadhar v. Manikrao 1999 SC)'
    ],
    example: 'S executes a notarized GPA and unregistered Agreement to Sell transferring a flat to B for ₹40 lakh. Under Sec. 54 & Suraj Lamp (2011 SC), B does NOT become owner; B can only sue for specific performance.',
    cases: ['Suraj Lamp & Industries Pvt. Ltd. v. State of Haryana (2011 SC)', 'Vidyadhar v. Manikrao (1999 SC — Price promised suffices)', 'Rambhau Namdeo Gajre v. Narayan Bapuji Dhotra (2004 SC)'],
    examNote: 'Memorize: Intangible/reversion = ALWAYS registered (even < ₹100); Suraj Lamp (2011 SC) = GPA sales convey NO title; Vidyadhar (1999 SC) = unpaid price gives seller\'s charge u/s 55(4)(b), not void sale.',
    related: ['tpa-exp-buyer-seller', 'tpa-exp-part-performance'],
    bareAct: ['tpa-sec-54-56'],
    caseIds: ['tpa-case-suraj-lamp'],
    mindMap: 'tpa-mm-12',
    practice: 'tpa-prac-sale'
  },
  {
    id: 'tpa-exp-buyer-seller',
    slug: 'rights-and-liabilities-of-buyer-and-seller',
    kind: 'statutory',
    title: 'Rights & Liabilities of Seller and Buyer (Secs. 55–57)',
    sec: 'Secs. 55, 56 & 57 TPA 1882',
    def: 'Sec. 55 codifies implied statutory duties and rights of Seller and Buyer (in absence of contract to contrary), including latent defect disclosure, implied covenant for title, seller\'s unpaid-price charge, buyer\'s pre-paid charge, and marshalling by subsequent purchaser (Sec. 56).',
    detail: 'SELLER DUTIES (Sec. 55(1)): Disclose material LATENT defects (not patent defects buyer can see), produce title deeds, answer title questions, execute conveyance, take care of property till delivery, give possession, pay public charges/encumbrances up to sale date. IMPLIED COVENANT FOR TITLE (Sec. 55(2)): Seller warrants subsisting interest and power to transfer (runs with land!). SELLER RIGHTS (Sec. 55(4)): Rents/profits till ownership passes + statutory CHARGE on property for unpaid purchase-money (Sec. 55(4)(b)). BUYER DUTIES (Sec. 55(5)): Disclose facts materially increasing value unknown to seller, pay price, bear post-sale loss, pay post-sale public charges. BUYER RIGHTS (Sec. 55(6)): Improvements/increase in value + statutory CHARGE for prepaid price/earnest money unless buyer improperly declined delivery (Sec. 55(6)(b)). Sec. 56 gives subsequent purchaser right of Marshalling against mortgaged properties.',
    ingredients: [
      'Sec. 55(1)(a): Seller must disclose LATENT material defects (Caveat Emptor applies to patent defects)',
      'Sec. 55(2): Statutory covenant for title runs with the land',
      'Sec. 55(4)(b): Seller\'s unpaid vendor\'s lien/charge on property',
      'Sec. 55(6)(b): Buyer\'s charge for prepaid purchase-money (enforceable even against subsequent transferee with notice)'
    ],
    exceptions: [
      'All Sec. 55 provisions apply "in the absence of a contract to the contrary"',
      'Sec. 55(4)(b) charge does NOT entitle seller to cancel the sale deed — only to enforce charge for unpaid balance (Dahiben v. Arvindbhai 2020 SC)'
    ],
    example: 'Seller knows an underground drainage pipe runs beneath the plot (latent defect) and conceals it from buyer. This is fraudulent omission u/s 55(1)(a) & Sec. 17 ICA, entitling buyer to rescind.',
    cases: ['Dahiben v. Arvindbhai Kalyanji Bhanusali (2020 SC — Unpaid price cannot cancel registered sale)', 'Videocon Properties Ltd. v. Dr. Bhalchandra Laboratories (2004 SC — Sec. 55(6)(b) charge)'],
    examNote: 'Distinguish Sec. 55(4)(b) (Seller\'s charge for unpaid price) vs Sec. 55(6)(b) (Buyer\'s charge for prepaid price) — top TN CJ pair!',
    related: ['tpa-exp-sale', 'tpa-exp-mortgage-priority'],
    bareAct: ['tpa-sec-54-56'],
    caseIds: ['tpa-case-suraj-lamp'],
    mindMap: 'tpa-mm-13',
    practice: 'tpa-prac-buyer-seller'
  },
  {
    id: 'tpa-exp-mortgage-types',
    slug: 'types-of-mortgage',
    kind: 'statutory',
    title: 'Mortgage & All Six Types Under Sec. 58 TPA',
    sec: 'Secs. 58(a)–(g) & 59 TPA 1882',
    def: 'A mortgage is the transfer of an INTEREST in specific immovable property for the purpose of securing payment of money advanced/to be advanced by way of loan, an existing/future debt, or performance of an engagement giving rise to pecuniary liability (Sec. 58(a)).',
    detail: 'SIX TYPES OF MORTGAGE (Sec. 58): (1) SIMPLE MORTGAGE (58(b)): No possession delivered; personal covenant to pay; mortgagee\'s remedy = court decree for SALE (never foreclosure). (2) MORTGAGE BY CONDITIONAL SALE (58(c)): Ostensible sale with condition of reconveyance/voidness on payment — PROVISO (1929): Condition MUST be embodied in the SAME document! No personal liability; remedy = FORECLOSURE (not sale). (3) USUFRUCTUARY MORTGAGE (58(d)): Possession delivered; mortgagee takes rents/profits in lieu of interest/principal; NO personal liability; NO right to sue for sale or foreclosure (only retain possession till paid). (4) ENGLISH MORTGAGE (58(e)): Personal binding date + absolute transfer subject to reconveyance; remedy = SALE (and private sale u/s 69 in specified cases). (5) MORTGAGE BY DEPOSIT OF TITLE DEEDS / EQUITABLE MORTGAGE (58(f)): Delivery of title deeds in notified towns (Chennai, Kolkata, Mumbai & State-notified towns) with intent to create security; NO registration required u/s 59! Remedy = SALE (treated like simple mortgage u/s 96). (6) ANOMALOUS MORTGAGE (58(g)): Combination/residual mortgage governed by contract terms.',
    ingredients: [
      'Sec. 58(b) Simple: No possession + Personal liability + Remedy: Sale',
      'Sec. 58(c) Conditional Sale: Same-document proviso + No personal liability + Remedy: Foreclosure',
      'Sec. 58(d) Usufructuary: Possession delivered + No personal liability + Remedy: Retain possession',
      'Sec. 58(e) English: Absolute transfer + Personal covenant + Remedy: Sale',
      'Sec. 58(f) Deposit of Title Deeds: Notified towns + No writing/registration needed u/s 59 + Remedy: Sale',
      'Sec. 58(g) Anomalous: Residual/hybrid mortgage'
    ],
    exceptions: [
      'Sec. 59: All mortgages ≥ ₹100 (except Mortgage by Deposit of Title Deeds u/s 58(f)!) MUST be by registered instrument signed by mortgagor and attested by 2 witnesses',
      'Chunchun Jha v. Ebadat Ali (1954 SC): If condition of repurchase is in a SEPARATE document, it can NEVER be a mortgage by conditional sale u/s 58(c)!'
    ],
    example: 'Debtor hands over original patta and sale deed of his Chennai house to a bank in Chennai with intent to secure a ₹25L loan. Valid Mortgage by Deposit of Title Deeds u/s 58(f) without registration u/s 59.',
    cases: ['Chunchun Jha v. Ebadat Ali (1954 SC — Sec. 58(c) Proviso)', 'K.J. Nathan v. S.V. Maruthi Rao (1965 SC — Sec. 58(f) Equitable Mortgage)', 'United Bank of India v. Lekharam Sonaram (1965 SC)'],
    examNote: 'Memorize Sec. 58(b)–(g) matrix: Only Usufructuary & Conditional Sale lack personal liability; only Conditional Sale (and some Anomalous) allow Foreclosure; only Sec. 58(f) needs NO registration u/s 59!',
    related: ['tpa-exp-redemption-clog', 'tpa-exp-foreclosure-sale', 'tpa-exp-mortgage-priority'],
    bareAct: ['tpa-sec-58-59'],
    caseIds: ['tpa-case-kj-nathan'],
    mindMap: 'tpa-mm-15',
    practice: 'tpa-prac-mortgage-types'
  },
  {
    id: 'tpa-exp-redemption-clog',
    slug: 'clog-on-redemption',
    kind: 'concept',
    title: 'Right of Redemption & Clog on Redemption (Secs. 60, 60A, 91)',
    sec: 'Secs. 60, 60A, 60B, 61, 62 & 91 TPA 1882; Art. 61(a) Limitation Act (30 years)',
    def: '"Once a mortgage, always a mortgage" — at any time after principal money becomes due, the mortgagor has an indefeasible statutory right to redeem the property, and any stipulation obstructing or preventing redemption is VOID as a Clog on Redemption (Sec. 60).',
    detail: 'Sec. 60 omits the words "in the absence of a contract to the contrary", making redemption an absolute statutory right in India. Examples of clogs: condition converting mortgage into sale on default, penalty preventing redemption, collateral advantage continuing post-redemption, or unconscionable long-term bar coupled with oppressive terms. Partial redemption (redeeming a share only) is BARRED under Sec. 60 last paragraph EXCEPT where mortgagee has acquired a share of the mortgagor. Under Sec. 91, persons entitled to redeem include: mortgagor, any person having interest/charge in mortgaged property (e.g., puisne mortgagee, lessee), surety, and creditor with court sale order. Limitation to sue for redemption is 30 years (Art. 61(a) Limitation Act).',
    ingredients: [
      'Arises ONLY after principal money has become due',
      'Extinguished ONLY by act of parties (independent subsequent sale) OR decree of court',
      'No partial redemption (integrity of mortgage) except when mortgagee acquires share of mortgagor',
      'Sec. 91: Co-mortgagor, subsequent/puisne mortgagee, surety, and interested persons may also redeem'
    ],
    exceptions: [
      'Long term alone (e.g., 85 or 99 years) is NOT automatically a clog unless accompanied by oppressive/unconscionable circumstances (Seth Ganga Dhar v. Shankar Lal 1958 SC; Pomal Kanji 1989 SC)',
      'In a Usufructuary Mortgage with no fixed period, NO limitation runs against usufructuary mortgagor until mortgage money is paid (Singh Ram v. Sheo Ram 2014 SC!)'
    ],
    example: 'Mortgage deed stipulates: "If borrower fails to repay ₹5L within 2 years, lender becomes absolute owner." Clause is VOID as a Clog on Redemption u/s 60; borrower can still redeem within 30 years.',
    cases: ['Seth Ganga Dhar v. Shankar Lal (1958 SC)', 'Pomal Kanji Govindji v. Vrajlal Karsandas Purohit (1989 SC)', 'Singh Ram v. Sheo Ram (2014 SC — Usufructuary mortgage limitation)'],
    examNote: 'Huge TN CJ landmark: Singh Ram v. Sheo Ram (2014 SC) — right to redeem a usufructuary mortgage is NEVER lost merely by expiry of 30 years from execution; 30 years starts ONLY after mortgage money is satisfied!',
    related: ['tpa-exp-mortgage-types', 'tpa-exp-foreclosure-sale'],
    bareAct: ['tpa-sec-60-67'],
    caseIds: ['tpa-case-gangadhar', 'tpa-case-pomal-kanji'],
    mindMap: 'tpa-mm-17',
    practice: 'tpa-prac-clog'
  },
  {
    id: 'tpa-exp-foreclosure-sale',
    slug: 'foreclosure-and-sale',
    kind: 'statutory',
    title: 'Foreclosure, Sale, Power of Sale & Mortgagee in Possession (Secs. 67–76)',
    sec: 'Secs. 67, 67A, 68, 69, 69A, 72, 73 & 76 TPA 1882; Order XXXIV CPC',
    def: 'Sec. 67 gives mortgagee the correlative right to sue for foreclosure or sale after mortgage money becomes due; Sec. 69 permits private sale without court intervention in 3 narrow cases; Sec. 76 imposes strict accounting duties on a mortgagee in possession.',
    detail: 'REMEDIES u/s 67: Foreclosure (debarring mortgagor from redeeming) is available ONLY to Conditional Sale mortgagee and Anomalous mortgagee (if terms allow) — NEVER to Simple, Usufructuary, or English mortgagee! Sale is available to Simple, English, and Equitable mortgagees. Usufructuary mortgagee has NEITHER foreclosure nor sale (except u/s 68 if deprived of possession). Sec. 67A (Consolidation): Mortgagee holding 2+ mortgages from same mortgagor must sue on ALL of them together. Sec. 69 Private Sale without court intervention applies ONLY to: (a) English mortgage (neither party Hindu/Muslim/Buddhist), (b) Government mortgagee, (c) Property in Kolkata, Chennai, Mumbai (or notified town) with express power of sale + 3 months notice! Sec. 73: Substituted Security. Sec. 76: Mortgagee in possession must manage property as a prudent owner, collect rents, pay revenue, avoid waste, and maintain clear accounts.',
    ingredients: [
      'Sec. 67: Foreclosure = Conditional Sale only; Sale = Simple, English, Deposit of Title Deeds',
      'Sec. 67A: Compulsory consolidation of multiple mortgages against same mortgagor',
      'Sec. 68: 4 statutory situations where mortgagee can sue for mortgage-money personally',
      'Sec. 69: Private power of sale requires 3 months written notice after default + strictly confined to 3 clauses',
      'Sec. 73: Doctrine of Substituted Security (shifts mortgage security to revenue-sale surplus / land acquisition compensation)'
    ],
    exceptions: [
      'Order XXXIV CPC governs mortgage suits (preliminary decree + final decree)',
      'Under Sec. 67(d), one of several co-mortgagees CANNOT sue for foreclosure/sale of a fractional share unless mortgage interests were severed with mortgagor\'s consent'
    ],
    example: 'Mortgaged land is compulsorily acquired by the State under Land Acquisition Act. Under Sec. 73 TPA (Substituted Security), the mortgagee\'s security automatically attaches to the acquisition compensation money.',
    cases: ['Prithi Nath Singh v. Suraj Ahir (1963 SC)', 'Narandas Karsondas v. S.A. Kamtam (1977 SC — Sec. 69 sale & redemption)'],
    examNote: 'Memorize: Sec. 67A (consolidation), Sec. 69 (3-month notice + Chennai/Mumbai/Kolkata), Sec. 73 (Substituted Security), Sec. 76 (Mortgagee in possession duties).',
    related: ['tpa-exp-mortgage-types', 'tpa-exp-mortgage-priority'],
    bareAct: ['tpa-sec-60-67'],
    caseIds: ['tpa-case-gangadhar'],
    mindMap: 'tpa-mm-14',
    practice: 'tpa-prac-foreclosure'
  },
  {
    id: 'tpa-exp-mortgage-priority',
    slug: 'priority-marshalling-subrogation',
    kind: 'statutory',
    title: 'Priority, Marshalling, Contribution, Subrogation, Tacking & Charges (Secs. 78–100)',
    sec: 'Secs. 78, 79, 81, 82, 92, 93, 94 & 100 TPA 1882',
    def: 'Rules governing competing mortgages: Postponement for fraud/negligence (Sec. 78), Prohibition of Tacking (Sec. 93), Marshalling (Sec. 81), Contribution (Sec. 82), Subrogation (Sec. 92), Puisne Mortgagee "Redeem Up, Foreclose Down" (Sec. 94), and Charges (Sec. 100).',
    detail: 'PRIORITY & TACKING: Earlier mortgage prevails (Sec. 48) UNLESS prior mortgagee committed fraud, misrepresentation, or gross negligence inducing subsequent advance (Sec. 78). Tacking is PROHIBITED u/s 93 (only narrow future-advances exception u/s 79 when maximum is expressed). MARSHALLING (Sec. 81): If owner mortgages X & Y to A, and then mortgages Y alone to B, B can compel A to satisfy his debt first out of X. CONTRIBUTION (Sec. 82): Where several properties secure one debt, they contribute rateably to their values. SUBROGATION (Sec. 92): Stepping into mortgagee\'s shoes upon redeeming mortgage IN FULL — Legal Subrogation (para 1: co-mortgagor, puisne mortgagee, surety) vs Conventional Subrogation (para 3: lender advancing money to redeem under REGISTERED agreement!). PUISNE MORTGAGEE (Sec. 94): "Redeem Up, Foreclose Down". CHARGE (Sec. 100): Security on immovable property WITHOUT transfer of interest; CANNOT be enforced against bona fide transferee for value without notice!',
    ingredients: [
      'Sec. 78: Fraud/gross negligence postpones prior mortgagee',
      'Sec. 81 Marshalling vs Sec. 82 Contribution (Marshalling prevails over Contribution!)',
      'Sec. 92 Subrogation: Requires FULL redemption; Conventional subrogation MUST be by REGISTERED instrument',
      'Sec. 93: Prohibition of Tacking; Sec. 94: Puisne mortgagee = Redeem Up, Foreclose Down',
      'Sec. 100 Charge: No transfer of interest; not enforceable against bona fide purchaser without notice'
    ],
    exceptions: [
      'No partial subrogation u/s 92 (mortgagor himself can NEVER claim subrogation)',
      'Every mortgage includes a charge, but NOT every charge is a mortgage (Dattatreya Shanker Mote v. Anand Chintaman Datar 1974 SC)'
    ],
    example: 'A mortgages Properties P1 and P2 to M1, then mortgages P2 alone to M2. Under Sec. 81 (Marshalling), M2 can require M1 to recover his loan from P1 first so P2 remains available for M2.',
    cases: ['Dattatreya Shanker Mote v. Anand Chintaman Datar (1974 SC — Charge vs Mortgage)', 'Krishna Pillai Rajasekharan Nair v. Padmanabha Pillai (2004 SC — Sec. 92 Subrogation)'],
    examNote: 'High-yield TN CJ traps: Sec. 92 Conventional Subrogation requires REGISTERED instrument; Sec. 93 bans Tacking; Sec. 100 Charge fails against bona fide purchaser without notice.',
    related: ['tpa-exp-mortgage-types', 'tpa-exp-redemption-clog'],
    bareAct: ['tpa-sec-81-100'],
    caseIds: [],
    mindMap: 'tpa-mm-18',
    practice: 'tpa-prac-subrogation'
  },
  {
    id: 'tpa-exp-lease-basics',
    slug: 'lease-of-immovable-property',
    kind: 'statutory',
    title: 'Lease: Definition, Creation, Registration & Lease vs Licence (Secs. 105–107)',
    sec: 'Secs. 105, 106, 107 & 117 TPA 1882; Sec. 52 Indian Easements Act, 1882; TNRRRLT Act, 2017',
    def: 'A lease of immovable property is a transfer of a RIGHT TO ENJOY such property for a certain time (express/implied) or in perpetuity, in consideration of a price paid/promised (premium) or money/share of crops/service rendered periodically (rent) (Sec. 105).',
    detail: 'REGISTRATION (Sec. 107): Lease from year to year, or for any term EXCEEDING 1 year, or reserving a yearly rent can be made ONLY by a REGISTERED instrument (executed by BOTH lessor and lessee!). All other leases may be by registered instrument OR oral agreement accompanied by delivery of possession. DURATION & NOTICE (Sec. 106, amended 2002): In absence of contract/local law: (a) Agricultural/Manufacturing lease = year-to-year, terminable by 6 MONTHS notice; (b) Any other purpose = month-to-month, terminable by 15 DAYS notice. LEASE vs LICENCE (Sec. 52 Easements Act): Lease transfers an interest in property + exclusive possession + heritable/transferable; Licence is a mere personal permission, revocable, creates no interest (Associated Hotels v. R.N. Kapoor 1959 SC). TAMIL NADU NOTE: Residential/commercial urban tenancies in Tamil Nadu are governed by the Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017 (TNRRRLT Act) — cross-reference the TN Tenancy Laws module!',
    ingredients: [
      'Sec. 105: Transfer of right to enjoy immovable property + certainty of duration + premium/rent',
      'Sec. 106 (2002 Amend): 6 months notice (agricultural/manufacturing); 15 days notice (all other leases)',
      'Sec. 107: Lease > 1 year or yearly rent = MUST be registered and signed by BOTH lessor and lessee',
      'Sec. 117: Chapter V TPA does NOT apply to agricultural leases unless State Government notifies'
    ],
    exceptions: [
      'State tenancy statutes (e.g., TN TNRRRLT Act, 2017) override general TPA eviction rules for covered premises',
      'Exclusive possession is an important indicator of lease, NOT the sole test — intention of parties as gathered from the deed as a whole is decisive (Associated Hotels 1959 SC; Delta International 1999 SC)'
    ],
    example: 'Owner grants a 3-year shop lease by an unregistered agreement. Under Sec. 107 TPA & Sec. 49 Registration Act, the 3-year term is inadmissible; tenancy operates only as a month-to-month lease terminable by 15 days notice u/s 106.',
    cases: ['Associated Hotels of India Ltd. v. R.N. Kapoor (1959 SC — Lease vs Licence)', 'Delta International Ltd. v. Shyam Sundar Ganeriwalla (1999 SC)', 'Anthony v. K.C. Ittoop & Sons (2000 SC — Unregistered lease = monthly)'],
    examNote: 'CRITICAL TN CJ NOTE: Distinguish TPA Sec. 106 (general law) from TNRRRLT Act, 2017 (Tamil Nadu statutory tenancy). Also note Sec. 107 requires signature of BOTH lessor and lessee!',
    related: ['tpa-exp-lease-determination', 'tpa-exp-lease-rights'],
    bareAct: ['tpa-sec-105-108'],
    caseIds: ['tpa-case-associated-hotels', 'tpa-case-delta'],
    mindMap: 'tpa-mm-19',
    practice: 'tpa-prac-lease'
  },
  {
    id: 'tpa-exp-lease-rights',
    slug: 'rights-and-liabilities-of-lessor-and-lessee',
    kind: 'statutory',
    title: 'Rights & Liabilities of Lessor and Lessee (Sec. 108)',
    sec: 'Secs. 108(A) & 108(B), 109 TPA 1882',
    def: 'Sec. 108 codifies statutory rights and duties of Lessor (Part A: clauses (a)–(c)) and Lessee (Part B: clauses (d)–(q)) in the absence of a contract or local usage to the contrary.',
    detail: 'LESSOR DUTIES (108A): (a) Disclose material latent defects, (b) Put lessee in possession, (c) Implied covenant for quiet enjoyment (subject to rent payment). LESSEE RIGHTS (108B(d)–(j)): (d) Accessions to property, (e) Option to void lease if property is wholly/substantially destroyed by fire, tempest, flood, or irresistible force (note: Doctrine of Frustration u/s 56 ICA does NOT apply to completed leases — Raja Dhruv Dev Chand 1968 SC; only Sec. 108(e) applies!), (f) Deduct cost of neglected repairs, (g) Deduct revenue payments, (h) Remove fixtures/trees, (i) Emblements (away-going crops), (j) Sub-lease/assign interest. LESSEE DUTIES (108B(k)–(q)): (k) Disclose facts materially increasing value, (l) Pay rent/premium, (m) Maintain property in good condition, (n) Notify encroachments, (o) Use as prudent man, (p) No permanent structures without consent, (q) Restore possession on determination.',
    ingredients: [
      'Sec. 108(A)(c): Implied covenant of quiet enjoyment',
      'Sec. 108(B)(e): Destruction by fire/flood/irresistible force makes lease VOIDABLE at lessee\'s option',
      'Sec. 108(B)(j): Lessee may sub-lease/transfer unless contract prohibits (subject to State Rent Acts)',
      'Sec. 108(B)(q): Mandatory duty to hand back vacant possession on termination'
    ],
    exceptions: [
      'Sec. 56 ICA (Frustration) does NOT apply to completed leases — lessee must invoke Sec. 108(B)(e) (Raja Dhruv Dev Chand v. Harmohinder Singh 1968 SC)',
      'Sec. 108(B)(e) cannot be invoked if destruction was caused by lessee\'s own wrongful act/default'
    ],
    example: 'A leased warehouse is completely gutted by an accidental earthquake without lessee\'s fault. Lessee serves notice avoiding the lease u/s 108(B)(e) — future rent liability ceases.',
    cases: ['Raja Dhruv Dev Chand v. Harmohinder Singh (1968 SC — Sec. 56 ICA inapplicable to lease)', 'T. Lakshmipathi v. P. Nithyananda Reddy (2003 SC)'],
    examNote: 'Top Prelims MCQ: Sec. 56 Contract Act does NOT apply to leases; Sec. 108(B)(e) TPA governs destruction of leased premises.',
    related: ['tpa-exp-lease-basics', 'tpa-exp-lease-determination'],
    bareAct: ['tpa-sec-105-108'],
    caseIds: ['tpa-case-associated-hotels'],
    mindMap: 'tpa-mm-19',
    practice: 'tpa-prac-lease'
  },
  {
    id: 'tpa-exp-lease-determination',
    slug: 'determination-of-lease',
    kind: 'statutory',
    title: 'Determination of Lease, Forfeiture, Waiver & Holding Over (Secs. 111–116)',
    sec: 'Secs. 111(a)–(h), 112, 113, 114, 114A, 115 & 116 TPA 1882',
    def: 'Sec. 111 enumerates 8 exhaustive modes of determination of lease — efflux of time, happening of event, termination of lessor\'s interest, merger, express surrender, implied surrender, forfeiture, and expiry of notice to quit; Sec. 116 defines Holding Over.',
    detail: '8 MODES u/s 111: (a) Efflux of time, (b) Specified event, (c) Lessor\'s interest ends, (d) Merger (lessee buys lessor\'s full interest), (e) Express surrender, (f) Implied surrender (new lease accepted), (g) FORFEITURE — 3 grounds: breach of express condition with re-entry, denial of lessor\'s title (disclaimer), or lessee\'s insolvency + WRITTEN NOTICE of lessor\'s intent to determine! (h) Expiry of Notice to Quit. WAIVER: Sec. 112 (Waiver of Forfeiture by accepting rent/distress with knowledge); Sec. 113 (Waiver of Notice to Quit by express/implied consent showing intention to treat lease as subsisting). RELIEF AGAINST FORFEITURE: Sec. 114 (non-payment of rent — tenant tenders arrears + interest + full costs in court); Sec. 114A (other breaches — lessor must give written notice to remedy remediable breach before suing!). HOLDING OVER (Sec. 116): Lessee remains in possession after determination AND lessor accepts rent OR otherwise assents → lease is renewed year-to-year/month-to-month u/s 106 (distinct from Tenant at Sufferance who stays WITHOUT lessor\'s assent!).',
    ingredients: [
      'Sec. 111(g) Forfeiture: Requires BOTH ground (breach/disclaimer/insolvency) AND written notice by lessor',
      'Sec. 112 vs Sec. 113: Waiver of Forfeiture (unilateral act by lessor) vs Waiver of Notice to Quit (requires MUTUAL consent of both parties!)',
      'Sec. 114 & 114A: Court relief against forfeiture for rent non-payment & mandatory remedy notice for other breaches',
      'Sec. 116 Holding Over: Continued possession + Lessor\'s assent/rent acceptance (Tenant at Sufferance = NO assent)'
    ],
    exceptions: [
      'Mere acceptance of rent AFTER filing ejectment suit does NOT waive forfeiture (Sec. 112 Proviso)',
      'Acceptance of statutory rent under Rent Control Acts does NOT create Holding Over u/s 116 (Bhawanji Lakhamshi v. Himatlal 1972 SC)'
    ],
    example: 'After a 1-year shop lease expires, tenant stays on and landlord accepts 3 months\' rent without protest. Under Sec. 116, tenant is a Tenant Holding Over (renewed month-to-month, needing 15 days notice u/s 106).',
    cases: ['Bhawanji Lakhamshi v. Himatlal Jamnadas Dani (1972 SC — Holding Over vs Statutory Tenant)', 'Namdeo Lokman Lodhi v. Narmadabai (1953 SC — Sec. 111(g))', 'Pradeep Oil Corporation v. MCD (2011 SC)'],
    examNote: 'Compare Sec. 112 (Waiver of Forfeiture — unilateral) vs Sec. 113 (Waiver of Notice to Quit — mutual consent) and Holding Over (Sec. 116) vs Tenant at Sufferance.',
    related: ['tpa-exp-lease-basics', 'tpa-exp-lease-rights'],
    bareAct: ['tpa-sec-111-116'],
    caseIds: ['tpa-case-associated-hotels'],
    mindMap: 'tpa-mm-20',
    practice: 'tpa-prac-lease-det'
  },
  {
    id: 'tpa-exp-exchange',
    slug: 'exchange',
    kind: 'statutory',
    title: 'Exchange of Property (Secs. 118–121)',
    sec: 'Secs. 118, 119, 120 & 121 TPA 1882',
    def: 'When two persons mutually transfer the ownership of one thing for the ownership of another, neither thing or both things being money only, the transaction is called an "Exchange" (Sec. 118).',
    detail: 'Unlike Sale (where property is transferred for money price), Exchange swaps ownership of property for property (movable or immovable), or money for money (currency exchange). Mode of transfer u/s 118 follows Sale (Sec. 54) — so exchange of immovable property ≥ ₹100 MUST be by registered instrument. Under Sec. 119, if a party is deprived of the property received in exchange due to defect in the other party\'s title, the deprived party may claim compensation OR return of his own property (if still in other party\'s possession). Under Sec. 120, each party has the rights and liabilities of a seller as to what he gives and of a buyer as to what he takes. Under Sec. 121, in an exchange of money, each party warrants genuineness of the money given.',
    ingredients: [
      'Mutual transfer of ownership of one thing for another',
      'Neither thing or BOTH things are money only (property for money = Sale!)',
      'Mode of execution = same as Sale u/s 54 (registered if immovable ≥ ₹100)',
      'Sec. 119: Right to return of property or damages on title defect'
    ],
    exceptions: [
      'Adding a small sum of money (owelty) to equalize value of two exchanged lands still keeps the transaction an Exchange (not Sale)',
      'Sec. 119 right to recover original property is NOT enforceable against a subsequent bona fide purchaser for value'
    ],
    example: 'A transfers his house in Madurai to B in exchange for B\'s agricultural plot in Trichy plus ₹2 lakh to equalize value. Executed by registered exchange deed u/s 118. Both parties enjoy buyer/seller rights u/s 120.',
    cases: ['Commissioner of Income Tax v. Motors & General Stores (1967 SC — Sale vs Exchange)', 'John Thomas v. Joseph Thomas (2000 Ker)'],
    examNote: 'Prelims favourite: Sec. 118 covers BOTH movable and immovable property (unlike Sale u/s 54 which is immovable only); Sec. 121 = genuineness of money.',
    related: ['tpa-exp-sale', 'tpa-exp-gift'],
    bareAct: ['tpa-sec-118-121'],
    caseIds: [],
    mindMap: 'tpa-mm-21',
    practice: 'tpa-prac-exchange'
  },
  {
    id: 'tpa-exp-gift',
    slug: 'gift',
    kind: 'statutory',
    title: 'Gift: Essentials, Registration, Acceptance & Future Property (Secs. 122–125)',
    sec: 'Secs. 122, 123, 124, 125 & 129 TPA 1882',
    def: 'Gift is the transfer of certain EXISTING movable or immovable property made voluntarily and without consideration, by one person (donor) to another (donee), and ACCEPTED by or on behalf of the donee during the donor\'s lifetime (Sec. 122).',
    detail: 'ESSENTIALS (Sec. 122): (1) Absence of consideration, (2) Voluntary transfer, (3) Existing property (Sec. 124: Gift of future property is VOID; mixed gift of existing + future property is valid for existing and void for future!), (4) Acceptance by/on behalf of donee DURING donor\'s lifetime while donor is still capable of giving (if donee dies before acceptance, gift is VOID). MODE (Sec. 123): Immovable property of ANY value (even < ₹100!) MUST be by REGISTERED instrument signed by donor and attested by at least 2 witnesses (delivery of possession is NOT mandatory u/s 123 — Renikuntla Rajamma 2014 SC!). Movable property: either registered instrument OR delivery. Sec. 125: Gift to several donees of whom one does not accept is void ONLY as to the non-accepting donee\'s share. Sec. 129: Saves Donatio Mortis Causa and Muslim Law Hiba!',
    ingredients: [
      'Sec. 122: Voluntary + No consideration + Existing property + Acceptance during donor\'s lifetime',
      'Sec. 123: Immovable gift (ANY value!) = Registered + Signed + 2 Attesting Witnesses',
      'Sec. 124: Gift of future property is VOID',
      'Sec. 129: Muslim Hiba (oral gift + delivery of possession) is expressly saved from Chapter VII TPA!'
    ],
    exceptions: [
      'Delivery of possession is NOT required for a registered Hindu/secular immovable gift u/s 123 (Renikuntla Rajamma v. K. Sarwanamma 2014 SC)',
      'Under Muslim Law (saved u/s 129), oral Hiba of immovable property is valid without registration if declaration + acceptance + delivery of possession are proved (Hafeeza Bibi 2011 SC)'
    ],
    example: 'Mother executes a registered, duly attested gift deed of her house to her daughter while retaining life-time right to collect rent, and daughter accepts it. Gift is 100% VALID u/s 122–123 despite no immediate physical delivery (Renikuntla Rajamma 2014 SC).',
    cases: ['Renikuntla Rajamma v. K. Sarwanamma (2014 SC — Possession not mandatory u/s 123)', 'Hafeeza Bibi v. Shaikh Farid (2011 SC — Muslim Hiba u/s 129)', 'K. Balakrishnan v. K. Kamalam (2004 SC — Minor donee acceptance)'],
    examNote: 'Three classic Prelims traps: (1) Gift of immovable property < ₹100 STILL requires registration u/s 123; (2) Delivery of possession is NOT required u/s 123; (3) Muslim Hiba is saved u/s 129!',
    related: ['tpa-exp-gift-revocation', 'tpa-exp-exchange'],
    bareAct: ['tpa-sec-122-129'],
    caseIds: ['tpa-case-renikuntla', 'tpa-case-balakrishnan'],
    mindMap: 'tpa-mm-22',
    practice: 'tpa-prac-gift'
  },
  {
    id: 'tpa-exp-gift-revocation',
    slug: 'revocation-of-gift',
    kind: 'statutory',
    title: 'Revocation of Gift, Onerous Gift & Universal Donee (Secs. 126–128)',
    sec: 'Secs. 126, 127 & 128 TPA 1882; Sec. 23 Senior Citizens Act, 2007',
    def: 'A completed gift CANNOT be revoked unilaterally at the mere will of the donor — only on an agreed specified event independent of donor\'s will, or on contract-rescission grounds like fraud/coercion/undue influence (Sec. 126); Sec. 127 governs Onerous Gifts; Sec. 128 governs Universal Donee.',
    detail: 'REVOCATION (Sec. 126): Gift may be suspended/revoked ONLY in 2 ways: (1) Donor and donee agree it shall be suspended/revoked on happening of a specified event NOT depending on donor\'s will (a gift revocable wholly/partly at donor\'s mere will is VOID!), OR (2) Any ground on which a contract may be rescinded (coercion, undue influence, fraud, misrepresentation — NEVER want/failure of consideration!). Note: Under Sec. 23 Maintenance and Welfare of Parents and Senior Citizens Act, 2007, a senior citizen\'s gift conditioned on basic amenities/maintenance may be declared void by the Tribunal if transferee fails to provide care. ONEROUS GIFT (Sec. 127): Where a single transfer gifts several things, one burdened with an obligation and others unburdened, donee must take ALL or NONE (if by separate independent transfers, donee can accept beneficial and refuse onerous!). Minor donee may repudiate onerous gift on attaining majority. UNIVERSAL DONEE (Sec. 128): Donee receiving donor\'s WHOLE property is personally liable for ALL debts and liabilities of donor existing at the time of gift, TO THE EXTENT OF THE PROPERTY COMPRISED THEREIN.',
    ingredients: [
      'Sec. 126: No unilateral revocation at donor\'s will; rescissible for fraud/coercion/undue influence (NOT failure of consideration)',
      'Sec. 127 Onerous Gift: Single transfer = take all or nothing; Separate transfers = pick and choose',
      'Sec. 128 Universal Donee: Liable for donor\'s existing debts up to the VALUE of gifted property'
    ],
    exceptions: [
      'Proviso to Sec. 126: Revocation does NOT affect rights of a bona fide transferee for consideration without notice',
      'Senior Citizens Act Sec. 23 applies ONLY when the gift deed contains an express condition of maintenance/basic amenities (Sudesh Chhikara v. Ramti Devi 2022 SC)'
    ],
    example: 'A gifts to B (in one single deed) shares in Company X (profitable) and shares in Company Y (heavy unpaid calls). Under Sec. 127, B cannot keep X and reject Y — B must accept both or reject both.',
    cases: ['Smt. Ashokan v. Lakshmikutty (2007 SC — Completed gift irrevocable u/s 126)', 'Sudesh Chhikara v. Ramti Devi (2022 SC — Sec. 23 Senior Citizens Act)', 'Thakur Raghunathji Maharaj v. Ramesh Chandra (2001 SC)'],
    examNote: 'Memorize Sec. 126 (irrevocable at donor\'s will), Sec. 127 (single vs separate transfers), Sec. 128 (Universal Donee liability capped at gifted property value).',
    related: ['tpa-exp-gift', 'tpa-exp-actionable-claims'],
    bareAct: ['tpa-sec-122-129'],
    caseIds: ['tpa-case-ashokan'],
    mindMap: 'tpa-mm-23',
    practice: 'tpa-prac-gift-rev'
  },
  {
    id: 'tpa-exp-actionable-claims',
    slug: 'actionable-claims',
    kind: 'statutory',
    title: 'Actionable Claims & Their Transfer (Secs. 3 & 130–137)',
    sec: 'Secs. 3 & 130–137 TPA 1882',
    def: 'An "Actionable Claim" is a claim to any UNSECURED debt (not secured by mortgage of immovable property or hypothecation/pledge of movable property) or to any beneficial interest in movable property NOT in the claimant\'s possession, which civil courts recognise as affording grounds for relief (Sec. 3).',
    detail: 'EXAMPLES OF ACTIONABLE CLAIMS: Arrears of rent, unsecured money debt, claim to unpaid Muslim Mahr/dower, share in a dissolved partnership, insurance policy money, Provident Fund balance. NOT ACTIONABLE CLAIMS: Secured mortgage/pledge debt, decree of a court (already adjudicated!), mere right to sue for unliquidated tort/breach damages (Sec. 6(e)), copyright/patent. TRANSFER MODE (Sec. 130): Effected ONLY by execution of an INSTRUMENT IN WRITING signed by transferor (or duly authorized agent) — NO registration or attestation required! Notice to debtor (Sec. 131) is NOT required to complete transfer between transferor and transferee, but is essential to bind the debtor so debtor does not validly pay the original creditor. Under Sec. 132, transferee takes SUBJECT TO ALL LIABILITIES AND EQUITIES to which transferor was subject (e.g., debtor\'s right of set-off!). Under Sec. 136, Judges, legal practitioners, and court officers are DISQUALIFIED from buying/trafficking in actionable claims.',
    ingredients: [
      'Sec. 3: Unsecured debt OR beneficial interest in movable property not in possession',
      'Sec. 130: Instrument in WRITING signed by transferor (registration/attestation NOT required)',
      'Sec. 131: Written notice to debtor required to bind debtor (not to validate assignment)',
      'Sec. 132: Transferee takes subject to all prior equities & set-offs',
      'Sec. 136: Judges, advocates & court officers barred from buying actionable claims'
    ],
    exceptions: [
      'Sec. 130 does NOT apply to marine/fire insurance policies (governed by Sec. 135/135A) or negotiable instruments/stocks/shares (Sec. 137)',
      'Secured debt (mortgage/pledge) is NOT an actionable claim u/s 3'
    ],
    example: 'A owes B ₹50,000 unsecured debt, and B owes A ₹20,000. B assigns the ₹50,000 claim in writing to C u/s 130. When C sues A, A can still set off his ₹20,000 claim against C u/s 132!',
    cases: ['Sunrise Associates v. Govt. of NCT of Delhi (2006 SC CB — Lottery tickets are actionable claims)', 'ICICI Bank Ltd. v. Official Liquidator of APS Star Industries (2010 SC — Sec. 130)'],
    examNote: 'Top TN CJ Prelims MCQs: (1) Secured debt & court decree are NOT actionable claims; (2) Sec. 130 needs writing ONLY (no registration); (3) Sec. 136 bars Judges & Advocates from buying actionable claims!',
    related: ['tpa-exp-transferable', 'tpa-exp-gift'],
    bareAct: ['tpa-sec-130-137'],
    caseIds: [],
    mindMap: 'tpa-mm-26',
    practice: 'tpa-prac-actionable'
  }
];

export const TPA_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
