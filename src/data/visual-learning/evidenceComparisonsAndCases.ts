import type { ActComparisonRow, VisualDoctrineNode, VisualCaseNode } from '../../types/visualLearning';
import { BSA_URL } from './evidenceMindMaps';

export const EVIDENCE_ACT_COMPARISONS: ActComparisonRow[] = [
  { topic: '1. Relevancy of Facts & Res Gestae', historicalAct: 'IEA 1872', historicalSection: 'Sec. 5–16', currentAct: 'BSA 2023', currentSection: 'Sec. 3–14', keyChange: 'Renumbered (-2); wording substantially identical.', verificationStatus: 'Verified' },
  { topic: '2. Admissions', historicalAct: 'IEA 1872', historicalSection: 'Sec. 17–23, 31', currentAct: 'BSA 2023', currentSection: 'Sec. 15–21, 25', keyChange: 'Renumbered; electronic statements explicitly included in definitions.', verificationStatus: 'Verified' },
  { topic: '3. Confessions & Police Discovery', historicalAct: 'IEA 1872', historicalSection: 'Sec. 24–30', currentAct: 'BSA 2023', currentSection: 'Sec. 22–24', keyChange: 'Modified: "Coercion" added in Sec. 22; Sec. 25–27 merged into Sec. 23; Sec. 24 Expl. covers trial in absentia.', verificationStatus: 'Verified' },
  { topic: '4. Dying Declarations & Sec. 32', historicalAct: 'IEA 1872', historicalSection: 'Sec. 32–33', currentAct: 'BSA 2023', currentSection: 'Sec. 26–27', keyChange: 'Renumbered (32(1) → 26(a)); substantive judicial tests preserved.', verificationStatus: 'Verified' },
  { topic: '5. Expert Opinion', historicalAct: 'IEA 1872', historicalSection: 'Sec. 45–51', currentAct: 'BSA 2023', currentSection: 'Sec. 39–45', keyChange: 'Modified: Sec. 39(1) adds "any other field"; Sec. 39(2) incorporates Examiner of Electronic Evidence.', verificationStatus: 'Verified' },
  { topic: '6. Oral Evidence', historicalAct: 'IEA 1872', historicalSection: 'Sec. 59–60', currentAct: 'BSA 2023', currentSection: 'Sec. 54–55', keyChange: 'Substantially identical; electronic witness testimony permitted via BNSS.', verificationStatus: 'Verified' },
  { topic: '7. Documentary Evidence', historicalAct: 'IEA 1872', historicalSection: 'Sec. 61, 74–78, 91–92', currentAct: 'BSA 2023', currentSection: 'Sec. 56, 74–77, 94–95', keyChange: 'Sec. 2(1)(d) explicitly embeds electronic & digital records inside "Document".', verificationStatus: 'Verified' },
  { topic: '8. Primary & Secondary Evidence', historicalAct: 'IEA 1872', historicalSection: 'Sec. 62–65', currentAct: 'BSA 2023', currentSection: 'Sec. 57–60', keyChange: 'Modified: Sec. 57 Expl. 4–7 expands Primary Evidence to electronic files; Sec. 58 adds oral/written admissions & skilled person testimony.', verificationStatus: 'Verified' },
  { topic: '9. Electronic Records Admissibility', historicalAct: 'IEA 1872', historicalSection: 'Sec. 65A–65B', currentAct: 'BSA 2023', currentSection: 'Sec. 61–63 + Schedule', keyChange: 'Modified: Sec. 61 bars denying admissibility solely for electronic form; Sec. 63(4) mandates Schedule certificate (Part A + Part B expert + Hash).', verificationStatus: 'Verified' },
  { topic: '10. Burden of Proof', historicalAct: 'IEA 1872', historicalSection: 'Sec. 101–110', currentAct: 'BSA 2023', currentSection: 'Sec. 104–113', keyChange: 'Shifted +3; substantive allocation & criminal exceptions (108/105) identical.', verificationStatus: 'Verified' },
  { topic: '11. Presumptions (May/Shall/Conclusive)', historicalAct: 'IEA 1872', historicalSection: 'Sec. 4, 111A–114A', currentAct: 'BSA 2023', currentSection: 'Sec. 2(1), 114–120', keyChange: 'Consolidated in Sec. 2(1); Legitimacy 112→116; Dowry Death 113B→118; Rape Consent 114A→120.', verificationStatus: 'Verified' },
  { topic: '12. Estoppel', historicalAct: 'IEA 1872', historicalSection: 'Sec. 115–117', currentAct: 'BSA 2023', currentSection: 'Sec. 121–123', keyChange: 'Renumbered (+6); wording & judicial principles identical.', verificationStatus: 'Verified' },
  { topic: '13. Witnesses & Privileges', historicalAct: 'IEA 1872', historicalSection: 'Sec. 118–134', currentAct: 'BSA 2023', currentSection: 'Sec. 124–139', keyChange: 'Modernized terminology; Sec. 165 BSA bars courts from inquiring into Ministerial advice to President (Art. 74(2)).', verificationStatus: 'Verified' },
  { topic: '14. Examination of Witnesses', historicalAct: 'IEA 1872', historicalSection: 'Sec. 135–166', currentAct: 'BSA 2023', currentSection: 'Sec. 140–168', keyChange: 'Renumbered; Chief/Cross/Re-exam, Hostile (157/154) & Contradiction (148/145) preserved.', verificationStatus: 'Verified' },
  { topic: '15. Improper Admission or Rejection', historicalAct: 'IEA 1872', historicalSection: 'Sec. 167', currentAct: 'BSA 2023', currentSection: 'Sec. 169', keyChange: 'Identical appellate harmless-error rule; Sec. 170 BSA adds Repeal & Savings.', verificationStatus: 'Verified' }
];

export const EVIDENCE_DOCTRINES: VisualDoctrineNode[] = [
  {
    id: 'ev-doc-adm-conf',
    name: 'Admission vs Confession (Genus & Species)',
    constitutionalBasis: 'Sec. 15–25 BSA / Sec. 17–31 IEA',
    meaning: 'Every confession is an admission, but NOT every admission is a confession. Admissions apply to civil & criminal cases; confessions apply ONLY to criminal proceedings and directly admit guilt.',
    whenApplies: 'Distinguishing self-harming civil/criminal statements from full incriminating confessions.',
    legalTest: 'Pakala Narayana Swami (1939): Does the statement admit the offence in terms, or substantially all facts constituting the offence?',
    keyCases: ['Pakala Narayana Swami v. Emperor (1939)', 'Palvinder Kaur v. State of Punjab (1952)'],
    hypotheticalExample: 'Accused admitting "I owned the knife" is an Admission (not confession); "I stabbed X with my knife" is a Confession.',
    relatedProvisions: ['Sec. 15 BSA', 'Sec. 22–24 BSA'],
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL
  },
  {
    id: 'ev-doc-presumptions',
    name: 'May Presume vs Shall Presume vs Conclusive Proof',
    constitutionalBasis: 'Sec. 2(1)(h), (l), (b) BSA / Sec. 4 IEA',
    meaning: 'Three graded tiers of judicial inference: Discretionary fact inference (May) → Mandatory rebuttable law inference (Shall) → Irrebuttable statutory bar (Conclusive).',
    whenApplies: 'Determining whether evidence to disprove a presumed fact is legally permissible.',
    legalTest: 'Check statutory verb: "may presume" (court option), "shall presume" (must presume until disproved), "conclusive proof" (disproof barred).',
    keyCases: ['Goutam Kundu v. State of W.B. (1993)', 'Aparna Ajinkya Firodia (2023)'],
    hypotheticalExample: 'Sec. 116 BSA (112 IEA) birth during valid marriage = Conclusive Proof of legitimacy unless non-access is proved.',
    relatedProvisions: ['Sec. 2(1) BSA', 'Sec. 116, 118, 119, 120 BSA'],
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL
  },
  {
    id: 'ev-doc-admiss-weight',
    name: 'Relevancy vs Admissibility vs Mode of Proof vs Weight',
    constitutionalBasis: 'Sec. 3, 56–63, 169 BSA',
    meaning: 'Four distinct judicial gates: (1) Relevancy = logical/legal nexus; (2) Admissibility = not barred by exclusionary rule; (3) Mode of Proof = proper primary/secondary/certificate authentication; (4) Weight = persuasive probative value.',
    whenApplies: 'Marking exhibits and evaluating documentary or electronic evidence during trial.',
    legalTest: 'Mere marking of a document as an Exhibit does NOT dispense with proof of its contents or guarantee probative weight (Sait Tarajee Khimchand).',
    keyCases: ['R.V.E. Venkatachala Gounder (2003)', 'Arjun Panditrao Khotkar (2020)'],
    hypotheticalExample: 'A relevant WhatsApp printout is inadmissible without Sec. 63(4) BSA certificate; even with certificate, court still evaluates tampering & context (weight).',
    relatedProvisions: ['Sec. 3 BSA', 'Sec. 60, 63 BSA'],
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL
  },
  {
    id: 'ev-doc-transition',
    name: 'IEA 1872 ↔ BSA 2023 Transition & Savings Rule',
    constitutionalBasis: 'Sec. 170(2) BSA 2023',
    meaning: 'Proceedings/trials/inquiries pending immediately before 1 July 2024 continue under IEA 1872; fresh proceedings initiated on/after 1 July 2024 are governed by BSA 2023.',
    whenApplies: 'Determining which Act’s section numbers and certificate schedule govern a pending or newly instituted trial.',
    legalTest: 'Check date of commencement of trial/inquiry/proceeding (NOT solely the date of alleged offence), alongside existing judicial precedent continuity.',
    keyCases: ['Sec. 170(2) BSA 2023 Statutory Savings Clause'],
    hypotheticalExample: 'An FIR registered in June 2024 with pending trial continues under IEA 1872; a fresh complaint/trial instituted in August 2024 applies BSA 2023.',
    relatedProvisions: ['Sec. 170 BSA 2023', 'Sec. 531 BNSS 2023'],
    verificationStatus: 'Verified',
    sourceUrl: BSA_URL
  }
];

export const EVIDENCE_LANDMARK_CASES: VisualCaseNode[] = [
  { id: 'evc-sharad', name: 'Sharad Birdhichand Sarda v. State of Maharashtra', year: 1984, articles: 'Circumstantial Evidence · Sec. 26(a) BSA / 32(1) IEA', factsBrief: 'Wife died of cyanide poisoning; prosecution relied purely on circumstantial evidence and prior letters.', constitutionalIssue: 'Standard required to convict solely on circumstantial evidence.', principle: 'Laid down the 5 Golden Principles ("Panchsheel"): circumstances must be fully established, consistent ONLY with guilt, conclusive, exclude every other hypothesis, and form a complete chain.', significance: 'Binding benchmark for every circumstantial criminal trial in India.', connectedDoctrines: ['Burden of Proof', 'Dying Declaration'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-pakala', name: 'Pakala Narayana Swami v. King Emperor', year: 1939, articles: 'Sec. 26(a) & 22 BSA / Sec. 32(1) & 24 IEA', factsBrief: 'Deceased told wife he was going to Berhampur to collect debt from accused’s wife; body found in trunk.', constitutionalIssue: 'Scope of "circumstances of transaction resulting in death" and definition of Confession.', principle: 'Statement about journey leading to death is admissible u/s 32(1)/26(a); Confession must admit the offence in terms or substantially all facts constituting it.', significance: 'Twin landmark defining both Dying Declaration reach and Confession boundary.', connectedDoctrines: ['Admission vs Confession', 'Dying Declaration'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-pulukuri', name: 'Pulukuri Kottaya v. King Emperor', year: 1947, articles: 'Sec. 23 Proviso BSA / Sec. 27 IEA', factsBrief: 'Accused in police custody stated he stabbed deceased with spear and hid it; spear recovered.', constitutionalIssue: 'What constitutes "fact discovered" under Sec. 27 IEA / Sec. 23 Proviso BSA.', principle: '"Fact discovered" is NOT merely physical object — it embraces place of concealment & accused’s knowledge; past incriminating user ("with which I stabbed") MUST be excised.', significance: 'Most frequently tested confession-discovery rule in Judiciary & AIBE.', connectedDoctrines: ['Confession & Discovery'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-anvar', name: 'Anvar P.V. v. P.K. Basheer', year: 2014, articles: 'Sec. 63 BSA / Sec. 65B IEA', factsBrief: 'Election petition relied on CDs of speeches without Sec. 65B(4) certificate.', constitutionalIssue: 'Whether secondary electronic records can be proved by oral evidence u/s 63/65 without Sec. 65B(4) certificate.', principle: 'Overruled Navjot Sandhu; Sec. 65B is a complete code — mandatory certificate required for secondary electronic evidence.', significance: 'Restored statutory discipline for electronic records.', connectedDoctrines: ['Admissibility vs Weight', 'Electronic Evidence'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-arjun', name: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal', year: 2020, articles: 'Sec. 63 BSA / Sec. 65B IEA', factsBrief: 'Nomination CCTV footage tendered in election trial without Returning Officer’s Sec. 65B(4) certificate.', constitutionalIssue: 'Whether Sec. 65B(4) certificate is mandatory when party is not in possession of original device.', principle: '3-Judge Bench overruled Shafhi Mohammad: Certificate is mandatory for secondary copies (not needed if original primary device produced); if custodian refuses, court may summon certificate.', significance: 'Final settled law governing electronic evidence certificates.', connectedDoctrines: ['Electronic Evidence', 'Admissibility vs Weight'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-gurmit', name: 'State of Punjab v. Gurmit Singh', year: 1996, articles: 'Witness Credibility · Sec. 124 BSA / 118 IEA', factsBrief: 'Trial court acquitted rape accused seeking corroboration of prosecutrix’s testimony.', constitutionalIssue: 'Whether conviction in sexual offence can rest on sole testimony of prosecutrix.', principle: 'Sole testimony of rape survivor, if inspiring confidence, requires NO corroboration; trials must be in-camera and sensitive.', significance: 'Foundational witness-appreciation precedent for Magistrates & Sessions Judges.', connectedDoctrines: ['Witness Appreciation'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-laxman', name: 'Laxman v. State of Maharashtra', year: 2002, articles: 'Sec. 26(a) BSA / Sec. 32(1) IEA', factsBrief: 'Magistrate recorded dying declaration without doctor’s formal endorsement of mental fitness.', constitutionalIssue: 'Whether doctor’s fitness certificate is mandatory for admissibility of a dying declaration.', principle: '5-Judge Constitution Bench overruled Paparambaka Rosamma: Doctor’s certification is a rule of caution, NOT mandatory if recorder’s testimony establishes declarant was fit & conscious.', significance: 'Prevents mechanical rejection of truthful dying declarations.', connectedDoctrines: ['Dying Declaration'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-khushal', name: 'Khushal Rao v. State of Bombay', year: 1958, articles: 'Sec. 26(a) BSA / Sec. 32(1) IEA', factsBrief: 'Accused convicted solely on consistent dying declarations made by victim.', constitutionalIssue: 'Whether an uncorroborated dying declaration can be the sole basis of conviction.', principle: 'No absolute rule of law requires corroboration; if court is satisfied dying declaration is true and voluntary, conviction can rest solely on it.', significance: 'Classic 5-point test for evaluating dying declarations.', connectedDoctrines: ['Dying Declaration'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-selvi', name: 'Selvi v. State of Karnataka', year: 2010, articles: 'Art. 20(3) · Sec. 23 Proviso BSA / 27 IEA', factsBrief: 'Challenge to involuntary narco-analysis, polygraph & brain-mapping during police investigation.', constitutionalIssue: 'Whether involuntary neuro-scientific tests violate Art. 20(3) and Art. 21.', principle: 'Involuntary narco-analysis/polygraph/BEAP are unconstitutional; voluntary test results themselves inadmissible, though subsequent physical discovery u/s 27 IEA / 23 BSA may be admitted.', significance: 'Crucial Constitution–Evidence bridge on testimonial compulsion.', connectedDoctrines: ['Confession & Discovery'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-tomaso', name: 'Tomaso Bruno v. State of Uttar Pradesh', year: 2015, articles: 'Sec. 63 & 119 Ill.(g) BSA / Sec. 65B & 114(g) IEA', factsBrief: 'Hotel CCTV footage & call records were neither collected nor produced by prosecution in murder trial.', constitutionalIssue: 'Effect of prosecution’s failure to produce best available electronic evidence (CCTV).', principle: 'Withholding best electronic evidence (CCTV/CDR) attracts adverse inference u/s 114(g) IEA / 119(g) BSA; accused acquitted.', significance: 'Highlights electronic evidence as best evidence in modern trials.', connectedDoctrines: ['Electronic Evidence', 'Presumptions'], verificationStatus: 'Verified', sourceUrl: BSA_URL },
  { id: 'evc-kashiram', name: 'State of Rajasthan v. Kashi Ram', year: 2006, articles: 'Sec. 109 BSA / Sec. 106 IEA', factsBrief: 'Wife & daughters killed inside locked house; husband last seen with them absconded and gave no explanation.', constitutionalIssue: 'Operation of Sec. 106 IEA / 109 BSA (facts within special knowledge) in last-seen cases.', principle: 'Once prosecution establishes prima facie "last seen together", failure of accused to offer reasonable explanation u/s 106/109 forms an additional incriminating link in circumstantial chain.', significance: 'Leading authority on special-knowledge evidential burden.', connectedDoctrines: ['Burden of Proof'], verificationStatus: 'Verified', sourceUrl: BSA_URL }
];
