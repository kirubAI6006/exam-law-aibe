import type { CpcExplainer } from '../cpc-learning-centre/types';

function makeCmaExplainer(
  id: string,
  kind: 'statutory' | 'concept',
  title: string,
  relevantProvision: string,
  shortDefinition: string,
  detailedExplanation: string,
  essentialIngredients: string[],
  conditionsForApplication: string[],
  exceptions: string[],
  importantDistinctions: string[],
  relevantCaseLaw: string[],
  practicalExample: string,
  commonExamMistakes: string[],
  prelimsPoints: string[],
  mainsPoints: string[],
  relatedTopicIds: string[],
  relatedBareActIds: string[],
  relatedCaseIds: string[],
  relatedMindMapId: string,
  relatedPracticeTopicId: string,
  slug: string
): CpcExplainer {
  return {
    id,
    kind,
    title,
    shortDefinition,
    detailedExplanation,
    relevantProvision,
    essentialIngredients,
    conditionsForApplication,
    exceptions,
    importantDistinctions,
    relevantCaseLaw,
    practicalExample,
    commonExamMistakes,
    prelimsPoints,
    mainsPoints,
    relatedTopicIds,
    relatedBareActIds,
    relatedCaseIds,
    relatedMindMapId,
    relatedPracticeTopicId,
    sourceReferences: [
      'India Code — Central Special Criminal Statutes (Amended up to 2024)',
      'Tamil Nadu Government Legislative Publications (TN Prohibition Act & TN Gaming Laws)',
      'Supreme Court of India & Madras High Court Judgments'
    ],
    verificationStatus: 'Verified Against Primary Source',
    provenance: {
      sourceWebsite: 'LegalRepublic Student Corner',
      sourceUrl: `https://www.legalrepublic.in/student-corner/criminal-minor-acts/${slug}/`,
      sourceTitle: title,
      subject: 'Code of Civil Procedure, 1908',
      topic: title,
      extractionDate: '2026-04-06',
      contentAuthorship: 'Independently Authored (Original)',
      licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
      legalVerificationStatus: 'Verified Against Primary Source',
      lastReviewedDate: '2026-04-06'
    }
  };
}

export const CMA_EXPLAINERS: CpcExplainer[] = [
  makeCmaExplainer(
    'cma-exp-01',
    'statutory',
    '[Critical • Central] Prevention of Corruption Act, 1988 (Post-2018 Amendment)',
    'Secs. 2–5, 7–13, 17A, 18–20 & 24–30 PCA, 1988 (Amended 2018)',
    'Special anti-graft statute trying public servants and bribe givers before Special Judges; 2018 amendment introduced "undue advantage", bribe-giver liability (Sec. 8), commercial organisation liability (Sec. 9), prior approval u/s 17A, and retired-officer sanction (Sec. 19).',
    'PCA 1988 (radically amended by Act 16 of 2018 w.e.f. 26 July 2018) targets bribery and criminal misconduct. Sec. 2(c) defines "public servant" broadly (includes judges, university officials, bank employees, ministers). Sec. 3–5 empower Special Judges (Sessions/Addl. Sessions rank) to try PCA offences exclusively. Post-2018: Sec. 7 penalises obtaining/accepting "undue advantage" (3–7 yrs); Sec. 8 criminalises BRIBE GIVING (up to 7 yrs) with a 7-day immunity shield if compelled and reported to law enforcement; Sec. 9 imposes corporate liability on commercial organisations; Sec. 13(1) narrows criminal misconduct to ONLY two limbs — (a) dishonest misappropriation and (b) disproportionate assets (omitting old Sec. 13(1)(d) abuse of position!). Sec. 17A (NEW) mandates prior Government approval before enquiry/investigation into official decisions/recommendations (decision within 3 months, extendable by 1 month — inapplicable to on-the-spot trap cases!). Sec. 19 now requires prior prosecution sanction even for RETIRED public servants. Sec. 20 raises a mandatory statutory presumption of corrupt motive once acceptance of undue advantage is proved (requires proof of demand first — Neeraj Dutta 5-Judge Bench, 2022).',
    [
      'Special Judge (Secs. 3–5): Exclusive trial jurisdiction (Sessions Judge rank)',
      'Sec. 7 & 8 (2018): Bribe taking (3–7 yrs) AND bribe giving (up to 7 yrs; 7-day coerced reporting exception)',
      'Sec. 9 (2018): Commercial organisation bribery liability (fine; adequate-procedures defence)',
      'Sec. 13(1) (2018): Narrowed to misappropriation & disproportionate assets (old 13(1)(d) omitted)',
      'Sec. 17A (2018): Prior approval for investigation of official recommendations (3m + 1m; no bar on trap cases)',
      'Sec. 19 (2018) & Sec. 20: Sanction extended to retired public servants; rebuttable presumption u/s 20'
    ],
    [
      'Proof of DEMAND is sine qua non for Sec. 7/13(1)(d) — may be proved by circumstantial evidence if complainant turns hostile or dies (Neeraj Dutta, 2022)',
      'Sec. 18A applies Criminal Law Amendment Ordinance, 1944 for attachment of tainted property'
    ],
    [
      'Sec. 17A prior approval is NOT required for on-the-spot arrest/trap cases involving acceptance of undue advantage',
      'Coerced bribe giver reporting within 7 days u/s 8(1) proviso is protected from prosecution'
    ],
    [
      'Sec. 17A (prior approval BEFORE investigation) vs Sec. 19 (prior sanction BEFORE court cognizance)',
      'Pre-2018 Sec. 19 (serving public servants only) vs Post-2018 Sec. 19 (serving AND retired public servants)'
    ],
    ['Neeraj Dutta v. State (NCT of Delhi) (2022)', 'Subramanian Swamy v. Manmohan Singh (2012)', 'P. Satyanarayana Murthy v. District Inspector of Police (2015)', 'M. Narsinga Rao v. State of A.P. (2001)'],
    'A trap team catches a Tehsildar red-handed accepting ₹25,000. He challenges the FIR for lack of Sec. 17A approval. Rejected — Sec. 17A proviso expressly exempts on-the-spot trap arrests.',
    [
      'Citing old Sec. 13(1)(d) "abuse of official position" as still active (OMITTED by 2018 Amendment!)',
      'Claiming Sec. 19 sanction is not required for retired public servants (EXTENDED to retired officers in 2018!)'
    ],
    [
      '2018 PCA Amendment: Sec. 8 bribe giver (7-day coerced shield), Sec. 17A prior approval (3m+1m), Sec. 19 retired officers',
      'Neeraj Dutta (5-Judge Bench, 2022): Demand can be proved by circumstantial evidence',
      'Sec. 20 presumption applies to Sec. 7/11 once demand + acceptance proved'
    ],
    ['Critically examine the 2018 amendments to PCA 1988 (Secs. 7, 8, 13, 17A & 19) and the 5-Judge Bench ruling in Neeraj Dutta.'],
    ['cma-exp-14', 'cma-exp-17'],
    ['cma-ba-01', 'cma-ba-02'],
    ['cma-case-01', 'cma-case-02', 'cma-case-03', 'cma-case-04'],
    'cma-mm-02',
    'cma-pm-01',
    'prevention-of-corruption-act'
  ),

  makeCmaExplainer(
    'cma-exp-02',
    'statutory',
    '[Critical • Central] Protection of Children from Sexual Offences Act, 2012 (POCSO)',
    'Secs. 2–15, 19–27, 28–38 & 42 POCSO Act, 2012 (Amended 2019)',
    'Gender-neutral special law protecting children (<18 yrs) with graded sexual offences (up to death penalty u/s 6), mandatory reporting (Sec. 19/21), reverse presumptions (Secs. 29–30), and child-friendly Special Courts.',
    'POCSO Act 2012 (amended in 2019) defines "child" as any person below 18 years (Sec. 2(1)(d)) — completely gender-neutral. Core offences: Penetrative Sexual Assault (Secs. 3–4: min 10 yrs; <16 yrs min 20 yrs), Aggravated Penetrative Sexual Assault (Secs. 5–6: min 20 yrs up to life for remainder of natural life or DEATH penalty), Sexual Assault (Secs. 7–8: 3–5 yrs; Attorney General v. Satish rejected "skin-to-skin" test!), Aggravated Sexual Assault (Secs. 9–10: 5–7 yrs), Sexual Harassment (Secs. 11–12), Child Pornography / CSAM (Secs. 13–15; Just Rights for Children Alliance v. S. Harish, 2024 held mere storage/viewing of CSAM is an offence u/s 15!). Mandatory reporting (Sec. 19; failure punishable u/s 21), identity protection (Sec. 23), statement recording by woman officer not below SI at child’s residence (Sec. 24), Special Courts (Sec. 28), Reverse Presumption of guilt for Secs. 3/5/7/9 (Sec. 29) and Culpable Mental State (Sec. 30). Trial to finish within 1 year (Sec. 35(2)); child evidence within 30 days (Sec. 35(1)). Sec. 42: where act is an offence under both POCSO and BNS, offender receives whichever punishment is GREATER.',
    [
      'Child = any person below 18 years (gender-neutral, Sec. 2(1)(d))',
      'Secs. 4 & 6 (2019): PSA min 10 yrs (20 yrs if <16); Aggravated PSA min 20 yrs up to DEATH penalty',
      'Sec. 7: Sexual intent + physical contact (NO "skin-to-skin" requirement — AG v. Satish, 2021)',
      'Secs. 19 & 21: Mandatory reporting of offence/apprehension; failure = imprisonment up to 6m (1 yr for institution head)',
      'Secs. 29 & 30: Statutory presumption of guilt (Secs. 3/5/7/9) & culpable mental state (rebuttable by accused)',
      'Sec. 35 & Sec. 42: Child evidence in 30 days, trial in 1 year; Sec. 42 mandates GREATER punishment between POCSO & BNS'
    ],
    [
      'Foundational facts must first be established by prosecution before Sec. 29 presumption shifts burden to accused',
      'Sec. 33(2): Defence questions to child routed ONLY through Special Court — never aggressive direct cross-examination'
    ],
    [
      'Sec. 21(3): A child cannot be punished for failure to report u/s 19'
    ],
    [
      'BNS Sec. 63 (rape — female victim only) vs POCSO Sec. 3 (gender-neutral — protects boys & girls <18)',
      'Sec. 42 POCSO (greater punishment applies) vs Sec. 42A POCSO (POCSO overrides inconsistent laws)'
    ],
    ['Attorney General for India v. Satish (2021)', 'Independent Thought v. Union of India (2017)', 'Just Rights for Children Alliance v. S. Harish (2024)'],
    'An accused gropes a 12-year-old child over her clothes. Following Attorney General for India v. Satish (2021), direct skin-to-skin contact is NOT required — sexual intent + touch completes Sec. 7 POCSO.',
    [
      'Assuming POCSO protects only girl children (it is 100% gender-neutral u/s 2(1)(d))',
      'Thinking downloading/storing CSAM without transmitting it is not punishable (overruled in Just Rights for Children Alliance v. S. Harish, 2024!)'
    ],
    [
      'Child evidence: 30 days (Sec. 35(1)); Trial completion: 1 year (Sec. 35(2))',
      'Sec. 29 = Presumption of offence (3/5/7/9) | Sec. 30 = Presumption of culpable mental state',
      'Sec. 42 = Whichever punishment is GREATER (POCSO vs BNS)'
    ],
    ['Analyse Secs. 29–30 presumptions, Sec. 33 child-friendly trial safeguards, and the Supreme Court’s rulings in AG v. Satish and S. Harish.'],
    ['cma-exp-08', 'cma-exp-17'],
    ['cma-ba-03', 'cma-ba-04'],
    ['cma-case-05', 'cma-case-06', 'cma-case-07'],
    'cma-mm-03',
    'cma-pm-02',
    'pocso-act'
  ),

  makeCmaExplainer(
    'cma-exp-03',
    'statutory',
    '[Critical • Central] SC/ST (Prevention of Atrocities) Act, 1989',
    'Secs. 3, 4, 8, 14, 14A, 15A, 18 & 18A SC/ST (PoA) Act, 1989',
    'Special protective criminal statute for Scheduled Castes & Tribes featuring Exclusive Special Courts, DSP-rank investigation, statutory appeal u/s 14A, victim rights u/s 15A, and anticipatory bail bar u/s 18/18A.',
    'Enacted to prevent atrocities against SC/ST members by non-SC/ST persons. Sec. 3(1) enumerates specific atrocities (e.g., Sec. 3(1)(r) intentional insult/intimidation & Sec. 3(1)(s) caste-name abuse in ANY place "within public view" — Swaran Singh; Hitesh Verma: mere insult inside private premises not visible to public does NOT attract 3(1)(r)/(s)!). Sec. 3(2)(v) enhances punishment to life imprisonment if a ≥10-yr BNS offence is committed KNOWING the victim is SC/ST (2015 amendment replaced "on the ground that" with "knowing that"). Sec. 4 penalises wilful neglect of duty by non-SC/ST public servants. Sec. 8 creates presumptions as to offences. Sec. 14 establishes Exclusive Special Courts taking DIRECT cognizance without committal! Sec. 14A provides an exclusive statutory appeal to the High Court (on facts & law, including bail orders!) within 90 days (condonable up to 180 days max!). Sec. 15A guarantees victim notice before ANY bail/discharge/proceeding. Sec. 18 & 18A (2018 amendment overturning Subhash Kashinath Mahajan) bar anticipatory bail (Sec. 482 BNSS) and preliminary inquiry — upheld in Prathvi Raj Chauhan (2020) subject to the vital exception that courts MAY grant anticipatory bail if the complaint does NOT make out a PRIMA FACIE case under the Act. Investigation MUST be by an officer not below DSP rank (Rule 7, 1995 Rules).',
    [
      'Accused MUST be non-SC/ST; victim MUST be SC/ST (Sec. 3)',
      'Sec. 3(1)(r)/(s): Offence must occur "in any place within public view" (Swaran Singh; Hitesh Verma)',
      'Sec. 14: Exclusive Special Court takes DIRECT cognizance (no Magistrate committal!)',
      'Sec. 14A: Appeal to High Court (incl. bail) within 90 days — outer condonation cap 180 days',
      'Sec. 15A(3) & (5): Mandatory prior notice & right of hearing to victim before bail',
      'Sec. 18 & 18A: Bar on Anticipatory Bail (Prathvi Raj Chauhan: applies ONLY if prima facie case exists)'
    ],
    [
      'Investigation MUST be conducted by an officer not below Deputy Superintendent of Police (DSP) rank (Rule 7)',
      'Probation of Offenders Act & Sec. 401 BNSS (CrPC 360) do NOT apply u/s 19 SC/ST Act!'
    ],
    [
      'Anticipatory bail IS maintainable despite Sec. 18/18A if FIR on its face discloses NO prima facie SC/ST Act offence (Prathvi Raj Chauhan)'
    ],
    [
      'BNSS Bail Appeal (Sec. 483) vs SC/ST Bail Appeal (ONLY u/s 14A to High Court!)',
      'Public place vs "Place within public view" (a private veranda visible from the street IS within public view — Swaran Singh)'
    ],
    ['Prathvi Raj Chauhan v. Union of India (2020)', 'Hitesh Verma v. State of Uttarakhand (2020)', 'Swaran Singh v. State (2008)'],
    'A landlord uses casteist slurs against an SC tenant inside a locked room with no third-party witness present. Following Hitesh Verma (2020), "within public view" is absent, so Sec. 3(1)(r)/(s) is not attracted.',
    [
      'Filing a bail revision/Sec. 483 BNSS petition instead of a statutory appeal u/s 14A SC/ST Act',
      'Assuming Sec. 18/18A creates an absolute bar even when FIR discloses zero prima facie case (clarified in Prathvi Raj Chauhan!)'
    ],
    [
      'Investigation rank: Not below DSP (Rule 7)',
      'Sec. 14A appeal: 90 days (max 180 days condonation); Sec. 14 direct cognizance',
      'Sec. 19: Probation of Offenders Act EXCLUDED'
    ],
    ['Explain the constitutional validity of Sec. 18A SC/ST Act (Prathvi Raj Chauhan) and the "public view" requirement (Hitesh Verma & Swaran Singh).'],
    ['cma-exp-17'],
    ['cma-ba-05', 'cma-ba-06'],
    ['cma-case-08', 'cma-case-09', 'cma-case-10'],
    'cma-mm-04',
    'cma-pm-03',
    'sc-st-atrocities-act'
  ),

  makeCmaExplainer(
    'cma-exp-04',
    'statutory',
    '[Critical • Central] Information Technology Act, 2000 (Sec. 66A Struck Down & BSA Link)',
    'Secs. 43, 43A (Omitted by DPDP 2023), 65–67B, 69–70B, 72–72A, 75, 79, 80 & 85 IT Act',
    'Governs cyber offences, intermediary safe harbour (Sec. 79), blocking (Sec. 69A), and extraterritorial cyber jurisdiction (Sec. 75); Sec. 66A was STRUCK DOWN as unconstitutional in Shreya Singhal (2015).',
    'IT Act 2000 regulates e-commerce, digital signatures, and cyber crimes. Civil compensation u/s 43 (unauthorized access/damage) is adjudicated by Adjudicating Officer (IT Secretary); Note: Sec. 43A (body corporate data compensation) is OMITTED by Sec. 44(2) of the Digital Personal Data Protection Act, 2023 upon commencement. Criminal offences: Sec. 65 (tampering source documents), Sec. 66 (dishonest/fraudulent Sec. 43 acts — 3 yrs/₹5L), Sec. 66B (stolen computer resource), Sec. 66C (identity theft), Sec. 66D (cheating by personation via computer), Sec. 66E (violation of bodily privacy), Sec. 66F (cyber terrorism — up to LIFE imprisonment!), Sec. 67 (obscene electronic material), Sec. 67A (sexually explicit), Sec. 67B (child sexual material — 5 yrs / 7 yrs repeat). CRITICAL WARNING: Sec. 66A (offensive messages) was STRUCK DOWN IN ITS ENTIRETY as violative of Art. 19(1)(a) in Shreya Singhal v. Union of India (2015) 5 SCC 1 — it is VOID and unenforceable! Sec. 69 (interception/decryption), Sec. 69A (website blocking — upheld in Shreya Singhal), Sec. 70 (Protected System), Sec. 70B (CERT-In), Sec. 72/72A (breach of confidentiality), Sec. 75 (extraterritorial reach if computer/network in India targeted), Sec. 79 (intermediary safe harbour — "actual knowledge" means court/government order u/Shreya Singhal!), Sec. 80 (search/arrest by Inspector & above in public place), Sec. 85 (company liability). Electronic evidence admissibility is now governed by Sec. 63 BSA, 2023 (old Sec. 65B IEA — Anvar P.V. & Arjun Panditrao).',
    [
      'Sec. 66A: STRUCK DOWN as unconstitutional in Shreya Singhal (2015) — NEVER treat as valid offence!',
      'Secs. 66C, 66D, 66E, 66F: Identity theft, online personation cheating, privacy violation, cyber terrorism (life)',
      'Secs. 67, 67A, 67B: Obscene, sexually explicit, and child sexual electronic material',
      'Sec. 69A & Sec. 79: Blocking power upheld; intermediary safe harbour lost only on court/govt order (Shreya Singhal)',
      'Sec. 75 & Sec. 78/80: Extraterritorial jurisdiction; cyber investigation by Inspector rank or above (Sec. 78)',
      'Sec. 43A: Omitted by DPDP Act, 2023 Sec. 44(2) (subject to notification)'
    ],
    [
      'Sec. 77B IT Act: Offences punishable with 3 years imprisonment are COGNIZABLE and BAILABLE (e.g., Secs. 66, 66C, 66D, 66E, 67 first offence!)',
      'Sec. 81 IT Act: Overriding effect, EXCEPT cannot restrict Copyright Act or Patents Act rights'
    ],
    [
      'Sec. 66A is dead law — police cannot register FIRs under Sec. 66A (reiterated by SC in PUCL v. UOI, 2021)'
    ],
    [
      'Sec. 66D IT Act (cheating by personation via computer) vs Sec. 319 BNS (general cheating by personation — Sharat Babu Digumarti: IT Act prevails for electronic offences)',
      'Sec. 65B IEA (historical) vs Sec. 63 BSA, 2023 (current electronic certificate — Anvar P.V. principle retained)'
    ],
    ['Shreya Singhal v. Union of India (2015)', 'Anvar P.V. v. P.K. Basheer (2014)', 'Justice K.S. Puttaswamy v. Union of India (2017)'],
    'A social media platform receives a private user complaint alleging defamation but refuses to delete the post without a court order. Under Sec. 79 IT Act as read down in Shreya Singhal, the intermediary retains safe harbour until served a court or government order.',
    [
      'Treating Sec. 66A IT Act as an active cyber offence (VOID since Shreya Singhal 2015!)',
      'Forgetting Sec. 77B IT Act (3-year IT Act offences like 66C/66D are BAILABLE!)',
      'Citing Sec. 43A without noting its omission under the DPDP Act, 2023'
    ],
    [
      'Sec. 66A = Struck down (Shreya Singhal 2015); Sec. 69A = Upheld; Sec. 79 = Read down',
      'Sec. 78 = Investigation by Inspector & above; Sec. 77B = 3-yr offences are Bailable & Cognizable',
      'Sec. 66F = Cyber terrorism (up to Life Imprisonment)'
    ],
    ['Discuss the constitutional impact of Shreya Singhal on Secs. 66A, 69A, and 79 of the IT Act and explain the interplay with BSA Sec. 63.'],
    ['cma-exp-02', 'cma-exp-17'],
    ['cma-ba-07', 'cma-ba-08'],
    ['cma-case-11', 'cma-case-12', 'cma-case-13'],
    'cma-mm-05',
    'cma-pm-04',
    'it-act-2000'
  ),

  makeCmaExplainer(
    'cma-exp-05',
    'statutory',
    '[Critical • Central] Dowry Prohibition Act, 1961 (Linked with BNS 80/85 & BSA 118)',
    'Secs. 2–10 Dowry Prohibition Act, 1961',
    'Prohibits giving, taking, demanding, or advertising dowry (Secs. 3–4A), makes dowry agreements void (Sec. 5), creates reverse burden u/s 8A, and connects directly to BNS Sec. 80 (Dowry Death) & BSA Sec. 118.',
    'Sec. 2 defines "dowry" as any property or valuable security given or agreed to be given directly or indirectly at, before, or any time after marriage IN CONNECTION WITH THE MARRIAGE (excludes dower/mahr under Muslim Personal Law; excludes customary gifts entered in list without demand u/Sec. 3(2)). Sec. 3 penalises giving OR taking dowry (min 5 yrs + fine ≥₹15,000 or dowry value). Sec. 4 penalises mere DEMAND of dowry (6m–2 yrs). Sec. 4A bans dowry advertisements. Sec. 5 renders any dowry agreement VOID. Sec. 6 mandates transfer of dowry received by any person to the woman within 3 months (held in trust for her). Sec. 7 confers trial jurisdiction on JMFC (or above) with NO limitation bar u/BNSS Ch. XXXVIII (Sec. 7(2)!). Sec. 8 makes offences cognizable, non-bailable, and non-compoundable. Sec. 8A shifts the BURDEN OF PROOF onto the accused for Sec. 3 & 4 prosecutions! Sec. 8B provides for Dowry Prohibition Officers. Directly links to Sec. 80 BNS (Dowry Death — old IPC 304B), Sec. 85 BNS (Cruelty — old IPC 498A), and Sec. 118 BSA (Presumption as to dowry death — old IEA 113B).',
    [
      'Sec. 2: Property/valuable security given/agreed "in connection with the marriage" (excludes Muslim mahr)',
      'Sec. 3 & 4: Giving/taking (min 5 yrs) AND mere demand (6m–2 yrs) are distinct offences',
      'Sec. 5 & 6: Dowry agreement void; dowry received by others held in trust — transfer to woman within 3 months',
      'Sec. 7(2): Chapter XXXVIII BNSS (Limitation for cognizance) does NOT apply!',
      'Sec. 8 & 8A: Cognizable, non-bailable, non-compoundable; REVERSE BURDEN OF PROOF on accused u/s 8A'
    ],
    [
      'Statement made by aggrieved person giving dowry does NOT subject them to prosecution u/s 7(3)'
    ],
    [
      'Spontaneous customary presents to bride/groom without demand (entered in prescribed list) are exempt u/s 3(2)'
    ],
    [
      'Dowry Prohibition Act Sec. 4 (mere demand completes offence) vs BNS Sec. 80 (requires unnatural death within 7 yrs + cruelty "soon before death")',
      'Stridhan (woman’s absolute property — Pratibha Rani) vs Dowry (illegal demand/consideration for marriage)'
    ],
    ['Satbir Singh v. State of Haryana (2021)', 'Pratibha Rani v. Suraj Kumar (1985)'],
    'A groom’s family demands ₹5 lakhs before the wedding; the wedding is called off and no money changes hands. Mere demand completes the offence u/s 4 Dowry Prohibition Act.',
    [
      'Applying BNSS Sec. 514 limitation to Dowry Prohibition Act offences (expressly excluded by Sec. 7(2)!)',
      'Assuming Muslim mahr/dower falls within Sec. 2 dowry (expressly excluded!)'
    ],
    [
      'Sec. 3 min sentence: 5 yrs; Sec. 6 transfer deadline: 3 months',
      'Sec. 7(2): No limitation bar; Sec. 8A: Reverse burden of proof',
      'Links: BNS Sec. 80 (304B), BNS Sec. 85 (498A), BSA Sec. 118 (113B)'
    ],
    ['Trace the statutory interplay between Dowry Prohibition Act Secs. 2–8A, BNS Secs. 80 & 85, and BSA Sec. 118.'],
    ['cma-exp-06', 'cma-exp-17'],
    ['cma-ba-09'],
    ['cma-case-15'],
    'cma-mm-06',
    'cma-pm-05',
    'dowry-prohibition-act'
  ),

  makeCmaExplainer(
    'cma-exp-06',
    'statutory',
    '[Critical • Central] Protection of Women from Domestic Violence Act, 2005 (PWDVA)',
    'Secs. 2, 12, 17–23, 27, 29 & 31 PWDVA, 2005',
    'Primarily a CIVIL protective & remedial statute providing Protection, Residence, Monetary, Custody, and Compensation orders to an "aggrieved person" in a "shared household"; criminal liability triggers ONLY on breach of a Protection Order u/s 31.',
    'PWDVA 2005 grants rapid civil remedies through Judicial Magistrates (JMFC). Sec. 2(a) "aggrieved person" = woman in a domestic relationship (Sec. 2(f): consanguinity, marriage, relationship in the nature of marriage — Indra Sarma 2013 guidelines, adoption, joint family). Sec. 2(q) "respondent": Supreme Court in Hiral P. Harsora (2016) struck down the words "adult male", enabling complaints against female relatives too! Sec. 2(s) & Sec. 17 "shared household": 3-Judge Bench in Satish Chander Ahuja v. Sneha Ahuja (2020) OVERRULED S.R. Batra v. Taruna Batra (2007), holding a wife has a right to reside in a shared household even if owned exclusively by in-laws (not transient/casual stay). Sec. 3 defines domestic violence broadly (physical, sexual, verbal/emotional, economic abuse). Five core civil reliefs on Sec. 12 application (disposed ideally within 60 days): Sec. 18 Protection Order, Sec. 19 Residence Order, Sec. 20 Monetary Relief, Sec. 21 Custody Order, Sec. 22 Compensation Order, plus Sec. 23 Interim/Ex parte Orders. Appeal lies to Court of Session within **30 days** u/s 29. CRIMINAL CONSEQUENCE: ONLY breach of a Protection Order (or interim protection order) u/s 31 is a cognizable, non-bailable offence (up to 1 yr / ₹20,000 fine).',
    [
      'Civil nature of Secs. 12 & 18–22 remedies; CRIMINAL offence ONLY u/s 31 (breach of protection order — 1 yr / ₹20k)',
      'Sec. 2(q) Respondent: Includes female relatives (Hiral P. Harsora struck down "adult male")',
      'Sec. 2(s) & 17 Shared Household: Covers in-laws’ house where couple lived with permanency (Satish Chander Ahuja overruled S.R. Batra!)',
      '5 Reliefs: Protection (18), Residence (19), Monetary (20), Custody (21), Compensation (22) + Interim (23)',
      'Sec. 29 Appeal: To Court of Session within 30 days'
    ],
    [
      'Sec. 12(5): Magistrate shall endeavour to dispose of every application within 60 days of first hearing',
      'Protection Officer (Sec. 8–9) submits Domestic Incident Report (DIR) — not mandatory for interim order (Prabha Tyagi, 2022)'
    ],
    [
      'Mere breach of a Monetary Relief order u/s 20 does NOT attract Sec. 31 criminal prosecution (only breach of Protection Order u/s 18 does!)'
    ],
    [
      'BNS Sec. 85 (purely criminal cruelty prosecution) vs PWDVA Sec. 12 (civil protective/residence/monetary relief)',
      'S.R. Batra (2007 — OVERRULED) vs Satish Chander Ahuja (2020 — current binding law on shared household)'
    ],
    ['Hiral P. Harsora v. Kusum Narottamdas Harsora (2016)', 'Satish Chander Ahuja v. Sneha Ahuja (2020)', 'Indra Sarma v. V.K.V. Sarma (2013)'],
    'A wife seeks a Residence Order u/s 19 PWDVA in her father-in-law’s self-acquired home where she lived with her husband for 4 years. Under Satish Chander Ahuja (2020), it IS a "shared household" and residence relief is maintainable.',
    [
      'Citing S.R. Batra v. Taruna Batra (2007) as good law (expressly OVERRULED by 3-Judge Bench in Satish Chander Ahuja, 2020!)',
      'Calling a Sec. 12 PWDVA petition a criminal complaint (it is civil in nature; only Sec. 31 breach is criminal!)',
      'Saying female in-laws cannot be respondents u/s 2(q) (struck down in Hiral P. Harsora, 2016)'
    ],
    [
      'Civil reliefs: Secs. 18–23 | Criminal offence: Sec. 31 (breach of protection order — 1 yr / ₹20k)',
      'Appeal u/s 29: Court of Session within 30 days',
      'Satish Chander Ahuja (2020) overruled S.R. Batra; Hiral P. Harsora (2016) removed "adult male"'
    ],
    ['Explain why PWDVA 2005 is predominantly civil in character and analyse the landmark changes in Hiral P. Harsora and Satish Chander Ahuja.'],
    ['cma-exp-05', 'cma-exp-17'],
    ['cma-ba-10'],
    ['cma-case-14', 'cma-case-15', 'cma-case-16'],
    'cma-mm-07',
    'cma-pm-06',
    'domestic-violence-act'
  ),

  makeCmaExplainer(
    'cma-exp-07',
    'statutory',
    '[High • Central] Immoral Traffic (Prevention) Act, 1956 (ITP Act)',
    'Secs. 2–8, 13–17 & 22A ITP Act, 1956',
    'Criminalises commercial sexual exploitation — brothel keeping (Sec. 3), living on earnings (Sec. 4), procuring/trafficking (Sec. 5), detaining (Sec. 6), and public-place prostitution (Sec. 7) — enforced by Special Police Officers (Sec. 13).',
    'Originally SITA 1956 (renamed ITP Act by 1986 Amendment; gender-neutral "persons"). Notably, voluntary prostitution per se by an adult in private is NOT criminalised — the Act penalises COMMERCIAL EXPLOITATION and public nuisance: keeping/managing a brothel (Sec. 3), living on earnings of prostitution (Sec. 4 — presumption if habitually with prostitute), procuring/inducing/taking a person (Sec. 5 — enhanced for minor/child), detaining in brothel (Sec. 6), prostitution in/near public places within 200m of schools/hospitals/temples (Sec. 7), seducing/soliciting (Sec. 8). Enforcement is strictly regulated: Sec. 13 mandates a Special Police Officer (not below Inspector rank) + Trafficking Police Officers; Sec. 15 governs search without warrant (requires 2 respectable locality witnesses, at least ONE of whom MUST be a woman!); Sec. 17 empowers Magistrates to send rescued victims to Protective Homes / Corrective Institutions (Sec. 21) for rehabilitation; Sec. 22A empowers Special Courts.',
    [
      'Commercial exploitation criminalised: Brothel (Sec. 3), Living on earnings (Sec. 4), Procuring (Sec. 5), Detaining (Sec. 6)',
      'Sec. 7: Prostitution within 200 metres of notified public places (schools, hospitals, places of worship)',
      'Sec. 13: Investigation/enforcement strictly by Special Police Officer (not below Inspector)',
      'Sec. 15(2): Warrantless search requires 2 respectable witnesses — AT LEAST ONE MUST BE A WOMAN',
      'Sec. 17 & 21: Rescue, safe custody, and rehabilitation in Protective Homes (not treated as criminals — Budhadev Karmaskar)'
    ],
    [
      'Non-compliance with Sec. 13 (investigation by unauthorized officer below Inspector) can vitiate proceedings'
    ],
    [
      'Voluntary adult sex work in private without brothel/pimp/public-place violation is not itself an offence (Budhadev Karmaskar v. State of W.B., 2022)'
    ],
    [
      'ITP Act (commercial sexual exploitation) vs BNS Sec. 143 (general human trafficking for exploitation)'
    ],
    ['Budhadev Karmaskar v. State of West Bengal (2022)', 'Delhi Administration v. Ram Singh (1962)'],
    'A Sub-Inspector who is not notified as a Special Police Officer u/s 13 conducts a brothel raid and files a charge-sheet. Following Delhi Administration v. Ram Singh, investigation by an unempowered officer is invalid.',
    [
      'Saying any police constable/SI can investigate ITP Act offences (ONLY Special Police Officer u/s 13 / Inspector+!)',
      'Forgetting the mandatory female panch witness requirement u/s 15(2)'
    ],
    [
      'Sec. 13: Special Police Officer (not below Inspector); Sec. 15(2): ≥1 female witness',
      'Sec. 7 public-place radius: 200 metres',
      'Sec. 17: Rescue & Protective Homes'
    ],
    ['Discuss the statutory scheme of ITP Act 1956, focusing on Sec. 13 Special Police Officers, Sec. 15 search safeguards, and victim rehabilitation.'],
    ['cma-exp-02', 'cma-exp-17'],
    ['cma-ba-11'],
    ['cma-case-05'],
    'cma-mm-08',
    'cma-pm-07',
    'immoral-traffic-prevention-act'
  ),

  makeCmaExplainer(
    'cma-exp-08',
    'statutory',
    '[Critical • Central] Juvenile Justice (Care & Protection of Children) Act, 2015 (2021 Amend.)',
    'Secs. 2, 4, 12, 14–15, 18–21, 27, 56–65 & 94 JJ Act, 2015',
    'Separates Child in Conflict with Law (JJB) from Child in Need of Care & Protection (CWC), mandates bail as rule (Sec. 12), prescribes 16–18 heinous preliminary assessment (Sec. 15), and bars death/life-without-release (Sec. 21).',
    'JJ Act 2015 (amended 2021) defines "child" as below 18 years (Sec. 2(12)) and operates two distinct forums: Juvenile Justice Board (JJB: Principal Magistrate + 2 social workers, at least 1 woman — Sec. 4) for Child in Conflict with Law (CCL), and Child Welfare Committee (CWC — Sec. 27) for Child in Need of Care and Protection (CNCP). Offences are 3-tiered: Petty (max ≤3 yrs), Serious (3–7 yrs OR max >7 yrs without 7-yr minimum — codified from Shilpa Mittal v. State (NCT of Delhi), 2020!), and Heinous (MINIMUM punishment ≥7 years — Sec. 2(33)). Sec. 12 makes BAIL the mandatory rule for a CCL regardless of bailable/non-bailable status (refused ONLY on 3 narrow grounds: association with known criminal, moral/physical/psychological danger, or defeat of ends of justice). For a 16–18-year-old accused of a HEINOUS offence, JJB conducts a Preliminary Assessment u/s 15 within 3 months (mental/physical capacity + ability to understand consequences) to decide whether to transfer to Children’s Court u/s 18(3). Even if tried as an adult, Sec. 21 strictly BARS death penalty or life imprisonment without possibility of release! Sec. 94 sets the hierarchy for age determination (1. School/matriculation DOB certificate → 2. Municipal birth certificate → 3. Ossification bone test). 2021 Amendment transferred adoption orders from Civil Courts to District Magistrate (Sec. 61).',
    [
      'JJB (Sec. 4: Magistrate + 2 social workers) = CCL | CWC (Sec. 27) = CNCP',
      '3 Offence Tiers: Petty (≤3y) | Serious (3–7y OR max >7y w/o 7y min — Shilpa Mittal) | Heinous (MINIMUM ≥7y)',
      'Sec. 12: Bail is mandatory rule irrespective of offence gravity (only 3 narrow refusal grounds)',
      'Sec. 15 & 18(3): 16–18 yrs + Heinous offence → JJB Preliminary Assessment within 3 months → possible Children’s Court trial',
      'Sec. 21: Absolute bar on Death Penalty or Life Imprisonment without release for a child',
      'Sec. 94 Age Proof Ladder: School DOB → Municipal Birth Certificate → Ossification Test'
    ],
    [
      'Sec. 14(2): JJB inquiry to conclude within 4 months (extendable by 2 months)',
      'Sec. 9(2): Claim of juvenility may be raised at ANY stage, even after final disposal of the case!'
    ],
    [
      'Sec. 15 Preliminary Assessment applies ONLY to 16–18-year-old CCLs charged with HEINOUS offences (min ≥7 yrs), never petty/serious'
    ],
    [
      'BNSS Regular Bail (gravity of offence matters) vs JJ Act Sec. 12 Bail (gravity irrelevant; only 3 statutory exceptions)',
      'JJB (CCL — offences) vs CWC (CNCP — neglected/abused/abandoned children)'
    ],
    ['Sampurna Behura v. Union of India (2018)', 'Shilpa Mittal v. State (NCT of Delhi) (2020)'],
    'A 17-year-old is charged with culpable homicide not amounting to murder (punishable up to 10 years, NO 7-year minimum). Following Shilpa Mittal (2020) and the 2021 amendment, it is a "Serious" (not "Heinous") offence — JJB CANNOT transfer him for adult trial u/s 15!',
    [
      'Classifying an offence punishable "up to 10 years" (with no 7-yr minimum) as "Heinous" (Shilpa Mittal: it is SERIOUS!)',
      'Denying bail to a juvenile solely because the offence is murder (violates Sec. 12 JJ Act!)',
      'Forgetting 2021 Amendment shifted adoption orders to the District Magistrate (Sec. 61)'
    ],
    [
      'Heinous = MINIMUM ≥7 years (Sec. 2(33)); Serious includes >7y max w/o 7y min (Shilpa Mittal)',
      'Sec. 12 = Bail as rule; Sec. 15 = 3-month Preliminary Assessment (16–18 yrs)',
      'Sec. 21 = No death / life without release; Sec. 94 = Age proof hierarchy'
    ],
    ['Explain the 3-tier offence classification post-Shilpa Mittal, Sec. 15 preliminary assessment, and Sec. 12 bail jurisprudence under the JJ Act, 2015.'],
    ['cma-exp-02', 'cma-exp-09', 'cma-exp-17'],
    ['cma-ba-12'],
    ['cma-case-17', 'cma-case-18'],
    'cma-mm-09',
    'cma-pm-08',
    'juvenile-justice-act'
  ),

  makeCmaExplainer(
    'cma-exp-09',
    'statutory',
    '[High • Central] Prohibition of Child Marriage Act, 2006 (PCMA)',
    'Secs. 2–16 PCMA, 2006',
    'Defines child as male <21 or female <18 (Sec. 2(a)), makes child marriages VOIDABLE at child’s option within 2 years of majority (Sec. 3), VOID in trafficking/enticement/injunction-breach cases (Sec. 12), and protects legitimacy of children (Sec. 6).',
    'PCMA 2006 replaces the Child Marriage Restraint Act 1929. Sec. 2(a): "child" = male <21 yrs or female <18 yrs. Sec. 3: Every child marriage is VOIDABLE at the option of the contracting party who was a child, by filing an annulment petition before District Court within **2 years of attaining majority** (i.e., before 20 for female / 23 for male). Sec. 12 renders a child marriage **VOID AB INITIO** in 3 situations: (a) child enticed/taken out of lawful guardianship, (b) compelled/deceitfully induced, or (c) trafficked/sold/used for immoral purpose — AND u/s 14 any marriage solemnised in contravention of a Sec. 13 injunction is VOID! Sec. 4–5 provide maintenance, residence, and child custody on annulment. Sec. 6 ensures ALL children born of a void/voidable child marriage are LEGITIMATE. Punishments (up to 2 yrs RI + ₹1 lakh fine; cognizable & non-bailable u/s 15): adult male >18 marrying child (Sec. 9), solemnising child marriage (Sec. 10), promoting/permitting child marriage (Sec. 11 — woman CANNOT be sentenced to imprisonment u/s 11 proviso!). Sec. 16 appoints Child Marriage Prohibition Officers (CMPO). Note: Independent Thought (2017) & BNS Sec. 63 Exception 2 align marital-rape age to 18 years.',
    [
      'Sec. 2(a): Child = Male <21 yrs | Female <18 yrs',
      'Sec. 3: Voidable at child’s option — petition within 2 years of attaining majority',
      'Sec. 12 & 14: Void ab initio if enticed/forced/trafficked OR in breach of Sec. 13 court injunction',
      'Sec. 6: Children of void/voidable child marriage are LEGITIMATE',
      'Secs. 9–11 & 15: Cognizable & non-bailable (up to 2 yrs / ₹1L); woman NOT imprisoned u/s 11 proviso'
    ],
    [
      'JMFC may issue preventive injunction u/s 13 prohibiting a scheduled child marriage'
    ],
    [
      'Under Sec. 11(1) proviso, NO woman shall be punishable with imprisonment for promoting/permitting a child marriage'
    ],
    [
      'Voidable (Sec. 3 — general child marriage) vs Void ab initio (Sec. 12 trafficking/coercion & Sec. 14 breach of injunction)',
      'POCSO child (<18 both) vs PCMA child (Male <21, Female <18)'
    ],
    ['Independent Thought v. Union of India (2017)', 'Society for Enlightenment & Voluntary Action v. Union of India (2024)'],
    'A 16-year-old girl is married with parental consent. At age 19 (within 2 years of turning 18), she files for annulment u/s 3 PCMA — valid and granted; any child born remains legitimate u/s 6.',
    [
      'Saying every child marriage is void ab initio under PCMA (general rule is VOIDABLE u/s 3; only Secs. 12 & 14 are void!)',
      'Forgetting that a woman cannot be jailed under Sec. 11 proviso'
    ],
    [
      'Annulment window (Sec. 3): Within 2 years of attaining majority',
      'Void ab initio: Sec. 12 (trafficking/force) & Sec. 14 (injunction breach)',
      'Sec. 15: Offences are Cognizable & Non-Bailable'
    ],
    ['Distinguish void and voidable child marriages under PCMA 2006 and explain the statutory safeguards for legitimacy, maintenance, and injunctions.'],
    ['cma-exp-02', 'cma-exp-08'],
    ['cma-ba-13'],
    ['cma-case-06'],
    'cma-mm-10',
    'cma-pm-08',
    'prohibition-of-child-marriage-act'
  ),

  makeCmaExplainer(
    'cma-exp-10',
    'statutory',
    '[Critical • Central] Probation of Offenders Act, 1958',
    'Secs. 3–6, 11–12 & 18–19 Probation of Offenders Act, 1958',
    'Reformative sentencing law authorising admonition (Sec. 3) and release on probation of good conduct (Sec. 4), with a MANDATORY restriction against imprisoning offenders under 21 years (Sec. 6) and removal of disqualification (Sec. 12).',
    'Enacted to reform first-time and youthful offenders rather than exposing them to hardened criminals in prison. Sec. 3 empowers release after DUE ADMONITION for theft, cheating, or offences punishable ≤2 years / fine (no prior conviction). Sec. 4 authorises release on PROBATION OF GOOD CONDUCT (bond up to 3 years, with optional supervision order u/s 4(3)) for ANY offence NOT punishable with death or life imprisonment (court MUST consider Probation Officer report u/s 4(2)). Sec. 5 allows awarding victim compensation & costs. Sec. 6 is a MANDATORY shield: a court SHALL NOT sentence an offender **under 21 years** to imprisonment (for non-life/non-death offences) unless satisfied after calling a Probation Officer report that Sec. 3/4 is undesirable, recording special reasons! Sec. 12 removes statutory disqualifications attaching to conviction. Sec. 18 excludes specified Acts (e.g., PCA 1988; also excluded by SC/ST Act Sec. 19 & NDPS Sec. 33). Sec. 19 overrides BNSS Sec. 401 (old CrPC Sec. 360) wherever the 1958 Act is in force.',
    [
      'Sec. 3: Release after admonition (≤2 yrs / fine / theft / cheating; first-time offender)',
      'Sec. 4: Probation of good conduct up to 3 years (EXCLUDES death or life imprisonment offences)',
      'Sec. 6: MANDATORY bar on imprisoning offender <21 years without Probation Officer report & recorded reasons',
      'Sec. 5 & 12: Victim compensation/costs; Sec. 12 removes civil/service disqualification (not departmental action on conduct)',
      'Sec. 19: Overrides BNSS Sec. 401 (old CrPC 360) in States where 1958 Act applies (including Tamil Nadu)'
    ],
    [
      'Probation Officer’s report is mandatory before exercising Sec. 4(2) supervision or refusing Sec. 6 to an <21 offender'
    ],
    [
      'Inapplicable to offences punishable with death or life imprisonment, PCA 1988, SC/ST Act (Sec. 19), and NDPS Act (Sec. 33)'
    ],
    [
      'Probation of Offenders Act (Sec. 4 — broader, includes supervision & Sec. 12 disqualification removal) vs BNSS Sec. 401 (CrPC 360 — superseded where 1958 Act applies)',
      'BNS Community Service (punishment u/s 4(f)) vs Probation (suspension of sentence u/s 4 POA)'
    ],
    ['Rattan Lal v. State of Punjab (1965)', 'Lakhvir Singh v. State of Punjab (2021)'],
    'A 19-year-old college student is convicted of voluntarily causing hurt (3-year offence). The JMFC sentences him to 6 months jail without calling a Probation Officer report. Violates mandatory Sec. 6 POA!',
    [
      'Applying BNSS Sec. 401 (CrPC 360) instead of Probation of Offenders Act, 1958 in Tamil Nadu (Sec. 19 overrides CrPC 360/BNSS 401!)',
      'Granting Sec. 4 probation in a SC/ST Act or PCA 1988 conviction (statutorily barred!)'
    ],
    [
      'Sec. 3 = Admonition (≤2 yrs) | Sec. 4 = Probation (max 3 yrs; no death/life)',
      'Sec. 6 = Mandatory protection for offenders UNDER 21 YEARS',
      'Sec. 12 = Removal of disqualification; Sec. 19 = Overrides BNSS 401'
    ],
    ['Analyse the mandatory nature of Sec. 6 Probation of Offenders Act and its exclusions under special criminal laws.'],
    ['cma-exp-08', 'cma-exp-17'],
    ['cma-ba-14'],
    ['cma-case-17'],
    'cma-mm-11',
    'cma-pm-09',
    'probation-of-offenders-act'
  ),

  makeCmaExplainer(
    'cma-exp-11',
    'statutory',
    '[Medium • Central] Arms Act, 1959 (Amended 2019)',
    'Secs. 2, 3, 5, 7, 25–27, 32 & 39 Arms Act, 1959',
    'Regulates acquisition, possession, manufacture, and sale of firearms/ammunition, bans prohibited arms (Sec. 7), prescribes enhanced 2019 punishments (Secs. 25–27), and requires District Magistrate sanction u/s 39.',
    'Arms Act 1959 (amended in 2019) governs licensing and offences relating to arms and ammunition. Sec. 3 mandates a valid licence to acquire/possess firearms (2019 Amendment capped personal firearms at **2** per individual, down from 3, and extended licence validity to **5 years**). Sec. 7 bans prohibited arms/ammunition without Central Govt authorisation. Sec. 25 prescribes graded punishments: unlicensed possession (Sec. 25(1B)(a): 2–5 yrs), prohibited arms (Sec. 25(1AA): min 7 yrs up to LIFE!), celebratory firing endangering human life (NEW Sec. 25(9) added in 2019: up to 2 yrs / ₹1L!). Sec. 27 punishes USE of arms (3–7 yrs; use of prohibited arms causing death = life or death, Sec. 27(3) mandatory death struck down in State of Punjab v. Dalbir Singh, 2012!). Sec. 32 empowers confiscation. CRITICAL PROCEDURAL BAR: Sec. 39 mandates **previous sanction of the District Magistrate** before instituting any prosecution u/s 3 (possession of unlicensed firearm u/s 25(1B)(a))!',
    [
      'Sec. 3 (2019): Max 2 firearms per individual; licence valid 5 years',
      'Sec. 7 & 25(1AA): Prohibited arms possession — min 7 yrs up to life imprisonment',
      'Sec. 25(9) (2019 NEW): Celebratory firing endangering life — up to 2 yrs / ₹1 lakh fine',
      'Sec. 27(3): Mandatory death penalty struck down as unconstitutional in State of Punjab v. Dalbir Singh (2012)',
      'Sec. 39: Previous sanction of District Magistrate MANDATORY for Sec. 3/25(1B)(a) prosecution'
    ],
    [
      'Conscious possession (animus possidendi) must be proved — mere presence near a weapon is insufficient (Gunwantlal v. State of M.P.)'
    ],
    [
      'Sec. 39 DM sanction applies specifically to Sec. 3 offences (unlicensed firearm possession), NOT to every offence under the Arms Act'
    ],
    [
      'Sec. 25 (possession/manufacture) vs Sec. 27 (actual USE of arms/prohibited arms)'
    ],
    ['State of Punjab v. Dalbir Singh (2012)', 'Gunwantlal v. State of M.P. (1972)'],
    'Police recover an unlicensed country-made pistol from A’s pocket and file a charge-sheet u/s 25(1B)(a) without obtaining District Magistrate sanction u/s 39. Prosecution is vitiated for want of mandatory sanction.',
    [
      'Forgetting mandatory District Magistrate sanction u/s 39 for Sec. 3 firearm possession',
      'Stating personal firearm limit as 3 instead of 2 (reduced by 2019 Amendment!)'
    ],
    [
      '2019 Amendment: Max 2 firearms, 5-year licence, Sec. 25(9) celebratory firing',
      'Sec. 39: Previous sanction of District Magistrate mandatory for Sec. 3',
      'Sec. 27(3) mandatory death struck down: State of Punjab v. Dalbir Singh (2012)'
    ],
    ['Explain conscious possession, Sec. 39 District Magistrate sanction, and the 2019 Arms Act amendments.'],
    ['cma-exp-12', 'cma-exp-17'],
    ['cma-ba-15'],
    ['cma-case-11'],
    'cma-mm-12',
    'cma-pm-09',
    'arms-act'
  ),

  makeCmaExplainer(
    'cma-exp-12',
    'statutory',
    '[Medium • Central] Explosive Substances Act, 1908',
    'Secs. 2–7 Explosive Substances Act, 1908 (Amended 2001)',
    'Penalises causing malicious explosions (Sec. 3), attempt/making/possessing with intent (Sec. 4), suspicious possession (Sec. 5), abetment (Sec. 6), and requires District Magistrate consent u/s 7.',
    'Explosive Substances Act 1908 (amended 2001) targets unlawful possession and malicious use of explosives. Sec. 2 distinguishes ordinary "explosive substance" from "special category explosive substance" (RDX, PETN, HMX, remote devices). Sec. 3: Unlawfully & maliciously causing explosion likely to endanger life or cause serious property injury — life or min 10 yrs (death or life for special category u/s 3(b)). Sec. 4: Attempt to cause explosion or making/keeping explosive with intent to endanger life — min 10 yrs / life. Sec. 5: Making or knowingly possessing explosive under circumstances giving rise to reasonable suspicion (unless accused proves lawful object — reverse burden!). Sec. 6: Abetment punishable as principal offender. CRITICAL PROCEDURAL BAR: Sec. 7 mandates **consent of the District Magistrate** (substituted for Central Govt in 2001) before any court proceeds to trial!',
    [
      'Sec. 2: Ordinary vs "Special Category Explosive Substance" (RDX, PETN, etc.)',
      'Sec. 3: Causing explosion endangering life/property — min 10 yrs to life (death/life for special category)',
      'Sec. 4: Attempt / keeping with intent; Sec. 5: Suspicious possession (accused must prove lawful object)',
      'Sec. 7 (2001 Amend.): Previous consent of DISTRICT MAGISTRATE mandatory for trial'
    ],
    [
      'Without Sec. 7 DM consent, trial is void ab initio'
    ],
    [
      'Sec. 7 consent is required for TRIAL (not necessarily for police FIR/investigation)'
    ],
    [
      'Explosives Act, 1884 (licensing/regulatory) vs Explosive Substances Act, 1908 (malicious/unlawful criminal use)'
    ],
    ['Mohammad Usman Mohammad Hussain Maniyar v. State of Maharashtra (1981)'],
    'Police seize country bombs from a shed and file charge-sheet u/s 5 Explosive Substances Act. The Sessions Court cannot proceed to trial until the District Magistrate’s written consent u/s 7 is placed on record.',
    [
      'Saying Central Government consent is still required u/s 7 (2001 Amendment transferred Sec. 7 consent power to the District Magistrate!)'
    ],
    [
      'Sec. 7 consent authority: District Magistrate (post-2001 amendment)',
      'Sec. 5: Reverse burden on accused to prove lawful object of suspicious possession'
    ],
    ['Explain the distinction between Secs. 3, 4, and 5 of the Explosive Substances Act, 1908 and the mandatory nature of Sec. 7 consent.'],
    ['cma-exp-11', 'cma-exp-13'],
    ['cma-ba-15'],
    ['cma-case-11'],
    'cma-mm-13',
    'cma-pm-09',
    'explosive-substances-act'
  ),

  makeCmaExplainer(
    'cma-exp-13',
    'statutory',
    '[High • Central] Unlawful Activities (Prevention) Act, 1967 (UAPA)',
    'Secs. 3, 10, 13, 15–20, 35, 43D & 45 UAPA, 1967 (Amended 2019)',
    'Primary counter-terrorism statute governing unlawful associations, terrorist acts (Sec. 15), individual/organisation designation (Sec. 35 — 2019), 180-day default bail (Sec. 43D(2)), and strict "prima facie true" bail bar (Sec. 43D(5)).',
    'UAPA 1967 (amended 2004, 2008, 2012, 2019) covers both unlawful activities (Ch. II–III: Tribunal confirmation u/s 4–5) and terrorist activities (Ch. IV–VI). Sec. 15 defines "terrorist act" (threatening unity, integrity, security, economic security, or sovereignty of India); Sec. 16 punishes terrorist act (death or life if death results; min 5 yrs to life otherwise); Sec. 17 terror funding; Sec. 18 conspiracy; Sec. 20 terrorist gang membership. 2019 Amendment empowered Central Govt u/s 35 to designate INDIVIDUALS (not just organisations) as terrorists in Schedule IV! Procedural overrides u/s 43D: (1) Sec. 43D(2) extends Police Custody to **30 days** and Default Bail from 90 days to **180 days** (upon Public Prosecutor’s report showing progress & reasons); (2) Sec. 43D(4) BARS Anticipatory Bail (Sec. 482 BNSS); (3) Sec. 43D(5) BARS regular bail if, on perusing Case Diary/charge-sheet, there are reasonable grounds for believing the accusation is **prima facie true** (NIA v. Zahoor Ahmad Shah Watali, 2019 — take prosecution material at face value without mini-trial). HOWEVER, 3-Judge Bench in Union of India v. K.A. Najeeb (2021) held Sec. 43D(5) CANNOT fetter Constitutional Courts (HC/SC) from granting bail where long incarceration with no foreseeable trial conclusion violates Art. 21! Sec. 45 mandates prior Government sanction (based on independent review authority) for cognizance.',
    [
      'Sec. 15 & 16: Terrorist act & punishment (death/life or min 5 yrs to life); Sec. 35 (2019): Individual terrorist designation',
      'Sec. 43D(2): 30-day Police Custody; 90-day default bail extendable up to 180 days on PP report',
      'Sec. 43D(4): Anticipatory bail (Sec. 482 BNSS) EXPRESSLY BARRED',
      'Sec. 43D(5): Strict bail bar if accusation appears "prima facie true" (Watali, 2019)',
      'Constitutional Override (K.A. Najeeb, 2021): Art. 21 prolonged incarceration overrides Sec. 43D(5) before HC/SC',
      'Sec. 45: Prior Government sanction + independent authority review mandatory for cognizance'
    ],
    [
      'Offences in Scheduled NIA cases are tried by Special Courts under NIA Act, 2008 (appeal lies to Division Bench of HC u/s 21 NIA Act)'
    ],
    [
      'Art. 21 right to speedy trial overrides statutory bail embargo u/s 43D(5) when trial is unduly delayed (K.A. Najeeb, 2021)'
    ],
    [
      'BNSS Sec. 187 (15d PC / 90d default bail) vs UAPA Sec. 43D(2) (30d PC / 180d default bail)',
      'BNS Sec. 113 (Terrorist Act — general criminal law) vs UAPA Sec. 15 (special counter-terror law with 43D(5) & NIA Special Court)'
    ],
    ['NIA v. Zahoor Ahmad Shah Watali (2019)', 'Union of India v. K.A. Najeeb (2021)', 'Vernon v. State of Maharashtra (2023)'],
    'An undertrial charged u/s 18 UAPA has spent 5.5 years in jail while 200 prosecution witnesses remain unexamined. Relying on K.A. Najeeb (2021), the High Court may grant bail on Art. 21 grounds despite Sec. 43D(5).',
    [
      'Assuming Sec. 43D(5) completely strips High Courts/SC of Art. 21 bail power (clarified in K.A. Najeeb, 2021!)',
      'Applying BNSS 90-day default bail ceiling instead of UAPA’s extendable 180-day ceiling u/s 43D(2)'
    ],
    [
      'UAPA Sec. 43D(2): 30d PC | 180d max default bail; Sec. 43D(4): No anticipatory bail',
      'Sec. 43D(5): "Prima facie true" (Watali) vs Art. 21 delay override (K.A. Najeeb)',
      'Sec. 35 (2019): Designating individuals as terrorists'
    ],
    ['Reconcile the strict bail embargo in Sec. 43D(5) UAPA (Watali) with the constitutional liberty jurisprudence in K.A. Najeeb.'],
    ['cma-exp-14', 'cma-exp-17'],
    ['cma-ba-16'],
    ['cma-case-19'],
    'cma-mm-14',
    'cma-pm-10',
    'uapa-1967'
  ),

  makeCmaExplainer(
    'cma-exp-14',
    'statutory',
    '[High • Central] Prevention of Money Laundering Act, 2002 (PMLA)',
    'Secs. 2(1)(u), 3–5, 19, 24, 44–45 & 50 PMLA, 2002',
    'Targets laundering of "proceeds of crime" derived from Scheduled/Predicate offences (Sec. 3), empowers ED provisional attachment (Sec. 5) & arrest with written grounds (Sec. 19 — Pankaj Bansal), reverse burden (Sec. 24), and twin bail conditions (Sec. 45).',
    'PMLA 2002 penalises money laundering (Sec. 3: concealment, possession, acquisition, use, or projecting/claiming proceeds of crime as untainted — a continuing offence punishable u/s 4 with 3–7 yrs, or up to 10 yrs for NDPS predicate). Predicate Dependency: In Vijay Madanlal Choudhary v. Union of India (2022), a 3-Judge Bench upheld PMLA’s core provisions (Secs. 3, 5, 19, 24, 45, 50) AND held that if the accused is FINALLY DISCHARGED OR ACQUITTED in the Scheduled/Predicate offence, the PMLA prosecution CANNOT survive! Sec. 5: Provisional attachment up to 180 days (confirmed by Adjudicating Authority u/s 8). Sec. 19 Arrest: ED officer must record "reasons to believe" AND furnish WRITTEN GROUNDS OF ARREST to the arrestee at the time of arrest (Pankaj Bansal v. Union of India, 2023 — failure renders arrest illegal!). Sec. 24 reverses the burden of proof onto the accused to show proceeds are untainted. Sec. 45 Twin Bail Conditions: (1) PP opportunity to oppose + (2) reasonable grounds that accused is NOT guilty & unlikely to commit offence on bail — earlier struck down in Nikesh Tarachand Shah (2017) for arbitrary classification, cured by 2018 Amendment, and upheld in Vijay Madanlal Choudhary (2022) (relaxed for <16 yrs, woman, sick/infirm, or <₹1 crore laundering). Sec. 50 statements to ED officers are admissible (ED officers are NOT police officers u/s 25 IEA / 23 BSA!).',
    [
      'Sec. 3 & 4: Continuing offence linked to "proceeds of crime" from a Scheduled/Predicate offence (3–7 yrs; 10 yrs NDPS)',
      'Predicate Rule (Vijay Madanlal Choudhary): Discharge/acquittal in predicate offence terminates PMLA case!',
      'Sec. 19 Arrest: Furnishing WRITTEN grounds of arrest mandatory (Pankaj Bansal, 2023)',
      'Sec. 24: Reverse burden of proof on accused (once foundational facts proved)',
      'Sec. 45 Twin Bail Conditions: Struck down in Nikesh Tarachand Shah (2017) → cured 2018 → upheld in Vijay Madanlal (2022)',
      'Sec. 50: ED officers are NOT police officers — Sec. 50 statements admissible (not hit by Sec. 23 BSA)'
    ],
    [
      'Special Court (Sessions Judge u/s 43–44) tries both PMLA and (on application) the connected Scheduled offence'
    ],
    [
      'Sec. 45(1) proviso exempts person <16 yrs, woman, sick/infirm, or accused of money laundering <₹1 crore from strict twin conditions'
    ],
    [
      'Nikesh Tarachand Shah (2017 — struck down pre-2018 Sec. 45) vs Vijay Madanlal Choudhary (2022 — upheld post-2018 Sec. 45)',
      'Police statement (BNSS Sec. 180 — inadmissible) vs ED statement (PMLA Sec. 50 — admissible)'
    ],
    ['Vijay Madanlal Choudhary v. Union of India (2022)', 'Pankaj Bansal v. Union of India (2023)', 'Nikesh Tarachand Shah v. Union of India (2017)'],
    'ED arrests a director u/s 19 PMLA and merely reads out the grounds of arrest orally without handing over a written copy. Following Pankaj Bansal (2023), the arrest is illegal and he is entitled to release.',
    [
      'Citing Nikesh Tarachand Shah (2017) as if Sec. 45 twin conditions are still struck down (2018 Amendment cured the defect and Vijay Madanlal 2022 upheld it!)',
      'Forgetting that acquittal/quashing of the predicate Scheduled offence ends the PMLA prosecution'
    ],
    [
      'Sec. 5 provisional attachment: 180 days; Sec. 24: Reverse burden',
      'Sec. 19: Written grounds of arrest mandatory (Pankaj Bansal 2023)',
      'Sec. 45 twin conditions upheld (Vijay Madanlal 2022); exempts woman/<16/sick/<₹1 Cr'
    ],
    ['Trace the constitutional journey of PMLA Sec. 45 from Nikesh Tarachand Shah to Vijay Madanlal Choudhary and explain Pankaj Bansal’s Sec. 19 safeguard.'],
    ['cma-exp-01', 'cma-exp-13', 'cma-exp-17'],
    ['cma-ba-17'],
    ['cma-case-19', 'cma-case-20', 'cma-case-21'],
    'cma-mm-15',
    'cma-pm-10',
    'pmla-2002'
  ),

  makeCmaExplainer(
    'cma-exp-15',
    'statutory',
    '[Critical • Tamil Nadu State] Tamil Nadu Prohibition Act, 1937 (2024 Amendment)',
    'Secs. 4, 4(1)(a), 4(1-A), 14, 24 & 32 TN Prohibition Act, 1937 (Amended TN Act 27 of 2024)',
    'Core Tamil Nadu State criminal law regulating liquor manufacture, transport, possession, and sale, with stringent 2024 penalties for illicit/spurious liquor (up to life imprisonment) and executive confiscation u/s 14.',
    'The Tamil Nadu Prohibition Act, 1937 (heavily tested in TN Civil Judge exams!) prohibits unauthorised manufacture, import, export, transport, possession, and sale of liquor and intoxicating drugs (subject to TASMAC / licensed permits). Sec. 4(1) covers core prohibition offences (manufacture, transport, possession beyond permissible limits, sale, consumption). Sec. 4(1-A) targets illicit/spurious liquor mixed with noxious substances (e.g., methanol) likely to cause death or grievous hurt — amended by **Tamil Nadu Prohibition (Amendment) Act, 2024 (TN Act 27 of 2024)** after the Kallakurichi tragedy to drastically enhance punishments (up to **rigorous imprisonment for life** + ₹10 lakh fine where death results; enhanced minimum terms and fines across Sec. 4 offences, and making specified offences non-bailable). Sec. 14(4) empowers the Prohibition Officer / Additional SP (authorised officer) to **confiscate** vehicles/vessels used in transporting illicit liquor (independent of criminal trial, after show-cause notice & opportunity of hearing; appeal lies to Court of Session within 1 month!). Sec. 14(5) bars civil court jurisdiction over confiscation orders. Sec. 28–32 govern search, seizure, and arrest by Prohibition/Police officers.',
    [
      'Sec. 4(1): Unauthorised manufacture, transport, possession, sale, or consumption of liquor',
      'Sec. 4(1-A) (TN Act 27 of 2024): Spurious/noxious liquor causing death → enhanced up to LIFE IMPRISONMENT + ₹10L fine',
      'Sec. 14(4): Confiscation of seized vehicles by Authorised Officer (Addl. SP) after show-cause notice',
      'Sec. 14(5): Statutory appeal against confiscation to Court of Session within 1 month',
      'Statutory presumption u/s 4(2) against accused found in possession of illicit liquor/stills'
    ],
    [
      'Confiscation u/s 14(4) requires written notice, reasonable opportunity of hearing to vehicle owner, and option of fine in lieu of confiscation (market value)',
      'Chemical Examiner’s report proving illicit/methanol content is vital for conviction u/s 4(1-A)'
    ],
    [
      'Licensed TASMAC retail sales and valid personal possession within notified State permit limits are exempt'
    ],
    [
      'Magistrate interim vehicle custody (BNSS Sec. 497 / CrPC 451) vs Executive confiscation proceedings (Sec. 14(4) TN Prohibition Act — Madras HC guidelines harmonize both)'
    ],
    ['David v. Shakthivel (Madras HC, 2010 — Sec. 14(4) vehicle confiscation safeguards)'],
    'Police seize a van transporting 200 litres of illicit arrack. Under Sec. 14(4) TN Prohibition Act, the Authorised Officer must issue a written show-cause notice and hear the owner before passing a confiscation order; appeal lies to the Sessions Court within 1 month.',
    [
      'Ignoring the 2024 Amendment (TN Act 27 of 2024) enhancing Sec. 4(1-A) noxious liquor penalties',
      'Thinking vehicle confiscation u/s 14(4) can happen without show-cause notice or Sessions appeal remedy'
    ],
    [
      'TN Prohibition Act, 1937 — Core TN Civil Judge State Act',
      'Sec. 4(1-A) (2024 Amend.): Spurious liquor causing death → up to Life + ₹10L fine',
      'Sec. 14(4): Vehicle confiscation by Authorised Officer; Appeal to Sessions Court in 1 month'
    ],
    ['Examine the offences u/s 4 & 4(1-A) (post-2024 Amendment) and the vehicle confiscation procedure u/s 14(4) of the Tamil Nadu Prohibition Act, 1937.'],
    ['cma-exp-16', 'cma-exp-17'],
    ['cma-ba-18'],
    ['cma-case-11'],
    'cma-mm-16',
    'cma-pm-11',
    'tn-prohibition-act'
  ),

  makeCmaExplainer(
    'cma-exp-16',
    'statutory',
    '[Critical • Tamil Nadu State] Tamil Nadu Gaming Act, 1930 & Online Games (Skill vs Chance)',
    'Secs. 3, 5–12 TN Gaming Act, 1930 & TN Online Gambling Act, 2022',
    'Penalises keeping or gaming in a "common gaming house" (Secs. 8–9) and public-place gaming (Sec. 12), while expressly exempting "games of mere skill" (Sec. 11) — reinforced by Madras HC rulings on online rummy/poker.',
    'The Tamil Nadu Gaming Act, 1930 (alongside Chennai City Police Act Secs. 42–49A in Chennai) targets wagering/betting in common gaming houses and public places. Sec. 3 defines "common gaming house" (any premises where instruments of gaming are kept for the PROFIT OR GAIN of the owner/occupier) and "gaming" (wagering/betting, excluding lottery). Sec. 5 empowers search warrants (DSP/Inspector rank); Sec. 6 raises a statutory PRESUMPTION that premises are a common gaming house when instruments of gaming are found during a valid Sec. 5 search! Sec. 8 penalises opening/keeping a common gaming house; Sec. 9 penalises persons found gaming therein; Sec. 12 penalises gaming in a public street/place. VITAL EXEMPTION — Sec. 11: Nothing in the Act applies to **games of mere skill** (interpreted by SC in State of Andhra Pradesh v. K. Satyanarayana, 1968 & K.R. Lakshmanan v. State of Tamil Nadu, 1996 to mean games where SKILL PREDOMINATES over chance — e.g., Rummy, Horse Racing!). Modern Online Gaming: Madras HC in Junglee Games India (2021) struck down the 2021 amendment banning online skill games; subsequently, in **All India Gaming Federation v. State of Tamil Nadu (Nov 2023)**, the Madras HC UPHELD the Tamil Nadu Prohibition of Online Gambling and Regulation of Online Games Act, 2022 insofar as it bans online games of CHANCE, while striking down the Schedule ban on online Rummy and Poker as games of skill!',
    [
      'Sec. 3: "Common gaming house" requires PROFIT OR GAIN to the occupier/keeper',
      'Sec. 6: Statutory presumption of common gaming house ONLY when search complies strictly with Sec. 5 warrant',
      'Secs. 8, 9 & 12: Keeping gaming house (8), gaming inside (9), public-place gaming (12)',
      'Sec. 11 Exemption: Games of mere skill (preponderance of skill over chance — K. Satyanarayana; K.R. Lakshmanan)',
      'Modern Online Gaming (Madras HC 2023): Online games of CHANCE validly banned; online Rummy & Poker protected as games of SKILL'
    ],
    [
      'Profit/gain to the keeper is essential to prove a "common gaming house" (playing rummy in a club for nominal table fee is NOT a common gaming house — K. Satyanarayana)'
    ],
    [
      'Games where skill predominates over chance (rummy, chess, horse racing) are exempt u/s 11'
    ],
    [
      'Game of Chance (prohibited — e.g., Teen Patti / Three-card flush, dice betting) vs Game of Skill (exempt u/s 11 — e.g., 13-card Rummy, Poker, Horse Racing)',
      'Sec. 8–9 (common gaming house — requires profit motive) vs Sec. 12 (public street/place gaming)'
    ],
    ['State of A.P. v. K. Satyanarayana (1968)', 'Dr. K.R. Lakshmanan v. State of Tamil Nadu (1996)', 'All India Gaming Federation v. State of Tamil Nadu (Madras HC, 2023)'],
    'Members of a recreation club play 13-card rummy for stakes while paying a nominal room maintenance charge. Under Sec. 11 TN Gaming Act and K. Satyanarayana (1968), rummy is a game of skill — no offence unless the club takes a profit cut from the stakes.',
    [
      'Saying 13-card Rummy is an illegal game of chance (settled law since K. Satyanarayana 1968 & Madras HC 2023: Rummy is a game of SKILL!)',
      'Applying Sec. 6 presumption when police raided without a valid Sec. 5 warrant'
    ],
    [
      'Sec. 3: Profit/gain essential for common gaming house; Sec. 11: Games of skill exempt',
      'K. Satyanarayana (1968) = Rummy is skill | K.R. Lakshmanan (1996) = Horse racing is skill',
      'Madras HC (Nov 2023): Upheld TN 2022 Act for online CHANCE; struck down ban on online Rummy/Poker'
    ],
    ['Distinguish games of skill from games of chance under the Tamil Nadu Gaming Act, 1930 and Madras High Court jurisprudence on online gaming.'],
    ['cma-exp-15', 'cma-exp-17'],
    ['cma-ba-19'],
    ['cma-case-11'],
    'cma-mm-17',
    'cma-pm-11',
    'tn-gaming-act'
  ),

  makeCmaExplainer(
    'cma-exp-17',
    'concept',
    'Special Statute Comparison Centre (10 Mandatory BNS/BNSS vs Minor Acts Comparisons)',
    'Sec. 5 BNSS & All 10 Mandatory General vs Special Law Comparisons',
    'Systematically compares BNS/BNSS general criminal law against POCSO, SC/ST Act, Dowry Prohibition, IT Act, PMLA, UAPA, JJ Act, and Probation of Offenders Act across ingredients, investigation, Special Courts, bail, and punishment.',
    'Under Sec. 5 BNSS (generalia specialibus non derogant), special criminal laws prevail over general BNS/BNSS procedures wherever they prescribe special investigators, Special Courts, reverse presumptions, or strict bail bars. Ten mandatory exam comparisons: (1) BNS vs POCSO: POCSO is gender-neutral (<18), has reverse presumptions (29–30), & Sec. 42 applies GREATER punishment; (2) BNS vs Dowry Prohibition: DP Act Sec. 4 punishes mere demand (reverse burden 8A, no limitation 7(2)), while BNS 80 requires death within 7 yrs; (3) BNS vs SC/ST Act: SC/ST requires non-SC/ST accused + public view (3(1)(r)/(s)), DSP investigation, Sec. 14 direct cognizance, Sec. 14A HC appeal, & Sec. 18 anticipatory bail bar; (4) BNSS vs POCSO: POCSO adds 30-day child evidence, 1-yr trial, woman SI residence statement, & no direct defence cross-exam; (5) BNSS vs SC/ST Act: DSP rank, mandatory victim notice (15A), no Sec. 482 BNSS anticipatory bail (unless no prima facie case), appeal u/s 14A; (6) IT Act vs BNS: IT Act Sec. 78 Inspector+, Sec. 77B bailable 3-yr crimes, Sec. 81 override for electronic offences (Sharat Babu Digumarti); (7) PMLA vs Ordinary Law: ED investigation, Sec. 50 admissible statements, Sec. 24 reverse burden, Sec. 45 twin bail, predicate-offence dependency; (8) UAPA vs BNS Sec. 113: UAPA adds 30d PC, 180d default bail, Sec. 43D(5) "prima facie true" bar, & NIA Special Courts; (9) JJ Act vs BNSS: JJB/CWC forums, Sec. 12 bail as rule, Sec. 15 16–18 heinous assessment, Sec. 21 no death/life-without-release; (10) Probation Act vs BNS/BNSS: Sec. 6 mandatory <21 shield & Sec. 19 overrides BNSS Sec. 401.',
    [
      'Special Investigation Ranks: SC/ST = DSP (Rule 7) | IT Act = Inspector (Sec. 78) | ITP Act = Special Police Officer Inspector+ (Sec. 13) | PMLA = ED | UAPA = DSP/NIA',
      'Special Bail Bars: SC/ST Sec. 18/18A (no AB) | UAPA Sec. 43D(4)-(5) (no AB + prima facie true) | PMLA Sec. 45 (twin test) | JJ Act Sec. 12 (bail as rule!)',
      'Reverse Presumptions: PCA Sec. 20 | POCSO Secs. 29–30 | SC/ST Sec. 8 | DP Act Sec. 8A | PMLA Sec. 24 | TN Gaming Sec. 6',
      'Mandatory Sanction/Consent: PCA Sec. 17A/19 | Arms Act Sec. 39 (DM) | Explosive Substances Sec. 7 (DM) | UAPA Sec. 45 (Govt)'
    ],
    [
      'Where a special Act is silent on a procedural step, BNSS 2023 fills the gap u/s 4(2) & 5 BNSS'
    ],
    [
      'Constitutional Courts (HC/SC) retain Art. 21 bail power even against strict statutory bars like UAPA Sec. 43D(5) (K.A. Najeeb) and PMLA Sec. 45'
    ],
    [
      'General Law (BNSS: 15d PC, 60/90d default bail, bail is rule) vs Special Laws (UAPA: 30d PC, 180d default bail, Sec. 43D(5) bar; PMLA: Sec. 45 twin test)'
    ],
    ['Sharat Babu Digumarti v. Govt. of NCT of Delhi (2017)', 'Union of India v. K.A. Najeeb (2021)', 'Prathvi Raj Chauhan v. Union of India (2020)'],
    'An accused commits online obscene publication (Sec. 67 IT Act) and is simultaneously charged u/s 294 BNS (old IPC 292). Following Sharat Babu Digumarti, once discharged u/s 67 IT Act, he cannot be tried for the same electronic act under general penal law (Sec. 81 IT Act override).',
    [
      'Applying general BNSS bail rules to UAPA/PMLA/SC-ST/JJ Act without checking the special statute override',
      'Confusing DM sanction u/s 39 Arms Act & Sec. 7 Explosive Substances Act with State Govt sanction u/s 218 BNSS'
    ],
    [
      'Inspector+ rank: IT Act (78), ITP Act (13) | DSP+ rank: SC/ST (Rule 7), UAPA (43), PCA (17)',
      'DM Sanction/Consent: Arms Act (Sec. 39) & Explosive Substances Act (Sec. 7)',
      'Probation Excluded: PCA 1988, SC/ST Act (Sec. 19), NDPS Act (Sec. 33)'
    ],
    ['Compare the bail, investigation, and presumption frameworks across POCSO, SC/ST Act, UAPA, PMLA, and JJ Act vis-à-vis BNSS 2023.'],
    ['cma-exp-01', 'cma-exp-02', 'cma-exp-03', 'cma-exp-18'],
    ['cma-ba-20'],
    ['cma-case-08', 'cma-case-19'],
    'cma-mm-18',
    'cma-pm-12',
    'special-statute-comparisons'
  ),

  makeCmaExplainer(
    'cma-exp-18',
    'concept',
    'TN Civil Judge Syllabus Priority Mapping & Criminal Minor Acts Weakness Traps',
    'TN Civil Judge 2027 Syllabus Priority Matrix & High-Frequency Exam Traps',
    'Maps all 16 Criminal Minor Acts into Core TN Civil Judge Syllabus vs Supplementary Reference and resolves the 8 recurring candidate weaknesses (outdated law, civil/criminal confusion, wrong bail forum, missed amendments).',
    'For Tamil Nadu Civil Judge Examination 2027, smart prioritisation is critical: **CRITICAL / CORE SYLLABUS**: POCSO Act 2012, SC/ST (PoA) Act 1989, PWDVA 2005, JJ Act 2015, Dowry Prohibition Act 1961, Probation of Offenders Act 1958, PCA 1988, IT Act 2000, TN Prohibition Act 1937, TN Gaming Act 1930. **HIGH PRIORITY**: UAPA 1967, PMLA 2002, ITP Act 1956, PCMA 2006. **MEDIUM / SUPPLEMENTARY**: Arms Act 1959, Explosive Substances Act 1908. Eight recurring candidate weaknesses to eliminate: (1) Teaching struck-down IT Act Sec. 66A or repealed PCA Sec. 13(1)(d); (2) Citing overruled S.R. Batra instead of Satish Chander Ahuja on PWDVA shared household; (3) Treating PWDVA Sec. 12 as criminal instead of civil (only Sec. 31 is criminal); (4) Filing Sec. 483 BNSS instead of Sec. 14A appeal in SC/ST bail; (5) Treating "up to 10 years" as a "Heinous" offence under JJ Act (Shilpa Mittal: it is Serious!); (6) Ignoring 2018 PCA amendments (Sec. 17A, retired officer Sec. 19, bribe giver Sec. 8); (7) Ignoring Nikesh Tarachand Shah’s supersession by 2018 PMLA Amendment & Vijay Madanlal Choudhary (2022); (8) Ignoring TN Prohibition 2024 Amendment & Madras HC 2023 online rummy/poker judgment.',
    [
      'Core Critical Acts (10): PCA, POCSO, SC/ST, IT Act, DP Act, PWDVA, JJ Act, Probation Act, TN Prohibition, TN Gaming',
      'High / Medium Acts (6): UAPA, PMLA, ITP Act, PCMA, Arms Act, Explosive Substances Act',
      'Struck-Down / Superseded Watchlist: IT Act 66A (void), PCA 13(1)(d) (omitted 2018), Arms Act 27(3) mandatory death (void), S.R. Batra (overruled 2020), Nikesh Tarachand Shah (superseded 2018/2022)'
    ],
    [
      'Always verify whether a special Act has a 2018–2024 amendment before answering any punishment or procedure question'
    ],
    [
      'Check notification status of DPDP Act 2023 commencement regarding IT Act Sec. 43A omission'
    ],
    [
      'Central Special Acts (14) vs Tamil Nadu State Acts (2: TN Prohibition 1937 & TN Gaming 1930 + 2022 Online Gambling Act)'
    ],
    ['Shreya Singhal (2015)', 'Satish Chander Ahuja (2020)', 'Shilpa Mittal (2020)', 'Vijay Madanlal Choudhary (2022)', 'Neeraj Dutta (2022)'],
    'Before submitting any Minor Acts mock answer, run the 3-step check: (1) Is it still valid or amended/struck down? (2) Does the special Act override BNSS bail/investigation/limitation? (3) Is a special sanction or presumption triggered?',
    [
      'Treating all 16 Acts with equal time instead of prioritizing the 10 Core TN Civil Judge statutes first',
      'Missing the civil-vs-criminal boundary in PWDVA 2005 and the skill-vs-chance boundary in TN Gaming Act 1930'
    ],
    [
      '10 Core Critical Acts + 4 High Priority + 2 Medium Supplementary = 16 Minor Acts',
      'Always flag: IT 66A VOID | PCA 13(1)(d) OMITTED | S.R. Batra OVERRULED | Shilpa Mittal CODIFIED'
    ],
    ['Prepare a structured revision checklist of post-2015 statutory amendments and Supreme Court overrulings across Criminal Minor Acts.'],
    ['cma-exp-17', 'cma-exp-04', 'cma-exp-06'],
    ['cma-ba-20'],
    ['cma-case-11', 'cma-case-15', 'cma-case-18', 'cma-case-19'],
    'cma-mm-01',
    'cma-pm-14',
    'syllabus-priority-weakness'
  )
];
