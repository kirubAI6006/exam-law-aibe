import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import {
  HMA_URL,
  HSA_URL,
  HAMA_URL,
  HMGA_URL,
  FCA_URL,
  MWA2019_URL
} from './familyLawMindMaps';

export const FAMILY_LAW_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'fam-fc-validity',
    title: '1. Validity of Marriage Decision Flowchart (HMA / SMA / Muslim / Christian)',
    subtitle: 'Valid vs Void vs Voidable + Sec. 16 Legitimacy & Registration Rule',
    verificationStatus: 'Verified',
    sourceUrl: HMA_URL,
    steps: [
      {
        id: 'vm-1',
        shape: 'decision',
        title: 'Identify Governing Law & Essential Conditions (Monogamy, Capacity, Prohibited Degrees)',
        statutoryRef: 'Sec. 5 & 7 HMA · Sec. 4 SMA · Muslim Nikah · IDA 1869',
        description: 'Check: (1) Subsisting spouse? (2) Sound mind/valid consent? (3) Age (21M/18F — note child marriage is voidable under PCMA 2006, not void u/s 11 HMA!)? (4) Prohibited/Sapinda degrees?',
        branches: [
          { label: 'VIOLATES BIGAMY / PROHIBITED / SAPINDA', targetStepId: 'vm-void', tone: 'negative' },
          { label: 'IMPOTENCY / FRAUD / FORCE / PRE-MARITAL PREGNANCY', targetStepId: 'vm-voidable', tone: 'neutral' },
          { label: 'ALL CONDITIONS & CEREMONIES / SMA NOTICE MET', targetStepId: 'vm-valid', tone: 'positive' }
        ]
      },
      {
        id: 'vm-void',
        shape: 'outcome',
        title: 'VOID Marriage (Sec. 11 HMA / Sec. 24 SMA / Batil Nikah)',
        statutoryRef: 'Secs. 11, 16, 17 HMA · Sec. 82 BNS',
        description: 'Null ab initio; bigamy triggers prosecution (Sarla Mudgal). Under Sec. 16 HMA, children of void marriage are LEGITIMATE and inherit parents\' property (Revanasiddappa 2023 CB).'
      },
      {
        id: 'vm-voidable',
        shape: 'outcome',
        title: 'VOIDABLE Marriage (Sec. 12 HMA / Sec. 25 SMA)',
        statutoryRef: 'Secs. 12 & 16 HMA',
        description: 'Valid until annulled by court decree on petition of aggrieved spouse (within 1 yr for force/fraud/pregnancy). Children legitimate u/s 16.'
      },
      {
        id: 'vm-valid',
        shape: 'outcome',
        title: 'VALID Marriage (Non-Registration Does Not Invalidate u/s 8(5) HMA)',
        statutoryRef: 'Secs. 7 & 8 HMA · Seema v. Ashwani Kumar (2006)',
        description: 'Compulsory registration aids proof, though omission does not invalidate a properly solemnised Hindu marriage (unlike SMA where Marriage Officer certificate is mandatory).'
      }
    ]
  },
  {
    id: 'fam-fc-remedies',
    title: '2. Matrimonial Remedies Router (RCR, Judicial Separation, Nullity, Divorce)',
    subtitle: 'Family Court Mandatory Conciliation (Sec. 9 FCA) + Statutory Grounds & Bars',
    verificationStatus: 'Verified',
    sourceUrl: HMA_URL,
    steps: [
      {
        id: 'mr-1',
        shape: 'process',
        title: 'Mandatory First Step: Family Court Reconciliation Effort (Sec. 9 FCA / Sec. 23(2) HMA)',
        statutoryRef: 'Sec. 9 FCA 1984 · Sec. 23(2) HMA · K. Srinivas Rao (2013)',
        description: 'Family Court MUST first attempt settlement/mediation before contested trial; verify 1-yr bar u/s 14 HMA (exceptional hardship/depravity exception) and Sec. 23(1) bars (no taking advantage of own wrong, no collusion/condonation).',
        nextStepId: 'mr-2'
      },
      {
        id: 'mr-2',
        shape: 'decision',
        title: 'Select Primary Matrimonial Relief Sought',
        statutoryRef: 'Secs. 9, 10, 11–13B HMA · Secs. 22–28 SMA · Secs. 10, 10A IDA',
        description: 'Route based on whether spouse seeks reconciliation, temporary suspension, annulment, or permanent dissolution.',
        branches: [
          { label: 'RCR (SEC. 9) OR JUDICIAL SEPARATION (SEC. 10)', targetStepId: 'mr-rcr', tone: 'neutral' },
          { label: 'FAULT DIVORCE (SEC. 13 / SMA 27 / IDA 10 / DMMA 1939)', targetStepId: 'mr-fault', tone: 'negative' },
          { label: 'MUTUAL CONSENT (SEC. 13B / SMA 28 / IDA 10A)', targetStepId: 'mr-mc', tone: 'positive' }
        ]
      },
      {
        id: 'mr-rcr',
        shape: 'outcome',
        title: 'Decree of RCR (9) or Judicial Separation (10) — Marriage Survives',
        statutoryRef: 'Secs. 9, 10 & 13(1A) HMA',
        description: 'Non-resumption of cohabitation for 1 year after either decree creates an independent divorce ground u/s 13(1A) (subject to Sec. 23(1)(a)).'
      },
      {
        id: 'mr-fault',
        shape: 'outcome',
        title: 'Contested Divorce on Proved Statutory Ground (Cruelty, Adultery, Desertion ≥2 yrs, etc.)',
        statutoryRef: 'Sec. 13 HMA · Samar Ghosh (2007)',
        description: 'Trial courts CANNOT grant divorce solely on irretrievable breakdown — ONLY Supreme Court u/Art. 142 can (Shilpa Sailesh 2023 CB). Decide alimony (25) & custody (26) concurrently.'
      },
      {
        id: 'mr-mc',
        shape: 'outcome',
        title: 'Proceed Under Mutual Consent Flowchart (1st Motion → 6-Month Window → 2nd Motion)',
        statutoryRef: 'Sec. 13B HMA · Amardeep Singh · Sureshta Devi',
        description: 'Requires 1-year separation, free continuing consent & full settlement.'
      }
    ]
  },
  {
    id: 'fam-fc-mutual',
    title: '3. Mutual Consent Divorce Flowchart (Sec. 13B HMA / Sec. 28 SMA)',
    subtitle: 'Amardeep Singh (2017) Non-Automatic Waiver & Sureshta Devi (1991) Continuing Consent',
    verificationStatus: 'Verified',
    sourceUrl: HMA_URL,
    steps: [
      {
        id: 'mc-1',
        shape: 'process',
        title: 'Joint Petition (First Motion) — Prove ≥1 Year Separation & Mutual Agreement',
        statutoryRef: 'Sec. 13B(1) HMA / Sec. 28(1) SMA',
        description: 'Both spouses jointly affirm they have lived separately for ≥1 year, cannot live together, and mutually agree to dissolve marriage (free of force/fraud/collusion).',
        nextStepId: 'mc-2'
      },
      {
        id: 'mc-2',
        shape: 'decision',
        title: '6–18 Month Statutory Cooling-Off Period: Wait or Apply for Waiver?',
        statutoryRef: 'Sec. 13B(2) HMA · Amardeep Singh v. Harveen Kaur (2017)',
        description: 'Waiver is NEVER automatic! Court may waive 6-month period ONLY if (1) 18+ months separation elapsed, (2) all mediation failed, (3) alimony/custody/property fully settled, and (4) waiting prolongs agony.',
        timeLimit: '6 to 18 months (directory per Amardeep Singh)',
        branches: [
          { label: 'CONSENT CONTINUES AT 2ND MOTION', targetStepId: 'mc-decree', tone: 'positive' },
          { label: 'EITHER SPOUSE WITHDRAWS CONSENT', targetStepId: 'mc-dismiss', tone: 'negative' }
        ]
      },
      {
        id: 'mc-decree',
        shape: 'outcome',
        title: 'Decree of Divorce by Mutual Consent (No Appeal u/s 19(2) FCA)',
        statutoryRef: 'Sec. 13B(2) HMA · Sec. 19(2) FCA',
        description: 'Marriage dissolved; consent decree is non-appealable u/s 19(2) FCA (challengeable only for fraud).'
      },
      {
        id: 'mc-dismiss',
        shape: 'terminator',
        title: 'Petition Dismissed (Sureshta Devi 1991 — Continuing Consent Mandatory)',
        statutoryRef: 'Sec. 13B(2) HMA · Sureshta Devi (1991)',
        description: 'Unilateral withdrawal of consent by either spouse before Second Motion ends the 13B petition.'
      }
    ]
  },
  {
    id: 'fam-fc-custody',
    title: '4. Child Custody & Guardianship Decision Tree',
    subtitle: 'HMGA Secs. 6, 8, 13 · GWA Secs. 17, 25 · Paramount Welfare Principle',
    verificationStatus: 'Verified',
    sourceUrl: HMGA_URL,
    steps: [
      {
        id: 'cu-1',
        shape: 'decision',
        title: 'Age & Guardianship Threshold: Is Child Under 5 Years Old?',
        statutoryRef: 'Sec. 6(a) Proviso HMGA · Githa Hariharan · Roxann Sharma',
        description: 'Mother is co-equal natural guardian "in absence of" father (Githa Hariharan). Custody of child <5 yrs ordinarily remains with mother (Roxann Sharma) unless proved unfit.',
        branches: [
          { label: 'UNDER 5 YEARS → PRESUMPTIVE MOTHER CUSTODY', targetStepId: 'cu-2', tone: 'positive' },
          { label: '5–18 YEARS → FULL WELFARE & PREFERENCE INQUIRY', targetStepId: 'cu-2', tone: 'neutral' }
        ]
      },
      {
        id: 'cu-2',
        shape: 'process',
        title: 'Parens Patriae Welfare Assessment & Child Interview (Sec. 13 HMGA / Sec. 17 GWA)',
        statutoryRef: 'Sec. 13 HMGA · Sec. 17 GWA · Gaurav Nagpal · Nil Ratan Kundu',
        description: 'Evaluate emotional stability, education, safety, character of competing claimants & child\'s intelligent preference (never money alone!).',
        nextStepId: 'cu-3'
      },
      {
        id: 'cu-3',
        shape: 'outcome',
        title: 'Custody Order + Structured Visitation / Contact Rights (Yashita Sahu 2020)',
        statutoryRef: 'Sec. 26 HMA · Sec. 25 GWA · Yashita Sahu (2020)',
        description: 'Grant primary custody to welfare-optimal parent/guardian AND ensure meaningful visitation/video-contact for non-custodial parent; custody orders are ALWAYS modifiable on changed circumstances.'
      }
    ]
  },
  {
    id: 'fam-fc-maintenance',
    title: '5. Multi-Statute Maintenance Determination (Rajnesh v. Neha Protocol)',
    subtitle: 'HMA 24–25 · HAMA 18–22 · BNSS 144 (CrPC 125) · PWDVA 20 · MWA 1986',
    verificationStatus: 'Verified',
    sourceUrl: FCA_URL,
    steps: [
      {
        id: 'mt-1',
        shape: 'process',
        title: 'Mandatory Disclosure Affidavit of Assets & Liabilities (Both Spouses)',
        statutoryRef: 'Rajnesh v. Neha (2021) · Sec. 144 BNSS / HMA 24–25 / PWDVA 20',
        description: 'Verify qualifying relationship (wife, child, aged parents; note Badshah v. Urmila purposive protection for duped second wife & Shabana Bano for divorced Muslim woman) and check prior maintenance orders.',
        nextStepId: 'mt-2'
      },
      {
        id: 'mt-2',
        shape: 'decision',
        title: 'Are Overlapping Maintenance Orders Already in Force Under Another Statute?',
        statutoryRef: 'Rajnesh v. Neha (2021) Set-Off Rule',
        description: 'Claimant may seek relief under multiple laws, but MUST disclose earlier awards to prevent double recovery.',
        branches: [
          { label: 'YES — APPLY ADJUSTMENT / SET-OFF', targetStepId: 'mt-order', tone: 'neutral' },
          { label: 'NO — FIX FRESH QUANTUM', targetStepId: 'mt-order', tone: 'positive' }
        ]
      },
      {
        id: 'mt-order',
        shape: 'outcome',
        title: 'Award From DATE OF APPLICATION + Enforce (BNSS 147 / CPC O.XXI / Strike Off Defence)',
        statutoryRef: 'Rajnesh v. Neha · Bhuwan Mohan Singh (2015)',
        description: 'Quantum reflects dignified status (not mere animal existence), income, reasonable needs & dependants; payable from date of filing application.'
      }
    ]
  },
  {
    id: 'fam-fc-hsa',
    title: '6. Hindu Succession Decision Flowchart (Coparcenary vs Male vs Female Intestate)',
    subtitle: 'Secs. 6, 8–10, 14–16, 25–30 HSA · Vineeta Sharma v. Rakesh Sharma (2020 CB)',
    verificationStatus: 'Verified',
    sourceUrl: HSA_URL,
    steps: [
      {
        id: 'hs-1',
        shape: 'decision',
        title: 'Step 1: Valid Will (Sec. 30)? If Intestate, Coparcenary, Male or Female Property?',
        statutoryRef: 'Secs. 6, 8, 14, 15, 30 HSA 1956',
        description: 'Check disqualifications first: Murderer (Sec. 25) & Convert\'s descendants (Sec. 26); disease/defect is NOT a bar (Sec. 28).',
        branches: [
          { label: 'MITAKSHARA COPARCENARY (SEC. 6)', targetStepId: 'hs-cop', tone: 'positive' },
          { label: 'MALE SEPARATE PROPERTY (SECS. 8–10)', targetStepId: 'hs-male', tone: 'neutral' },
          { label: 'FEMALE PROPERTY (SECS. 14–16)', targetStepId: 'hs-female', tone: 'neutral' }
        ]
      },
      {
        id: 'hs-cop',
        shape: 'outcome',
        title: 'Notional Partition u/s 6(3): Daughter Takes Equal Birth Share (Vineeta Sharma 2020)',
        statutoryRef: 'Sec. 6 HSA (Amended 2005)',
        description: 'Alive/predeceased father date irrelevant; divide coparcenary equally among sons & daughters, then devolve deceased\'s notional share by Sec. 8 intestate or Sec. 30 will.'
      },
      {
        id: 'hs-male',
        shape: 'outcome',
        title: 'Class I (Simultaneous) → Class II → Agnates → Cognates → Escheat (Sec. 29)',
        statutoryRef: 'Secs. 8–10 & Schedule HSA',
        description: 'Widow(s) take 1 share collectively; each son, daughter & mother takes 1 share; predeceased son/daughter branch takes 1 share per stirpes.'
      },
      {
        id: 'hs-female',
        shape: 'outcome',
        title: 'Sec. 15(1) General Order vs Sec. 15(2) Source-Reversion Trap (Childless Female)',
        statutoryRef: 'Secs. 14, 15 & 16 HSA',
        description: 'If children/grandchildren exist → Sons, daughters & husband share equally. If CHILDLESS → Property inherited from parents reverts to father\'s heirs (15(2)(a)); property inherited from husband/in-laws reverts to husband\'s heirs (15(2)(b))!'
      }
    ]
  },
  {
    id: 'fam-fc-muslim-inh',
    title: '7. Muslim Inheritance Decision Tree (Sunni vs Shia Principles)',
    subtitle: 'Estate Opens Only on Death · Debts & 1/3rd Wasiyat First · School-Specific Distribution',
    localRuleNote: 'Exact fractional shares depend on the complete set of surviving heirs and applicable school (Hanafi Sunni vs Ithna Ashari Shia). Never apply simplified percentages without verifying all surviving heirs.',
    verificationStatus: 'Verified',
    sourceUrl: MWA2019_URL,
    steps: [
      {
        id: 'mi-1',
        shape: 'process',
        title: 'Pre-Distribution Deductions: Funeral Expenses → Debts (incl. Unpaid Mahr) → Valid Wasiyat (Max 1/3rd)',
        statutoryRef: 'Muslim Personal Law (Shariat Application Act, 1937)',
        description: 'No birthright or joint coparcenary; will exceeding 1/3rd or to an heir (Sunni) is invalid unless other heirs consent after testator\'s death.',
        nextStepId: 'mi-2'
      },
      {
        id: 'mi-2',
        shape: 'decision',
        title: 'Identify Deceased\'s School: Sunni (Hanafi) or Shia (Ithna Ashari)?',
        statutoryRef: 'Sunni vs Shia Inheritance Classification',
        description: 'Check disqualifications (homicide, apostasy/difference of religion unless saved by Caste Disabilities Removal Act 1850).',
        branches: [
          { label: 'SUNNI (HANAFI)', targetStepId: 'mi-sunni', tone: 'positive' },
          { label: 'SHIA (ITHNA ASHARI)', targetStepId: 'mi-shia', tone: 'neutral' }
        ]
      },
      {
        id: 'mi-sunni',
        shape: 'outcome',
        title: 'Sunni Order: 12 Quranic Sharers → Residuaries (Asaba) → Distant Kindred',
        statutoryRef: 'Hanafi Law of Inheritance',
        description: 'Sharers take fixed fractions first; residue goes to Residuaries; if shares exceed unity apply Doctrine of Aul (proportionate abatement); if residue remains with no residuary apply Doctrine of Radd (return).'
      },
      {
        id: 'mi-shia',
        shape: 'outcome',
        title: 'Shia Order: Class I (Parents & Lineal Descendants) → Class II → Class III',
        statutoryRef: 'Ithna Ashari Law of Inheritance',
        description: 'No distinction between agnates and cognates; nearer class completely excludes remoter class; representation applies per stirpes among descendants.'
      }
    ]
  }
];

export const FAMILY_LAW_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'fam-dt-1',
    title: 'Judge Scenario 1: Hindu Husband Converts to Islam & Contracts Second Marriage Without Divorce',
    materialFacts:
      'A Hindu man married under HMA 1955 converts to Islam without obtaining a divorce decree and immediately marries a second woman by Nikah. First wife seeks declaration of nullity & bigamy prosecution.',
    legalIssue: 'Does conversion to Islam dissolve the first Hindu marriage or validate the second marriage?',
    applicableProvision: 'Secs. 11, 13(1)(ii) & 17 HMA 1955 · Sec. 82 BNS (494 IPC) · Art. 25',
    statutorySourceUrl: HMA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'A marriage solemnised under HMA 1955 can be dissolved ONLY on statutory grounds u/s 13 HMA',
      'Conversion is a divorce ground for the NON-CONVERTING spouse u/s 13(1)(ii), NOT automatic dissolution',
      'Second marriage during subsistence of first Hindu marriage is VOID and constitutes Bigamy u/s 17 HMA r/w Sec. 82 BNS'
    ],
    burdenOfProof: 'First wife/prosecution proves valid subsisting first Hindu marriage & solemnisation of second marriage.',
    evidenceRequired: ['Proof of first Hindu marriage ceremonies', 'Proof of second marriage during subsistence of first'],
    availableDefences: ['Art. 25 freedom of religion plea — REJECTED in Lily Thomas (2000)'],
    exceptions: ['None — apostasy never dissolves a Hindu marriage automatically'],
    judicialInterpretation:
      'Sarla Mudgal (1995) & Lily Thomas (2000): Second marriage is void and punishable as bigamy without violating Art. 25.',
    possibleFindings: [
      { condition: 'First Hindu marriage subsisting & second marriage proved', finding: 'Second marriage VOID; Bigamy committed', consequenceAndRemedy: 'Declare second marriage void (Family Court) & proceed with Bigamy charge u/s 82 BNS (Magistrate).' }
    ]
  },
  {
    id: 'fam-dt-2',
    title: 'Judge Scenario 2: Daughter Claims Coparcenary Share Where Father Died in 1998',
    materialFacts:
      'Hindu father died intestate in 1998 leaving ancestral Mitakshara coparcenary land, one son and one daughter. No registered partition deed or final decree occurred before 20 Dec 2004. In 2025, daughter files partition suit claiming equal coparcenary share; brother cites Prakash v. Phulavati.',
    legalIssue: 'Is the daughter entitled to an equal coparcenary share u/s 6 HSA even though her father died in 1998?',
    applicableProvision: 'Sec. 6 Hindu Succession Act, 1956 (as substituted by 2005 Amendment)',
    statutorySourceUrl: HSA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Daughter becomes a coparcener BY BIRTH on par with a son (Sec. 6(1))',
      'Father need NOT be alive on 9 September 2005 (Vineeta Sharma 2020 CB overruled Prakash v. Phulavati!)',
      'Only registered partition deeds or final court decrees executed BEFORE 20 December 2004 are saved (Sec. 6(1) Proviso & 6(5))'
    ],
    burdenOfProof: 'Brother pleading prior oral partition bears heavy burden to prove it via contemporaneous public documents (rarely accepted post-Vineeta Sharma).',
    evidenceRequired: ['Genealogy & proof of ancestral coparcenary character', 'Absence of pre-20.12.2004 registered partition/decree'],
    availableDefences: ['Genuine registered partition deed or final decree passed before 20 Dec 2004'],
    exceptions: ['Oral partition pleaded without unimpeachable public documentary proof is rejected u/s 6(5)'],
    judicialInterpretation:
      'Vineeta Sharma v. Rakesh Sharma (2020 3-Judge CB) settled the law conclusively and overruled Prakash v. Phulavati.',
    possibleFindings: [
      { condition: 'No pre-20.12.2004 registered partition or decree', finding: 'Daughter holds equal coparcenary birthright u/s 6', consequenceAndRemedy: 'Pass preliminary partition decree granting daughter equal coparcenary share + share in father\'s notional share.' },
      { condition: 'Valid registered partition deed executed in 2002', finding: 'Saved under Sec. 6(1) Proviso', consequenceAndRemedy: 'Cannot reopen completed pre-20.12.2004 registered partition; restrict claim to father\'s separate share u/s 8.' }
    ]
  },
  {
    id: 'fam-dt-3',
    title: 'Judge Scenario 3: Mutual Consent Divorce — 6-Month Waiver vs Withdrawal of Consent',
    materialFacts:
      'Spouses separated for 2 years file Sec. 13B HMA joint petition and immediately ask Family Court to waive the 6-month cooling-off period. One month later, before Second Motion, wife files memo withdrawing her consent.',
    legalIssue: 'Can the Family Court waive the 6-month period automatically, and can it pass a divorce decree after wife withdraws consent?',
    applicableProvision: 'Sec. 13B(1) & 13B(2) HMA 1955',
    statutorySourceUrl: HMA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Waiver of 6-month cooling-off period u/s 13B(2) is discretionary, NEVER automatic — requires satisfying all 4 Amardeep Singh criteria',
      'Continuing mutual consent until Second Motion decree is mandatory (Sureshta Devi 1991)',
      'Family Court CANNOT invoke Art. 142 irretrievable breakdown (SC exclusive per Shilpa Sailesh 2023 CB)'
    ],
    burdenOfProof: 'Both parties must affirmatively maintain free consent at Second Motion.',
    evidenceRequired: ['First Motion statements', 'Settlement terms on alimony/custody', 'Second Motion verification'],
    availableDefences: ['Unilateral withdrawal of consent terminates 13B jurisdiction'],
    exceptions: ['Only Supreme Court u/Art. 142 may dissolve marriage if breakdown is irretrievable despite withdrawal'],
    judicialInterpretation:
      'Amardeep Singh (2017) + Sureshta Devi (1991) + Shilpa Sailesh (2023 CB) define exact Family Court limits.',
    possibleFindings: [
      { condition: 'Wife withdraws consent before Second Motion decree', finding: 'Mutual consent no longer subsists (Sureshta Devi)', consequenceAndRemedy: 'Dismiss Sec. 13B petition; party may pursue contested Sec. 13 divorce if fault ground exists.' },
      { condition: 'Both consent + 18m+ separation + full settlement + mediation failed', finding: 'Amardeep Singh waiver criteria met', consequenceAndRemedy: 'Pass reasoned order waiving 6-month period and grant Sec. 13B decree.' }
    ]
  },
  {
    id: 'fam-dt-4',
    title: 'Judge Scenario 4: Divorced Muslim Woman Claims Maintenance Beyond Iddat u/s 144 BNSS',
    materialFacts:
      'Divorced Muslim woman files Sec. 144 BNSS (old Sec. 125 CrPC) petition before Family Court seeking monthly maintenance after expiry of iddat. Husband objects that MWA 1986 bars Sec. 144 BNSS and limits liability to 3 months iddat.',
    legalIssue: 'Is the Family Court competent to award maintenance u/s 144 BNSS to a divorced Muslim woman beyond iddat?',
    applicableProvision: 'Sec. 144 BNSS 2023 (125 CrPC) · Sec. 3 MWA 1986 · Sec. 7(2) FCA 1984',
    statutorySourceUrl: FCA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 144 BNSS (125 CrPC) is a secular remedy available to divorced Muslim women until remarriage (Shah Bano 1985; Shabana Bano 2009; Mohd. Abdul Samad 2024)',
      'Even under MWA 1986 Sec. 3, "reasonable and fair provision" covers lifetime maintenance till remarriage (Danial Latifi 2001 CB)',
      'Apply Rajnesh v. Neha disclosure affidavits & set-off if any lump-sum MWA 1986 order was already paid'
    ],
    burdenOfProof: 'Claimant proves inability to maintain herself & husband\'s sufficient means via Rajnesh v. Neha affidavit.',
    evidenceRequired: ['Disclosure affidavits of both parties', 'Proof of divorce & non-remarriage', 'Details of any MWA 1986 lump-sum already paid'],
    availableDefences: ['Substantial lump-sum fair provision already paid u/s 3 MWA 1986 (subject to adequacy/set-off check)', 'Remarriage of divorced wife'],
    exceptions: ['Wife living in adultery or refusing cohabitation without cause applies only to subsisting marriage, not divorced wife'],
    judicialInterpretation:
      'Shah Bano (1985) → Danial Latifi (2001 CB) → Shabana Bano (2009) → Mohd. Abdul Samad (2024) form an unbroken secular protection line.',
    possibleFindings: [
      { condition: 'Divorced Muslim woman unable to maintain herself & not remarried', finding: 'Sec. 144 BNSS petition fully maintainable', consequenceAndRemedy: 'Award monthly maintenance from date of application (Rajnesh v. Neha) after adjusting any prior MWA 1986 payment.' }
    ]
  },
  {
    id: 'fam-dt-5',
    title: 'Judge Scenario 5: Validity of Hindu Adoption Challenged in Partition Suit',
    materialFacts:
      'In a partition suit, Plaintiff claims share as adopted son of deceased Hindu male. Defendant shows (a) deceased\'s living wife did not consent to adoption, (b) child was 16 years old with no custom proved, and (c) only a registered deed exists without proof of physical giving-and-taking ceremony.',
    legalIssue: 'Does the registered adoption deed cure missing spousal consent, age >15 and lack of giving-and-taking ceremony?',
    applicableProvision: 'Secs. 6, 7, 10, 11(vi) & 16 HAMA 1956',
    statutorySourceUrl: HAMA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 7 Proviso: Living wife\'s consent is MANDATORY for Hindu male to adopt (unless she renounced world, ceased to be Hindu, or declared unsound mind)',
      'Sec. 10(iv): Child must be <15 years UNLESS custom permitting adoption >15 is pleaded & strictly proved',
      'Sec. 11(vi): Actual physical giving and taking ceremony is MANDATORY (Datta Homam optional)',
      'Sec. 16 presumption for registered deed is REBUTTABLE!'
    ],
    burdenOfProof: 'Heavy burden on person asserting adoption (M. Gurudas v. Rasaranjan 2006); Sec. 16 presumption stands rebutted once statutory violations are proved.',
    evidenceRequired: ['Proof of wife\'s consent', 'Proof of child\'s age / custom', 'Witnesses to actual giving-and-taking ceremony'],
    availableDefences: ['Rebuttal of Sec. 16 registered-deed presumption by proving absence of wife\'s consent or giving-and-taking'],
    exceptions: ['If custom permitting >15 yr adoption is strictly proved AND wife consented AND ceremony occurred, adoption is valid'],
    judicialInterpretation:
      'M. Gurudas v. Rasaranjan (2006): Mandatory conditions u/s 6–11 HAMA are strict; non-compliance renders adoption VOID u/s 5 HAMA.',
    possibleFindings: [
      { condition: 'Living wife did not consent OR no giving-and-taking ceremony occurred', finding: 'Sec. 16 presumption rebutted; Adoption VOID u/s 5 HAMA', consequenceAndRemedy: 'Dismiss Plaintiff\'s partition claim as adopted son.' }
    ]
  }
];

export const FAMILY_LAW_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-fam-const',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-e-muslim',
    fromLabel: 'Personal Law Reform, Privacy & Art. 142 Divorce (Shayara Bano, Puttaswamy, Shilpa Sailesh)',
    relation: 'constitutional_basis',
    toSubjectId: 'constitution',
    toNodeId: 'const-f-fr',
    toLabel: 'Constitution Arts. 14, 15, 21, 25, 44 & 142',
    legalExplanation:
      'Arts. 14 & 21 invalidated Talaq-e-Biddat (Shayara Bano), read down HMGA Sec. 6(a) (Githa Hariharan), and protected marital autonomy (Puttaswamy); Art. 142 empowers ONLY SC to grant irretrievable-breakdown divorce.',
    sourceReference: 'Arts. 14, 15, 21, 25, 44, 142 Constitution'
  },
  {
    id: 'edge-fam-crpc',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-j-maintenance',
    fromLabel: 'Secular Maintenance & Enforcement (HMA 24–25 / MWA 1986 / Rajnesh v. Neha)',
    relation: 'procedure_under',
    toSubjectId: 'crpc-bnss',
    toNodeId: 'proc-m-maintenance',
    toLabel: 'BNSS Secs. 144–147 (Old CrPC Secs. 125–128) Maintenance',
    legalExplanation:
      'Sec. 144 BNSS operates concurrently with personal-law maintenance across all religions (Shah Bano; Shabana Bano), tried by Family Courts u/s 7(2) FCA.',
    sourceReference: 'Secs. 144–147 BNSS · Sec. 7(2) FCA 1984'
  },
  {
    id: 'edge-fam-penal',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-a-hma',
    fromLabel: 'Bigamy (Sec. 17 HMA), Conversion Marriage & Matrimonial Cruelty',
    relation: 'cross_reference',
    toSubjectId: 'ipc-bns',
    toNodeId: 'penal-g-women',
    toLabel: 'BNS Secs. 80 (Dowry Death), 82 (Bigamy) & 85–86 (Cruelty)',
    legalExplanation:
      'Void second marriage u/s 11 & 17 HMA triggers criminal bigamy u/s 82 BNS (494 IPC — Sarla Mudgal); matrimonial cruelty overlaps with BNS Sec. 85.',
    sourceReference: 'Sec. 17 HMA · Secs. 80, 82, 85 BNS'
  },
  {
    id: 'edge-fam-evidence',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-c-hama',
    fromLabel: 'Proof of Marriage, Adoption, Legitimacy & Matrimonial Electronic Chats',
    relation: 'evidence_for',
    toSubjectId: 'evidence-bsa',
    toNodeId: 'ev-j-presumptions',
    toLabel: 'BSA Sec. 116 (Conclusive Legitimacy), Sec. 63 (Electronic Proof) & Sec. 14 FCA',
    legalExplanation:
      'Sec. 116 BSA (112 IEA) creates conclusive proof of legitimacy of child born during valid marriage; Sec. 14 FCA relaxes strict BSA rules in Family Courts to discover truth.',
    sourceReference: 'Secs. 63 & 116 BSA 2023 · Sec. 14 FCA 1984'
  },
  {
    id: 'edge-fam-cpc',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-i-fca',
    fromLabel: 'Family Court Exclusive Jurisdiction, Execution & HC Appeal (Secs. 7, 10, 18, 19 FCA)',
    relation: 'procedure_under',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-root',
    toLabel: 'CPC Procedure, O.XXI Execution & Sec. 9 Jurisdiction',
    legalExplanation:
      'Under Sec. 10 FCA, CPC applies to civil Family Court suits subject to FCA; Sec. 8 FCA excludes ordinary Civil Courts u/s 9 CPC where a Family Court is established.',
    sourceReference: 'Secs. 7, 8, 10, 18 & 19 FCA 1984 · Sec. 9 & O.XXI CPC'
  },
  {
    id: 'edge-fam-minor',
    fromSubjectId: 'family-law',
    fromNodeId: 'fam-j-maintenance',
    fromLabel: 'PWDVA Residence/Monetary Orders & Secular JJ Act Adoption',
    relation: 'governed_also_by',
    toSubjectId: 'criminal-minor',
    toNodeId: 'minor-c-pwdva',
    toLabel: 'PWDVA 2005 (Secs. 17–22) & JJ Act 2015 Secular Adoption (Shabnam Hashmi)',
    legalExplanation:
      'PWDVA civil residence & monetary reliefs run alongside HMA/HAMA/BNSS 144 (Rajnesh v. Neha set-off); JJ Act enables secular adoption across all religions (Shabnam Hashmi).',
    sourceReference: 'Secs. 17–22 & 36 PWDVA · JJ Act 2015 · Shabnam Hashmi (2014)'
  }
];
