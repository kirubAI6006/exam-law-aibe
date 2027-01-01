import type { VisualMindNode, StatutoryMeta } from '../../types/visualLearning';

export const INDIA_GOV_URL = 'https://www.india.gov.in';
export const TN_GOV_URL = 'https://www.tn.gov.in';
export const SCI_URL = 'https://www.sci.gov.in';
export const PIB_URL = 'https://pib.gov.in';
export const RBI_URL = 'https://www.rbi.org.in';
export const ISRO_URL = 'https://www.isro.gov.in';
export const GK_REVIEW_DATE = '2026-12-31';

const gkMeta = (
  actName: string,
  provision: string,
  sourceUrl = INDIA_GOV_URL,
  lawVersion = 'Verified Official Portal / Static GK'
): StatutoryMeta => ({
  actName,
  provision,
  lawVersion,
  sourceUrl,
  verificationStatus: 'Verified',
  lastReviewedDate: GK_REVIEW_DATE
});

export const GK_OVERVIEW_MAP: VisualMindNode = {
  id: 'gk-root',
  title: 'General Knowledge & Current Affairs — TN Civil Judge 2027 (10-Branch Map)',
  level: 'subject',
  shortExplanation:
    'A–J Master Map: Indian History · Tamil Nadu History & Culture · Indian Polity · Indian Geography · Tamil Nadu Geography · Indian Economy · General Science & ISRO · Environment & Ecology · International Organisations · Judicial & Rolling Current Affairs.',
  detailedExplanation:
    'Designed specifically for TNPSC Civil Judge Prelims & Mains: balances static Indian GK with high-weightage Tamil Nadu history/culture/geography/administration and verified Supreme Court / statutory current affairs.',
  statutory: gkMeta('TNPSC Civil Judge General Studies & Current Affairs', '10 Core GK Branches (Static + Judicial Current Affairs)'),
  examImportance: 'High',
  difficulty: 'Moderate',
  noteLinkTab: 'memory-tips',
  children: [
    {
      id: 'gk-a-ind-hist',
      title: 'A. Indian History (Ancient, Medieval & Modern Freedom Movement)',
      level: 'chapter',
      shortExplanation:
        'Indus Valley (Harappa/Mohenjodaro/Lothal) · Vedic · Mauryas (Ashoka) & Guptas · Buddhism/Jainism · Delhi Sultanate & Mughals · Bhakti/Sufi · Revolt of 1857 · INC (1885) · Gandhian Era (Non-Cooperation 1920, Civil Disobedience 1930, Quit India 1942) · 1773–1947 Acts.',
      detailedExplanation:
        'Chronological backbone linking Indian History directly to Constitutional Development (Regulating Act 1773 → GOI Acts 1858/1909/1919/1935 → Indian Independence Act 1947).',
      statutory: gkMeta('Indian History & National Movement', 'Ancient → Medieval → Modern (1857–1947)'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'History'
    },
    {
      id: 'gk-b-tn-hist',
      title: 'B. Tamil Nadu History, Sangam Heritage, Literature & Social Reform',
      level: 'chapter',
      shortExplanation:
        'Sangam Literature (Tolkappiyam, Ettuthogai, Pattuppattu) · Chera/Chola/Pandya/Pallava/Imperial Cholas (Rajaraja I, Rajendra I) · Thirukkural (1,330 couplets, 133 chapters) · Justice Party (1916) · Self-Respect Movement (1925, Periyar) · Freedom Fighters (V.O.C., Bharathiar, Velu Nachiyar, Kattabomman) · Keezhadi & Adichanallur Archaeology.',
      detailedExplanation:
        'Top-priority Tamil Nadu exam branch: Keezhadi excavations (Sivaganga district, Vaigai river basin) pushed urban Sangam-era literacy back to ~6th century BCE; Pallava rock-cut (Mamallapuram) & Chola Dravidian temples (Brihadeeswarar, UNESCO Great Living Chola Temples).',
      statutory: gkMeta('Tamil Nadu History, Archaeology & Reform Movements', 'Sangam → Chola/Pallava → Dravidian Reform → Keezhadi', TN_GOV_URL),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Tamil Nadu'
    },
    {
      id: 'gk-c-polity',
      title: 'C. Indian Constitution & Political System (Linked to Constitution Module)',
      level: 'chapter',
      shortExplanation:
        'Constituent Assembly (26 Nov 1949 / 26 Jan 1950) · Preamble · FR/DPSP/FD · Union & State Executive/Legislature · SC & High Courts · Constitutional Bodies: ECI (Art. 324), UPSC (315), Finance Comm. (280), CAG (148) · Panchayati Raj (73rd) & Municipalities (74th).',
      detailedExplanation:
        'Distinguish Constitutional Bodies (ECI, CAG, UPSC, Finance Commission, NCSC/NCST/NCBC) from Statutory Bodies (NHRC, Lokpal, SEBI, NGT) and Executive/Non-Statutory Bodies (NITI Aayog). Cross-linked to full Constitution of India visual module.',
      statutory: gkMeta('Constitution of India & Political Institutions', 'Arts. 1–395 · Constitutional vs Statutory Bodies'),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Constitution'
    },
    {
      id: 'gk-d-ind-geo',
      title: 'D. Indian Geography (Physiography, Rivers, Climate, Soils & Parks)',
      level: 'chapter',
      shortExplanation:
        'Himalayas & Peninsular Plateau · Himalayan Rivers (Indus/Ganga/Brahmaputra) vs Peninsular (Godavari/Krishna/Cauvery/Narmada-Tapti west-flowing!) · SW & NE Monsoons · 8 Soil Groups · 28 States & 8 UTs · National Parks & Biosphere Reserves.',
      detailedExplanation:
        'High-frequency traps: Narmada & Tapti flow WEST into Arabian Sea through rift valleys; Godavari is Dakshin Ganga (longest peninsular river); Tropic of Cancer passes through 8 Indian States.',
      statutory: gkMeta('Indian Geography', 'Physiography, Drainage, Monsoon, Biodiversity & States'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Geography'
    },
    {
      id: 'gk-e-tn-geo',
      title: 'E. Tamil Nadu Geography, Rivers, Dams, Ports & Protected Areas',
      level: 'chapter',
      shortExplanation:
        '38 Districts · Rivers: Cauvery (Mettur Dam), Vaigai, Thamirabarani (only perennial TN river!), Palar, Bhavani · Doddabetta (2,637m, Nilgiris) · NE Monsoon Dominant (Oct–Dec, ~48% rainfall!) · 3 Major Ports (Chennai, Kamarajar/Ennore, V.O.C. Thoothukudi) · 3 Biosphere Reserves (Nilgiri, Gulf of Mannar, Agasthyamalai) · Leading Ramsar Wetland State.',
      detailedExplanation:
        'Unlike most of India (SW monsoon), Tamil Nadu lies in the rain-shadow of the Western Ghats and receives bulk rainfall from the North-East (retreating) Monsoon (Oct–Dec).',
      statutory: gkMeta('Tamil Nadu Geography & Administration', '38 Districts · Rivers · NE Monsoon · Biosphere Reserves', TN_GOV_URL),
      examImportance: 'Critical',
      difficulty: 'Easy',
      mcqKeyword: 'Tamil Nadu'
    },
    {
      id: 'gk-f-economy',
      title: 'F. Indian Economy, RBI, Fiscal Policy, Budget & GST',
      level: 'chapter',
      shortExplanation:
        'GDP vs GNP · Inflation (CPI headline by RBI, WPI) · Monetary Policy (RBI Repo, Reverse Repo, CRR, SLR, 6-member MPC) · Fiscal Policy & Union Budget (Art. 112) · Direct (Income/Corp) vs Indirect Taxes & GST (101st Amend, Art. 279A GST Council) · NITI Aayog (est. 1 Jan 2015).',
      detailedExplanation:
        'RBI (est. 1935, nationalised 1949) controls Monetary Policy; Ministry of Finance controls Fiscal Policy (Budget/Taxation/Borrowing). Raising Repo Rate curbs inflation by reducing money supply.',
      statutory: gkMeta('Indian Economy & Public Finance', 'RBI · Union Budget Art. 112 · GST Art. 279A · NITI Aayog', RBI_URL),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Economy'
    },
    {
      id: 'gk-g-science',
      title: 'G. General Science, Human Biology & ISRO Space Milestones',
      level: 'chapter',
      shortExplanation:
        'Physics (SI Units, Optics, Electricity) · Chemistry (Acids/Bases, Alloys, Polymers) · Biology (Organ Systems, Vitamins/Deficiency Diseases, Genetics/CRISPR, Vaccines) · ISRO Verified Milestones: Chandrayaan-3 South Pole Landing (23 Aug 2023 — National Space Day!), Aditya-L1 Solar Mission (Sept 2023), Gaganyaan.',
      detailedExplanation:
        'ISRO (est. 15 Aug 1969, HQ Bengaluru; launchport SDSC Sriharikota, Mahendragiri propulsion complex in TN!). Vitamin deficiency pairings (A-Night blindness, B1-Beriberi, C-Scurvy, D-Rickets, K-Clotting) are evergreen MCQs.',
      statutory: gkMeta('General Science & Indian Space Programme', 'Core Science · Human Biology · ISRO Official Missions', ISRO_URL),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'Science'
    },
    {
      id: 'gk-h-env',
      title: 'H. Environment, Ecology, Environmental Laws & Global Treaties',
      level: 'chapter',
      shortExplanation:
        'Ecosystems & 4 Indian Biodiversity Hotspots (Himalaya, Indo-Burma, Western Ghats, Sundaland) · Indian Laws: Wildlife Protection 1972, Water 1974, Air 1981, EPA 1986, NGT Act 2010 · Treaties: Ramsar (Wetlands 1971), Montreal (Ozone 1987), UNFCCC/Paris Agreement (2015), CBD · Art. 21 Climate Right (M.K. Ranjitsinh 2024 SC).',
      detailedExplanation:
        'Connects Ecology directly to Constitutional & Statutory Environmental Law (Art. 48A DPSP, Art. 51A(g) FD, Art. 21 Right to Clean Environment & Freedom from Adverse Climate Change).',
      statutory: gkMeta('Environment, Ecology & Environmental Statutes', 'WPA 1972 · EPA 1986 · NGT 2010 · Ramsar/Paris Treaties'),
      examImportance: 'High',
      difficulty: 'Moderate',
      mcqKeyword: 'Environment'
    },
    {
      id: 'gk-i-intl',
      title: 'I. International Relations & Global Organisations',
      level: 'chapter',
      shortExplanation:
        'UN (6 Principal Organs; ICJ at The Hague — 15 Judges, 9-yr term) · ICC (Rome Statute — India NOT a party!) · Bretton Woods (World Bank & IMF, Washington DC) · WTO (Geneva) · WHO · UNESCO (Paris) · ILO · BRICS (expanded) · G20 (India 2023 Presidency; African Union joined) · ASEAN · SAARC.',
      detailedExplanation:
        'Classic judiciary exam trap: ICJ (UN organ, settles State-vs-State disputes, India is a party) vs ICC (independent treaty court, prosecutes individuals for war crimes/genocide, India is NOT a signatory).',
      statutory: gkMeta('International Organisations & Diplomacy', 'UN · ICJ vs ICC · Bretton Woods · WTO · G20 · BRICS'),
      examImportance: 'High',
      difficulty: 'Easy',
      mcqKeyword: 'United Nations'
    },
    {
      id: 'gk-j-current',
      title: 'J. Judicial & Rolling Current Affairs (Verified Milestones + 2025–2027 Tracker)',
      level: 'chapter',
      shortExplanation:
        'Verified Legal Milestones: BNS/BNSS/BSA (01.07.2024), 106th Amendment Women\'s Reservation (2023), e-Courts Phase III, SC CBs (Electoral Bonds, Art. 370, SC Sub-Classification, Art. 39(b), Climate Right) · Rolling 2025–2027 Appointments/Budgets/Awards: Verify via PIB, TN Govt & SCI portals before 2027 Exam!',
      detailedExplanation:
        'Zero fabricated headlines: static legal/institutional milestones are verified against official sources, while volatile rolling items (latest CJI/Chief Justice of Madras HC, Union/TN 2026–27 Budgets, Padma/Nobel Awards, Sports) carry explicit official-portal verification prompts.',
      statutory: gkMeta('Judicial & Rolling Current Affairs', 'SCI · PIB · TN Govt · India Code Verified Milestones', PIB_URL, 'Verified Official Milestones + Rolling Update Tracker'),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      mcqKeyword: 'Current Affairs'
    }
  ]
};

export const GK_TOPIC_MAPS: VisualMindNode[] = [
  {
    id: 'gk-topic-tn',
    title: 'Topic Map 1: Tamil Nadu Special GK — Administration, Culture, Welfare & Economy',
    level: 'chapter',
    shortExplanation: 'State Executive & Unicameral Assembly (234 seats) · 38 Districts · Social Justice & Welfare · Culture & Heritage Institutions.',
    detailedExplanation: 'Focused Tamil Nadu state-specific revision map tailored to TNPSC Civil Judge Prelims & Mains.',
    statutory: gkMeta('Tamil Nadu State Governance & Heritage', 'TN Legislature · 38 Districts · Welfare · Culture', TN_GOV_URL),
    examImportance: 'Critical',
    difficulty: 'Easy',
    children: [
      {
        id: 'gk-tn-admin',
        title: '1. Tamil Nadu Government & Legislative History',
        level: 'concept',
        shortExplanation: 'Unicameral Legislature (234 elected MLAs; Legislative Council abolished 1986) · Madras Presidency renamed Tamil Nadu (14 Jan 1969, C.N. Annadurai) · 38 Districts · Madras High Court (est. 1862, Madurai Bench est. 2004).',
        detailedExplanation: 'District Collector heads revenue & district administration; Tamil Nadu Public Service Commission (TNPSC, originally Madras Service Commission 1929 — India\'s first provincial PSC!).',
        statutory: gkMeta('Tamil Nadu Administration', 'TN Assembly (234) · Madras HC (1862) · TNPSC (1929)', TN_GOV_URL),
        examImportance: 'Critical',
        difficulty: 'Easy'
      },
      {
        id: 'gk-tn-welfare',
        title: '2. Social Justice, Education & Welfare Pioneers in Tamil Nadu',
        level: 'concept',
        shortExplanation: 'Mid-Day Meal Scheme pioneer (Kamaraj 1956, Nutritious Meal MGR 1982, Chief Minister\'s Breakfast Scheme 2022) · 69% Reservation Act (placed in 9th Schedule via 76th Amendment 1994) · Women\'s Welfare, Health & Industrial Corridors (Chennai–Bengaluru, Defence Corridor).',
        detailedExplanation: 'Tamil Nadu leads national indicators in Higher Education GER, public health infrastructure, women\'s workforce participation, and industrial manufacturing (automobiles, electronics, textiles).',
        statutory: gkMeta('Tamil Nadu Welfare & Economic Model', 'Social Justice · Education · Health · Industrial Corridors', TN_GOV_URL),
        examImportance: 'High',
        difficulty: 'Moderate'
      }
    ]
  },
  {
    id: 'gk-topic-timeline',
    title: 'Topic Map 2: Chronological Indian Freedom & Constitutional Timeline (1773 → 2024)',
    level: 'chapter',
    shortExplanation: '1773 Regulating Act → 1857 Revolt → 1885 INC → 1916 Justice Party → 1919/1935 GOI Acts → 1947 Independence → 1950 Republic → 2024 New Criminal Codes.',
    detailedExplanation: 'High-yield chronology connecting Modern Indian History, Tamil Nadu Reform History, and Constitutional Milestones.',
    statutory: gkMeta('Historical & Constitutional Chronology', '1773–2024 Key Dates'),
    examImportance: 'High',
    difficulty: 'Easy',
    children: [
      {
        id: 'gk-tl-1',
        title: 'Pre-Independence Milestones (1773–1947)',
        level: 'concept',
        shortExplanation: '1773 Regulating Act · 1857 First War of Independence · 1858 Crown Rule · 1885 INC · 1905 Bengal Partition · 1909 Morley-Minto · 1916 Justice Party (Madras) · 1919 Montagu-Chelmsford & Jallianwala Bagh · 1920 Non-Cooperation · 1925 Self-Respect Movement · 1930 Dandi March · 1935 GOI Act · 1942 Quit India · 15 Aug 1947 Independence.',
        detailedExplanation: 'Core dates tested in chronological-ordering & assertion-reasoning MCQs.',
        statutory: gkMeta('Modern Indian & TN History', '1773–1947 Chronology'),
        examImportance: 'High',
        difficulty: 'Easy'
      },
      {
        id: 'gk-tl-2',
        title: 'Post-Independence & Modern Legal Milestones (1949–2024)',
        level: 'concept',
        shortExplanation: '26 Nov 1949 Constitution Adopted · 26 Jan 1950 Republic · 1956 States Reorganisation · 1969 Madras → Tamil Nadu · 1973 Kesavananda Bharati · 1976 42nd Amend · 1992 73rd/74th PRIs · 2016 101st GST · 2023 106th Women\'s Reservation & Chandrayaan-3 · 1 July 2024 BNS/BNSS/BSA.',
        detailedExplanation: 'Bridges static history directly into Constitutional & Legal Current Affairs.',
        statutory: gkMeta('Constitutional & Modern Milestones', '1949–2024 Key Milestones'),
        examImportance: 'Critical',
        difficulty: 'Easy'
      }
    ]
  }
];
