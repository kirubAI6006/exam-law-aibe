import type {
  VisualFlowchart,
  JudicialDecisionTree,
  LegalConnectivityEdge
} from '../../types/visualLearning';
import { TNRRRLT_URL, TPA_URL } from './tnTenancyMindMaps';

export const TN_TENANCY_FLOWCHARTS: VisualFlowchart[] = [
  {
    id: 'tnt-fc-applicable',
    title: '1. Identify the Applicable Tenancy Law & Forum in Tamil Nadu',
    subtitle: 'TNRRRLT Act 2017 (w.e.f. 22.02.2019) vs Saved 1960 Act (Sec. 47(2)) vs General TPA 1882',
    verificationStatus: 'Verified',
    sourceUrl: TNRRRLT_URL,
    steps: [
      {
        id: 'ap-1',
        shape: 'decision',
        title: 'Is Premises in Tamil Nadu Urban Area & NOT Exempt u/s 3?',
        statutoryRef: 'Secs. 1, 2(f) & 3 TNRRRLT Act, 2017',
        description: 'Check Sec. 3 exemptions: Central/State Govt, Local Authority, Govt Companies, Public Religious/Charitable Trusts, Wakf, Factories Act premises, hotels/inns.',
        branches: [
          { label: 'YES — COVERED PREMISES', targetStepId: 'ap-2', tone: 'positive' },
          { label: 'NO — EXEMPT / RURAL / INDUSTRIAL', targetStepId: 'ap-tpa', tone: 'neutral' }
        ]
      },
      {
        id: 'ap-2',
        shape: 'decision',
        title: 'Was an Eviction/Fair-Rent Case ALREADY Pending Before 22 Feb 2019?',
        statutoryRef: 'Sec. 47(2) Repeal & Savings, TNRRRLT Act 2017',
        description: 'Sec. 47 repealed the 1960 Act, saving ONLY proceedings pending immediately before 22.02.2019.',
        branches: [
          { label: 'YES — PENDING PRE-22.02.2019', targetStepId: 'ap-1960', tone: 'neutral' },
          { label: 'NO — FRESH DISPUTE POST-22.02.2019', targetStepId: 'ap-2017', tone: 'positive' }
        ]
      },
      {
        id: 'ap-2017',
        shape: 'outcome',
        title: 'TNRRRLT Act, 2017 & Rules, 2019 Apply (Check Sec. 4A Registration)',
        statutoryRef: 'Secs. 4, 4A, 21, 30–40 TNRRRLT Act · S. Muruganandam (2022 Mad HC)',
        description: 'Pre-2019 tenancy without written agreement → Rent Court u/s 21(2)(a). Registered tenancy → Rent Authority / Rent Court. Post-2019 purely oral/unregistered tenancy → Civil Court under TPA (per Madras HC Sec. 4A bar).'
      },
      {
        id: 'ap-1960',
        shape: 'outcome',
        title: 'Historical 1960 Act Applies ONLY Under Sec. 47(2) Savings',
        statutoryRef: 'Sec. 47(2) TNRRRLT Act · Repealed 1960 Act',
        description: 'Continues before Rent Controller / Appellate Authority under 1960 Act unless landlord elects to withdraw within permitted window and file fresh under 2017 Act.'
      },
      {
        id: 'ap-tpa',
        shape: 'outcome',
        title: 'General Law Applies: Transfer of Property Act, 1882 + Contract Act + Civil Court',
        statutoryRef: 'Secs. 105–116 TPA 1882 · Sec. 9 CPC',
        description: 'Sec. 40 TNRRRLT bar does not apply to Sec. 3 exempt premises; regular Civil Court tries eviction after Sec. 106 TPA notice (Nopany Investments).'
      }
    ]
  },
  {
    id: 'tnt-fc-valid',
    title: '2. Valid Tenancy vs Licence vs Caretaker Check',
    subtitle: 'Distinguishing Ownership, Possession, Lease (TPA 105 / TNRRRLT) & Licence (Easements 52)',
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL,
    steps: [
      {
        id: 'vl-1',
        shape: 'decision',
        title: 'Does Occupant Hold Exclusive Possession + Transfer of Interest for Rent?',
        statutoryRef: 'Sec. 105 TPA · Sec. 52 Easements Act · Associated Hotels (1959)',
        description: 'Look at real substance & intention, NOT deed title (Delta International). Caretaker/relative/watchman has NO tenancy (Maria Margarida).',
        branches: [
          { label: 'YES — TENANCY / LEASE', targetStepId: 'vl-2', tone: 'positive' },
          { label: 'NO — LICENCE OR PERMISSIVE OCCUPANT', targetStepId: 'vl-lic', tone: 'neutral' }
        ]
      },
      {
        id: 'vl-2',
        shape: 'decision',
        title: 'Is There a Written Agreement Registered with Rent Authority (Sec. 4)?',
        statutoryRef: 'Secs. 4 & 4A TNRRRLT Act · Rules 3–4 (2019 Rules)',
        description: 'Written agreement mandatory post-22.02.2019; submit Form I within 90 days for T.R. Number.',
        branches: [
          { label: 'YES — REGISTERED (T.R. NUMBER)', targetStepId: 'vl-reg', tone: 'positive' },
          { label: 'NO — UNREGISTERED / ORAL', targetStepId: 'vl-unreg', tone: 'negative' }
        ]
      },
      {
        id: 'vl-reg',
        shape: 'outcome',
        title: 'Full Protection & Remedies Under TNRRRLT Act Before Rent Authority / Rent Court',
        statutoryRef: 'Secs. 4, 20, 21, 30–38 TNRRRLT Act',
        description: 'Both landlord and tenant can invoke all statutory remedies under the 2017 Act.'
      },
      {
        id: 'vl-unreg',
        shape: 'outcome',
        title: 'Sec. 4A Bar Triggered (Apply S. Muruganandam 2022 Classification)',
        statutoryRef: 'Secs. 4A & 21(2)(a) TNRRRLT Act · S. Muruganandam (2022 Mad HC)',
        description: 'Pre-2019 tenancy without written agreement → Eviction lies u/s 21(2)(a) in Rent Court. Post-2019 purely oral/unregistered tenancy → Rent Court barred u/s 4A; file Civil Suit under TPA.'
      },
      {
        id: 'vl-lic',
        shape: 'outcome',
        title: 'Not a Tenancy — Civil Court Jurisdiction (Mandatory Injunction / Recovery)',
        statutoryRef: 'Sec. 52 Easements Act · Maria Margarida (2012)',
        description: 'Rent Court lacks jurisdiction over licences or gratuitous caretakers; owner sues in Civil Court.'
      }
    ]
  },
  {
    id: 'tnt-fc-eviction',
    title: '3. Recovery of Possession / Eviction Lifecycle (Rent Court → Tribunal → Execution)',
    subtitle: 'Secs. 21, 23, 36, 38 & 39 TNRRRLT Act, 2017',
    verificationStatus: 'Verified',
    sourceUrl: TNRRRLT_URL,
    steps: [
      {
        id: 'ev-1',
        shape: 'process',
        title: 'Establish Statutory Ground u/s 21(2)(a)–(h) & File Before Rent Court',
        statutoryRef: 'Sec. 21(2)(a)–(h) & Sec. 32 TNRRRLT Act',
        description: 'Grounds: (a) No written agreement, (b) 2 consecutive months arrears, (c) subletting, (d) misuse after notice, (e) repair/demolition, (f) Govt work, (g) bona fide own need, (h) tenant vacate notice.',
        nextStepId: 'ev-2'
      },
      {
        id: 'ev-2',
        shape: 'process',
        title: 'Summary Inquiry u/s 36 (Affidavits + Leave for Cross-Exam)',
        statutoryRef: 'Sec. 36 TNRRRLT Act · J. Thennarasu (2022 Mad HC)',
        description: 'Notice to tenant → Counter affidavit → Summary disposal (target 90 days for a–d/g; 30 days for e–f; max 3 adjournments). Cross-exam ONLY with court leave on disputed facts.',
        timeLimit: '30 or 90 days disposal target (Sec. 36(6))',
        nextStepId: 'ev-3'
      },
      {
        id: 'ev-3',
        shape: 'decision',
        title: 'Appeal to Rent Tribunal (District Judge) Within 30 Days?',
        statutoryRef: 'Sec. 38 TNRRRLT Act',
        description: 'Aggrieved party may appeal to Rent Tribunal within 30 days; Tribunal disposes within 120 days. Order of Rent Tribunal is FINAL (no statutory 2nd appeal; only Art. 227 HC).',
        timeLimit: '30 days to appeal · 120 days disposal',
        branches: [
          { label: 'ORDER UPHELD / NO APPEAL → EXECUTION', targetStepId: 'ev-exec', tone: 'positive' },
          { label: 'ART. 227 SUPERVISORY REVISION IN MADRAS HC', targetStepId: 'ev-hc', tone: 'neutral' }
        ]
      },
      {
        id: 'ev-exec',
        shape: 'outcome',
        title: 'Execution u/s 39 Within 30 Days + Overstay Compensation (Sec. 23: 2×/4× Rent)',
        statutoryRef: 'Secs. 23 & 39 TNRRRLT Act',
        description: 'Rent Court executes eviction via delivery warrant, police aid, or attachment within 30 days; overstaying tenant pays 2× monthly rent (first 2 months) and 4× rent thereafter.'
      },
      {
        id: 'ev-hc',
        shape: 'outcome',
        title: 'Madras High Court Art. 227 Supervisory Check (Narrow Scope)',
        statutoryRef: 'Art. 227 Constitution · Sec. 38(5) TNRRRLT Act',
        description: 'Limited strictly to jurisdictional error, perversity, or breach of natural justice — NOT a routine second appeal.'
      }
    ]
  },
  {
    id: 'tnt-fc-arrears',
    title: '4. Rent Arrears & Statutory Rent Deposit Procedure',
    subtitle: 'Secs. 8, 13, 14 & 21(2)(b) TNRRRLT Act (Objective 2-Month Default vs Old "Wilful Default")',
    verificationStatus: 'Verified',
    sourceUrl: TNRRRLT_URL,
    steps: [
      {
        id: 'ra-1',
        shape: 'decision',
        title: 'Did Tenant Fail to Pay Agreed Rent for 2 Consecutive Months?',
        statutoryRef: 'Secs. 8, 13 & 21(2)(b) TNRRRLT Act',
        description: 'Under 2017 Act, landlord need NOT prove "wilful" default (unlike repealed 1960 Act). Check receipts/bank transfers u/s 13.',
        branches: [
          { label: 'YES — 2 MONTHS UNPAID', targetStepId: 'ra-2', tone: 'negative' },
          { label: 'LANDLORD REFUSED RENT → SEC. 14 DEPOSIT', targetStepId: 'ra-dep', tone: 'positive' }
        ]
      },
      {
        id: 'ra-2',
        shape: 'outcome',
        title: 'Eviction u/s 21(2)(b) Before Rent Court + Arrears Recovery',
        statutoryRef: 'Secs. 21(2)(b) & 21(3) TNRRRLT Act',
        description: 'Note Sec. 21(3) relief: if tenant pays all arrears + interest within 1 month of notice of demand (first time), eviction may be avoided except on repeat default within 1 year.'
      },
      {
        id: 'ra-dep',
        shape: 'outcome',
        title: 'Deposit Rent with Rent Authority u/s 14 (Statutory Shield)',
        statutoryRef: 'Sec. 14 TNRRRLT Act',
        description: 'If landlord refuses to accept rent/issue receipt or identity is disputed, tenant deposits rent with Rent Authority u/s 14 to defeat arrears default.'
      }
    ]
  },
  {
    id: 'tnt-fc-deposit',
    title: '5. Security Deposit Cap & Refund Dispute Flowchart',
    subtitle: 'Sec. 11 TNRRRLT Act (As Amended by TN Act 39 of 2018 — Max 3 Months Rent)',
    localRuleNote: 'Verify Sec. 11(1) cap (3 months monthly rent as amended by TN Act 39 of 2018) and Rule-prescribed interest rate against latest Tamil Nadu Government Gazette.',
    verificationStatus: 'Verified',
    sourceUrl: TNRRRLT_URL,
    steps: [
      {
        id: 'sd-1',
        shape: 'decision',
        title: 'Was Security Deposit Within Statutory Cap (Max 3× Monthly Rent) & Tenancy Ended?',
        statutoryRef: 'Sec. 11(1)–(2) TNRRRLT Act',
        description: 'Landlord cannot demand >3 months rent as security deposit u/s 11(1). Deposit becomes refundable upon tenant handing over vacant possession.',
        branches: [
          { label: 'NO LAWFUL ARREARS/DAMAGE → FULL REFUND', targetStepId: 'sd-full', tone: 'positive' },
          { label: 'DISPUTED DEDUCTIONS / LANDLORD WITHHOLDS', targetStepId: 'sd-disp', tone: 'negative' }
        ]
      },
      {
        id: 'sd-full',
        shape: 'outcome',
        title: 'Immediate Refund Upon Vacating (Sec. 11(2))',
        statutoryRef: 'Sec. 11(2) TNRRRLT Act',
        description: 'Landlord refunds full deposit simultaneously with delivery of vacant possession.'
      },
      {
        id: 'sd-disp',
        shape: 'outcome',
        title: 'Rent Court Adjudication + Statutory Interest on Wrongful Withholding',
        statutoryRef: 'Secs. 11(2), 32 & 36 TNRRRLT Act',
        description: 'Landlord must prove actual arrears or damage beyond normal wear and tear; wrongful withholding attracts statutory interest and Rent Court execution u/s 39.'
      }
    ]
  },
  {
    id: 'tnt-fc-router',
    title: '6. Landlord vs Tenant Remedy & Forum Router',
    subtitle: 'Instant mapping of every tenancy grievance to Rent Authority, Rent Court or Civil Court',
    verificationStatus: 'Verified',
    sourceUrl: TNRRRLT_URL,
    steps: [
      {
        id: 'rt-1',
        shape: 'decision',
        title: 'Select Primary Nature of Dispute',
        statutoryRef: 'Secs. 3, 4, 10, 14, 20, 21, 30–40 TNRRRLT Act',
        description: 'Filing in the wrong forum invites dismissal u/s 40 bar.',
        branches: [
          { label: 'REGISTRATION / RENT REVISION / RENT DEPOSIT / WATER-POWER CUT', targetStepId: 'rt-ra', tone: 'positive' },
          { label: 'EVICTION / OVERSTAY 2x-4x / DEPOSIT REFUND / APPEALS FROM RA', targetStepId: 'rt-rc', tone: 'neutral' },
          { label: 'EXEMPT PREMISES (SEC. 3) / TITLE SUIT / LICENCE / POST-2019 ORAL', targetStepId: 'rt-cc', tone: 'negative' }
        ]
      },
      {
        id: 'rt-ra',
        shape: 'outcome',
        title: 'File Before RENT AUTHORITY (Deputy Collector — Sec. 30)',
        statutoryRef: 'Secs. 4, 10, 14, 20, 30 TNRRRLT Act',
        description: 'Handles T.R. registration, revised rent fixation, Sec. 14 rent deposit & Sec. 20 urgent restoration of essential services (appeal lies to Rent Court in 30 days).'
      },
      {
        id: 'rt-rc',
        shape: 'outcome',
        title: 'File Before RENT COURT (Civil Judge — Sec. 32)',
        statutoryRef: 'Secs. 21, 23, 32, 36, 39 TNRRRLT Act',
        description: 'Handles repossession/eviction, 2x/4x compensation, deposit refund & execution (final appeal lies to Rent Tribunal in 30 days).'
      },
      {
        id: 'rt-cc',
        shape: 'outcome',
        title: 'File Suit in REGULAR CIVIL COURT (CPC + TPA 1882 + SRA)',
        statutoryRef: 'Sec. 9 CPC · Sec. 3 TNRRRLT · Sec. 106 TPA · S. Muruganandam',
        description: 'Sec. 40 bar does NOT apply to Sec. 3 exempt properties, genuine title declarations, pure licences, or post-2019 oral unregistered arrangements.'
      }
    ]
  }
];

export const TN_TENANCY_DECISION_TREES: JudicialDecisionTree[] = [
  {
    id: 'tnt-dt-1',
    title: 'Judge Scenario 1: Pre-2019 Oral Tenancy Without Fresh Written Agreement (Sec. 21(2)(a) vs 4A)',
    materialFacts:
      'Tenant has occupied a Chennai shop since 2012 on an oral monthly tenancy. After TNRRRLT Act commenced on 22.02.2019, landlord sent draft written agreement u/s 4(2), which tenant refused to sign. Landlord files RLTOP u/s 21(2)(a) before Rent Court. Tenant objects citing Sec. 4A non-registration bar.',
    legalIssue: 'Does Sec. 4A bar the Rent Court from ordering eviction u/s 21(2)(a) for a pre-2019 tenancy without written agreement?',
    applicableProvision: 'Secs. 4(2), 4A & 21(2)(a) TNRRRLT Act, 2017',
    statutorySourceUrl: TNRRRLT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Tenancy commenced BEFORE 22.02.2019 (pre-Act subsisting tenancy)',
      'Parties failed to enter into written agreement within statutory window u/s 4(2)',
      'Failure itself constitutes an independent statutory ground for repossession u/s 21(2)(a)',
      'Sec. 4A bar does NOT defeat a Sec. 21(2)(a) petition for pre-Act tenancies (S. Muruganandam 2022 Mad HC)'
    ],
    burdenOfProof: 'Landlord proves subsisting pre-2019 tenancy and absence of executed written agreement u/s 4(2).',
    evidenceRequired: ['Prior rent receipts / bank statements showing pre-2019 tenancy', 'Notice/correspondence showing failure to execute written agreement'],
    availableDefences: ['Genuine dispute over title/non-existence of landlord-tenant relationship'],
    exceptions: ['If tenancy was created AFTER 22.02.2019 orally without any written agreement, Sec. 4A DOES bar Rent Court — landlord must sue in Civil Court under TPA!'],
    judicialInterpretation:
      'S. Muruganandam v. J. Joseph (2022 Mad HC): Directly resolved this exact controversy across 6 tenancy categories; binding on all Tamil Nadu Rent Courts.',
    possibleFindings: [
      { condition: 'Pre-2019 tenancy admitted + no written agreement executed', finding: 'Sec. 21(2)(a) ground strictly established', consequenceAndRemedy: 'Order repossession in summary inquiry u/s 36; execute u/s 39.' },
      { condition: 'Tenancy actually commenced AFTER 22.02.2019 without written deed', finding: 'Rent Court barred u/s 4A (S. Muruganandam)', consequenceAndRemedy: 'Dismiss RLTOP with liberty to approach regular Civil Court under TPA 1882.' }
    ]
  },
  {
    id: 'tnt-dt-2',
    title: 'Judge Scenario 2: Landlord Cuts Water & Electricity — Civil Court Injunction vs Rent Authority (Sec. 20 & 40)',
    materialFacts:
      'To force eviction of a registered tenant, landlord disconnects borewell water and electricity meter. Tenant rushes to District Munsif Civil Court filing a civil suit for mandatory injunction u/s 39 SRA.',
    legalIssue: 'Can the District Munsif Civil Court entertain the injunction suit, or is it barred u/s 40 TNRRRLT Act?',
    applicableProvision: 'Secs. 20, 30 & 40 TNRRRLT Act, 2017 · Sec. 9 CPC',
    statutorySourceUrl: TNRRRLT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 20 expressly prohibits landlord from cutting/withholding essential supplies/services',
      'Rent Authority (Sec. 30) is specifically empowered u/s 20(2)–(4) to pass immediate interim restoration order & impose compensation/penalty',
      'Sec. 40 bars Civil Courts from entertaining any suit on matters Rent Authority/Rent Court is empowered to determine'
    ],
    burdenOfProof: 'Defendant-landlord (or Court suo motu u/O.VII R.11(d) CPC) points out express statutory bar u/s 40.',
    evidenceRequired: ['Registered tenancy agreement (T.R. Number)', 'Proof of disconnection of water/power'],
    availableDefences: ['If premises are exempt u/s 3 (e.g., Wakf/Public Trust), Sec. 40 bar does NOT apply and Civil Court retains jurisdiction'],
    exceptions: ['Urgent Sec. 20 application before Rent Authority yields faster interim restoration + statutory penalty against landlord'],
    judicialInterpretation:
      'Sec. 9 CPC excludes civil suits where cognizance is expressly barred; Sec. 40 TNRRRLT creates an express bar for covered tenancies.',
    possibleFindings: [
      { condition: 'Covered tenancy under 2017 Act', finding: 'Civil suit barred u/s 40 TNRRRLT Act', consequenceAndRemedy: 'Reject plaint u/O.VII R.11(d) CPC / direct tenant to file urgent Sec. 20 restoration application before Rent Authority.' },
      { condition: 'Premises exempt u/s 3 (e.g., Public Charitable Trust)', finding: 'Civil Court has jurisdiction', consequenceAndRemedy: 'Entertain civil suit and consider temporary mandatory injunction u/O.XXXIX CPC.' }
    ]
  },
  {
    id: 'tnt-dt-3',
    title: 'Judge Scenario 3: Tenant Demands Routine Cross-Examination in Rent Court (Sec. 36)',
    materialFacts:
      'In a Sec. 21(2)(a) & (b) RLTOP eviction petition, tenant admits jural tenancy and admits no written agreement exists, yet files an interlocutory application seeking full cross-examination of landlord as a matter of right.',
    legalIssue: 'Must the Rent Court allow cross-examination routinely under Sec. 36 TNRRRLT Act?',
    applicableProvision: 'Sec. 36(1) & 36(2) TNRRRLT Act, 2017',
    statutorySourceUrl: TNRRRLT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Sec. 36(1): Rent Court is NOT bound by CPC procedure and is guided by principles of natural justice',
      'Sec. 36(2): Evidence is ordinarily by affidavit; Rent Court calls witness for examination/cross-examination ONLY if it appears necessary in the interest of justice',
      'Where ground u/s 21(2)(a) rests on admitted absence of written agreement, oral cross-exam is unnecessary'
    ],
    burdenOfProof: 'Applicant seeking cross-examination must specify the exact disputed factual issue requiring oral testing.',
    evidenceRequired: ['Pleadings & counter affidavit', 'Specific points of factual dispute (if any)'],
    availableDefences: ['Denial of jural relationship, allegation of forged agreement, or disputed bona fide need u/s 21(2)(g) may justify limited cross-exam'],
    exceptions: ['For Sec. 21(2)(g) bona fide own-occupation or forged receipts, Rent Court may permit focused cross-examination'],
    judicialInterpretation:
      'J. Thennarasu v. Anita Nalliah (2022 Mad HC): Cross-examination u/s 36(2) is discretionary, NEVER automatic — Rent Courts must curb dilatory tactics to meet 30/90-day statutory timelines.',
    possibleFindings: [
      { condition: 'Tenancy & absence of written agreement admitted (Sec. 21(2)(a))', finding: 'No disputed fact warranting cross-exam', consequenceAndRemedy: 'Dismiss cross-exam petition with brief reasons; decide RLTOP on affidavits.' },
      { condition: 'Genuine dispute on forgery/subletting/bona fide need', finding: 'Focused cross-exam necessary for natural justice', consequenceAndRemedy: 'Grant strictly time-bound cross-examination limited to disputed issue.' }
    ]
  },
  {
    id: 'tnt-dt-4',
    title: 'Judge Scenario 4: Lease vs Licence / Caretaker Dispute — Threshold Jurisdiction',
    materialFacts:
      'Owner permitted a relative to occupy an outhouse rent-free to look after elderly parents. After parents passed away, relative refused to vacate claiming to be a "tenant" protected under TNRRRLT Act.',
    legalIssue: 'Does the Rent Court have jurisdiction, or must the owner sue in regular Civil Court?',
    applicableProvision: 'Sec. 2(n) TNRRRLT Act · Sec. 105 TPA · Sec. 52 Easements Act',
    statutorySourceUrl: TPA_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Tenancy requires transfer of interest + exclusive possession + agreed rent consideration',
      'Gratuitous permissive occupation as caretaker/relative creates NO tenancy or lease (Maria Margarida 2012)',
      'Substance & intention test (Associated Hotels 1959; Delta International 1999)'
    ],
    burdenOfProof: 'Person claiming tenancy must produce rent receipts/agreement proving jural landlord-tenant relationship.',
    evidenceRequired: ['Absence of rent payments/receipts', 'Proof of title & permissive arrangement'],
    availableDefences: ['Proof of continuous rent payment & exclusive demise establishes tenancy'],
    exceptions: ['None — gratuitous caretaker cannot invoke Rent Act protection'],
    judicialInterpretation:
      'Maria Margarida Sequeira Fernandes (2012): Permissive occupant/caretaker never acquires tenancy rights regardless of length of stay; Civil Court mandatory injunction/possession suit lies.',
    possibleFindings: [
      { condition: 'Zero rent paid + permissive caretaker status established', finding: 'No landlord-tenant relationship; mere gratuitous licence', consequenceAndRemedy: 'Rent Court lacks jurisdiction; Civil Court decrees mandatory injunction / recovery of possession.' },
      { condition: 'Regular rent paid + exclusive possession proved', finding: 'Tenancy relationship exists', consequenceAndRemedy: 'Route according to TNRRRLT Sec. 4/4A & S. Muruganandam.' }
    ]
  },
  {
    id: 'tnt-dt-5',
    title: 'Judge Scenario 5: Post-Expiry Overstay (Sec. 23) vs Unreturned Security Deposit (Sec. 11)',
    materialFacts:
      'Registered 11-month residential lease expired on 31 March; tenant overstayed 4 months without renewal. Landlord claims 2× rent for months 1–2 and 4× rent for months 3–4 u/s 23, and seeks to adjust tenant\'s 3-month security deposit.',
    legalIssue: 'How should the Rent Court compute overstay compensation u/s 23 and set off the Sec. 11 security deposit?',
    applicableProvision: 'Secs. 5, 11 & 23 TNRRRLT Act, 2017',
    statutorySourceUrl: TNRRRLT_URL,
    verificationStatus: 'Verified',
    essentialIngredients: [
      'Expiry of tenancy without renewal/assent makes occupant liable u/s 23 (tenant at sufferance — R.V. Bhupal Prasad)',
      'Sec. 23 statutory scale: 2× monthly rent for first 2 months + 4× monthly rent for subsequent months',
      'Sec. 11(2) permits lawful deduction of established arrears/liability from security deposit before refunding balance'
    ],
    burdenOfProof: 'Landlord proves expiry without renewal & exact date of vacant possession; tenant proves any landlord assent/renewal.',
    evidenceRequired: ['Registered tenancy agreement (expiry date)', 'Proof of vacating date & deposit receipt'],
    availableDefences: ['Landlord accepted normal monthly rent after expiry (assent / holding over u/s 116 TPA)'],
    exceptions: ['If landlord accepted regular rent without protest after expiry, tenant may plead holding over / implied extension'],
    judicialInterpretation:
      'Sec. 23 replaces protracted CPC O.XX R.12 mesne-profit inquiries with a bright-line statutory multiplier for TN Rent Courts.',
    possibleFindings: [
      { condition: '4 months unauthorised overstay proved without landlord assent', finding: 'Sec. 23 liability = (2×2) + (4×2) = 12 months rent', consequenceAndRemedy: 'Adjust 3-month security deposit u/s 11(2) and pass executable order for balance 9 months compensation u/s 39.' },
      { condition: 'Landlord voluntarily accepted regular rent with renewal conduct', finding: 'No unauthorised overstay', consequenceAndRemedy: 'Deny 2×/4× penalty; direct refund of security deposit after normal arrears.' }
    ]
  }
];

export const TN_TENANCY_CONNECTIVITY_EDGES: LegalConnectivityEdge[] = [
  {
    id: 'edge-tnt-tpa',
    fromSubjectId: 'tn-tenancy',
    fromNodeId: 'tnt-a-framework',
    fromLabel: 'TNRRRLT Exemptions (Sec. 3) & Post-2019 Oral Tenancies (Sec. 4A)',
    relation: 'governed_also_by',
    toSubjectId: 'tpa',
    toNodeId: 'tpa-f-lease',
    toLabel: 'Transfer of Property Act Leases (Secs. 105–116 TPA)',
    legalExplanation:
      'TPA Secs. 105–116 govern all Sec. 3 exempt premises (Govt, Trusts, Wakf, Factories) and post-2019 unregistered oral tenancies barred from Rent Court u/s 4A (S. Muruganandam).',
    sourceReference: 'Secs. 3 & 4A TNRRRLT Act r/w Secs. 105–116 TPA 1882'
  },
  {
    id: 'edge-tnt-cpc',
    fromSubjectId: 'tn-tenancy',
    fromNodeId: 'tnt-h-hierarchy',
    fromLabel: 'Rent Court Summary Trial (Sec. 36) & Civil Court Bar (Sec. 40)',
    relation: 'exception_to',
    toSubjectId: 'cpc',
    toNodeId: 'cpc-root',
    toLabel: 'CPC Sec. 9 Jurisdiction, O.VII R.11(d) Bar & O.XII R.6 Admissions',
    legalExplanation:
      'Sec. 40 TNRRRLT creates an express bar u/s 9 CPC for covered tenancy disputes; Rent Court is not bound by CPC technicalities (Sec. 36), while Civil Courts use O.XII R.6 CPC (Payal Vision) for exempt premises.',
    sourceReference: 'Secs. 36 & 40 TNRRRLT Act vs Sec. 9 & O.XII R.6 CPC'
  },
  {
    id: 'edge-tnt-sra',
    fromSubjectId: 'tn-tenancy',
    fromNodeId: 'tnt-d-landlord',
    fromLabel: 'Anti-Forcible Eviction & Restoration of Essential Services (Sec. 20)',
    relation: 'compared_with',
    toSubjectId: 'sra',
    toNodeId: 'sra-b-possession',
    toLabel: 'Specific Relief Act Sec. 6 Dispossession & Mandatory Injunction',
    legalExplanation:
      'Both TNRRRLT Sec. 20 and SRA Sec. 6 forbid self-help forcible dispossession (East India Hotels); covered tenants use Rent Authority u/s 20, while exempt/non-tenant occupants use Civil Court SRA remedies.',
    sourceReference: 'Sec. 20 TNRRRLT Act · Sec. 6 & Sec. 39 SRA 1963'
  },
  {
    id: 'edge-tnt-limitation',
    fromSubjectId: 'tn-tenancy',
    fromNodeId: 'tnt-h-hierarchy',
    fromLabel: 'Special 30-Day Appeal Window (Sec. 38) & 90-Day Registration (Sec. 4)',
    relation: 'compared_with',
    toSubjectId: 'limitation',
    toNodeId: 'lim-f-special',
    toLabel: 'Limitation Act Sec. 29(2) Special Law & Arts. 52/67 (Rent/Possession)',
    legalExplanation:
      'TNRRRLT prescribes special 30-day appeal limits to Rent Court & Rent Tribunal (Sec. 38); for Civil Court suits on exempt premises, Limitation Act Art. 52 (3 yrs rent arrears) & Art. 67 (12 yrs recovery after determination) apply.',
    sourceReference: 'Sec. 38 TNRRRLT Act · Sec. 29(2) & Arts. 52, 67 Limitation Act'
  },
  {
    id: 'edge-tnt-contract',
    fromSubjectId: 'tn-tenancy',
    fromNodeId: 'tnt-c-agreement',
    fromLabel: 'Written Tenancy Agreement, Agreed Rent (Sec. 8) & Security Deposit (Sec. 11)',
    relation: 'depends_on',
    toSubjectId: 'contract',
    toLabel: 'Indian Contract Act, 1872 (Free Consent, Breach & Damages)',
    legalExplanation:
      'TNRRRLT shifts Tamil Nadu tenancy from statutory fair-rent control to contract-governed terms; valid consent, competency and contractual interpretation under the Contract Act anchor Sec. 4 agreements.',
    sourceReference: 'Secs. 4, 8, 9 & 11 TNRRRLT Act r/w Contract Act 1872'
  }
];
