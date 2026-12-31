# TN Civil Judge 2027 MCQ Question Bank. Audit and Integration Review

Audit date: 31 December 2026

## Executive result
- Source MCQ JSON files found: **14**
- Total source questions: **1240**
- Normalized questions prepared for app import: **1240**
- Status: **Suitable for staging/import testing only. Not production-verified.**

## Source inventory
| File | Subject | Questions | Schema |
|---|---|---:|---|
| `01_TN_Civil_Judge_CPC_MCQ_Set_1.json` | Code of Civil Procedure, 1908 | 20 | 1.0.0 |
| `02_TN_Civil_Judge_CrPC_BNSS_MCQ_Set_1.json` | Criminal Procedure | 20 | 1.0.0 |
| `03_TN_Civil_Judge_Evidence_IEA_BSA_MCQ_Set_1_100Q.json` | Evidence Law | 100 | 1.0.0 |
| `04_TN_Civil_Judge_Constitution_MCQ_Set_1_100Q.json` | Constitution of India | 100 | 1.0.0 |
| `05_TN_Civil_Judge_Contract_Act_MCQ_Set_1_100Q.json` | None | 100 | metadata-schema |
| `06_TN_Civil_Judge_TPA_MCQ_Set_1_100Q.json` | None | 100 | metadata-schema |
| `07_TN_Civil_Judge_Specific_Relief_Act_MCQ_Set_1_100Q.json` | None | 100 | metadata-schema |
| `08_TN_Civil_Judge_Negotiable_Instruments_Act_MCQ_Set_1_100Q.json` | Negotiable Instruments Act, 1881 | 100 | metadata-schema |
| `09_TN_Civil_Judge_Tamil_Nadu_Rent_Law_MCQ_Set_1_100Q.json` | Tamil Nadu Tenancy and Rent Laws | 100 | metadata-schema |
| `10_TN_Civil_Judge_Criminal_Minor_Acts_MCQ_Set_1_100Q.json` | Criminal Minor Acts | 100 | metadata-schema |
| `11_TN_Civil_Judge_Limitation_Act_MCQ_Set_1_100Q.json` | Limitation Act, 1963 | 100 | metadata-schema |
| `12_TN_Civil_Judge_General_Knowledge_MCQ_Set_1_100Q.json` | General Knowledge | 100 | metadata-schema |
| `13_TN_Civil_Judge_Reasoning_Mental_Ability_MCQ_Set_1_100Q.json` | Reasoning and Mental Ability | 100 | metadata-schema |
| `14_TN_Civil_Judge_Limitation_Act_MCQ_Set_1_100Q.json` | Limitation Act, 1963 | 100 | metadata-schema |

## Findings requiring attention

1. **Missing IPC/BNS bank.** The earlier 14-subject plan expected a dedicated IPC/BNS set. File 14 is a second Limitation Act set, not IPC/BNS.
2. **Uneven question counts.** CPC has 20 questions and Criminal Procedure has 20. Most other sets have 100 each.
3. **Schema inconsistency.** Early files use an `options` object keyed A-D; later files use an array of option objects. `option_analysis` is sometimes a string and sometimes an A-D object. Difficulty casing also varies.
4. **Cross-set repeated question text.** 5 exact duplicate question texts were found across the source files. These include overlap between Constitution and GK, and between the two Limitation sets. The normalized package preserves all source records; deduplicate before high-stakes mock generation.
5. **Answer/explanation quality.** Structural checks cannot establish legal correctness. Reasoning file contains generic distractor explanations, and the GK set has a notably easy-heavy distribution. The Limitation and criminal-law sets require section-by-section verification.
6. **No verified PYQ tagging.** The MCQ files identify content as original practice questions. Do not label them as official previous-year questions.
7. **Legal currency.** Check amendments and the applicable examination-date law. In particular, keep IPC/CrPC/IEA historical questions distinct from BNS/BNSS/BSA provisions.

## File-level structural check
| File | Structural issue count |
|---|---:|
| `01_TN_Civil_Judge_CPC_MCQ_Set_1.json` | 0 |
| `02_TN_Civil_Judge_CrPC_BNSS_MCQ_Set_1.json` | 0 |
| `03_TN_Civil_Judge_Evidence_IEA_BSA_MCQ_Set_1_100Q.json` | 0 |
| `04_TN_Civil_Judge_Constitution_MCQ_Set_1_100Q.json` | 0 |
| `05_TN_Civil_Judge_Contract_Act_MCQ_Set_1_100Q.json` | 0 |
| `06_TN_Civil_Judge_TPA_MCQ_Set_1_100Q.json` | 0 |
| `07_TN_Civil_Judge_Specific_Relief_Act_MCQ_Set_1_100Q.json` | 0 |
| `08_TN_Civil_Judge_Negotiable_Instruments_Act_MCQ_Set_1_100Q.json` | 0 |
| `09_TN_Civil_Judge_Tamil_Nadu_Rent_Law_MCQ_Set_1_100Q.json` | 0 |
| `10_TN_Civil_Judge_Criminal_Minor_Acts_MCQ_Set_1_100Q.json` | 0 |
| `11_TN_Civil_Judge_Limitation_Act_MCQ_Set_1_100Q.json` | 0 |
| `12_TN_Civil_Judge_General_Knowledge_MCQ_Set_1_100Q.json` | 0 |
| `13_TN_Civil_Judge_Reasoning_Mental_Ability_MCQ_Set_1_100Q.json` | 0 |
| `14_TN_Civil_Judge_Limitation_Act_MCQ_Set_1_100Q.json` | 0 |

All files parsed as valid JSON. Each question was checked for four options, a correct-answer key in A-D, and non-empty question and explanation fields. These checks do not verify legal accuracy or whether the answer key is substantively correct.

## Integration recommendation for Antigravity

1. Use `normalized/tn_civil_judge_question_bank.json` as the canonical import source.
2. Use `manifest.json` to display counts and source file mapping.
3. Keep `source_file` and `source_question_id` on every normalized question for traceability.
4. Treat `verification_status` as a review gate. Do not display unverified items as officially validated.
5. Do not overwrite the existing AIBE mock-test bank. Add a separate exam context and route/filter for `Tamil Nadu Civil Judge Examination`.
6. Preserve the existing mock-test behaviour where practical: shuffled questions/options, timed attempt, review, scoring and explanation after submission.
7. Add subject, topic and difficulty filters. Exclude duplicate questions within a single mock attempt.
8. Do not use the current 1,240 questions as a completed 3,000-question bank.

## Suggested app import contract

Canonical fields: `id`, `source_file`, `source_question_id`, `subject`, `topic`, `subtopic`, `question`, `question_type`, `options` (array of `{id,text}`), `correct_answer`, `explanation`, `option_analysis`, `legal_reference`, `difficulty`, `previous_year_reference`, `tags`, `verification_status`.

## Next content work

- Create the missing IPC/BNS set.
- Expand CPC and Criminal Procedure from 20 to the planned subject allocations.
- Review question accuracy against current bare Acts, state amendments, official syllabus and verified answer keys.
- Build duplicate detection and editorial approval before releasing the question bank to candidates.