import type { LegalStoryAnimation } from './types';

/**
 * Pilot #1: Bharatiya Nyaya Sanhita, 2023 (BNS) & IPC
 * 10 High-Yield Statutory Illustration Stories covering all 4 visual archetypes.
 */
export const BNS_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  // ─── STORY 1: Mistake of Fact vs Mistake of Law (Decision Gate) ──────────
  {
    id: 'bns-story-01-mistake-fact',
    subjectId: 'ipc-bns',
    number: 1,
    title: 'Mistake of Fact vs Mistake of Law',
    subtitle: 'Officer arresting Y mistaking him for Z',
    archetype: 'decision-gate',
    currentSection: 'BNS s.14 & s.17',
    oldSection: 'IPC s.76 & s.79',
    verdictLabel: 'NO OFFENCE — EXCUSED (BNS s.14)',
    verdictTone: 'emerald',
    examTrap: 'BNS s.14 = "bound by law" (old IPC 76); BNS s.17 = "justified by law" (old IPC 79). Mistake of law is NEVER a defence.',
    landmarkCase: 'R. v. Tolson (1889) 23 QBD 168 · State of Orissa v. Ram Bahadur Thapa (AIR 1960 Ori 161)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Court issues arrest warrant for Z',
        narration: 'Police Officer A holds a valid judicial warrant to arrest Z. After diligent inquiry, A reasonably believes Y is Z.',
        ingredients: [
          { label: 'Valid Warrant', met: true },
          { label: 'Good Faith Inquiry', met: true },
          { label: 'Mistake of Fact', met: 'pending' },
        ],
        decision: {
          inputLabel: 'Officer A holds warrant for Z',
          gates: [
            { label: 'Mistake of Fact?', sublabel: 'Checking identity', status: 'pending' },
            { label: 'Good Faith (s.2(11))?', sublabel: 'Due care & attention', status: 'pending' },
            { label: 'Bound by Law?', sublabel: 'Judicial warrant', status: 'pending' },
          ],
          outputLabel: 'Evaluating statutory defence...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Officer A arrests Y believing him to be Z',
        narration: 'A apprehends Y in good faith. Y protests he is not Z — A realizes the factual error only after verification.',
        ingredients: [
          { label: 'Mistake of Fact', met: true },
          { label: 'Good Faith (s.2(11))', met: true },
          { label: 'Bound by Law (s.14)', met: true },
        ],
        decision: {
          inputLabel: 'A arrests Y believing Y = Z',
          gates: [
            { label: 'Mistake of Fact?', sublabel: 'Yes — Identity error', status: 'pass' },
            { label: 'Good Faith (s.2(11))?', sublabel: 'Yes — Due inquiry made', status: 'pass' },
            { label: 'Bound by Law?', sublabel: 'Yes — Valid warrant', status: 'pass' },
          ],
          outputLabel: 'All 3 BNS s.14 Gates Passed',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Is Officer A guilty of wrongful confinement?',
        narration: 'Apply the maxim Ignorantia facti excusat, ignorantia juris non excusat before revealing the verdict.',
        decision: {
          inputLabel: 'A arrests Y in good faith',
          gates: [
            { label: 'Mistake of Fact', sublabel: 'PASS', status: 'pass' },
            { label: 'Good Faith', sublabel: 'PASS', status: 'pass' },
            { label: 'Bound by Law', sublabel: 'PASS', status: 'pass' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'Excused under BNS s.14 — No Offence Committed',
        narration: 'Because Officer A acted under a bona fide mistake of fact believing himself bound by law, no criminal liability attaches.',
        decision: {
          inputLabel: 'Officer A arrests Y (Mistake of Fact)',
          gates: [
            { label: 'Mistake of Fact', sublabel: 'Excusable', status: 'pass' },
            { label: 'Good Faith', sublabel: 'Due care proved', status: 'pass' },
            { label: 'BNS s.14 Shield', sublabel: 'Applies', status: 'pass' },
          ],
          outputLabel: 'NO OFFENCE (BNS s.14)',
          outputTone: 'emerald',
        },
      },
    ],
    predict: {
      prompt: 'Y sues Officer A for wrongful confinement. What does the Court hold?',
      options: [
        {
          id: 'excused',
          label: 'No Offence — Excused by Mistake of Fact (BNS s.14)',
          isCorrect: true,
          feedback: 'Correct! BNS s.14 Illustration (b) expressly excuses an officer who arrests Y after due inquiry mistaking him for Z.',
        },
        {
          id: 'guilty',
          label: 'Guilty — Arresting wrong person is strict liability',
          isCorrect: false,
          feedback: 'Incorrect. BNS s.14 protects bona fide mistake of fact done in good faith believing oneself bound by law.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Officer A thought police can arrest anyone without warrant (Mistake of Law)',
      mutatedHeadline: 'GUILTY — Mistake of Law is NEVER a Defence!',
      mutatedNarration: 'Ignorantia juris non excusat. Gate 1 fails immediately because A misstated the law, not a fact.',
      mutatedVerdict: 'GUILTY — WRONGFUL CONFINEMENT (BNS s.127)',
      mutatedSection: 'BNS s.14 (Barred) → BNS s.127',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'A arrests Y citing fake legal power',
        gates: [
          { label: 'Mistake of Fact?', sublabel: 'FAIL — Mistake of LAW', status: 'fail' },
          { label: 'Good Faith?', sublabel: 'Irrelevant for law error', status: 'fail' },
          { label: 'BNS s.14 Shield', sublabel: 'DENIED', status: 'fail' },
        ],
        outputLabel: 'GUILTY — NO DEFENCE',
        outputTone: 'rose',
      },
    },
  },

  // ─── STORY 2: Right of Private Defence (Spatial Scene) ───────────────────
  {
    id: 'bns-story-02-private-defence',
    subjectId: 'ipc-bns',
    number: 2,
    title: 'Right of Private Defence — When Shield Stops',
    subtitle: 'Imminent deadly attack vs Retaliation after retreat',
    archetype: 'spatial-scene',
    currentSection: 'BNS ss.34–40',
    oldSection: 'IPC ss.96–102',
    verdictLabel: 'PROTECTED — PRIVATE DEFENCE (BNS s.38)',
    verdictTone: 'emerald',
    examTrap: 'Private defence is a SHIELD, never retaliation! Right commences with reasonable apprehension and ENDS the instant danger ceases (BNS s.40).',
    landmarkCase: 'Darshan Singh v. State of Punjab (2010) 2 SCC 333',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Z attacks A at night with a lethal knife',
        narration: 'On a deserted road, Z rushes toward A brandishing a knife. No police or public authority is reachable in time.',
        ingredients: [
          { label: 'No Time for Police (s.37)', met: true },
          { label: 'Reasonable Apprehension of Death', met: true },
          { label: 'Proportionate Force', met: 'pending' },
        ],
        spatial: {
          zoneLabel: 'IMMINENT DANGER ZONE (BNS s.40 ACTIVE)',
          zoneTone: 'danger',
          actors: [
            { id: 'a', label: 'A (Defender)', sublabel: 'Cornered', x: 160, y: 185, tone: 'blue', shape: 'person' },
            { id: 'z', label: 'Z (Aggressor)', sublabel: 'Knife attack', x: 460, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
          ],
          arrows: [{ x1: 420, y1: 185, x2: 215, y2: 185, label: 'Lethal Attack', tone: 'rose' }],
          callout: { x: 320, y: 95, text: 'Apprehension of Death/Grievous Hurt' },
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A repels Z with necessary defensive force',
        narration: 'A picks up an iron rod nearby and strikes Z to stop the fatal thrust. Force used is strictly necessary to neutralize danger.',
        ingredients: [
          { label: 'BNS s.38(a) — Death Apprehension', met: true },
          { label: 'No Excess Harm (s.37)', met: true },
          { label: 'Imminent Threat Active', met: true },
        ],
        spatial: {
          zoneLabel: 'DEFENSIVE SHIELD ENGAGED (BNS s.38)',
          zoneTone: 'safe',
          actors: [
            { id: 'a', label: 'A (Defender)', sublabel: 'Shields self', x: 220, y: 185, tone: 'emerald', shape: 'person' },
            { id: 'z', label: 'Z (Disarmed)', sublabel: 'Stopped', x: 420, y: 185, tone: 'amber', shape: 'person' },
          ],
          barriers: [{ x1: 315, y1: 105, x2: 315, y2: 265, label: 'Private Defence Shield', blocked: true }],
          callout: { x: 315, y: 80, text: 'Proportionate force repels threat' },
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Does A’s right extend even to causing death?',
        narration: 'When an assault reasonably causes apprehension of death or grievous hurt, what does BNS s.38 provide?',
        spatial: {
          zoneLabel: 'JUDICIAL CHECK: BNS s.38',
          zoneTone: 'neutral',
          actors: [
            { id: 'a', label: 'A', sublabel: 'Defended life', x: 220, y: 185, tone: 'blue', shape: 'person' },
            { id: 'z', label: 'Z', sublabel: 'Lethal aggressor', x: 420, y: 185, tone: 'rose', shape: 'hazard' },
          ],
          callout: { x: 320, y: 95, text: 'Select your verdict below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'Protected under BNS s.38(a) — No Offence',
        narration: 'A acted within the 7 clauses of BNS s.38 (apprehension of death/grievous hurt). Right of private defence completely excuses the act.',
        spatial: {
          zoneLabel: 'VERDICT: PROTECTED UNDER BNS s.38',
          zoneTone: 'safe',
          actors: [
            { id: 'a', label: 'A (Acquitted)', sublabel: 'BNS s.38 Shield', x: 220, y: 185, tone: 'emerald', shape: 'person' },
            { id: 'z', label: 'Z', sublabel: 'Aggressor', x: 440, y: 185, tone: 'slate', shape: 'person' },
          ],
          barriers: [{ x1: 325, y1: 105, x2: 325, y2: 265, label: 'Lawful Shield', blocked: true }],
        },
      },
    ],
    predict: {
      prompt: 'Z lunges with a deadly knife; A strikes fatally in self-defence with no escape. Verdict?',
      options: [
        {
          id: 'protected',
          label: 'Protected — BNS s.38(a) extends private defence to death',
          isCorrect: true,
          feedback: 'Correct! Under BNS s.38(a)-(b), reasonable apprehension of death or grievous hurt justifies force even extending to death.',
        },
        {
          id: 'murder',
          label: 'Guilty of Murder — Killing is never excused',
          isCorrect: false,
          feedback: 'Incorrect. BNS s.34 read with s.38 expressly excuses causing death when defending against imminent deadly assault.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Z drops knife & runs away; A chases and kills Z from behind',
      mutatedHeadline: 'EXCEEDED PRIVATE DEFENCE — Danger Already Ended!',
      mutatedNarration: 'Under BNS s.40, private defence ENDED the moment Z dropped the knife and fled. Chasing Z is retaliation, attracting BNS s.101 Exception 2 (Culpable Homicide).',
      mutatedVerdict: 'GUILTY — EXCEEDED DEFENCE (BNS s.101 Exc. 2)',
      mutatedSection: 'BNS s.40 (Ended) → s.101 Exc. 2 / s.105',
      mutatedTone: 'rose',
      spatial: {
        zoneLabel: 'DANGER CEASED — RETALIATION NOT PROTECTED!',
        zoneTone: 'danger',
        actors: [
          { id: 'a', label: 'A (Chasing)', sublabel: 'Retaliation!', x: 260, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
          { id: 'z', label: 'Z (Fleeing)', sublabel: 'Unarmed retreat', x: 510, y: 185, tone: 'amber', shape: 'person' },
        ],
        arrows: [{ x1: 310, y1: 185, x2: 465, y2: 185, label: 'Unlawful Chase', tone: 'rose' }],
        callout: { x: 385, y: 95, text: 'Apprehension over → Shield LOST!' },
      },
    },
  },

  // ─── STORY 3: Abetment by Instigation (Decision Gate) ────────────────────
  {
    id: 'bns-story-03-abetment',
    subjectId: 'ipc-bns',
    number: 3,
    title: 'Abetment — Does the Crime Have to Happen?',
    subtitle: 'A instigates B to poison Z; B refuses',
    archetype: 'decision-gate',
    currentSection: 'BNS ss.45–48',
    oldSection: 'IPC ss.107–108',
    verdictLabel: 'GUILTY OF ABETMENT (BNS s.46 Expl. 2)',
    verdictTone: 'rose',
    examTrap: 'Abetment does NOT require the abetted offence to be committed! Also note NEW standalone BNS s.48: Abetment outside India for offence in India.',
    landmarkCase: 'Faguna Kanta Nath v. State of Assam (AIR 1959 SC 673)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A hands poison to B & urges murder of Z',
        narration: 'A actively instigates B to mix poison into Z’s dinner to kill Z.',
        ingredients: [
          { label: 'Active Instigation (s.45(a))', met: true },
          { label: 'Guilty Intention', met: true },
          { label: 'Commission by B', met: 'pending' },
        ],
        decision: {
          inputLabel: 'A urges B to poison Z',
          gates: [
            { label: 'Instigation / Aid?', sublabel: 'BNS s.45', status: 'pass' },
            { label: 'Did B kill Z?', sublabel: 'Waiting for B...', status: 'pending' },
            { label: 'Abetment Complete?', sublabel: 'Checking s.46 Expl. 2', status: 'pending' },
          ],
          outputLabel: 'Evaluating liability of A...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'B refuses and throws the poison away',
        narration: 'B refuses to commit murder; Z suffers zero physical harm.',
        decision: {
          inputLabel: 'B refuses — Z unharmed',
          gates: [
            { label: 'Instigation by A', sublabel: 'Complete', status: 'pass' },
            { label: 'B committed act?', sublabel: 'NO — Refused', status: 'fail' },
            { label: 'Required by s.46 Expl. 2?', sublabel: 'NO! Not required', status: 'pass' },
          ],
          outputLabel: 'Abetment Still Stands!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Can A escape liability since Z was never harmed?',
        narration: 'Test your recall of BNS s.46 Explanation 2 (old IPC s.108 Explanation 2).',
        decision: {
          inputLabel: 'B refused A’s instigation',
          gates: [
            { label: 'Instigation', sublabel: 'PROVED', status: 'pass' },
            { label: 'Act Committed', sublabel: 'NO', status: 'fail' },
            { label: 's.46 Expl. 2', sublabel: 'Check Rule', status: 'pending' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'A is GUILTY of Abetment of Murder (BNS s.55)',
        narration: 'Under BNS s.46 Explanation 2, to constitute abetment it is NOT necessary that the act abetted should be committed. A is punished under BNS s.55 (up to 7 years + fine).',
        decision: {
          inputLabel: 'A instigated B (B refused)',
          gates: [
            { label: 'Instigation (s.45)', sublabel: 'PASS', status: 'pass' },
            { label: 's.46 Expl. 2', sublabel: 'Commission irrelevant', status: 'pass' },
            { label: 'Punishment (s.55)', sublabel: 'Up to 7 yrs + fine', status: 'pass' },
          ],
          outputLabel: 'GUILTY OF ABETMENT (BNS s.55)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'A instigates B to murder Z, but B refuses. Is A guilty of abetting murder?',
      options: [
        {
          id: 'yes',
          label: 'Yes — Guilty of Abetment of Murder (BNS s.46 Expl. 2 & s.55)',
          isCorrect: true,
          feedback: 'Correct! Abetment is complete the moment instigation occurs, regardless of whether B acts on it.',
        },
        {
          id: 'no',
          label: 'No — Without commission of murder, no offence exists',
          isCorrect: false,
          feedback: 'Incorrect. BNS s.46 Explanation 2 expressly states commission of the abetted act is NOT necessary.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: B actually poisons and kills Z in consequence of A’s instigation',
      mutatedHeadline: 'Punishment Escalates to SAME as Murder (BNS s.49)!',
      mutatedNarration: 'When the abetted offence is actually committed in consequence of abetment, BNS s.49 (old IPC s.109) punishes the abettor with the SAME punishment as the principal offence (Death / Life Imprisonment).',
      mutatedVerdict: 'GUILTY — DEATH / LIFE IMPRISONMENT (BNS s.49)',
      mutatedSection: 'BNS s.49 (old IPC s.109) + s.103',
      mutatedTone: 'rose',
      decision: {
        inputLabel: 'B kills Z on A’s instigation',
        gates: [
          { label: 'Instigation (s.45)', sublabel: 'PASS', status: 'pass' },
          { label: 'Murder Committed', sublabel: 'YES — Consequence', status: 'pass' },
          { label: 'BNS s.49 Escalation', sublabel: 'Same as Murder!', status: 'pass' },
        ],
        outputLabel: 'DEATH / LIFE (BNS s.49)',
        outputTone: 'rose',
      },
    },
  },

  // ─── STORY 4: Culpable Homicide vs Murder (Spatial Scene) ────────────────
  {
    id: 'bns-story-04-homicide-murder',
    subjectId: 'ipc-bns',
    number: 4,
    title: 'Culpable Homicide vs Murder — Pit & Cannon',
    subtitle: 'BNS s.100 Ill.(a) Covered Pit vs s.101(d) Loaded Cannon',
    archetype: 'spatial-scene',
    currentSection: 'BNS ss.100–101',
    oldSection: 'IPC ss.299–300',
    verdictLabel: 'MURDER — IMMINENTLY DANGEROUS (BNS s.101(d))',
    verdictTone: 'rose',
    examTrap: 'Probability of death separates s.100 ("likely") from s.101 ("sufficient in ordinary course of nature" / "imminently dangerous"). See Virsa Singh 3-stage test!',
    landmarkCase: 'State of A.P. v. Rayavarapu Punnayya (1976) 4 SCC 382 · Virsa Singh (AIR 1958 SC 465)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Compare: Covered Pit (s.100) vs Loaded Cannon (s.101)',
        narration: 'A lays sticks & turf over a deep pit knowing death is likely (s.100 Ill. a). Separately, A aims a loaded cannon directly into a crowded market (s.101 Ill. d).',
        spatial: {
          zoneLabel: 'DEGREE OF PROBABILITY OF DEATH',
          zoneTone: 'neutral',
          actors: [
            { id: 'pit', label: 'Covered Pit', sublabel: 'Death LIKELY (s.100)', x: 185, y: 185, tone: 'amber', shape: 'prop' },
            { id: 'cannon', label: 'Loaded Cannon', sublabel: 'IMMINENTLY Dangerous (s.101)', x: 455, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
          ],
          callout: { x: 320, y: 90, text: 'Genus: Culpable Homicide → Species: Murder' },
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A fires the loaded cannon into the crowd without excuse',
        narration: 'A has no premeditated grudge against any individual, yet fires into a dense crowd knowing it must in all probability cause death.',
        ingredients: [
          { label: 'Imminently Dangerous Act', met: true },
          { label: 'In All Probability Causes Death', met: true },
          { label: 'Without Any Excuse', met: true },
        ],
        spatial: {
          zoneLabel: 'BNS s.101(d) — HIGHEST PROBABILITY THRESHOLD',
          zoneTone: 'danger',
          actors: [
            { id: 'a', label: 'A (Fires Cannon)', sublabel: 'Reckless certainty', x: 165, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
            { id: 'crowd', label: 'Crowd (Z Killed)', sublabel: 'Fatal impact', x: 475, y: 185, tone: 'rose', shape: 'person' },
          ],
          arrows: [{ x1: 225, y1: 185, x2: 415, y2: 185, label: 'Must in all probability kill', tone: 'rose' }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'A had no intention to kill any specific person. Murder or Culpable Homicide?',
        narration: 'Does lack of specific personal enmity reduce firing a cannon into a crowd from Murder to Culpable Homicide?',
        spatial: {
          zoneLabel: 'CHECK: BNS s.101 CLAUSE (d)',
          zoneTone: 'danger',
          actors: [
            { id: 'a', label: 'A', sublabel: 'No personal enmity', x: 180, y: 185, tone: 'amber', shape: 'person' },
            { id: 'z', label: 'Crowd Victim', sublabel: 'Killed', x: 460, y: 185, tone: 'rose', shape: 'hazard' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'MURDER under BNS s.101(d) (Ill. d) — Punishable u/s 103',
        narration: 'Firing a loaded cannon into a crowd is so imminently dangerous that it must in all probability cause death — Murder even without specific intention to kill any individual.',
        spatial: {
          zoneLabel: 'VERDICT: MURDER (BNS s.101(d) / s.103)',
          zoneTone: 'danger',
          actors: [
            { id: 'a', label: 'A — GUILTY OF MURDER', sublabel: 'BNS s.101(d)', x: 205, y: 185, tone: 'rose', shape: 'hazard' },
            { id: 'pit', label: 'Pit Ill.(a) = s.100', sublabel: 'Culpable Homicide', x: 455, y: 185, tone: 'amber', shape: 'prop' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'A fires a loaded cannon into a crowd without premeditated design to kill anyone in particular, killing Z. Offence?',
      options: [
        {
          id: 'murder',
          label: 'Murder under BNS s.101(d) (Imminently dangerous act)',
          isCorrect: true,
          feedback: 'Correct! BNS s.101 Illustration (d) explicitly classifies this as Murder because the act must in all probability cause death.',
        },
        {
          id: 'ch',
          label: 'Only Culpable Homicide — No specific intention to kill Z',
          isCorrect: false,
          feedback: 'Incorrect. Specific intention to kill a named person is NOT required under BNS s.101 clause (d).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Grave & Sudden Provocation (BNS s.101 Exception 1)',
      mutatedHeadline: 'Reduced to Culpable Homicide NOT Amounting to Murder (BNS s.105)!',
      mutatedNarration: 'If death is caused while deprived of self-control by grave and sudden provocation (not self-sought), Exception 1 reduces Murder (s.103) to Culpable Homicide (s.105). (See K.M. Nanavati v. State of Maharashtra, AIR 1962 SC 605).',
      mutatedVerdict: 'CULPABLE HOMICIDE — NOT MURDER (BNS s.105)',
      mutatedSection: 'BNS s.101 Exception 1 → s.105',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'EXCEPTION 1 APPLIED — REDUCED TO BNS s.105',
        zoneTone: 'neutral',
        actors: [
          { id: 'a', label: 'A (Deprived of Self-Control)', sublabel: 'Grave & Sudden Provocation', x: 210, y: 185, tone: 'amber', shape: 'person' },
          { id: 'gate', label: 'Exception 1 Shield', sublabel: 'Murder → s.105', x: 445, y: 185, tone: 'emerald', shape: 'prop' },
        ],
        arrows: [{ x1: 270, y1: 185, x2: 390, y2: 185, label: 'Mitigated', tone: 'amber' }],
      },
    },
  },

  // ─── STORY 5: Hurt vs Grievous Hurt — 15-Day BNS Shift (Escalation Meter) ─
  {
    id: 'bns-story-05-grievous-hurt',
    subjectId: 'ipc-bns',
    number: 5,
    title: 'Hurt vs Grievous Hurt — The 15-Day BNS Shift!',
    subtitle: 'BNS s.116(h) slashes severe bodily pain period from 20 to 15 days',
    archetype: 'escalation-meter',
    currentSection: 'BNS ss.114–116',
    oldSection: 'IPC ss.319–320',
    verdictLabel: 'GRIEVOUS HURT AT 15 DAYS (BNS s.116(h))',
    verdictTone: 'rose',
    examTrap: '#1 TN Civil Judge BNS Trap: Severe bodily pain / inability to follow ordinary pursuits is now 15 DAYS under BNS s.116(h) — NOT 20 days (old IPC s.320 Eighthly)!',
    landmarkCase: 'Rambaran Mahton v. State (AIR 1958 Pat 452) · Statutory Shift: BNS 2023 s.116(h)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A assaults Z causing severe bodily pain (no fracture)',
        narration: 'Z is hospitalized due to severe internal bruising and cannot follow ordinary pursuits. No bones are fractured.',
        escalation: {
          title: 'Hospitalization / Severe Bodily Pain Tracker',
          stages: [
            { label: 'Day 1–5', section: 'BNS s.114', detail: 'Simple Hurt', tone: 'blue' },
            { label: 'Day 6–14', section: 'BNS s.115', detail: 'Voluntarily Causing Hurt', tone: 'amber' },
            { label: 'Day 15+ (BNS)', section: 'BNS s.116(h)', detail: 'GRIEVOUS HURT!', tone: 'rose' },
            { label: 'Day 20 (Old IPC)', section: 'IPC s.320', detail: 'Old IPC threshold', tone: 'orange' },
          ],
          activeIndex: 0,
          metricLabel: 'Inability Period',
          metricValue: 'Day 3',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Z remains in severe pain for 16 continuous days',
        narration: 'The injury crosses the NEW 15-day statutory threshold introduced by BNS s.116(h) on 1 July 2024!',
        escalation: {
          title: 'Hospitalization / Severe Bodily Pain Tracker',
          stages: [
            { label: 'Day 1–5', section: 'BNS s.114', detail: 'Simple Hurt', tone: 'blue' },
            { label: 'Day 6–14', section: 'BNS s.115', detail: 'Simple Hurt', tone: 'amber' },
            { label: 'Day 15+ (BNS)', section: 'BNS s.116(h)', detail: 'GRIEVOUS HURT!', tone: 'rose' },
            { label: 'Day 20 (Old IPC)', section: 'IPC s.320', detail: 'Old IPC threshold', tone: 'orange' },
          ],
          activeIndex: 2,
          metricLabel: 'Inability Period',
          metricValue: '16 Days (≥15d!)',
          thresholdNote: 'Crossed NEW BNS s.116(h) 15-day threshold',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: '16 days of severe bodily pain under BNS 2023 = ?',
        narration: 'Careful! Many candidates still pick the old IPC 20-day rule and lose negative marks.',
        escalation: {
          title: 'Predict Threshold under BNS 2023',
          stages: [
            { label: 'Simple Hurt', section: 'BNS s.115', detail: '< 15 Days', tone: 'blue' },
            { label: 'BNS Threshold', section: 'BNS s.116(h)', detail: '15 Days', tone: 'rose' },
            { label: 'Old IPC Rule', section: 'IPC s.320', detail: '20 Days (Repealed)', tone: 'orange' },
          ],
          activeIndex: 1,
          metricLabel: 'Z’s Severe Pain',
          metricValue: '16 Days',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'GRIEVOUS HURT under BNS s.116(h) (Punishable u/s 117)',
        narration: 'BNS s.116(h) reduced the threshold from 20 days to 15 days. Since Z suffered severe bodily pain for 16 days, A is guilty of Grievous Hurt.',
        escalation: {
          title: 'Verdict: BNS s.116(h) Grievous Hurt',
          stages: [
            { label: 'Simple Hurt', section: 'BNS s.115', detail: 'Up to 14 days', tone: 'blue' },
            { label: 'Grievous Hurt', section: 'BNS s.116(h)', detail: '15+ Days (NEW)', tone: 'rose' },
            { label: 'Punishment', section: 'BNS s.117(2)', detail: 'Up to 7 yrs + fine', tone: 'orange' },
          ],
          activeIndex: 1,
          metricLabel: 'BNS Statutory Rule',
          metricValue: '15 Days',
          thresholdNote: 'BNS s.117(3) also adds permanent disability / persistent vegetative state (10 yrs to Life)!',
        },
      },
    ],
    predict: {
      prompt: 'Z suffers severe bodily pain for 16 days after an assault in August 2024 (under BNS 2023). Offence?',
      options: [
        {
          id: 'grievous',
          label: 'Grievous Hurt — BNS s.116(h) requires only 15 days',
          isCorrect: true,
          feedback: 'Spot on! BNS s.116(h) reduced the old IPC s.320 period from 20 days to 15 days.',
        },
        {
          id: 'simple',
          label: 'Simple Hurt — Must be at least 20 days',
          isCorrect: false,
          feedback: 'Exam Trap! 20 days was old IPC s.320 Eighthly. Under BNS s.116(h), it is 15 days!',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Assault occurred BEFORE 1 July 2024 (Governed by old IPC s.320)',
      mutatedHeadline: 'Under Old IPC s.320, 16 Days = SIMPLE HURT Only!',
      mutatedNarration: 'Because IPC s.320 Eighthly required 20 full days, a pre-July 2024 incident with 16 days pain is only Simple Hurt (IPC s.323) — transitional savings u/s 358 BNS apply!',
      mutatedVerdict: 'SIMPLE HURT ONLY (OLD IPC s.323)',
      mutatedSection: 'Old IPC s.320 (20-day rule) + BNS s.358',
      mutatedTone: 'amber',
      escalation: {
        title: 'Pre-July 2024 Comparison (Old IPC s.320)',
        stages: [
          { label: 'Day 1–19 (IPC)', section: 'IPC s.323', detail: 'Simple Hurt Only', tone: 'amber' },
          { label: 'Day 20+ (IPC)', section: 'IPC s.320', detail: 'Grievous Hurt', tone: 'rose' },
        ],
        activeIndex: 0,
        metricLabel: '16 Days under IPC',
        metricValue: 'Below 20d Bar',
      },
    },
  },

  // ─── STORY 6: Wrongful Restraint vs Wrongful Confinement (Spatial Scene) ─
  {
    id: 'bns-story-06-restraint-confinement',
    subjectId: 'ipc-bns',
    number: 6,
    title: 'Wrongful Restraint vs Wrongful Confinement',
    subtitle: 'Blocking 1 road direction vs Sealing all 4 walls',
    archetype: 'spatial-scene',
    currentSection: 'BNS ss.126–127',
    oldSection: 'IPC ss.339–340',
    verdictLabel: 'WRONGFUL RESTRAINT (BNS s.126)',
    verdictTone: 'amber',
    examTrap: 'Every Wrongful Confinement includes Wrongful Restraint, but NOT vice versa! Blocking 1 direction = s.126; Circumscribing all directions = s.127.',
    landmarkCase: 'State of Gujarat v. Keshav Lai Maganbhai Jogani (1993)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Z has a lawful right to walk in all 4 directions',
        narration: 'Z stands at a public crossroads with full liberty to proceed North, South, East, or West.',
        spatial: {
          zoneLabel: 'OPEN LIBERTY — ALL 4 DIRECTIONS FREE',
          zoneTone: 'safe',
          actors: [{ id: 'z', label: 'Z', sublabel: 'Free to move N/S/E/W', x: 320, y: 185, tone: 'blue', shape: 'person' }],
          arrows: [
            { x1: 320, y1: 145, x2: 320, y2: 75, label: 'N', tone: 'emerald' },
            { x1: 320, y1: 225, x2: 320, y2: 295, label: 'S', tone: 'emerald' },
            { x1: 270, y1: 185, x2: 180, y2: 185, label: 'W', tone: 'emerald' },
            { x1: 370, y1: 185, x2: 460, y2: 185, label: 'E', tone: 'emerald' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A blocks ONLY the North path with a barricade',
        narration: 'A obstructs Z from going North, though East, West, and South remain completely open for Z to walk away.',
        spatial: {
          zoneLabel: '1 DIRECTION BLOCKED — 3 DIRECTIONS OPEN',
          zoneTone: 'neutral',
          actors: [{ id: 'z', label: 'Z', sublabel: 'Blocked North only', x: 320, y: 195, tone: 'amber', shape: 'person' }],
          barriers: [{ x1: 220, y1: 115, x2: 420, y2: 115, label: 'North Blocked by A', blocked: true }],
          arrows: [
            { x1: 320, y1: 235, x2: 320, y2: 300, label: 'S (Open)', tone: 'emerald' },
            { x1: 270, y1: 195, x2: 180, y2: 195, label: 'W (Open)', tone: 'emerald' },
            { x1: 370, y1: 195, x2: 460, y2: 195, label: 'E (Open)', tone: 'emerald' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Blocking only 1 direction = Restraint or Confinement?',
        narration: 'Distinguish partial obstruction (BNS s.126) from total circumscribing limits (BNS s.127).',
        spatial: {
          zoneLabel: 'CHECK: BNS s.126 vs s.127',
          zoneTone: 'neutral',
          actors: [{ id: 'z', label: 'Z', sublabel: 'Can exit E/W/S', x: 320, y: 195, tone: 'amber', shape: 'person' }],
          barriers: [{ x1: 220, y1: 115, x2: 420, y2: 115, label: '1 Wall Only', blocked: true }],
          callout: { x: 320, y: 290, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'WRONGFUL RESTRAINT under BNS s.126',
        narration: 'Because Z is only prevented from proceeding in one direction where Z had a right to proceed, it is Wrongful Restraint (up to 1 month / ₹5,000 fine under s.126(2)).',
        spatial: {
          zoneLabel: 'VERDICT: WRONGFUL RESTRAINT (BNS s.126)',
          zoneTone: 'neutral',
          actors: [{ id: 'z', label: 'Z (Restrained)', sublabel: 'Only North blocked', x: 320, y: 195, tone: 'amber', shape: 'person' }],
          barriers: [{ x1: 220, y1: 115, x2: 420, y2: 115, label: 'BNS s.126 Obstruction', blocked: true }],
        },
      },
    ],
    predict: {
      prompt: 'A places a barrier blocking Z from walking North on a public road, leaving South, East & West open. Offence?',
      options: [
        {
          id: 'restraint',
          label: 'Wrongful Restraint (BNS s.126)',
          isCorrect: true,
          feedback: 'Correct! Blocking one direction where a person has a right to proceed is Wrongful Restraint.',
        },
        {
          id: 'confinement',
          label: 'Wrongful Confinement (BNS s.127)',
          isCorrect: false,
          feedback: 'Incorrect. Wrongful Confinement requires preventing movement beyond ALL circumscribing limits.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: A locks Z inside a walled room (All 4 directions sealed)',
      mutatedHeadline: 'Flips to WRONGFUL CONFINEMENT (BNS s.127)!',
      mutatedNarration: 'All 4 walls close around Z — Z cannot proceed beyond circumscribing limits in ANY direction. Aggravated offence punishable up to 1 year (and higher for 3+ / 10+ days!).',
      mutatedVerdict: 'WRONGFUL CONFINEMENT (BNS s.127)',
      mutatedSection: 'BNS s.127 (old IPC s.340/342)',
      mutatedTone: 'rose',
      spatial: {
        zoneLabel: 'ALL 4 WALLS SEALED — WRONGFUL CONFINEMENT (BNS s.127)',
        zoneTone: 'danger',
        actors: [{ id: 'z', label: 'Z (Trapped)', sublabel: 'Zero exit paths', x: 320, y: 185, tone: 'rose', shape: 'hazard', pulse: true }],
        barriers: [
          { x1: 210, y1: 110, x2: 430, y2: 110, label: 'North Wall', blocked: true },
          { x1: 210, y1: 260, x2: 430, y2: 260, label: 'South Wall', blocked: true },
          { x1: 210, y1: 110, x2: 210, y2: 260, blocked: true },
          { x1: 430, y1: 110, x2: 430, y2: 260, blocked: true },
        ],
      },
    },
  },

  // ─── STORY 7: Kidnapping vs Abduction (Decision Gate) ────────────────────
  {
    id: 'bns-story-07-kidnapping-abduction',
    subjectId: 'ipc-bns',
    number: 7,
    title: 'Kidnapping vs Abduction — Uniform Age 18 in BNS!',
    subtitle: 'BNS s.137(1)(b) unifies minor age to <18 for BOTH boys & girls',
    archetype: 'decision-gate',
    currentSection: 'BNS ss.137–138',
    oldSection: 'IPC ss.359–362',
    verdictLabel: 'KIDNAPPING FROM GUARDIANSHIP (BNS s.137)',
    verdictTone: 'rose',
    examTrap: 'Major BNS Change: Old IPC s.361 was <16 for boys & <18 for girls. BNS s.137(1)(b) makes it UNIFORMLY <18 ("child") for BOTH! Minor’s consent is completely immaterial.',
    landmarkCase: 'S. Varadarajan v. State of Madras (AIR 1965 SC 942) — "Taking" vs passive accompaniment',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A entices a 17-year-old boy M out of parents’ home',
        narration: 'A actively persuades 17-year-old M to leave lawful guardianship without parents’ consent. M willingly agrees.',
        decision: {
          inputLabel: '17-yr-old boy M leaves with A',
          gates: [
            { label: 'Age < 18 (BNS Child)?', sublabel: 'Checking BNS s.137(1)(b)', status: 'pending' },
            { label: 'Active Enticing / Taking?', sublabel: 'Varadarajan test', status: 'pending' },
            { label: 'Guardian’s Consent?', sublabel: 'Parents’ permission', status: 'pending' },
          ],
          outputLabel: 'Checking Kidnapping gates...',
          outputTone: 'neutral',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Under BNS 2023, a 17-year-old boy IS a child (<18)!',
        narration: 'Because A actively enticed M without guardian’s consent, M’s own consent does NOT excuse A.',
        decision: {
          inputLabel: 'A enticed 17-yr-old boy M',
          gates: [
            { label: 'Age < 18 (BNS)', sublabel: 'YES — Both sexes <18!', status: 'pass' },
            { label: 'Active Enticing', sublabel: 'YES — A induced M', status: 'pass' },
            { label: 'Guardian Consent', sublabel: 'NO — Absent', status: 'pass' },
          ],
          outputLabel: 'Kidnapping Complete!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: '17-year-old boy willingly goes after A’s enticement (under BNS). Offence?',
        narration: 'Watch out for the old IPC 16-year boy trap!',
        decision: {
          inputLabel: '17-yr-old boy + M’s consent',
          gates: [
            { label: 'BNS Age Rule', sublabel: 'Under 18 (gender-neutral)', status: 'pass' },
            { label: 'Minor’s Consent', sublabel: 'Immaterial!', status: 'pass' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'GUILTY OF KIDNAPPING (BNS s.137(1)(b))',
        narration: 'BNS s.137(1)(b) uses the gender-neutral word "child" (<18 years). Kidnapping is a substantive offence (not continuing) complete the moment the minor is taken out of guardianship.',
        decision: {
          inputLabel: 'A entices 17-yr-old boy M',
          gates: [
            { label: 'Child (<18 BNS)', sublabel: 'PASS', status: 'pass' },
            { label: 'Out of Guardianship', sublabel: 'PASS', status: 'pass' },
            { label: 'Minor Consent Bar', sublabel: 'Consent invalid', status: 'pass' },
          ],
          outputLabel: 'KIDNAPPING (BNS s.137)',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Under BNS 2023, A entices a 17-year-old boy out of his father’s guardianship with the boy’s consent. Verdict?',
      options: [
        {
          id: 'kidnapping',
          label: 'Guilty of Kidnapping — BNS s.137(1)(b) sets uniform age <18',
          isCorrect: true,
          feedback: 'Correct! BNS removed the old IPC 16/18 gender split — kidnapping applies to ANY child under 18.',
        },
        {
          id: 'no-offence',
          label: 'No Offence — Boy is above 16 years',
          isCorrect: false,
          feedback: 'Trap! 16 years was old IPC s.361. Under BNS s.137(1)(b), age is uniformly under 18 for all children.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Victim is a 24-year-old adult induced by deceit to travel to another city',
      mutatedHeadline: 'Flips to ABDUCTION (BNS s.138) — Continuing Offence!',
      mutatedNarration: 'Abduction (s.138) applies to ANY age, requires Force or Deceit, is a continuing offence, and is punishable only when coupled with an aggravated intent (s.140–142).',
      mutatedVerdict: 'ABDUCTION (BNS s.138) — CONTINUING OFFENCE',
      mutatedSection: 'BNS s.138 (old IPC s.362)',
      mutatedTone: 'amber',
      decision: {
        inputLabel: '24-yr-old adult deceived by A',
        gates: [
          { label: 'Any Age Allowed?', sublabel: 'YES — s.138', status: 'pass' },
          { label: 'Force or Deceit?', sublabel: 'YES — Deceitful means', status: 'pass' },
          { label: 'Continuing Offence', sublabel: 'Fresh offence at every stop', status: 'pass' },
        ],
        outputLabel: 'ABDUCTION (BNS s.138)',
        outputTone: 'amber',
      },
    },
  },

  // ─── STORY 8: Theft — Moving the Tree Illustration (Spatial Scene) ───────
  {
    id: 'bns-story-08-theft-tree',
    subjectId: 'ipc-bns',
    number: 8,
    title: 'Theft — Cutting & Moving the Tree Illustration',
    subtitle: 'Immovable tree becomes movable & stolen the instant it is severed',
    archetype: 'spatial-scene',
    currentSection: 'BNS s.303',
    oldSection: 'IPC s.378',
    verdictLabel: 'THEFT COMPLETE ON SEVERANCE (BNS s.303 Ill. a)',
    verdictTone: 'rose',
    examTrap: 'Theft is an offence against POSSESSION, not ownership! Even an owner can steal his own pledged watch from a pawnbroker (Ill. k).',
    landmarkCase: 'Pyare Lal Bhargava v. State of Rajasthan (AIR 1963 SC 1094) — Temporary dishonest removal = Theft',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Standing tree on Z’s land = Immovable Property',
        narration: 'A tree rooted in Z’s ground is attached to earth — while rooted, it is immovable and NOT capable of being stolen.',
        spatial: {
          zoneLabel: 'Z’s LAND — TREE ATTACHED TO EARTH (IMMOVABLE)',
          zoneTone: 'safe',
          actors: [
            { id: 'tree', label: 'Standing Tree', sublabel: 'Rooted (Immovable)', x: 230, y: 185, tone: 'emerald', shape: 'prop' },
            { id: 'a', label: 'A (With Axe)', sublabel: 'Dishonest intent', x: 440, y: 185, tone: 'amber', shape: 'person' },
          ],
          callout: { x: 320, y: 90, text: 'BNS s.303 Expl. 1: Attached to earth ≠ Movable yet' },
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A severs the tree without Z’s consent',
        narration: 'The exact instant A cuts the tree down intending to take it dishonestly, it becomes MOVABLE property AND is "moved"!',
        ingredients: [
          { label: 'Dishonest Intention', met: true },
          { label: 'Severed → Movable (Expl. 1)', met: true },
          { label: 'Without Z’s Consent', met: true },
        ],
        spatial: {
          zoneLabel: 'SEVERED FROM EARTH → MOVABLE + MOVED!',
          zoneTone: 'danger',
          actors: [
            { id: 'tree', label: 'Severed Timber', sublabel: 'Now MOVABLE!', x: 240, y: 185, tone: 'rose', shape: 'hazard', pulse: true },
            { id: 'a', label: 'A', sublabel: 'Still on Z’s land', x: 430, y: 185, tone: 'rose', shape: 'person' },
          ],
          arrows: [{ x1: 390, y1: 185, x2: 295, y2: 185, label: 'Severance = Moving (Expl. 2)', tone: 'rose' }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'A is caught BEFORE carrying the tree off Z’s land. Theft or Attempt?',
        narration: 'Check BNS s.303 Explanation 1, Explanation 2 & Illustration (a).',
        spatial: {
          zoneLabel: 'CAUGHT ON Z’s LAND — BEFORE CARRYING AWAY',
          zoneTone: 'neutral',
          actors: [
            { id: 'tree', label: 'Cut Tree', sublabel: 'On Z’s ground', x: 240, y: 185, tone: 'amber', shape: 'prop' },
            { id: 'a', label: 'A', sublabel: 'Caught red-handed', x: 430, y: 185, tone: 'rose', shape: 'person' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'THEFT COMPLETE AT SEVERANCE (BNS s.303 Ill. a)',
        narration: 'As soon as A severs the tree intending to take it dishonestly, Theft is COMPLETE — no need to carry it off Z’s land!',
        spatial: {
          zoneLabel: 'VERDICT: COMPLETE THEFT (BNS s.303)',
          zoneTone: 'danger',
          actors: [
            { id: 'tree', label: 'Severed Tree', sublabel: 'Stolen on cut', x: 240, y: 185, tone: 'rose', shape: 'hazard' },
            { id: 'a', label: 'A — GUILTY', sublabel: 'BNS s.303(2)', x: 430, y: 185, tone: 'rose', shape: 'person' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'A cuts down a tree on Z’s land dishonestly without Z’s consent, but is caught before removing it from Z’s field. Offence?',
      options: [
        {
          id: 'theft',
          label: 'Complete Theft — Committed the instant the tree is severed',
          isCorrect: true,
          feedback: 'Correct! BNS s.303 Illustration (a) & Explanations 1–2 make severance itself the "moving" of movable property.',
        },
        {
          id: 'attempt',
          label: 'Only Attempt to Theft — Tree never left Z’s land',
          isCorrect: false,
          feedback: 'Incorrect. Carrying away off the premises is NOT required; slight moving/severance completes Theft.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: A takes Z’s book honestly believing in good faith it is his own',
      mutatedHeadline: 'NO THEFT — Dishonest Intention Missing!',
      mutatedNarration: 'Bona fide claim of right / good faith mistake negates "dishonest intention" (BNS s.2(7)). Without mens rea, no Theft occurs.',
      mutatedVerdict: 'NO OFFENCE — BONA FIDE CLAIM OF RIGHT',
      mutatedSection: 'BNS s.303 (Mens Rea Absent)',
      mutatedTone: 'emerald',
      spatial: {
        zoneLabel: 'GOOD FAITH MISTAKE — NO DISHONEST INTENTION',
        zoneTone: 'safe',
        actors: [
          { id: 'book', label: 'Z’s Book', sublabel: 'Looks identical', x: 230, y: 185, tone: 'emerald', shape: 'prop' },
          { id: 'a', label: 'A (Good Faith)', sublabel: 'Honest belief', x: 430, y: 185, tone: 'emerald', shape: 'person' },
        ],
        callout: { x: 320, y: 95, text: 'No Dishonest Intent → No Theft!' },
      },
    },
  },

  // ─── STORY 9: Property Escalation Ladder (Escalation Meter) ──────────────
  {
    id: 'bns-story-09-property-ladder',
    subjectId: 'ipc-bns',
    number: 9,
    title: 'Theft → Extortion → Robbery → Dacoity Ladder',
    subtitle: 'Watch 1 extra ingredient or 5th accomplice escalate the offence',
    archetype: 'escalation-meter',
    currentSection: 'BNS ss.303, 308, 309, 310',
    oldSection: 'IPC ss.378, 383, 390, 391',
    verdictLabel: 'ROBBERY — NEEDS 5+ FOR DACOITY (BNS s.309)',
    verdictTone: 'amber',
    examTrap: 'Dacoity strictly requires 5 OR MORE persons (4 armed robbers = Robbery, NOT Dacoity!). Even PREPARATION to commit Dacoity is punishable (BNS s.310(4))!',
    landmarkCase: 'Om Prakash v. State (1956) · Ram Shankar Singh v. State of U.P. (AIR 1956 SC 441)',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Stage 1: Stealth Removal Without Consent = Theft',
        narration: 'Pickpocket takes Z’s gold chain silently without consent and without violence → Theft (BNS s.303).',
        escalation: {
          title: 'BNS Property Offence Escalation Ladder',
          stages: [
            { label: 'Theft', section: 'BNS s.303', detail: 'Stealth / No consent', tone: 'blue' },
            { label: 'Extortion', section: 'BNS s.308', detail: 'Fear of injury (delivery)', tone: 'amber' },
            { label: 'Robbery', section: 'BNS s.309', detail: 'Instant violence/fear', tone: 'orange' },
            { label: 'Dacoity', section: 'BNS s.310', detail: '5+ Persons conjointly', tone: 'rose' },
          ],
          activeIndex: 0,
          metricLabel: 'Offenders / Force',
          metricValue: '1 Person · Stealth',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Add Instant Violence + 4 Armed Offenders → Robbery!',
        narration: 'Four armed men point a pistol at Z on a highway and snatch Z’s chain under instant fear of death → Robbery (BNS s.309).',
        escalation: {
          title: 'BNS Property Offence Escalation Ladder',
          stages: [
            { label: 'Theft', section: 'BNS s.303', detail: 'Stealth / No consent', tone: 'blue' },
            { label: 'Extortion', section: 'BNS s.308', detail: 'Fear of injury', tone: 'amber' },
            { label: 'Robbery', section: 'BNS s.309', detail: 'Instant fear (1–4)', tone: 'orange' },
            { label: 'Dacoity', section: 'BNS s.310', detail: '5+ Persons', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: 'Offender Count',
          metricValue: '4 Armed Persons',
          thresholdNote: '1 person short of Dacoity (requires 5+)',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: '4 armed men commit highway robbery together. Robbery or Dacoity?',
        narration: 'Remember the strict numerical statutory boundary between BNS s.309 and s.310!',
        escalation: {
          title: 'Count Check: 4 Offenders',
          stages: [
            { label: 'Theft', section: 's.303', detail: 'No violence', tone: 'blue' },
            { label: 'Extortion', section: 's.308', detail: 'Future threat', tone: 'amber' },
            { label: 'Robbery', section: 's.309', detail: '1 to 4 persons', tone: 'orange' },
            { label: 'Dacoity', section: 's.310', detail: '5 or more', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: 'Count',
          metricValue: '4 Persons',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'ROBBERY under BNS s.309 (NOT Dacoity!)',
        narration: 'With 4 offenders, the offence remains Robbery (BNS s.309). Even if 5 were charged and 1 is acquitted on merits (leaving only 4), conviction cannot be for Dacoity unless an unknown 5th person is proved.',
        escalation: {
          title: 'Verdict: BNS s.309 Robbery',
          stages: [
            { label: 'Theft', section: 's.303', detail: 'No violence', tone: 'blue' },
            { label: 'Extortion', section: 's.308', detail: 'Fear of injury', tone: 'amber' },
            { label: 'Robbery', section: 's.309', detail: 'ACTIVE (4 persons)', tone: 'orange' },
            { label: 'Dacoity', section: 's.310', detail: 'Needs 5+', tone: 'rose' },
          ],
          activeIndex: 2,
          metricLabel: 'Verdict',
          metricValue: 'ROBBERY (s.309)',
        },
      },
    ],
    predict: {
      prompt: '4 armed men stop Z at gunpoint and rob Z’s gold chain. What offence have they committed?',
      options: [
        {
          id: 'robbery',
          label: 'Robbery (BNS s.309) — Dacoity strictly needs 5 or more persons',
          isCorrect: true,
          feedback: 'Correct! Dacoity (BNS s.310) requires 5 or more persons conjointly committing or attempting robbery.',
        },
        {
          id: 'dacoity',
          label: 'Dacoity (BNS s.310) — Armed group robbery is Dacoity',
          isCorrect: false,
          feedback: 'Incorrect. Weapons do not turn 4 robbers into dacoits — statutory minimum for Dacoity is strictly 5 persons.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: A 5th accomplice stands guard outside to watch for police',
      mutatedHeadline: 'Count Hits 5 → Flips Live to DACOITY (BNS s.310)!',
      mutatedNarration: 'The 5th accomplice aiding conjointly pushes total participants to 5. All 5 are guilty of Dacoity (BNS s.310 — Life imprisonment or up to 10 years RI + fine).',
      mutatedVerdict: 'DACOITY — 5+ CONJOINT OFFENDERS (BNS s.310)',
      mutatedSection: 'BNS s.310 (old IPC s.391/395)',
      mutatedTone: 'rose',
      escalation: {
        title: 'Escalated: 5th Accomplice Triggers Dacoity!',
        stages: [
          { label: 'Theft', section: 's.303', detail: 'Stealth', tone: 'blue' },
          { label: 'Extortion', section: 's.308', detail: 'Fear', tone: 'amber' },
          { label: 'Robbery', section: 's.309', detail: '1–4 persons', tone: 'orange' },
          { label: 'Dacoity', section: 's.310', detail: '5+ ACTIVE!', tone: 'rose' },
        ],
        activeIndex: 3,
        metricLabel: 'Offender Count',
        metricValue: '5 Persons (4 + 1 Guard)',
        thresholdNote: 'BNS s.310(4) punishes even preparation for Dacoity!',
      },
    },
  },

  // ─── STORY 10: Misappropriation vs CBT vs Cheating (Decision Gate) ───────
  {
    id: 'bns-story-10-cbt-cheating',
    subjectId: 'ipc-bns',
    number: 10,
    title: 'Misappropriation vs CBT vs Cheating',
    subtitle: 'When did dishonest intention begin? The Golden Distinction',
    archetype: 'decision-gate',
    currentSection: 'BNS ss.314, 316, 318',
    oldSection: 'IPC ss.403, 405, 415',
    verdictLabel: 'CRIMINAL BREACH OF TRUST (BNS s.316)',
    verdictTone: 'rose',
    examTrap: 'Golden Rule: Lawful entrustment first + dishonesty later = CBT (s.316). Deception at the VERY INCEPTION = Cheating (s.318). Casual finding on road = Misappropriation (s.314).',
    landmarkCase: 'Hridaya Ranjan Prasad Verma v. State of Bihar (2000) 4 SCC 168',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Z lawfully entrusts a gold watch to friend A for safekeeping',
        narration: 'At the time of receiving the watch on Day 1, A has honest intentions and agrees to return it when Z returns from travel.',
        decision: {
          inputLabel: 'Day 1: Z entrusts watch to A',
          gates: [
            { label: 'Deception on Day 1?', sublabel: 'Checking Cheating (s.318)', status: 'fail' },
            { label: 'Lawful Entrustment?', sublabel: 'Checking CBT (s.316)', status: 'pass' },
            { label: 'Subsequent Conversion?', sublabel: 'Waiting...', status: 'pending' },
          ],
          outputLabel: 'Honest Entrustment Established',
          outputTone: 'emerald',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Day 5: A runs short of cash and dishonestly pawns Z’s watch',
        narration: 'Dishonest intention arises SUBSEQUENTLY, violating the legal trust placed in A.',
        decision: {
          inputLabel: 'Day 5: A dishonestly pawns watch',
          gates: [
            { label: 'Deception at Inception?', sublabel: 'NO → Not Cheating', status: 'fail' },
            { label: 'Entrustment (s.316)', sublabel: 'YES — Fiduciary trust', status: 'pass' },
            { label: 'Dishonest Conversion', sublabel: 'YES — Pawned for self', status: 'pass' },
          ],
          outputLabel: 'Criminal Breach of Trust Triggered!',
          outputTone: 'rose',
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'Honest entrustment on Day 1 + Dishonest pawning on Day 5 = ?',
        narration: 'Distinguish BNS s.314 (Misappropriation), s.316 (CBT), and s.318 (Cheating).',
        decision: {
          inputLabel: 'Entrustment → Later Dishonesty',
          gates: [
            { label: 'Entrusted?', sublabel: 'YES', status: 'pass' },
            { label: 'Dishonest Later?', sublabel: 'YES', status: 'pass' },
          ],
          outputLabel: 'Predict Verdict Below →',
          outputTone: 'amber',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'CRIMINAL BREACH OF TRUST (BNS s.316)',
        narration: 'Because possession began via lawful entrustment and dishonest misappropriation/conversion happened later, A is guilty of CBT under BNS s.316 (up to 5 years + fine under s.316(2), increased from 3 years under old IPC s.406!).',
        decision: {
          inputLabel: 'Lawful Entrustment + Later Conversion',
          gates: [
            { label: 'Entrustment (s.316)', sublabel: 'PASS', status: 'pass' },
            { label: 'Dishonest Conversion', sublabel: 'PASS', status: 'pass' },
            { label: 'BNS s.316(2) Update', sublabel: 'Up to 5 yrs (was 3 yrs!)', status: 'pass' },
          ],
          outputLabel: 'CBT — BNS s.316',
          outputTone: 'rose',
        },
      },
    ],
    predict: {
      prompt: 'Z entrusts his watch to A honestly; 5 days later A dishonestly sells it. Offence?',
      options: [
        {
          id: 'cbt',
          label: 'Criminal Breach of Trust (BNS s.316)',
          isCorrect: true,
          feedback: 'Correct! Lawful entrustment followed by subsequent dishonest conversion = CBT (note: BNS s.316(2) raised max jail from 3 to 5 years!).',
        },
        {
          id: 'cheating',
          label: 'Cheating (BNS s.318)',
          isCorrect: false,
          feedback: 'Incorrect. Cheating requires fraudulent/dishonest deception at the VERY INCEPTION of the transaction.',
        },
        {
          id: 'misapp',
          label: 'Dishonest Misappropriation (BNS s.314)',
          isCorrect: false,
          feedback: 'Incorrect. s.314 applies where property comes into possession casually (e.g., finding a ring on the road), without entrustment.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: A lied from Day 1 with fake story to trick Z into handing over the watch',
      mutatedHeadline: 'Deception at Inception → Flips Live to CHEATING (BNS s.318)!',
      mutatedNarration: 'Because A practiced deception from the very beginning to induce Z to part with the watch, the offence is Cheating (BNS s.318(4) — up to 7 years + fine).',
      mutatedVerdict: 'CHEATING — DECEPTION AT INCEPTION (BNS s.318)',
      mutatedSection: 'BNS s.318 (old IPC s.415/420)',
      mutatedTone: 'amber',
      decision: {
        inputLabel: 'Day 1: A tricks Z with false promise',
        gates: [
          { label: 'Deception at Inception?', sublabel: 'YES — Fake story Day 1', status: 'pass' },
          { label: 'Fraudulent Inducement', sublabel: 'Z delivered watch', status: 'pass' },
          { label: 'BNS s.318(4)', sublabel: 'Up to 7 yrs + fine', status: 'pass' },
        ],
        outputLabel: 'CHEATING (BNS s.318)',
        outputTone: 'amber',
      },
    },
  },
];
