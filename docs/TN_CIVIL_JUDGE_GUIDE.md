# Tamil Nadu Civil Judge (TNPSC) Preliminary — Study & Preparation Guide

This document outlines the structure, study workflow, subject-wise coverage, and known gaps for the **Tamil Nadu Civil Judge (TNPSC) Preliminary** module in **Law Exam Prep**.

---

## 1. Examination Overview (Preliminary Stage)

| Parameter | Details |
| :--- | :--- |
| **Conducting Body** | Tamil Nadu Public Service Commission (TNPSC) / Madras High Court |
| **Stage Covered** | Preliminary Examination (Objective MCQ Screening) |
| **Marking Scheme** | `+1` mark per correct answer · `−0.25` negative mark per wrong answer · `0` for unanswered |
| **Mock Volumes Supported** | `10`, `20`, `25`, `50`, and `100` questions (deduplicated, shuffled questions & options) |
| **Difficulty Filters** | `Easy` (459) · `Moderate` (513) · `Difficult` (268) |
| **Current Bank Size** | **1,240 MCQs** across **13 subjects** and **14 source sets** |

> **Editorial Verification Notice:** This dataset is a structured practice & PYQ-pattern bank (`verificationStatus: editorial_review_required`). It is **not** a completed 3,000-question bank and must be cross-checked against current Bare Acts and official TNPSC notifications.

---

## 2. Subject-Wise Question Bank Coverage (`src/data/tnpsc-civil-judge-pyq/`)

| # | Subject | Category | File | Questions |
| :-: | :--- | :--- | :--- | ---: |
| 1 | Code of Civil Procedure, 1908 (CPC) | Part A · Civil Law | `cpc.json` | 20 |
| 2 | Criminal Procedure (CrPC / BNSS) | Part B · Criminal Law | `crpc-bnss.json` | 20 |
| 3 | Evidence Law (IEA / BSA) | Part A & B · Procedural | `evidence-law.json` | 100 |
| 4 | Constitution of India | Part A · Core Law | `constitution.json` | 100 |
| 5 | Indian Contract Act, 1872 | Part A · Civil Law | `contract-act.json` | 100 |
| 6 | Transfer of Property Act, 1882 (TPA) | Part A · Civil Law | `transfer-of-property-act.json` | 100 |
| 7 | Specific Relief Act, 1963 (SRA) | Part A · Civil Law | `specific-relief-act.json` | 100 |
| 8 | Negotiable Instruments Act, 1881 | Part B · Criminal & Commercial | `negotiable-instruments-act.json` | 100 |
| 9 | Tamil Nadu Tenancy & Rent Laws | Part A · State Local Law | `tamil-nadu-rent-law.json` | 100 |
| 10 | Criminal Minor Acts (POCSO, NDPS, JJ, DV, SC/ST) | Part B · Criminal Law | `criminal-minor-acts.json` | 100 |
| 11 | Limitation Act, 1963 (Set 1 + Set 2) | Part A · Procedural Law | `limitation-act.json` | 200 |
| 12 | General Knowledge (TN & Legal GK) | Part C · General Studies | `general-knowledge.json` | 100 |
| 13 | Reasoning & Mental Ability | Part C · Aptitude | `reasoning-mental-ability.json` | 100 |

### Known Content Gaps (Tracked Transparently)
- Dedicated **IPC / BNS** subject bank is pending addition (Source File 14 is a second Limitation Act set).
- **CPC (20Q)** and **CrPC / BNSS (20Q)** sets are scheduled for expansion to 100Q each.
- Historical **IPC / CrPC / IEA** provisions must be studied distinctly from **BNS / BNSS / BSA** depending on the official exam notification date.

---

## 3. Recommended Study Strategy

### Rule 1: Respect Negative Marking (`−0.25`)
Unlike AIBE (which has zero negative marking), TN Civil Judge Prelims penalizes blind guessing.
- **Certain** -> Mark immediately.
- **50-50 elimination** -> Attempt only if 2 options are firmly eliminated by statutory rule.
- **Pure guess** -> Leave unanswered (`0` penalty).

### Rule 2: Daily 3-Step Preparation Loop
1. **Concept + Bare Act (60 mins)**: Read 1 chapter of Bare Act (e.g., Limitation Act Sec. 3–24, CPC Sec. 9–21, NI Act Sec. 138–148).
2. **Subject Practice Drill (30 mins)**: Run a 25Q subject test in the app (`Subjects` tab) with shuffled options and countdown timer.
3. **Rationale & Mistake Loop (20 mins)**: Inspect **Option Analysis**, **Statute**, and **Topic-Wise Accuracy** on the Result screen, then immediately click **Practice Mistakes**.

### Rule 3: High-Yield Local & Procedural Focus
- **Tamil Nadu Rent Law** (`tamil-nadu-rent-law.json`) and **Limitation Act** (`limitation-act.json`) are frequent rank-deciders in TNPSC Civil Judge Prelims.
- Use the **Difficult** filter in **Mock Test Engine** during the final 15 days to stress-test edge-case exceptions and limitation periods.

---

## 4. Study Schedules

- **15-Day Sprint**: 1 subject set/day (100Q) + daily 25Q mixed mock + weekend 100Q Prelims simulation.
- **30-Day Structured Plan**: Weeks 1–2 Part A Civil Law + Bare Acts; Week 3 Part B Criminal + Minor Acts + NI Act; Week 4 Part C GK/Reasoning + 5 full 100Q timed mocks + daily Mistake Revision.
- **60-Day Deep Mastery**: Complete Bare Act reading paired with subject drills, topic-wise weak-area tracking on **Progress**, and alternating `Moderate` & `Difficult` 50Q/100Q mocks.

---

## 5. Switching Between Civil Judge (TN) and AIBE

Use the segmented **Civil Judge (TN) | AIBE** switcher in the top header (or on the **Help & Guide** page) at any time:
- **Civil Judge (TN)** is the default track (`#civil-judge`).
- **AIBE** remains 100% intact (`#aibe`) with 18 official papers (1,800 questions), zero negative marking, withdrawn question handling, and Constitutional Law Quick Reference Mind Map.
