import type { LegalStoryAnimation } from './types';

/**
 * Wave 3 — Subject 05: Indian Contract Act, 1872
 * 6 High-Yield Statutory Illustration Stories
 */
export const CONTRACT_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'contract-story-01-postal-rule',
    subjectId: 'contract',
    number: 1,
    title: 'Postal Rule — Split Binding Dates (ICA ss.4–5)',
    subtitle: 'Proposer bound on POSTING · Acceptor bound on RECEIPT by Proposer!',
    archetype: 'statutory-timeline',
    currentSection: 'ICA ss.4–5',
    oldSection: 'Contract Act 1872 ss.4–5',
    verdictLabel: 'PROPOSER BOUND ON OCT 4 · ACCEPTOR ON OCT 6',
    verdictTone: 'amber',
    examTrap: 'Indian law differs from English law! Under ICA s.5, acceptor can REVOKE acceptance before letter reaches proposer (Oct 6) — e.g., via faster telegram/email!',
    landmarkCase: 'Bhagwandas Goverdhandas Kedia v. Girdharilal (AIR 1966 SC 543)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A posts offer letter on Oct 1; B receives it on Oct 3',
        narration: 'Communication of a proposal is complete ONLY when it comes to the knowledge of the offeree B (Oct 3).',
        timeline: {
          title: 'Postal Communication Clock (ICA ss.4–5)',
          nodes: [
            { label: 'Oct 1', sublabel: 'A Posts Offer', status: 'done' },
            { label: 'Oct 3', sublabel: 'B Receives Offer', status: 'active' },
            { label: 'Oct 4', sublabel: 'B Posts Accept', status: 'pending' },
            { label: 'Oct 6', sublabel: 'A Receives Accept', status: 'pending' },
          ],
          highlightBadge: 'Offer complete when B reads it (Oct 3)',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'B posts acceptance letter on Oct 4 → A is INSTANTLY BOUND!',
        narration: 'Under ICA s.4, communication of acceptance is complete as against the PROPOSER (A) the moment B puts it into course of transmission (Oct 4), out of B’s power!',
        timeline: {
          title: 'Split Binding Rule (ICA s.4)',
          nodes: [
            { label: 'Oct 1', sublabel: 'Offer Posted', status: 'done' },
            { label: 'Oct 3', sublabel: 'Offer Read', status: 'done' },
            { label: 'Oct 4', sublabel: 'A Bound! (Posted)', status: 'done' },
            { label: 'Oct 6', sublabel: 'B Bound! (Received)', status: 'active' },
          ],
          highlightBadge: 'A cannot revoke after Oct 4 · B can still revoke before Oct 6!',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'On Oct 5 (while acceptance letter is in post), can B revoke acceptance by faster telegram?',
        narration: 'Check ICA s.5 (Revocation of Acceptance).',
        timeline: {
          title: 'Predict: Oct 5 Telegram Revocation by B',
          nodes: [
            { label: 'Oct 4', sublabel: 'B Posted Accept', status: 'done' },
            { label: 'Oct 5', sublabel: 'B Sends Revocation', status: 'active' },
            { label: 'Oct 6', sublabel: 'Letter Reaches A', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — B’s Revocation on Oct 5 is VALID under ICA s.5!',
        narration: 'Because communication of acceptance is complete against B ONLY when it reaches A (Oct 6), B can validly revoke acceptance anytime before Oct 6!',
        timeline: {
          title: 'Verdict: Split Binding under ICA ss.4–5',
          nodes: [
            { label: 'Oct 4', sublabel: 'A Locked In', status: 'done' },
            { label: 'Oct 5', sublabel: 'B Revokes ✓', status: 'done' },
            { label: 'Oct 6', sublabel: 'Too Late for A', status: 'blocked' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'B posts acceptance on Oct 4 (reaches A on Oct 6). On Oct 5, B sends an express telegram revoking acceptance (reaches A same day). Valid?',
      options: [
        {
          id: 'valid',
          label: 'Valid — Under ICA s.5, acceptor can revoke before acceptance reaches proposer',
          isCorrect: true,
          feedback: 'Correct! Under ICA ss.4–5, B is bound only when the acceptance letter comes to A’s knowledge (Oct 6).',
        },
        {
          id: 'invalid',
          label: 'Invalid — Posting binds both parties simultaneously',
          isCorrect: false,
          feedback: 'Incorrect. Posting binds only the PROPOSER (A), not the acceptor (B) under Indian Contract Act s.4.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Offer & acceptance happen instantaneously over Telephone / Video Call',
      mutatedHeadline: 'Postal Rule DOES NOT Apply — Contract Made Where Acceptance is HEARD!',
      mutatedNarration: 'In Bhagwandas v. Girdharilal (AIR 1966 SC 543), SC held that for instantaneous communication (telephone), the contract is complete only when and WHERE acceptance is heard/received by proposer!',
      mutatedVerdict: 'COMPLETE WHERE HEARD (BHAGWANDAS RULE)',
      mutatedSection: 'Bhagwandas v. Girdharilal (AIR 1966 SC 543)',
      mutatedTone: 'emerald',
      timeline: {
        title: 'Instantaneous Telephone Contract (No Postal Split!)',
        nodes: [
          { label: 'B Speaks', sublabel: 'Acceptance Uttered', status: 'done' },
          { label: 'A Hears', sublabel: 'Contract Complete HERE!', status: 'done' },
        ],
        highlightBadge: 'Jurisdiction = Place where Proposer HEARS acceptance!',
      },
    },
  },
  {
    id: 'contract-story-02-counter-offer',
    subjectId: 'contract',
    number: 2,
    title: 'Invitation to Treat vs Offer vs Counter-Offer',
    subtitle: 'Hyde v. Wrench (1840): Counter-offer KILLS the original offer!',
    archetype: 'escalation-meter',
    currentSection: 'ICA ss.2(a) & 7',
    oldSection: 'Contract Act 1872 s.7',
    verdictLabel: 'NO CONTRACT — ORIGINAL OFFER KILLED (HYDE v. WRENCH)',
    verdictTone: 'rose',
    examTrap: 'Acceptance MUST be absolute and unqualified (ICA s.7). A counter-offer destroys the original offer forever — offeree CANNOT later accept the original price!',
    landmarkCase: 'Hyde v. Wrench (1840) 49 ER 132 · Harvey v. Facey (1893 AC 552)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Price Tag = Invitation to Treat → Seller Offers Farm for ₹10 Lakh',
        narration: 'Display of goods with price tags is only an Invitation to Treat (Boots Cash Chemists). Here, Seller makes a firm Offer to sell farm for ₹10 Lakh.',
        escalation: {
          title: 'Offer Formation Ladder (ICA ss.2 & 7)',
          stages: [
            { label: 'Invitation', section: 'Harvey v. Facey', detail: 'Menu / Price tag', tone: 'blue' },
            { label: 'Offer ₹10L', section: 'ICA s.2(a)', detail: 'Firm proposal', tone: 'emerald' },
            { label: 'Counter ₹9.5L', section: 'Hyde v. Wrench', detail: 'Kills ₹10L offer!', tone: 'rose' },
            { label: 'Acceptance', section: 'ICA s.7', detail: 'Must be mirror!', tone: 'amber' },
          ],
          activeIndex: 1,
          metricLabel: 'Status',
          metricValue: '₹10L Offer Alive',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Buyer replies "I will pay ₹9.5 Lakh" → Original ₹10L Offer DIES!',
        narration: 'Seller rejects ₹9.5L. Next day, Buyer says "Okay, I accept ₹10L!" — Seller refuses.',
        escalation: {
          title: 'Counter-Offer Destroys Original Offer!',
          stages: [
            { label: 'Invitation', section: 'No binding', detail: 'Price tag', tone: 'blue' },
            { label: 'Offer ₹10L', section: 'DEAD!', detail: 'Terminated', tone: 'orange' },
            { label: 'Counter ₹9.5L', section: 'Rejected', detail: 'New offer by Buyer', tone: 'rose' },
            { label: 'Late "Yes"', section: 'No Contract', detail: 'Nothing left to accept', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: '₹10L Offer',
          metricValue: 'EXTINGUISHED',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can Buyer force Seller to sell at ₹10L after previously making a ₹9.5L counter-offer?',
        narration: 'Apply Hyde v. Wrench (1840) & ICA s.7.',
        escalation: {
          title: 'Predict: Acceptance After Counter-Offer',
          stages: [
            { label: '₹10L Offer', section: 'Killed?', detail: 'Predict Below', tone: 'amber' },
            { label: '₹9.5L Counter', section: 'Rejected', detail: 'ICA s.7', tone: 'rose' },
          ],
          activeIndex: 1,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NO CONTRACT — Counter-Offer Extinguished Original Offer (ICA s.7)',
        narration: 'Buyer’s ₹9.5L counter-offer legally rejected and terminated Seller’s ₹10L offer. Buyer’s later "acceptance" is merely a fresh offer that Seller is free to refuse.',
        escalation: {
          title: 'Verdict: No Binding Contract (Hyde v. Wrench)',
          stages: [
            { label: 'Offer ₹10L', section: 'Dead', detail: 'Destroyed', tone: 'orange' },
            { label: 'Counter ₹9.5L', section: 'ICA s.7', detail: 'Not unqualified', tone: 'rose' },
            { label: 'Result', section: 'No Contract', detail: 'Seller free', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
    ],
    predict: {
      prompt: 'A offers to sell land for ₹10L. B replies ₹9.5L (A refuses). B then says "I accept ₹10L." Is there a binding contract?',
      options: [
        {
          id: 'no',
          label: 'No — Counter-offer of ₹9.5L terminated the original ₹10L offer (Hyde v. Wrench)',
          isCorrect: true,
          feedback: 'Correct! Under ICA s.7, qualified acceptance operates as a counter-offer that destroys the original offer.',
        },
        {
          id: 'yes',
          label: 'Yes — Because A never expressly withdrew the ₹10L offer',
          isCorrect: false,
          feedback: 'Incorrect. A counter-offer automatically terminates the original offer without needing express revocation.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: B only asked "Would you accept payment over 2 months?" (Mere Inquiry for Info)',
      mutatedHeadline: 'ORIGINAL OFFER STAYS ALIVE — Mere Inquiry ≠ Counter-Offer!',
      mutatedNarration: 'In Stevenson, Jaques & Co. v. McLean (1880), asking a clarifying question about credit terms does NOT reject the original offer — B can still validly accept ₹10L!',
      mutatedVerdict: 'OFFER ALIVE — BINDING CONTRACT ON ACCEPTANCE',
      mutatedSection: 'Stevenson v. McLean (1880) 5 QBD 346',
      mutatedTone: 'emerald',
      escalation: {
        title: 'Mere Inquiry Preserves Original Offer!',
        stages: [
          { label: 'Offer ₹10L', section: 'ALIVE ✓', detail: 'Still open', tone: 'emerald' },
          { label: 'Mere Inquiry', section: 'Stevenson', detail: 'Not a rejection', tone: 'blue' },
          { label: 'Accept ₹10L', section: 'ICA s.7', detail: 'CONTRACT FORMED!', tone: 'emerald' },
        ],
        activeIndex: 2,
      },
    },
  },
  {
    id: 'contract-story-03-minor-void',
    subjectId: 'contract',
    number: 3,
    title: 'Minor’s Agreement — Void Ab Initio (Mohori Bibee)',
    subtitle: 'Section 11 Competency vs Section 68 Estate Liability for Necessaries',
    archetype: 'decision-gate',
    currentSection: 'ICA ss.11 & 68',
    oldSection: 'Contract Act 1872 s.11',
    verdictLabel: 'VOID AB INITIO — NO PERSONAL LIABILITY (ICA s.11)',
    verdictTone: 'rose',
    examTrap: 'A minor’s agreement is VOID AB INITIO (never voidable) — cannot be ratified even on attaining 18! Exception: Minor can be a BENEFICIARY (mortgagee/payee), and minor’s ESTATE is liable for Necessaries (s.68).',
    landmarkCase: 'Mohori Bibee v. Dharmodas Ghose (1903) ILR 30 Cal 539 (PC)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: '17-year-old Dharmodas mortgages house to moneylender for ₹20,000',
        narration: 'The lender’s attorney knew Dharmodas was a minor yet executed the mortgage deed.',
        decision: {
          inputLabel: 'Mortgage Executed by 17-Year-Old Minor',
          gates: [
            { label: 'Age ≥ 18 (ICA s.11)?', sublabel: 'Checking majority', status: 'pending' },
            { label: 'Estoppel / Restitution?', sublabel: 'Lender knew age', status: 'pending' },
          ],
          outputLabel: 'Checking Competency u/ICA s.11...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Fails ICA s.11 Competency Gate → Agreement is Non-Est (Void Ab Initio)!',
        narration: 'Privy Council held ss.64 & 65 apply only to contracts between competent persons; lender cannot recover ₹20,000.',
        decision: {
          inputLabel: 'Minor’s Mortgage Deed',
          gates: [
            { label: 'Competent (s.11)', sublabel: 'FAIL — Minor', status: 'fail' },
            { label: 'ss.64/65 Refund', sublabel: 'FAIL — Applies to competent', status: 'fail' },
            { label: 'Ratification at 18?', sublabel: 'BARRED — Void from birth', status: 'fail' },
          ],
          outputLabel: 'VOID AB INITIO (Mohori Bibee)!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can a minor ratify his minor-age mortgage after turning 18?',
        narration: 'Apply Mohori Bibee v. Dharmodas Ghose (1903).',
        decision: {
          inputLabel: 'Ratification at Age 18',
          gates: [
            { label: 'Void Ab Initio Rule', sublabel: 'Predict Below', status: 'fail' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'VOID AB INITIO — Cannot Be Ratified (Mohori Bibee)',
        narration: 'What is void from the very beginning has zero legal existence and cannot be validated by subsequent ratification on attaining majority (needs fresh contract with fresh consideration).',
        decision: {
          inputLabel: 'Mohori Bibee (1903 PC)',
          gates: [
            { label: 'ICA s.11', sublabel: 'Void Ab Initio', status: 'fail' },
            { label: 'Ratification', sublabel: 'Invalid', status: 'fail' },
          ],
          outputLabel: 'VOID AB INITIO (ICA s.11)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'What is the legal status of a contract entered into by a minor under Section 11 of the Indian Contract Act?',
      options: [
        {
          id: 'void',
          label: 'Void ab initio — Cannot be ratified even upon attaining majority',
          isCorrect: true,
          feedback: 'Correct! Mohori Bibee (1903) settled that a minor’s agreement is absolutely void ab initio.',
        },
        {
          id: 'voidable',
          label: 'Voidable at the option of the minor upon turning 18',
          isCorrect: false,
          feedback: 'Incorrect. It is NOT voidable — it is strictly void from inception.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Supplier provides food, shelter & schoolbooks (Necessaries u/ICA s.68)',
      mutatedHeadline: 'MINOR’S ESTATE LIABLE (NOT Personal Liability!) u/ICA s.68!',
      mutatedNarration: 'Under ICA s.68 (Quasi-Contract), a supplier of necessaries suited to a minor’s condition in life is entitled to reimbursement strictly from the minor’s PROPERTY/ESTATE — never personal arrest/liability!',
      mutatedVerdict: 'ESTATE LIABLE ONLY — QUASI-CONTRACT (ICA s.68)',
      mutatedSection: 'ICA s.68 (Necessaries Supplied to Minor)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Necessaries Supplied to Minor (s.68)',
        gates: [
          { label: 'Personal Liability?', sublabel: 'NO — Minor immune', status: 'fail' },
          { label: 'Estate Reimbursement', sublabel: 'PASS — u/ICA s.68!', status: 'pass' },
        ],
        outputLabel: 'RECOVER FROM ESTATE (ICA s.68)',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'contract-story-04-free-consent',
    subjectId: 'contract',
    number: 4,
    title: 'Free Consent Vitiators — Voidable vs Void',
    subtitle: 'Coercion/Fraud (s.19 Voidable) vs Bilateral Mistake (s.20 Void) vs Unilateral (s.22 Valid!)',
    archetype: 'decision-gate',
    currentSection: 'ICA ss.14–22',
    oldSection: 'Contract Act 1872 ss.14–22',
    verdictLabel: 'VOID AGREEMENT — BILATERAL MISTAKE (ICA s.20)',
    verdictTone: 'rose',
    examTrap: 'Exam Trap: Bilateral Mistake of Fact (s.20) = VOID; Unilateral Mistake of Fact (s.22) = VALID (NOT voidable!); Mistake of Indian Law (s.21) = NOT voidable; Mistake of FOREIGN Law = treated as Mistake of Fact!',
    landmarkCase: 'Raffles v. Wichelhaus (1864) · Chikkam Ammiraju v. Seshama (1917 Mad)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Both A & B contract to sell a cargo ship that sank yesterday',
        narration: 'Neither seller A nor buyer B knew that the cargo had already perished at sea before the agreement was signed.',
        decision: {
          inputLabel: 'Both Parties Mistaken on Existence of Subject-Matter',
          gates: [
            { label: 'Both Parties Mistaken?', sublabel: 'Bilateral (s.20)', status: 'pass' },
            { label: 'Essential Matter of Fact?', sublabel: 'Existence of goods', status: 'pass' },
          ],
          outputLabel: 'Checking ICA s.20...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'No Consensus Ad Idem → Agreement is VOID u/ICA s.20!',
        narration: 'Unlike Coercion/Fraud/Undue Influence (which make a contract VOIDABLE u/s 19/19A), Bilateral Mistake of Essential Fact makes the agreement VOID.',
        decision: {
          inputLabel: 'Bilateral Mistake of Fact (ICA s.20)',
          gates: [
            { label: 'Coercion/Fraud (s.19)', sublabel: 'Voidable', status: 'pending' },
            { label: 'Bilateral Mistake (s.20)', sublabel: 'VOID!', status: 'fail' },
          ],
          outputLabel: 'VOID AGREEMENT (ICA s.20)!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'If ONLY ONE party makes a mistake of fact (Unilateral Mistake u/ICA s.22), is the contract voidable?',
        narration: 'Watch the classic ICA s.22 trap!',
        decision: {
          inputLabel: 'Unilateral Mistake of Fact (ICA s.22)',
          gates: [
            { label: 'ICA s.22 Effect', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'Bilateral Mistake = VOID (s.20) · Unilateral Mistake = VALID (s.22)!',
        narration: 'Section 22 expressly states a contract is NOT voidable merely because it was caused by ONE of the parties being under a mistake as to a matter of fact.',
        decision: {
          inputLabel: 'ICA Consent Matrix (ss.19–22)',
          gates: [
            { label: 'ss.15–18 (Fraud etc.)', sublabel: 'VOIDABLE (s.19)', status: 'pass' },
            { label: 's.20 (Bilateral)', sublabel: 'VOID', status: 'fail' },
            { label: 's.22 (Unilateral)', sublabel: 'VALID!', status: 'pass' },
          ],
          outputLabel: 'BILATERAL = VOID · UNILATERAL = VALID',
          outputTone: 'amber',
        },
      },
    ],
    predict: {
      prompt: 'Under Section 22 of the Indian Contract Act, a contract caused by ONE party’s mistake as to a matter of fact is:',
      options: [
        {
          id: 'not-voidable',
          label: 'NOT voidable — Remains a VALID binding contract (ICA s.22)',
          isCorrect: true,
          feedback: 'Correct! Unilateral mistake of fact does NOT make a contract voidable under ICA s.22.',
        },
        {
          id: 'void',
          label: 'Void ab initio',
          isCorrect: false,
          feedback: 'Incorrect. Only BILATERAL mistake of essential fact (s.20) renders an agreement void.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Mistake is about FOREIGN Law (e.g., UK Customs Law) by both parties',
      mutatedHeadline: 'Treated as MISTAKE OF FACT → Agreement is VOID (ICA s.21)!',
      mutatedNarration: 'Under ICA s.21, mistake of law in force in India is NOT voidable, BUT mistake as to a law NOT in force in India (Foreign Law) has the SAME effect as a Mistake of Fact (Void u/s 20)!',
      mutatedVerdict: 'FOREIGN LAW MISTAKE = MISTAKE OF FACT (VOID)',
      mutatedSection: 'ICA s.21 (Second Paragraph) + s.20',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'Bilateral Mistake of Foreign Law',
        gates: [
          { label: 'Indian Law?', sublabel: 'NO — Foreign Law', status: 'fail' },
          { label: 'ICA s.21 Rule', sublabel: 'Treated as Fact → VOID', status: 'fail' },
        ],
        outputLabel: 'VOID (FOREIGN LAW = FACT)',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'contract-story-05-frustration',
    subjectId: 'contract',
    number: 5,
    title: 'Doctrine of Frustration — Supervening Impossibility',
    subtitle: 'Music hall burns down vs Commercial price rise (Satyabrata Ghose)',
    archetype: 'spatial-scene',
    currentSection: 'ICA s.56',
    oldSection: 'Contract Act 1872 s.56',
    verdictLabel: 'CONTRACT DISCHARGED — FRUSTRATED (ICA s.56)',
    verdictTone: 'emerald',
    examTrap: 'Section 56 is EXHAUSTIVE in India (Satyabrata Ghose, 1954). Commercial hardship, price hike, or self-induced impossibility NEVER frustrates a contract (Energy Watchdog, 2017)!',
    landmarkCase: 'Satyabrata Ghose v. Mugneeram Bangur (AIR 1954 SC 44) · Energy Watchdog (2017)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Music Hall hired for a grand concert on June 10',
        narration: 'Both parties contract on the fundamental basis that the specific Music Hall exists for the performance (Taylor v. Caldwell).',
        spatial: {
          zoneLabel: 'CONTRACT FOUNDATION INTACT',
          zoneTone: 'safe',
          actors: [
            { id: 'hall', label: 'Music Hall', sublabel: 'Subject-Matter', x: 320, y: 185, tone: 'emerald', shape: 'prop' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Accidental fire destroys the Music Hall on June 5!',
        narration: 'Without fault of either party, the very foundation of the contract is destroyed — performance becomes impossible under ICA s.56 para 2.',
        spatial: {
          zoneLabel: 'DESTRUCTION OF SUBJECT-MATTER → ICA s.56 TRIGGERED',
          zoneTone: 'danger',
          actors: [
            { id: 'hall', label: 'Hall Destroyed', sublabel: 'Accidental Fire', x: 320, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
          ],
          callout: { x: 320, y: 90, text: 'Supervening Impossibility — Foundation Destroyed!' },
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Does mere commercial hardship / steep price hike frustrate a contract u/ICA s.56?',
        narration: 'Apply Satyabrata Ghose (1954) & Energy Watchdog (2017).',
        spatial: {
          zoneLabel: 'CHECK: IMPOSSIBILITY vs COMMERCIAL HARDSHIP',
          zoneTone: 'neutral',
          actors: [
            { id: 'a', label: 'Hall Burnt', sublabel: 'Frustrated (s.56)', x: 200, y: 185, tone: 'emerald', shape: 'prop' },
            { id: 'b', label: 'Coal Price +40%', sublabel: 'Predict Below', x: 440, y: 185, tone: 'amber', shape: 'prop' },
          ],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'Destruction = FRUSTRATED (s.56) · Advance Refunded u/s 65!',
        narration: 'When a contract becomes void u/s 56, both parties are discharged from future performance and any advance received must be restored under ICA s.65.',
        spatial: {
          zoneLabel: 'VERDICT: DISCHARGED u/s 56 + RESTITUTION u/s 65',
          zoneTone: 'safe',
          actors: [
            { id: 's56', label: 'ICA s.56', sublabel: 'Contract Void', x: 210, y: 185, tone: 'emerald', shape: 'prop' },
            { id: 's65', label: 'ICA s.65', sublabel: 'Restore Advance', x: 430, y: 185, tone: 'blue', shape: 'prop' },
          ],
          arrows: [{ x1: 270, y1: 185, x2: 370, y2: 185, label: 'Restitution', tone: 'emerald' }],
        },
      },
    ],
    predict: {
      prompt: 'Indonesian coal prices spike by 50%, making a power-supply contract unprofitable. Is the contract frustrated u/ICA s.56?',
      options: [
        {
          id: 'no',
          label: 'No — Commercial hardship or unprofitability does NOT frustrate a contract (Energy Watchdog)',
          isCorrect: true,
          feedback: 'Correct! Under Satyabrata Ghose & Energy Watchdog (2017), mere rise in cost does not destroy the foundation of the contract.',
        },
        {
          id: 'yes',
          label: 'Yes — Any severe financial loss triggers frustration u/s 56',
          isCorrect: false,
          feedback: 'Incorrect. Section 56 requires fundamental impossibility/impracticality, never mere commercial onerousness.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Contract becomes 3x more expensive due to market price hike (No destruction)',
      mutatedHeadline: 'NOT FRUSTRATED — Must Perform or Pay Damages!',
      mutatedNarration: 'In Energy Watchdog v. CERC (2017), Supreme Court reaffirmed that a contract is not discharged merely because it turns out to be onerous or less profitable.',
      mutatedVerdict: 'BINDING CONTRACT — NO FRUSTRATION (ENERGY WATCHDOG)',
      mutatedSection: 'ICA s.56 (Commercial Hardship Excluded)',
      mutatedTone: 'rose',
      spatial: {
        zoneLabel: 'COMMERCIAL HARDSHIP ≠ IMPOSSIBILITY (STILL BINDING!)',
        zoneTone: 'danger',
        actors: [
          { id: 'p', label: 'Price Rise', sublabel: 'Onerous Only', x: 205, y: 185, tone: 'amber', shape: 'prop' },
          { id: 'c', label: 'Contract Alive', sublabel: 'Must Perform!', x: 435, y: 185, tone: 'rose', shape: 'hazard' },
        ],
      },
    },
  },
  {
    id: 'contract-story-06-hadley-damages',
    subjectId: 'contract',
    number: 6,
    title: 'Remoteness of Damages — Broken Mill Shaft (ICA s.73)',
    subtitle: 'Hadley v. Baxendale: General Damages vs Special Damages Notice Rule',
    archetype: 'decision-gate',
    currentSection: 'ICA s.73',
    oldSection: 'Contract Act 1872 s.73',
    verdictLabel: 'LOST PROFITS TOO REMOTE — NO PRIOR NOTICE',
    verdictTone: 'rose',
    examTrap: 'Section 73 codifies BOTH limbs of Hadley v. Baxendale (1854): (1) Ordinary/Natural damages (always recoverable); (2) Special damages (recoverable ONLY if special circumstances were communicated at contract time!). Remote/indirect loss is NEVER recoverable.',
    landmarkCase: 'Hadley v. Baxendale (1854) 9 Exch 341',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Miller hands broken crankshaft to Carrier without mentioning mill is stopped',
        narration: 'Carrier negligently delays delivery by 5 days; mill remains completely shut and loses huge profits.',
        decision: {
          inputLabel: 'Claim for 5 Days Lost Mill Profits',
          gates: [
            { label: 'Limb 1: Natural Course?', sublabel: 'Usually mills keep spares', status: 'pending' },
            { label: 'Limb 2: Prior Notice?', sublabel: 'Told carrier mill stopped?', status: 'pending' },
          ],
          outputLabel: 'Testing Hadley v. Baxendale Limbs...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Both Limbs Fail for Lost Profits — Carrier Never Knew Mill Had No Spare!',
        narration: 'Stopping an entire mill was a special circumstance not communicated to the carrier when contracting.',
        decision: {
          inputLabel: 'Uncommunicated Mill Shutdown Loss',
          gates: [
            { label: 'Ordinary Loss (Limb 1)', sublabel: 'FAIL — Not ordinary', status: 'fail' },
            { label: 'Special Notice (Limb 2)', sublabel: 'FAIL — Not informed', status: 'fail' },
          ],
          outputLabel: 'Lost Profits Too Remote (ICA s.73)!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can the Miller recover 5 days of lost profits when he NEVER informed the carrier that the mill was shut?',
        narration: 'Apply ICA s.73 & Hadley v. Baxendale (1854).',
        decision: {
          inputLabel: 'Special Loss Without Prior Notice',
          gates: [
            { label: 'Recoverable u/s 73?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'NOT RECOVERABLE — Special Damages Require Prior Communication (ICA s.73)',
        narration: 'Under ICA s.73, compensation is NOT given for any remote and indirect loss. Only ordinary loss OR special loss within contemplation of BOTH parties at contract formation is recoverable.',
        decision: {
          inputLabel: 'ICA s.73 (Hadley v. Baxendale)',
          gates: [
            { label: 'Ordinary Damages', sublabel: 'Recoverable', status: 'pass' },
            { label: 'Unnoticed Special Loss', sublabel: 'BARRED (Too Remote)', status: 'fail' },
          ],
          outputLabel: 'LOST PROFITS BARRED (ICA s.73)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Under ICA s.73 (Hadley v. Baxendale), when are Special Damages recoverable for breach of contract?',
      options: [
        {
          id: 'notice',
          label: 'ONLY when special circumstances were known to BOTH parties at the time of making the contract',
          isCorrect: true,
          feedback: 'Correct! That is the exact second limb of Hadley v. Baxendale codified in ICA s.73.',
        },
        {
          id: 'always',
          label: 'Always, even if the breaching party had no idea about the special loss',
          isCorrect: false,
          feedback: 'Incorrect. Uncommunicated special/remote losses are expressly barred by ICA s.73.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Miller EXPRESSLY told Carrier at booking: "My mill is stopped until this shaft returns!"',
      mutatedHeadline: 'SPECIAL DAMAGES RECOVERABLE — Limb 2 Satisfied!',
      mutatedNarration: 'Because the special circumstance was expressly communicated at the time of contract, lost profits were within both parties’ contemplation → recoverable under ICA s.73!',
      mutatedVerdict: 'SPECIAL DAMAGES RECOVERABLE (ICA s.73 LIMB 2)',
      mutatedSection: 'ICA s.73 (Contemplation of Both Parties)',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Express Notice Given at Booking',
        gates: [
          { label: 'Prior Communication', sublabel: 'PASS — Carrier informed', status: 'pass' },
          { label: 'Within Contemplation', sublabel: 'PASS — Limb 2 Met', status: 'pass' },
        ],
        outputLabel: 'SPECIAL DAMAGES GRANTED (s.73)',
        outputTone: 'emerald',
      },
    },
  },
];
