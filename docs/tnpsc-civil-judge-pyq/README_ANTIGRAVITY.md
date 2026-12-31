# Antigravity Integration Pack: TN Civil Judge Practice Questions

## What is included
- `source_json/`: all 14 original MCQ JSON files, unchanged.
- `normalized/tn_civil_judge_question_bank.json`: merged, normalized import dataset.
- `manifest.json`: file and subject counts, package metadata and known gaps.
- `AUDIT_AND_INTEGRATION_REVIEW.md`: structural audit findings and integration notes.

## Important
This is a practice-content package, not an officially validated question bank. The files have inconsistent source schemas and some repeated question text. The normalized dataset standardizes the data shape but does not silently correct legal content or answer keys.

## Import recommendation
Import `normalized/tn_civil_judge_question_bank.json` into a separate Tamil Nadu Civil Judge practice bank. Keep the existing AIBE bank intact. Use `source_file` and `source_question_id` for traceability. Filter duplicates when generating mock tests.

## Normalized question structure
- `id`: unique package-level ID
- `source_file`, `source_question_id`: original provenance
- `subject`, `topic`, `subtopic`
- `question`, `question_type`
- `options`: array of `{id, text}`
- `correct_answer`: A/B/C/D
- `explanation`, `option_analysis`
- `legal_reference`, `difficulty`, `tags`
- `previous_year_reference`, `verification_status`

## Known gaps
- No dedicated IPC/BNS question bank yet. File 14 is a second Limitation Act set.
- CPC and Criminal Procedure sets contain 20 questions each.
- Total current question count is 1,240, not 3,000.
- Legal correctness and current-law alignment still require subject-matter review.
