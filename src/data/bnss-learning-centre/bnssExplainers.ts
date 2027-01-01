import type { CpcExplainer } from '../cpc-learning-centre/types';

function makeBnssExplainer(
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
      'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023, w.e.f. 1 July 2024 — S.O. 848(E))',
      'Code of Criminal Procedure, 1973 (Act No. 2 of 1974 — Repealed u/s 531 BNSS with savings)',
      'Supreme Court of India & Madras High Court Judgments'
    ],
    verificationStatus: 'Verified Against Primary Source',
    provenance: {
      sourceWebsite: 'LegalRepublic Student Corner',
      sourceUrl: `https://www.legalrepublic.in/student-corner/bnss/${slug}/`,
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

export const BNSS_EXPLAINERS: CpcExplainer[] = [
  makeBnssExplainer(
    'bnss-exp-01',
    'statutory',
    'Preliminary, Definitions & Sec. 531 BNSS Repeal and Savings',
    'Secs. 1–5 & 531 BNSS, 2023 (corresp. Secs. 1–5 & 484 CrPC, 1973)',
    'BNSS 2023 (531 sections, 39 chapters) came into force on 1 July 2024 (S.O. 848(E)), repealing CrPC 1973 (484 sections) while saving pending appeals, applications, trials, inquiries, and investigations u/s 531(2)(a).',
    'Section 1 BNSS sets out commencement (1 July 2024) and territorial application (excludes Chapters IX, XI, XII in Nagaland & tribal areas unless notified). Section 2 introduces new statutory definitions: audio-video electronic means [2(1)(a)], bail [2(1)(b)], bail bond [2(1)(d)], bond [2(1)(e)], electronic communication [2(1)(i)]. Section 4 mandates that all BNS offences be investigated, inquired into, and tried under BNSS, while special laws prevail u/s 5. Crucially, Sec. 531(2)(a) saves any appeal, application, trial, inquiry, or investigation pending immediately before 1 July 2024 to continue under CrPC 1973. Conversely, an FIR registered on or after 1 July 2024 (even for a pre-1 July 2024 IPC offence) is governed procedurally by BNSS.',
    [
      '531 sections across 39 Chapters + 2 Schedules (vs 484 sections in CrPC)',
      'New definitions: bail, bail bond, bond, audio-video electronic means, electronic communication',
      'Sec. 4 & 5: Generalia specialibus non derogant — special statutes (NDPS, UAPA, POCSO, PMLA) override BNSS',
      'Sec. 531(2)(a): Pending investigation, inquiry, trial, application, or appeal continues under CrPC 1973'
    ],
    [
      'FIR registered before 1 July 2024 → CrPC 1973 governs investigation & resulting trial/appeal (subject to HC rulings on fresh appeals)',
      'FIR registered on/after 1 July 2024 → BNSS 2023 governs procedure (even if substantive offence is IPC 1860)'
    ],
    [
      'Chapters IX, XI, XII (security, public order, preventive police action) do not automatically apply to Nagaland & tribal areas u/s 1(2)',
      'Special local/central laws override BNSS u/s 5 unless silent'
    ],
    [
      'Substantive transition (Sec. 358 BNS + Art. 20(1)): date of OFFENCE decides IPC vs BNS',
      'Procedural transition (Sec. 531 BNSS): date of INITIATION/PENDENCY of proceeding decides CrPC vs BNSS'
    ],
    ['Maneka Gandhi v. Union of India (1978)', 'State of Haryana v. Bhajan Lal (1992)'],
    'An offence occurred on 10 June 2024, but the FIR is registered on 5 July 2024. Police register substantive charges under IPC 1860, while investigation, remand, and trial follow BNSS 2023.',
    [
      'Applying BNSS to an investigation already pending on 30 June 2024 (violates Sec. 531(2)(a))',
      'Assuming CrPC had statutory definitions of "bail" and "bail bond" (those are NEW in Sec. 2(1) BNSS)'
    ],
    [
      'BNSS commencement: 1 July 2024 (S.O. 848(E))',
      'Total sections: BNSS = 531 (39 Chapters); CrPC = 484',
      'Repeal & Savings: Sec. 531 BNSS (corresp. Sec. 484 CrPC)'
    ],
    [
      'Analyse the transitional matrix under Sec. 531(2)(a) BNSS for pending investigations, fresh FIRs for old offences, and post-1 July 2024 appeals from pre-1 July 2024 convictions.'
    ],
    ['bnss-exp-02', 'bnss-exp-18'],
    ['bnss-ba-01', 'bnss-ba-20'],
    ['bnss-case-11'],
    'bnss-mm-01',
    'bnss-pm-01',
    'preliminary-sec531'
  ),

  makeBnssExplainer(
    'bnss-exp-02',
    'statutory',
    'Criminal Courts, Abolition of Metropolitan Magistrates & Sentencing Powers',
    'Secs. 6–29 BNSS, 2023 (corresp. Secs. 6–35 CrPC, 1973)',
    'BNSS streamlines criminal courts into 4 classes by abolishing Metropolitan Magistrates and Assistant Sessions Judges, while enhancing Magistrate fine limits and adding Community Service.',
    'Under Sec. 6 BNSS (corresp. Sec. 6 CrPC), besides High Courts and courts under other laws, every State has 4 classes of Criminal Courts: (i) Courts of Session, (ii) Judicial Magistrates of the First Class (JMFC), (iii) Judicial Magistrates of the Second Class (JMSC), and (iv) Executive Magistrates. BNSS completely omits Metropolitan Areas (old CrPC Sec. 8), Metropolitan Magistrates (old Sec. 16), and Assistant Sessions Judges (old Sec. 9(3)/28(3)). Under Sec. 22 BNSS, High Court may pass any lawful sentence, and Sessions/Additional Sessions Judge may pass any sentence (death sentence requires HC confirmation u/s 407 BNSS). Under Sec. 23 BNSS (corresp. Sec. 29 CrPC): CJM up to 7 yrs; JMFC up to 3 yrs and/or fine up to ₹50,000 (raised from ₹10,000) or Community Service; JMSC up to 1 yr and/or fine up to ₹10,000 (raised from ₹5,000) or Community Service. Sec. 20 establishes State & District Directorates of Prosecution.',
    [
      '4 Classes u/s 6 BNSS: Court of Session, JMFC, JMSC, Executive Magistrate',
      'Abolished in BNSS: Metropolitan Magistrates & Assistant Sessions Judges',
      'JMFC sentencing (Sec. 23(2)): ≤3 years, fine ≤₹50,000 (was ₹10,000), or Community Service',
      'JMSC sentencing (Sec. 23(3)): ≤1 year, fine ≤₹10,000 (was ₹5,000), or Community Service',
      'Sec. 25 BNSS: Consecutive vs concurrent sentences at one trial (aggregate ≤20 years — raised from 14 years u/CrPC 31(2)(a)!)'
    ],
    [
      'Death sentence by Sessions/Additional Sessions Judge cannot be executed without High Court confirmation u/s 407 BNSS (Ch. XXX)',
      'Directorate of Prosecution u/s 20 BNSS: State Director (15 yrs advocate/Sessions Judge) + District Deputy Director'
    ],
    [
      'Default imprisonment u/s 24 BNSS cannot exceed 1/4th of Magistrate’s substantive imprisonment power if substantive sentence also imposed'
    ],
    [
      'CrPC Sec. 29 JMFC fine = ₹10,000 vs BNSS Sec. 23 JMFC fine = ₹50,000 + Community Service',
      'CrPC Sec. 31(2)(a) consecutive cap = 14 years vs BNSS Sec. 25(2)(a) cap = 20 years'
    ],
    ['Zahira Habibulla H. Sheikh v. State of Gujarat (2004)'],
    'A JMFC in Chennai (formerly Metropolitan Magistrate) convicts an accused for theft and imposes ₹40,000 fine under BNSS Sec. 23(2) — valid under BNSS, though it would have exceeded the old ₹10,000 CrPC cap.',
    [
      'Listing Metropolitan Magistrate as an existing class under Sec. 6 BNSS (abolished!)',
      'Stating JMFC fine limit as ₹10,000 instead of ₹50,000 under Sec. 23(2) BNSS',
      'Forgetting the consecutive sentence aggregate cap rose from 14 years (CrPC 31) to 20 years (BNSS 25)'
    ],
    [
      'Sec. 6 BNSS: 4 classes (no Metropolitan Magistrate)',
      'Sec. 23 BNSS: CJM 7 yrs; JMFC 3 yrs / ₹50,000 / Community Service; JMSC 1 yr / ₹10,000 / Community Service',
      'Sec. 25(2)(a) BNSS: Consecutive sentences cap = 20 years (was 14 years)'
    ],
    [
      'Compare the hierarchy and sentencing jurisdiction of criminal courts under CrPC 1973 and BNSS 2023, highlighting the abolition of Metropolitan Magistrates and Assistant Sessions Judges.'
    ],
    ['bnss-exp-01', 'bnss-exp-11'],
    ['bnss-ba-02'],
    ['bnss-case-12'],
    'bnss-mm-02',
    'bnss-pm-01',
    'criminal-courts-and-powers'
  ),

  makeBnssExplainer(
    'bnss-exp-03',
    'statutory',
    'Arrest Without Warrant, Notice of Appearance & Handcuff Safeguards (Arrest Centre)',
    'Secs. 35–62 BNSS, 2023 (corresp. Secs. 41–60A CrPC, 1973)',
    'Chapter V BNSS consolidates arrest without warrant & notice of appearance in Sec. 35, protects infirm/elderly (>60 yrs) persons u/s 35(7), codifies arrest rights, and introduces Sec. 43(3) handcuff norms.',
    'Section 35(1) BNSS merges CrPC Secs. 41 and 41A. For offences punishable up to 7 years, police CANNOT arrest automatically — written reasons matching Sec. 35(1)(b)(ii) (prevent further offence, proper investigation, prevent tampering, ensure court presence) are mandatory, failing which Notice of Appearance u/s 35(3) must issue (Arnesh Kumar). NEW Sec. 35(7) bars arrest without prior DSP permission for offences punishable <3 years if the accused is infirm or above 60 years. Sec. 36 codifies D.K. Basu arrest memo (attested by family/respectable witness + countersigned by arrestee). Sec. 37 mandates a Designated Police Officer in every district/station to display arrest details digitally. Sec. 43(3) (NEW) permits handcuffs strictly for habitual/repeat offenders, escapees, or grave specified offences (organised crime, terror, murder, rape, acid attack, drugs, arms, trafficking, child sexual offences, economic offences). Women cannot be arrested after sunset and before sunrise except in exceptional circumstances with prior JMFC written permission (Sec. 43(5)). Sec. 47 (grounds of arrest), Sec. 48 (inform relative/friend), Sec. 53 (medical exam), Sec. 57–58 (24-hour Magistrate production, excluding journey time).',
    [
      'Sec. 35(1)(b) & 35(3): Written necessity for arrest in ≤7-year offences; else Notice of Appearance',
      'Sec. 35(7) (NEW): Prior DSP permission mandatory to arrest infirm or >60-year-old for <3-year offence',
      'Sec. 36 & 37: D.K. Basu arrest memo + District Designated Police Officer register',
      'Sec. 43(3) (NEW): Statutory handcuff power restricted to grave/habitual categories',
      'Sec. 43(5): Sunset-to-sunrise bar on arresting women without prior JMFC permission',
      'Sec. 57–58: Mandatory production before Magistrate within 24 hours (Art. 22(2))'
    ],
    [
      'Arrest is a power, not an obligation — necessity must be recorded (Joginder Kumar; Arnesh Kumar)',
      'Sec. 38 BNSS: Right to meet advocate of choice during interrogation (not throughout)'
    ],
    [
      'Private person may arrest u/s 40 BNSS if non-bailable & cognizable offence committed in their presence or proclaimed offender (hand over to police within 6 hours — NEW time limit!)'
    ],
    [
      'CrPC 41 & 41A were separate sections → merged into Sec. 35 BNSS',
      'CrPC had NO statutory handcuff clause → BNSS adds Sec. 43(3) for specified serious/habitual offenders',
      'Private arrest handover u/s 40 BNSS now has an explicit 6-hour limit'
    ],
    ['D.K. Basu v. State of West Bengal (1997)', 'Joginder Kumar v. State of U.P. (1994)', 'Arnesh Kumar v. State of Bihar (2014)', 'Siddharth v. State of U.P. (2021)'],
    'Police investigate a 65-year-old retired clerk for an offence punishable with 2 years imprisonment. Arresting him without prior DSP permission violates Sec. 35(7) BNSS.',
    [
      'Saying police MUST arrest before filing a charge-sheet (rejected in Siddharth v. State of U.P.)',
      'Forgetting the 6-hour handover ceiling for private-person arrest u/s 40 BNSS',
      'Ignoring Sec. 35(7) elderly/infirm protection (<3 yrs + >60 yrs/infirm → DSP approval)'
    ],
    [
      'Sec. 35 BNSS = CrPC 41 + 41A; Sec. 35(7) = >60 yrs/infirm (<3 yrs) needs DSP approval',
      'Sec. 43(3) BNSS = Handcuffs in specified grave/habitual offences',
      'Sec. 43(5) BNSS = No sunset-to-sunrise arrest of woman without JMFC permission',
      'Sec. 58 BNSS = 24 hours max detention without Magistrate remand'
    ],
    [
      'Examine how BNSS Chapter V codifies D.K. Basu and Arnesh Kumar safeguards while introducing Sec. 35(7) and Sec. 43(3) handcuff rules.'
    ],
    ['bnss-exp-06', 'bnss-exp-07'],
    ['bnss-ba-03', 'bnss-ba-04'],
    ['bnss-case-02', 'bnss-case-03', 'bnss-case-04', 'bnss-case-19'],
    'bnss-mm-03',
    'bnss-pm-03',
    'arrest'
  ),

  makeBnssExplainer(
    'bnss-exp-04',
    'statutory',
    'Processes to Compel Appearance & Production, Audio-Video Search & Proceeds Attachment',
    'Secs. 63–110 BNSS, 2023 (corresp. Secs. 61–105 CrPC, 1973)',
    'Chapters VI–VII BNSS modernize summons via electronic service, expand Proclaimed Offender scope (Sec. 84(4)), mandate audio-video search recording (Sec. 105), and add proceeds-of-crime attachment (Sec. 107).',
    'Chapter VI (Secs. 63–93) governs Summons, Warrants, Proclamation (30 days u/s 84), and Attachment of absconder property (Sec. 85). BNSS expressly enables electronic summons bearing court seal image (Secs. 63, 64, 70, 71). Sec. 84(4) (corresp. CrPC 82(4)) expands "Proclaimed Offender" declaration from 19 listed IPC sections to ANY offence punishable with ≥10 years, life, or death. Chapter VII (Secs. 94–110) covers summons to produce documents/electronic communications (Sec. 94 — cannot compel accused due to Art. 20(3), Shyamlal Mohanlal), search warrants (Sec. 96), and search of places (Sec. 103). Two landmark BNSS additions: Sec. 105 mandates audio-video recording of every search/seizure and preparation of seizure list (forwarded to Magistrate without delay), and Sec. 107 empowers police (with SP/CP approval) to apply to Magistrate for attachment, forfeiture, and victim-restoration of proceeds of crime (14-day show cause).',
    [
      'Electronic summons permitted u/s 63, 64, 70, 71 BNSS',
      'Proclamation (Sec. 84): ≥30 days notice; Sec. 84(4) Proclaimed Offender covers all ≥10-year/life/death offences',
      'Sec. 94 BNSS: Summons to produce documents/digital devices (does not apply to accused u/Art. 20(3))',
      'Sec. 105 BNSS (NEW): Mandatory audio-video recording of search & seizure (preferably via mobile phone)',
      'Sec. 107 BNSS (NEW): Attachment & forfeiture of proceeds of crime + distribution to victims'
    ],
    [
      'Search of closed place (Sec. 103) requires 2 independent respectable locality witnesses (panchnama)',
      'Sec. 107 attachment requires 14-day show-cause notice unless ex parte interim order is justified'
    ],
    [
      'Postal/telegraph parcel warrant u/s 95 can only be issued by DM, CJM, Sessions Court, or HC — not ordinary JMFC'
    ],
    [
      'CrPC Sec. 82(4) limited Proclaimed Offender to 19 IPC sections vs BNSS Sec. 84(4) covers all ≥10-yr/life/death offences',
      'CrPC had no Sec. 105 videography or Sec. 107 proceeds-of-crime forfeiture'
    ],
    ['State of Gujarat v. Shyamlal Mohanlal Choksi (1965)'],
    'During a cyber-fraud raid, police record the entire laptop seizure on a body-cam/mobile phone under Sec. 105 BNSS and move the JMFC u/s 107 BNSS to attach frozen bank funds for victim restitution.',
    [
      'Issuing a Sec. 94 BNSS (CrPC 91) summons directly to an accused to produce incriminating documents (barred by Art. 20(3))',
      'Assuming Sec. 105 audio-video search recording is optional (statute uses "shall")'
    ],
    [
      'Sec. 84(4) BNSS: Proclaimed Offender = ≥10 yrs / life / death',
      'Sec. 105 BNSS (NEW): Mandatory audio-video search & seizure recording',
      'Sec. 107 BNSS (NEW): Attachment/forfeiture of proceeds of crime (14-day notice)'
    ],
    [
      'Discuss the procedural innovations in Chapters VI and VII of BNSS 2023, focusing on electronic summons, Sec. 105 videography, and Sec. 107 proceeds of crime.'
    ],
    ['bnss-exp-05', 'bnss-exp-06'],
    ['bnss-ba-05', 'bnss-ba-06'],
    ['bnss-case-11'],
    'bnss-mm-06',
    'bnss-pm-04',
    'search-and-seizure'
  ),

  makeBnssExplainer(
    'bnss-exp-05',
    'statutory',
    'FIR Registration, Zero FIR, e-FIR & Preliminary Inquiry (FIR & Investigation Centre)',
    'Secs. 173–176 BNSS, 2023 (corresp. Secs. 154–157 CrPC, 1973)',
    'Sec. 173 BNSS statutorily codifies Zero FIR, e-FIR (signed within 3 days), and a 14-day Preliminary Inquiry for 3–7 year offences, while Sec. 176(3) mandates forensic experts for ≥7-year crimes.',
    'Section 173(1) BNSS (corresp. Sec. 154 CrPC) mandates recording information of a cognizable offence "irrespective of the area where the offence is committed" (statutory Zero FIR) and allows filing by electronic communication (e-FIR), taken on record when signed by the informant within 3 days. Free copy of FIR goes to informant/victim immediately u/s 173(2). Crucially, Sec. 173(3) (NEW) introduces statutory Preliminary Inquiry (PI) for cognizable offences punishable with 3 years or more but less than 7 years: with prior DSP permission, police may conduct a PI within 14 days to ascertain whether a prima facie case exists before registering FIR (statutory modification of Lalita Kumari). On refusal to register FIR, informant may approach SP u/s 173(4) and thereafter Magistrate u/s 175(3) (corresp. CrPC 156(3)), which now requires an affidavit + prior SP approach (Priyanka Srivastava codified). Non-cognizable information u/s 174 (CrPC 155) cannot be investigated without Magistrate order (diary forwarded fortnightly). Sec. 176(3) (NEW) mandates forensic expert visit & videography for all offences punishable with ≥7 years.',
    [
      'Sec. 173(1): Statutory Zero FIR (any police station) + e-FIR (signed within 3 days)',
      'Sec. 173(3) (NEW): Preliminary Inquiry (14 days, prior DSP permission) for 3 to <7 year offences',
      'Sec. 173(4) & 175(3): SP escalation → Magistrate order for investigation (affidavit mandatory)',
      'Sec. 174: Non-cognizable offence — no police investigation without Magistrate order',
      'Sec. 176(3) (NEW): Mandatory forensic expert visit + videography for ≥7-year offences'
    ],
    [
      'For offences punishable with ≥7 years or <3 years (if cognizable), mandatory FIR rule of Lalita Kumari applies directly',
      'Second FIR for the same cognizable incident/conspiracy is barred (T.T. Antony v. State of Kerala)'
    ],
    [
      'Counter-version / rival complaint showing a distinct transaction can be registered as a cross-FIR (Upkar Singh)',
      'Magistrate ordering investigation against a public servant u/s 175(4) must first receive a report from superior officer & hear the public servant'
    ],
    [
      'FIR (Sec. 173): First information of cognizable offence to police; NOT substantive evidence (only corroboration/contradiction u/BSA 160/148)',
      'Complaint (Sec. 2(1)(h)): Allegation to Magistrate (excludes police report)',
      'Police Report (Sec. 2(1)(t) & 193): Final report forwarded by police to Magistrate after investigation'
    ],
    ['Lalita Kumari v. Govt. of U.P. (2014)', 'T.T. Antony v. State of Kerala (2001)', 'Priyanka Srivastava v. State of U.P. (2015)'],
    'A victim emails a cheating complaint (punishable with 3–7 yrs) from Madurai to a Chennai station. Under Sec. 173(1) & (3), police record the e-FIR once signed within 3 days (or conduct a 14-day PI with DSP approval) and transfer if Zero FIR.',
    [
      'Claiming Lalita Kumari bars ALL preliminary inquiries in 3–7 year offences under BNSS (Sec. 173(3) statutorily allows 14-day PI with DSP approval!)',
      'Treating FIR as substantive evidence of guilt',
      'Forgetting the 3-day signature deadline for e-FIR u/s 173(1)(ii)'
    ],
    [
      'e-FIR signature deadline: 3 days (Sec. 173(1)(ii) BNSS)',
      'Preliminary Inquiry (3 to <7 yrs): 14 days with DSP approval (Sec. 173(3) BNSS)',
      'Forensic expert mandatory: ≥7-year offences (Sec. 176(3) BNSS)',
      'Second FIR barred: T.T. Antony (2001)'
    ],
    [
      'Critically compare FIR registration and preliminary inquiry under Lalita Kumari (CrPC Sec. 154) with Sec. 173(1)–(4) BNSS, 2023.'
    ],
    ['bnss-exp-06', 'bnss-exp-08'],
    ['bnss-ba-07', 'bnss-ba-08'],
    ['bnss-case-01', 'bnss-case-17'],
    'bnss-mm-04',
    'bnss-pm-02',
    'fir-registration'
  ),

  makeBnssExplainer(
    'bnss-exp-06',
    'statutory',
    'Police Investigation, Statements, Confessions, Case Diary & Final Report',
    'Secs. 179–193 BNSS, 2023 (corresp. Secs. 160–173 CrPC, 1973)',
    'Covers witness attendance (exempting women, <15, >60, acutely ill), unsigned Sec. 180 police statements, Magistrate confessions u/s 183, Case Diary (Sec. 192), and 90-day victim progress updates & further investigation u/s 193.',
    'Police may summon witnesses u/s 179 BNSS (CrPC 160), but males <15 or >60 years, women, mentally/physically disabled, or acutely ill persons CANNOT be required to attend the police station (examined at residence). Statements recorded u/s 180 BNSS (CrPC 161) are NOT signed (Sec. 181/CrPC 162) and can only be used by defence (or prosecution with court permission) to contradict the witness u/s 148 BSA (IEA 145), save for dying declarations and Sec. 23 BSA discoveries. Confessions and witness statements before a Magistrate are recorded u/s 183 BNSS (CrPC 164) — mandatory for specified sexual offences (Sec. 183(6)(a), preferably by a woman Magistrate) and for ≥10-year offences (witness statement recorded via audio-video). Case Diary (Sec. 192/CrPC 172) aids court inquiry; accused cannot inspect it unless police officer refreshes memory from it. Final Report / Charge-sheet / Closure Report is filed electronically u/s 193 BNSS (CrPC 173): police MUST inform the victim/informant of investigation progress within 90 days (Sec. 193(3)(ii)), and further investigation during trial (Sec. 193(9) proviso) requires Court permission and must finish within 90 days (extendable by Court).',
    [
      'Sec. 179 proviso: No station summons for women, <15, >60 (was >65 in CrPC!), disabled, or acutely ill',
      'Sec. 180–181 (CrPC 161–162): Unsigned police statements — usable ONLY for contradiction u/s 148 BSA',
      'Sec. 183 (CrPC 164): Magistrate confession (voluntariness warning + memo) & mandatory statement in sexual/≥10-yr offences',
      'Sec. 192 (CrPC 172): Paginated Case Diary — not evidence, only aids court',
      'Sec. 193(3)(ii) (NEW): Victim/informant progress update within 90 days',
      'Sec. 193(9) proviso (NEW): Post-trial-commencement further investigation needs Court leave + 90-day cap'
    ],
    [
      'On Closure Report (Final Report/Refer Charge Sheet), Magistrate must notify informant, who may file a Protest Petition (Bhagwant Singh)',
      'Magistrate has power to order further investigation even post-cognizance till trial commences (Vinubhai Haribhai Malaviya)'
    ],
    [
      'Sec. 181 bar does NOT apply to dying declarations (Sec. 26(a) BSA) or discovery statements (Sec. 23 proviso BSA)'
    ],
    [
      'CrPC Sec. 160 age exemption was >65 years → BNSS Sec. 179 lowers it to >60 years + adds "acute illness"',
      'Further investigation (Sec. 193(9)) vs Re-investigation/De novo investigation (only Constitutional Courts — HC/SC — can order de novo investigation!)'
    ],
    ['Vinubhai Haribhai Malaviya v. State of Gujarat (2019)', 'Bhagwant Singh v. Commissioner of Police (1985)'],
    'Police file a closure report without informing the complainant. The Magistrate cannot accept it without issuing notice to the informant to hear a Protest Petition.',
    [
      'Saying Magistrate can order "re-investigation" or "fresh investigation" (Magistrate can only order FURTHER investigation u/s 193(9), not de novo re-investigation!)',
      'Using old CrPC 160 age limit (>65) instead of BNSS Sec. 179 (>60)'
    ],
    [
      'Sec. 179 BNSS exemption: Women, <15, >60, disabled, acutely ill',
      'Sec. 181 BNSS = CrPC 162 (unsigned statements, contradiction only)',
      'Sec. 193(3)(ii) BNSS = 90-day progress update to informant/victim',
      'Sec. 193(9) proviso = 90-day cap on further investigation during trial'
    ],
    [
      'Explain the evidentiary value of Sec. 180 and Sec. 183 BNSS statements and the Magistrate’s options upon receiving a Closure Report.'
    ],
    ['bnss-exp-05', 'bnss-exp-07'],
    ['bnss-ba-08', 'bnss-ba-09'],
    ['bnss-case-16'],
    'bnss-mm-05',
    'bnss-pm-02',
    'chargesheet'
  ),

  makeBnssExplainer(
    'bnss-exp-07',
    'statutory',
    'Police Custody, Judicial Custody, Remand & Default Bail (Sec. 187 BNSS vs Sec. 167 CrPC)',
    'Sec. 187 BNSS, 2023 (corresp. Sec. 167 CrPC, 1973)',
    'Sec. 187 BNSS fundamentally reforms police custody: the 15-day police remand cap can now be split in whole or in parts during the first 40 days (60-day cases) or 60 days (90-day cases), while preserving 60/90-day Default Bail.',
    'When investigation cannot finish within 24 hours, police produce the accused with Case Diary before the nearest Magistrate u/s 187 BNSS (corresp. Sec. 167 CrPC). Under old CrPC Sec. 167(2) (CBI v. Anupam J. Kulkarni, 1992), 15 days Police Custody (PC) could ONLY be granted during the FIRST 15 days after arrest. BNSS Sec. 187(2) & (3) changes this rule: Magistrate may authorise detention up to 15 days in the whole, OR in parts, at any time during the initial 40 days (where total detention ceiling is 60 days) or initial 60 days (where total ceiling is 90 days)! Total custody pending investigation cannot exceed: (a) 90 days for offences punishable with death, life imprisonment, or imprisonment of 10 years or more; (b) 60 days for any other offence. On expiry without charge-sheet, an indefeasible right to Default / Statutory Bail accrues if accused applies and is prepared to furnish bail (Rakesh Kumar Paul; Uday Mohanlal Acharya). Note: Sec. 187(3) omits the phrase "otherwise than in the custody of the police" during the initial 40/60-day window so staggered PC is legally valid.',
    [
      'Max 15 days Police Custody — now allowed IN WHOLE OR IN PARTS during first 40 days (of 60) or 60 days (of 90)',
      'Default Bail ceiling (Sec. 187(3)): 90 days (death / life / ≥10 years) vs 60 days (other offences)',
      'Indefeasible right: Accused must apply (orally or in writing) before charge-sheet is filed',
      'No remand without producing accused (physically for first PC; physical or audio-video for JC)',
      'Summons-case investigation cap (Sec. 187(6)): 6 months unless Magistrate permits continuation for special reasons'
    ],
    [
      'Day of remand is counted/excluded per SC rulings (Chaganti Satyanarayana vs Enforcement Directorate v. Kapil Wadhawan — 3-Judge Bench 2023 held remand date IS included)',
      'Default bail cannot be defeated by filing an incomplete charge-sheet (Ritu Chhabaria)'
    ],
    [
      'Special statutes extend default bail ceilings: NDPS Sec. 36A(4) (180 days, extendable to 1 yr), UAPA Sec. 43D(2) (90 days, extendable to 180 days)'
    ],
    [
      'CrPC 167(2) (Anupam Kulkarni): 15-day PC ONLY in first 15 days → BNSS 187(2)-(3): 15-day PC split across first 40/60 days!',
      'Police Custody (interrogation by IO) vs Judicial Custody (prison custody under Magistrate control)'
    ],
    ['CBI v. Anupam J. Kulkarni (1992 — modified by BNSS Sec. 187)', 'Rakesh Kumar Paul v. State of Assam (2017)', 'Enforcement Directorate v. Kapil Wadhawan (2023)'],
    'An accused arrested for a 10-year offence is remanded to 5 days PC, then 20 days JC. On Day 26, police seek 5 more days PC. Under CrPC 167 (Anupam Kulkarni), this was barred; under BNSS Sec. 187(2), it is valid because 15 days total PC is not exhausted and Day 26 is within the initial 60-day window.',
    [
      'Applying Anupam Kulkarni’s strict "first 15 days only" PC bar to BNSS Sec. 187 proceedings (SUPERSEDED by BNSS wording!)',
      'Applying 90-day default bail to offences punishable "up to 10 years" (Rakesh Kumar Paul: "not less than 10 years" means MINIMUM 10 years, else 60 days!)'
    ],
    [
      'BNSS Sec. 187 PC window: 15 days in parts during first 40 days (of 60) or 60 days (of 90)',
      'Default Bail: 90 days (death/life/≥10 yrs minimum) | 60 days (all others)',
      'Summons-case investigation limit: 6 months (Sec. 187(6))'
    ],
    [
      'Compare Sec. 167 CrPC (Anupam Kulkarni) with Sec. 187 BNSS on staggered police custody and default bail rights.'
    ],
    ['bnss-exp-03', 'bnss-exp-08'],
    ['bnss-ba-09', 'bnss-ba-17'],
    ['bnss-case-05', 'bnss-case-10'],
    'bnss-mm-07',
    'bnss-pm-03',
    'remand-default-bail'
  ),

  makeBnssExplainer(
    'bnss-exp-08',
    'statutory',
    'Bail, Anticipatory Bail, Undertrial Relief (Sec. 479) & Special Statute Overrides (Bail Centre)',
    'Secs. 478–496 BNSS, 2023 (corresp. Secs. 436–450 CrPC, 1973)',
    'Chapter XXXV BNSS codifies bail as a right in bailable offences (Sec. 478), introduces 1/3rd detention release for first-time undertrials (Sec. 479), regulates non-bailable bail (Sec. 480/483) and anticipatory bail (Sec. 482).',
    'Bail is the rule, jail the exception (Balchand; Satender Kumar Antil). Under Sec. 478 BNSS (CrPC 436), bail in bailable offences is an absolute right; indigent persons unable to furnish bail for 1 week are released on personal bond. Under Sec. 479 BNSS (corresp. CrPC 436A), an undertrial who has served 1/2 of the maximum imprisonment (for non-death/non-life offences) MUST be released on bail — AND BNSS adds a NEW first-time offender proviso: release on bond after serving **1/3rd** of maximum imprisonment! However, Sec. 479(2) (NEW) bars Sec. 479 relief if the person has proceedings pending in MORE THAN ONE offence. Sec. 480 (CrPC 437) governs Magistrate non-bailable bail (death/life bar relaxed for <16 yrs, woman, sick/infirm). Sec. 482 (CrPC 438) grants Sessions/HC Anticipatory Bail (Gurbaksh Singh Sibbia; Sushila Aggarwal — no fixed expiry date unless court limits it; barred for BNS Secs. 65 & 70(2) child-rape offences). Sec. 483 (CrPC 439) gives wide concurrent bail & cancellation powers to HC/Sessions. Special statutes (NDPS Sec. 37, UAPA Sec. 43D(5), PMLA Sec. 45, SC/ST Act Sec. 18) impose strict twin conditions or bar anticipatory bail.',
    [
      'Sec. 478 (CrPC 436): Bailable offence — bail as of right; indigent release on bond after 1 week',
      'Sec. 479 (CrPC 436A): Undertrial max detention = 1/2 max term (NEW: 1/3rd for first-time offender; BARRED if multiple pending cases u/s 479(2)!)',
      'Sec. 480 (CrPC 437): Non-bailable bail by Magistrate + proviso for child/woman/sick/infirm',
      'Sec. 482 (CrPC 438): Anticipatory bail by Sessions/HC (Sushila Aggarwal: continues till end of trial)',
      'Sec. 483 (CrPC 439): Concurrent HC/Sessions bail & cancellation u/s 483(3)'
    ],
    [
      'Cancellation of bail (Sec. 480(5)/483(3)) requires supervening circumstances (misuse of liberty, witness tampering) — stricter than initial refusal',
      'Excessive monetary sureties violate Art. 21 (Moti Ram v. State of M.P.)'
    ],
    [
      'Anticipatory bail barred u/s 482(4) BNSS for BNS Secs. 65 (rape of <16/<12) and 70(2) (gang rape of <18)',
      'Special Acts (NDPS 37, UAPA 43D(5), PMLA 45, SC/ST Act 18) override general BNSS bail'
    ],
    [
      'Rejection of bail vs Cancellation of bail (cancellation requires cogent/supervening grounds)',
      'Regular bail (accused in custody — Secs. 480/483) vs Anticipatory bail (pre-arrest — Sec. 482) vs Default bail (statutory right on 60/90-day charge-sheet failure — Sec. 187(3))'
    ],
    ['Gurbaksh Singh Sibbia v. State of Punjab (1980)', 'Sushila Aggarwal v. State (NCT of Delhi) (2020)', 'State of Rajasthan v. Balchand (1977)', 'Moti Ram v. State of M.P. (1978)', 'Satender Kumar Antil v. CBI (2022)', 'P. Chidambaram v. Directorate of Enforcement (2019)'],
    'A first-time undertrial charged with a 6-year offence (no other pending cases) has been in jail for 2 years. Under Sec. 479(1) first proviso BNSS, the Jail Superintendent must apply to the Court for his release on bond (1/3rd of 6 yrs = 2 yrs).',
    [
      'Forgetting Sec. 479(2) BNSS bar: an undertrial facing 2 separate FIRs/cases is ineligible for Sec. 479 relief!',
      'Claiming anticipatory bail automatically expires on filing of charge-sheet (overruled by 5-Judge Bench in Sushila Aggarwal)'
    ],
    [
      'Sec. 479 BNSS: 1/3rd max term for first-time offender; 1/2 for others; barred if >1 pending case',
      'Sec. 482 BNSS (CrPC 438): Anticipatory bail — no fixed duration (Sushila Aggarwal)',
      'Bail is rule, jail exception: State of Rajasthan v. Balchand (1977)'
    ],
    [
      'Analyse the evolution of anticipatory bail from Sibbia to Sushila Aggarwal and examine the first-time undertrial reforms in Sec. 479 BNSS.'
    ],
    ['bnss-exp-07', 'bnss-exp-03'],
    ['bnss-ba-17', 'bnss-ba-18'],
    ['bnss-case-05', 'bnss-case-06', 'bnss-case-07', 'bnss-case-08', 'bnss-case-09', 'bnss-case-18'],
    'bnss-mm-09',
    'bnss-pm-05',
    'bail'
  ),

  makeBnssExplainer(
    'bnss-exp-09',
    'statutory',
    'Jurisdiction, Cognizance, Sanction (120-Day Deemed Sanction) & Complaints to Magistrates',
    'Secs. 197–233 BNSS, 2023 (corresp. Secs. 177–210 CrPC, 1973)',
    'Covers territorial jurisdiction (incl. electronic communications u/s 202), cognizance u/s 210, 120-day deemed sanction u/s 218, and the NEW mandatory right of hearing to accused before private-complaint cognizance u/s 223(1) proviso.',
    'Chapter XIV (Secs. 197–209) establishes the ordinary place of inquiry/trial where the offence was committed (Sec. 197), with extensions for continuing offences, journeys, and electronic communications (Sec. 202: where electronic message was sent OR received). Chapter XV (Secs. 210–222) governs cognizance by Magistrate u/s 210(1) on: (a) complaint, (b) police report (including electronic), (c) information/suo motu. Sec. 218 (corresp. CrPC 197) requires prior government sanction to prosecute public servants for acts in official duty — BNSS adds a revolutionary proviso: Government must decide within 120 days, failing which sanction is DEEMED GRANTED! Chapter XVI (Secs. 223–226, corresp. CrPC 200–203) governs private complaints: under NEW Sec. 223(1) first proviso, NO cognizance of an offence shall be taken by the Magistrate without giving the accused an opportunity of being heard! Sec. 225 (CrPC 202) mandates inquiry/investigation if accused resides outside jurisdiction. Chapter XVII (Secs. 227–233) governs issue of process, supply of copies within 14 days (Sec. 230), and commitment to Court of Session within 90 days (Sec. 232).',
    [
      'Sec. 197 & 202: Local jurisdiction + electronic message sent/received jurisdiction',
      'Sec. 210 (CrPC 190): Cognizance on complaint, police report, or suo motu',
      'Sec. 218 proviso (NEW): Deemed sanction for public servant prosecution if no decision within 120 days',
      'Sec. 223(1) first proviso (NEW): Mandatory pre-cognizance hearing to accused in private complaint cases!',
      'Sec. 230 (CrPC 207): Free supply of police report & documents within 14 days of appearance',
      'Sec. 232 (CrPC 209): Commitment to Sessions Court within 90 days (extendable to 180 days)'
    ],
    [
      'Cognizance is taken of the OFFENCE, not the offender (Raghubans Dubey)',
      'Sec. 215 (CrPC 195): Court complaint mandatory for contempt/perjury/false evidence offences'
    ],
    [
      'Pre-cognizance accused hearing u/s 223(1) proviso applies ONLY to private complaints (Ch. XVI), NOT to cognizance on a police report u/s 210(1)(b)'
    ],
    [
      'CrPC Sec. 200: Accused had NO locus standi before issue of process → BNSS Sec. 223(1) proviso: Accused MUST be heard before cognizance!',
      'CrPC Sec. 197: No deemed sanction timeline → BNSS Sec. 218: 120-day deemed sanction'
    ],
    ['State of Haryana v. Bhajan Lal (1992)', 'R.P. Kapur v. State of Punjab (1960)'],
    'A files a private defamation complaint before a JMFC. Under BNSS Sec. 223(1) proviso, after examining A and witnesses on oath, the JMFC MUST issue notice and hear the accused before taking cognizance.',
    [
      'Applying the old CrPC 200 rule ("accused has no right of hearing at cognizance") to BNSS Sec. 223 complaints!',
      'Confusing 120-day deemed sanction (Sec. 218 BNSS) with 90-day investigation period'
    ],
    [
      'Sec. 218 BNSS: 120-day deemed sanction for public servants',
      'Sec. 223(1) proviso BNSS: Mandatory hearing to accused BEFORE cognizance on complaint',
      'Sec. 230 BNSS: Supply of copies within 14 days; Sec. 232: Commitment within 90 days (max 180)'
    ],
    [
      'Critically evaluate the impact of Sec. 223(1) proviso (pre-cognizance accused hearing) and Sec. 218 (120-day deemed sanction) on criminal adjudication.'
    ],
    ['bnss-exp-10', 'bnss-exp-11'],
    ['bnss-ba-10', 'bnss-ba-11'],
    ['bnss-case-13', 'bnss-case-14'],
    'bnss-mm-12',
    'bnss-pm-06',
    'cognizance'
  ),

  makeBnssExplainer(
    'bnss-exp-10',
    'statutory',
    'The Charge: Form, Alteration, Joinder of Charges & Joint Trial',
    'Secs. 234–247 BNSS, 2023 (corresp. Secs. 211–224 CrPC, 1973)',
    'Chapter XVIII BNSS sets out contents of charge, court’s power to alter/add charge before judgment (Sec. 239), general rule of separate trial for distinct offences (Sec. 241), and joinder exceptions (Secs. 242–246).',
    'A charge informs the accused precisely of the accusation they must meet (Sec. 234–236). Under Sec. 238 (CrPC 215), an error or omission in the charge is immaterial unless the accused was in fact misled and it occasioned a failure of justice. Under Sec. 239 (CrPC 216), any Court may alter or add to any charge at any time BEFORE judgment is pronounced (with recall of witnesses u/s 240). The baseline rule in Sec. 241 (CrPC 218) is one distinct offence = one separate charge and separate trial. Key exceptions permitting joinder: (i) Sec. 242 (CrPC 219) — up to 3 offences of the same kind within 12 months; (ii) Sec. 243 (CrPC 220) — series of acts forming the "same transaction"; (iii) Sec. 244 (CrPC 221) — doubt as to which offence committed (alternative charges / conviction of minor offence u/s 245); (iv) Sec. 246 (CrPC 223) — joint trial of multiple accused in the same transaction or conspiracy.',
    [
      'Sec. 234–236: Contents of charge (offence, law/section, time, place, person, manner)',
      'Sec. 238 (CrPC 215): Error/omission in charge immaterial unless failure of justice',
      'Sec. 239 (CrPC 216): Alteration/addition of charge at any time before judgment',
      'Sec. 241 (CrPC 218): General rule — separate charge & trial for each distinct offence',
      'Sec. 242 (CrPC 219): Joinder of up to 3 offences of same kind within 12 months',
      'Sec. 246 (CrPC 223): Joint trial of co-accused in same transaction / abetment / conspiracy'
    ],
    [
      'If altered charge prejudices defence or prosecution, court must adjourn or direct a new trial u/s 239(4)'
    ],
    [
      'Accused may apply in writing u/s 241 proviso for joint trial of multiple charges if Magistrate considers no prejudice'
    ],
    [
      'Sec. 242 (same kind — 3 in 12 months) vs Sec. 243 (same transaction — any number of offences, no 12-month cap)'
    ],
    ['Willie (William) Slaney v. State of M.P. (1956)'],
    'An accused commits 4 separate thefts over 10 months against unrelated victims. Under Sec. 242 BNSS, only 3 may be tried together in one trial unless they form a single transaction u/s 243.',
    [
      'Stating a charge cannot be altered after prosecution evidence closes (Sec. 239 allows alteration anytime BEFORE judgment!)',
      'Confusing Sec. 242 (3 offences of same kind in 12 months) with Sec. 243 (same transaction)'
    ],
    [
      'Alteration of charge: Anytime before judgment (Sec. 239 BNSS / CrPC 216)',
      'Same kind joinder: Max 3 offences within 12 months (Sec. 242 BNSS / CrPC 219)',
      'Error in charge: Curable unless failure of justice (Sec. 238 BNSS / Sec. 510 BNSS)'
    ],
    [
      'Explain the rule of separate trials and its statutory exceptions under Chapter XVIII BNSS (Secs. 241–246).'
    ],
    ['bnss-exp-11', 'bnss-exp-12'],
    ['bnss-ba-11', 'bnss-ba-12'],
    ['bnss-case-12'],
    'bnss-mm-14',
    'bnss-pm-06',
    'framing-of-charge'
  ),

  makeBnssExplainer(
    'bnss-exp-11',
    'statutory',
    'Sessions Trial & Warrant Trial Procedures (Trial Procedure Centre Part 1)',
    'Secs. 248–273 BNSS, 2023 (corresp. Secs. 225–250 CrPC, 1973)',
    'BNSS imposes strict statutory timelines on Sessions Trials (60-day discharge/charge, 30/45-day judgment) and distinguishes Warrant Cases on Police Report vs Private Complaint.',
    'Chapter XIX (Secs. 248–260, corresp. CrPC 225–237) governs Sessions Trials: (1) Public Prosecutor opens case (Sec. 249); (2) Accused may apply for discharge within **60 days** of commitment (Sec. 250(1) — NEW timeline); (3) Framing of charge in writing within **60 days** of first hearing on charge (Sec. 251(1)(b) — NEW timeline; accused may appear via audio-video); (4) Plea of guilty (Sec. 252); (5) Prosecution evidence (Sec. 254); (6) Acquittal if "no evidence" (Sec. 255); (7) Defence evidence (Sec. 256); (8) Arguments (Sec. 257); (9) Judgment within **30 days** of arguments, extendable to **45 days** with recorded reasons (Sec. 258(1) — NEW timeline) + sentence hearing (Sec. 258(2)). Chapter XX (Secs. 261–273, corresp. CrPC 238–250) governs Warrant Trials (>2 yrs imprisonment): Part A (Police Report, Secs. 261–266) — compliance u/s 230 → discharge u/s 262 (application within 60 days!) → charge u/s 263 (within 60 days!) → PE → DE → judgment; Part B (Otherwise than Police Report / Complaint, Secs. 267–270) — Pre-charge evidence u/s 267 → discharge u/s 268 → charge u/s 269 → cross-examination & remaining PE → DE → judgment.',
    [
      'Sessions Discharge (Sec. 250): Application within 60 days from commitment',
      'Sessions Charge (Sec. 251): Framed within 60 days from first hearing on charge',
      'Sessions Judgment (Sec. 258): Pronounced within 30 days (max 45 days with reasons)',
      'Warrant on Police Report (Secs. 261–266): No pre-charge evidence; direct charge/discharge from police papers',
      'Warrant on Complaint (Secs. 267–270): Mandatory pre-charge evidence before framing charge'
    ],
    [
      'Acquittal u/s 255 BNSS (CrPC 232) occurs only when there is NO evidence that accused committed the offence (prior to defence stage)'
    ],
    [
      'In Warrant Case on Complaint, absence of complainant allows discharge BEFORE charge only for compoundable/non-cognizable offences (Sec. 272)'
    ],
    [
      'Warrant Case (death, life, or >2 years) vs Summons Case (≤2 years)',
      'Sessions Trial (Ch. XIX) vs Warrant on Police Report (Secs. 261–266) vs Warrant on Complaint (Secs. 267–270 — has pre-charge evidence stage)'
    ],
    ['Zahira Habibulla H. Sheikh v. State of Gujarat (2004)', 'Hussainara Khatoon v. State of Bihar (1979)'],
    'In a Sessions trial, arguments conclude on 1 March. Under Sec. 258(1) BNSS, the Sessions Judge must pronounce judgment by 31 March (or by 15 April with written reasons).',
    [
      'Missing the pre-charge evidence stage (Sec. 267) in Warrant Cases instituted otherwise than on police report',
      'Forgetting the NEW BNSS timelines: 60 days discharge/charge, 30/45 days judgment'
    ],
    [
      'Sessions Trial timelines: 60d discharge (Sec. 250), 60d charge (Sec. 251), 30d/45d judgment (Sec. 258)',
      'Warrant Case = Death / Life / >2 years (Sec. 2(1)(z) BNSS)',
      'Warrant Police Report discharge: 60 days from copy supply (Sec. 262)'
    ],
    [
      'Draw and compare the complete procedural stages of a Sessions Trial and a Warrant Case instituted otherwise than on a police report under BNSS.'
    ],
    ['bnss-exp-12', 'bnss-exp-13'],
    ['bnss-ba-12', 'bnss-ba-13'],
    ['bnss-case-10', 'bnss-case-12'],
    'bnss-mm-15',
    'bnss-pm-07',
    'sessions-warrant-trial'
  ),

  makeBnssExplainer(
    'bnss-exp-12',
    'statutory',
    'Summons Trial, Summary Trial (Raised to 3 Yrs) & Plea Bargaining (Trial Centre Part 2)',
    'Secs. 274–300 BNSS, 2023 (corresp. Secs. 251–265L CrPC, 1973)',
    'Summons trials require no formal charge (only substance of accusation u/s 274); Summary trials expand to ≤3-year offences u/s 283(2); Plea Bargaining requires filing within 30 days of charge (Sec. 290).',
    'Chapter XXI (Secs. 274–282, corresp. CrPC 251–259) governs Summons Trials (≤2 yrs): no formal charge is framed — Magistrate states particulars of offence (Sec. 274, with proviso allowing discharge if accusation groundless!), records plea, takes evidence, and acquits/convicts. Non-appearance of complainant results in ACQUITTAL (Sec. 279, after giving 30 days time to appear — NEW!). Magistrate may convert a summons case (>6 months punishment) into a warrant case in the interest of justice (Sec. 282). Chapter XXII (Secs. 283–288, corresp. CrPC 260–265) governs Summary Trials: CJM or empowered JMFC may try offences ≤2 yrs (theft ≤₹20,000, raised from ₹2,000!) AND under NEW Sec. 283(2) may summarily try offences punishable up to **3 years** after giving accused opportunity of hearing! Max sentence in summary trial remains **3 months** (Sec. 285(2)). Chapter XXIII (Secs. 289–300, corresp. CrPC 265A–265L) governs Plea Bargaining: applies to offences ≤7 yrs (excludes socio-economic offences, offences against women, or children <14 yrs). Application must be filed within **30 days** from framing of charge (Sec. 290(1) — NEW!); MSD report within 60 days; first-time offender eligible for **1/4th** of minimum punishment (or **1/6th** where no minimum, Sec. 293(c)–(d)).',
    [
      'Summons Trial (Sec. 274): Substance of accusation stated (no formal charge); NEW discharge proviso added!',
      'Summary Trial (Sec. 283(2) NEW): Expanded to offences punishable up to 3 years (theft value raised ₹2,000 → ₹20,000); max sentence = 3 months (Sec. 285(2))',
      'Plea Bargaining (Secs. 289–300): Only for ≤7-year offences; excludes women, children <14, socio-economic offences',
      'Plea Bargaining timeline (Sec. 290 NEW): File within 30 days of charge; MSD within 60 days',
      'Plea Bargaining finality (Sec. 295): No appeal except SLP (Art. 136) or Writ (Arts. 226/227)'
    ],
    [
      'Plea bargaining is initiated ONLY by the accused (voluntary affidavit u/s 290(2)), never by prosecution'
    ],
    [
      'No appeal lies against a Plea Bargaining judgment u/s 295 BNSS (only Art. 136 / 226 / 227)'
    ],
    [
      'Summons Trial complainant absence (Sec. 279) = ACQUITTAL vs Warrant Complaint complainant absence (Sec. 272) = DISCHARGE',
      'CrPC 260 summary theft limit ₹2,000 → BNSS 283 ₹20,000; CrPC 260 cap 2 yrs → BNSS 283(2) 3 yrs'
    ],
    ['Subramanium Sethuraman v. State of Maharashtra (2004)'],
    'An accused charged with a 3-year offence applies for Plea Bargaining 20 days after framing of charge. As a first-time offender, he can receive 1/4th of the statutory minimum sentence under Sec. 293(c) BNSS.',
    [
      'Saying summary trial max imprisonment is 3 years (NO — offences up to 3 yrs may be TRIED summarily, but max SENTENCE passed in summary trial is 3 MONTHS u/s 285(2)!)',
      'Saying a regular appeal lies against a Plea Bargaining judgment (barred u/s 295 BNSS)'
    ],
    [
      'Summary trial max sentence: 3 MONTHS (Sec. 285(2) BNSS)',
      'Summary trial theft threshold: ₹20,000 (was ₹2,000 in CrPC)',
      'Plea Bargaining application window: 30 days from charge (Sec. 290 BNSS); MSD: 60 days'
    ],
    [
      'Compare Summons Trials, Summary Trials, and Plea Bargaining under BNSS 2023, highlighting new timelines and sentencing concessions.'
    ],
    ['bnss-exp-11', 'bnss-exp-13'],
    ['bnss-ba-13', 'bnss-ba-14'],
    ['bnss-case-10'],
    'bnss-mm-17',
    'bnss-pm-07',
    'summons-summary-plea'
  ),

  makeBnssExplainer(
    'bnss-exp-13',
    'statutory',
    'General Trial Provisions: Double Jeopardy, Sec. 351 Examination, Compounding & Trial in Absentia',
    'Secs. 337–366 BNSS, 2023 (corresp. Secs. 300–327 CrPC, 1973)',
    'Chapter XXVI BNSS codifies double jeopardy (Sec. 337), free legal aid (Sec. 341), accused examination (Sec. 351), summoning additional accused (Sec. 358), compounding (Sec. 359), withdrawal (Sec. 360), and NEW Trial in Absentia (Sec. 356).',
    'Key fair-trial pillars in Chapter XXVI BNSS: Sec. 337 (CrPC 300) — Autrefois acquit / autrefois convict (broader than Art. 20(2), covers prior acquittal too); Sec. 340–341 (CrPC 303–304) — Right to counsel & free legal aid at State expense; Sec. 346 (CrPC 309) — Day-to-day trial, max 2 adjournments (NEW cap u/s 346(2) proviso!); Sec. 348 (CrPC 311) — Power to summon material witness at any stage; Sec. 351 (CrPC 313) — Examination of accused without oath to explain incriminating circumstances; Sec. 356 (NEW) — **Trial in absentia** of a Proclaimed Offender who absconded to evade trial (proceeds after 90 days from framing of charge following two consecutive national newspaper notices & local publication; defence counsel appointed at State expense); Sec. 358 (CrPC 319) — Power to summon additional person appearing guilty from evidence (Hardeep Singh); Sec. 359 (CrPC 320) — Compounding of offences (Table 1 without court permission, Table 2 with court permission; effect = acquittal); Sec. 360 (CrPC 321) — Withdrawal from prosecution by Public Prosecutor with Court consent (NEW proviso: Court shall NOT allow withdrawal without giving VICTIM an opportunity of being heard!).',
    [
      'Sec. 337 (CrPC 300): Double jeopardy — bars retrial after conviction OR acquittal (broader than Art. 20(2))',
      'Sec. 346 (CrPC 309): Day-to-day trial; max 2 adjournments per party',
      'Sec. 351 (CrPC 313): Examination of accused without oath — no punishment for refusing to answer',
      'Sec. 356 (NEW): Trial & judgment in absentia of Proclaimed Offender after 90-day wait + notices',
      'Sec. 358 (CrPC 319): Summoning additional accused (requires stronger than prima facie evidence — Hardeep Singh)',
      'Sec. 360 proviso (NEW): Victim MUST be heard before allowing withdrawal from prosecution'
    ],
    [
      'Under Sec. 356(7), if an absentia-convicted offender later appears/is arrested, no appeal lies unless they present themselves before the appellate court',
      'Compounding u/s 359 has the legal effect of ACQUITTAL (Sec. 359(8))'
    ],
    [
      'Non-compoundable offences cannot be compounded by Magistrate u/s 359 (only High Court may quash private disputes u/s 528 BNSS — Gian Singh)'
    ],
    [
      'Art. 20(2) (only autrefois convict) vs Sec. 337 BNSS (both autrefois convict AND autrefois acquit)',
      'Withdrawal u/s 360 (CrPC 321): Before charge = Discharge; After charge = Acquittal'
    ],
    ['Hardeep Singh v. State of Punjab (2014)', 'Zahira Habibulla H. Sheikh v. State of Gujarat (2004)'],
    'The Public Prosecutor moves to withdraw a rioting prosecution u/s 360 BNSS. Under the NEW BNSS proviso, the Magistrate MUST issue notice and hear the victim before granting consent.',
    [
      'Thinking Art. 20(2) and Sec. 337 BNSS are identical (Sec. 337 also protects against retrial after ACQUITTAL!)',
      'Forgetting the NEW victim-hearing mandate in Sec. 360 BNSS withdrawal from prosecution'
    ],
    [
      'Sec. 356 BNSS (NEW): Trial in absentia of Proclaimed Offender (90-day wait after charge)',
      'Sec. 360 proviso BNSS (NEW): Victim hearing mandatory before prosecution withdrawal',
      'Sec. 351 BNSS = CrPC 313 (no oath); Sec. 358 BNSS = CrPC 319 (Hardeep Singh)'
    ],
    [
      'Evaluate the constitutional validity and procedural safeguards of Trial in Absentia u/s 356 BNSS.'
    ],
    ['bnss-exp-11', 'bnss-exp-14'],
    ['bnss-ba-14', 'bnss-ba-15'],
    ['bnss-case-12'],
    'bnss-mm-15',
    'bnss-pm-08',
    'general-trial-provisions'
  ),

  makeBnssExplainer(
    'bnss-exp-14',
    'statutory',
    'Judgment, Victim Compensation, Death Sentence Confirmation & Execution/Remission',
    'Secs. 392–412 & 453–477 BNSS, 2023 (corresp. Secs. 353–371 & 413–435 CrPC, 1973)',
    'Covers reasoned judgments (Sec. 393), victim compensation (Sec. 395–396), High Court confirmation of death sentences (Secs. 407–412), and execution, suspension, remission, & mercy petitions (Secs. 453–477).',
    'Chapter XXIX (Secs. 392–406) governs Judgment: pronounced in open court within 45 days of termination of trial (Sec. 392(1) — NEW ceiling!), uploaded electronically within 7 days. Sec. 393(3) requires "special reasons" for death penalty (Bachan Singh: rarest of rare). Sec. 395 (CrPC 357) awards compensation from fine or independently; Sec. 396 (CrPC 357A) is the Victim Compensation Scheme; Sec. 397 guarantees free medical treatment to acid-attack/rape victims. Sec. 403 (CrPC 362) bars a criminal court from altering/reviewing its signed judgment except clerical/arithmetical errors! Chapter XXX (Secs. 407–412, corresp. CrPC 366–371) mandates reference of every Sessions death sentence to the High Court (heard by ≥2 Judges u/s 410). Chapter XXXIV (Secs. 453–477) governs Execution, Suspension, Remission, and Commutation: Sec. 472 (NEW) codifies Mercy Petition procedure (file within 30 days of SC dismissal/HC confirmation; President’s decision is final & no appeal); Sec. 474 specifies commutation ladder; Sec. 475 (CrPC 433A) mandates minimum **14 years** actual imprisonment before remission in life-imprisonment cases where death was an alternative punishment.',
    [
      'Sec. 392(1) (NEW): Judgment within 45 days of trial conclusion; uploaded online within 7 days',
      'Sec. 393(3): Special reasons mandatory for death sentence (Bachan Singh)',
      'Sec. 403 (CrPC 362): Complete bar on review/alteration of signed criminal judgment (except clerical errors)',
      'Sec. 407 & 410 (CrPC 366 & 369): Death sentence requires confirmation by ≥2 High Court Judges',
      'Sec. 472 (NEW): Codified Mercy Petition timeline (30 days) & finality',
      'Sec. 475 (CrPC 433A): Minimum 14 years actual imprisonment before remission in capital-alternative life cases'
    ],
    [
      'High Court confirmation u/s 407 requires independent re-appraisal of entire evidence'
    ],
    [
      'Sec. 475 (14-year bar) restricts statutory remission u/s 473/474, NOT constitutional clemency powers of President (Art. 72) or Governor (Art. 161) (Maru Ram)'
    ],
    [
      'Civil review (CPC Sec. 114 / O.47) EXISTS vs Criminal review (BNSS Sec. 403 / CrPC 362) is BARRED (except clerical errors)'
    ],
    ['Bachan Singh v. State of Punjab (1980)', 'Maru Ram v. Union of India (1981)'],
    'After signing a conviction order, a Magistrate realizes he misapplied a precedent and attempts to recall the judgment. Barred by Sec. 403 BNSS (CrPC 362); remedy is appeal or revision.',
    [
      'Claiming a Magistrate can review/recall a signed criminal judgment on merits (strictly barred u/s 403 BNSS)',
      'Thinking Sec. 475 (14-year rule) limits the Governor’s Art. 161 constitutional power (Maru Ram: it does not!)'
    ],
    [
      'Judgment pronouncement cap: 45 days (Sec. 392 BNSS); online upload: 7 days',
      'Bar on criminal review: Sec. 403 BNSS (CrPC 362)',
      'Death confirmation bench: ≥2 HC Judges (Sec. 410 BNSS)',
      'Remission floor: 14 years actual custody (Sec. 475 BNSS / CrPC 433A)'
    ],
    [
      'Explain the bar on review of criminal judgments (Sec. 403 BNSS) and the statutory framework for Mercy Petitions (Sec. 472) and Remission (Sec. 475).'
    ],
    ['bnss-exp-15', 'bnss-exp-11'],
    ['bnss-ba-15', 'bnss-ba-16'],
    ['bnss-case-11'],
    'bnss-mm-20',
    'bnss-pm-08',
    'judgment-execution'
  ),

  makeBnssExplainer(
    'bnss-exp-15',
    'statutory',
    'Appeals, Revision, Reference, Transfer & Inherent Powers (Appeal & Revision Centre)',
    'Secs. 413–452 & 528 BNSS, 2023 (corresp. Secs. 372–412 & 482 CrPC, 1973)',
    'No appeal lies unless statutorily provided (Sec. 413, with victim’s right to appeal); Revision (Secs. 438–442) bars interlocutory orders & conversion of acquittal into conviction; Sec. 528 preserves High Court inherent powers.',
    'Chapter XXXI (Secs. 413–435) governs Appeals: Sec. 413 (CrPC 372) — no appeal unless expressly provided, EXCEPT the proviso granting the **Victim** a direct right to appeal against acquittal, lesser offence conviction, or inadequate compensation. Sec. 415 (CrPC 374) governs appeals from conviction (Sessions >7 yrs → HC; ≤7 yrs/Magistrate → Sessions). Sec. 416 bars appeal on guilty plea (except legality/extent of sentence); Sec. 417 bars appeal in petty cases. Sec. 418 (CrPC 377) State appeal for enhancement; Sec. 419 (CrPC 378) appeal against acquittal (HC leave required for private complaint u/s 419(4)). Sec. 430 (CrPC 389) governs suspension of sentence & bail pending appeal. Chapter XXXII (Secs. 436–445): Reference to HC on validity of Act/Regulation (Sec. 436); Revision by HC/Sessions (Sec. 438/CrPC 397) — **barred against interlocutory orders** (Sec. 438(2)) and **no second revision** by the same party (Sec. 438(3)); under Sec. 442(3) (CrPC 401(3)), Revisional Court CANNOT convert an acquittal into conviction! Chapter XXXIII (Secs. 446–452): Transfer by SC (Sec. 446/CrPC 406), HC (Sec. 447/CrPC 407), Sessions (Sec. 448/CrPC 408). Sec. 528 BNSS (corresp. CrPC 482) preserves High Court’s inherent power to prevent abuse of process or secure ends of justice (Bhajan Lal 7 categories; Neeharika Infrastructure caution).',
    [
      'Sec. 413 proviso (CrPC 372): Victim’s independent right of appeal against acquittal / lesser conviction / inadequate compensation',
      'Sec. 419 (CrPC 378): Appeal against acquittal (State → Sessions/HC; Complainant → HC with special leave)',
      'Sec. 438(2) & (3) (CrPC 397): Revision barred against interlocutory orders; no second revision',
      'Sec. 442(3) (CrPC 401(3)): High Court in revision CANNOT convert acquittal into conviction (can only order retrial)',
      'Secs. 446–448: Transfer of cases (SC: inter-State; HC: intra-State; Sessions: intra-division)',
      'Sec. 528 (CrPC 482): Inherent powers ONLY in High Court — NOT in Sessions Court or Magistrate!'
    ],
    [
      'Quashing FIR u/s 528 BNSS must be exercised sparingly in rarest of rare cases (Bhajan Lal; Neeharika Infrastructure)'
    ],
    [
      'Under Sec. 430(1) proviso, before suspending sentence for death/life/≥10 yrs, Public Prosecutor MUST be given written opportunity to oppose'
    ],
    [
      'Appeal (substantive statutory right; re-examines facts + law) vs Revision (discretionary supervisory check on legality/propriety; cannot convert acquittal into conviction)',
      'Sec. 528 BNSS (HC only) vs CPC Sec. 151 (every civil court has inherent power!)'
    ],
    ['State of Haryana v. Bhajan Lal (1992)', 'R.P. Kapur v. State of Punjab (1960)', 'Neeharika Infrastructure Pvt. Ltd. v. State of Maharashtra (2021)'],
    'A Sessions Judge invokes Sec. 528 BNSS to quash an FIR. Invalid — inherent powers u/s 528 BNSS (old CrPC 482) vest EXCLUSIVELY in the High Court.',
    [
      'Stating a High Court can convert an acquittal into a conviction in Revision (expressly barred by Sec. 442(3) BNSS!)',
      'Confusing CPC Sec. 151 (all civil courts) with BNSS Sec. 528 (High Court ONLY)',
      'Claiming a Sessions Court can entertain revision against a pure interlocutory order (barred u/s 438(2))'
    ],
    [
      'Victim Appeal: Sec. 413 proviso BNSS (CrPC 372)',
      'Revision bars: Interlocutory orders (Sec. 438(2)), 2nd revision (Sec. 438(3)), acquittal→conviction (Sec. 442(3))',
      'Inherent Powers of HC: Sec. 528 BNSS (CrPC 482) — Bhajan Lal & Neeharika Infrastructure'
    ],
    [
      'Distinguish Appeal, Reference, Revision, and Inherent Powers u/s 528 BNSS with reference to Bhajan Lal and Neeharika Infrastructure.'
    ],
    ['bnss-exp-14', 'bnss-exp-18'],
    ['bnss-ba-16', 'bnss-ba-19'],
    ['bnss-case-13', 'bnss-case-14', 'bnss-case-15'],
    'bnss-mm-19',
    'bnss-pm-09',
    'criminal-appeal'
  ),

  makeBnssExplainer(
    'bnss-exp-16',
    'statutory',
    'Maintenance of Wives, Children & Parents and Public Order / Preventive Action',
    'Secs. 144–172 BNSS, 2023 (corresp. Secs. 125–153 CrPC, 1973)',
    'Sec. 144 BNSS provides secular summary maintenance (enforceable u/s 144(3)); Chapters XI–XII cover public nuisance (Sec. 152), urgent Sec. 163 orders (old 144 CrPC), land disputes (Sec. 164), and NEW Sec. 172 police direction compliance.',
    'Chapter X (Secs. 144–147, corresp. CrPC 125–128) provides a speedy, secular social-justice remedy of maintenance for wife (including divorced un-remarried wife — Shah Bano; Danial Latifi; Mohd. Abdul Samad 2024), legitimate/illegitimate minor children, major disabled children (excluding married daughter), and father/mother unable to maintain themselves. Interim maintenance must be decided within 60 days. Under Sec. 144(4), a wife is disentitled if living in adultery, refusing to live with husband without sufficient reason, or living separately by mutual consent. Chapter XI (Secs. 148–167) empowers Executive Magistrates over unlawful assemblies (Sec. 148), public nuisance (Sec. 152 / CrPC 133), urgent prohibitory orders (Sec. 163 / old CrPC 144 — max 2 months, extendable by State Govt up to 6 months), and immovable property/water possession disputes (Sec. 164 / CrPC 145). Chapter XII (Secs. 168–172) covers preventive police action (arrest u/s 170 / CrPC 151 max 24 hrs) and adds NEW Sec. 172 empowering police to detain/remove any person resisting lawful preventive directions for up to 24 hours.',
    [
      'Sec. 144 BNSS (CrPC 125): Secular maintenance — applies to all religions (including divorced Muslim women — Mohd. Abdul Samad, 2024)',
      'Sec. 144(4): 3 disentitlements for wife (adultery, refusal without cause, mutual consent separation)',
      'Sec. 163 BNSS (old CrPC 144!): Urgent nuisance/danger order — valid 2 months (State Govt may extend by 6 months)',
      'Sec. 164 BNSS (CrPC 145): Land/water possession dispute (Executive Magistrate decides actual possession, NOT title)',
      'Sec. 172 BNSS (NEW): Duty to obey lawful police directions; max 24-hour detention/removal'
    ],
    [
      'Arrears execution u/s 144(3) must be applied for within 1 year from date maintenance became due',
      'Interim maintenance application to be disposed of within 60 days of notice service'
    ],
    [
      'Under Sec. 145(1), maintenance petition by parents can now be filed where the FATHER OR MOTHER resides (expanded in BNSS!)'
    ],
    [
      'WATCH THE SECTION TRAP: Old CrPC Sec. 144 (prohibitory order) is now BNSS Sec. 163, whereas BNSS Sec. 144 is MAINTENANCE (old CrPC Sec. 125)!',
      'Sec. 164 BNSS (actual possession) vs Civil suit (title)'
    ],
    ['Mohd. Ahmed Khan v. Shah Bano Begum (1985)', 'Rajnesh v. Neha (2021)', 'Mohd. Abdul Samad v. State of Telangana (2024)'],
    'A divorced Muslim woman files for maintenance under Sec. 144 BNSS. Following Mohd. Abdul Samad v. State of Telangana (2024), she has an independent secular option under Sec. 144 BNSS in addition to the 1986 Act.',
    [
      'HUGE EXAM TRAP: Calling "Section 144 BNSS" the prohibitory order against unlawful assembly — under BNSS, Sec. 144 is MAINTENANCE and Sec. 163 is the prohibitory order!',
      'Thinking Executive Magistrate decides ownership/title u/s 164 BNSS (only actual possession within 2 months)'
    ],
    [
      'BNSS Sec. 144 = Maintenance (old CrPC 125); BNSS Sec. 163 = Prohibitory Order (old CrPC 144)!',
      'Sec. 144(3) arrears limitation: 1 year; Interim maintenance: 60 days',
      'Sec. 172 BNSS (NEW): Police preventive detention/removal max 24 hours'
    ],
    [
      'Highlight the section-number shift between CrPC 125/144 and BNSS 144/163 and explain the scope of secular maintenance.'
    ],
    ['bnss-exp-01', 'bnss-exp-03'],
    ['bnss-ba-07'],
    ['bnss-case-11'],
    'bnss-mm-01',
    'bnss-pm-10',
    'maintenance-public-order'
  ),

  makeBnssExplainer(
    'bnss-exp-17',
    'statutory',
    'Irregular Proceedings (Secs. 506–512) & Limitation for Taking Cognizance (Secs. 513–519)',
    'Secs. 506–519 BNSS, 2023 (corresp. Secs. 460–473 CrPC, 1973)',
    'Chapter XXXVII distinguishes curable irregularities (Sec. 506) from fatal irregularities that vitiate proceedings (Sec. 507); Chapter XXXVIII sets 6m / 1yr / 3yr cognizance limitation periods (Sec. 514) with condonation u/s 519.',
    'Chapter XXXVII (Secs. 506–512, corresp. CrPC 460–466) balances procedural discipline against technical acquittals. Sec. 506 (CrPC 460) lists 9 irregularities that do NOT vitiate proceedings if done erroneously in good faith (e.g., issuing search warrant u/s 97, ordering police investigation u/s 174, taking cognizance u/s 210(1)(a)/(b), tendering pardon u/s 343). Conversely, Sec. 507 (CrPC 461) lists 17 fatal irregularities that VITIATE proceedings completely (e.g., attaching/selling property u/s 85, trying an offender summarily without authority, demanding security for good behaviour, taking cognizance u/s 210(1)(c) suo motu without power, making a maintenance order without power). Chapter XXXVIII (Secs. 513–519, corresp. CrPC 467–473) prescribes limitation for taking cognizance: (a) **6 months** if punishable with fine only; (b) **1 year** if punishable with imprisonment ≤1 year; (c) **3 years** if punishable with imprisonment >1 year but ≤3 years; **NO limitation** if punishable with >3 years! Sec. 514 Explanation (NEW codification of Sarah Mathew, 2014): for computing limitation, the relevant date is the **date of filing complaint / recording FIR**, NOT the date Magistrate actually takes cognizance! Sec. 518 covers continuing offences; Sec. 519 (CrPC 473) allows extension in the interest of justice.',
    [
      'Sec. 506 (CrPC 460): 9 curable irregularities (good faith)',
      'Sec. 507 (CrPC 461): 17 fatal irregularities that VITIATE proceedings void ab initio',
      'Sec. 514 (CrPC 468): Fine only = 6m | ≤1 yr = 1 yr | >1 to ≤3 yrs = 3 yrs | >3 yrs = NO limitation',
      'Sec. 514 Explanation (NEW): Relevant date is filing of complaint / FIR (codifies Sarah Mathew 5-Judge Bench)',
      'Sec. 518 (CrPC 472): Fresh limitation at every moment of a continuing offence',
      'Sec. 519 (CrPC 473): Court may condone delay if properly explained or in interest of justice'
    ],
    [
      'If offences are tried together, limitation is governed by the offence with the MOST SEVERE punishment (Sec. 514(3))'
    ],
    [
      'Economic Offences (Inapplicability of Limitation) Act, 1974 excludes specified fiscal/economic statutes from Chapter XXXVIII'
    ],
    [
      'Cognizance u/s 210(1)(a)/(b) without empowerment = Curable (Sec. 506(e)) vs Cognizance u/s 210(1)(c) suo motu without empowerment = FATAL/Vitiates (Sec. 507(k))!'
    ],
    ['Sarah Mathew v. Institute of Cardio Vascular Diseases (2014 — codified in Sec. 514 BNSS)'],
    'An accused commits a 2-year offence on 1 Jan 2025. Complainant files complaint on 15 Dec 2027 (within 3 years), but Magistrate takes cognizance on 10 Feb 2028. Valid under Sec. 514 Explanation BNSS (Sarah Mathew rule).',
    [
      'Using date of cognizance instead of date of complaint/FIR to compute limitation (overruled by Sarah Mathew & Sec. 514 Explanation BNSS)',
      'Putting suo motu cognizance u/s 210(1)(c) under curable irregularities (it is FATAL u/s 507(k)!)'
    ],
    [
      'Cognizance limitation (Sec. 514 BNSS): 6m (fine) | 1y (≤1y) | 3y (>1–3y) | None (>3y)',
      'Relevant date: Date of complaint/FIR (Sec. 514 Explanation BNSS)',
      'Sec. 506 = Curable (CrPC 460) | Sec. 507 = Vitiates (CrPC 461)'
    ],
    [
      'Distinguish curable and non-curable irregularities under Secs. 506–507 BNSS and explain the Sarah Mathew codification in Sec. 514.'
    ],
    ['bnss-exp-09', 'bnss-exp-18'],
    ['bnss-ba-19', 'bnss-ba-20'],
    ['bnss-case-11'],
    'bnss-mm-12',
    'bnss-pm-10',
    'irregular-proceedings-limitation'
  ),

  makeBnssExplainer(
    'bnss-exp-18',
    'concept',
    'Master CrPC 1973 vs BNSS 2023 Comparison, Electronic Proceedings (Sec. 530) & Weakness Traps',
    'Secs. 530–531 BNSS, 2023 & Master CrPC → BNSS Transition Matrix',
    'Sec. 530 BNSS authorises end-to-end electronic trials, inquiries, and proceedings, while this master synthesis resolves every high-frequency CrPC vs BNSS exam trap.',
    'Section 530 BNSS (NEW) empowers all trials, inquiries, and proceedings — including issuance/service of summons and warrants, examination of complainants/witnesses, recording of evidence, and appellate proceedings — to be held in electronic mode using electronic communication or audio-video electronic means. Combined with mandatory videography of searches (Sec. 105), forensic visits for ≥7-yr crimes (Sec. 176(3)), e-FIR (Sec. 173(1)), and electronic charge-sheets (Sec. 193), BNSS digitizes the entire criminal justice pipeline. For Tamil Nadu Civil Judge candidates, mastering the 10 high-frequency weakness traps is decisive: (1) Sec. 144 BNSS is Maintenance (NOT prohibitory order — that is Sec. 163); (2) Sec. 187 BNSS allows staggered 15-day PC within 40/60 days (superseding Anupam Kulkarni); (3) Sec. 223(1) proviso mandates pre-cognizance hearing to accused on private complaints; (4) Sec. 218 adds 120-day deemed sanction; (5) Sec. 173(3) permits 14-day PI for 3–7 yr offences with DSP approval; (6) Sec. 479 adds 1/3rd undertrial bail for first-time offenders (barred if >1 pending case); (7) Metropolitan Magistrates & Assistant Sessions Judges are abolished; (8) Sec. 356 introduces Trial in Absentia; (9) Sec. 528 (old 482) vests inherent powers ONLY in High Court; (10) Sec. 531(2)(a) preserves CrPC for pending pre-1 July 2024 proceedings.',
    [
      'Sec. 530 BNSS (NEW): End-to-end electronic trials, summons, warrants, witness examination, and appeals',
      'Sec. 531(2)(a): Pending pre-1 July 2024 proceedings stay under CrPC 1973',
      'Top 5 numeric shifts: JMFC fine ₹10k→₹50k | Consecutive cap 14y→20y | Sec. 179 age 65→60 | Summary theft ₹2k→₹20k | Summary offence cap 2y→3y',
      'Top 5 new BNSS mechanisms: Zero/e-FIR (173), Staggered PC (187), Pre-cognizance hearing (223), Trial in absentia (356), 1/3rd first-time undertrial bail (479)'
    ],
    [
      'Always check the date of FIR/proceeding initiation first before choosing CrPC vs BNSS in a problem question'
    ],
    [
      'Electronic evidence produced during Sec. 530 proceedings must still comply with Sec. 63 BSA, 2023 certificate requirements'
    ],
    [
      'CrPC 1973 (484 sections, 37 chapters) vs BNSS 2023 (531 sections, 39 chapters)',
      'Substantive IPC→BNS (date of offence) vs Procedural CrPC→BNSS (date of initiation/pendency u/s 531)'
    ],
    ['Lalita Kumari (2014)', 'Arnesh Kumar (2014)', 'Sushila Aggarwal (2020)', 'Satender Kumar Antil (2022)', 'Neeharika Infrastructure (2021)'],
    'In a Mains problem set in August 2024, an FIR is filed for a 2023 cheating act. Correct answer: Substantive law = IPC Sec. 420 (Art. 20(1) + BNS Sec. 358); Procedural law = BNSS 2023 (Sec. 531).',
    [
      'Confusing FIR (Sec. 173) with Complaint (Sec. 2(1)(h)) or Police Report (Sec. 193)',
      'Applying CrPC section numbers to post-1 July 2024 BNSS proceedings without flagging the transition',
      'Forgetting Sec. 479(2) multiple-case bar or Sec. 285(2) 3-month summary sentence cap'
    ],
    [
      'Sec. 530 BNSS = Electronic proceedings | Sec. 531 BNSS = Repeal & Savings',
      'Sec. 528 BNSS = Inherent powers of HC (old CrPC 482)',
      'Sec. 144 BNSS = Maintenance (old CrPC 125) | Sec. 163 BNSS = Urgent Order (old CrPC 144)'
    ],
    [
      'Synthesize the 10 most critical structural reforms introduced by BNSS 2023 over CrPC 1973 for a Civil Judge trial court.'
    ],
    ['bnss-exp-01', 'bnss-exp-05', 'bnss-exp-07', 'bnss-exp-08'],
    ['bnss-ba-01', 'bnss-ba-20'],
    ['bnss-case-01', 'bnss-case-04', 'bnss-case-05', 'bnss-case-07', 'bnss-case-15'],
    'bnss-mm-01',
    'bnss-pm-12',
    'crpc-vs-bnss-master'
  )
];
