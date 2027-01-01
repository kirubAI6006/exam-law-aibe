import type { VisualMindNode } from '../../types/visualLearning';
import type { CpcMindMapEntry } from './types';

function stat(provision: string) {
  return {
    actName: 'Code of Civil Procedure, 1908',
    provision,
    lawVersion: 'CPC 1908 (Current)',
    sourceUrl: 'https://www.indiacode.nic.in/',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-01'
  };
}

function branch(
  id: string,
  title: string,
  ref: string,
  short: string,
  children: { id: string; title: string; ref: string; short: string; detail: string }[]
): VisualMindNode {
  return {
    id,
    title,
    level: 'chapter',
    shortExplanation: short,
    detailedExplanation: short,
    statutory: stat(ref),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: children.map(c => ({
      id: c.id,
      title: c.title,
      level: 'concept',
      shortExplanation: c.short,
      detailedExplanation: c.detail,
      statutory: stat(c.ref),
      examImportance: 'High',
      difficulty: 'Moderate'
    }))
  };
}

function makeRoot(id: string, title: string, ref: string, summary: string, branches: VisualMindNode[]): VisualMindNode {
  return {
    id,
    title,
    level: 'subject',
    shortExplanation: summary,
    detailedExplanation: summary,
    statutory: stat(ref),
    examImportance: 'Critical',
    difficulty: 'Moderate',
    children: branches
  };
}

export const CPC_MIND_MAPS: CpcMindMapEntry[] = [
  {
    id: 'mm-abatement',
    title: 'Abatement of Suit',
    cpcProvisions: 'Order XXII Rules 1–12 & Arts. 120–121 Limitation Act',
    relatedExplainerId: 'abatement-of-suit',
    relatedPracticeTopicId: 'prac-abatement',
    revisionNotes: [
      '90 days to implead LRs (Art. 120); +60 days to set aside abatement (Art. 121).',
      'O.22 R.6: No abatement if death occurs between hearing conclusion and judgment.',
      'O.22 R.12: Execution proceedings NEVER abate on death of judgment-debtor.'
    ],
    rootNode: makeRoot('mm-ab-root', 'Abatement of Suit (Order XXII)', 'Order XXII Rules 1–12', 'Effect of death, marriage & insolvency on pending suits.', [
      branch('mm-ab-b1', 'Core Rules (Rules 1, 3, 4)', 'O.22 R.1, 3, 4', 'Right to sue survival & automatic abatement.', [
        { id: 'mm-ab-1', title: 'Survival Test (R.1)', ref: 'O.22 R.1', short: 'No abatement if right to sue survives', detail: 'Personal torts (defamation/assault) die with person; property/contract rights survive.' },
        { id: 'mm-ab-2', title: '90-Day Substitution (R.3–4)', ref: 'Art. 120 Lim. Act', short: 'Automatic abatement if LRs not added in 90 days', detail: 'No formal court order is needed for abatement to take effect.' },
        { id: 'mm-ab-3', title: 'Pleader Duty (R.10A)', ref: 'O.22 R.10A', short: 'Advocate must inform Court of client death', detail: 'Inserted in 1976 to prevent unfair technical abatement.' }
      ]),
      branch('mm-ab-b2', 'Exceptions & Setting Aside', 'O.22 R.6, 7, 9, 12', 'Where abatement does not apply or can be reversed.', [
        { id: 'mm-ab-4', title: 'Post-Hearing Death (R.6)', ref: 'O.22 R.6', short: 'No abatement between hearing end & judgment', detail: 'Judgment has same force as if pronounced before death.' },
        { id: 'mm-ab-5', title: 'Execution Exempt (R.12)', ref: 'O.22 R.12', short: 'Rules 3, 4, 8 do NOT apply to execution', detail: 'LRs can be substituted in execution without abatement bar.' },
        { id: 'mm-ab-6', title: 'Setting Aside (R.9)', ref: 'O.22 R.9 & Art. 121', short: '60 days + Sec. 5 condonation on sufficient cause', detail: 'Mithailal Dalsangar Singh (2003): liberal justice-oriented approach.' }
      ])
    ])
  },
  {
    id: 'mm-amendment',
    title: 'Amendment of Pleadings',
    cpcProvisions: 'Order VI Rules 17 & 18',
    relatedExplainerId: 'amendment-of-pleadings',
    relatedPracticeTopicId: 'prac-amendment',
    revisionNotes: [
      'Pre-trial: liberally allowed to determine real controversy.',
      'Post-trial (2002 Proviso): strictly barred unless "due diligence" proved.',
      'O.6 R.18: Carry out allowed amendment within 14 days if no time fixed.'
    ],
    rootNode: makeRoot('mm-am-root', 'Amendment of Pleadings (O.6 R.17–18)', 'Order VI Rules 17–18', 'Altering plaint or written statement to decide real questions in controversy.', [
      branch('mm-am-b1', 'Twin Statutory Parts', 'O.6 R.17', 'Main enabling clause vs 2002 Proviso.', [
        { id: 'mm-am-1', title: 'Real Controversy Test', ref: 'O.6 R.17 Main', short: 'Necessary for determining real questions', detail: 'Avoids multiplicity of suits and technical injustice.' },
        { id: 'mm-am-2', title: 'Post-Trial Proviso', ref: 'O.6 R.17 Proviso (2002)', short: 'Due diligence mandatory after trial starts', detail: 'Vidyabai (2009): trial commences on filing of chief-examination affidavit.' },
        { id: 'mm-am-3', title: '14-Day Carry-Out Rule', ref: 'O.6 R.18', short: 'Default 14 days to incorporate amendment', detail: 'Failure bars party from amending later unless Court extends time.' }
      ]),
      branch('mm-am-b2', 'Leading Cases & Bars', 'Revajeetu & Sanjeev Builders', 'When Courts refuse amendment.', [
        { id: 'mm-am-4', title: 'Revajeetu 6-Factor Test', ref: '(2009) 10 SCC 84', short: 'Bona fide, non-prejudicial, no character change', detail: 'Must not withdraw clear admissions or introduce time-barred claims.' },
        { id: 'mm-am-5', title: 'LIC v. Sanjeev Builders', ref: '(2022) 16 SCC 1', short: 'Modern synthesis of O.6 R.17 guidelines', detail: 'Distinguishes time-barred relief from amplification of existing facts.' }
      ])
    ])
  },
  {
    id: 'mm-abj',
    title: 'Attachment Before Judgment',
    cpcProvisions: 'Order XXXVIII Rules 5–13 & Sec. 95',
    relatedExplainerId: 'attachment-before-judgment',
    relatedPracticeTopicId: 'prac-abj',
    revisionNotes: [
      'O.38 R.5(4): Attachment without Rule 5(1) compliance is VOID.',
      'O.38 R.11: No re-attachment required in execution after decree.',
      'Sec. 95: Up to ₹50,000 compensation for wrongful attachment.'
    ],
    rootNode: makeRoot('mm-abj-root', 'Attachment Before Judgment (O.38 R.5–13)', 'Order XXXVIII Rules 5–13', 'Preventing fraudulent disposal/removal of property before decree.', [
      branch('mm-abj-b1', 'Mandatory Conditions', 'O.38 R.5(1) & (4)', 'Drastic preventive power — Raman Tech (2008).', [
        { id: 'mm-abj-1', title: 'Prima Facie Case + Mala Fide Intent', ref: 'O.38 R.5(1)', short: 'Intent to obstruct or delay execution', detail: 'Bare apprehension is insufficient; concrete affidavit facts required.' },
        { id: 'mm-abj-2', title: 'Show Cause / Security First', ref: 'O.38 R.5(4)', short: 'Non-compliance renders attachment VOID', detail: 'Sub-rule (4) inserted in 1976 makes non-compliant attachment void ab initio.' }
      ]),
      branch('mm-abj-b2', 'Exemptions & Effects', 'O.38 R.10–13', 'What cannot be attached and post-decree effect.', [
        { id: 'mm-abj-3', title: 'No Charge or Priority', ref: 'O.38 R.10', short: 'Does not affect prior third-party rights', detail: 'Cannot convert unsecured creditor into secured creditor.' },
        { id: 'mm-abj-4', title: 'Agricultural & Small Causes Bar', ref: 'O.38 R.12–13', short: 'No agricultural produce; Small Causes cannot attach immovables', detail: 'O.38 R.11 saves re-attachment after decree.' }
      ])
    ])
  },
  {
    id: 'mm-o2r2',
    title: 'Bar on Omitted Claims, Order II Rule 2',
    cpcProvisions: 'Order II Rule 2(1)–(3)',
    relatedExplainerId: 'o2r2-frame-of-suit',
    relatedPracticeTopicId: 'prac-o2r2',
    revisionNotes: [
      'Same cause of action + omitted claim/relief without Court leave = subsequent suit barred.',
      'Alka Gupta (2010): Must be pleaded, issue framed, and earlier plaint proved.',
      'Sucha Singh Sodhi (2018): Injunction suit does NOT bar subsequent specific performance.'
    ],
    rootNode: makeRoot('mm-o2r2-root', 'Bar on Omitted Claims (Order II Rule 2)', 'Order II Rule 2', 'Preventing splitting of claims and reliefs from a single cause of action.', [
      branch('mm-o2r2-b1', 'Three Sub-Rules', 'O.2 R.2(1)–(3)', 'Whole claim, omitted portion, omitted relief.', [
        { id: 'mm-o2-1', title: 'Whole Claim (Sub-rule 1)', ref: 'O.2 R.2(1)', short: 'Must include whole claim; may relinquish for jurisdiction', detail: 'Relinquishment to bring suit within pecuniary jurisdiction is permitted.' },
        { id: 'mm-o2-2', title: 'Omitted Portion (Sub-rule 2)', ref: 'O.2 R.2(2)', short: 'Bars fresh suit for omitted/relinquished part', detail: 'Classic example: omitting accrued arrears of rent.' },
        { id: 'mm-o2-3', title: 'Omitted Relief (Sub-rule 3)', ref: 'O.2 R.2(3)', short: 'Bars omitted relief unless Court LEAVE obtained', detail: 'Leave of Court is the statutory safety valve.' }
      ]),
      branch('mm-o2r2-b2', 'SC Safeguards & Distinctions', 'Alka Gupta & Sucha Singh', 'Strict proof & distinct cause of action.', [
        { id: 'mm-o2-4', title: 'Alka Gupta (2010)', ref: '(2010) 10 SCC 141', short: 'No summary dismissal without proving earlier plaint', detail: 'Court cannot invoke O.2 R.2 suo motu without defendant’s plea and issue.' },
        { id: 'mm-o2-5', title: 'Sucha Singh Sodhi (2018)', ref: '(2018) 6 SCC 733', short: 'Injunction ≠ Specific Performance cause of action', detail: 'Distinct causes of action escape the O.2 R.2 bar.' }
      ])
    ])
  },
  {
    id: 'mm-appeal-routes',
    title: 'Civil Appeal Routes',
    cpcProvisions: 'Sections 96, 100, 104, 113, 114, 115 & Orders XLI–XLVII',
    relatedExplainerId: 'sec-100-second-appeal',
    relatedPracticeTopicId: 'prac-second-appeal',
    revisionNotes: [
      'First Appeal (Sec. 96): Fact + Law (30/90 days); no appeal from consent decree.',
      'Second Appeal (Sec. 100): HC only, Substantial Question of Law; barred ≤ ₹25,000 money suit (Sec. 102).',
      'Review (Sec. 114, 30d): Same Court; Revision (Sec. 115, 90d): HC jurisdictional error + final-disposal proviso.'
    ],
    rootNode: makeRoot('mm-app-root', 'Civil Appeal, Review & Revision Routes', 'Secs. 96–115 CPC', 'Complete appellate & supervisory hierarchy under CPC.', [
      branch('mm-app-b1', 'Appellate Hierarchy', 'Secs. 96, 100, 104', 'Original decrees, appellate decrees & appealable orders.', [
        { id: 'mm-app-1', title: 'First Appeal (Sec. 96)', ref: 'Sec. 96 & O.41', short: 'Fact + Law; 30d Dist. Ct / 90d HC', detail: 'No appeal from consent decree (Sec. 96(3)); Small Causes ≤ ₹10,000 law only.' },
        { id: 'mm-app-2', title: 'Second Appeal (Sec. 100)', ref: 'Secs. 100–103', short: 'HC only on Substantial Question of Law', detail: 'Santosh Hazari (2001); no LPA under Sec. 100A; barred ≤ ₹25,000 money suit (Sec. 102).' },
        { id: 'mm-app-3', title: 'Appeal from Orders (Sec. 104)', ref: 'Sec. 104 & O.43 R.1', short: 'Only enumerated orders; NO second appeal', detail: 'Sec. 104(2) bars second appeal against appellate order.' }
      ]),
      branch('mm-app-b2', 'Reference, Review & Revision', 'Secs. 113–115', 'Non-appellate corrective remedies.', [
        { id: 'mm-app-4', title: 'Reference (Sec. 113)', ref: 'Sec. 113 & O.46', short: 'Subordinate Court refers validity of Act to HC', detail: 'Proviso makes reference mandatory when Act appears invalid.' },
        { id: 'mm-app-5', title: 'Review (Sec. 114)', ref: 'Sec. 114 & O.47', short: 'Same Court; 30 days; 3 narrow grounds', detail: 'Kamlesh Verma (2013); no review of review (O.47 R.9).' },
        { id: 'mm-app-6', title: 'Revision (Sec. 115)', ref: 'Sec. 115', short: 'HC only; jurisdictional error + 2002 proviso', detail: 'Shiv Shakti (2003): order must be capable of finally disposing of suit.' }
      ])
    ])
  },
  {
    id: 'mm-cpc-glance',
    title: 'CPC at a Glance',
    cpcProvisions: 'Sections 1–158 & First Schedule (Orders I–LI)',
    relatedExplainerId: 'jurisdiction-civil-courts',
    relatedPracticeTopicId: 'prac-jurisdiction',
    revisionNotes: [
      'CPC 1908 = 158 Sections (substantive/jurisdictional, Legislature amends) + 51 Orders (procedural, High Court amends under Sec. 122).',
      'Core Pillars: Sec. 9 Jurisdiction → Sec. 10–11 Bars → Sec. 26–35B Trial → Sec. 36–74 Execution → Sec. 96–115 Appeals/Review/Revision → Sec. 151 Inherent Powers.'
    ],
    rootNode: makeRoot('mm-gl-root', 'Code of Civil Procedure, 1908 — At a Glance', 'Act No. 5 of 1908', 'Macro architecture of Indian civil procedure.', [
      branch('mm-gl-b1', 'Jurisdiction & Pre-Trial (Parts I & Orders I–XIV)', 'Secs. 9–35B', 'Entry gates, pleadings & issues.', [
        { id: 'mm-gl-1', title: 'Gateway & Bars', ref: 'Secs. 9, 10, 11, 15–21A', short: 'Civil nature, Res Sub Judice, Res Judicata, Forum', detail: 'Dhulabhai (1969) & Daryao (1961).' },
        { id: 'mm-gl-2', title: 'Institution & Pleadings', ref: 'Orders I–VIII', short: 'Parties, O.2 R.2, Summons, Plaint, WS, Counter-claim', detail: 'Sec. 26–27 + O.6–O.8.' }
      ]),
      branch('mm-gl-b2', 'Trial, Decree & Execution', 'Orders IX–XXI & Secs. 36–74', 'Hearing, judgment & enforcement.', [
        { id: 'mm-gl-3', title: 'Hearing & Decree', ref: 'Orders IX–XX', short: 'Ex parte, ADR Sec. 89, Issues O.14, Evidence O.18, Decree O.20', detail: 'Judgment followed by Decree within 15 days (O.20 R.6A).' },
        { id: 'mm-gl-4', title: 'Execution (Part II)', ref: 'Secs. 36–74 & O.21', short: 'Sec. 47 bar, Sec. 51 modes, Sec. 60 exemptions', detail: '106 Rules in Order XXI; 12-year limitation (Art. 136).' }
      ]),
      branch('mm-gl-b3', 'Special Suits, Interim Relief & Appeals', 'Parts IV–XI', 'Government suits, injunctions, appeals & inherent powers.', [
        { id: 'mm-gl-5', title: 'Govt Suits & Interim Relief', ref: 'Secs. 79–82, 94–95, O.38–40', short: 'Sec. 80 notice (2m), Sec. 82 wait (3m), ABJ, Injunctions', detail: 'Caveat Sec. 148A (90 days).' },
        { id: 'mm-gl-6', title: 'Appeals & Inherent Powers', ref: 'Secs. 96–115, 151–152', short: 'First/Second Appeal, Review, Revision, Sec. 151', detail: 'Complete corrective architecture.' }
      ])
    ])
  },
  {
    id: 'mm-counter-claim',
    title: 'Counter-claim',
    cpcProvisions: 'Order VIII Rules 6A–6G',
    relatedExplainerId: 'counter-claim',
    relatedPracticeTopicId: 'prac-counter-claim',
    revisionNotes: [
      'Cross-suit by defendant against plaintiff (not solely co-defendant).',
      'Cause of action must accrue before delivery of defence; cannot be filed after framing of issues (Ashok Kumar Kalra, 2020).',
      'Survives dismissal/withdrawal of plaintiff’s suit (O.8 R.6D).'
    ],
    rootNode: makeRoot('mm-cc-root', 'Counter-claim (Order VIII Rules 6A–6G)', 'Order VIII Rules 6A–6G', 'Independent cross-suit by defendant inside plaintiff’s suit.', [
      branch('mm-cc-b1', 'Eligibility & Limits', 'O.8 R.6A', 'When and how counter-claim lies.', [
        { id: 'mm-cc-1', title: 'Cause of Action Cutoff', ref: 'O.8 R.6A(1)', short: 'Must accrue before filing WS / defence deadline', detail: 'Outer filing limit: framing of issues (Ashok Kumar Kalra, 2020).' },
        { id: 'mm-cc-2', title: 'Pecuniary Limit', ref: 'O.8 R.6A(1) Proviso', short: 'Must not exceed Court’s pecuniary jurisdiction', detail: 'Cannot force transfer of suit beyond trial court’s pecuniary ceiling.' }
      ]),
      branch('mm-cc-b2', 'Effect & Set-off Distinction', 'O.8 R.6C–6G', 'Survival & contrast with O.8 R.6 Set-off.', [
        { id: 'mm-cc-3', title: 'Survives Suit Dismissal', ref: 'O.8 R.6D', short: 'Proceeds even if plaintiff’s suit is dismissed/stayed', detail: 'Treated as a plaint (R.6A(4)); plaintiff files WS (R.6A(3)).' },
        { id: 'mm-cc-4', title: 'Set-off vs Counter-claim', ref: 'O.8 R.6 vs R.6A', short: 'Set-off = shield (ascertained money); Counter-claim = sword (any relief)', detail: 'Set-off cannot exceed suit claim; counter-claim can.' }
      ])
    ])
  },
  {
    id: 'mm-decree',
    title: 'Decree',
    cpcProvisions: 'Section 2(2), Section 97 & Order XX',
    relatedExplainerId: 'decree',
    relatedPracticeTopicId: 'prac-decree',
    revisionNotes: [
      '4 essentials: Formal expression + Adjudication + In a suit + Conclusive determination of rights.',
      '2 Deemed Decrees: O.7 R.11 Rejection of Plaint + Sec. 144 Restitution (Sec. 47 removed in 1976).',
      '2 Exclusions: Appealable Orders + Dismissal for Default.'
    ],
    rootNode: makeRoot('mm-dec-root', 'Decree (Section 2(2) & Order XX)', 'Section 2(2) CPC', 'Formal conclusive adjudication of substantive rights in a suit.', [
      branch('mm-dec-b1', 'Elements & Deemed Decrees', 'Sec. 2(2)', 'Inclusions and statutory exclusions.', [
        { id: 'mm-dec-1', title: 'Four Essentials', ref: 'Sec. 2(2)', short: 'Formal expression, adjudication, suit, conclusive rights', detail: 'Must agree with Judgment (O.20 R.6) and bear date of judgment (O.20 R.7).' },
        { id: 'mm-dec-2', title: 'Deemed Decrees', ref: 'Sec. 2(2)', short: 'O.7 R.11 Rejection + Sec. 144 Restitution', detail: '1976 Amendment deleted Sec. 47 from deemed decrees.' }
      ]),
      branch('mm-dec-b2', 'Types of Decrees', 'Sec. 2(2) Expl. & Sec. 97', 'Preliminary, Final & Partly Preliminary-Final.', [
        { id: 'mm-dec-3', title: 'Preliminary Decree', ref: 'O.20 R.12–18', short: 'Declares rights; further inquiry pending (partition, mortgage, mesne profits)', detail: 'Unappealed preliminary decree cannot be questioned in final decree appeal (Sec. 97).' },
        { id: 'mm-dec-4', title: 'Final & Partly Final', ref: 'O.20 R.12', short: 'Completely disposes of suit; possession + mesne profits is hybrid', detail: 'Shankar v. Chandrakant (1995): multiple preliminary decrees possible in partition.' }
      ])
    ])
  },
  {
    id: 'mm-ex-parte',
    title: 'Ex Parte Decree',
    cpcProvisions: 'Order IX Rules 6, 7, 13 & Section 96(2)',
    relatedExplainerId: 'ex-parte-decree',
    relatedPracticeTopicId: 'prac-ex-parte',
    revisionNotes: [
      'Valid executable decree passed upon proof of claim after defendant defaults despite due service.',
      '4 Remedies: O.9 R.13 (30d), Sec. 96(2) Appeal, Sec. 114 Review, Separate suit for Fraud.',
      'Bhanu Kumar Jain (2005): After O.9 R.13 fails, Sec. 96(2) appeal lies on merits.'
    ],
    rootNode: makeRoot('mm-ep-root', 'Ex Parte Decree & Remedies (Order IX)', 'Order IX R.6, 7, 13 & Sec. 96(2)', 'Procedure when defendant defaults and statutory remedies to set aside.', [
      branch('mm-ep-b1', 'Passing Ex Parte Decree', 'O.9 R.6 & R.7', 'Before decree vs after decree.', [
        { id: 'mm-ep-1', title: 'Due Service Check (R.6)', ref: 'O.9 R.6(1)(a)', short: 'Summons duly served + plaintiff proves claim', detail: 'Mere absence of defendant does not dispense with proof.' },
        { id: 'mm-ep-2', title: 'Good Cause Before Decree (R.7)', ref: 'O.9 R.7', short: 'Relegate to prior stage on good cause', detail: 'Sangram Singh (1955): can still join from current stage without R.7.' }
      ]),
      branch('mm-ep-b2', 'Setting Aside & Appeal', 'O.9 R.13 & Sec. 96(2)', 'Two grounds + two provisos + Bhanu Kumar Jain.', [
        { id: 'mm-ep-3', title: 'O.9 R.13 Grounds', ref: 'O.9 R.13 & Art. 123', short: 'Non-service OR sufficient cause; 30 days', detail: 'Second Proviso: irregularity in service not fatal if actual notice existed.' },
        { id: 'mm-ep-4', title: 'Bhanu Kumar Jain Rule', ref: '(2005) 1 SCC 787', short: 'O.9 R.13 dismissal ≠ bar to Sec. 96(2) merits appeal', detail: 'Conversely, merits dismissal of Sec. 96(2) appeal bars O.9 R.13 (Explanation).' }
      ])
    ])
  },
  {
    id: 'mm-execution',
    title: 'Execution of Decree',
    cpcProvisions: 'Sections 36–74 & Order XXI Rules 1–106',
    relatedExplainerId: 'execution-of-decree',
    relatedPracticeTopicId: 'prac-execution',
    revisionNotes: [
      'Sec. 47: All execution/discharge/satisfaction questions decided by Executing Court — NO separate suit.',
      'Sec. 56: Absolute ban on arresting a WOMAN for money decree.',
      'Rahul S. Shah (2021): Execute decrees within 6 months.'
    ],
    rootNode: makeRoot('mm-ex-root', 'Execution of Decree (Part II & Order XXI)', 'Secs. 36–74 & O.21', 'Enforcement of civil court decrees.', [
      branch('mm-ex-b1', 'Courts & Scope', 'Secs. 37–47', 'Who executes & exclusive Sec. 47 jurisdiction.', [
        { id: 'mm-ex-1', title: 'Executing Court (Secs. 38–39)', ref: 'Secs. 38, 39, 46', short: 'Court passing decree or Transferee Court; Precept (2m)', detail: 'Cannot go behind decree unless decree is a nullity.' },
        { id: 'mm-ex-2', title: 'Section 47 Bar', ref: 'Sec. 47', short: 'Bars separate suit on execution/satisfaction', detail: 'Includes auction purchasers (Expl. II, 1976).' }
      ]),
      branch('mm-ex-b2', 'Modes & Protections', 'Secs. 51–60, 73', 'Delivery, attachment/sale, arrest & exemptions.', [
        { id: 'mm-ex-3', title: 'Arrest Safeguards', ref: 'Secs. 51, 56, 58', short: 'No women (Sec. 56); means/mala fide required (Jolly George)', detail: 'Max 3 months (>₹5,000); 6 weeks (₹2k–₹5k); nil ≤₹2k.' },
        { id: 'mm-ex-4', title: 'Attachment Exemptions & Rateable Distribution', ref: 'Secs. 60 & 73', short: 'Tools, apparel, pension & salary cap exempt; Sec. 73 sharing', detail: 'Garnishee Order under O.21 R.46A–46I.' }
      ])
    ])
  },
  {
    id: 'mm-first-appeal',
    title: 'First Appeal',
    cpcProvisions: 'Sections 96–99A, 107 & Order XLI',
    relatedExplainerId: 'first-appeal',
    relatedPracticeTopicId: 'prac-first-appeal',
    revisionNotes: [
      'Vested substantive right from suit institution (Garikapati Veeraya, 1957).',
      'Re-examines BOTH fact and law; O.41 R.31 mandates points for determination.',
      'No appeal from consent decree (Sec. 96(3)); Small Causes ≤ ₹10,000 law only (Sec. 96(4)).'
    ],
    rootNode: makeRoot('mm-fa-root', 'First Appeal (Section 96 & Order XLI)', 'Sec. 96, 107 & O.41', 'Regular statutory appeal on fact and law from original decrees.', [
      branch('mm-fa-b1', 'Maintainability & Bars', 'Sec. 96(1)–(4)', 'Who can appeal & statutory bars.', [
        { id: 'mm-fa-1', title: 'Original & Ex Parte Decrees', ref: 'Sec. 96(1)–(2)', short: 'Fact + Law; 30d Dist. Ct / 90d HC', detail: 'Continuation of suit; filing appeal does not auto-stay execution (O.41 R.5).' },
        { id: 'mm-fa-2', title: 'Consent & Small Causes Bars', ref: 'Sec. 96(3)–(4)', short: 'No appeal from consent decree; Small Causes ≤ ₹10k law only', detail: 'Sec. 99 saves decrees from harmless technical irregularities.' }
      ]),
      branch('mm-fa-b2', 'Appellate Powers (Sec. 107 & O.41)', 'O.41 R.22–33', 'Remand, additional evidence & cross-objections.', [
        { id: 'mm-fa-3', title: 'Cross-Objections & Additional Evidence', ref: 'O.41 R.22 & R.27', short: 'Cross-objection within 1 month; strict 3 grounds for R.27', detail: 'R.27 cannot be used to patch lacunae at will.' },
        { id: 'mm-fa-4', title: 'Remand & Complete Justice', ref: 'O.41 R.23, 23A, 25, 33', short: 'Remand on preliminary point/retrial; R.33 power', detail: 'O.41 R.31 requires independent reasoned points for determination.' }
      ])
    ])
  },
  {
    id: 'mm-sec151',
    title: 'Inherent Powers of Court, Section 151',
    cpcProvisions: 'Section 151 (read with Secs. 148, 149, 152, 153)',
    relatedExplainerId: 'sec-151-inherent-powers',
    relatedPracticeTopicId: 'prac-sec151',
    revisionNotes: [
      'SAVES (does not confer) inherent procedural powers of EVERY civil court.',
      'Twin goals: Ends of justice OR prevent abuse of process.',
      'Manohar Lal Chopra (1962) vs Padam Sen (1961): procedural gaps only, never against express CPC bar.'
    ],
    rootNode: makeRoot('mm-151-root', 'Inherent Powers of Court (Section 151)', 'Section 151 CPC', 'Residual procedural jurisdiction of every civil court.', [
      branch('mm-151-b1', 'Nature & Scope', 'Sec. 151', 'All civil courts vs BNSS Sec. 528 (HC only).', [
        { id: 'mm-151-1', title: 'Twin Objects', ref: 'Sec. 151', short: 'Ends of justice / Prevent abuse of process', detail: 'Used for consolidating suits, recalling fraud orders, reopening evidence (K.K. Velusamy, 2011).' },
        { id: 'mm-151-2', title: 'Temporary Injunction Gap', ref: 'Manohar Lal Chopra (1962)', short: 'Injunction allowed under Sec. 151 outside O.39 R.1–2', detail: 'Where O.39 is silent and does not prohibit.' }
      ]),
      branch('mm-151-b2', 'Limitations & Companion Sections', 'Secs. 148–153', 'Where Sec. 151 cannot be invoked.', [
        { id: 'mm-151-3', title: 'Express Bar Limit', ref: 'Padam Sen (1961)', short: 'Cannot override substantive rights or express CPC remedies', detail: 'Cannot bypass O.9 R.13, O.47 R.1, or Limitation Act.' },
        { id: 'mm-151-4', title: 'Clerical Slips (Sec. 152)', ref: 'Secs. 148, 149, 152', short: 'Sec. 148 enlargement (30d); Sec. 149 court-fee; Sec. 152 slips', detail: 'Sec. 152 has no limitation period.' }
      ])
    ])
  },
  {
    id: 'mm-joinder',
    title: 'Joinder of Parties',
    cpcProvisions: 'Order I Rules 1–13',
    relatedExplainerId: 'joinder-of-parties',
    relatedPracticeTopicId: 'prac-joinder',
    revisionNotes: [
      'Conjunctive 2-part test (O.1 R.1 & R.3): Same act/transaction AND common question of law/fact.',
      'O.1 R.9 Proviso: Non-joinder of NECESSARY party is fatal; misjoinder is not.',
      'O.1 R.13: Raise objection at or before settlement of issues.'
    ],
    rootNode: makeRoot('mm-jn-root', 'Parties & Joinder of Parties (Order I)', 'Order I Rules 1–13', 'Joining plaintiffs/defendants, necessary parties & representative suits.', [
      branch('mm-jn-b1', 'Joinder Rules (R.1, R.3, R.8)', 'O.1 R.1, 3, 8', 'Plaintiffs, Defendants & Representative Suits.', [
        { id: 'mm-jn-1', title: 'Twin Conjunctive Test', ref: 'O.1 R.1 & R.3', short: 'Same transaction AND common question of law/fact', detail: 'Court can order separate trials under R.2 / R.3A to prevent embarrassment.' },
        { id: 'mm-jn-2', title: 'Representative Suit (R.8)', ref: 'O.1 R.8', short: 'Same interest + Court permission + public notice', detail: 'Binds all represented persons under Sec. 11 Expl. VI.' }
      ]),
      branch('mm-jn-b2', 'Necessary Party & Addition (R.9–13)', 'O.1 R.9, 10, 13', 'Fatal non-joinder & striking/adding parties.', [
        { id: 'mm-jn-3', title: 'Necessary vs Proper Party', ref: 'O.1 R.9 Proviso', short: 'Non-joinder of necessary party defeats suit', detail: 'Mumbai International Airport (2010): plaintiff is dominus litis.' },
        { id: 'mm-jn-4', title: 'Striking Out / Adding (R.10)', ref: 'O.1 R.10(2) & R.13', short: 'Court may add/strike at any stage; R.13 waiver rule', detail: 'Objection must be taken at or before settlement of issues.' }
      ])
    ])
  },
  {
    id: 'mm-plaint',
    title: 'Plaint',
    cpcProvisions: 'Section 26, Order IV & Order VII Rules 1–18',
    relatedExplainerId: 'o7-plaint',
    relatedPracticeTopicId: 'prac-plaint',
    revisionNotes: [
      'Instituted in duplicate with affidavit (Sec. 26(2), O.4 R.1).',
      'O.7 R.1(a)–(i): Mandatory particulars; O.7 R.6: Grounds of limitation exemption.',
      'O.7 R.10 Return (appealable order, de novo trial) vs O.7 R.11 Rejection (deemed decree).'
    ],
    rootNode: makeRoot('mm-pl-root', 'Plaint (Order VII & Section 26)', 'Order VII Rules 1–18', 'Pleading initiating a civil suit, return, rejection & documents.', [
      branch('mm-pl-b1', 'Mandatory Particulars', 'O.7 R.1–8', 'What every plaint must state.', [
        { id: 'mm-pl-1', title: 'Core Clauses (R.1)', ref: 'O.7 R.1(a)–(i)', short: 'Court, parties, cause of action, jurisdiction, relief, valuation', detail: 'R.2 money suits; R.3 immovable property boundaries/survey nos.' },
        { id: 'mm-pl-2', title: 'Limitation Exemption & Documents', ref: 'O.7 R.6 & R.14', short: 'Must plead Sec. 14/18/19 exemption; file relied documents list', detail: 'Unproduced document needs Court leave under R.14(3).' }
      ]),
      branch('mm-pl-b2', 'Return vs Rejection', 'O.7 R.10 vs R.11', 'Jurisdictional return vs statutory rejection.', [
        { id: 'mm-pl-3', title: 'Return of Plaint (R.10)', ref: 'O.7 R.10, 10A & O.43 R.1(a)', short: 'Lack of territorial/pecuniary jurisdiction; de novo trial', detail: 'EXL Careers (2020): re-presentation starts de novo.' },
        { id: 'mm-pl-4', title: 'Rejection of Plaint (R.11)', ref: 'O.7 R.11–13 & Sec. 2(2)', short: '6 clauses (a)–(f); deemed decree; fresh plaint not barred (R.13)', detail: 'Dahiben (2020) & Sejal Glass (2018).' }
      ])
    ])
  },
  {
    id: 'mm-pleadings',
    title: 'Pleadings',
    cpcProvisions: 'Order VI Rules 1–18 & Order VIII',
    relatedExplainerId: 'pleadings',
    relatedPracticeTopicId: 'prac-pleadings',
    revisionNotes: [
      'O.6 R.1: Pleading = Plaint or Written Statement.',
      'O.6 R.2 Four Golden Rules: Plead material facts (facta probanda), not law, not evidence (facta probantia), concisely.',
      'O.6 R.4: Mandatory full particulars for fraud, misrepresentation, undue influence.'
    ],
    rootNode: makeRoot('mm-pld-root', 'Pleadings (Order VI)', 'Order VI Rules 1–18', 'Fundamental rules of drafting civil plaints & written statements.', [
      branch('mm-pld-b1', 'Four Golden Rules (R.2)', 'O.6 R.1–4', 'Facta probanda vs facta probantia.', [
        { id: 'mm-pld-1', title: 'Material Facts Only', ref: 'O.6 R.2(1)', short: 'Plead facta probanda, NOT evidence or law', detail: 'Foreign law & custom are facts and must be pleaded.' },
        { id: 'mm-pld-2', title: 'Particulars of Fraud (R.4)', ref: 'O.6 R.4', short: 'Dates & items mandatory for fraud/undue influence', detail: 'Vague plea of fraud is legally ineffective.' }
      ]),
      branch('mm-pld-b2', 'Verification, Striking Out & Amendment', 'O.6 R.14–18', 'Authentication and modification.', [
        { id: 'mm-pld-3', title: 'Signing & Affidavit Verification', ref: 'O.6 R.14–15', short: 'Signed by party & pleader; affidavit under R.15(4)', detail: 'Added by 1999 Amendment.' },
        { id: 'mm-pld-4', title: 'Striking Out (R.16) & Amendment (R.17)', ref: 'O.6 R.16–18', short: 'Strike scandalous/vexatious pleas; amend for real controversy', detail: 'Ram Sarup Gupta (1987): liberal construction of Indian pleadings.' }
      ])
    ])
  },
  {
    id: 'mm-rejection-plaint',
    title: 'Rejection of Plaint, Order VII Rule 11',
    cpcProvisions: 'Order VII Rules 11–13 & Section 2(2)',
    relatedExplainerId: 'rejection-of-plaint',
    relatedPracticeTopicId: 'prac-rejection-plaint',
    revisionNotes: [
      '6 statutory grounds: (a) no cause of action, (b) undervalued, (c) unstamped, (d) barred by law, (e) not duplicate, (f) R.9 default.',
      'Only plaint averments examined — written statement is strictly irrelevant.',
      'No partial rejection (Sejal Glass, 2018); Deemed decree (Sec. 2(2)); Fresh plaint allowed (R.13).'
    ],
    rootNode: makeRoot('mm-rej-root', 'Rejection of Plaint (Order VII Rule 11)', 'Order VII Rules 11–13', 'Threshold dismissal of defective or law-barred plaints.', [
      branch('mm-rej-b1', 'Six Statutory Grounds (a)–(f)', 'O.7 R.11', 'Substantive & procedural defects.', [
        { id: 'mm-rej-1', title: 'Clauses (a) & (d)', ref: 'O.7 R.11(a), (d)', short: 'No cause of action disclosed / Barred by law (Limitation, Sec. 80)', detail: 'Dahiben (2020): nip illusory clever-drafting suits in the bud.' },
        { id: 'mm-rej-2', title: 'Clauses (b), (c), (e), (f)', ref: 'O.7 R.11(b)–(f)', short: 'Valuation, stamp deficit, non-duplicate, R.9 failure', detail: 'Proviso restricts extension of time for (b) and (c).' }
      ]),
      branch('mm-rej-b2', 'Judicial Guardrails & Effect', 'O.7 R.12–13 & Sec. 2(2)', 'Whole plaint test & appellate status.', [
        { id: 'mm-rej-3', title: 'Plaint-Only & Whole-Plaint Rule', ref: 'Sejal Glass (2018)', short: 'Ignore WS; cannot reject plaint in part', detail: 'Can be invoked at any stage before judgment.' },
        { id: 'mm-rej-4', title: 'Deemed Decree & Fresh Plaint', ref: 'Sec. 2(2) & O.7 R.13', short: 'Appealable as First Appeal; does NOT bar fresh plaint', detail: 'Judge must record reasoned order under R.12.' }
      ])
    ])
  },
  {
    id: 'mm-stages-suit',
    title: 'Stages of Civil Suit',
    cpcProvisions: 'Orders IV–XXI CPC',
    relatedExplainerId: 'framing-of-issues',
    relatedPracticeTopicId: 'prac-framing-issues',
    revisionNotes: [
      'Sequence: Plaint (O.4/7) → Summons (O.5) → Appearance/WS (O.8/9) → First Hearing & ADR (O.10/Sec. 89) → Discovery/Admissions (O.11–13) → Issues (O.14) → Trial/Evidence (O.18) → Judgment & Decree (O.20) → Execution (O.21).',
      'Always check O.10 R.1A ADR before framing issues under O.14.'
    ],
    rootNode: makeRoot('mm-st-root', 'Stages of a Civil Suit (Plaint to Execution)', 'Orders IV–XXI CPC', 'End-to-end procedural lifecycle of a civil suit.', [
      branch('mm-st-b1', 'Stage 1: Institution & Pleadings', 'Orders IV–VIII', 'Plaint, Summons & Written Statement.', [
        { id: 'mm-st-1', title: 'Plaint & Registration', ref: 'Sec. 26, O.4, O.7', short: 'Duplicate plaint + affidavit + document list', detail: 'Scrutinised for O.7 R.10/11.' },
        { id: 'mm-st-2', title: 'Summons & Written Statement', ref: 'Sec. 27, O.5, O.8', short: 'Summons within 30d; WS in 30/90d (+ Set-off/Counter-claim)', detail: 'Defendant default leads to O.9 ex parte.' }
      ]),
      branch('mm-st-b2', 'Stage 2: Pre-Trial & Framing of Issues', 'Orders X–XIV', 'ADR check, discovery & issue settlement.', [
        { id: 'mm-st-3', title: 'First Hearing & Sec. 89 ADR', ref: 'O.10 R.1A–1C & Sec. 89', short: 'Admissions/denials + mandatory ADR consideration', detail: 'O.11 Discovery & O.12 R.6 Judgment on Admissions.' },
        { id: 'mm-st-4', title: 'Framing of Issues (O.14)', ref: 'O.14 R.1–5', short: 'Issues of fact & law; preliminary issue only on jurisdiction/bar', detail: 'Sathyanath v. Sarojamani (2022).' }
      ]),
      branch('mm-st-b3', 'Stage 3: Trial, Decree & Execution', 'Orders XVIII–XXI', 'Evidence, arguments, decree & enforcement.', [
        { id: 'mm-st-5', title: 'Trial & Arguments', ref: 'O.18 R.4', short: 'Chief examination by affidavit + cross-examination + arguments', detail: 'Judgment within 30–60 days (O.20 R.1).' },
        { id: 'mm-st-6', title: 'Decree & Execution', ref: 'O.20 R.6A & O.21', short: 'Decree within 15d; Execution petition within 12 yrs', detail: 'Rahul S. Shah (2021): 6-month execution target.' }
      ])
    ])
  }
];
