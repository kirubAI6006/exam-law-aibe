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
  ]),
  makeMap('cmm-const-structure', 'Constitutional Structure (25 Parts & 12 Schedules)', 'Preamble, Parts I–XXII & Schedules 1–12', 'con-constitutional-supremacy', 'cprac-basic-structure', [
    'Originally 395 Articles, 22 Parts, 8 Schedules; now 25 Parts (IVA, IXA, IXB, XIVA added; VII repealed) & 12 Schedules.',
    'Constitutional Supremacy + Functional Separation of Powers + Federalism.'
  ], [
    { id: 'cmm-cs-b1', title: 'Core Architecture', ref: 'Parts I–XXII', short: 'Preamble, Rights/Duties, Union/State Organs, Amendments.', items: [
      { id: 'cmm-cs-1', title: 'Preamble & Basic Structure', ref: 'Kesavananda (1973)', short: 'Sovereign, Socialist, Secular, Democratic, Republic', detail: 'Socialist, Secular & Integrity added by 42nd Amendment (1976).' },
      { id: 'cmm-cs-2', title: '12 Schedules Quick Map', ref: 'Schedules 1–12', short: '7th (Lists), 8th (22 Languages), 9th (Land), 10th (Defection), 11th/12th (Local Bodies)', detail: '9th–12th Schedules added by 1st, 52nd, 73rd, and 74th Amendments.' }
    ] }
  ]),
  makeMap('cmm-art14', 'Article 14: Equality & Reasonable Classification', 'Article 14', 'con-art-14', 'cprac-art14', [
    'Old Doctrine: Intelligible Differentia + Rational Nexus (Anwar Ali Sarkar, 1952).',
    'New Doctrine: Anti-Arbitrariness & Manifest Arbitrariness (Royappa, 1974; Shayara Bano, 2017).'
  ], [
    { id: 'cmm-a14-b1', title: 'Twin Pillars of Equality', ref: 'Art. 14', short: 'Classification test + Anti-arbitrariness.', items: [
      { id: 'cmm-a14-1', title: 'Reasonable Classification', ref: 'Anwar Ali Sarkar (1952)', short: 'Forbids class legislation; permits reasonable classification', detail: 'Even single-person class valid if special circumstances exist.' },
      { id: 'cmm-a14-2', title: 'Manifest Arbitrariness', ref: 'Shayara Bano (2017)', short: 'Strikes down capricious/irrational plenary legislation', detail: 'Part of Golden Triangle (14–19–21).' }
    ] }
  ]),
  makeMap('cmm-art21', 'Article 21: Life, Personal Liberty & Privacy', 'Article 21 & 21A', 'con-art-21', 'cprac-art21', [
    'Maneka Gandhi (1978): Fair, just & reasonable substantive due process.',
    'Puttaswamy (2017): Right to Privacy + 3-fold proportionality test; overruled ADM Jabalpur.'
  ], [
    { id: 'cmm-a21-b1', title: 'Substantive Due Process & Privacy', ref: 'Arts. 21 & 359', short: 'Non-suspendable even during National Emergency.', items: [
      { id: 'cmm-a21-1', title: 'Maneka Gandhi & Golden Triangle', ref: '(1978) 1 SCC 248', short: 'Overruled A.K. Gopalan narrow isolationism', detail: 'Procedure depriving liberty must pass Arts. 14 & 19.' },
      { id: 'cmm-a21-2', title: 'Puttaswamy 3-Fold Test', ref: '(2017) 10 SCC 1', short: 'Legality + Legitimate Aim + Proportionality', detail: 'Covers dignity, livelihood, environment, speedy trial, passive euthanasia.' }
    ] }
  ]),
  makeMap('cmm-art32', 'Article 32: Constitutional Remedies', 'Article 32', 'con-art-32', 'cprac-art32', [
    'Heart and soul of the Constitution; itself a Fundamental Right & Basic Structure.',
    'Direct access to SC for Part III enforcement via 5 writs.'
  ], [
    { id: 'cmm-a32-b1', title: 'Guarantee & Scope', ref: 'Art. 32(1)–(4)', short: 'FRs only vs Art. 226 wider scope.', items: [
      { id: 'cmm-a32-1', title: 'Romesh Thappar & L. Chandra Kumar', ref: '1950 & 1997', short: 'Direct SC access; judicial review is Basic Structure', detail: 'Daryao (1961): Art. 226 merits dismissal bars Art. 32 except Habeas Corpus.' }
    ] }
  ]),
  makeMap('cmm-union-exec', 'Union Executive (President, PM & Council of Ministers)', 'Articles 52–78 & 123', 'con-ordinance', 'cprac-union-exec', [
    'Art. 74: Binding aid & advice of Council of Ministers (1 return under 44th Amend.).',
    'Art. 75(1A): CoM capped at 15% of Lok Sabha (91st Amend.); Art. 123 Ordinances.'
  ], [
    { id: 'cmm-ue-b1', title: 'President & Cabinet', ref: 'Arts. 52–78', short: 'Executive power, pardoning (Art. 72) & Ordinances (Art. 123).', items: [
      { id: 'cmm-ue-1', title: 'Aid & Advice + Collective Responsibility', ref: 'Arts. 74 & 75', short: 'CoM collectively responsible to Lok Sabha', detail: 'Shamsher Singh (1974): President is constitutional head.' },
      { id: 'cmm-ue-2', title: 'Pardoning (72) & Ordinances (123)', ref: 'Arts. 72 & 123', short: 'Art. 72 covers death sentence & court-martial; Art. 123 max 6m+6w', detail: 'Krishna Kumar Singh (2017): no re-promulgation.' }
    ] }
  ]),
  makeMap('cmm-parliament', 'Parliament (Composition, Privileges & Bills)', 'Articles 79–122', 'con-parliament-procedure', 'cprac-parliament', [
    'President + Lok Sabha + Rajya Sabha (Art. 79); Quorum 1/10th (Art. 100); Privileges (Art. 105).',
    'Sita Soren (2024): No immunity for bribery under Art. 105(2).'
  ], [
    { id: 'cmm-par-b1', title: 'Houses, Quorum & Privileges', ref: 'Arts. 79–122', short: 'Legislative procedure, Money Bills & Joint Sitting.', items: [
      { id: 'cmm-par-1', title: 'Money Bills & Joint Sitting', ref: 'Arts. 108–110', short: 'LS primacy on Money Bills (14d); LS Speaker chairs Joint Sitting', detail: 'No Joint Sitting for Money Bills or Art. 368 Bills.' },
      { id: 'cmm-par-2', title: 'Privileges & Disqualification', ref: 'Arts. 102–105', short: 'President + ECI for Art. 102(1); Speaker for Tenth Schedule', detail: 'Sita Soren (2024) overruled P.V. Narasimha Rao.' }
    ] }
  ]),
  makeMap('cmm-state-exec', 'State Executive (Governor, CM & Council of Ministers)', 'Articles 153–167 & 213', 'con-ordinance', 'cprac-state-exec', [
    'Governor appointed by President (Art. 155); holds office during pleasure (Art. 156; B.P. Singhal, 2010).',
    'Art. 161 Pardoning (cannot pardon death sentence); Art. 200 Bill assent; Art. 213 Ordinances.'
  ], [
    { id: 'cmm-se-b1', title: 'Governor & State Cabinet', ref: 'Arts. 153–167, 200, 213', short: 'Aid & advice vs narrow constitutional discretion.', items: [
      { id: 'cmm-se-1', title: 'Discretion & Art. 200 Assent', ref: 'Nabam Rebia (2016) & Art. 200', short: 'Governor bound by Cabinet except express constitutional discretion', detail: 'Cannot sit indefinitely on Bills (State of Punjab v. Principal Secy, 2023).' },
      { id: 'cmm-se-2', title: 'Art. 161 vs Art. 72', ref: 'Art. 161', short: 'Governor cannot pardon death sentence or court-martial', detail: 'Can suspend, remit, or commute death sentence.' }
    ] }
  ]),
  makeMap('cmm-state-leg', 'State Legislature (Assembly & Council)', 'Articles 168–212', 'con-bills-joint-sitting', 'cprac-state-leg', [
    'Art. 169: Parliament creates/abolishes Legislative Council by simple majority upon Assembly special majority resolution.',
    'NO Joint Sitting in State Legislature (Assembly overrides Council after 3m + 1m = 4 months under Art. 197).'
  ], [
    { id: 'cmm-sl-b1', title: 'Bicameral States & Legislative Primacy', ref: 'Arts. 168–199', short: 'Assembly supremacy & absence of Joint Sitting.', items: [
      { id: 'cmm-sl-1', title: 'Art. 169 & Art. 197', ref: 'Arts. 169 & 197', short: 'Council can delay ordinary bill max 4 months (3m + 1m)', detail: 'Money Bill delay cap: 14 days (Art. 198).' }
    ] }
  ]),
  makeMap('cmm-sc', 'Supreme Court of India', 'Articles 124–147', 'con-art-142', 'cprac-sc', [
    'Original (131), Appellate (132–134), SLP (136), Review (137), Binding Law (141), Complete Justice (142), Advisory (143).'
  ], [
    { id: 'cmm-sc-b1', title: 'Jurisdictions of Supreme Court', ref: 'Arts. 124–147', short: 'Court of Record (129), Guardian of Constitution.', items: [
      { id: 'cmm-sc-1', title: 'Original (131), SLP (136) & Advisory (143)', ref: 'Arts. 131, 136, 143', short: 'Federal disputes; discretionary SLP; Presidential reference', detail: 'Art. 141 binds all courts in India.' },
      { id: 'cmm-sc-2', title: 'Review (137), Complete Justice (142) & Curative', ref: 'Arts. 137 & 142', short: 'Rupa Ashok Hurra (2002) & Shilpa Sailesh (2023)', detail: 'Collegium appointments under Art. 124(2).' }
    ] }
  ]),
  makeMap('cmm-hc', 'High Courts & Subordinate Judiciary', 'Articles 214–237', 'con-writ-jurisdiction', 'cprac-hc', [
    'Art. 215 Court of Record; Art. 226 Writs (wider than Art. 32); Art. 227 Superintendence; Arts. 233–235 Subordinate Courts.'
  ], [
    { id: 'cmm-hc-b1', title: 'High Court & Subordinate Courts Control', ref: 'Arts. 214–237', short: 'Writs, superintendence & judicial control over Civil Judges.', items: [
      { id: 'cmm-hc-1', title: 'Art. 226 vs Art. 227', ref: 'Radhey Shyam (2015)', short: 'Art. 226 writs; Art. 227 administrative & judicial superintendence', detail: 'Civil court judicial orders challenged under Art. 227.' },
      { id: 'cmm-hc-2', title: 'Subordinate Judiciary (Arts. 233–235)', ref: 'Arts. 233–235', short: 'District Judges (233); Civil Judges via PSC + HC (234); HC control (235)', detail: 'Directly relevant to TN Civil Judge service.' }
    ] }
  ]),
  makeMap('cmm-judicial-review', 'Judicial Review', 'Articles 13, 32, 226 & 227', 'con-judicial-review', 'cprac-art32', [
    'Basic Structure feature (L. Chandra Kumar, 1997; Minerva Mills, 1980).',
    'Tests legislative competence + Part III + Basic Structure.'
  ], [
    { id: 'cmm-jr-b1', title: 'Three Tiers of Judicial Review', ref: 'Arts. 13, 32, 226, 368', short: 'Legislation, Executive Action & Constitutional Amendments.', items: [
      { id: 'cmm-jr-1', title: 'Statutes & Amendments', ref: 'Art. 13 & Art. 368', short: 'Eclipse, Severability, Basic Structure', detail: 'I.R. Coelho (2007): 9th Schedule post-1973 reviewable.' },
      { id: 'cmm-jr-2', title: 'Administrative & Tribunal Review', ref: 'L. Chandra Kumar (1997)', short: 'Arts. 323A/323B tribunals cannot oust HC Art. 226/227 review', detail: 'Natural justice & Wednesbury/proportionality review.' }
    ] }
  ]),
  makeMap('cmm-emergency', 'Emergency Provisions (Part XVIII)', 'Articles 352–360', 'con-art-352', 'cprac-emergency', [
    'Art. 352 National (1m, special maj.); Art. 356 President’s Rule (2m, simple maj., max 3y); Art. 360 Financial (never proclaimed).',
    '44th Amendment: Armed rebellion, written Cabinet advice, Arts. 20 & 21 non-suspendable.'
  ], [
    { id: 'cmm-em-b1', title: 'Three Emergencies Compared', ref: 'Arts. 352, 356, 360', short: 'Grounds, approval windows & FR impact.', items: [
      { id: 'cmm-em-1', title: 'Art. 352 & Arts. 358–359', ref: '44th Amendment (1978)', short: 'Art. 19 auto-suspends ONLY on war/external aggression; Arts. 20–21 NEVER suspended', detail: 'Lok Sabha alone can revoke by simple majority.' },
      { id: 'cmm-em-2', title: 'Art. 356 & S.R. Bommai (1994)', ref: '(1994) 3 SCC 1', short: 'Judicial review, floor test, no premature dissolution', detail: 'Art. 360 Financial Emergency never invoked in India.' }
    ] }
  ]),
  makeMap('cmm-federalism', 'Federalism & Union-State Relations', 'Part XI & Seventh Schedule', 'con-federalism', 'cprac-federalism', [
    'Quasi-federal with cooperative tilt; Basic Structure (Bommai, 1994).',
    '5 exceptions for Parliament on State List: Arts. 249, 250, 252, 253, 356.'
  ], [
    { id: 'cmm-fed-b1', title: 'Legislative, Admin & Financial Federalism', ref: 'Parts XI & XII', short: 'Lists, Doctrines, GST Council & Finance Commission.', items: [
      { id: 'cmm-fed-1', title: 'Legislative Doctrines', ref: 'Arts. 245, 246, 254', short: 'Pith & Substance, Colourable Legislation, Territorial Nexus, Repugnancy', detail: 'Residuary power vests in Parliament (Art. 248).' },
      { id: 'cmm-fed-2', title: 'Fiscal & Cooperative Federalism', ref: 'Arts. 263, 279A, 280', short: 'Inter-State Council, GST Council (Mohit Minerals, 2022), Finance Commission', detail: 'States are co-equal constitutional partners.' }
    ] }
  ]),
  makeMap('cmm-const-bodies', 'Constitutional Bodies', 'Arts. 76, 148, 280, 315, 324, 338', 'con-federalism', 'cprac-const-bodies', [
    'ECI (324), CAG (148), UPSC/SPSC (315), Finance Commission (280), AG (76), Adv. Gen. (165), NCSC/NCST/NCBC (338/338A/338B).'
  ], [
    { id: 'cmm-cb-b1', title: 'Independent Safeguard Institutions', ref: 'Arts. 148, 280, 315, 324', short: 'Tenure security & removal parity with SC Judges.', items: [
      { id: 'cmm-cb-1', title: 'ECI (324) & CAG (148)', ref: 'Arts. 324 & 148', short: 'Guardian of free elections & Guardian of public purse', detail: 'CEC and CAG removed like SC Judge.' },
      { id: 'cmm-cb-2', title: 'UPSC (315), FC (280) & AG (76)', ref: 'Arts. 76, 280, 315', short: 'Merit recruitment, fiscal devolution & Union’s chief legal officer', detail: 'AG has right of audience in all courts & Parliament (no vote).' }
    ] }
  ]),
  makeMap('cmm-writs', 'Writ Jurisdiction & Constitutional Remedies', 'Articles 32 & 226', 'con-writ-jurisdiction', 'cprac-art32', [
    '5 Prerogative Writs: Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari.',
    'Whirlpool Corp (1998): 3 exceptions bypassing alternative remedy under Art. 226.'
  ], [
    { id: 'cmm-wr-b1', title: 'Five Writs Matrix', ref: 'Arts. 32 & 226', short: 'Liberty, Public Duty, Jurisdiction & Public Office.', items: [
      { id: 'cmm-wr-1', title: 'Habeas Corpus, Mandamus & Quo Warranto', ref: 'Arts. 32 & 226', short: 'Detention (public/private), Public statutory duty, Usurpation of office', detail: 'Quo Warranto requires no personal injury.' },
      { id: 'cmm-wr-2', title: 'Prohibition vs Certiorari', ref: 'Hari Vishnu Kamath (1955)', short: 'Prohibition prevents; Certiorari cures/quashes', detail: 'Radhey Shyam (2015): Civil court orders go under Art. 227.' }
    ] }
  ]),
  makeMap('cmm-union-state', 'Union-State Legislative Relations', 'Articles 245–255', 'con-art-254', 'cprac-art254', [
    'Territorial Nexus (245) + 7th Schedule (246) + Residuary (248) + Repugnancy (254).'
  ], [
    { id: 'cmm-us-b1', title: 'Conflict Resolution Doctrines', ref: 'Arts. 245–254', short: 'Pith & Substance, Occupied Field & Art. 254(2) Assent.', items: [
      { id: 'cmm-us-1', title: 'Art. 254(1) vs Art. 254(2)', ref: 'M. Karunanidhi (1979)', short: 'Concurrent List conflict; Presidential assent saves State law locally', detail: 'Parliament retains Proviso power to override later.' }
    ] }
  ]),
  makeMap('cmm-eci', 'Election Commission of India', 'Articles 324–329', 'con-basic-structure', 'cprac-const-bodies', [
    'Art. 324 superintends Parliament, State Legislature, President & VP elections (Local body elections = State Election Commission Art. 243K).',
    'Anoop Baranwal (2023) & CEC Appointment Act 2023.'
  ], [
    { id: 'cmm-eci-b1', title: 'Powers & Independence', ref: 'Arts. 324–329', short: 'Universal adult suffrage (Art. 326, 18 yrs via 61st Amend.).', items: [
      { id: 'cmm-eci-1', title: 'Art. 324 & Art. 329', ref: 'Arts. 324, 326, 329', short: 'Multi-member body; election disputes ONLY via election petition', detail: 'State Election Commission handles Panchayats/Municipalities.' }
    ] }
  ]),
  makeMap('cmm-fc', 'Finance Commission of India', 'Article 280 & Article 281', 'con-federalism', 'cprac-const-bodies', [
    'Quasi-judicial body constituted by President every 5 years (Chairman + 4 members).',
    'Recommends vertical & horizontal tax devolution + grants-in-aid (Art. 275); advisory recommendations laid before Parliament (Art. 281).'
  ], [
    { id: 'cmm-fc-b1', title: 'Composition & Mandate', ref: 'Arts. 280–281', short: 'Balancing fiscal federalism between Union & States.', items: [
      { id: 'cmm-fc-1', title: 'Tax Sharing & Grants', ref: 'Arts. 275 & 280', short: 'Net proceeds distribution + local body augmentation', detail: '16th Finance Commission chaired by Dr. Arvind Panagariya.' }
    ] }
  ])
];
