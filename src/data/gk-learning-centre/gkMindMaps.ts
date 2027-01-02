import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'General Knowledge & Current Affairs (TNPSC Civil Judge 2027 Syllabus)',
    provision,
    lawVersion: 'Verified Primary Sources & Official Publications (2025)',
    sourceUrl: 'https://www.tnpsc.gov.in/',
    verificationStatus: 'Verified' as const,
    lastReviewedDate: '2027-01-01'
  };
}

function leaf(
  id: string,
  title: string,
  provision: string,
  shortExplanation: string,
  examImportance: 'Critical' | 'High' | 'Medium' = 'High'
): VisualMindNode {
  return {
    id,
    title,
    level: 'concept',
    shortExplanation,
    detailedExplanation: shortExplanation,
    statutory: stat(provision),
    examImportance,
    difficulty: 'Moderate'
  };
}

function makeMap(
  id: string,
  title: string,
  cpcProvisions: string,
  relatedExplainerId: string,
  relatedPracticeTopicId: string,
  revisionNotes: string[],
  rootTitle: string,
  rootSub: string,
  children: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes,
    rootNode: {
      id: `${id}-root`,
      title: rootTitle,
      level: 'chapter',
      shortExplanation: rootSub,
      detailedExplanation: rootSub,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children
    }
  };
}

export const GK_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('gk-mm-01', '1. Indian History Timeline', 'Indus Valley to 1857', 'gk-exp-01', 'gk-pm-01', ['IVC (Harappa/Mohenjo-daro) → Vedic → Maurya (Ashoka) → Gupta → Delhi Sultanate → Mughals → 1857'], 'Indian History Timeline', 'Ancient, Medieval & Early Colonial Milestones', [
    leaf('gk-m1-1', 'Indus Valley & Vedic Age', '2600–600 BCE', 'Urban grid, Lothal dockyard, Dholavira (UNESCO), Rigveda & Upanishads.', 'High'),
    leaf('gk-m1-2', 'Mauryan & Gupta Empires', '322 BCE–550 CE', 'Arthashastra, Ashokan Edicts (13th Kalinga), Aryabhata, Kalidasa, Nalanda.', 'Critical'),
    leaf('gk-m1-3', 'Delhi Sultanate & Vijayanagara', '1206–1565 CE', '5 Sultanate dynasties, Bhakti-Sufi saints, Krishnadevaraya (Ashtadiggajas).', 'High'),
    leaf('gk-m1-4', 'Mughal Empire & Company Rule', '1526–1857 CE', 'Akbar (Din-i-Ilahi/Mansabdari), Plassey (1757), Buxar (1764), Permanent Settlement (1793).', 'High')
  ]),
  makeMap('gk-mm-02', '2. Indian National Movement', '1857 Revolt to 1947 Independence', 'gk-exp-02', 'gk-pm-02', ['1885 INC → 1905 Swadeshi → 1919 Jallianwala → 1920 NCM → 1930 Dandi → 1942 Quit India → 1947'], 'Indian National Movement', 'Revolt, Gandhian Era & Constitutional Milestones', [
    leaf('gk-m2-1', '1857 & Early Nationalism', '1857–1905', 'Queen’s Proclamation (1858), INC (1885, W.C. Bonnerjee), Drain Theory (Naoroji).', 'Critical'),
    leaf('gk-m2-2', 'Extremists & Swadeshi', '1905–1918', 'Bengal Partition (1905), Surat Split (1907), Home Rule (Tilak & Besant, 1916), Lucknow Pact.', 'High'),
    leaf('gk-m2-3', 'Gandhian Mass Movements', '1917–1934', 'Champaran (1917), NCM (1920), Dandi March (1930), Gandhi-Irwin & Poona Pact (1932).', 'Critical'),
    leaf('gk-m2-4', 'Quit India to Independence', '1940–1947', 'Cripps Mission, Quit India (8 Aug 1942), INA, Cabinet Mission (1946), Mountbatten Plan (1947).', 'Critical')
  ]),
  makeMap('gk-mm-03', '3. Indian Constitution Overview', '25 Parts, 12 Schedules, 106 Amendments', 'gk-exp-03', 'gk-pm-03', ['Adopted 26 Nov 1949; commenced 26 Jan 1950; Basic Structure (Kesavananda 1973)'], 'Constitution Overview', 'Architecture, Borrowed Features & Schedules', [
    leaf('gk-m3-1', 'Preamble & Salient Features', '42nd Amendment (1976)', 'Socialist, Secular, Integrity added; Sovereign Democratic Republic.', 'Critical'),
    leaf('gk-m3-2', 'Parts III, IV & IV-A', 'Arts. 12–51A', 'Fundamental Rights (justiciable), DPSP (Ireland), 11 Fundamental Duties (Swaran Singh).', 'Critical'),
    leaf('gk-m3-3', '12 Schedules Quick Map', 'Schedules 1–12', '7th (3 Lists), 8th (22 Languages), 10th (Anti-Defection), 11th/12th (Local Bodies).', 'Critical'),
    leaf('gk-m3-4', 'Landmark Amendments', '42nd, 44th, 73rd/74th, 86th, 101st, 106th', 'GST (101st), EWS (103rd), Women’s Reservation Nari Shakti Vandan (106th, 2023).', 'Critical')
  ]),
  makeMap('gk-mm-04', '4. Indian Polity Quick Map', 'Parliament, Federalism & Emergency', 'gk-exp-03', 'gk-pm-03', ['Money Bill = Art. 110 (Speaker certifies); Joint Sitting = Art. 108; Emergency = Arts. 352/356/360'], 'Indian Polity GK', 'Parliamentary Process, Federalism & Local Governance', [
    leaf('gk-m4-1', 'Parliamentary Procedures', 'Arts. 79–122', 'Money Bill (110), Annual Financial Statement (112), Joint Sitting (108), No-Confidence (LS only).', 'Critical'),
    leaf('gk-m4-2', 'Centre-State Relations', 'Arts. 245–293', 'Sarkaria & Punchhi Commissions, Inter-State Council (Art. 263), GST Council (Art. 279A).', 'High'),
    leaf('gk-m4-3', 'Emergency Provisions', 'Arts. 352, 356, 360', 'National (never armed rebellion yet), President’s Rule (S.R. Bommai), Financial (never invoked).', 'Critical'),
    leaf('gk-m4-4', 'Panchayati Raj & Municipalities', '73rd & 74th Amendments', 'Balwant Rai Mehta (3-tier), Gram Sabha (243A), 1/3rd women reservation, SEC & SFC.', 'High')
  ]),
  makeMap('gk-mm-05', '5. Union and State Government', 'President, PM, Governor & CM', 'gk-exp-03', 'gk-pm-03', ['Art. 72/161 Pardon; Art. 123/213 Ordinance; Art. 200 Governor assent (TN Governor case 2025)'], 'Union & State Executive', 'Constitutional Heads, Council of Ministers & Legislatures', [
    leaf('gk-m5-1', 'President & Vice-President', 'Arts. 52–78', 'Electoral college (elected MPs+MLAs), Impeachment (Art. 61), Ordinance (123), Pardon (72).', 'Critical'),
    leaf('gk-m5-2', 'PM & Union Council', 'Arts. 74–75', 'Collective responsibility to Lok Sabha; max 15% strength (91st Amendment).', 'High'),
    leaf('gk-m5-3', 'Governor & Art. 200', 'Arts. 153–213', 'Appointed by President; TN v. Governor of TN (2025) held Governor cannot indefinitely pocket Bills.', 'Critical'),
    leaf('gk-m5-4', 'CM & State Legislature', 'Arts. 163–170', 'Tamil Nadu has unicameral Legislative Assembly (234 elected MLAs); Legislative Council abolished 1986.', 'Critical')
  ]),
  makeMap('gk-mm-06', '6. Indian Judiciary Architecture', 'Supreme Court, High Courts & Subordinate Courts', 'gk-exp-14', 'gk-pm-12', ['SC = 34 judges (incl. CJI); Madras HC established 1862; Art. 233–235 Subordinate Judiciary'], 'Indian Judiciary', 'Integrated Three-Tier Judicial System', [
    leaf('gk-m6-1', 'Supreme Court of India', 'Arts. 124–147', 'Inaugurated 28 Jan 1950; Original (131), Writs (32), SLP (136), Complete Justice (142), Advisory (143).', 'Critical'),
    leaf('gk-m6-2', 'High Courts & Madras HC', 'Arts. 214–231', '25 High Courts; Madras HC (15 Aug 1862, Letters Patent; Madurai Bench 2004); Writs u/Art. 226.', 'Critical'),
    leaf('gk-m6-3', 'Subordinate Courts', 'Arts. 233–237', 'District Judges (Art. 233), Civil Judges (Art. 234 via TNPSC), HC administrative control (Art. 235).', 'Critical'),
    leaf('gk-m6-4', 'NALSA, Lok Adalats & Gram Nyayalayas', 'Art. 39A & LSA Act 1987', 'Free legal aid, Permanent Lok Adalat (public utility services), binding award with no appeal.', 'High')
  ]),
  makeMap('gk-mm-07', '7. Constitutional & Statutory Bodies', 'ECI, CAG, UPSC, FC, NHRC, Lokpal', 'gk-exp-03', 'gk-pm-03', ['ECI (324), UPSC/TNPSC (315), CAG (148), Finance Commission (280), AG (76), AG-State (165)'], 'Constitutional & Statutory Bodies', 'Independent Watchdogs & Commissions', [
    leaf('gk-m7-1', 'ECI, UPSC & TNPSC', 'Arts. 324 & 315', 'ECI 2023 Act selection panel; UPSC/TNPSC tenure 6 yrs or 65/62 yrs.', 'Critical'),
    leaf('gk-m7-2', 'CAG & Finance Commission', 'Arts. 148 & 280', 'CAG = guardian of public purse (6 yrs/65 yrs); 16th Finance Commission chaired by Arvind Panagariya.', 'Critical'),
    leaf('gk-m7-3', 'NCST, NCSC, NCBC & AG', 'Arts. 338, 338A, 338B, 76', 'NCBC got constitutional status via 102nd Amendment (2018); AG = highest law officer (Art. 76).', 'High'),
    leaf('gk-m7-4', 'Statutory Bodies', 'NHRC, CVC, CIC, Lokpal, NITI Aayog', 'NHRC (PHRA 1993), Lokpal (2013 Act), NITI Aayog (non-statutory executive body, 2015).', 'High')
  ]),
  makeMap('gk-mm-08', '8. Indian Geography', 'Physiography, Rivers, Monsoons & Soils', 'gk-exp-04', 'gk-pm-04', ['82°30′E IST; Himalayas (3 ranges); East vs West flowing rivers; SW & NE Monsoons'], 'Indian Geography', 'Physical Features, Drainage, Climate & Resources', [
    leaf('gk-m8-1', 'Physiographic Divisions', '6 Major Zones', 'Himalayas (Himadri/Himachal/Shiwalik), Northern Plains, Peninsular Plateau, Thar, Coasts, Islands.', 'High'),
    leaf('gk-m8-2', 'Himalayan vs Peninsular Rivers', 'Drainage Systems', 'Indus/Ganga/Brahmaputra (perennial); Narmada/Tapi (rift, west-flowing); Godavari (Dakshin Ganga), Cauvery.', 'Critical'),
    leaf('gk-m8-3', 'Monsoon & Soils', 'Climate & Agriculture', 'SW Monsoon (June–Sept) vs NE Monsoon (Oct–Dec, vital for TN); Alluvial, Black (Regur/cotton), Red, Laterite.', 'Critical'),
    leaf('gk-m8-4', 'Passes, Peaks & Biospheres', 'Key Facts', 'Kanchenjunga, Anamudi (highest in Western Ghats), Doddabetta (Nilgiris), 18 Biosphere Reserves.', 'High')
  ]),
  makeMap('gk-mm-09', '9. Tamil Nadu Geography', '38 Districts, Cauvery, Western Ghats & Ports', 'gk-exp-05', 'gk-pm-05', ['1,076 km coastline; Doddabetta (2,637 m); NE Monsoon (~48% rain); 3 Major Ports'], 'Tamil Nadu Geography', 'Relief, Rivers, Climate, Minerals & Ports of TN', [
    leaf('gk-m9-1', 'Physiography & Peaks', 'Western & Eastern Ghats', 'Meet at Nilgiris; Doddabetta (2,637 m), Palani, Cardamom, Javadi, Shevaroy, Kolli Hills.', 'Critical'),
    leaf('gk-m9-2', 'River Systems & Dams', 'Cauvery, Vaigai, Thamirabarani', 'Mettur Dam (Stanley Reservoir), Grand Anicut (Kallanai — Karikala Chola), Thamirabarani (only perennial TN river).', 'Critical'),
    leaf('gk-m9-3', 'Climate & Protected Areas', 'NE Monsoon & Parks', '5 National Parks (Guindy, Gulf of Mannar, Indira Gandhi, Mudumalai, Mukurthi) + 5 Tiger Reserves.', 'Critical'),
    leaf('gk-m9-4', 'Ports, Minerals & GI Tags', 'Economic Geography', 'Chennai, Kamarajar (Ennore) & V.O. Chidambaranar (Thoothukudi); Neyveli Lignite; Salem Magnesite.', 'High')
  ]),
  makeMap('gk-mm-10', '10. Indian Economy Overview', 'GDP, Inflation, Budget & Fiscal Policy', 'gk-exp-06', 'gk-pm-06', ['Real vs Nominal GDP; CPI (headline inflation); FRBM Act; GST (101st Amendment, 1 July 2017)'], 'Indian Economy', 'Macroeconomics, Fiscal Policy, Tax & Sectors', [
    leaf('gk-m10-1', 'National Income & Sectors', 'GDP, GNP, NNP', 'Primary (Agri), Secondary (Industry), Tertiary (Services — largest GDP share >50%).', 'High'),
    leaf('gk-m10-2', 'Union Budget & Deficits', 'Art. 112 & FRBM Act', 'Revenue vs Capital receipts/expenditure; Fiscal Deficit = Total Exp − (Rev Rec + Non-debt Cap Rec).', 'Critical'),
    leaf('gk-m10-3', 'Taxation & GST', 'Art. 279A', 'Direct (Income/Corporate) vs Indirect (GST: CGST/SGST/IGST); GST Council chaired by Union FM.', 'Critical'),
    leaf('gk-m10-4', 'Tamil Nadu Economy', '2nd Largest State Economy', 'Detroit of Asia (Chennai auto hub), Tiruppur knitwear, Hosur/Sriperumbudur electronics, high HDI.', 'High')
  ]),
  makeMap('gk-mm-11', '11. Banking, RBI & Finance', 'RBI Act 1934, MPC, Repo & SEBI', 'gk-exp-06', 'gk-pm-06', ['RBI est. 1935 (Hilton Young); MPC 6 members (4% ± 2% CPI); Repo, CRR, SLR, UPI/NPCI'], 'Banking & Finance', 'Monetary Policy, Financial Regulators & Digital Payments', [
    leaf('gk-m11-1', 'RBI & Monetary Policy', 'RBI Act 1934 (Sec. 45ZB)', 'MPC (3 RBI + 3 Govt, Governor casting vote); Quantitative tools: Repo, SDF, MSF, CRR, SLR, OMO.', 'Critical'),
    leaf('gk-m11-2', 'Banking Structure', 'Commercial, RRB, SFB, Payments', 'NABARD (1982, Sivaraman Comm.), SIDBI, EXIM Bank, Regional Rural Banks (1975).', 'High'),
    leaf('gk-m11-3', 'Capital Market & Regulators', 'SEBI, IRDAI, PFRDA, IBBI', 'SEBI (statutory 1992), IRDAI (insurance), PFRDA (NPS), IBBI (Insolvency & Bankruptcy Code 2016).', 'High'),
    leaf('gk-m11-4', 'Digital Public Infrastructure', 'NPCI, UPI, CBDC, Account Aggregator', 'UPI instant payments, RuPay, e-Rupi, Digital Rupee (e₹) pilot by RBI.', 'High')
  ]),
  makeMap('gk-mm-12', '12. General Science (Physics & Chemistry)', 'SI Units, Optics, Acids, Alloys & Everyday Science', 'gk-exp-07', 'gk-pm-07', ['Newton’s Laws, Ohm’s Law, pH scale (<7 acid, >7 base), Bleaching powder, Baking soda, Isotopes'], 'Physics & Chemistry GK', 'Core Laws, Everyday Chemistry & Applications', [
    leaf('gk-m12-1', 'Mechanics, Electricity & Sound', 'Physics Core', 'SI units (Newton, Joule, Watt, Pascal, Hertz), Ohm’s Law (V=IR), ultrasonic vs infrasonic, Doppler effect.', 'High'),
    leaf('gk-m12-2', 'Light & Optics', 'Mirrors & Lenses', 'Concave mirror (dentist/headlight), Convex mirror (rear-view), Myopia (concave lens), Hypermetropia (convex lens), TIR (optical fibre).', 'Critical'),
    leaf('gk-m12-3', 'Acids, Bases & Salts', 'Chemistry Core', 'Washing soda (Na₂CO₃·10H₂O), Baking soda (NaHCO₃), Plaster of Paris (CaSO₄·½H₂O), Aqua regia (3 HCl : 1 HNO₃).', 'Critical'),
    leaf('gk-m12-4', 'Metals, Alloys & Carbon', 'Materials', 'Brass (Cu+Zn), Bronze (Cu+Sn), Solder (Pb+Sn), Stainless Steel (Fe+Cr+Ni+C), Diamond vs Graphite.', 'High')
  ]),
  makeMap('gk-mm-13', '13. Biology & Human Health', 'Cells, Blood, Vitamins, Hormones & Diseases', 'gk-exp-08', 'gk-pm-07', ['Mitochondria (ATP), Blood groups (O− universal donor, AB+ universal recipient), Vitamin deficiencies'], 'Biology & Health', 'Human Physiology, Nutrition, Genetics & Pathogens', [
    leaf('gk-m13-1', 'Cell & Genetics', 'Biology Basics', 'Mitochondria (powerhouse), Ribosome (protein), Lysosome (suicide bag), DNA double helix (Watson-Crick), 23 pairs chromosomes.', 'High'),
    leaf('gk-m13-2', 'Human Body Systems', 'Blood, Heart & Brain', 'RBC (120d), WBC (immunity), Platelets (clotting — Vit K), Cerebellum (balance), Medulla (involuntary), Nephron (kidney).', 'Critical'),
    leaf('gk-m13-3', 'Vitamins & Deficiencies', 'Water vs Fat Soluble', 'Fat-soluble (A, D, E, K); Water-soluble (B, C). A=Night blindness, B1=Beriberi, C=Scurvy, D=Rickets, B12=Pernicious anaemia.', 'Critical'),
    leaf('gk-m13-4', 'Diseases & Immunity', 'Viral, Bacterial, Protozoan', 'Malaria (Plasmodium/female Anopheles), Dengue (Aedes), TB (Mycobacterium), Polio/HIV (Viral), Vaccines.', 'Critical')
  ]),
  makeMap('gk-mm-14', '14. Space, Nuclear & Emerging Tech', 'ISRO, DRDO, AI, Quantum & Cybersecurity', 'gk-exp-09', 'gk-pm-08', ['Chandrayaan-3 (23 Aug 2023 = National Space Day), Aditya-L1, Gaganyaan, SpaDeX (2025), DPDP Act 2023'], 'Space & Emerging Tech', 'ISRO Missions, Defence, AI & Digital Governance', [
    leaf('gk-m14-1', 'ISRO Landmark Missions', 'Lunar, Solar & Docking', 'Chandrayaan-3 (Shiv Shakti Point, South Pole), Aditya-L1 (Lagrange L1), XPoSat, Gaganyaan, SpaDeX docking (Jan 2025).', 'Critical'),
    leaf('gk-m14-2', 'Launch Vehicles & Orbits', 'PSLV, GSLV, LVM3, SSLV', 'PSLV (workhorse/SSO), LVM3 (heavy lift/Chandrayaan), Kulasekarapattinam (TN 2nd spaceport).', 'Critical'),
    leaf('gk-m14-3', 'Defence & Nuclear Tech', 'DRDO & DAE', 'Agni-V (MIRV Mission Divyastra), BrahMos, Tejas, INS Arihant; Kudankulam & Kalpakkam (PFBR) in TN.', 'High'),
    leaf('gk-m14-4', 'AI, Quantum & Cyber Law', 'IT Act & DPDP Act 2023', 'IndiaAI Mission, National Quantum Mission, CERT-In, DPDP Act 2023, e-Courts Phase III.', 'High')
  ]),
  makeMap('gk-mm-15', '15. Environment, Ecology & Climate Law', 'Biodiversity, Conventions, Ramsar & Art. 21', 'gk-exp-10', 'gk-pm-08', ['WPA 1972, EPA 1986, NGT Act 2010; Tamil Nadu has highest Ramsar wetlands in India; M.K. Ranjitsinh (2024)'], 'Environment & Ecology', 'Indian Green Statutes, Global Treaties & Climate Rights', [
    leaf('gk-m15-1', 'Indian Environmental Statutes', 'WPA 1972, EPA 1986, FCA 1980, NGT 2010', 'Art. 48A & 51A(g); NGT (Principal Bench Delhi, Southern Zone Bench Chennai).', 'Critical'),
    leaf('gk-m15-2', 'Global Treaties & COPs', 'CBD, UNFCCC, Ramsar, Montreal, CITES', 'Paris Agreement (1.5°C, India Net Zero 2070), Montreal Protocol (ozone), Stockholm (POPs), Minamata (mercury).', 'Critical'),
    leaf('gk-m15-3', 'Conservation & TN Wetlands', 'Project Tiger (1973), Project Elephant (1992)', 'Tamil Nadu leads India in Ramsar sites (Point Calimere, Pallikaranai, Pichavaram, Vedanthangal, etc.).', 'Critical'),
    leaf('gk-m15-4', 'Climate Jurisprudence', 'M.K. Ranjitsinh (2024) & M.C. Mehta', 'SC recognized right against adverse impacts of climate change under Arts. 14 & 21; Precautionary & Polluter Pays.', 'Critical')
  ]),
  makeMap('gk-mm-16', '16. Tamil Nadu History', 'Sangam Age, Cholas, Pallavas & Dravidian Movement', 'gk-exp-11', 'gk-pm-09', ['Keeladi (Sangam urban), Chera/Chola/Pandya, Vellore Mutiny (1806), Justice Party (1916), Self-Respect (1925)'], 'Tamil Nadu History', 'Ancient Sangam to Modern Social Reform', [
    leaf('gk-m16-1', 'Sangam Age & Archaeology', '3rd c. BCE–3rd c. CE', 'Three Sangams (Madurai), Tolkappiyam, Ettuthogai, Pattuppattu, Keeladi (Vaigai) & Adichanallur.', 'Critical'),
    leaf('gk-m16-2', 'Pallavas, Cholas & Pandyas', '6th–14th Century CE', 'Mamallapuram (Narasimhavarman I), Brihadeeswarar (Rajaraja I), Kudavolai local polls (Uttaramerur), Rajendra I.', 'Critical'),
    leaf('gk-m16-3', 'Freedom Struggle in TN', '1799–1947', 'Kattabomman, Marudhu Brothers, Vellore Mutiny (1806), V.O.C. (Swadeshi Steam), Bharathiyar, Vedaranyam Salt March (Rajaji, 1930).', 'Critical'),
    leaf('gk-m16-4', 'Social Reform & Dravidian Era', '1916–1969', 'Justice Party (1916), Periyar Self-Respect Movement (1925), Vaikom Satyagraha, Madras State renamed Tamil Nadu (14 Jan 1969).', 'Critical')
  ]),
  makeMap('gk-mm-17', '17. Tamil Nadu Culture & Administration', 'Thirukkural, Classical Arts, Secretariat & Welfare', 'gk-exp-12', 'gk-pm-09', ['Tamil = first Classical Language (2004); Thirukkural (1,330 couplets); 38 districts, 234 MLAs, 39 LS seats'], 'TN Culture & Governance', 'Heritage, Literature, Classical Arts & State Machinery', [
    leaf('gk-m17-1', 'Tamil Literature & Thirukkural', 'Five Great Epics & Sangam', 'Silappathikaram (Ilango Adigal), Manimekalai, Thirukkural (Aram, Porul, Inbam — 133 chapters).', 'Critical'),
    leaf('gk-m17-2', 'UNESCO & Temple Architecture', 'Dravidian Style', 'Great Living Chola Temples (Thanjavur, Gangaikonda Cholapuram, Darasuram), Mamallapuram, Nilgiri Mountain Railway.', 'Critical'),
    leaf('gk-m17-3', 'TN State Administration', 'Legislature & Executive', 'Fort St. George Secretariat, 38 districts (Mayiladuthurai 38th), 234 MLAs, 39 Lok Sabha + 18 Rajya Sabha seats.', 'High'),
    leaf('gk-m17-4', 'Social Welfare Pioneer', 'TN Model', 'Mid-Day Meal (Kamarajar) → Nutritious Meal (MGR) → CM Breakfast Scheme, 69% Reservation (TN Act 45 of 1994, 9th Schedule).', 'Critical')
  ]),
  makeMap('gk-mm-18', '18. Government Schemes (Central & TN)', 'Flagship Social, Legal & Economic Programmes', 'gk-exp-15', 'gk-pm-11', ['Central: PM-JAY, PM-KISAN, Jal Jeevan, PM Awas, Tele-Law; TN: Pudhumai Penn, Kalaignar Magalir, Naan Mudhalvan'], 'Government Schemes', 'Union & Tamil Nadu Welfare & Governance Missions', [
    leaf('gk-m18-1', 'Central Health & Social', 'Ayushman Bharat, PM-KISAN, PMAY', 'AB PM-JAY (₹5L cover + 70+ senior citizens 2024), PM-KISAN (₹6,000/yr), Jal Jeevan Mission (FHTC).', 'Critical'),
    leaf('gk-m18-2', 'Central Legal & Inclusion', 'DISHA, Tele-Law, PMJDY, PM Vishwakarma', 'Tele-Law (pre-litigation legal aid via CSCs), e-Courts Phase III (₹7,210 Cr), PMJDY financial inclusion.', 'High'),
    leaf('gk-m18-3', 'Tamil Nadu Flagship Schemes', 'Women & Education', 'Kalaignar Magalir Urimai (₹1,000/m), Pudhumai Penn & Tamizh Pudhalvan (₹1,000/m), CM Breakfast Scheme, Vidiyal Payanam.', 'Critical'),
    leaf('gk-m18-4', 'Tamil Nadu Health & Youth', 'Makkalai Thedi Maruthuvam & Naan Mudhalvan', 'Doorstep NCD healthcare (UN Inter-Agency Task Force Award 2024), Innuyir Kaappom (first 48 hrs accident care), Naan Mudhalvan.', 'Critical')
  ]),
  makeMap('gk-mm-19', '19. Legal & Judicial Current Affairs (2023–2025)', 'Constitution Benches, New Criminal Laws & Madras HC', 'gk-exp-13', 'gk-pm-10', ['1 July 2024: BNS/BNSS/BSA; Electoral Bonds, Art. 370, 7J Davinder Singh, 9J Property Owners, Bulldozer, TN Governor 2025'], 'Legal Current Affairs', 'High-Yield Supreme Court & Statutory Developments', [
    leaf('gk-m19-1', 'Criminal Law Overhaul', '1 July 2024', 'BNS (358 secs), BNSS (531 secs), BSA (170 secs) replaced IPC, CrPC & IEA.', 'Critical'),
    leaf('gk-m19-2', '5-Judge Benches (2023–24)', 'Art. 370, Electoral Bonds, Supriyo', 'Art. 370 temporary upheld; Electoral Bonds struck down (Art. 19(1)(a)); Supriyo (no FR to same-sex marriage).', 'Critical'),
    leaf('gk-m19-3', '7J & 9J Constitution Benches (2024)', 'Davinder Singh, Sita Soren, Property Owners, MADA', 'SC/ST sub-classification allowed (7J); no bribery immunity (7J); private property ≠ Art. 39(b) (9J); State mineral tax (9J).', 'Critical'),
    leaf('gk-m19-4', '2024–25 Landmark Rulings', 'Bulldozer, Mohd. Abdul Samad, TN Governor (2025)', 'Pan-India demolition guidelines (Art. 142); Muslim divorced woman CrPC 125/BNSS 144 right; Art. 200 timelines.', 'Critical')
  ]),
  makeMap('gk-mm-20', '20. Important Reports, Indices & Days', 'Global Rankings, Commissions & Annual Observances', 'gk-exp-16', 'gk-pm-13', ['Always verify Edition Year! HDI (UNDP), GII (WIPO), GHI, CPI (TI), Constitution Day (26 Nov), National Space Day (23 Aug)'], 'Reports, Indices & Days', 'High-Frequency Prelims Static + Current Mapping', [
    leaf('gk-m20-1', 'Development & Gender Indices', 'UNDP, WEF, Concern/WHH', 'HDI (UNDP), Global Gender Gap (WEF), Global Hunger Index (Concern Worldwide & Welthungerhilfe).', 'Critical'),
    leaf('gk-m20-2', 'Governance, Press & Innovation', 'TI, RSF, WIPO, WJP', 'Corruption Perceptions Index (TI), World Press Freedom (RSF), Global Innovation Index (WIPO), Rule of Law (WJP).', 'High'),
    leaf('gk-m20-3', 'Domestic Reports (NITI & NCRB)', 'NITI Aayog, NCRB, IJR', 'SDG India Index (NITI Aayog), Crime in India (NCRB), India Justice Report (Tata Trusts — TN consistently top-ranked).', 'Critical'),
    leaf('gk-m20-4', 'Legal & National Days', 'Key Dates', '25 Jan (Voters), 28 Feb (Science), 23 Aug (Space), 9 Nov (Legal Services), 26 Nov (Constitution), 10 Dec (Human Rights).', 'Critical')
  ])
];
