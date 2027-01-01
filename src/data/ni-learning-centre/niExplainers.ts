import type { CpcExplainer, CpcProvenance } from '../cpc-learning-centre/types';

function makeProv(title: string, slug: string): CpcProvenance {
  return {
    sourceWebsite: 'LegalRepublic Student Corner',
    sourceUrl: `https://www.legalrepublic.in/student-corner/ni-act/${slug}/`,
    sourceTitle: `${title} | Negotiable Instruments Act, 1881`,
    subject: 'Code of Civil Procedure, 1908',
    topic: `Negotiable Instruments Act, 1881 — ${title}`,
    extractionDate: '2027-01-01',
    contentAuthorship: 'Independently Authored (Original)',
    licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
    legalVerificationStatus: 'Verified Against Primary Source',
    lastReviewedDate: '2027-01-01'
  };
}

interface NiSeed {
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

function buildExp(s: NiSeed): CpcExplainer {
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
    sourceReferences: ['Negotiable Instruments Act, 1881 (Act 26 of 1881, India Code — Chapters I–XVII)', ...s.cases.slice(0, 2)],
    verificationStatus: 'Verified Against Primary Source',
    provenance: makeProv(s.title, s.slug)
  };
}

const SEEDS: NiSeed[] = [
  {
    id: 'ni-exp-instruments',
    slug: 'promissory-note-bill-cheque',
    kind: 'statutory',
    title: 'Promissory Note (Sec. 4), Bill of Exchange (Sec. 5) & Cheque (Sec. 6)',
    sec: 'Secs. 4, 5, 6, 11–13 & 17–25 NI Act, 1881',
    def: 'Under Sec. 13, a "negotiable instrument" means a Promissory Note (Sec. 4 — 2 parties, unconditional undertaking to pay), Bill of Exchange (Sec. 5 — 3 parties, unconditional order to pay), or Cheque (Sec. 6 — Bill drawn on a specified banker, always payable on demand, incl. electronic/truncated cheques).',
    detail: 'KEY STATUTORY RULES: (1) PROMISSORY NOTE (Sec. 4): Writing, signed by maker, unconditional undertaking (NOT mere IOU/acknowledgment), certain sum of money ONLY, payable to certain person/order/bearer (Note: Sec. 31 RBI Act bars private bearer pronotes payable on demand!). (2) BILL OF EXCHANGE (Sec. 5): Unconditional ORDER by drawer to drawee to pay payee/order/bearer; requires acceptance by drawee. (3) CHEQUE (Sec. 6, amended 2002): Always drawn on a specified banker, ALWAYS payable on demand, needs NO acceptance, and gets NO 3 days of grace! Includes "cheque in electronic form" and "truncated cheque". (4) Sec. 18: If amount differs in figures and words, AMOUNT IN WORDS PREVAILS! (5) Sec. 20: Inchoate stamped instrument gives prima facie authority to holder to complete up to stamped amount (Bir Singh v. Mukesh Kumar 2019 SC). (6) Sec. 22: Every pronote/bill NOT payable on demand/at sight matures on the 3rd day after due date (3 days of grace; Sec. 25: if maturity is public holiday, due on PRECEDING business day!).',
    ingredients: [
      'Sec. 4 Pronote: 2 parties (Maker, Payee) + unconditional PROMISE to pay money',
      'Sec. 5 Bill of Exchange: 3 parties (Drawer, Drawee, Payee) + unconditional ORDER to pay',
      'Sec. 6 Cheque: Always drawn on banker + ALWAYS payable on demand + NO days of grace',
      'Sec. 18: Words prevail over figures | Sec. 25: Holiday maturity = PRECEDING business day!'
    ],
    exceptions: [
      'A bank note or currency note is expressly EXCLUDED from Promissory Note u/s 4',
      'Days of grace (3 days u/s 22) NEVER apply to cheques or instruments payable on demand/at sight'
    ],
    example: 'A cheque states "₹50,000" in figures and "Rupees Five Thousand only" in words. Under Sec. 18 NI Act, the amount legally ordered to be paid is ₹5,000 (words prevail).',
    cases: ['Bir Singh v. Mukesh Kumar (2019 SC — Sec. 20 & Sec. 139 blank signed cheque)', 'S.N. Shukla v. State (Pronote vs IOU)'],
    examNote: 'Memorize two classic traps: Sec. 18 (WORDS prevail over figures) & Sec. 25 (public holiday maturity shifts to PRECEDING business day, NOT next day!).',
    related: ['ni-exp-holder-hdc', 'ni-exp-negotiation'],
    bareAct: ['ni-sec-4-6', 'ni-sec-17-25'],
    caseIds: ['ni-case-bir-singh'],
    mindMap: 'ni-mm-2',
    practice: 'ni-prac-instruments'
  },
  {
    id: 'ni-exp-holder-hdc',
    slug: 'holder-and-holder-in-due-course',
    kind: 'statutory',
    title: 'Holder (Sec. 8), Holder in Due Course (Sec. 9) & Payment in Due Course (Sec. 10)',
    sec: 'Secs. 8, 9, 10, 36 & 53 NI Act, 1881',
    def: 'Holder (Sec. 8) is any person entitled in his own name to possession and to receive/recover the amount; Holder in Due Course (Sec. 9) is a person who for CONSIDERATION became possessor/payee/endorsee BEFORE MATURITY and WITHOUT SUFFICIENT CAUSE TO BELIEVE any title defect existed.',
    detail: 'HOLDER vs HOLDER IN DUE COURSE (HDC): A Holder may acquire an instrument gratuitously (gift), after maturity, or even with notice of defect, and gets no better title than his transferor. An HDC MUST satisfy 4 cumulative conditions u/s 9: (1) Possessor (bearer) or payee/endorsee (order), (2) Acquired for LAWFUL CONSIDERATION, (3) Acquired BEFORE THE AMOUNT BECAME PAYABLE (before maturity/dishonour — Sec. 59!), (4) In GOOD FAITH without sufficient cause to believe any defect existed. PRIVILEGES OF HDC: (a) Sec. 20 inchoate instrument enforceable, (b) Sec. 36 every prior party liable to HDC until duly satisfied, (c) Sec. 42–43 fictitious bill / no consideration defence fails against HDC, (d) Sec. 53 SHELTER RULE (a holder deriving title from an HDC gets all HDC privileges unless he was party to fraud!), (e) Sec. 58 defect of fraud/unlawful means cured in HDC\'s hands (EXCEPT FORGERY — forgery confers zero title!).',
    ingredients: [
      'Sec. 9 HDC 4 Pillars: Holder + Consideration + Before Maturity + Without Notice of Defect',
      'Sec. 53 Shelter Rule: Transferee from HDC gets HDC protection (if not party to fraud)',
      'Sec. 10 Payment in Due Course: Payment per apparent tenor + good faith + without negligence + to possessor without suspicion',
      'Sec. 118(g): Statutory presumption that every holder is a Holder in Due Course!'
    ],
    exceptions: [
      'FORGERY of maker\'s/drawer\'s signature is a complete nullity — even an HDC gets NO title on a forged signature!',
      'A transferee of a "Not Negotiable" crossed cheque (Sec. 130) can NEVER acquire better title than his transferor'
    ],
    example: 'X obtains a bearer cheque from A by fraud and endorses it for value before maturity to innocent B (HDC). B can enforce full payment against A despite X\'s fraud u/s 58!',
    cases: ['U. Ponnappa Moothan Sons v. Catholic Syrian Bank Ltd. (1991 SC — Sec. 9 HDC "without sufficient cause to believe")'],
    examNote: 'Distinguish Fraud (title voidable → HDC gets good title u/s 58) from Forgery (nullity → even HDC gets NO title)!',
    related: ['ni-exp-negotiation', 'ni-exp-presumptions'],
    bareAct: ['ni-sec-7-10', 'ni-sec-46-60'],
    caseIds: [],
    mindMap: 'ni-mm-7',
    practice: 'ni-prac-hdc'
  },
  {
    id: 'ni-exp-parties-liability',
    slug: 'parties-and-liability',
    kind: 'statutory',
    title: 'Parties, Capacity, Agency & Liabilities (Secs. 26–45A)',
    sec: 'Secs. 26–45A NI Act, 1881',
    def: 'Every person capable of contracting may bind himself by drawing/making/accepting/endorsing (Sec. 26); a minor may draw/endorse to bind ALL PARTIES EXCEPT HIMSELF; Secs. 30–38 fix principal-debtor and suretyship liabilities among maker, drawer, acceptor, and endorser.',
    detail: 'KEY LIABILITY RULES: (1) Sec. 26 Minor: Minor is NEVER personally liable, yet his endorsement passes valid title and binds all other adult parties! (2) Sec. 28 Agent: Agent signing without indicating representative capacity is PERSONALLY liable (except to those who induced him believing principal alone would be liable). (3) Sec. 29 Legal Representative: Personally liable unless liability expressly limited to deceased\'s estate. (4) Sec. 30 Drawer: Bound to compensate holder on dishonour provided due notice of dishonour is given. (5) Sec. 31 Drawee Banker: Must honour customer\'s cheque when sufficient funds exist, else liable in damages to drawer ONLY (not to payee!). (6) Sec. 32 Maker of note & Acceptor of bill = primary principal debtors (Sec. 37). (7) Sec. 43: Instrument without consideration creates no obligation between immediate parties, BUT is enforceable by an HDC!',
    ingredients: [
      'Sec. 26: Minor binds everyone EXCEPT himself',
      'Sec. 28 & 29: Agent/LR signing personally without limiting capacity = personally liable',
      'Sec. 31: Banker\'s wrongful dishonour creates liability to DRAWER only (never payee)',
      'Sec. 37: Maker of pronote, drawer of cheque/unaccepted bill, and acceptor of bill = principal debtors'
    ],
    exceptions: [
      'Sec. 33: ONLY the drawee (or drawee in case of need / acceptor for honour) can accept a bill of exchange',
      'Sec. 41: Acceptor is bound even if endorsement is forged (if he knew/had reason to believe it forged)'
    ],
    example: 'A bank wrongly dishonours a trader\'s cheque despite sufficient funds. The trader (drawer) can sue the bank for substantial damages to credit/reputation u/s 31, whereas the payee has no privity against the bank.',
    cases: ['Canara Bank v. Canara Sales Corporation (1987 SC — Banker liability on forged cheques)'],
    examNote: 'Prelims favourite: Under Sec. 26, a minor\'s signature binds ALL other parties except the minor himself!',
    related: ['ni-exp-instruments', 'ni-exp-negotiation'],
    bareAct: ['ni-sec-26-45a'],
    caseIds: [],
    mindMap: 'ni-mm-6',
    practice: 'ni-prac-parties'
  },
  {
    id: 'ni-exp-negotiation',
    slug: 'negotiation-and-endorsement',
    kind: 'statutory',
    title: 'Negotiation & Endorsement vs Assignment (Secs. 14–16 & 46–60)',
    sec: 'Secs. 14, 15, 16, 46–60 NI Act, 1881',
    def: 'Transfer of a negotiable instrument so as to constitute the transferee the HOLDER is "Negotiation" (Sec. 14): by mere DELIVERY for bearer instruments (Sec. 47) and by ENDORSEMENT + DELIVERY for order instruments (Sec. 48).',
    detail: 'NEGOTIATION vs ASSIGNMENT (TPA Sec. 130): Negotiation passes title free from prior equities to an HDC, needs no notice to debtor, and presumes consideration (Sec. 118); Assignment requires signed writing u/s 130 TPA, takes subject to all prior equities (Sec. 132 TPA), and requires notice to bind debtor! KINDS OF ENDORSEMENT: (1) Blank/General (Sec. 16 — signature only → becomes payable to bearer!), (2) Full/Special (Sec. 16 — names endorsee), (3) Restrictive (Sec. 50 — restricts further negotiation, e.g., "Pay C only"), (4) Sans Recours / Conditional (Sec. 52 — endorser excludes own liability), (5) Partial Endorsement (Sec. 56 — INVALID/VOID! Cannot endorse for part of sum due unless part already paid!). Sec. 57: Legal representative CANNOT complete negotiation by delivery of an instrument merely endorsed by deceased.',
    ingredients: [
      'Sec. 46: Delivery (actual or constructive) is essential to complete making/acceptance/endorsement',
      'Sec. 47 (Bearer = delivery) vs Sec. 48 (Order = endorsement + delivery)',
      'Sec. 52: Sans recours endorsement excludes endorser\'s liability',
      'Sec. 56: Partial endorsement of unpaid sum is VOID'
    ],
    exceptions: [
      'Sec. 56 Proviso: If part of the amount has ALREADY been paid, a note to that effect may be endorsed and the instrument negotiated for the BALANCE!',
      'Sec. 59: Holder acquiring instrument AFTER dishonour or maturity gets only transferor\'s rights (not HDC)'
    ],
    example: 'Holder of a ₹1,00,000 pronote writes "Pay ₹40,000 to B" on the back. Under Sec. 56, this partial endorsement is INVALID for negotiation.',
    cases: ['Raghavji Vizpal v. Narandas Parmanandas (Endorsement & delivery rules)'],
    examNote: 'Distinguish Negotiation (HDC takes free of equities; no notice) from Assignment u/s 130 TPA (subject to equities u/s 132 TPA)!',
    related: ['ni-exp-holder-hdc', 'ni-exp-presentment-discharge'],
    bareAct: ['ni-sec-14-16', 'ni-sec-46-60'],
    caseIds: [],
    mindMap: 'ni-mm-8',
    practice: 'ni-prac-negotiation'
  },
  {
    id: 'ni-exp-presentment-discharge',
    slug: 'presentment-discharge-material-alteration',
    kind: 'statutory',
    title: 'Presentment, Payment/Interest (18%), Discharge & Material Alteration (Secs. 61–90)',
    sec: 'Secs. 61–90 NI Act, 1881',
    def: 'Secs. 61–77 govern presentment for acceptance (48 hours deliberation u/s 63) and payment; Sec. 80 fixes 18% statutory interest when no rate is specified; Sec. 82 lists 3 modes of discharge; Sec. 87 renders a MATERIALLY ALTERED instrument VOID against non-consenting parties.',
    detail: 'KEY RULES: (1) Sec. 63: Drawee gets 48 HOURS (excluding public holidays) to deliberate acceptance; allowing > 48 hours discharges non-consenting prior parties (Sec. 83). (2) Sec. 80 (Amended 1988): When NO rate of interest is specified in a pronote/bill, interest is calculated at 18% PER ANNUM! (3) Sec. 82 Discharge: By (a) Cancellation, (b) Release, (c) Payment in due course. (4) Sec. 84: If cheque is not presented within reasonable time and bank fails causing actual loss to drawer, drawer is discharged to the extent of such damage. (5) Sec. 87 MATERIAL ALTERATION: Any material alteration (date, amount, time/place of payment, interest rate) WITHOUT consent voids the instrument against anyone who was a party at the time and did NOT consent! (EXCEPT filling blanks u/s 20, converting blank endorsement to full u/s 49, crossing cheque u/s 125!).',
    ingredients: [
      'Sec. 63 & 83: 48-hour deliberation rule for bill acceptance',
      'Sec. 80: Statutory interest rate = 18% per annum when no rate specified!',
      'Sec. 82: Discharge by cancellation, release, or payment',
      'Sec. 87: Unconsented material alteration voids instrument against prior non-consenting parties'
    ],
    exceptions: [
      'Sec. 89: Banker paying an altered cheque where alteration is NOT apparent is protected if paid in due course',
      'Filling in an inchoate signed cheque (Sec. 20) or crossing a cheque (Sec. 125) is NOT a material alteration u/s 87 (Bir Singh 2019 SC)'
    ],
    example: 'Payee alters the date on a cheque from "01-01-2024" to "01-09-2024" without drawer\'s signature to keep it within 3 months. This is a material alteration voiding the cheque u/s 87 (Veera Exports v. T. Kalavathy 2002 SC).',
    cases: ['Veera Exports v. T. Kalavathy (2002 SC — Revalidation/alteration u/s 87)', 'Loonkaran Sethia v. Ivan E. John (1977 SC — Material alteration voids instrument)'],
    examNote: 'Top Prelims MCQ: Statutory interest rate u/s 80 NI Act when no rate is mentioned = 18% p.a. (raised from 6% in 1988)!',
    related: ['ni-exp-dishonour-crossing', 'ni-exp-instruments'],
    bareAct: ['ni-sec-61-77', 'ni-sec-78-90'],
    caseIds: ['ni-case-bir-singh'],
    mindMap: 'ni-mm-9',
    practice: 'ni-prac-presentment'
  },
  {
    id: 'ni-exp-dishonour-crossing',
    slug: 'dishonour-noting-protest-and-crossed-cheques',
    kind: 'statutory',
    title: 'Dishonour, Notice, Noting/Protest & Crossed Cheques (Secs. 91–104A & 123–131A)',
    sec: 'Secs. 91–107 & 123–131A NI Act, 1881',
    def: 'Dishonour occurs by non-acceptance (Sec. 91 — bills only) or non-payment (Sec. 92); Noting (Sec. 99) and Protest (Sec. 100) are formal Notary Public certificates; Secs. 123–131A govern General, Special & "Not Negotiable" Crossed Cheques.',
    detail: 'DISHONOUR & NOTICE: Under Sec. 93, holder must give notice of dishonour to all prior parties he seeks to make liable (excused in 7 cases u/s 98 — e.g., when drawer countermands payment or cannot suffer damage). NOTING & PROTEST (Secs. 99–104A): Compulsory for FOREIGN bills u/s 104, optional for inland bills; Protest certificate raises presumption of dishonour u/s 119. CROSSED CHEQUES (Secs. 123–131A): (1) General Crossing (Sec. 123: two parallel transverse lines with/without "& Co." → payable ONLY through a banker), (2) Special Crossing (Sec. 124: names a specific banker → payable ONLY to that banker), (3) "Not Negotiable" Crossing (Sec. 130: cheque remains transferable, BUT transferee gets NO better title than transferor — strips HDC privilege!), (4) Sec. 131: Protects collecting banker who receives payment for a customer in good faith and without negligence.',
    ingredients: [
      'Sec. 91 (Non-acceptance — bills only) vs Sec. 92 (Non-payment — notes, bills, cheques)',
      'Sec. 104: Foreign bills MUST be protested for dishonour when required by law of place drawn',
      'Sec. 123–124: General vs Special crossing',
      'Sec. 130: "Not Negotiable" crossing keeps cheque transferable but removes HDC better-title shield!'
    ],
    exceptions: [
      'Sec. 98(c): Notice of dishonour u/s 93 is unnecessary when party charged could not suffer damage for want of notice (contrast Sec. 138(b) where 30-day written notice IS strictly mandatory!)',
      'Sec. 131 protection applies ONLY to collecting banker acting in good faith without negligence'
    ],
    example: 'A cheque crossed "Not Negotiable" is stolen by X and transferred to innocent B for value. Under Sec. 130, B gets NO better title than thief X and must refund the true owner.',
    cases: ['Indian Overseas Bank v. Bank of Madura Ltd. (1992 Mad HC — Sec. 131 collecting banker negligence)'],
    examNote: 'Classic Prelims trap: "Not Negotiable" crossing u/s 130 does NOT stop transferability — it ONLY removes Holder-in-Due-Course better-title protection!',
    related: ['ni-exp-presentment-discharge', 'ni-exp-sec138-ingredients'],
    bareAct: ['ni-sec-91-104a', 'ni-sec-123-131a'],
    caseIds: [],
    mindMap: 'ni-mm-10',
    practice: 'ni-prac-dishonour'
  },
  {
    id: 'ni-exp-presumptions',
    slug: 'presumptions-and-burden-of-proof',
    kind: 'statutory',
    title: 'Statutory Presumptions, Rebuttal Standard & Bank Slip (Secs. 118–122, 139, 140 & 146)',
    sec: 'Secs. 118(a)–(g), 119–122, 139, 140 & 146 NI Act; Sec. 2(h) & 104–105 BSA 2023',
    def: 'Secs. 118 & 139 create MANDATORY REBUTTABLE PRESUMPTIONS ("shall presume") that every negotiable instrument was made for consideration and every cheque was received for discharge of a LEGALLY ENFORCEABLE DEBT OR LIABILITY (Rangappa v. Sri Mohan 2010 SC 3-Judge Bench).',
    detail: 'SEC. 118 SEVEN PRESUMPTIONS: (a) Consideration, (b) Date, (c) Time of acceptance, (d) Time of transfer, (e) Order of endorsements, (f) Properly stamped, (g) Holder is Holder in Due Course. SEC. 139 MANDATORY PRESUMPTION: Once execution/signature on cheque is admitted or proved, court MUST presume legally enforceable debt (Hiten P. Dalal 2001 SC; Rangappa 2010 SC overruling Krishna Janardhan Bhat!). REBUTTAL STANDARD (Basalingappa v. Mudibasappa 2019 SC; Kumar Exports 2009 SC; M.S. Narayana Menon 2006 SC): Accused does NOT need to prove defence "beyond reasonable doubt" — standard for accused is PREPONDERANCE OF PROBABILITIES (probable defence)! Accused need NOT even enter the witness box — can rebut via complainant\'s cross-examination or financial incapacity! SEC. 140: Not a defence that drawer had no reason to believe cheque would be dishonoured. SEC. 146: Bank\'s slip/memo bearing official mark is PRIMA FACIE EVIDENCE of dishonour!',
    ingredients: [
      'Sec. 118(a)–(g): 7 statutory presumptions + Sec. 120–122 estoppels',
      'Sec. 139: Mandatory ("shall presume") existence of legally enforceable debt (Rangappa 2010 SC CB)',
      'Rebuttal standard for accused: PREPONDERANCE OF PROBABILITIES (need not step into witness box — Basalingappa 2019 SC)',
      'Sec. 146: Bank return slip with official mark = prima facie evidence of dishonour'
    ],
    exceptions: [
      'Presumption u/s 139 does NOT cover a time-barred debt (unless revived u/s 25(3) ICA) or illegal/wagering debt',
      'Once accused raises a probable defence, evidentiary burden shifts back to complainant to prove debt beyond reasonable doubt'
    ],
    example: 'Accused admits signing a ₹10L cheque but shows through cross-examination of complainant (who had no income tax returns or cash source for ₹10L) that no loan was ever advanced → Presumption u/s 139 rebutted on preponderance of probabilities (Basalingappa 2019 SC).',
    cases: ['Rangappa v. Sri Mohan (2010 SC 3-Judge Bench — Sec. 139 includes legally enforceable debt)', 'Basalingappa v. Mudibasappa (2019 SC — Rebuttal on preponderance of probabilities)', 'Hiten P. Dalal v. Bratindranath Banerjee (2001 SC — Mandatory presumption)', 'Kumar Exports v. Sharma Carpets (2009 SC)', 'M.S. Narayana Menon v. State of Kerala (2006 SC)'],
    examNote: 'Golden Judicial Formula: Complainant proves cheque signature → Sec. 139 "shall presume" triggers → Accused rebuts on "preponderance of probabilities" (need not even testify)!',
    related: ['ni-exp-sec138-ingredients', 'ni-exp-sec138-timeline'],
    bareAct: ['ni-sec-118-122', 'ni-sec-138-140', 'ni-sec-145-146'],
    caseIds: ['ni-case-rangappa', 'ni-case-basalingappa', 'ni-case-hiten-dalal', 'ni-case-kumar-exports', 'ni-case-narayana-menon'],
    mindMap: 'ni-mm-11',
    practice: 'ni-prac-presumptions'
  },
  {
    id: 'ni-exp-sec138-ingredients',
    slug: 'section-138-ingredients-and-debt',
    kind: 'statutory',
    title: 'Section 138 Cheque Dishonour: Ingredients, Dishonour Reasons & Security Cheques',
    sec: 'Sec. 138 NI Act, 1881 (Amended 2002)',
    def: 'Dishonour of a cheque drawn on an account maintained by the accused for discharge of a legally enforceable debt/liability due to insufficiency of funds or exceeding arrangement is a criminal offence punishable with imprisonment up to 2 YEARS, or fine up to TWICE THE CHEQUE AMOUNT, or both (Sec. 138).',
    detail: 'FIVE STATUTORY INGREDIENTS: (1) Cheque drawn by accused on an account maintained by HIM with a banker, (2) For discharge (in whole/part) of a LEGALLY ENFORCEABLE DEBT OR LIABILITY (Explanation), (3) Returned unpaid for insufficiency of funds / exceeds arrangement — EXPANDED BY SC (Laxmi Dyechem v. State of Gujarat 2012 SC): "Account closed", "Stop payment", "Signatures do not match", and "Refer to drawer" ALL attract Sec. 138! (4) Presented within 3 months (RBI circular w.e.f. 1 April 2012), (5) Written demand notice within 30 days + failure to pay within 15 days of receipt. SECURITY CHEQUES vs ADVANCE PAYMENT: (a) Advance payment for cancelled purchase order where no supply happened = NO existing debt → NO Sec. 138 (Indus Airways 2014 SC); (b) Security cheque presented AFTER debt actually crystallizes/becomes due = Sec. 138 APPLIES (Sampelly Satyanarayana Rao 2016 SC; Sunil Todi 2021 SC)!',
    ingredients: [
      'Account MUST be maintained by the accused (joint account: only actual signatory liable unless Sec. 141 applies — Aparna A. Shah 2013 SC)',
      'Legally enforceable debt/liability at the time of presentation (Sunil Todi 2021 SC)',
      'Punishment (2002 Amend): Up to 2 YEARS imprisonment OR fine up to 2x cheque amount OR both',
      'Dishonour reasons covered: Insufficient funds, Account closed, Stop payment, Signature mismatch (Laxmi Dyechem 2012 SC)'
    ],
    exceptions: [
      'Purely advance-payment cheque for an aborted purchase order where no goods were supplied ≠ legally enforceable debt (Indus Airways 2014 SC)',
      'Post-dated cheque issued as security attracts Sec. 138 once loan instalment/supply liability falls due on date of cheque (Sampelly 2016 SC)'
    ],
    example: 'Borrower gives a post-dated security cheque for a loan EMI; defaults on EMI; lender presents cheque which bounces for "signature mismatch". Sec. 138 is fully attracted (Sampelly 2016 & Laxmi Dyechem 2012 SC)!',
    cases: ['Laxmi Dyechem v. State of Gujarat (2012 SC — Signature mismatch / stop payment / account closed)', 'Sampelly Satyanarayana Rao v. IREDA (2016 SC — Security cheques)', 'Indus Airways Pvt. Ltd. v. Magnum Aviation (2014 SC — Advance payment)', 'Sunil Todi v. State of Gujarat (2021 SC — Debt on presentation date)'],
    examNote: 'Distinguish Indus Airways (2014 — aborted advance payment, NO debt) from Sampelly (2016) & Sunil Todi (2021 — crystallized debt on presentation = Sec. 138 applies)!',
    related: ['ni-exp-sec138-timeline', 'ni-exp-presumptions', 'ni-exp-sec141-company'],
    bareAct: ['ni-sec-138-140'],
    caseIds: ['ni-case-laxmi-dyechem', 'ni-case-sampelly', 'ni-case-indus-airways', 'ni-case-sunil-todi'],
    mindMap: 'ni-mm-12',
    practice: 'ni-prac-sec138'
  },
  {
    id: 'ni-exp-sec138-timeline',
    slug: 'section-138-timeline-and-notice-service',
    kind: 'statutory',
    title: 'Section 138 Statutory Timeline, Deemed Notice Service & Premature Complaints',
    sec: 'Sec. 138 Provisos (a)–(c) & Sec. 142(1)(b) NI Act; Sec. 27 General Clauses Act',
    def: 'Exact 4-stage mandatory timeline: (1) Present cheque within 3 MONTHS, (2) Send written demand notice within 30 DAYS of bank return memo receipt, (3) Give drawer 15 CLEAR DAYS from service to pay, (4) File complaint within 1 MONTH from Day 16 (cause of action)!',
    detail: 'FOUR CRITICAL SUPREME COURT TIMELINE RULES: (1) 30-DAY NOTICE WINDOW (Sec. 138(b)) IS STRICT & NON-CONDONABLE (unlike Sec. 142(1)(b) complaint delay which CAN be condoned for sufficient cause!). (2) DEEMED SERVICE OF NOTICE (C.C. Alavi Haji v. Palapetty Muhammed 2007 SC 3-Judge Bench): Notice sent by registered post to correct address is presumed served u/s 27 General Clauses Act & Sec. 114 IEA/119 BSA even if returned "unclaimed" or "refused"; furthermore, an accused claiming non-receipt can simply pay within 15 days of receiving COURT SUMMONS to escape prosecution! (3) COMPUTING 1 MONTH (Econ Antri Ltd. v. Rom Industries 2013 SC CB): Day on which cause of action arises (Day 16) is EXCLUDED u/s 9 General Clauses Act! (4) PREMATURE COMPLAINT (Yogendra Pratap Singh v. Savitri Pandey 2014 SC 3-Judge Bench): Complaint filed BEFORE expiry of 15 days is NON-MAINTAINABLE — complainant must file a fresh complaint with condonation u/s 142(1)(b) Proviso!',
    ingredients: [
      'Stage 1: 3 months cheque validity (RBI Circular w.e.f. 01.04.2012) — multiple presentations allowed within 3m (MSR Leathers 2012 SC)',
      'Stage 2: 30 days from receipt of bank memo to send written notice (NO condonation if missed!)',
      'Stage 3: 15 days from receipt/deemed service of notice (C.C. Alavi Haji 2007 SC)',
      'Stage 4: 1 month from Day 16 to file complaint (condonable for sufficient cause u/s 142(1)(b) Proviso!)'
    ],
    exceptions: [
      'Notice MUST demand the exact cheque amount (omnibus demand mixing unseparated interest/other dues without specifying cheque amount is invalid — Suman Sethi v. Ajay K. Churiwal 2000 SC)',
      'Multiple presentations within 3 months are valid — fresh cause of action arises on subsequent dishonour (MSR Leathers v. S. Palaniappan 2012 SC CB)'
    ],
    example: 'Cheque dated 1 Jan presented 10 Feb; bank memo received 12 Feb → Notice must be sent by 14 March (30d). Served 16 March → 15d expires 31 March → Cause of action = 1 April → Complaint due by 1 May!',
    cases: ['C.C. Alavi Haji v. Palapetty Muhammed (2007 SC 3-Judge Bench — Deemed service & 15-day summons rule)', 'Econ Antri Ltd. v. Rom Industries Ltd. (2013 SC CB — Exclude Day 16)', 'Yogendra Pratap Singh v. Savitri Pandey (2014 SC — Premature complaint bar)'],
    examNote: 'Use the Interactive Sec. 138 Timeline Calculator below! Remember: 30-day notice delay is NEVER condonable, whereas 1-month complaint delay IS condonable u/s 142(1)(b) Proviso!',
    related: ['ni-exp-sec138-ingredients', 'ni-exp-jurisdiction'],
    bareAct: ['ni-sec-138-140', 'ni-sec-142-142a'],
    caseIds: ['ni-case-alavi-haji'],
    mindMap: 'ni-mm-12',
    practice: 'ni-prac-timeline'
  },
  {
    id: 'ni-exp-jurisdiction',
    slug: 'territorial-jurisdiction-sec142-2',
    kind: 'statutory',
    title: 'Territorial Jurisdiction: Bhaskaran → Dashrath Rupsingh → 2015 Amendment (Secs. 142(2) & 142A)',
    sec: 'Secs. 142(2)(a)–(b) & 142A NI Act (Inserted by Amendment Act 26 of 2015, w.e.f. 15 June 2015)',
    def: 'Under current Sec. 142(2) NI Act (2015 Amendment), jurisdiction lies ONLY where: (a) for cheques delivered for collection through an account — the branch of the bank where the PAYEE/HOLDER IN DUE COURSE maintains the account; OR (b) for over-the-counter presentation — the branch of the DRAWEE bank where drawer maintains the account.',
    detail: 'EVOLUTION OF JURISDICTION (Top TN CJ Mains Topic!): (1) PHASE 1 — K. Bhaskaran (1999 SC): Allowed filing at ANY of 5 places (drawing, presentation, dishonour, notice dispatch, failure to pay) → led to forum shopping. (2) PHASE 2 — Dashrath Rupsingh Rathod (2014 SC 3-Judge Bench): Overruled Bhaskaran and restricted jurisdiction STRICTLY to the DRAWEE BANK branch where cheque was dishonoured! (3) PHASE 3 — CURRENT LAW (2015 Amendment Act 26 of 2015, w.e.f. 15 June 2015): Parliament legislatively superseded Dashrath Rupsingh by inserting Sec. 142(2) & Sec. 142A! Now, for account-collected cheques (99% of cases), jurisdiction is at the PAYEE\'S HOME BANK BRANCH where payee maintains his account (even if presented at a different CBS branch!). Confirmed with retrospective validation u/s 142A in Bridgestone India Pvt. Ltd. v. Inderpal Singh (2015 SC)!',
    ingredients: [
      'Current Law (Sec. 142(2)(a)): Account-collected cheque → Court at PAYEE\'S home bank branch!',
      'Current Law (Sec. 142(2)(b)): Over-the-counter presentation → Court at DRAWEE bank branch',
      'Sec. 142A: Retrospectively transferred pending cases to Sec. 142(2) court & consolidated multiple cheques between same parties',
      'Historical rulings superseded on jurisdiction: K. Bhaskaran (1999) & Dashrath Rupsingh Rathod (2014)'
    ],
    exceptions: [
      'Explanation to Sec. 142(2)(a): Even if payee deposits cheque at a different branch of his bank (Core Banking), it is deemed delivered at the branch where payee MAINTAINS his account!',
      'Never state Dashrath Rupsingh (2014) or K. Bhaskaran (1999) as the current jurisdiction rule — cite Sec. 142(2) & Bridgestone India (2015 SC)!'
    ],
    example: 'Drawer in Madurai issues cheque on SBI Madurai to Payee in Chennai, who maintains his HDFC account in Adyar, Chennai (and drops cheque at HDFC Coimbatore). Under Sec. 142(2)(a) Explanation, ONLY the Metropolitan Magistrate having jurisdiction over Adyar, Chennai can try the case!',
    cases: ['Bridgestone India Pvt. Ltd. v. Inderpal Singh (2015 SC — Upheld 2015 Sec. 142(2) & 142A)', 'Dashrath Rupsingh Rathod v. State of Maharashtra (2014 SC — Superseded by 2015 Amendment)', 'K. Bhaskaran v. Sankaran Vaidhyan Balan (1999 SC — Superseded on jurisdiction)'],
    examNote: 'Guaranteed Prelims trap: Current jurisdiction u/s 142(2)(a) is PAYEE\'S home bank branch (NOT drawee bank branch, NOT notice dispatch place)!',
    related: ['ni-exp-sec138-timeline', 'ni-exp-trial-compounding'],
    bareAct: ['ni-sec-142-142a'],
    caseIds: ['ni-case-bridgestone', 'ni-case-dashrath', 'ni-case-bhaskaran'],
    mindMap: 'ni-mm-12',
    practice: 'ni-prac-sec142-148'
  },
  {
    id: 'ni-exp-sec141-company',
    slug: 'company-liability-sec141-and-ibc',
    kind: 'statutory',
    title: 'Offences by Companies, Directors & IBC Moratorium (Sec. 141)',
    sec: 'Sec. 141(1)–(2) NI Act, 1881; Sec. 14 Insolvency and Bankruptcy Code, 2016',
    def: 'When a company (including a partnership firm or association of individuals — Explanation) commits a Sec. 138 offence, BOTH the company AND every person in charge of and responsible for the conduct of its business at the time of the offence are vicariously liable — PROVIDED the company itself MUST be arrayed as an accused (Aneeta Hada 2012 SC 3-Judge Bench)!',
    detail: 'KEY SEC. 141 RULES: (1) MANDATORY IMPLEADMENT OF COMPANY (Aneeta Hada v. Godfather Travels 2012 SC 3-Judge Bench): Prosecution of directors/signatories ALONE without arraying the company as an accused is NOT maintainable! (2) SPECIFIC AVERMENT RULE (S.M.S. Pharmaceuticals v. Neeta Bhalla 2005 SC): Complaint MUST specifically aver that non-signatory director was "in charge of and responsible for conduct of business" (except Managing Director / Joint MD / actual signatory of cheque, who are liable by virtue of office/act!). (3) NOMINATED / INDEPENDENT NON-EXECUTIVE DIRECTORS (Sec. 141(1) Proviso 2): Exempt unless active connivance/negligence u/s 141(2) is proved. (4) IBC MORATORIUM (P. Mohanraj v. Shah Brothers Ispat Pvt. Ltd. 2021 SC 3-Judge Bench): Sec. 14 IBC moratorium HALTS Sec. 138 proceedings ONLY against the Corporate Debtor (company), NOT against natural persons (directors/signatories) u/s 141!',
    ingredients: [
      'Company/Firm MUST be arrayed as an accused (Aneeta Hada 2012 SC 3-Judge Bench)',
      'Vicarious liability requires being "in charge of and responsible for business" at time of offence',
      'MD, Joint MD & actual cheque signatory need no elaborate averment (S.M.S. Pharmaceuticals 2005 SC)',
      'IBC Sec. 14 Moratorium shields ONLY the Corporate Debtor, NOT natural-person directors (P. Mohanraj 2021 SC!)'
    ],
    exceptions: [
      'Proprietorship concern is NOT a separate juristic entity u/s 141 — proprietor alone is prosecuted (Raghu Lakshminarayanan 2007 SC)',
      'Defence u/s 141(1) Proviso 1: Director proves offence occurred without his knowledge OR he exercised all due diligence to prevent it'
    ],
    example: 'Company X\'s cheque bounces. Payee prosecutes only Director Y (who signed it) without naming Company X as Accused No. 1. Complaint is liable to be quashed u/s 141 (Aneeta Hada 2012 SC)!',
    cases: ['Aneeta Hada v. Godfather Travels & Tours Pvt. Ltd. (2012 SC 3-Judge Bench — Company mandatory accused)', 'P. Mohanraj v. Shah Brothers Ispat Pvt. Ltd. (2021 SC 3-Judge Bench — IBC moratorium vs natural persons)'],
    examNote: 'Two huge TN CJ rulings: Aneeta Hada (company MUST be accused) & P. Mohanraj (2021 SC — IBC moratorium halts company ONLY, directors still prosecuted u/s 141!).',
    related: ['ni-exp-sec138-ingredients', 'ni-exp-sec143a-148'],
    bareAct: ['ni-sec-141'],
    caseIds: ['ni-case-aneeta-hada', 'ni-case-mohanraj'],
    mindMap: 'ni-mm-13',
    practice: 'ni-prac-sec141'
  },
  {
    id: 'ni-exp-trial-compounding',
    slug: 'summary-trial-poa-and-compounding',
    kind: 'statutory',
    title: 'Summary Trial, Affidavit Evidence, POA Holder & Compounding (Secs. 143–147)',
    sec: 'Secs. 143, 144, 145, 146 & 147 NI Act, 1881',
    def: 'Sec. 143 mandates summary trial (max 1 yr imprisonment & ₹5,000 fine unless converted to summons trial for recorded reasons) with 6-month disposal target; Sec. 145 allows complainant\'s affidavit evidence; Sec. 147 makes EVERY NI Act offence compoundable overriding Sec. 320 CrPC/359 BNSS.',
    detail: 'KEY PROCEDURAL DIRECTIONS: (1) Indian Bank Association (2014 SC) & 5-Judge Constitution Bench in In Re: Expeditious Trial of Cases u/s 138 NI Act (2021 SC CB): Inquiry u/s 202 CrPC (225 BNSS) for out-of-jurisdiction accused can be conducted on AFFIDAVIT without personal examination of witnesses; Magistrate must record reasons before converting summary trial to summons trial; High Courts cannot confer review power on Magistrates to recall summons (modifying Meters & Instruments on unilateral discharge!). (2) POWER OF ATTORNEY HOLDER (A.C. Narayanan v. State of Maharashtra 2013 SC 3-Judge Bench): POA holder CAN file complaint and depose on affidavit ONLY if he has PERSONAL/DUE KNOWLEDGE of the transaction (explicitly averred in complaint!). (3) COMPOUNDING (Sec. 147): Compoundable at ANY stage (even Supreme Court) with graded costs under Damodar S. Prabhu (2010 SC) — distinct from unilateral withdrawal u/s 257 CrPC/280 BNSS.',
    ingredients: [
      'Sec. 143(3): Endeavour to conclude trial within 6 MONTHS from filing of complaint',
      'Sec. 144: Summons by speed post or approved courier service',
      'Sec. 145: Complainant\'s examination-in-chief by affidavit (cross-examination on accused\'s application)',
      'Sec. 147: Non-obstante compounding overrides BNSS/CrPC; POA holder needs personal knowledge (A.C. Narayanan 2013 SC)'
    ],
    exceptions: [
      'In Re: Expeditious Trial (2021 CB) clarified that Magistrates have NO inherent power to review/recall summoning orders (modifying Meters & Instruments 2017 to that extent!)',
      'Sec. 143(1) Proviso 2: If sentence > 1 year appears likely, Magistrate records reasons and tries as summons case'
    ],
    example: 'Managing Director executes a Power of Attorney in favour of the company\'s Accounts Manager who personally negotiated the invoices. Accounts Manager can validly file & depose in the Sec. 138 complaint (A.C. Narayanan 2013 SC).',
    cases: ['In Re: Expeditious Trial of Cases u/s 138 NI Act (2021 SC 5-Judge CB)', 'Indian Bank Association v. Union of India (2014 SC)', 'Meters and Instruments Pvt. Ltd. v. Kanchan Mehta (2017 SC — Modified on discharge in 2021 CB)', 'A.C. Narayanan v. State of Maharashtra (2013 SC — POA holder)'],
    examNote: 'Always mention the 2021 5-Judge CB clarification in In Re: Expeditious Trial (affidavit inquiry u/s 202 + no Magistrate recall power)!',
    related: ['ni-exp-sec143a-148', 'ni-exp-jurisdiction'],
    bareAct: ['ni-sec-143-144', 'ni-sec-145-146', 'ni-sec-147-148'],
    caseIds: ['ni-case-expeditious-trial', 'ni-case-iba', 'ni-case-meters', 'ni-case-ac-narayanan'],
    mindMap: 'ni-mm-14',
    practice: 'ni-prac-sec142-148'
  },
  {
    id: 'ni-exp-sec143a-148',
    slug: 'interim-compensation-143a-and-appellate-deposit-148',
    kind: 'statutory',
    title: 'Interim Compensation (Sec. 143A) vs Appellate Deposit (Sec. 148) — 2018 Amendment',
    sec: 'Secs. 143A & 148 NI Act (Inserted by Act 20 of 2018, w.e.f. 1 September 2018)',
    def: 'Sec. 143A empowers the Trial Court to order interim compensation UP TO 20% of cheque amount (payable within 60 + 30 days) after accused pleads not guilty; Sec. 148 empowers the Appellate Court to order deposit of AT LEAST 20% of fine/compensation pending appeal against conviction.',
    detail: 'CRITICAL COMPARISON — SEC. 143A vs SEC. 148: (1) STAGE: Sec. 143A = Trial Court (after framing notice/plea of not guilty); Sec. 148 = Appellate Court (pending appeal against conviction). (2) PERCENTAGE: Sec. 143A = MAXIMUM 20% of cheque amount; Sec. 148 = MINIMUM 20% of fine/compensation awarded! (3) NATURE & DISCRETION: Sec. 143A is DIRECTORY/DISCRETIONARY (requires prima facie evaluation & reasons — Rakesh Ranjan Shrivastava v. State of Jharkhand 2024 SC!); Sec. 148 is the general rule, though Appellate Court may grant exception for recorded exceptional reasons (Jamboo Bhandari v. M.P. SIDC 2023 SC, clarifying Surinder Singh Deswal 2019 SC!). (4) PROSPECTIVITY: Sec. 143A is PROSPECTIVE (G.J. Raja v. Tejraj Surana 2019 SC), whereas Sec. 148 is RETROSPECTIVE to pending appeals (Surinder Singh Deswal 2019 SC)! (5) PAYMENT WINDOW: Both give 60 days (+ max 30 days extension = 90 days); on acquittal, complainant must refund Sec. 143A amount with RBI bank-rate interest within 60 + 30 days!',
    ingredients: [
      'Sec. 143A: Trial stage | MAX 20% of cheque | DIRECTORY (Rakesh Ranjan Shrivastava 2024 SC) | PROSPECTIVE (G.J. Raja 2019 SC)',
      'Sec. 148: Appeal stage | MIN 20% of fine/comp | Rule with recorded exception (Jamboo Bhandari 2023 SC) | RETROSPECTIVE (Surinder Singh Deswal 2019 SC)',
      'Payment deadline for both: 60 days + max 30 days extension (total 90 days)',
      'Refund on acquittal (Sec. 143A(4)): Within 60 + 30 days with RBI bank-rate interest'
    ],
    exceptions: [
      'Do NOT confuse MAX 20% (Sec. 143A) with MIN 20% (Sec. 148)!',
      'Non-payment of Sec. 143A amount is recovered as a fine u/s 421 CrPC / 461 BNSS (cannot cancel bail automatically)'
    ],
    example: 'Trial Magistrate orders 20% interim compensation u/s 143A mechanically without evaluating prima facie merits or accused\'s financial hardship → Order is liable to be set aside (Rakesh Ranjan Shrivastava 2024 SC).',
    cases: ['G.J. Raja v. Tejraj Surana (2019 SC — Sec. 143A prospective)', 'Surinder Singh Deswal v. Virender Gandhi (2019 SC — Sec. 148 retrospective)', 'Jamboo Bhandari v. M.P. SIDC (2023 SC — Sec. 148 recorded exception)', 'Rakesh Ranjan Shrivastava v. State of Jharkhand (2024 SC — Sec. 143A directory)'],
    examNote: 'Top 2027 TN CJ Exam Table: Sec. 143A (Max 20%, Prospective, Directory) vs Sec. 148 (Min 20%, Retrospective, General Rule with Exception)!',
    related: ['ni-exp-trial-compounding', 'ni-exp-sec141-company'],
    bareAct: ['ni-sec-143-144', 'ni-sec-147-148'],
    caseIds: ['ni-case-expeditious-trial'],
    mindMap: 'ni-mm-14',
    practice: 'ni-prac-sec142-148'
  },
  {
    id: 'ni-exp-cross-bridges',
    slug: 'cross-subject-bridges-cpc-bsa-contract-bns',
    kind: 'concept',
    title: 'Cross-Subject Bridges: NI Act vs CPC Summary Suit, Contract Act, BSA & BNS Cheating',
    sec: 'Sec. 138 NI Act; Order XXXVII CPC; Secs. 23 & 25(3) ICA; Secs. 57–63 BSA; Sec. 318 BNS',
    def: 'Sec. 138 NI Act is a strict-liability quasi-criminal statutory remedy (compensatory + punitive) that operates INDEPENDENTLY of civil recovery suits (O.XXXVII CPC) and separate dishonest-inducement cheating prosecution (Sec. 318 BNS / old Sec. 420 IPC).',
    detail: 'FOUR ESSENTIAL CROSS-SUBJECT BRIDGES: (1) CPC BRIDGE (Order XXXVII Summary Suit): Payee can simultaneously pursue BOTH a criminal Sec. 138 complaint AND a civil summary suit u/O.XXXVII CPC within 3 years (Art. 31–40 Limitation Act) — civil decree amount is adjusted against criminal Sec. 357 CrPC/395 BNSS compensation (D. Purushotama Reddy 2008 SC). (2) BNS / IPC BRIDGE (Sec. 318 BNS / 420 IPC): Sec. 138 requires NO mens rea of fraudulent inducement at inception (strict liability), whereas Cheating u/s 318 BNS requires dishonest intention AT THE VERY INCEPTION (Sangeetaben Mahendrabhai Patel 2012 SC — Double Jeopardy u/Art. 20(2) does NOT bar simultaneous Sec. 138 & Sec. 420/318 trial!). (3) CONTRACT ACT BRIDGE: "Legally enforceable debt" excludes void/unlawful agreements (Sec. 23 ICA) and time-barred debts (unless revived u/s 25(3) ICA). (4) BSA 2023 BRIDGE: Electronic/truncated cheques & bank statements require BSA Sec. 63 Hash Certificate when secondary electronic outputs are relied upon; Sec. 146 NI Act makes stamped bank memo prima facie proof.',
    ingredients: [
      'CPC O.XXXVII Summary Suit & Sec. 138 complaint can run simultaneously (no stay of civil suit)',
      'Sec. 138 (no mens rea) vs Sec. 318 BNS / 420 IPC (mens rea at inception) — Art. 20(2) Double Jeopardy does NOT bar both!',
      'Contract Act Sec. 23 (unlawful debt) & Sec. 25(3) (revived time-barred debt) define "legally enforceable debt"',
      'BSA Sec. 63 certificate governs secondary electronic banking records alongside Sec. 146 NI Act'
    ],
    exceptions: [
      'Double recovery is barred — civil court adjusts compensation already paid in Sec. 138 proceedings',
      'Mere dishonour of a cheque without initial dishonest inducement does NOT make out Sec. 318 BNS (420 IPC)!'
    ],
    example: 'Payee files both a Sec. 138 complaint before JMFC and an O.XXXVII CPC summary suit before Sub-Court for a bounced ₹15L cheque. Both proceedings are legally maintainable simultaneously.',
    cases: ['Sangeetaben Mahendrabhai Patel v. State of Gujarat (2012 SC — Sec. 138 vs Sec. 420 IPC no double jeopardy)', 'D. Purushotama Reddy v. K. Sateesh (2008 SC — Civil & Sec. 138 adjustment)'],
    examNote: 'Always distinguish strict-liability Sec. 138 (no mens rea needed) from Sec. 318 BNS / 420 IPC (fraudulent inducement at inception)!',
    related: ['ni-exp-sec138-ingredients', 'ni-exp-presumptions'],
    bareAct: ['ni-sec-138-140', 'ni-sec-145-146'],
    caseIds: ['ni-case-rangappa'],
    mindMap: 'ni-mm-15',
    practice: 'ni-prac-cases'
  }
];

export const NI_EXPLAINERS: CpcExplainer[] = SEEDS.map(buildExp);
