export type LibraryVerificationStatus =
  | 'Verified against primary source'
  | 'Requires legal review'
  | 'Editorial review required'
  | 'Source inaccessible'
  | 'Outdated or superseded';

export interface LibraryPracticeQuestion {
  id: string;
  subjectId: string;
  subjectLabel: string;
  topic: string;
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  optionAnalysis: { A: string; B: string; C: string; D: string };
  statutoryReference: string;
  caseLawReference: string;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  provenance: {
    authoredIndependently: true;
    referenceTopicUrl: string;
    officialSourceUrl: string;
    attributionNotice: string;
  };
  verificationStatus: LibraryVerificationStatus;
}

const TORTS_ATTR =
  'Topic discovered through LegalRepublic Student Corner. This question is independently authored and verified against Supreme Court of India and authoritative common-law principles.';

export const TORTS_PRACTICE_QUESTIONS: LibraryPracticeQuestion[] = [
  {
    id: 'LL-TORTS-001',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Absolute Liability vs Strict Liability',
    question:
      'Which of the following accurately distinguishes the Indian rule of Absolute Liability from the rule in Rylands v. Fletcher?',
    options: {
      A: 'Absolute liability permits the defence of Act of God and third-party sabotage.',
      B: 'Absolute liability applies to hazardous industries with no exceptions and damages are correlated to enterprise capacity.',
      C: 'Absolute liability requires proof of negligence on the part of the enterprise management.',
      D: 'Absolute liability applies only when the hazardous substance escapes outside the premises.'
    },
    correctAnswer: 'B',
    explanation:
      'In M.C. Mehta v. Union of India (Oleum Gas Leak case, AIR 1987 SC 1086), a 5-judge Constitution Bench held that an enterprise engaged in a hazardous or inherently dangerous activity owes an absolute, non-delegable duty with no Rylands exceptions, and compensation must be correlated to the magnitude and capacity of the enterprise.',
    optionAnalysis: {
      A: 'Incorrect: Rylands v. Fletcher allows Act of God and act of stranger; M.C. Mehta explicitly rejected all exceptions.',
      B: 'Correct: States both core pillars of M.C. Mehta — zero exceptions and enterprise-capacity deterrent damages.',
      C: 'Incorrect: Liability is completely independent of fault or negligence.',
      D: 'Incorrect: Unlike Rylands, Absolute Liability covers harm caused both inside and outside the premises.'
    },
    statutoryReference: 'Article 21 & Article 32, Constitution of India; Public Liability Insurance Act, 1991',
    caseLawReference: 'M.C. Mehta v. Union of India, (1987) 1 SCC 395; Indian Council for Enviro-Legal Action v. UOI (1996)',
    difficulty: 'Easy',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://indiankanoon.org/doc/1486949/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-002',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'General Defences — Volenti Non Fit Injuria',
    question:
      'A spectator at a motor race is injured when a racing car jumps the barrier despite standard safety precautions. Which maxim primarily bars recovery in tort?',
    options: {
      A: 'Res ipsa loquitur',
      B: 'Volenti non fit injuria',
      C: 'Ubi jus ibi remedium',
      D: 'Damnum sine injuria'
    },
    correctAnswer: 'B',
    explanation:
      'Under Volenti non fit injuria (Hall v. Brooklands Auto Racing Club, 1933), a spectator voluntarily consents to inherent risks of the sport that cannot be prevented by reasonable care.',
    optionAnalysis: {
      A: 'Incorrect: Res ipsa loquitur is an evidentiary rule of presumed negligence ("the thing speaks for itself").',
      B: 'Correct: Voluntary assumption of inherent, foreseeable risk negates tortious liability.',
      C: 'Incorrect: Ubi jus ibi remedium means where there is a right there is a remedy.',
      D: 'Incorrect: Damnum sine injuria refers to loss without infringement of a legal right (e.g., lawful trade competition).'
    },
    statutoryReference: 'Common Law of Torts (General Defences)',
    caseLawReference: 'Hall v. Brooklands Auto Racing Club [1933] 1 KB 205; Padmavati v. Dugganaika (1975)',
    difficulty: 'Easy',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-003',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Injuria Sine Damno vs Damnum Sine Injuria',
    question:
      'A qualified voter is wrongfully prevented by a returning officer from casting his vote, though his preferred candidate wins the election. Is the returning officer liable in tort?',
    options: {
      A: 'No, because the voter suffered no pecuniary or election loss.',
      B: 'Yes, under the principle of injuria sine damno because a legal right was violated.',
      C: 'No, because election officers enjoy absolute sovereign immunity.',
      D: 'Yes, only if the voter proves actual malice and monetary loss.'
    },
    correctAnswer: 'B',
    explanation:
      'In Ashby v. White (1703) and Bhim Singh v. State of J&K (1985), violation of an absolute legal right is actionable per se (injuria sine damno) even without pecuniary damage.',
    optionAnalysis: {
      A: 'Incorrect: Pecuniary loss is unnecessary when an absolute legal right is infringed.',
      B: 'Correct: Injuria sine damno makes infringement of a legal right actionable per se.',
      C: 'Incorrect: Returning officers do not enjoy immunity for wrongful denial of a statutory voting right.',
      D: 'Incorrect: Monetary loss is not a prerequisite for an action per se.'
    },
    statutoryReference: 'Common Law of Torts — Actionable Per Se; Art. 326 Constitution of India',
    caseLawReference: 'Ashby v. White (1703) 92 ER 126; Bhim Singh v. State of J&K (1985) 4 SCC 677',
    difficulty: 'Easy',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-004',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Negligence & Duty of Care',
    question:
      'The "neighbour principle" establishing the modern test for duty of care in negligence was formulated by Lord Atkin in:',
    options: {
      A: 'Rylands v. Fletcher',
      B: 'Donoghue v. Stevenson',
      C: 'Wagon Mound (No. 1)',
      D: 'Gloucester Grammar School Case'
    },
    correctAnswer: 'B',
    explanation:
      'In Donoghue v. Stevenson [1932] AC 562, Lord Atkin articulated the neighbour principle: you must take reasonable care to avoid acts or omissions which you can reasonably foresee would likely injure your neighbour.',
    optionAnalysis: {
      A: 'Incorrect: Rylands v. Fletcher (1868) laid down Strict Liability.',
      B: 'Correct: Donoghue v. Stevenson (1932) established the general duty of care and manufacturer liability.',
      C: 'Incorrect: Wagon Mound (No. 1) (1961) established reasonable foreseeability for remoteness of damage.',
      D: 'Incorrect: Gloucester Grammar School (1410) illustrates damnum sine injuria.'
    },
    statutoryReference: 'Common Law of Torts — Negligence',
    caseLawReference: 'Donoghue v. Stevenson [1932] AC 562; Jacob Mathew v. State of Punjab (2005) 6 SCC 1',
    difficulty: 'Easy',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-005',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Vicarious Liability of the State',
    question:
      'In which landmark judgment did the Supreme Court hold that the State cannot plead "sovereign immunity" when a citizen’s fundamental right to life and liberty under Article 21 is violated?',
    options: {
      A: 'Kasturi Lal Ralia Ram Jain v. State of U.P.',
      B: 'Nilabati Behera v. State of Orissa',
      C: 'P. & O. Steam Navigation Co. v. Secretary of State',
      D: 'State of Rajasthan v. Vidhyawati'
    },
    correctAnswer: 'B',
    explanation:
      'In Nilabati Behera v. State of Orissa (1993) 2 SCC 746, the Supreme Court held that the defence of sovereign immunity is completely inapplicable to public law constitutional remedies under Articles 32 and 226 for violation of Article 21.',
    optionAnalysis: {
      A: 'Incorrect: Kasturi Lal (1965) upheld sovereign immunity in private tort for police seizure of gold.',
      B: 'Correct: Nilabati Behera (1993) settled that sovereign immunity does not apply to constitutional torts under Art. 21.',
      C: 'Incorrect: P. & O. Steam Navigation (1861) originated the sovereign vs non-sovereign distinction.',
      D: 'Incorrect: Vidhyawati (1962) held driving a jeep from workshop to Collector’s residence was non-sovereign, before constitutional tort doctrine.'
    },
    statutoryReference: 'Article 300, Article 21, Article 32 & Article 226, Constitution of India',
    caseLawReference: 'Nilabati Behera v. State of Orissa (1993) 2 SCC 746; N. Nagendra Rao v. State of A.P. (1994) 6 SCC 205',
    difficulty: 'Moderate',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-006',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Defamation — Civil vs Criminal',
    question:
      'Which statement is TRUE regarding civil defamation under Indian tort law?',
    options: {
      A: 'Publication to a third party is not required if the plaintiff reads the letter personally.',
      B: 'Truth (justification) is a complete defence in a civil action for defamation, even without proving public good.',
      C: 'Defamation of a deceased person is always actionable in civil tort by any distant relative.',
      D: 'Absolute privilege applies to fair comment on matters of public interest.'
    },
    correctAnswer: 'B',
    explanation:
      'In civil defamation, substantial truth (justification) is a complete defence regardless of motive. By contrast, in criminal defamation (BNS Sec. 356 / old IPC Sec. 499 Exception 1), truth must ALSO be for the public good.',
    optionAnalysis: {
      A: 'Incorrect: Communication to at least one third person other than the plaintiff is mandatory for publication.',
      B: 'Correct: Truth alone is a complete defence in civil tort, unlike criminal defamation which additionally requires public good.',
      C: 'Incorrect: Under actio personalis moritur cum persona, defaming the dead is generally not actionable in civil tort unless it reflects on living relatives.',
      D: 'Incorrect: Fair comment is a distinct defence; absolute privilege covers parliamentary, judicial, and state proceedings.'
    },
    statutoryReference: 'Common Law of Torts; compare BNS 2023 Sec. 356 (old IPC Sec. 499)',
    caseLawReference: 'Subramanian Swamy v. Union of India (2016) 7 SCC 221; R. Rajagopal v. State of T.N. (1994) 6 SCC 632',
    difficulty: 'Moderate',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-007',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Nuisance — Public vs Private',
    question:
      'An individual can maintain a civil suit for Public Nuisance under Section 91 CPC / tort law ONLY when:',
    options: {
      A: 'He suffers special damage over and above that suffered by the general public, OR sues with Advocate General / leave of court under Sec. 91 CPC.',
      B: 'He proves that the nuisance has continued for at least 20 years.',
      C: 'He obtains prior sanction from the Executive Magistrate under BNSS Sec. 152.',
      D: 'He proves intentional malice on the part of the defendant.'
    },
    correctAnswer: 'A',
    explanation:
      'A private individual cannot sue for public nuisance unless they prove particular/special damage beyond the public at large, OR sue via the representative mechanism of Section 91 CPC (Advocate General or two or more persons with leave of court).',
    optionAnalysis: {
      A: 'Correct: Captures both the tortious special-damage rule and Section 91 CPC.',
      B: 'Incorrect: 20 years relates to prescriptive right to commit private nuisance (Sec. 25 Limitation Act), not standing for public nuisance.',
      C: 'Incorrect: BNSS Sec. 152 (old CrPC Sec. 133) is a separate summary executive remedy, not a precondition for civil suit.',
      D: 'Incorrect: Malice is not an essential ingredient of public nuisance.'
    },
    statutoryReference: 'Section 91, Code of Civil Procedure, 1908; BNSS 2023 Sec. 152 (CrPC Sec. 133)',
    caseLawReference: 'Municipal Council, Ratlam v. Vardhichand (1980) 4 SCC 162',
    difficulty: 'Moderate',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-008',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Remoteness of Damage',
    question:
      'The "Test of Reasonable Foreseeability" for remoteness of damage replaced the "Test of Directness" (Re Polemis) in which decision?',
    options: {
      A: 'Overseas Tankship (UK) Ltd. v. Morts Dock & Engineering Co. (Wagon Mound No. 1)',
      B: 'Haynes v. Harwood',
      C: 'Scott v. Shepherd',
      D: 'Stanley v. Powell'
    },
    correctAnswer: 'A',
    explanation:
      'In Wagon Mound (No. 1) [1961] AC 388, the Privy Council disapproved Re Polemis (1921) and held that a tortfeasor is liable only for consequences of a type that were reasonably foreseeable.',
    optionAnalysis: {
      A: 'Correct: Wagon Mound (No. 1) established the test of reasonable foreseeability.',
      B: 'Incorrect: Haynes v. Harwood (1935) is the landmark rescue-case exception to volenti non fit injuria.',
      C: 'Incorrect: Scott v. Shepherd (1773) is the lighted squib case on novus actus interveniens.',
      D: 'Incorrect: Stanley v. Powell (1891) illustrates the defence of inevitable accident.'
    },
    statutoryReference: 'Common Law of Torts — Remoteness of Damage',
    caseLawReference: 'Overseas Tankship (UK) Ltd. v. Morts Dock & Engineering Co. [1961] AC 388',
    difficulty: 'Moderate',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.sci.gov.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-009',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Malicious Prosecution',
    question:
      'Which of the following is NOT an essential ingredient to succeed in a suit for Malicious Prosecution?',
    options: {
      A: 'The defendant prosecuted the plaintiff without reasonable and probable cause.',
      B: 'The criminal proceedings terminated in favour of the plaintiff.',
      C: 'The defendant acted with malice and the plaintiff suffered damage.',
      D: 'The defendant must have been convicted for perjury before the civil suit is filed.'
    },
    correctAnswer: 'D',
    explanation:
      'Malicious prosecution requires five elements: (1) prosecution by defendant, (2) termination in plaintiff’s favour, (3) absence of reasonable and probable cause, (4) malice, and (5) damage. Prior conviction for perjury is never required.',
    optionAnalysis: {
      A: 'Incorrect: Absence of reasonable and probable cause is a mandatory element.',
      B: 'Incorrect: Termination in favour of plaintiff (acquittal/discharge) is mandatory.',
      C: 'Incorrect: Both malice and damage (reputation, person, or property) are essential.',
      D: 'Correct: Prior conviction for perjury is NOT an ingredient of malicious prosecution.'
    },
    statutoryReference: 'Article 74, Limitation Act, 1963 (1 year from acquittal or termination)',
    caseLawReference: 'West Bengal State Electricity Board v. Dilip Kumar Ray (2007) 14 SCC 568',
    difficulty: 'Difficult',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  },
  {
    id: 'LL-TORTS-010',
    subjectId: 'torts',
    subjectLabel: 'Law of Torts',
    topic: 'Consumer Protection Act, 2019 & Medical Negligence',
    question:
      'Under the Consumer Protection Act, 2019, which statement correctly reflects the pecuniary jurisdiction of Consumer Commissions (as revised by the 2021 Rules)?',
    options: {
      A: 'District Commission: up to ₹50 lakh; State Commission: above ₹50 lakh up to ₹2 crore; National Commission: above ₹2 crore (based on consideration paid).',
      B: 'District Commission: up to ₹1 crore; State Commission: above ₹1 crore up to ₹10 crore; National Commission: above ₹10 crore.',
      C: 'Pecuniary jurisdiction is calculated on the total compensation claimed, not consideration paid.',
      D: 'Medical services rendered for consideration are completely excluded from the 2019 Act.'
    },
    correctAnswer: 'A',
    explanation:
      'Under the Consumer Protection (Jurisdiction of the District Commission, the State Commission and the National Commission) Rules, 2021 (notified Dec 30, 2021), pecuniary jurisdiction based on value of goods/services paid as consideration is: District ≤ ₹50 lakh; State > ₹50 lakh to ₹2 crore; National > ₹2 crore.',
    optionAnalysis: {
      A: 'Correct: Accurately reflects the 2021 Jurisdiction Rules amending original 2019 Act thresholds, based on consideration paid.',
      B: 'Incorrect: Those were the original 2019 Act limits prior to the December 2021 Rules revision.',
      C: 'Incorrect: Under the 2019 Act (unlike the 1986 Act), pecuniary jurisdiction is determined by consideration paid, not compensation claimed.',
      D: 'Incorrect: Paid medical services remain covered under Indian Medical Association v. V.P. Shantha (1995) 6 SCC 651.'
    },
    statutoryReference: 'Sections 34, 47 & 58, Consumer Protection Act, 2019 read with Jurisdiction Rules, 2021',
    caseLawReference: 'Indian Medical Association v. V.P. Shantha (1995) 6 SCC 651',
    difficulty: 'Difficult',
    provenance: {
      authoredIndependently: true,
      referenceTopicUrl: 'https://www.legalrepublic.in/student-corner/torts/',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      attributionNotice: TORTS_ATTR
    },
    verificationStatus: 'Verified against primary source'
  }
];
