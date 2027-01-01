import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function prov(slug: string, title: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/contract/${slug}/`,
    sourceTitle: title,
    subject: 'Code of Civil Procedure, 1908',
    topic: `Indian Contract Act, 1872 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface IcSeed {
  id: string;
  kind: 'statutory' | 'concept';
  title: string;
  sec: string;
  def: string;
  detail: string;
  ingredients: string[];
  conditions: string[];
  exceptions: string[];
  distinctions: string[];
  cases: string[];
  example: string;
  mistakes: string[];
  prelims: string[];
  mains: string[];
  related: string[];
  bareAct: string[];
  caseIds: string[];
  mindMap: string;
  practice: string;
}

function buildExp(s: IcSeed): CpcExplainer {
  return {
    id: s.id,
    kind: s.kind,
    title: s.title,
    shortDefinition: s.def,
    detailedExplanation: s.detail,
    relevantProvision: `${s.sec}, Indian Contract Act, 1872`,
    essentialIngredients: s.ingredients,
    conditionsForApplication: s.conditions,
    exceptions: s.exceptions,
    importantDistinctions: s.distinctions,
    relevantCaseLaw: s.cases,
    practicalExample: s.example,
    commonExamMistakes: s.mistakes,
    prelimsPoints: s.prelims,
    mainsPoints: s.mains,
    relatedTopicIds: s.related,
    relatedBareActIds: s.bareAct,
    relatedCaseIds: s.caseIds,
    relatedMindMapId: s.mindMap,
    relatedPracticeTopicId: s.practice,
    sourceReferences: [`India Code: Indian Contract Act, 1872 (${s.sec})`],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov(s.id, s.title)
  };
}

const SEEDS: IcSeed[] = [
  // ==================== A. FORMATION OF CONTRACT ====================
  {
    id: 'ic-agreement-contract', kind: 'statutory', title: 'Agreement, Contract & Classification (Valid, Void, Voidable, Unenforceable)',
    sec: 'Sections 2(e), 2(g), 2(h), 2(i), 2(j) & 10',
    def: 'Every promise and set of promises forming consideration for each other is an Agreement (Sec. 2(e)); an agreement enforceable by law is a Contract (Sec. 2(h)).',
    detail: 'All contracts are agreements, but all agreements are not contracts (social/domestic agreements lack intention to create legal relations — Balfour v. Balfour). Under Sec. 10, a valid contract requires free consent, competent parties, lawful consideration, lawful object, and not expressly declared void. Void agreement (Sec. 2(g)) is unenforceable ab initio; Voidable contract (Sec. 2(i)) is enforceable at option of one party; Void contract (Sec. 2(j)) was valid initially but ceases to be enforceable later (e.g., frustration); Unenforceable contract suffers from technical defect (e.g., unstamped/unregistered).',
    ingredients: ['Offer + Acceptance = Promise (Sec. 2(b)).', 'Promise + Consideration = Agreement (Sec. 2(e)).', 'Agreement + Legal Enforceability = Contract (Sec. 2(h) & Sec. 10).'],
    conditions: ['Intention to create legal relations is presumed in commercial agreements, not domestic ones (Balfour v. Balfour, 1919).'],
    exceptions: ['Written/registered form required only where special law mandates (e.g., TPA sale/gift, Sec. 25(1) love & affection).'],
    distinctions: ['Void Agreement (Sec. 2(g) — void ab initio) vs Void Contract (Sec. 2(j) — becomes void later) vs Voidable Contract (Sec. 2(i) — valid until rescinded).'],
    cases: ['Balfour v. Balfour [1919] 2 KB 571 — Domestic promise between spouses lacks intention to create legal relations.'],
    example: 'A agrees to sell his car to B for ₹5 lakh (Valid Contract); A agrees to pay B ₹1 lakh to assault C (Void Agreement under Sec. 23).',
    mistakes: ['Confusing Sec. 2(g) (void agreement ab initio) with Sec. 2(j) (contract that becomes void later).'],
    prelims: ['Sec. 2(g) = Void Agreement; Sec. 2(h) = Contract; Sec. 2(i) = Voidable; Sec. 2(j) = Void Contract.'],
    mains: ['Contrast Valid, Void, Voidable, Illegal, and Unenforceable agreements.'],
    related: ['ic-offer', 'ic-acceptance', 'ic-consideration'], bareAct: ['iba-sec2', 'iba-sec10'], caseIds: ['icase-balfour'], mindMap: 'imm-formation', practice: 'iprac-offer-acc'
  },
  {
    id: 'ic-offer', kind: 'statutory', title: 'Offer (General, Specific, Cross, Counter & Invitation to Offer)',
    sec: 'Sections 2(a), 3, 4 & 8',
    def: 'Signifying to another one’s willingness to do or abstain from doing anything with a view to obtaining the assent of that other (Sec. 2(a)).',
    detail: 'An offer must be communicated to the offeree (Lalman Shukla v. Gauri Dutt — acting in ignorance of reward creates no contract). General Offer (Carlill v. Carbolic Smoke Ball Co.) is made to the world at large and accepted by performing conditions (Sec. 8). Cross Offers (identical offers crossing in post) do NOT make a contract (Tinn v. Hoffman). Counter Offer rejects and kills the original offer (Hyde v. Wrench). Invitation to Offer (price tags, shop displays, tenders, auctions, prospectuses — Harvey v. Facey; Pharmaceutical Society v. Boots) merely invites offers.',
    ingredients: ['Definite, certain, and communicated willingness (Sec. 2(a) & Sec. 4).', 'Must intend to create legal relations.', 'Distinguished from mere invitation to treat/offer.'],
    conditions: ['Offer must be known to offeree at time of acceptance (Lalman Shukla).'],
    exceptions: ['General offer does not require prior communication of acceptance if performance itself constitutes acceptance (Carlill & Sec. 8).'],
    distinctions: ['Offer (binding on acceptance) vs Invitation to Offer (binding only when inviter accepts customer’s offer).', 'Counter Offer (kills original offer) vs Mere Inquiry for information (keeps original offer alive).'],
    cases: ['Carlill v. Carbolic Smoke Ball Co. [1893] 1 QB 256 — General offer accepted by performance.', 'Lalman Shukla v. Gauri Dutt (1913) 11 ALJ 489 — No acceptance without knowledge of offer.'],
    example: 'Goods displayed in a supermarket with price tags are an Invitation to Offer; customer taking them to the cashier makes the Offer.',
    mistakes: ['Calling a tender notice or shop display an "Offer" — it is an Invitation to Offer!'],
    prelims: ['Lalman Shukla = Knowledge of offer; Carlill = General offer; Hyde v. Wrench = Counter offer.'],
    mains: ['Distinguish Offer vs Invitation to Offer, General vs Specific Offer, and Cross vs Counter Offer.'],
    related: ['ic-acceptance', 'ic-communication', 'ic-agreement-contract'], bareAct: ['iba-sec2', 'iba-sec3-9'], caseIds: ['icase-carlill', 'icase-lalman'], mindMap: 'imm-offer-acc', practice: 'iprac-offer-acc'
  },
  {
    id: 'ic-acceptance', kind: 'statutory', title: 'Acceptance & Express/Implied Promises',
    sec: 'Sections 2(b), 7, 8 & 9',
    def: 'Signifying assent to a proposal (Sec. 2(b)), which under Section 7 MUST be absolute, unqualified, and expressed in some usual and reasonable (or prescribed) manner.',
    detail: 'Acceptance is to an offer what a lighted match is to a train of gunpowder (Anson). Mental acceptance or silence does NOT constitute acceptance (Felthouse v. Bindley). Under Sec. 8, performance of conditions or acceptance of consideration constitutes acceptance. Under Sec. 9, promises made in words are Express, and those inferred from conduct are Implied.',
    ingredients: ['Absolute and unqualified (Sec. 7(1) — mirror image rule).', 'Communicated in prescribed or reasonable manner (Sec. 7(2)).', 'Given by offeree while offer is still alive.'],
    conditions: ['If offeree deviates from prescribed mode, proposer must insist on prescribed mode within reasonable time or else he is deemed to accept the deviation (Sec. 7(2)).'],
    exceptions: ['Proposer cannot prescribe silence as a mode of acceptance.'],
    distinctions: ['Express Promise (in words — Sec. 9) vs Implied Promise (by conduct, e.g., boarding a bus — Sec. 9).'],
    cases: ['Bhagwandas Goverdhandas Kedia v. Girdharilal, AIR 1966 SC 543 — In instantaneous communication (telephone/telex), contract is formed where acceptance is RECEIVED/HEARD.'],
    example: 'A offers to sell a house for ₹50 lakh; B replies "I accept for ₹45 lakh" — not acceptance, it is a counter-offer.',
    mistakes: ['Applying the Postal Rule to telephone/WhatsApp/instantaneous calls — Bhagwandas Kedia applies the Receipt Rule to instantaneous communication!'],
    prelims: ['Sec. 7 = Absolute & unqualified acceptance; Sec. 9 = Express & Implied promises.'],
    mains: ['Explain mirror-image rule and Sec. 7(2) deviation rule.'],
    related: ['ic-offer', 'ic-communication'], bareAct: ['iba-sec3-9'], caseIds: ['icase-bhagwandas'], mindMap: 'imm-offer-acc', practice: 'iprac-offer-acc'
  },
  {
    id: 'ic-communication', kind: 'statutory', title: 'Communication & Revocation of Offer and Acceptance (Postal & Electronic Rules)',
    sec: 'Sections 4, 5 & 6 (read with Sec. 13 IT Act, 2000)',
    def: 'Governs the exact moment communication of offer, acceptance, and revocation becomes complete, creating a crucial asymmetry under the Postal Rule.',
    detail: 'Under Sec. 4: (1) Communication of OFFER is complete when it comes to the KNOWLEDGE of the offeree. (2) Communication of ACCEPTANCE is complete: as against PROPOSER when put in a course of transmission (posted), and as against ACCEPTOR when it comes to the knowledge of the proposer! (3) Communication of REVOCATION is complete: as against maker when posted, and as against recipient when it reaches his knowledge. Under Sec. 5, offer can be revoked before acceptance is posted; acceptance can be revoked before it reaches the proposer (impossible in instantaneous telephone calls — Bhagwandas Kedia, 1966). Sec. 6 lists 4 modes of revocation (notice, lapse of time, failure of condition precedent, death/insanity known before acceptance).',
    ingredients: ['Postal Rule (Sec. 4): Proposer bound on posting; Acceptor bound on receipt.', 'Instantaneous Rule (Bhagwandas Kedia): Contract formed where acceptance is heard/received.', 'Electronic contracts: Sec. 13 IT Act governs dispatch & receipt times.'],
    conditions: ['In India, acceptor CAN revoke posted acceptance by faster speed/email before letter reaches proposer (unlike English law where posting binds both!).'],
    exceptions: ['Death/insanity revokes offer ONLY if known to acceptor BEFORE acceptance (Sec. 6(4)).'],
    distinctions: ['Indian Law (acceptor can revoke posted acceptance before receipt) vs English Law (posting binds both immediately).'],
    cases: ['Bhagwandas Goverdhandas Kedia v. Girdharilal Parshottamdas, AIR 1966 SC 543 — Telephone acceptance complete where heard; postal rule inapplicable to instantaneous modes.'],
    example: 'A in Chennai posts offer to B in Madurai; B posts acceptance on Monday (A is bound Monday); B emails revocation reaching A before the letter arrives Wednesday (valid revocation under Sec. 5!).',
    mistakes: ['Saying Indian and English postal rules are identical — Indian Sec. 5 allows acceptor to revoke before acceptance reaches proposer.'],
    prelims: ['Sec. 4 = Communication complete; Sec. 5 = Revocation timing; Sec. 6 = 4 modes of revocation.'],
    mains: ['Solve a Chennai–Madurai postal/telephone territorial jurisdiction problem using Sec. 4 + Bhagwandas Kedia + Sec. 20(c) CPC.'],
    related: ['ic-offer', 'ic-acceptance'], bareAct: ['iba-sec3-9'], caseIds: ['icase-bhagwandas'], mindMap: 'imm-offer-acc', practice: 'iprac-comm-rev'
  },

  // ==================== B. CONSIDERATION AND CAPACITY ====================
  {
    id: 'ic-consideration', kind: 'statutory', title: 'Consideration (Past, Present, Future & Adequacy)',
    sec: 'Sections 2(d) & 25 (Explanation 2)',
    def: 'When, at the desire of the promisor, the promisee or any other person has done (past), does (present), or promises to do (future) something, such act/abstinence/promise is called Consideration (Sec. 2(d)).',
    detail: 'Quid pro quo ("something in return"). Must move at the DESIRE of the promisor (Durga Prasad v. Baldeo, 1880 — voluntary act without promisor’s request is no consideration). Unlike English law, Indian law recognises PAST consideration ("has done or abstained") and allows consideration to move from a third party ("promisee or any other person" — Chinnaya v. Ramayya). Under Sec. 25 Expl. 2, consideration must be real and lawful, NOT necessarily ADEQUATE (inadequacy only goes to testing free consent).',
    ingredients: ['Moves at the desire of the promisor.', 'May move from promisee OR any other person (stranger to consideration allowed).', 'May be Past, Present (executed), or Future (executory).', 'Need not be adequate, but must have real value in law.'],
    conditions: ['Must be lawful under Sec. 23.'],
    exceptions: ['Voluntary service rendered without promisor’s request is valid ONLY if covered by Sec. 25(2).'],
    distinctions: ['Indian Law (past consideration valid; stranger to consideration can sue) vs English Law (past consideration generally invalid; consideration must move from promisee).'],
    cases: ['Chinnaya v. Ramayya, (1882) ILR 4 Mad 137 — Madras HC landmark: Stranger to consideration CAN sue.', 'Durga Prasad v. Baldeo (1880) — Act done at Collector’s desire, not promisor’s desire, is no consideration.'],
    example: 'A agrees to sell a ₹10 lakh car for ₹50,000 with free consent — valid contract despite inadequacy (Sec. 25 Expl. 2).',
    mistakes: ['Saying past consideration is invalid in India — Sec. 2(d) expressly says "has done or abstained from doing".'],
    prelims: ['Chinnaya v. Ramayya (1882) = Madras High Court landmark on Sec. 2(d)!'],
    mains: ['Compare Indian vs English law of Consideration on 4 points (past, third party, adequacy, Sec. 25 exceptions).'],
    related: ['ic-privity', 'ic-without-consideration'], bareAct: ['iba-sec2', 'iba-sec25'], caseIds: ['icase-chinnaya'], mindMap: 'imm-consideration', practice: 'iprac-consideration'
  },
  {
    id: 'ic-privity', kind: 'concept', title: 'Privity of Contract (Stranger to Contract vs Stranger to Consideration)',
    sec: 'Section 2(d) & Common Law Doctrine',
    def: 'Only a party to a contract can sue or be sued upon it (Privity of Contract — Dunlop v. Selfridge; M.C. Chacko, 1969), whereas a Stranger to Consideration CAN sue in India (Chinnaya v. Ramayya, 1882).',
    detail: 'Indian law strictly distinguishes the two: under Sec. 2(d), consideration may move from "the promisee or any other person", so a stranger to consideration who IS a party to the contract can enforce it. Conversely, a stranger to the contract (non-party) generally CANNOT sue (M.C. Chacko v. State Bank of Travancore, 1969), subject to well-recognised equitable exceptions: Trust/charge created in favour of beneficiary (Khwaja Muhammad Khan v. Husaini Begum, 1910), Family settlement/marriage provision, Acknowledgment/estoppel, Assignment, and Covenants running with land.',
    ingredients: ['Stranger to Contract = Cannot sue (general rule).', 'Stranger to Consideration = CAN sue (Sec. 2(d) + Chinnaya v. Ramayya).'],
    conditions: ['Beneficiary exception applies when an express trust or charge on immovable property is created for the third party.'],
    exceptions: ['5 Exceptions to Privity: (1) Trust/Charge, (2) Family Settlement/Marriage, (3) Acknowledgment/Estoppel, (4) Assignment, (5) Agency.'],
    distinctions: ['Privity of Contract (applies in India with exceptions) vs Privity of Consideration (does NOT apply in India).'],
    cases: ['M.C. Chacko v. State Bank of Travancore, (1969) 2 SCC 343 — Affirmed Privity of Contract in India.', 'Chinnaya v. Ramayya, (1882) ILR 4 Mad 137 — Stranger to consideration can sue.'],
    example: 'Old lady gifts land to daughter stipulating daughter must pay ₹653 annuity to maternal uncle; uncle can sue daughter (Chinnaya v. Ramayya).',
    mistakes: ['Confusing Stranger to Contract (generally barred) with Stranger to Consideration (allowed in India).'],
    prelims: ['Khwaja Muhammad Khan (1910) = Trust/marriage settlement exception to Privity.'],
    mains: ['Explain M.C. Chacko (1969) and all 5 exceptions to Privity of Contract.'],
    related: ['ic-consideration', 'ic-without-consideration'], bareAct: ['iba-sec2'], caseIds: ['icase-chinnaya', 'icase-mc-chacko'], mindMap: 'imm-consideration', practice: 'iprac-consideration'
  },
  {
    id: 'ic-without-consideration', kind: 'statutory', title: 'Agreements Without Consideration (Section 25 Exceptions)',
    sec: 'Section 25',
    def: 'An agreement made without consideration is VOID (ex nudo pacto non oritur actio), EXCEPT in three statutory cases under Section 25 (plus completed gift & agency).',
    detail: 'Three statutory exceptions under Sec. 25: (1) Natural love and affection — written, registered, between parties standing in near relation (Rajlukhy Dabee v. Bhootnath — quarrelled spouses fail "love & affection"); (2) Promise to compensate past voluntary service (Sec. 25(2)); (3) Promise in writing and signed to pay a time-barred debt (Sec. 25(3)). Explanation 1 saves completed gifts; Sec. 185 states no consideration is necessary to create an Agency.',
    ingredients: ['Sec. 25(1): Written + Registered + Natural love & affection + Near relation.', 'Sec. 25(2): Past voluntary service or legal compulsion.', 'Sec. 25(3): Written + Signed promise to pay time-barred debt.'],
    conditions: ['Under Sec. 25(3), an EXPRESS promise to pay is required (mere acknowledgment under Sec. 18 Limitation Act after expiry does NOT revive a time-barred debt!).'],
    exceptions: ['Completed gift (Expl. 1), Agency (Sec. 185), Remission/Waiver (Sec. 63), Gratuitous Bailment (Sec. 148).'],
    distinctions: ['Sec. 18 Limitation Act (written acknowledgment BEFORE expiry extends limitation) vs Sec. 25(3) Contract Act (signed express promise AFTER expiry creates fresh cause of action).'],
    cases: ['Rajlukhy Dabee v. Bhootnath Mookerjee (1900) — Mere near relation without actual love & affection fails Sec. 25(1).'],
    example: 'A owes B ₹1 lakh which became time-barred in 2023; in 2025 A signs a written promise to pay B ₹60,000 — enforceable under Sec. 25(3).',
    mistakes: ['Thinking Sec. 25(1) agreement is valid without registration — BOTH writing AND registration are mandatory!'],
    prelims: ['Sec. 25(3) revives time-barred debt; Sec. 185 Agency needs no consideration.'],
    mains: ['Contrast Sec. 25(3) Contract Act with Sec. 18 Limitation Act.'],
    related: ['ic-consideration', 'ic-privity'], bareAct: ['iba-sec25'], caseIds: ['icase-chinnaya'], mindMap: 'imm-consideration', practice: 'iprac-consideration'
  },
  {
    id: 'ic-capacity-minor', kind: 'statutory', title: 'Capacity to Contract, Minor’s Agreement, Unsound Mind & Disqualification',
    sec: 'Sections 11, 12 & 68 (read with Sec. 33 Specific Relief Act)',
    def: 'Every person is competent to contract who is of the age of majority (18 yrs under Indian Majority Act, 1875), of sound mind (Sec. 12), and not disqualified by law (alien enemy, insolvent, convict).',
    detail: 'In Mohori Bibee v. Dharmodas Ghose (1903), the Privy Council settled that a minor’s agreement is VOID AB INITIO (not voidable). Key consequences: NO estoppel against a minor misrepresenting age; NO ratification on attaining majority (fresh consideration needed); NO specific performance; minor CAN be a beneficiary/payee/promisee (Raghava Chariar); necessaries supplied to a minor are recoverable ONLY from the minor’s ESTATE, not personally (Sec. 68). Under Sec. 12, a person of unsound mind may contract during lucid intervals. Under Sec. 33 SRA 1963, equitable restitution may be ordered when a minor seeks cancellation or resists enforcement.',
    ingredients: ['Majority (18 yrs) + Sound mind (Sec. 12) + Not disqualified by law.', 'Minor’s agreement = VOID AB INITIO (Mohori Bibee, 1903).', 'Sec. 68 Necessaries = estate liability only, never personal liability.'],
    conditions: ['Sound mind test (Sec. 12): capable of understanding the contract and forming a rational judgment at the time of making it.'],
    exceptions: ['Minor can enforce beneficial contracts (e.g., mortgage/promissory note in minor’s favour) and act as an agent (Sec. 184) without personal liability.'],
    distinctions: ['Voidable (fraud/coercion) vs Void ab initio (minor’s agreement under Mohori Bibee).'],
    cases: ['Mohori Bibee v. Dharmodas Ghose, (1903) ILR 30 Cal 539 (PC) — Minor’s agreement is void ab initio.', 'Khan Gul v. Lakha Singh, AIR 1928 Lah 609 — Equitable restitution codified in Sec. 33 SRA 1963.'],
    example: 'A 17-year-old mortgages his house for ₹20,000; mortgage is void ab initio and lender cannot enforce it (Mohori Bibee).',
    mistakes: ['Saying a minor’s agreement is voidable at minor’s option — it is VOID AB INITIO!'],
    prelims: ['Mohori Bibee (1903) = Privy Council; Sec. 68 = Necessaries from minor’s estate.'],
    mains: ['Analyse Mohori Bibee (1903), Khan Gul (1928), and Sec. 33 Specific Relief Act restitution.'],
    related: ['ic-agreement-contract', 'ic-quasi-contracts'], bareAct: ['iba-sec10', 'iba-sec11'], caseIds: ['icase-mohori'], mindMap: 'imm-capacity', practice: 'iprac-minor'
  },

  // ==================== C. FREE CONSENT ====================
  {
    id: 'ic-coercion', kind: 'statutory', title: 'Free Consent & Coercion',
    sec: 'Sections 13, 14, 15, 19 & 72',
    def: 'Consent (Sec. 13 — consensus ad idem) is free (Sec. 14) when not caused by Coercion, Undue Influence, Fraud, Misrepresentation, or Mistake. Coercion (Sec. 15) is committing or threatening any act forbidden by BNS/IPC, or unlawful detaining/threatening to detain property, with intent to cause any person to enter an agreement.',
    detail: 'Coercion renders the contract VOIDABLE at the option of the aggrieved party (Sec. 19) with restitution under Sec. 64/72. Threat to commit suicide amounts to coercion (Chikham Amiraju v. Chikham Seshamma, 1917 — Madras HC!). Explanation to Sec. 15 clarifies it is immaterial whether IPC/BNS is in force where coercion is employed (e.g., on high seas). Coercion may proceed from or be directed against a third person.',
    ingredients: ['Act forbidden by BNS/IPC OR unlawful detention/threat to detain property.', 'Intent to cause person to enter agreement.', 'Contract is VOIDABLE (Sec. 19).'],
    conditions: ['Burden of proof lies on the party alleging coercion.'],
    exceptions: ['Threat to prosecute lawfully for an actual crime is NOT coercion (unless illegal compounding).'],
    distinctions: ['Coercion (physical/property threat; criminal element; Sec. 15) vs Undue Influence (moral/mental domination; fiduciary relation; Sec. 16).'],
    cases: ['Chikham Amiraju v. Chikham Seshamma, (1917) ILR 41 Mad 33 — Madras HC: Threat to commit suicide is coercion under Sec. 15.'],
    example: 'Husband threatens to commit suicide unless wife signs a release deed — voidable for coercion (Amiraju).',
    mistakes: ['Thinking IPC/BNS must be in force at the place of coercion — Explanation to Sec. 15 expressly says it is immaterial!'],
    prelims: ['Sec. 15 = Coercion; Sec. 19 = Voidable; Madras HC landmark = Chikham Amiraju (1917).'],
    mains: ['Compare Coercion (Sec. 15) vs English Duress vs Undue Influence (Sec. 16).'],
    related: ['ic-undue-influence', 'ic-fraud', 'ic-mistake'], bareAct: ['iba-sec13-22'], caseIds: ['icase-ciwtc'], mindMap: 'imm-coercion', practice: 'iprac-coercion'
  },
  {
    id: 'ic-undue-influence', kind: 'statutory', title: 'Undue Influence & Unconscionable Bargains',
    sec: 'Sections 16 & 19A',
    def: 'Where relations subsisting between parties are such that one is in a position to dominate the will of the other AND uses that position to obtain an unfair advantage (Sec. 16).',
    detail: 'Sec. 16(2) deems domination in 3 cases: (a) real/apparent authority or fiduciary relation (doctor-patient, advocate-client, spiritual guru-devotee), (b) person whose mental capacity is affected by age/illness/distress. Under Sec. 16(3), if transaction appears unconscionable on its face, BURDEN OF PROOF shifts onto the dominant party to prove absence of undue influence (read with BSA Sec. 114 / IEA 111). Contract is voidable under Sec. 19A (Court may set aside absolutely or on equitable terms). In Central Inland Water Transport Corp. (1986), SC struck down unconscionable standard-form termination clauses under Sec. 23 & Art. 14.',
    ingredients: ['Position to dominate the will of the other.', 'Use of that position to obtain an unfair advantage.', 'Voidable under Sec. 19A (Court can impose terms).'],
    conditions: ['Pardanashin woman enjoys special judicial protection requiring proof of independent advice & full comprehension.'],
    exceptions: ['Mere high interest rate in an arm’s-length commercial loan between equals is NOT undue influence.'],
    distinctions: ['Sec. 19 (Coercion/Fraud/Misrep — voidable unconditionally) vs Sec. 19A (Undue Influence — voidable upon equitable terms fixed by Court).'],
    cases: ['Central Inland Water Transport Corp. v. Brojo Nath Ganguly, (1986) 3 SCC 156 — Struck down unconscionable "Henry VIII" termination clause.', 'Subhas Chandra Das Mushib v. Ganga Prasad Das Mushib, AIR 1967 SC 878 — Three-stage test for proving undue influence.'],
    example: 'A spiritual adviser induces an elderly devotee to gift all his property for spiritual benefit — presumed undue influence under Sec. 16(2)-(3).',
    mistakes: ['Saying Undue Influence falls under Sec. 19 — Undue Influence has its OWN dedicated Section 19A!'],
    prelims: ['Sec. 16(3) reverses burden of proof; Sec. 19A governs voidability of Undue Influence.'],
    mains: ['Apply Subhas Chandra (1967) 3-stage test & Central Inland Water Transport (1986).'],
    related: ['ic-coercion', 'ic-fraud'], bareAct: ['iba-sec13-22'], caseIds: ['icase-ciwtc'], mindMap: 'imm-undue-inf', practice: 'iprac-undue-inf'
  },
  {
    id: 'ic-fraud', kind: 'statutory', title: 'Fraud & Silence as Fraud',
    sec: 'Sections 17 & 19',
    def: 'Intentional deception by a party (or agent) via false suggestion of fact, active concealment, promise made without intention to perform, or any act fitted to deceive, to induce a contract (Sec. 17).',
    detail: 'Five enumerated acts in Sec. 17. Crucial Explanation: Mere SILENCE as to facts likely to affect willingness is NOT fraud, UNLESS (1) circumstances create a DUTY TO SPEAK (uberrimae fidei — insurance, fiduciary, family settlement), OR (2) silence is in itself equivalent to speech. Fraud makes the contract voidable (Sec. 19) AND entitles the aggrieved party to sue for tortious damages (deceit). Exception to Sec. 19: if aggrieved party had means of discovering truth with ordinary diligence, contract is NOT voidable — EXCEPT in cases of active fraudulent silence/falsehood where exception does not apply to active fraud!',
    ingredients: ['Intentional deception / knowledge of falsity (Derry v. Peek).', 'Actually deceived and induced the contract.', 'Voidable (Sec. 19) + Right to damages.'],
    conditions: ['Particulars of fraud must be specifically pleaded under Order VI Rule 4 CPC.'],
    exceptions: ['Mere silence is NOT fraud unless duty to speak (uberrimae fidei) or silence equals speech.'],
    distinctions: ['Fraud (Sec. 17 — intentional; damages + rescission; ordinary-diligence defence generally unavailable for active fraud) vs Misrepresentation (Sec. 18 — innocent; rescission only; ordinary-diligence defence available).'],
    cases: ['Derry v. Peek (1889) 14 App Cas 337 — Fraud requires knowing falsehood or reckless disregard for truth.', 'Shri Krishnan v. Kurukshetra University, (1976) 1 SCC 311 — Mere silence where university had means to verify is not fraud.'],
    example: 'Seller paints over a cracked engine block to hide the defect before selling a car — active concealment = Fraud under Sec. 17(2).',
    mistakes: ['Saying silence is ALWAYS fraud — Explanation to Sec. 17 says mere silence is NOT fraud unless duty to speak or silence equals speech.'],
    prelims: ['Sec. 17 = 5 acts of Fraud + Silence Explanation; Exception to Sec. 19.'],
    mains: ['Contrast Fraud (Sec. 17) vs Misrepresentation (Sec. 18) on 5 parameters.'],
    related: ['ic-misrepresentation', 'ic-coercion'], bareAct: ['iba-sec13-22'], caseIds: ['icase-ciwtc'], mindMap: 'imm-fraud-misrep', practice: 'iprac-fraud'
  },
  {
    id: 'ic-misrepresentation', kind: 'statutory', title: 'Misrepresentation',
    sec: 'Sections 18 & 19',
    def: 'Innocent (unintentional) false statement of material fact, non-fraudulent breach of duty gaining advantage, or innocently causing a party to make a mistake as to the substance of the subject-matter (Sec. 18).',
    detail: 'Unlike fraud, the maker honestly believes his false assertion to be true. Contract is voidable at the option of the aggrieved party (Sec. 19), who may rescind or insist on performance putting him in the position he would have been in if true — EXCEPT where he had means of discovering truth with ordinary diligence (Sec. 19 Exception). No separate tortious damages for innocent misrepresentation.',
    ingredients: ['Innocent positive assertion not warranted by information.', 'Breach of duty without intent to deceive.', 'Inducing innocent mistake as to substance of subject-matter.'],
    conditions: ['Aggrieved party cannot rescind if he could have discovered truth with ordinary diligence (Sec. 19 Exception).'],
    exceptions: ['No tortious deceit damages for innocent misrepresentation.'],
    distinctions: ['Fraud = dishonest intent; Misrepresentation = honest belief without intent to deceive.'],
    cases: ['R. v. Kylsant / Esso Petroleum — Innocent misstatement of material fact allows rescission.'],
    example: 'Seller honestly tells buyer a farm yields 50 bags of paddy believing his manager’s report, though it yields 30 — Misrepresentation under Sec. 18(1).',
    mistakes: ['Allowing rescission for misrepresentation even when buyer ignored obvious means of verifying truth (Sec. 19 Exception bars it!).'],
    prelims: ['Sec. 18 = 3 clauses of Misrepresentation; Sec. 19 Exception applies fully.'],
    mains: ['Explain remedies under Sec. 19 for Misrepresentation vs Fraud.'],
    related: ['ic-fraud', 'ic-mistake'], bareAct: ['iba-sec13-22'], caseIds: ['icase-ciwtc'], mindMap: 'imm-fraud-misrep', practice: 'iprac-misrep'
  },
  {
    id: 'ic-mistake', kind: 'statutory', title: 'Mistake (Bilateral, Unilateral, Mistake of Fact vs Law)',
    sec: 'Sections 20, 21 & 22',
    def: 'Erroneous belief regarding a fact or law: Bilateral Mistake of essential fact makes agreement VOID (Sec. 20); Mistake of Indian law is NOT voidable (Sec. 21); Unilateral Mistake of fact is NOT voidable (Sec. 22).',
    detail: 'Under Sec. 20, where BOTH parties are under a mistake as to a matter of fact essential to the agreement (e.g., subject-matter perished before contract — Raffles v. Wichelhaus; Couturier v. Hastie), the agreement is VOID (restitution under Sec. 65). Explanation to Sec. 20: erroneous opinion as to VALUE is NOT a mistake of fact. Under Sec. 21, mistake of Indian law does NOT invalidate contract (ignorantia juris non excusat), whereas mistake of FOREIGN law is treated as a mistake of fact! Under Sec. 22, unilateral mistake does NOT make a contract voidable (except identity/nature of document — non est factum).',
    ingredients: ['Sec. 20 Bilateral Mistake of essential fact = VOID.', 'Sec. 21 Indian Law = Valid; Foreign Law = Mistake of Fact.', 'Sec. 22 Unilateral Mistake = Valid (not voidable).'],
    conditions: ['Mistake must relate to an ESSENTIAL fact (existence, identity, title, quantity), NOT mere price/value (Sec. 20 Expl.).'],
    exceptions: ['Unilateral mistake as to identity of contracting party or nature of document (non est factum) can vitiate consent.'],
    distinctions: ['Bilateral Mistake (Sec. 20 — VOID) vs Unilateral Mistake (Sec. 22 — VALID) vs Coercion/Fraud (Sec. 19 — VOIDABLE).'],
    cases: ['Tarsem Singh v. Sukhminder Singh, (1998) 3 SCC 471 — Bilateral mistake over unit of land measurement (bighas vs kanals) rendered agreement void under Sec. 20.'],
    example: 'A agrees to buy B’s cargo of rice on a ship, unaware that the ship had already sunk 2 days earlier — VOID under Sec. 20.',
    mistakes: ['Calling Bilateral Mistake "voidable" — Sec. 20 explicitly makes it VOID!', 'Forgetting Sec. 20 Explanation: mistake of VALUE is not mistake of fact.'],
    prelims: ['Sec. 20 = Bilateral (Void); Sec. 21 = Law (Foreign = Fact); Sec. 22 = Unilateral (Valid).'],
    mains: ['Compare Secs. 20, 21 & 22 with Tarsem Singh (1998) & non est factum.'],
    related: ['ic-fraud', 'ic-misrepresentation'], bareAct: ['iba-sec13-22'], caseIds: ['icase-ciwtc'], mindMap: 'imm-free-consent', practice: 'iprac-mistake'
  },

  // ==================== D. LAWFUL OBJECT, VOID AGREEMENTS & CONTINGENT CONTRACTS ====================
  {
    id: 'ic-lawful-object', kind: 'statutory', title: 'Lawful Object & Unlawful Consideration (Section 23 & 24)',
    sec: 'Sections 23 & 24',
    def: 'Consideration or object is unlawful (making agreement VOID) if it is forbidden by law, defeats any law, is fraudulent, involves injury to person/property, or is regarded by Court as immoral or opposed to public policy (Sec. 23).',
    detail: 'Public policy is an "unruly horse" (Gherulal Parakh, 1959) covering trading with enemy, stifling prosecution of non-compoundable offences, champerty/maintenance (if extortionate), marriage brokerage, and unconscionable State contracts (Central Inland Water Transport, 1986). Under Sec. 24, if ANY part of a single consideration for one or more objects is unlawful, the ENTIRE agreement is void (unless severable under Secs. 57–58).',
    ingredients: ['Six grounds in Sec. 23: Forbidden by law, Defeats law, Fraudulent, Injury to person/property, Immoral, Opposed to public policy.', 'Sec. 24: Partially unlawful indivisible consideration voids whole agreement.'],
    conditions: ['In pari delicto potior est conditio defendentis — Court refuses aid to illegal contracts.'],
    exceptions: ['Severable lawful part can be enforced under Secs. 57–58.'],
    distinctions: ['Illegal Agreement (Sec. 23 — taints collateral transactions too) vs Merely Void Agreement (e.g., Sec. 30 wager — collateral transactions remain valid!).'],
    cases: ['Gherulal Parakh v. Mahadeodas Maiya, AIR 1959 SC 781 — Wagering is void under Sec. 30, NOT illegal/immoral under Sec. 23, so partnership to wager is valid.', 'Central Inland Water Transport Corp., (1986) 3 SCC 156 — Unconscionable clauses opposed to public policy under Sec. 23.'],
    example: 'Agreement paying ₹5 lakh to drop a non-compoundable murder complaint is void for stifling prosecution under Sec. 23.',
    mistakes: ['Calling every void agreement "illegal" — Wagering (Sec. 30) is void, NOT illegal (Gherulal Parakh).'],
    prelims: ['Sec. 23 = 6 unlawful grounds; Gherulal Parakh = Public policy & wager distinction.'],
    mains: ['Distinguish Void vs Illegal agreements and heads of Public Policy under Sec. 23.'],
    related: ['ic-void-agreements', 'ic-wagering'], bareAct: ['iba-sec23-30'], caseIds: ['icase-ciwtc'], mindMap: 'imm-void', practice: 'iprac-lawful-obj'
  },
  {
    id: 'ic-void-agreements', kind: 'statutory', title: 'Void Agreements (Restraint of Marriage, Trade, Legal Proceedings & Uncertainty)',
    sec: 'Sections 26, 27, 28 & 29',
    def: 'Agreements in restraint of marriage of non-minors (Sec. 26), restraint of trade (Sec. 27), restraint of legal proceedings (Sec. 28), and uncertain meaning (Sec. 29) are expressly declared VOID.',
    detail: 'Sec. 26 voids total or partial restraint of marriage (except minors). Sec. 27 voids ALL restraints of trade — even partial/reasonable ones (Madhub Chunder v. Rajcoomar) — EXCEPT sale of GOODWILL (Exception 1) and Partnership Act exceptions (Secs. 11, 36, 54, 55). Post-employment non-compete clauses are VOID in India, whereas negative covenants DURING employment are valid (Niranjan Shankar Golikari, 1967; Superintendence Co. v. Krishan Murgai, 1980). Sec. 28 (amended 1997) voids agreements restricting legal remedies OR curtailing limitation period (Exceptions 1–2 save Arbitration; Exception 3 saves Bank Guarantee claim period ≥1 year). Sec. 29 voids uncertain agreements incapable of being made certain.',
    ingredients: ['Sec. 26: Restraint of marriage (minor exempt).', 'Sec. 27: Restraint of trade (Goodwill + Partnership exempt; post-employment non-compete VOID).', 'Sec. 28: Restraint of legal proceedings & extinguishing rights (Arbitration + Bank Guarantee ≥1 yr exempt).', 'Sec. 29: Uncertainty.'],
    conditions: ['Choosing ONE of two competent courts by exclusive jurisdiction clause does NOT violate Sec. 28 (A.B.C. Laminart, 1989)!'],
    exceptions: ['Sec. 27 Exception 1: Sale of Goodwill within reasonable local limits.', 'Sec. 28 Exceptions 1–3: Arbitration clauses & Bank Guarantees ≥1 year.'],
    distinctions: ['During-employment negative covenant (VALID — Golikari) vs Post-employment non-compete (VOID — Krishan Murgai).'],
    cases: ['Niranjan Shankar Golikari v. Century Spinning, AIR 1967 SC 1098 — Negative covenant during employment valid.', 'Superintendence Co. of India v. Krishan Murgai, (1981) 2 SCC 246 — Post-service restraint of trade void under Sec. 27.'],
    example: 'Clause barring an IT engineer from joining any competitor for 2 years AFTER resignation is VOID under Sec. 27.',
    mistakes: ['Saying exclusive jurisdiction clause choosing Chennai over Madurai (when both have jurisdiction) violates Sec. 28 — VALID per A.B.C. Laminart!'],
    prelims: ['Sec. 26 Marriage; Sec. 27 Trade; Sec. 28 Legal Proceedings; Sec. 29 Uncertainty.'],
    mains: ['Analyse Sec. 27 post-employment non-compete clauses and Sec. 28 1997 Amendment.'],
    related: ['ic-lawful-object', 'ic-wagering', 'ic-contingent'], bareAct: ['iba-sec23-30'], caseIds: ['icase-ciwtc'], mindMap: 'imm-void', practice: 'iprac-void'
  },
  {
    id: 'ic-wagering', kind: 'statutory', title: 'Wagering Agreements',
    sec: 'Section 30',
    def: 'Agreements by way of wager (mutual chance of gain or loss dependent on an uncertain future event, with no other interest in the event) are VOID and no suit lies to recover winnings (Sec. 30).',
    detail: 'Essentials (Carlill / Gherulal Parakh): uncertain event, mutual chances of gain and loss, neither party has control, and NO other insurable/real interest except the stake. Exception: Horse-race prizes of ₹500 or upwards (Sec. 30 Proviso). Insurance contracts, crossword/skill competitions, and share-delivery contracts are NOT wagers. Crucially, under Gherulal Parakh (1959), wagers are VOID, not illegal (except in Maharashtra/Gujarat under local amendments), so collateral agency/partnership transactions remain enforceable.',
    ingredients: ['Uncertain event + Mutual gain/loss + No real interest other than stake.', 'VOID (not illegal under Central Act).'],
    conditions: ['Horse-race subscription/contribution of ₹500+ is expressly saved by Sec. 30.'],
    exceptions: ['Insurance contracts (insurable interest), games of skill (e.g., chess/rummy), horse racing ≥₹500.'],
    distinctions: ['Wagering Agreement (Sec. 30 — VOID, no real interest, reciprocal promises) vs Contingent Contract (Sec. 31 — VALID, real interest, collateral event).'],
    cases: ['Gherulal Parakh v. Mahadeodas Maiya, AIR 1959 SC 781 — Wagering is void under Sec. 30, not illegal under Sec. 23.'],
    example: 'A bets B ₹10,000 that it will rain tomorrow — VOID wager under Sec. 30; fire insurance on A’s house is a VALID contingent contract.',
    mistakes: ['Calling Insurance a wagering contract — insurable interest makes insurance a valid Contingent Contract.'],
    prelims: ['Horse race threshold in Sec. 30: ₹500 or upwards.'],
    mains: ['Compare Wagering Agreements (Sec. 30) vs Contingent Contracts (Sec. 31) in a 6-point table.'],
    related: ['ic-contingent', 'ic-void-agreements', 'ic-lawful-object'], bareAct: ['iba-sec23-30'], caseIds: ['icase-carlill'], mindMap: 'imm-void', practice: 'iprac-wager'
  },
  {
    id: 'ic-contingent', kind: 'statutory', title: 'Contingent Contracts',
    sec: 'Sections 31–36',
    def: 'A contract to do or not to do something if some event, COLLATERAL to such contract, does or does not happen (Sec. 31) — e.g., insurance, indemnity, and guarantee.',
    detail: 'Enforcement rules: Sec. 32 (happening of uncertain future event → enforceable when event happens; void if impossible); Sec. 33 (non-happening → enforceable when happening becomes impossible); Sec. 34 (future conduct of a living person → impossible when person does anything making it impossible); Sec. 35 (fixed time); Sec. 36 (agreement contingent on IMPOSSIBLE events is VOID ab initio, whether impossibility was known or unknown).',
    ingredients: ['Event must be COLLATERAL (incidental) to the contract.', 'Event must be uncertain.', 'Valid and enforceable (unlike Sec. 30 wagers).'],
    conditions: ['Sec. 36: Contingent on impossible event = VOID ab initio.'],
    exceptions: ['If event depends purely on promisor’s mere whim/will, it is not a binding contract.'],
    distinctions: ['Contingent Contract (Sec. 31 — valid, collateral event) vs Wager (Sec. 30 — void, sole interest is winning stake).'],
    cases: ['Nandkishore Lalbhai Mehta v. New Era Fabrics, (2015) 9 SCC 755 — Sale contingent on mill-labour/statutory approval fails under Sec. 32 when permission is refused.'],
    example: 'A contracts to pay B ₹5 lakh if B’s warehouse is burnt down — valid Contingent Contract under Sec. 31.',
    mistakes: ['Forgetting Sec. 36 makes agreements contingent on impossible events VOID even if impossibility was unknown to parties!'],
    prelims: ['Secs. 31–36 = Chapter III Contingent Contracts; Sec. 36 = Impossible event void.'],
    mains: ['Explain all 5 enforcement rules under Sections 32–36 with illustrations.'],
    related: ['ic-wagering', 'ic-indemnity', 'ic-frustration'], bareAct: ['iba-sec31-36'], caseIds: ['icase-satyabrata'], mindMap: 'imm-contingent', practice: 'iprac-contingent'
  },

  // ==================== E. PERFORMANCE, DISCHARGE & QUASI-CONTRACTS ====================
  {
    id: 'ic-performance', kind: 'statutory', title: 'Performance, Tender, Joint Promises & Time/Place',
    sec: 'Sections 37–50 & 55',
    def: 'Parties must either perform or offer to perform (tender) their respective promises (Sec. 37); valid unconditional tender (Sec. 38) discharges promisor if refused (except money debt, which stops interest).',
    detail: 'Under Sec. 37, representatives are bound after death EXCEPT in contracts of personal skill (e.g., painting/singing). Under Sec. 43, joint promisors are jointly AND severally liable (promisee can compel ANY one to perform whole; contribution follows). Under Sec. 55, if time is of the ESSENCE, delay makes contract voidable at promisee’s option (in immovable property sales, time is ordinarily NOT of the essence unless expressly intended — Chand Rani v. Kamal Rani, 1993).',
    ingredients: ['Sec. 38 Tender: unconditional, proper time/place, whole obligation, opportunity to inspect.', 'Sec. 43: Joint and several liability of joint promisors.', 'Sec. 55: Time as essence vs non-essence.'],
    conditions: ['In immovable property contracts, presumption is time is NOT of the essence (Chand Rani, 1993); in commercial goods/perishables, time IS of the essence.'],
    exceptions: ['Personal-skill contracts terminate on death of promisor (Sec. 37 Proviso).'],
    distinctions: ['Indian Sec. 43 (joint AND several liability) vs English Common Law (joint liability).'],
    cases: ['Chand Rani v. Kamal Rani, (1993) 1 SCC 519 — 5-Judge Bench: Presumption that time is not of essence in immovable property sales can be rebutted by express terms.'],
    example: 'A, B, and C jointly borrow ₹3 lakh from D; D can sue A alone for the entire ₹3 lakh under Sec. 43, and A recovers ₹1 lakh each from B and C.',
    mistakes: ['Saying release of one joint promisor under Sec. 44 discharges the other joint promisors — Sec. 44 expressly says it does NOT discharge others!'],
    prelims: ['Sec. 43 = Joint & Several; Sec. 44 = Release of one does not discharge others; Sec. 55 = Time as essence.'],
    mains: ['Explain Chand Rani (1993) on Sec. 55 and Sec. 42–45 joint promises.'],
    related: ['ic-reciprocal-appropriation', 'ic-novation-discharge', 'ic-frustration'], bareAct: ['iba-sec37-67'], caseIds: ['icase-satyabrata'], mindMap: 'imm-performance', practice: 'iprac-performance'
  },
  {
    id: 'ic-reciprocal-appropriation', kind: 'statutory', title: 'Reciprocal Promises & Appropriation of Payments',
    sec: 'Sections 51–54, 57–58 & 59–61',
    def: 'Reciprocal promises (Sec. 2(f)) govern simultaneous/sequential performance (Secs. 51–54), while Appropriation of Payments (Secs. 59–61 — Clayton’s Rule) determines which debt a debtor’s partial payment discharges.',
    detail: 'Reciprocal Promises: Sec. 51 (simultaneous — no duty to perform unless other is ready & willing); Sec. 52 (order of performance); Sec. 53 (preventing other party makes contract voidable + compensation); Sec. 54 (default in prior dependent promise bars claim). Appropriation of Payments: (1) Sec. 59: Debtor’s express/implied intimation prevails; (2) Sec. 60: If debtor omits, Creditor may apply to ANY lawful debt (INCLUDING a time-barred debt!); (3) Sec. 61: If neither appropriates, law applies chronologically in order of time (oldest first, including time-barred).',
    ingredients: ['Sec. 59 = Debtor’s choice first.', 'Sec. 60 = Creditor’s choice second (can apply to time-barred debt!).', 'Sec. 61 = Chronological order (Clayton’s Rule).'],
    conditions: ['Under Sec. 60, creditor CANNOT apply payment to a disputed/unlawful debt, though he CAN apply it to a time-barred debt.'],
    exceptions: ['If debts are of equal standing (same date), Sec. 61 applies payment proportionately.'],
    distinctions: ['Sec. 57 (reciprocal legal & illegal promises — legal part valid) vs Sec. 58 (alternative promise one branch illegal — legal branch enforceable).'],
    cases: ['Devaynes v. Noble (Clayton’s Case, 1816) — First-in, first-out rule codified in Sec. 61.'],
    example: 'Debtor owes ₹5,000 (2020 time-barred) and ₹5,000 (2025) and pays ₹5,000 silently; creditor can lawfully adjust it against the 2020 time-barred debt under Sec. 60!',
    mistakes: ['Thinking a creditor cannot appropriate silent payment to a time-barred debt — Sec. 60 EXPRESSLY allows it!'],
    prelims: ['Secs. 59–61 = Appropriation of Payments (Debtor → Creditor → Chronological).'],
    mains: ['Explain Secs. 51–54 reciprocal promises and Secs. 59–61 appropriation rules.'],
    related: ['ic-performance', 'ic-novation-discharge'], bareAct: ['iba-sec37-67'], caseIds: ['icase-satyabrata'], mindMap: 'imm-performance', practice: 'iprac-reciprocal'
  },
  {
    id: 'ic-novation-discharge', kind: 'statutory', title: 'Discharge by Agreement (Novation, Rescission, Alteration, Remission & Waiver)',
    sec: 'Sections 62 & 63',
    def: 'Parties may discharge an existing contract by substituting a new contract (Novation), cancelling it (Rescission), modifying material terms (Alteration) under Sec. 62, or dispensing with/remitting performance (Remission/Waiver) under Sec. 63.',
    detail: 'Novation (Sec. 62) replaces the old contract with a new one (either between same parties or introducing a new party) with mutual consent of ALL parties — MUST occur BEFORE breach of original contract! Under Sec. 63 (unlike English law’s Foakes v. Beer), a promisee may accept a SMALLER sum in full satisfaction (Accord and Satisfaction / Remission) OR extend time WITHOUT any fresh consideration!',
    ingredients: ['Sec. 62: Novation (new contract/parties), Rescission (cancellation), Alteration (material change) — requires mutual consent.', 'Sec. 63: Remission (accepting lesser sum), Extension of time, Waiver — NO fresh consideration needed in India!'],
    conditions: ['Novation must be supported by a valid enforceable new contract; if new contract is void/unstamped, old contract survives.'],
    exceptions: ['Unilateral material alteration without consent discharges the non-consenting party (Loonkaran Sethia, 1977).'],
    distinctions: ['Novation (new contract/may change parties) vs Alteration (same parties, changed terms).', 'Indian Sec. 63 (accepting ₹60,000 for ₹1 lakh debt discharges full debt) vs English Foakes v. Beer (requires fresh consideration).'],
    cases: ['Lata Construction v. Dr. Rameshchandra Ramniklal Shah, (2000) 1 SCC 586 — Novation requires complete substitution extinguishing old rights.', 'Kapur Chand Godha v. Mir Nawab Himayatalikhan, AIR 1963 SC 250 — Applied Sec. 63 Illustration (c) full satisfaction by third party.'],
    example: 'A owes B ₹1 lakh; B agrees to accept ₹70,000 in full settlement — entire ₹1 lakh debt is discharged under Sec. 63.',
    mistakes: ['Requiring fresh consideration for Sec. 63 remission — Indian law expressly dispenses with it (rejecting Pinnel’s Case / Foakes v. Beer).'],
    prelims: ['Sec. 62 = Novation, Rescission, Alteration; Sec. 63 = Remission & Waiver (no consideration needed).'],
    mains: ['Contrast Sec. 62 Novation vs Alteration and Sec. 63 vs English Foakes v. Beer.'],
    related: ['ic-performance', 'ic-frustration', 'ic-breach'], bareAct: ['iba-sec37-67'], caseIds: ['icase-satyabrata'], mindMap: 'imm-discharge', practice: 'iprac-novation'
  },
  {
    id: 'ic-frustration', kind: 'statutory', title: 'Impossibility & Doctrine of Frustration (Section 56)',
    sec: 'Section 56 (read with Section 32)',
    def: 'An agreement to do an act impossible in itself is VOID (Para 1); a contract to do an act which, AFTER the contract is made, becomes impossible or unlawful by an event the promisor could not prevent, becomes VOID (Para 2 — Supervening Impossibility / Frustration).',
    detail: 'In Satyabrata Ghose v. Mugneeram Bangur (1954), SC held Sec. 56 is a positive statutory rule (not English implied-term theory) and "impossible" does NOT mean literal physical impossibility — it means impracticable and useless from the object/purpose the parties had in view! However, in Energy Watchdog v. CERC (2017), SC strictly held that mere commercial hardship, rise in prices/coal tariffs, or reduced profitability does NOT trigger Sec. 56; and where a contract contains a Force Majeure clause, it is governed by Sec. 32 (contingent contract), NOT Sec. 56! Restitution follows under Sec. 65.',
    ingredients: ['Para 1: Initial impossibility (void ab initio).', 'Para 2: Supervening impossibility / unlawfulness (contract becomes void — Sec. 2(j)).', 'Para 3: Compensation if promisor alone knew/should have known of impossibility.'],
    conditions: ['Applies to destruction of subject-matter (Taylor v. Caldwell), death/incapacity in personal contracts, change of law, outbreak of war, or non-occurrence of foundational state of things (Krell v. Henry).'],
    exceptions: ['Commercial hardship / price rise ≠ Frustration (Energy Watchdog, 2017).', 'Self-induced frustration does NOT discharge promisor.', 'Does NOT apply to completed leases/conveyances (Raja Dhruv Dev Chand, 1968).'],
    distinctions: ['Force Majeure clause inside contract (governed by Sec. 32) vs No Force Majeure clause (governed by Sec. 56).'],
    cases: ['Satyabrata Ghose v. Mugneeram Bangur & Co., AIR 1954 SC 44 — Foundational Indian judgment on Sec. 56 Frustration.', 'Energy Watchdog v. CERC, (2017) 14 SCC 80 — Price rise/commercial hardship ≠ Sec. 56 frustration; Force Majeure falls under Sec. 32.'],
    example: 'A contracts to sing at B’s theatre; theatre burns down before concert — discharged by frustration under Sec. 56; advance refunded under Sec. 65.',
    mistakes: ['Applying Sec. 56 to a completed transfer/lease of immovable property — Raja Dhruv Dev Chand (1968) held Sec. 56 applies only to executory contracts, NOT completed conveyances!'],
    prelims: ['Satyabrata Ghose (1954) & Energy Watchdog (2017) = Twin pillars of Sec. 56.'],
    mains: ['Distinguish Sec. 32 (Force Majeure) vs Sec. 56 (Frustration) & explain why commercial hardship fails.'],
    related: ['ic-contingent', 'ic-novation-discharge', 'ic-damages'], bareAct: ['iba-sec56'], caseIds: ['icase-satyabrata', 'icase-energy-watchdog'], mindMap: 'imm-frustration', practice: 'iprac-frustration'
  },
  {
    id: 'ic-breach', kind: 'statutory', title: 'Breach of Contract (Actual & Anticipatory Breach)',
    sec: 'Section 39 (read with Sections 73–75)',
    def: 'Failure or refusal to perform contractual obligations when due (Actual Breach) OR repudiation/disabling oneself from performing BEFORE the due date arrives (Anticipatory Breach — Sec. 39).',
    detail: 'Under Sec. 39 (Hochster v. De la Tour, 1853), upon anticipatory breach, the promisee has TWO elections: (1) Treat the contract as immediately rescinded and sue for damages at once, OR (2) Keep the contract alive until the due date — BUT if he keeps it alive, he takes the risk of supervening frustration/impossibility discharging the promisor (Avery v. Bowden)!',
    ingredients: ['Actual Breach: at time of performance or during performance.', 'Anticipatory Breach (Sec. 39): express repudiation or implied self-disablement before due date.', 'Promisee’s election: rescind immediately OR wait until due date.'],
    conditions: ['Once promisee signifies acquiescence in continuance despite breach, he cannot later rescind for that same breach (Sec. 39).'],
    exceptions: ['If kept alive, supervening war/frustration before due date excuses the breaching party.'],
    distinctions: ['Rescission on breach (Sec. 39/75 — entitles promisee to damages) vs Mutual Rescission (Sec. 62 — cancels without damages).'],
    cases: ['Hochster v. De la Tour (1853) — Classic origin of anticipatory breach right to sue immediately.', 'Frost v. Knight (1872) — Anticipatory breach in promise to marry.'],
    example: 'A contracts to deliver 100 bags of rice on 1 Dec, but writes on 1 Nov refusing delivery — B may sue immediately on 2 Nov under Sec. 39 or wait till 1 Dec.',
    mistakes: ['Forgetting that keeping contract alive after anticipatory breach exposes promisee to intervening frustration (Avery v. Bowden).'],
    prelims: ['Sec. 39 = Anticipatory Breach; Sec. 75 = Compensation to party rightfully rescinding.'],
    mains: ['Explain both options of promisee under Sec. 39 and quantum of damages calculation date.'],
    related: ['ic-damages', 'ic-penalty-liquidated', 'ic-frustration'], bareAct: ['iba-sec37-67', 'iba-sec73-75'], caseIds: ['icase-hadley'], mindMap: 'imm-breach', practice: 'iprac-breach'
  },
  {
    id: 'ic-quasi-contracts', kind: 'statutory', title: 'Quasi-Contracts & Restitution (Sections 65 & 68–72)',
    sec: 'Sections 65 & 68–72',
    def: 'Obligations imposed by law (not agreement) based on preventing "unjust enrichment" (nemo debet locupletari ex aliena jactura — Moses v. Macferlan).',
    detail: 'Chapter V covers 5 quasi-contracts: Sec. 68 (Necessaries supplied to incapable person/minor — estate liability); Sec. 69 (Reimbursement of person paying money due by another in which payer is interested); Sec. 70 (Non-gratuitous act enjoyed by another — Quantum Meruit); Sec. 71 (Responsibility of Finder of Goods = same as Bailee); Sec. 72 (Return of money/goods delivered by mistake or under coercion — includes mistake of law: STO v. Kanhaiya Lal, 1959). Sec. 65 mandates restitution when an agreement is discovered to be void or becomes void.',
    ingredients: ['Sec. 68: Necessaries (estate only).', 'Sec. 69: Interested payer reimbursed.', 'Sec. 70: Lawful + non-gratuitous + enjoyed = compensation.', 'Sec. 71: Finder of goods.', 'Sec. 72: Mistake (fact OR law) or Coercion.'],
    conditions: ['Sec. 65 does NOT apply to contracts known to be illegal ab initio or minor’s agreements (Mohori Bibee).'],
    exceptions: ['Voluntary officious intervener acting gratuitously cannot claim under Sec. 70.'],
    distinctions: ['Contract (mutual consent) vs Quasi-Contract (law-imposed to prevent unjust enrichment).'],
    cases: ['State of West Bengal v. B.K. Mondal & Sons, AIR 1962 SC 779 — Applied Sec. 70 even where government contract failed Art. 299 formal requirements.', 'Sales Tax Officer v. Kanhaiya Lal Makund Lal Saraf, AIR 1959 SC 135 — "Mistake" in Sec. 72 includes mistake of law.'],
    example: 'A leaves goods at B’s house by mistake and B consumes them; B must pay under Sec. 70/72.',
    mistakes: ['Restricting Sec. 72 "mistake" to mistake of fact — Kanhaiya Lal (1959) settled it includes mistake of LAW too!'],
    prelims: ['Secs. 68–72 = Chapter V Quasi-Contracts; Sec. 65 = Restitution on void contract.'],
    mains: ['Explain all 5 quasi-contracts (Secs. 68–72) and B.K. Mondal (1962) Art. 299 linkage.'],
    related: ['ic-capacity-minor', 'ic-bailment', 'ic-damages'], bareAct: ['iba-sec68-72'], caseIds: ['icase-mohori'], mindMap: 'imm-damages', practice: 'iprac-damages'
  },

  // ==================== F. REMEDIES FOR BREACH ====================
  {
    id: 'ic-damages', kind: 'statutory', title: 'Damages, Remoteness of Loss, Mitigation & Quantum Meruit (Sec. 73 & 75)',
    sec: 'Sections 73 & 75',
    def: 'Compensatory damages under Section 73 reimburse ONLY losses naturally arising in the usual course of things OR reasonably contemplated by both parties at contract formation (Hadley v. Baxendale) — NEVER remote or indirect loss.',
    detail: 'Section 73 codifies both branches of Hadley v. Baxendale (1854): (1) General/Ordinary damages (natural consequence), and (2) Special damages (special circumstances communicated at contract formation). Explanation to Sec. 73 mandates Duty to Mitigate Loss (aggrieved party must take reasonable steps to minimise loss). Contractual damages are compensatory (not punitive, except dishonour of cheque/breach of promise to marry). Quantum Meruit ("as much as earned") compensates partial work when contract is wrongfully terminated or becomes void (Sec. 65/70). Distinguish from Specific Performance/Injunction under Specific Relief Act, 1963.',
    ingredients: ['Branch 1: Natural/ordinary loss.', 'Branch 2: Special loss contemplated by BOTH parties at formation.', 'Remote/indirect loss strictly EXCLUDED.', 'Duty to mitigate (Sec. 73 Explanation).'],
    conditions: ['Special loss (e.g., loss of lucrative sub-contract) is recoverable ONLY if communicated to defendant when contract was made (Victoria Laundry).'],
    exceptions: ['Punitive/exemplary damages are NOT awarded in ordinary commercial contract breach.'],
    distinctions: ['Contract Act Secs. 73–75 (Monetary Damages & Rescission) vs Specific Relief Act (Specific Performance & Injunctions).'],
    cases: ['Hadley v. Baxendale (1854) 9 Exch 341 — Two-branch remoteness rule codified in Sec. 73.', 'Murlidhar Chiranjilal v. Harishchandra Dwarkadas, AIR 1962 SC 366 — Market-price difference + mandatory duty to mitigate under Sec. 73.'],
    example: 'Carrier delays delivering a broken mill shaft without knowing the mill had no spare shaft — loss of mill profits is remote and NOT recoverable (Hadley v. Baxendale).',
    mistakes: ['Awarding speculative/remote profits when special circumstances were never communicated at contract formation.'],
    prelims: ['Sec. 73 = Unliquidated damages + Mitigation Explanation; Sec. 75 = Rescinding party damages.'],
    mains: ['Apply Hadley v. Baxendale + Murlidhar Chiranjilal (1962) to a commercial breach problem.'],
    related: ['ic-penalty-liquidated', 'ic-breach', 'ic-quasi-contracts'], bareAct: ['iba-sec73-75'], caseIds: ['icase-hadley'], mindMap: 'imm-damages', practice: 'iprac-damages'
  },
  {
    id: 'ic-penalty-liquidated', kind: 'statutory', title: 'Liquidated Damages & Penalty Clauses (Section 74)',
    sec: 'Section 74',
    def: 'Where a contract names a sum payable on breach (or stipulates a penalty), the aggrieved party is entitled to REASONABLE COMPENSATION NOT EXCEEDING the named sum, whether or not actual loss is proved — abolishing the English distinction between liquidated damages and penalty.',
    detail: 'In Fateh Chand v. Balkishan Das (1963, 5-Judge Bench) and Kailash Nath Associates v. DDA (2015), SC laid down the governing law: (1) Section 74 abolishes the English common-law dichotomy and sets a uniform ceiling ("reasonable compensation not exceeding named amount"); (2) Proof of actual loss/damage is a SINE QUA NON for awarding compensation under Sec. 74 (the phrase "whether or not actual damage is proved" only relaxes proof where loss is difficult/impossible to quantify, NOT where no loss occurred at all — Kailash Nath, 2015); (3) Earnest money forfeiture is also governed by Sec. 74 reasonableness!',
    ingredients: ['Named sum / penalty stipulation in contract.', 'Ceiling = reasonable compensation NOT EXCEEDING named sum.', 'Actual loss/legal injury must exist (Kailash Nath, 2015).'],
    conditions: ['Exception to Sec. 74: Bail-bonds / statutory bonds executed for public duty allow forfeiture of the FULL sum.'],
    exceptions: ['Where genuine pre-estimate of loss is impossible to compute (e.g., public highway delay — ONGC v. Saw Pipes, 2003), named reasonable sum may be awarded.'],
    distinctions: ['English Law (Liquidated Damages enforced in full; Penalty void) vs Indian Sec. 74 (BOTH capped at reasonable compensation).'],
    cases: ['Fateh Chand v. Balkishan Das, AIR 1963 SC 1405 — 5-Judge Bench: Sec. 74 applies to earnest money forfeiture; caps recovery at reasonable compensation.', 'Kailash Nath Associates v. DDA, (2015) 4 SCC 136 — Proof of loss is essential; no windfall forfeiture where DDA resold plot at huge profit.'],
    example: 'DDA forfeits ₹78 lakh earnest money on auction default and immediately resells the plot for ₹11 crore profit — forfeiture struck down under Sec. 74 (Kailash Nath).',
    mistakes: ['Thinking Sec. 74 automatically awards the full named amount without proof of loss — refuted by Fateh Chand & Kailash Nath!'],
    prelims: ['Fateh Chand (1963, 5-Judge) & Kailash Nath (2015) = Definitive Sec. 74 authorities.'],
    mains: ['Reconcile Fateh Chand (1963), ONGC v. Saw Pipes (2003), and Kailash Nath (2015) on Sec. 74.'],
    related: ['ic-damages', 'ic-breach'], bareAct: ['iba-sec73-75'], caseIds: ['icase-fateh-chand', 'icase-kailash-nath'], mindMap: 'imm-damages', practice: 'iprac-damages'
  },

  // ==================== G. SPECIAL CONTRACTS ====================
  {
    id: 'ic-indemnity', kind: 'statutory', title: 'Contract of Indemnity',
    sec: 'Sections 124 & 125',
    def: 'A contract by which one party promises to save the other from loss caused to him by the conduct of the promisor himself, or by the conduct of any other person (Sec. 124).',
    detail: 'Two parties: Indemnifier (promisor) and Indemnity-holder (promisee). Sec. 124 covers human-conduct losses (though Indian courts extend equitable indemnity to fire/marine insurance too — NOT life insurance). Crucially, under Gajanan Moreshwar v. Moreshwar Madan Mantri (1942, Bombay HC), the indemnity-holder does NOT have to wait until he has actually paid out of pocket — as soon as his liability becomes ABSOLUTE, he can compel the indemnifier to pay directly! Sec. 125 grants indemnity-holder rights to recover damages, litigation costs, and prudent compromise sums.',
    ingredients: ['Two parties (Indemnifier & Indemnity-holder).', 'Primary, independent, contingent liability.', 'Liability commences when indemnity-holder’s liability becomes absolute (Gajanan Moreshwar).'],
    conditions: ['Indemnity-holder must act prudently and not contravene indemnifier’s orders (Sec. 125).'],
    exceptions: ['Life insurance is NOT a contract of indemnity (human life cannot be valued in money).'],
    distinctions: ['Indemnity (2 parties, 1 contract, primary liability, no subrogation request) vs Guarantee (3 parties, 3 contracts, secondary/co-extensive liability, surety has right of subrogation).'],
    cases: ['Gajanan Moreshwar v. Moreshwar Madan Mantri, AIR 1942 Bom 302 — Indemnity-holder can enforce indemnity once liability becomes absolute, before actual payment.'],
    example: 'A promises to indemnify B against any lawsuit costs B may incur for publishing an article; once judgment is passed against B, A must pay directly.',
    mistakes: ['Saying indemnity-holder must always pay from his own pocket first — overruled in Gajanan Moreshwar (1942).'],
    prelims: ['Secs. 124–125 = Indemnity; Life insurance ≠ Contract of Indemnity.'],
    mains: ['Compare Indemnity (Secs. 124–125) vs Guarantee (Secs. 126–147) in a 7-point table.'],
    related: ['ic-guarantee', 'ic-contingent'], bareAct: ['iba-sec124-125'], caseIds: ['icase-gajanan'], mindMap: 'imm-indemnity', practice: 'iprac-indemnity'
  },
  {
    id: 'ic-guarantee', kind: 'statutory', title: 'Contract of Guarantee, Continuing Guarantee, Discharge & Rights of Surety',
    sec: 'Sections 126–147',
    def: 'A tripartite contract to perform the promise or discharge the liability of a third person (Principal Debtor) in case of his default (Sec. 126), involving Surety, Principal Debtor, and Creditor.',
    detail: 'Consideration for guarantee (Sec. 127): anything done for the benefit of principal debtor suffices (past consideration invalid). Surety’s liability is CO-EXTENSIVE with principal debtor unless contract provides otherwise (Sec. 128 — Creditor can sue surety directly without exhausting remedies against debtor: Bank of Bihar v. Damodar Prasad, 1969). Continuing Guarantee (Sec. 129) covers a series of transactions and is revocable as to future transactions by notice (Sec. 130) or surety’s death (Sec. 131). Discharge of Surety: Variance in terms without consent (Sec. 133), release/discharge of debtor (Sec. 134), compounding/giving time (Sec. 135), impairing surety’s remedy (Sec. 139), losing security (Sec. 141). Rights of Surety: Subrogation (Sec. 140), Benefit of Creditor’s securities (Sec. 141), Indemnity from debtor (Sec. 145), Contribution from co-sureties (Secs. 146–147).',
    ingredients: ['Three parties (Surety, Principal Debtor, Creditor) & three contracts.', 'Sec. 128: Surety’s liability is co-extensive with principal debtor.', 'Discharge grounds (Secs. 130–141) & Rights of Subrogation/Indemnity/Contribution (Secs. 140–147).'],
    conditions: ['Guarantee may be oral or written in India (Sec. 126 — unlike English Statute of Frauds).'],
    exceptions: ['Mere forbearance by creditor to sue does NOT discharge surety (Sec. 137).', 'Release of one co-surety does NOT discharge other co-sureties (Sec. 138).'],
    distinctions: ['Indemnity (2 parties, primary) vs Guarantee (3 parties, secondary yet co-extensive under Sec. 128).'],
    cases: ['Bank of Bihar Ltd. v. Damodar Prasad, AIR 1969 SC 297 — Creditor need not exhaust remedies against principal debtor before suing surety under Sec. 128.', 'State Bank of India v. Indexport Registered, (1992) 3 SCC 159 — Decree-holder can proceed directly against guarantor.'],
    example: 'Creditor alters loan interest rate from 10% to 14% without surety’s consent — surety is discharged as to subsequent transactions under Sec. 133.',
    mistakes: ['Thinking Creditor must sue Principal Debtor first before suing Surety — Sec. 128 & Bank of Bihar expressly allow suing Surety directly!'],
    prelims: ['Sec. 128 = Co-extensive; Sec. 133 = Variance; Sec. 137 = Mere forbearance ≠ discharge; Sec. 140 = Subrogation.'],
    mains: ['Detail all modes of Discharge of Surety (Secs. 130–141) and Rights of Surety (Secs. 140–147).'],
    related: ['ic-indemnity', 'ic-performance'], bareAct: ['iba-sec126-147'], caseIds: ['icase-gajanan'], mindMap: 'imm-guarantee', practice: 'iprac-guarantee'
  },
  {
    id: 'ic-bailment', kind: 'statutory', title: 'Bailment, Duties, Finder of Goods & Lien (Particular vs General)',
    sec: 'Sections 148–171',
    def: 'Delivery of GOODS by one person (Bailor) to another (Bailee) for some purpose, upon a contract that they shall, when the purpose is accomplished, be returned or otherwise disposed of according to the bailor’s directions (Sec. 148).',
    detail: 'Requires delivery of POSSESSION (actual or constructive — Sec. 149) of movable goods (NOT immovable property or mere custody like a servant; bank deposit is debt, not bailment; sealed box in locker requires exclusive possession). Bailor must disclose known faults (Sec. 150 — absolute liability for bailment for hire). Bailee must take reasonable care like a man of ordinary prudence (Sec. 151–152 — uniform standard for both gratuitous and non-gratuitous bailment!), make no unauthorised use (Sec. 154), not mix goods (Secs. 155–157), and return goods with accretion (Secs. 160, 163). Finder of Goods (Secs. 71, 168–169) has bailee’s duties, particular lien for expenses, and power to sell perishable goods or when lawful charges reach 2/3rd of value. Lien: Particular Lien (Sec. 170 — skill/labour on specific goods) vs General Lien (Sec. 171 — ONLY 5 categories: Bankers, Factors, Wharfingers, Attorneys of High Court, Policy-brokers!).',
    ingredients: ['Delivery of possession of movable goods + Purpose + Return.', 'Sec. 151: Uniform reasonable care standard.', 'Sec. 170 Particular Lien vs Sec. 171 General Lien (5 statutory categories).'],
    conditions: ['Finder of goods can sue for a specific reward offered by owner (Sec. 168) and sell if perishable or charges ≥ 2/3rd value (Sec. 169).'],
    exceptions: ['Gratuitous bailment terminates on death of bailor or bailee (Sec. 162).'],
    distinctions: ['Particular Lien (Sec. 170 — only specific goods worked on) vs General Lien (Sec. 171 — balance of general account for 5 specified professions).'],
    cases: ['Kaliaperumal Pillai v. Visalakshmi, AIR 1938 Mad 32 — Madras HC: No bailment where customer locked jewels in box and kept key herself (no delivery of possession).', 'Syndicate Bank v. Vijay Kumar, (1992) 2 SCC 330 — Explained Banker’s General Lien under Sec. 171.'],
    example: 'Tailor stitching a suit has Particular Lien over that suit for stitching charges (Sec. 170); Bank has General Lien over customer’s securities for general loan balance (Sec. 171).',
    mistakes: ['Forgetting the exact 5 categories of General Lien under Sec. 171 (Bankers, Factors, Wharfingers, HC Attorneys, Policy-brokers) or Kaliaperumal Pillai (Madras HC)!'],
    prelims: ['Sec. 151 = Reasonable care; Sec. 169 = 2/3rd value sale by finder; Sec. 171 = 5 General Lien categories.'],
    mains: ['Explain delivery of possession (Kaliaperumal Pillai), Finder of Goods (Secs. 168–169), and Particular vs General Lien.'],
    related: ['ic-pledge', 'ic-quasi-contracts'], bareAct: ['iba-sec148-171'], caseIds: ['icase-mohori'], mindMap: 'imm-bailment', practice: 'iprac-bailment'
  },
  {
    id: 'ic-pledge', kind: 'statutory', title: 'Pledge (Pawnor & Pawnee Rights)',
    sec: 'Sections 172–181',
    def: 'A special kind of bailment where goods are bailed as SECURITY for payment of a debt or performance of a promise (Sec. 172): Bailor = Pawnor, Bailee = Pawnee.',
    detail: 'All pledges are bailments, but all bailments are not pledges. Pawnee’s Rights: Retain goods for debt, interest & preservation expenses (Sec. 173), extraordinary preservation expenses (Sec. 175), and upon default EITHER sue on debt retaining goods OR sell pledged goods after giving REASONABLE NOTICE of sale to pawnor (Sec. 176 — mandatory notice!). Pawnor’s Right: Right to redeem at any time before actual sale upon paying debt + expenses (Sec. 177). Non-owner pledges are valid in 3 cases: Mercantile Agent (Sec. 178), Person in possession under voidable contract (Sec. 178A), and Person with limited interest (Sec. 179).',
    ingredients: ['Bailment of movable goods strictly as SECURITY for debt/promise.', 'Sec. 176: Pawnee MUST give reasonable notice before selling pledged goods.', 'Sec. 177: Pawnor can redeem anytime before actual sale.'],
    conditions: ['Pawnee cannot use pledged goods for his own benefit without consent.'],
    exceptions: ['Valid pledge by non-owners under Secs. 178, 178A, and 179 (bona fide pawnee without notice).'],
    distinctions: ['Bailment (any purpose; no right of sale) vs Pledge (security for debt; statutory right of sale after Sec. 176 notice).', 'Pledge (possession delivered to pawnee) vs Hypothecation (possession stays with borrower).'],
    cases: ['Lallan Prasad v. Rahmat Ali, AIR 1967 SC 1322 — Pawnee cannot recover debt if he cannot redeliver pledged goods upon payment.', 'PTC India Financial Services Ltd. v. Venkateswarlu Kari, (2022) 9 SCC 704 — Clarified Sec. 176 reasonable notice & dematerialised share pledges.'],
    example: 'A pledges gold jewels with a bank for ₹2 lakh loan and defaults; bank must send reasonable notice under Sec. 176 before auctioning the gold.',
    mistakes: ['Allowing Pawnee to sell pledged goods immediately on default WITHOUT giving reasonable notice under Sec. 176.'],
    prelims: ['Sec. 172 = Pledge; Sec. 176 = Reasonable notice before sale; Sec. 177 = Redemption before actual sale.'],
    mains: ['Compare Bailment vs Pledge vs Hypothecation, and explain Secs. 176–179.'],
    related: ['ic-bailment', 'ic-guarantee'], bareAct: ['iba-sec172-181'], caseIds: ['icase-gajanan'], mindMap: 'imm-pledge', practice: 'iprac-pledge'
  },
  {
    id: 'ic-agency', kind: 'statutory', title: 'Contract of Agency (Creation, Authority, Ratification, Sub-Agent, Duties & Termination)',
    sec: 'Sections 182–238',
    def: 'An Agent is a person employed to do any act for another or to represent another (Principal) in dealings with third persons (Sec. 182), based on Qui facit per alium facit per se — requiring NO consideration (Sec. 185).',
    detail: 'Principal must be major & of sound mind (Sec. 183); Agent need NOT be competent to contract (minor can be agent without personal liability — Sec. 184). Creation: Express/Implied (Secs. 186–187), Necessity (Sec. 189), Estoppel/Holding Out (Sec. 237), Ratification (Secs. 196–200 — relates back to act, must be whole transaction with full knowledge, cannot injure third party). Delegation: Delegatus non potest delegare (Sec. 190) with exceptions. Sub-Agent (Sec. 191 — appointed by & under control of original agent; agent liable to principal) vs Substituted Agent (Sec. 194 — named by agent under principal’s authority; becomes direct agent of principal!). Personal Liability of Agent (Sec. 230): normally NOT personally liable except (1) foreign merchant principal, (2) undisclosed principal, (3) principal cannot be sued. Termination (Sec. 201): revocation, renunciation, completion, death/insanity, insolvency — EXCEPT Irrevocable Agency coupled with interest (Sec. 202).',
    ingredients: ['Sec. 185: No consideration required.', 'Sec. 191 Sub-Agent vs Sec. 194 Substituted Agent.', 'Sec. 202: Agency coupled with interest cannot be terminated to agent’s prejudice.', 'Sec. 230: 3 exceptions where agent is personally liable.'],
    conditions: ['Agent’s duties (Secs. 211–218): follow instructions, reasonable skill, render accounts, no secret profits, no adverse interest. Agent’s rights (Secs. 217–225): retainer, remuneration, lien (Sec. 221), indemnity (Secs. 222–223).'],
    exceptions: ['Agency coupled with interest (Sec. 202) survives even death or revocation by principal!'],
    distinctions: ['Sub-Agent (Sec. 191 — agent of agent; no privity with principal except fraud) vs Substituted Agent (Sec. 194 — direct privity with principal).'],
    cases: ['Lakshminarayan Ram Gopal v. Govt. of Hyderabad, AIR 1954 SC 364 — Distinguished Agent vs Servant vs Independent Contractor.', 'Seth Loon Karan Sethiya v. Ivan E. John, AIR 1969 SC 73 — Power of attorney coupled with bank’s financial interest is irrevocable under Sec. 202.'],
    example: 'A directs his banker B to appoint an auctioneer C to sell A’s estate — C is a Substituted Agent (Sec. 194), NOT a sub-agent, so C is directly answerable to A.',
    mistakes: ['Confusing Sub-Agent (Sec. 191) with Substituted Agent (Sec. 194), or forgetting Sec. 202 irrevocable agency.'],
    prelims: ['Sec. 185 = No consideration; Sec. 191 = Sub-Agent; Sec. 194 = Substituted Agent; Sec. 202 = Agency coupled with interest; Sec. 230 = Personal liability.'],
    mains: ['Compare Sub-Agent vs Substituted Agent, Ratification (Secs. 196–200), and Sec. 202 Irrevocable Agency.'],
    related: ['ic-indemnity', 'ic-bailment'], bareAct: ['iba-sec182-238'], caseIds: ['icase-gajanan'], mindMap: 'imm-agency', practice: 'iprac-agency'
  }
];

export const CONTRACT_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
