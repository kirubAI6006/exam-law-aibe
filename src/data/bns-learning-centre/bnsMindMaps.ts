import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Bharatiya Nyaya Sanhita, 2023 & IPC, 1860',
    provision,
    lawVersion: 'BNS 2023 (w.e.f. 01.07.2024) | IPC 1860 (Saved u/s 358)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20062',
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

export const BNS_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('bns-mm-1', '1. IPC 1860 & BNS 2023 at a Glance', 'BNS Secs. 1–358 | IPC 1–511', 'bns-exp-liability', 'bns-prac-comparison', '20-chapter BNS architecture, new offences, omissions & Sec. 358 savings.', [
    leaf('bns-mm1-a', 'Structural Consolidation', 'Secs. 1–62 BNS', '511 IPC sections streamlined to 358 BNS sections; Sec. 2 alphabetical definitions; Attempt moved to Sec. 62.'),
    leaf('bns-mm1-b', 'Major New Offences & Punishments', 'Secs. 4(f), 69, 103(2), 111–113, 152, 304', 'Community Service, Deceitful Sex, Mob Lynching, Organised/Petty/Terrorist Acts, Sovereignty (152), Snatching (304).'),
    leaf('bns-mm1-c', 'Omissions & Sec. 358 Savings', 'Sec. 358 BNS', 'IPC 124A, 309, 377 & 497 omitted; Sec. 106(2) on hold u/S.O. 850(E); pre-01.07.2024 cases saved under IPC.')
  ]),
  makeMap('bns-mm-2', '2. Criminal Liability, Punishments & Joint Liability', 'Secs. 3(5), 4–13, 190 BNS', 'bns-exp-common-intention', 'bns-prac-general', 'Punishment spectrum and Common Intention vs Common Object.', [
    leaf('bns-mm2-a', '6 Punishments (Sec. 4 BNS)', 'Secs. 4–13 BNS', 'Adds Community Service (4(f)); Life = 20 yrs for fractions (6); Solitary confinement capped at 3m (11–12).'),
    leaf('bns-mm2-b', 'Common Intention (Sec. 3(5) / IPC 34)', 'Sec. 3(5) BNS', '2+ persons, rule of evidence, prior meeting of minds (Mahbub Shah; Pandurang; Barendra Kumar Ghosh).'),
    leaf('bns-mm2-c', 'Common Object (Sec. 190 / IPC 149)', 'Sec. 190 BNS', '5+ unlawful assembly, substantive offence, mere membership knowing offence likely.')
  ]),
  makeMap('bns-mm-3', '3. Mens Rea & Actus Reus', 'Secs. 2–3 BNS', 'bns-exp-liability', 'bns-prac-general', 'Physical act/omission, mental states, motive & strict liability.', [
    leaf('bns-mm3-a', 'Actus Reus & Illegal Omission', 'Secs. 2(1), 2(25) BNS', 'Voluntary human act or breach of statutory duty causing prohibited consequence.'),
    leaf('bns-mm3-b', 'Grading Mens Rea', 'Sec. 2 BNS', 'Intention > Knowledge > Rashness (advertent risk) > Negligence (lack of care); Motive ≠ ingredient!'),
    leaf('bns-mm3-c', 'Burden & Benefit of Doubt', 'BSA Sec. 104', 'Prosecution proves guilt beyond reasonable doubt (Kali Ram 1973; Sharad Birdhichand Sarda 1984 SC).')
  ]),
  makeMap('bns-mm-4', '4. General Exceptions (Secs. 14–33 BNS)', 'Secs. 14–33 BNS | IPC 76–95', 'bns-exp-general-exceptions', 'bns-prac-exceptions', 'Complete statutory defences negating criminal culpability.', [
    leaf('bns-mm4-a', 'Mistake, Accident & Necessity', 'Secs. 14, 17–19 BNS', 'Mistake of fact excuses (law never); lawful accident (18); necessity never justifies killing innocent (Dudley & Stephens).'),
    leaf('bns-mm4-b', 'Infancy, Insanity & Intoxication', 'Secs. 20–24 BNS', '<7 yrs doli incapax (20); 7–12 maturity (21); McNaughten legal insanity (22); involuntary intoxication (23).'),
    leaf('bns-mm4-c', 'Consent, Compulsion & De Minimis', 'Secs. 25–33 BNS', 'Consent never excuses death (25); duress excludes murder & capital State crimes (32); trifling acts (33).')
  ]),
  makeMap('bns-mm-5', '5. Right of Private Defence (Secs. 34–44 BNS)', 'Secs. 34–44 BNS | IPC 96–106', 'bns-exp-private-defence', 'bns-prac-exceptions', 'Preventive self-defence limits and lethal-force triggers.', [
    leaf('bns-mm5-a', 'Statutory Limits (Sec. 37)', 'Sec. 37 BNS', 'Proportionality, no right when recourse to authorities exists, no right vs good-faith public servant (Darshan Singh 2010).'),
    leaf('bns-mm5-b', 'Body: 7 Death Clauses (Sec. 38)', 'Sec. 38 BNS', 'Death, grievous hurt, rape, unnatural lust, kidnapping/abduction, wrongful confinement, acid attack.'),
    leaf('bns-mm5-c', 'Property: 4 Death Clauses (Sec. 41)', 'Sec. 41 & 44 BNS', 'Robbery, night house-breaking, fire/explosive to dwelling, theft/trespass with death/GH fear; Sec. 44 mob risk.')
  ]),
  makeMap('bns-mm-6', '6. Abetment (Secs. 45–60 BNS)', 'Secs. 45–60 BNS | IPC 107–120', 'bns-exp-abetment-conspiracy-attempt', 'bns-prac-inchoate', 'Three modes of abetment, abettor liability & extraterritorial Sec. 48.', [
    leaf('bns-mm6-a', 'Three Modes (Sec. 45)', 'Sec. 45 BNS', 'Instigation, Conspiracy (requires overt act!), or Intentional Aid by act/illegal omission.'),
    leaf('bns-mm6-b', 'NEW Extraterritorial Abetment', 'Secs. 47–48 BNS', 'Sec. 48 BNS newly punishes abetment outside India for offences committed in India.'),
    leaf('bns-mm6-c', 'Abettor Independent Liability', 'Sec. 46 BNS', 'Liable even if abetted act is uncommitted or principal offender is minor/insane.')
  ]),
  makeMap('bns-mm-7', '7. Criminal Conspiracy (Sec. 61 BNS)', 'Sec. 61 BNS | IPC 120A–120B', 'bns-exp-abetment-conspiracy-attempt', 'bns-prac-inchoate', 'Agreement of 2+ persons, overt act distinction & circumstantial proof.', [
    leaf('bns-mm7-a', 'Agreement of 2+ Persons', 'Sec. 61(1) BNS', 'Topandas (1955 SC): One person alone CANNOT conspire if all other named co-conspirators acquitted.'),
    leaf('bns-mm7-b', 'Overt Act Distinction', 'Sec. 61(1) Proviso', 'Conspiracy to commit an OFFENCE needs NO overt act; non-offence illegal act requires overt act.'),
    leaf('bns-mm7-c', 'Proof & Evidence Bridge', 'Sec. 61 BNS / Sec. 8 BSA', 'Kehar Singh (1988 SC): Proved via circumstantial chain & Sec. 8 BSA co-conspirator statements.')
  ]),
  makeMap('bns-mm-8', '8. Attempt & Stages of Crime (Sec. 62 BNS)', 'Sec. 62 BNS | IPC 511', 'bns-exp-abetment-conspiracy-attempt', 'bns-prac-inchoate', '4 stages of crime, proximity test & residuary Sec. 62.', [
    leaf('bns-mm8-a', '4 Stages of Crime', 'Sec. 62 BNS', 'Intention (free) → Preparation (free except war/dacoity/counterfeit) → Attempt (punishable) → Commission.'),
    leaf('bns-mm8-b', 'Preparation vs Attempt', 'Sec. 62 BNS', 'Abhayanand Mishra (1961 SC): Attempt begins once preparation ends and direct movement toward offence starts.'),
    leaf('bns-mm8-c', 'Residuary Punishment', 'Sec. 62 BNS', 'Up to half longest imprisonment term (specific attempts like 109 Murder / 110 CH prevail over Sec. 62).')
  ]),
  makeMap('bns-mm-9', '9. Culpable Homicide vs Murder', 'Secs. 100–105 BNS | IPC 299–304', 'bns-exp-murder', 'bns-prac-human-body', 'Genus-species probability test, Virsa Singh & NEW Mob Lynching.', [
    leaf('bns-mm9-a', '3-Stage Punnayya Test', 'Secs. 100–101 BNS', 'Rayavarapu Punnayya (1976 SC): Causation → Sec. 100 CH → Sec. 101 Murder without 5 Exceptions.'),
    leaf('bns-mm9-b', 'Virsa Singh Clause Thirdly', 'Sec. 101(c) BNS', 'Subjective intent to inflict THAT injury + Objective medical sufficiency in ordinary course of nature.'),
    leaf('bns-mm9-c', 'Death Penalty & Mob Lynching', 'Secs. 103–104 BNS', 'Bachan Singh rarest of rare; NEW Sec. 103(2) Mob Lynching (5+ persons); Sec. 104 discretionary (Mithu).')
  ]),
  makeMap('bns-mm-10', '10. Five Exceptions to Murder', 'Sec. 101 Exc. 1–5 BNS | IPC 300', 'bns-exp-murder-exceptions', 'bns-prac-human-body', 'Partial defences reducing Murder to CHNM (Sec. 105).', [
    leaf('bns-mm10-a', 'Exc. 1: Grave & Sudden Provocation', 'Sec. 101 Exc. 1', 'K.M. Nanavati (1962 SC): Must be grave + sudden + NO cooling-off period + 3 provisos.'),
    leaf('bns-mm10-b', 'Exc. 2–4: Defence, Public Servant & Sudden Fight', 'Sec. 101 Exc. 2–4', 'Good-faith excess of private defence (2); public servant (3); sudden fight without undue advantage (4).'),
    leaf('bns-mm10-c', 'Exc. 5: Consent (>18 Yrs)', 'Sec. 101 Exc. 5', 'Victim above 18 suffers death/takes risk with free consent → Reduces to CHNM u/s 105.')
  ]),
  makeMap('bns-mm-11', '11. Hurt, Grievous Hurt (15 Days) & Acid Attack', 'Secs. 114–136 BNS | IPC 319–358', 'bns-exp-hurt-kidnapping', 'bns-prac-human-body', 'BNS 15-day grievous hurt change, acid attacks & wrongful confinement.', [
    leaf('bns-mm11-a', 'Hurt (114) vs Grievous Hurt (116)', 'Secs. 114 & 116 BNS', '8 clauses of Grievous Hurt — 8th clause REDUCED from 20 days (IPC 320) to 15 DAYS in BNS!'),
    leaf('bns-mm11-b', 'Acid Attack (Sec. 124)', 'Sec. 124 BNS', 'Min 10 yrs to life + fine directly meeting victim\'s medical expenses; attempt u/s 124(2) (5–7 yrs).'),
    leaf('bns-mm11-c', 'Restraint, Confinement & Assault', 'Secs. 126–130 BNS', 'Restraint (1 direction) vs Confinement (all directions); Assault (gesture) vs Criminal Force (contact).')
  ]),
  makeMap('bns-mm-12', '12. Offences Against Women & Children', 'Secs. 63–99 BNS', 'bns-exp-women-children', 'bns-prac-women', 'Chapter V BNS consolidation, NEW Sec. 69 & IPC omissions.', [
    leaf('bns-mm12-a', 'Rape, Marital Age 18 & NEW Sec. 69', 'Secs. 63–70 BNS', 'Marital exception raised to 18; NEW Sec. 69 deceitful promise to marry (up to 10 yrs); Gang rape <18 = Life/Death.'),
    leaf('bns-mm12-b', 'Modesty, Dowry Death & Cruelty', 'Secs. 74–86 BNS', 'Rupan Deol Bajaj (74); Dowry Death 7 yrs (80); Cruelty (85–86 + Arnesh Kumar); Gurmit Singh testimony.'),
    leaf('bns-mm12-c', 'Omitted IPC Provisions', 'BNS Ch. V', 'Old IPC Sec. 497 (Adultery — Joseph Shine) & Sec. 377 (Unnatural Offences) OMITTED in BNS.')
  ]),
  makeMap('bns-mm-13', '13. Kidnapping, Abduction & Trafficking', 'Secs. 137–146 BNS | IPC 359–374', 'bns-exp-hurt-kidnapping', 'bns-prac-human-body', 'Uniform 18-year kidnapping age in BNS vs continuing abduction.', [
    leaf('bns-mm13-a', 'Kidnapping (Sec. 137 — Uniform <18!)', 'Sec. 137 BNS', 'From India OR lawful guardianship (<18 yrs for BOTH boys & girls in BNS!); strict liability; completed on taking.'),
    leaf('bns-mm13-b', 'Abduction (Sec. 138)', 'Sec. 138 BNS', 'Any age; requires force or deceitful inducement; continuing offence; punishable only with criminal intent.'),
    leaf('bns-mm13-c', 'Trafficking & Forced Labour', 'Secs. 143–146 BNS', 'Human trafficking (143), exploitation of trafficked child/person (144), unlawful compulsory labour (146).')
  ]),
  makeMap('bns-mm-14', '14. Theft & NEW Snatching', 'Secs. 303–307 BNS | IPC 378–382', 'bns-exp-theft-snatching', 'bns-prac-property', 'Dishonest moving of movable property + brand-new Sec. 304 Snatching.', [
    leaf('bns-mm14-a', '5 Ingredients of Theft (Sec. 303)', 'Sec. 303 BNS', 'Dishonest intention + movable property + out of possession + without consent + moving (Pyare Lal Bhargava).'),
    leaf('bns-mm14-b', 'Community Service Proviso', 'Sec. 303(2) Proviso', 'First-time theft < ₹5,000 where property is returned/restored → punishable with Community Service!'),
    leaf('bns-mm14-c', 'NEW Snatching (Sec. 304 BNS)', 'Sec. 304 BNS', 'Sudden, quick, or forcible grabbing/seizing movable property from person → up to 3 years + fine.')
  ]),
  makeMap('bns-mm-15', '15. Extortion (Sec. 308 BNS)', 'Sec. 308 BNS | IPC 383–389', 'bns-exp-theft-snatching', 'bns-prac-property', 'Wrongful consent obtained via fear of injury & delivery.', [
    leaf('bns-mm15-a', 'Essential Elements', 'Sec. 308(1) BNS', 'Intentionally putting person in fear of injury + dishonestly inducing delivery of movable OR immovable property.'),
    leaf('bns-mm15-b', 'Theft vs Extortion', 'Secs. 303 & 308', 'Theft = movable only, NO consent; Extortion = movable/immovable, wrongful consent + delivery.'),
    leaf('bns-mm15-c', 'When Extortion Becomes Robbery', 'Sec. 309(3) BNS', 'Offender in presence of victim putting him in fear of instant death, hurt, or wrongful restraint.')
  ]),
  makeMap('bns-mm-16', '16. Robbery & Dacoity', 'Secs. 309–313 BNS | IPC 390–402', 'bns-exp-theft-snatching', 'bns-prac-property', 'Aggravated theft/extortion (1–4) vs 5+ persons Dacoity.', [
    leaf('bns-mm16-a', 'Robbery (Sec. 309)', 'Sec. 309 BNS', 'Every robbery is either aggravated theft or aggravated extortion; up to 10 yrs (14 yrs on highway at night).'),
    leaf('bns-mm16-b', 'Dacoity (Sec. 310 — 5+ Persons)', 'Sec. 310 BNS', 'Robbery committed or attempted by 5 or more persons conjointly; Dacoity with murder u/310(3) = Death/Life.'),
    leaf('bns-mm16-c', 'Preparation & Assembling Punishable', 'Sec. 310(4)–(5) BNS', 'Rare exception where even mere preparation (10 yrs) and assembling (7 yrs) are substantive offences!')
  ]),
  makeMap('bns-mm-17', '17. Criminal Breach of Trust & Misappropriation', 'Secs. 314–316 BNS | IPC 403–409', 'bns-exp-cbt-cheating', 'bns-prac-property', 'Entrustment + subsequent dishonest conversion vs accidental finding.', [
    leaf('bns-mm17-a', 'Criminal Misappropriation (Sec. 314)', 'Sec. 314 BNS', 'Movable property ONLY; innocent initial possession (no entrustment) followed by dishonest conversion.'),
    leaf('bns-mm17-b', 'Criminal Breach of Trust (Sec. 316)', 'Sec. 316 BNS', 'Lawful ENTRUSTMENT/dominion (movable or immovable) + dishonest misappropriation/violation of legal direction.'),
    leaf('bns-mm17-c', 'Aggravated CBT', 'Sec. 316(3)–(5) BNS', 'Carrier/warehouse (7 yrs), clerk/servant (7 yrs), public servant/banker/agent (Life or 10 yrs).')
  ]),
  makeMap('bns-mm-18', '18. Cheating (Sec. 318 BNS)', 'Secs. 318–319 BNS | IPC 415–420', 'bns-exp-cbt-cheating', 'bns-prac-property', 'Deception at inception vs mere civil breach of contract.', [
    leaf('bns-mm18-a', 'Dishonest Intent at Inception', 'Sec. 318 BNS', 'Hridaya Ranjan (2000 SC) & S.W. Palanitkar (2002 SC): Deception MUST exist at the very start!'),
    leaf('bns-mm18-b', 'Cheating & Delivery of Property', 'Sec. 318(4) BNS', 'Replaces old Sec. 420 IPC — dishonestly inducing delivery of property/valuable security (up to 7 yrs).'),
    leaf('bns-mm18-c', 'Cheating by Personation', 'Sec. 319 BNS', 'Replaces old Sec. 416/419 IPC — pretending to be another real or imaginary person (up to 5 yrs).')
  ]),
  makeMap('bns-mm-19', '19. Forgery & False Documents (Secs. 335–350 BNS)', 'Secs. 335–350 BNS | IPC 463–489', 'bns-exp-forgery-defamation', 'bns-prac-docs-defamation', 'Making false document/electronic record & using forged documents.', [
    leaf('bns-mm19-a', 'Making False Document (Sec. 335)', 'Sec. 335 BNS', 'Includes electronic records; Mohd. Ibrahim (2009 SC): selling another\'s land in own name ≠ false document.'),
    leaf('bns-mm19-b', 'Forgery & Valuable Security', 'Secs. 336–338 BNS', 'Forgery for cheating (336(3) — 7 yrs); Forgery of valuable security/will (338 — Life/10 yrs).'),
    leaf('bns-mm19-c', 'Using Forged Document & Accounts', 'Secs. 340 & 344 BNS', 'Using forged document as genuine (340 — old 471); Falsification of accounts (344 — old 477A).')
  ]),
  makeMap('bns-mm-20', '20. Criminal Intimidation & Defamation', 'Secs. 351–356 BNS | IPC 499–506', 'bns-exp-forgery-defamation', 'bns-prac-docs-defamation', 'Threatening alarm, 10 Defamation Exceptions & Community Service.', [
    leaf('bns-mm20-a', 'Criminal Intimidation (Sec. 351)', 'Sec. 351 BNS', 'Threatening injury to person, reputation or property to cause alarm (2 yrs; death/fire threat = 7 yrs).'),
    leaf('bns-mm20-b', 'Defamation (Sec. 356 — 10 Exceptions)', 'Sec. 356 BNS', 'Exc. 1: Truth FOR PUBLIC GOOD; upheld in Subramanian Swamy (2016 SC); Sec. 356(2) adds Community Service!'),
    leaf('bns-mm20-c', 'Public Mischief & Arrest Safeguards', 'Sec. 353 BNS / Sec. 35 BNSS', 'Sec. 353 includes false electronic info; Arnesh Kumar & Satender Antil safeguard ≤7-yr offences.')
  ])
];
