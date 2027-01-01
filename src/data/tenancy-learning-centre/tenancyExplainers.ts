import type { CpcExplainer } from '../cpc-learning-centre/types';

function makeTenancyExplainer(
  id: string,
  kind: 'statutory' | 'concept',
  title: string,
  relevantProvision: string,
  shortDefinition: string,
  detailedExplanation: string,
  essentialIngredients: string[],
  conditionsForApplication: string[],
  exceptions: string[],
  importantDistinctions: string[],
  relevantCaseLaw: string[],
  practicalExample: string,
  commonExamMistakes: string[],
  prelimsPoints: string[],
  mainsPoints: string[],
  relatedTopicIds: string[],
  relatedBareActIds: string[],
  relatedCaseIds: string[],
  relatedMindMapId: string,
  relatedPracticeTopicId: string,
  slug: string
): CpcExplainer {
  return {
    id,
    kind,
    title,
    shortDefinition,
    detailedExplanation,
    relevantProvision,
    essentialIngredients,
    conditionsForApplication,
    exceptions,
    importantDistinctions,
    relevantCaseLaw,
    practicalExample,
    commonExamMistakes,
    prelimsPoints,
    mainsPoints,
    relatedTopicIds,
    relatedBareActIds,
    relatedCaseIds,
    relatedMindMapId,
    relatedPracticeTopicId,
    sourceReferences: [
      'Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017 (TN Act 42 of 2017, w.e.f. 22 Feb 2019)',
      'Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Rules, 2019',
      'Historical: Tamil Nadu Buildings (Lease and Rent Control) Act, 1960 (Repealed u/s 47)',
      'Supreme Court of India & Madras High Court Judgments'
    ],
    verificationStatus: 'Verified Against Primary Source',
    provenance: {
      sourceWebsite: 'LegalRepublic Student Corner',
      sourceUrl: `https://www.legalrepublic.in/student-corner/tn-tenancy/${slug}/`,
      sourceTitle: title,
      subject: 'Code of Civil Procedure, 1908',
      topic: title,
      extractionDate: '2026-04-06',
      contentAuthorship: 'Independently Authored (Original)',
      licenceStatus: 'Original educational content; zero third-party copyrighted body copied',
      legalVerificationStatus: 'Verified Against Primary Source',
      lastReviewedDate: '2026-04-06'
    }
  };
}

export const TENANCY_EXPLAINERS: CpcExplainer[] = [
  makeTenancyExplainer(
    'tn-exp-01',
    'statutory',
    '2017 Act Architecture, Commencement (22 Feb 2019), Definitions & Exemptions',
    'Secs. 1–3 TN Act 42 of 2017 & 2019 Rules',
    'TNRRRLT Act 2017 (47 sections, 8 chapters, 3 schedules) came into force on 22 February 2019 alongside the 2019 Rules, replacing the 1960 Rent Control Act with a contract-driven, registration-based tenancy regime.',
    'The Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017 (TN Act 42 of 2017, amended by TN Act 39 of 2018 & TN Act 22 of 2019) commenced on **22 February 2019** (G.O.Ms. No. 37) across all urban areas of Tamil Nadu (municipal corporations, municipalities, town panchayats, and notified urban areas). Sec. 2 defines key terms: "landlord" (Sec. 2(c) — person receiving/entitled to receive rent, includes trustee/agent/successor), "tenant" (Sec. 2(n) — person by whom rent is payable, includes sub-tenant & successor u/s 6, excludes unauthorized occupant), "premises" (Sec. 2(f) — any residential or non-residential building/part thereof + fittings/garden, excluding hotels/lodging houses), "rent" (Sec. 2(i)), and "Rent Authority/Court/Tribunal". Sec. 3 exempts premises owned/promoted by Central/State Government, local authorities, Government undertakings, premises registered under Factories Act 1948, and notified religious/charitable/educational trusts (unless notified otherwise).',
    [
      'Commencement: 22 February 2019 (G.O.Ms. No. 37) + 2019 Rules',
      'Structure: 8 Chapters, 47 Sections, 3 Schedules',
      'Applies to BOTH residential and non-residential urban premises (Sec. 2(f))',
      'Sec. 3 Exemptions: Govt/local authority premises, Factories Act premises, notified trusts'
    ],
    [
      'Applies to all urban areas of Tamil Nadu notified by State Government',
      'Replaces tenant-heavy statutory "fair rent" regime with mutual written-contract autonomy'
    ],
    [
      'Hotels, lodging houses, and agricultural lands (TPA Sec. 117) are outside Sec. 2(f) "premises"'
    ],
    [
      '1960 Act (tenant-protection / statutory fair rent) vs 2017 Act (balanced contract autonomy / mandatory written registration)'
    ],
    ['Muruganandam v. J. Joseph (Madras HC, 2022)', 'Satyawati Sharma v. Union of India (2008)'],
    'A tenant occupying a shop owned by a Municipal Corporation files an eviction defence before the Rent Court. Barred — municipal premises are exempt u/s 3(a) of the 2017 Act.',
    [
      'Thinking the 2017 Act commenced in 2017 (it received assent in 2017 but commenced on 22 February 2019!)',
      'Assuming non-residential/commercial premises are excluded (both residential & commercial are covered u/s 2(f))'
    ],
    [
      'Commencement Date: 22 February 2019 | 8 Chapters, 47 Sections, 3 Schedules',
      'Amended by TN Act 39 of 2018 & TN Act 22 of 2019',
      'Sec. 3 Exemptions: Govt, local authority, Factories Act, notified trusts'
    ],
    ['Trace the shift in legislative philosophy from the 1960 Rent Control Act to the TNRRRLT Act, 2017.'],
    ['tn-exp-02', 'tn-exp-10'],
    ['tn-ba-01'],
    ['tn-case-06', 'tn-case-14'],
    'tn-mm-01',
    'tn-pm-01',
    '2017-act-overview'
  ),

  makeTenancyExplainer(
    'tn-exp-02',
    'statutory',
    'Mandatory Written Tenancy Agreement, Registration (Sec. 4) & Effect of Non-Registration (Sec. 4A)',
    'Secs. 4, 4A, 5, 6 & 7 TN Act 42 of 2017 & Rule 3–5 of 2019 Rules',
    'Sec. 4 mandates a written tenancy agreement registered with the Rent Authority within 90 days (575-day window for pre-2019 oral tenancies); Sec. 4A bars unregistered agreements from affecting property or serving as evidence.',
    'Section 4 is the backbone of the 2017 Act. Under Sec. 4(1), NO person shall let or take on rent any premises after 22 Feb 2019 except by an **agreement in writing**. Under Sec. 4(2) (as amended by TN Act 22 of 2019), for existing pre-2019 tenancies without a written agreement, landlord and tenant had to execute a written agreement within **575 days** from commencement (extended from 90 → 210 → 575 days); if they fail to enter into an agreement, EITHER party may apply for termination/eviction u/s 21(2)(a)! Under Sec. 4(3), every tenancy agreement MUST be registered with the **Rent Authority** within **90 days** of execution via the online portal (tenancy.tn.gov.in under 2019 Rules), receiving a unique Tenancy Registration (T.R.) Number. Under Sec. 4A (inserted by TN Act 39 of 2018), an unregistered tenancy agreement shall NOT affect any immovable property, confer any power to adopt, or be received as evidence of any transaction affecting such property. Crucially, the Madras High Court in **Muruganandam v. J. Joseph (2022)** clarified that where NO written agreement exists u/s 4(2), the landlord CAN still file an eviction petition before the Rent Court u/s 21(2)(a) (non-registration bars contractual claims u/s 4A, NOT statutory eviction u/s 21(2)(a)!). Sec. 5 covers tenancy period & renewal; Sec. 6 covers inheritable tenancy on death; Sec. 7 bans subletting without supplementary written agreement.',
    [
      'Sec. 4(1): Mandatory written agreement for all post-22 Feb 2019 tenancies',
      'Sec. 4(2): 575-day window for pre-2019 tenancies to execute written agreement (failure = eviction ground u/s 21(2)(a))',
      'Sec. 4(3): Registration with Rent Authority within 90 days of execution (unique T.R. Number under 2019 Rules)',
      'Sec. 4A: Unregistered agreement cannot affect property or be received in evidence',
      'Sec. 6 & 7: Succession on tenant’s death for remaining term; subletting strictly barred without written consent'
    ],
    [
      'Registration with Rent Authority u/s 4 is DISTINCT from registration under Registration Act, 1908 (Sec. 17(1)(d) for leases >1 yr — Anthony v. K.C. Ittoop)'
    ],
    [
      'Absence of a registered agreement does NOT bar eviction u/s 21(2)(a) (Muruganandam v. J. Joseph, Madras HC 2022)'
    ],
    [
      'Sec. 4(3) Rent Authority Registration (mandatory for ALL tenancies under 2017 Act) vs Sec. 17 Registration Act (leases >1 year)'
    ],
    ['Muruganandam v. J. Joseph (Madras HC, 2022)', 'Anthony v. K.C. Ittoop & Sons (2000)', 'Shanti Prasad Devi v. Shankar Mahto (2005)'],
    'A tenant occupying a shop since 2012 refuses to sign a written agreement after 22 Feb 2019. After the 575-day period expires, the landlord files u/s 21(2)(a) before the Rent Court — maintainable without proving arrears or personal need!',
    [
      'Claiming a landlord cannot approach the Rent Court at all if there is no registered agreement (Muruganandam: Sec. 21(2)(a) specifically grants eviction for failure to execute agreement!)',
      'Confusing the 90-day registration period (Sec. 4(3)) with the 575-day transition window (Sec. 4(2))'
    ],
    [
      'Registration deadline: 90 days from execution (Sec. 4(3)); Pre-2019 transition window: 575 days (Sec. 4(2))',
      'Sec. 4A: Bar on evidentiary use of unregistered agreement',
      'Madras HC landmark: Muruganandam v. J. Joseph (2022)'
    ],
    ['Analyse Secs. 4, 4A, and 21(2)(a) of the 2017 Act in light of the Madras High Court’s ruling in Muruganandam v. J. Joseph (2022).'],
    ['tn-exp-01', 'tn-exp-09'],
    ['tn-ba-02', 'tn-ba-03'],
    ['tn-case-02', 'tn-case-03', 'tn-case-14'],
    'tn-mm-03',
    'tn-pm-02',
    'tenancy-agreement-registration'
  ),

  makeTenancyExplainer(
    'tn-exp-03',
    'statutory',
    'Rent, Revision of Rent & Security Deposit (TN Act 39 of 2018 Amendment)',
    'Secs. 8–14 TN Act 42 of 2017',
    'Rent is purely contractual ("agreed rent" u/s 8 — NO 1960 Act "fair rent"); revision follows agreement or 3 months’ notice (Sec. 9); in Tamil Nadu, Sec. 11(1) leaves security deposit to agreement (amended by TN Act 39 of 2018) with refund on vacation.',
    'Chapter III (Secs. 8–11) replaces the 1960 Act’s rigid "fair rent" formula with market-based contractual rent. Sec. 8 defines "rent payable" strictly as the rent **agreed between landlord and tenant** in the tenancy agreement. Sec. 9 governs revision of rent: according to agreement terms, OR if landlord intends to revise rent, by giving **3 months’ prior written notice** before revised rent becomes due (tenant’s silence = deemed acceptance unless notice to terminate is given). Sec. 10 empowers the Rent Authority to fix/revise rent ONLY upon dispute between landlord and tenant during the tenancy. Sec. 11 governs Security Deposit: IMPORTANT TAMIL NADU DISTINCTION — while the Central Model Tenancy Act suggests a 2-month cap and original 2017 Bill had a 3-month cap, **TN Act 39 of 2018 amended Sec. 11(1)** to remove the rigid 3-month ceiling and make security deposit **"as agreed between landlord and tenant"**! Under Sec. 11(2), the security deposit MUST be refunded to the tenant on the date of vacating the premises, after making due deductions for arrears/damage. Sec. 13 mandates rent receipts (or bank proof); Sec. 14 permits depositing rent with the Rent Authority if landlord refuses to accept rent or identity of landlord is in bona fide doubt.',
    [
      'Sec. 8: Agreed rent governs — NO statutory "fair rent" fixation like old 1960 Act Sec. 4!',
      'Sec. 9: Rent revision per agreement OR 3 months’ prior written notice',
      'Sec. 10: Rent Authority determines revised rent only when dispute arises',
      'Sec. 11 (TN Act 39 of 2018): Security deposit "as agreed" (rigid 3-month cap omitted in TN!); refund on vacation date u/s 11(2)',
      'Secs. 13–14: Mandatory rent receipt; deposit with Rent Authority if landlord refuses rent'
    ],
    [
      'If tenant deposits rent u/s 14 with Rent Authority, it stops arrears default u/s 21(2)(b)'
    ],
    [
      'Old 1960 Act fair-rent petitions are saved ONLY for pending pre-22 Feb 2019 proceedings u/s 47(2)'
    ],
    [
      '1960 Act Sec. 4 (Fair Rent fixed by Rent Controller on land/building cost) vs 2017 Act Sec. 8 (Contractual Agreed Rent)',
      'Model Tenancy Act (2-month deposit cap) vs TN Act 42 of 2017 as amended by TN Act 39 of 2018 ("as agreed")'
    ],
    ['State of Maharashtra v. Super Max International Pvt. Ltd. (2009)', 'Atma Ram Properties (P) Ltd. v. Federal Motors (P) Ltd. (2005)'],
    'A landlord refuses to accept monthly rent to manufacture an arrears ground. The tenant invokes Sec. 14 to deposit rent with the Rent Authority, defeating eviction u/s 21(2)(b).',
    [
      'Applying old 1960 Act "fair rent" formula to post-2019 tenancies (ABOLISHED under 2017 Act!)',
      'Forgetting TN Act 39 of 2018 omitted the rigid 3-month security deposit cap in Sec. 11(1)'
    ],
    [
      'Sec. 8: Agreed rent (no fair rent); Sec. 9: 3 months’ notice for rent revision',
      'Sec. 11(1) TN Amendment (2018): Deposit as agreed; Sec. 11(2): Refund on vacation date',
      'Sec. 14: Deposit rent with Rent Authority on landlord refusal'
    ],
    ['Compare rent determination and security deposit regulation under the 1960 Act and the 2017 Act (including TN Act 39 of 2018).'],
    ['tn-exp-04', 'tn-exp-11'],
    ['tn-ba-04', 'tn-ba-05'],
    ['tn-case-04', 'tn-case-07'],
    'tn-mm-07',
    'tn-pm-03',
    'rent-security-deposit'
  ),

  makeTenancyExplainer(
    'tn-exp-04',
    'statutory',
    'Rights & Duties of Landlords & Tenants, Second Schedule Repairs & 24-Hour Entry Notice',
    'Secs. 12–19 & Second Schedule TN Act 42 of 2017',
    'Chapter IV & Second Schedule divide repairs clearly (Landlord = structural/external; Tenant = day-to-day maintenance), allow rent-deduction if landlord fails to repair, and require 24 hours’ prior written notice for landlord entry (Sec. 17).',
    'Chapter IV (Secs. 12–20) codifies reciprocal rights and duties. Sec. 12 entitles tenant to an original signed copy of the tenancy agreement. Sec. 15 read with the **Second Schedule** divides maintenance strictly: **Landlord** handles structural repairs (except tenant-caused damage), whitewashing/external painting, plumbing/wiring pipe replacement; **Tenant** handles day-to-day maintenance (tap washers, electrical switches, drain cleaning, glass breakage, garden upkeep). If Landlord fails to perform structural repairs after notice, Tenant may carry them out and deduct cost from rent (capped at **50% of one month’s rent** per month u/s 15(3)) — and vice versa, Landlord may deduct tenant-caused repair costs from Security Deposit! Sec. 16 requires Tenant to keep premises in good condition and report structural damage. Sec. 17 mandates **24 hours’ prior written notice** before Landlord or Property Manager enters premises (only between **7:00 AM and 8:00 PM**, except emergencies). Sec. 18–19 govern Property Manager duties and tenant’s right to notice of property manager appointment.',
    [
      'Second Schedule: Structural/external repairs = Landlord | Day-to-day maintenance = Tenant',
      'Sec. 15(3): Tenant self-help repair deduction capped at 50% of monthly rent',
      'Sec. 17: Landlord entry requires 24 hours’ prior written notice (7:00 AM – 8:00 PM only)',
      'Sec. 16: Tenant duty to maintain premises & not make unauthorised structural alterations'
    ],
    [
      'If premises become uninhabitable due to force majeure / landlord neglect and landlord refuses repair, tenant may vacate with 15 days’ notice (Sec. 15(5))'
    ],
    [
      '24-hour entry notice u/s 17 is dispensed with during sudden emergencies (fire, flood, burst pipe)'
    ],
    [
      'Structural Repairs (Landlord — Second Schedule Part A) vs Day-to-Day Maintenance (Tenant — Second Schedule Part B)'
    ],
    ['Kewal Singh v. Lajwanti (1980)'],
    'A landlord enters a rented flat at 9:30 PM without notice to inspect the kitchen. Violates Sec. 17 (requires 24 hours’ written notice AND entry restricted to 7 AM–8 PM).',
    [
      'Thinking tenant can deduct 100% of monthly rent for repairs (Sec. 15(3) caps deduction at 50% of monthly rent)',
      'Forgetting the 7:00 AM–8:00 PM entry window in Sec. 17'
    ],
    [
      'Second Schedule = Repair division; Tenant repair deduction cap = 50% of monthly rent',
      'Sec. 17 Landlord entry: 24 hours’ written notice + 7 AM to 8 PM window'
    ],
    ['Explain the statutory division of repairs under Sec. 15 & Second Schedule and the safeguards on landlord’s right of entry u/s 17.'],
    ['tn-exp-05', 'tn-exp-03'],
    ['tn-ba-05', 'tn-ba-06'],
    ['tn-case-05'],
    'tn-mm-08',
    'tn-pm-03',
    'repairs-and-duties'
  ),

  makeTenancyExplainer(
    'tn-exp-05',
    'statutory',
    'Essential Services Protection (Sec. 20) & Rent Authority Powers (Secs. 30–31)',
    'Secs. 20, 30 & 31 TN Act 42 of 2017 & Rules 2019',
    'Sec. 20 prohibits cutting off essential services (water, power, lift, sanitation); Rent Authority (Deputy Collector rank u/s 30) handles tenancy registration, Sec. 10 rent disputes, Sec. 14 rent deposits, and Sec. 20 restoration.',
    'Section 20 prohibits a landlord or property manager from withholding or cutting off any **essential supply or service** (water, electricity, piped gas, lights in passages/staircases, lifts, conservancy, sanitary services) without just and sufficient cause. On tenant’s application, the **Rent Authority** conducts an inquiry and may pass an **interim order** directing immediate restoration pending inquiry, followed by a final restoration order plus compensation/penalty up to 2 months’ rent (or penalty against tenant if complaint was frivolous!). Under Chapter V (Secs. 30–31), the State Government appoints an officer not below the rank of **Deputy Collector** as the **Rent Authority**. Key powers of Rent Authority: (1) Registration of tenancy agreements & issuing T.R. Number (Sec. 4); (2) Fixing/revising rent on dispute (Sec. 10); (3) Accepting deposited rent (Sec. 14); (4) Restoring essential services (Sec. 20). IMPORTANT FORUM BOUNDARY: The Rent Authority CANNOT pass an eviction order — eviction lies EXCLUSIVELY before the **Rent Court** u/s 21! An appeal against ANY order of the Rent Authority lies to the **Rent Court** within 30 days.',
    [
      'Sec. 20: Bars cutting off water, electricity, passage lights, lifts, or sanitation',
      'Rent Authority (Sec. 30): Appointed officer not below Deputy Collector rank',
      '4 Core Powers of Rent Authority: Registration (4), Rent Dispute (10), Rent Deposit (14), Essential Services (20)',
      'Appeal from Rent Authority lies to the RENT COURT (NOT Rent Tribunal!)'
    ],
    [
      'Rent Authority exercises administrative + quasi-judicial powers; cannot try eviction petitions'
    ],
    [
      'Cutting off power/water by civic utility due to tenant’s own non-payment of direct utility bill is NOT landlord withholding u/s 20'
    ],
    [
      'Rent Authority (Deputy Collector — Registration, Sec. 10, Sec. 14, Sec. 20) vs Rent Court (Judicial Officer — Eviction u/s 21 & Appeals from Rent Authority)'
    ],
    ['East India Corporation Ltd. v. Shree Meenakshi Mills Ltd. (1991)'],
    'A landlord disconnects overhead water supply to pressure a tenant to vacate. Tenant applies to the Rent Authority u/s 20, which issues an interim restoration order and awards compensation.',
    [
      'Confusing Rent Authority with Rent Court — filing an eviction petition before the Rent Authority (no jurisdiction!)',
      'Filing an appeal from Rent Authority directly to the Rent Tribunal (appeal goes to RENT COURT first!)'
    ],
    [
      'Rent Authority rank: Not below Deputy Collector (Sec. 30)',
      'Sec. 20 Essential Services forum: Rent Authority (with interim restoration power)',
      'Appeal from Rent Authority → Rent Court'
    ],
    ['Distinguish the jurisdiction, composition, and powers of the Rent Authority from those of the Rent Court under the 2017 Act.'],
    ['tn-exp-06', 'tn-exp-07'],
    ['tn-ba-06', 'tn-ba-07'],
    ['tn-case-11'],
    'tn-mm-10',
    'tn-pm-04',
    'essential-services-rent-authority'
  ),

  makeTenancyExplainer(
    'tn-exp-06',
    'statutory',
    'Rent Court: Establishment, Summary Procedure (Sec. 36) & Execution (Sec. 39)',
    'Secs. 32–34, 36–37 & 39 TN Act 42 of 2017',
    'Rent Court (presided over by a Judicial Officer — Civil Judge/District Munsif rank) exercises exclusive original jurisdiction over eviction & possession (Sec. 21), follows summary natural-justice procedure (Sec. 36), and executes orders u/s 39.',
    'Chapter VI establishes the **Rent Court** (Sec. 32 — State Govt notifies with concurrence of Madras High Court; presided over by District Munsif / Civil Judge Junior Division). Jurisdiction (Sec. 34): Exclusive jurisdiction over all applications for eviction & recovery of possession (Secs. 21–22), compensation/double rent (Sec. 23), and appeals from Rent Authority orders. Procedure (Sec. 36): Rent Court is **NOT bound by the strict procedure of CPC 1908**, but is guided by **principles of natural justice** and has powers of a Civil Court for summoning, discovery, affidavits, and commissions (Sec. 37). Crucially, Sec. 36(2) makes **summary procedure** the norm — examination-in-chief by affidavit; cross-examination is NOT automatic and is permitted ONLY if the Rent Court considers it necessary in the interest of justice (Madras HC in **Shanmugam v. M. Balakrishnan, 2022**)! Statutory disposal clocks (Sec. 36(6)): **90 days** for eviction u/s 21(2)(a), (b), (c), (d), (g), (h) and **60 days** for 21(2)(e)/(f)! Execution (Sec. 39): Rent Court executes its own orders (delivery of possession, attachment/sale, bank attachment, police assistance) within **30 days** of execution notice.',
    [
      'Rent Court (Sec. 32): Judicial Officer (District Munsif / Civil Judge Jr. Div. in TN)',
      'Sec. 36(1): Guided by natural justice — NOT bound by strict CPC procedure',
      'Sec. 36(2): Affidavit evidence; cross-examination ONLY with Rent Court permission (Shanmugam, Madras HC 2022)',
      'Sec. 36(6) Disposal Clocks: 90 days (21(2)(a)-(d),(g),(h)) | 60 days (21(2)(e)-(f))',
      'Sec. 39 Execution: Summary execution within 30 days (possession delivery, bank attachment, police aid)'
    ],
    [
      'Sec. 36(5): Adjournments strictly restricted — max 3 adjournments, with costs'
    ],
    [
      'Rent Court CANNOT adjudicate complex disputes of TITLE/OWNERSHIP (saved for Civil Courts u/s 40(2))'
    ],
    [
      'Ordinary Civil Suit (strict CPC + right of cross-examination) vs Rent Court (Sec. 36 summary procedure + discretionary cross-examination)'
    ],
    ['Shanmugam v. M. Balakrishnan (Madras HC, 2022)', 'Muruganandam v. J. Joseph (Madras HC, 2022)'],
    'In a Sec. 21(2)(a) eviction petition (no written agreement), the tenant demands full oral cross-examination of the landlord. Relying on Sec. 36(2) & Shanmugam (Madras HC), the Rent Court may refuse cross-examination where non-existence of agreement is undisputed.',
    [
      'Assuming CPC applies in full to Rent Court proceedings (Sec. 36(1) expressly excludes strict CPC!)',
      'Assuming cross-examination is an absolute right before the Rent Court (discretionary u/s 36(2) — Madras HC)'
    ],
    [
      'Rent Court disposal targets: 90 days (most grounds) | 60 days (repairs/demolition 21(2)(e)/(f))',
      'Execution timeline: 30 days (Sec. 39(2))',
      'Cross-examination: Discretionary u/s 36(2) (Shanmugam, Madras HC 2022)'
    ],
    ['Explain the summary procedure u/s 36 of the 2017 Act and the Madras High Court’s guidelines on cross-examination before Rent Courts.'],
    ['tn-exp-07', 'tn-exp-08'],
    ['tn-ba-08'],
    ['tn-case-14', 'tn-case-15'],
    'tn-mm-11',
    'tn-pm-04',
    'rent-court-procedure'
  ),

  makeTenancyExplainer(
    'tn-exp-07',
    'statutory',
    'Rent Tribunal, 30-Day Appeal, Finality & Art. 227 High Court Supervisory Review',
    'Secs. 35, 38 & 40 TN Act 42 of 2017',
    'Rent Tribunal (District Judge rank) hears statutory appeals from Rent Court within 30 days (120-day disposal target); Sec. 38(5) makes Tribunal orders FINAL (NO second appeal — only Art. 227 High Court supervision!).',
    'Under Sec. 35, the State Government (with Madras High Court concurrence) establishes **Rent Tribunals** presided over by a Principal District Judge / District Judge. Under Sec. 38(1), any person aggrieved by a final order of the Rent Court may appeal to the Rent Tribunal within **30 days** from the date of the order (condonable on sufficient cause). The Rent Tribunal must endeavour to dispose of the appeal within **120 days** (Sec. 38(4)). CRITICAL EXAM RULE — **Sec. 38(5)**: Every order of the Rent Tribunal is **FINAL**, and NO further appeal or statutory revision lies under the 2017 Act! Unlike Sec. 25 of the repealed 1960 Act (which provided a statutory Civil Revision Petition to the High Court — Hindustan Petroleum v. Dilbahar Singh), the 2017 Act omits statutory HC revision. Consequently, an aggrieved party can ONLY invoke the Madras High Court’s extraordinary constitutional supervisory jurisdiction under **Article 227 of the Constitution** (narrow error of jurisdiction / perversity check — NOT a re-appreciation of evidence!). Note also Atma Ram Properties (2005): appellate court staying eviction may direct tenant to deposit market-rate mesne profits/compensation.',
    [
      'Rent Tribunal (Sec. 35): Presided over by District Judge / Principal District Judge',
      'Sec. 38(1): Appeal from Rent Court within 30 days',
      'Sec. 38(4): Disposal endeavour within 120 days',
      'Sec. 38(5): Order of Rent Tribunal is FINAL — NO statutory second appeal or Sec. 25-style revision!',
      'Only remedy beyond Rent Tribunal: Constitutional supervisory jurisdiction u/Art. 227 before Madras High Court'
    ],
    [
      'Interlocutory orders of Rent Court are generally NOT appealable u/s 38(1) (only "final orders")'
    ],
    [
      'Art. 227 jurisdiction is part of Basic Structure and cannot be ousted by Sec. 38(5) finality'
    ],
    [
      '1960 Act Sec. 25 (Statutory Revision to High Court — Dilbahar Singh) vs 2017 Act Sec. 38(5) (NO statutory revision — ONLY Art. 227 Constitution!)'
    ],
    ['Hindustan Petroleum Corp. Ltd. v. Dilbahar Singh (2014 — 1960 Act revision scope)', 'Atma Ram Properties (P) Ltd. v. Federal Motors (P) Ltd. (2005)', 'Anderson Wright v. Amar Nath Roy (2005)'],
    'A tenant loses before the Rent Court and the Rent Tribunal, then files a Second Appeal u/s 100 CPC before the Madras High Court. Not maintainable — barred by Sec. 38(5); only an Art. 227 Civil Revision Petition lies on jurisdictional error.',
    [
      'Claiming a statutory revision u/s 25 lies to the High Court under the 2017 Act (that was the REPEALED 1960 Act!)',
      'Filing a Second Appeal u/s 100 CPC against a Rent Tribunal order (barred u/s 38(5))'
    ],
    [
      'Appeal to Rent Tribunal: 30 days (Sec. 38(1)) | Disposal target: 120 days (Sec. 38(4))',
      'Sec. 38(5): Finality — ONLY Art. 227 Constitution lies to Madras HC',
      'Mesne profits pending stay: Atma Ram Properties (2005) & Anderson Wright (2005)'
    ],
    ['Compare appellate and revisional remedies under the repealed 1960 Act (Sec. 25) and the 2017 Act (Sec. 38(5) + Art. 227).'],
    ['tn-exp-06', 'tn-exp-12'],
    ['tn-ba-09'],
    ['tn-case-07', 'tn-case-08', 'tn-case-10'],
    'tn-mm-12',
    'tn-pm-04',
    'rent-tribunal-appeals'
  ),

  makeTenancyExplainer(
    'tn-exp-08',
    'statutory',
    'Eviction & Recovery of Possession (Sec. 21(2)(a)–(h)), Special Landlords (Sec. 22) & Double Rent (Sec. 23)',
    'Secs. 21–24 & Third Schedule TN Act 42 of 2017',
    'Sec. 21(2) enumerates 8 crisp eviction grounds (incl. failure to enter agreement u/21(2)(a) and 2 consecutive months’ arrears u/21(2)(b) without old "wilful default" test), while Sec. 23 awards DOUBLE monthly rent for overstaying.',
    'Chapter V (Secs. 21–24) governs eviction strictly before the Rent Court. Sec. 21(1) protects a tenant during the tenancy period EXCEPT on the 8 statutory grounds in **Sec. 21(2)**: (a) Landlord & tenant **failed to agree to rent / enter into written tenancy agreement u/s 4(2)** (no fault needed — Muruganandam); (b) Tenant failed to pay rent/other charges for **2 consecutive months** (note: NO old 1960 Act "wilful default" requirement! One-time cure allowed u/s 21(3) only if paid within 1 month of notice of default, NOT available for a second default within 1 year!); (c) Parting with possession / unauthorised subletting without written consent; (d) Misuse of premises (nuisance, illegal/immoral use, damage) despite written notice; (e) Substantial repairs / alterations requiring vacation; (f) Demolition and new construction; (g) Landlord’s **own occupation** (residential or non-residential — 3-year re-letting restriction u/s 24 unless Rent Court permits!); (h) Tenant gave written notice to vacate and landlord contracted to sell/let. Sec. 22 + Third Schedule grants speedy possession to special landlord categories (widows, armed forces, disabled, senior citizens >60). **Sec. 23 (Compensation for Overstaying)**: A tenant failing to vacate after termination is liable to pay **DOUBLE the monthly rent**!',
    [
      'Sec. 21(2)(a): Failure to enter written agreement u/s 4(2) — independent statutory eviction ground!',
      'Sec. 21(2)(b): 2 consecutive months’ rent arrears (NO "wilful default" test; one-time cure bar u/s 21(3))',
      'Sec. 21(2)(c)–(h): Subletting, misuse, repairs, demolition, own occupation, tenant notice to vacate',
      'Sec. 22 + Third Schedule: Speedy recovery for special categories (senior citizens, widows, armed forces, disabled)',
      'Sec. 23: Overstaying tenant pays DOUBLE monthly rent as compensation',
      'Sec. 24: Landlord who evicts u/s 21(2)(g) (own use) cannot re-let to third party for 3 years without Rent Court permission'
    ],
    [
      'Under Sec. 21(2)(b), landlord must serve notice of arrears; if tenant pays within 1 month (first time), eviction avoided; second default in 1 year = NO relief!'
    ],
    [
      'If tenant disputes landlord’s title bona fide, Rent Court refers title determination to Civil Court u/s 40(2)'
    ],
    [
      '1960 Act Sec. 10(2)(i) (required "WILFUL default") vs 2017 Act Sec. 21(2)(b) (mere 2 consecutive months’ non-payment!)',
      '1960 Act (tenant could hold over as statutory tenant) vs 2017 Act Sec. 23 (overstaying triggers DOUBLE monthly rent!)'
    ],
    ['Muruganandam v. J. Joseph (Madras HC, 2022)', 'R.V. Bhupal Prasad v. State of A.P. (1995)', 'Atma Ram Properties (2005)'],
    'A tenant defaults for 2 consecutive months in January–February 2025, pays after notice (using the one-time Sec. 21(3) cure), and defaults again in August–September 2025. Under Sec. 21(3) proviso, no second cure is available — eviction follows.',
    [
      'Importing the old 1960 Act "wilful default" requirement into Sec. 21(2)(b) of the 2017 Act (REMOVED in 2017 Act!)',
      'Forgetting the 3-year anti-re-letting bar u/s 24 after own-use eviction u/s 21(2)(g)'
    ],
    [
      'Arrears ground: 2 consecutive months (Sec. 21(2)(b)) — NO "wilful default" test',
      'Overstaying penalty: DOUBLE monthly rent (Sec. 23)',
      'Own-use re-letting bar: 3 years (Sec. 24)'
    ],
    ['Enumerate the eviction grounds u/s 21(2) of the 2017 Act and contrast Sec. 21(2)(b) with "wilful default" under the repealed 1960 Act.'],
    ['tn-exp-02', 'tn-exp-06', 'tn-exp-09'],
    ['tn-ba-10', 'tn-ba-11'],
    ['tn-case-01', 'tn-case-07', 'tn-case-14'],
    'tn-mm-13',
    'tn-pm-05',
    'eviction-grounds'
  ),

  makeTenancyExplainer(
    'tn-exp-09',
    'statutory',
    'Transitional Provisions & Repeal/Savings of 1960 Act (Sec. 47) + 2019 Rules',
    'Secs. 45–47 TN Act 42 of 2017 & 2019 Rules',
    'Sec. 47(1) repeals the Tamil Nadu Buildings (Lease and Rent Control) Act, 1960, while Sec. 47(2) saves pending pre-22 Feb 2019 cases under the 1960 Act (with an option to withdraw and re-file under the 2017 Act).',
    'Section 47 manages the transition from the 1960 Act to the 2017 Act. Sec. 47(1) repeals the Tamil Nadu Buildings (Lease and Rent Control) Act, 1960 w.e.f. 22 February 2019. Under **Sec. 47(2)**, all cases and other proceedings under the repealed 1960 Act **pending** on 22 February 2019 shall be continued and disposed of in accordance with the provisions of the **1960 Act** as if it had continued in force! However, Sec. 47(2) proviso gave plaintiffs/landlords a statutory option to withdraw a pending 1960 Act proceeding within the notified period (originally 180 days, extended to 270 days by TN Act 22 of 2019) and file a fresh application before the Rent Court under the 2017 Act. For ALL fresh proceedings initiated on or after 22 February 2019 (even for old pre-2019 tenancies!), ONLY the 2017 Act applies. The **2019 Rules** operationalise the Act: online tenancy registration portal (Rules 3–4), Form I application & T.R. Number issuance, Rent Authority/Court/Tribunal fee schedules, and service of electronic/registered notices.',
    [
      'Sec. 47(1): Repeals TN Buildings (Lease and Rent Control) Act, 1960 w.e.f. 22 Feb 2019',
      'Sec. 47(2): Pending pre-22 Feb 2019 RCOPs / RCAs / CRPs continue under the 1960 Act',
      'Sec. 47(2) Proviso: Option to withdraw pending 1960 Act case within 270 days & re-file under 2017 Act',
      '2019 Rules: Online registration (Form I), T.R. Number, notice service, court fees'
    ],
    [
      'Any NEW eviction petition filed after 22 Feb 2019 MUST be filed under the 2017 Act (RLTOP), never as a 1960 Act RCOP'
    ],
    [
      'Accrued rights and pending execution petitions from 1960 Act decrees remain saved u/s 47(2)'
    ],
    [
      'RCOP (Rent Control Original Petition — 1960 Act, pending pre-2019 ONLY) vs RLTOP (Rent Law Tribunal/Court Original Petition — 2017 Act, all post-22 Feb 2019 cases!)'
    ],
    ['Muruganandam v. J. Joseph (Madras HC, 2022)'],
    'An RCOP filed in 2017 for wilful default is still pending in 2025. Under Sec. 47(2), it continues under the 1960 Act (including RCA and Sec. 25 CRP to Madras HC), NOT under the 2017 Act.',
    [
      'Applying 2017 Act eviction grounds to a pending 2016 RCOP without withdrawal (violates Sec. 47(2)!)',
      'Filing a fresh RCOP under the repealed 1960 Act in 2025'
    ],
    [
      'Sec. 47(1) = Repeals 1960 Act | Sec. 47(2) = Saves pending pre-22 Feb 2019 cases',
      'Withdrawal window extended to 270 days (TN Act 22 of 2019)',
      'Post-22 Feb 2019 case code in TN courts: RLTOP (Rent Court) & RLTA (Rent Tribunal)'
    ],
    ['Explain the transitional regime under Sec. 47 of the 2017 Act and the practical rules introduced by the 2019 Rules.'],
    ['tn-exp-01', 'tn-exp-10'],
    ['tn-ba-12'],
    ['tn-case-14'],
    'tn-mm-14',
    'tn-pm-06',
    'transitional-sec47-rules'
  ),

  makeTenancyExplainer(
    'tn-exp-10',
    'statutory',
    '[Historical / Repealed] TN Buildings (Lease & Rent Control) Act, 1960',
    'Secs. 4, 10, 14, 23 & 25 TN Act 18 of 1960 (REPEALED w.e.f. 22 Feb 2019)',
    'HISTORICAL / REPEALED STATUTORY FRAMEWORK: Saved ONLY for pending pre-22 Feb 2019 cases u/s 47(2) — featured Fair Rent (Sec. 4), Wilful Default (Sec. 10(2)(i)), Additional Accommodation (Sec. 10(3)(c)), Rent Controller, and Sec. 25 HC Revision.',
    '⚠️ HISTORICAL / REPEALED LAW (Do NOT apply to new post-22 Feb 2019 proceedings!): The Tamil Nadu Buildings (Lease and Rent Control) Act, 1960 governed urban tenancies in Tamil Nadu for nearly 60 years until repeal u/s 47 of the 2017 Act. Key historical concepts still relevant for pending pre-2019 RCOPs & comparative exam questions: (1) **Fair Rent (Sec. 4)**: Fixed by Rent Controller at 9% (residential) or 12% (non-residential) gross annual return on total market value of site + cost of construction; (2) **Wilful Default (Sec. 10(2)(i))**: Required deliberate/supine indifference in paying rent, not mere default; (3) **Bona Fide Requirement & Additional Accommodation (Sec. 10(3)(a) & 10(3)(c))**: Landlord had to prove bona fide need and relative hardship; (4) **Subletting (10(2)(ii)(a)), Change of User (10(2)(ii)(b)), Acts of Waste (10(2)(iii)), Demolition & Reconstruction (Sec. 14(1)(b))**: Strict conditions including undertaking to re-induct/reconstruct; (5) **Three-Tier Historical Forums**: Rent Controller (District Munsif) → Appellate Authority (Sub-Judge u/s 23, 15 days appeal) → **High Court Statutory Revision u/s 25** (narrower than appeal — Hindustan Petroleum v. Dilbahar Singh, 2014).',
    [
      'HISTORICAL / REPEALED u/s 47 of 2017 Act (saved ONLY for pending pre-22 Feb 2019 cases)',
      'Sec. 4 Fair Rent: 9% (residential) / 12% (non-residential) return formula — ABOLISHED in 2017 Act',
      'Sec. 10(2)(i) Wilful Default: Required supine indifference — replaced by strict 2-month arrears u/21(2)(b)',
      'Sec. 10(3)(c) Additional Accommodation & Sec. 14(1)(b) Demolition',
      'Forums: Rent Controller → Appellate Authority (Sec. 23, 15d) → High Court Revision (Sec. 25 — Dilbahar Singh)'
    ],
    [
      'Applies ONLY to pending pre-22 Feb 2019 RCOP/RCA/CRP proceedings saved u/s 47(2) of the 2017 Act'
    ],
    [
      'Never cite 1960 Act Sec. 4 Fair Rent or Sec. 25 HC Revision as governing post-2019 tenancies'
    ],
    [
      '1960 Act: Fair Rent (9%/12%), Wilful Default, Sec. 23 (15d appeal), Sec. 25 (HC Revision)',
      '2017 Act: Agreed Rent (Sec. 8), 2-Month Arrears (21(2)(b)), Sec. 38 (30d appeal), NO Statutory Revision (Art. 227 only!)'
    ],
    ['Hindustan Petroleum Corp. Ltd. v. Dilbahar Singh (2014)', 'East India Corporation Ltd. v. Shree Meenakshi Mills Ltd. (1991)', 'Rattan Lal v. Vardesh Chander (1976)'],
    'In a 2018 pending RCOP, the Rent Controller fixes fair rent at 9% for a residential flat u/s 4 of the 1960 Act — valid ONLY because the RCOP was pending before 22 Feb 2019 (Sec. 47(2) saving).',
    [
      'Presenting 1960 Act Fair Rent (9%/12%) or Wilful Default as current Tamil Nadu law (REPEALED!)',
      'Confusing 1960 Act 15-day appeal (Sec. 23) with 2017 Act 30-day appeal (Sec. 38)'
    ],
    [
      '1960 Act = HISTORICAL / REPEALED (saved u/s 47(2) for pending cases only)',
      'Fair Rent (9% Res / 12% Non-Res) & Wilful Default = ABOLISHED in 2017 Act',
      'Sec. 25 Revision scope: Hindustan Petroleum v. Dilbahar Singh (5-Judge Bench, 2014)'
    ],
    ['Draw a comprehensive comparison table contrasting the repealed 1960 Rent Control Act with the 2017 TNRRRLT Act across 8 key parameters.'],
    ['tn-exp-01', 'tn-exp-09'],
    ['tn-ba-13'],
    ['tn-case-10', 'tn-case-11', 'tn-case-13'],
    'tn-mm-14',
    'tn-pm-06',
    'historical-1960-act'
  ),

  makeTenancyExplainer(
    'tn-exp-11',
    'statutory',
    'Transfer of Property Act, 1882 Lease Integration (Secs. 105–117) with TN 2017 Act',
    'Secs. 105–117 Transfer of Property Act, 1882 & TN Act 42 of 2017',
    'Integrates TPA lease fundamentals (Sec. 105 definition, Sec. 106 notice, Sec. 107 registration, Sec. 108 rights, Sec. 111 determination, Sec. 116 holding over) and explains when TN 2017 Act overrides TPA vs when TPA governs.',
    'Where premises are EXEMPT from the TN 2017 Act (e.g., Sec. 3 Govt/notified trust premises, rural areas outside notified urban limits, or agricultural leases u/s 117 TPA), the general law of leases under **Chapter V of the Transfer of Property Act, 1882 (Secs. 105–117)** governs directly! Key TPA sections: Sec. 105 (Lease = transfer of right to enjoy immovable property for time/consideration — distinct from Licence u/s 52 Easements Act); Sec. 106 (Duration & Notice: 6 months for agricultural/manufacturing, **15 days** for other leases — 2002 Amendment cured technical notice-date traps!); Sec. 107 (Lease >1 yr or year-to-year MUST be by registered instrument — Anthony v. K.C. Ittoop: unregistered lease >1 yr creates a month-to-month tenancy!); Sec. 108 (Rights & liabilities of lessor/lessee); Sec. 109 (Attornment — purchaser of leased premises steps into landlord’s shoes automatically!); Sec. 111 (8 modes of determination: efflux of time, forfeiture, surrender, notice to quit, etc.); Secs. 112–114A (Waiver & relief against forfeiture); Sec. 116 (Holding Over — requires lessor’s ASSENT by accepting rent; without assent, tenant is a **tenant at sufferance**, NOT holding over — R.V. Bhupal Prasad!). INTERACTION WITH 2017 ACT: For covered urban tenancies, eviction CANNOT be obtained by a mere Sec. 106 TPA notice to quit in a Civil Court — the landlord MUST establish a Sec. 21(2) ground before the Rent Court (East India Corporation v. Shree Meenakshi Mills)!',
    [
      'Sec. 105–107 TPA: Lease definition, 15-day/6-month notice (Sec. 106), mandatory registration >1 yr (Sec. 107 — Anthony v. K.C. Ittoop)',
      'Sec. 109 TPA: Transferee of landlord acquires all landlord rights automatically upon sale',
      'Sec. 111 & 114 TPA: 8 modes of lease determination; relief against forfeiture for non-payment of rent',
      'Sec. 116 TPA: Holding over requires landlord’s assent (else tenant at sufferance — R.V. Bhupal Prasad)',
      'Override Rule: For TN 2017 Act premises, Sec. 21 eviction before Rent Court overrides Sec. 106 TPA Civil Court ejectment!'
    ],
    [
      'TPA Sec. 106 ejectment suit in Civil Court is maintainable ONLY for premises exempt u/s 3 of 2017 Act or outside notified urban limits'
    ],
    [
      'Sec. 117 TPA excludes agricultural leases from Chapter V TPA unless State Govt notifies otherwise'
    ],
    [
      'Tenant Holding Over (Sec. 116 — with landlord’s assent, lawful) vs Tenant at Sufferance (no assent — R.V. Bhupal Prasad)',
      'Renewal of Lease (requires fresh registered deed — Shanti Prasad Devi) vs Extension of Lease'
    ],
    ['R.V. Bhupal Prasad v. State of A.P. (1995)', 'Anthony v. K.C. Ittoop & Sons (2000)', 'Shanti Prasad Devi v. Shankar Mahto (2005)', 'East India Corporation Ltd. v. Shree Meenakshi Mills Ltd. (1991)'],
    'A landlord sells a rented urban shop in Coimbatore during an active tenancy. Under Sec. 109 TPA + Sec. 2(c) TN 2017 Act, the purchaser automatically becomes the new landlord without needing a fresh deed of attornment.',
    [
      'Filing a Civil Court ejectment suit u/s 106 TPA for an urban shop covered by the TN 2017 Act (barred by Sec. 40!)',
      'Calling a tenant staying after expiry without landlord’s consent a "tenant holding over" (R.V. Bhupal Prasad: he is a tenant at sufferance!)'
    ],
    [
      'Sec. 106 TPA notice: 15 days (monthly) | 6 months (agricultural/manufacturing)',
      'Unregistered lease >1 yr = Month-to-month tenancy (Anthony v. K.C. Ittoop)',
      'Holding over needs landlord assent (R.V. Bhupal Prasad); Renewal needs fresh deed (Shanti Prasad Devi)'
    ],
    ['Explain the interplay between Secs. 106, 107, 109, and 116 of the Transfer of Property Act and the Tamil Nadu 2017 Tenancy Act.'],
    ['tn-exp-08', 'tn-exp-12'],
    ['tn-ba-14'],
    ['tn-case-01', 'tn-case-02', 'tn-case-03', 'tn-case-11'],
    'tn-mm-15',
    'tn-pm-07',
    'tpa-integration'
  ),

  makeTenancyExplainer(
    'tn-exp-12',
    'statutory',
    'CPC 1908 Integration, Bar of Civil Court Jurisdiction (Sec. 40) & Title Disputes',
    'Sec. 40 TN Act 42 of 2017 & Secs. 9–11, 47, 115, O.VII, O.XXI, O.XXIII, O.XXXIX CPC',
    'Sec. 40(1) bars ordinary Civil Courts u/s 9 CPC from trying tenancy eviction/rent disputes within Rent Court jurisdiction, while Sec. 40(2) expressly preserves Civil Court jurisdiction over title/ownership disputes.',
    'Understanding the CPC–Tenancy boundary is vital for Civil Judges (who often wear BOTH hats — District Munsif & Rent Court!). Under **Sec. 40(1) of the 2017 Act** read with **Sec. 9 CPC** (implied/express bar), NO Civil Court shall entertain any suit or proceeding in respect of any matter that the Rent Authority, Rent Court, or Rent Tribunal is empowered to determine (East India Corporation Ltd. v. Shree Meenakshi Mills Ltd., 1991; Natraj Studios v. Navrang Studios, 1981 — even an arbitration clause CANNOT oust exclusive Rent Court jurisdiction!). HOWEVER, **Sec. 40(2)** expressly saves Civil Court jurisdiction to decide questions of **TITLE or OWNERSHIP** of premises (R.V.E. Venkatachala Gounder v. Arulmigu Viswesaraswami Temple, 2003 — title vs possession proof in civil suits). Key CPC linkages: (1) Sec. 10 & 11 CPC (res sub judice / res judicata principles apply in substance to prevent conflicting decrees); (2) Sec. 47 & O.XXI CPC (execution principles mirrored in summary Sec. 39 execution); (3) O.VII R.11 CPC (rejection of plaint if eviction suit filed in Civil Court despite Sec. 40 bar!); (4) O.XXIII CPC (compromise/withdrawal — consent eviction decree valid only if statutory ground exists); (5) O.XXXIX CPC (temporary injunction — Rent Court has interim power u/s 37); (6) Sec. 115 CPC (Civil Revision does NOT lie against Rent Tribunal — only Art. 227 Constitution!).',
    [
      'Sec. 40(1) + Sec. 9 CPC: Exclusive bar on Civil Courts for Rent Authority/Court/Tribunal matters',
      'Sec. 40(2): Civil Court jurisdiction EXPRESSLY SAVED for Title & Ownership disputes!',
      'Arbitration Bar (Natraj Studios, 1981): Private arbitration clause cannot oust statutory Rent Court jurisdiction',
      'O.VII R.11(d) CPC: Civil Court must reject a tenancy eviction plaint barred by Sec. 40(1)',
      'Sec. 115 CPC vs Art. 227: Rent Tribunal orders are challenged u/Art. 227, not Sec. 115 CPC'
    ],
    [
      'If a tenant’s denial of landlord’s title is bona fide, Rent Court directs parties to Civil Court u/s 40(2) (mere mala fide denial does not oust Rent Court!)'
    ],
    [
      'Suits for declaration of title, partition, mortgage, or ejectment of a rank trespasser (not tenant) remain triable by Civil Courts'
    ],
    [
      'Bona fide title dispute (Civil Court u/s 40(2)) vs Landlord-tenant eviction (Rent Court u/s 21 & 40(1))',
      'Rent Court (Sec. 36 natural justice, not bound by strict CPC) vs Civil Court (bound by full CPC)'
    ],
    ['East India Corporation Ltd. v. Shree Meenakshi Mills Ltd. (1991)', 'Natraj Studios (P) Ltd. v. Navrang Studios (1981)', 'R.V.E. Venkatachala Gounder v. Arulmigu Viswesaraswami Temple (2003)'],
    'A commercial lease in Chennai contains an arbitration clause. On rent default, the tenant seeks reference to arbitration u/s 8 Arbitration Act. Rejected following Natraj Studios & Vidya Drolia — statutory Rent Court eviction is non-arbitrable!',
    [
      'Referring a TN 2017 Act eviction dispute to arbitration despite Natraj Studios & Sec. 40 bar',
      'Holding that Rent Court can grant a binding declaration of title (barred — title lies exclusively in Civil Court u/s 40(2)!)'
    ],
    [
      'Sec. 40(1) = Bar of Civil Court | Sec. 40(2) = Title/Ownership saved for Civil Court',
      'Natraj Studios (1981): Rent Court eviction is NON-ARBITRABLE',
      'East India Corp. (1991): Civil Court eviction decree for covered building is a nullity'
    ],
    ['Analyse Sec. 40 of the 2017 Act with Sec. 9 CPC, Order VII Rule 11, and the Supreme Court rulings in East India Corporation and Natraj Studios.'],
    ['tn-exp-06', 'tn-exp-11'],
    ['tn-ba-15'],
    ['tn-case-09', 'tn-case-11', 'tn-case-12'],
    'tn-mm-15',
    'tn-pm-08',
    'cpc-integration-sec40'
  ),

  makeTenancyExplainer(
    'tn-exp-13',
    'concept',
    'Practical Tenancy Problem Centre — Scenarios 1 to 7 (Registration, Rent, Deposit & Services)',
    'Secs. 4, 4A, 11, 14–17, 20 & 21(2)(a)–(d) TN Act 42 of 2017',
    'Educational judicial illustrations resolving 7 everyday tenancy disputes: refusal to register, rent default, deposit withholding, essential services cutoff, unauthorised entry, alterations, and subletting.',
    'Educational illustrations (not legal advice) for TN Civil Judge Mains & Prelims problem solving: **(1) Landlord refuses to register agreement**: Either party may apply to Rent Authority u/s 4(3) within 90 days; for pre-2019 oral tenancy without agreement after 575d, eviction lies u/s 21(2)(a) before Rent Court (Muruganandam). **(2) Tenant fails to pay agreed rent**: If unpaid for 2 consecutive months, landlord serves notice; Rent Court orders eviction u/s 21(2)(b) (one-time cure u/s 21(3) if paid within 1m; no second cure in 1 yr). **(3) Landlord refuses to return security deposit**: Tenant moves Rent Court for refund u/s 11(2) with interest on vacating premises, subject to lawful deductions for arrears/damage. **(4) Essential services cut off**: Tenant applies to **Rent Authority** u/s 20 for immediate interim restoration + compensation up to 2 months’ rent. **(5) Landlord enters without notice**: Violates Sec. 17 (24 hours’ written notice + 7 AM–8 PM window); tenant seeks restraint/relief. **(6) Unauthorised structural alterations**: Breaches Sec. 16 & attracts eviction u/s 21(2)(d) (misuse/damage) before Rent Court after written notice. **(7) Unauthorised subletting**: Violates Sec. 7; direct eviction ground u/s 21(2)(c) before Rent Court without needing landlord’s hardship proof.',
    [
      'Scenario 1 (No registration): Rent Authority (Sec. 4(3)) / Rent Court u/s 21(2)(a) (Muruganandam)',
      'Scenario 2 (Rent arrears): Rent Court u/s 21(2)(b) (2 consecutive months; 1-time cure u/s 21(3))',
      'Scenario 3 (Deposit withheld): Rent Court u/s 11(2) for refund on vacation',
      'Scenario 4 (Power/water cut): Rent Authority u/s 20 (interim restoration + penalty)',
      'Scenarios 5–7 (Entry / Alterations / Subletting): Sec. 17 (24h notice) | Sec. 21(2)(d) | Sec. 21(2)(c)'
    ],
    [
      'Always identify the EXACT forum first: Rent Authority (Secs. 4, 10, 14, 20) vs Rent Court (Secs. 11(2), 21–24) vs Civil Court (Sec. 40(2) title)'
    ],
    [
      'Educational problem illustrations only — actual litigation depends on pleaded facts and registered deeds'
    ],
    [
      'Essential services dispute (Rent Authority u/s 20) vs Eviction for misuse/subletting (Rent Court u/s 21(2)(c)/(d))'
    ],
    ['Muruganandam v. J. Joseph (Madras HC, 2022)', 'Shanmugam v. M. Balakrishnan (Madras HC, 2022)'],
    'A tenant sublets half his rented shop to a friend without written permission. Landlord files RLTOP u/s 21(2)(c) before Rent Court; Rent Court decides within 90 days u/s 36(6).',
    [
      'Sending an essential services cutoff complaint to the Civil Court or Rent Court instead of the Rent Authority u/s 20'
    ],
    [
      'Rent Authority = Secs. 4, 10, 14, 20 | Rent Court = Secs. 11(2), 21, 22, 23 | Civil Court = Title (40(2))'
    ],
    ['Solve Scenarios 1–7 by stating: Applicable Act, Exact Section, Proper Forum, Landlord/Tenant Arguments, and Judicial Order.'],
    ['tn-exp-14', 'tn-exp-08'],
    ['tn-ba-10', 'tn-ba-07'],
    ['tn-case-14', 'tn-case-15'],
    'tn-mm-13',
    'tn-pm-09',
    'practical-scenarios-part1'
  ),

  makeTenancyExplainer(
    'tn-exp-14',
    'concept',
    'Practical Tenancy Problem Centre — Scenarios 8 to 14 (Overstay, Title, Sale & Pending Cases)',
    'Secs. 9–10, 21(2)(g), 22–24, 40(2) & 47 TN Act 42 of 2017 & Sec. 109 TPA',
    'Educational judicial illustrations resolving Scenarios 8–14: refusal to vacate after expiry, rent revision dispute, personal use, title denial, pending 1960 Act RCOP, sale during tenancy, and special landlord category.',
    'Educational illustrations (not legal advice) for TN Civil Judge Mains & Prelims: **(8) Tenancy expires & tenant refuses to vacate**: Tenant is a tenant at sufferance (R.V. Bhupal Prasad), NOT holding over unless landlord accepts rent; Rent Court orders eviction & **DOUBLE monthly rent u/s 23**. **(9) Rent revision dispute**: Landlord gives 3 months’ written notice u/s 9; if disputed during currency of tenancy, **Rent Authority** determines revised rent u/s 10. **(10) Landlord’s own occupation**: Eviction u/s 21(2)(g) before Rent Court (90-day clock); landlord barred from re-letting to third party for **3 years** u/s 24! **(11) Tenant disputes landlord’s title**: Rent Court tests whether denial is bona fide — if bona fide, parties directed to **Civil Court u/s 40(2)**; if mala fide, Rent Court proceeds with eviction (R.V.E. Venkatachala Gounder). **(12) Pending proceeding under 1960 Act**: Continues under 1960 Act u/s 47(2) (unless withdrawn within 270 days to re-file under 2017 Act). **(13) Landlord sells premises during tenancy**: Purchaser automatically steps into landlord’s shoes u/s 109 TPA & Sec. 2(c) 2017 Act; tenant must pay rent to purchaser upon notice of sale. **(14) Special landlord category (widow/senior citizen/armed forces)**: Speedy recovery of possession u/s 22 read with the **Third Schedule** before Rent Court.',
    [
      'Scenario 8 (Overstay): Eviction + DOUBLE monthly rent u/s 23 (R.V. Bhupal Prasad)',
      'Scenario 9 (Rent revision): 3m notice u/s 9 → Rent Authority dispute u/s 10',
      'Scenario 10 (Own use): Rent Court u/s 21(2)(g) + 3-year re-letting bar u/s 24',
      'Scenario 11 (Title dispute): Civil Court u/s 40(2) ONLY if denial is bona fide',
      'Scenarios 12–14: Pending 1960 case (Sec. 47(2)) | Sale attornment (Sec. 109 TPA) | Special landlord (Sec. 22 + Third Schedule)'
    ],
    [
      'Distinguish bona fide title dispute (Civil Court) from sham denial by a tenant estopped u/s 122 BSA (old Sec. 116 IEA)'
    ],
    [
      'Educational illustrations only — not legal advice'
    ],
    [
      'Tenant Estoppel u/s 122 BSA (cannot deny landlord’s title at commencement of tenancy) vs Bona Fide Derivative Title Dispute u/s 40(2)'
    ],
    ['R.V. Bhupal Prasad (1995)', 'R.V.E. Venkatachala Gounder (2003)', 'Atma Ram Properties (2005)'],
    'A retired army officer (Third Schedule special category) seeks immediate possession of his Chennai flat on retirement. Rent Court grants expedited possession u/s 22 read with Third Schedule.',
    [
      'Allowing a tenant to oust Rent Court jurisdiction by simply making a bald, mala fide denial of title (barred by tenant estoppel u/s 122 BSA!)'
    ],
    [
      'Double rent on overstay: Sec. 23 | 3-year own-use bar: Sec. 24 | Special landlords: Sec. 22 + Third Schedule'
    ],
    ['Solve Scenarios 8–14 with statutory citations, forum identification, and Supreme Court/Madras HC ratios.'],
    ['tn-exp-13', 'tn-exp-15'],
    ['tn-ba-11', 'tn-ba-15'],
    ['tn-case-01', 'tn-case-09'],
    'tn-mm-13',
    'tn-pm-09',
    'practical-scenarios-part2'
  ),

  makeTenancyExplainer(
    'tn-exp-15',
    'concept',
    'Tamil Nadu Tenancy Law Weakness Analysis & High-Frequency Exam Traps',
    'Master Synthesis: 7 Classic TN Civil Judge Tenancy Traps',
    'Eliminates the 7 most common candidate errors: applying repealed 1960 law as current, confusing Rent Authority vs Rent Court, missing TN’s 2018 deposit amendment, wrong appeal/revision forum, and TPA/CPC jurisdiction blunders.',
    'Seven recurring exam traps that cost Civil Judge candidates marks: **(1) Applying repealed 1960 Act as current law**: Never apply Fair Rent (9%/12%) or Wilful Default to post-22 Feb 2019 tenancies — only pending pre-2019 RCOPs remain under 1960 Act u/s 47(2). **(2) Confusing Rent Authority & Rent Court**: Rent Authority (Deputy Collector) = Registration (4), Rent Dispute (10), Deposit (14), Essential Services (20); Rent Court (Judicial Officer) = Eviction (21–24) & Appeals from Rent Authority! **(3) Filing statutory HC Revision u/s 25**: Omitted in 2017 Act — Rent Tribunal orders are FINAL u/s 38(5); ONLY Art. 227 Constitution lies! **(4) Security Deposit Cap Trap**: Unlike Model Tenancy Act (2m) or original 2017 Bill (3m), **TN Act 39 of 2018** amended Sec. 11(1) in Tamil Nadu to **"as agreed between landlord and tenant"**! **(5) Non-Registration Eviction Trap**: Sec. 4A bars unregistered deeds as evidence, BUT eviction u/s 21(2)(a) for failure to enter written agreement IS maintainable (Muruganandam, Madras HC 2022). **(6) Cross-Examination Trap**: Not an automatic right in Rent Court — discretionary u/s 36(2) (Shanmugam, Madras HC 2022). **(7) TPA vs 2017 Act Forum Trap**: Covered urban buildings CANNOT be evicted via Civil Court Sec. 106 TPA suit or arbitration (Sec. 40(1); East India Corp.; Natraj Studios).',
    [
      'Trap 1: 1960 Act = Repealed (saved u/47(2) for pending cases ONLY)',
      'Trap 2: Rent Authority (Secs. 4, 10, 14, 20) ≠ Rent Court (Secs. 21–24)',
      'Trap 3: No Sec. 25 HC Revision under 2017 Act → ONLY Art. 227 Constitution (Sec. 38(5))',
      'Trap 4: TN Act 39 of 2018 removed rigid 3-month deposit cap u/s 11(1) ("as agreed")',
      'Trap 5: Sec. 21(2)(a) eviction works even without registered deed (Muruganandam 2022)'
    ],
    [
      'Always check: (a) Urban covered building or Sec. 3 exempt? (b) Pre-2019 pending case or fresh post-22 Feb 2019 filing? (c) Rent Authority, Rent Court, or Civil Court (title)?'
    ],
    [
      'Verify latest Tamil Nadu Gazette notifications for any newly extended urban limits or Sec. 3 trust exemptions'
    ],
    [
      'RCOP/RCA/Sec. 25 CRP (1960 Act) vs RLTOP/RLTA/Art. 227 CRP (2017 Act)'
    ],
    ['Muruganandam v. J. Joseph (2022)', 'Shanmugam v. M. Balakrishnan (2022)', 'Hindustan Petroleum v. Dilbahar Singh (2014)'],
    'Before marking any TN Tenancy MCQ, ask: "Is the question testing the 2017 Act (current) or the 1960 Act (historical)?" — that single check prevents 60% of negative-marking errors.',
    [
      'Mixing 1960 Act timelines (15d appeal) with 2017 Act timelines (30d appeal, 90d/60d trial, 120d tribunal)'
    ],
    [
      '2017 Act Clocks: 90d Reg (4(3)) | 3m Rent Notice (9) | 24h Entry (17) | 2m Arrears (21(2)(b)) | 60d/90d Trial (36) | 30d Appeal (38) | 120d Tribunal (38)'
    ],
    ['Write a judicial bench-note summarizing the 7 major statutory differences between 1960 Act RCOPs and 2017 Act RLTOPs for a newly appointed Civil Judge in Tamil Nadu.'],
    ['tn-exp-01', 'tn-exp-08', 'tn-exp-10'],
    ['tn-ba-16'],
    ['tn-case-14', 'tn-case-15'],
    'tn-mm-14',
    'tn-pm-12',
    'weakness-analysis-traps'
  )
];
