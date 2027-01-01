import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Criminal Minor Acts (Central Special & Tamil Nadu State Laws)',
    provision,
    lawVersion: 'Amended up to 2024 (Paired with BNS 2023 & BNSS 2023)',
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

export const CMA_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('cma-mm-01', '1. Criminal Minor Acts at a Glance', '16 Acts (14 Central + 2 TN State) | Sec. 5 BNSS', 'cma-exp-18', 'cma-pm-14', ['10 Core Critical Acts + 4 High + 2 Medium Supplementary', 'Special laws override general BNS/BNSS u/s 5 BNSS'], 'Criminal Minor Acts', 'Central Special Laws & Tamil Nadu State Acts', [
    leaf('cma-m1-1', 'Core Critical Central (8)', 'PCA, POCSO, SC/ST, IT, DP, PWDVA, JJ, POA', 'Highest weightage in TN Civil Judge Prelims & Mains.', 'Critical'),
    leaf('cma-m1-2', 'Core Critical TN State (2)', 'TN Prohibition 1937 & TN Gaming 1930', 'Updated for TN Act 27 of 2024 & Madras HC 2023 online rummy ruling.', 'Critical'),
    leaf('cma-m1-3', 'High & Medium Central (6)', 'UAPA, PMLA, ITP, PCMA, Arms, Explosives', 'Special bail bars (UAPA 43D(5), PMLA 45) & DM sanctions.', 'High'),
    leaf('cma-m1-4', 'Void / Superseded Traps', 'IT 66A | PCA 13(1)(d) | S.R. Batra', 'Never teach struck-down or overruled provisions as active law!', 'Critical')
  ]),
  makeMap('cma-mm-02', '2. Prevention of Corruption Act, 1988 (2018 Amend.)', 'Secs. 2–30 PCA, 1988', 'cma-exp-01', 'cma-pm-01', ['Sec. 17A prior approval (exempts traps); Sec. 19 covers retired officers', 'Neeraj Dutta (2022): Circumstantial proof of demand permitted'], 'PCA 1988 (Post-2018)', 'Anti-Graft Offences, Sanctions & Presumptions', [
    leaf('cma-m2-1', 'Bribe Taker & Giver', 'Secs. 7, 8 & 9 PCA', 'Undue advantage (7); bribe giver w/ 7-day coerced shield (8); corporate liability (9).', 'Critical'),
    leaf('cma-m2-2', 'Criminal Misconduct', 'Sec. 13(1) PCA (2018)', 'Narrowed to misappropriation & disproportionate assets (old 13(1)(d) omitted).', 'Critical'),
    leaf('cma-m2-3', 'Sec. 17A & Sec. 19', 'Secs. 17A & 19 PCA', '17A prior enquiry approval (3m+1m; no trap bar); 19 sanction covers RETIRED officers.', 'Critical'),
    leaf('cma-m2-4', 'Sec. 20 Presumption', 'Sec. 20 PCA', 'Mandatory rebuttable presumption once demand + acceptance proved (Neeraj Dutta).', 'High')
  ]),
  makeMap('cma-mm-03', '3. POCSO Act, 2012 (2019 Amendment)', 'Secs. 2–46 POCSO Act', 'cma-exp-02', 'cma-pm-02', ['Gender-neutral <18; Aggravated PSA up to DEATH penalty (Sec. 6)', 'AG v. Satish (no skin-to-skin); S. Harish 2024 (CSAM storage)'], 'POCSO Act, 2012', 'Child-Friendly Special Offences & Reverse Presumptions', [
    leaf('cma-m3-1', 'Graded Offences', 'Secs. 3–15 POCSO', 'PSA (4: 10y/20y), Aggravated PSA (6: 20y–Death), Sexual Assault (7–8), CSAM (13–15).', 'Critical'),
    leaf('cma-m3-2', 'Reporting & Identity', 'Secs. 19, 21 & 23', 'Mandatory reporting (child exempt u/21(3)); strict bar on disclosing child identity.', 'High'),
    leaf('cma-m3-3', 'Reverse Presumptions', 'Secs. 29 & 30 POCSO', 'Presumption of guilt (3/5/7/9) & culpable mental state once foundational facts proved.', 'Critical'),
    leaf('cma-m3-4', 'Trial & Sec. 42', 'Secs. 33, 35 & 42', 'Evidence in 30d, trial in 1 yr, questions via Judge; Sec. 42 greater punishment applies.', 'Critical')
  ]),
  makeMap('cma-mm-04', '4. SC/ST (Prevention of Atrocities) Act, 1989', 'Secs. 3–23 SC/ST Act', 'cma-exp-03', 'cma-pm-03', ['DSP-rank investigation; Exclusive Special Court direct cognizance (14)', 'Sec. 14A 90d/180d HC appeal; Sec. 18A AB bar (Prathvi Raj Chauhan)'], 'SC/ST (PoA) Act, 1989', 'Atrocities, Victim Rights & Anticipatory Bail Bar', [
    leaf('cma-m4-1', 'Within Public View', 'Sec. 3(1)(r)/(s)', 'Requires caste humiliation intent + public view (Swaran Singh; Hitesh Verma).', 'Critical'),
    leaf('cma-m4-2', 'Special Court & Appeal', 'Secs. 14 & 14A', 'Direct cognizance without committal; appeal (incl. bail) to HC within 90d (max 180d).', 'Critical'),
    leaf('cma-m4-3', 'Victim Rights', 'Sec. 15A SC/ST Act', 'Mandatory prior notice & right of hearing to victim before bail/discharge.', 'High'),
    leaf('cma-m4-4', 'AB Bar & No Probation', 'Secs. 18, 18A & 19', 'No anticipatory bail unless NO prima facie case (Prathvi Raj Chauhan); Probation excluded.', 'Critical')
  ]),
  makeMap('cma-mm-05', '5. Information Technology Act, 2000', 'Secs. 43–85 IT Act', 'cma-exp-04', 'cma-pm-04', ['Sec. 66A STRUCK DOWN (Shreya Singhal); Sec. 43A omitted by DPDP 2023', 'Sec. 77B: 3-yr offences bailable; Sec. 78: Inspector+ rank'], 'IT Act, 2000', 'Cyber Offences, Safe Harbour & BSA Sec. 63 Bridge', [
    leaf('cma-m5-1', 'Sec. 66A VOID Warning', 'Shreya Singhal (2015)', 'Sec. 66A struck down u/Art. 19(1)(a); Sec. 69A upheld; Sec. 79 read down to court/govt order.', 'Critical'),
    leaf('cma-m5-2', 'Active Cyber Offences', 'Secs. 65–67B IT Act', 'Identity theft (66C), personation (66D), privacy (66E), cyber terror (66F — life), CSAM (67B).', 'Critical'),
    leaf('cma-m5-3', 'Enforcement Rules', 'Secs. 75, 77B & 78', 'Extraterritorial reach (75); 3-yr offences cognizable & BAILABLE (77B); Inspector+ IO (78).', 'High'),
    leaf('cma-m5-4', 'Electronic Evidence', 'Sec. 63 BSA (65B IEA)', 'Mandatory certificate for secondary electronic records (Anvar P.V. & Arjun Panditrao).', 'High')
  ]),
  makeMap('cma-mm-06', '6. Dowry Prohibition Act, 1961', 'Secs. 2–10 DP Act', 'cma-exp-05', 'cma-pm-05', ['No limitation bar u/s 7(2); Reverse burden of proof u/s 8A', 'Linked to BNS Secs. 80 & 85 and BSA Sec. 118'], 'Dowry Prohibition Act', 'Prohibition, Reverse Burden & BNS/BSA Links', [
    leaf('cma-m6-1', 'Definition & Exclusion', 'Sec. 2 DP Act', 'Property in connection with marriage; expressly excludes Muslim mahr/dower.', 'High'),
    leaf('cma-m6-2', 'Offences & Trust', 'Secs. 3, 4 & 6', 'Giving/taking (min 5y); mere demand (6m–2y); trust transfer to woman in 3 months.', 'Critical'),
    leaf('cma-m6-3', 'Procedural Teeth', 'Secs. 7(2), 8 & 8A', 'No BNSS limitation (7(2)); cognizable/non-bailable/non-compoundable (8); reverse burden (8A).', 'Critical'),
    leaf('cma-m6-4', 'BNS & BSA Bridge', 'BNS 80/85 & BSA 118', 'Dowry death (80), cruelty (85), and mandatory presumption as to dowry death (118 BSA).', 'High')
  ]),
  makeMap('cma-mm-07', '7. Protection of Women from Domestic Violence Act, 2005', 'Secs. 2–37 PWDVA', 'cma-exp-06', 'cma-pm-06', ['Predominantly CIVIL reliefs (Secs. 18–23); CRIMINAL only u/s 31 breach', 'Satish Chander Ahuja overruled S.R. Batra; Hiral Harsora removed "adult male"'], 'PWDVA, 2005', 'Civil Protective Orders & Sec. 31 Criminal Breach', [
    leaf('cma-m7-1', 'Respondent & Household', 'Secs. 2(q) & 2(s)', 'Female relatives covered (Hiral Harsora); in-laws’ house covered (Satish Chander Ahuja).', 'Critical'),
    leaf('cma-m7-2', '5 Civil Reliefs', 'Secs. 18–23 PWDVA', 'Protection (18), Residence (19), Monetary (20), Custody (21), Compensation (22), Interim (23).', 'Critical'),
    leaf('cma-m7-3', 'Live-In Test', 'Indra Sarma (2013)', '8-factor test for "relationship in the nature of marriage" u/s 2(f).', 'High'),
    leaf('cma-m7-4', 'Appeal & Breach', 'Secs. 29 & 31 PWDVA', '30d appeal to Sessions Court (29); ONLY Protection Order breach is criminal u/s 31 (1y/₹20k).', 'Critical')
  ]),
  makeMap('cma-mm-08', '8. Immoral Traffic (Prevention) Act, 1956', 'Secs. 2–25 ITP Act', 'cma-exp-07', 'cma-pm-07', ['Special Police Officer Inspector+ (Sec. 13); ≥1 female witness search (Sec. 15(2))'], 'ITP Act, 1956', 'Commercial Sexual Exploitation & Victim Rescue', [
    leaf('cma-m8-1', 'Core Offences', 'Secs. 3–6 ITP Act', 'Brothel keeping (3), living on earnings (4), procuring (5), detaining (6).', 'High'),
    leaf('cma-m8-2', 'Public Place Bar', 'Sec. 7 ITP Act', 'Prostitution within 200 metres of schools, hospitals, or places of worship.', 'High'),
    leaf('cma-m8-3', 'Special Enforcement', 'Secs. 13 & 15(2)', 'Special Police Officer (Inspector+); warrantless search needs 2 witnesses (≥1 woman).', 'Critical'),
    leaf('cma-m8-4', 'Rescue & Rehab', 'Secs. 17 & 21', 'Protective Homes & Corrective Institutions; victims treated with dignity (Budhadev Karmaskar).', 'High')
  ]),
  makeMap('cma-mm-09', '9. Juvenile Justice Act, 2015 (2021 Amendment)', 'Secs. 2–112 JJ Act', 'cma-exp-08', 'cma-pm-08', ['Heinous = MINIMUM ≥7 yrs (Shilpa Mittal); Sec. 12 bail as rule', 'Sec. 21 no death/life-without-release; DM adoption (2021)'], 'JJ Act, 2015', 'JJB vs CWC, Preliminary Assessment & Child Safeguards', [
    leaf('cma-m9-1', 'Dual Forums', 'Secs. 4 & 27 JJ Act', 'JJB (Magistrate + 2 social workers) for CCL | CWC for CNCP.', 'Critical'),
    leaf('cma-m9-2', '3 Offence Tiers', 'Shilpa Mittal (2020)', 'Petty (≤3y) | Serious (3–7y OR max >7y w/o 7y min) | Heinous (min ≥7y).', 'Critical'),
    leaf('cma-m9-3', 'Bail & Assessment', 'Secs. 12 & 15 JJ Act', 'Bail mandatory rule (12); 3-month assessment for 16–18 heinous offences (15).', 'Critical'),
    leaf('cma-m9-4', 'Age Proof & Sec. 21', 'Secs. 21, 61 & 94', 'No death/life-without-release (21); School→Municipal→Ossification (94); DM adoption (61).', 'High')
  ]),
  makeMap('cma-mm-10', '10. Prohibition of Child Marriage Act, 2006', 'Secs. 2–21 PCMA', 'cma-exp-09', 'cma-pm-08', ['Voidable within 2 yrs of majority (Sec. 3); Void ab initio (Secs. 12 & 14)'], 'PCMA, 2006', 'Voidable vs Void Child Marriages & Legitimacy', [
    leaf('cma-m10-1', 'Age Definition', 'Sec. 2(a) PCMA', 'Child = Male <21 years or Female <18 years.', 'High'),
    leaf('cma-m10-2', 'Voidable vs Void', 'Secs. 3, 12 & 14', 'General: Voidable within 2y of majority (3); Trafficked/forced/injunction-breach: VOID (12/14).', 'Critical'),
    leaf('cma-m10-3', 'Legitimacy & Maintenance', 'Secs. 4–6 PCMA', 'Children of void/voidable child marriages are LEGITIMATE (6); maintenance/residence (4).', 'High'),
    leaf('cma-m10-4', 'Penalties & Proviso', 'Secs. 9–11 & 15', 'Cognizable & non-bailable (up to 2y/₹1L); woman CANNOT be jailed u/s 11 proviso.', 'Critical')
  ]),
  makeMap('cma-mm-11', '11. Probation of Offenders Act, 1958', 'Secs. 3–19 POA', 'cma-exp-10', 'cma-pm-09', ['Sec. 6 mandatory <21 shield; Sec. 19 overrides BNSS Sec. 401'], 'Probation of Offenders Act', 'Reformative Sentencing & Youth Protection', [
    leaf('cma-m11-1', 'Admonition & Probation', 'Secs. 3 & 4 POA', 'Admonition ≤2y (3); Probation up to 3 yrs for non-death/non-life offences (4).', 'High'),
    leaf('cma-m11-2', 'Mandatory <21 Shield', 'Sec. 6 POA', 'Cannot imprison <21 offender without Probation Officer report & special reasons.', 'Critical'),
    leaf('cma-m11-3', 'Disqualification Removal', 'Sec. 12 POA', 'Removes statutory disqualification attaching to conviction.', 'High'),
    leaf('cma-m11-4', 'Overrides & Exclusions', 'Secs. 18 & 19 POA', 'Overrides BNSS 401 (CrPC 360); excluded from PCA, SC/ST Act (19) & NDPS (33).', 'Critical')
  ]),
  makeMap('cma-mm-12', '12. Arms Act, 1959 (2019 Amendment)', 'Secs. 2–46 Arms Act', 'cma-exp-11', 'cma-pm-09', ['Max 2 firearms & 5-yr licence (2019); Mandatory DM sanction u/s 39'], 'Arms Act, 1959', 'Licensing, Prohibited Arms & DM Sanction', [
    leaf('cma-m12-1', '2019 Licensing Cap', 'Sec. 3 Arms Act', 'Max 2 personal firearms (reduced from 3); licence validity extended to 5 years.', 'High'),
    leaf('cma-m12-2', 'Offences & Firing', 'Secs. 25 & 27', 'Prohibited arms (7y–Life); NEW Sec. 25(9) celebratory firing (2y/₹1L); Dalbir Singh voided 27(3) mandatory death.', 'High'),
    leaf('cma-m12-3', 'Conscious Possession', 'Gunwantlal (1972)', 'Prosecution must prove animus possidendi (conscious control).', 'Medium'),
    leaf('cma-m12-4', 'Mandatory DM Sanction', 'Sec. 39 Arms Act', 'Previous sanction of District Magistrate mandatory for Sec. 3 firearm prosecution.', 'Critical')
  ]),
  makeMap('cma-mm-13', '13. Explosive Substances Act, 1908', 'Secs. 2–7 ESA', 'cma-exp-12', 'cma-pm-09', ['Sec. 5 suspicious possession reverse burden; Sec. 7 DM consent for trial'], 'Explosive Substances Act', 'Malicious Explosions & DM Trial Consent', [
    leaf('cma-m13-1', 'Special Category', 'Sec. 2 ESA', 'Distinguishes ordinary explosives from special category (RDX, PETN, HMX).', 'Medium'),
    leaf('cma-m13-2', 'Causing / Attempt', 'Secs. 3 & 4 ESA', 'Malicious explosion endangering life (10y–Life; death/life for special category).', 'High'),
    leaf('cma-m13-3', 'Suspicious Possession', 'Sec. 5 ESA', 'Reverse burden on accused to prove lawful object of possession.', 'High'),
    leaf('cma-m13-4', 'Mandatory DM Consent', 'Sec. 7 ESA (2001)', 'Previous consent of District Magistrate mandatory before court proceeds to trial.', 'Critical')
  ]),
  makeMap('cma-mm-14', '14. Unlawful Activities (Prevention) Act, 1967 (UAPA)', 'Secs. 15–20, 35, 43D & 45', 'cma-exp-13', 'cma-pm-10', ['30d PC & 180d default bail (43D(2)); Sec. 43D(5) vs K.A. Najeeb Art. 21 override'], 'UAPA, 1967', 'Counter-Terror Offences, Designation & Strict Bail', [
    leaf('cma-m14-1', 'Terrorist Act & Individuals', 'Secs. 15, 16 & 35', 'Terrorist act (death/life or 5y–life); 2019 Sec. 35 designates INDIVIDUALS as terrorists.', 'High'),
    leaf('cma-m14-2', 'Extended Remand', 'Sec. 43D(2) UAPA', '30 days Police Custody; 90-day default bail extendable to 180 days on PP report.', 'Critical'),
    leaf('cma-m14-3', 'Strict Bail Bar', 'Sec. 43D(4) & (5)', 'No anticipatory bail; regular bail barred if accusation "prima facie true" (Watali).', 'Critical'),
    leaf('cma-m14-4', 'Art. 21 Override', 'K.A. Najeeb (2021)', 'Prolonged incarceration without trial progress empowers HC/SC to grant bail u/Art. 21.', 'Critical')
  ]),
  makeMap('cma-mm-15', '15. Prevention of Money Laundering Act, 2002 (PMLA)', 'Secs. 3–5, 19, 24, 45 & 50', 'cma-exp-14', 'cma-pm-10', ['Written arrest grounds mandatory (Pankaj Bansal); Sec. 45 upheld (Vijay Madanlal)'], 'PMLA, 2002', 'Proceeds of Crime, ED Powers & Twin Bail Conditions', [
    leaf('cma-m15-1', 'Predicate Dependency', 'Sec. 3 & Vijay Madanlal', 'Continuing offence; acquittal/quashing in Scheduled predicate offence ends PMLA case.', 'Critical'),
    leaf('cma-m15-2', 'Attachment & Arrest', 'Secs. 5 & 19 PMLA', '180d provisional attachment (5); WRITTEN grounds of arrest mandatory (Pankaj Bansal 2023).', 'Critical'),
    leaf('cma-m15-3', 'Reverse Burden & Sec. 50', 'Secs. 24 & 50 PMLA', 'Reverse burden on accused (24); ED officers not police — Sec. 50 statements admissible.', 'High'),
    leaf('cma-m15-4', 'Twin Bail Conditions', 'Sec. 45 PMLA', 'Nikesh Tarachand (2017) → 2018 Cure → Vijay Madanlal (2022) UPHELD (exempts woman/<16/sick/<₹1Cr).', 'Critical')
  ]),
  makeMap('cma-mm-16', '16. Tamil Nadu Prohibition Act, 1937 (2024 Amendment)', 'Secs. 4, 4(1-A) & 14 TNPA', 'cma-exp-15', 'cma-pm-11', ['TN Act 27 of 2024: Spurious liquor death → up to LIFE + ₹10L fine', 'Sec. 14(4) vehicle confiscation + 1-month Sessions appeal'], 'TN Prohibition Act, 1937', 'Tamil Nadu State Liquor & Confiscation Law', [
    leaf('cma-m16-1', 'Prohibition Offences', 'Sec. 4(1) TNPA', 'Unauthorised manufacture, import, transport, possession, or sale of liquor.', 'High'),
    leaf('cma-m16-2', '2024 Spurious Liquor', 'Sec. 4(1-A) (2024)', 'TN Act 27 of 2024 enhanced methanol/spurious liquor death penalty up to LIFE + ₹10L fine.', 'Critical'),
    leaf('cma-m16-3', 'Vehicle Confiscation', 'Sec. 14(4) TNPA', 'Authorised Officer (Addl. SP) confiscation after written show-cause notice & hearing.', 'Critical'),
    leaf('cma-m16-4', 'Sessions Appeal', 'Sec. 14(5) TNPA', 'Appeal against confiscation order lies to Court of Session within 1 month; civil bar.', 'High')
  ]),
  makeMap('cma-mm-17', '17. Tamil Nadu Gaming Act, 1930 & Online Games Law', 'Secs. 3–12 TNGA & 2022 Act', 'cma-exp-16', 'cma-pm-11', ['Sec. 11 exempts games of skill; Madras HC 2023 protected online Rummy & Poker'], 'TN Gaming Law', 'Common Gaming House vs Games of Skill', [
    leaf('cma-m17-1', 'Common Gaming House', 'Secs. 3, 8 & 9 TNGA', 'Requires PROFIT OR GAIN to occupier/keeper; distinct from public-place gaming (Sec. 12).', 'Critical'),
    leaf('cma-m17-2', 'Sec. 6 Presumption', 'Secs. 5 & 6 TNGA', 'Presumption triggers ONLY when instruments of gaming seized under valid Sec. 5 warrant.', 'High'),
    leaf('cma-m17-3', 'Skill Exemption', 'Sec. 11 TNGA', 'Preponderance of skill test: Rummy (K. Satyanarayana) & Horse Racing (K.R. Lakshmanan) exempt.', 'Critical'),
    leaf('cma-m17-4', 'Madras HC 2023 Ruling', 'AIGF v. State of TN (2023)', 'Upheld TN 2022 Act ban on online CHANCE games; struck down schedule ban on online Rummy/Poker.', 'Critical')
  ]),
  makeMap('cma-mm-18', '18. Special Courts & Exclusive Jurisdiction Matrix', 'PCA, POCSO, SC/ST, UAPA, PMLA, JJ Act', 'cma-exp-17', 'cma-pm-12', ['Direct cognizance without committal in SC/ST (Sec. 14) & POCSO (Sec. 33)'], 'Special Courts Matrix', 'Forums, Direct Cognizance & Appellate Hierarchy', [
    leaf('cma-m18-1', 'Sessions-Rank Special Courts', 'PCA (3), POCSO (28), SC/ST (14), PMLA (43)', 'Exclusive trial jurisdiction; direct cognizance without committal in SC/ST & POCSO.', 'Critical'),
    leaf('cma-m18-2', 'NIA & UAPA Courts', 'NIA Act Sec. 11 & 21', 'Designated Special Courts; statutory appeal lies to High Court Division Bench.', 'High'),
    leaf('cma-m18-3', 'Magistrate-Level Forums', 'PWDVA (JMFC), DP Act (JMFC), JJB (Sec. 4)', 'Civil protective orders (PWDVA) & child-friendly JJB (Magistrate + 2 social workers).', 'High'),
    leaf('cma-m18-4', 'Special Appeal Forums', 'SC/ST 14A (HC 90d) | PWDVA 29 (Sessions 30d)', 'Never confuse statutory special appeals with general BNSS revision/bail.', 'Critical')
  ]),
  makeMap('cma-mm-19', '19. Special Bail Provisions & Statutory Embargoes', 'SC/ST 18, UAPA 43D(5), PMLA 45, JJ 12, IT 77B', 'cma-exp-17', 'cma-pm-12', ['Contrast strict bail bars (SC/ST, UAPA, PMLA) against pro-bail rules (JJ 12, IT 77B)'], 'Special Bail Architecture', 'Statutory Embargoes vs Constitutional Overrides', [
    leaf('cma-m19-1', 'Anticipatory Bail Bars', 'SC/ST 18/18A | UAPA 43D(4)', 'SC/ST AB barred unless no prima facie case (Prathvi Raj); UAPA AB completely barred.', 'Critical'),
    leaf('cma-m19-2', 'Twin / Prima Facie Bars', 'PMLA 45 | UAPA 43D(5)', 'PMLA twin test upheld (Vijay Madanlal); UAPA "prima facie true" (Watali).', 'Critical'),
    leaf('cma-m19-3', 'Art. 21 Delay Override', 'K.A. Najeeb (2021)', 'Constitutional Courts (HC/SC) can grant bail despite statutory bars on prolonged trial delay.', 'Critical'),
    leaf('cma-m19-4', 'Pro-Bail Minor Acts', 'JJ Act 12 | IT Act 77B', 'JJ Act makes bail mandatory rule for juveniles; IT Act 77B makes 3-yr cyber crimes BAILABLE.', 'High')
  ]),
  makeMap('cma-mm-20', '20. Investigation, Sanction & Presumptions Under Special Laws', 'Ranks, Sanctions & Reverse Burdens', 'cma-exp-17', 'cma-pm-12', ['DSP+: SC/ST, PCA, UAPA | Inspector+: IT Act, ITP Act | DM Sanction: Arms & Explosives'], 'Special Procedure Pipeline', 'Investigator Ranks, Sanctions & Reverse Burdens', [
    leaf('cma-m20-1', 'Mandatory IO Ranks', 'Rule 7 SC/ST | Sec. 78 IT | Sec. 13 ITP', 'DSP+ (SC/ST, PCA, UAPA); Inspector+ (IT Act, ITP Act); ED (PMLA).', 'Critical'),
    leaf('cma-m20-2', 'Prior Approval / Sanction', 'PCA 17A/19 | Arms 39 | ESA 7 | UAPA 45', 'DM sanction/consent (Arms 39, ESA 7); Govt sanction (PCA 19 incl. retired, UAPA 45).', 'Critical'),
    leaf('cma-m20-3', 'Reverse Presumptions', 'PCA 20 | POCSO 29–30 | DP 8A | PMLA 24', 'Shifts rebuttal burden onto accused once foundational facts proved.', 'Critical'),
    leaf('cma-m20-4', 'Special Search Rules', 'ITP 15(2) | TN Gaming 5–6', 'ITP requires ≥1 female panch witness; TN Gaming Sec. 6 presumption needs valid Sec. 5 warrant.', 'High')
  ])
];
