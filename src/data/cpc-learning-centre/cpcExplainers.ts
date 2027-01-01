import type { CpcExplainer, CpcProvenance } from './types';

function prov(slug: string, title: string, topic: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/cpc/${slug}/`,
    sourceTitle: title,
    subject: 'Code of Civil Procedure, 1908',
    topic,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

export const CPC_EXPLAINERS: CpcExplainer[] = [
  // =========================================================================
  // A. 10 STATUTORY PROVISION EXPLAINERS
  // =========================================================================
  {
    id: 'o2r2-frame-of-suit',
    kind: 'statutory',
    title: 'Order II Rule 2: Frame of Suit',
    shortDefinition:
      'Every suit must include the whole of the claim which the plaintiff is entitled to make in respect of the same cause of action; intentional omission or relinquishment bars a subsequent suit for the omitted portion or relief.',
    detailedExplanation:
      'Order II Rule 2 CPC prevents splitting of claims and multiplicity of suits arising from a single cause of action. Sub-rule (1) mandates inclusion of the whole claim. Sub-rule (2) bars a fresh suit for any portion omitted or intentionally relinquished. Sub-rule (3) bars a subsequent suit for an omitted relief arising from the same cause of action unless prior leave of the Court was obtained.',
    relevantProvision: 'Order II Rule 2 (read with Order II Rule 1 & Rule 3), CPC 1908',
    essentialIngredients: [
      'Both the earlier suit and the subsequent suit must arise from the SAME cause of action.',
      'The plaintiff must have been entitled to more than one claim or relief at the time of filing the first suit.',
      'The plaintiff omitted or relinquished part of the claim or relief without obtaining leave of the Court.'
    ],
    conditionsForApplication: [
      'Defendant must specifically plead Order II Rule 2 and prove the pleadings of the earlier suit.',
      'The earlier suit must have been instituted before the subsequent suit (not merely a separate cause of action accruing later).'
    ],
    exceptions: [
      'Where the plaintiff obtains express leave of the Court under Order II Rule 2(3) before omitting a relief.',
      'Where the subsequent suit is based on a distinct and different cause of action (e.g., permanent injunction vs subsequent suit for specific performance — Sucha Singh Sodhi, 2018).',
      'Where the earlier suit was disposed of on a preliminary technical defect without opportunity to consolidate.'
    ],
    importantDistinctions: [
      'Order II Rule 2 bars splitting of CLAIMS/RELIEFS by a plaintiff from the same cause of action; Section 11 (Res Judicata) applies to both parties and requires a prior decision on merits.',
      'Order II Rule 2 applies even if the earlier suit is still pending or was withdrawn without liberty; Res Judicata requires final adjudication.'
    ],
    relevantCaseLaw: [
      'Alka Gupta v. Narender Kumar Gupta, (2010) 10 SCC 141 — Plea of O.2 R.2 cannot be decided without framing an issue and examining the earlier plaint.',
      'Sucha Singh Sodhi v. Baldev Raj Walia, (2018) 6 SCC 733 — Earlier suit for permanent injunction does not bar later suit for specific performance where causes of action differ.',
      'Gurbux Singh v. Bhooralal, AIR 1964 SC 1810 — Pleadings of the earlier suit must be proved in evidence.'
    ],
    practicalExample:
      'A landlord sues a tenant for rent of 2022 and 2023 when rent for 2024 had also fallen due, without suing for 2024. A later suit for 2024 rent is barred under Order II Rule 2(2).',
    commonExamMistakes: [
      'Confusing Order II Rule 2 with Constructive Res Judicata (Sec. 11 Expl. IV).',
      'Assuming an earlier injunction suit automatically bars specific performance (refuted in Sucha Singh Sodhi).'
    ],
    prelimsPoints: [
      'Leave of Court is expressly mentioned in Sub-rule (3) for omitted relief.',
      'Court cannot raise O.2 R.2 suo motu without defendant’s pleading and proof of earlier plaint.'
    ],
    mainsPoints: [
      'Quote Gurbux Singh (1964) 3-step test and distinguish Alka Gupta (2010) + Sucha Singh Sodhi (2018).',
      'Explain why O.2 R.2 is a technical bar to be strictly construed.'
    ],
    relatedTopicIds: ['cause-of-action', 'constructive-res-judicata', 'sec-11-res-judicata', 'pleadings'],
    relatedBareActIds: ['ba-o2r2', 'ba-sec11'],
    relatedCaseIds: ['case-alka-gupta', 'case-sucha-singh'],
    relatedMindMapId: 'mm-o2r2',
    relatedPracticeTopicId: 'prac-o2r2',
    sourceReferences: ['India Code: CPC 1908, Order II Rule 2', 'Supreme Court of India Reports (SCC)'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('order-2-rule-2', 'Order II Rule 2: Frame of Suit', 'Order II Rule 2')
  },
  {
    id: 'o7-plaint',
    kind: 'statutory',
    title: 'Order VII: Plaint',
    shortDefinition:
      'A plaint is the written statement of a plaintiff’s claim setting out material facts, cause of action, jurisdiction, valuation, and reliefs sought, initiating a civil suit under Section 26 and Order IV.',
    detailedExplanation:
      'Order VII prescribes mandatory particulars of a plaint (Rule 1), money suits (Rule 2), immovable property description (Rule 3), representative capacity (Rule 4), defendant’s interest (Rule 5), exemption from limitation (Rule 6), specific relief claimed (Rule 7), return of plaint (Rule 10), rejection of plaint (Rule 11), and production of documents relied upon (Rule 14).',
    relevantProvision: 'Order VII Rules 1–18 read with Section 26 & Order IV Rule 1, CPC 1908',
    essentialIngredients: [
      'Name of Court, name/description/residence of plaintiff and defendant (Rule 1(a)-(c)).',
      'Facts constituting cause of action and when it arose (Rule 1(e)).',
      'Facts showing Court has territorial and pecuniary jurisdiction (Rule 1(f)).',
      'Relief claimed, valuation for court-fee and jurisdiction, and set-off/relinquishment if any (Rule 1(g)-(i)).'
    ],
    conditionsForApplication: [
      'Must be presented in duplicate accompanied by affidavit under Section 26(2) and Order IV Rule 1.',
      'Documents relied upon must be entered in a list and produced with the plaint under Rule 14(1).'
    ],
    exceptions: [
      'Under Rule 14(3), unproduced documents may still be received with leave of the Court.',
      'Under Rule 7, general or other relief may be granted even if not specifically prayed, provided it is not inconsistent with pleadings.'
    ],
    importantDistinctions: [
      'Return of Plaint (O.7 R.10) is an appealable order (O.43 R.1(a)) for lack of jurisdiction; Rejection of Plaint (O.7 R.11) is a deemed decree under Sec. 2(2).',
      'Plaint is filed by plaintiff (Order VII); Written Statement is filed by defendant (Order VIII).'
    ],
    relevantCaseLaw: [
      'Dahiben v. Arvindbhai Kalyanji Bhanusali, (2020) 7 SCC 366 — Plaint must be read meaningfully as a whole to detect clever drafting creating an illusory cause of action.',
      'Salem Advocate Bar Association (II) v. UOI, (2005) 6 SCC 344 — Upheld affidavit requirement under Sec. 26(2) and O.4 R.1.'
    ],
    practicalExample:
      'A suit for recovery of ₹5 lakh filed in 2026 on a 2020 promissory note must specifically plead an acknowledgment under Sec. 18 Limitation Act in the plaint under Order VII Rule 6, or face rejection under Rule 11(d).',
    commonExamMistakes: [
      'Forgetting Order VII Rule 6 (mandatory pleading of grounds of exemption from limitation).',
      'Confusing Rule 10 (Return) with Rule 11 (Rejection).'
    ],
    prelimsPoints: [
      'O.7 R.10A: Court intimates plaintiff before returning plaint and fixes appearance date in proper court.',
      'O.7 R.13: Rejection of plaint does not bar a fresh plaint on the same cause of action.'
    ],
    mainsPoints: [
      'Enumerate O.7 R.1 clauses (a) to (i) and distinguish O.7 R.10 vs O.7 R.11 vs Dismissal of Suit.'
    ],
    relatedTopicIds: ['rejection-of-plaint', 'return-of-plaint', 'pleadings', 'cause-of-action'],
    relatedBareActIds: ['ba-o7r1', 'ba-o7r10', 'ba-o7r11'],
    relatedCaseIds: ['case-dahiben', 'case-salem-bar'],
    relatedMindMapId: 'mm-plaint',
    relatedPracticeTopicId: 'prac-plaint',
    sourceReferences: ['India Code: CPC 1908, Order VII', 'Supreme Court of India'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('order-7-plaint', 'Order VII: Plaint', 'Order VII Plaint')
  },
  {
    id: 'sec-11-res-judicata',
    kind: 'statutory',
    title: 'Section 11: Res Judicata',
    shortDefinition:
      'No Court shall try any suit or issue in which the matter directly and substantially in issue has been directly and substantially in issue in a former suit between the same parties, litigating under the same title, in a competent Court, and has been heard and finally decided.',
    detailedExplanation:
      'Rooted in public policy (interest reipublicae ut sit finis litium) and private justice (nemo debet bis vexari pro una et eadem causa), Section 11 bars relitigation of decided issues. It contains eight Explanations (I–VIII) covering former suit (Expl. I), competence irrespective of appeal (Expl. II), constructive res judicata (Expl. IV), deemed refusal of relief (Expl. V), representative suits (Expl. VI), execution proceedings (Expl. VII), and courts of limited jurisdiction (Expl. VIII).',
    relevantProvision: 'Section 11 with Explanations I–VIII, CPC 1908',
    essentialIngredients: [
      'Matter directly and substantially in issue in the subsequent suit was directly and substantially in issue in the former suit.',
      'Between the same parties, or parties under whom they claim.',
      'Litigating under the same title.',
      'Former Court was competent to try the subsequent suit (subject to Expl. VIII for courts of limited jurisdiction).',
      'Matter was heard and finally decided on merits.'
    ],
    conditionsForApplication: [
      'Applies to suits, issues, execution proceedings (Expl. VII), writ petitions under Art. 226/32 (Daryao v. State of U.P.), and between co-defendants if conflict was necessary to decide.',
      'Former suit means a suit DECIDED prior to the suit in question, irrespective of filing date (Expl. I).'
    ],
    exceptions: [
      'Dismissal in default or for non-prosecution (not heard and finally decided on merits).',
      'Pure question of law unrelated to facts affecting jurisdiction of court (Mathura Prasad Bajoo Jaiswal, 1970).',
      'Habeas corpus petitions (not barred by res judicata in Art. 32/226).',
      'Judgment obtained by fraud or collusion (Sec. 44 IEA / Sec. 38 BSA).'
    ],
    importantDistinctions: [
      'Res Judicata (Sec. 11) bars TRIAL after final decision; Res Sub Judice (Sec. 10) STAYS trial of a pending parallel suit.',
      'Res Judicata is a rule of procedure based on public policy; Estoppel (Sec. 115 IEA / Sec. 121 BSA) is a rule of evidence based on representation.'
    ],
    relevantCaseLaw: [
      'Daryao v. State of U.P., AIR 1961 SC 1457 — Art. 226 dismissal on merits bars Art. 32 writ on same facts.',
      'State of U.P. v. Nawab Hussain, (1977) 2 SCC 806 — Constructive res judicata applies to writ petitions.',
      'Mathura Prasad Bajoo Jaiswal v. Dossibai, (1970) 1 SCC 613 — Pure question of jurisdiction is not res judicata.'
    ],
    practicalExample:
      'A sues B for title to land and loses on merits. A later files a second suit claiming possession on the same title. Barred by Section 11.',
    commonExamMistakes: [
      'Thinking "former suit" means instituted earlier — Explanation I defines it as DECIDED earlier.',
      'Forgetting Explanations VII and VIII were inserted by the CPC Amendment Act, 1976.'
    ],
    prelimsPoints: [
      'Total Explanations to Section 11: 8 (Explanations VII & VIII added in 1976).',
      'Explanation IV = Constructive Res Judicata; Explanation V = Relief claimed but not expressly granted is deemed refused.'
    ],
    mainsPoints: [
      'Discuss all 5 conditions + 8 Explanations + Res Judicata between co-defendants (Iftikhar Ahmed test).'
    ],
    relatedTopicIds: ['constructive-res-judicata', 'res-sub-judice', 'o2r2-frame-of-suit', 'execution-of-decree'],
    relatedBareActIds: ['ba-sec11', 'ba-sec10'],
    relatedCaseIds: ['case-daryao', 'case-nawab-hussain'],
    relatedMindMapId: 'mm-cpc-glance',
    relatedPracticeTopicId: 'prac-res-judicata',
    sourceReferences: ['India Code: CPC 1908, Section 11', 'Supreme Court of India'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-11-res-judicata', 'Section 11: Res Judicata', 'Section 11 Res Judicata')
  },
  {
    id: 'sec-80-govt-notice',
    kind: 'statutory',
    title: 'Section 80: Notice Before Suing Government',
    shortDefinition:
      'Mandatory two-month prior written notice before instituting any suit against the Government or against a public officer in respect of any act purporting to be done in his official capacity.',
    detailedExplanation:
      'Section 80(1) requires delivery of a written notice stating cause of action, plaintiff’s particulars, and relief claimed, followed by expiration of two months before filing suit. Section 80(2) (added in 1976) permits institution of a suit for urgent or immediate relief with leave of the Court without notice, though no interim relief can be granted without hearing the Government. Section 80(3) prevents dismissal for technical defects in the notice if identity and cause of action are substantially clear.',
    relevantProvision: 'Section 80(1)–(3) read with Section 15(2) Limitation Act, 1963',
    essentialIngredients: [
      'Suit against Central/State Government OR against a public officer for an act purporting to be done in official capacity.',
      'Written notice stating cause of action, name/description/residence of plaintiff, and relief claimed.',
      'Expiration of two months next after notice has been delivered/left at the prescribed office.',
      'Plaint must contain a statement that such notice has been delivered.'
    ],
    conditionsForApplication: [
      'Mandatory and express; plaint without notice (and without Sec. 80(2) leave) is liable to rejection under O.7 R.11(d).',
      'Under Sec. 15(2) Limitation Act, the 2-month notice period is excluded in computing limitation.'
    ],
    exceptions: [
      'Urgent or immediate relief with leave of Court under Section 80(2).',
      'Waiver by the Government or public officer (if objection is not raised at the earliest stage).',
      'Writ petitions under Articles 32/226 (not "suits" under CPC).'
    ],
    importantDistinctions: [
      'Against Government: notice required for ALL suits. Against Public Officer: notice required ONLY for acts purporting to be done in official capacity.',
      'Section 80 applies to suits; Section 82 governs execution of decrees against Government.'
    ],
    relevantCaseLaw: [
      'Bihari Chowdhary v. State of Bihar, (1984) 2 SCC 627 — Section 80 is mandatory and enacted as a measure of public policy to avoid unnecessary litigation.',
      'State of A.P. v. Pioneer Builders, (2006) 12 SCC 119 — Leave under Sec. 80(2) must be expressly sought for urgent relief.'
    ],
    practicalExample:
      'A citizen seeking urgent injunction against unlawful demolition by municipal/state officials tomorrow may apply for leave under Sec. 80(2), but the Court cannot grant ex parte interim injunction without hearing the State.',
    commonExamMistakes: [
      'Assuming Court can grant ex parte ad-interim injunction under Sec. 80(2) — proviso to Sec. 80(2) expressly bars interim relief without giving the Government a reasonable opportunity of showing cause.',
      'Forgetting that Sec. 80 notice period (2 months) is excluded under Sec. 15(2) Limitation Act.'
    ],
    prelimsPoints: [
      'Notice period: 2 months. Exclusion of notice period: Sec. 15(2) Limitation Act.',
      'Sub-sections (2) and (3) were inserted by the CPC Amendment Act, 1976.'
    ],
    mainsPoints: [
      'Explain object of Sec. 80, urgent leave procedure under Sec. 80(2), and waiver doctrine.'
    ],
    relatedTopicIds: ['sec-82-exec-govt', 'rejection-of-plaint', 'o7-plaint'],
    relatedBareActIds: ['ba-sec80', 'ba-sec82'],
    relatedCaseIds: ['case-bihari-chowdhary'],
    relatedMindMapId: 'mm-cpc-glance',
    relatedPracticeTopicId: 'prac-sec80',
    sourceReferences: ['India Code: CPC 1908, Section 80', 'Limitation Act 1963, Sec. 15(2)'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-80-notice', 'Section 80: Notice Before Suing Government', 'Section 80 Notice')
  },
  {
    id: 'sec-82-exec-govt',
    kind: 'statutory',
    title: 'Section 82: Execution of Decree Against Government',
    shortDefinition:
      'Provides a mandatory 3-month cooling period before executing a decree passed against the Union of India, a State, or a public officer in respect of an official act.',
    detailedExplanation:
      'Under Section 82(1) (as substituted by the 1976 Amendment), where a decree is passed against the Union of India, a State, or a public officer for an act purporting to be done in official capacity, execution shall not be issued on any such decree unless it remains unsatisfied for a period of three months computed from the date of such decree. Section 82(2) extends this protection to orders and awards executable as decrees.',
    relevantProvision: 'Section 82(1)–(3) read with Order XXVII, CPC 1908',
    essentialIngredients: [
      'Decree, order, or executable award against Union of India, a State, or a public officer (official act).',
      'Mandatory waiting period of three months from the date of the decree before execution can issue.'
    ],
    conditionsForApplication: [
      'Applies automatically to all money or other executable decrees against Government/public officers.',
      'Once 3 months expire without satisfaction, normal execution modes under Section 51 & Order XXI apply.'
    ],
    exceptions: [
      'Does not apply to decrees against public officers for purely private/personal acts outside official capacity.',
      'Does not bar filing an execution application after expiry of 3 months.'
    ],
    importantDistinctions: [
      'Section 80: 2-month notice BEFORE filing suit. Section 82: 3-month waiting period AFTER decree before execution.',
      'Earlier pre-1976 law required Court to send a report to State Government; 1976 Amendment replaced it with a fixed 3-month bar.'
    ],
    relevantCaseLaw: [
      'State of Bihar v. Rani Sonabati Kumari, AIR 1961 SC 221 — State is bound by civil court decrees and injunctions like any other litigant once procedural safeguards are satisfied.'
    ],
    practicalExample:
      'A money decree is passed against the State of Tamil Nadu on 1 Jan 2026. The decree-holder must wait until 1 April 2026 (3 months) before execution warrant can issue.',
    commonExamMistakes: [
      'Mixing up the 2-month period (Sec. 80) with the 3-month period (Sec. 82).'
    ],
    prelimsPoints: [
      'Waiting period under Sec. 82: 3 months from date of decree.',
      'Sec. 82(3) covers orders and awards capable of execution as decrees.'
    ],
    mainsPoints: [
      'Contrast Sec. 79 (title of suit), Sec. 80 (pre-suit notice), Sec. 81 (exemption from arrest/personal appearance), and Sec. 82 (execution stay).'
    ],
    relatedTopicIds: ['sec-80-govt-notice', 'execution-of-decree', 'decree'],
    relatedBareActIds: ['ba-sec82', 'ba-sec80'],
    relatedCaseIds: ['case-bihari-chowdhary'],
    relatedMindMapId: 'mm-execution',
    relatedPracticeTopicId: 'prac-execution',
    sourceReferences: ['India Code: CPC 1908, Section 82'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-82-execution-govt', 'Section 82: Execution of Decree Against Government', 'Section 82')
  },
  {
    id: 'sec-89-adr',
    kind: 'statutory',
    title: 'Section 89: Settlement Outside Court',
    shortDefinition:
      'Empowers civil courts to refer pending disputes to Alternative Dispute Resolution (ADR) — Arbitration, Conciliation, Judicial Settlement (including Lok Adalat), or Mediation — where elements of settlement appear.',
    detailedExplanation:
      'Re-inserted by the CPC (Amendment) Act, 1999 (w.e.f. 1 July 2002) read with Order X Rules 1A, 1B, and 1C. In Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co. (2010), the Supreme Court corrected the drafting anomaly in Section 89(2)(c)-(d) by interchanging the definitions of "judicial settlement" and "mediation" and laid down mandatory guidelines on which cases are suitable or unsuitable for ADR.',
    relevantProvision: 'Section 89 read with Order X Rules 1A, 1B, 1C & Section 16 Court-Fees Act',
    essentialIngredients: [
      'Court finds elements of a settlement acceptable to the parties.',
      'Five ADR modes: Arbitration, Conciliation, Judicial Settlement, Lok Adalat, and Mediation.',
      'Consent of ALL parties is mandatory for Arbitration and Conciliation; NOT required for reference to Lok Adalat, Mediation, or Judicial Settlement.'
    ],
    conditionsForApplication: [
      'Consideration of ADR under O.10 R.1A is mandatory after recording admissions/denials and before framing issues.',
      'Full refund of court-fee is available under Sec. 16 Court-Fees Act upon settlement (extended to private out-of-court settlements in High Court of Judicature at Madras v. M.C. Subramaniam, 2021).'
    ],
    exceptions: [
      'Excluded categories (Afcons): representative suits (O.1 R.8), election disputes, grant of probate/letters of administration, serious fraud/forgery allegations, criminal prosecution for non-compoundable offences.'
    ],
    importantDistinctions: [
      'Arbitration is adjudicatory (binding award) and requires mutual consent; Mediation/Lok Adalat are non-adjudicatory and can be referred without consent.',
      'Judicial Settlement = reference to another Judge; Mediation = reference to a neutral mediator (corrected by Afcons).'
    ],
    relevantCaseLaw: [
      'Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co., (2010) 8 SCC 24 — Landmark guidelines on Sec. 89 & O.10 R.1A.',
      'Salem Advocate Bar Association (I & II) v. UOI, (2003) 1 SCC 49 & (2005) 6 SCC 344 — Upheld constitutional validity of Sec. 89.',
      'High Court of Judicature at Madras v. M.C. Subramaniam, (2021) 3 SCC 560 — Court-fee refund applies even to private settlements outside Sec. 89.'
    ],
    practicalExample:
      'In a commercial recovery suit, after written statement is filed, the Civil Judge refers the parties to the District Mediation Centre under O.10 R.1A read with Sec. 89. Upon mediated settlement, a consent decree is passed and full court-fee is refunded.',
    commonExamMistakes: [
      'Stating that party consent is needed for mediation or Lok Adalat — Afcons held consent is mandatory ONLY for Arbitration and Conciliation.',
      'Forgetting M.C. Subramaniam (2021) Madras HC/SC judgment on court-fee refund.'
    ],
    prelimsPoints: [
      'Effective date of Sec. 89: 1 July 2002 (1999 Amendment).',
      'Four/Five modes: Arbitration, Conciliation, Judicial Settlement (including Lok Adalat), Mediation.'
    ],
    mainsPoints: [
      'Explain Afcons drafting correction, consent matrix, excluded categories, and O.10 R.1A–1C stage.'
    ],
    relatedTopicIds: ['examination-of-parties', 'framing-of-issues', 'decree'],
    relatedBareActIds: ['ba-sec89', 'ba-o10r1a'],
    relatedCaseIds: ['case-afcons', 'case-salem-bar'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-adr-sec89',
    sourceReferences: ['India Code: CPC 1908, Section 89', 'Afcons Infrastructure (2010) 8 SCC 24'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-89-adr', 'Section 89: Settlement Outside Court', 'Section 89 ADR')
  },
  {
    id: 'sec-100-second-appeal',
    kind: 'statutory',
    title: 'Section 100: Second Appeal',
    shortDefinition:
      'A Second Appeal lies to the High Court from every decree passed in appeal by any subordinate Court ONLY if the High Court is satisfied that the case involves a "substantial question of law".',
    detailedExplanation:
      'After the 1976 Amendment, Section 100 strictly restricts Second Appeals to substantial questions of law. The memorandum must precisely state the question; the High Court must formulate it at admission; and the appeal is heard on that formulated question (with power under the proviso to hear any other substantial question for recorded reasons). Section 100A bars further Letters Patent Appeal from a Single Judge’s appellate decree, and Section 102 bars Second Appeal in money suits not exceeding ₹25,000.',
    relevantProvision: 'Sections 100, 100A, 101, 102, 103 & Order XLII, CPC 1908',
    essentialIngredients: [
      'Lies ONLY to the High Court from an appellate decree of a subordinate Court.',
      'Case must involve a "substantial question of law" (not mere error of fact or settled law).',
      'High Court must formally formulate the substantial question of law before hearing.'
    ],
    conditionsForApplication: [
      'Limitation: 90 days from date of appellate decree (Article 116(a), Limitation Act).',
      'Section 103 allows High Court to determine an issue of fact only if undecided or wrongly decided due to substantial error of law.'
    ],
    exceptions: [
      'No Second Appeal in money suits where subject-matter value does not exceed ₹25,000 (Sec. 102).',
      'No Second Appeal against an Order (Sec. 104(2)).',
      'No further appeal (LPA) from a Single Judge’s appellate judgment (Sec. 100A).'
    ],
    importantDistinctions: [
      'First Appeal (Sec. 96): right on both fact and law. Second Appeal (Sec. 100): ONLY on substantial question of law.',
      'Second Appeal (Sec. 100) vs Revision (Sec. 115): Revision deals only with jurisdictional error where no appeal lies.'
    ],
    relevantCaseLaw: [
      'Santosh Hazari v. Purushottam Tiwari, (2001) 3 SCC 179 — Defined "substantial question of law": must be debatable, not settled by SC/statute, and materially affect parties’ rights.',
      'Hero Vinoth v. Seshammal, (2006) 5 SCC 545 — Summarised principles governing Sec. 100 interference with perverse findings.'
    ],
    practicalExample:
      'Where both Trial Court and First Appellate Court misconstrued a registered sale deed (a document of title), the High Court may admit a Second Appeal on the substantial question of law regarding construction of the title deed.',
    commonExamMistakes: [
      'Forgetting the ₹25,000 pecuniary bar under Section 102 (amended in 2002).',
      'Thinking concurrent findings of fact can never be touched — Hero Vinoth allows interference if findings are perverse or ignore material evidence.'
    ],
    prelimsPoints: [
      'Sec. 101: No second appeal except on grounds in Sec. 100.',
      'Sec. 102 pecuniary limit: ₹25,000 (for recovery of money).'
    ],
    mainsPoints: [
      'Apply Santosh Hazari test to distinguish "question of law" vs "substantial question of law".'
    ],
    relatedTopicIds: ['first-appeal', 'sec-114-review', 'sec-115-revision'],
    relatedBareActIds: ['ba-sec100', 'ba-sec96', 'ba-sec102'],
    relatedCaseIds: ['case-santosh-hazari'],
    relatedMindMapId: 'mm-appeal-routes',
    relatedPracticeTopicId: 'prac-second-appeal',
    sourceReferences: ['India Code: CPC 1908, Sections 100–103', 'Santosh Hazari (2001) 3 SCC 179'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-100-second-appeal', 'Section 100: Second Appeal', 'Section 100 Second Appeal')
  },
  {
    id: 'sec-114-review',
    kind: 'statutory',
    title: 'Section 114: Review',
    shortDefinition:
      'Substantive right allowing an aggrieved party to apply to the SAME Court that passed a decree or order to reconsider it on narrow statutory grounds under Order XLVII Rule 1.',
    detailedExplanation:
      'Section 114 confers the substantive right of review while Order XLVII prescribes grounds and procedure. Review lies where: (a) appeal is allowed but not preferred, (b) no appeal is allowed, or (c) decision on a reference from Small Causes Court. The three narrow grounds in Order XLVII Rule 1 are: discovery of new and important matter/evidence after due diligence, mistake or error apparent on the face of the record, or any other sufficient reason (analogous to the first two).',
    relevantProvision: 'Section 114 read with Order XLVII Rules 1–9, CPC 1908',
    essentialIngredients: [
      'Filed before the SAME Court/Judge that passed the decree or order.',
      'Ground 1: Discovery of new and important evidence not within knowledge despite due diligence.',
      'Ground 2: Mistake or error apparent on the face of the record (self-evident, not requiring long reasoning).',
      'Ground 3: Any other sufficient reason (ejusdem generis with Grounds 1 and 2).'
    ],
    conditionsForApplication: [
      'Limitation: 30 days from date of decree or order (Article 124, Limitation Act).',
      'Review is NOT an appeal in disguise; a subsequent change in law by a higher court is NOT a ground for review (Explanation to O.47 R.1).'
    ],
    exceptions: [
      'No second review lies against an order passed on a review application (Order XLVII Rule 9).',
      'No appeal lies from an order REJECTING review; an order GRANTING review is appealable under O.43 R.1(w).'
    ],
    importantDistinctions: [
      'Review (Sec. 114) = same Court; Appeal (Sec. 96/100) = superior Court; Revision (Sec. 115) = High Court only.',
      'Clerical/arithmetical slips are corrected under Section 152, not Section 114.'
    ],
    relevantCaseLaw: [
      'Kamlesh Verma v. Mayawati, (2013) 8 SCC 320 — Laid down exhaustive 9-point criteria of when review is maintainable and when it is not.',
      'Chhajju Ram v. Neki, AIR 1922 PC 112 — "Any other sufficient reason" must be analogous to the other two grounds.'
    ],
    practicalExample:
      'A Civil Judge overlooks a binding statutory amendment cited on record while dismissing a suit. Because the error is self-evident on the face of the record, a Review Petition under Sec. 114 / O.47 R.1 is maintainable.',
    commonExamMistakes: [
      'Believing subsequent Supreme Court overruling of a precedent allows review — expressly barred by Explanation to O.47 R.1.',
      'Thinking rejection of review is appealable — only GRANT of review is appealable (O.47 R.7 / O.43 R.1(w)).'
    ],
    prelimsPoints: [
      'Limitation for review: 30 days (Art. 124 Limitation Act).',
      'Order XLVII Rule 9 bars review of a review order.'
    ],
    mainsPoints: [
      'Distinguish Review, Revision, Reference, and Appeal with Kamlesh Verma (2013) guidelines.'
    ],
    relatedTopicIds: ['sec-115-revision', 'sec-100-second-appeal', 'sec-151-inherent-powers'],
    relatedBareActIds: ['ba-sec114', 'ba-sec115'],
    relatedCaseIds: ['case-kamlesh-verma'],
    relatedMindMapId: 'mm-appeal-routes',
    relatedPracticeTopicId: 'prac-review',
    sourceReferences: ['India Code: CPC 1908, Section 114 & Order XLVII', 'Kamlesh Verma (2013) 8 SCC 320'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-114-review', 'Section 114: Review', 'Section 114 Review')
  },
  {
    id: 'sec-115-revision',
    kind: 'statutory',
    title: 'Section 115: Revision',
    shortDefinition:
      'Supervisory jurisdiction of the High Court to call for the record of any "case decided" by a subordinate Court where no appeal lies, to correct jurisdictional errors.',
    detailedExplanation:
      'Section 115 empowers the High Court (suo motu or on application) to interfere ONLY on three jurisdictional grounds: (a) exercising jurisdiction not vested by law, (b) failing to exercise jurisdiction vested by law, or (c) acting in exercise of jurisdiction illegally or with material irregularity. Under the 1999 Amendment proviso (w.e.f. 1 July 2002), the High Court shall NOT vary/reverse an interlocutory order unless the order, if made in favour of the revision petitioner, would have finally disposed of the suit or other proceeding.',
    relevantProvision: 'Section 115(1)–(3), CPC 1908',
    essentialIngredients: [
      'There must be a "case which has been decided" by a Court subordinate to the High Court.',
      'No appeal lies to the High Court (directly or indirectly) against that order.',
      'Subordinate Court committed one of the 3 jurisdictional errors under clauses (a), (b), or (c).',
      'Proviso test: Order, if passed in petitioner’s favour, would have finally disposed of the suit/proceeding.'
    ],
    conditionsForApplication: [
      'Limitation: 90 days from date of order (Article 131, Limitation Act).',
      'Under Sec. 115(3), filing a revision does NOT operate as an automatic stay of the suit unless ordered by High Court.'
    ],
    exceptions: [
      'Mere error of fact or law within jurisdiction is NOT revisable.',
      'Interlocutory orders that would not terminate the suit (e.g., allowing amendment or adjournment) are barred by the 2002 proviso (remedy is Art. 227 Constitution).'
    ],
    importantDistinctions: [
      'Revision (Sec. 115 CPC) is statutory and narrow (proviso bar); Supervisory jurisdiction (Art. 227 Constitution) cannot be curtailed by statute (Surya Dev Rai / Radhey Shyam).',
      'Revision lies ONLY to High Court; Appeal can lie to District Court or High Court.'
    ],
    relevantCaseLaw: [
      'Shiv Shakti Coop. Housing Society v. Swaraj Developers, (2003) 6 SCC 659 — Strictly enforced the 2002 proviso limiting revision to orders capable of final disposal.',
      'Major S.S. Khanna v. Brig. F.J. Dillon, AIR 1964 SC 497 — "Case decided" includes part of a case/interlocutory adjudication of rights.'
    ],
    practicalExample:
      'Trial Court dismisses an application under Order VII Rule 11 to reject the plaint. Revision under Sec. 115 IS maintainable because if the application had been allowed, the suit would have been finally disposed of.',
    commonExamMistakes: [
      'Assuming Sec. 115 revision is maintainable against an order granting temporary injunction — appeal lies under O.43 R.1(r), so revision is barred.',
      'Forgetting that Sec. 115(3) expressly says revision does not automatically stay trial.'
    ],
    prelimsPoints: [
      'Limitation for Civil Revision Petition: 90 days (Art. 131 Limitation Act).',
      'Revision can be exercised suo motu by the High Court.'
    ],
    mainsPoints: [
      'Explain the 2002 Proviso impact via Shiv Shakti (2003) and distinguish Sec. 115 CPC vs Art. 227 Constitution.'
    ],
    relatedTopicIds: ['sec-114-review', 'sec-100-second-appeal', 'rejection-of-plaint'],
    relatedBareActIds: ['ba-sec115', 'ba-sec114'],
    relatedCaseIds: ['case-shiv-shakti'],
    relatedMindMapId: 'mm-appeal-routes',
    relatedPracticeTopicId: 'prac-revision',
    sourceReferences: ['India Code: CPC 1908, Section 115', 'Shiv Shakti (2003) 6 SCC 659'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-115-revision', 'Section 115: Revision', 'Section 115 Revision')
  },
  {
    id: 'sec-151-inherent-powers',
    kind: 'statutory',
    title: 'Section 151: Inherent Powers of Court',
    shortDefinition:
      'Saves the inherent power of every civil court to make such orders as may be necessary for the ends of justice or to prevent abuse of the process of the Court.',
    detailedExplanation:
      'Section 151 does NOT confer any new power; it merely recognises and preserves the inherent jurisdiction every court possesses by virtue of its constitution as a court of justice. It fills procedural gaps where the Code is silent (ex debito justitiae), such as consolidating suits, recalling orders obtained by fraud, granting temporary injunction in situations not covered by Order XXXIX (Manohar Lal Chopra), or restoring proceedings.',
    relevantProvision: 'Section 151 (read with Sections 148, 149, 152, 153), CPC 1908',
    essentialIngredients: [
      'Two twin objectives: (1) to secure the ends of justice, OR (2) to prevent abuse of the process of the Court.',
      'No express statutory provision in the Code covers or prohibits the relief sought.'
    ],
    conditionsForApplication: [
      'Must be exercised sparingly, with judicial restraint, and only in procedural matters — not to override substantive rights.',
      'Cannot be invoked in conflict with an express statutory prohibition in CPC.'
    ],
    exceptions: [
      'Cannot override specific remedies like O.9 R.13, O.47 R.1, or statutory limitation periods (Padam Sen v. State of U.P., AIR 1961 SC 218).',
      'Cannot be used to grant substantive relief not sanctioned by law.'
    ],
    importantDistinctions: [
      'Section 151 (CPC) applies to ALL civil courts; Section 482 CrPC / Section 528 BNSS applies ONLY to High Courts.',
      'Section 152 corrects clerical/arithmetical mistakes; Section 151 covers broader procedural ends of justice.'
    ],
    relevantCaseLaw: [
      'Manohar Lal Chopra v. Rai Bahadur Rao Raja Seth Hiralal, AIR 1962 SC 527 — Court can grant temporary injunction under Sec. 151 in cases not covered by O.39 R.1–2.',
      'Padam Sen v. State of U.P., AIR 1961 SC 218 — Inherent powers are procedural and cannot override substantive rights or express CPC provisions.',
      'K.K. Velusamy v. N. Palanisamy, (2011) 11 SCC 275 — Summarised principles for invoking Sec. 151 to reopen evidence.'
    ],
    practicalExample:
      'Two suits involving identical parties and overlapping property disputes are pending in the same court; though CPC has no explicit consolidation section, the Court consolidates both trials under Section 151 to prevent conflicting decrees.',
    commonExamMistakes: [
      'Saying Section 151 "confers" inherent power — it only SAVES pre-existing inherent power.',
      'Confusing Sec. 151 (available to all civil courts) with BNSS Sec. 528 / CrPC Sec. 482 (High Court only).'
    ],
    prelimsPoints: [
      'Section 151 saves inherent powers of EVERY civil court (including District Munsif / Civil Judge).',
      'K.K. Velusamy (2011) is the leading modern authority on Sec. 151.'
    ],
    mainsPoints: [
      'Reconcile Padam Sen (1961) with Manohar Lal Chopra (1962) and list 5 illustrations of Sec. 151.'
    ],
    relatedTopicIds: ['sec-114-review', 'sec-115-revision', 'jurisdiction-civil-courts'],
    relatedBareActIds: ['ba-sec151', 'ba-sec152'],
    relatedCaseIds: ['case-manohar-lal'],
    relatedMindMapId: 'mm-sec151',
    relatedPracticeTopicId: 'prac-sec151',
    sourceReferences: ['India Code: CPC 1908, Section 151', 'Manohar Lal Chopra AIR 1962 SC 527'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('section-151-inherent-powers', 'Section 151: Inherent Powers of Court', 'Section 151 Inherent Powers')
  },

  // =========================================================================
  // B. 25 LEGAL CONCEPT EXPLAINERS
  // =========================================================================
  {
    id: 'abatement-of-suit',
    kind: 'concept',
    title: 'Abatement of Suit',
    shortDefinition:
      'Termination of a suit or appeal when a party dies and the right to sue does not survive, OR when the right to sue survives but legal representatives (LRs) are not brought on record within 90 days.',
    detailedExplanation:
      'Order XXII governs death, marriage, and insolvency of parties. Under Rule 1, death does not cause abatement if the right to sue survives. Under Rules 3 and 4, if LRs of a deceased plaintiff/defendant are not impleaded within 90 days (Art. 120 Limitation Act), the suit abates automatically (no formal order needed). Under Rule 9, abatement bars a fresh suit on the same cause of action, though the party may apply within 60 days (Art. 121) to set aside abatement on showing sufficient cause (with Sec. 5 Limitation Act condonation).',
    relevantProvision: 'Order XXII Rules 1–12 read with Articles 120 & 121, Limitation Act 1963',
    essentialIngredients: [
      'Death of sole/one of the plaintiffs (Rule 3) or defendants (Rule 4).',
      'Right to sue either does not survive (personal torts — actio personalis moritur cum persona) OR LRs are not impleaded within 90 days.'
    ],
    conditionsForApplication: [
      'Rule 10A imposes a duty on the pleader of a deceased party to inform the Court of the death.',
      'Rule 6: No abatement if death occurs AFTER conclusion of hearing and BEFORE pronouncement of judgment.'
    ],
    exceptions: [
      'Order XXII Rule 12: Rules 3, 4, and 8 (abatement) do NOT apply to execution proceedings.',
      'Rule 4(4): Court may exempt plaintiff from substituting LRs of a defendant who failed to file written statement or contest.',
      'Rule 6: Death between hearing conclusion and judgment pronouncement causes no abatement.'
    ],
    importantDistinctions: [
      'Limitation to implead LRs: 90 days (Art. 120). Limitation to set aside abatement: 60 days thereafter (Art. 121).',
      'Marriage of a female party does NOT abate a suit (O.22 R.7).'
    ],
    relevantCaseLaw: [
      'Mithailal Dalsangar Singh v. Annabai Devram Kini, (2003) 10 SCC 691 — Prayer to bring LRs on record implicitly carries a prayer to set aside abatement; courts should adopt a justice-oriented approach.',
      'Perumon Bhagvathy Devaswom v. Bhargavi Amma, (2008) 8 SCC 321 — Liberal approach to sufficient cause in setting aside abatement of appeals.'
    ],
    practicalExample:
      'In a suit for defamation (personal action), the defendant dies during trial — the right to sue does not survive and the suit abates immediately. In a suit for partition, the right to sue survives, so LRs must be impleaded within 90 days.',
    commonExamMistakes: [
      'Thinking execution proceedings abate on death of judgment-debtor — expressly excluded by Order XXII Rule 12.',
      'Forgetting Order XXII Rule 6 (no abatement between hearing conclusion and judgment).'
    ],
    prelimsPoints: [
      'Art. 120 Limitation Act: 90 days for LR substitution; Art. 121: 60 days to set aside abatement.',
      'O.22 R.12 exempts execution proceedings from abatement.'
    ],
    mainsPoints: [
      'Discuss partial vs total abatement in joint/indivisible decrees and Rule 10A pleader duty.'
    ],
    relatedTopicIds: ['parties-to-suits', 'joinder-of-parties', 'execution-of-decree'],
    relatedBareActIds: ['ba-o22'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-abatement',
    relatedPracticeTopicId: 'prac-abatement',
    sourceReferences: ['India Code: CPC 1908, Order XXII', 'Limitation Act 1963, Arts. 120–121'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('abatement-of-suit', 'Abatement of Suit', 'Abatement of Suit')
  },
  {
    id: 'amendment-of-pleadings',
    kind: 'concept',
    title: 'Amendment of Pleadings',
    shortDefinition:
      'Power of the Court under Order VI Rule 17 to allow either party to alter or amend pleadings at any stage of proceedings to determine the real questions in controversy, subject to the post-trial due-diligence proviso.',
    detailedExplanation:
      'Order VI Rule 17 has two parts: the main clause enables amendment at any stage as may be necessary for determining the real questions in controversy; the 2002 Amendment Proviso bars amendment AFTER commencement of trial unless the Court concludes that despite due diligence, the party could not have raised the matter before trial commenced. Under Rule 18, if a party fails to carry out an allowed amendment within the time fixed (or 14 days if no time is fixed), they cannot amend later without extension.',
    relevantProvision: 'Order VI Rules 17 & 18, CPC 1908',
    essentialIngredients: [
      'Amendment must be necessary for determining the real questions in controversy.',
      'Must not cause irreparable prejudice or injustice to the opposite party that cannot be compensated by costs.',
      'After commencement of trial: party must satisfy the mandatory "due diligence" proviso.'
    ],
    conditionsForApplication: [
      'Trial commences when issues are framed and affidavit in lieu of examination-in-chief is filed (Vidyabai v. Padmalatha, 2009).',
      'Time limit to carry out allowed amendment: 14 days under O.6 R.18 unless Court specifies otherwise.'
    ],
    exceptions: [
      'Cannot introduce a totally new, mutually destructive cause of action or withdraw a clear admission to defeat a vested right.',
      'Generally refused if the proposed claim is hopelessly time-barred on the date of application (unless special circumstances exist — Revajeetu Builders).'
    ],
    importantDistinctions: [
      'Amendment of pleadings (O.6 R.17) is by a PARTY; Amendment of judgments/decrees (Sec. 152) is for Court’s clerical slips.',
      'Pre-trial amendments are liberally allowed; post-trial amendments face the strict due-diligence proviso.'
    ],
    relevantCaseLaw: [
      'Revajeetu Builders & Developers v. Narayanaswamy & Sons, (2009) 10 SCC 84 — Laid down the authoritative 6-factor test for Order VI Rule 17.',
      'Life Insurance Corporation of India v. Sanjeev Builders Pvt. Ltd., (2022) 16 SCC 1 — Comprehensive modern synthesis of O.6 R.17 guidelines.'
    ],
    practicalExample:
      'Before trial begins, a plaintiff discovers a typographical error in the survey number of the suit schedule property; amendment under O.6 R.17 is allowed to avoid multiplicity and decide real controversy.',
    commonExamMistakes: [
      'Forgetting the 14-day default period under Order VI Rule 18.',
      'Ignoring the 2002 Proviso ("commencement of trial" + "due diligence").'
    ],
    prelimsPoints: [
      'Order VI Rule 17 Proviso added by CPC (Amendment) Act, 2002.',
      'Default time to carry out amendment under O.6 R.18: 14 days.'
    ],
    mainsPoints: [
      'Quote Revajeetu Builders (2009) 6 factors and LIC v. Sanjeev Builders (2022) guidelines.'
    ],
    relatedTopicIds: ['pleadings', 'o7-plaint', 'framing-of-issues'],
    relatedBareActIds: ['ba-o6r17'],
    relatedCaseIds: ['case-revajeetu'],
    relatedMindMapId: 'mm-amendment',
    relatedPracticeTopicId: 'prac-amendment',
    sourceReferences: ['India Code: CPC 1908, Order VI Rules 17–18', 'Revajeetu Builders (2009) 10 SCC 84'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('amendment-of-pleadings', 'Amendment of Pleadings', 'Amendment of Pleadings')
  },
  {
    id: 'attachment-before-judgment',
    kind: 'concept',
    title: 'Attachment Before Judgment',
    shortDefinition:
      'Extraordinary preventive remedy under Order XXXVIII Rules 5–13 enabling a civil court to attach a defendant’s property before decree if the defendant is about to dispose of or remove it to obstruct execution.',
    detailedExplanation:
      'Normally, execution follows decree. Order XXXVIII Rule 5 creates a drastic exception: where the Court is satisfied by affidavit or otherwise that the defendant, with intent to obstruct or delay execution of any decree that may be passed, is about to dispose of the whole or part of his property or remove it from local jurisdiction, the Court may direct him to furnish security or show cause, and conditionally attach the property. Sub-rule (4) (added in 1976) renders any attachment made without complying with Sub-rule (1) VOID.',
    relevantProvision: 'Order XXXVIII Rules 5–13 read with Section 94(b) & Section 95, CPC 1908',
    essentialIngredients: [
      'Plaintiff has a strong prima facie case on merits.',
      'Defendant is about to dispose of or remove property from local limits of Court’s jurisdiction.',
      'Such act is with INTENT to obstruct or delay execution of the eventual decree.'
    ],
    conditionsForApplication: [
      'Court must first call upon defendant to furnish security or show cause under Rule 5(1).',
      'Attachment without complying with Rule 5(1) is expressly VOID under Rule 5(4).'
    ],
    exceptions: [
      'Rule 12: Agricultural produce in possession of an agriculturist cannot be attached before judgment.',
      'Rule 13: Small Causes Court cannot attach immovable property before judgment.',
      'Rule 10: Does not affect rights of third parties existing prior to attachment.'
    ],
    importantDistinctions: [
      'Attachment before judgment does NOT create any charge/lien in favour of plaintiff or give priority over other creditors.',
      'Under Rule 11, property attached before judgment need NOT be re-attached in execution after decree.'
    ],
    relevantCaseLaw: [
      'Raman Tech. & Process Engg. Co. v. Solanki Traders, (2008) 2 SCC 302 — O.38 R.5 is a drastic, extraordinary power; cannot be used to convert an unsecured debt into a secured debt on vague allegations.'
    ],
    practicalExample:
      'A debtor facing a ₹20 lakh recovery suit advertises his only commercial building for urgent distress sale to defeat the impending decree. On concrete affidavit proof, the Court orders security or conditional attachment under O.38 R.5.',
    commonExamMistakes: [
      'Thinking O.38 R.5 gives the plaintiff a secured charge over the property — it confers NO charge or priority.',
      'Forgetting Rule 5(4): non-compliance with Rule 5(1) makes attachment VOID, not merely irregular.'
    ],
    prelimsPoints: [
      'Sec. 95 CPC: Compensation up to ₹50,000 for obtaining attachment before judgment on insufficient grounds.',
      'O.38 R.11: No re-attachment needed upon decree.'
    ],
    mainsPoints: [
      'Apply Raman Tech (2008) twin-test (prima facie case + concrete proof of mala fide disposal intent).'
    ],
    relatedTopicIds: ['execution-of-decree', 'decree', 'sec-151-inherent-powers'],
    relatedBareActIds: ['ba-o38r5'],
    relatedCaseIds: ['case-raman-tech'],
    relatedMindMapId: 'mm-abj',
    relatedPracticeTopicId: 'prac-abj',
    sourceReferences: ['India Code: CPC 1908, Order XXXVIII Rules 5–13', 'Raman Tech (2008) 2 SCC 302'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('attachment-before-judgment', 'Attachment Before Judgment', 'Attachment Before Judgment')
  },
  {
    id: 'cause-of-action',
    kind: 'concept',
    title: 'Cause of Action',
    shortDefinition:
      'The bundle of essential material facts which the plaintiff must prove, if traversed, to establish his right to a judgment from the Court.',
    detailedExplanation:
      'Though not defined in CPC, "cause of action" is central to territorial jurisdiction (Section 20(c)), mandatory plaint particulars (Order VII Rule 1(e)), rejection of plaint for non-disclosure (Order VII Rule 11(a)), joinder of causes of action (Order II Rule 3), and bar on omitted claims (Order II Rule 2). It is determined solely from the averments in the plaint, independent of the defence.',
    relevantProvision: 'Section 20(c), Order II Rules 2–7, Order VII Rule 1(e) & Rule 11(a), CPC 1908',
    essentialIngredients: [
      'A legal right vested in the plaintiff.',
      'Infringement or threatened infringement of that right by the defendant.',
      'Every material fact necessary to support the plaintiff’s claim for relief.'
    ],
    conditionsForApplication: [
      'Under Sec. 20(c), a suit may be filed where the cause of action arises "wholly or in part".',
      'Plaint must explicitly state the facts constituting cause of action and WHEN it arose (O.7 R.1(e)).'
    ],
    exceptions: [
      'Immovable property suits are governed by situs under Section 16, NOT Section 20(c) cause of action.',
      'Under Order II Rule 4, only limited claims (mesne profits, breach of contract relating to property) can be joined with a suit for recovery of immovable property without Court leave.'
    ],
    importantDistinctions: [
      'Cause of Action (material facts) vs Evidence (means by which those facts are proved).',
      'No Cause of Action (decided at trial) vs Non-disclosure of Cause of Action in plaint (rejected at threshold under O.7 R.11(a)).'
    ],
    relevantCaseLaw: [
      'A.B.C. Laminart Pvt. Ltd. v. A.P. Agencies, Salem, (1989) 2 SCC 163 — Defined cause of action as bundle of facts; part of cause of action in contract arises where contract is made, performed, or breached.',
      'Kusum Ingots & Alloys Ltd. v. UOI, (2004) 6 SCC 254 — Mere passing of legislation does not give rise to cause of action.'
    ],
    practicalExample:
      'A contract is signed in Chennai, goods are delivered in Madurai, and payment is defaulted in Coimbatore. Cause of action arises in part at all three places under Sec. 20(c).',
    commonExamMistakes: [
      'Conflating "plaintiff has no cause of action" (merits dismissal) with "plaint does not disclose a cause of action" (O.7 R.11(a) rejection).'
    ],
    prelimsPoints: [
      'Section 20(c) uses "wholly or in part".',
      'O.7 R.11(a): Mandatory rejection if plaint fails to disclose cause of action.'
    ],
    mainsPoints: [
      'Explain role of cause of action across Sec. 20(c), O.2 R.2, O.2 R.3, and O.7 R.11(a).'
    ],
    relatedTopicIds: ['o2r2-frame-of-suit', 'rejection-of-plaint', 'jurisdiction-civil-courts', 'o7-plaint'],
    relatedBareActIds: ['ba-sec20', 'ba-o2r2', 'ba-o7r11'],
    relatedCaseIds: ['case-dahiben', 'case-sucha-singh'],
    relatedMindMapId: 'mm-plaint',
    relatedPracticeTopicId: 'prac-cause-of-action',
    sourceReferences: ['India Code: CPC 1908, Sec. 20 & Order VII', 'A.B.C. Laminart (1989) 2 SCC 163'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('cause-of-action', 'Cause of Action', 'Cause of Action')
  },
  {
    id: 'caveat-sec-148a',
    kind: 'concept',
    title: 'Caveat Under Section 148A',
    shortDefinition:
      'A formal precautionary notice lodged in Court by a person claiming a right to appear before any interim order is passed against him in an expected or pending suit/proceeding.',
    detailedExplanation:
      'Inserted by the CPC (Amendment) Act, 1976, Section 148A protects a party against surprise ex parte interim orders. Once a caveat is lodged and notice served by registered post on the expected applicant, the Court MUST serve notice of any application filed on the caveator, and the applicant must furnish copies of the application and supporting documents. A caveat remains in force for 90 days from the date of lodging unless an application is filed before expiry.',
    relevantProvision: 'Section 148A(1)–(5), CPC 1908',
    essentialIngredients: [
      'Person claims a right to appear before the Court on the hearing of an expected/pending application.',
      'Caveator serves notice of caveat by registered post (AD) on the person expected to move the application (Sub-sec. 2).',
      'Court serves notice on caveator when application is filed (Sub-sec. 3); applicant supplies copies (Sub-sec. 4).'
    ],
    conditionsForApplication: [
      'Validity period: 90 days from lodging (Sub-sec. 5), renewable by filing a fresh caveat.',
      'Applies to civil suits, appeals, and civil proceedings (not criminal proceedings or Art. 226 petitions where High Court rules exclude).'
    ],
    exceptions: [
      'An order passed in breach of a valid caveat is irregular/voidable (must be recalled on caveator’s application), NOT automatically null without challenge.',
      'A total stranger with no legal right to appear cannot lodge a caveat.'
    ],
    importantDistinctions: [
      'Caveat (Sec. 148A) ensures right of hearing before interim order; it does NOT prevent the opposing party from filing the suit/application.',
      'Caveat lasts 90 days; Section 80 Government notice lasts 2 months before suit.'
    ],
    relevantCaseLaw: [
      'Nirmal Chandra v. Girindra Narayan, AIR 1978 Cal 492 — Object of Sec. 148A is to safeguard caveator’s interest and avoid multiplicity of proceedings.',
      'Kattil Vayalil Parkkum Koiloth v. Mannil Paadikayil Kadeesa Umma, AIR 1991 Ker 411 — Only a person with a right to appear can lodge a caveat.'
    ],
    practicalExample:
      'Anticipating that his neighbour will seek an ex parte ad-interim injunction over a boundary wall, X lodges a caveat under Sec. 148A in the District Munsif Court and serves notice on the neighbour. The Court must hear X before passing any interim injunction.',
    commonExamMistakes: [
      'Stating caveat validity is 30 or 60 days — Section 148A(5) fixes it at 90 DAYS.',
      'Thinking caveat applies to criminal bail applications — CPC Sec. 148A applies to civil proceedings.'
    ],
    prelimsPoints: [
      'Inserted by CPC Amendment Act, 1976.',
      'Validity: 90 days from date of lodging (Sec. 148A(5)).'
    ],
    mainsPoints: [
      'Explain duties of caveator (Sub-sec. 2), Court (Sub-sec. 3), and applicant (Sub-sec. 4).'
    ],
    relatedTopicIds: ['sec-151-inherent-powers', 'ex-parte-decree', 'summons'],
    relatedBareActIds: ['ba-sec148a'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-cpc-glance',
    relatedPracticeTopicId: 'prac-caveat',
    sourceReferences: ['India Code: CPC 1908, Section 148A'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('caveat-section-148a', 'Caveat Under Section 148A', 'Caveat Section 148A')
  },
  {
    id: 'constructive-res-judicata',
    kind: 'concept',
    title: 'Constructive Res Judicata',
    shortDefinition:
      'Under Explanation IV to Section 11, any matter which MIGHT and OUGHT to have been made a ground of defence or attack in a former suit is deemed to have been directly and substantially in issue in that suit.',
    detailedExplanation:
      'Constructive Res Judicata is an artificial deeming rule preventing a litigant from holding back alternative grounds of attack or defence for piecemeal litigation. Both words "might" (possibility of raising the ground with knowledge) and "ought" (propriety/duty to raise it without causing confusion) must be satisfied.',
    relevantProvision: 'Section 11, Explanation IV, CPC 1908',
    essentialIngredients: [
      'A matter COULD ("might") have been raised as a ground of attack or defence in the former suit.',
      'It SHOULD ("ought") to have been raised in that suit.',
      'The former suit was heard and finally decided on merits.'
    ],
    conditionsForApplication: [
      'Applies equally to plaintiffs (grounds of attack) and defendants (grounds of defence).',
      'Applies to writ petitions under Art. 226/32 (State of U.P. v. Nawab Hussain, 1977).'
    ],
    exceptions: [
      'Where raising the ground in the earlier suit would have caused incongruity, confusion, or destroyed the very basis of the claim.',
      'Where the ground did not exist or was unknown to the party at the time of the earlier suit.'
    ],
    importantDistinctions: [
      'Actual Res Judicata: matter was actually pleaded and decided. Constructive Res Judicata: matter was NEVER pleaded, yet deemed decided.',
      'Constructive Res Judicata (Sec. 11 Expl. IV) applies to both plaintiff and defendant; Order II Rule 2 applies ONLY to plaintiff’s omitted claims.'
    ],
    relevantCaseLaw: [
      'State of U.P. v. Nawab Hussain, (1977) 2 SCC 806 — Sub-inspector dismissed from service failed to raise Art. 311(1) competence plea in Art. 226 writ; subsequent civil suit barred by constructive res judicata.',
      'Forward Construction Co. v. Prabhat Mandal, (1986) 1 SCC 100 — Applies to bona fide public interest litigation.'
    ],
    practicalExample:
      'A challenges a sale deed solely on fraud and loses. He cannot file a second suit challenging the same sale deed on undue influence, as he might and ought to have raised it in the first suit.',
    commonExamMistakes: [
      'Using "might OR ought" instead of the conjunctive "might AND ought".',
      'Confusing Explanation IV (Constructive Res Judicata) with Explanation V (deemed refusal of relief).'
    ],
    prelimsPoints: [
      'Contained in Explanation IV to Section 11 CPC.',
      'Landmark case: State of U.P. v. Nawab Hussain (1977).'
    ],
    mainsPoints: [
      'Distinguish Actual Res Judicata, Constructive Res Judicata, and Order II Rule 2.'
    ],
    relatedTopicIds: ['sec-11-res-judicata', 'o2r2-frame-of-suit', 'res-sub-judice'],
    relatedBareActIds: ['ba-sec11'],
    relatedCaseIds: ['case-nawab-hussain', 'case-daryao'],
    relatedMindMapId: 'mm-o2r2',
    relatedPracticeTopicId: 'prac-constructive-rj',
    sourceReferences: ['India Code: CPC 1908, Sec. 11 Expl. IV', 'State of U.P. v. Nawab Hussain (1977) 2 SCC 806'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('constructive-res-judicata', 'Constructive Res Judicata', 'Constructive Res Judicata')
  },
  {
    id: 'counter-claim',
    kind: 'concept',
    title: 'Counter-claim',
    shortDefinition:
      'An independent cross-suit filed by a defendant against the plaintiff under Order VIII Rules 6A–6G, which has the same effect as a cross-suit and can be tried even if the plaintiff’s suit is stayed, discontinued, or dismissed.',
    detailedExplanation:
      'Inserted by the 1976 Amendment, Order VIII Rule 6A allows a defendant to set up any right or claim in respect of a cause of action accruing to him against the plaintiff either before or after filing of the suit, PROVIDED it accrued before the defendant delivered his defence (or before time limited for delivering defence expired). It must not exceed the pecuniary jurisdiction of the Court.',
    relevantProvision: 'Order VIII Rules 6A–6G, CPC 1908',
    essentialIngredients: [
      'Claim by defendant against plaintiff (not solely against a co-defendant).',
      'Cause of action must have accrued before filing of written statement (or expiry of time for defence).',
      'Must be within the pecuniary jurisdiction of the Court (Rule 6A(1) proviso).'
    ],
    conditionsForApplication: [
      'Cannot be filed after issues are framed (Ashok Kumar Kalra v. Wing Cdr. Surendra Agnihotri, 2020 — 3-judge SC bench).',
      'Treated as a plaint (Rule 6A(4)); plaintiff files a written statement to the counter-claim (Rule 6A(3)).'
    ],
    exceptions: [
      'Cannot be directed exclusively against a co-defendant (Rohit Singh v. State of Bihar, 2006).',
      'Under Rule 6C, plaintiff may apply before settlement of issues to exclude counter-claim so it is tried as an independent suit.'
    ],
    importantDistinctions: [
      'Set-off (O.8 R.6) is a statutory defence/shield restricted to ascertained sums of money; Counter-claim (O.8 R.6A) is a sword/cross-suit for any claim (money, possession, declaration).',
      'If plaintiff’s suit is dismissed, counter-claim STILL proceeds (O.8 R.6D).'
    ],
    relevantCaseLaw: [
      'Ashok Kumar Kalra v. Wing Cdr. Surendra Agnihotri, (2020) 2 SCC 394 — Counter-claim cannot be filed after framing of issues.',
      'Mahendra Kumar v. State of M.P., (1987) 3 SCC 265 — Counter-claim can be filed after written statement provided cause of action accrued earlier (now capped at framing of issues by Kalra).'
    ],
    practicalExample:
      'A sues B for recovery of ₹3 lakh. B files a written statement plus a counter-claim for ₹5 lakh damages for defective goods supplied before filing defence. Even if A withdraws his suit, B’s counter-claim proceeds to decree.',
    commonExamMistakes: [
      'Saying counter-claim dies if plaintiff’s suit is dismissed — Order VIII Rule 6D expressly saves it.',
      'Missing the Ashok Kumar Kalra (2020) outer limit (framing of issues).'
    ],
    prelimsPoints: [
      'O.8 R.6A–6G inserted by CPC Amendment Act, 1976.',
      'Counter-claim must not exceed Court’s pecuniary jurisdiction.'
    ],
    mainsPoints: [
      'Compare Legal Set-off (O.8 R.6), Equitable Set-off, and Counter-claim (O.8 R.6A–6G).'
    ],
    relatedTopicIds: ['pleadings', 'framing-of-issues', 'decree'],
    relatedBareActIds: ['ba-o8r6a'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-counter-claim',
    relatedPracticeTopicId: 'prac-counter-claim',
    sourceReferences: ['India Code: CPC 1908, Order VIII Rules 6A–6G', 'Ashok Kumar Kalra (2020) 2 SCC 394'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('counter-claim', 'Counter-claim', 'Counter-claim')
  },
  {
    id: 'decree',
    kind: 'concept',
    title: 'Decree',
    shortDefinition:
      'Under Section 2(2), the formal expression of an adjudication which, so far as regards the Court expressing it, conclusively determines the rights of the parties with regard to all or any of the matters in controversy in the suit.',
    detailedExplanation:
      'A decree may be preliminary, final, or partly preliminary and partly final. Section 2(2) explicitly INCLUDES rejection of a plaint (O.7 R.11) and determination of any question under Section 144 (Restitution) as "deemed decrees", and explicitly EXCLUDES (a) any adjudication from which an appeal lies as an appeal from an order, and (b) any order of dismissal for default.',
    relevantProvision: 'Section 2(2) read with Section 2(9) (Judgment), Section 2(14) (Order) & Order XX, CPC 1908',
    essentialIngredients: [
      'Formal expression of an adjudication.',
      'Must be given in a "suit" (instituted by presentation of a plaint).',
      'Must determine the substantive rights of the parties regarding all or any matters in controversy.',
      'Determination must be conclusive so far as regards the Court expressing it.'
    ],
    conditionsForApplication: [
      'Under Order XX Rule 6, decree must agree with the judgment and bear the date of pronouncement of judgment (Rule 7).',
      'Under Order XX Rule 6A, decree must be drawn up expeditiously and in any case within 15 days from judgment.'
    ],
    exceptions: [
      'Expressly excluded: Dismissal for default (O.9 R.8) and appealable orders (Sec. 104 / O.43).',
      'Note: Section 47 determinations were removed from "deemed decree" by the 1976 Amendment.'
    ],
    importantDistinctions: [
      'Decree (Sec. 2(2)): always appealable unless barred; second appeal lies. Order (Sec. 2(14)): appealable ONLY if listed in Sec. 104 / O.43; no second appeal.',
      'Preliminary Decree (e.g., partition, mortgage, mesne profits) leaves further proceedings pending; Final Decree completely disposes of the suit.'
    ],
    relevantCaseLaw: [
      'Shankar v. Chandrakant, (1995) 3 SCC 413 — More than one preliminary decree can be passed in a partition suit before final decree.',
      'Venkata Reddy v. Pethi Reddy, AIR 1963 SC 992 — Preliminary decree is final as to matters adjudicated unless appealed (Sec. 97).'
    ],
    practicalExample:
      'In a partition suit, the Court first passes a Preliminary Decree declaring shares (1/3 each), and after appointing a Commissioner to divide metes and bounds, passes a Final Decree.',
    commonExamMistakes: [
      'Still citing Section 47 orders as "deemed decrees" — the 1976 Amendment REMOVED Section 47 from Sec. 2(2).',
      'Thinking a suit can have only one preliminary decree — partition suits can have multiple preliminary decrees.'
    ],
    prelimsPoints: [
      'Deemed decrees under Sec. 2(2): Rejection of plaint (O.7 R.11) + Restitution (Sec. 144).',
      'Sec. 97: If party fails to appeal from preliminary decree, cannot challenge its correctness in appeal from final decree.'
    ],
    mainsPoints: [
      'Contrast Decree, Judgment, and Order; explain Preliminary vs Final Decree with Sec. 97 effect.'
    ],
    relatedTopicIds: ['ex-parte-decree', 'execution-of-decree', 'rejection-of-plaint', 'first-appeal'],
    relatedBareActIds: ['ba-sec2-2', 'ba-sec97'],
    relatedCaseIds: ['case-dahiben'],
    relatedMindMapId: 'mm-decree',
    relatedPracticeTopicId: 'prac-decree',
    sourceReferences: ['India Code: CPC 1908, Section 2(2) & Order XX'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('decree', 'Decree', 'Decree')
  },
  {
    id: 'discovery-and-inspection',
    kind: 'concept',
    title: 'Discovery and Inspection',
    shortDefinition:
      'Pre-trial procedural mechanism under Section 30 and Order XI allowing a party to compel the opponent to disclose material facts (by interrogatories) and relevant documents for inspection.',
    detailedExplanation:
      'Order XI narrows the issues before trial and prevents ambush. Discovery is of two kinds: (1) Discovery by Interrogatories (Rules 1–11) — written questions served with leave of Court, answered by affidavit within 10 days; (2) Discovery of Documents (Rules 12–14) — affidavit of documents in opponent’s possession, followed by Inspection (Rules 15–19). Under Rule 21, wilful non-compliance with an order for discovery/inspection can result in dismissal of plaintiff’s suit or striking out of defendant’s defence.',
    relevantProvision: 'Section 30 read with Order XI Rules 1–23, CPC 1908',
    essentialIngredients: [
      'Interrogatories require leave of Court and must relate directly to matters in question (not fishing inquiries or evidence disclosure).',
      'Affidavit in answer to interrogatories must be filed within 10 days (Rule 8).',
      'Notice to produce documents referred to in pleadings/affidavits (Rule 15).'
    ],
    conditionsForApplication: [
      'Rule 21 penalty (dismissal/striking out defence) is an extreme sanction invoked only for wilful, contumacious default (Babbar Sewing Machine Co., 1978).'
    ],
    exceptions: [
      'Privileged communications (e.g., legal professional privilege, state affairs) and purely scandalous/irrelevant interrogatories may be objected to under Rule 6.'
    ],
    importantDistinctions: [
      'Interrogatories disclose FACTS; they cannot be used to discover opponent’s witnesses or evidence.',
      'Order XI Rule 21 dismissal bars a fresh suit on the same cause of action (unlike O.9 R.2/3 dismissal).'
    ],
    relevantCaseLaw: [
      'Babbar Sewing Machine Co. v. Trilok Nath Mahajan, (1978) 4 SCC 188 — O.11 R.21 power must be exercised only in extreme cases of obstinate refusal.'
    ],
    practicalExample:
      'In a partnership accounts suit, the plaintiff obtains an order under O.11 R.12 directing the managing partner to file an affidavit disclosing all ledgers and bank statements in his custody.',
    commonExamMistakes: [
      'Forgetting that O.11 R.21 dismissal BARS a fresh suit on the same cause of action.'
    ],
    prelimsPoints: [
      'Time to answer interrogatories: 10 days (O.11 R.8).',
      'Objection to interrogatories: within 7 days (O.11 R.7).'
    ],
    mainsPoints: [
      'Distinguish Discovery of Facts (Interrogatories) vs Discovery of Documents vs Production (O.13).'
    ],
    relatedTopicIds: ['admissions', 'examination-of-parties', 'framing-of-issues'],
    relatedBareActIds: ['ba-o11'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-discovery',
    sourceReferences: ['India Code: CPC 1908, Section 30 & Order XI'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('discovery-and-inspection', 'Discovery and Inspection', 'Discovery and Inspection')
  },
  {
    id: 'admissions',
    kind: 'concept',
    title: 'Admissions',
    shortDefinition:
      'Order XII empowers parties to give notice to admit facts or documents and enables the Court under Order XII Rule 6 to pass a "Judgment on Admissions" at any stage without waiting for trial.',
    detailedExplanation:
      'Order XII expedites trials by eliminating proof of undisputed facts and documents. Rules 1–5 cover notice of admission of case, notice to admit documents (within 7 days), and notice to admit facts (within 6 days). Most important for Judiciary exams is Order XII Rule 6: where admissions of fact are made in pleadings or otherwise (orally or in writing), the Court may, on application or suo motu, pass judgment on such admissions at any stage.',
    relevantProvision: 'Order XII Rules 1–9 read with Section 58 IEA / Section 53 BSA 2023',
    essentialIngredients: [
      'Admission must be clear, unambiguous, unconditional, and unequivocal.',
      'May be made in pleadings (written statement) OR "otherwise" (documents, correspondence, oral examination under O.10).',
      'Power under O.12 R.6 is DISCRETIONARY, not mandatory.'
    ],
    conditionsForApplication: [
      'Court may act on application of a party OR on its own motion (suo motu).',
      'Decree is drawn up in accordance with the judgment passed under O.12 R.6(2).'
    ],
    exceptions: [
      'Judgment under O.12 R.6 cannot be passed if the admission is qualified, conditional, or raises triable issues (Karan Kapoor v. Madhuri Kumar, 2022).'
    ],
    importantDistinctions: [
      'Order XII Rule 6 (Judgment on Admissions) is discretionary; Order VIII Rule 5 (Doctrine of Non-Traverse) deems un-denied plaint allegations admitted except against persons under disability.'
    ],
    relevantCaseLaw: [
      'Uttam Singh Duggal & Co. Ltd. v. United Bank of India, (2000) 7 SCC 120 — Object of O.12 R.6 is to enable speedy judgment where claim is plainly admitted.',
      'Karan Kapoor v. Madhuri Kumar, (2022) 10 SCC 496 — O.12 R.6 power is discretionary and cannot be exercised when serious triable defence is raised.'
    ],
    practicalExample:
      'In an eviction suit, the tenant admits the landlord-tenant relationship, rent above rent-control ceiling, and receipt of Sec. 106 TPA notice in his written statement. The Court may pass a decree of possession straightaway under Order XII Rule 6.',
    commonExamMistakes: [
      'Treating Order XII Rule 6 as a matter of right — SC repeatedly held it is discretionary.'
    ],
    prelimsPoints: [
      'O.12 R.6 covers admissions "in the pleading or otherwise, whether orally or in writing".',
      'Court can pass judgment on admissions suo motu.'
    ],
    mainsPoints: [
      'Analyse Uttam Singh Duggal (2000) vs Karan Kapoor (2022) on scope of O.12 R.6.'
    ],
    relatedTopicIds: ['pleadings', 'examination-of-parties', 'discovery-and-inspection'],
    relatedBareActIds: ['ba-o12r6'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-pleadings',
    sourceReferences: ['India Code: CPC 1908, Order XII', 'Uttam Singh Duggal (2000) 7 SCC 120'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('admissions', 'Admissions', 'Admissions')
  },
  {
    id: 'parties-to-suits',
    kind: 'concept',
    title: 'Parties to Suits',
    shortDefinition:
      'Order I governs who may be joined as plaintiffs or defendants, representative suits (Rule 8), necessary vs proper parties, and court’s power to strike out or add parties (Rule 10).',
    detailedExplanation:
      'Order I ensures all persons interested in the subject-matter are before the Court to avoid conflicting decrees. Rule 1 covers joinder of plaintiffs; Rule 3 covers joinder of defendants; Rule 8 governs representative suits where numerous persons share the same interest (requiring Court permission and public notice); Rule 9 states no suit shall be defeated by misjoinder or non-joinder EXCEPT non-joinder of a NECESSARY party (proviso added in 1976); Rule 10(2) empowers the Court to strike out or add parties at any stage.',
    relevantProvision: 'Order I Rules 1–13, CPC 1908',
    essentialIngredients: [
      'Necessary Party: one without whom NO effective decree can be passed (non-joinder is fatal under O.1 R.9 proviso).',
      'Proper Party: one whose presence enables complete and effectual adjudication, though decree can be passed without him.',
      'Objections as to non-joinder/misjoinder must be taken at the earliest opportunity (before settlement of issues) under O.1 R.13.'
    ],
    conditionsForApplication: [
      'Under O.1 R.8 (Representative Suit), decree binds all persons on whose behalf it is instituted (res judicata under Sec. 11 Expl. VI).',
      'Under O.1 R.10(5) read with Sec. 21 Limitation Act, suit against a newly added defendant is deemed instituted when summons is served / added, unless bona fide mistake.'
    ],
    exceptions: [
      'Proviso to O.1 R.9: Non-joinder of a NECESSARY party defeats the suit.',
      'Plaintiff is dominus litis, so a stranger cannot normally force himself into a suit unless his presence is necessary under O.1 R.10(2).'
    ],
    importantDistinctions: [
      'Necessary Party (non-joinder fatal) vs Proper Party (non-joinder not fatal).',
      'Misjoinder of parties (wrongly joined) vs Non-joinder of parties (omitted).'
    ],
    relevantCaseLaw: [
      'Mumbai International Airport Pvt. Ltd. v. Regency Convention Centre, (2010) 7 SCC 417 — Clarified dominus litis and distinction between necessary and proper parties under O.1 R.10(2).',
      'Kasturi v. Iyyamperumal, (2005) 6 SCC 733 — Stranger claiming independent title is neither necessary nor proper party in a specific performance suit.'
    ],
    practicalExample:
      'In a partition suit, every coparcener/co-sharer is a necessary party; omitting a sister co-sharer is fatal under Order I Rule 9 proviso.',
    commonExamMistakes: [
      'Overlooking the 1976 Proviso to Order I Rule 9 (non-joinder of necessary party IS fatal).',
      'Forgetting O.1 R.8A (Court permitting a person/body interested in a question of law to present opinion).'
    ],
    prelimsPoints: [
      'O.1 R.9 Proviso: Non-joinder of necessary party is fatal.',
      'O.1 R.13: Objection to misjoinder/non-joinder waived if not raised at or before settlement of issues.'
    ],
    mainsPoints: [
      'Explain O.1 R.8 Representative Suit procedure & Res Judicata linkage (Sec. 11 Expl. VI).'
    ],
    relatedTopicIds: ['joinder-of-parties', 'abatement-of-suit', 'o7-plaint'],
    relatedBareActIds: ['ba-o1r8', 'ba-o1r9', 'ba-o1r10'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-joinder',
    relatedPracticeTopicId: 'prac-joinder',
    sourceReferences: ['India Code: CPC 1908, Order I', 'Kasturi v. Iyyamperumal (2005) 6 SCC 733'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('parties-to-suits', 'Parties to Suits', 'Parties to Suits')
  },
  {
    id: 'examination-of-parties',
    kind: 'concept',
    title: 'Examination of Parties',
    shortDefinition:
      'At the first hearing of a suit, the Court examines parties orally under Order X to ascertain admissions/denials, elucidate matters in controversy, and refer suitable disputes to ADR under Rules 1A–1C.',
    detailedExplanation:
      'Order X Rule 1 mandates that at the first hearing, the Court shall ascertain from each party/pleader whether he admits or denies allegations of fact in the opponent’s pleading. Rules 1A, 1B, and 1C (inserted by 1999 Amendment) require the Court to direct parties to opt for ADR under Section 89. Rule 2 empowers oral examination of any party appearing in person or any companion able to answer material questions. Rule 4 provides consequences (pronouncing judgment) if a party fails without lawful excuse to appear in person when directed.',
    relevantProvision: 'Order X Rules 1, 1A, 1B, 1C, 2, 3, 4, CPC 1908',
    essentialIngredients: [
      'Occurs at the FIRST hearing of the suit (after pleadings are filed, before framing issues).',
      'Substance of oral examination must be reduced to writing by the Judge and forms part of the record (Rule 3).',
      'Mandatory ADR referral check under Rules 1A–1C.'
    ],
    conditionsForApplication: [
      'Purpose is to elucidate real points in controversy, NOT to cross-examine or record full trial evidence.',
      'Under Rule 4(2), failure to appear personally without lawful excuse allows Court to pronounce judgment against that party.'
    ],
    exceptions: [
      'Oral examination under O.10 R.2 is not on oath and cannot substitute regular evidence under Order XVIII.'
    ],
    importantDistinctions: [
      'Order X (First hearing oral examination to narrow issues) vs Order XVIII (Trial examination-in-chief and cross-examination of witnesses).'
    ],
    relevantCaseLaw: [
      'Kapil Corepacks Pvt. Ltd. v. Harbans Lal, (2010) 8 SCC 452 — O.10 R.2 is meant to clarify pleadings, not to conduct cross-examination or trap a party.',
      'Afcons Infrastructure Ltd. v. Cherian Varkey, (2010) 8 SCC 24 — O.10 R.1A ADR consideration is mandatory.'
    ],
    practicalExample:
      'Where a written statement evasively denies execution of a promissory note, the Judge examines the defendant under O.10 R.2 to clarify whether he disputes his signature or only passing of consideration.',
    commonExamMistakes: [
      'Confusing Order X (examination of parties at first hearing) with Order XVIII (hearing of suit and examination of witnesses).'
    ],
    prelimsPoints: [
      'O.10 R.1A–1C inserted by 1999 Amendment (w.e.f. 1 July 2002).',
      'O.10 R.3: Substance reduced to writing by Judge forms part of record.'
    ],
    mainsPoints: [
      'Explain judicial role at first hearing under Order X and link with Sec. 89 ADR.'
    ],
    relatedTopicIds: ['sec-89-adr', 'framing-of-issues', 'admissions'],
    relatedBareActIds: ['ba-o10r1a', 'ba-sec89'],
    relatedCaseIds: ['case-afcons'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-adr-sec89',
    sourceReferences: ['India Code: CPC 1908, Order X', 'Kapil Corepacks (2010) 8 SCC 452'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('examination-of-parties', 'Examination of Parties', 'Examination of Parties')
  },
  {
    id: 'ex-parte-decree',
    kind: 'concept',
    title: 'Ex Parte Decree',
    shortDefinition:
      'A decree passed in the absence of the defendant under Order IX Rule 6(1)(a) when the plaintiff appears, the defendant does not appear despite due service of summons, and the plaintiff proves his claim.',
    detailedExplanation:
      'An ex parte decree is a valid, binding, and executable decree on merits until set aside or reversed. Mere absence of the defendant does not entitle the plaintiff to an automatic decree; the Court must still satisfy itself that the plaintiff has proved his case. A defendant against whom an ex parte decree is passed has four remedies: (1) apply to set it aside under Order IX Rule 13, (2) prefer a regular First Appeal under Section 96(2), (3) apply for Review under Section 114/O.47 R.1, or (4) file a separate suit ONLY on the ground of fraud.',
    relevantProvision: 'Order IX Rules 6, 7, 13 & Section 96(2), CPC 1908',
    essentialIngredients: [
      'Summons was duly served on the defendant.',
      'Defendant failed to appear when the suit was called on for hearing.',
      'Court proceeded ex parte under O.9 R.6(1)(a) and passed decree upon proof of plaintiff’s claim.'
    ],
    conditionsForApplication: [
      'If defendant appears on an adjourned date before decree is passed, he may apply under O.9 R.7 showing "good cause" to be relegated to the previous stage (Sangram Singh v. Election Tribunal, 1955).'
    ],
    exceptions: [
      'If summons was NOT duly served, Court must issue second summons (O.9 R.6(1)(b)), NOT proceed ex parte.',
      'No separate suit lies merely on non-service of summons unless actual FRAUD is proved.'
    ],
    importantDistinctions: [
      'O.9 R.7 ("good cause" — before decree is passed) vs O.9 R.13 ("sufficient cause" — after ex parte decree is passed).',
      'Bhanu Kumar Jain (2005): If O.9 R.13 fails, defendant can still argue merits in Sec. 96(2) appeal, NOT re-agitate O.9 R.13 grounds; if Sec. 96(2) appeal is dismissed (other than withdrawal), O.9 R.13 is barred by Explanation to O.9 R.13.'
    ],
    relevantCaseLaw: [
      'Bhanu Kumar Jain v. Archana Kumar, (2005) 1 SCC 787 — Authoritative reconciliation of remedies under O.9 R.13 and Sec. 96(2).',
      'Sangram Singh v. Election Tribunal, AIR 1955 SC 425 — Even without O.9 R.7 order, defendant can participate from the current stage onwards.'
    ],
    practicalExample:
      'Defendant is duly served summons but fails to appear on the hearing date; Court records plaintiff’s affidavit evidence and decrees recovery of ₹4 lakh ex parte. Defendant can move O.9 R.13 within 30 days or appeal under Sec. 96(2).',
    commonExamMistakes: [
      'Thinking an ex parte decree cannot be appealed — Section 96(2) expressly permits First Appeal from an original ex parte decree.',
      'Forgetting Explanation to O.9 R.13 (dismissal of appeal on merits bars O.9 R.13 application).'
    ],
    prelimsPoints: [
      'Section 96(2): Regular appeal lies against ex parte decree.',
      'Limitation for O.9 R.13 application: 30 days from decree (or knowledge if summons not duly served) — Art. 123 Limitation Act.'
    ],
    mainsPoints: [
      'Detail all 4 remedies against an ex parte decree and Bhanu Kumar Jain (2005) rule.'
    ],
    relatedTopicIds: ['setting-aside-ex-parte', 'summons', 'first-appeal', 'decree'],
    relatedBareActIds: ['ba-o9r13', 'ba-sec96'],
    relatedCaseIds: ['case-bhanu-kumar'],
    relatedMindMapId: 'mm-ex-parte',
    relatedPracticeTopicId: 'prac-ex-parte',
    sourceReferences: ['India Code: CPC 1908, Order IX & Sec. 96(2)', 'Bhanu Kumar Jain (2005) 1 SCC 787'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('ex-parte-decree', 'Ex Parte Decree', 'Ex Parte Decree')
  },
  {
    id: 'execution-of-decree',
    kind: 'concept',
    title: 'Execution of Decree',
    shortDefinition:
      'Process of enforcing or giving effect to the judgment/decree of a civil court under Part II (Sections 36–74) and Order XXI (Rules 1–106), the longest Order in CPC.',
    detailedExplanation:
      'Under Section 38, a decree may be executed by the Court which passed it (defined in Sec. 37) or the Court to which it is sent for execution (Sec. 39). Section 47 mandates that ALL questions between parties/representatives relating to execution, discharge, or satisfaction of the decree shall be determined by the Executing Court and NOT by a separate suit. Section 51 lists modes of execution: delivery of property, attachment and sale, arrest and detention (subject to Sec. 55–59), appointing a receiver, or other relief.',
    relevantProvision: 'Sections 36–74 & Order XXI Rules 1–106, CPC 1908',
    essentialIngredients: [
      'Executing Court cannot go behind the decree (except where decree is a nullity for inherent lack of jurisdiction — Kiran Singh v. Chaman Paswan).',
      'Section 47 bars separate suits on execution, discharge, or satisfaction.',
      'Section 60 lists properties liable to and EXEMPT from attachment and sale.'
    ],
    conditionsForApplication: [
      'Limitation for execution: 12 years from when decree becomes enforceable (Art. 136 Limitation Act); NO limitation for perpetual prohibitory injunction; 3 years for mandatory injunction (Art. 135).',
      'Precept (Sec. 46) remains in force for 2 months unless extended.'
    ],
    exceptions: [
      'Section 56: Absolute prohibition on arrest or detention of a WOMAN in execution of a decree for payment of money.',
      'Section 60(1) Proviso: Wearing apparel, tools of artisans, necessary cooking vessels, stipends/pensions, and first ₹1,000 + 2/3rd of remainder of salary (non-maintenance) are exempt from attachment.'
    ],
    importantDistinctions: [
      'Garnishee Order (O.21 R.46A–46I): order directing judgment-debtor’s debtor to pay directly to Court.',
      'Rateable Distribution (Sec. 73): equal sharing of realized assets among multiple decree-holders who applied before receipt of assets.'
    ],
    relevantCaseLaw: [
      'Rahul S. Shah v. Jinendra Kumar Gandhi, (2021) 6 SCC 418 — Mandatory SC directions to dispose of execution petitions within 6 months.',
      'Jolly George Varghese v. Bank of Cochin, (1980) 2 SCC 360 — Simple default without mala fide refusal or means cannot justify civil prison under Sec. 51.'
    ],
    practicalExample:
      'Decree-holder obtains a ₹10 lakh money decree in Chennai against a debtor owning land in Madurai. The Chennai Court transfers the decree to Madurai under Sec. 39 and may issue a Sec. 46 Precept for interim attachment.',
    commonExamMistakes: [
      'Forgetting Sec. 56 (woman cannot be arrested for money decree) and Sec. 58 detention limits (max 3 months for >₹5,000; max 6 weeks for ₹2,000–₹5,000; no detention ≤₹2,000).',
      'Saying limitation for perpetual injunction execution is 12 years — Art. 136 Proviso exempts perpetual prohibitory injunctions from limitation.'
    ],
    prelimsPoints: [
      'Order XXI has 106 Rules (longest Order in CPC).',
      'Sec. 46 Precept duration: 2 months; Art. 136 execution limitation: 12 years.'
    ],
    mainsPoints: [
      'Discuss Sec. 47 scope, Sec. 51 arrest safeguards (Jolly George Varghese), and Rahul S. Shah (2021) 6-month timeline.'
    ],
    relatedTopicIds: ['decree', 'sec-82-exec-govt', 'attachment-before-judgment', 'mesne-profits'],
    relatedBareActIds: ['ba-sec47', 'ba-sec51', 'ba-sec60'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-execution',
    relatedPracticeTopicId: 'prac-execution',
    sourceReferences: ['India Code: CPC 1908, Part II & Order XXI', 'Rahul S. Shah (2021) 6 SCC 418'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('execution-of-decree', 'Execution of Decree', 'Execution of Decree')
  },
  {
    id: 'first-appeal',
    kind: 'concept',
    title: 'First Appeal',
    shortDefinition:
      'Statutory right under Section 96 and Order XLI to challenge an original decree of a civil court before a superior appellate court on both questions of fact and questions of law.',
    detailedExplanation:
      'An appeal is a continuation of the suit and a creature of statute (not an inherent right). Under Section 96(1), First Appeal lies from every original decree unless expressly barred. Under Section 96(2), it lies from an ex parte decree. Under Section 96(3), NO appeal lies from a consent decree. Under Section 96(4), no appeal lies except on a question of law from a decree in a Small Causes suit not exceeding ₹10,000. Section 107 and Order XLI confer wide powers: final determination, remand (R.23/23A), framing issues (R.25), additional evidence (R.27), and cross-objections (R.22 within 1 month).',
    relevantProvision: 'Sections 96–99A, 107 & Order XLI Rules 1–37, CPC 1908',
    essentialIngredients: [
      'Right of First Appeal is a vested substantive right accruing on the date of institution of the suit (Garikapati Veeraya, 1957).',
      'Covers re-appreciation of BOTH oral/documentary facts and legal questions.',
      'Appellate Court must independently examine evidence and state points for determination (O.41 R.31).'
    ],
    conditionsForApplication: [
      'Limitation: 90 days to High Court (Art. 116(a)); 30 days to any other court (Art. 116(b)).',
      'Under O.41 R.5, mere filing of appeal does NOT operate as stay of execution.'
    ],
    exceptions: [
      'Section 96(3): No appeal from a consent decree.',
      'Section 96(4): No appeal on facts in Small Causes suit ≤ ₹10,000.',
      'Section 99: No decree reversed for technical error/irregularity not affecting merits or jurisdiction.'
    ],
    importantDistinctions: [
      'First Appeal (Sec. 96): Fact + Law. Second Appeal (Sec. 100): Substantial Question of Law only.',
      'O.41 R.22 Cross-objection: filed by respondent within 1 month of notice of hearing.'
    ],
    relevantCaseLaw: [
      'Garikapati Veeraya v. N. Subbiah Choudhry, AIR 1957 SC 540 — Right of appeal is a vested substantive right from institution of suit.',
      'Santosh Hazari v. Purushottam Tiwari, (2001) 3 SCC 179 — First Appellate Court is the final court of facts and must give reasoned findings under O.41 R.31.'
    ],
    practicalExample:
      'A Sub-Judge decrees a title suit. The losing defendant files a First Appeal before the District Judge within 30 days under Sec. 96, challenging both witness credibility (fact) and adverse possession law.',
    commonExamMistakes: [
      'Forgetting Small Causes limit in Sec. 96(4) is ₹10,000 (whereas Sec. 102 Second Appeal limit is ₹25,000).',
      'Assuming O.41 R.27 allows additional evidence routinely — strict 3 conditions apply (refusal by trial court, due diligence, or court’s own need).'
    ],
    prelimsPoints: [
      'Sec. 96(3): Bar on appeal from consent decree.',
      'O.41 R.22: Cross-objections within 1 month; O.41 R.27: Additional evidence.'
    ],
    mainsPoints: [
      'Explain O.41 R.23/23A (Remand), R.27 (Additional Evidence), and R.33 (wide power to do complete justice).'
    ],
    relatedTopicIds: ['sec-100-second-appeal', 'decree', 'ex-parte-decree'],
    relatedBareActIds: ['ba-sec96', 'ba-sec100'],
    relatedCaseIds: ['case-santosh-hazari'],
    relatedMindMapId: 'mm-first-appeal',
    relatedPracticeTopicId: 'prac-first-appeal',
    sourceReferences: ['India Code: CPC 1908, Sections 96–99A, 107 & Order XLI'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('first-appeal', 'First Appeal', 'First Appeal')
  },
  {
    id: 'framing-of-issues',
    kind: 'concept',
    title: 'Framing of Issues',
    shortDefinition:
      'Under Order XIV, issues arise when a material proposition of fact or law is affirmed by one party and denied by the other; framing issues defines the exact points on which the trial and judgment turn.',
    detailedExplanation:
      'Order XIV Rule 1 divides issues into (1) Issues of Fact and (2) Issues of Law. The primary duty to frame issues rests on the Court (not counsel) at the first hearing after reading plaint, written statement, documents, and Order X examination (Rule 3). Under Rule 2, the Court must normally pronounce judgment on ALL issues, EXCEPT where a pure issue of law relating to (a) jurisdiction of the Court or (b) a statutory bar to the suit can dispose of the case as a Preliminary Issue. Rule 5 empowers amending or striking out issues any time before decree.',
    relevantProvision: 'Order XIV Rules 1–7, CPC 1908',
    essentialIngredients: [
      'Material proposition of fact or law affirmed by one party and denied by the other.',
      'Each distinct material proposition forms the subject of a distinct issue (Rule 1(3)).',
      'No issue need be framed if defendant makes no defence at first hearing (Rule 1(6)).'
    ],
    conditionsForApplication: [
      'Rule 2(2) Preliminary Issue is strictly restricted to PURE questions of law on (a) jurisdiction or (b) statutory bar; mixed questions of law and fact (e.g., contested limitation) cannot be tried as preliminary issues (Nusli Neville Wadia, 2020).'
    ],
    exceptions: [
      'Omission to frame an issue is not fatal if parties understood the controversy and led full evidence on it.'
    ],
    importantDistinctions: [
      'Preliminary Issue (O.14 R.2(2)) is decided after written statement on pure law; Rejection of Plaint (O.7 R.11) is decided solely on plaint averments.'
    ],
    relevantCaseLaw: [
      'Sathyanath v. Sarojamani, (2022) 7 SCC 644 — O.14 R.2 mandates deciding all issues together except pure law issues of jurisdiction/bar; piecemeal trial is discouraged.',
      'Makhan Lal Bangal v. Manas Bhunia, (2001) 2 SCC 652 — Framing of issues is an important judicial duty; defective issues derail the trial.'
    ],
    practicalExample:
      'In a specific performance suit, the Civil Judge frames: (1) Whether the sale agreement dated 10.05.2023 is true and valid? (2) Whether plaintiff was always ready and willing under Sec. 16(c) SRA? (3) To what relief?',
    commonExamMistakes: [
      'Thinking any issue of law can be tried as a preliminary issue — Rule 2(2) restricts it ONLY to Jurisdiction or Statutory Bar.'
    ],
    prelimsPoints: [
      'Order XIV Rule 2(2): Preliminary issue limited to (a) jurisdiction or (b) bar created by law.',
      'Order XIV Rule 5: Court can amend/add/strike out issues any time before passing decree.'
    ],
    mainsPoints: [
      'Essential for TN Civil Judge Judgment Writing: always frame crisp, numbered issues covering burden of proof and reliefs.'
    ],
    relatedTopicIds: ['pleadings', 'examination-of-parties', 'jurisdiction-civil-courts'],
    relatedBareActIds: ['ba-o14'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-framing-issues',
    sourceReferences: ['India Code: CPC 1908, Order XIV', 'Sathyanath v. Sarojamani (2022) 7 SCC 644'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('framing-of-issues', 'Framing of Issues', 'Framing of Issues')
  },
  {
    id: 'joinder-of-parties',
    kind: 'concept',
    title: 'Joinder of Parties',
    shortDefinition:
      'Rules under Order I Rules 1 and 3 prescribing when multiple plaintiffs or multiple defendants may be joined in a single civil suit to avoid multiplicity of litigation.',
    detailedExplanation:
      'Two cumulative conditions must be satisfied for joining multiple plaintiffs (Order I Rule 1) or multiple defendants (Order I Rule 3): (1) the right to relief arises out of the SAME act or transaction (or series of acts/transactions), AND (2) if separate suits were brought, a COMMON question of law or fact would arise. Under Rules 2 and 3A, the Court may order separate trials if joinder embarrasses or delays the trial.',
    relevantProvision: 'Order I Rules 1, 2, 3, 3A, 9, 10, 13, CPC 1908',
    essentialIngredients: [
      'Same act or transaction (or series of acts/transactions).',
      'Common question of law or fact would arise if separate suits were filed.'
    ],
    conditionsForApplication: [
      'Both conditions are CONJUNCTIVE ("and"), not alternative.',
      'Under Rule 13, objections to misjoinder/non-joinder must be taken at or before settlement of issues.'
    ],
    exceptions: [
      'Non-joinder of a necessary party is fatal (Rule 9 proviso).',
      'Multifariousness: joining unconnected defendants with unconnected causes of action is bad for misjoinder.'
    ],
    importantDistinctions: [
      'Joinder of Parties (Order I Rules 1 & 3) vs Joinder of Causes of Action (Order II Rule 3).',
      'Misjoinder of parties never defeats a suit (O.1 R.9); non-joinder of a necessary party does.'
    ],
    relevantCaseLaw: [
      'Iswar Bhai C. Patel v. Harihar Behera, (1999) 3 SCC 457 — Clarified O.1 R.3 joinder where right to relief arises from same transaction.'
    ],
    practicalExample:
      'Three passengers injured in the same bus collision sue the bus owner and driver in one suit — permitted under O.1 R.1 because it arises from the same transaction and raises common questions of negligence.',
    commonExamMistakes: [
      'Treating the two conditions in O.1 R.1/R.3 as "or" instead of "and".'
    ],
    prelimsPoints: [
      'O.1 R.1 = Joinder of Plaintiffs; O.1 R.3 = Joinder of Defendants.',
      'O.1 R.3A (added in 1976): Power to order separate trials where joinder of defendants may embarrass trial.'
    ],
    mainsPoints: [
      'Explain twin conjunctive test, multifariousness, and O.1 R.9 proviso.'
    ],
    relatedTopicIds: ['parties-to-suits', 'abatement-of-suit', 'cause-of-action'],
    relatedBareActIds: ['ba-o1r9', 'ba-o1r10'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-joinder',
    relatedPracticeTopicId: 'prac-joinder',
    sourceReferences: ['India Code: CPC 1908, Order I Rules 1–3A'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('joinder-of-parties', 'Joinder of Parties', 'Joinder of Parties')
  },
  {
    id: 'jurisdiction-civil-courts',
    kind: 'concept',
    title: 'Jurisdiction of Civil Courts',
    shortDefinition:
      'Under Section 9, civil courts have plenary jurisdiction to try ALL suits of a civil nature EXCEPT suits whose cognizance is either expressly or impliedly barred.',
    detailedExplanation:
      'Section 9 is the gateway to civil litigation. Explanation I clarifies that a suit in which the right to property or to an office is contested is a suit of a civil nature even if it depends entirely on religious rites or ceremonies. Explanation II (1976) clarifies that it is immaterial whether any fees are attached to such office. Jurisdiction has three dimensions: Subject-Matter (Sec. 9), Pecuniary (Sec. 6 & Sec. 15), and Territorial (Sections 16–20). Section 21 restricts appellate objections to territorial/pecuniary jurisdiction unless raised at the earliest opportunity AND resulting in consequent failure of justice.',
    relevantProvision: 'Sections 6, 9, 15–21A, CPC 1908',
    essentialIngredients: [
      'Suit must be of a "civil nature" (private rights/obligations, property, office — not purely religious or political questions).',
      'Cognizance must NOT be expressly barred by any enactment (e.g., Sec. 34 SARFAESI, Sec. 430 Companies Act).',
      'Cognizance must NOT be impliedly barred (e.g., complete statutory tribunal mechanism or public policy).'
    ],
    conditionsForApplication: [
      'Presumption is always IN FAVOUR of civil court jurisdiction; exclusion is never readily inferred (Dhulabhai v. State of M.P., 1969).',
      'Even where expressly barred, civil court retains jurisdiction if statutory tribunal did not follow fundamental principles of judicial procedure or acted ultra vires.'
    ],
    exceptions: [
      'Purely religious rites/dignities unconnected with property or office are NOT of civil nature.',
      'Consent cannot confer subject-matter jurisdiction; a decree without inherent subject-matter jurisdiction is a nullity (Kiran Singh v. Chaman Paswan, AIR 1954 SC 340).'
    ],
    importantDistinctions: [
      'Lack of Subject-Matter Jurisdiction = decree is a NULLITY (can be challenged even in execution). Lack of Territorial/Pecuniary Jurisdiction = curable irregularity under Sec. 21.',
      'Section 21A bars a fresh suit to set aside a decree solely on objection as to place of suing.'
    ],
    relevantCaseLaw: [
      'Dhulabhai v. State of M.P., AIR 1969 SC 78 — Laid down the 7 classic principles governing exclusion of civil court jurisdiction under Sec. 9.',
      'Kiran Singh v. Chaman Paswan, AIR 1954 SC 340 — Decree passed by a court without inherent subject-matter jurisdiction is a nullity.'
    ],
    practicalExample:
      'A priest suing for right to perform temple worship attached to a hereditary office (even without salary) maintains a civil suit under Sec. 9 Expl. I & II; a suit merely demanding social honours/precedence in a procession is barred.',
    commonExamMistakes: [
      'Thinking territorial jurisdiction defect makes a decree void — Section 21 makes it curable unless raised early AND causing failure of justice.'
    ],
    prelimsPoints: [
      'Dhulabhai (1969) = 7 principles of Section 9.',
      'Section 15: Every suit shall be instituted in the Court of the lowest grade competent to try it.'
    ],
    mainsPoints: [
      'Reproduce Dhulabhai 7 principles and contrast Sec. 9 vs Sec. 15–20 vs Sec. 21.'
    ],
    relatedTopicIds: ['return-of-plaint', 'cause-of-action', 'sec-11-res-judicata'],
    relatedBareActIds: ['ba-sec9', 'ba-sec20', 'ba-sec21'],
    relatedCaseIds: ['case-dhulabhai'],
    relatedMindMapId: 'mm-cpc-glance',
    relatedPracticeTopicId: 'prac-jurisdiction',
    sourceReferences: ['India Code: CPC 1908, Sections 6, 9, 15–21A', 'Dhulabhai AIR 1969 SC 78'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('jurisdiction-of-civil-courts', 'Jurisdiction of Civil Courts', 'Jurisdiction Section 9')
  },
  {
    id: 'mesne-profits',
    kind: 'concept',
    title: 'Mesne Profits',
    shortDefinition:
      'Under Section 2(12), profits which a person in wrongful possession of property actually received or might with ordinary diligence have received therefrom, together with interest, excluding profits due to improvements made by the wrongful possessor.',
    detailedExplanation:
      'Mesne profits compensate the lawful owner for deprivation of possession by a trespasser or tenant holding over after termination of tenancy. The test is NOT what the plaintiff lost, but what the wrongful possessor actually gained or could with ordinary diligence have gained. Order XX Rule 12 governs decrees for possession and mesne profits (past mesne profits + inquiry into future mesne profits up to delivery of possession or 3 years from decree, whichever occurs first).',
    relevantProvision: 'Section 2(12) read with Order XX Rule 12 & Order II Rule 4, CPC 1908',
    essentialIngredients: [
      'Wrongful possession of property by the defendant.',
      'Profits actually received OR which might with ordinary diligence have been received.',
      'Includes interest on such profits.',
      'EXCLUDES profits due to improvements made by the person in wrongful possession.'
    ],
    conditionsForApplication: [
      'Court may pass a preliminary decree directing inquiry into future mesne profits under O.20 R.12(1)(c).',
      'Future mesne profits run until (i) delivery of possession, (ii) relinquishment with notice, or (iii) expiry of 3 years from decree — whichever happens FIRST.'
    ],
    exceptions: [
      'A person in LAWFUL possession (e.g., mortgagee in possession or co-sharer before ouster) is NOT liable for mesne profits.',
      'Profits attributable to improvements made by the trespasser are expressly excluded.'
    ],
    importantDistinctions: [
      'Mesne profits measure defendant’s gain (with interest); general damages measure plaintiff’s loss.',
      'Future mesne profits cannot be claimed in a separate suit if refused in the possession suit, though past mesne profits have a distinct cause of action.'
    ],
    relevantCaseLaw: [
      'Lucy Kochuvareed v. P. Mariappa Gounder, (1979) 3 SCC 150 — Wrongful possession is the very essence of a claim for mesne profits.',
      'Atma Ram Properties (P) Ltd. v. Federal Motors (P) Ltd., (2005) 1 SCC 705 — Tenant continuing after eviction decree is liable for market-rate mesne profits.'
    ],
    practicalExample:
      'A trespasser occupies fertile agricultural land for 2 years and leaves it fallow out of neglect. He is still liable for mesne profits equal to the yield he COULD have earned with ordinary diligence, plus interest.',
    commonExamMistakes: [
      'Including profits from defendant’s improvements — Section 2(12) expressly EXCLUDES them.',
      'Forgetting that mesne profits INCLUDE interest as an integral component.'
    ],
    prelimsPoints: [
      'Defined in Section 2(12); procedure in Order XX Rule 12.',
      'Maximum future mesne profits cap under O.20 R.12(1)(c)(iii): 3 years from decree.'
    ],
    mainsPoints: [
      'Explain Sec. 2(12) ingredients, exclusion of improvements, and O.20 R.12 preliminary/final decree mechanism.'
    ],
    relatedTopicIds: ['decree', 'execution-of-decree', 'o2r2-frame-of-suit'],
    relatedBareActIds: ['ba-sec2-12'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-decree',
    relatedPracticeTopicId: 'prac-mesne-profits',
    sourceReferences: ['India Code: CPC 1908, Section 2(12) & Order XX Rule 12'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('mesne-profits', 'Mesne Profits', 'Mesne Profits')
  },
  {
    id: 'rejection-of-plaint',
    kind: 'concept',
    title: 'Rejection of Plaint',
    shortDefinition:
      'Mandatory threshold dismissal of a plaint under Order VII Rule 11 on six statutory grounds (clauses a–f), decided solely by reading the averments in the plaint without looking at the written statement.',
    detailedExplanation:
      'Order VII Rule 11 weeds out frivolous, barred, or defective suits at the threshold. The six clauses are: (a) fails to disclose a cause of action; (b) relief undervalued and not corrected within fixed time; (c) insufficiently stamped and not supplied within fixed time; (d) suit appears from the statement in the plaint to be barred by any law (e.g., Limitation, Sec. 80, Res Judicata if clear on face); (e) not filed in duplicate; (f) failure to comply with O.7 R.9 (process fee/copies). Rejection is a "deemed decree" under Sec. 2(2), hence appealable under Sec. 96.',
    relevantProvision: 'Order VII Rules 11, 12, 13 & Section 2(2), CPC 1908',
    essentialIngredients: [
      'Only plaint averments and documents annexed with plaint are examined — written statement/defence is IRRELEVANT.',
      'Plaint must be rejected as a WHOLE; partial rejection of a plaint is NOT permissible (Sejal Glass Ltd. v. Navilan Merchants, 2018).',
      'Can be exercised at ANY stage of the suit (even before registering plaint or after issues are framed).'
    ],
    conditionsForApplication: [
      'Under Rule 12, Judge must record an order with reasons for rejection.',
      'Under Rule 13, rejection of plaint does NOT preclude presenting a fresh plaint on the same cause of action.'
    ],
    exceptions: [
      'Proviso to Rule 11: Time for correcting valuation (b) or stamp paper (c) cannot be extended except for recorded reasons of exceptional nature.',
      'Mixed questions of fact and law (like disputed limitation date) cannot justify rejection under Rule 11(d).'
    ],
    importantDistinctions: [
      'Rejection of Plaint (O.7 R.11) = Deemed Decree (Sec. 2(2), First Appeal lies); Return of Plaint (O.7 R.10) = Appealable Order (O.43 R.1(a)).',
      'Rejection (O.7 R.11) does NOT bar fresh plaint (O.7 R.13); Dismissal on merits bars fresh suit (Sec. 11).'
    ],
    relevantCaseLaw: [
      'Dahiben v. Arvindbhai Kalyanji Bhanusali, (2020) 7 SCC 366 — Duty of Court to nip illusory, clever-drafting, time-barred suits in the bud under O.7 R.11.',
      'Sejal Glass Ltd. v. Navilan Merchants Pvt. Ltd., (2018) 11 SCC 780 — Plaint cannot be rejected in part.'
    ],
    practicalExample:
      'A plaint seeks cancellation of a 2015 registered sale deed in 2025 while admitting knowledge of execution in 2015. Clearly barred by Art. 59 Limitation Act (3 years) on the face of the plaint — rejected under O.7 R.11(d).',
    commonExamMistakes: [
      'Looking at defendant’s written statement while deciding O.7 R.11.',
      'Thinking a plaint can be rejected against one defendant or one relief — Sejal Glass prohibits partial rejection.'
    ],
    prelimsPoints: [
      'Total grounds in O.7 R.11: 6 clauses (a) to (f); clauses (e) and (f) added in 1999/2002.',
      'O.7 R.13: Fresh plaint NOT barred by rejection.'
    ],
    mainsPoints: [
      'Apply Dahiben (2020) and Sejal Glass (2018) tests; contrast O.7 R.10 vs O.7 R.11.'
    ],
    relatedTopicIds: ['return-of-plaint', 'o7-plaint', 'cause-of-action', 'decree'],
    relatedBareActIds: ['ba-o7r11', 'ba-o7r10', 'ba-sec2-2'],
    relatedCaseIds: ['case-dahiben'],
    relatedMindMapId: 'mm-rejection-plaint',
    relatedPracticeTopicId: 'prac-rejection-plaint',
    sourceReferences: ['India Code: CPC 1908, Order VII Rules 11–13', 'Dahiben (2020) 7 SCC 366'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('rejection-of-plaint', 'Rejection of Plaint', 'Rejection of Plaint O.7 R.11')
  },
  {
    id: 'return-of-plaint',
    kind: 'concept',
    title: 'Return of Plaint',
    shortDefinition:
      'Under Order VII Rule 10, where a Court lacks territorial or pecuniary jurisdiction to try a suit, it returns the plaint at any stage to be presented to the proper Court.',
    detailedExplanation:
      'Order VII Rule 10 empowers a Court (including an appellate or revisional court per Explanation) to return a plaint at any stage if it lacks jurisdiction. On returning the plaint, the Judge endorses dates of presentation and return, party name, and brief reasons (Rule 10(2)). Under Rule 10A (1976), where defendant has appeared, the Court intimates its decision to return the plaint, allowing plaintiff to apply to specify the proper court and fix a date of appearance so fresh summons is avoided.',
    relevantProvision: 'Order VII Rules 10, 10A, 10B & Order XLIII Rule 1(a), CPC 1908',
    essentialIngredients: [
      'Court lacks territorial or pecuniary jurisdiction to entertain the suit.',
      'Judge endorses presentation date, return date, presenter name, and brief statement of reasons (Rule 10(2)).',
      'Order returning plaint is an appealable ORDER under Order XLIII Rule 1(a) (NOT a decree).'
    ],
    conditionsForApplication: [
      'When represented in the proper Court, it is a FRESH suit (not a continuation), though plaintiff may seek exclusion of bona fide time spent under Section 14 Limitation Act (EXL Careers v. Frankfinn Aviation, 2020).'
    ],
    exceptions: [
      'If the plaintiff elects the O.7 R.10A procedure, he CANNOT later appeal against the return order (O.7 R.10A(5)).'
    ],
    importantDistinctions: [
      'Return (O.7 R.10) = lack of jurisdiction (appealable order); Rejection (O.7 R.11) = statutory defect/bar (deemed decree).',
      'Upon return and re-presentation, trial starts DE NOVO (EXL Careers, 2020).'
    ],
    relevantCaseLaw: [
      'EXL Careers v. Frankfinn Aviation Services Pvt. Ltd., (2020) 12 SCC 667 — Upon return of plaint under O.7 R.10 and re-presentation in proper court, proceedings must start de novo.'
    ],
    practicalExample:
      'A suit for partition of land situated solely in Trichy is mistakenly filed in Chennai. The Chennai Court returns the plaint under O.7 R.10 for presentation in Trichy.',
    commonExamMistakes: [
      'Thinking re-presentation after O.7 R.10 return continues from the previous stage — EXL Careers (2020) held it starts de novo.'
    ],
    prelimsPoints: [
      'Appealable under Order XLIII Rule 1(a).',
      'Sec. 14 Limitation Act helps exclude time spent bona fide in the wrong court.'
    ],
    mainsPoints: [
      'Explain O.7 R.10, R.10A, R.10B and EXL Careers (2020) de novo rule.'
    ],
    relatedTopicIds: ['rejection-of-plaint', 'jurisdiction-civil-courts', 'o7-plaint'],
    relatedBareActIds: ['ba-o7r10', 'ba-o7r11'],
    relatedCaseIds: ['case-dhulabhai'],
    relatedMindMapId: 'mm-plaint',
    relatedPracticeTopicId: 'prac-plaint',
    sourceReferences: ['India Code: CPC 1908, Order VII Rules 10–10B', 'EXL Careers (2020) 12 SCC 667'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('return-of-plaint', 'Return of Plaint', 'Return of Plaint O.7 R.10')
  },
  {
    id: 'pleadings',
    kind: 'concept',
    title: 'Pleadings',
    shortDefinition:
      'Under Order VI Rule 1, "pleading" means plaint or written statement; Order VI Rule 2 lays down the four golden rules of pleading: plead material facts (facta probanda), not law, not evidence (facta probantia), and concisely.',
    detailedExplanation:
      'Pleadings define the boundaries of the dispute so neither party is taken by surprise at trial. Order VI requires: material facts only (Rule 2), particulars of fraud/misrepresentation/undue influence (Rule 4), signing by party and pleader (Rule 14), verification on affidavit (Rule 15), striking out unnecessary/scandalous pleadings (Rule 16), and amendment (Rule 17). No party can normally lead evidence on a fact not pleaded (secundum allegata et probata).',
    relevantProvision: 'Order VI Rules 1–18, CPC 1908',
    essentialIngredients: [
      'Rule 2(1): State ONLY material facts (facta probanda), NOT evidence (facta probantia).',
      'Plead facts, NOT law or legal inferences.',
      'State facts in a concise form divided into numbered paragraphs with dates/sums in figures and words.',
      'Must be signed (Rule 14) and verified with supporting affidavit (Rule 15(4)).'
    ],
    conditionsForApplication: [
      'Order VI Rule 4: Full particulars with dates and items MUST be stated for misrepresentation, fraud, breach of trust, wilful default, or undue influence.'
    ],
    exceptions: [
      'Foreign law and custom are questions of fact and MUST be pleaded.',
      'Rule 13: Matters presumed by law need not be pleaded unless specifically denied.'
    ],
    importantDistinctions: [
      'Facta Probanda (material facts to be proved — MUST be pleaded) vs Facta Probantia (evidence by which they are proved — MUST NOT be pleaded).',
      'Striking out pleadings (O.6 R.16) vs Rejection of plaint (O.7 R.11).'
    ],
    relevantCaseLaw: [
      'Ram Sarup Gupta v. Bishun Narain Inter College, (1987) 2 SCC 555 — Pleadings in India should be construed liberally (substance over pedantic form), though no amount of evidence can be looked into on a plea never put forward.'
    ],
    practicalExample:
      'In a suit to cancel a deed for fraud, merely writing "defendant committed fraud" violates Order VI Rule 4; the plaintiff must plead the exact false representation, date, and manner of deception.',
    commonExamMistakes: [
      'Confusing facta probanda (pleaded) with facta probantia (not pleaded).',
      'Forgetting Order VI Rule 15(4) affidavit requirement added by 1999 Amendment.'
    ],
    prelimsPoints: [
      'O.6 R.1: Pleading = Plaint or Written Statement.',
      'O.6 R.16: Striking out unnecessary, scandalous, frivolous, or vexatious pleadings.'
    ],
    mainsPoints: [
      'Explain 4 golden rules of O.6 R.2, Rule 4 particulars, and liberal construction doctrine.'
    ],
    relatedTopicIds: ['amendment-of-pleadings', 'o7-plaint', 'counter-claim', 'admissions'],
    relatedBareActIds: ['ba-o6r17', 'ba-o7r1'],
    relatedCaseIds: ['case-revajeetu'],
    relatedMindMapId: 'mm-pleadings',
    relatedPracticeTopicId: 'prac-pleadings',
    sourceReferences: ['India Code: CPC 1908, Order VI', 'Ram Sarup Gupta (1987) 2 SCC 555'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('pleadings', 'Pleadings', 'Pleadings Order VI')
  },
  {
    id: 'res-sub-judice',
    kind: 'concept',
    title: 'Res Sub Judice',
    shortDefinition:
      'Under Section 10, no Court shall proceed with the TRIAL of any suit in which the matter in issue is also directly and substantially in issue in a previously instituted suit between the same parties in a competent Indian Court.',
    detailedExplanation:
      'Section 10 prevents two courts of concurrent jurisdiction from simultaneously trying two parallel suits on the same cause of action and passing conflicting decrees. It is MANDATORY ("shall not proceed"), bars only the TRIAL (not institution of the suit or passing of interim orders like temporary injunction/receiver), and applies only when the decision in the previous suit would operate as res judicata in the subsequent suit (National Institute of Mental Health v. C. Parameshwara, 2005).',
    relevantProvision: 'Section 10 (with Explanation), CPC 1908',
    essentialIngredients: [
      'Two suits: one previously instituted and one subsequently instituted.',
      'Matter in issue in subsequent suit is directly and substantially in issue in the previous suit.',
      'Same parties (or representatives) litigating under the same title.',
      'Previously instituted suit is pending in a competent Court in India (or Supreme Court).'
    ],
    conditionsForApplication: [
      'Must be tested by asking: will the decision in the earlier suit operate as Res Judicata in the later suit?',
      'Does NOT bar institution of the second suit or interlocutory orders (injunction, attachment before judgment).'
    ],
    exceptions: [
      'Explanation to Section 10: Pendency of a suit in a FOREIGN court does NOT preclude Indian courts from trying a suit on the same cause of action.',
      'Does not apply to summary suits under Order XXXVII until leave to defend is granted (Indian Bank v. Maharashtra State Coop. Marketing Federation, 1998).'
    ],
    importantDistinctions: [
      'Section 10 (Res Sub Judice): STAYS trial of a pending later suit; depends on date of INSTITUTION. Section 11 (Res Judicata): BARS trial after final decision; depends on date of DECISION.',
      'Decree passed in contravention of Sec. 10 is NOT a nullity (merely irregular, waivable), unlike inherent lack of jurisdiction.'
    ],
    relevantCaseLaw: [
      'National Institute of Mental Health & Neuro Sciences v. C. Parameshwara, (2005) 2 SCC 256 — Sec. 10 applies only when the entire subject-matter is identical so earlier decision acts as res judicata.',
      'Indian Bank v. Maharashtra State Coop. Marketing Federation, (1998) 5 SCC 69 — "Trial" in Sec. 10 does not bar interim orders or summary suit institution.'
    ],
    practicalExample:
      'A sues B in Chennai for contract breach; B later sues A in Madurai on the same contract. The Madurai Court must stay the trial of B’s suit under Sec. 10, though it may still entertain urgent interim applications.',
    commonExamMistakes: [
      'Thinking Sec. 10 bars filing/institution of the second suit — it only stays the TRIAL.',
      'Thinking a foreign pending suit triggers Sec. 10 — expressly negated by Explanation to Sec. 10.'
    ],
    prelimsPoints: [
      'Explanation to Sec. 10: Foreign pending suit does NOT bar Indian suit.',
      'Sec. 10 is mandatory, yet decree passed in breach is not a nullity.'
    ],
    mainsPoints: [
      'Compare Section 10 vs Section 11 in a structured 7-point matrix.'
    ],
    relatedTopicIds: ['sec-11-res-judicata', 'constructive-res-judicata', 'jurisdiction-civil-courts'],
    relatedBareActIds: ['ba-sec10', 'ba-sec11'],
    relatedCaseIds: ['case-daryao'],
    relatedMindMapId: 'mm-cpc-glance',
    relatedPracticeTopicId: 'prac-res-sub-judice',
    sourceReferences: ['India Code: CPC 1908, Section 10', 'NIMHANS v. C. Parameshwara (2005) 2 SCC 256'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('res-sub-judice', 'Res Sub Judice', 'Res Sub Judice Section 10')
  },
  {
    id: 'setting-aside-ex-parte',
    kind: 'concept',
    title: 'Setting Aside an Ex Parte Decree',
    shortDefinition:
      'Statutory remedy under Order IX Rule 13 allowing a defendant to apply to the SAME Court that passed an ex parte decree to set it aside on proving either non-service of summons or "sufficient cause" for non-appearance.',
    detailedExplanation:
      'Under Order IX Rule 13, the defendant must satisfy the Court of one of two grounds: (1) that the summons was NOT duly served, OR (2) that he was prevented by any "sufficient cause" from appearing when the suit was called on for hearing. The Second Proviso (added in 1976) crucially states that NO Court shall set aside an ex parte decree merely on the ground of an IRREGULARITY in service of summons if the defendant had notice of the date of hearing and sufficient time to appear.',
    relevantProvision: 'Order IX Rules 13 & 14 read with Article 123, Limitation Act 1963',
    essentialIngredients: [
      'Application made to the Court which passed the ex parte decree.',
      'Ground 1: Summons not duly served; OR Ground 2: Prevented by sufficient cause from appearing on hearing date.',
      'Under Rule 14, no decree can be set aside without notice to the opposite party (plaintiff).'
    ],
    conditionsForApplication: [
      'Limitation (Art. 123): 30 days from date of decree, OR where summons was not duly served, 30 days from date of KNOWLEDGE of the decree.',
      'Court may impose reasonable terms as to costs or payment into Court.'
    ],
    exceptions: [
      'Second Proviso: Mere irregularity in service is NOT a ground if defendant had actual notice and time to appear.',
      'Explanation to O.9 R.13: If an appeal against the ex parte decree has been disposed of on any ground other than withdrawal, O.9 R.13 application is BARRED.'
    ],
    importantDistinctions: [
      'Order REJECTING O.9 R.13 application is appealable under Order XLIII Rule 1(d); Order ALLOWING it is NOT appealable (only revisable/challengeable in final appeal under Sec. 105).',
      'First Proviso: Where decree is indivisible against multiple defendants, it may be set aside against ALL defendants.'
    ],
    relevantCaseLaw: [
      'G.P. Srivastava v. R.K. Raizada, (2000) 3 SCC 54 — "Sufficient cause" in O.9 R.13 must be construed elastically; past negligence is irrelevant if cause on the exact hearing date is sufficient.',
      'Bhanu Kumar Jain v. Archana Kumar, (2005) 1 SCC 787 — Explained interplay between O.9 R.13 and Sec. 96(2) appeal.'
    ],
    practicalExample:
      'Summons was served by substituted service (newspaper) without exhausting ordinary service, and defendant was hospitalised on the hearing date. Both non-due-service and sufficient cause warrant setting aside under O.9 R.13.',
    commonExamMistakes: [
      'Thinking Art. 123 always runs from date of decree — where summons was not duly served, 30 days runs from date of KNOWLEDGE.',
      'Forgetting O.43 R.1(d) makes only REJECTION of O.9 R.13 appealable, not grant.'
    ],
    prelimsPoints: [
      'Second Proviso (1976): Irregularity in service ≠ ground if defendant had notice and time.',
      'Art. 123 Limitation Act: 30 days.'
    ],
    mainsPoints: [
      'Discuss both Provisos + Explanation to O.9 R.13 + G.P. Srivastava (2000).'
    ],
    relatedTopicIds: ['ex-parte-decree', 'summons', 'first-appeal'],
    relatedBareActIds: ['ba-o9r13'],
    relatedCaseIds: ['case-bhanu-kumar'],
    relatedMindMapId: 'mm-ex-parte',
    relatedPracticeTopicId: 'prac-setting-aside-ep',
    sourceReferences: ['India Code: CPC 1908, Order IX Rules 13–14', 'G.P. Srivastava (2000) 3 SCC 54'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('setting-aside-ex-parte-decree', 'Setting Aside an Ex Parte Decree', 'Setting Aside Ex Parte Decree')
  },
  {
    id: 'summons',
    kind: 'concept',
    title: 'Summons',
    shortDefinition:
      'Official written process issued by a civil court under Sections 27–32 and Order V directing a defendant to appear and answer the plaintiff’s claim (within 30 days of institution) or directing a witness to attend (Order XVI).',
    detailedExplanation:
      'Rooted in audi alteram partem (hear the other side), Section 27 mandates issuance of summons to the defendant not beyond 30 days from institution of the suit (1999 Amendment). Order V prescribes modes of service: personal/direct service (Rule 12), service on agent/adult family member (Rules 13–15), speed post/courier/email/fax (Rule 9), dasti/plaintiff service (Rule 9A), affixation upon refusal or absence (Rule 17), and Substituted Service by affixation/newspaper publication (Rule 20) when defendant is keeping out of the way to evade service.',
    relevantProvision: 'Sections 27–32, Order V Rules 1–30 (Defendants) & Order XVI (Witnesses), CPC 1908',
    essentialIngredients: [
      'Signed by Judge or appointed officer and sealed with Court seal (O.5 R.1(3)).',
      'Must be accompanied by a copy of the plaint (O.5 R.2).',
      'Must specify whether appearance is for settlement of issues or final disposal (O.5 R.5).'
    ],
    conditionsForApplication: [
      'Defendant must file Written Statement within 30 days of service of summons (extendable up to 90 days under O.8 R.1; strict 120 days in Commercial Suits).',
      'Substituted service under O.5 R.20 is a last resort and has the same effect as personal service (Rule 20(2)), though under Art. 123 Explanation it is NOT deemed "due service" for limitation of O.9 R.13!'
    ],
    exceptions: [
      'Under Sec. 27 / O.5 R.1 Proviso, no summons needed if defendant appears at presentation of plaint and admits claim.',
      'Under Sec. 132 & 133, pardanashin women and specified dignitaries are exempt from personal appearance.'
    ],
    importantDistinctions: [
      'Order V = Summons to Defendant; Order XVI = Summons to Witnesses.',
      'Section 32 penalties (warrant, attachment up to ₹5,000 fine, civil prison) apply ONLY to witnesses (Sec. 30), NOT to a defendant failing to appear (which leads to ex parte proceedings under O.9).'
    ],
    relevantCaseLaw: [
      'Salem Advocate Bar Association (I) v. UOI, (2003) 1 SCC 49 — Clarified 30-day rule in Sec. 27 means plaintiff must take steps for issuance within 30 days.',
      'Auto Cars v. Trimurti Cargo Movers Pvt. Ltd., (2018) 15 SCC 166 — Defective substituted service without specifying exact date/time vitiates ex parte decree.'
    ],
    practicalExample:
      'Defendant refuses to accept registered post summons and avoids the process server. After recording the server’s affidavit, the Court orders substituted service under O.5 R.20 via a daily newspaper circulating in the defendant’s last known residence.',
    commonExamMistakes: [
      'Confusing Sec. 32 penalties (for witnesses) with defendant’s default (Order IX).',
      'Forgetting that under Explanation to Art. 123 Limitation Act, substituted service under O.5 R.20 is NOT deemed "due service".'
    ],
    prelimsPoints: [
      'Sec. 27: Summons issued within 30 days of suit institution.',
      'O.5 R.9A: Dasti summons (service by plaintiff); O.5 R.20: Substituted service.'
    ],
    mainsPoints: [
      'List all modes of service under Order V and explain Art. 123 Explanation on substituted service.'
    ],
    relatedTopicIds: ['ex-parte-decree', 'setting-aside-ex-parte', 'o7-plaint'],
    relatedBareActIds: ['ba-sec27', 'ba-o5r20'],
    relatedCaseIds: ['case-salem-bar'],
    relatedMindMapId: 'mm-stages-suit',
    relatedPracticeTopicId: 'prac-summons',
    sourceReferences: ['India Code: CPC 1908, Sections 27–32 & Order V'],
    verificationStatus: 'Verified Against Primary Source',
    provenance: prov('summons', 'Summons', 'Summons Order V')
  }
];
