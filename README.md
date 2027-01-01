# Law Exam Prep — TN Civil Judge (TNPSC) & AIBE Preparation App

A free, mobile-first Indian law examination preparation web & PWA application covering **Tamil Nadu Civil Judge (TNPSC) Preliminary** (default track) and **All India Bar Examination (AIBE)**. Hosted statically on **GitHub Pages**.

> **Live Application URL:** **[https://kirubAI6006.github.io/exam-law-aibe/](https://kirubAI6006.github.io/exam-law-aibe/)**  
> **100% Free • Mobile Web & Installable App View (PWA) • No Login Required • Works Offline Once Loaded**

---

## 🎯 What Has Been Done & Completed

### 1. Dual Law Exam Architecture (`Civil Judge (TN)` Default + `AIBE`)
- **Clean Track Switcher** in the header and Help page to toggle instantaneously between **Civil Judge (TN)** (`#civil-judge`, default) and **AIBE** (`#aibe`).
- **Mobile-First App View & PWA**:
  - Uncluttered top bar + native-style fixed mobile bottom navigation (`Home`, `Sets/Papers`, `Subjects`, `Mock`, `Stats`).
  - `public/manifest.json`, `viewport-fit=cover`, safe-area padding, and iOS/Android home-screen install support.

### 2. Tamil Nadu Civil Judge (TNPSC) Complete 5-Pillar Hub (Default Track)
1. **MCQ Practice (`1,240 MCQs`, `13 Subjects`, `14 Sets`)** — `src/data/tnpsc-civil-judge-pyq/mcq-01-cpc.json` … `mcq-13-reasoning-mental-ability.json`.
   - Supports `10 / 20 / 25 / 50 / 100`-question mocks, `Easy / Moderate / Difficult` filters, `−0.25` negative marking, shuffled questions & options, duplicate removal, subject + topic performance bars, and full `Option Analysis` + source traceability.
2. **Judgment Writing (`10 Models`)** — `src/data/judiciary-writing/writing-judgment-models.json` (5 Criminal + 5 Civil Law model judgments).
3. **English Writing & Grammar (`11 Modules`)** — `src/data/judiciary-writing/writing-english-grammar.json` (Question Tags, Spelling, Verbs/Gerunds, Tenses, Idioms, One-Word Substitution, Modals, Voices, Antonyms, Synonyms).
4. **Essay Writing (`10 Model Legal Essays`)** — `src/data/judiciary-writing/writing-legal-essays.json` (Privacy, Media Trial, Secularism, Federalism, UCC, Judicial Activism, Capital Punishment, PIL, Gender Equality, Women in Judiciary).
5. **Landmark Judgements Library (`933 Cases`, `17 Subjects`, `5 Categories`)** — `src/data/landmark-judgements/judgements-*.json`, grouped into Constitutional & Public Law (210), CPC/Evidence/Limitation (281), Criminal Law (196), Civil & Commercial (194), and Family Law (52), with in-page full ratio modal & Prev/Next navigation.
- Documentation guides: [`docs/CJ-01-PRELIMS-MCQ-GUIDE.md`](docs/CJ-01-PRELIMS-MCQ-GUIDE.md), [`docs/CJ-02-LANDMARK-JUDGEMENTS-CATALOG.md`](docs/CJ-02-LANDMARK-JUDGEMENTS-CATALOG.md), [`docs/CJ-03-WRITING-MAINS-GUIDE.md`](docs/CJ-03-WRITING-MAINS-GUIDE.md).

### 3. Authoritative AIBE Question Bank (18 Exams, 1,800 Questions — Intact)
- Complete coverage across **18 official Bar Council of India examinations** (**AIBE IV through AIBE XXI**).
- Exactly **1,800 validated questions** (100 questions per exam) with zero negative marking and BCI withdrawn/multi-answer handling preserved unchanged.

### 4. Legal Quick Reference, Memory Tips & Mindmaps/Flowcharts
- **Track-Aware Breadcrumbs (`Breadcrumbs.tsx`)**: Persistent navigation trail across every sub-screen and exam result view (Forest Green/Yellow for Civil Judge TN, Crimson/Blue for AIBE).
- **Legal Quick Reference (`QuickReferenceView.tsx` & `QuickReferenceMindMap.tsx`)**: Track-aware hub with interactive **Constitutional Law** 7-branch pilot (`ChapterMindMap`, `CaseLawMindMap`, `SectionConnectorTable`, `ConceptConnector`, `HotPoints`, `15MinuteRevision`, `AIBEQuestionLinks`) + 5-part `QuickInfoModal` case briefs (Facts, Issues, Legal Provisions, Reasons & Applications, Summary), plus 1-click links to Memory Tips, Flowcharts, and 10Q Practice for every syllabus subject.
- **Memory Tips & Tricks (`MemoryTipsView.tsx`)**: 17 law subjects (mnemonics, section/number anchors, exam traps), Criminal (`C-F-C-P-E-R-O`) & Civil (`C-P-I-E-F-D`) Judgment Writing formulas, and 14 landmark case memory hooks with Hide/Reveal active-recall mode.
- **Mindmaps & Flowcharts (`MindmapsFlowchartsView.tsx`)**: 12 visual subject lifecycles/decision maps (CPC, CrPC/BNSS, Evidence/BSA, Constitution, NI Act, Contract, Limitation, TPA/SRA, ADR, Family, Corporate/IPR/Cyber, TN Rent) and 6 chronological Supreme Court judgement evolution chains.

### 5. Interactive Help & Study Guide (`HelpGuideView.tsx`)
- Built-in **Help & Guide** screen explaining **How to Use This App** and **How to Study** for both **Civil Judge (TN)** and **AIBE**, with an inline track switcher.

### 2. Official BCI Withdrawn & Multi-Answer Question Handling (Section 5 Spec)
- **Withdrawn Questions**: Explicitly tagged with status `"withdrawn"` and `scorable: false` (e.g. 7 in AIBE XIX, 5 in AIBE XX).
  - Withdrawn questions display a prominent badge: **"Withdrawn by BCI (Not Scorable)"**.
  - Excluded from score calculations and never penalized as wrong or counted as unanswered.
  - Qualifying criteria (45% for Gen/OBC, 40% for SC/ST) is computed strictly on scorable questions (e.g., out of 93 scorable questions for AIBE XIX).
- **Multiple Correct Answers**: Supported with checkboxes and clear guidance when BCI accepted multiple options (e.g., `["A", "C"]`).

### 3. Strategy & Tips Screen (`StrategyTipsView.tsx`)
Comprehensive preparation guides directly mapped from `aibe_strategy_tips_webapp.json`:
- **How to Prepare**: 10 tactical study rules with actionable steps.
- **Subject Priority Matrix**: Filter subjects by **Critical (66 Qs)**, **High (26 Qs)**, and **Medium (8 Qs)** with direct **"Practice Subject"** launch buttons.
- **What Repeats**: Historical analysis of recurring constitutional doctrines, criminal law sections, CPC orders, and evidentiary provisions.
- **Question-Type Tactics**: Tailored solving strategies for Direct MCQs, Assertion & Reason, Case Law rulings, and Problem Scenarios.
- **Exam-Day Strategy**: 180-minute phase-by-phase execution plan and BCI Bare Act compliance rules.
- **Preparation Plans**: Structured **7-Day Crash**, **15-Day Targeted**, and **30-Day Mastery** study calendars with instant mock shortcuts.

### 4. Home Page Dashboard & Exam Pattern (`HomeView.tsx`)
- **Prominent AIBE Exam Pattern**: 100 Questions, 3-Hour Duration, MCQ (Offline OMR), No Negative Marking, 45% (Gen/OBC) / 40% (SC/ST) qualifying threshold.
- **One-Click Paper Launcher**: Direct links to all 18 AIBE papers (AIBE XXI down to AIBE IV) with examination years.
- **Current AIBE 19-Subject Syllabus**: Complete question distribution and weightage with toggleable **Card View** and **List View**.
- **Verified Candidate Statistics Table**: Historical turnout, pass counts, and pass percentages across AIBE XVI through XXI from official BCI disclosures and press records.
- **Live Counter Bar**: 1,800+ Questions, 18 Exams, 100 Qs/Exam, 19 Current Subjects.

### 5. Card View & List View Across All Browsing Screens
- Available across **Previous Papers**, **Subject Practice**, **Search Question Bank**, and **Detailed Exam Results**.
- Multi-attribute filtering by Year, Exam Name, and Subject with instant search.

### 6. Practice Modes & Mistake Loop
- **Full Previous Papers**: Complete timed 3-hour exam simulation with Question Palette and instant scoring.
- **Subject Practice**: Targeted sets (10 Qs or All Qs) for any of the 19 BCI syllabus areas.
- **Customizable Mock Tests**: 25, 50, or 100 question mock exams with randomized cross-subject distribution.
- **Practice My Mistakes**: Browser-persisted (`localStorage`) mistake revision queue to revisit questions previously missed.

### 7. Google Material-Inspired Indian Legal Education Identity
- Palette: Legal Navy (`#1A365D`), Muted Saffron/Gold (`#C05621` & `#D69E2E`), Subtle Indian Green (`#22543D`), and Warm Ivory Surfaces (`#FAF8F5`).
- Typography: Classic editorial serif headings (`Newsreader`) paired with clean sans-serif text (`Plus Jakarta Sans`) and code/data fonts (`JetBrains Mono`).

### 8. GitHub Pages CI/CD & Deployment Automation
- Fully automated workflow via `.github/workflows/deploy.yml`.
- Dual-deployment pipeline: builds production bundle, configures `.nojekyll` and `404.html` SPA fallbacks, and pushes to the `gh-pages` branch while also supporting GitHub Pages Actions artifacts.

---

## 📂 File & Folder Structure

```text
aibe-exam-preparation-agent/
├── .github/workflows/deploy.yml                 # CI/CD: validate-data, tests, build & deploy to gh-pages
├── docs/
│   ├── 00-MASTER.md … 19-IPR.md                 # AIBE Quick Reference mindmap specs (19 subjects)
│   ├── CJ-01-PRELIMS-MCQ-GUIDE.md               # TN Civil Judge Preliminary MCQ guide & coverage
│   ├── CJ-02-LANDMARK-JUDGEMENTS-CATALOG.md     # 933 Landmark Judgements (5 categories, 17 laws)
│   ├── CJ-03-WRITING-MAINS-GUIDE.md             # 31 Judgment, English & Essay Writing modules
│   ├── tnpsc-civil-judge-pyq/                   # Canonical TN CJ source JSONs, normalized bank & audit
│   ├── aibe_question_bank_webapp.json           # 18 AIBE exams, 1,800 questions master dataset
│   └── aibe_strategy_tips_webapp.json           # AIBE strategy, syllabus & exam plans
├── public/
│   ├── favicon.svg                              # Vector favicon & PWA app icon
│   ├── icons.svg                                # SVG symbol sheet
│   └── manifest.json                            # PWA web app manifest (standalone mobile view)
├── scripts/
│   ├── validate-data.ts                         # Audits 1,800 AIBE + 1,240 TN CJ Qs & Quick Ref
│   └── extract_judiciary_pdfs.py                # Recursive PDF-to-JSON extractor (pypdf)
├── src/
│   ├── components/
│   │   ├── Breadcrumbs.tsx                      # Track-aware navigation trail across all sub-screens
│   │   ├── CivilJudgeHomeView.tsx               # Default TN CJ Home: 5-pillar hub, 13 subjects & mocks
│   │   ├── JudiciaryWritingView.tsx             # Judgment (10), English (11) & Essay (10) Writing Hub
│   │   ├── LandmarkJudgementsView.tsx           # 933 Landmark Cases (5 categories -> 17 subjects)
│   │   ├── MemoryTipsView.tsx                   # 17-subject mnemonics, judgment formulas & case hooks
│   │   ├── MindmapsFlowchartsView.tsx           # 12 subject flowcharts/maps & 6 SC evolution chains
│   │   ├── QuickReferenceView.tsx               # Track-aware Quick Reference hub & subject launcher
│   │   ├── HelpGuideView.tsx                    # How to Study & Use App guide with track switcher
│   │   ├── HomeView.tsx                         # AIBE Home: 18 papers, Quick Ref pills & syllabus
│   │   ├── Navbar.tsx                           # Clean desktop header + mobile bottom tab bar
│   │   ├── ExamView.tsx                         # Timed exam UI, option shuffle, −0.25 & withdrawn badges
│   │   ├── ResultView.tsx                       # Score/negative-mark report, subject/topic bars & rationale
│   │   ├── MockTestView.tsx                     # 10–100Q mock builder with subject & difficulty filters
│   │   ├── PreviousPapersView.tsx               # AIBE 18 papers / TN CJ 14 question sets browser
│   │   ├── SubjectsView.tsx                     # Subject-wise practice cards/list for active track
│   │   ├── PerformanceView.tsx                  # LocalStorage attempt history, accuracy & mistake loop
│   │   ├── QuestionBankSearchView.tsx           # Multi-filter keyword search across active bank
│   │   ├── QuickReferenceMindMap.tsx            # 7-branch Legal Quick Reference + QuickInfoModal briefs
│   │   ├── StrategyTipsView.tsx                 # AIBE strategy, priority matrix & 7/15/30-day plans
│   │   └── AboutView.tsx                        # BCI rules & Bare Act guidelines
│   ├── data/
│   │   ├── tnpsc-civil-judge-pyq/               # 1,240 TN CJ MCQs (prefixed by subject)
│   │   │   ├── index.ts & subjects.ts
│   │   │   ├── mcq-01-cpc.json … mcq-13-reasoning-mental-ability.json
│   │   ├── judiciary-writing/                   # 31 Mains & Writing modules (prefixed by type)
│   │   │   ├── index.ts
│   │   │   ├── writing-judgment-models.json     # 10 Criminal & Civil Judgment Writing models
│   │   │   ├── writing-english-grammar.json     # 11 English Grammar & Vocabulary modules
│   │   │   └── writing-legal-essays.json        # 10 Constitutional & Legal Essays
│   │   ├── landmark-judgements/                 # 933 Landmark Cases (prefixed by 5 categories)
│   │   │   ├── index.ts
│   │   │   ├── judgements-const-01-constitution.json … judgements-const-02-admin-law.json
│   │   │   ├── judgements-proc-01-cpc.json … judgements-proc-03-limitation.json
│   │   │   ├── judgements-crim-01-crpc.json … judgements-crim-02-ipc.json
│   │   │   ├── judgements-civil-01-contract.json … judgements-civil-08-partnership.json
│   │   │   └── judgements-family-01-hindu-law.json … judgements-family-02-muslim-law.json
│   │   ├── memory-tips/index.ts                 # 17 subjects, 2 judgment formulas & 14 case hooks
│   │   ├── mindmaps/index.ts                    # 12 subject flowcharts & 6 SC judgement chains
│   │   ├── quick-reference/                     # Constitutional Law pilot (15 5-part case briefs)
│   │   └── exams.ts / questions.ts / subjects.ts # AIBE 18 exams, 1,800 Qs, 19 subjects
│   ├── services/
│   │   ├── examEngine.ts                        # Multi-track scoring, negative marks, shuffle & analytics
│   │   └── storageService.ts                    # LocalStorage persistence for attempts & mistake loop
│   ├── utils/quickInfoBuilders.ts               # QuickInfoModal payload builders
│   └── types/index.ts                           # Strict TypeScript models (ExamTrack, Question, etc.)
└── tests/
    ├── examEngine.test.ts                       # AIBE scoring & withdrawn regression tests (4)
    ├── quickRef.test.ts                         # Quick Reference graph integrity tests (6)
    ├── tnCivilJudge.test.ts                     # TN CJ MCQs, negative marks, shuffle & analytics (7)
    ├── landmarkJudgements.test.ts               # 933 Landmark Judgements integrity tests (2)
    ├── judiciaryWriting.test.ts                 # 31 Judgment/English/Essay modules tests (3)
    └── studyTools.test.ts                       # Memory Tips & Mindmaps/Flowcharts integrity tests (5)
```

---

## 🛠️ Technology Stack

| Component | Technology | Purpose |
|---|---|---|
| **Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | Type-safe, declarative UI rendering |
| **Bundler** | [Vite 8](https://vitejs.dev/) | Fast HMR development and optimized production asset bundling |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Material-inspired utility styling and responsive layouts |
| **Icons** | [Lucide React](https://lucide.dev/) | Accessible legal, status, and navigation icons |
| **Testing** | [Vitest](https://vitest.dev/) | Fast in-memory unit testing for exam calculation logic |
| **Persistence** | `localStorage` | Client-side attempt tracking and mistake logging with zero cloud sync |
| **Deployment** | [GitHub Pages](https://pages.github.com/) | Static edge hosting with zero backend or server cost |

---

## ⚡ Local Development & Testing

### Prerequisites
- Node.js 20+
- npm 10+

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/kiru6006/exam-law-aibe.git
cd aibe-exam-preparation-agent

# 2. Install dependencies
npm install

# 3. Audit question bank and exam structure
npm run validate-data

# 4. Run unit tests
npm run test

# 5. Start local development server
npm run dev
```

Visit `http://localhost:5173/` in your browser.

---

## 📊 AIBE Examination Pattern Quick Reference

| Feature | Official Specification |
|---|---|
| **Total Questions** | 100 Multiple Choice Questions (1 mark each) |
| **Duration** | 3 Hours (180 Minutes) |
| **Exam Mode** | Offline (OMR Answer Sheet) |
| **Negative Marking** | **None** (Candidates should attempt all 100 questions) |
| **Qualifying Mark** | **45%** for General & OBC • **40%** for SC, ST & PwD |
| **Bare Acts Policy** | Bare Acts without notes or comments are permitted |
| **Purpose** | Mandatory qualifying exam for Certificate of Practice (COP) |

---

## 📄 License & Attribution

- **License:** Open Educational Resource. Free for all law students and advocates.
- **Disclaimer:** This application is an independent educational tool developed to assist law graduates preparing for the All India Bar Examination. It is not affiliated with, endorsed by, or operated by the Bar Council of India (BCI). Official updates and registration must be accessed via [allindiabarexamination.com](https://allindiabarexamination.com).

---

<!-- STANDARDIZED_README_V1 -->

## Standardized Architecture & Project Overview

### Tech Stack by Category
| Category | Technologies & Libraries | Purpose |
|---|---|---|
| **Frontend Core** | react, vite, typescript | Interactive client application |
| **UI, Styling & Charts** | tailwindcss, lucide-react | Responsive views, icons, and visualizations |
| **DevOps & CI/CD** | deploy.yml | Automated build, test, and deployment |

### UI Skeleton & Layout Architecture
### Desktop & Workspace Skeleton
```text
+--------------------+-------------------------------------------------------------+
| SIDEBAR NAV        | HEADER: [ Search ] [ Filter ] [ Status ] [ Theme ]          |
|                    +-------------------------------------------------------------+
|  • Overview         |
|  • Explorer         |
|  • Analytics        |
|  • Settings         |
|                    |  MAIN WORKSPACE (aibe-exam-preparation-agent)                               |
|                    |  • Summary KPIs & Domain Controls                           |
|                    |  • Interactive Cards / Tables / Visuals                     |
|                    |  • Backend / Data: Core Data & Workflows                  |
+--------------------+-------------------------------------------------------------+
```

### Project, File & Folder Structure
```text
aibe-exam-preparation-agent/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docs/
│   ├── 00-MASTER.md
│   ├── 01-Constitution.md
│   ├── 02-BNS-IPC.md
│   ├── 03-BNSS-CrPC.md
│   ├── 04-CPC.md
│   ├── 05-BSA-Evidence.md
│   ├── 06-ADR-Arbitration.md
│   ├── 07-Family.md
│   ├── 08-PIL.md
│   ├── 09-Admin.md
│   ├── 10-Ethics.md
│   ├── 11-Company.md
│   ├── 12-Environment.md
│   ├── 13-Cyber.md
│   ├── 14-Labour.md
│   └── ... (8 more items)
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   └── validate-data.ts
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── AboutView.tsx
│   │   ├── ExamView.tsx
│   │   ├── HomeView.tsx
│   │   ├── MockTestView.tsx
│   │   ├── Navbar.tsx
│   │   ├── PerformanceView.tsx
│   │   ├── PreviousPapersView.tsx
│   │   ├── QuestionBankSearchView.tsx
│   │   ├── QuestionPalette.tsx
│   │   ├── QuickInfoModal.tsx
│   │   ├── QuickRefBridges.tsx
│   │   ├── QuickRefCaseList.tsx
│   │   ├── QuickReferenceMindMap.tsx
│   │   ├── QuickReferenceView.tsx
│   │   ├── QuickRefMindmap.tsx
│   │   └── ... (7 more items)
│   ├── data/
│   │   ├── quick-reference/
│   │   ├── aibeStatistics.json
│   │   ├── exams.ts
│   │   ├── questions.ts
│   │   └── subjects.ts
│   ├── features/
│   │   └── legal-drafting/
│   ├── services/
│   │   ├── examEngine.ts
│   │   └── storageService.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
│   ├── examEngine.test.ts
│   └── quickRef.test.ts
├── .gitignore
├── .oxlintrc.json
├── IDEAS.md
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

### Source & Repository Reference
- **Repository:** https://github.com/kiru6006/exam-law-aibe
