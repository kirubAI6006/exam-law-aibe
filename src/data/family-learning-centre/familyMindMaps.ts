import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Indian Family & Personal Laws (HMA, HSA, HMGA, HAMA, Muslim Law, SMA, FCA & GWA)',
    provision,
    lawVersion: 'Verified Current Statutory & Personal Law Position (2025)',
    sourceUrl: 'https://www.indiacode.nic.in/',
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
  revisionNotes: string[],
  rootTitle: string,
  rootSub: string,
  children: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes,
    rootNode: {
      id: `${id}-root`,
      title: rootTitle,
      level: 'chapter',
      shortExplanation: rootSub,
      detailedExplanation: rootSub,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children
    }
  };
}

export const FAMILY_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('fam-mm-01', '1. Family Laws at a Glance', 'Hindu, Muslim, Christian & Secular Family Statutes', 'fam-exp-16', 'fam-pm-14', ['Personal laws (HMA/HSA/HMGA/HAMA & Muslim Law) + Secular codes (SMA, FCA, GWA, BNSS 144)'], 'Family Laws in India', 'Personal Laws, Secular Codes & Constitutional Bridges', [
    leaf('fam-m1-1', 'Hindu Codified Quartet', 'HMA 1955, HSA 1956, HMGA 1956, HAMA 1956', 'Governs Hindus, Buddhists, Jains & Sikhs.', 'Critical'),
    leaf('fam-m1-2', 'Muslim Personal Law', 'Shariat 1937, DMMA 1939, MWA 1986, MWPRMA 2019', 'Sunni (Hanafi) & Shia (Ithna Ashari) + statutory reforms.', 'Critical'),
    leaf('fam-m1-3', 'Secular & Christian Laws', 'SMA 1954, ICMA 1872, Divorce Act 1869, GWA 1890', 'Civil marriages, Christian divorce (2001), secular guardianship.', 'High'),
    leaf('fam-m1-4', 'Unified Forums & Maintenance', 'FCA 1984 & BNSS Sec. 144', 'Family Courts (30d appeal) & Rajnesh v. Neha maintenance guidelines.', 'Critical')
  ]),
  makeMap('fam-mm-02', '2. Hindu Marriage Act, 1955 Overview', 'Secs. 1–30 HMA, 1955', 'fam-exp-01', 'fam-pm-01', ['TN Sec. 7-A validates Suyamariyathai marriages; Sec. 16 legitimizes void/voidable children'], 'Hindu Marriage Act, 1955', 'Validity, Ceremonies, Remedies & Alimony', [
    leaf('fam-m2-1', 'Conditions & Ceremonies', 'Secs. 5, 7 & TN 7-A', 'Monogamy, 21/18 age, Saptapadi (7th step) & TN Self-Respect marriage.', 'Critical'),
    leaf('fam-m2-2', 'Void vs Voidable', 'Secs. 11 & 12', 'Void (5(i)/(iv)/(v)) vs Voidable (impotence, 5(ii), fraud/force, pregnancy).', 'Critical'),
    leaf('fam-m2-3', 'Divorce & Mutual Consent', 'Secs. 13 & 13B', 'Fault grounds, 13B 6m wait directory (Amardeep Singh), Art. 142 (Shilpa Sailesh).', 'Critical'),
    leaf('fam-m2-4', 'Ancillary Reliefs', 'Secs. 16, 24–28', 'Legitimacy (16), gender-neutral maintenance (24–25), 90d appeal (30d if FCA).', 'High')
  ]),
  makeMap('fam-mm-03', '3. Conditions of Valid Hindu Marriage (Sec. 5)', 'Sec. 5, 7, 11, 12 & 18 HMA', 'fam-exp-01', 'fam-pm-01', ['Child marriage (5(iii)) is NOT void u/s 11 HMA — voidable u/s 3 PCMA 2006!'], 'Sec. 5 HMA Conditions', '5 Statutory Conditions & Legal Consequences', [
    leaf('fam-m3-1', 'Sec. 5(i) Monogamy', 'Sec. 11 & 17 HMA', 'Breach = VOID ab initio + bigamy crime u/s 82 BNS (Sarla Mudgal).', 'Critical'),
    leaf('fam-m3-2', 'Sec. 5(ii) Sound Mind', 'Sec. 12(1)(b) HMA', 'Breach = VOIDABLE marriage.', 'High'),
    leaf('fam-m3-3', 'Sec. 5(iii) Age 21 / 18', 'Sec. 18 HMA & PCMA 3', 'Neither void u/11 nor voidable u/12 HMA; voidable u/s 3 PCMA + punishment.', 'Critical'),
    leaf('fam-m3-4', 'Sec. 5(iv)-(v) Prohibited / Sapinda', 'Sec. 11 HMA', '3 gen mother / 5 gen father; breach = VOID unless custom permits.', 'Critical')
  ]),
  makeMap('fam-mm-04', '4. Divorce Under Hindu Law (Sec. 13 & Art. 142)', 'Secs. 13, 13A, 14 & Art. 142', 'fam-exp-01', 'fam-pm-01', ['Samar Ghosh (14 mental cruelty tests); Sarla Mudgal/Lily Thomas (conversion bigamy)'], 'Divorce Under HMA', 'Fault Grounds, Wife’s Special Grounds & Breakdown', [
    leaf('fam-m4-1', 'Cruelty & Desertion', 'Sec. 13(1)(ia)-(ib)', 'Mental cruelty (Samar Ghosh 14 guidelines; Naveen Kohli); ≥2 yrs desertion.', 'Critical'),
    leaf('fam-m4-2', 'Conversion & Other Grounds', 'Sec. 13(1)(ii)-(vii)', 'Conversion (Sarla Mudgal/Lily Thomas), unsoundness, venereal disease, renunciation, 7y presumption.', 'High'),
    leaf('fam-m4-3', 'Wife’s Special Grounds', 'Sec. 13(2)', 'Pre-1955 bigamy, rape/sodomy/bestiality, 1-yr non-cohabitation after maintenance decree, option of puberty.', 'High'),
    leaf('fam-m4-4', 'Irretrievable Breakdown', 'Art. 142 (Shilpa Sailesh)', '5-Judge Bench (2023): ONLY Supreme Court u/Art. 142 can grant — not Family Courts.', 'Critical')
  ]),
  makeMap('fam-mm-05', '5. Mutual Consent Divorce Flowchart (Sec. 13B)', 'Sec. 13B HMA & Amardeep Singh', 'fam-exp-01', 'fam-pm-01', ['1 yr separation → 1st Motion → 6m wait (Directory!) → 2nd Motion (within 18m)'], 'Mutual Consent (Sec. 13B)', 'No-Fault Bilateral Dissolution', [
    leaf('fam-m5-1', '1st Motion Preconditions', 'Sec. 13B(1)', 'Living separately ≥1 year + unable to live together + mutually agreed.', 'High'),
    leaf('fam-m5-2', '6–18 Month Window', 'Sec. 13B(2)', 'Statutory cooling-off period between 6 months and 18 months.', 'High'),
    leaf('fam-m5-3', 'Waiver of 6m Wait', 'Amardeep Singh (2017)', 'DIRECTORY, not mandatory — waivable if separated >18m & all issues settled.', 'Critical'),
    leaf('fam-m5-4', 'Unilateral Withdrawal', 'Hitesh Bhatnagar', 'Either spouse may withdraw consent before decree is passed.', 'High')
  ]),
  makeMap('fam-mm-06', '6. Hindu Succession Act, 1956 Architecture', 'Secs. 2–30 HSA, 1956', 'fam-exp-02', 'fam-pm-02', ['Secs. 23 & 24 REPEALED in 2005; Sec. 26 bars convert’s descendants only'], 'Hindu Succession Act', 'Male & Female Intestate + Coparcenary Rules', [
    leaf('fam-m6-1', 'Coparcenary (Sec. 6)', '2005 Amendment', 'Equal daughter birthright (Vineeta Sharma) + notional partition u/s 6(3).', 'Critical'),
    leaf('fam-m6-2', 'Male Intestate (Secs. 8–13)', 'Schedule Class I & II', 'Class I (simultaneous) → Class II (entry-wise) → Agnates → Cognates.', 'Critical'),
    leaf('fam-m6-3', 'Female Property & Succession', 'Secs. 14–16', 'Absolute ownership (14(1)) + childless source-reversion rule (15(2)).', 'Critical'),
    leaf('fam-m6-4', 'General Rules & Bars', 'Secs. 20–30', 'Womb child (20), younger survives (21), murderer (25), convert’s descendants (26), Will (30).', 'High')
  ]),
  makeMap('fam-mm-07', '7. Daughters’ Coparcenary Rights (Sec. 6 — Vineeta Sharma)', 'Sec. 6 HSA (2005 Amend.)', 'fam-exp-02', 'fam-pm-02', ['Vineeta Sharma (2020) OVERRULED Prakash v. Phulavati; cut-off 20 Dec 2004'], 'Sec. 6 Coparcenary', 'Birthright Equality & Saved Partitions', [
    leaf('fam-m7-1', 'Birthright Rule', 'Vineeta Sharma (2020)', 'Daughter is coparcener by birth — father need NOT be alive on 9 Sept 2005!', 'Critical'),
    leaf('fam-m7-2', 'Overruled Precedent', 'Prakash v. Phulavati', '2016 "living father" rule EXPRESSLY OVERRULED in 2020.', 'Critical'),
    leaf('fam-m7-3', 'Saved Partition Cut-Off', 'Sec. 6(5) Proviso', 'Only registered partition deed or court decree BEFORE 20 December 2004 saved.', 'Critical'),
    leaf('fam-m7-4', 'Pending Preliminary Decree', 'Ganduri Koteshwaramma', 'Preliminary decree must be amended before final decree to include daughter.', 'High')
  ]),
  makeMap('fam-mm-08', '8. Female Hindu Property & Succession (Secs. 14–16)', 'Secs. 14, 15 & 16 HSA', 'fam-exp-03', 'fam-pm-02', ['Sec. 14(1) Tulasamma blossoms maintenance grant; Sec. 15(2) childless reversion'], 'Female Hindu Succession', 'Absolute Ownership & Source-Based Reversion', [
    leaf('fam-m8-1', 'Sec. 14(1) vs 14(2)', 'V. Tulasamma (1977)', 'Pre-existing maintenance right → full owner (14(1)); brand-new restricted grant → (14(2)).', 'Critical'),
    leaf('fam-m8-2', 'General Order (Sec. 15(1))', 'Sec. 15(1)', '(a) Children & Husband → (b) Husband’s heirs → (c) Parents → (d) Father’s heirs → (e) Mother’s heirs.', 'High'),
    leaf('fam-m8-3', 'Childless Parental Property', 'Sec. 15(2)(a)', 'Inherited from Father/Mother → reverts to FATHER’S heirs (excludes husband’s heirs!).', 'Critical'),
    leaf('fam-m8-4', 'Childless In-Laws’ Property', 'Sec. 15(2)(b)', 'Inherited from Husband/Father-in-law → reverts to HUSBAND’S heirs.', 'Critical')
  ]),
  makeMap('fam-mm-09', '9. Hindu Adoption (HAMA Secs. 5–17)', 'Secs. 5–17 HAMA, 1956', 'fam-exp-05', 'fam-pm-03', ['<15 yrs adoptee; ≥21 yrs opposite-sex gap; Irrevocable u/s 15; Datta Homam optional'], 'Hindu Adoption (HAMA)', 'Capacity, Conditions & Irrevocable Effects', [
    leaf('fam-m9-1', 'Capacity (2010 Amend.)', 'Secs. 7 & 8', 'Both married men & women can adopt with spouse’s consent.', 'High'),
    leaf('fam-m9-2', 'Adoptee & Gap', 'Secs. 10 & 11', 'Hindu, unmarried, <15 yrs (unless custom); ≥21-yr gap for opposite sex.', 'Critical'),
    leaf('fam-m9-3', 'Ceremony & Severance', 'Secs. 11 & 12', 'Actual giving & taking essential (Datta Homam NOT essential); full severance from birth family.', 'High'),
    leaf('fam-m9-4', 'Irrevocability & Proof', 'Secs. 15, 16 & 17', 'Cannot cancel valid adoption (15); registered deed presumption (16); no payment (17).', 'Critical')
  ]),
  makeMap('fam-mm-10', '10. Hindu Guardianship (HMGA Secs. 4–13)', 'Secs. 4–13 HMGA, 1956', 'fam-exp-04', 'fam-pm-03', ['Githa Hariharan ("in absence of"); Sec. 8(3) VOIDABLE vs Sec. 11 VOID'], 'Hindu Guardianship', 'Natural, Testamentary & De Facto Guardians', [
    leaf('fam-m10-1', 'Natural Guardian', 'Sec. 6 (Githa Hariharan)', 'Father & "after" (in absence of) Mother; <5 yrs custody ordinarily with mother.', 'Critical'),
    leaf('fam-m10-2', 'Sec. 8 Alienation', 'Sec. 8(2)-(3)', 'Needs Court leave for minor’s separate immovable property; else VOIDABLE (3 yrs u/Art. 60).', 'Critical'),
    leaf('fam-m10-3', 'De Facto Guardian Bar', 'Sec. 11 HMGA', 'Zero power to alienate minor’s property — alienation is VOID AB INITIO!', 'Critical'),
    leaf('fam-m10-4', 'Paramount Welfare', 'Secs. 12 & 13', 'No court guardian for undivided Karta property (12); Welfare is paramount (13).', 'High')
  ]),
  makeMap('fam-mm-11', '11. Muslim Law Sources & Schools', 'Shariat Act 1937 | Sunni vs Shia', 'fam-exp-06', 'fam-pm-04', ['4 Primary Sources; Witness inversion (Sunni Marriage vs Shia Talaq)'], 'Muslim Law Sources', 'Primary/Secondary Sources & School Splits', [
    leaf('fam-m11-1', 'Primary Sources', 'Quran, Sunnah, Ijma, Qiyas', 'Quran supreme; Qiyas (analogy) rejected by Ithna Ashari Shia.', 'High'),
    leaf('fam-m11-2', 'Sunni Schools', 'Hanafi, Shafi, Maliki, Hanbali', 'Hanafi dominant in India; recognizes Fasid marriage; rejects Muta.', 'High'),
    leaf('fam-m11-3', 'Shia Schools', 'Ithna Ashari, Ismaili, Zaidi', 'Recognizes Muta; no Fasid tier; requires 2 male witnesses for Talaq.', 'Critical'),
    leaf('fam-m11-4', 'Shariat Act, 1937', 'Sec. 2', 'Overrides custom for marriage, divorce, dower, maintenance, gifts & wakf.', 'High')
  ]),
  makeMap('fam-mm-12', '12. Muslim Marriage (Nikah — Sahih, Fasid & Batil)', 'Abdul Kadir v. Salima (1886)', 'fam-exp-07', 'fam-pm-04', ['Civil contract; Ijab & Qubul in one sitting; Fasid children are LEGITIMATE'], 'Muslim Marriage (Nikah)', 'Essentials & 3-Fold Sunni Classification', [
    leaf('fam-m12-1', 'Nature & Essentials', 'Abdul Kadir (1886)', 'Civil contract; Ijab & Qubul in same Majlis; 2 witnesses (Sunni).', 'Critical'),
    leaf('fam-m12-2', 'Sahih (Valid)', 'Sunni & Shia', 'All legal conditions fulfilled; mutual inheritance & dower.', 'High'),
    leaf('fam-m12-3', 'Fasid (Irregular — Sunni)', 'Temporary Bar', 'No witnesses, 5th wife, unlawful conjunction, iddat — children LEGITIMATE, no inheritance.', 'Critical'),
    leaf('fam-m12-4', 'Batil (Void)', 'Permanent Bar', 'Consanguinity, affinity, fosterage — void ab initio, children illegitimate.', 'High')
  ]),
  makeMap('fam-mm-13', '13. Mehr (Dower) & Widow’s Right of Retention', 'Prompt vs Deferred Dower', 'fam-exp-07', 'fam-pm-04', ['Unsecured debt; Prompt = on demand; Deferred = on death/divorce'], 'Mehr (Dower)', 'Types, Recovery & Retention Right', [
    leaf('fam-m13-1', 'Specified vs Proper', 'Mahr-i-Musamma / Misl', 'Fixed by contract vs fixed by court considering wife’s family status.', 'High'),
    leaf('fam-m13-2', 'Prompt (Mu’ajjal)', 'Payable on Demand', 'Wife can refuse cohabitation before consummation until paid (3-yr limitation).', 'Critical'),
    leaf('fam-m13-3', 'Deferred (Mu’wajjal)', 'Death or Divorce', 'Payable on dissolution of marriage by death or divorce (3-yr limitation).', 'Critical'),
    leaf('fam-m13-4', 'Widow’s Retention Right', 'Maina Bibi (1925)', 'Peaceful lawful possession till dower paid; personal right (no title/sale power).', 'Critical')
  ]),
  makeMap('fam-mm-14', '14. Muslim Divorce (Shayara Bano, 2019 Act & DMMA 1939)', 'MWPRMA 2019 & DMMA 1939', 'fam-exp-08', 'fam-pm-05', ['Triple Talaq VOID & 3-yr Crime; Shamim Ara mandates cause + reconciliation'], 'Muslim Divorce', 'Approved Talaq, Void Biddat, Khula & Judicial Divorce', [
    leaf('fam-m14-1', 'Ahsan & Hasan', 'Sunnah Talaq', 'Ahsan = 1 pronouncement + Iddat (best); Hasan = 3 pronouncements across 3 Tuhrs.', 'High'),
    leaf('fam-m14-2', 'Triple Talaq VOID & Crime', 'Shayara Bano & 2019 Act', 'Sec. 3 VOID; Sec. 4 up to 3 yrs + fine; Sec. 7 bail only after hearing wife.', 'Critical'),
    leaf('fam-m14-3', 'Proof of Talaq', 'Shamim Ara (2002)', 'Reasonable cause + prior reconciliation by 2 arbiters mandatory (no bare pleading!).', 'Critical'),
    leaf('fam-m14-4', 'Khula, Mubarat & DMMA', 'DMMA 1939 Sec. 2', 'Khula (wife w/ consideration), Mubarat (mutual), 9 judicial grounds (missing 4y, no maint 2y, jail ≥7y).', 'Critical')
  ]),
  makeMap('fam-mm-15', '15. Muslim Inheritance (Sharers, Residuaries, Aul & Radd)', 'Sunni Hanafi & Shia Rules', 'fam-exp-10', 'fam-pm-06', ['No birthright; 1/3rd Will cap; Sunni Radd excludes spouse; Shia rejects Aul'], 'Muslim Inheritance', 'Quranic Fractions, 2:1 Ratio & Adjustments', [
    leaf('fam-m15-1', 'Core Rules', '1/3rd Will Cap', 'No birthright; no ancestral/self-acquired split; no Sunni representation.', 'Critical'),
    leaf('fam-m15-2', 'Sunni 3 Classes', 'Sharers → Residuaries → DK', '12 Quranic Sharers → Asaba (2:1 male:female) → Distant Kindred.', 'High'),
    leaf('fam-m15-3', 'Doctrine of Aul', 'Sum > 1 (Sunni)', 'Increase denominator to abate shares proportionately (REJECTED in Shia!).', 'Critical'),
    leaf('fam-m15-4', 'Doctrine of Radd', 'Sum < 1 (No Residuary)', 'Return surplus to Sharers — Sunni excludes Husband/Wife from Radd!', 'Critical')
  ]),
  makeMap('fam-mm-16', '16. Hiba (Gifts), Marz-ul-Maut & Waqf Law', 'Sec. 129 TPA & Waqf Act 1995/2025', 'fam-exp-11', 'fam-pm-06', ['Oral Hiba valid u/s 129 TPA (Hafeeza Bibi); Mutawalli is manager, not owner'], 'Hiba & Waqf', 'Gifts, Death-Bed Restrictions & Waqf Administration', [
    leaf('fam-m16-1', '3 Essentials of Hiba', 'Ijab + Qubul + Qabza', 'Declaration, acceptance, delivery of possession; exempt from Sec. 123 TPA (129).', 'Critical'),
    leaf('fam-m16-2', 'Conditional Hiba (Sunni)', 'Gift Valid, Condition Void', 'Condition restraining alienation is void while gift takes full effect.', 'High'),
    leaf('fam-m16-3', 'Marz-ul-Maut', 'Death-Bed Gift', 'Requires delivery of possession AND obeys 1/3rd testamentary ceiling.', 'Critical'),
    leaf('fam-m16-4', 'Waqf & Mutawalli', 'Waqf Act 1995 / 2025', 'Permanent religious/charitable dedication; Mutawalli manages (no ownership).', 'High')
  ]),
  makeMap('fam-mm-17', '17. Special Marriage Act, 1954 & Christian Marriage/Divorce', 'SMA 1954 | ICMA 1872 | Divorce Act 1869', 'fam-exp-12', 'fam-pm-07', ['SMA 30d notice + 3 witnesses; Sec. 21 ISA vs 21A HSA; Divorce Act 2001 reforms'], 'Secular & Christian Laws', 'Civil Marriage & Post-2001 Christian Divorce', [
    leaf('fam-m17-1', 'SMA Procedure', 'Secs. 4–13 SMA', 'Monogamy, 21/18 age, 30-day notice to Marriage Officer, 3 witnesses.', 'Critical'),
    leaf('fam-m17-2', 'SMA Succession Split', 'Secs. 21 & 21A SMA', 'ISA 1925 governs (Sec. 21), EXCEPT Hindu + Hindu stays under HSA 1956 (Sec. 21A)!', 'Critical'),
    leaf('fam-m17-3', 'ICMA 1872', 'Secs. 4–5 ICMA', 'Applies if ≥1 party is Christian; 5 authorised categories to solemnise.', 'Medium'),
    leaf('fam-m17-4', 'Divorce Act (2001)', 'Secs. 10 & 10A', 'Equal fault grounds, Sec. 10A mutual consent (read down to 1y), abolished Sec. 17 HC confirmation.', 'High')
  ]),
  makeMap('fam-mm-18', '18. Family Courts Act, 1984 (Secs. 7–19)', 'Secs. 7–14 & 19 FCA, 1984', 'fam-exp-14', 'fam-pm-08', ['Conciliation (9), No lawyer as of right (13), Relaxed evidence (14), 30d HC appeal (19)'], 'Family Courts Act, 1984', 'Specialized Conciliatory Matrimonial Forum', [
    leaf('fam-m18-1', 'Exclusive Jurisdiction', 'Secs. 7 & 8 FCA', '7 civil family suits + Sec. 144 BNSS maintenance; bars ordinary Civil Courts.', 'Critical'),
    leaf('fam-m18-2', 'Conciliation & In Camera', 'Secs. 9 & 11 FCA', 'Mandatory first-instance settlement effort; in camera on party request.', 'High'),
    leaf('fam-m18-3', 'Counsel & Evidence', 'Secs. 13 & 14 FCA', 'No lawyer as of right (court permission); strict BSA/IEA rules relaxed u/s 14.', 'Critical'),
    leaf('fam-m18-4', '30-Day HC Appeal', 'Sec. 19 FCA', '30d appeal to HC Div. Bench (overrides 90d HMA!); NO interlocutory/consent appeal.', 'Critical')
  ]),
  makeMap('fam-mm-19', '19. Unified Maintenance Law (Rajnesh v. Neha, 2021)', 'HMA 24–25, HAMA 18, BNSS 144, MWA 1986, PWDVA 20', 'fam-exp-15', 'fam-pm-09', ['Date of Application + Disclosure Affidavit + Set-Off (Rajnesh v. Neha 2021)'], 'Maintenance Architecture', '6 Overlapping Statutes & Pan-India Guidelines', [
    leaf('fam-m19-1', 'Rajnesh v. Neha (2021)', '4 Binding Rules', 'Asset/Liability Affidavit + Disclosure + Set-Off + Payable from DATE OF APPLICATION.', 'Critical'),
    leaf('fam-m19-2', 'Secular BNSS Sec. 144', 'Old CrPC Sec. 125', 'All religions (incl. divorced Muslim woman — Mohd. Abdul Samad 2024; duped 2nd wife — Badshah).', 'Critical'),
    leaf('fam-m19-3', 'HMA vs HAMA', 'HMA 24–25 vs HAMA 18', 'HMA = gender-neutral & ancillary; HAMA = independent substantive suit for Hindu wife/DIL/parents.', 'High'),
    leaf('fam-m19-4', 'MWA 1986 & PWDVA 20', 'Danial Latifi (2001)', 'Lifetime fair provision paid in Iddat + civil monetary relief (adjusted to prevent double recovery).', 'High')
  ]),
  makeMap('fam-mm-20', '20. Guardians and Wards Act, 1890 (Secular Custody)', 'Secs. 7, 11, 17 & 25 GWA', 'fam-exp-14', 'fam-pm-08', ['Paramount welfare test (Sec. 17); ABC v. State (2015) protects unwed mothers'], 'Guardians & Wards Act', 'Secular Guardianship & Custody Framework', [
    leaf('fam-m20-1', 'Secular Scope', 'Sec. 7 GWA', 'Applies to all religions; complements HMGA 1956 (Sec. 2 HMGA).', 'High'),
    leaf('fam-m20-2', 'Paramount Welfare', 'Sec. 17 GWA', 'Age, sex, religion, character of guardian & intelligent preference of minor.', 'Critical'),
    leaf('fam-m20-3', 'Unwed Mother Rights', 'ABC v. State (2015)', 'Sole guardianship granted without mandatory Sec. 11 notice to uninvolved father.', 'Critical'),
    leaf('fam-m20-4', 'Custody Restoration', 'Sec. 25 GWA', 'Court order for return of ward removed from guardian’s custody.', 'High')
  ])
];
