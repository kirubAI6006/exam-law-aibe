import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { TPA_URL } from './tpaMindMaps';

export const TPA_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'tpa-sale-flow',
    title: '1. Property Sale & Registration Decision Flowchart (Sec. 54 TPA)',
    subtitle: 'Ownership Transfer → Consideration → Mode of Transfer → Registration → Legal Interest Created',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'ts-1', shape: 'decision', title: 'Is Ownership Transferred for a Price (Paid/Promised)?', statutoryRef: 'Sec. 54 TPA', description: 'Distinguish completed Sale from Agreement to Sell (no title), Gift (no price), Exchange (property for property), or Lease (possession only).', branches: [{ label: 'NO (Promise to transfer later) → Contract for Sale Only (NO Interest)', targetStepId: 'ts-no', tone: 'neutral' }, { label: 'YES → Check Property Value & Nature', targetStepId: 'ts-2', tone: 'positive' }] },
      { id: 'ts-no', shape: 'exception', title: 'Contract for Sale (Personal Right Only)', statutoryRef: 'Sec. 54 Para 5 · Suraj Lamp (2011)', description: 'Creates NO title or charge on property; buyer’s remedy is Specific Performance (SRA) or Sec. 53A shield if registered + possession.' },
      { id: 'ts-2', shape: 'decision', title: 'Tangible Immovable ≥ ₹100 OR Any Intangible Immovable?', statutoryRef: 'Sec. 54 Para 2–3 · Sec. 17 Registration Act', description: 'Intangible property (reversion/easement) or tangible ≥ ₹100 strictly requires Registered Instrument; tangible < ₹100 may be by registered deed OR delivery of possession.', branches: [{ label: 'YES → Mandatory Registered Sale Deed', targetStepId: 'ts-3', tone: 'positive' }, { label: 'Tangible < ₹100 → Registered Deed OR Delivery of Possession', targetStepId: 'ts-3', tone: 'neutral' }] },
      { id: 'ts-3', shape: 'outcome', title: 'END: Completed Sale & Sec. 55 Mutual Obligations', statutoryRef: 'Sec. 54 & 55 TPA · Thota Ganga Laxmi (2010)', description: 'Ownership passes to buyer; Seller owes disclosure of latent defects, title deeds & quiet possession; cannot be unilaterally cancelled!' }
    ]
  },
  {
    id: 'tpa-redemption-flow',
    title: '2. Right of Redemption & Clog Check Flowchart (Sec. 60 TPA)',
    subtitle: 'Mortgage Due → Tender → Clog on Redemption Check → Extinguishment Test → Redemption Decree',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'tr-1', shape: 'terminator', title: 'START: Mortgage Created — Has Principal Money Become Due?', statutoryRef: 'Sec. 60 TPA · Art. 61 Limitation Act (30 Yrs)', description: 'Right to redeem arises ONLY after principal money has become due (unless contract allows earlier redemption).', nextStepId: 'tr-2' },
      { id: 'tr-2', shape: 'decision', title: 'Does Mortgage Deed Contain a "Clog" Preventing Redemption?', statutoryRef: 'Sec. 60 · Seth Ganga Dhar (1958) · Pomal Kanji (1989)', description: 'Check for "once a mortgage, always a mortgage" — clauses converting mortgage to sale on default or unconscionably oppressive 99-year terms.', branches: [{ label: 'YES (Clog Exists) → Clause VOID; Redemption Survives!', targetStepId: 'tr-3', tone: 'positive' }, { label: 'NO → Check Extinguishment', targetStepId: 'tr-3', tone: 'neutral' }] },
      { id: 'tr-3', shape: 'decision', title: 'Has Right of Redemption Been Extinguished by Act of Parties or Court Decree?', statutoryRef: 'Sec. 60 Proviso · Narandas Karsondas (1977)', description: 'Extinguished ONLY by: (1) Subsequent independent registered conveyance by parties, OR (2) Final decree of Foreclosure / Confirmed Court Sale.', branches: [{ label: 'YES (Extinguished) → Redemption Barred', targetStepId: 'tr-bar', tone: 'negative' }, { label: 'NO (Still Alive) → Mortgagor / Co-Mortgagor / Puisne Mortgagee Redeems', targetStepId: 'tr-ok', tone: 'positive' }] },
      { id: 'tr-bar', shape: 'exception', title: 'Redemption Lawfully Extinguished', statutoryRef: 'Sec. 60 Proviso · O.34 CPC', description: 'Once foreclosure final decree or registered conveyance u/s 69 completes, redemption ends.' },
      { id: 'tr-ok', shape: 'outcome', title: 'END: Redemption Decreed (Sec. 60 + Order XXXIV Rules 7–8 CPC)', statutoryRef: 'Sec. 60, 60A & 91 TPA · O.34 CPC', description: 'Upon payment/tender of mortgage money, mortgagee MUST return title deeds, deliver possession & execute re-transfer (no partial redemption unless mortgagee acquired part share).' }
    ]
  },
  {
    id: 'tpa-enforcement-flow',
    title: '3. 6-Type Mortgage Enforcement Flowchart (TPA Sec. 67–69 vs SARFAESI)',
    subtitle: 'Matching Default to Exact Statutory Remedy: Foreclosure vs Court Sale vs Possession vs Private Sale',
    localRuleNote: 'SARFAESI Act, 2002 (Sec. 13(4) non-court enforcement) applies ONLY to secured creditors (Banks/Financial Institutions) for eligible NPAs — NEVER to private individual mortgagees under TPA!',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'te-1', shape: 'terminator', title: 'START: Mortgagor Defaults After Mortgage Money Becomes Due', statutoryRef: 'Sec. 67, 68, 69 TPA · Order XXXIV CPC', description: 'Identify exact mortgage type under Sec. 58(b)–(g) before selecting judicial remedy.', nextStepId: 'te-2' },
      { id: 'te-2', shape: 'decision', title: 'Which Statutory Mortgage Type Applies?', statutoryRef: 'Sec. 58 & Sec. 67 TPA', description: 'Each mortgage type carries a strictly distinct statutory remedy — never mix foreclosure and sale!', branches: [{ label: 'Simple (58b) / Title Deeds (58f) / English (58e) → COURT SALE ONLY (O.34)', targetStepId: 'te-sale', tone: 'positive' }, { label: 'Conditional Sale (58c) → FORECLOSURE ONLY (Debars Redemption)', targetStepId: 'te-fore', tone: 'neutral' }, { label: 'Usufructuary (58d) → RETAIN POSSESSION (Neither Sale nor Foreclosure!)', targetStepId: 'te-usu', tone: 'negative' }, { label: 'Anomalous (58g) → Strictly Per Contract Terms (Sec. 98)', targetStepId: 'te-sale', tone: 'neutral' }] },
      { id: 'te-sale', shape: 'process', title: 'Suit for Sale (Sec. 67 + O.34 R.4–5 CPC) or Narrow Private Sale (Sec. 69)', statutoryRef: 'Sec. 67 & Sec. 69 TPA', description: 'Preliminary decree → Final decree for sale → Auction → Satisfaction. Private sale without court u/s 69 permitted ONLY in 3 narrow cases (English mortgage non-Hindu/Muslim, Govt. mortgagee, or notified towns Chennai/Kolkata/Mumbai with express deed power).' },
      { id: 'te-fore', shape: 'process', title: 'Suit for Foreclosure (Sec. 67 + O.34 R.2–3 CPC)', statutoryRef: 'Sec. 67(a) TPA', description: 'Preliminary decree giving time to pay → Final decree debarring mortgagor permanently from redeeming.' },
      { id: 'te-usu', shape: 'outcome', title: 'Usufructuary Remedy: Continue Enjoyment Until Debt Paid', statutoryRef: 'Sec. 67(a) & 68 TPA', description: 'Usufructuary mortgagee CANNOT sue for foreclosure or sale (can sue for money u/s 68 ONLY if dispossessed or security destroyed by mortgagor’s default).' }
    ]
  },
  {
    id: 'tpa-lease-flow',
    title: '4. Lease Creation, Determination (Sec. 111), Waiver (112) & Holding Over (116)',
    subtitle: 'Registration Check → 8 Determination Modes → Forfeiture Waiver/Relief → Holding Over vs TN RRLT Act 2017',
    localRuleNote: 'Tamil Nadu Urban Tenancies: TN RRLT Act, 2017 requires mandatory written registered tenancy agreement (Sec. 4), routes eviction exclusively to Rent Court (Sec. 21), and bars Civil Court jurisdiction (Sec. 40).',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'tl-1', shape: 'decision', title: 'Is Lease Year-to-Year, Exceeding 1 Year, or Reserving Yearly Rent?', statutoryRef: 'Sec. 107 TPA · Anthony v. K.C. Ittoop (2000)', description: 'Check statutory registration mandate.', branches: [{ label: 'YES → Mandatory Registered Instrument (Both Parties Sign)', targetStepId: 'tl-2', tone: 'positive' }, { label: 'NO (≤1 yr / Month-to-Month) → Registered Deed OR Oral + Delivery', targetStepId: 'tl-2', tone: 'neutral' }] },
      { id: 'tl-2', shape: 'process', title: 'Determination of Lease (8 Modes u/s 111)', statutoryRef: 'Sec. 111(a)–(h) TPA', description: '(a) Efflux of time, (b) Happening of event, (c) Termination of lessor’s interest, (d) Merger, (e) Express Surrender, (f) Implied Surrender, (g) Forfeiture (breach/denial of title/insolvency + written notice!), (h) Quit Notice u/s 106.', nextStepId: 'tl-3' },
      { id: 'tl-3', shape: 'decision', title: 'In Forfeiture: Did Lessor Waive (Sec. 112) or Tenant Tender Arrears (Sec. 114)?', statutoryRef: 'Sec. 112 & Sec. 114 TPA', description: 'Accepting rent falling due AFTER forfeiture = Waiver (Sec. 112). For non-payment forfeiture, tendering arrears + interest + costs in court grants Relief Against Forfeiture (Sec. 114).', branches: [{ label: 'YES (Waived / Relieved) → Lease Continues!', targetStepId: 'tl-4', tone: 'positive' }, { label: 'NO → Check Holding Over u/s 116', targetStepId: 'tl-4', tone: 'neutral' }] },
      { id: 'tl-4', shape: 'outcome', title: 'END: Holding Over (Sec. 116) vs Tenant at Sufferance', statutoryRef: 'Sec. 116 TPA', description: 'Remaining in possession WITH lessor’s assent (accepting rent) = Holding Over (renewed month-to-month/year-to-year); WITHOUT assent = Tenant at Sufferance (liable for mesne profits).' }
    ]
  },
  {
    id: 'tpa-gift-flow',
    title: '5. Valid Gift, Acceptance, Registration & Revocation Flowchart (Secs. 122–129)',
    subtitle: 'Existing Property → Lifetime Acceptance → Registered + 2 Witnesses → Revocation Bar',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'tg-1', shape: 'decision', title: 'Existing Property + Voluntary Transfer Without Consideration + Muslim Hiba Check?', statutoryRef: 'Sec. 122, 124, 129 TPA', description: 'Gift of future property is VOID (Sec. 124). Sec. 129 exempts Muslim Hiba from TPA Chapter VII!', branches: [{ label: 'MUSLIM HIBA → Oral Gift + Possession Valid (Exempt u/s 129)', targetStepId: 'tg-ok', tone: 'neutral' }, { label: 'TPA GIFT → Check Acceptance & Formalities', targetStepId: 'tg-2', tone: 'positive' }] },
      { id: 'tg-2', shape: 'process', title: 'Acceptance in Donor’s Lifetime (Sec. 122) + Mode of Transfer (Sec. 123)', statutoryRef: 'Sec. 122–123 · Renikuntla Rajamma (2014)', description: 'Donee (even minor for non-onerous gift: K. Balakrishnan) MUST accept before donor dies. Immovable (ANY value) = Registered Deed signed by donor + 2 attesting witnesses (possession NOT mandatory). Movable = Registered Deed OR Delivery.', nextStepId: 'tg-3' },
      { id: 'tg-3', shape: 'decision', title: 'Can Completed Gift Be Revoked u/s 126?', statutoryRef: 'Sec. 126 TPA · Thota Ganga Laxmi (2010)', description: 'Revocable ONLY on agreed contingency not solely at donor’s will, or contract-vitiating fraud/coercion/undue influence. Unilateral cancellation deed is VOID!', branches: [{ label: 'Sec. 126 Ground Proved → Court Cancels Gift u/s 31 SRA', targetStepId: 'tg-ok', tone: 'negative' }, { label: 'No Sec. 126 Ground → Gift Irrevocable (Onerous 127 / Universal 128 apply)', targetStepId: 'tg-ok', tone: 'positive' }] },
      { id: 'tg-ok', shape: 'outcome', title: 'END: Gift Complete & Indefeasible', statutoryRef: 'Secs. 122–129 TPA', description: 'Title vests irrevocably in donee; Universal Donee (Sec. 128) is liable for donor’s existing debts up to value of gifted estate.' }
    ]
  },
  {
    id: 'tpa-actionable-flow',
    title: '6. Actionable Claim Transfer & Enforcement Flowchart (Secs. 130–137)',
    subtitle: 'Transferability → Written Signed Instrument → Notice to Debtor → Enforcement Subject to Equities',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      { id: 'ta-1', shape: 'decision', title: 'Is the Claim an "Actionable Claim" u/s 3 TPA?', statutoryRef: 'Sec. 3 & Sec. 6(e) TPA', description: 'Unsecured debt or beneficial interest in movable property not in possession (NOT mortgage debt, decree, or mere right to sue for damages).', branches: [{ label: 'NO → Governed by Sec. 6(e) Bar or Mortgage/CPC Rules', targetStepId: 'ta-bar', tone: 'negative' }, { label: 'YES → Execute Written Signed Instrument (Sec. 130)', targetStepId: 'ta-2', tone: 'positive' }] },
      { id: 'ta-bar', shape: 'exception', title: 'Not Transferable as Actionable Claim', statutoryRef: 'Sec. 6(e) & Sec. 136 TPA', description: 'Mere right to sue for unliquidated damages cannot be transferred; Judges/Advocates/Court Officers barred from buying actionable claims (Sec. 136).' },
      { id: 'ta-2', shape: 'document', title: 'Written Signed Instrument (No Registration Required!)', statutoryRef: 'Sec. 130 & Sec. 131 TPA', description: 'Rights & remedies vest immediately upon execution of signed instrument; written Notice u/s 131 binds debtor so debtor cannot discharge debt by paying original creditor.', nextStepId: 'ta-3' },
      { id: 'ta-3', shape: 'outcome', title: 'END: Transferee Enforces Claim in Own Name (Subject to Equities)', statutoryRef: 'Sec. 130(2), 132 & 133 TPA', description: 'Transferee sues in own name without joining transferor, subject to all set-offs/equities existing on transfer date (Sec. 132).' }
    ]
  }
];

export const TPA_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'tpa-dt-transfer',
    title: 'A. Valid Inter Vivos Transfer Decision Tree (Secs. 5–10 & 54 TPA)',
    materialFacts: 'A Hindu expectant heir executes an unregistered agreement transferring his future expectancy in his living uncle’s land for ₹2 Lakh, with a clause prohibiting the buyer from ever reselling the land.',
    legalIssue: 'Whether the transaction validly transfers property, and what is the effect of the non-alienation clause.',
    applicableProvision: 'Sections 5, 6(a), 7, 10 & 54 TPA 1882',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Living transferor & transferee (Sec. 5)', '2. Transferable existing property — NOT Spes Successionis (Sec. 6(a))', '3. Competency u/s 7 + Registration u/s 54', '4. No absolute restraint on alienation (Sec. 10)'],
    burdenOfProof: 'Transferee asserting title must prove valid registered transfer of transferable property.',
    evidenceRequired: ['Registered conveyance deed & title chain showing transferor’s present ownership'],
    availableDefences: ['Sec. 43 Feeding the Grant by Estoppel applies ONLY if transferor fraudulently represented PRESENT ownership (Jumma Masjid 1962)'],
    exceptions: ['Sec. 10 allows restraint in Lease for lessor’s benefit'],
    judicialInterpretation: 'Jumma Masjid, Mercara (1962) & Suraj Lamp (2011): Transfer of known Spes Successionis is void u/s 6(a); unregistered agreement transfers no title u/s 54.',
    possibleFindings: [
      { condition: 'Transferee knew seller had only a mere expectancy (Spes Successionis)', finding: 'Transfer is VOID ab initio u/s 6(a) TPA.', consequenceAndRemedy: 'Dismiss title claim; refund consideration u/s 65 Contract Act if applicable.' },
      { condition: 'Valid transfer of existing property with absolute restraint clause', finding: 'Transfer is VALID; restraint clause alone is VOID u/s 10.', consequenceAndRemedy: 'Declare transferee absolute owner free from void restraint.' }
    ]
  },
  {
    id: 'tpa-dt-mortgage',
    title: 'B. Mortgage Classification Decision Tree (Sec. 58(b)–(g) TPA)',
    materialFacts: 'Debtor executes a registered sale deed for ₹5 Lakh containing a stipulation in the SAME deed that if ₹5 Lakh is repaid within 3 years, the buyer shall reconvey the house; no personal covenant to repay is included.',
    legalIssue: 'Whether the transaction is an Outright Sale with Condition of Repurchase or a Mortgage by Conditional Sale u/s 58(c), and what remedy applies on default.',
    applicableProvision: 'Section 58(c) Proviso & Section 67 TPA 1882',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Ostensible sale of immovable property', '2. Condition of voidness/reconveyance on repayment', '3. Condition MUST be embodied in the SAME document (Proviso to Sec. 58(c))', '4. Debtor-creditor relationship & inadequate price test (Chunchun Jha 1954)'],
    burdenOfProof: 'Party asserting a single-deed ostensible sale is an outright sale bears burden to rebut Sec. 58(c) presumption.',
    evidenceRequired: ['Registered deed showing repurchase condition in same instrument + market value comparison'],
    availableDefences: ['If repurchase agreement is in a SEPARATE deed, it can NEVER be a mortgage by conditional sale u/s 58(c) Proviso!'],
    exceptions: ['Anomalous mortgage if combined with personal covenant'],
    judicialInterpretation: 'Chunchun Jha v. Ebadat Ali (1954): If condition is in a separate document, transaction is NOT a Sec. 58(c) mortgage; if in same document, courts examine intention & debtor-creditor relationship.',
    possibleFindings: [
      { condition: 'Condition in SAME deed + debtor-creditor relationship established', finding: 'Classified as Mortgage by Conditional Sale u/s 58(c).', consequenceAndRemedy: 'Debtor retains Sec. 60 Right of Redemption; Mortgagee’s ONLY remedy u/s 67 is Suit for Foreclosure.' },
      { condition: 'Condition in SEPARATE deed', finding: 'Outright Sale with option to repurchase (NOT Sec. 58(c) mortgage).', consequenceAndRemedy: 'Time is of essence for repurchase option; no Sec. 60 redemption right.' }
    ]
  },
  {
    id: 'tpa-dt-redemption',
    title: 'C. Right of Redemption & Clog Decision Tree (Sec. 60 TPA)',
    materialFacts: 'In a usufructuary mortgage for ₹1 Lakh, the deed bars redemption for 99 years and authorizes the mortgagee to demolish and rebuild at mortgagor’s expense before redemption.',
    legalIssue: 'Whether the 99-year bar plus rebuilding clause is a void clog on redemption u/s 60.',
    applicableProvision: 'Section 60 TPA r/w Article 61(a) Limitation Act, 1963 (30 Years)',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Valid subsisting mortgage', '2. Mortgage money due or unconscionable postponement', '3. Statutory right u/s 60 cannot be fettered by oppressive clogs'],
    burdenOfProof: 'Mortgagor proves unconscionable inequality of bargaining power and oppressive terms rendering redemption illusory.',
    evidenceRequired: ['Mortgage deed terms, loan amount vs property value, inflation & bargaining circumstances'],
    availableDefences: ['Reasonable fixed term alone without oppressive/unconscionable terms is not automatically a clog (Seth Ganga Dhar)'],
    exceptions: ['Right extinguished only by subsequent independent act of parties or final court decree'],
    judicialInterpretation: 'Pomal Kanji Govindji (1989) & Seth Ganga Dhar (1958): 99-year postponement paired with onerous rebuilding clauses is a VOID clog; mortgagor may redeem earlier.',
    possibleFindings: [
      { condition: 'Oppressive 99-year term + onerous conditions proven', finding: 'Clause declared VOID as a clog on equity of redemption.', consequenceAndRemedy: 'Pass Preliminary Redemption Decree u/O.34 R.7 CPC.' },
      { condition: 'Short reasonable lock-in period freely bargained between equals', finding: 'Not a clog; suit premature until term expires.', consequenceAndRemedy: 'Dismiss premature suit reserving right to redeem on maturity.' }
    ]
  },
  {
    id: 'tpa-dt-lease',
    title: 'D. Lease Determination, Waiver & Holding Over Decision Tree (Secs. 105–116)',
    materialFacts: 'Commercial tenant occupied a shop under an unregistered 5-year lease deed paying ₹15,000 monthly; after 2 years landlord served a 15-day quit notice u/s 106, but accepted next month’s rent without protest.',
    legalIssue: 'What is the nature of the tenancy under the unregistered 5-year deed, and did accepting rent waive the notice/forfeiture?',
    applicableProvision: 'Sections 106, 107, 111, 112 & 113 TPA (Check TN RRLT Act 2017 applicability!)',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Unregistered >1 yr lease fails 5-yr term u/s 107, creating month-to-month lease (Anthony v. Ittoop 2000)', '2. 15-day notice terminates non-manufacturing lease u/s 106', '3. Accepting rent for post-notice period with intent to treat lease subsisting waives notice (Sec. 113)'],
    burdenOfProof: 'Tenant alleging waiver u/s 113 must prove landlord’s intentional acceptance as rent (not mere damages for use/occupation).',
    evidenceRequired: ['Unregistered deed (collateral purpose only), quit notice, rent receipts post-notice'],
    availableDefences: ['In Tamil Nadu urban areas, check if TN RRLT Act 2017 ousts Civil Court jurisdiction (Sec. 40) and mandates Rent Court eviction u/s 21!'],
    exceptions: ['Sarup Singh Gupta (2006): Mere acceptance of rent as occupation charges after quit notice does not automatically prove waiver u/s 113 without intention'],
    judicialInterpretation: 'Anthony v. K.C. Ittoop (2000): Possession + monthly rent under unregistered 5-yr deed creates valid month-to-month tenancy terminable u/s 106.',
    possibleFindings: [
      { condition: 'TPA applies & no waiver of Sec. 106 notice proved', finding: 'Month-to-month tenancy validly terminated.', consequenceAndRemedy: 'Decree eviction & mesne profits.' },
      { condition: 'TN RRLT Act 2017 governs premises', finding: 'Civil Court jurisdiction barred u/s 40 TN RRLT Act.', consequenceAndRemedy: 'Direct landlord to approach Rent Court u/s 21 TN RRLT Act.' }
    ]
  },
  {
    id: 'tpa-dt-gift',
    title: 'E. Gift Validity & Unilateral Cancellation Decision Tree (Secs. 122–126 TPA)',
    materialFacts: 'Grandmother executes a registered, 2-witness-attested gift deed of her house to her grandson while reserving lifetime right to stay; 2 years later she unilaterally registers a Cancellation Deed before the Sub-Registrar.',
    legalIssue: 'Whether reserving lifetime residence invalidates the gift, and whether the unilateral cancellation deed has legal effect.',
    applicableProvision: 'Sections 122, 123 & 126 TPA r/w Section 31 Specific Relief Act',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: ['1. Voluntary transfer of existing immovable property without consideration', '2. Acceptance during donor’s lifetime (Sec. 122)', '3. Registered instrument signed by donor + 2 attesting witnesses (Sec. 123)', '4. Revocation strictly limited to Sec. 126 grounds via Civil Court'],
    burdenOfProof: 'Donor challenging completed registered gift must prove fraud/coercion/undue influence or agreed Sec. 126 contingency in Civil Court.',
    evidenceRequired: ['Original registered gift deed, attestation proof u/s 67 BSA / 68 IEA, proof of acceptance'],
    availableDefences: ['Gift never accepted during donor’s lifetime → void u/s 122'],
    exceptions: ['Senior Citizens Act 2007 Sec. 23 allows Tribunal to void gift ONLY if deed contained express condition of maintenance & transferee refused (Sudesh Chhikara 2022)'],
    judicialInterpretation: 'Renikuntla Rajamma (2014): Delivery of possession is NOT essential once Sec. 123 is complied with; Thota Ganga Laxmi (2010): Unilateral cancellation deed is VOID non est.',
    possibleFindings: [
      { condition: 'Gift accepted, registered & attested; no Sec. 126 court decree', finding: 'Gift is VALID; unilateral cancellation deed is VOID.', consequenceAndRemedy: 'Declare grandson’s title & strike down unilateral cancellation deed.' },
      { condition: 'Donor proves fraud/undue influence in Civil Court suit u/s 31 SRA', finding: 'Gift validly revoked u/s 126.', consequenceAndRemedy: 'Cancel gift deed by judicial decree.' }
    ]
  }
];

export const TPA_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-tpa-contract-1',
    fromSubjectId: 'tpa',
    fromNodeId: 'tpa-b-transfers',
    fromLabel: 'TPA Sec. 4 & Sec. 7 (Competency & Contract Chapters)',
    relation: 'governed_also_by',
    toSubjectId: 'contract',
    toLabel: 'Indian Contract Act Secs. 10–25 (Capacity, Free Consent, Consideration)',
    legalExplanation: 'Sec. 4 TPA makes chapters relating to contracts part of the Indian Contract Act; Sec. 7 competency to transfer directly borrows Contract Act Sec. 11 (majority & sound mind).',
    sourceReference: 'Sec. 4 & Sec. 7 TPA r/w Sec. 11 Indian Contract Act, 1872'
  },
  {
    id: 'edge-tpa-sra-1',
    fromSubjectId: 'tpa',
    fromNodeId: 'tpa-d-sale',
    fromLabel: 'TPA Sec. 54 Contract for Sale & Sec. 126 Cancellation',
    relation: 'enforceable_through',
    toSubjectId: 'sra',
    toLabel: 'Specific Relief Act Secs. 10, 16, 31 & 34 (Specific Performance & Cancellation)',
    legalExplanation: 'Since Contract for Sale creates no title u/s 54 TPA, buyer enforces it via Specific Performance (Sec. 10 SRA); completed registered deeds can only be cancelled via Civil Court u/s 31 SRA (Thota Ganga Laxmi).',
    sourceReference: 'Sec. 54 & 126 TPA r/w Sec. 10 & 31 Specific Relief Act, 1963'
  },
  {
    id: 'edge-tpa-cpc-1',
    fromSubjectId: 'tpa',
    fromNodeId: 'tpa-e-mortgage',
    fromLabel: 'TPA Secs. 60 & 67 (Redemption, Foreclosure & Sale)',
    relation: 'enforceable_through',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-jurisdiction',
    toLabel: 'CPC Sec. 16 (Immovable Situs) & Order XXXIV (Mortgage Suits)',
    legalExplanation: 'Every suit for foreclosure, sale, or redemption of mortgaged immovable property must be instituted where the property is situate (Sec. 16 CPC) and follows Preliminary + Final Decree procedure under Order XXXIV CPC.',
    sourceReference: 'Sec. 60 & 67 TPA r/w Sec. 16 & Order XXXIV CPC, 1908'
  },
  {
    id: 'edge-tpa-lim-1',
    fromSubjectId: 'tpa',
    fromNodeId: 'tpa-e-mortgage',
    fromLabel: 'TPA Sec. 60 Redemption & Sec. 67 Foreclosure',
    relation: 'restricted_by',
    toSubjectId: 'limitation',
    toLabel: 'Limitation Act Art. 61 (30 Yrs Redemption) & Art. 63 (30 Yrs Foreclosure)',
    legalExplanation: 'Limitation Act prescribes 30 years for mortgagor’s suit to redeem (Art. 61(a)), 30 years for foreclosure (Art. 63(a)), and 12 years to enforce payment of money secured by mortgage (Art. 62).',
    sourceReference: 'Sec. 60 & 67 TPA r/w Arts. 61–63 Limitation Act, 1963'
  },
  {
    id: 'edge-tpa-tnrent-1',
    fromSubjectId: 'tpa',
    fromNodeId: 'tpa-f-lease',
    fromLabel: 'TPA Secs. 105–116 (General Lease & Sec. 106 Quit Notice)',
    relation: 'determined_under',
    toSubjectId: 'tn-tenancy',
    toLabel: 'TN RRLT Act, 2017 (Sec. 4 Agreement, Sec. 21 Eviction, Sec. 40 Bar)',
    legalExplanation: 'For residential/commercial urban tenancies in Tamil Nadu covered by TN RRLT Act 2017, statutory Rent Court eviction grounds (Sec. 21) and Civil Court bar (Sec. 40) override general TPA Sec. 106 eviction suits.',
    sourceReference: 'Secs. 105–116 TPA r/w Secs. 4, 21 & 40 TN RRLT Act, 2017'
  }
];
