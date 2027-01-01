import type { VisualMindNode } from '../../types/visualLearning';
import type { CpcMindMapEntry } from '../cpc-learning-centre/types';

function stat(provision: string) {
  return {
    actName: 'Constitution of India',
    provision,
    lawVersion: 'Constitution of India (Current — up to 106th Amend.)',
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

export const CONSTITUTION_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('cmm-art368', 'Amendment of the Constitution (Article 368)', 'Article 368 & Art. 13(4)', 'con-art-368', 'cprac-art368', [
    'Special majority in each House separately (NO Joint Sitting).',
    '50% State ratification for federal clauses; President MUST assent (24th Amend.).',
    'Limited by Basic Structure Doctrine (Kesavananda, 1973; Minerva Mills, 1980).'
  ], [
    { id: 'cmm-368-b1', title: 'Three Types of Amendments', ref: 'Art. 368 & Art. 4', short: 'Simple, Special & Special + State Ratification.', items: [
      { id: 'cmm-368-1', title: 'Simple Majority (Outside Art. 368)', ref: 'Arts. 2–4, 169', short: 'New states, Legislative Councils', detail: 'Not deemed a Constitutional Amendment under Art. 368.' },
      { id: 'cmm-368-2', title: 'Special Majority + 50% States', ref: 'Art. 368(2) Proviso', short: '7th Schedule, SC/HC, Art. 54/55, Art. 368', detail: 'Requires ratification by at least half the State Legislatures.' }
    ] },
    { id: 'cmm-368-b2', title: 'Judicial Limits', ref: 'Kesavananda & Minerva Mills', short: 'Basic Structure & Art. 368(4)-(5) struck down.', items: [
      { id: 'cmm-368-3', title: 'Kesavananda Bharati (1973)', ref: '(1973) 4 SCC 225', short: '7:6 Bench — cannot destroy Basic Structure', detail: 'Overruled Golak Nath on FR amendability while introducing Basic Structure.' },
      { id: 'cmm-368-4', title: 'Minerva Mills (1980)', ref: '(1980) 3 SCC 625', short: 'Struck down 42nd Amend. Art. 368(4)–(5)', detail: 'Limited amending power is itself part of Basic Structure.' }
    ] }
  ]),
  makeMap('cmm-anti-defection', 'Anti-Defection Law (Tenth Schedule)', 'Tenth Schedule, Arts. 102(2) & 191(2)', 'con-anti-defection', 'cprac-anti-defection', [
    'Added by 52nd Amendment (1985); 1/3rd split deleted by 91st Amendment (2003).',
    'Speaker decides as Tribunal; judicial review upheld in Kihoto Hollohan (1992).',
    '2/3rd merger exception (Para 4); whip condonation window 15 days.'
  ], [
    { id: 'cmm-ad-b1', title: 'Disqualification Grounds', ref: 'Para 2', short: 'Party members, independents & nominated MPs/MLAs.', items: [
      { id: 'cmm-ad-1', title: 'Voluntarily Giving Up / Whip Violation', ref: 'Para 2(1)(a)–(b)', short: 'Inferred from conduct; 15-day condonation window', detail: 'Subhash Desai (2024): political party appoints whip.' },
      { id: 'cmm-ad-2', title: 'Independent & Nominated Rules', ref: 'Para 2(2)–(3)', short: 'Independent cannot join party; Nominated has 6 months', detail: 'Joining after 6 months triggers disqualification.' }
    ] },
    { id: 'cmm-ad-b2', title: 'Exceptions & Review', ref: 'Para 4, 5 & Kihoto Hollohan', short: '2/3rd merger & judicial review.', items: [
      { id: 'cmm-ad-3', title: '2/3rd Merger Only', ref: 'Para 4 (91st Amend.)', short: '1/3rd split abolished in 2003', detail: 'Speaker/Deputy Speaker exempt under Para 5.' },
      { id: 'cmm-ad-4', title: 'Kihoto Hollohan (1992)', ref: '1992 Supp (2) SCC 651', short: 'Struck down Para 7 bar; Speaker = Tribunal', detail: 'Keisham Meghachandra (2020): decide ideally within 3 months.' }
    ] }
  ]),
  makeMap('cmm-judges-appt', 'Appointment of Judges (Collegium Process)', 'Arts. 124(2), 217(1) & 222', 'con-collegium', 'cprac-collegium', [
    'SC elevation: CJI + 4 senior-most SC Judges; HC appointment: CJI + 2 senior-most SC Judges.',
    'Reiterated Collegium recommendation binds Union Government.'
  ], [
    { id: 'cmm-ja-b1', title: 'Step-by-Step Appointment Workflow', ref: 'MoP & Third Judges Case', short: 'Initiation → IB Check → Collegium → President.', items: [
      { id: 'cmm-ja-1', title: 'SC & HC Collegiums', ref: 'Third Judges (1998)', short: 'CJI + 4 (SC); CJI + 2 (HC)', detail: 'Two dissents in Collegium halt recommendation.' },
      { id: 'cmm-ja-2', title: 'Executive Return & Reiteration', ref: 'Second Judges (1993)', short: 'One return allowed; reiteration is binding', detail: 'Formal warrant issued by President under Art. 124/217.' }
    ] }
  ]),
  makeMap('cmm-basic-structure', 'Basic Structure Doctrine', 'Art. 368 & Ninth Schedule', 'con-basic-structure', 'cprac-basic-structure', [
    '24 April 1973 (Kesavananda Bharati, 13-Judge Bench 7:6).',
    'I.R. Coelho (2007): Post-24 April 1973 Ninth Schedule laws open to Basic Structure review.'
  ], [
    { id: 'cmm-bs-b1', title: 'Core Basic Structure Features', ref: 'Kesavananda to NJAC', short: 'Judicial review, Federalism, Secularism, Rule of Law.', items: [
      { id: 'cmm-bs-1', title: 'Supremacy, Secularism & Federalism', ref: 'Kesavananda & Bommai', short: 'Constitutional identity cannot be abrogated', detail: 'Includes Free & Fair Elections (Indira Nehru Gandhi, 1975).' },
      { id: 'cmm-bs-2', title: 'Judicial Independence & FR-DPSP Balance', ref: 'Minerva Mills & NJAC', short: '99th Amendment struck down (2015)', detail: 'L. Chandra Kumar (1997): Arts. 32 & 226 are Basic Structure.' }
    ] }
  ]),
  makeMap('cmm-citizenship', 'Citizenship under the Constitution', 'Part II (Arts. 5–11) & Act of 1955', 'con-citizenship', 'cprac-citizenship', [
    'Single citizenship; Art. 9 terminates citizenship on acquiring foreign citizenship.',
    'Art. 11 vests plenary citizenship law-making power in Parliament.'
  ], [
    { id: 'cmm-cit-b1', title: 'Constitutional vs Statutory Modes', ref: 'Arts. 5–11 & 1955 Act', short: '26 Jan 1950 commencement vs 5 statutory modes.', items: [
      { id: 'cmm-cit-1', title: 'Articles 5–8 & 9', ref: 'Arts. 5–9', short: 'Domicile, Pakistan migrants, PIOs; foreign acquisition bar', detail: 'Companies are NOT citizens (STC v. CTO, 1963).' },
      { id: 'cmm-cit-2', title: 'Citizenship Act, 1955', ref: 'Art. 11', short: 'Birth, Descent, Registration, Naturalisation, Territory', detail: 'Loss by Renunciation, Termination, Deprivation.' }
    ] }
  ]),
  makeMap('cmm-collegium', 'Collegium System', 'Arts. 124(2) & 217(1)', 'con-collegium', 'cprac-collegium', [
    'Four Judges Cases: 1981 (Executive) → 1993 (CJI+2) → 1998 (CJI+4) → 2015 (NJAC struck down).'
  ], [
    { id: 'cmm-col-b1', title: 'Evolution Across Four Judges Cases', ref: '1981–2015', short: 'From consultation to binding judicial concurrence.', items: [
      { id: 'cmm-col-1', title: '1st (1981) & 2nd (1993) Judges Cases', ref: 'S.P. Gupta & SCARA', short: 'Overruled executive primacy; created Collegium', detail: 'Consultation interpreted as concurrence of CJI + 2 senior judges.' },
      { id: 'cmm-col-2', title: '3rd (1998) & 4th / NJAC (2015)', ref: '(2016) 5 SCC 1', short: 'Expanded to CJI+4; invalidated 99th Amendment (4:1)', detail: 'Justice Chelameswar gave lone dissent in NJAC.' }
    ] }
  ]),
  makeMap('cmm-amend-process', 'Constitutional Amendment Process', 'Article 368(2)', 'con-art-368', 'cprac-art368', [
    'Either House → No prior President sanction → Special Majority in BOTH Houses separately → 50% States (if federal) → Mandatory Presidential Assent.'
  ], [
    { id: 'cmm-ap-b1', title: 'Stepwise Amendment Flow', ref: 'Art. 368(2)', short: 'Introduction → Passage → Ratification → Assent.', items: [
      { id: 'cmm-ap-1', title: 'Introduction & Passage', ref: 'Art. 368(2)', short: 'LS or RS (public or private member); NO Joint Sitting', detail: 'Each House must pass by majority of total strength + 2/3rd present & voting.' },
      { id: 'cmm-ap-2', title: 'Ratification & Assent', ref: '24th Amend. (1971)', short: '50% State Legislatures (simple majority) + mandatory assent', detail: 'President cannot withhold or return an Art. 368 Bill.' }
    ] }
  ]),
  makeMap('cmm-curative', 'Curative Petition', 'Arts. 137 & 142; SC Rules O.XLVIII', 'con-curative', 'cprac-curative', [
    'Created in Rupa Ashok Hurra (2002); filed ONLY after Review dismissal.',
    'Grounds: Natural Justice violation OR Judge bias; Senior Advocate certificate mandatory.'
  ], [
    { id: 'cmm-cur-b1', title: 'Mandatory Safeguards', ref: 'Rupa Ashok Hurra (2002)', short: 'Strict filter preventing endless litigation.', items: [
      { id: 'cmm-cur-1', title: 'Narrow Grounds & Certification', ref: '(2002) 4 SCC 388', short: 'Natural justice breach / bias + Senior Advocate certificate', detail: 'Must prove grounds were raised in dismissed Review Petition.' },
      { id: 'cmm-cur-2', title: 'Circulation Bench', ref: 'SC Rules O.XLVIII', short: '3 senior-most Judges + original Bench (in chambers)', detail: 'SC-only remedy; rare grant (DMRC, 2024).' }
    ] }
  ]),
  makeMap('cmm-dpsp', 'Directive Principles of State Policy', 'Part IV (Articles 36–51)', 'con-dpsp', 'cprac-dpsp', [
    'Irish model; non-justiciable (Art. 37) yet fundamental in governance.',
    'FR–DPSP balance is Basic Structure (Minerva Mills, 1980).'
  ], [
    { id: 'cmm-dp-b1', title: 'Three Ideological Streams', ref: 'Arts. 38–51', short: 'Socialistic, Gandhian & Liberal-Intellectual.', items: [
      { id: 'cmm-dp-1', title: 'Socialistic & Gandhian', ref: 'Arts. 38–43B, 40, 47', short: '39A Legal Aid, 40 Panchayats, 43B Co-ops', detail: 'Property Owners Assoc. (2024, 9-Judge): clarified Art. 39(b).' },
      { id: 'cmm-dp-2', title: 'Liberal-Intellectual', ref: 'Arts. 44, 48A, 50, 51', short: 'UCC (44), Environment (48A), Separation of Judiciary (50)', detail: 'Art. 50 underpins judicial independence in subordinate courts.' }
    ] }
  ]),
  makeMap('cmm-religion', 'Freedom of Religion (Articles 25–28)', 'Articles 25–28', 'con-religion', 'cprac-religion', [
    'Art. 25 individual freedom; Art. 26 denominational autonomy; Art. 27 no religious tax; Art. 28 educational institutions.',
    'Shirur Mutt (1954): Essential Religious Practices test.'
  ], [
    { id: 'cmm-rel-b1', title: 'Individual vs Denominational Rights', ref: 'Arts. 25–28', short: 'Subject to public order, morality, health & social reform.', items: [
      { id: 'cmm-rel-1', title: 'Art. 25 & ERP Test', ref: 'Shirur Mutt & Shayara Bano', short: 'Propagate ≠ forcible conversion (Rev. Stanislaus)', detail: 'State regulates secular administration under Art. 25(2)(a).' },
      { id: 'cmm-rel-2', title: 'Arts. 26, 27 & 28', ref: 'Arts. 26–28', short: 'Denominational institutions; fee allowed but not tax', detail: 'No religious instruction in wholly State-funded institutions.' }
    ] }
  ]),
  makeMap('cmm-free-speech', 'Freedom of Speech and Expression', 'Article 19(1)(a) & 19(2)', 'con-free-speech', 'cprac-free-speech', [
    'Citizens only; covers Press, RTI, Internet (Anuradha Bhasin), Silence.',
    '8 exhaustive grounds in Art. 19(2) — "public interest" is NOT one of them.'
  ], [
    { id: 'cmm-fs-b1', title: 'Protected Dimensions & 8 Grounds', ref: 'Art. 19(1)(a) & 19(2)', short: 'Shreya Singhal (2015): Discussion/Advocacy vs Incitement.', items: [
      { id: 'cmm-fs-1', title: 'Shreya Singhal & Anuradha Bhasin', ref: '(2015) 5 SCC 1 & (2020) 3 SCC 637', short: 'Struck down Sec. 66A; internet shutdowns must be proportionate', detail: 'Vague criminal speech laws cause unconstitutional chilling effect.' },
      { id: 'cmm-fs-2', title: 'Eight Art. 19(2) Grounds', ref: 'Art. 19(2)', short: 'Sovereignty, Security, Foreign Relations, Public Order, Decency, Contempt, Defamation, Incitement', detail: 'Public Order ≠ mere law and order (Ram Manohar Lohia).' }
    ] }
  ]),
  makeMap('cmm-fd', 'Fundamental Duties', 'Part IVA — Article 51A(a)–(k)', 'con-art-51a', 'cprac-fd', [
    '10 duties added by 42nd Amendment (1976, Swaran Singh Committee) + 11th duty 51A(k) by 86th Amendment (2002).'
  ], [
    { id: 'cmm-fd-b1', title: 'Scope & Judicial Role', ref: 'Art. 51A', short: 'Citizens-only non-justiciable duties aiding statutory interpretation.', items: [
      { id: 'cmm-fd-1', title: 'Key Clauses', ref: 'Art. 51A(a), (g), (h), (k)', short: 'Constitution/Flag, Environment (g), Scientific Temper (h), Education 6–14 (k)', detail: 'Voting & paying taxes are NOT in Art. 51A.' },
      { id: 'cmm-fd-2', title: 'Interpretive Weight', ref: 'AIIMS Students’ Union (2002)', short: 'Tests reasonableness of Art. 19 restrictions', detail: 'Enforced indirectly via statutes (Wildlife, Prevention of Insults Act).' }
    ] }
  ]),
  makeMap('cmm-fr', 'Fundamental Rights Overview', 'Part III (Articles 12–35)', 'con-fundamental-rights', 'cprac-fr', [
    '6 FR groups (Property moved to Art. 300A by 44th Amend.).',
    'Citizens-only: 15, 16, 19, 29, 30; Non-waivable (Basheshar Nath, 1959).'
  ], [
    { id: 'cmm-fr-b1', title: 'Six Fundamental Rights & Golden Triangle', ref: 'Arts. 14–32', short: 'Equality, Freedom, Exploitation, Religion, Culture, Remedies.', items: [
      { id: 'cmm-fr-1', title: 'Golden Triangle (14–19–21)', ref: 'Maneka Gandhi & Puttaswamy', short: 'Substantive due process & Right to Privacy', detail: 'Arts. 20 & 21 non-suspendable during Emergency.' },
      { id: 'cmm-fr-2', title: 'Horizontal Reach & Non-Waiver', ref: 'Kaushal Kishor (2023)', short: 'Arts. 19/21 can bind non-State actors; FRs non-waivable', detail: 'Art. 32 is the enforceable guarantee.' }
    ] }
  ]),
  makeMap('cmm-bill-law', 'How a Bill Becomes Law', 'Articles 107–111 & 117', 'con-bills-joint-sitting', 'cprac-art368', [
    'Ordinary Bill: Either House → 3 Readings → Other House (Joint Sitting Art. 108 if deadlocked >6m) → Presidential Assent (Art. 111).',
    'Money Bill (Art. 109–110): LS only → RS max 14 days → No Joint Sitting.'
  ], [
    { id: 'cmm-bl-b1', title: 'Ordinary vs Money vs Financial Bills', ref: 'Arts. 107–111', short: 'Procedure, lapsing rules & Presidential veto.', items: [
      { id: 'cmm-bl-1', title: 'Joint Sitting & Lapsing', ref: 'Arts. 107–108', short: 'LS Speaker presides (Art. 118(4)); RS-pending unpassed bill does NOT lapse', detail: 'Bill passed by LS and pending in RS lapses on LS dissolution.' },
      { id: 'cmm-bl-2', title: 'Presidential Assent (Art. 111)', ref: 'Art. 111', short: 'Assent, Withhold (Absolute), Return once (Suspensive), Pocket Veto', detail: 'Cannot return Money Bill or Art. 368 Amendment Bill.' }
    ] }
  ]),
  makeMap('cmm-part1', 'Part I: Union and Its Territory', 'Articles 1–4', 'con-art-1', 'cprac-part1', [
    'Art. 1 Union of States; Art. 2 Admission; Art. 3 Internal Reorganisation (simple majority); Art. 4 outside Art. 368.'
  ], [
    { id: 'cmm-p1-b1', title: 'Articles 1 to 4', ref: 'Part I', short: 'Indestructible Union of destructible States.', items: [
      { id: 'cmm-p1-1', title: 'Art. 3 Reorganisation', ref: 'Art. 3 & 4', short: 'Prior Presidential recommendation + State views (non-binding)', detail: 'In re Berubari (1960): ceding territory to foreign State needs Art. 368.' },
      { id: 'cmm-p1-2', title: 'In re Article 370 (2023)', ref: '2023 INSC 1058', short: 'Unanimously upheld Art. 370 abrogation & Ladakh UT', detail: 'Directed restoration of J&K statehood.' }
    ] }
  ]),
  makeMap('cmm-part3', 'Part III: Fundamental Rights & Judicial Review', 'Articles 12–35', 'con-art-12', 'cprac-part3', [
    'Art. 12 State + Art. 13 Review (Eclipse & Severability) + Arts. 14–32 Rights.'
  ], [
    { id: 'cmm-p3-b1', title: 'Gateway Articles (12 & 13)', ref: 'Arts. 12–13', short: 'State definition & unconstitutionality doctrines.', items: [
      { id: 'cmm-p3-1', title: 'Article 12 State', ref: 'Pradeep Kumar Biswas (2002)', short: 'Deep & pervasive financial/functional/admin control', detail: 'BCCI held NOT State under Art. 12 (Zee Telefilms, 2005).' },
      { id: 'cmm-p3-2', title: 'Article 13 Doctrines', ref: 'Bhikaji Narain & Chamarbaugwalla', short: 'Eclipse (dormant pre-1950 law) & Severability (partial strike-down)', detail: 'Art. 13(4) exempts Art. 368 amendments (subject to Basic Structure).' }
    ] }
  ]),
  makeMap('cmm-part4', 'Part IV: Directive Principles Structure', 'Articles 36–51', 'con-dpsp', 'cprac-part4', [
    'Art. 36 State; Art. 37 Non-justiciable; Arts. 38–51 Welfare Directives.'
  ], [
    { id: 'cmm-p4-b1', title: 'Welfare State Pillars', ref: 'Arts. 38–51', short: 'Economic justice, legal aid, UCC & judicial separation.', items: [
      { id: 'cmm-p4-1', title: 'Art. 39A & Art. 50', ref: 'Arts. 39A & 50', short: 'Equal justice & free legal aid; separation of judiciary', detail: 'Core judiciary-exam Articles.' },
      { id: 'cmm-p4-2', title: 'Art. 44 & Art. 48A', ref: 'Arts. 44 & 48A', short: 'Uniform Civil Code & environmental protection', detail: 'Read harmoniously with Art. 21.' }
    ] }
  ]),
  makeMap('cmm-part4a', 'Part IVA: Fundamental Duties Structure', 'Article 51A', 'con-art-51a', 'cprac-part4a', [
    'Single Article (51A) with 11 clauses (a)–(k); 42nd (1976) & 86th (2002) Amendments.'
  ], [
    { id: 'cmm-p4a-b1', title: '11 Citizen Duties', ref: 'Art. 51A(a)–(k)', short: 'Constitutional, environmental, cultural & educational duties.', items: [
      { id: 'cmm-p4a-1', title: '42nd & 86th Amendments', ref: '1976 & 2002', short: 'Swaran Singh Committee → 10 duties; 86th → 51A(k)', detail: 'Parents/guardians duty to educate children aged 6–14.' }
    ] }
  ]),
  makeMap('cmm-part5', 'Part V: The Union (Executive, Parliament & Judiciary)', 'Articles 52–151', 'con-parliament-procedure', 'cprac-art142', [
    'Union Executive (52–78) + Parliament (79–122) + Ordinances (123) + Supreme Court (124–147) + CAG (148–151).'
  ], [
    { id: 'cmm-p5-b1', title: 'Executive & Legislature', ref: 'Arts. 52–123', short: 'President, PM/CoM (74–75), Privileges (105), Ordinances (123).', items: [
      { id: 'cmm-p5-1', title: 'Aid & Advice + Privileges', ref: 'Arts. 74 & 105', short: 'Binding Cabinet advice (42nd/44th); Sita Soren (2024) no bribery immunity', detail: '91st Amendment caps CoM at 15% of Lok Sabha strength.' },
      { id: 'cmm-p5-2', title: 'Supreme Court & CAG', ref: 'Arts. 124–151', short: 'Original (131), SLP (136), Review (137), Complete Justice (142), CAG (148)', detail: 'Art. 141 makes SC law binding on all courts in India.' }
    ] }
  ]),
  makeMap('cmm-pil', 'Public Interest Litigation (PIL) & Writ Process', 'Articles 32 & 226', 'con-art-32', 'cprac-art32', [
    'Relaxed locus standi (S.P. Gupta, 1981; Hussainara Khatoon, 1979); epistolary jurisdiction.',
    'Five writs: Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari.'
  ], [
    { id: 'cmm-pil-b1', title: 'PIL Workflow & Five Writs', ref: 'Arts. 32 & 226', short: 'Bona fide public interest → Writ scrutiny → Continuing Mandamus.', items: [
      { id: 'cmm-pil-1', title: 'Locus Standi & Safeguards', ref: 'Balwant Singh Chaufal (2010)', short: 'Verify bona fides; exemplary costs for frivolous PILs', detail: 'Cannot be used for private/political publicity.' },
      { id: 'cmm-pil-2', title: 'Five Prerogative Writs', ref: 'Arts. 32(2) & 226', short: 'Habeas Corpus (detention), Mandamus (duty), Prohibition/Certiorari (jurisdiction), Quo Warranto (office)', detail: 'Art. 226 covers FRs + any other legal right.' }
    ] }
  ]),
  makeMap('cmm-pres-elec', 'President Election Process', 'Articles 54, 55, 58, 61 & 71', 'con-parliament-procedure', 'cprac-art368', [
    'Electoral College (Art. 54): ONLY ELECTED MPs (LS + RS) + ELECTED MLAs of States & Delhi/Puducherry (NO nominated members, NO MLCs).',
    'Proportional Representation by Single Transferable Vote (secret ballot); disputes decided exclusively by SC (Art. 71).'
  ], [
    { id: 'cmm-pe-b1', title: 'Electoral College & Impeachment Contrast', ref: 'Arts. 54, 55, 61, 71', short: 'Who votes in election vs who votes in impeachment.', items: [
      { id: 'cmm-pe-1', title: 'Election (Art. 54)', ref: 'Art. 54 & 55', short: 'Elected MPs + Elected MLAs ONLY (no nominated / no MLCs)', detail: 'Uniformity of representation across States and parity with Parliament.' },
      { id: 'cmm-pe-2', title: 'Impeachment (Art. 61) & Disputes (Art. 71)', ref: 'Arts. 61 & 71', short: 'ALL MPs (including nominated) vote in impeachment; MLAs do NOT; SC decides election disputes', detail: 'Impeachment requires 2/3rd of TOTAL membership of each House.' }
    ] }
  ])
];
