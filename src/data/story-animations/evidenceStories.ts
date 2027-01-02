import type { LegalStoryAnimation } from './types';

/**
 * Wave 2 — Subject 04: Indian Evidence Act, 1872 & Bharatiya Sakshya Adhiniyam, 2023 (BSA)
 * 6 High-Yield Evidentiary Story Animations
 */
export const EVIDENCE_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'ev-story-01-res-gestae',
    subjectId: 'evidence-bsa',
    number: 1,
    title: 'Res Gestae — Same Transaction Spontaneity Window',
    subtitle: 'Bystander cry during stabbing vs Statement made 3 hours later',
    archetype: 'statutory-timeline',
    currentSection: 'BSA s.4',
    oldSection: 'IEA s.6',
    verdictLabel: 'ADMISSIBLE AS RES GESTAE (BSA s.4)',
    verdictTone: 'emerald',
    examTrap: 'Res Gestae is an exception to the Hearsay Rule! Spontaneity leaving NO time for fabrication is the sole test (Gentela Vijayavardhan Rao, 1996).',
    landmarkCase: 'R. v. Foster (1834) · Gentela Vijayavardhan Rao v. State of A.P. (1996) 6 SCC 241',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Bystander shouts assailant’s name AT THE INSTANT of assault',
        narration: 'While A stabs Z on a street, witness W screams: "Look, A is stabbing Z!" — heard by passerby P arriving seconds later.',
        timeline: {
          title: 'Res Gestae Spontaneity Window (BSA s.4 | IEA s.6)',
          nodes: [
            { label: '0 sec', sublabel: 'Stabbing Occurs', status: 'active' },
            { label: '+2 sec', sublabel: 'W Screams Name', status: 'done' },
            { label: '+1 min', sublabel: 'Same Transaction', status: 'done' },
            { label: '+3 hrs', sublabel: 'Fabrication Risk', status: 'blocked' },
          ],
          highlightBadge: 'Spontaneous utterance = Part of Same Transaction!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Zero time for concoction → Hearsay exception triggers!',
        narration: 'Even though P did not see the stabbing himself, P’s testimony about W’s contemporaneous cry is relevant u/BSA s.4.',
        timeline: {
          title: 'Spontaneity Test Passed (BSA s.4 Ill. a)',
          nodes: [
            { label: 'Act', sublabel: 'Assault', status: 'done' },
            { label: 'Cry', sublabel: 'Contemporaneous', status: 'done' },
            { label: 'Admissible', sublabel: 'BSA s.4 ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is passerby P’s evidence of W’s simultaneous cry admissible u/BSA s.4?',
        narration: 'Check the Res Gestae exception to Hearsay.',
        timeline: {
          title: 'Predict: Contemporaneous Bystander Cry',
          nodes: [
            { label: '0 sec', sublabel: 'Act', status: 'done' },
            { label: '+2 sec', sublabel: 'Cry by W', status: 'active' },
            { label: 'Admissible?', sublabel: 'Predict Below', status: 'pending' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'RELEVANT & ADMISSIBLE as Res Gestae (BSA s.4 / IEA s.6)',
        narration: 'Facts so connected with a fact in issue as to form part of the same transaction are relevant whether they occurred at the same time/place or different times/places — provided spontaneity eliminates fabrication.',
        timeline: {
          title: 'Verdict: Admissible u/BSA s.4',
          nodes: [
            { label: 'Assault', sublabel: 'Fact in Issue', status: 'done' },
            { label: 'Bystander Cry', sublabel: 'Same Transaction', status: 'done' },
            { label: 'Relevant ✓', sublabel: 'BSA s.4', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Bystander W screams "A is stabbing Z!" during the assault. Is P’s testimony about W’s shout admissible u/BSA s.4?',
      options: [
        {
          id: 'yes',
          label: 'Yes — Admissible as Res Gestae (same transaction, spontaneous)',
          isCorrect: true,
          feedback: 'Correct! BSA s.4 Illustration (a) expressly admits words spoken by bystanders at or immediately around the beating.',
        },
        {
          id: 'no',
          label: 'No — Strictly barred as hearsay evidence',
          isCorrect: false,
          feedback: 'Incorrect. Res Gestae (BSA s.4 / IEA s.6) is a classic statutory exception to the hearsay bar.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Witness narrates the incident calmly 3 hours later at the police station',
      mutatedHeadline: 'INADMISSIBLE as Res Gestae — Spontaneity Interval Broken!',
      mutatedNarration: 'After 3 hours, the transaction ended and time for reflection/fabrication intervened (Gentela Vijayavardhan Rao, 1996). Cannot be admitted u/BSA s.4!',
      mutatedVerdict: 'BARRED — NOT RES GESTAE (NARRATION OF PAST EVENT)',
      mutatedSection: 'BSA s.4 (Failed Spontaneity Test)',
      mutatedTone: 'rose',
      timeline: {
        title: '3-Hour Gap → Transaction Ended (Barred!)',
        nodes: [
          { label: '0 sec', sublabel: 'Incident', status: 'done' },
          { label: '+3 hrs', sublabel: 'Calm Narration', status: 'blocked' },
          { label: 'BSA s.4', sublabel: 'INADMISSIBLE', status: 'blocked' },
        ],
        highlightBadge: 'Narrative of past event ≠ Res Gestae!',
      },
    },
  },
  {
    id: 'ev-story-02-sec27-recovery',
    subjectId: 'evidence-bsa',
    number: 2,
    title: 'Custodial Confession Filter — Pulukuri Kottaya Rule',
    subtitle: 'What exact words survive BSA s.23(2) Proviso (old IEA s.27)?',
    archetype: 'decision-gate',
    currentSection: 'BSA ss.22–23(2) Proviso',
    oldSection: 'IEA ss.25–27',
    verdictLabel: 'ONLY RECOVERY PORTION ADMISSIBLE (BSA s.23(2))',
    verdictTone: 'amber',
    examTrap: '"Fact discovered" is NOT merely the physical knife — it is the PLACE of concealment + accused’s KNOWLEDGE thereof! Past user ("with which I killed Z") MUST be severed out.',
    landmarkCase: 'Pulukuri Kottaya v. Emperor (AIR 1947 PC 67)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Accused in police custody makes a 2-part statement',
        narration: 'Accused says to police: (Part A) "I stabbed Z to death with a spear..." + (Part B) "...which I hid behind the banyan tree." Police recover the spear from behind the banyan tree.',
        decision: {
          inputLabel: '"I killed Z with spear + hid behind banyan tree"',
          gates: [
            { label: 'Part A: "I killed Z"', sublabel: 'Confession to police', status: 'pending' },
            { label: 'Part B: "Hid behind tree"', sublabel: 'Leads to discovery', status: 'pending' },
            { label: 'Actual Recovery?', sublabel: 'Spear found there', status: 'pending' },
          ],
          outputLabel: 'Applying Pulukuri Kottaya Filter...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Statutory Filter SLICES OUT Part A and Admits ONLY Part B!',
        narration: 'BSA s.23(1)–(2) bars confessions to police, while the Proviso (old s.27) admits ONLY the distinct information that directly leads to discovery of a fact.',
        decision: {
          inputLabel: 'Judicial Scissors Applied (BSA s.23(2) Proviso)',
          gates: [
            { label: '"I killed Z with it"', sublabel: 'EXCLUDED (Barred)', status: 'fail' },
            { label: '"Hid behind banyan tree"', sublabel: 'ADMITTED (Distinct fact)', status: 'pass' },
            { label: 'Spear Recovered', sublabel: 'Confirms knowledge', status: 'pass' },
          ],
          outputLabel: 'Only Concealment & Knowledge Admitted!',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is the phrase "with which I murdered Z" admissible u/BSA s.23(2) Proviso?',
        narration: 'Apply Pulukuri Kottaya (1947).',
        decision: {
          inputLabel: 'Part A ("I murdered Z") vs Part B ("Hid spear")',
          gates: [
            { label: 'Part A', sublabel: 'Past user of weapon', status: 'fail' },
            { label: 'Part B', sublabel: 'Place of concealment', status: 'pass' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'ONLY Part B Admissible — Part A Strictly Excluded!',
        narration: 'BSA s.23(2) Proviso (old IEA s.27) proves ONLY accused’s authorship of concealment and knowledge of where the weapon lay — prosecution must independently prove the weapon was used in murder.',
        decision: {
          inputLabel: 'Pulukuri Kottaya Rule (AIR 1947 PC 67)',
          gates: [
            { label: 'Confessional Part A', sublabel: 'BARRED', status: 'fail' },
            { label: 'Discovery Part B', sublabel: 'ADMISSIBLE', status: 'pass' },
          ],
          outputLabel: 'PART B ONLY (BSA s.23(2) PROVISO)',
          outputTone: 'amber',
        },
      },
    ],
    predict: {
      prompt: 'Accused in custody says: "I murdered Z with the knife I buried under my shed." Knife is recovered. What is admissible?',
      options: [
        {
          id: 'only-b',
          label: 'ONLY "I buried the knife under my shed" — "I murdered Z" is strictly excluded',
          isCorrect: true,
          feedback: 'Correct! Pulukuri Kottaya excludes past-user confessional statements and admits only the distinct discovery info.',
        },
        {
          id: 'whole',
          label: 'The entire statement including "I murdered Z" because recovery confirmed it',
          isCorrect: false,
          feedback: 'Incorrect. Recovery never validates the confessional part ("I murdered Z") under BSA s.23(2) / IEA s.27.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Police ALREADY knew the knife was under the shed before accused spoke',
      mutatedHeadline: 'ENTIRE STATEMENT INADMISSIBLE — No "Discovery" Occurred!',
      mutatedNarration: 'A fact ALREADY known to police cannot be "rediscovered" u/BSA s.23(2) Proviso! Without fresh discovery caused by accused’s information, zero portion is admissible.',
      mutatedVerdict: '100% BARRED — ALREADY KNOWN TO POLICE',
      mutatedSection: 'BSA s.23(2) Proviso (Discovery Failed)',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'Location Already Known to Police',
        gates: [
          { label: 'Fresh Fact Discovered?', sublabel: 'FAIL — Already known', status: 'fail' },
          { label: 'BSA s.23(2) Proviso', sublabel: 'INAPPLICABLE', status: 'fail' },
        ],
        outputLabel: 'WHOLE STATEMENT BARRED',
        outputTone: 'rose',
      },
    },
  },
  {
    id: 'ev-story-03-dying-declaration',
    subjectId: 'evidence-bsa',
    number: 3,
    title: 'Dying Declaration — Admissibility & Survival Flip',
    subtitle: 'Can conviction rest SOLELY on an uncorroborated Dying Declaration?',
    archetype: 'decision-gate',
    currentSection: 'BSA s.26(a)',
    oldSection: 'IEA s.32(1)',
    verdictLabel: 'SOLE BASIS FOR CONVICTION IF TRUE & VOLUNTARY',
    verdictTone: 'emerald',
    examTrap: 'Indian law does NOT require imminent expectation of death (unlike English law — Pakala Narayana Swami)! And if declarant SURVIVES, it is NOT a dying declaration u/s 26(a)!',
    landmarkCase: 'Khushal Rao v. State of Bombay (AIR 1958 SC 22) · Pakala Narayana Swami (1939 PC)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Victim names assailant before Magistrate, then succumbs to injuries',
        narration: 'Doctor certifies fit state of mind; Magistrate records clear, voluntary statement identifying A as attacker. Victim dies later that night.',
        decision: {
          inputLabel: 'Statement as to Cause of Death',
          gates: [
            { label: 'Cause / Circumstances?', sublabel: 'BSA s.26(a)', status: 'pass' },
            { label: 'Declarant Died?', sublabel: 'YES — Fatal injury', status: 'pass' },
            { label: 'True & Voluntary?', sublabel: 'Fit mind certified', status: 'pass' },
          ],
          outputLabel: 'Testing Khushal Rao Standard...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Nemo moriturus praesumitur mentire — Truth sits on dying lips',
        narration: 'Under Khushal Rao (1958), if court is satisfied the Dying Declaration is truthful, voluntary, and unprompted, corroboration is NOT a rule of law.',
        decision: {
          inputLabel: 'Voluntary, Unprompted Dying Declaration',
          gates: [
            { label: 'Expectation of Death?', sublabel: 'NOT mandatory in India', status: 'pass' },
            { label: 'Corroboration Needed?', sublabel: 'Rule of prudence, NOT law', status: 'pass' },
          ],
          outputLabel: 'Substantive Evidence — Can Convict Alone!',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can an accused be convicted SOLELY on a truthful, voluntary Dying Declaration?',
        narration: 'Apply Khushal Rao v. State of Bombay (1958).',
        decision: {
          inputLabel: 'Truthful Dying Declaration + No Eyewitness',
          gates: [
            { label: 'Sole Basis Valid?', sublabel: 'Predict Below', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'YES — Substantive Evidence Capable of Sole Conviction (BSA s.26(a))',
        narration: 'A dying declaration stands on the same footing as any other piece of evidence. Once found completely reliable and voluntary, conviction can rest solely on it without corroboration.',
        decision: {
          inputLabel: 'Khushal Rao v. State of Bombay (1958)',
          gates: [
            { label: 'Substantive Evidence', sublabel: 'PASS', status: 'pass' },
            { label: 'Sole Conviction', sublabel: 'PERMITTED', status: 'pass' },
          ],
          outputLabel: 'CONVICTION VALID (BSA s.26(a))',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'Is corroboration mandatory as a rule of law before convicting on a voluntary, truthful Dying Declaration?',
      options: [
        {
          id: 'no-law',
          label: 'No — Corroboration is only a rule of prudence, NOT a rule of law (Khushal Rao)',
          isCorrect: true,
          feedback: 'Correct! If wholly reliable and voluntary, a Dying Declaration alone can sustain conviction.',
        },
        {
          id: 'mandatory',
          label: 'Yes — Conviction without independent eyewitness is illegal',
          isCorrect: false,
          feedback: 'Incorrect. Khushal Rao (1958) settled that no rule of law mandates corroboration of a reliable dying declaration.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Victim miraculously SURVIVES after making the statement',
      mutatedHeadline: 'NOT a Dying Declaration u/BSA s.26(a) — Only Corroboration / Contradiction!',
      mutatedNarration: 'If the maker survives, death is NOT in question — so BSA s.26(a) fails! The prior statement can ONLY be used to corroborate (BSA s.160 / IEA s.157) or contradict (BSA s.148 / IEA s.145) the witness in court.',
      mutatedVerdict: 'INADMISSIBLE u/s 26(a) → USE u/BSA s.160 or s.148',
      mutatedSection: 'BSA s.160 (Corroboration) / s.148 (Contradiction)',
      mutatedTone: 'amber',
      decision: {
        inputLabel: 'Maker of Statement SURVIVED',
        gates: [
          { label: 'Death Occurred?', sublabel: 'FAIL — Witness alive', status: 'fail' },
          { label: 'BSA s.26(a) Valid?', sublabel: 'NO — Barred', status: 'fail' },
          { label: 'BSA s.160 / s.148', sublabel: 'Corroboration / Contradiction', status: 'pass' },
        ],
        outputLabel: 'NOT DYING DECLARATION (USE s.160/148)',
        outputTone: 'amber',
      },
    },
  },
  {
    id: 'ev-story-04-electronic-63',
    subjectId: 'evidence-bsa',
    number: 4,
    title: 'Electronic Evidence — Original Device vs BSA s.63 Certificate',
    subtitle: 'Arjun Panditrao Khotkar (2020) & BSA 2023 s.63 (Hash Value!)',
    archetype: 'decision-gate',
    currentSection: 'BSA ss.61–63',
    oldSection: 'IEA ss.65A–65B',
    verdictLabel: 'BSA s.63 CERTIFICATE MANDATORY FOR COPY',
    verdictTone: 'rose',
    examTrap: 'BSA s.63(4) requires BOTH the person in charge of device AND an EXPERT to sign the Schedule Certificate (including Hash Value)! Original device = Primary evidence (no certificate needed).',
    landmarkCase: 'Arjun Panditrao Khotkar v. Kailash Kishanrao Gorantyal (2020) 7 SCC 1',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Party produces CCTV video copied onto a pen drive without Certificate',
        narration: 'The original DVR hard disk remains in the office; only a secondary copy on a USB pen drive is tendered in court without a s.63 BSA / s.65B(4) certificate.',
        decision: {
          inputLabel: 'Secondary Copy (USB Pen Drive)',
          gates: [
            { label: 'Original Device Produced?', sublabel: 'NO — Copy only', status: 'fail' },
            { label: 's.63 BSA Certificate?', sublabel: 'MISSING', status: 'fail' },
          ],
          outputLabel: 'Testing Electronic Admissibility...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Arjun Panditrao (3-Judge Bench): Certificate is MANDATORY Condition Precedent',
        narration: 'Overruling Shafhi Mohammad (2018), the SC affirmed Anvar P.V. (2014): secondary electronic records are INADMISSIBLE without the statutory certificate.',
        decision: {
          inputLabel: 'Uncertified Pen Drive Copy',
          gates: [
            { label: 'Primary Evidence?', sublabel: 'NO', status: 'fail' },
            { label: 'BSA s.63(4) Certificate', sublabel: 'ABSENT — Mandatory!', status: 'fail' },
          ],
          outputLabel: 'INADMISSIBLE WITHOUT CERTIFICATE!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is a pen-drive copy of CCTV footage admissible WITHOUT a BSA s.63(4) / IEA s.65B(4) certificate?',
        narration: 'Apply Arjun Panditrao Khotkar (2020).',
        decision: {
          inputLabel: 'USB Copy · No Certificate',
          gates: [
            { label: 'Condition Precedent', sublabel: 'Missing', status: 'fail' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'INADMISSIBLE — Certificate is Mandatory for Secondary Electronic Copy',
        narration: 'Without a s.63(4) BSA certificate (with Schedule form + Hash value + expert signature), secondary electronic records cannot be admitted. Oral evidence cannot substitute it.',
        decision: {
          inputLabel: 'Arjun Panditrao + BSA s.63(4)',
          gates: [
            { label: 'Secondary Copy', sublabel: 'Requires Certificate', status: 'fail' },
            { label: 'BSA s.63 Schedule', sublabel: 'Custodian + Expert + Hash', status: 'pass' },
          ],
          outputLabel: 'INADMISSIBLE (MISSING s.63 CERT)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'A party tenders a CD/pen-drive copy of CCTV footage WITHOUT a s.63(4) BSA / s.65B(4) IEA certificate. Admissible?',
      options: [
        {
          id: 'inadmissible',
          label: 'Inadmissible — Certificate is mandatory for secondary electronic evidence',
          isCorrect: true,
          feedback: 'Correct! Arjun Panditrao Khotkar (2020) held the certificate is a mandatory condition precedent for secondary copies.',
        },
        {
          id: 'oral',
          label: 'Admissible if the witness orally confirms the video is genuine',
          isCorrect: false,
          feedback: 'Incorrect. Oral evidence cannot bypass the mandatory statutory certificate for secondary electronic records.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Owner steps into witness box and produces the ORIGINAL phone / DVR hard disk',
      mutatedHeadline: 'ADMISSIBLE AS PRIMARY EVIDENCE — No Certificate Required!',
      mutatedNarration: 'When the original electronic device itself is produced before the Court (BSA s.57 Explanations 4–7 & Arjun Panditrao), it is PRIMARY evidence — s.63(4) certificate is unnecessary!',
      mutatedVerdict: 'ADMISSIBLE — PRIMARY ELECTRONIC EVIDENCE',
      mutatedSection: 'BSA s.57 (Explanations 4–7) & Arjun Panditrao',
      mutatedTone: 'emerald',
      decision: {
        inputLabel: 'Original Device Produced in Court',
        gates: [
          { label: 'Original Device', sublabel: 'PASS — Primary Evidence', status: 'pass' },
          { label: 's.63 Cert Required?', sublabel: 'NOT NEEDED for Primary!', status: 'pass' },
        ],
        outputLabel: 'ADMISSIBLE (PRIMARY EVIDENCE)',
        outputTone: 'emerald',
      },
    },
  },
  {
    id: 'ev-story-05-presumptions',
    subjectId: 'evidence-bsa',
    number: 5,
    title: 'Presumptions Ladder — May → Shall → Conclusive Proof',
    subtitle: 'Discretionary vs Mandatory Rebuttable vs Irrebuttable Statutory Wall',
    archetype: 'escalation-meter',
    currentSection: 'BSA s.2(h), (l), (b)',
    oldSection: 'IEA s.4',
    verdictLabel: 'CONCLUSIVE PROOF — REBUTTAL BARRED!',
    verdictTone: 'rose',
    examTrap: 'Under BSA s.116 (old IEA s.112 — Birth during valid marriage), legitimacy is CONCLUSIVE PROOF unless "non-access" is proved! Compare: May Presume (s.119) vs Shall Presume (s.118 Dowry Death).',
    landmarkCase: 'Goutam Kundu v. State of W.B. (1993) · Nandlal Wasudeo Badwaik (2014)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Tier 1: "May Presume" — Court Has Discretion',
        narration: 'Court MAY presume a fact (e.g., stolen goods found soon after theft u/BSA s.119 Ill. a) OR may call for proof. Presumption of Fact (rebuttable).',
        escalation: {
          title: '3-Tier Evidentiary Presumptions Ladder (BSA s.2)',
          stages: [
            { label: 'May Presume', section: 'BSA s.2(h)', detail: 'Discretionary · Rebuttable', tone: 'blue' },
            { label: 'Shall Presume', section: 'BSA s.2(l)', detail: 'Mandatory · Rebuttable', tone: 'amber' },
            { label: 'Conclusive Proof', section: 'BSA s.2(b)', detail: 'Irrebuttable Law Wall!', tone: 'rose' },
          ],
          activeIndex: 0,
          metricLabel: 'Judicial Discretion',
          metricValue: 'Court MAY Presume',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Tier 2 → Tier 3: "Shall Presume" → "Conclusive Proof"',
        narration: 'In "Shall Presume" (e.g., Dowry Death u/BSA s.118), Court MUST presume until disproved. In "Conclusive Proof" (e.g., BSA s.116 legitimacy), Court MUST forbid counter-evidence!',
        escalation: {
          title: '3-Tier Evidentiary Presumptions Ladder (BSA s.2)',
          stages: [
            { label: 'May Presume', section: 'BSA s.2(h)', detail: 'Discretionary', tone: 'blue' },
            { label: 'Shall Presume', section: 'BSA s.2(l)', detail: 'Mandatory + Rebuttable', tone: 'amber' },
            { label: 'Conclusive Proof', section: 'BSA s.2(b)', detail: 'NO Rebuttal Allowed!', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: 'Rebuttal Status',
          metricValue: 'IRREBUTTABLE WALL',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Where statute declares Fact A to be "Conclusive Proof" of Fact B, can opposite party lead evidence to disprove B?',
        narration: 'Test BSA s.2(b) (old IEA s.4).',
        escalation: {
          title: 'Predict: Conclusive Proof',
          stages: [
            { label: 'May Presume', section: 's.2(h)', detail: 'Rebuttable', tone: 'blue' },
            { label: 'Shall Presume', section: 's.2(l)', detail: 'Rebuttable', tone: 'amber' },
            { label: 'Conclusive Proof', section: 's.2(b)', detail: 'Predict Below', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'IRREBUTTABLE — Court Shall NOT Allow Evidence to Disprove It!',
        narration: 'Examples of Conclusive Proof in BSA: s.35 (Judgments in rem), s.116 (Birth during valid marriage unless non-access proved).',
        escalation: {
          title: 'Verdict: Conclusive Proof (BSA s.2(b))',
          stages: [
            { label: 'May Presume', section: 'Presumption of Fact', detail: 'Discretionary', tone: 'blue' },
            { label: 'Shall Presume', section: 'Rebuttable Law', detail: 'Mandatory until disproved', tone: 'amber' },
            { label: 'Conclusive Proof', section: 'Irrebuttable Law', detail: 'ACTIVE — Barred!', tone: 'rose' },
          ],
          activeIndex: 2,
        },
      },
    ],
    predict: {
      prompt: 'When a statute declares one fact to be "Conclusive Proof" of another (BSA s.2(b)), what must the Court do?',
      options: [
        {
          id: 'bar',
          label: 'Regard the other fact as proved and NOT allow evidence to disprove it',
          isCorrect: true,
          feedback: 'Correct! Conclusive Proof is an irrebuttable presumption of law (praesumptio juris et de jure).',
        },
        {
          id: 'allow',
          label: 'Allow the opposite party to freely rebut it by preponderance of probabilities',
          isCorrect: false,
          feedback: 'Incorrect. That describes "Shall Presume" (rebuttable presumption of law), NOT "Conclusive Proof".',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Presumption is "Shall Presume" (e.g., BSA s.118 Dowry Death / NI Act s.139)',
      mutatedHeadline: 'Mandatory Start — BUT Opposite Party CAN Rebut!',
      mutatedNarration: 'Under "Shall Presume" (BSA s.2(l)), court has zero discretion to ignore the presumption initially, but MUST allow the opposite party to disprove it!',
      mutatedVerdict: 'SHALL PRESUME — REBUTTABLE PRESUMPTION OF LAW',
      mutatedSection: 'BSA s.2(l) (old IEA s.4)',
      mutatedTone: 'amber',
      escalation: {
        title: 'Mutated: Shall Presume (Mandatory but Rebuttable)',
        stages: [
          { label: 'May Presume', section: 's.2(h)', detail: 'Discretionary', tone: 'blue' },
          { label: 'Shall Presume', section: 's.2(l)', detail: 'ACTIVE — Rebuttable!', tone: 'amber' },
          { label: 'Conclusive Proof', section: 's.2(b)', detail: 'Irrebuttable', tone: 'rose' },
        ],
        activeIndex: 1,
        metricLabel: 'Rebuttal',
        metricValue: 'ALLOWED',
      },
    },
  },
  {
    id: 'ev-story-06-witness-exam',
    subjectId: 'evidence-bsa',
    number: 6,
    title: 'Witness Examination & Hostile Witness Flip',
    subtitle: 'Chief → Cross → Re-Examination & Leading Questions Rule',
    archetype: 'statutory-timeline',
    currentSection: 'BSA ss.142–146 & 157',
    oldSection: 'IEA ss.137–143 & 154',
    verdictLabel: 'LEADING QUESTIONS BARRED IN CHIEF (BSA s.146)',
    verdictTone: 'amber',
    examTrap: 'Evidence of a Hostile Witness (BSA s.157 / IEA s.154) is NOT washed off the record! The portion corroborated by reliable evidence can still be relied upon (Sat Paul v. Delhi Administration).',
    landmarkCase: 'Sat Paul v. Delhi Administration (1976) 1 SCC 727',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Statutory Order of Witness Examination (BSA s.143)',
        narration: 'Every witness passes through 3 ordered stages: (1) Examination-in-Chief by calling party → (2) Cross-Examination by adverse party → (3) Re-Examination to clarify ambiguities.',
        timeline: {
          title: 'Order of Examination (BSA ss.142–146)',
          nodes: [
            { label: '1. Chief', sublabel: 'No Leading Qs', status: 'active' },
            { label: '2. Cross', sublabel: 'Leading Qs Allowed!', status: 'pending' },
            { label: '3. Re-Exam', sublabel: 'Clarify New Matter', status: 'pending' },
          ],
          highlightBadge: 'Leading Question = Question suggesting the desired answer (BSA s.146(1))',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Prosecutor asks Leading Question in Chief — Defence Objects!',
        narration: 'Under BSA s.146(2), leading questions MUST NOT be asked in Chief or Re-Examination if objected to, except on introductory/undisputed matters with Court’s permission.',
        timeline: {
          title: 'Leading Question Objection Sustained in Chief!',
          nodes: [
            { label: '1. Chief', sublabel: 'Leading Q BLOCKED', status: 'blocked' },
            { label: '2. Cross', sublabel: 'Leading Q PERMITTED', status: 'done' },
            { label: '3. Re-Exam', sublabel: 'No Leading Qs', status: 'pending' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'In which stage are Leading Questions freely permitted as of right?',
        narration: 'Check BSA s.146(4) (old IEA s.143).',
        timeline: {
          title: 'Predict: Leading Questions Permission',
          nodes: [
            { label: 'Chief', sublabel: 'Barred if objected', status: 'blocked' },
            { label: 'Cross', sublabel: 'Predict Below', status: 'active' },
            { label: 'Re-Exam', sublabel: 'Barred if objected', status: 'blocked' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'CROSS-EXAMINATION ONLY (BSA s.146(4) / IEA s.143)',
        narration: 'Leading questions may be asked freely in Cross-Examination to test veracity, expose bias, and shake credit — barred in Chief/Re-Exam except introductory/undisputed facts.',
        timeline: {
          title: 'Verdict: Leading Questions in Cross-Exam (BSA s.146)',
          nodes: [
            { label: 'Chief', sublabel: 'No Leading', status: 'blocked' },
            { label: 'Cross ✓', sublabel: 'Leading Allowed', status: 'done' },
            { label: 'Re-Exam', sublabel: 'Clarify Only', status: 'blocked' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'Under BSA s.146 (old IEA ss.142–143), in which stage may leading questions be asked as of right?',
      options: [
        {
          id: 'cross',
          label: 'Cross-Examination (BSA s.146(4))',
          isCorrect: true,
          feedback: 'Correct! Leading questions are permitted as of right in Cross-Examination.',
        },
        {
          id: 'chief',
          label: 'Examination-in-Chief even when adverse party objects',
          isCorrect: false,
          feedback: 'Incorrect. BSA s.146(2) prohibits leading questions in Chief/Re-Exam if objected to by adverse party.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Prosecution’s own witness turns HOSTILE during Examination-in-Chief (BSA s.157)',
      mutatedHeadline: 'Court Permits Calling Party to Cross-Examine Own Witness!',
      mutatedNarration: 'Under BSA s.157 (old IEA s.154), with Court’s leave, the calling party can put leading/cross-examination questions to its own hostile witness — and truthful parts of the testimony STILL remain admissible!',
      mutatedVerdict: 'HOSTILE WITNESS — OWN PARTY MAY CROSS-EXAMINE (BSA s.157)',
      mutatedSection: 'BSA s.157 (old IEA s.154)',
      mutatedTone: 'emerald',
      timeline: {
        title: 'Hostile Witness (BSA s.157) — Leading Qs Unlocked in Chief!',
        nodes: [
          { label: 'Chief', sublabel: 'Witness Turns Hostile', status: 'active' },
          { label: 'Court Leave', sublabel: 'BSA s.157 Granted', status: 'done' },
          { label: 'Cross by Own Party', sublabel: 'Leading Qs Allowed!', status: 'done' },
        ],
        highlightBadge: 'BSA s.157(2): Calling party can still rely on corroborated portions!',
      },
    },
  },
];
