import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Limitation Act, 1963',
    provision,
    lawVersion: 'Limitation Act, 1963 (Act 36 of 1963 — India Code Consolidated)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/1565',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-01'
  };
}

function leaf(
  id: string,
  title: string,
  provision: string,
  shortExplanation: string,
  examImportance: 'Critical' | 'High' | 'Medium' = 'High'
): VisualMindNode {
  return {
    id,
    title,
    level: 'concept',
    shortExplanation,
    detailedExplanation: shortExplanation,
    statutory: stat(provision),
    examImportance,
    difficulty: 'Moderate'
  };
}

function makeMap(
  id: string,
  title: string,
  cpcProvisions: string,
  relatedExplainerId: string,
  relatedPracticeTopicId: string,
  summary: string,
  branches: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes: [summary, ...branches.map(b => `${b.title}: ${b.shortExplanation}`)],
    rootNode: {
      id: `${id}-root`,
      title,
      level: 'subject',
      shortExplanation: summary,
      detailedExplanation: summary,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children: branches
    }
  };
}

export const LIMITATION_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('lim-mm-1', '1. Limitation Act at a Glance', 'Secs. 1–32 & 137 Articles', 'lim-exp-object', 'lim-prac-intro', 'Complete 5-part architecture & Schedule of the Limitation Act, 1963.', [
    leaf('lim-mm1-a', 'Parts I–II: Bar, Closed Court, Condonation & Disability', 'Secs. 1–11', 'Definitions, Sec. 3 mandatory bar, Sec. 4 reopening, Sec. 5 condonation, Secs. 6–9 disability & clock.'),
    leaf('lim-mm1-b', 'Part III: Computation, Exclusions & Extensions', 'Secs. 12–24', 'Certified copies (12), wrong court (14), Sec. 80 notice/stay (15), fraud (17), acknowledgment (18), part-payment (19).'),
    leaf('lim-mm1-c', 'Parts IV–V & Schedule (137 Articles)', 'Secs. 25–29 & Schedule', 'Prescription (25–27), Sec. 28 repealed 1974, Sec. 29(2) special laws; Suits (1–113), Appeals (114–117), Apps (118–137).')
  ]),
  makeMap('lim-mm-2', '2. Section 3: Bar of Limitation', 'Sec. 3 & O.VII R.11(d) CPC', 'lim-exp-sec3', 'lim-prac-sec3', 'Peremptory suo motu dismissal rule & institution dates.', [
    leaf('lim-mm2-a', 'Suo Motu Judicial Duty', 'Sec. 3(1)', 'Court MUST dismiss time-barred proceedings even if defendant is ex parte or silent (Dahiben 2020 SC).'),
    leaf('lim-mm2-b', 'Set-Off vs Counter-Claim Dates', 'Sec. 3(2)(b)', 'Set-off = same date as plaintiff\'s suit; Counter-claim = date filed in court!'),
    leaf('lim-mm2-c', 'Bars Remedy, Not Right', 'Secs. 3 & 27', 'Debt survives (revivable u/s 25(3) ICA), EXCEPT property title extinguished u/s 27; State cannot use revenue recovery (Kalliyanikutty 1999).')
  ]),
  makeMap('lim-mm-3', '3. Section 5: Condonation of Delay', 'Secs. 4 & 5', 'lim-exp-sec4-5', 'lim-prac-sec5', 'Sufficient cause discretion for appeals & applications ONLY.', [
    leaf('lim-mm3-a', 'Strict Scope Exclusions', 'Sec. 5', 'Applies ONLY to Appeals & Applications — NEVER Original Suits, NEVER Order XXI CPC execution!'),
    leaf('lim-mm3-b', 'Judicial Balance: Katiji vs Basawaraj', 'Sec. 5', 'Katiji (1987) liberal justice-oriented test vs P.K. Ramachandran (1997) & Basawaraj (2013) strict bona-fide diligence.'),
    leaf('lim-mm3-c', 'Sec. 4 Closed Court Trap', 'Sec. 4', 'Permits filing on reopening day ONLY — does NOT extend limitation for Sec. 18 acknowledgment!')
  ]),
  makeMap('lim-mm-4', '4. Legal Disability (Secs. 6 to 8) & Sec. 9', 'Secs. 6–9', 'lim-exp-disability', 'lim-prac-sec6-9', 'Protection for minors, insane & idiots + 3-year ceiling + non-stop clock.', [
    leaf('lim-mm4-a', 'Three Disabilities & Scope (Sec. 6)', 'Sec. 6', 'Minor (incl. child in womb), insane, idiot — Suits & Execution Applications ONLY (NOT Appeals!).'),
    leaf('lim-mm4-b', 'Multiple Claimants (Sec. 7) & 3-Yr Cap (Sec. 8)', 'Secs. 7–8', 'Karta valid discharge binds all; Sec. 8 caps EXTRA extension at 3 yrs & excludes pre-emption.'),
    leaf('lim-mm4-c', 'Continuous Running (Sec. 9)', 'Sec. 9', 'Once clock starts, subsequent disability never stops it (except debtor becomes creditor\'s administrator).')
  ]),
  makeMap('lim-mm-5', '5. Computation of Limitation (Secs. 12–16)', 'Secs. 12–16', 'lim-exp-sec12-13', 'lim-prac-sec12-15', 'Day exclusions, certified copies, Sec. 80 notice & death before accrual.', [
    leaf('lim-mm5-a', 'Certified Copies & Explanation (Sec. 12)', 'Sec. 12', 'Excludes accrual day + copy requisite time; pre-application decree-drafting time NOT excluded!'),
    leaf('lim-mm5-b', 'Stay, Sec. 80 Notice & Absence (Sec. 15)', 'Sec. 15', 'Excludes court stay, mandatory 2-month Sec. 80 CPC notice, receiver + 3m, and defendant\'s absence from India.'),
    leaf('lim-mm5-c', 'Pauper Leave (13) & Death Before Accrual (16)', 'Secs. 13 & 16', 'Good-faith pauper leave excluded; Sec. 16 excludes pre-emption, immovable possession & hereditary office.')
  ]),
  makeMap('lim-mm-6', '6. Section 14: Exclusion of Time (Wrong Court)', 'Sec. 14 & O.VII R.10 CPC', 'lim-exp-sec14', 'lim-prac-sec14', 'Mandatory exclusion for bona fide civil proceedings lacking jurisdiction.', [
    leaf('lim-mm6-a', '5 Cumulative Ingredients', 'Sec. 14(1)', 'Consolidated Engineering (2008): Same party, due diligence, good faith (Sec. 2(h)), defect of jurisdiction, same matter.'),
    leaf('lim-mm6-b', 'Arbitration & Tribunals', 'Secs. 14 & 29(2)', 'Applies to Sec. 34 Arbitration petitions (Consolidated Engineering) & quasi-judicial appeals (M.P. Steel 2015).'),
    leaf('lim-mm6-c', 'Both Endpoints Excluded', 'Sec. 14 Expl. (a)', 'Both filing day AND return/disposal day are excluded; misjoinder counts as defect of like nature (Expl. (c)).')
  ]),
  makeMap('lim-mm-7', '7. Section 17: Fraud and Mistake', 'Sec. 17', 'lim-exp-sec17', 'lim-prac-sec17-22', 'Postponing commencement of limitation until discovery.', [
    leaf('lim-mm7-a', 'Four Statutory Clauses', 'Sec. 17(1)(a)–(d)', 'Fraud, concealed right/title, mistake, or concealed document → runs from actual/reasonable-diligence discovery.'),
    leaf('lim-mm7-b', 'Bona Fide Purchaser & Execution Force', 'Sec. 17 Proviso & (2)', 'Protects bona fide transferee for value without notice; Sec. 17(2) gives 1 yr when JD prevents execution by fraud/force.'),
    leaf('lim-mm7-c', 'Arbitration Cap Exclusion', 'Secs. 17 & 29(2)', 'P. Radha Bai (2019 SC): Sec. 17 CANNOT extend strict 3m + 30d ceiling u/s 34(3) Arbitration Act.')
  ]),
  makeMap('lim-mm-8', '8. Section 18: Acknowledgment in Writing', 'Secs. 18 & 20', 'lim-exp-sec18', 'lim-prac-sec18-19', 'Fresh period from signed written admission of subsisting liability before expiry.', [
    leaf('lim-mm8-a', 'Before Expiry Mandatory', 'Sec. 18', 'Sampuran Singh (1999 SC): Post-expiry acknowledgment is void u/s 18 (needs Sec. 25(3) ICA promise).'),
    leaf('lim-mm8-b', 'Jural Relationship & Balance Sheets', 'Sec. 18', 'Shapoor Freedom Mazda (1961): No promise to pay needed; signed balance sheets & FCI letters qualify.'),
    leaf('lim-mm8-c', 'Agent/Karta & No Execution', 'Sec. 18 Expl. (c) & 20', 'Signed by party or authorized agent/Karta; does NOT apply to Execution Applications.')
  ]),
  makeMap('lim-mm-9', '9. Section 19: Part-Payment', 'Secs. 19 & 20', 'lim-exp-sec19', 'lim-prac-sec18-19', 'Fresh period from debt/legacy payment evidenced in writing before expiry.', [
    leaf('lim-mm9-a', 'Scope: Debt or Legacy Interest Only', 'Sec. 19', 'Narrower than Sec. 18 (which covers any property/right); payment must be BEFORE expiry.'),
    leaf('lim-mm9-b', 'Mandatory Written/Signed Proof', 'Sec. 19 Proviso', 'Must appear in payer\'s handwriting or signed writing (cheque qualifies even if dishonoured — Jiwanlal 1967 SC).'),
    leaf('lim-mm9-c', 'Sec. 18 vs Sec. 19 Contrast', 'Secs. 18 & 19', 'Sec. 18: writing signed before expiry; Sec. 19: payment before expiry (writing may be signed later).')
  ]),
  makeMap('lim-mm-10', '10. Section 22: Continuing Breach & Torts', 'Secs. 22–24', 'lim-exp-sec22-24', 'lim-prac-sec17-22', 'Fresh clock every moment vs single completed wrong with lasting injury.', [
    leaf('lim-mm10-a', 'Continuing Wrong = Sec. 22 Applies', 'Sec. 22', 'Ongoing obstruction of easement, continuing trespass, or continuous nuisance creates fresh cause every moment.'),
    leaf('lim-mm10-b', 'Continuing Injury ≠ Continuing Wrong', 'Sec. 22', 'Balakrishna Savalram (1959 SC): Single completed act (dismissal/ouster) runs once and for all.'),
    leaf('lim-mm10-c', 'Special Damage (23) & Gregorian (24)', 'Secs. 23–24', 'Acts actionable only on special damage run from injury; Gregorian calendar governs all deeds.')
  ]),
  makeMap('lim-mm-11', '11. Section 27: Extinguishment of Property Rights & Easements', 'Secs. 25–27', 'lim-exp-sec27', 'lim-prac-adverse', 'The sole statutory exception destroying substantive title upon expiry.', [
    leaf('lim-mm11-a', 'Title Extinguished (Sec. 27)', 'Sec. 27', 'Expiry of possession suit period (12y Art. 65 / 30y Art. 112) destroys owner\'s substantive title.'),
    leaf('lim-mm11-b', 'Easements by Prescription (Secs. 25–26)', 'Secs. 25–26', '20 yrs private / 30 yrs Govt ending within 2 yrs before suit (excluded in TN u/s 29(4) — use Sec. 15 Easements Act!).'),
    leaf('lim-mm11-c', 'Only Property Suits, Never Debts', 'Sec. 27', 'Sec. 27 never extinguishes money debts — only rights to recover possession of property.')
  ]),
  makeMap('lim-mm-12', '12. Adverse Possession', 'Sec. 27, Art. 65 & Art. 112', 'lim-exp-sec27', 'lim-prac-adverse', 'Nec vi, nec clam, nec precario + Sword & Shield doctrine (2019).', [
    leaf('lim-mm12-a', 'Three Classical Elements', 'Art. 65', 'Karnataka Board of Wakf (2004): Peaceful (nec vi), open (nec clam), hostile (nec precario) + animus possidendi.'),
    leaf('lim-mm12-b', '12 Years vs 30 Years', 'Arts. 65 & 112', '12 years against private owner; 30 years against Central/State Government.'),
    leaf('lim-mm12-c', 'Both Sword & Shield (2019 SC)', 'Sec. 27 & Art. 65', 'Ravinder Kaur Grewal (2019 3-Judge SC) overruled Gurdwara Sahib: perfected possessor CAN sue as plaintiff!')
  ]),
  makeMap('lim-mm-13', '13. Limitation for Suits (Schedule Part I)', 'Arts. 1–113', 'lim-exp-residuary-cpc', 'lim-prac-schedule-suits', 'High-frequency Suit Articles (1, 19, 54, 55, 58, 59, 61, 64, 65, 112, 113).', [
    leaf('lim-mm13-a', '3-Year Contract & Declaration Suits', 'Arts. 1, 19, 54, 55, 58, 59', 'Art. 1 (year close), Art. 54 (SP), Art. 58 (FIRST accrues — Khatri Hotels), Art. 59 (cancel from knowledge).'),
    leaf('lim-mm13-b', '12-Year & 30-Year Property Suits', 'Arts. 61(a), 62, 64, 65, 67, 112', '12y possession/mortgage money; 30y mortgage redemption (61a) & Govt suits (112).'),
    leaf('lim-mm13-c', 'Residuary Art. 113 (3 Years)', 'Art. 113', 'Applies when no other Article fits (incl. void administrative orders — Gurdev Singh 1991 SC).')
  ]),
  makeMap('lim-mm-14', '14. Limitation for Appeals (Schedule Part II)', 'Arts. 114–117', 'lim-exp-residuary-cpc', 'lim-prac-schedule-appeals', 'Civil & Criminal Appeal windows with Sec. 5 & Sec. 12(2) exclusions.', [
    leaf('lim-mm14-a', 'CPC Appeals (Art. 116)', 'Art. 116(a)–(b)', '90 days to High Court (First/Second Appeal); 30 days to any other Court (District/Sub-Court).'),
    leaf('lim-mm14-b', 'Intra-High Court Appeal (Art. 117)', 'Art. 117', '30 days from decree/order of same High Court to Division Bench (Letters Patent / OSA).'),
    leaf('lim-mm14-c', 'Criminal Appeals (Arts. 114–115)', 'Arts. 114–115', '90d acquittal appeal (114a), 30d death sentence to HC (115a), 60d other HC / 30d other court (115b).')
  ]),
  makeMap('lim-mm-15', '15. Limitation for Applications (Schedule Part III)', 'Arts. 118–137', 'lim-exp-residuary-cpc', 'lim-prac-schedule-appeals', '30d/60d/90d/3y/12y Application windows & Art. 137.', [
    leaf('lim-mm15-a', '30d, 60d & 90d CPC Applications', 'Arts. 122–124, 127, 131', '30d Restore (122), Ex Parte (123), Review (124); 60d Execution Sale (127 — NO Sec. 5!); 90d Revision (131).'),
    leaf('lim-mm15-b', 'Execution (Arts. 135–136)', 'Arts. 135–136', '3 yrs Mandatory Injunction (135); 12 yrs Other Decrees (136); Perpetual Injunction = NO LIMIT!'),
    leaf('lim-mm15-c', 'Residuary Art. 137 (3 Years)', 'Art. 137', 'Applies to applications under ANY Act before a Civil Court (Kerala SEB 1976 SC).')
  ]),
  makeMap('lim-mm-16', '16. Section 29(2): Special and Local Laws', 'Secs. 28 & 29(1)–(4)', 'lim-exp-sec29', 'lim-prac-sec25-29', 'Interaction between Limitation Act and special statutes.', [
    leaf('lim-mm16-a', 'General Rule (Sec. 29(2))', 'Sec. 29(2)', 'Sec. 3 applies automatically; Secs. 4–24 apply UNLESS expressly excluded by special/local law.'),
    leaf('lim-mm16-b', 'Arbitration Sec. 34(3) Split', 'Sec. 29(2)', 'Excludes Sec. 5 (Popular Construction) & Sec. 17 (P. Radha Bai), but ALLOWS Sec. 14 (Consolidated Engineering)!'),
    leaf('lim-mm16-c', 'Sec. 28 Repealed & Sec. 29(3)–(4)', 'Secs. 28–29', 'Sec. 28 repealed 1974; Sec. 29(3) excludes marriage/divorce; Sec. 29(4) excludes Secs. 25–26 in TN (Easements Act).')
  ]),
  makeMap('lim-mm-17', '17. CPC & Limitation Act Master Bridges', 'CPC O.VII, O.IX, O.XXI, O.XLI, O.XLVII', 'lim-exp-residuary-cpc', 'lim-prac-cpc-links', 'Every procedural intersection tested in TN Civil Judge Prelims & Mains.', [
    leaf('lim-mm17-a', 'Pleadings, Parties & Plaint Rejection', 'O.I R.10, O.VII R.10 & 11(d)', 'O.VII R.11(d) threshold rejection (Dahiben); O.VII R.10 return → Sec. 14; O.I R.10 addition → Sec. 21.'),
    leaf('lim-mm17-b', 'Ex Parte, Review, Appeals & Revision', 'O.IX R.13, O.XLI, O.XLVII, Sec. 115', 'Art. 123 (30d), Art. 124 (30d), Art. 116 (90d/30d), Art. 131 (90d) — all eligible for Sec. 5 & Sec. 12(2).'),
    leaf('lim-mm17-c', 'Order XXI Execution & Sec. 151', 'O.XXI, Arts. 127, 135–136', 'Sec. 5 STRICTLY BARRED for O.XXI execution; Art. 127 (60d); Art. 136 (12y); Sec. 151 cannot override statutory bar.')
  ])
];
