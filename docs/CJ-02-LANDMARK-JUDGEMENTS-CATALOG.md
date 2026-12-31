# Civil Judge & AIBE — Landmark Judgements Catalog (`933 Cases`)

Complete inventory of the **933 Landmark Judgements** extracted from the 17 subject PDFs in `docs/civil-judge/landmark judgements/` and organized into **5 student-facing legal categories** under `src/data/landmark-judgements/`.

---

## Category & Prefixed File Mapping

### 1. Constitutional & Public Law (`210 Cases`)
| File | Subject | Cases |
| :--- | :--- | ---: |
| `judgements-const-01-constitution.json` | Constitution of India | 182 |
| `judgements-const-02-admin-law.json` | Administrative Law | 28 |

### 2. Civil Procedure, Evidence & Limitation (`281 Cases`)
| File | Subject | Cases |
| :--- | :--- | ---: |
| `judgements-proc-01-cpc.json` | Code of Civil Procedure (CPC) | 121 |
| `judgements-proc-02-evidence.json` | Indian Evidence Act | 124 |
| `judgements-proc-03-limitation.json` | Limitation Act, 1963 | 36 |

### 3. Criminal Law & Procedure (`196 Cases`)
| File | Subject | Cases |
| :--- | :--- | ---: |
| `judgements-crim-01-crpc.json` | Code of Criminal Procedure (CrPC) | 126 |
| `judgements-crim-02-ipc.json` | Indian Penal Code (IPC) | 70 |

### 4. Civil, Property & Commercial Law (`194 Cases`)
| File | Subject | Cases |
| :--- | :--- | ---: |
| `judgements-civil-01-contract.json` | Indian Contract Act | 55 |
| `judgements-civil-02-torts.json` | Law of Torts | 34 |
| `judgements-civil-03-tpa.json` | Transfer of Property Act | 28 |
| `judgements-civil-04-sra.json` | Specific Relief Act | 16 |
| `judgements-civil-05-ni-act.json` | Negotiable Instruments Act | 19 |
| `judgements-civil-06-arbitration.json` | Arbitration & Conciliation Act | 22 |
| `judgements-civil-07-sale-of-goods.json` | Sale of Goods Act | 12 |
| `judgements-civil-08-partnership.json` | Indian Partnership Act | 8 |

### 5. Family & Personal Laws (`52 Cases`)
| File | Subject | Cases |
| :--- | :--- | ---: |
| `judgements-family-01-hindu-law.json` | Hindu Law | 42 |
| `judgements-family-02-muslim-law.json` | Muslim Law | 10 |

---

## App Integration
- **Route**: `#judgements` (`src/components/LandmarkJudgementsView.tsx`)
- **Features**: 2-level Category → Subject filtering, Topic dropdown, `2020+ Recent` filter, keyword search across case name/citation/year/ratio, Card & List views, and an in-page case detail modal with Prev/Next navigation.
