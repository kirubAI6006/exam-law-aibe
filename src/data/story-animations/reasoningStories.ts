import type { LegalStoryAnimation } from './types';

/**
 * Wave 4 — Subject 15: Reasoning & Mental Ability
 * 5 Interactive Visual Aptitude & Logic Story Animations
 */
export const REASONING_STORY_ANIMATIONS: LegalStoryAnimation[] = [
  {
    id: 'reas-story-01-syllogisms',
    subjectId: 'reasoning',
    number: 1,
    title: 'Syllogisms — Venn Circle Overlap Rule',
    subtitle: '"All Judges are Lawyers" + "Some Lawyers are Scholars" → Definite vs Possible!',
    archetype: 'spatial-scene',
    currentSection: 'Logical Reasoning',
    oldSection: 'Syllogisms (Venn Method)',
    verdictLabel: 'DEFINITE CONCLUSION: "SOME LAWYERS ARE JUDGES"',
    verdictTone: 'emerald',
    examTrap: 'Never assume an unstated overlap! From "All J are L" + "Some L are S", "Some J are S" is ONLY A POSSIBILITY (NOT definite!) because the S circle might touch only the outer L ring!',
    landmarkCase: 'Golden Rule: A Definite Conclusion must hold TRUE in EVERY valid Venn diagram!',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Premise 1: All Judges (J) are inside Lawyers (L)',
        narration: 'Draw inner circle J completely inside larger circle L.',
        spatial: {
          zoneLabel: 'VENN STEP 1: ALL JUDGES (J) ARE LAWYERS (L)',
          zoneTone: 'neutral',
          actors: [
            { id: 'j', label: 'Judges (J)', sublabel: 'Inside L', x: 245, y: 185, tone: 'blue', shape: 'person' },
            { id: 'l', label: 'Lawyers (L)', sublabel: 'Contains all J', x: 355, y: 185, tone: 'emerald', shape: 'prop' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Premise 2: Some Lawyers (L) are Scholars (S) — S touches L, NOT necessarily J!',
        narration: 'Because S only needs to overlap L, S can sit completely outside J — proving "Some Judges are Scholars" is NOT definite!',
        spatial: {
          zoneLabel: 'VENN STEP 2: S OVERLAPS L ONLY (J & S MAY NOT TOUCH!)',
          zoneTone: 'neutral',
          actors: [
            { id: 'j', label: 'Judges (J)', sublabel: 'Inside L', x: 175, y: 185, tone: 'blue', shape: 'person' },
            { id: 'l', label: 'Lawyers (L)', sublabel: 'Middle Term', x: 325, y: 185, tone: 'emerald', shape: 'prop' },
            { id: 's', label: 'Scholars (S)', sublabel: 'Touches L only', x: 475, y: 185, tone: 'amber', shape: 'person', pulse: true },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'From "All J are L" & "Some L are S", does "Some Judges are Scholars" DEFINITELY follow?',
        narration: 'Apply the Golden Venn Rule!',
        spatial: {
          zoneLabel: 'CHECK: DOES "SOME JUDGES ARE SCHOLARS" DEFINITELY FOLLOW?',
          zoneTone: 'neutral',
          actors: [
            { id: 'j', label: 'J', sublabel: 'Left', x: 205, y: 185, tone: 'blue', shape: 'person' },
            { id: 's', label: 'S', sublabel: 'Right (Gap!)', x: 435, y: 185, tone: 'amber', shape: 'person' },
          ],
          callout: { x: 320, y: 95, text: 'Predict Verdict Below →' },
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'DOES NOT DEFINITELY FOLLOW — Only a Possibility!',
        narration: 'What DOES definitely follow? "Some Lawyers are Judges" (conversion of All J are L). Always test a counter-example diagram before marking Definite!',
        spatial: {
          zoneLabel: 'VERDICT: "SOME J ARE S" = POSSIBILITY ONLY (NOT DEFINITE)',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: 'Definite: Some L are J ✓', sublabel: 'Some J are S = Possible Only', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'Statements: (1) All Judges are Lawyers. (2) Some Lawyers are Scholars. Does "Some Judges are Scholars" DEFINITELY follow?',
      options: [
        {
          id: 'no',
          label: 'No — It is only a Possibility, NOT a definite conclusion (S may overlap only non-Judge Lawyers)',
          isCorrect: true,
          feedback: 'Correct! Because a valid Venn diagram exists where J and S do not touch, the conclusion is NOT definite.',
        },
        {
          id: 'yes',
          label: 'Yes — Definitely follows',
          isCorrect: false,
          feedback: 'Trap! Undistributed middle term ("Lawyers") prevents a definite link between Judges and Scholars.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Premise 2 changes to "NO Lawyer is a Scholar" (Universal Negative)',
      mutatedHeadline: 'DEFINITE CONCLUSION: "NO Judge is a Scholar" Follows 100%!',
      mutatedNarration: 'If the entire outer circle L is completely separated from S, then inner circle J (locked inside L) can NEVER touch S → "No Judge is a Scholar" is 100% DEFINITE!',
      mutatedVerdict: 'DEFINITE: NO JUDGE IS A SCHOLAR (100% VALID)',
      mutatedSection: 'Universal Negative Exclusion',
      mutatedTone: 'emerald',
      spatial: {
        zoneLabel: 'NO LAWYER IS SCHOLAR → WALL BLOCKS J FROM S!',
        zoneTone: 'safe',
        actors: [
          { id: 'jl', label: 'J inside L', sublabel: 'Left Side', x: 195, y: 185, tone: 'blue', shape: 'prop' },
          { id: 's', label: 'Scholars (S)', sublabel: 'Completely Separate', x: 455, y: 185, tone: 'rose', shape: 'person' },
        ],
        barriers: [{ x1: 325, y1: 100, x2: 325, y2: 265, label: 'NO Overlap Wall', blocked: true }],
      },
    },
  },
  {
    id: 'reas-story-02-direction-sense',
    subjectId: 'reasoning',
    number: 2,
    title: 'Direction Sense — 90° Turn & Pythagoras Shortcut',
    subtitle: '3 km North → Right 4 km East → Shortest Distance = √(3² + 4²) = 5 km NE!',
    archetype: 'spatial-scene',
    currentSection: 'Direction & Distance',
    oldSection: 'Analytical Reasoning',
    verdictLabel: 'SHORTEST DISTANCE = 5 KM NORTH-EAST',
    verdictTone: 'emerald',
    examTrap: 'Read carefully: "Total distance walked" = 3 + 4 = 7 km, whereas "Shortest distance from start" = Hypotenuse √(3² + 4²) = 5 km! Memorize 3-4-5, 5-12-13, 8-15-17 Pythagorean triplets!',
    landmarkCase: 'Shortcut: Right Turn = 90° Clockwise · Left Turn = 90° Anti-Clockwise',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'A starts at Origin (0,0) and walks 3 km due North',
        narration: 'Facing North: Right is East, Left is West.',
        spatial: {
          zoneLabel: 'STEP 1: 3 KM NORTH FROM START',
          zoneTone: 'neutral',
          actors: [
            { id: 'st', label: 'Start', sublabel: '(0, 0)', x: 220, y: 245, tone: 'slate', shape: 'person' },
            { id: 'p1', label: 'Turn Point', sublabel: '3 km North', x: 220, y: 115, tone: 'blue', shape: 'person' },
          ],
          arrows: [{ x1: 220, y1: 210, x2: 220, y2: 155, label: '3 km N', tone: 'blue' }],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'A turns Right (East) and walks 4 km → Right-Angled Triangle Formed!',
        narration: 'Connecting Start to End forms a 3–4–5 right-angled triangle pointing North-East!',
        spatial: {
          zoneLabel: 'RIGHT TRIANGLE: BASE 4 KM · HEIGHT 3 KM → HYPOTENUSE 5 KM NE!',
          zoneTone: 'safe',
          actors: [
            { id: 'st', label: 'Start', sublabel: '(0, 0)', x: 185, y: 240, tone: 'slate', shape: 'person' },
            { id: 'p1', label: '90° Turn', sublabel: '3 km N', x: 185, y: 115, tone: 'blue', shape: 'prop' },
            { id: 'end', label: 'End (5 km NE)', sublabel: '4 km E', x: 455, y: 115, tone: 'emerald', shape: 'person', pulse: true },
          ],
          arrows: [
            { x1: 240, y1: 115, x2: 410, y2: 115, label: '4 km East', tone: 'blue' },
            { x1: 220, y1: 225, x2: 420, y2: 130, label: '√(3²+4²) = 5 km NE', dashed: true, tone: 'emerald' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'After walking 3 km North then 4 km East, what is the SHORTEST distance & direction from Start?',
        narration: 'Watch the Total Distance (7 km) vs Shortest Distance (5 km) trap!',
        spatial: {
          zoneLabel: 'CHECK: SHORTEST DISTANCE & DIRECTION FROM START',
          zoneTone: 'neutral',
          actors: [
            { id: 'st', label: 'Start', sublabel: 'Origin', x: 205, y: 225, tone: 'slate', shape: 'person' },
            { id: 'end', label: 'End', sublabel: 'Predict Below', x: 435, y: 125, tone: 'amber', shape: 'person' },
          ],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '5 KM NORTH-EAST — Using 3–4–5 Pythagorean Triplet!',
        narration: 'Shortest displacement = √(3² + 4²) = √25 = 5 km; End lies North-East of Start.',
        spatial: {
          zoneLabel: 'VERDICT: 5 KM NORTH-EAST (3–4–5 TRIPLET)',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: '5 km North-East ✓', sublabel: 'Total walked = 7 km', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'A walks 3 km North, turns Right and walks 4 km. What is the SHORTEST distance and direction from the starting point?',
      options: [
        {
          id: '5ne',
          label: '5 km North-East (√(3² + 4²) = 5)',
          isCorrect: true,
          feedback: 'Correct! Shortest distance is the hypotenuse (5 km), and End is North-East of Start.',
        },
        {
          id: '7ne',
          label: '7 km North-East',
          isCorrect: false,
          feedback: 'Trap! 7 km is total distance walked, NOT shortest (straight-line) distance.',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Question asks "In which direction is the START point seen from the END point?"',
      mutatedHeadline: 'DIRECTION REVERSES → SOUTH-WEST (Opposite of North-East)!',
      mutatedNarration: 'Classic TNPSC wording trap! End from Start = North-East, whereas Start from End = exact opposite = SOUTH-WEST!',
      mutatedVerdict: 'START FROM END = SOUTH-WEST (REVERSED!)',
      mutatedSection: 'Reference-Point Reversal Trap',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'REFERENCE REVERSED: START SEEN FROM END = SOUTH-WEST!',
        zoneTone: 'neutral',
        actors: [
          { id: 'st', label: 'Start (SW)', sublabel: 'Target', x: 200, y: 230, tone: 'amber', shape: 'person', pulse: true },
          { id: 'end', label: 'Observer (End)', sublabel: 'Looking Back', x: 440, y: 120, tone: 'blue', shape: 'person' },
        ],
        arrows: [{ x1: 405, y1: 138, x2: 235, y2: 215, label: 'South-West!', tone: 'amber' }],
      },
    },
  },
  {
    id: 'reas-story-03-blood-relations',
    subjectId: 'reasoning',
    number: 3,
    title: 'Blood Relations — 3-Generation Reverse-Decode Tree',
    subtitle: 'Always decode "Pointing to a photo" sentences BACKWARDS from "MY"!',
    archetype: 'spatial-scene',
    currentSection: 'Blood Relations',
    oldSection: 'Verbal Reasoning',
    verdictLabel: 'PHOTOGRAPH IS OF SPEAKER’S OWN SON / SELF!',
    verdictTone: 'emerald',
    examTrap: 'Never read Blood Relation puzzles left-to-right! Start from the word "MY" (Speaker) and walk backward step-by-step up/down the 3-generation tree. Watch gender traps ("only child" vs "only son")!',
    landmarkCase: 'Golden Trick: "My grandfather’s only son" = MY FATHER!',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Man says: "He is the ONLY SON of MY grandfather’s ONLY SON"',
        narration: 'Step 1: Find "MY" (Speaker = Man, Gen 3) → Go up 2 levels to "My Grandfather" (Gen 1).',
        spatial: {
          zoneLabel: 'REVERSE DECODE: START FROM "MY" (GEN 3 → GEN 1)',
          zoneTone: 'neutral',
          actors: [
            { id: 'g1', label: 'Grandfather', sublabel: 'Gen 1', x: 320, y: 105, tone: 'amber', shape: 'person' },
            { id: 'g2', label: 'Only Son = Father', sublabel: 'Gen 2', x: 320, y: 185, tone: 'blue', shape: 'person' },
            { id: 'g3', label: 'Speaker (Man)', sublabel: 'Gen 3 ("MY")', x: 320, y: 265, tone: 'emerald', shape: 'person', pulse: true },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: '"My grandfather’s only son" = MY FATHER → "Father’s only son" = MYSELF!',
        narration: 'Because the speaker is a MAN and the father has an ONLY son, the man in the photo MUST be the Speaker himself!',
        spatial: {
          zoneLabel: 'DECODED: FATHER’S ONLY SON = SPEAKER HIMSELF!',
          zoneTone: 'safe',
          actors: [
            { id: 'g2', label: 'Father', sublabel: 'Has ONLY 1 Son', x: 220, y: 185, tone: 'blue', shape: 'person' },
            { id: 'g3', label: 'Speaker = Photo ✓', sublabel: 'Same Person!', x: 430, y: 185, tone: 'emerald', shape: 'person', pulse: true },
          ],
          arrows: [{ x1: 265, y1: 185, x2: 385, y2: 185, label: 'Only Son', tone: 'emerald' }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'A man pointing to a photo says: "He is the only son of my grandfather’s only son." Who is in the photo?',
        narration: 'Use the Reverse-Decode method!',
        spatial: {
          zoneLabel: 'CHECK: REVERSE-DECODE RESULT',
          zoneTone: 'neutral',
          actors: [{ id: 'p', label: 'Photo Person', sublabel: 'Predict Below', x: 320, y: 185, tone: 'amber', shape: 'person' }],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'THE SPEAKER HIMSELF (Self-Portrait)!',
        narration: 'My grandfather’s only son = My Father. My Father’s only son (when speaker is male) = Myself!',
        spatial: {
          zoneLabel: 'VERDICT: SPEAKER HIMSELF ✓',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: 'Himself ✓', sublabel: 'Reverse Decode Trick', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'Pointing to a photograph of a man, Ravi says: "He is the only son of my grandfather’s only son." Who is in the photo?',
      options: [
        {
          id: 'self',
          label: 'Ravi himself',
          isCorrect: true,
          feedback: 'Correct! Grandfather’s only son = Ravi’s Father; Father’s only son = Ravi himself!',
        },
        {
          id: 'uncle',
          label: 'Ravi’s Uncle',
          isCorrect: false,
          feedback: 'Incorrect. "Only son" rules out any uncle!',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: The speaker is a WOMAN (Priya) saying the EXACT same sentence!',
      mutatedHeadline: 'GENDER FLIP → Photo is Priya’s BROTHER (NOT Priya)!',
      mutatedNarration: 'Because Priya is female, her father’s "only son" CANNOT be Priya — it MUST be Priya’s BROTHER! Always check speaker’s gender!',
      mutatedVerdict: 'SPEAKER’S BROTHER (GENDER FLIP!)',
      mutatedSection: 'Speaker Gender Trap',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'FEMALE SPEAKER → FATHER’S ONLY SON = HER BROTHER!',
        zoneTone: 'neutral',
        actors: [
          { id: 'w', label: 'Priya (Female)', sublabel: 'Speaker', x: 210, y: 185, tone: 'blue', shape: 'person' },
          { id: 'b', label: 'Brother ✓', sublabel: 'Father’s Only Son', x: 430, y: 185, tone: 'amber', shape: 'person', pulse: true },
        ],
      },
    },
  },
  {
    id: 'reas-story-04-clock-angle',
    subjectId: 'reasoning',
    number: 4,
    title: 'Clock Angle & Mirror-Time Formula Lab',
    subtitle: 'Instant Formula: θ = |30H − 5.5M| · Mirror Time = 11:60 − Time!',
    archetype: 'statutory-timeline',
    currentSection: 'Quantitative Aptitude',
    oldSection: 'Clocks & Angles',
    verdictLabel: 'ANGLE AT 3:30 = |90 − 165| = 75°!',
    verdictTone: 'emerald',
    examTrap: 'Never guess 90° at 3:30! By 3:30, the hour hand has ALREADY moved halfway (15°) past 3 toward 4! Always use θ = |30H − 5.5M| → |30(3) − 5.5(30)| = |90 − 165| = 75°! Reflex angle = 360° − 75° = 285°.',
    landmarkCase: 'Shortcut Formulas: Angle = |30H − 5.5M| · Mirror = 11:60 − HH:MM',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Find the exact angle between Hour & Minute hands at 3:30',
        narration: 'Plug H = 3 and M = 30 into the universal clock formula: θ = |30H − 5.5M|.',
        timeline: {
          title: 'Universal Clock Formula: θ = |30H − 5.5M|',
          nodes: [
            { label: '30 × H', sublabel: '30 × 3 = 90°', status: 'done' },
            { label: '5.5 × M', sublabel: '5.5 × 30 = 165°', status: 'done' },
            { label: 'Subtract', sublabel: '|90 − 165| = 75°', status: 'active' },
            { label: 'Verify', sublabel: 'Acute = 75° ✓', status: 'pending' },
          ],
          highlightBadge: 'Hour hand moves 0.5° every minute (30° per hour)!',
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Hour Hand Moves 15° Past 3 → Angle Shrinks from 90° to 75°!',
        narration: 'Minute hand at 6 (180°), Hour hand at 3.5 (105°) → 180° − 105° = 75°!',
        timeline: {
          title: 'Visual Proof at 3:30',
          nodes: [
            { label: 'Hour Hand', sublabel: '105° (Halfway 3→4)', status: 'done' },
            { label: 'Min Hand', sublabel: '180° (At 6)', status: 'done' },
            { label: 'Angle', sublabel: '75° Exact ✓', status: 'done' },
          ],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'What is the acute angle between the hands of a clock at 3:30?',
        narration: 'Do not fall for the 90° visual trap!',
        timeline: {
          title: 'Predict: Clock Angle at 3:30',
          nodes: [
            { label: '3:30', sublabel: '|30(3) − 5.5(30)|', status: 'active' },
          ],
          highlightBadge: 'Predict Verdict Below →',
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: '75° ACUTE ANGLE (Reflex Angle = 285°)!',
        narration: 'If |30H − 5.5M| exceeds 180°, subtract it from 360° to get the smaller (acute/obtuse) angle.',
        timeline: {
          title: 'Verdict: 75° Acute · 285° Reflex',
          nodes: [
            { label: 'Acute', sublabel: '75° ✓', status: 'done' },
            { label: 'Reflex', sublabel: '360° − 75° = 285°', status: 'done' },
          ],
        },
      },
    ],
    predict: {
      prompt: 'What is the angle between the hour hand and minute hand of a clock at 3:30?',
      options: [
        {
          id: '75',
          label: '75° (|30×3 − 5.5×30| = 75°)',
          isCorrect: true,
          feedback: 'Correct! The hour hand moves 15° past 3 by 3:30, leaving exactly 75°.',
        },
        {
          id: '90',
          label: '90°',
          isCorrect: false,
          feedback: 'Classic Trap! At 3:30, the hour hand is NOT fixed on 3 — it has moved halfway to 4 (15°).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Question asks for the MIRROR IMAGE TIME of 3:30',
      mutatedHeadline: 'MIRROR TIME = 11:60 − 3:30 = 8:30!',
      mutatedNarration: 'Instant Mirror-Clock Shortcut: Subtract any time between 1:00 and 11:59 from 11:60! (For 12:xx, subtract from 23:60!). 11:60 − 3:30 = 8:30!',
      mutatedVerdict: 'MIRROR IMAGE OF 3:30 = 8:30 (11:60 RULE)',
      mutatedSection: 'Mirror Clock Shortcut (11:60 − Time)',
      mutatedTone: 'amber',
      timeline: {
        title: 'Mirror Clock Shortcut: 11:60 − 3:30 = 8:30!',
        nodes: [
          { label: 'Real Time', sublabel: '3:30', status: 'done' },
          { label: '11:60 − 3:30', sublabel: 'Subtract', status: 'done' },
          { label: 'Mirror Time', sublabel: '8:30 ✓', status: 'done' },
        ],
      },
    },
  },
  {
    id: 'reas-story-05-circular-seating',
    subjectId: 'reasoning',
    number: 5,
    title: 'Circular Seating — Facing Centre vs Facing Outside Flip',
    subtitle: 'Facing Centre: Right = Anti-Clockwise · Facing Outside: Right = Clockwise!',
    archetype: 'spatial-scene',
    currentSection: 'Analytical Puzzles',
    oldSection: 'Seating Arrangement',
    verdictLabel: 'FACING CENTRE: RIGHT = ANTI-CLOCKWISE!',
    verdictTone: 'emerald',
    examTrap: '90% of circular seating errors come from flipping Left/Right! Memorize: Facing CENTRE → Right is Anti-Clockwise (Left is Clockwise). Facing OUTSIDE → Right is Clockwise (Left is Anti-Clockwise)!',
    landmarkCase: 'Shortcut: Always place the first person at the BOTTOM (6 o’clock) facing up — your own Right = their Right!',
    steps: [
      {
        stepNumber: 1,
        phaseLabel: 'Facts & Setup',
        headline: 'Place Anchor Person A at 6 o’clock Facing Centre (Upward)',
        narration: 'When A sits at the bottom facing the center, your own physical Right hand matches A’s Right (Anti-Clockwise)!',
        spatial: {
          zoneLabel: 'FACING CENTRE: RIGHT = ANTI-CLOCKWISE · LEFT = CLOCKWISE',
          zoneTone: 'safe',
          actors: [
            { id: 'c', label: 'Centre', sublabel: 'Facing In', x: 320, y: 155, tone: 'slate', shape: 'prop' },
            { id: 'a', label: 'A (6 o’clock)', sublabel: 'Facing Up', x: 320, y: 255, tone: 'blue', shape: 'person', pulse: true },
            { id: 'r', label: 'B (Right of A)', sublabel: 'Anti-Clockwise', x: 465, y: 215, tone: 'emerald', shape: 'person' },
            { id: 'l', label: 'C (Left of A)', sublabel: 'Clockwise', x: 175, y: 215, tone: 'amber', shape: 'person' },
          ],
          arrows: [
            { x1: 365, y1: 250, x2: 425, y2: 230, label: 'Right (ACW)', tone: 'emerald' },
            { x1: 275, y1: 250, x2: 215, y2: 230, label: 'Left (CW)', tone: 'amber' },
          ],
        },
      },
      {
        stepNumber: 2,
        phaseLabel: 'Trigger / Action',
        headline: 'Use "2nd to Right" & "Opposite" Clues First to Lock Circle!',
        narration: 'In a 6-person circle, "Opposite" = 3 seats away (12 o’clock opposite 6 o’clock).',
        spatial: {
          zoneLabel: '6-PERSON CIRCLE: OPPOSITE = +3 SEATS AWAY',
          zoneTone: 'neutral',
          actors: [
            { id: 'top', label: 'D (12 o’clock)', sublabel: 'Opposite A', x: 320, y: 105, tone: 'emerald', shape: 'person' },
            { id: 'bot', label: 'A (6 o’clock)', sublabel: 'Anchor', x: 320, y: 255, tone: 'blue', shape: 'person' },
          ],
          arrows: [{ x1: 320, y1: 215, x2: 320, y2: 145, label: 'Opposite (+3)', dashed: true, tone: 'blue' }],
        },
      },
      {
        stepNumber: 3,
        phaseLabel: 'Predict Verdict',
        headline: 'When seated around a circle FACING THE CENTRE, moving to a person’s RIGHT means moving:',
        narration: 'Lock in the Centre vs Outside rule!',
        spatial: {
          zoneLabel: 'CHECK: FACING CENTRE → RIGHT = ?',
          zoneTone: 'neutral',
          actors: [{ id: 'a', label: 'Facing Centre', sublabel: 'Predict Below', x: 320, y: 185, tone: 'blue', shape: 'person' }],
        },
      },
      {
        stepNumber: 4,
        phaseLabel: 'Verdict & What-If',
        headline: 'ANTI-CLOCKWISE = Right (Facing Centre) · CLOCKWISE = Left!',
        narration: 'Always draw the first person at 6 o’clock facing inward so your own Left/Right prevents accidental reversals under exam time pressure.',
        spatial: {
          zoneLabel: 'VERDICT: FACING CENTRE → RIGHT = ANTI-CLOCKWISE ✓',
          zoneTone: 'safe',
          actors: [{ id: 'ok', label: 'Right = Anti-Clockwise ✓', sublabel: 'Left = Clockwise', x: 320, y: 185, tone: 'emerald', shape: 'prop' }],
        },
      },
    ],
    predict: {
      prompt: 'When 6 people sit around a circular table FACING THE CENTRE, moving to the RIGHT of a person corresponds to which rotational direction?',
      options: [
        {
          id: 'acw',
          label: 'Anti-Clockwise (Counter-Clockwise)',
          isCorrect: true,
          feedback: 'Correct! Facing centre: Right = Anti-Clockwise, Left = Clockwise.',
        },
        {
          id: 'cw',
          label: 'Clockwise',
          isCorrect: false,
          feedback: 'Trap! Clockwise is LEFT when facing centre (and RIGHT only when facing OUTSIDE).',
        },
      ],
    },
    whatIf: {
      toggleLabel: 'What-If: Everyone turns around to FACE OUTSIDE (Away from Centre)',
      mutatedHeadline: 'ARROWS REVERSE — Facing Outside: RIGHT = CLOCKWISE!',
      mutatedNarration: 'When facing away from the center, Left and Right swap completely: Right = Clockwise, Left = Anti-Clockwise!',
      mutatedVerdict: 'FACING OUTSIDE: RIGHT = CLOCKWISE!',
      mutatedSection: 'Outward-Facing Reversal Rule',
      mutatedTone: 'amber',
      spatial: {
        zoneLabel: 'FACING OUTSIDE: RIGHT = CLOCKWISE · LEFT = ANTI-CLOCKWISE',
        zoneTone: 'neutral',
        actors: [
          { id: 'a', label: 'A (Facing Out)', sublabel: 'Reversed!', x: 320, y: 245, tone: 'amber', shape: 'person', pulse: true },
          { id: 'r', label: 'Right (CW)', sublabel: 'Now on Left Side!', x: 175, y: 190, tone: 'rose', shape: 'person' },
          { id: 'l', label: 'Left (ACW)', sublabel: 'Now on Right Side!', x: 465, y: 190, tone: 'blue', shape: 'person' },
        ],
      },
    },
  },
];
