import type { VisualMindNode } from '../../types/visualLearning';
import type { CpcMindMapEntry } from '../cpc-learning-centre/types';

function stat(provision: string) {
  return {
    actName: 'Indian Contract Act, 1872',
    provision,
    lawVersion: 'ICA 1872 (Current — Chs. VII & XI repealed)',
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

export const CONTRACT_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('imm-formation', 'Contract Formation (Agreement → Contract)', 'Sections 2 & 10', 'ic-agreement-contract', 'iprac-offer-acc', [
    'Offer + Acceptance = Promise; Promise + Consideration = Agreement; Agreement + Enforceability (Sec. 10) = Contract.',
    'Balfour v. Balfour: Domestic promises lack legal intention.'
  ], [
    { id: 'imm-f-b1', title: 'Essentials & Classifications', ref: 'Secs. 2(e)–(j) & 10', short: 'Valid, Void Agreement, Voidable & Void Contract.', items: [
      { id: 'imm-f-1', title: 'Section 10 Five Pillars', ref: 'Sec. 10', short: 'Free consent, competency, lawful consideration/object, not void', detail: 'Written/registered only when special statute requires.' },
      { id: 'imm-f-2', title: 'Void vs Voidable vs Void Contract', ref: 'Secs. 2(g), 2(i), 2(j)', short: 'Void ab initio (2(g)) vs Option to rescind (2(i)) vs Becomes void later (2(j))', detail: 'Unenforceable contract has curable technical/stamp defect.' }
    ] }
  ]),
  makeMap('imm-offer-acc', 'Offer, Acceptance & Communication', 'Sections 2(a)-(b), 3–9', 'ic-offer', 'iprac-comm-rev', [
    'Lalman Shukla: Knowledge of offer mandatory; Carlill: General offer accepted by performance.',
    'Postal Rule (Sec. 4): Proposer bound on posting; Acceptor bound on receipt (instantaneous phone = Receipt Rule, Bhagwandas Kedia).'
  ], [
    { id: 'imm-oa-b1', title: 'Types of Offer & Acceptance', ref: 'Secs. 2–9', short: 'Invitation to offer, Counter offer, Mirror Image.', items: [
      { id: 'imm-oa-1', title: 'Offer vs Invitation to Offer', ref: 'Carlill & Harvey v. Facey', short: 'Shop display/tenders/auctions = Invitation to Offer', detail: 'Counter offer kills original offer (Hyde v. Wrench).' },
      { id: 'imm-oa-2', title: 'Postal vs Telephone Rules', ref: 'Sec. 4–5 & Bhagwandas Kedia', short: 'Acceptor can revoke posted acceptance before receipt in India', detail: 'Telephone contract formed where heard.' }
    ] }
  ]),
  makeMap('imm-consideration', 'Consideration & Privity of Contract', 'Sections 2(d) & 25', 'ic-consideration', 'iprac-consideration', [
    'India allows Past Consideration & Stranger to Consideration (Chinnaya v. Ramayya), while retaining Privity of Contract (M.C. Chacko).',
    'Sec. 25 Exceptions: Natural love (written+registered), Past voluntary service, Time-barred debt (written+signed).'
  ], [
    { id: 'imm-c-b1', title: 'Essentials & Exceptions', ref: 'Secs. 2(d) & 25', short: 'Desire of promisor, adequacy & 3 exceptions.', items: [
      { id: 'imm-c-1', title: 'Chinnaya vs M.C. Chacko', ref: '1882 & 1969', short: 'Stranger to consideration CAN sue; Stranger to contract CANNOT (5 exceptions)', detail: 'Trust/charge, family settlement, estoppel, assignment, agency.' },
      { id: 'imm-c-2', title: 'Section 25 Exceptions', ref: 'Sec. 25(1)–(3)', short: 'Love & affection (registered), Voluntary service, Time-barred debt', detail: 'Expl. 2: Inadequacy does not void contract.' }
    ] }
  ]),
  makeMap('imm-capacity', 'Capacity to Contract & Minor’s Agreement', 'Sections 11, 12, 68 & Sec. 33 SRA', 'ic-capacity-minor', 'iprac-minor', [
    'Mohori Bibee (1903): Minor’s agreement is VOID AB INITIO; no estoppel, no ratification.',
    'Sec. 68 Necessaries: Estate liability only; Sec. 33 SRA: Equitable restitution.'
  ], [
    { id: 'imm-cap-b1', title: 'Minor, Unsound Mind & Disqualified Persons', ref: 'Secs. 11–12', short: '18 yrs, lucid intervals & statutory bars.', items: [
      { id: 'imm-cap-1', title: 'Mohori Bibee & Sec. 68', ref: '1903 PC & Sec. 68', short: 'Void ab initio; minor can be beneficiary/payee; estate pays necessaries', detail: 'Sec. 33 SRA 1963 enables restoration of benefits.' },
      { id: 'imm-cap-2', title: 'Unsound Mind (Sec. 12)', ref: 'Sec. 12', short: 'Can contract during lucid intervals', detail: 'Alien enemy, insolvent & convict disqualified by law.' }
    ] }
  ]),
  makeMap('imm-free-consent', 'Free Consent & Mistake', 'Sections 13–22', 'ic-mistake', 'iprac-free-consent', [
    'Secs. 15–18 (Coercion, Undue Influence, Fraud, Misrep) → VOIDABLE (Secs. 19/19A).',
    'Sec. 20 Bilateral Mistake of essential fact → VOID; Sec. 21 Indian Law / Sec. 22 Unilateral Mistake → VALID.'
  ], [
    { id: 'imm-fc-b1', title: 'Vitiating Factors Matrix', ref: 'Secs. 14–22', short: 'Voidable vs Void consequences.', items: [
      { id: 'imm-fc-1', title: 'Mistake of Fact vs Law', ref: 'Secs. 20–22', short: 'Foreign law = mistake of fact; Mistake of value ≠ mistake of fact', detail: 'Tarsem Singh (1998): bilateral unit mismatch void under Sec. 20.' }
    ] }
  ]),
  makeMap('imm-coercion', 'Coercion', 'Sections 15, 19 & 72', 'ic-coercion', 'iprac-coercion', [
    'Act forbidden by BNS/IPC OR unlawful detention of property; IPC/BNS need not be in force at place.',
    'Chikham Amiraju (Madras HC): Threat to commit suicide is Coercion.'
  ], [
    { id: 'imm-co-b1', title: 'Elements & Effect', ref: 'Secs. 15 & 19', short: 'Voidable + Restitution (Sec. 64/72).', items: [
      { id: 'imm-co-1', title: 'Chikham Amiraju & Expl.', ref: 'Sec. 15', short: 'Suicide threat = coercion; may come from/target third party', detail: 'Distinct from Sec. 16 mental/fiduciary domination.' }
    ] }
  ]),
  makeMap('imm-undue-inf', 'Undue Influence & Unconscionable Bargains', 'Sections 16 & 19A', 'ic-undue-influence', 'iprac-undue-inf', [
    'Position to dominate will + unfair advantage → Voidable on Court’s equitable terms (Sec. 19A).',
    'Sec. 16(3): Unconscionable transaction reverses burden onto dominant party; CIWTC (1986) strikes down Henry VIII clauses.'
  ], [
    { id: 'imm-ui-b1', title: 'Domination & Reversed Burden', ref: 'Sec. 16(2)–(3) & 19A', short: 'Fiduciary relations, mental distress & pardanashin protection.', items: [
      { id: 'imm-ui-1', title: 'Subhas Chandra & CIWTC', ref: '1967 & 1986', short: '3-stage test; unconscionable standard-form clauses void', detail: 'Read with BSA Sec. 114 (IEA 111) active confidence.' }
    ] }
  ]),
  makeMap('imm-fraud-misrep', 'Fraud vs Misrepresentation', 'Sections 17, 18 & 19', 'ic-fraud', 'iprac-fraud', [
    'Fraud (Sec. 17) = Intentional deceit (Rescission + Damages); Misrep (Sec. 18) = Innocent falsehood (Rescission only).',
    'Sec. 17 Expl.: Mere silence is NOT fraud unless duty to speak (uberrimae fidei) or silence equals speech.'
  ], [
    { id: 'imm-fm-b1', title: 'Intent, Silence & Ordinary Diligence', ref: 'Secs. 17–19', short: 'Key distinctions & Sec. 19 Exception.', items: [
      { id: 'imm-fm-1', title: 'Sec. 19 Exception Trap', ref: 'Sec. 19', short: 'Ordinary diligence bars rescission for Misrep & fraudulent silence, NOT active fraud', detail: 'Derry v. Peek (1889) defines deceit.' }
    ] }
  ]),
  makeMap('imm-void', 'Expressly Void Agreements & Public Policy', 'Sections 23–30', 'ic-void-agreements', 'iprac-void', [
    'Sec. 23 Unlawful/Public Policy; Sec. 26 Marriage; Sec. 27 Trade (Goodwill exempt; post-service non-compete VOID); Sec. 28 Legal Proceedings (Arbitration & Bank Guarantee ≥1y exempt); Sec. 29 Uncertainty; Sec. 30 Wager (Horse race ≥₹500 exempt).'
  ], [
    { id: 'imm-v-b1', title: 'Restraints & Wagers', ref: 'Secs. 23–30', short: 'Void vs Illegal (Gherulal Parakh).', items: [
      { id: 'imm-v-1', title: 'Sec. 27 & Sec. 28', ref: 'Golikari & A.B.C. Laminart', short: 'During-service covenant valid; choosing 1 of 2 competent courts valid', detail: 'Krishan Murgai: post-employment restraint void.' },
      { id: 'imm-v-2', title: 'Sec. 30 Wager vs Sec. 23 Illegal', ref: 'Gherulal Parakh (1959)', short: 'Wager is void, NOT illegal — collateral contracts survive', detail: 'Insurance & skill games are NOT wagers.' }
    ] }
  ]),
  makeMap('imm-contingent', 'Contingent Contracts', 'Sections 31–36', 'ic-contingent', 'iprac-contingent', [
    'Valid contract dependent on a COLLATERAL uncertain event; governs express Force Majeure (Energy Watchdog).',
    'Sec. 36: Contingent on impossible event = VOID ab initio.'
  ], [
    { id: 'imm-ct-b1', title: 'Enforcement Rules (Secs. 32–36)', ref: 'Secs. 31–36', short: 'Happening, non-happening, conduct, fixed time & impossibility.', items: [
      { id: 'imm-ct-1', title: 'Contingent vs Wager', ref: 'Sec. 31 vs Sec. 30', short: 'Real insurable interest & valid vs Sole stake interest & void', detail: 'Indemnity, guarantee & insurance are contingent contracts.' }
    ] }
  ]),
  makeMap('imm-performance', 'Performance, Joint Promises, Reciprocal & Appropriation', 'Sections 37–61', 'ic-performance', 'iprac-performance', [
    'Sec. 43: Joint & Several liability; Sec. 44: Release of one ≠ discharge of others; Sec. 55: Time not essence in immovable sales (Chand Rani).',
    'Secs. 59–61 Appropriation: Debtor → Creditor (can apply to time-barred debt!) → Chronological.'
  ], [
    { id: 'imm-pf-b1', title: 'Tender, Joint Promisors & Payments', ref: 'Secs. 37–61', short: 'Unconditional tender & Clayton’s Rule.', items: [
      { id: 'imm-pf-1', title: 'Joint Promises & Time', ref: 'Secs. 43–44, 55', short: 'Compel any one promisor; Chand Rani (1993) presumption', detail: 'Personal-skill contracts end on death (Sec. 37).' },
      { id: 'imm-pf-2', title: 'Appropriation (Secs. 59–61)', ref: 'Clayton’s Rule', short: 'Sec. 60 lets creditor adjust silent payment to time-barred debt', detail: 'Sec. 61 applies chronologically if neither specifies.' }
    ] }
  ]),
  makeMap('imm-discharge', 'Discharge of Contract (Novation, Rescission, Remission)', 'Sections 62–67', 'ic-novation-discharge', 'iprac-novation', [
    'Sec. 62: Novation, Rescission, Alteration (mutual consent before breach).',
    'Sec. 63: Remission/Waiver — lesser sum discharges full debt WITHOUT fresh consideration!'
  ], [
    { id: 'imm-dc-b1', title: 'Six Modes of Discharge', ref: 'Secs. 37–67', short: 'Performance, Agreement, Frustration, Lapse, Operation of Law, Breach.', items: [
      { id: 'imm-dc-1', title: 'Sec. 62 vs Sec. 63', ref: 'Lata Construction & Kapur Chand', short: 'Novation replaces contract; Sec. 63 rejects English Foakes v. Beer', detail: 'Sec. 65 mandates restitution when contract becomes void.' }
    ] }
  ]),
  makeMap('imm-frustration', 'Doctrine of Frustration (Section 56)', 'Section 56 & Section 32', 'ic-frustration', 'iprac-frustration', [
    'Satyabrata Ghose (1954): Impracticable/useless for parties’ object, not literal physical impossibility.',
    'Energy Watchdog (2017): Commercial hardship/price spike ≠ frustration; Force Majeure falls under Sec. 32.'
  ], [
    { id: 'imm-fr-b1', title: 'Grounds & Exclusions', ref: 'Sec. 56', short: 'Destruction, illegality, war, death vs Commercial hardship & leases.', items: [
      { id: 'imm-fr-1', title: 'Satyabrata vs Energy Watchdog', ref: '1954 & 2017', short: 'Positive statutory rule; does not apply to completed leases (Raja Dhruv Dev)', detail: 'Restitution of advance under Sec. 65.' }
    ] }
  ]),
  makeMap('imm-breach', 'Breach of Contract (Actual & Anticipatory)', 'Section 39 & Sections 73–75', 'ic-breach', 'iprac-breach', [
    'Anticipatory Breach (Sec. 39): Repudiation before due date → Promisee may sue immediately OR keep alive (risking supervening frustration).'
  ], [
    { id: 'imm-br-b1', title: 'Election & Consequences', ref: 'Sec. 39 & Sec. 75', short: 'Hochster v. De la Tour vs Avery v. Bowden.', items: [
      { id: 'imm-br-1', title: 'Two Options on Repudiation', ref: 'Sec. 39', short: 'Immediate rescission + damages OR wait till due date', detail: 'Acquiescence waives right to rescind for that breach.' }
    ] }
  ]),
  makeMap('imm-damages', 'Damages, Liquidated Damages, Penalty & Quasi-Contracts', 'Sections 65, 68–75', 'ic-damages', 'iprac-damages', [
    'Sec. 73: Hadley v. Baxendale (natural + contemplated loss; NO remote loss; mandatory duty to mitigate).',
    'Sec. 74: Fateh Chand & Kailash Nath — reasonable compensation ≤ named sum; proof of loss is sine qua non.'
  ], [
    { id: 'imm-dm-b1', title: 'Sec. 73, Sec. 74 & Quantum Meruit', ref: 'Secs. 68–75', short: 'Compensatory ceiling, mitigation & restitution.', items: [
      { id: 'imm-dm-1', title: 'Hadley v. Baxendale & Mitigation', ref: 'Sec. 73 & Murlidhar', short: 'Ordinary + communicated special damages; duty to mitigate', detail: 'Distinguished from Specific Performance (SRA 1963).' },
      { id: 'imm-dm-2', title: 'Sec. 74 & Quasi-Contracts (68–72)', ref: 'Kailash Nath (2015)', short: 'No windfall earnest-money forfeiture; Sec. 72 covers mistake of law', detail: 'Sec. 70 Quantum Meruit applies even to informal Govt work (B.K. Mondal).' }
    ] }
  ]),
  makeMap('imm-indemnity', 'Contract of Indemnity', 'Sections 124–125', 'ic-indemnity', 'iprac-indemnity', [
    '2 parties, 1 contract, primary liability; Life insurance is NOT indemnity.',
    'Gajanan Moreshwar (1942): Enforceable as soon as liability becomes absolute (before actual out-of-pocket payment).'
  ], [
    { id: 'imm-in-b1', title: 'Rights & Commencement', ref: 'Secs. 124–125', short: 'Damages, costs & prudent compromises.', items: [
      { id: 'imm-in-1', title: 'Gajanan Moreshwar Rule', ref: 'AIR 1942 Bom 302', short: 'Compel indemnifier directly once liability crystallises', detail: 'Contrasted with 3-party Contract of Guarantee.' }
    ] }
  ]),
  makeMap('imm-guarantee', 'Contract of Guarantee & Surety Rights', 'Sections 126–147', 'ic-guarantee', 'iprac-guarantee', [
    '3 parties, 3 contracts; Sec. 128 co-extensive liability (Creditor can sue Surety directly — Bank of Bihar).',
    'Discharge: Variance (133), Release (134), Time (135), Impaired remedy (139), Lost security (141); Mere forbearance ≠ discharge (137).'
  ], [
    { id: 'imm-gu-b1', title: 'Liability, Discharge & Rights', ref: 'Secs. 126–147', short: 'Co-extensive liability, revocation & subrogation.', items: [
      { id: 'imm-gu-1', title: 'Discharge of Surety', ref: 'Secs. 130–141', short: 'Notice/death revokes future continuing guarantee; Sec. 133 variance discharges', detail: 'Sec. 137: mere forbearance does NOT discharge surety.' },
      { id: 'imm-gu-2', title: 'Rights of Surety', ref: 'Secs. 140–147', short: 'Subrogation (140), Creditor’s securities (141), Indemnity (145), Contribution (146)', detail: 'Guarantee may be oral or written in India.' }
    ] }
  ]),
  makeMap('imm-bailment', 'Bailment, Finder of Goods & Lien', 'Sections 148–171', 'ic-bailment', 'iprac-bailment', [
    'Delivery of possession of movable goods (Kaliaperumal Pillai, Madras HC) + Uniform ordinary prudence care (Sec. 151).',
    'Particular Lien (Sec. 170) vs General Lien (Sec. 171 — 5 categories: Bankers, Factors, Wharfingers, HC Attorneys, Policy-brokers).'
  ], [
    { id: 'imm-bl-b1', title: 'Duties, Finder & Liens', ref: 'Secs. 148–171', short: 'Possession, care, finder sale (2/3rd) & liens.', items: [
      { id: 'imm-bl-1', title: 'Finder of Goods (Secs. 71, 168–169)', ref: 'Secs. 168–169', short: 'Bailee duties; sell if perishable or charges ≥ 2/3rd value', detail: 'Can sue for specific reward offered.' },
      { id: 'imm-bl-2', title: 'Particular vs General Lien', ref: 'Secs. 170–171', short: 'Sec. 170 specific goods worked on; Sec. 171 general account for 5 professions', detail: 'Syndicate Bank v. Vijay Kumar (1992).' }
    ] }
  ]),
  makeMap('imm-pledge', 'Pledge (Pawnor & Pawnee)', 'Sections 172–181', 'ic-pledge', 'iprac-pledge', [
    'Bailment of goods strictly as SECURITY for debt; Pawnee MUST give reasonable notice before sale (Sec. 176).',
    'Pawnor can redeem anytime before actual sale (Sec. 177); non-owner pledges valid under Secs. 178–179.'
  ], [
    { id: 'imm-pl-b1', title: 'Rights & Non-Owner Pledges', ref: 'Secs. 172–181', short: 'Sec. 176 notice, Sec. 177 redemption & Mercantile Agent.', items: [
      { id: 'imm-pl-1', title: 'Lallan Prasad & PTC India (2022)', ref: 'Secs. 176–177', short: 'Cannot sue for debt if unable to return goods; reasonable notice mandatory', detail: 'Distinct from Hypothecation (no possession transfer).' }
    ] }
  ]),
  makeMap('imm-agency', 'Contract of Agency (Creation, Ratification & Delegation)', 'Sections 182–200', 'ic-agency', 'iprac-agency', [
    'Sec. 185: No consideration needed; Minor can be agent (Sec. 184) without personal liability.',
    'Sub-Agent (Sec. 191 — agent of agent) vs Substituted Agent (Sec. 194 — direct agent of principal).'
  ], [
    { id: 'imm-ag-b1', title: 'Creation & Delegation', ref: 'Secs. 182–200', short: 'Express, implied, necessity, estoppel, ratification.', items: [
      { id: 'imm-ag-1', title: 'Sub-Agent vs Substituted Agent', ref: 'Sec. 191 vs Sec. 194', short: 'Privity with agent vs direct privity with principal', detail: 'Delegatus non potest delegare (Sec. 190) with exceptions.' },
      { id: 'imm-ag-2', title: 'Ratification (Secs. 196–200)', ref: 'Secs. 196–200', short: 'Relates back; whole transaction; full knowledge; no third-party injury', detail: 'Cannot ratify a void/illegal act.' }
    ] }
  ]),
  makeMap('imm-agent-rights', 'Rights, Duties & Personal Liability of Agent', 'Sections 211–238', 'ic-agency', 'iprac-agency', [
    'Duties: Instructions, skill, accounts, no secret profits; Rights: Retainer, remuneration, lien (221), indemnity (222–223).',
    'Sec. 230: Agent NOT personally liable except (1) foreign merchant principal, (2) undisclosed principal, (3) principal cannot be sued.'
  ], [
    { id: 'imm-ar-b1', title: 'Fiduciary Duties & Sec. 230', ref: 'Secs. 211–238', short: 'Retainer, lien, indemnity & 3 personal-liability exceptions.', items: [
      { id: 'imm-ar-1', title: 'Personal Liability (Sec. 230)', ref: 'Sec. 230 & 237', short: 'Foreign principal, undisclosed principal, non-suable principal', detail: 'Sec. 237 binds principal for ostensible authority.' }
    ] }
  ]),
  makeMap('imm-agency-term', 'Termination & Irrevocable Agency', 'Sections 201–210', 'ic-agency', 'iprac-agency', [
    'Sec. 201 modes: Revocation, renunciation, completion, death/insanity, insolvency.',
    'Sec. 202: Agency coupled with interest CANNOT be terminated to agent’s prejudice (survives death — Seth Loon Karan Sethiya).'
  ], [
    { id: 'imm-at-b1', title: 'Modes & Sec. 202 Exception', ref: 'Secs. 201–210', short: 'When revocation takes effect & irrevocable POA.', items: [
      { id: 'imm-at-1', title: 'Irrevocable Agency (Sec. 202)', ref: 'Seth Loon Karan (1969)', short: 'POA coupled with financial interest survives death/revocation', detail: 'Sec. 208: termination takes effect only when known to agent/third party.' }
    ] }
  ])
];
