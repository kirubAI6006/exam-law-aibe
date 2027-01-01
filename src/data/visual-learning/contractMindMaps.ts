import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const CONTRACT_URL = 'https://www.indiacode.nic.in/handle/123456789/2187';
export const CONTRACT_REVIEW_DATE = '2026-12-31';

const icaMeta = (
  provision: string,
  lawVersion = 'Indian Contract Act, 1872 (Current)'
): StatutoryMeta => ({
  actName: 'Indian Contract Act, 1872',
  provision,
  lawVersion,
  sourceUrl: CONTRACT_URL,
  verificationStatus: 'Verified',
  lastReviewedDate: CONTRACT_REVIEW_DATE
});

export const CONTRACT_OVERVIEW_MAP: VisualMindNode = {
  id: 'ica-root',
  title: 'Indian Contract Act, 1872 — General Principles & Special Contracts (10-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–J Master Map: Offer & Acceptance · Consideration & Privity · Capacity (Minor) · Free Consent · Void Agreements · Contingent & Quasi-Contracts · Performance & Frustration · Breach & Damages (73–75) · Indemnity & Guarantee · Bailment, Pledge & Agency.',
  detailedExplanation:
    'Enacted 25 April 1872, commenced 1 September 1872. General principles (Secs. 1–75) and Special Contracts (Secs. 124–238; Sale of Goods Secs. 76–123 & Partnership Secs. 239–266 repealed into separate 1930/1932 Acts).',
  statutory: icaMeta('Secs. 1–75 & 124–238 Indian Contract Act, 1872'),
  examImportance: 'Critical',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'ica-a-formation',
      title: 'A. Offer, Acceptance, Communication & Revocation (Secs. 2–9)',
      level: 'chapter',
      shortExplanation:
        'Proposal (2(a)) vs Invitation to Offer · Acceptance Absolute & Unqualified (7) · Communication Rules (4: Postal Rule!) · Revocation before Acceptance Complete (5–6) · General Offer (Carlill) · Knowledge of Offer Mandatory (Lalman Shukla).',
      detailedExplanation:
        'Under Sec. 4, communication of acceptance is complete against PROPOSER when put in course of transmission, and against ACCEPTOR when it reaches proposer (instantaneous contracts like phone/email complete where heard/received — Bhagwandas Goverdhandas Kedia 1966).',
      statutory: icaMeta('Secs. 2–9 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Acceptance'
    },
    {
      id: 'ica-b-consideration',
      title: 'B. Consideration, Privity & Sec. 25 Exceptions (Secs. 2(d), 23–25)',
      level: 'chapter',
      shortExplanation:
        'Quid Pro Quo "at desire of promisor" (2(d)) · Past Consideration Valid in India! · Stranger to Consideration CAN Sue (Chinnaya v. Ramayya), Stranger to Contract CANNOT (Privity + Exceptions) · No Consideration = Void (25) EXCEPT Natural Love, Past Voluntary Service, Time-Barred Debt.',
      detailedExplanation:
        'Unlike English law, Sec. 2(d) expressly recognises past consideration and consideration moving from a third party ("promisee or any other person").',
      statutory: icaMeta('Secs. 2(d) & 25 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Consideration'
    },
    {
      id: 'ica-c-capacity',
      title: 'C. Capacity to Contract & Minor\'s Agreements (Secs. 10–12 & 68)',
      level: 'chapter',
      shortExplanation:
        'Age of Majority (18 yrs), Sound Mind (12), Not Disqualified · Minor\'s Agreement = VOID AB INITIO (Mohori Bibee 1903 PC!) · No Estoppel, No Ratification on Majority · Necessaries Reimbursed ONLY From Minor\'s Estate (Sec. 68).',
      detailedExplanation:
        'Minor can be a promisee/beneficiary (e.g., mortgage in minor\'s favour), but can NEVER be personally bound by a contract or forced to ratify upon turning 18.',
      statutory: icaMeta('Secs. 10–12 & 68 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Minor'
    },
    {
      id: 'ica-d-consent',
      title: 'D. Free Consent & Vitiating Factors (Secs. 13–22)',
      level: 'chapter',
      shortExplanation:
        'Consensus ad idem (13) · Coercion (15) · Undue Influence (16 — dominating position, pardanashin woman) · Fraud (17 — silence NOT fraud unless duty to speak) · Misrepresentation (18) → VOIDABLE (19/19A) · Bilateral Mistake of Fact (20) = VOID; Mistake of Indian Law (21) = Valid!',
      detailedExplanation:
        'Unilateral mistake of fact (Sec. 22) does NOT make a contract voidable, whereas bilateral mistake of essential fact (Sec. 20) renders the agreement void ab initio.',
      statutory: icaMeta('Secs. 13–22 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Coercion'
    },
    {
      id: 'ica-e-void',
      title: 'E. Unlawful Object & Expressly Declared Void Agreements (Secs. 23–30)',
      level: 'chapter',
      shortExplanation:
        'Unlawful Object/Public Policy (23 — Central Inland Water Transport) · Restraint of Marriage (26) · Restraint of Trade (27 — Sale of Goodwill Exception; Niranjan Shankar Golikari) · Restraint of Legal Proceedings (28 — Arbitration Exception) · Uncertainty (29) · Wagering (30 — NOT illegal, collateral valid: Gherulal Parakh!).',
      detailedExplanation:
        'Sec. 27 Indian law is stricter than English law: every restraint of trade (even reasonable post-employment non-compete) is void except statutory goodwill sale.',
      statutory: icaMeta('Secs. 23–30 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Void'
    },
    {
      id: 'ica-f-contingent',
      title: 'F. Contingent Contracts (Secs. 31–36) & Quasi-Contracts (Secs. 68–72)',
      level: 'chapter',
      shortExplanation:
        'Contingent = Collateral Uncertain Event (31–36: Insurance/Guarantee — NOT Wager!) · Quasi-Contracts (Unjust Enrichment): Necessaries (68), Interested Payment (69), Non-Gratuitous Act (70), Finder of Goods (71), Mistake/Coercion Payment (72).',
      detailedExplanation:
        'Quasi-contracts are obligations imposed by law (not agreement) based on Lord Mansfield\'s principle against unjust enrichment.',
      statutory: icaMeta('Secs. 31–36 & 68–72 ICA 1872'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Quasi'
    },
    {
      id: 'ica-g-performance',
      title: 'G. Performance, Time Essence, Novation & Frustration (Secs. 37–67)',
      level: 'chapter',
      shortExplanation:
        'Tender (38) · Joint Promisors (42–45) · Time Essence (55 — ordinarily NOT essence in immovable property!) · Supervening Impossibility / Frustration (56 — Satyabrata Ghose: commercial hardship ≠ frustration!) · Appropriation of Payments (59–61) · Novation/Rescission/Alteration (62) · Restitution (65).',
      detailedExplanation:
        'Sec. 56 covers both initial impossibility (void ab initio) and subsequent impossibility/unlawfulness (frustration). Under Sec. 65, benefit received under a void/discovered-void agreement must be restored.',
      statutory: icaMeta('Secs. 37–67 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Frustration'
    },
    {
      id: 'ica-h-breach',
      title: 'H. Anticipatory Breach & Damages (Secs. 39 & 73–75)',
      level: 'chapter',
      shortExplanation:
        'Anticipatory Breach (39 — Hochster v. De La Tour) · Sec. 73 Unliquidated Damages (Hadley v. Baxendale: Ordinary + Special Contemplated; NO remote loss; Duty to Mitigate!) · Sec. 74 Liquidated Damages / Penalty Ceiling (Reasonable Compensation NOT exceeding sum named — Fateh Chand; ONGC v. Saw Pipes).',
      detailedExplanation:
        'Indian Sec. 74 abolishes the English penalty-vs-liquidated-damages distinction: court awards reasonable compensation UP TO the stipulated maximum (proof of actual loss dispensed with only where genuine pre-estimate is impossible to prove — ONGC v. Saw Pipes).',
      statutory: icaMeta('Secs. 39 & 73–75 ICA 1872'),
      examImportance: 'Critical',
      difficulty: 'Difficult',
      mcqKeyword: 'Damages'
    },
    {
      id: 'ica-i-indemnity',
      title: 'I. Indemnity & Guarantee (Secs. 124–147)',
      level: 'chapter',
      shortExplanation:
        'Indemnity (124–125: 2 parties, primary liability) vs Guarantee (126: 3 parties, secondary liability) · Surety Liability Co-extensive (128 — Bank of Bihar: creditor can sue surety directly!) · Continuing Guarantee (129–131) · Discharge of Surety by Variance (133), Release (134) · Right of Subrogation (140).',
      detailedExplanation:
        'Under Sec. 128, surety\'s liability is co-extensive with principal debtor\'s unless contract provides otherwise — creditor need NOT exhaust remedies against debtor first.',
      statutory: icaMeta('Secs. 124–147 ICA 1872'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Guarantee'
    },
    {
      id: 'ica-j-bailment',
      title: 'J. Bailment, Pledge & Agency (Secs. 148–238)',
      level: 'chapter',
      shortExplanation:
        'Bailment (148–171: Delivery for purpose; Bailee Reasonable Care 151; Particular Lien 170 vs General Lien 171 for Bankers/Factors!) · Pledge (172–179: Bailment as Security; Pawnee Sale Right 176) · Agency (182–238: No Consideration Needed 185; Delegatus Non Potest Delegare 190; Ratification 196; Irrevocable Agency Coupled with Interest 202).',
      detailedExplanation:
        'General lien u/s 171 is restricted strictly to 5 categories (bankers, factors, wharfingers, attorneys of HC, policy brokers); all other bailees have only Particular Lien u/s 170.',
      statutory: icaMeta('Secs. 148–238 ICA 1872'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Bailment'
    }
  ]
};

export const CONTRACT_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'ica-topic-damages',
    title: 'Topic Map 1: Sec. 73 vs Sec. 74 Damages & Doctrine of Frustration (Sec. 56)',
    level: 'chapter',
    shortExplanation: 'Hadley v. Baxendale 2 Limbs (Sec. 73) · Reasonable Compensation Ceiling (Sec. 74) · Impossibility vs Commercial Hardship (Sec. 56).',
    detailedExplanation: 'Core Civil Judge damages-assessment framework for commercial and property contract suits.',
    statutory: icaMeta('Secs. 56, 73, 74 & 75 ICA 1872'),
    examImportance: 'Critical',
    difficulty: 'Difficult',
    children: [
      {
        id: 'ica-dm-73',
        title: '1. Sec. 73 Unliquidated Damages (Hadley v. Baxendale)',
        level: 'concept',
        shortExplanation: 'Limb 1: Loss naturally arising in usual course · Limb 2: Special loss known to both parties at contract time · Remote/indirect loss BARRED · Duty to mitigate.',
        detailedExplanation: 'Compensatory, not punitive; plaintiff must take reasonable steps to minimise loss.',
        statutory: icaMeta('Sec. 73 ICA 1872'),
        examImportance: 'Critical',
        difficulty: 'Moderate'
      },
      {
        id: 'ica-dm-74',
        title: '2. Sec. 74 Stipulated Sum / Earnest Money Forfeiture',
        level: 'concept',
        shortExplanation: 'Maximum ceiling = named sum · Must prove actual loss where quantifiable (Fateh Chand; Kailash Nath 2015) · Genuine pre-estimate recoverable where loss impossible to prove (ONGC v. Saw Pipes).',
        detailedExplanation: 'Earnest money forfeiture in property agreements is also governed by Sec. 74 reasonable-compensation check (Kailash Nath Associates v. DDA 2015).',
        statutory: icaMeta('Sec. 74 ICA 1872'),
        examImportance: 'Critical',
        difficulty: 'Difficult'
      }
    ]
  },
  {
    id: 'ica-topic-special',
    title: 'Topic Map 2: Special Contracts Matrix (Indemnity, Guarantee, Bailment, Pledge & Agency)',
    level: 'chapter',
    shortExplanation: 'Secs. 124–238 side-by-side liabilities, discharge grounds & liens.',
    detailedExplanation: 'Rapid comparison of all five special contracts frequently tested in Civil Judge Prelims.',
    statutory: icaMeta('Secs. 124–238 ICA 1872'),
    examImportance: 'High',
    difficulty: 'Moderate',
    children: [
      {
        id: 'ica-sp-ig',
        title: '1. Indemnity (124) vs Guarantee (126) & Surety Discharge (133–139)',
        level: 'concept',
        shortExplanation: 'Indemnity = 2 parties, primary; Guarantee = 3 parties, co-extensive (128). Variance without surety consent discharges surety u/s 133!',
        detailedExplanation: 'Mere forbearance by creditor to sue principal debtor does NOT discharge surety (Sec. 137).',
        statutory: icaMeta('Secs. 124–147 ICA 1872'),
        examImportance: 'High',
        difficulty: 'Moderate'
      },
      {
        id: 'ica-sp-bp',
        title: '2. Bailment (148), Pledge (172) & Agency (182)',
        level: 'concept',
        shortExplanation: 'Pledge = Bailment for debt security (Pawnee can sell on notice u/s 176); Agency needs NO consideration (185); Agency coupled with interest is irrevocable (202).',
        detailedExplanation: 'Finder of lost goods has bailee\'s duty (Sec. 71) + lien/reward right (Sec. 168) + sale right for perishable goods (Sec. 169).',
        statutory: icaMeta('Secs. 148–238 ICA 1872'),
        examImportance: 'High',
        difficulty: 'Easy'
      }
    ]
  }
];
