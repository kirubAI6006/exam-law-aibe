import type { CpcExplainer } from '../cpc-learning-centre/types';

function makeFamilyExplainer(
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
      'India Code — HMA 1955, HSA 1956 (2005 Amend.), HMGA 1956, HAMA 1956, SMA 1954, Family Courts Act 1984',
      'Muslim Personal Law, DMMA 1939, MWA 1986, MWPRMA 2019 & Waqf Legislation',
      'Supreme Court of India & Madras High Court Judgments'
    ],
    verificationStatus: 'Verified Against Primary Source',
    provenance: {
      sourceWebsite: 'LegalRepublic Student Corner',
      sourceUrl: `https://www.legalrepublic.in/student-corner/hindu-law/${slug}/`,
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

export const FAMILY_EXPLAINERS: CpcExplainer[] = [
  makeFamilyExplainer(
    'fam-exp-01',
    'statutory',
    'Hindu Marriage Act, 1955: Conditions, Void/Voidable Marriages & Matrimonial Remedies',
    'Secs. 1–18, 24–28 HMA, 1955',
    'Codifies Hindu marriage conditions (Sec. 5), ceremonies (Sec. 7 — Saptapadi), void (Sec. 11) vs voidable (Sec. 12) marriages, divorce (Sec. 13), mutual consent (Sec. 13B — Amardeep Singh), and Art. 142 dissolution (Shilpa Sailesh).',
    'HMA 1955 applies to Hindus, Buddhists, Jains, and Sikhs (Sec. 2) and overrides inconsistent custom (Sec. 4). Sec. 5 sets 5 conditions: (i) monogamy, (ii) mental capacity, (iii) age (21 male / 18 female), (iv) outside prohibited degrees (unless custom), (v) outside sapinda relationship (3 gen mother / 5 gen father, unless custom). Sec. 7 mandates customary rites (Saptapadi completes marriage on 7th step; Tamil Nadu Sec. 7-A validates Self-Respect / Suyamariyathai marriages!). Sec. 11 VOID marriages: contravention of 5(i) bigamy, 5(iv) prohibited degrees, or 5(v) sapinda — void ab initio! Sec. 12 VOIDABLE marriages: impotence, mental incapacity (5(ii)), fraud/force, pre-marriage pregnancy by another. Sec. 16 grants LEGITIMACY to children of void/voidable marriages (entitled to parents’ property — Revanasiddappa, 2023!). Sec. 9 RCR; Sec. 10 Judicial Separation; Sec. 13 Fault Divorce (cruelty — Samar Ghosh 14 guidelines; desertion ≥2 yrs; conversion — Sarla Mudgal & Lily Thomas: conversion to Islam does NOT dissolve first Hindu marriage and second marriage is bigamy u/s 82 BNS!). Sec. 13B Mutual Consent: 1 yr separation + 6-month cooling-off period is DIRECTORY and waivable (Amardeep Singh, 2017); 5-Judge Bench in Shilpa Sailesh (2023) held SC can directly dissolve irretrievably broken marriages u/Art. 142! Sec. 14 bars divorce within 1 yr (exceptional hardship exception); Sec. 24 maintenance pendente lite; Sec. 25 permanent alimony; Sec. 28 appeal within 90 days.',
    [
      'Sec. 5 & 7: Monogamy, age 21/18, Saptapadi (7th step) + TN Sec. 7-A Suyamariyathai marriage',
      'Sec. 11 VOID (5(i), 5(iv), 5(v)) vs Sec. 12 VOIDABLE (impotence, 5(ii), fraud/force, pregnancy)',
      'Sec. 13B Mutual Consent: 6-month cooling-off period is DIRECTORY (Amardeep Singh, 2017)',
      'Art. 142 Irretrievable Breakdown: Supreme Court alone can grant (Shilpa Sailesh, 5-Judge Bench 2023)',
      'Conversion Bigamy: Sarla Mudgal (1995) & Lily Thomas (2000) — apostasy does NOT dissolve Hindu marriage',
      'Sec. 16 Legitimacy: Children of void/voidable marriages are legitimate (Revanasiddappa 2023: share in parents’ notional coparcenary share)'
    ],
    [
      'Sec. 14: No divorce petition within 1 year of marriage except exceptional hardship/depravity',
      'Sec. 23(1)(a): Party cannot take advantage of their own wrong'
    ],
    [
      'Child marriage violating Sec. 5(iii) (age 21/18) is NEITHER void u/s 11 NOR voidable u/s 12 HMA (voidable u/s 3 PCMA 2006!)'
    ],
    [
      'Judicial Separation (Sec. 10 — marriage subsists, cohabitation suspended) vs Divorce (Sec. 13 — marriage dissolved)',
      'Void Marriage (Sec. 11 — non-existent ab initio) vs Voidable Marriage (Sec. 12 — valid until annulled)'
    ],
    ['Sarla Mudgal (1995)', 'Lily Thomas (2000)', 'Samar Ghosh v. Jaya Ghosh (2007)', 'Naveen Kohli (2006)', 'Amardeep Singh v. Harveen Kaur (2017)', 'Shilpa Sailesh v. Varun Sreenivasan (2023)'],
    'A Hindu husband converts to Islam and marries a second woman without divorcing his first Hindu wife. Under Sarla Mudgal & Lily Thomas, the second marriage is void and punishable as bigamy u/s 17 HMA & Sec. 82 BNS.',
    [
      'Classifying child marriage (Sec. 5(iii)) as VOID u/s 11 HMA (it is NOT in Sec. 11 or 12 — it is voidable u/s 3 PCMA!)',
      'Thinking Family Courts can grant divorce for "irretrievable breakdown" (ONLY Supreme Court u/Art. 142 — Shilpa Sailesh!)'
    ],
    [
      'Void u/s 11 = 5(i), 5(iv), 5(v) | Voidable u/s 12 = Impotence, 5(ii), fraud/force, pregnancy',
      'Sec. 13B cooling-off (6m): Directory (Amardeep Singh); Sec. 28 HMA appeal: 90 days (30 days if Family Court u/s 19 FCA!)',
      'TN Sec. 7-A HMA: Validates Suyamariyathai / Self-Respect marriages'
    ],
    ['Distinguish void and voidable marriages u/Secs. 11–12 HMA and explain Amardeep Singh and Shilpa Sailesh on Sec. 13B & Art. 142.'],
    ['fam-exp-02', 'fam-exp-15'],
    ['fam-ba-01', 'fam-ba-02'],
    ['fam-case-07', 'fam-case-08', 'fam-case-09', 'fam-case-10', 'fam-case-11', 'fam-case-12'],
    'fam-mm-02',
    'fam-pm-01',
    'hindu-marriage-act'
  ),

  makeFamilyExplainer(
    'fam-exp-02',
    'statutory',
    'Hindu Succession Act, 1956: Sec. 6 Daughter Coparcenary (Vineeta Sharma) & Male Succession',
    'Secs. 2–13 HSA, 1956 (2005 Amendment)',
    'Sec. 6 (post-2005) confers equal birthright coparcenary status on daughters regardless of whether the father was alive on 9 September 2005 (Vineeta Sharma overruling Prakash v. Phulavati); Secs. 8–13 govern male intestate succession.',
    'The **Hindu Succession (Amendment) Act, 2005** (w.e.f. **9 September 2005**) transformed Mitakshara coparcenary u/s 6: a daughter of a coparcener becomes a **coparcener by birth** in her own right in the same manner as a son, with identical rights and liabilities (Sec. 6(1)), and survivorship is replaced by testamentary/intestate succession with **notional partition u/s 6(3)**. In the landmark 3-Judge Bench ruling **Vineeta Sharma v. Rakesh Sharma (2020) 9 SCC 1**, the Supreme Court OVERRULED *Prakash v. Phulavati (2016)* and held: (1) daughter’s coparcenary right is by **birth** — it is NOT necessary that the father coparcener be alive on 9 September 2005!; (2) statutory saving proviso protects ONLY partitions effected by a **registered partition deed** or **court decree** before **20 December 2004** (oral partition accepted only in exceptional cases with public documentary proof); (3) pending preliminary partition decrees must be adjusted (Ganduri Koteshwaramma, 2011). For separate property of a male Hindu dying intestate (Secs. 8–13): devolves in 4 tiers — **Class I heirs** (simultaneous — spouse, sons, daughters, mother, etc., Sec. 10), failing which **Class II heirs** (Entries I–IX, earlier entry excludes later), failing which **Agnates** (wholly through males), failing which **Cognates**.',
    [
      'Sec. 6 (w.e.f. 9 Sept 2005): Daughter is coparcener BY BIRTH with equal rights & liabilities',
      'Vineeta Sharma (2020): OVERRULED Prakash v. Phulavati — father need NOT be alive on 9 Sept 2005!',
      'Saving Cut-Off Date: Registered partition deed or court decree before 20 December 2004 (Sec. 6(5))',
      'Sec. 6(3): Survivorship abolished; notional partition computes deceased’s share for Class I division',
      'Secs. 8–13: Male intestate order = Class I → Class II → Agnates → Cognates → Escheat (Sec. 29)'
    ],
    [
      'Preliminary decree of partition can be modified before final decree to grant daughter’s equal share (Ganduri Koteshwaramma, 2011)'
    ],
    [
      'Registered partition deed or court decree finalized BEFORE 20 December 2004 cannot be reopened u/s 6(1) proviso'
    ],
    [
      'Prakash v. Phulavati (2016 — OVERRULED: required living father on 9 Sept 2005) vs Vineeta Sharma (2020 — BINDING: birthright regardless of father’s death!)',
      'Coparcenary Property (Sec. 6 notional partition) vs Separate/Self-Acquired Property (Sec. 8 direct Class I division)'
    ],
    ['Vineeta Sharma v. Rakesh Sharma (2020)', 'Danamma @ Suman Surpur v. Amar (2018)', 'Prakash v. Phulavati (2016 — Overruled)', 'Ganduri Koteshwaramma v. Chakiri Yanadi (2011)'],
    'A Hindu father dies in 1998 leaving coparcenary land, a widow, 1 son, and 1 daughter, with no partition before 20 Dec 2004. Under Vineeta Sharma (2020), the daughter gets an equal 1/3 coparcenary share + 1/9 Class I share (= 4/9 total), identical to the son!',
    [
      'Citing Prakash v. Phulavati (2016) as current law (expressly OVERRULED by Vineeta Sharma, 2020!)',
      'Confusing 9 September 2005 (commencement date) with 20 December 2004 (saved partition cut-off date)'
    ],
    [
      '2005 Amendment commencement: 9 Sept 2005 | Saved partition cut-off: 20 Dec 2004',
      'Vineeta Sharma (2020) overruled Prakash v. Phulavati (2016)',
      'Male intestate order (Sec. 8): Class I → Class II → Agnates → Cognates'
    ],
    ['Trace the judicial evolution of Sec. 6 HSA from Prakash v. Phulavati and Danamma to Vineeta Sharma v. Rakesh Sharma (2020).'],
    ['fam-exp-03', 'fam-exp-16'],
    ['fam-ba-03', 'fam-ba-04'],
    ['fam-case-01', 'fam-case-02', 'fam-case-03', 'fam-case-04'],
    'fam-mm-07',
    'fam-pm-02',
    'daughters-coparcenary-rights'
  ),

  makeFamilyExplainer(
    'fam-exp-03',
    'statutory',
    'Hindu Succession Act, 1956: Female Absolute Property (Sec. 14), Female Succession (Secs. 15–16) & Disqualifications',
    'Secs. 14–30 HSA, 1956',
    'Sec. 14(1) makes any property possessed by a female Hindu her absolute property (eliminating limited widow’s estate); Sec. 15–16 govern female intestate succession by source of property; Secs. 25–28 govern disqualifications.',
    'Section 14(1) is a watershed reform: any property possessed by a female Hindu (acquired before or after 1956) is held by her as **full owner** and NOT as a limited owner (V. Tulasamma v. Sesha Reddy, 1977 — property given in lieu of pre-existing maintenance right blossoms into full ownership u/s 14(1), whereas Sec. 14(2) applies only to a brand-new restricted grant!). Sec. 15(1) sets the general order for a female Hindu dying intestate: (a) sons, daughters & husband; (b) heirs of husband; (c) mother & father; (d) heirs of father; (e) heirs of mother. **CRITICAL SOURCE-BASED EXCEPTION — Sec. 15(2)**: If she dies WITHOUT issue (no son/daughter/children of pre-deceased child): (a) property inherited from her **father or mother** reverts to **heirs of her father**; (b) property inherited from her **husband or father-in-law** reverts to **heirs of her husband**! General Rules (Secs. 18–30): Full blood preferred to half blood (18); heirs take per capita as tenants-in-common (19); child in womb inherits if born alive (20); simultaneous deaths — younger presumed to survive elder (21); preferential right to buy (22); Secs. 23 & 24 REPEALED by 2005 Amendment!; **Sec. 25** murderer disqualified; **Sec. 26** convert’s descendants disqualified (NOT the convert himself!); **Sec. 28** disease/deformity does NOT disqualify; **Sec. 29** Escheat to Government; **Sec. 30** Testamentary succession (coparcener can WILL his undivided coparcenary interest!).',
    [
      'Sec. 14(1): Female Hindu holds property as ABSOLUTE OWNER (Tulasamma: maintenance grant → 14(1))',
      'Sec. 15(2) Source Rule (Childless Female): Parental inheritance → Father’s heirs | In-laws’ inheritance → Husband’s heirs',
      'Sec. 20 & 21: Child in womb inherits; Simultaneous death → younger presumed to survive elder',
      'Secs. 23 & 24: REPEALED by 2005 Amendment (female dwelling-house bar & remarrying widow bar removed!)',
      'Secs. 25 & 26: Murderer disqualified (25); Convert’s DESCENDANTS disqualified (26 — convert himself NOT disqualified!)',
      'Sec. 30: Coparcener may dispose of undivided coparcenary interest by Will'
    ],
    [
      'Under Sec. 27, a disqualified heir is treated as having died BEFORE the intestate'
    ],
    [
      'Sec. 14(2) preserves restricted estates ONLY where instrument creates a new title without any pre-existing right'
    ],
    [
      'Sec. 14(1) (pre-existing maintenance right → blossoms into absolute ownership) vs Sec. 14(2) (brand-new restricted gift/will)',
      'Sec. 26 Disqualification: Applies to DESCENDANTS of convert (unless Hindu at time succession opens), NOT to the convert himself (Caste Disabilities Removal Act, 1850)!'
    ],
    ['V. Tulasamma v. Sesha Reddy (1977)', 'Vineeta Sharma v. Rakesh Sharma (2020)'],
    'A childless Hindu widow dies intestate leaving agricultural land she inherited from her father. Under Sec. 15(2)(a) HSA, the land reverts to her FATHER’S heirs, NOT her deceased husband’s brothers.',
    [
      'Thinking a convert himself is disqualified u/s 26 HSA (ONLY his post-conversion descendants are disqualified!)',
      'Applying repealed Sec. 23 (dwelling-house partition bar on daughters) or repealed Sec. 24 (remarrying widow bar) — BOTH repealed in 2005!'
    ],
    [
      'Sec. 15(2): Childless female’s parental property → Father’s heirs; Husband’s property → Husband’s heirs',
      'Sec. 21: Simultaneous death → Younger survives elder',
      'Secs. 23 & 24: REPEALED in 2005 | Sec. 25: Murderer barred | Sec. 26: Convert’s descendants barred'
    ],
    ['Explain Sec. 14(1) vs Sec. 14(2) (V. Tulasamma) and the source-based reversion rule u/s 15(2) HSA.'],
    ['fam-exp-02', 'fam-exp-05'],
    ['fam-ba-04', 'fam-ba-05'],
    ['fam-case-01'],
    'fam-mm-08',
    'fam-pm-02',
    'female-hindu-succession'
  ),

  makeFamilyExplainer(
    'fam-exp-04',
    'statutory',
    'Hindu Minority and Guardianship Act, 1956 (HMGA) — Natural, Testamentary & De Facto Guardians',
    'Secs. 1–13 HMGA, 1956',
    'Defines natural guardians (Sec. 6 — Githa Hariharan read down "after" to mean "in the absence of"), restricts alienation of minor’s immovable property without Court permission (Sec. 8), bars de facto guardian alienation (Sec. 11), and makes Welfare Paramount (Sec. 13).',
    'HMGA 1956 supplements the Guardians and Wards Act, 1890 (Sec. 2). **Sec. 6 Natural Guardians**: (a) For a boy or unmarried girl — father, and "after" him the mother (custody of child **below 5 years** ordinarily with mother); in **Githa Hariharan v. Reserve Bank of India (1999)**, the SC read down "after" to mean **"in the absence of"** (not just after death — includes indifference, total apathy, or mutual arrangement!), upholding gender equality u/Arts. 14–15; (b) For an illegitimate child — mother, and after her the father; (c) For a married girl — husband (subject to PCMA/POCSO). **Sec. 8 Powers of Natural Guardian**: Cannot mortgage, charge, sell, gift, exchange, or lease >5 years (or >1 yr beyond majority) any immovable property of minor WITHOUT prior Court permission — alienation without permission is **VOIDABLE** at minor’s instance (Limitation: 3 years from attaining majority u/Art. 60 Limitation Act!). **Sec. 9 Testamentary Guardian**: Appointed by Will. **Sec. 10**: Minor cannot act as guardian of another minor’s property. **Sec. 11 De Facto Guardian**: Strictly BARRED from dealing with/disposing of minor’s property — alienation by a de facto guardian is **VOID AB INITIO**! **Sec. 12**: No court guardian for minor’s undivided joint-family interest managed by adult Karta (save HC). **Sec. 13**: **Welfare of the minor is the PARAMOUNT consideration**.',
    [
      'Sec. 6(a): Father & "after" him Mother — read down to "in the absence of" (Githa Hariharan, 1999); <5 yrs custody ordinarily with mother',
      'Sec. 8(2)-(3): Natural guardian’s unauthorised sale of minor’s immovable property is VOIDABLE (3 yrs from majority u/Art. 60)',
      'Sec. 11: Alienation by De Facto Guardian is VOID AB INITIO!',
      'Sec. 12: No court guardian for undivided coparcenary interest managed by Karta',
      'Sec. 13: Welfare of the minor is the PARAMOUNT consideration'
    ],
    [
      'Sec. 8(2) restriction applies ONLY to minor’s SEPARATE immovable property, NOT to Karta’s alienation of joint family property for legal necessity (Sri Narayan Bal)'
    ],
    [
      'Alienation by Natural Guardian without Court leave = VOIDABLE (Sec. 8(3)) vs Alienation by De Facto Guardian = VOID AB INITIO (Sec. 11)!'
    ],
    [
      'Natural Guardian (Sec. 6 — status by law) vs Testamentary Guardian (Sec. 9 — appointed by Will) vs De Facto Guardian (Sec. 11 — self-appointed, zero alienation power)'
    ],
    ['Githa Hariharan v. Reserve Bank of India (1999)', 'ABC v. State (NCT of Delhi) (2015)'],
    'An uncle (de facto guardian) sells a minor orphan’s land without court permission. Under Sec. 11 HMGA, the sale is VOID AB INITIO — unlike a father’s unauthorised sale u/s 8(3), which is merely voidable.',
    [
      'Calling a natural guardian’s unauthorised sale u/s 8(3) "void ab initio" (it is VOIDABLE! Only a de facto guardian’s sale u/s 11 is VOID!)',
      'Reading "after" in Sec. 6(a) literally as "only after father’s death" (overruled by Githa Hariharan!)'
    ],
    [
      'Sec. 6(a) "after" = "in the absence of" (Githa Hariharan 1999) | <5 yrs custody = Mother',
      'Sec. 8(3) Natural guardian unauthorised sale = VOIDABLE | Sec. 11 De facto sale = VOID',
      'Sec. 13 = Welfare of minor is paramount'
    ],
    ['Distinguish natural, testamentary, and de facto guardians under HMGA 1956, focusing on Sec. 6 (Githa Hariharan), Sec. 8, and Sec. 11.'],
    ['fam-exp-05', 'fam-exp-14'],
    ['fam-ba-06'],
    ['fam-case-05', 'fam-case-06'],
    'fam-mm-10',
    'fam-pm-03',
    'hindu-guardianship'
  ),

  makeFamilyExplainer(
    'fam-exp-05',
    'statutory',
    'Hindu Adoptions and Maintenance Act, 1956 (HAMA): Valid Adoption & Hindu Maintenance',
    'Secs. 5–28 HAMA, 1956 (2010 Amendment)',
    'Governs secular-statutory Hindu adoption (Secs. 6–17: capacity, 21-year age gap, irrevocability u/s 15, registered deed presumption u/s 16) and Hindu maintenance (Secs. 18–28: wife, widowed daughter-in-law, children, aged parents).',
    'HAMA 1956 codifies Adoption (Ch. II, Secs. 5–17) and Maintenance (Ch. III, Secs. 18–28). **Adoption Requisites (Sec. 6)**: (1) Capacity & right to take (Sec. 7 Male — wife’s consent mandatory; Sec. 8 Female — 2010 Amendment gave married women equal right with husband’s consent!); (2) Capacity to give (Sec. 9 — father/mother with other’s consent, or guardian with Court leave); (3) Person capable of being adopted (Sec. 10 — Hindu, not already adopted, unmarried unless custom, **under 15 years** unless custom); (4) Other Conditions (Sec. 11 — no living same-sex child/grandchild; **21 years age difference** if adopting opposite-sex child!; actual **giving and taking** — Datta Homam NOT essential!). **Sec. 12 Effects**: Adopted child severs all ties with birth family and becomes child of adoptive family from date of adoption (prior vested property not divested). **Sec. 15**: Valid adoption CANNOT be cancelled! **Sec. 16**: Rebuttable presumption of valid adoption for registered adoption deed. **Sec. 17**: Prohibits payment/reward for adoption. **Maintenance (Secs. 18–28)**: Sec. 18 Wife (7 grounds for separate residence + maintenance, e.g. desertion, cruelty, another wife living, conversion); Sec. 19 Widowed daughter-in-law from father-in-law (if unable to maintain herself from own/husband’s/parents’ estate & father-in-law has coparcenary property); Sec. 20 Children & aged/infirm parents; Sec. 24 Claimant must be Hindu (ceases on conversion).',
    [
      'Sec. 7 & 8 (2010 Amend.): Both married men & women can adopt with spouse’s consent',
      'Sec. 10: Adoptee must be Hindu, unmarried, and UNDER 15 YEARS (unless custom)',
      'Sec. 11: 21-year age gap mandatory for opposite-sex adoption; actual giving & taking essential (Datta Homam NOT mandatory)',
      'Sec. 12 & 15: Complete severance from birth family; valid adoption is IRREVOCABLE',
      'Secs. 18–20 & 24: Wife, widowed daughter-in-law (19), children & aged parents (20); claimant must remain Hindu (24)'
    ],
    [
      'Sec. 11(i)/(ii): Cannot adopt a son if adoptive parent has a living Hindu son/son’s son/son’s son’s son (same for daughter)'
    ],
    [
      'Custom may permit adopting a married person or a child aged ≥15 years u/s 10(iii)–(iv)'
    ],
    [
      'HAMA Adoption (Hindus only; full legal severance; no court order needed except guardian) vs JJ Act Adoption (secular; all religions; DM order u/s 61 JJ Act)',
      'HMA Sec. 24/25 Maintenance (ancillary to matrimonial proceeding) vs HAMA Sec. 18 Maintenance (independent substantive suit without divorce!)'
    ],
    ['Rajnesh v. Neha (2021)', 'Savitri v. Govind Singh Rawat (1985)'],
    'A 35-year-old unmarried Hindu man adopts a 16-year-old girl. Invalid on TWO counts: (1) child exceeds 15 years u/s 10(iv) (absent custom), and (2) age difference is only 19 years, violating the 21-year opposite-sex gap u/s 11(iii)!',
    [
      'Thinking Datta Homam ceremony is mandatory u/s 11 (Sec. 11 proviso expressly makes it OPTIONAL — actual giving & taking suffices!)',
      'Forgetting the 21-year opposite-sex age gap (Sec. 11(iii)/(iv)) and 15-year adoptee ceiling (Sec. 10(iv))'
    ],
    [
      'Adoptee age cap: <15 yrs (Sec. 10); Opposite-sex gap: ≥21 yrs (Sec. 11)',
      'Irrevocable: Sec. 15 | Registered deed presumption: Sec. 16 | No consideration: Sec. 17',
      'Widowed daughter-in-law maintenance: Sec. 19 HAMA'
    ],
    ['Explain the essential conditions and legal effects of a valid adoption u/Secs. 6–16 HAMA and compare Sec. 18 HAMA with Sec. 25 HMA.'],
    ['fam-exp-04', 'fam-exp-15'],
    ['fam-ba-07', 'fam-ba-08'],
    ['fam-case-19'],
    'fam-mm-09',
    'fam-pm-03',
    'adoption-under-hindu-law'
  ),

  makeFamilyExplainer(
    'fam-exp-06',
    'concept',
    'Muslim Law: Primary & Secondary Sources and Sunni vs Shia Schools',
    'Muslim Personal Law (Shariat) Application Act, 1937',
    'Rest on 4 Primary Sources (Quran, Sunnah/Hadith, Ijma, Qiyas) & Secondary Sources (Custom/Urf, Legislation, Precedent), divided into Sunni (Hanafi, Maliki, Shafi, Hanbali) and Shia (Ithna Ashari/Ja’fari, Ismaili, Zaidi) schools.',
    'Muslim personal law in India applies to Muslims via the **Muslim Personal Law (Shariat) Application Act, 1937** (Sec. 2 overrides contrary custom for intestate succession, marriage, dissolution, maintenance, dower, gifts, trusts, wakf — excluding agricultural land in several States). **Primary Sources**: (1) **Quran** (divine revelation, supreme source); (2) **Sunnah / Hadith** (traditions, sayings, and approvals of Prophet Muhammad); (3) **Ijma** (consensus of jurists); (4) **Qiyas** (analogical deduction — NOT accepted by Ithna Ashari Shia!). **Schools**: **Sunni** (majority in India — **Hanafi** school predominates; Shafi in Kerala/coastal TN; Maliki; Hanbali) vs **Shia** (Ithna Ashari / Ja’fari, Ismaili, Zaidi). Key exam-relevant **Sunni vs Shia legal differences**: (1) Witnesses in Marriage — Sunni requires 2 male (or 1 male + 2 female) witnesses; Shia requires NO witnesses for marriage (but requires 2 male witnesses for Talaq!); (2) Muta (temporary marriage) — Valid ONLY in Ithna Ashari Shia, VOID in Sunni; (3) Irregular (Fasid) Marriage — Recognized ONLY in Sunni (Shia has only Valid or Void); (4) Talaq under compulsion/intoxication — Valid in Hanafi (subject to Shamim Ara), VOID in Shia; (5) Inheritance — Sunni has 3 classes (Sharers, Residuaries, Distant Kindred) & excludes spouse from Radd; Shia divides by blood/affinity & allows Radd to husband/wife differently.',
    [
      '4 Primary Sources: Quran → Sunnah/Hadith → Ijma → Qiyas (Qiyas rejected by Ithna Ashari Shia)',
      'Shariat Act, 1937 Sec. 2: Overrides custom in marriage, divorce, dower, maintenance, gifts, wakf',
      'Sunni Schools: Hanafi (dominant in India), Shafi, Maliki, Hanbali | Shia: Ithna Ashari (Ja’fari), Ismaili, Zaidi',
      'Witness Inversion: Sunni needs witnesses for MARRIAGE (not Talaq); Shia needs witnesses for TALAQ (not Marriage)!'
    ],
    [
      'In India, a Muslim is presumed to be governed by the Sunni Hanafi school unless proved otherwise'
    ],
    [
      'Statutory enactments (DMMA 1939, MWA 1986, MWPRMA 2019, BNSS Sec. 144) override uncodified personal law rules'
    ],
    [
      'Sunni (Hanafi) vs Shia (Ithna Ashari): Witnesses (Marriage vs Talaq), Muta (Void vs Valid), Fasid Marriage (Yes vs No), Qiyas (Accepted vs Rejected)'
    ],
    ['Abdul Kadir v. Salima (1886)', 'Javed v. State of Haryana (2003)'],
    'A Sunni Hanafi Muslim marries without any witnesses present. Under Sunni law, absence of witnesses makes the marriage IRREGULAR (Fasid), whereas under Shia law it is completely VALID!',
    [
      'Forgetting the Witness Inversion: Sunni requires witnesses for Marriage; Shia requires 2 male witnesses for Talaq!',
      'Saying Muta (temporary marriage) is valid across all Muslim schools (valid ONLY in Ithna Ashari Shia!)'
    ],
    [
      '4 Primary Sources: Quran, Sunnah, Ijma, Qiyas',
      'Witness Rule: Sunni = Marriage needs 2 witnesses | Shia = Talaq needs 2 witnesses',
      'Muta & Fasid: Muta = Shia only | Fasid (Irregular) = Sunni only'
    ],
    ['Compare the sources and key legally relevant doctrinal differences between Sunni (Hanafi) and Shia (Ithna Ashari) schools in India.'],
    ['fam-exp-07', 'fam-exp-08'],
    ['fam-ba-09'],
    ['fam-case-17', 'fam-case-18'],
    'fam-mm-11',
    'fam-pm-04',
    'muslim-law-sources'
  ),

  makeFamilyExplainer(
    'fam-exp-07',
    'concept',
    'Muslim Marriage (Nikah), Valid/Irregular/Void Classification & Mehr (Dower)',
    'Uncodified Muslim Personal Law & Abdul Kadir v. Salima (1886)',
    'Nikah is a civil contract (Abdul Kadir v. Salima) requiring Ijab & Qubul in one sitting; classified into Sahih (Valid), Fasid (Irregular — Sunni only), and Batil (Void); Mehr is an absolute debt enforceable via Widow’s Retention Right.',
    'In **Abdul Kadir v. Salima (1886)**, Justice Mahmood defined Muslim marriage (Nikah) as a **civil contract** (with religious sanctity) for legalisation of intercourse and procreation of children. Essentials: Proposal (Ijab) & Acceptance (Qubul) in the **same meeting (Majlis)**, capacity (puberty presumed at 15 yrs; Option of Puberty / Khiyar-ul-Bulugh u/s 2(vii) DMMA 1939 for minor marriages before 15, exercised before 18), free consent, and (in Sunni law) 2 adult male (or 1 male + 2 female) witnesses. **3-Fold Sunni Classification**: (1) **Sahih (Valid)** — meets all conditions; (2) **Fasid (Irregular — Sunni only!)** — temporary bar (no witnesses, 5th wife, unlawful conjunction of two sisters, during iddat, non-Kitabia wife) — children are LEGITIMATE, no mutual inheritance; (3) **Batil (Void)** — permanent bar (consanguinity, affinity, fosterage) — void ab initio, children illegitimate. **Mehr (Dower)**: Sum/property payable by husband to wife as a mark of respect (NOT "consideration" for sale, though enforceable as an **unsecured debt**!). Types: **Specified** vs **Proper (Mahr-i-Misl)**; **Prompt (Mu’ajjal)** (payable immediately on demand — wife can refuse cohabitation before consummation until paid!) vs **Deferred (Mu’wajjal)** (payable on dissolution by death or divorce). **Widow’s Right of Retention**: A widow in lawful, peaceful possession of her deceased husband’s estate without force/fraud may retain possession until her unpaid dower debt is satisfied (non-transferable, no title, must account for profits).',
    [
      'Nikah = Civil contract (Abdul Kadir v. Salima): Ijab & Qubul in same sitting (Majlis)',
      'Sunni 3 Tiers: Sahih (Valid) | Fasid (Irregular — temporary bar; children LEGITIMATE) | Batil (Void — permanent bar)',
      'Option of Puberty (Khiyar-ul-Bulugh): Minor married before 15 may repudiate before 18 (unconsummated)',
      'Mehr Types: Prompt (on demand; right to refuse cohabitation pre-consummation) vs Deferred (on death/divorce)',
      'Widow’s Retention Right: Lawful peaceful possession of husband’s estate till unpaid dower cleared (unsecured debt)'
    ],
    [
      'Limitation to sue for Prompt Dower = 3 years from demand & refusal; Deferred Dower = 3 years from death/divorce (Limitation Act)'
    ],
    [
      'Shia law does NOT recognize Fasid (Irregular) marriage — a marriage is either Sahih (Valid) or Batil (Void)'
    ],
    [
      'Fasid (Irregular — curable bar, children legitimate, no mutual inheritance) vs Batil (Void — permanent bar, children illegitimate)',
      'Prompt Dower (payable on demand) vs Deferred Dower (payable on death/divorce)'
    ],
    ['Abdul Kadir v. Salima (1886)', 'Maina Bibi v. Chaudhri Vakil Ahmad (1925)'],
    'A Sunni Muslim marries his wife’s sister while his first wife is still alive (unlawful conjunction). Under Sunni law, the marriage is FASID (Irregular — curable by divorcing the first wife), and children born are legitimate.',
    [
      'Calling a marriage during Iddat or with a 5th wife "Batil (Void)" under Sunni law (it is FASID / Irregular!)',
      'Thinking Widow’s Right of Retention gives her ownership or right to sell the husband’s property (Maina Bibi: it is a personal possession right only!)'
    ],
    [
      'Nikah = Civil contract (Abdul Kadir v. Salima 1886)',
      'Fasid (Sunni only): No witnesses, 5th wife, unlawful conjunction, during iddat → children LEGITIMATE',
      'Prompt dower = on demand | Deferred dower = on death/divorce'
    ],
    ['Distinguish Sahih, Fasid, and Batil marriages under Sunni law and explain the nature and enforcement of Mehr including Widow’s Right of Retention.'],
    ['fam-exp-06', 'fam-exp-08'],
    ['fam-ba-10', 'fam-ba-11'],
    ['fam-case-17'],
    'fam-mm-12',
    'fam-pm-04',
    'muslim-marriage-mehr'
  ),

  makeFamilyExplainer(
    'fam-exp-08',
    'statutory',
    'Muslim Divorce: Talaq-e-Ahsan/Hasan, Triple Talaq Void (Shayara Bano & 2019 Act), Khula & DMMA 1939',
    'Shayara Bano (2017), MWPRMA 2019 & DMMA 1939',
    'Instant Triple Talaq (Talaq-e-Biddat) is VOID & unconstitutional (Shayara Bano 2017) and a cognizable crime (2019 Act); valid Talaq requires reasonable cause & reconciliation (Shamim Ara); wife has Khula, Mubarat, Talaq-e-Tafweez & 9 DMMA 1939 grounds.',
    'Divorce under Muslim law operates across four routes: **(1) By Husband (Talaq)**: **Talaq-e-Ahsan** (most approved — single pronouncement during Tuhr/purity + 3-month Iddat abstention; revocable during Iddat); **Talaq-e-Hasan** (approved — 3 pronouncements across 3 successive Tuhrs; irrevocable on 3rd); **Talaq-e-Biddat (Instant Triple Talaq)** — STRUCK DOWN as manifestly arbitrary & unconstitutional by 5-Judge Bench in **Shayara Bano v. Union of India (2017) 9 SCC 1** AND criminalised by the **Muslim Women (Protection of Rights on Marriage) Act, 2019** (Sec. 3: VOID & illegal; Sec. 4: up to **3 years imprisonment + fine**; Sec. 7: cognizable, compoundable at wife’s instance, bail only after hearing wife!). Further, in **Shamim Ara v. State of U.P. (2002)**, SC held Talaq cannot be proved by a mere plea in a written statement — it requires **reasonable cause** and **prior reconciliation attempt** by two arbiters! **(2) By Wife**: **Talaq-e-Tafweez** (delegated divorce); **Khula** (wife-initiated divorce with consideration/forgoing dower); **Lian** (false charge of adultery by husband). **(3) By Mutual Consent**: **Mubarat** (both spouses desire separation). **(4) Judicial Dissolution — Dissolution of Muslim Marriages Act, 1939 (Sec. 2)**: 9 grounds for Muslim wife (husband missing 4 yrs, failure to maintain 2 yrs, imprisonment ≥7 yrs, failure of marital obligations 3 yrs, impotence, insanity/leprosy/venereal disease 2 yrs, option of puberty, cruelty, any other valid ground). Note: **Ila** (vow of abstention 4m) & **Zihar** (injurious assimilation).',
    [
      'Talaq-e-Biddat (Triple Talaq): VOID (Shayara Bano, 2017) & Criminal Offence u/MWPRMA 2019 (up to 3 yrs + fine)',
      'Shamim Ara (2002): Valid Talaq MUST have reasonable cause + prior reconciliation by 2 arbiters (cannot be proved by mere pleading!)',
      'Talaq-e-Ahsan (1 pronouncement + Iddat) vs Talaq-e-Hasan (3 pronouncements across 3 Tuhrs)',
      'Khula (wife initiates with consideration) vs Mubarat (mutual consent)',
      'DMMA 1939 Sec. 2: 9 statutory judicial divorce grounds for Muslim wife (missing 4y, no maintenance 2y, jail ≥7y, cruelty, etc.)'
    ],
    [
      'Under Sec. 7 MWPRMA 2019, Magistrate CANNOT grant bail to a Triple Talaq accused without hearing the married Muslim woman'
    ],
    [
      'Under Sec. 4 DMMA 1939, apostasy (conversion) of a Muslim wife does NOT ipso facto dissolve her marriage (except conversion back to former faith if she was a convert)'
    ],
    [
      'Talaq-e-Ahsan (single pronouncement, revocable during Iddat) vs Talaq-e-Hasan (3 Tuhrs) vs Talaq-e-Biddat (VOID & CRIMINAL!)',
      'Khula (aversion from wife’s side; wife offers consideration) vs Mubarat (mutual aversion)'
    ],
    ['Shayara Bano v. Union of India (2017)', 'Shamim Ara v. State of U.P. (2002)'],
    'A husband sends "Talaq, Talaq, Talaq" via WhatsApp. Under Shayara Bano & Secs. 3–4 MWPRMA 2019, the marriage is NOT dissolved (completely void) and the husband faces up to 3 years imprisonment.',
    [
      'Thinking a husband can prove Talaq merely by stating in a Sec. 144 BNSS reply that he divorced his wife earlier (barred by Shamim Ara, 2002!)',
      'Forgetting bail u/s 7 MWPRMA 2019 requires prior hearing of the wife'
    ],
    [
      'Triple Talaq: Void (Shayara Bano 2017) + Crime up to 3 yrs (MWPRMA 2019 Secs. 3–4)',
      'Shamim Ara (2002): Reasonable cause + prior reconciliation mandatory for Talaq',
      'DMMA 1939 Sec. 2: Missing 4 yrs | No maintenance 2 yrs | Imprisonment ≥7 yrs'
    ],
    ['Examine the constitutional invalidation of Triple Talaq (Shayara Bano), the 2019 Act, and the procedural safeguards laid down in Shamim Ara.'],
    ['fam-exp-07', 'fam-exp-09'],
    ['fam-ba-11', 'fam-ba-12'],
    ['fam-case-13', 'fam-case-16'],
    'fam-mm-14',
    'fam-pm-05',
    'muslim-divorce'
  ),

  makeFamilyExplainer(
    'fam-exp-09',
    'statutory',
    'Muslim Maintenance: Shah Bano, 1986 Act (Danial Latifi) & Sec. 144 BNSS (Mohd. Abdul Samad 2024)',
    'MWA 1986 Secs. 3–4 & Sec. 144 BNSS (old Sec. 125 CrPC)',
    'A divorced Muslim woman is entitled to BOTH reasonable and fair provision for her entire future life (paid within Iddat u/s 3 of 1986 Act — Danial Latifi) AND independent secular maintenance u/s 144 BNSS (Mohd. Abdul Samad, 2024).',
    'The evolution of divorced Muslim women’s maintenance is a classic judiciary exam pillar: (1) **Mohd. Ahmed Khan v. Shah Bano Begum (1985)** (5-Judge Bench): Held Sec. 125 CrPC (now Sec. 144 BNSS) is a secular social-justice provision applying to ALL divorced wives, including Muslim women, beyond Iddat; (2) **Muslim Women (Protection of Rights on Divorce) Act, 1986**: Enacted post-Shah Bano; Sec. 3(1)(a) obliges husband to make a "reasonable and fair provision and maintenance" within Iddat; (3) **Danial Latifi v. Union of India (2001)** (5-Judge Constitution Bench): Upheld the 1986 Act by reading Sec. 3(1)(a) harmoniously with Arts. 14 & 21 — the husband’s liability to make **reasonable and fair provision** extends **BEYOND Iddat for her entire future life (until remarriage)**, only the *payment* must be made within Iddat!; (4) **Shabana Bano v. Imran Khan (2010)** & **Mohd. Abdul Samad v. State of Telangana (2024)**: Confirmed unequivocally that the 1986 Act does NOT extinguish Sec. 125 CrPC / **Sec. 144 BNSS** — a divorced Muslim woman has an **independent concurrent option** to claim secular maintenance u/s 144 BNSS before a Family Court / Magistrate!',
    [
      'Shah Bano (1985): Secular Sec. 125 CrPC / Sec. 144 BNSS applies to divorced Muslim women',
      'Danial Latifi (2001, 5-Judge Bench): "Reasonable & fair provision" u/s 3(1)(a) 1986 Act covers ENTIRE FUTURE LIFE (paid within Iddat)',
      'Shabana Bano (2010) & Mohd. Abdul Samad (2024): Divorced Muslim woman retains independent option u/s 144 BNSS (old CrPC 125)!',
      'Sec. 3(1)(b) 1986 Act: Maintenance for children up to 2 years (independent of child’s own right u/s 144 BNSS!)'
    ],
    [
      'If she invokes both 1986 Act and Sec. 144 BNSS, amounts awarded are adjusted to prevent double recovery (Rajnesh v. Neha)'
    ],
    [
      'Right to maintenance u/s 144 BNSS ceases upon her remarriage (or Sec. 144(4) grounds)'
    ],
    [
      'Iddat Period (3 lunar months / 3 menstrual cycles, or till delivery if pregnant) vs Lifetime Fair Provision (Danial Latifi)'
    ],
    ['Mohd. Ahmed Khan v. Shah Bano Begum (1985)', 'Danial Latifi v. Union of India (2001)', 'Shabana Bano v. Imran Khan (2010)', 'Mohd. Abdul Samad v. State of Telangana (2024)'],
    'A divorced Muslim woman files a Sec. 144 BNSS petition after her Iddat ends. Husband argues the 1986 Act bars Sec. 144 BNSS. Rejected under Danial Latifi, Shabana Bano, and Mohd. Abdul Samad (2024).',
    [
      'Claiming a Muslim husband’s financial liability ends completely after 3 months of Iddat (flatly rejected by 5-Judge Bench in Danial Latifi!)',
      'Saying the 1986 Act bars a divorced Muslim woman from invoking Sec. 144 BNSS (settled opposite in Mohd. Abdul Samad, 2024!)'
    ],
    [
      'Shah Bano (1985) → 1986 Act → Danial Latifi (2001) → Shabana Bano (2010) → Mohd. Abdul Samad (2024)',
      'Reasonable & fair provision = Entire future life (paid within Iddat)'
    ],
    ['Trace the constitutional trajectory of divorced Muslim women’s maintenance from Shah Bano to Danial Latifi and Mohd. Abdul Samad (2024).'],
    ['fam-exp-08', 'fam-exp-15'],
    ['fam-ba-12', 'fam-ba-19'],
    ['fam-case-14', 'fam-case-15', 'fam-case-24'],
    'fam-mm-19',
    'fam-pm-05',
    'muslim-maintenance'
  ),

  makeFamilyExplainer(
    'fam-exp-10',
    'concept',
    'Muslim Inheritance: Sharers, Residuaries, Aul, Radd & Sunni vs Shia Calculations',
    'Sunni (Hanafi) & Shia (Ithna Ashari) Law of Inheritance',
    'No birthright (nemo est haeres viventis); estate vests ONLY on death after funeral/debts/1/3rd Will; Sunni divides into 3 classes (Sharers, Residuaries, Distant Kindred) with Doctrines of Aul (increase) & Radd (return).',
    'Fundamental principles of Muslim Inheritance: (1) NO joint-family birthright or coparcenary — heir’s right arises ONLY on death; (2) NO distinction between ancestral and self-acquired, or movable and immovable property; (3) Max **1/3rd** of net estate may be bequeathed by Will (Wasiyat) to non-heirs without heirs’ consent; (4) **No Doctrine of Representation** in Sunni law (nearer excludes remoter — e.g., surviving son excludes predeceased son’s son!). **Sunni (Hanafi) 3 Classes**: (I) **Sharers (Ashab-ul-Faraiz — 12 Quranic heirs)**: Husband (`1/4` with children, `1/2` without), Wife (`1/8` with children, `1/4` without), Father (`1/6`), Mother (`1/6` with children, `1/3` without), Single Daughter (`1/2`), 2+ Daughters (`2/3`), etc.; (II) **Residuaries (Asaba)**: Take remainder after Sharers — Sons & Daughters together share residue in **2:1 ratio**; (III) **Distant Kindred (Zavil-Arham)**: Take only if no Sharers/Residuaries. **Doctrine of Aul (Increase)**: When sum of Quranic fractions > 1 (e.g., Husband `1/2` + 2 Full Sisters `2/3` = `7/6`), increase common denominator (`7`) so shares abate proportionately (`3/7` & `4/7`). **Doctrine of Radd (Return)**: When sum < 1 and NO residuary exists (e.g., Mother `1/6` + Daughter `1/2` = `4/6`), surplus `2/6` returns proportionately to Sharers — **EXCEPT Husband/Wife** (unless no other heir exists!). **Shia (Ithna Ashari)**: Only 2 classes (Heirs by Consanguinity in 3 groups & Affinity); NO Aul (shortfall falls ONLY on daughter/sister, NEVER on husband/wife/parents!).',
    [
      'No birthright & no ancestral/self-acquired distinction; Will capped at 1/3rd of net estate',
      'Sunni 3 Classes: Sharers (12 Quranic) → Residuaries (Asaba — 2:1 male:female) → Distant Kindred',
      'Doctrine of Aul (Sunni): Total shares > 1 → increase denominator to abate all shares proportionately',
      'Doctrine of Radd (Sunni): Total shares < 1 & no residuary → return surplus to non-spouse sharers',
      'Shia Distinction: NO Aul (shortfall borne by daughters/sisters only); nearer blood group excludes remoter'
    ],
    [
      'Use the inline Succession Share Calculator below to verify Hindu & Sunni Hanafi shares + Aul/Radd live!'
    ],
    [
      'Under Sunni law, Spouse does NOT participate in Radd if any other Sharer/Distant Kindred exists'
    ],
    [
      'Hindu Succession (birthright in coparcenary, representation for predeceased son’s branch) vs Muslim Inheritance (no birthright, no representation in Sunni, 1/3rd Will cap)'
    ],
    ['Abdul Kadir v. Salima (1886)'],
    'A Sunni Muslim woman dies leaving Husband (1/2) and 2 Full Sisters (2/3). Sum = 3/6 + 4/6 = 7/6 > 1. Applying Doctrine of Aul, denominator increases to 7: Husband gets 3/7 and 2 Full Sisters share 4/7.',
    [
      'Giving a Sunni Spouse a share in Radd when Mother or Daughter is alive (Spouse is excluded from Radd!)',
      'Applying Doctrine of Aul under Shia law (Shia law rejects Aul — shortfall falls on daughter/sister!)'
    ],
    [
      'Spouse Shares: Husband 1/2 (no child) or 1/4 | Wife 1/4 (no child) or 1/8',
      'Aul = Sum > 1 (proportionate reduction) | Radd = Sum < 1 & no residuary (return to non-spouse sharers)',
      'Muslim Will cap = 1/3rd of net estate (after funeral & debts)'
    ],
    ['Work out two Sunni Hanafi inheritance problems illustrating Doctrine of Aul and Doctrine of Radd, and contrast with Shia law.'],
    ['fam-exp-06', 'fam-exp-11'],
    ['fam-ba-13'],
    ['fam-case-17'],
    'fam-mm-15',
    'fam-pm-06',
    'muslim-inheritance'
  ),

  makeFamilyExplainer(
    'fam-exp-11',
    'statutory',
    'Muslim Gifts (Hiba, Marz-ul-Maut) & Waqf Law (Waqf Act, 1995 & Statutory Amendments)',
    'Hiba (TPA Sec. 129 Exemption) & Waqf Act, 1995 (Amended 2013 & 2025)',
    'Hiba (oral gift exempt from TPA Sec. 123 registration u/s 129) requires 3 pillars (Ijab, Qubul, Delivery of Possession); Marz-ul-Maut gift is capped at 1/3rd; Waqf is permanent religious/charitable dedication administered by Mutawalli & Waqf Board.',
    '**Hiba (Muslim Gift)**: Exempt from Sec. 123 TPA writing/registration u/s **129 TPA** (Hafeeza Bibi v. Shaikh Farid, 2011: an oral Hiba or unregistered memorandum recording a past oral gift is valid!). Three mandatory essentials: (1) **Declaration (Ijab)** by donor; (2) **Acceptance (Qubul)** by donee; (3) **Delivery of Possession (Qabza)** (actual or constructive). **Conditional Gift**: Under Sunni law, if a condition is attached to a Hiba (e.g., life estate / restraint on alienation), the **GIFT IS VALID and the CONDITION IS VOID**! **Marz-ul-Maut (Death-bed Gift)**: Combines gift + will — requires delivery of possession AND is restricted to the **1/3rd testamentary limit** (cannot favour an heir without other heirs’ consent). **Waqf**: Permanent dedication of property by a person (**Wakif**) for pious, religious, or charitable purposes; property vests in God (irrevocable, inalienable, perpetual) and is managed by a **Mutawalli** (manager, NOT owner!). Regulated by the **Waqf Act, 1995** (amended in 2013 and substantially amended by the **Waqf (Amendment) Act, 2025 / UMEED Act** — covering Waqf registration/portal, Board/Tribunal composition, Sec. 40 omission, and judicial review; verify latest Supreme Court interim/final orders on 2025 Amendment!).',
    [
      '3 Essentials of Hiba: Declaration (Ijab) + Acceptance (Qubul) + Delivery of Possession (Qabza)',
      'Sec. 129 TPA: Oral Hiba valid without registration (Hafeeza Bibi, 2011)',
      'Conditional Hiba (Sunni): Gift is VALID, condition is VOID',
      'Marz-ul-Maut: Death-bed gift requires possession delivery AND obeys 1/3rd Will cap',
      'Waqf: Permanent, irrevocable dedication; Mutawalli is manager (not owner); governed by Waqf Act, 1995 & 2013/2025 Amendments'
    ],
    [
      'Hiba-bil-Iwaz (gift for consideration — operates as sale) & Hiba-ba-Shart-ul-Iwaz (gift with stipulation for return)'
    ],
    [
      'Revocation of Hiba is barred once possession is delivered to blood relative within prohibited degrees, spouse, or property is alienated/destroyed'
    ],
    [
      'Hindu/TPA Gift (Sec. 123 — registered deed mandatory for immovable property) vs Muslim Hiba (Sec. 129 TPA — oral + possession valid!)'
    ],
    ['Hafeeza Bibi v. Shaikh Farid (2011)'],
    'A Muslim father orally gifts his house to his daughter, who accepts and takes the keys, and later signs an unregistered memo recording the gift. Valid Hiba u/s 129 TPA & Hafeeza Bibi (2011).',
    [
      'Saying an oral Muslim gift of immovable property is invalid for lack of registration u/s 123 TPA (exempt u/s 129 TPA!)',
      'Calling a Mutawalli the owner/trustee with title to Waqf property (Mutawalli is strictly a manager!)'
    ],
    [
      'Hiba 3 essentials: Declaration + Acceptance + Delivery of Possession (Sec. 129 TPA exempt)',
      'Marz-ul-Maut: Delivery of possession + 1/3rd cap',
      'Waqf: Permanent/irrevocable; Mutawalli = Manager (verify 2025 Waqf Amendment judicial status)'
    ],
    ['Explain the 3 essentials of Hiba, Marz-ul-Maut restrictions, and the statutory role of Mutawalli and Waqf Tribunals.'],
    ['fam-exp-10', 'fam-exp-16'],
    ['fam-ba-14'],
    ['fam-case-17'],
    'fam-mm-16',
    'fam-pm-06',
    'hiba-and-wakf'
  ),

  makeFamilyExplainer(
    'fam-exp-12',
    'statutory',
    'Special Marriage Act, 1954: Secular Civil Marriage, 30-Day Notice & Succession Effect',
    'Secs. 4–10, 15, 19–21A, 24–28 & 36–39 SMA, 1954',
    'Secular marriage statute permitting inter-faith or intra-faith civil marriages before a Marriage Officer after 30-day notice (Sec. 5); Sec. 21 applies Indian Succession Act, 1925 (except Hindu-Hindu marriages saved by Sec. 21A!).',
    'SMA 1954 enables any two persons (irrespective of religion) to marry or register an existing marriage (Sec. 15). **Conditions (Sec. 4)**: Monogamy, mental capacity, age (21 male / 18 female), outside degrees of prohibited relationship. **Procedure (Secs. 5–13)**: Written notice to Marriage Officer of district where either party resided ≥30 days (Sec. 5) → 30-day publication/objection window (Secs. 6–8) → Declaration & solemnisation before Marriage Officer + 3 witnesses (Secs. 11–12) → Marriage Certificate (Sec. 13 — conclusive evidence!). **Crucial Succession Effect (Secs. 19–21A)**: Under Sec. 19, a Hindu marrying under SMA is deemed severed from the undivided Hindu joint family, and under **Sec. 21** succession to property is governed by the **Indian Succession Act, 1925** — **CRITICAL EXCEPTION (Sec. 21A, inserted 1976)**: Where BOTH spouses are Hindus (or Buddhist/Jain/Sikh), Sec. 19 severance & Sec. 21 do NOT apply, and **Hindu Succession Act, 1956** continues to govern! Matrimonial remedies mirror HMA: RCR (22), Judicial Separation (23), Void (24), Voidable (25), Divorce (27), Mutual Consent (28 — 1 yr separation + 6m–18m motion), Alimony (36–37), Appeal within 90 days (39; 30d if Family Court).',
    [
      'Sec. 4–5: Monogamy, 21/18 age, 30-day prior notice to Marriage Officer',
      'Sec. 12–13: Solemnisation with 3 witnesses; Certificate is conclusive proof',
      'Sec. 21: Indian Succession Act, 1925 governs succession of SMA spouses',
      'Sec. 21A (1976): Exception — if BOTH spouses are Hindu/Buddhist/Jain/Sikh, HSA 1956 continues to apply!',
      'Secs. 24–28: Void (24), Voidable (25), Divorce (27), Mutual Consent (28)'
    ],
    [
      'Existing religious marriage can be registered under Ch. III (Sec. 15) SMA if conditions satisfied'
    ],
    [
      'Sec. 21A saves Hindu Succession Act ONLY when both parties are Hindu/Buddhist/Jain/Sikh (not in Hindu-Muslim or Hindu-Christian SMA marriages!)'
    ],
    [
      'HMA 1955 (Hindus only; Saptapadi; HSA applies) vs SMA 1954 (Any religion; 30-day notice + 3 witnesses; ISA 1925 applies unless Sec. 21A)'
    ],
    ['Lata Singh v. State of U.P. (2006)', 'Shafin Jahan v. Asokan K.M. (2018)'],
    'A Hindu man and a Christian woman marry under the Special Marriage Act, 1954. Because both are not Hindu, Sec. 21A does NOT apply — succession to their estate is governed by the Indian Succession Act, 1925.',
    [
      'Forgetting Sec. 21A (thinking two Hindus marrying under SMA lose HSA 1956 succession rights!)',
      'Confusing SMA witnesses (3 witnesses u/s 11–12) with Sunni Muslim witnesses (2 witnesses)'
    ],
    [
      'Notice period: 30 days (Sec. 5) | Witnesses: 3 (Sec. 12)',
      'Sec. 21 = Indian Succession Act, 1925 | Sec. 21A = Hindu-Hindu exception (HSA 1956)',
      'Mutual Consent Divorce: Sec. 28 SMA'
    ],
    ['Explain the procedure for solemnisation under SMA 1954 and the succession consequences of Secs. 19, 21, and 21A.'],
    ['fam-exp-01', 'fam-exp-13'],
    ['fam-ba-15'],
    ['fam-case-08'],
    'fam-mm-17',
    'fam-pm-07',
    'special-marriage-act'
  ),

  makeFamilyExplainer(
    'fam-exp-13',
    'statutory',
    'Indian Christian Marriage Act, 1872 & Divorce Act, 1869 (Post-2001 Amendment)',
    'ICMA 1872 & Divorce Act 1869 (Secs. 10, 10A, 18–19, 36–37)',
    'ICMA 1872 regulates Christian marriage solemnisation (Sec. 5 authorised ministers/registrars); Divorce Act 1869 (reformed 2001) provides uniform fault divorce (Sec. 10), mutual consent (Sec. 10A), nullity (Sec. 19), and maintenance.',
    '**Indian Christian Marriage Act, 1872**: Applies where at least ONE party is Christian (Sec. 4). Sec. 5 lists 5 categories of authorised persons to solemnise (episcopally ordained minister, Church of Scotland clergyman, licensed minister, Marriage Registrar, licensed person for Indian Christians). Sec. 60 prescribes conditions for Indian Christians (age 21/18, monogamy, 2 credible witnesses). **Divorce Act, 1869 (radically amended by Act 51 of 2001)**: Removed discriminatory gender-unequal grounds (where earlier a Christian wife had to prove adultery PLUS cruelty/desertion!). **Sec. 10** now gives BOTH husband and wife equal fault grounds (adultery, conversion, 2-yr unsoundness/leprosy/venereal disease, 7-yr absence, refusal to consummate, 2-yr desertion, cruelty). **Sec. 10A (inserted 2001)**: Divorce by **Mutual Consent** (statute says 2 years’ separation — read down to **1 year** by Kerala/Karnataka/Bombay High Courts to match HMA/SMA!). **Secs. 18–19**: Nullity (impotence, prohibited degrees, lunacy, bigamy, consent by force/fraud). **Secs. 22 & 32**: Judicial Separation & RCR. **Secs. 36–37**: Alimony pendente lite (1/5th cap REMOVED in 2001!) & Permanent Alimony. **Sec. 55**: Appeals.',
    [
      'ICMA 1872 Sec. 4–5: Applies if at least one party is Christian; 5 authorised categories to solemnise',
      'Divorce Act 1869 Sec. 10 (2001 Amend.): Equal fault grounds for husband & wife (removed old double standard)',
      'Sec. 10A: Mutual consent divorce (2-yr statutory period read down to 1 yr by High Courts)',
      'Secs. 36–37 (2001): Removed archaic 1/5th net-income ceiling on interim alimony'
    ],
    [
      'Under 2001 Amendment, High Court confirmation of District Court nullity/divorce decrees (old Sec. 17) was ABOLISHED!'
    ],
    [
      'Divorce Act Sec. 10(2) gives a Christian wife an additional ground if husband is guilty of rape, sodomy, or bestiality'
    ],
    [
      'Pre-2001 Divorce Act (HC confirmation needed; wife needed adultery + cruelty; 1/5th alimony cap) vs Post-2001 Divorce Act (equal grounds, Sec. 10A mutual consent, no HC confirmation)'
    ],
    ['Ammini E.J. v. Union of India (1995)', 'Saumya Ann Thomas v. Union of India (2010)'],
    'A Christian couple separated for 14 months files for mutual consent divorce u/s 10A Divorce Act. Following Saumya Ann Thomas (reading down 2 yrs to 1 yr u/Art. 14), the Family Court entertains the petition.',
    [
      'Stating District Court Christian divorce decrees still require High Court confirmation (old Sec. 17 confirmation was ABOLISHED in 2001!)',
      'Citing the repealed 1/5th income cap on Sec. 36 interim alimony'
    ],
    [
      'ICMA 1872 Sec. 4: Applies if ≥1 party is Christian',
      'Divorce Act 2001 reforms: Equal Sec. 10 grounds, Sec. 10A mutual consent, abolished Sec. 17 HC confirmation & 1/5th cap'
    ],
    ['Summarize the gender-justice reforms brought by the Indian Divorce (Amendment) Act, 2001.'],
    ['fam-exp-12', 'fam-exp-14'],
    ['fam-ba-16'],
    ['fam-case-06'],
    'fam-mm-17',
    'fam-pm-07',
    'christian-marriage-divorce'
  ),

  makeFamilyExplainer(
    'fam-exp-14',
    'statutory',
    'Family Courts Act, 1984 (Secs. 7–19) & Guardians and Wards Act, 1890 (GWA)',
    'Secs. 7–13 & 19 FCA, 1984 & Secs. 7, 17, 25 GWA, 1890',
    'Family Courts exercise exclusive civil/maintenance jurisdiction (Secs. 7–8), prioritize conciliation (Sec. 9), relax strict Evidence Act rules (Sec. 14), restrict lawyers as of right (Sec. 13), and provide 30-day HC appeal (Sec. 19); GWA 1890 is the secular guardianship code (ABC v. State).',
    '**Family Courts Act, 1984**: **Sec. 7(1)** Explanation confers exclusive jurisdiction over 7 civil family suits (nullity/divorce/RCR/JS, declaration of marital status, property between spouses, injunction in marital circumstances, legitimacy, maintenance, guardianship/custody) AND **Sec. 7(2)** confers Magistrate powers for **Sec. 144 BNSS (old CrPC 125)** maintenance! **Sec. 8**: Bars ordinary Civil Courts & Magistrates where a Family Court is established. **Sec. 9**: Mandatory duty of Family Court to endeavour **settlement/conciliation** in the first instance. **Sec. 10**: CPC applies to civil suits & BNSS/CrPC to maintenance, subject to Family Court’s own procedure. **Sec. 11**: In camera proceedings if court desires or either party requests. **Sec. 13**: No party is entitled **as of right** to legal representation (amicus curiae / court permission allowed). **Sec. 14**: Family Court may receive ANY document/statement assisting dispute resolution even if not strictly admissible under BSA/IEA! **Sec. 19**: Appeal from final judgment/order (NOT interlocutory order or consent decree!) lies to a **Division Bench of the High Court** within **30 days** (note: 30 days u/s 19 FCA overrides 90 days u/s 28 HMA for Family Court decrees!). **Guardians and Wards Act, 1890 (GWA)**: Secular guardianship statute applying to all religions. **Sec. 7 & 17**: Welfare of minor is paramount; in **ABC v. State (NCT of Delhi) (2015)**, SC held an **unwed Christian mother** can be appointed sole guardian u/s 7 GWA without mandatory notice to the uninvolved biological father u/s 11!',
    [
      'Sec. 7 & 8 FCA: Exclusive jurisdiction over 7 civil family suits + Sec. 144 BNSS maintenance; bars Civil Courts',
      'Sec. 9 & 11 FCA: Mandatory conciliation duty; in camera proceedings on request',
      'Sec. 13 & 14 FCA: No lawyer as of right (court leave); relaxed evidence admissibility u/s 14',
      'Sec. 19 FCA: Appeal within 30 DAYS to High Court Division Bench (NO appeal on interlocutory order or consent decree!)',
      'GWA 1890 Secs. 7 & 17: Secular welfare test; ABC v. State (2015) protects unwed mother’s sole guardianship'
    ],
    [
      'Under Sec. 19(4) FCA, against a Family Court Sec. 144 BNSS (CrPC 125) maintenance order, REVISION (not appeal) lies to the High Court!'
    ],
    [
      'Interlocutory orders (like Sec. 24 HMA interim maintenance) are NOT appealable u/s 19(1) FCA (challenged u/Art. 227 Constitution)'
    ],
    [
      'HMA Sec. 28 Appeal (90 days — Sub-Court/District Court decrees) vs FCA Sec. 19(1) Appeal (30 days — Family Court decrees to HC Division Bench!)',
      'HMGA 1956 (Hindus only) vs GWA 1890 (Secular — all communities)'
    ],
    ['ABC v. State (NCT of Delhi) (2015)', 'Githa Hariharan v. RBI (1999)'],
    'A spouse aggrieved by a Family Court divorce decree files an appeal in the Madras High Court on Day 65 citing Sec. 28 HMA (90 days). Time-barred — Sec. 19(3) Family Courts Act (30 days) prevails over Sec. 28 HMA for Family Court decrees!',
    [
      'Applying 90-day HMA appeal limitation to Family Court decrees (Sec. 19(3) FCA fixes 30 DAYS!)',
      'Saying an appeal lies u/s 19(1) FCA against an interlocutory order or consent decree (expressly barred!)'
    ],
    [
      'FCA Sec. 7 = Exclusive jurisdiction | Sec. 9 = Conciliation | Sec. 13 = No lawyer as of right | Sec. 14 = Relaxed evidence',
      'FCA Sec. 19 = 30-day appeal to HC Division Bench (no interlocutory/consent appeal)',
      'ABC v. State (2015) = Unwed mother sole guardianship u/GWA without father notice'
    ],
    ['Analyse Secs. 7, 9, 13, 14, and 19 of the Family Courts Act, 1984 and the Supreme Court’s ruling in ABC v. State (NCT of Delhi).'],
    ['fam-exp-04', 'fam-exp-15'],
    ['fam-ba-17', 'fam-ba-18'],
    ['fam-case-06'],
    'fam-mm-18',
    'fam-pm-08',
    'family-courts-gwa'
  ),

  makeFamilyExplainer(
    'fam-exp-15',
    'concept',
    'Maintenance Law Integration & Comparison Centre (Rajnesh v. Neha Guidelines)',
    'HMA 24/25, HAMA 18–20, BNSS 144 (CrPC 125), MWA 1986, PWDVA 20 & SMA 36–37',
    'Unifies all 6 Indian maintenance statutes under the binding Rajnesh v. Neha (2021) framework: mandatory Affidavit of Disclosure of Assets & Liabilities, maintenance payable from DATE OF APPLICATION, and set-off across overlapping orders.',
    'Indian law provides 6 overlapping maintenance remedies: (1) **Sec. 144 BNSS (old CrPC 125)**: Secular, summary remedy before Magistrate/Family Court for wife (incl. divorced), minor/disabled children, aged parents; (2) **HMA Secs. 24–25**: Gender-neutral (husband OR wife!) interim & permanent maintenance ancillary to HMA proceedings; (3) **HAMA Secs. 18–20**: Substantive Hindu maintenance without filing divorce (wife, widowed daughter-in-law, children, aged parents); (4) **MWA 1986 Sec. 3**: Divorced Muslim woman’s reasonable & fair provision (Danial Latifi) + concurrent Sec. 144 BNSS (Mohd. Abdul Samad 2024); (5) **PWDVA Sec. 20**: Monetary relief in domestic violence proceedings (civil); (6) **SMA Secs. 36–37**: Wife’s alimony in SMA proceedings. **LANDMARK UNIFICATION — Rajnesh v. Neha (2021) 2 SCC 324** (reaffirming *Kusum Sharma*, *Savitri v. Govind Singh Rawat*, *Bhuwan Mohan Singh*): (a) **Overlapping Jurisdiction**: Claimant MUST disclose all prior maintenance proceedings; subsequent court must **ADJUST / SET OFF** earlier award (no double recovery); (b) **Mandatory Affidavit of Disclosure of Assets & Liabilities** by BOTH parties; (c) **Date of Commencement**: Maintenance MUST be awarded from the **DATE OF FILING THE APPLICATION** (not date of order!); (d) **Enforcement**: Enforceable as a money decree u/CPC, Sec. 144(3) BNSS, striking off defence, or civil detention. Note also **Badshah v. Urmila Badshah Godse (2014)**: A second wife duped by a husband who suppressed his first marriage IS entitled to Sec. 125 CrPC / Sec. 144 BNSS maintenance!',
    [
      'Rajnesh v. Neha (2021): Mandatory Asset/Liability Disclosure Affidavit + Adjustment/Set-Off across statutes',
      'Date of Commencement: Maintenance awarded from DATE OF APPLICATION (Rajnesh v. Neha)',
      'Gender Neutrality: HMA Secs. 24–25 allow EITHER spouse (husband or wife) to claim; BNSS 144 / HAMA 18 / SMA 36–37 protect wife',
      'Badshah v. Urmila (2014): Purposive interpretation grants maintenance to duped second wife',
      'Savitri v. Govind Singh Rawat (1985): Implied power to grant interim maintenance u/CrPC 125 (now codified in Sec. 144 BNSS)'
    ],
    [
      'Under Sec. 144(1) BNSS, interim maintenance application must be decided within 60 days'
    ],
    [
      'Under Sec. 144(4) BNSS, wife disentitled if living in adultery, refusing to live without sufficient cause, or living separately by mutual consent'
    ],
    [
      'HMA Secs. 24–25 (ancillary to matrimonial petition; gender-neutral) vs HAMA Sec. 18 (independent substantive suit; Hindu wife only) vs BNSS Sec. 144 (secular summary remedy; all religions)'
    ],
    ['Rajnesh v. Neha (2021)', 'Savitri v. Govind Singh Rawat (1985)', 'Badshah v. Urmila Badshah Godse (2014)', 'Bhuwan Mohan Singh v. Meena (2015)', 'Kusum Sharma v. Mahinder Kumar Sharma (2020)'],
    'A wife obtains ₹10,000/month u/s 20 PWDVA and then seeks ₹18,000/month u/s 144 BNSS. Under Rajnesh v. Neha (2021), the Family Court must adjust/set off the ₹10,000 PWDVA award and award only the ₹8,000 difference from the date of application.',
    [
      'Awarding maintenance from the date of the final order instead of date of application (contrary to Rajnesh v. Neha!)',
      'Saying a husband can claim maintenance u/s 144 BNSS (Sec. 144 covers wife/children/parents; ONLY HMA Secs. 24–25 are gender-neutral!)'
    ],
    [
      'Rajnesh v. Neha (2021): Date of Application + Disclosure Affidavit + Set-Off',
      'Gender-neutral maintenance: HMA Secs. 24–25 ONLY',
      'Duped second wife protected: Badshah v. Urmila (2014)'
    ],
    ['Synthesize the 4 binding guidelines in Rajnesh v. Neha (2021) and compare maintenance across HMA, HAMA, BNSS Sec. 144, PWDVA, and MWA 1986.'],
    ['fam-exp-09', 'fam-exp-14'],
    ['fam-ba-19'],
    ['fam-case-19', 'fam-case-20', 'fam-case-21', 'fam-case-22', 'fam-case-23', 'fam-case-25', 'fam-case-26'],
    'fam-mm-19',
    'fam-pm-09',
    'maintenance-comparison'
  ),

  makeFamilyExplainer(
    'fam-exp-16',
    'concept',
    'Comparative Personal Law Centre (14 Comparisons) & Family Law Weakness Analysis',
    'Master Comparative Matrix: Hindu vs Muslim vs Secular Personal Laws',
    'Side-by-side mastery of all 14 personal law distinctions (marriage, void/voidable, adoption/guardianship, succession/inheritance, dower, divorce, maintenance) and the 8 high-frequency Family Law exam traps.',
    'All 14 mandatory personal law comparisons for TN Civil Judge Prelims & Mains: (1) **Hindu vs Muslim Marriage**: Sacrament + statutory contract (HMA — monogamous) vs Civil contract (Nikah — polygamous up to 4); (2) **Void vs Voidable**: Non-existent ab initio (Sec. 11 HMA / Batil) vs Valid until annulled (Sec. 12 HMA / Sec. 3 PCMA); (3) **Judicial Separation vs Divorce**: Subsists marriage (Sec. 10) vs Dissolves marriage (Sec. 13); (4) **Mutual Consent vs Contested Divorce**: No fault needed (Sec. 13B — Amardeep Singh) vs Fault grounds (Sec. 13); (5) **RCR vs Other Remedies**: Restores cohabitation (Sec. 9 — Saroj Rani upheld) vs Separates/dissolves; (6) **Hindu Adoption vs Muslim Guardianship**: HAMA full legal severance vs No Islamic adoption (only Kafalah/guardianship; JJ Act 2015 secular adoption open to Muslims — Shabnam Hashmi, 2014!); (7) **Hindu Succession vs Muslim Inheritance**: Birthright coparcenary + representation vs No birthright + no representation + 1/3rd Will cap; (8) **Coparcenary vs Separate Property**: Sec. 6 notional partition vs Sec. 8 direct Class I; (9) **Natural vs Testamentary Guardian**: By law (Sec. 6) vs By Will (Sec. 9); (10) **Prompt vs Deferred Dower**: On demand vs On death/divorce; (11) **Talaq-e-Ahsan vs Hasan**: 1 pronouncement + Iddat vs 3 Tuhrs; (12) **Khula vs Mubarat**: Wife-initiated w/ consideration vs Mutual aversion; (13) **HMA vs HAMA Maintenance**: Ancillary & gender-neutral vs Independent & Hindu wife; (14) **BNSS 144 vs Personal Law Maintenance**: Secular summary vs Personal substantive (adjusted u/Rajnesh v. Neha).',
    [
      '8 Weakness Traps Fixed: (1) Void vs Voidable HMA; (2) Vineeta Sharma vs overruled Phulavati; (3) Natural (voidable) vs De Facto (void) guardian; (4) Sunni Radd excludes spouse / Shia rejects Aul; (5) Prompt vs Deferred Mehr; (6) FCA 30d vs HMA 90d appeal; (7) Rajnesh date of application; (8) Shamim Ara Talaq proof',
      'Secular Adoption for Muslims: Shabnam Hashmi v. Union of India (2014) — JJ Act adoption is optional secular law open to all religions'
    ],
    [
      'Always verify whether a personal law question tests uncodified personal law or an overriding statute (HMA, HSA, MWPRMA 2019, FCA, BNSS 144)'
    ],
    [
      'Never equate personal laws — cite the exact statutory section or school rule (Sunni Hanafi vs Shia Ithna Ashari)'
    ],
    [
      'HAMA Adoption (Hindus only) vs JJ Act Adoption (Secular — open to Muslims & Christians too, Shabnam Hashmi 2014)'
    ],
    ['Vineeta Sharma (2020)', 'Shayara Bano (2017)', 'Danial Latifi (2001)', 'Rajnesh v. Neha (2021)', 'Shabnam Hashmi v. Union of India (2014)'],
    'A Muslim couple wishes to legally adopt an orphan child with full inheritance rights. Under Muslim personal law, adoption is not recognized, BUT under Shabnam Hashmi (2014) & JJ Act 2015, they can validly adopt secularly!',
    [
      'Saying a Muslim couple can NEVER legally adopt a child in India (they CAN under the secular JJ Act, 2015 — Shabnam Hashmi, 2014!)',
      'Confusing Sunni witness rule (marriage) with Shia witness rule (divorce)'
    ],
    [
      'Shabnam Hashmi (2014): JJ Act secular adoption open to all religions',
      'FCA Appeal: 30d | HMA Appeal: 90d | Rajnesh Maintenance: Date of Application'
    ],
    ['Compare Hindu and Muslim laws on Marriage, Adoption/Guardianship, Divorce, Maintenance, and Inheritance in a structured judicial table.'],
    ['fam-exp-01', 'fam-exp-02', 'fam-exp-10', 'fam-exp-15'],
    ['fam-ba-20'],
    ['fam-case-01', 'fam-case-13', 'fam-case-14', 'fam-case-19'],
    'fam-mm-01',
    'fam-pm-14',
    'comparative-personal-law'
  )
];
