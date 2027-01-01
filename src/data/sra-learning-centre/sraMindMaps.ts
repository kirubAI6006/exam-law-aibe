import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Specific Relief Act, 1963',
    provision,
    lawVersion: 'SRA 1963 (as amended by Act 18 of 2018, w.e.f. 01.10.2018)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/1583',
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

export const SRA_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('sra-mm-1', '1. Specific Relief Act at a Glance', 'Secs. 1–42 SRA 1963', 'sra-exp-overview', 'sra-prac-2018', 'Complete 3-part structure of SRA 1963 as amended in 2018.', [
    leaf('sra-mm1-a', 'Part I: Preliminary (Secs. 1–4)', 'Secs. 1–4', 'Civil rights only (Sec. 4); never mere penal law; saves Registration Act (Sec. 3).'),
    leaf('sra-mm1-b', 'Part II: Specific Relief (Secs. 5–35)', 'Secs. 5–35', 'Possession (5–8), Specific Performance (9–25), Rectification (26), Rescission (27–30), Cancellation (31–33), Declaration (34–35).'),
    leaf('sra-mm1-c', 'Part III: Preventive Relief (Secs. 36–42)', 'Secs. 36–42', 'Temporary (O.XXXIX CPC), Perpetual (38), Mandatory (39), Damages (40), 11 Bars (41 incl. 41(ha)), Negative Agreements (42).')
  ]),
  makeMap('sra-mm-2', '2. Recovery of Possession (Immovable & Movable)', 'Secs. 5–8 SRA', 'sra-exp-sec5', 'sra-prac-immovable', 'Title-based vs summary possessory remedies for land and chattels.', [
    leaf('sra-mm2-a', 'Immovable: Sec. 5 vs Sec. 6', 'Secs. 5 & 6', 'Sec. 5 = title/prior possession (12 yrs, appealable, vs Govt OK); Sec. 6 = summary 6m, no title, no appeal/review, not vs Govt.'),
    leaf('sra-mm2-b', 'Movable: Sec. 7 (Special/Owner Right)', 'Sec. 7', 'CPC recovery by owner or bailee/pawnee (even against owner); allows alternative money value.'),
    leaf('sra-mm2-c', 'Movable: Sec. 8 (Specific Delivery)', 'Sec. 8', 'Against non-owner ONLY; exact heirloom/article delivery in 4 cases with statutory presumption.')
  ]),
  makeMap('sra-mm-3', '3. Section 6 Summary Remedy', 'Sec. 6(1)–(4) SRA', 'sra-exp-sec6', 'sra-prac-sec6', 'Anti-self-help summary restoration of forcible dispossession.', [
    leaf('sra-mm3-a', 'Ingredients & 2018 Addition', 'Sec. 6(1)', 'Settled possession + dispossessed without consent/due process; 2018 added "person through whom he has been in possession".'),
    leaf('sra-mm3-b', 'Strict Statutory Bars', 'Sec. 6(2)–(3)', '6 months strict limit; NOT against Government; NO Appeal & NO Review (ONLY Sec. 115 CPC Revision!).'),
    leaf('sra-mm3-c', 'Title Suit Preserved', 'Sec. 6(4)', 'Defeated true owner may immediately file a regular Sec. 5 title suit (S.R. Ejaz 2002; Rame Gowda 2004 SC).')
  ]),
  makeMap('sra-mm-4', '4. Specific Performance (Post-2018 Mandatory Regime)', 'Secs. 9–13, 15, 19, 21–24', 'sra-exp-sp-post2018', 'sra-prac-sp', 'Mandatory specific performance rule, partial performance, parties & ancillary reliefs.', [
    leaf('sra-mm4-a', 'Mandatory Rule (Sec. 10) & Experts (14A)', 'Secs. 10 & 14A', '"Shall be enforced" subject ONLY to Secs. 11(2), 14 & 16 (prospective from 1 Oct 2018 — Katta Sujatha Reddy 2022).'),
    leaf('sra-mm4-b', 'Part Performance (Sec. 12) & Parties (15/19)', 'Secs. 12, 15, 19', 'Sec. 12(2) small part vs 12(3) considerable part (relinquish damages); Sec. 19(b) bona fide purchaser without notice protected.'),
    leaf('sra-mm4-c', 'Ancillary Reliefs (Secs. 21–24)', 'Secs. 21–24', 'Compensation in addition (21), possession/earnest money (22 — amendable any stage), liquidated damages ≠ bar (23), dismissal bar (24).')
  ]),
  makeMap('sra-mm-5', '5. Contracts Not Specifically Enforceable', 'Sec. 14(a)–(d) SRA (2018)', 'sra-exp-non-enforceable', 'sra-prac-non-enforceable', 'Exhaustive 4-clause post-2018 statutory bar list.', [
    leaf('sra-mm5-a', 'Substituted Performance & Continuous Duty', 'Sec. 14(a)–(b)', '(a) Party already obtained substituted performance u/s 20; (b) Continuous duty beyond court supervision.'),
    leaf('sra-mm5-b', 'Personal Qualifications & Determinable', 'Sec. 14(c)–(d)', '(c) Personal skill/service contracts; (d) Contracts determinable in nature (Amritsar Gas Service 1991 SC).'),
    leaf('sra-mm5-c', '2018 Deleted Bar', 'Sec. 14 (2018)', 'Old bar "compensation in money is adequate relief" is DELETED — no longer bars specific performance!')
  ]),
  makeMap('sra-mm-6', '6. Substituted Performance', 'Sec. 20(1)–(4) SRA (2018)', 'sra-exp-substituted-perf', 'sra-prac-substituted', 'Self-help third-party completion with actual cost recovery.', [
    leaf('sra-mm6-a', 'Mandatory 30-Day Written Notice', 'Sec. 20(2)', 'Suffering party must serve ≥ 30 days written notice before engaging third party or own agency.'),
    leaf('sra-mm6-b', 'Actual Execution Prerequisite', 'Sec. 20(2) Proviso', 'Expenses & costs recoverable ONLY AFTER actual performance through third party/own agency.'),
    leaf('sra-mm6-c', 'Election Effect (20(3) vs 20(4))', 'Sec. 20(3)–(4)', 'Bars specific performance u/s 20(3) & 14(a), BUT preserves claim for breach compensation u/s 20(4).')
  ]),
  makeMap('sra-mm-7', '7. Personal Bars to Relief', 'Sec. 16(a)–(c) SRA', 'sra-exp-personal-bars', 'sra-prac-personal-bars', 'Three personal disqualifications barring a plaintiff from specific performance.', [
    leaf('sra-mm7-a', 'Substituted Performance Obtained', 'Sec. 16(a)', 'Plaintiff who opted for and obtained substituted performance u/s 20 is personally barred.'),
    leaf('sra-mm7-b', 'Incapacity, Violation & Fraud', 'Sec. 16(b)', 'Plaintiff incapable of performing, violates essential term, or acts in fraud/variance of contract.'),
    leaf('sra-mm7-c', 'Failure to Prove Readiness & Willingness', 'Sec. 16(c)', '2018 deleted "aver and" — plaintiff must PROVE continuous readiness & willingness from contract to decree.')
  ]),
  makeMap('sra-mm-8', '8. Readiness & Willingness + Time as Essence', 'Sec. 16(c) SRA & Sec. 55 ICA', 'sra-exp-personal-bars', 'sra-prac-readiness', 'Continuous financial capacity, conduct, and urban real-estate timelines.', [
    leaf('sra-mm8-a', 'Readiness vs Willingness', 'Sec. 16(c)', 'Readiness = financial capacity/funds; Willingness = mental inclination/conduct (N.P. Thirugnanam 1995 SC).'),
    leaf('sra-mm8-b', 'No Mandatory Cash Deposit', 'Sec. 16(c) Expl. (i)', 'Plaintiff need NOT actually tender money into court unless court expressly directs.'),
    leaf('sra-mm8-c', 'Time as Essence (Chand Rani vs Saradamani)', 'Sec. 55 ICA', 'No presumption in land sales (Chand Rani 1993 CB), but urban price escalation demands prompt compliance (Saradamani 2011 SC).')
  ]),
  makeMap('sra-mm-9', '9. Rectification of Instruments', 'Sec. 26 SRA', 'sra-exp-rectification', 'sra-prac-rectification', 'Reforming a written document to match true prior agreement.', [
    leaf('sra-mm9-a', 'Strict Grounds: Fraud or Mutual Mistake', 'Sec. 26(1)', 'Unilateral mistake (without fraud) is NEVER a ground for rectification u/s 26.'),
    leaf('sra-mm9-b', 'Company Articles Excluded', 'Sec. 26(1)', 'Articles of Association of a company are expressly excluded from Sec. 26 rectification.'),
    leaf('sra-mm9-c', 'Third-Party Protection & Specific Performance', 'Sec. 26(2)–(4)', 'Cannot prejudice bona fide third parties for value; rectified contract may be enforced in same suit.')
  ]),
  makeMap('sra-mm-10', '10. Rescission of Contracts', 'Secs. 27–30 SRA', 'sra-exp-rescission', 'sra-prac-rescission', 'Terminating voidable contracts and post-decree default rescission.', [
    leaf('sra-mm10-a', 'Grounds & 4 Refusal Bars', 'Sec. 27', 'Voidable/unlawful contract; refused on ratification, impossible restitution, bona fide 3rd party, or non-severable part.'),
    leaf('sra-mm10-b', 'Post-Decree Rescission (Sec. 28)', 'Sec. 28', 'Vendor may apply in SAME suit to rescind sale/lease if buyer defaults in paying decree purchase-money (Chanda v. Rattni 2007).'),
    leaf('sra-mm10-c', 'One-Way Alternative Prayer & Equity', 'Secs. 29–30', 'Specific performance suit can pray rescission in alternative (NOT vice versa — Prem Raj 1968); rescinding party must do equity.')
  ]),
  makeMap('sra-mm-11', '11. Cancellation of Instruments', 'Secs. 31–33 SRA', 'sra-exp-cancellation', 'sra-prac-cancellation', 'Annulling void/voidable written instruments & equitable restitution.', [
    leaf('sra-mm11-a', 'Essentials & Sub-Registrar Notice', 'Sec. 31', 'Void/voidable written instrument + reasonable apprehension of serious injury; decree sent to Sub-Registrar u/s 31(2).'),
    leaf('sra-mm11-b', 'Executant vs Non-Executant (Suhrid Singh)', 'Secs. 31 & 34', 'Executant must sue for Cancellation u/s 31; non-executant need only sue for Declaration u/s 34 (Suhrid Singh 2010 SC).'),
    leaf('sra-mm11-c', 'Partial Cancellation & Minor Restitution', 'Secs. 32–33', 'Sec. 32 severable partial cancellation; Sec. 33(2)(b) restitution even from minor defendant!')
  ]),
  makeMap('sra-mm-12', '12. Declaratory Relief', 'Secs. 34–35 SRA', 'sra-exp-declaratory', 'sra-prac-declaratory', 'Declaration of legal character or property right + mandatory Proviso bar.', [
    leaf('sra-mm12-a', 'Scope: Legal Character or Property Right', 'Sec. 34', 'Discretionary decree against person denying or interested to deny plaintiff\'s status/title.'),
    leaf('sra-mm12-b', 'Proviso Bar (Further Relief)', 'Sec. 34 Proviso', 'Bare declaration barred if plaintiff out of possession/able to seek consequential relief omits it (Ram Saran 1972 SC).'),
    leaf('sra-mm12-c', 'In Personam Effect (Sec. 35)', 'Sec. 35', 'Binds ONLY parties, privies, and trustees/beneficiaries — NOT a judgment in rem!')
  ]),
  makeMap('sra-mm-13', '13. Preventive Relief Overview', 'Secs. 36–42 SRA', 'sra-exp-temp-injunction', 'sra-prac-temp-inj', 'Four injunction remedies across CPC and Specific Relief Act.', [
    leaf('sra-mm13-a', 'Temporary vs Perpetual', 'Sec. 37', 'Temporary = O.XXXIX CPC interlocutory status quo; Perpetual = final decree on merits u/s 38.'),
    leaf('sra-mm13-b', 'Prohibitory vs Mandatory', 'Secs. 38 & 39', 'Prohibitory forbids an act; Mandatory compels a positive act court can enforce.'),
    leaf('sra-mm13-c', 'Damages & Refusal Bars', 'Secs. 40–42', 'Sec. 40 damages in addition/lieu; Sec. 41 11 bars; Sec. 42 negative covenant exception.')
  ]),
  makeMap('sra-mm-14', '14. Temporary Injunction (O.XXXIX CPC)', 'Sec. 37(1) SRA & O.XXXIX CPC', 'sra-exp-temp-injunction', 'sra-prac-temp-inj', 'Interlocutory preservation of status quo and the 3-prong Dalpat Kumar test.', [
    leaf('sra-mm14-a', 'Three Golden Principles', 'O.XXXIX R.1–2', 'Prima facie case + Balance of convenience + Irreparable injury (Dalpat Kumar 1992 SC) + clean hands (Gujarat Bottling 1995).'),
    leaf('sra-mm14-b', 'Ex-Parte & Disobedience', 'O.XXXIX R.2A, 3, 3A', '30-day disposal target for ex-parte orders; R.2A attachment or 3 months civil prison for breach.'),
    leaf('sra-mm14-c', 'Appealability & Inherent Power', 'O.XLIII R.1(r) & Sec. 151', 'Appealable as Misc. Appeal u/O.XLIII R.1(r); Sec. 151 CPC fills gaps (Manohar Lal Chopra 1962).')
  ]),
  makeMap('sra-mm-15', '15. Perpetual Injunction', 'Secs. 37(2), 38 & 40 SRA', 'sra-exp-perpetual-injunction', 'sra-prac-perp-inj', 'Final prohibitory decree preventing breach of obligation or property invasion.', [
    leaf('sra-mm15-a', 'Four Property Grounds', 'Sec. 38(3)(a)–(d)', 'Trustee, no damage standard, money compensation inadequate, or preventing multiplicity of proceedings.'),
    leaf('sra-mm15-b', 'Anathula Sudhakar 4 Rules (2008 SC)', 'Secs. 34 & 38', 'Clear title + possession = bare injunction; cloud on title = Declaration + Injunction; out of possession = Decl. + Poss. + Inj.'),
    leaf('sra-mm15-c', 'Damages in Addition/Substitution', 'Sec. 40', 'Must be specifically pleaded; court allows amendment at ANY stage.')
  ]),
  makeMap('sra-mm-16', '16. Mandatory Injunction', 'Sec. 39 SRA', 'sra-exp-mandatory-injunction', 'sra-prac-mand-inj', 'Compelling positive acts to undo wrongful encroachment or breach.', [
    leaf('sra-mm16-a', 'Two Statutory Conditions', 'Sec. 39', 'Necessary to prevent breach of obligation + positive acts court is capable of enforcing.'),
    leaf('sra-mm16-b', 'Interim Mandatory Standard', 'Sec. 39', 'Dorab Cawasji Warden (1990 SC): requires HIGHER standard than ordinary prima facie case to restore status quo ante.'),
    leaf('sra-mm16-c', 'Ex-Licensee & Acquiescence Bar', 'Secs. 39 & 41(g)', 'Lies to evict terminated licensee promptly (Sant Lal Jain 1985 SC); barred by laches/acquiescence u/s 41(g).')
  ]),
  makeMap('sra-mm-17', '17. Negative Agreements', 'Sec. 42 SRA & Sec. 27 ICA', 'sra-exp-negative-covenant', 'sra-prac-negative', 'Enforcing express or implied negative covenants despite Sec. 41(e).', [
    leaf('sra-mm17-a', 'Lumley v. Wagner Statutory Exception', 'Sec. 42', 'Overrides Sec. 41(e) when affirmative + negative agreement exist and plaintiff has performed his part.'),
    leaf('sra-mm17-b', 'During Term = Valid', 'Sec. 42', 'Exclusive employment/franchise negative covenant during contract term is valid (Niranjan Shankar Golikari 1967; Gujarat Bottling 1995).'),
    leaf('sra-mm17-c', 'Post-Term = Void u/s 27 ICA', 'Sec. 27 ICA', 'Post-employment non-compete restraint is VOID and unenforceable u/s 42 (Percept D\'Mark 2006 SC).')
  ]),
  makeMap('sra-mm-18', '18. Section 41 Injunction Refusal Bars', 'Sec. 41(a)–(j) SRA', 'sra-exp-sec41-bars', 'sra-prac-sec41', 'Complete 11-clause statutory bar matrix for refusing injunctions.', [
    leaf('sra-mm18-a', 'Courts, Legislature & Criminal Matters', 'Sec. 41(a)–(d)', 'No stay of non-subordinate court (41b — Cotton Corp.), legislative body (41c), or criminal proceedings (41d).'),
    leaf('sra-mm18-b', 'Contracts, Nuisance, Acquiescence & Alt. Remedy', 'Sec. 41(e)–(h)', 'Non-enforceable contract (41e), uncertain nuisance (41f), acquiescence (41g), equally efficacious remedy except trust (41h).'),
    leaf('sra-mm18-c', 'Infra Projects, Unclean Hands & No Interest', 'Sec. 41(ha)–(j)', '2018 Infrastructure Project bar (41ha), unclean hands (41i), and lack of personal interest (41j).')
  ]),
  makeMap('sra-mm-19', '19. Specific Relief (Amendment) Act, 2018', 'Act 18 of 2018 (w.e.f. 01.10.2018)', 'sra-exp-infra-courts', 'sra-prac-2018', 'Master revision map of all 2018 statutory reforms & prospectivity.', [
    leaf('sra-mm19-a', 'Mandatory Enforcement & Experts', 'Secs. 10, 14, 14A, 16(c)', 'Sec. 10 mandatory; Sec. 14 deleted adequacy-of-damages bar; Sec. 14A experts; Sec. 16(c) deleted "aver".'),
    leaf('sra-mm19-b', 'Substituted Performance & LLPs', 'Secs. 6(1), 15(fa), 19(ca), 20', 'Sec. 20 substituted performance (30-day notice); LLPs added; Sec. 6(1) expanded to landlord/person through whom possessed.'),
    leaf('sra-mm19-c', 'Infra Bar, Special Courts & 12+6m Cap', 'Secs. 20A–20C, 41(ha)', 'No injunction stalling scheduled Infrastructure Projects; Special Courts; 12+6m disposal; prospective (Katta Sujatha Reddy 2022).')
  ])
];
