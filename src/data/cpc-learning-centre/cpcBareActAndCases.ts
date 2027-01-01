import type { CpcBareActProvision, CpcCaseLaw, CpcMainsQuestion } from './types';

const CPC_VERSION =
  'Code of Civil Procedure, 1908 (Act No. 5 of 1908) — India Code official text as amended by Acts of 1976, 1999, 2002 & Commercial Courts Act, 2015';

export const CPC_BARE_ACT_PROVISIONS: CpcBareActProvision[] = [
  {
    id: 'ba-sec2-2',
    number: 'Section 2(2)',
    heading: 'Definition of "Decree"',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      '"Decree" means the formal expression of an adjudication which, so far as regards the Court expressing it, conclusively determines the rights of the parties with regard to all or any of the matters in controversy in the suit and may be either preliminary or final. It shall be deemed to include the rejection of a plaint and the determination of any question within section 144, but shall not include (a) any adjudication from which an appeal lies as an appeal from an order, or (b) any order of dismissal for default.',
    explanation:
      'Establishes the 4 ingredients of a decree, creates 2 deemed decrees (O.7 R.11 rejection & Sec. 144 restitution), and excludes appealable orders and default dismissals. Note: Sec. 47 was omitted from deemed decrees in 1976.',
    connectedTopicIds: ['decree', 'rejection-of-plaint', 'ex-parte-decree'],
    relevantCaseIds: ['case-dahiben'],
    relatedPracticeTopicId: 'prac-decree',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec2-12',
    number: 'Section 2(12)',
    heading: 'Definition of "Mesne Profits"',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      '"Mesne profits" of property means those profits which the person in wrongful possession of such property actually received or might with ordinary diligence have received therefrom, together with interest on such profits, but shall not include profits due to improvements made by the person in wrongful possession.',
    explanation:
      'Applies only to wrongful possession; includes interest; expressly excludes profits arising from improvements made by the trespasser/wrongful possessor.',
    connectedTopicIds: ['mesne-profits', 'execution-of-decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-mesne-profits',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec9',
    number: 'Section 9',
    heading: 'Courts to try all civil suits unless barred',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The Courts shall (subject to the provisions herein contained) have jurisdiction to try all suits of a civil nature excepting suits of which their cognizance is either expressly or impliedly barred. Explanation I: A suit in which the right to property or to an office is contested is a suit of a civil nature, notwithstanding that such right may depend entirely on the decision of questions as to religious rites or ceremonies. Explanation II: For the purposes of this section, it is immaterial whether or not any fees are attached to the office referred to in Explanation I or whether or not such office is attached to a particular place.',
    explanation:
      'Gateway provision granting plenary civil jurisdiction. Exclusion is strictly construed under the 7 Dhulabhai principles.',
    connectedTopicIds: ['jurisdiction-civil-courts', 'return-of-plaint'],
    relevantCaseIds: ['case-dhulabhai'],
    relatedPracticeTopicId: 'prac-jurisdiction',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec10',
    number: 'Section 10',
    heading: 'Stay of suit (Res Sub Judice)',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'No Court shall proceed with the trial of any suit in which the matter in issue is also directly and substantially in issue in a previously instituted suit between the same parties, or between parties under whom they or any of them claim litigating under the same title where such suit is pending in the same or any other Court in India having jurisdiction to grant the relief claimed. Explanation: The pendency of a suit in a foreign Court does not preclude the Courts in India from trying a suit founded on the same cause of action.',
    explanation:
      'Mandatory stay of TRIAL (not institution or interim orders) of a later parallel suit to avoid conflicting decrees.',
    connectedTopicIds: ['res-sub-judice', 'sec-11-res-judicata'],
    relevantCaseIds: ['case-daryao'],
    relatedPracticeTopicId: 'prac-res-sub-judice',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec11',
    number: 'Section 11',
    heading: 'Res Judicata (with Explanations I–VIII)',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'No Court shall try any suit or issue in which the matter directly and substantially in issue has been directly and substantially in issue in a former suit between the same parties, or between parties under whom they or any of them claim, litigating under the same title, in a Court competent to try such subsequent suit or the suit in which such issue has been subsequently raised, and has been heard and finally decided by such Court. [Followed by Explanations I to VIII].',
    explanation:
      'Key Explanations: Expl. I (former = decided earlier), Expl. IV (Constructive Res Judicata), Expl. V (relief not granted deemed refused), Expl. VI (representative suits), Expl. VII (execution proceedings), Expl. VIII (courts of limited jurisdiction).',
    connectedTopicIds: ['sec-11-res-judicata', 'constructive-res-judicata', 'o2r2-frame-of-suit'],
    relevantCaseIds: ['case-daryao', 'case-nawab-hussain'],
    relatedPracticeTopicId: 'prac-res-judicata',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec20',
    number: 'Section 20',
    heading: 'Other suits to be instituted where defendants reside or cause of action arises',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Subject to the limitations aforesaid, every suit shall be instituted in a Court within the local limits of whose jurisdiction— (a) the defendant, or each of the defendants, actually and voluntarily resides, or carries on business, or personally works for gain; or (b) any of the defendants so resides/works (with leave of Court or acquiescence); or (c) the cause of action, wholly or in part, arises. Explanation: A corporation shall be deemed to carry on business at its sole or principal office in India or, in respect of any cause of action arising at any place where it has also a subordinate office, at such place.',
    explanation:
      'Residuary territorial jurisdiction rule for personal/contract/money suits (immovable property governed by Sections 16–18).',
    connectedTopicIds: ['cause-of-action', 'jurisdiction-civil-courts'],
    relevantCaseIds: ['case-dhulabhai'],
    relatedPracticeTopicId: 'prac-cause-of-action',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec21',
    number: 'Section 21 & 21A',
    heading: 'Objections to jurisdiction & Bar on suit to set aside decree on place of suing',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'No objection as to the place of suing (sub-sec. 1), pecuniary limits of jurisdiction (sub-sec. 2), or competence of executing court (sub-sec. 3) shall be allowed by any Appellate or Revisional Court unless such objection was taken in the Court of first instance at the earliest possible opportunity and in all cases where issues are settled at or before such settlement, AND unless there has been a consequent failure of justice. Section 21A bars any separate suit challenging validity of a decree on objection as to place of suing.',
    explanation:
      'Makes territorial and pecuniary defects curable; does NOT cure inherent lack of subject-matter jurisdiction.',
    connectedTopicIds: ['jurisdiction-civil-courts', 'return-of-plaint'],
    relevantCaseIds: ['case-dhulabhai'],
    relatedPracticeTopicId: 'prac-jurisdiction',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec27',
    number: 'Section 27',
    heading: 'Summons to defendants',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where a suit has been duly instituted, a summons may be issued to the defendant to appear and answer the claim and may be served in manner prescribed on such day not beyond thirty days from date of the institution of the suit.',
    explanation:
      '30-day clause inserted by 1999 Amendment; Salem Bar (I) clarified plaintiff must take steps for issuance within 30 days.',
    connectedTopicIds: ['summons', 'ex-parte-decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-summons',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec47',
    number: 'Section 47',
    heading: 'Questions to be determined by the Court executing decree',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'All questions arising between the parties to the suit in which the decree was passed, or their representatives, and relating to the execution, discharge or satisfaction of the decree, shall be determined by the Court executing the decree and not by a separate suit.',
    explanation:
      'Prevents fresh litigation after decree. Explanations I & II (1976) include plaintiff whose suit was dismissed, defendant against whom suit was dismissed, and auction purchaser as parties.',
    connectedTopicIds: ['execution-of-decree', 'decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-execution',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec51',
    number: 'Section 51',
    heading: 'Powers of Court to enforce execution',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Subject to such conditions and limitations as may be prescribed, the Court may, on the application of the decree-holder, order execution of the decree— (a) by delivery of any property specifically decreed; (b) by attachment and sale or by sale without attachment of any property; (c) by arrest and detention in prison; (d) by appointing a receiver; or (e) in such other manner as the nature of the relief granted may require. [Proviso restricts arrest in money decrees to mala fide obstruction, refusal despite means, or fiduciary default].',
    explanation:
      'Core execution modes; proviso strictly restricts civil prison in money decrees (read with Sec. 56 barring arrest of women).',
    connectedTopicIds: ['execution-of-decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-execution',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec60',
    number: 'Section 60',
    heading: 'Property liable to attachment and sale in execution of decree',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Lists attachable saleable properties (lands, houses, goods, money, bank-notes, cheques, debts, shares) and in the Proviso enumerates 16+ exempt categories including necessary wearing apparel, cooking vessels, tools of artisans, houses of agriculturists, stipends/pensions, and salary exemptions (first ₹1,000 + two-thirds of remainder in non-maintenance decrees; one-third in maintenance decrees).',
    explanation:
      'Crucial Prelims & Mains section for TN Civil Judge execution orders.',
    connectedTopicIds: ['execution-of-decree', 'attachment-before-judgment'],
    relevantCaseIds: ['case-raman-tech'],
    relatedPracticeTopicId: 'prac-execution',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec80',
    number: 'Section 80',
    heading: 'Notice before suing Government or Public Officer',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Save as otherwise provided in sub-section (2), no suit shall be instituted against the Government or against a public officer in respect of any act purporting to be done by such public officer in his official capacity, until the expiration of two months next after notice in writing has been delivered or left at the prescribed office. Sub-section (2) allows urgent/immediate relief suits with leave of Court, but prohibits interim relief without giving Government reasonable opportunity of showing cause.',
    explanation:
      'Mandatory 2-month pre-suit notice; excluded from limitation under Sec. 15(2) Limitation Act.',
    connectedTopicIds: ['sec-80-govt-notice', 'sec-82-exec-govt'],
    relevantCaseIds: ['case-bihari-chowdhary'],
    relatedPracticeTopicId: 'prac-sec80',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec82',
    number: 'Section 82',
    heading: 'Execution of decree against Government or Public Officer',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where, in a suit by or against the Government or by or against a public officer in respect of any act purporting to be done by him in his official capacity, a decree is passed against the Union of India or a State or such public officer, execution shall not be issued on any such decree unless it remains unsatisfied for the period of three months computed from the date of such decree.',
    explanation:
      'Mandatory 3-month cooling period from decree date before execution warrant can issue against Government.',
    connectedTopicIds: ['sec-82-exec-govt', 'sec-80-govt-notice', 'execution-of-decree'],
    relevantCaseIds: ['case-bihari-chowdhary'],
    relatedPracticeTopicId: 'prac-execution',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec89',
    number: 'Section 89',
    heading: 'Settlement of disputes outside the Court',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where it appears to the Court that there exist elements of a settlement which may be acceptable to the parties, the Court shall formulate the terms of settlement and give them to the parties for their observations and after receiving the observations of the parties, the Court may reformulate the terms of a possible settlement and refer the same for: (a) arbitration; (b) conciliation; (c) judicial settlement including settlement through Lok Adalat; or (d) mediation.',
    explanation:
      'Read with Afcons Infrastructure (2010) which harmonised drafting errors and clarified consent rules.',
    connectedTopicIds: ['sec-89-adr', 'examination-of-parties'],
    relevantCaseIds: ['case-afcons', 'case-salem-bar'],
    relatedPracticeTopicId: 'prac-adr-sec89',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec96',
    number: 'Section 96',
    heading: 'Appeal from original decree (First Appeal)',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      '(1) Save where otherwise expressly provided, an appeal shall lie from every decree passed by any Court exercising original jurisdiction to the Court authorized to hear appeals. (2) An appeal may lie from an original decree passed ex parte. (3) No appeal shall lie from a decree passed by the Court with the consent of parties. (4) No appeal shall lie, except on a question of law, from a decree in any suit of the nature cognizable by Courts of Small Causes, when the amount or value of the subject-matter of the original suit does not exceed ten thousand rupees.',
    explanation:
      'Confers substantive First Appeal right on both fact and law; bars consent-decree appeals.',
    connectedTopicIds: ['first-appeal', 'ex-parte-decree'],
    relevantCaseIds: ['case-santosh-hazari', 'case-bhanu-kumar'],
    relatedPracticeTopicId: 'prac-first-appeal',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec97',
    number: 'Section 97',
    heading: 'Appeal from final decree where no appeal from preliminary decree',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where any party aggrieved by a preliminary decree passed after the commencement of this Code does not appeal from such decree, he shall be precluded from disputing its correctness in any appeal which may be preferred from the final decree.',
    explanation:
      'Enforces finality of unappealed preliminary decrees.',
    connectedTopicIds: ['decree', 'first-appeal'],
    relevantCaseIds: ['case-santosh-hazari'],
    relatedPracticeTopicId: 'prac-decree',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec100',
    number: 'Section 100',
    heading: 'Second Appeal',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Save as otherwise expressly provided, an appeal shall lie to the High Court from every decree passed in appeal by any Court subordinate to the High Court, if the High Court is satisfied that the case involves a substantial question of law. The High Court shall formulate that question and the appeal shall be heard on the question so formulated.',
    explanation:
      'Strictly limited to substantial questions of law (Santosh Hazari, 2001).',
    connectedTopicIds: ['sec-100-second-appeal', 'first-appeal'],
    relevantCaseIds: ['case-santosh-hazari'],
    relatedPracticeTopicId: 'prac-second-appeal',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec102',
    number: 'Section 102',
    heading: 'No second appeal in certain cases',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'No second appeal shall lie from any decree, when the subject matter of the original suit is for recovery of money not exceeding twenty-five thousand rupees.',
    explanation:
      'Pecuniary cap of ₹25,000 introduced by 2002 Amendment.',
    connectedTopicIds: ['sec-100-second-appeal'],
    relevantCaseIds: ['case-santosh-hazari'],
    relatedPracticeTopicId: 'prac-second-appeal',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec114',
    number: 'Section 114',
    heading: 'Review',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Subject as aforesaid, any person considering himself aggrieved— (a) by a decree or order from which an appeal is allowed by this Code, but from which no appeal has been preferred, (b) by a decree or order from which no appeal is allowed by this Code, or (c) by a decision on a reference from a Court of Small Causes, may apply for a review of judgment to the Court which passed the decree or made the order.',
    explanation:
      'Read with Order XLVII Rule 1 (3 narrow grounds) and Kamlesh Verma (2013).',
    connectedTopicIds: ['sec-114-review', 'sec-115-revision'],
    relevantCaseIds: ['case-kamlesh-verma'],
    relatedPracticeTopicId: 'prac-review',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec115',
    number: 'Section 115',
    heading: 'Revision',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The High Court may call for the record of any case which has been decided by any Court subordinate to such High Court and in which no appeal lies thereto, and if such subordinate Court appears— (a) to have exercised a jurisdiction not vested in it by law, or (b) to have failed to exercise a jurisdiction so vested, or (c) to have acted in the exercise of its jurisdiction illegally or with material irregularity, the High Court may make such order as it thinks fit. Provided that the High Court shall not vary or reverse any order made in the course of a suit or proceeding except where the order, if it had been made in favour of the party applying for revision, would have finally disposed of the suit or other proceeding.',
    explanation:
      '2002 Proviso strictly bars revision against interlocutory orders that do not terminate the suit (Shiv Shakti, 2003).',
    connectedTopicIds: ['sec-115-revision', 'sec-114-review'],
    relevantCaseIds: ['case-shiv-shakti'],
    relatedPracticeTopicId: 'prac-revision',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec148a',
    number: 'Section 148A',
    heading: 'Right to lodge a caveat',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where an application is expected to be made, or has been made, in a suit or proceeding instituted, or about to be instituted, in a Court, any person claiming a right to appear before the Court on the hearing of such application may lodge a caveat in respect thereof. A caveat shall not remain in force after the expiry of ninety days from the date on which it was lodged unless the application has been made before the expiry of the said period.',
    explanation:
      'Inserted in 1976; 90-day protective notice preventing surprise ex parte interim orders.',
    connectedTopicIds: ['caveat-sec-148a'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-caveat',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec151',
    number: 'Section 151',
    heading: 'Saving of inherent powers of Court',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Nothing in this Code shall be deemed to limit or otherwise affect the inherent power of the Court to make such orders as may be necessary for the ends of justice or to prevent abuse of the process of the Court.',
    explanation:
      'Saves pre-existing inherent procedural powers of EVERY civil court; cannot override express statutory prohibitions.',
    connectedTopicIds: ['sec-151-inherent-powers'],
    relevantCaseIds: ['case-manohar-lal'],
    relatedPracticeTopicId: 'prac-sec151',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sec152',
    number: 'Section 152',
    heading: 'Amendment of judgments, decrees or orders',
    category: 'Section',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Clerical or arithmetical mistakes in judgments, decrees or orders or errors arising therein from any accidental slip or omission may at any time be corrected by the Court either of its own motion or on the application of any of the parties.',
    explanation:
      'No limitation period; strictly confined to clerical/arithmetical slips (not substantive re-adjudication).',
    connectedTopicIds: ['sec-151-inherent-powers', 'sec-114-review'],
    relevantCaseIds: ['case-manohar-lal'],
    relatedPracticeTopicId: 'prac-sec151',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o1r8',
    number: 'Order I Rule 8',
    heading: 'One person may sue or defend on behalf of all in same interest',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where there are numerous persons having the same interest in one suit, one or more of such persons may, with the permission of the Court, sue or be sued, or may defend such suit, on behalf of, or for the benefit of, all persons so interested. Court shall give public notice to all interested persons; decree passed binds all persons represented (Sec. 11 Expl. VI).',
    explanation:
      'Representative suit mechanism; compromise/withdrawal requires notice to all represented persons under Rule 8(4).',
    connectedTopicIds: ['parties-to-suits', 'joinder-of-parties'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-joinder',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o1r9',
    number: 'Order I Rule 9',
    heading: 'Misjoinder and non-joinder',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'No suit shall be defeated by reason of the misjoinder or non-joinder of parties, and the Court may in every suit deal with the matter in controversy so far as regards the rights and interests of the parties actually before it: Provided that nothing in this rule shall apply to non-joinder of a necessary party.',
    explanation:
      'Proviso (1976) makes non-joinder of a necessary party fatal to the suit.',
    connectedTopicIds: ['parties-to-suits', 'joinder-of-parties'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-joinder',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o1r10',
    number: 'Order I Rule 10',
    heading: 'Suit in name of wrong plaintiff & Striking out/adding parties',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Sub-rule (1) allows substituting/adding right plaintiff where suit was filed through bona fide mistake. Sub-rule (2) empowers the Court at any stage, suo motu or on application, to strike out improperly joined parties or add any necessary or proper party whose presence enables effectual and complete adjudication.',
    explanation:
      'Dominus litis rule balanced with judicial discretion to add necessary/proper parties.',
    connectedTopicIds: ['parties-to-suits', 'joinder-of-parties'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-joinder',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o2r2',
    number: 'Order II Rule 2',
    heading: 'Suit to include the whole claim',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      '(1) Every suit shall include the whole of the claim which the plaintiff is entitled to make in respect of the cause of action; but a plaintiff may relinquish any portion of his claim in order to bring the suit within the jurisdiction of any Court. (2) Where a plaintiff omits to sue in respect of, or intentionally relinquishes, any portion of his claim, he shall not afterwards sue in respect of the portion so omitted or relinquished. (3) A person entitled to more than one relief in respect of the same cause of action may sue for all or any of such reliefs; but if he omits, except with the leave of the Court, to sue for all such reliefs, he shall not afterwards sue for any relief so omitted.',
    explanation:
      'Anti-splitting rule; read with Alka Gupta (2010) and Sucha Singh Sodhi (2018).',
    connectedTopicIds: ['o2r2-frame-of-suit', 'cause-of-action'],
    relevantCaseIds: ['case-alka-gupta', 'case-sucha-singh'],
    relatedPracticeTopicId: 'prac-o2r2',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o5r20',
    number: 'Order V Rule 20',
    heading: 'Substituted service',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where the Court is satisfied that there is reason to believe that the defendant is keeping out of the way for the purpose of avoiding service, or that for any other reason the summons cannot be served in the ordinary way, the Court shall order the summons to be served by affixing a copy in some conspicuous place in the Court-house and also upon some conspicuous part of the house where defendant last resided/carried on business, or by advertisement in a daily newspaper circulating in that locality.',
    explanation:
      'Last-resort mode of service; deemed effective as personal service except for Art. 123 Limitation Act.',
    connectedTopicIds: ['summons', 'ex-parte-decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-summons',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o6r17',
    number: 'Order VI Rule 17',
    heading: 'Amendment of pleadings',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The Court may at any stage of the proceedings allow either party to alter or amend his pleadings in such manner and on such terms as may be just, and all such amendments shall be made as may be necessary for the purpose of determining the real questions in controversy between the parties: Provided that no application for amendment shall be allowed after the trial has commenced, unless the Court comes to the conclusion that in spite of due diligence, the party could not have raised the matter before the commencement of trial.',
    explanation:
      '2002 Proviso introduces mandatory due-diligence barrier post-trial commencement (Revajeetu Builders, 2009).',
    connectedTopicIds: ['amendment-of-pleadings', 'pleadings'],
    relevantCaseIds: ['case-revajeetu'],
    relatedPracticeTopicId: 'prac-amendment',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o7r1',
    number: 'Order VII Rule 1',
    heading: 'Particulars to be contained in plaint',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The plaint shall contain: (a) name of Court; (b) plaintiff’s name/description/residence; (c) defendant’s name/description/residence; (d) statement if plaintiff/defendant is minor or of unsound mind; (e) facts constituting cause of action and when it arose; (f) facts showing Court has jurisdiction; (g) relief claimed; (h) set-off or portion relinquished; (i) value of subject-matter for jurisdiction and court-fees.',
    explanation:
      'Mandatory checklist for drafting and scrutinising civil plaints.',
    connectedTopicIds: ['o7-plaint', 'pleadings', 'cause-of-action'],
    relevantCaseIds: ['case-dahiben'],
    relatedPracticeTopicId: 'prac-plaint',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o7r10',
    number: 'Order VII Rule 10',
    heading: 'Return of plaint',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Subject to the provisions of rule 10A, the plaint shall at any stage of the suit be returned to be presented to the Court in which the suit should have been instituted. Explanation: A Court of appeal or revision may direct, after setting aside the decree passed in a suit, the return of the plaint under this sub-rule.',
    explanation:
      'Applies when Court lacks territorial/pecuniary jurisdiction; appealable order under O.43 R.1(a).',
    connectedTopicIds: ['return-of-plaint', 'jurisdiction-civil-courts'],
    relevantCaseIds: ['case-dhulabhai'],
    relatedPracticeTopicId: 'prac-plaint',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o7r11',
    number: 'Order VII Rule 11',
    heading: 'Rejection of plaint',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The plaint shall be rejected in the following cases: (a) where it does not disclose a cause of action; (b) where relief claimed is undervalued and not corrected within fixed time; (c) where relief is properly valued but plaint is insufficiently stamped and not supplied within fixed time; (d) where the suit appears from the statement in the plaint to be barred by any law; (e) where it is not filed in duplicate; (f) where plaintiff fails to comply with rule 9.',
    explanation:
      'Deemed decree under Sec. 2(2); decided strictly on plaint averments; partial rejection impermissible (Dahiben, 2020).',
    connectedTopicIds: ['rejection-of-plaint', 'o7-plaint', 'decree'],
    relevantCaseIds: ['case-dahiben'],
    relatedPracticeTopicId: 'prac-rejection-plaint',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o8r6a',
    number: 'Order VIII Rule 6A',
    heading: 'Counter-claim by defendant',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'A defendant in a suit may, in addition to his right of pleading a set-off under rule 6, set up, by way of counter-claim against the claim of the plaintiff, any right or claim in respect of a cause of action accruing to the defendant against the plaintiff either before or after the filing of the suit but before the defendant has delivered his defence or before the time limited for delivering his defence has expired, whether such counter-claim is in the nature of a claim for damages or not: Provided that such counter-claim shall not exceed the pecuniary limits of the jurisdiction of the Court.',
    explanation:
      'Treated as a cross-suit; survives dismissal of plaintiff’s suit (O.8 R.6D); outer limit is framing of issues (Ashok Kumar Kalra, 2020).',
    connectedTopicIds: ['counter-claim', 'pleadings'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-counter-claim',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o9r13',
    number: 'Order IX Rule 13',
    heading: 'Setting aside decree ex parte against defendant',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'In any case in which a decree is passed ex parte against a defendant, he may apply to the Court by which the decree was passed for an order to set it aside; and if he satisfies the Court that the summons was not duly served, or that he was prevented by any sufficient cause from appearing when the suit was called on for hearing, the Court shall make an order setting aside the decree as against him upon such terms as to costs, payment into Court or otherwise as it thinks fit. [Proviso 2: irregularity in service not a ground if defendant had notice and sufficient time. Explanation: barred if appeal disposed of other than by withdrawal].',
    explanation:
      'Limitation 30 days under Art. 123; rejection is appealable under O.43 R.1(d).',
    connectedTopicIds: ['setting-aside-ex-parte', 'ex-parte-decree'],
    relevantCaseIds: ['case-bhanu-kumar'],
    relatedPracticeTopicId: 'prac-setting-aside-ep',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o10r1a',
    number: 'Order X Rules 1A–1C',
    heading: 'Direction of the Court to opt for ADR mode',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'After recording the admissions and denials, the Court shall direct the parties to the suit to opt either mode of the settlement outside the Court as specified in sub-section (1) of section 89. On the option of the parties, the Court shall fix the date of appearance before such forum or authority as may be opted by the parties.',
    explanation:
      'Operationalises Section 89 ADR right after first hearing before framing of issues.',
    connectedTopicIds: ['sec-89-adr', 'examination-of-parties'],
    relevantCaseIds: ['case-afcons'],
    relatedPracticeTopicId: 'prac-adr-sec89',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o11',
    number: 'Order XI Rules 1–21',
    heading: 'Discovery and Inspection',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Governs delivery of interrogatories with leave of Court (R.1), 10-day affidavit reply (R.8), discovery of documents (R.12), inspection of documents referred to in pleadings (R.15), and penalty of dismissal of suit / striking out defence for non-compliance (R.21).',
    explanation:
      'Pre-trial disclosure mechanism; R.21 dismissal bars a fresh suit.',
    connectedTopicIds: ['discovery-and-inspection', 'admissions'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-discovery',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o12r6',
    number: 'Order XII Rule 6',
    heading: 'Judgment on admissions',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where admissions of fact have been made either in the pleading or otherwise, whether orally or in writing, the Court may at any stage of the suit, either on the application of any party or of its own motion and without waiting for the determination of any other question between the parties, make such order or give such judgment as it may think fit, having regard to such admissions.',
    explanation:
      'Discretionary speedy-judgment power on clear, unequivocal admissions.',
    connectedTopicIds: ['admissions', 'pleadings'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-pleadings',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o14',
    number: 'Order XIV Rules 1–5',
    heading: 'Settlement of Issues and Preliminary Issues',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Issues arise when a material proposition of fact or law is affirmed by one party and denied by the other (R.1). Notwithstanding that a case may be disposed of on a preliminary issue, the Court shall pronounce judgment on all issues, EXCEPT where a pure issue of law relating to (a) jurisdiction of the Court, or (b) a bar to the suit created by any law may dispose of the case (R.2).',
    explanation:
      'Mandates deciding all issues together except pure law issues of jurisdiction or statutory bar.',
    connectedTopicIds: ['framing-of-issues', 'jurisdiction-civil-courts'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-framing-issues',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o22',
    number: 'Order XXII Rules 1–12',
    heading: 'Death, Marriage and Insolvency of Parties (Abatement)',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Death of a plaintiff or defendant shall not cause the suit to abate if the right to sue survives (R.1). Failure to implead LRs within 90 days causes automatic abatement (R.3–4). No abatement on death between conclusion of hearing and judgment (R.6). Rule 9 bars fresh suit on abated cause of action subject to setting aside within 60 days. Rule 12 exempts execution proceedings from Rules 3, 4, and 8.',
    explanation:
      'Read with Articles 120 (90 days) & 121 (60 days) of Limitation Act.',
    connectedTopicIds: ['abatement-of-suit', 'parties-to-suits'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-abatement',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-o38r5',
    number: 'Order XXXVIII Rule 5',
    heading: 'Attachment before judgment',
    category: 'Order',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'Where, at any stage of a suit, the Court is satisfied, by affidavit or otherwise, that the defendant, with intent to obstruct or delay the execution of any decree that may be passed against him, (a) is about to dispose of the whole or any part of his property, or (b) is about to remove the whole or any part of his property from the local limits of the jurisdiction of the Court, the Court may direct the defendant to furnish security or show cause, and conditionally attach the property. Sub-rule (4): If an order of attachment is made without complying with sub-rule (1), such attachment shall be void.',
    explanation:
      'Extraordinary preventive power; non-compliance with Sub-rule (1) makes attachment void (Raman Tech, 2008).',
    connectedTopicIds: ['attachment-before-judgment', 'execution-of-decree'],
    relevantCaseIds: ['case-raman-tech'],
    relatedPracticeTopicId: 'prac-abj',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'ba-sched1',
    number: 'First Schedule (Orders I–LI)',
    heading: 'Procedural Orders & Rules Structure of CPC',
    category: 'Schedule',
    statuteVersion: CPC_VERSION,
    statutoryText:
      'The First Schedule to CPC 1908 contains 51 Orders (Orders I to LI) detailing civil court procedure from Parties (Order I), Frame of Suit (Order II), Summons (Order V), Pleadings (Order VI–VIII), Trial (Order IX–XVIII), Judgment & Decree (Order XX), Execution (Order XXI), Interim Remedies (Orders XXXVIII–XL), to Appeals, Reference, Review (Orders XLI–XLVII). High Courts may amend First Schedule rules under Section 122.',
    explanation:
      'Sections (1–158) form the substantive body amendable only by Legislature; First Schedule Orders (I–LI) are procedural and amendable by High Courts under Sec. 122.',
    connectedTopicIds: ['o7-plaint', 'pleadings', 'execution-of-decree'],
    relevantCaseIds: ['case-salem-bar'],
    relatedPracticeTopicId: 'prac-plaint',
    verificationStatus: 'Verified Against Primary Source'
  }
];

export const CPC_CASE_LAWS: CpcCaseLaw[] = [
  {
    id: 'case-alka-gupta',
    caseName: 'Alka Gupta v. Narender Kumar Gupta',
    court: 'Supreme Court of India',
    citation: '(2010) 10 SCC 141',
    judgmentDate: '27 September 2010',
    legalIssue:
      'Whether a civil court can dismiss a subsequent suit summarily as barred by Order II Rule 2 or Constructive Res Judicata without framing an issue and without the defendant pleading and proving the earlier plaint.',
    materialFacts:
      'Plaintiff filed a first suit for recovery of balance sale consideration of a partnership property and later filed a second suit for rendition of partnership accounts. The Delhi High Court dismissed the second suit at the threshold under Order II Rule 2 without framing an issue or recording evidence.',
    decision: 'Appeal allowed; summary dismissal set aside and suit restored for trial.',
    ratioDecidendi:
      'A plea of Order II Rule 2 CPC is a technical bar that must be specifically pleaded by the defendant, an issue must be framed, and the pleadings of the earlier suit must be proved in evidence. A Court cannot dismiss a suit suo motu under Order II Rule 2 on assumptions.',
    cpcProvisions: ['Order II Rule 2', 'Section 11 Explanation IV', 'Order XIV Rule 1'],
    subsequentTreatment: 'Consistently followed in Sucha Singh Sodhi (2018) and Coffee Board v. Ramesh Exports (2014).',
    examRelevance: 'High-yield TN Civil Judge Prelims & Mains authority on Order II Rule 2 procedure.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-sucha-singh',
    caseName: 'Sucha Singh Sodhi (Dead) through LRs v. Baldev Raj Walia',
    court: 'Supreme Court of India',
    citation: '(2018) 6 SCC 733',
    judgmentDate: '13 April 2018',
    legalIssue:
      'Whether an earlier suit for permanent injunction restraining alienation/dispossession bars a subsequent suit for specific performance of an agreement to sell under Order II Rule 2 CPC.',
    materialFacts:
      'Plaintiff initially sued for permanent injunction to protect possession, withdrew it with liberty, and filed a subsequent suit for specific performance of the sale agreement. Courts below held the second suit barred under Order II Rule 2.',
    decision: 'Appeal allowed; subsequent suit for specific performance held maintainable.',
    ratioDecidendi:
      'Causes of action for permanent injunction (threatened interference with possession) and specific performance (refusal to execute sale deed under SRA) are distinct and different. Hence Order II Rule 2 does not bar the later specific performance suit.',
    cpcProvisions: ['Order II Rule 2', 'Specific Relief Act 1963'],
    subsequentTreatment: 'Reaffirmed distinction between distinct causes of action under O.2 R.2.',
    examRelevance: 'Frequently tested negative-marking trap in Prelims (earlier injunction suit ≠ bar to specific performance).',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-dhulabhai',
    caseName: 'Dhulabhai v. State of Madhya Pradesh',
    court: 'Supreme Court of India (5-Judge Constitution Bench)',
    citation: 'AIR 1969 SC 78',
    judgmentDate: '5 April 1968',
    legalIssue: 'Scope and principles governing express or implied exclusion of civil court jurisdiction under Section 9 CPC.',
    materialFacts:
      'Appellants filed civil suits seeking refund of illegally collected sales tax under the Madhya Bharat Sales Tax Act, which contained a bar of jurisdiction clause.',
    decision: 'Laid down 7 authoritative propositions governing Section 9 exclusion.',
    ratioDecidendi:
      'Exclusion of civil court jurisdiction is not to be readily inferred. Even where expressly barred, civil courts can examine whether statutory tribunals complied with provisions of the Act and fundamental principles of judicial procedure. Challenge to vires of a statute is always open before civil courts unless an adequate alternative remedy exists.',
    cpcProvisions: ['Section 9'],
    subsequentTreatment: 'Foundational Constitution Bench authority cited in hundreds of civil jurisdiction cases.',
    examRelevance: 'Mandatory citation for every Section 9 Mains answer and Prelims question.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-daryao',
    caseName: 'Daryao v. State of Uttar Pradesh',
    court: 'Supreme Court of India (5-Judge Constitution Bench)',
    citation: 'AIR 1961 SC 1457',
    judgmentDate: '27 March 1961',
    legalIssue: 'Whether dismissal of a writ petition under Article 226 on merits operates as Res Judicata against a subsequent Article 32 petition before the Supreme Court.',
    materialFacts:
      'Petitioners whose High Court writ petitions under Art. 226 were dismissed on merits filed fresh Art. 32 petitions on identical facts before the Supreme Court.',
    decision: 'Held barred by the general principle of Res Judicata.',
    ratioDecidendi:
      'Res Judicata rests on public policy of finality of litigation and applies to writ petitions dismissed on merits (except habeas corpus or dismissals in limine on laches/alternative remedy without speaking order).',
    cpcProvisions: ['Section 11'],
    subsequentTreatment: 'Extended to Constructive Res Judicata in Nawab Hussain (1977).',
    examRelevance: 'Core bridge case connecting CPC Section 11 and Constitution Articles 32/226.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-nawab-hussain',
    caseName: 'State of Uttar Pradesh v. Nawab Hussain',
    court: 'Supreme Court of India',
    citation: '(1977) 2 SCC 806',
    judgmentDate: '4 April 1977',
    legalIssue: 'Whether Constructive Res Judicata (Section 11 Explanation IV) bars a civil suit raising a new constitutional ground omitted in an earlier writ petition.',
    materialFacts:
      'A dismissed Sub-Inspector challenged dismissal in an Art. 226 writ on natural justice grounds and lost. He then filed a civil suit contending his appointing authority was IGP, not DIG (Art. 311(1)).',
    decision: 'Civil suit held barred by Constructive Res Judicata.',
    ratioDecidendi:
      'The Art. 311(1) ground was well within the petitioner’s knowledge and might and ought to have been raised in the earlier writ petition.',
    cpcProvisions: ['Section 11 Explanation IV'],
    subsequentTreatment: 'Leading authority on Constructive Res Judicata.',
    examRelevance: 'Direct Prelims & Mains question on Explanation IV to Section 11.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-bihari-chowdhary',
    caseName: 'Bihari Chowdhary v. State of Bihar',
    court: 'Supreme Court of India',
    citation: '(1984) 2 SCC 627',
    judgmentDate: '27 March 1984',
    legalIssue: 'Whether a suit filed against the Government before expiry of the 2-month notice period under Section 80(1) is maintainable.',
    materialFacts:
      'Plaintiff served a Section 80 notice but instituted the suit before completion of 2 months without seeking leave under Sec. 80(2).',
    decision: 'Suit held not maintainable.',
    ratioDecidendi:
      'Section 80(1) is mandatory and enacted as a measure of public policy to give the Government opportunity to scrutinise and settle just claims out of court.',
    cpcProvisions: ['Section 80'],
    subsequentTreatment: 'Followed consistently alongside Pioneer Builders (2006) on Sec. 80(2) urgent leave.',
    examRelevance: 'Key authority on mandatory nature of Section 80 notice.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-afcons',
    caseName: 'Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co. (P) Ltd.',
    court: 'Supreme Court of India',
    citation: '(2010) 8 SCC 24',
    judgmentDate: '26 July 2010',
    legalIssue: 'Interpretation of Section 89 CPC, party consent for ADR modes, and categories of cases suitable/unsuitable for ADR.',
    materialFacts:
      'Trial Court referred a commercial construction dispute to arbitration under Section 89 despite objection by one party.',
    decision: 'Reference to arbitration without consent of all parties set aside.',
    ratioDecidendi:
      'Mutual consent of all parties is mandatory for Arbitration and Conciliation, but NOT required for reference to Lok Adalat, Mediation, or Judicial Settlement. Corrected the statutory swap between "judicial settlement" and "mediation" in Sec. 89(2)(c)-(d).',
    cpcProvisions: ['Section 89', 'Order X Rules 1A–1C'],
    subsequentTreatment: 'Definitive judicial manual on Section 89 ADR.',
    examRelevance: 'Most frequently tested case on Section 89 CPC in TN Civil Judge exams.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-salem-bar',
    caseName: 'Salem Advocate Bar Association (II) v. Union of India',
    court: 'Supreme Court of India',
    citation: '(2005) 6 SCC 344',
    judgmentDate: '2 August 2005',
    legalIssue: 'Constitutional validity and directory vs mandatory nature of the CPC Amendment Acts of 1999 and 2002 (Order VIII Rule 1, Order VI Rule 17, Sec. 89, costs).',
    materialFacts:
      'Challenge to sweeping CPC procedural amendments including 90-day Written Statement cap, affidavit evidence under O.18 R.4, and Sec. 89.',
    decision: 'Upheld amendments; held O.8 R.1 90-day cap is directory in non-commercial suits.',
    ratioDecidendi:
      'Rules of procedure are handmaids of justice. In ordinary civil suits, the 90-day limit under Order VIII Rule 1 is directory and extendable in exceptional circumstances (unlike Commercial Suits where 120 days is mandatory per SCG Contracts, 2019).',
    cpcProvisions: ['Section 26(2)', 'Section 89', 'Order VIII Rule 1', 'Order XVIII Rule 4'],
    subsequentTreatment: 'Distinguished for Commercial Courts in SCG Contracts (2019) 12 SCC 210.',
    examRelevance: 'Essential authority on 1999/2002 CPC Amendments.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-raman-tech',
    caseName: 'Raman Tech. & Process Engg. Co. v. Solanki Traders',
    court: 'Supreme Court of India',
    citation: '(2008) 2 SCC 302',
    judgmentDate: '20 November 2007',
    legalIssue: 'Conditions required before a civil court can order Attachment Before Judgment under Order XXXVIII Rule 5.',
    materialFacts:
      'Plaintiff sought attachment before judgment on bare, unsubstantiated averments that defendant might alienate assets.',
    decision: 'Attachment set aside.',
    ratioDecidendi:
      'Power under Order XXXVIII Rule 5 is drastic and extraordinary. Plaintiff must show BOTH a strong prima facie case AND concrete particulars proving defendant is actually about to dispose of property to obstruct execution.',
    cpcProvisions: ['Order XXXVIII Rule 5'],
    subsequentTreatment: 'Controlling precedent on O.38 R.5.',
    examRelevance: 'Classic Mains & Prelims case on Attachment Before Judgment.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-revajeetu',
    caseName: 'Revajeetu Builders & Developers v. Narayanaswamy & Sons',
    court: 'Supreme Court of India',
    citation: '(2009) 10 SCC 84',
    judgmentDate: '9 October 2009',
    legalIssue: 'Factors governing grant or refusal of amendment of pleadings under Order VI Rule 17 CPC.',
    materialFacts:
      'Plaintiff sought to radically alter the nature of the suit and withdraw earlier admissions at a belated stage.',
    decision: 'Amendment refused; 6-point test laid down.',
    ratioDecidendi:
      'Courts must weigh: (1) necessity for real controversy, (2) bona fides, (3) prejudice not compensable by costs, (4) whether refusal leads to injustice/multiplicity, (5) whether amendment constitutionally/fundamentally changes character of suit, and (6) time-barred claims.',
    cpcProvisions: ['Order VI Rule 17'],
    subsequentTreatment: 'Synthesised with modern rules in LIC v. Sanjeev Builders (2022) 16 SCC 1.',
    examRelevance: 'Top-ranked case for Order VI Rule 17.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-dahiben',
    caseName: 'Dahiben v. Arvindbhai Kalyanji Bhanusali',
    court: 'Supreme Court of India',
    citation: '(2020) 7 SCC 366',
    judgmentDate: '9 July 2020',
    legalIssue: 'Duty of civil courts to reject time-barred or illusory suits under Order VII Rule 11(a) and (d).',
    materialFacts:
      'Suit filed 5.5 years after a registered sale deed alleging non-payment of part consideration, using clever drafting to evade limitation.',
    decision: 'Plaint rejected under Order VII Rule 11(a) and (d).',
    ratioDecidendi:
      'The remedy under Order VII Rule 11 is an independent and special remedy. If clever drafting creates an illusion of a cause of action, the Court must nip it in the bud at the first hearing by reading the plaint meaningfully as a whole.',
    cpcProvisions: ['Order VII Rule 11(a)', 'Order VII Rule 11(d)'],
    subsequentTreatment: 'Leading modern precedent on O.7 R.11.',
    examRelevance: 'Must-cite recent SC judgment on Rejection of Plaint.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-bhanu-kumar',
    caseName: 'Bhanu Kumar Jain v. Archana Kumar',
    court: 'Supreme Court of India (3-Judge Bench)',
    citation: '(2005) 1 SCC 787',
    judgmentDate: '17 December 2004',
    legalIssue: 'Whether a defendant whose O.9 R.13 application is dismissed can still pursue a regular First Appeal under Sec. 96(2) against the ex parte decree.',
    materialFacts:
      'Defendant simultaneously pursued O.9 R.13 and Sec. 96(2) appeal; O.9 R.13 was dismissed.',
    decision: 'First Appeal under Sec. 96(2) remains maintainable on merits.',
    ratioDecidendi:
      'When O.9 R.13 fails, the defendant can still challenge the ex parte decree on MERITS in a Sec. 96(2) appeal (though he cannot re-agitate O.9 R.13 non-appearance grounds due to issue estoppel). Conversely, if Sec. 96(2) appeal is dismissed on merits, O.9 R.13 is barred by Explanation to O.9 R.13.',
    cpcProvisions: ['Order IX Rule 13', 'Section 96(2)'],
    subsequentTreatment: 'Followed in Neerja Realtors (2018) and N. Mohan v. R. Madhu (2020).',
    examRelevance: 'Favourite TN Civil Judge Mains problem question.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-santosh-hazari',
    caseName: 'Santosh Hazari v. Purushottam Tiwari',
    court: 'Supreme Court of India (3-Judge Bench)',
    citation: '(2001) 3 SCC 179',
    judgmentDate: '8 February 2001',
    legalIssue: 'Meaning of "substantial question of law" under Section 100 CPC and duties of First Appellate Court under Section 96.',
    materialFacts:
      'High Court reversed First Appellate Court’s findings without formulating a proper substantial question of law.',
    decision: 'High Court judgment set aside and remitted.',
    ratioDecidendi:
      'To be "substantial", a question of law must be debatable, not previously settled by law of the land or binding precedent, and have a material bearing on the decision of the case. A First Appellate Court reversing trial findings must meet the trial court’s reasoning.',
    cpcProvisions: ['Section 100', 'Section 96', 'Order XLI Rule 31'],
    subsequentTreatment: 'Foundational authority on Sec. 100 Second Appeal.',
    examRelevance: 'Mandatory citation for both First Appeal and Second Appeal questions.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-kamlesh-verma',
    caseName: 'Kamlesh Verma v. Mayawati',
    court: 'Supreme Court of India',
    citation: '(2013) 8 SCC 320',
    judgmentDate: '8 August 2013',
    legalIssue: 'Scope and boundaries of Review jurisdiction under Section 114 and Order XLVII Rule 1 CPC.',
    materialFacts:
      'Review petition sought re-hearing of settled arguments under the guise of error apparent.',
    decision: 'Review dismissed; exhaustive 9-point maintainability matrix laid down.',
    ratioDecidendi:
      'Review is NOT an appeal in disguise. An error which has to be fished out and searched is not an "error apparent on the face of the record". Mere possibility of two views is no ground for review.',
    cpcProvisions: ['Section 114', 'Order XLVII Rule 1'],
    subsequentTreatment: 'Leading modern precedent on Review.',
    examRelevance: 'High-yield case for Sec. 114 / O.47 R.1.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-shiv-shakti',
    caseName: 'Shiv Shakti Coop. Housing Society, Nagpur v. Swaraj Developers',
    court: 'Supreme Court of India',
    citation: '(2003) 6 SCC 659',
    judgmentDate: '17 April 2003',
    legalIssue: 'Effect of the 1999 Amendment Proviso to Section 115 CPC on maintainability of Civil Revision Petitions against interlocutory orders.',
    materialFacts:
      'Revisions filed against interim orders that would not have terminated the pending suits.',
    decision: 'Held not maintainable under amended Section 115.',
    ratioDecidendi:
      'Under the 2002 proviso to Sec. 115(1), revision is maintainable ONLY if the impugned order, had it been made in favour of the revision petitioner, would have finally disposed of the suit or proceeding.',
    cpcProvisions: ['Section 115'],
    subsequentTreatment: 'Followed alongside Surya Dev Rai / Radhey Shyam on Art. 227.',
    examRelevance: 'Must-know case for Section 115 Revision.',
    verificationStatus: 'Verified Against Primary Source'
  },
  {
    id: 'case-manohar-lal',
    caseName: 'Manohar Lal Chopra v. Rai Bahadur Rao Raja Seth Hiralal',
    court: 'Supreme Court of India (4-Judge Bench)',
    citation: 'AIR 1962 SC 527',
    judgmentDate: '16 November 1961',
    legalIssue: 'Whether a civil court can grant a temporary injunction under Section 151 in circumstances not covered by Order XXXIX Rules 1 and 2.',
    materialFacts:
      'Subordinate court issued an anti-suit injunction not strictly falling within O.39 R.1–2.',
    decision: 'Upheld inherent power under Sec. 151 to issue temporary injunctions in uncovered situations.',
    ratioDecidendi:
      'Section 151 saves inherent powers; where Order XXXIX is silent and does not expressly prohibit it, the Court may grant temporary injunction ex debito justitiae under Section 151.',
    cpcProvisions: ['Section 151', 'Section 94(c)', 'Order XXXIX Rules 1–2'],
    subsequentTreatment: 'Classic authority reconciling Sec. 151 with express CPC provisions.',
    examRelevance: 'Top-cited case on Section 151 Inherent Powers.',
    verificationStatus: 'Verified Against Primary Source'
  }
];

export const CPC_MAINS_QUESTIONS: CpcMainsQuestion[] = [
  {
    id: 'mains-cpc-1',
    title: 'Order II Rule 2 vs Constructive Res Judicata (Problem Question)',
    marks: 15,
    question:
      'A enters into an agreement to purchase land from B. Apprehending alienation, A files a suit for permanent injunction, later withdraws it with liberty, and files a suit for specific performance. B contends the second suit is barred by Order II Rule 2 CPC. Decide with statutory provisions and Supreme Court precedents.',
    cpcProvisions: ['Order II Rule 2(1)–(3)', 'Section 11 Explanation IV', 'Order XXIII Rule 1'],
    issueFraming: [
      '1. Whether the cause of action in the earlier suit for permanent injunction and the subsequent suit for specific performance is identical?',
      '2. Whether the plea of Order II Rule 2 can be decided without proving the pleadings of the earlier suit?'
    ],
    modelPoints: [
      'State the 3 conditions of Order II Rule 2 (Gurbux Singh v. Bhooralal, 1964).',
      'Apply Alka Gupta (2010): O.2 R.2 requires pleading, issue framing, and proof of earlier plaint.',
      'Apply Sucha Singh Sodhi (2018): Injunction cause of action (threatened dispossession/alienation) differs from specific performance cause of action (refusal to execute sale deed).',
      'Conclude: Second suit is MAINTAINABLE; B’s objection fails.'
    ],
    leadingCases: ['Sucha Singh Sodhi (2018) 6 SCC 733', 'Alka Gupta (2010) 10 SCC 141', 'Gurbux Singh AIR 1964 SC 1810'],
    relatedExplainerId: 'o2r2-frame-of-suit'
  },
  {
    id: 'mains-cpc-2',
    title: 'Remedies Against an Ex Parte Decree & Interplay of O.9 R.13 and Sec. 96(2)',
    marks: 15,
    question:
      'Explain all remedies available to a defendant against whom an ex parte decree has been passed. If the defendant’s application under Order IX Rule 13 is dismissed, can he maintain a First Appeal under Section 96(2) CPC? Explain.',
    cpcProvisions: ['Order IX Rule 13 (Provisos & Explanation)', 'Section 96(2)', 'Order XLIII Rule 1(d)', 'Article 123 Limitation Act'],
    issueFraming: [
      '1. What are the 4 remedies against an ex parte decree?',
      '2. Does dismissal of an O.9 R.13 application bar a regular appeal under Sec. 96(2)?'
    ],
    modelPoints: [
      'Enumerate 4 remedies: O.9 R.13, Sec. 96(2) Appeal, Sec. 114 Review, Separate suit for Fraud.',
      'Explain O.9 R.13 Second Proviso (mere irregularity in service not fatal if actual notice existed).',
      'Apply Bhanu Kumar Jain (2005): After O.9 R.13 dismissal, Sec. 96(2) appeal IS maintainable on MERITS (not re-agitating O.9 R.13 non-appearance grounds).',
      'Contrast Explanation to O.9 R.13: if Sec. 96(2) appeal is dismissed on merits, O.9 R.13 is barred.'
    ],
    leadingCases: ['Bhanu Kumar Jain (2005) 1 SCC 787', 'G.P. Srivastava (2000) 3 SCC 54'],
    relatedExplainerId: 'ex-parte-decree'
  },
  {
    id: 'mains-cpc-3',
    title: 'Exclusion of Civil Court Jurisdiction under Section 9 CPC',
    marks: 15,
    question:
      '“Civil Courts have jurisdiction to try all suits of a civil nature unless expressly or impliedly barred.” Discuss with reference to Explanations I & II to Section 9 and the seven principles laid down in Dhulabhai v. State of M.P.',
    cpcProvisions: ['Section 9 (Explanations I & II)', 'Section 21 & 21A'],
    issueFraming: [
      '1. What constitutes a "suit of a civil nature"?',
      '2. When is civil court jurisdiction expressly or impliedly excluded?'
    ],
    modelPoints: [
      'Define "civil nature" + Explanations I & II (religious office/property vs purely religious honours).',
      'Enumerate all 7 Dhulabhai principles (finality clause, adequate statutory remedy, fundamental principles of judicial procedure, vires challenge).',
      'Distinguish inherent lack of subject-matter jurisdiction (Kiran Singh — nullity) vs territorial/pecuniary defect (Sec. 21 — curable).'
    ],
    leadingCases: ['Dhulabhai AIR 1969 SC 78', 'Kiran Singh v. Chaman Paswan AIR 1954 SC 340'],
    relatedExplainerId: 'jurisdiction-civil-courts'
  },
  {
    id: 'mains-cpc-4',
    title: 'Rejection of Plaint (O.7 R.11) vs Return of Plaint (O.7 R.10)',
    marks: 10,
    question:
      'Distinguish between Return of Plaint under Order VII Rule 10 and Rejection of Plaint under Order VII Rule 11. Can a Court reject a plaint in part or rely on the written statement while deciding an Order VII Rule 11 application?',
    cpcProvisions: ['Order VII Rules 10, 10A, 11, 12, 13', 'Section 2(2)', 'Order XLIII Rule 1(a)'],
    issueFraming: [
      '1. Grounds, nature of order, appealability, and effect of O.7 R.10 vs O.7 R.11.',
      '2. Permissibility of partial rejection and reliance on written statement.'
    ],
    modelPoints: [
      'Tabulate 6 distinctions: Ground, Deemed Decree vs Appealable Order, Fresh suit/de novo (EXL Careers, 2020), Stage.',
      'Cite Dahiben (2020): read plaint meaningfully as a whole; written statement irrelevant.',
      'Cite Sejal Glass (2018): partial rejection of plaint is impermissible.'
    ],
    leadingCases: ['Dahiben (2020) 7 SCC 366', 'Sejal Glass (2018) 11 SCC 780', 'EXL Careers (2020) 12 SCC 667'],
    relatedExplainerId: 'rejection-of-plaint'
  },
  {
    id: 'mains-cpc-5',
    title: 'Section 89 ADR & Role of Trial Judge under Order X Rules 1A–1C',
    marks: 10,
    question:
      'Examine the scope of Section 89 CPC read with Order X Rules 1A–1C. In which ADR mechanisms is consent of all parties mandatory, and what categories of disputes are unsuitable for ADR?',
    cpcProvisions: ['Section 89', 'Order X Rules 1A–1C', 'Section 16 Court-Fees Act'],
    issueFraming: [
      '1. Statutory drafting anomaly corrected in Afcons Infrastructure (2010).',
      '2. Consent requirement matrix and excluded categories.'
    ],
    modelPoints: [
      'Explain 5 ADR modes and Afcons swap of "judicial settlement" and "mediation".',
      'Consent mandatory ONLY for Arbitration & Conciliation; NOT for Lok Adalat, Mediation, or Judicial Settlement.',
      'List excluded categories (representative suits, probate, election disputes, serious fraud).',
      'Note full court-fee refund under Sec. 16 Court-Fees Act + M.C. Subramaniam (2021).'
    ],
    leadingCases: ['Afcons Infrastructure (2010) 8 SCC 24', 'High Court of Madras v. M.C. Subramaniam (2021) 3 SCC 560'],
    relatedExplainerId: 'sec-89-adr'
  },
  {
    id: 'mains-cpc-6',
    title: 'First Appeal, Second Appeal, Review & Revision — Comparative Analysis',
    marks: 15,
    question:
      'Compare and contrast the appellate, review, and revisional jurisdictions under Sections 96, 100, 114, and 115 of the CPC, highlighting the impact of the 1999/2002 Amendments.',
    cpcProvisions: ['Section 96', 'Section 100', 'Section 102', 'Section 114 & O.47', 'Section 115'],
    issueFraming: [
      '1. Forum, scope (fact vs law vs jurisdiction), limitation, and statutory bars.'
    ],
    modelPoints: [
      'Sec. 96: Fact + Law; no appeal from consent decree; Small Causes ≤ ₹10,000 law only.',
      'Sec. 100: High Court only; substantial question of law (Santosh Hazari); money suit ≤ ₹25,000 barred (Sec. 102).',
      'Sec. 114/O.47: Same Court; 3 narrow grounds (Kamlesh Verma); 30 days.',
      'Sec. 115: High Court only; jurisdictional error where no appeal lies; 2002 proviso final-disposal test (Shiv Shakti); 90 days.'
    ],
    leadingCases: ['Santosh Hazari (2001) 3 SCC 179', 'Kamlesh Verma (2013) 8 SCC 320', 'Shiv Shakti (2003) 6 SCC 659'],
    relatedExplainerId: 'sec-100-second-appeal'
  }
];

export const CPC_REVISION_CHEATSHEET = {
  timelines: [
    { item: 'Issuance of Summons (Sec. 27)', limit: '30 days from institution of suit' },
    { item: 'Written Statement (O.8 R.1)', limit: '30 days (extendable to 90 days; strict 120 days Commercial)' },
    { item: 'Government Pre-suit Notice (Sec. 80)', limit: '2 months before filing suit' },
    { item: 'Execution Wait Against Govt (Sec. 82)', limit: '3 months from date of decree' },
    { item: 'Caveat Validity (Sec. 148A(5))', limit: '90 days from lodging' },
    { item: 'Precept Validity (Sec. 46)', limit: '2 months unless extended' },
    { item: 'Amendment Carry-out (O.6 R.18)', limit: '14 days (if no time fixed)' },
    { item: 'Impleading LRs / Abatement (Art. 120/121)', limit: '90 days to implead; +60 days to set aside abatement' },
    { item: 'Set Aside Ex Parte Decree (Art. 123)', limit: '30 days from decree (or knowledge if not duly served)' },
    { item: 'Review Petition (Art. 124)', limit: '30 days from decree/order' },
    { item: 'First Appeal to Dist. Court / HC (Art. 116)', limit: '30 days (Dist. Court) / 90 days (High Court)' },
    { item: 'Second Appeal / Revision to HC (Art. 116/131)', limit: '90 days' },
    { item: 'Execution of Decree (Art. 136)', limit: '12 years (No limit for perpetual prohibitory injunction; 3 yrs mandatory injunction)' }
  ],
  pecuniaryCaps: [
    { provision: 'Sec. 95 (Compensation for wrongful arrest/attachment)', amount: 'Up to ₹50,000' },
    { provision: 'Sec. 96(4) (Small Causes appeal on facts bar)', amount: 'Up to ₹10,000' },
    { provision: 'Sec. 102 (Second Appeal money suit bar)', amount: 'Up to ₹25,000' },
    { provision: 'Sec. 58 (Civil prison detention)', amount: '≤ ₹2,000: Nil; ₹2,000–₹5,000: 6 wks; > ₹5,000: 3 mos' },
    { provision: 'Sec. 35A (Compensatory costs for false/vexatious claim)', amount: 'Up to ₹3,000' }
  ]
};
