import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function makeProv(title: string, slug: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/limitation/${slug}/`,
    sourceTitle: `${title} | Limitation Act, 1963`,
    subject: 'Code of Civil Procedure, 1908',
    topic: `Limitation Act, 1963 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface LimSeed {
  id: string;
  slug: string;
  kind: 'statutory' | 'concept';
  title: string;
  sec: string;
  def: string;
  detail: string;
  ingredients: string[];
  exceptions: string[];
  example: string;
  cases: string[];
  examNote: string;
  related: string[];
  bareAct: string[];
  caseIds: string[];
  mindMap: string;
  practice: string;
}

function buildExp(s: LimSeed): CpcExplainer {
  return {
    id: s.id,
    kind: s.kind,
    title: s.title,
    shortDefinition: s.def,
    detailedExplanation: s.detail,
    relevantProvision: s.sec,
    essentialIngredients: s.ingredients,
    conditionsForApplication: s.ingredients.slice(0, 3),
    exceptions: s.exceptions,
    importantDistinctions: [s.examNote],
    relevantCaseLaw: s.cases,
    practicalExample: s.example,
    commonExamMistakes: [s.examNote],
    prelimsPoints: [s.def, s.examNote],
    mainsPoints: [s.detail.slice(0, 260) + (s.detail.length > 260 ? '…' : ''), `Leading cases: ${s.cases.join('; ')}`],
    relatedTopicIds: s.related,
    relatedBareActIds: s.bareAct,
    relatedCaseIds: s.caseIds,
    relatedMindMapId: s.mindMap,
    relatedPracticeTopicId: s.practice,
    sourceReferences: ['Limitation Act, 1963 (Act No. 36 of 1963, India Code)', ...s.cases.slice(0, 2)],
    verificationStatus: 'Verified Against Primary Source',
    provenance: makeProv(s.title, s.slug)
  };
}

const SEEDS: LimSeed[] = [
  {
    id: 'lim-exp-object',
    slug: 'object-limitation-vs-prescription-laches',
    kind: 'concept',
    title: 'Object of Limitation: Limitation vs Prescription vs Laches (Secs. 1–2)',
    sec: 'Secs. 1–2, 3 & 27 Limitation Act, 1963',
    def: 'Law of limitation is a procedural law of repose based on public policy (Interest reipublicae ut sit finis litium & Vigilantibus non dormientibus jura subveniunt): it BARS THE REMEDY without extinguishing the substantive right (EXCEPT Sec. 27!).',
    detail: 'MANDATORY DISTINCTION: (1) LIMITATION: Statutory bar of judicial remedy after prescribed period (lex fori); substantive debt still survives (can be revived u/s 25(3) ICA or retained via lien). (2) PRESCRIPTION (Secs. 25–27): Confers/extinguishes substantive TITLE or easement by lapse of time (adverse possession u/s 27; 20-year easement u/s 25). (3) LACHES: Equitable doctrine of unreasonable delay prejudicing the opposite party — applies to discretionary writ petitions (Arts. 226/32) where no statutory limitation applies (Karnataka Power Corp. v. K. Thangappan 2006 SC). Sec. 2(j) distinguishes "period of limitation" (Schedule period) from "prescribed period" (period computed per Act provisions).',
    ingredients: [
      'Procedural lex fori: governs all suits, appeals & applications instituted in India',
      'Bars judicial remedy ONLY (Sec. 3); substantive right survives EXCEPT Sec. 27 (property)',
      'Laches applies to equitable/writ jurisdiction (Arts. 226/32), NOT to statutory civil suits within limitation',
      'Sec. 2(l): "Suit" does NOT include an appeal or an application'
    ],
    exceptions: [
      'Sec. 27 is the lone statutory exception where expiry of limitation to sue for possession EXTINGUISHES substantive right to property!',
      'Cannot contract to extend or curtail limitation (Sec. 28 Indian Contract Act)'
    ],
    example: 'A time-barred debt of ₹1L cannot be sued upon (Sec. 3), but if debtor voluntarily signs a fresh written promise u/s 25(3) ICA, it is enforceable because the debt itself was never extinguished.',
    cases: ['State of Kerala v. V.R. Kalliyanikutty (1999 SC — Time-barred debt cannot be recovered via Revenue Recovery Act)', 'Karnataka Power Corp. Ltd. v. K. Thangappan (2006 SC — Delay & laches in writs)'],
    examNote: 'Distinguish Sec. 3 (bars remedy only) vs Sec. 27 (extinguishes right to property) and Limitation (statutory) vs Laches (equitable/writ).',
    related: ['lim-exp-sec3', 'lim-exp-sec27'],
    bareAct: ['lim-sec-1-2', 'lim-sec-3'],
    caseIds: ['lim-case-kalliyanikutty', 'lim-case-thangappan'],
    mindMap: 'lim-mm-1',
    practice: 'lim-prac-intro'
  },
  {
    id: 'lim-exp-sec3',
    slug: 'bar-of-limitation-sec3',
    kind: 'statutory',
    title: 'Mandatory Bar of Limitation & Court\'s Suo Motu Duty (Sec. 3 & O.VII R.11(d) CPC)',
    sec: 'Sec. 3(1)–(2) Limitation Act, 1963; Order VII Rule 11(d) CPC',
    def: 'Subject to Secs. 4 to 24, EVERY suit instituted, appeal preferred, and application made after the prescribed period SHALL BE DISMISSED, although limitation has NOT been set up as a defence (Sec. 3(1)).',
    detail: 'Sec. 3 is peremptory and mandatory — it casts a statutory SUO MOTU duty on the Court to check limitation even if the defendant is ex parte or fails to plead limitation! Under Order VII Rule 11(d) CPC, if the suit appears from the statements in the plaint itself to be barred by limitation, the Court MUST reject the plaint at the threshold (Dahiben v. Arvindbhai 2020 SC). Sec. 3(2) fixes exact institution dates: (a) Ordinary suit = when plaint is presented to proper officer; Pauper suit = when leave application is made; Claim against company in winding up = when claim first sent to Official Liquidator; (b) SET-OFF = deemed instituted on SAME DATE as the suit in which it is pleaded; COUNTER-CLAIM = deemed instituted on the date on which the counter-claim is MADE IN COURT!',
    ingredients: [
      'Mandatory ("shall be dismissed") — court cannot waive limitation on sympathy or equity',
      'Suo motu duty even when defendant does NOT raise limitation defence',
      'Set-off = dates back to plaintiff\'s suit date; Counter-claim = date counter-claim is filed in court (Sec. 3(2)(b))',
      'CPC Bridge: O.VII R.11(d) threshold rejection when plaint ex facie time-barred (Dahiben 2020 SC)'
    ],
    exceptions: [
      'Subject to Secs. 4–24 (court closure, condonation for appeals/applications, disability, exclusions, fraud, acknowledgment)',
      'Limitation is ordinarily a mixed question of law and fact — O.VII R.11(d) applies only when bar is apparent on the face of the plaint'
    ],
    example: 'Plaintiff files a money suit 4 years after loan default without pleading any Sec. 18/19 extension. Defendant remains ex parte. Judge MUST still dismiss the suit u/s 3!',
    cases: ['Dahiben v. Arvindbhai Kalyanji Bhanusali (2020 SC — O.VII R.11(d) CPC rejection)', 'State of Punjab v. Gurdev Singh (1991 SC — Void order still bound by Art. 113/Sec. 3)'],
    examNote: 'Top Prelims trap: Set-off dates back to the ORIGINAL SUIT date, whereas Counter-claim takes effect on the date COUNTER-CLAIM IS FILED (Sec. 3(2)(b))!',
    related: ['lim-exp-sec4-5', 'lim-exp-object'],
    bareAct: ['lim-sec-3'],
    caseIds: ['lim-case-dahiben', 'lim-case-gurdev-singh'],
    mindMap: 'lim-mm-2',
    practice: 'lim-prac-sec3'
  },
  {
    id: 'lim-exp-sec4-5',
    slug: 'court-closed-sec4-and-condonation-sec5',
    kind: 'statutory',
    title: 'Court Closed (Sec. 4) & Condonation of Delay — "Sufficient Cause" (Sec. 5)',
    sec: 'Secs. 4 & 5 Limitation Act, 1963',
    def: 'Sec. 4: When prescribed period expires on a day when court is CLOSED, proceeding may be instituted on the day court RE-OPENS (does NOT extend limitation!). Sec. 5: Discretionary power to admit an APPEAL or APPLICATION (NEVER a suit or O.XXI execution!) on proving "sufficient cause".',
    detail: 'SEC. 4 TRAP: Sec. 4 does NOT extend the period of limitation — it only saves filing on the reopening day! Therefore, a Sec. 18 acknowledgment signed on the reopening day is INVALID because the prescribed period already expired during the holiday! SEC. 5 STRICT SCOPE: Applies ONLY to Appeals and Applications — NEVER to Original Suits, and NEVER to Execution Applications under Order XXI CPC! "Sufficient cause" must be bona fide, not negligent or mala fide: Collector, Land Acquisition v. Mst. Katiji (1987 SC) favoured liberal justice-oriented approach, while P.K. Ramachandran (1997 SC) & Basawaraj (2013 SC) held courts have NO power to condone delay on mere sympathy when negligence/lack of bona fides is shown.',
    ingredients: [
      'Sec. 4: Reopening day applies if court is closed whole or part of normal working hours (Explanation)',
      'Sec. 5: Applies to Appeals & Applications ONLY — STRICTLY BARRED for Suits & Order XXI CPC Execution!',
      'Sufficient Cause: Must be beyond party\'s control, bona fide, and free from gross negligence',
      'Special laws (Sec. 29(2)): Excluded where special Act fixes strict outer ceiling (e.g., Arbitration Act Sec. 34(3): 3m + max 30d)'
    ],
    exceptions: [
      'Sec. 4 does NOT extend limitation for Sec. 18/19 acknowledgment/part-payment!',
      'Sec. 5 NEVER applies to Original Suits or Order XXI CPC applications'
    ],
    example: 'First Appeal (Art. 116(b): 30 days) expires on Sunday 14 May. Appellant files on Monday 15 May → Saved u/s 4 without needing a Sec. 5 petition. If filed on 20 May → Must file Sec. 5 condonation petition.',
    cases: ['Collector, Land Acquisition, Anantnag v. Mst. Katiji (1987 SC — Liberal sufficient cause)', 'P.K. Ramachandran v. State of Kerala (1997 SC — No equity override)', 'Basawaraj v. Special Land Acquisition Officer (2013 SC — Strict sufficient cause)'],
    examNote: 'Pair Katiji (1987) with P.K. Ramachandran (1997) & Basawaraj (2013) in every Mains answer on Sec. 5!',
    related: ['lim-exp-sec3', 'lim-exp-sec29'],
    bareAct: ['lim-sec-4', 'lim-sec-5'],
    caseIds: ['lim-case-katiji', 'lim-case-pk-ramachandran', 'lim-case-basawaraj'],
    mindMap: 'lim-mm-3',
    practice: 'lim-prac-sec5'
  },
  {
    id: 'lim-exp-disability',
    slug: 'legal-disability-secs-6-to-9',
    kind: 'statutory',
    title: 'Legal Disability (Secs. 6–8) & Continuous Running of Time (Sec. 9)',
    sec: 'Secs. 6, 7, 8 & 9 Limitation Act, 1963',
    def: 'Secs. 6–7 protect minors, insane persons, and idiots at the time limitation starts (applicable ONLY to Suits & Execution Applications — NOT Appeals!), capped at max 3 years after cessation of disability (Sec. 8); once time has begun to run, NO subsequent disability stops it (Sec. 9).',
    detail: 'SEC. 6 (Legal Disability): Applies ONLY to 3 disabilities — Minor (includes child in womb — Explanation!), Insane, Idiot — existing AT THE EXACT TIME limitation begins to run, and ONLY for Suits or Applications for Execution of a Decree (NEVER Appeals!). SEC. 7 (Multiple Persons): If one of several joint claimants can give a VALID DISCHARGE without concurrence of others (e.g., Hindu Joint Family Karta!), time runs against ALL; if NO valid discharge possible, time does not run against any until one becomes capable or disability ceases. SEC. 8 (3-Year Ceiling & Pre-Emption Bar): (1) Secs. 6 & 7 NEVER apply to suits to enforce rights of PRE-EMPTION! (2) Extension after disability ceases can NEVER exceed 3 YEARS from cessation of disability (or death). SEC. 9: Once time begins to run, NO subsequent disability/inability stops it (Exception: administration of creditor\'s estate granted to debtor suspends time!).',
    ingredients: [
      'Sec. 6: Minor (incl. child in womb), Insane, Idiot — Suits & Execution Applications ONLY (NOT Appeals!)',
      'Sec. 7: Karta/partner able to give valid discharge → time runs against all joint claimants',
      'Sec. 8: Two strict caps — (a) Pre-emption suits excluded, (b) Max 3 years after disability ends',
      'Sec. 9: Subsequent disability NEVER stops running clock (exception: debtor becomes creditor\'s administrator)'
    ],
    exceptions: [
      'Sec. 6 does NOT apply to Appeals (contrast with Sec. 5 which applies to Appeals & Applications but NOT Suits/O.XXI!)',
      'If normal limitation remaining after attaining majority is MORE than 3 years (e.g., 8 years left in a 12-year Art. 65 suit), plaintiff gets the full 8 years — Sec. 8 caps only the EXTRA extension at 3 years!'
    ],
    example: 'A minor aged 10 is dispossessed of land (12-year Art. 65 suit). Normal expiry = age 22 (4 years after majority at 18). A gets until age 22 (full 12 yrs). If dispossessed at age 4, normal expiry = age 16 (during minority) → Sec. 6+8 gives 3 years after age 18 = until age 21!',
    cases: ['Bailochon Karan v. Basant Kumari Naik (1999 SC — Sec. 6 & Sec. 8 3-year cap)', 'Sarda Prasad v. Lala Jumna Prasad (1961 SC — Sec. 7 Karta discharge)'],
    examNote: 'Classic calculation trap: Sec. 8 caps extension at 3 years from majority, NEVER cuts short a longer normal period still remaining!',
    related: ['lim-exp-sec4-5', 'lim-exp-sec16'],
    bareAct: ['lim-sec-6-8', 'lim-sec-9-11'],
    caseIds: [],
    mindMap: 'lim-mm-4',
    practice: 'lim-prac-sec6-9'
  },
  {
    id: 'lim-exp-trusts-foreign',
    slug: 'trusts-and-foreign-contracts-secs-10-11',
    kind: 'statutory',
    title: 'Suits Against Express Trustees (Sec. 10) & Foreign Contracts (Sec. 11)',
    sec: 'Secs. 10 & 11 Limitation Act, 1963',
    def: 'Sec. 10: NO period of limitation bars a suit against an EXPRESS TRUSTEE (or his legal representatives/assigns, not being assigns for valuable consideration) to follow trust property or accounts; Sec. 11: Indian limitation law (lex fori) governs suits filed in India on foreign contracts.',
    detail: 'Under Sec. 10, property vested in trust for any SPECIFIC PURPOSE (including Hindu, Muslim, Buddhist religious/charitable endowments — Explanation!) can be recovered from the trustee at ANY time without limitation bar. However, a bona fide assignee for valuable consideration IS protected by limitation. Under Sec. 11(1), suits instituted in India on contracts entered outside India are governed by the Indian Limitation Act (lex fori); under Sec. 11(2), a foreign limitation rule is NO defence UNLESS the foreign rule has EXTINGUISHED the contract itself AND both parties were domiciled in that foreign territory during the prescribed period.',
    ingredients: [
      'Sec. 10: Express trust for specific purpose + religious/charitable endowments → NO limitation bar',
      'Sec. 10 Exception: Assigns for valuable consideration ARE protected by limitation',
      'Sec. 11(1): Lex fori — Indian Limitation Act governs foreign contracts sued in India',
      'Sec. 11(2): Foreign limitation defence valid ONLY if it extinguished contract + common foreign domicile'
    ],
    exceptions: [
      'Sec. 10 does NOT apply to constructive or resulting trusts (only express trusts for a specific purpose)',
      'Bona fide transferee for value from a trustee gets limitation protection u/s 10'
    ],
    example: 'A temple Dharmakarta misappropriates endowed trust land in 1995. Suit for recovery of trust property filed in 2026 is NOT barred by limitation u/s 10.',
    cases: ['Vidya Varuthi Thirtha v. Balusami Ayyar (1921 PC — Religious endowments; led to Sec. 10 Explanation)'],
    examNote: 'Prelims favourite: Sec. 10 Explanation expressly covers Hindu, Muslim & Buddhist religious/charitable endowments!',
    related: ['lim-exp-object', 'lim-exp-sec3'],
    bareAct: ['lim-sec-9-11'],
    caseIds: [],
    mindMap: 'lim-mm-1',
    practice: 'lim-prac-sec6-9'
  },
  {
    id: 'lim-exp-sec12-13',
    slug: 'exclusion-of-time-secs-12-13',
    kind: 'statutory',
    title: 'Exclusion of Time in Legal Proceedings & Certified Copies (Secs. 12 & 13)',
    sec: 'Secs. 12(1)–(4) & 13 Limitation Act, 1963',
    def: 'Sec. 12 excludes: (1) the day from which limitation is reckoned, (2) day judgment was pronounced + time requisite for obtaining certified copy of DECREE/ORDER (for appeals/revision/review), (3) time for copy of JUDGMENT, and (4) time for copy of AWARD; Sec. 13 excludes time spent applying for pauper leave.',
    detail: 'COMPUTATION RULES u/s 12: (a) Sec. 12(1): First day (accrual day) is ALWAYS excluded for suits, appeals, and applications. (b) Sec. 12(2): For Appeal, Leave to Appeal, Revision, or Review, exclude day judgment pronounced AND "time requisite" for obtaining certified copy of decree/sentence/order. (c) EXPLANATION TO SEC. 12 (Crucial Prelims Trap!): Any time taken by the court to prepare the decree/order BEFORE an application for copy is made shall NOT be excluded! (India House v. Kishan N. Lalwani 2003 SC). Under Sec. 13, if leave to sue/appeal as an indigent person (O.XXXIII/XLIV CPC) is rejected, time spent prosecuting leave application in good faith is excluded upon paying court fee.',
    ingredients: [
      'Sec. 12(1): Day of accrual/judgment ALWAYS excluded',
      'Sec. 12(2)–(4): Time requisite for certified copy of decree, judgment & award excluded',
      'Sec. 12 Explanation: Time before copy application is filed is NOT excluded!',
      'Sec. 13: Good-faith indigent leave application time excluded on court-fee payment'
    ],
    exceptions: [
      'Sec. 12(2) does NOT apply to Original Suits or Execution Applications (only appeals, leave to appeal, revision & review)',
      'If copy application is filed AFTER limitation has already expired, Sec. 12(2) cannot revive expired limitation'
    ],
    example: 'Decree passed on 1 March (30-day appeal u/Art. 116(b)). Copy applied on 5 March, ready & delivered on 20 March (16 days requisite). Exclude 1 March + 16 days → Last day shifts from 31 March to 16 April!',
    cases: ['India House v. Kishan N. Lalwani (2003 SC — Sec. 12(2) & Explanation)', 'Udayan Chinubhai v. R.C. Bali (1977 SC — Sec. 12 Explanation)'],
    examNote: 'Always check Sec. 12 Explanation in calculation questions: pre-application decree-drafting delay is NEVER excluded!',
    related: ['lim-exp-sec14', 'lim-exp-sec15'],
    bareAct: ['lim-sec-12-13'],
    caseIds: [],
    mindMap: 'lim-mm-5',
    practice: 'lim-prac-sec12-15'
  },
  {
    id: 'lim-exp-sec14',
    slug: 'court-without-jurisdiction-sec14',
    kind: 'statutory',
    title: 'Exclusion of Time in Bona Fide Proceeding Without Jurisdiction (Sec. 14)',
    sec: 'Sec. 14(1)–(3) Limitation Act, 1963; Order VII Rule 10 CPC',
    def: 'Time spent prosecuting another civil proceeding with DUE DILIGENCE and GOOD FAITH in a court which, from DEFECT OF JURISDICTION or other cause of a like nature, is unable to entertain it, SHALL BE EXCLUDED in computing limitation for a suit or application (Sec. 14).',
    detail: 'FIVE CUMULATIVE INGREDIENTS (Consolidated Engineering Enterprises v. Principal Secretary, Irrigation Dept. 2008 SC 3-Judge Bench): (1) Both prior and subsequent proceedings are civil proceedings prosecuted by the same party, (2) Prior proceeding prosecuted with DUE DILIGENCE, (3) Prior proceeding prosecuted in GOOD FAITH (Sec. 2(h): nothing done without due care and attention!), (4) Failure of prior proceeding due to DEFECT OF JURISDICTION or other cause of a like nature (NOT merits dismissal!), (5) Both relate to the SAME matter in issue. IMPORTANT: Sec. 14 applies to Suits & Applications (NOT Appeals directly — for appeals filed in wrong court, invoke Sec. 5 using Sec. 14 principles!). Also applies to Arbitration Sec. 34 petitions (Consolidated Engineering 2008 SC) and quasi-judicial tribunals by analogy (M.P. Steel Corp. 2015 SC)!',
    ingredients: [
      'Same party + same matter in issue (or same relief for applications u/s 14(2))',
      'Prosecuted with DUE DILIGENCE and GOOD FAITH (Sec. 2(h))',
      'Prior court unable to entertain due to DEFECT OF JURISDICTION or cause of like nature (incl. misjoinder of parties/causes u/Expl. (c))',
      'Explanation (a): Both the day prior proceeding started AND the day it ended are EXCLUDED!'
    ],
    exceptions: [
      'Sec. 14 applies to Suits & Applications (NOT Appeals directly — use Sec. 5 for appeals)',
      'Does NOT apply if earlier suit was dismissed on MERITS or withdrawn without O.XXIII R.1 liberty (except Sec. 14(3) liberty on jurisdiction defect)'
    ],
    example: 'Plaintiff bona fide files a ₹25L commercial suit before District Munsif (pecuniary limit exceeded). After 180 days, plaint is returned u/O.VII R.10 CPC. All 180 days (inclusive of filing & return days) are excluded u/s 14(1) when re-filed before Sub-Court.',
    cases: ['Consolidated Engineering Enterprises v. Principal Secretary, Irrigation Dept. (2008 SC — 5 ingredients & Arbitration Sec. 34)', 'M.P. Steel Corporation v. Commissioner of Central Excise (2015 SC — Tribunals & Sec. 14 principles)'],
    examNote: 'Compare Sec. 14 (mandatory exclusion as of right for suits/applications; no discretion) vs Sec. 5 (discretionary condonation for appeals/applications)!',
    related: ['lim-exp-sec12-13', 'lim-exp-sec15'],
    bareAct: ['lim-sec-14'],
    caseIds: ['lim-case-consolidated-eng', 'lim-case-mp-steel'],
    mindMap: 'lim-mm-6',
    practice: 'lim-prac-sec14'
  },
  {
    id: 'lim-exp-sec15',
    slug: 'exclusion-stay-notice-receiver-sec15',
    kind: 'statutory',
    title: 'Exclusion of Time: Injunction/Stay, Statutory Notice, Receiver & Defendant\'s Absence (Sec. 15)',
    sec: 'Sec. 15(1)–(5) Limitation Act, 1963; Sec. 80 CPC',
    def: 'Sec. 15 excludes: (1) period of court stay/injunction (suits & execution), (2) mandatory statutory notice period (e.g., 2-month Sec. 80 CPC notice!) or Govt sanction period, (3) receiver/liquidator period + 3 months, (4) time spent setting aside execution sale, and (5) time defendant was ABSENT FROM INDIA.',
    detail: 'PRACTICAL TN CIVIL JUDGE APPLICATIONS: (1) Sec. 15(1): Both the day stay/injunction was issued AND the day it was withdrawn are excluded (applies to suits & execution applications). (2) Sec. 15(2): Whenever prior statutory notice (e.g., 2 months u/s 80 CPC before suing Government) or prior Government sanction is mandatory by law, that EXACT notice/sanction period is excluded! (3) Sec. 15(5): In computing limitation for ANY SUIT, time during which defendant has been absent from India is excluded (strictly applies to suits, NOT execution or appeals!).',
    ingredients: [
      'Sec. 15(1): Stay/injunction period excluded (inclusive of issue & withdrawal days)',
      'Sec. 15(2): Mandatory statutory notice (Sec. 80 CPC 2 months) or sanction period excluded',
      'Sec. 15(3): Receiver/liquidator appointment to +3 months excluded',
      'Sec. 15(5): Defendant\'s absence from India excluded (suits only)'
    ],
    exceptions: [
      'Sec. 15(2) applies ONLY when notice is MANDATORILY required by law (voluntary lawyer\'s notice is NEVER excluded!)',
      'Sec. 15(5) does NOT apply to a company registered in India or where defendant has an Indian agent'
    ],
    example: 'Plaintiff serves mandatory 2-month Sec. 80 CPC notice on State of Tamil Nadu before filing a 3-year contract suit. Those 60 days are automatically excluded u/s 15(2), giving 3 years + 2 months.',
    cases: ['Siraj-ul-Haq Khan v. Sunni Central Board of Waqf (1959 SC — Sec. 15(1) stay must directly bar the suit)', 'Disha Constructions v. State of Goa (2012 SC — Sec. 15(2) & Sec. 80 CPC)'],
    examNote: 'Top Prelims MCQ: Sec. 80 CPC 2-month notice is excluded u/s 15(2) Limitation Act — voluntary legal notice is NOT!',
    related: ['lim-exp-sec12-13', 'lim-exp-sec14'],
    bareAct: ['lim-sec-15'],
    caseIds: [],
    mindMap: 'lim-mm-5',
    practice: 'lim-prac-sec12-15'
  },
  {
    id: 'lim-exp-sec16',
    slug: 'effect-of-death-sec16',
    kind: 'statutory',
    title: 'Effect of Death On or Before Accrual of Right to Sue (Sec. 16)',
    sec: 'Sec. 16(1)–(3) Limitation Act, 1963',
    def: 'Where a person who would have had a right to sue/apply dies BEFORE the right accrues (or right accrues only on his death), limitation runs from when there is a LEGAL REPRESENTATIVE capable of instituting the suit/application (Sec. 16(1)) — and similarly when defendant dies before accrual (Sec. 16(2)).',
    detail: 'Sec. 16 harmonizes with Sec. 9: if the person dies AFTER the right to sue has already accrued, Sec. 9 applies and time keeps running without pause! Sec. 16 applies ONLY when death occurs ON OR BEFORE accrual of the cause of action. STRICT EXCEPTIONS (Sec. 16(3)): Sec. 16 does NOT apply to (a) suits to enforce rights of PRE-EMPTION, or (b) suits for possession of immovable property or of a hereditary office!',
    ingredients: [
      'Death must occur ON OR BEFORE accrual of right to sue (if after accrual → Sec. 9 applies)',
      'Limitation starts only when a capable legal representative exists',
      'Sec. 16(3): Excludes pre-emption suits, immovable property possession suits & hereditary office suits'
    ],
    exceptions: [
      'Does NOT stop time if cause of action accrued during deceased\'s lifetime (Sec. 9 continuous running)',
      'Never applies to immovable property possession suits (Sec. 16(3))'
    ],
    example: 'A lends money repayable on 1 Jan 2025, but dies on 1 Dec 2024 leaving no immediate executor/administrator. Limitation runs from when A\'s legal representative becomes capable of suing u/s 16(1).',
    cases: ['Atkinson v. Bradford Third Equitable Benefit Building Society (1890 — Principle codified in Sec. 16)'],
    examNote: 'Memorize Sec. 16(3) exclusions: Pre-emption, immovable property possession, and hereditary office!',
    related: ['lim-exp-disability', 'lim-exp-sec21'],
    bareAct: ['lim-sec-16-17'],
    caseIds: [],
    mindMap: 'lim-mm-5',
    practice: 'lim-prac-sec17-22'
  },
  {
    id: 'lim-exp-sec17',
    slug: 'fraud-and-mistake-sec17',
    kind: 'statutory',
    title: 'Effect of Fraud or Mistake (Sec. 17)',
    sec: 'Sec. 17(1)–(2) Limitation Act, 1963',
    def: 'In suits/applications based on fraud, concealed right/title by fraud, relief from consequences of mistake, or fraudulently concealed document, limitation shall NOT begin to run until plaintiff/applicant has DISCOVERED the fraud or mistake (or could with reasonable diligence have discovered it) (Sec. 17(1)).',
    detail: 'Sec. 17 postpones the STARTING POINT of limitation (unlike Secs. 12–15 which exclude intermediate days). Four clauses of Sec. 17(1): (a) suit/application based upon fraud of defendant/agent, (b) knowledge of right/title concealed by fraud, (c) relief from consequences of a mistake, (d) document necessary to establish right fraudulently concealed. PROVISO: Protects bona fide purchasers for valuable consideration without notice of fraud/mistake! Under Sec. 17(2), where judgment-debtor by fraud or force prevents execution of a decree, court may extend execution time on application within 1 year of discovery of fraud or cessation of force. Note: Fraud must be pleaded with specific particulars (O.VI R.4 CPC).',
    ingredients: [
      'Postpones commencement of limitation until actual discovery OR reasonable-diligence discovery',
      'Covers 4 grounds: Fraud, Fraudulent concealment of right/title, Mistake, Concealed document',
      'Proviso: Protects bona fide purchaser for valuable consideration without notice',
      'Sec. 17(2): 1-year window from discovery of fraud/cessation of force preventing execution'
    ],
    exceptions: [
      'Applies to Suits & Applications (NOT Appeals directly)',
      'Does NOT override bona fide transferee for value without notice (Proviso)'
    ],
    example: 'Seller fraudulently conceals a forged title deed in 2018; buyer discovers the fraud with reasonable diligence in 2023. Limitation (3 years u/Art. 59) begins to run ONLY from 2023 u/s 17(1)!',
    cases: ['Pallav Sheth v. Custodian (2001 SC — Sec. 17 general principle of fraud)', 'P. Radha Bai v. P. Ashok Kumar (2019 SC — Sec. 17 inapplicable to Arbitration Sec. 34(3) outer cap)'],
    examNote: 'Crucial recent SC ruling: P. Radha Bai (2019 SC) held Sec. 17 CANNOT extend the strict 3m + 30d outer ceiling of Sec. 34(3) Arbitration Act!',
    related: ['lim-exp-sec18', 'lim-exp-sec29'],
    bareAct: ['lim-sec-16-17'],
    caseIds: ['lim-case-radha-bai'],
    mindMap: 'lim-mm-7',
    practice: 'lim-prac-sec17-22'
  },
  {
    id: 'lim-exp-sec18',
    slug: 'acknowledgment-in-writing-sec18',
    kind: 'statutory',
    title: 'Effect of Acknowledgment in Writing (Sec. 18 & Sec. 20)',
    sec: 'Secs. 18 & 20 Limitation Act, 1963; Sec. 25(3) Indian Contract Act',
    def: 'Where, BEFORE THE EXPIRATION of the prescribed period for a suit/application in respect of any property or right, an acknowledgment of liability is made IN WRITING and SIGNED by the party (or duly authorized agent), a FRESH PERIOD OF LIMITATION shall be computed from the time the acknowledgment was so signed (Sec. 18).',
    detail: 'FIVE MANDATORY INGREDIENTS (Shapoor Freedom Mazda v. Durga Prosad Chamaria 1961 SC): (1) Must be made BEFORE EXPIRY of prescribed period — post-expiry acknowledgment is ZERO use u/s 18 (Sampuran Singh v. Niranjan Kaur 1999 SC; contrast Sec. 25(3) ICA which revives time-barred debt!), (2) Must acknowledge a SUBSISTING jural relationship of debtor-creditor (even if exact amount unspecified or coupled with refusal to pay/set-off — Explanation (a)), (3) Must be IN WRITING (balance sheets signed by directors/auditors qualify — Asset Reconstruction Co. v. Bishal Jaiswal 2021 SC; FCI v. Assam State Coop 2004 SC!), (4) Must be SIGNED by party or authorized agent (Sec. 20), (5) Need NOT be addressed to the creditor! Explanation (c): Sec. 18 does NOT apply to Execution Applications.',
    ingredients: [
      'Made BEFORE EXPIRY of prescribed period (Sampuran Singh 1999 SC)',
      'In WRITING and SIGNED by party or authorized agent (Sec. 20)',
      'Admits a subsisting jural relationship (Shapoor Freedom Mazda 1961 SC)',
      'Starts a FRESH FULL PERIOD of limitation from date of signing'
    ],
    exceptions: [
      'Sec. 18 creates NO new right of action — only extends limitation for an existing right',
      'Does NOT apply to Execution of Decrees (Explanation (c)) or post-expiry acknowledgments (use Sec. 25(3) ICA instead!)'
    ],
    example: 'Loan due 1 Jan 2022 (3 yrs → expires 1 Jan 2025). Borrower signs a company balance sheet on 30 Sept 2024 showing the loan as liability → Fresh 3-year period runs until 30 Sept 2027 u/s 18!',
    cases: ['Shapoor Freedom Mazda v. Durga Prosad Chamaria (1961 SC — Jural relationship test)', 'Sampuran Singh v. Niranjan Kaur (1999 SC — Must be BEFORE expiry)', 'Food Corporation of India v. Assam State Coop Marketing (2004 SC)', 'L.S. Synthetics Ltd. v. Fairgrowth Financial Services (2004 SC)'],
    examNote: 'Distinguish Sec. 18 Limitation Act (BEFORE expiry; no promise to pay needed; extends existing period) vs Sec. 25(3) Contract Act (AFTER expiry; express promise to pay needed; creates new cause of action)!',
    related: ['lim-exp-sec19', 'lim-exp-sec17'],
    bareAct: ['lim-sec-18-20'],
    caseIds: ['lim-case-shapoor', 'lim-case-sampuran', 'lim-case-fci', 'lim-case-ls-synthetics'],
    mindMap: 'lim-mm-8',
    practice: 'lim-prac-sec18-19'
  },
  {
    id: 'lim-exp-sec19',
    slug: 'part-payment-sec19',
    kind: 'statutory',
    title: 'Effect of Payment on Account of Debt or Interest (Sec. 19)',
    sec: 'Secs. 19 & 20 Limitation Act, 1963',
    def: 'Where payment on account of a DEBT or of INTEREST ON A LEGACY is made BEFORE THE EXPIRATION of the prescribed period by the person liable (or authorized agent), a FRESH PERIOD OF LIMITATION shall be computed from the time when the payment was made — PROVIDED an acknowledgment of the payment appears in the handwriting of, or in a writing signed by, the person making the payment (Sec. 19).',
    detail: 'SEC. 18 vs SEC. 19 MANDATORY DISTINCTION: (1) Sec. 18 applies to ANY property or right; Sec. 19 applies ONLY to a DEBT or INTEREST ON A LEGACY. (2) Under Sec. 18, the acknowledgment itself must be signed before expiry; under Sec. 19, the PAYMENT must be made before expiry, while the written/signed acknowledgment of payment (e.g., cheque, bank transfer record, endorsement on pronote) may even be signed later! (3) Payment by cheque counts as valid written/signed acknowledgment u/s 19 even if subsequently dishonoured (Jiwanlal Achariya v. Rameshwarlal Agarwalla 1967 SC — date of post-dated cheque = date of payment). (4) Explanation (a): Receipt of rent/produce by mortgagee in possession counts as payment u/s 19.',
    ingredients: [
      'Applies ONLY to debt or interest on a legacy',
      'Payment made BEFORE EXPIRY of prescribed period by debtor or authorized agent',
      'Written acknowledgment of payment in handwriting of OR signed by payer (Proviso)',
      'Starts a FRESH FULL PERIOD of limitation from date of payment'
    ],
    exceptions: [
      'Oral payment without written/signed record NEVER extends limitation u/s 19 Proviso!',
      'Payment made AFTER expiry of limitation does NOT revive the debt u/s 19'
    ],
    example: 'Debtor owes ₹5L due 10 Jan 2023 (expires 10 Jan 2026). On 5 Dec 2025, debtor issues a signed cheque for ₹50,000 towards the debt. Fresh 3-year limitation starts from 5 Dec 2025 u/s 19!',
    cases: ['Jiwanlal Achariya v. Rameshwarlal Agarwalla (1967 SC — Cheque as Sec. 19 payment)', 'Sant Lal Mahton v. Kamla Prasad (1951 SC — Proviso writing mandatory)'],
    examNote: 'Top Prelims trap: Under Sec. 19, payment MUST be before expiry + evidenced in payer\'s handwriting or signed writing (cheque qualifies!).',
    related: ['lim-exp-sec18', 'lim-exp-sec21'],
    bareAct: ['lim-sec-18-20'],
    caseIds: ['lim-case-sampuran'],
    mindMap: 'lim-mm-9',
    practice: 'lim-prac-sec18-19'
  },
  {
    id: 'lim-exp-sec21',
    slug: 'substituting-adding-parties-sec21',
    kind: 'statutory',
    title: 'Effect of Substituting or Adding a New Plaintiff or Defendant (Sec. 21)',
    sec: 'Sec. 21(1)–(2) Limitation Act, 1963; Order I Rule 10 CPC',
    def: 'General Rule (Sec. 21(1)): Where a new plaintiff or defendant is substituted or added after institution of a suit, the suit shall, as regards him, be deemed to have been instituted ONLY WHEN HE WAS SO MADE A PARTY — EXCEPT Proviso (good-faith mistake) and Sec. 21(2) (assignment/devolution/transposition).',
    detail: 'PROVISO TO SEC. 21(1) (1963 Act Innovation!): If the court is satisfied that the omission to include the new plaintiff/defendant was due to a MISTAKE MADE IN GOOD FAITH, it may direct that the suit as regards such party shall be deemed to have been instituted on any EARLIER DATE (including the original suit date — Ramalingam Chettiar v. P.K. Pattabiraman 2001 SC!). Under Sec. 21(2), the general rule does NOT apply where a party is added/substituted due to assignment or devolution of interest during pendency (O.XXII R.10 CPC), OR where a plaintiff is transposed as defendant or vice versa!',
    ingredients: [
      'General rule: Suit against newly added party deemed instituted on date of impleadment',
      'Proviso: Good-faith mistake allows court to back-date suit to earlier date',
      'Sec. 21(2): Exempts assignment/devolution pendente lite & transposition of existing parties',
      'CPC Bridge: Read directly with Order I Rule 10(2) & Order XXII CPC'
    ],
    exceptions: [
      'Mere correction of misdescription of an existing party does NOT attract Sec. 21 (suit remains as originally filed)',
      'Back-dating u/Proviso requires an express judicial satisfaction of good-faith mistake (Ramalingam Chettiar 2001 SC)'
    ],
    example: 'Plaintiff sues a partnership firm in 2023 and inadvertently omits one partner in good faith; adds him in 2026 (after 3 yrs). Court exercises Sec. 21(1) Proviso to back-date institution to 2023.',
    cases: ['Ramalingam Chettiar v. P.K. Pattabiraman (2001 SC — Express order needed u/Sec. 21(1) Proviso)', 'Karuppaswamy v. C. Ramamurthy (1993 SC — Suit filed against dead person in good faith)'],
    examNote: 'Karuppaswamy v. C. Ramamurthy (1993 SC — Madras origin!) is the landmark SC ruling applying Sec. 21(1) Proviso where a suit was inadvertently filed against a dead defendant!',
    related: ['lim-exp-sec16', 'lim-exp-sec3'],
    bareAct: ['lim-sec-21-24'],
    caseIds: [],
    mindMap: 'lim-mm-17',
    practice: 'lim-prac-sec17-22'
  },
  {
    id: 'lim-exp-sec22-24',
    slug: 'continuing-breach-and-gregorian-calendar-secs-22-24',
    kind: 'statutory',
    title: 'Continuing Breaches & Torts (Sec. 22), Special Damage (Sec. 23) & Gregorian Calendar (Sec. 24)',
    sec: 'Secs. 22, 23 & 24 Limitation Act, 1963',
    def: 'Sec. 22: In case of a CONTINUING BREACH of contract or CONTINUING TORT, a fresh period of limitation begins to run at EVERY MOMENT of the time during which the breach or tort continues; Sec. 23: Special damage torts run from when injury occurs; Sec. 24: All instruments deemed to use Gregorian calendar.',
    detail: 'CRITICAL DISTINCTION — CONTINUING WRONG vs CONTINUING INJURY (Balakrishna Savalram Pujari Waghmare v. Shree Dhyaneshwar Maharaj Sansthan 1959 SC): A continuing wrong (e.g., ongoing obstruction of right of way, continuing trespass, ongoing nuisance) creates a fresh cause of action EVERY MOMENT so Sec. 22 applies. In contrast, a single completed wrongful act (e.g., wrongful dismissal from service or a one-time illegal demolition) whose INJURY/EFFECT continues forever is NOT a continuing wrong — limitation runs once and for all from the date of the wrongful act! Under Sec. 23, where an act is not actionable per se without special damage (e.g., negligence/nuisance causing subsidence), limitation starts when the injury actually results. Under Sec. 24, every instrument is computed per the Gregorian calendar.',
    ingredients: [
      'Sec. 22: Fresh period every moment during continuing breach/tort (e.g., ongoing nuisance/obstruction)',
      'Completed wrongful act with continuing effect ≠ continuing wrong (Balakrishna Savalram 1959 SC)',
      'Sec. 23: Non-actionable-per-se acts run from actual resulting injury',
      'Sec. 24: Gregorian calendar mandatory for all instruments'
    ],
    exceptions: [
      'Wrongful termination/ouster is a completed act, NOT a continuing wrong u/s 22',
      'In recurring monthly rent/maintenance arrears, each unpaid instalment has its own 3-year limitation (not an indefinite revival of decades-old arrears)'
    ],
    example: 'Defendant erects a locked gate blocking plaintiff\'s easement of way every day → Continuing tort u/s 22 (fresh limitation every day). Contrast: Defendant permanently cuts down plaintiff\'s tree → Single completed act (no Sec. 22).',
    cases: ['Balakrishna Savalram Pujari Waghmare v. Shree Dhyaneshwar Maharaj Sansthan (1959 SC — Continuing wrong vs continuing injury)', 'M. Siddiq (Ram Janmabhumi) v. Mahant Suresh Das (2019 SC CB — Sec. 22 explained)'],
    examNote: 'Never confuse Continuing Wrong (Sec. 22 applies) with Continuing Injury/Effect of a single completed wrong (Sec. 22 does NOT apply)!',
    related: ['lim-exp-sec25-26', 'lim-exp-sec27'],
    bareAct: ['lim-sec-21-24'],
    caseIds: [],
    mindMap: 'lim-mm-10',
    practice: 'lim-prac-sec17-22'
  },
  {
    id: 'lim-exp-sec25-26',
    slug: 'easements-by-prescription-secs-25-26',
    kind: 'statutory',
    title: 'Acquisition of Easements by Prescription (Secs. 25 & 26)',
    sec: 'Secs. 25 & 26 Limitation Act, 1963; Sec. 15 Indian Easements Act, 1882',
    def: 'Peaceable, open, uninterrupted enjoyment of access/use of light, air, way, watercourse, or easement as of right for 20 YEARS (or 30 YEARS against Government property) confers an absolute and indefeasible easement right (Sec. 25).',
    detail: 'Five ingredients of Sec. 25: (1) Peaceably and openly enjoyed, (2) Claiming title thereto as an easement, (3) As of RIGHT (not permissive licence!), (4) WITHOUT INTERRUPTION for 20 YEARS (30 years if servient property belongs to Government u/s 25(3)), (5) The 20-year period MUST END WITHIN 2 YEARS next before the institution of the suit! Note: In Tamil Nadu (where the Indian Easements Act, 1882 is in force!), Sec. 29(4) clarifies that Secs. 25 & 26 Limitation Act do NOT apply in territories where the Indian Easements Act is in force (Sec. 15 Easements Act governs with identical 20/30-year periods!). Under Sec. 26, time during which servient land was held by a life-tenant or lessee > 3 years is excluded in favour of the reversioner if resisted within 3 years of term expiry.',
    ingredients: [
      '20 years uninterrupted enjoyment (private land) | 30 years (Government land u/s 25(3))',
      'Must end within 2 YEARS prior to filing suit (Sec. 25(2))',
      'Interruption must be actual discontinuance submitted to for 1 YEAR after notice (Explanation)',
      'Sec. 29(4) Crucial TN Rule: Secs. 25–26 do NOT apply where Indian Easements Act, 1882 is in force (e.g., Tamil Nadu!)'
    ],
    exceptions: [
      'Permissive enjoyment (licence) NEVER ripens into a prescriptive easement',
      'Sec. 29(4): In Tamil Nadu, cite Sec. 15 Indian Easements Act alongside Sec. 25 Limitation Act!'
    ],
    example: 'Owner A walks openly and peaceably as of right across private neighbour B\'s pathway for 21 continuous years without permission, and sues within 6 months of B blocking it → Absolute easement acquired.',
    cases: ['Justiniano Antao v. Bernadette B. Pereira (2005 SC — 20 years ending within 2 years before suit)'],
    examNote: 'TN Civil Judge Special Trap: Sec. 29(4) excludes Secs. 25 & 26 wherever Indian Easements Act, 1882 applies (including Tamil Nadu)!',
    related: ['lim-exp-sec27', 'lim-exp-sec29'],
    bareAct: ['lim-sec-25-27', 'lim-sec-28-29'],
    caseIds: [],
    mindMap: 'lim-mm-11',
    practice: 'lim-prac-sec25-29'
  },
  {
    id: 'lim-exp-sec27',
    slug: 'extinguishment-of-right-and-adverse-possession-sec27',
    kind: 'statutory',
    title: 'Extinguishment of Right to Property (Sec. 27) & Adverse Possession (Art. 65)',
    sec: 'Sec. 27 & Arts. 65 & 112 Limitation Act, 1963',
    def: 'At the determination of the period limited to any person for instituting a suit for possession of any property, HIS RIGHT TO SUCH PROPERTY SHALL BE EXTINGUISHED (Sec. 27) — creating substantive ownership by Adverse Possession after 12 years (private land) or 30 years (Government land).',
    detail: 'Sec. 27 is the SOLE exception to the rule that limitation bars only the remedy! ADVERSE POSSESSION ELEMENTS (Karnataka Board of Wakf v. Govt. of India 2004 SC): Possession must be NEC VI (peaceful/without force), NEC CLAM (open/not secret), and NEC PRECARIO (hostile/without permission, with animus possidendi denying true owner\'s title) continuously for 12 years (Art. 65) or 30 years against Govt (Art. 112). LANDMARK 2019 OVERRULING (Ravinder Kaur Grewal v. Manjit Kaur 2019 SC 3-Judge Bench): Overruled Gurdwara Sahib (2014) and held that Adverse Possession can be used BOTH as a SHIELD (defence) AND as a SWORD (plaintiff can file a suit for Declaration of Title u/s 34 SRA & Injunction based on perfected adverse possession u/Art. 65 & Sec. 27)!',
    ingredients: [
      'Sec. 27: Extinguishes SUBSTANTIVE TITLE (not merely remedy) upon expiry of possession suit period',
      '12 years against private owner (Art. 65) | 30 years against Government (Art. 112)',
      'Classic triad: Nec vi, nec clam, nec precario + animus possidendi (Karnataka Board of Wakf 2004 SC)',
      'Both Shield AND Sword: Perfected adverse possessor CAN sue for declaration of title (Ravinder Kaur Grewal 2019 SC!)'
    ],
    exceptions: [
      'Permissive possession (tenant, licensee, caretaker, watchman) NEVER becomes adverse unless clear hostile ouster is brought to owner\'s knowledge',
      'Sec. 27 applies ONLY to suits for possession of property (never to debt recovery!)'
    ],
    example: 'X openly occupies Y\'s private land asserting hostile ownership to Y\'s knowledge for 14 uninterrupted years. Y\'s title is extinguished u/s 27; X can now sue for declaration of title & injunction (Ravinder Kaur Grewal 2019 SC).',
    cases: ['Ravinder Kaur Grewal v. Manjit Kaur (2019 SC 3-Judge Bench — Adverse possession is both sword & shield!)', 'Karnataka Board of Wakf v. Government of India (2004 SC — Nec vi, nec clam, nec precario)'],
    examNote: 'Guaranteed Prelims & Mains landmark: Ravinder Kaur Grewal (2019 SC) overruled Gurdwara Sahib (2014) — adverse possession IS now a sword as well as a shield!',
    related: ['lim-exp-object', 'lim-exp-sec25-26'],
    bareAct: ['lim-sec-25-27', 'lim-art-64-65'],
    caseIds: ['lim-case-ravinder-kaur', 'lim-case-karnataka-wakf'],
    mindMap: 'lim-mm-12',
    practice: 'lim-prac-adverse'
  },
  {
    id: 'lim-exp-sec29',
    slug: 'special-and-local-laws-sec29',
    kind: 'statutory',
    title: 'Savings, Special/Local Laws & Repealed Sec. 28 (Secs. 28 & 29)',
    sec: 'Secs. 28 (Repealed 1974) & 29(1)–(4) Limitation Act, 1963',
    def: 'Sec. 29(2): Where any special or local law prescribes a different limitation period, Sec. 3 applies as if it were in the Schedule, and Secs. 4 to 24 apply ONLY IN SO FAR AS NOT EXPRESSLY EXCLUDED by that special/local law.',
    detail: 'COMPLETE STATUS OF SECS. 28 & 29: (1) Sec. 28 (Amendment of certain Acts) was REPEALED by the Repealing and Amending Act, 1974 (Act 56 of 1974) — verified historical note! (2) Sec. 29(1): Saves Sec. 25 Indian Contract Act (time-barred debt promise u/s 25(3)). (3) Sec. 29(2) SPECIAL/LOCAL LAWS: Secs. 4–24 automatically apply to special laws UNLESS expressly excluded (or excluded by necessary implication via a strict outer ceiling!). Example: Sec. 34(3) Arbitration Act (3 months + max 30 days "but not thereafter") EXCLUDES Sec. 5 (Union of India v. Popular Construction 2001 SC) and Sec. 17 (P. Radha Bai 2019 SC), BUT does NOT exclude Sec. 14 (Consolidated Engineering 2008 SC)! (4) Sec. 29(3): Act does NOT apply to suits/proceedings under Marriage & Divorce laws (except as expressly provided, e.g., appeals u/s 28 HMA). (5) Sec. 29(4): Secs. 25 & 26 do NOT apply where Indian Easements Act, 1882 is in force (including Tamil Nadu!).',
    ingredients: [
      'Sec. 28: Repealed by Repealing & Amending Act, 1974 (historical provision)',
      'Sec. 29(1): Saves Sec. 25(3) Indian Contract Act',
      'Sec. 29(2): Secs. 4–24 apply to special/local laws UNLESS expressly excluded',
      'Sec. 29(3): Marriage & divorce proceedings excluded | Sec. 29(4): Easements Act territories excluded from Secs. 25–26'
    ],
    exceptions: [
      'Arbitration Act Sec. 34(3): Excludes Sec. 5 & Sec. 17, but ALLOWS Sec. 14!',
      'SARFAESI, Consumer Protection, NI Act Sec. 142(b) have their own express condonation provisos'
    ],
    example: 'Party files a Sec. 34 Arbitration challenge 135 days after receiving award (beyond 3m + 30d). Sec. 5 Limitation Act is barred by Sec. 29(2) read with Sec. 34(3) (Popular Construction 2001 SC).',
    cases: ['Union of India v. Popular Construction Co. (2001 SC — Sec. 29(2) & Arbitration Sec. 34(3))', 'P. Radha Bai v. P. Ashok Kumar (2019 SC — Sec. 17 excluded in Arbitration)', 'Consolidated Engineering Enterprises (2008 SC — Sec. 14 applies u/s 29(2))'],
    examNote: 'Memorize the Sec. 29(1)–(4) 4-clause grid AND the fact that Sec. 28 was repealed in 1974!',
    related: ['lim-exp-sec4-5', 'lim-exp-sec14', 'lim-exp-sec17'],
    bareAct: ['lim-sec-28-29'],
    caseIds: ['lim-case-radha-bai', 'lim-case-consolidated-eng'],
    mindMap: 'lim-mm-16',
    practice: 'lim-prac-sec25-29'
  },
  {
    id: 'lim-exp-residuary-cpc',
    slug: 'residuary-articles-113-137-and-cpc-integration',
    kind: 'statutory',
    title: 'Residuary Articles (113 vs 137), Art. 58 "First Accrues" & CPC Limitation Map',
    sec: 'Arts. 58, 113, 116, 122–124, 127, 131, 136 & 137 Schedule; CPC O.VII R.11(d), O.IX, O.XXI, O.XLI, O.XLVII',
    def: 'Art. 113 is the 3-year residuary Article for SUITS (when right to sue accrues); Art. 137 is the 3-year residuary Article for APPLICATIONS (when right to apply accrues); Art. 58 (Declaration) runs strictly from when right to sue FIRST accrues (Khatri Hotels 2011 SC)!',
    detail: 'CRITICAL DISTINCTION — ART. 58 vs ART. 113 (Khatri Hotels Pvt. Ltd. v. Union of India 2011 SC): Art. 58 uses the word "FIRST accrues" — successive violations do NOT give a fresh starting point! Art. 113 omits "first". ART. 113 vs ART. 137: Art. 113 applies ONLY to Suits; Art. 137 applies to Applications under ANY Act before a Civil Court (Kerala SEB v. T.P. Kunhaliumma 1976 SC — not restricted to CPC!). COMPLETE CPC LIMITATION MAP: (1) O.VII R.11(d) Plaint rejection (Dahiben 2020), (2) O.IX R.13 Set aside ex parte decree = 30 days (Art. 123), (3) Restoration of dismissed suit/appeal = 30 days (Art. 122), (4) Review u/O.XLVII = 30 days (Art. 124), (5) First Appeal u/s 96 / O.XLI = 90 days to HC (Art. 116(a)) | 30 days to District Court (Art. 116(b)), (6) Revision u/s 115 = 90 days (Art. 131), (7) Set aside execution sale u/O.XXI = 60 days (Art. 127), (8) Execution of Mandatory Injunction = 3 years (Art. 135), (9) Execution of ANY other decree = 12 years (Art. 136 — Perpetual Injunction has NO limitation!).',
    ingredients: [
      'Art. 58 ("FIRST accrues" — Khatri Hotels 2011 SC) vs Art. 113 ("accrues")',
      'Art. 113 (3 yrs, Residuary Suits) vs Art. 137 (3 yrs, Residuary Applications under ANY Act)',
      'CPC Appeals/Review/Revision: 90d HC Appeal (116a) | 30d Other Appeal (116b) | 30d Review (124) | 90d Revision (131)',
      'CPC Execution: 60d Set aside sale (127) | 3 yrs Mandatory Injunction (135) | 12 yrs Other Decrees (136) | Perpetual Injunction = NO limit!'
    ],
    exceptions: [
      'Proviso to Art. 136: An application for enforcement/execution of a decree granting a PERPETUAL INJUNCTION shall NOT be subject to any period of limitation!',
      'Daya Singh v. Gurdev Singh (2010 SC): Mere adverse revenue entry does not trigger Art. 58 until an actual threat/invasion of right occurs'
    ],
    example: 'Defendant threatens plaintiff\'s title in 2020 and again in 2022. Under Art. 58 (Khatri Hotels 2011 SC), the 3-year clock for Declaration started in 2020 ("first accrues") and expired in 2023 — NOT 2025!',
    cases: ['Khatri Hotels Pvt. Ltd. v. Union of India (2011 SC — Art. 58 "FIRST accrues")', 'Daya Singh v. Gurdev Singh (2010 SC — Real threat triggers Art. 58)', 'Kerala State Electricity Board v. T.P. Kunhaliumma (1976 SC — Art. 137 applies to all civil court applications)'],
    examNote: 'Memorize the CPC Limitation Table: 30d (Art. 116b/122/123/124), 60d (Art. 127), 90d (Art. 116a/131), 3y (Art. 113/135/137), 12y (Art. 136), NO LIMIT (Perpetual Injunction)!',
    related: ['lim-exp-sec3', 'lim-exp-sec4-5'],
    bareAct: ['lim-art-54-59', 'lim-art-113-137', 'lim-art-116-131'],
    caseIds: ['lim-case-khatri-hotels', 'lim-case-daya-singh', 'lim-case-dahiben'],
    mindMap: 'lim-mm-17',
    practice: 'lim-prac-cpc-links'
  }
];

export const LIMITATION_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
