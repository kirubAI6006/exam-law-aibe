export type CurrentAffairsCategory =
  | 'Legal & Judiciary'
  | 'Tamil Nadu'
  | 'National'
  | 'Economy'
  | 'Science & Tech'
  | 'Environment'
  | 'Schemes & Indices';

export interface CurrentAffairsEntry {
  id: string;
  headline: string;
  eventDate: string;
  publishedDate: string;
  lastCheckedDate: string;
  periodTag: '2025' | '2024' | '2023';
  category: CurrentAffairsCategory;
  shortExplanation: string;
  whyItMatters: string;
  examRelevance: string;
  sourceName: string;
  verificationStatus: 'Verified Against Primary Source' | 'Verified Against Official Publication';
  relatedSubject: string;
}

export interface GlobalIndexEntry {
  name: string;
  publisher: string;
  edition: string;
  indiaRank: string;
  tnNote: string;
  methodology: string;
}

export interface GovtSchemeEntry {
  name: string;
  level: 'Central' | 'Tamil Nadu';
  ministry: string;
  launchYear: string;
  objective: string;
  beneficiaries: string;
  keyFeature: string;
}

export interface ImportantDayEntry {
  date: string;
  month: string;
  name: string;
  category: 'Legal & Constitutional' | 'National' | 'Tamil Nadu' | 'Science & Environment' | 'International';
  significance: string;
}

export const GK_CURRENT_AFFAIRS_FEED: CurrentAffairsEntry[] = [
  {
    id: 'ca-01',
    headline: 'Supreme Court Art. 200 Ruling in State of Tamil Nadu v. Governor of Tamil Nadu',
    eventDate: '2025-04-08',
    publishedDate: '2025-04-08',
    lastCheckedDate: '2026-04-06',
    periodTag: '2025',
    category: 'Legal & Judiciary',
    shortExplanation: 'SC held a Governor cannot exercise an indefinite pocket veto u/Art. 200 and must grant assent once a State Assembly re-passes a returned Bill.',
    whyItMatters: 'Defines constitutional accountability in Centre-State legislative relations.',
    examRelevance: 'Top-priority Tamil Nadu Civil Judge 2027 Constitution & Legal Current Affairs topic.',
    sourceName: 'Supreme Court of India Official Judgment',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Constitution & TN Polity'
  },
  {
    id: 'ca-02',
    headline: 'ISRO Achieves Autonomous Space Docking via SpaDeX Mission',
    eventDate: '2025-01-16',
    publishedDate: '2025-01-16',
    lastCheckedDate: '2026-04-06',
    periodTag: '2025',
    category: 'Science & Tech',
    shortExplanation: 'India became the 4th nation (after US, Russia, China) to execute autonomous orbital docking of two satellites (SDX01 & SDX02).',
    whyItMatters: 'Critical enabling technology for Bharatiya Antariksh Station and Chandrayaan-4 sample return.',
    examRelevance: 'Direct Prelims Science & Tech MCQ.',
    sourceName: 'ISRO / PIB Official Release',
    verificationStatus: 'Verified Against Official Publication',
    relatedSubject: 'Science & Technology'
  },
  {
    id: 'ca-03',
    headline: 'Supreme Court Pan-India Guidelines Against Punitive "Bulldozer" Demolitions',
    eventDate: '2024-11-13',
    publishedDate: '2024-11-13',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Legal & Judiciary',
    shortExplanation: 'Mandated 15-day prior show-cause notice, personal hearing, reasoned order, 15-day appeal window, and videography before any demolition.',
    whyItMatters: 'Enforces Separation of Powers and Art. 21 Right to Shelter against executive overreach.',
    examRelevance: 'High-yield Constitution & Administrative Law question.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Constitution of India'
  },
  {
    id: 'ca-04',
    headline: '9-Judge Bench Clarifies Private Property Under Article 39(b) (Property Owners Assoc.)',
    eventDate: '2024-11-05',
    publishedDate: '2024-11-05',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Legal & Judiciary',
    shortExplanation: 'By 8:1 majority, SC ruled NOT all private property is a "material resource of the community" u/Art. 39(b).',
    whyItMatters: 'Settles a 47-year constitutional debate over State acquisition of private assets.',
    examRelevance: 'Core DPSP & Art. 31C Prelims/Mains topic.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Constitution of India'
  },
  {
    id: 'ca-05',
    headline: 'Just Rights for Children Alliance v. S. Harish — Mere Storage of CSAM Punishable',
    eventDate: '2024-09-23',
    publishedDate: '2024-09-23',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Tamil Nadu',
    shortExplanation: 'SC reversed a Madras HC ruling, holding mere downloading, storage, or viewing of CSAM attracts Sec. 15 POCSO & Sec. 67B IT Act.',
    whyItMatters: 'Strengthens child protection and clarifies POCSO/IT Act digital liability.',
    examRelevance: 'Direct Tamil Nadu Civil Judge Minor Acts + Legal Current Affairs crossover.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Criminal Minor Acts (POCSO & IT Act)'
  },
  {
    id: 'ca-06',
    headline: '7-Judge Bench Upholds SC/ST Sub-Classification (State of Punjab v. Davinder Singh)',
    eventDate: '2024-08-01',
    publishedDate: '2024-08-01',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Legal & Judiciary',
    shortExplanation: '6:1 majority overruled E.V. Chinnaiah (2005), allowing States to sub-classify SCs/STs using empirical backwardness data.',
    whyItMatters: 'Reshapes reservation law under Arts. 14, 15, 16 & 341.',
    examRelevance: 'Top reservation Constitution Bench question.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Constitution of India'
  },
  {
    id: 'ca-07',
    headline: 'Three New Criminal Laws (BNS, BNSS, BSA) Commence Nationwide',
    eventDate: '2024-07-01',
    publishedDate: '2024-07-01',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'National',
    shortExplanation: 'BNS, BNSS, and BSA replaced IPC 1860, CrPC 1973, and IEA 1872 (except Sec. 106(2) BNS kept in abeyance u/S.O. 850(E)).',
    whyItMatters: 'Complete overhaul of India’s substantive, procedural, and evidentiary criminal justice codes.',
    examRelevance: 'Core syllabus foundation across Subjects 03, 09, 10 & GK.',
    sourceName: 'Ministry of Home Affairs / Gazette of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'BNS / BNSS / BSA'
  },
  {
    id: 'ca-08',
    headline: 'Tamil Nadu Prohibition (Amendment) Act, 2024 (TN Act 27 of 2024) Enacted',
    eventDate: '2024-06-29',
    publishedDate: '2024-06-29',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Tamil Nadu',
    shortExplanation: 'Drastically enhanced penalties u/s 4(1-A) for spurious/noxious liquor causing death up to life imprisonment + ₹10 lakh fine.',
    whyItMatters: 'Directly updates Tamil Nadu’s core State criminal statute.',
    examRelevance: 'High-priority TN State legislation question.',
    sourceName: 'Tamil Nadu Government Gazette',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Criminal Minor Acts (TN)'
  },
  {
    id: 'ca-09',
    headline: 'SC Recognizes Fundamental Right Against Adverse Climate Change (M.K. Ranjitsinh)',
    eventDate: '2024-03-21',
    publishedDate: '2024-03-21',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Environment',
    shortExplanation: '3-Judge Bench recognized a distinct Fundamental Right u/Arts. 14 & 21 to be free from adverse climate change impacts.',
    whyItMatters: 'Landmark expansion of Art. 21 environmental jurisprudence.',
    examRelevance: 'Direct Environment + Polity Prelims/Mains topic.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Environment & Constitution'
  },
  {
    id: 'ca-10',
    headline: '5-Judge Bench Strikes Down Electoral Bonds Scheme (ADR v. Union of India)',
    eventDate: '2024-02-15',
    publishedDate: '2024-02-15',
    lastCheckedDate: '2026-04-06',
    periodTag: '2024',
    category: 'Legal & Judiciary',
    shortExplanation: 'Unanimously invalidated anonymous Electoral Bonds u/Art. 19(1)(a) voter’s right to information.',
    whyItMatters: 'Landmark electoral-transparency and constitutional-review decision.',
    examRelevance: 'High-frequency Polity & Legal Current Affairs MCQ.',
    sourceName: 'Supreme Court of India',
    verificationStatus: 'Verified Against Primary Source',
    relatedSubject: 'Constitution & Polity'
  },
  {
    id: 'ca-11',
    headline: '16th Finance Commission Constituted Under Dr. Arvind Panagariya (Art. 280)',
    eventDate: '2023-12-31',
    publishedDate: '2023-12-31',
    lastCheckedDate: '2026-04-06',
    periodTag: '2023',
    category: 'Economy',
    shortExplanation: 'Constituted u/Art. 280 to recommend Centre-State tax devolution for the 5-year award period 2026–2031.',
    whyItMatters: 'Governs fiscal federalism and State revenue shares including Tamil Nadu.',
    examRelevance: 'Direct Economy & Polity Prelims question.',
    sourceName: 'Ministry of Finance / PIB',
    verificationStatus: 'Verified Against Official Publication',
    relatedSubject: 'Indian Economy & Polity'
  },
  {
    id: 'ca-12',
    headline: 'Chandrayaan-3 Lands at Shiv Shakti Point — 23 August Declared National Space Day',
    eventDate: '2023-08-23',
    publishedDate: '2023-08-23',
    lastCheckedDate: '2026-04-06',
    periodTag: '2023',
    category: 'Science & Tech',
    shortExplanation: 'India became the 1st nation to soft-land near the Lunar South Pole (Vikram lander & Pragyan rover).',
    whyItMatters: 'Historic scientific milestone celebrated annually on 23 August.',
    examRelevance: 'High-frequency Science & Important Days MCQ.',
    sourceName: 'ISRO / PIB',
    verificationStatus: 'Verified Against Official Publication',
    relatedSubject: 'Science & Technology'
  }
];

export const GK_REPORTS_INDICES: GlobalIndexEntry[] = [
  { name: 'Human Development Index (HDI)', publisher: 'UNDP', edition: '2023/24 HDR', indiaRank: '134 / 193 (Medium HD)', tnNote: 'TN ranks among top Indian States in sub-national HDI', methodology: 'Life expectancy, expected/mean years of schooling, GNI per capita' },
  { name: 'Global Innovation Index (GII)', publisher: 'WIPO', edition: '2024 Edition', indiaRank: '39 / 133 (1st in Central & South Asia)', tnNote: 'Chennai/Coimbatore key manufacturing & IT innovation hubs', methodology: '80 indicators across institutions, R&D, infrastructure, tech outputs' },
  { name: 'Global Gender Gap Index', publisher: 'World Economic Forum (WEF)', edition: '2024 Edition', indiaRank: '129 / 146', tnNote: 'TN leads in female higher-education enrolment (Pudhumai Penn)', methodology: 'Economic participation, education, health & political empowerment' },
  { name: 'Corruption Perceptions Index (CPI)', publisher: 'Transparency International', edition: '2024 Edition', indiaRank: '96 / 180 (Score: 38/100)', tnNote: 'National-level public-sector perception index', methodology: 'Perceived public-sector corruption (0 highly corrupt to 100 very clean)' },
  { name: 'Global Multidimensional Poverty Index (MPI)', publisher: 'UNDP & OPHI (National: NITI Aayog)', edition: '2023/24', indiaRank: 'Sharp decline to ~11.28% (NITI Aayog 2022-23)', tnNote: 'Tamil Nadu among lowest multidimensional poverty States (~2.2%)', methodology: 'Health, Education & Standard of Living (10–12 indicators)' },
  { name: 'Ease of Doing Business (Historical → B-READY)', publisher: 'World Bank', edition: 'Discontinued Sept 2021 → B-READY 2024', indiaRank: 'Historical 63/190 (2020)', tnNote: 'TN Top Achiever in DPIIT BRAP State reforms', methodology: 'Historical regulatory ranking replaced by Business Ready (B-READY)' },
  { name: 'SDG India Index', publisher: 'NITI Aayog', edition: '2023–24 Edition', indiaRank: 'National Composite Score: 71', tnNote: 'Tamil Nadu Front Runner (Score 78 — top tier nationwide)', methodology: '113 indicators aligned with UN Sustainable Development Goals' }
];

export const GK_GOVT_SCHEMES: GovtSchemeEntry[] = [
  { name: 'Ayushman Bharat — PM-JAY (incl. 70+ Expansion)', level: 'Central', ministry: 'Ministry of Health & Family Welfare', launchYear: '2018 (Expanded 2024)', objective: 'Cashless secondary & tertiary hospitalization cover', beneficiaries: 'Economically vulnerable families + ALL senior citizens aged 70+ (2024)', keyFeature: '₹5 lakh per family per year (integrated with CMCHIS in TN)' },
  { name: 'PM Jan Dhan Yojana (PMJDY)', level: 'Central', ministry: 'Ministry of Finance', launchYear: '2014', objective: 'Universal banking & financial inclusion', beneficiaries: 'Unbanked adult citizens', keyFeature: 'Zero-balance accounts, RuPay card, ₹2L accident insurance' },
  { name: 'PM-KISAN Samman Nidhi', level: 'Central', ministry: 'Ministry of Agriculture', launchYear: '2019', objective: 'Direct income support to farmers', beneficiaries: 'Landholding farmer families', keyFeature: '₹6,000/year in 3 equal ₹2,000 DBT instalments' },
  { name: 'PM Vishwakarma Scheme', level: 'Central', ministry: 'Ministry of MSME', launchYear: '2023', objective: 'Skill, toolkit & collateral-free credit for traditional artisans', beneficiaries: '18 traditional trades (carpenters, potters, weavers, etc.)', keyFeature: '₹15,000 toolkit grant + collateral-free loans at 5%' },
  { name: 'e-Courts Mission Mode Project (Phase III)', level: 'Central', ministry: 'Dept. of Justice, Ministry of Law', launchYear: '2023 (4-yr outlay)', objective: 'Paperless, digital & AI-enabled judiciary', beneficiaries: 'District/Subordinate Courts & litigants nationwide', keyFeature: '₹7,210 Cr outlay; digitization, cloud & virtual hearings' },
  { name: 'Kalaignar Magalir Urimai Thogai', level: 'Tamil Nadu', ministry: 'TN Special Programme Implementation Dept.', launchYear: '2023', objective: 'Recognize women’s unpaid domestic labour & economic autonomy', beneficiaries: 'Eligible women heads of households in TN', keyFeature: '₹1,000/month direct bank transfer (DBT)' },
  { name: 'Pudhumai Penn & Tamil Pudhalvan Schemes', level: 'Tamil Nadu', ministry: 'TN Social Welfare & Higher Education', launchYear: '2022 / 2024', objective: 'Boost higher education enrolment of Govt school students', beneficiaries: 'Girls (Pudhumai Penn) & Boys (Tamil Pudhalvan) from Classes 6–12 Govt schools', keyFeature: '₹1,000/month directly to student bank account till degree completion' },
  { name: 'Chief Minister’s Breakfast Scheme', level: 'Tamil Nadu', ministry: 'TN School Education & Social Welfare', launchYear: '2022 (Expanded 2023–24)', objective: 'Eliminate classroom hunger & improve nutrition/attendance', beneficiaries: 'Govt & Govt-aided primary school children (Classes 1–5)', keyFeature: 'Hot nutritious morning breakfast on all school days' },
  { name: 'Naan Mudhalvan & Innuyir Kaappom', level: 'Tamil Nadu', ministry: 'TN Skill Dev. / Health Dept.', launchYear: '2022 / 2021', objective: 'Youth employability skilling & golden-hour road-accident trauma care', beneficiaries: 'College youth & road accident victims in TN', keyFeature: 'Free 48-hour emergency accident care up to ₹1–2 lakh (Innuyir Kaappom)' }
];

export const GK_IMPORTANT_DAYS: ImportantDayEntry[] = [
  { date: '9 January', month: 'January', name: 'Pravasi Bharatiya Divas', category: 'National', significance: 'Commemorates Mahatma Gandhi’s return from South Africa to India in 1915.' },
  { date: '25 January', month: 'January', name: 'National Voters’ Day', category: 'Legal & Constitutional', significance: 'Marks foundation of Election Commission of India on 25 January 1950 (Art. 324).' },
  { date: '28 February', month: 'February', name: 'National Science Day', category: 'Science & Environment', significance: 'Discovery of Raman Effect by Sir C.V. Raman (1928, Nobel Prize 1930).' },
  { date: '15 March', month: 'March', name: 'World Consumer Rights Day', category: 'International', significance: 'Global consumer protection observance (distinct from India’s 24 Dec National Consumer Day).' },
  { date: '14 April', month: 'April', name: 'Ambedkar Jayanti / Equality Day (TN)', category: 'Tamil Nadu', significance: 'Birth anniversary of Dr. B.R. Ambedkar; observed as Equality Day (Samathuva Naal) in Tamil Nadu.' },
  { date: '24 April', month: 'April', name: 'National Panchayati Raj Day', category: 'Legal & Constitutional', significance: 'Commencement of the 73rd Constitutional Amendment Act on 24 April 1993.' },
  { date: '5 June', month: 'June', name: 'World Environment Day', category: 'Science & Environment', significance: 'UN Stockholm Conference on Human Environment (1972).' },
  { date: '15 July', month: 'July', name: 'Educational Development Day (TN)', category: 'Tamil Nadu', significance: 'Birth anniversary of former TN CM K. Kamaraj.' },
  { date: '23 August', month: 'August', name: 'National Space Day', category: 'Science & Environment', significance: 'Chandrayaan-3 soft landing at Shiv Shakti Point near Lunar South Pole (2023).' },
  { date: '16 September', month: 'September', name: 'World Ozone Day', category: 'Science & Environment', significance: 'Signing of the Montreal Protocol on Ozone-Depleting Substances (1987).' },
  { date: '17 September', month: 'September', name: 'Social Justice Day (TN)', category: 'Tamil Nadu', significance: 'Birth anniversary of Periyar E.V. Ramasamy (observed in Tamil Nadu).' },
  { date: '9 November', month: 'November', name: 'National Legal Services Day', category: 'Legal & Constitutional', significance: 'Commencement of the Legal Services Authorities Act, 1987 on 9 November 1995 (Art. 39A).' },
  { date: '26 November', month: 'November', name: 'Constitution Day (Samvidhan Divas)', category: 'Legal & Constitutional', significance: 'Adoption of the Constitution of India by the Constituent Assembly on 26 November 1949.' },
  { date: '10 December', month: 'December', name: 'Human Rights Day', category: 'International', significance: 'Adoption of the Universal Declaration of Human Rights (UDHR) by UNGA in 1948.' },
  { date: '24 December', month: 'December', name: 'National Consumer Day (India)', category: 'Legal & Constitutional', significance: 'Enactment of the Consumer Protection Act, 1986 (now 2019 Act).' }
];
