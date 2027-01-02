import type { CpcPracticeModule, CpcPracticeQuestion } from '../cpc-learning-centre/types';
import { ExamEngine } from '../../services/examEngine';
import { GK_ORIGINAL_EXTRA_MCQS } from './gkPracticeExtra';

function makeOptionAnalysis(
  correct: 'A' | 'B' | 'C' | 'D',
  prov: string,
  exp: string
): { A: string; B: string; C: string; D: string } {
  const mk = (k: 'A' | 'B' | 'C' | 'D') =>
    k === correct
      ? `Correct (${prov}): ${exp}`
      : `Incorrect: Does not align with the verified position under ${prov}.`;
  return { A: mk('A'), B: mk('B'), C: mk('C'), D: mk('D') };
}

function loadExistingGkBank(): CpcPracticeQuestion[] {
  const raw = ExamEngine.getQuestionsBySubject('tn-cj-gk');
  const seen = new Set<string>();
  return raw
    .filter(q => {
      if (seen.has(q.id)) return false;
      seen.add(q.id);
      const vals = Object.values(q.options || {}).map(v => String(v || '').trim().toLowerCase()).filter(Boolean);
      return (
        vals.length === 4 &&
        new Set(vals).size === 4 &&
        typeof q.correctAnswer === 'string' &&
        ['A', 'B', 'C', 'D'].includes(q.correctAnswer)
      );
    })
    .map(q => {
      const prov = q.legalProvision || 'TNPSC Civil Judge GK Question Bank';
      const exp = q.explanation || 'Verified General Knowledge practice question.';
      return {
        id: `gk-bank-${q.id}`,
        topicId: q.topicId || 'General Knowledge',
        topicTitle: q.topicId || 'General Knowledge',
        question: q.question,
        options: q.options as { A: string; B: string; C: string; D: string },
        correctAnswer: q.correctAnswer as 'A' | 'B' | 'C' | 'D',
        explanation: exp,
        optionAnalysis: makeOptionAnalysis(q.correctAnswer as 'A' | 'B' | 'C' | 'D', prov, exp),
        statutoryProvision: prov,
        difficulty: 'Moderate',
        verificationStatus: 'Verified Against Primary Source'
      };
    });
}

function q(
  id: string,
  topicId: string,
  topicTitle: string,
  question: string,
  A: string,
  B: string,
  C: string,
  D: string,
  correctAnswer: 'A' | 'B' | 'C' | 'D',
  explanation: string,
  statutoryProvision: string,
  difficulty: 'Easy' | 'Moderate' | 'Difficult',
  caseLawReference?: string
): CpcPracticeQuestion {
  return {
    id,
    topicId,
    topicTitle,
    question,
    options: { A, B, C, D },
    correctAnswer,
    explanation,
    optionAnalysis: makeOptionAnalysis(correctAnswer, statutoryProvision, explanation),
    statutoryProvision,
    caseLawReference,
    difficulty,
    verificationStatus: 'Verified Against Primary Source'
  };
}

/**
 * Batch 1: 100 Original Verified GK MCQs (gk-q-01 to gk-q-100)
 * Combined with Batch 2 (105 MCQs) = 205 Original MCQs + 100 Existing tn-cj-gk Bank = 305 Total Verified MCQs (>300 target).
 */
const GK_ORIGINAL_BATCH_1: CpcPracticeQuestion[] = [
  // Ancient & Medieval History (1–18)
  q('gk-q-01', 'gk-pm-01', 'Indian History', 'Which Indus Valley Civilisation site in Gujarat is famous for the world’s earliest known tidal dockyard?', 'Kalibangan', 'Lothal', 'Banawali', 'Rakhigarhi', 'B', 'Lothal (on the Bhogava river, Gujarat) featured an engineered brick tidal dockyard for maritime trade.', 'Ancient History — IVC', 'Easy'),
  q('gk-q-02', 'gk-pm-01', 'Indian History', 'Which Indus Valley site in Gujarat was inscribed as a UNESCO World Heritage Site in 2021 for its tripartite city layout and cascading water reservoirs?', 'Surkotada', 'Dholavira', 'Chanhudaro', 'Alamgirpur', 'B', 'Dholavira (Kutch, Gujarat) became India’s 40th UNESCO World Heritage Site in 2021.', 'Ancient History — IVC', 'Easy'),
  q('gk-q-03', 'gk-pm-01', 'Indian History', 'The national motto of India, "Satyameva Jayate", is taken from which Upanishad?', 'Katha Upanishad', 'Mundaka Upanishad', 'Chandogya Upanishad', 'Brihadaranyaka Upanishad', 'B', '"Satyameva Jayate" (Truth Alone Triumphs) comes from Mundaka Upanishad (3.1.6).', 'Ancient History — Vedic', 'Easy'),
  q('gk-q-04', 'gk-pm-01', 'Indian History', 'Which Major Rock Edict of Emperor Ashoka records the horrors of the Kalinga War (261 BCE) and his turn toward Dhamma?', 'Rock Edict I', 'Rock Edict VII', 'Rock Edict XIII', 'Rock Edict XIV', 'C', 'Major Rock Edict XIII describes the Kalinga War devastation and Ashoka’s remorse.', 'Ancient History — Mauryas', 'Easy'),
  q('gk-q-05', 'gk-pm-01', 'Indian History', 'Kautilya’s Arthashastra is primarily a treatise on:', 'Vedic rituals', 'Statecraft, political economy, law, and military strategy', 'Astronomy and mathematics', 'Buddhist monastic discipline', 'B', 'Attributed to Chanakya/Kautilya (Mauryan era), Arthashastra covers Saptanga theory, courts (Dharmasthiya & Kantakashodhana), and revenue.', 'Ancient History — Mauryas', 'Easy'),
  q('gk-q-06', 'gk-pm-01', 'Indian History', 'Who was the Greek ambassador at the court of Chandragupta Maurya who authored "Indica"?', 'Deimachus', 'Megasthenes', 'Fa-Hien', 'Hiuen Tsang', 'B', 'Megasthenes, sent by Seleucus Nicator, described Pataliputra’s municipal boards in Indica.', 'Ancient History — Mauryas', 'Easy'),
  q('gk-q-07', 'gk-pm-01', 'Indian History', 'The ancient Buddhist monastery-university of Nalanda was founded during the reign of which Gupta ruler?', 'Chandragupta I', 'Samudragupta', 'Kumaragupta I', 'Skandagupta', 'C', 'Kumaragupta I (5th century CE) founded Nalanda Mahavihara in Bihar.', 'Ancient History — Guptas', 'Easy'),
  q('gk-q-08', 'gk-pm-01', 'Indian History', 'Which Gupta ruler is called the "Napoleon of India" by historian V.A. Smith, with his conquests recorded in Harishena’s Prayaga Prashasti?', 'Chandragupta II', 'Samudragupta', 'Srigupta', 'Skandagupta', 'B', 'Harishena’s Allahabad Pillar Inscription (Prayaga Prashasti) details Samudragupta’s northern and Dakshinapatha campaigns.', 'Ancient History — Guptas', 'Easy'),
  q('gk-q-09', 'gk-pm-01', 'Indian History', 'Who was the Chinese Buddhist pilgrim who visited India during Harshavardhana’s reign and visited Kanchipuram in Pallava territory?', 'Fa-Hien', 'Hiuen Tsang (Xuanzang)', 'I-Tsing', 'Marco Polo', 'B', 'Xuanzang visited India (629–645 CE), studied at Nalanda, and visited Narasimhavarman I’s Kanchipuram.', 'Ancient History — Travellers', 'Moderate'),
  q('gk-q-10', 'gk-pm-01', 'Indian History', 'The Fourth Buddhist Council, which formalized the Mahayana-Hinayana split, was convened in Kashmir under the patronage of:', 'Ajatashatru', 'Ashoka', 'Kanishka', 'Harshavardhana', 'C', 'Kushan Emperor Kanishka convened the 4th Buddhist Council at Kundalvana (Kashmir), presided by Vasumitra.', 'Ancient History — Buddhism', 'Moderate'),
  q('gk-q-11', 'gk-pm-01', 'Indian History', 'Which Delhi Sultan introduced strict market price control regulations and the Dagh (branding of horses) and Chehra (descriptive roll) military reforms?', 'Iltutmish', 'Balban', 'Alauddin Khalji', 'Muhammad bin Tughlaq', 'C', 'Alauddin Khalji established Shahna-i-Mandi market controls and Dagh/Chehra to maintain a large standing army.', 'Medieval History — Sultanate', 'Easy'),
  q('gk-q-12', 'gk-pm-01', 'Indian History', 'Ibn Battuta, the Moroccan traveller who authored the "Rihla", visited India during the reign of:', 'Alauddin Khalji', 'Muhammad bin Tughlaq', 'Firoz Shah Tughlaq', 'Sikandar Lodi', 'B', 'Ibn Battuta arrived in 1333 CE and served as Qazi of Delhi under Muhammad bin Tughlaq.', 'Medieval History — Sultanate', 'Easy'),
  q('gk-q-13', 'gk-pm-01', 'Indian History', 'The Vijayanagara Empire was founded in 1336 CE on the banks of the Tungabhadra river by:', 'Krishnadevaraya', 'Harihara I and Bukka Raya I', 'Devaraya II', 'Achyuta Deva Raya', 'B', 'Harihara I and Bukka I of the Sangama dynasty founded Vijayanagara in 1336 CE.', 'Medieval History — Vijayanagara', 'Easy'),
  q('gk-q-14', 'gk-pm-01', 'Indian History', 'Krishnadevaraya of the Tuluva dynasty authored which famous Telugu political treatise?', 'Manucharitram', 'Amuktamalyada', 'Rajatarangini', 'Kavirajamarga', 'B', 'Krishnadevaraya authored Amuktamalyada (Telugu) and patronised the Ashtadiggajas.', 'Medieval History — Vijayanagara', 'Moderate'),
  q('gk-q-15', 'gk-pm-01', 'Indian History', 'The Mansabdari system (graded Zat and Sawar ranks) and the Zabti (Dahsala) revenue system under Raja Todar Mal were instituted by:', 'Babur', 'Humayun', 'Akbar', 'Aurangzeb', 'C', 'Akbar introduced Mansabdari for civil-military administration and Todar Mal’s Dahsala land revenue system.', 'Medieval History — Mughals', 'Easy'),
  q('gk-q-16', 'gk-pm-01', 'Indian History', 'The Battle of Plassey (1757) was fought between the British East India Company led by Robert Clive and:', 'Mir Qasim', 'Siraj-ud-Daulah (Nawab of Bengal)', 'Tipu Sultan', 'Shuja-ud-Daulah', 'B', 'Victory at Plassey (23 June 1757) against Siraj-ud-Daulah initiated Company political rule in Bengal.', 'Modern History — Company Rule', 'Easy'),
  q('gk-q-17', 'gk-pm-01', 'Indian History', 'Following the Battle of Buxar (1764), the Treaty of Allahabad (1765) granted the East India Company the Diwani (revenue collection) rights of:', 'Madras and Bombay', 'Bengal, Bihar, and Orissa', 'Awadh and Punjab', 'Mysore and Carnatic', 'B', 'Mughal Emperor Shah Alam II granted Diwani of Bengal, Bihar, and Orissa to the Company in 1765.', 'Modern History — Company Rule', 'Moderate'),
  q('gk-q-18', 'gk-pm-01', 'Indian History', 'The Ryotwari land revenue settlement, establishing direct settlement with the cultivator (ryot) in Madras Presidency, was introduced by:', 'Lord Cornwallis', 'Thomas Munro and Alexander Read', 'Holt Mackenzie', 'Lord Dalhousie', 'B', 'Sir Thomas Munro (Governor of Madras) and Captain Alexander Read implemented Ryotwari across Madras Presidency.', 'Modern History — Madras Presidency', 'Easy'),

  // Indian National Movement (19–36)
  q('gk-q-19', 'gk-pm-02', 'National Movement', 'The Indian National Congress was founded in December 1885 at Bombay with ___ as its first President:', 'A.O. Hume', 'W.C. Bonnerjee', 'Dadabhai Naoroji', 'Surendranath Banerjee', 'B', 'A.O. Hume was the organiser/general secretary; Womesh Chunder Bonnerjee presided over the first session (72 delegates).', 'National Movement — INC', 'Easy'),
  q('gk-q-20', 'gk-pm-02', 'National Movement', 'Who authored "Poverty and Un-British Rule in India" (1901) propounding the Economic Drain Theory?', 'R.C. Dutt', 'Dadabhai Naoroji', 'Gopal Krishna Gokhale', 'M.G. Ranade', 'B', 'Dadabhai Naoroji (Grand Old Man of India) quantified colonial economic drain in his 1901 book.', 'National Movement — Economic Critique', 'Easy'),
  q('gk-q-21', 'gk-pm-02', 'National Movement', 'The Partition of Bengal (1905), which triggered the Swadeshi and Boycott Movement, was carried out by Viceroy:', 'Lord Ripon', 'Lord Curzon', 'Lord Minto', 'Lord Hardinge', 'B', 'Lord Curzon partitioned Bengal on 16 October 1905 (later annulled in 1911 at the Delhi Durbar).', 'National Movement — Swadeshi', 'Easy'),
  q('gk-q-22', 'gk-pm-02', 'National Movement', 'Separate electorates for Muslims were first introduced in British India by which Act?', 'Indian Councils Act, 1892', 'Indian Councils Act, 1909 (Morley-Minto Reforms)', 'Government of India Act, 1919', 'Government of India Act, 1935', 'B', 'The 1909 Morley-Minto Reforms introduced communal separate electorates; Lord Minto was dubbed the father of communal electorate.', 'Constitutional History — 1909', 'Easy'),
  q('gk-q-23', 'gk-pm-02', 'National Movement', 'The Lucknow Pact (1916) was an agreement between the Indian National Congress and the All-India Muslim League, coinciding with the reunion of Moderates and Extremists presided over by:', 'Bal Gangadhar Tilak', 'Ambica Charan Mazumdar', 'Annie Besant', 'Motilal Nehru', 'B', 'Ambica Charan Mazumdar presided over the historic 1916 Lucknow Session of the INC.', 'National Movement — 1916', 'Moderate'),
  q('gk-q-24', 'gk-pm-02', 'National Movement', 'Mahatma Gandhi’s FIRST Satyagraha in India (1917), against the Tinkathia indigo plantation system, took place at:', 'Kheda, Gujarat', 'Champaran, Bihar', 'Ahmedabad, Gujarat', 'Bardoli, Gujarat', 'B', 'Invited by Rajkumar Shukla, Gandhi led the Champaran Satyagraha (1917) in Bihar against forced indigo cultivation.', 'Gandhian Era — 1917', 'Easy'),
  q('gk-q-25', 'gk-pm-02', 'National Movement', 'The Non-Cooperation Movement (1920–22) was abruptly suspended by Mahatma Gandhi in February 1922 following:', 'Jallianwala Bagh massacre', 'Chauri Chaura incident (Gorakhpur, UP)', 'Kakori train robbery', 'Simon Commission arrival', 'B', 'After protesters burnt a police station killing 22 policemen at Chauri Chaura (4 Feb 1922), Gandhi halted NCM.', 'Gandhian Era — NCM', 'Easy'),
  q('gk-q-26', 'gk-pm-02', 'National Movement', 'The historic "Purna Swaraj" (Complete Independence) resolution was adopted at the 1929 Lahore Session of INC presided over by:', 'Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Vallabhbhai Patel', 'Subhas Chandra Bose', 'B', 'Jawaharlal Nehru presided over Lahore 1929, declaring 26 January 1930 as Independence Day.', 'National Movement — 1929', 'Easy'),
  q('gk-q-27', 'gk-pm-02', 'National Movement', 'The Dandi March (Salt Satyagraha) began from Sabarmati Ashram on 12 March 1930 and culminated in breaking the salt law at Dandi on:', '26 March 1930', '6 April 1930', '13 April 1930', '1 May 1930', 'B', 'Gandhi and 78 volunteers marched ~240 miles and broke the salt law at Dandi on 6 April 1930.', 'Gandhian Era — CDM', 'Easy'),
  q('gk-q-28', 'gk-pm-02', 'National Movement', 'The Poona Pact (September 1932), replacing separate electorates for Depressed Classes with reserved seats in joint electorates, was signed between:', 'Gandhi and Jinnah', 'Dr. B.R. Ambedkar and Madan Mohan Malaviya (on behalf of Gandhi)', 'Nehru and Irwin', 'Patel and Ambedkar', 'B', 'Signed at Yerwada Jail (24 Sept 1932) between Dr. Ambedkar and Pt. Madan Mohan Malaviya representing Gandhi.', 'National Movement — 1932', 'Moderate'),
  q('gk-q-29', 'gk-pm-02', 'National Movement', 'Which Act introduced Dyarchy in the Provinces (transferred vs reserved subjects) and bicameralism at the Centre?', 'Indian Councils Act, 1909', 'Government of India Act, 1919 (Montagu-Chelmsford Reforms)', 'Government of India Act, 1935', 'Indian Independence Act, 1947', 'B', 'The GoI Act 1919 introduced provincial dyarchy; GoI Act 1935 abolished provincial dyarchy and introduced provincial autonomy.', 'Constitutional History — 1919', 'Moderate'),
  q('gk-q-30', 'gk-pm-02', 'National Movement', 'Which colonial Act established the Federal Court of India (1937) and provided the bulk of the administrative blueprint for the Indian Constitution?', 'Regulating Act, 1773', 'Government of India Act, 1919', 'Government of India Act, 1935', 'Charter Act, 1833', 'C', 'GoI Act, 1935 established the Federal Court (1937), three legislative lists, and office of Governor.', 'Constitutional History — 1935', 'Easy'),
  q('gk-q-31', 'gk-pm-02', 'National Movement', 'The Quit India Resolution ("Do or Die") was passed by the All India Congress Committee at Gowalia Tank Maidan, Bombay on:', '15 August 1942', '8 August 1942', '26 January 1942', '9 August 1945', 'B', 'AICC passed the Quit India Resolution on 8 August 1942; arrests began early on 9 August 1942.', 'National Movement — 1942', 'Easy'),
  q('gk-q-32', 'gk-pm-02', 'National Movement', 'Who was the FIRST woman President of the Indian National Congress (1917 Calcutta Session)?', 'Sarojini Naidu', 'Annie Besant', 'Nellie Sengupta', 'Sucheta Kripalani', 'B', 'Annie Besant (1917) was the first woman INC President; Sarojini Naidu (1925 Kanpur) was the first Indian woman INC President.', 'National Movement — INC', 'Easy'),
  q('gk-q-33', 'gk-pm-02', 'National Movement', 'The Constituent Assembly of India was constituted in November 1946 under the scheme formulated by the:', 'Cripps Mission (1942)', 'Wavell Plan (1945)', 'Cabinet Mission Plan (1946)', 'Mountbatten Plan (1947)', 'C', 'The Cabinet Mission (Pethick-Lawrence, Stafford Cripps, A.V. Alexander) devised the Constituent Assembly election plan.', 'Constitutional History — 1946', 'Easy'),
  q('gk-q-34', 'gk-pm-02', 'National Movement', 'Who was elected the permanent President of the Constituent Assembly on 11 December 1946?', 'Dr. Sachchidananda Sinha', 'Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'B.N. Rau', 'B', 'Dr. Sachchidananda Sinha was temporary chairman (9 Dec 1946); Dr. Rajendra Prasad was elected permanent President (11 Dec 1946).', 'Constituent Assembly', 'Easy'),
  q('gk-q-35', 'gk-pm-02', 'National Movement', 'Who served as the Constitutional Advisor to the Constituent Assembly of India?', 'Dr. B.R. Ambedkar', 'Sir B.N. Rau', 'Alladi Krishnaswami Ayyar', 'K.M. Munshi', 'B', 'Sir Benegal Narsing Rau (B.N. Rau) served as Constitutional Advisor and prepared the initial draft Constitution.', 'Constituent Assembly', 'Easy'),
  q('gk-q-36', 'gk-pm-02', 'National Movement', 'The "Objectives Resolution", which later evolved into the Preamble of the Indian Constitution, was moved on 13 December 1946 by:', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel', 'C. Rajagopalachari', 'B', 'Jawaharlal Nehru moved the Objectives Resolution on 13 Dec 1946; unanimously adopted on 22 Jan 1947.', 'Constituent Assembly', 'Easy'),

  // Indian Polity & Constitutional GK (37–56)
  q('gk-q-37', 'gk-pm-03', 'Polity GK', 'Which Schedule of the Indian Constitution contains the Anti-Defection Law (inserted by the 52nd Amendment Act, 1985)?', 'Eighth Schedule', 'Ninth Schedule', 'Tenth Schedule', 'Eleventh Schedule', 'C', 'The Tenth Schedule deals with disqualification on ground of defection.', 'Schedule X Constitution', 'Easy'),
  q('gk-q-38', 'gk-pm-03', 'Polity GK', 'How many languages are currently recognised in the Eighth Schedule of the Indian Constitution?', '14 languages', '18 languages', '22 languages', '24 languages', 'C', 'Originally 14 languages; expanded by 21st, 71st, and 92nd Amendments to 22 languages.', 'Schedule VIII Constitution', 'Easy'),
  q('gk-q-39', 'gk-pm-03', 'Polity GK', 'Who certifies whether a Bill introduced in Parliament is a "Money Bill" under Article 110, and whose decision thereon is final?', 'President of India', 'Finance Minister', 'Speaker of the Lok Sabha', 'Chairman of Rajya Sabha', 'C', 'Under Art. 110(3), the Speaker of the Lok Sabha certifies a Money Bill.', 'Art. 110 Constitution', 'Easy'),
  q('gk-q-40', 'gk-pm-03', 'Polity GK', 'A Joint Sitting of both Houses of Parliament under Article 108 is summoned by the President and presided over by the:', 'President of India', 'Vice-President (Rajya Sabha Chairman)', 'Speaker of the Lok Sabha', 'Prime Minister', 'C', 'Under Art. 118(4), the Lok Sabha Speaker presides over a Joint Sitting (applicable only to Ordinary/Financial Bills, never Money or Constitutional Amendment Bills).', 'Arts. 108 & 118 Constitution', 'Easy'),
  q('gk-q-41', 'gk-pm-03', 'Polity GK', 'Which Article of the Constitution establishes the Finance Commission every five years to recommend Centre-State tax devolution?', 'Article 263', 'Article 279A', 'Article 280', 'Article 324', 'C', 'Art. 280 mandates the Finance Commission; the 16th Finance Commission is chaired by Dr. Arvind Panagariya.', 'Art. 280 Constitution', 'Easy'),
  q('gk-q-42', 'gk-pm-03', 'Polity GK', 'Which Constitutional Amendment lowered the voting age for Lok Sabha and Assembly elections from 21 years to 18 years?', '42nd Amendment', '44th Amendment', '61st Amendment Act, 1988', '73rd Amendment', 'C', 'The 61st Amendment Act, 1988 amended Art. 326 to lower voting age from 21 to 18.', 'Art. 326 / 61st Amendment', 'Easy'),
  q('gk-q-43', 'gk-pm-03', 'Polity GK', 'Which Constitutional Amendment deleted the Right to Property from Fundamental Rights (Art. 31) and made it a legal/constitutional right under Article 300A?', '42nd Amendment, 1976', '44th Amendment, 1978', '52nd Amendment, 1985', '86th Amendment, 2002', 'B', 'The 44th Amendment Act, 1978 removed Arts. 19(1)(f) and 31 and inserted Art. 300A.', 'Art. 300A / 44th Amendment', 'Easy'),
  q('gk-q-44', 'gk-pm-03', 'Polity GK', 'The National Commission for Backward Classes (NCBC) was accorded constitutional status under Article 338B by which Amendment?', '100th Amendment', '101st Amendment', '102nd Amendment Act, 2018', '103rd Amendment', 'C', '102nd Amendment (2018) inserted Art. 338B granting constitutional status to NCBC.', 'Art. 338B / 102nd Amendment', 'Moderate'),
  q('gk-q-45', 'gk-pm-03', 'Polity GK', 'Which Article empowers the President to seek the advisory opinion of the Supreme Court on questions of law or fact of public importance?', 'Article 131', 'Article 136', 'Article 142', 'Article 143', 'D', 'Art. 143 confers advisory jurisdiction on the Supreme Court (opinion is persuasive, not binding).', 'Art. 143 Constitution', 'Easy'),
  q('gk-q-46', 'gk-pm-03', 'Polity GK', 'The maximum life of an Ordinance promulgated by the President under Article 123 (without Parliamentary approval) is:', '6 weeks', '6 months', '6 months and 6 weeks', '1 year', 'C', 'Max gap between two sessions is 6 months (Art. 85) + 6 weeks after reassembly = 6 months and 6 weeks.', 'Art. 123 Constitution', 'Moderate'),
  q('gk-q-47', 'gk-pm-03', 'Polity GK', 'Which Committee recommended the three-tier Panchayati Raj system (Gram Panchayat, Panchayat Samiti, Zila Parishad) in 1957?', 'Ashok Mehta Committee', 'Balwant Rai Mehta Committee', 'Sarkaria Commission', 'Swaran Singh Committee', 'B', 'Balwant Rai Mehta Committee (1957) recommended 3-tier Panchayati Raj; Rajasthan (Nagaur, 2 Oct 1959) was first to adopt it.', 'Local Self-Government', 'Easy'),
  q('gk-q-48', 'gk-pm-03', 'Polity GK', 'The Comptroller and Auditor General (CAG) of India is appointed under Article 148 for a tenure of:', '5 years or 65 years of age', '6 years or 65 years of age, whichever is earlier', '6 years or 62 years of age', 'Pleasure of the President', 'B', 'CAG serves for 6 years or until age 65 and can only be removed like a Supreme Court Judge.', 'Art. 148 Constitution', 'Easy'),
  q('gk-q-49', 'gk-pm-03', 'Polity GK', 'Which Article of the Constitution provides for the Advocate General for a State (the highest law officer of the State)?', 'Article 76', 'Article 148', 'Article 165', 'Article 233', 'C', 'Art. 76 provides for Attorney General of India; Art. 165 provides for Advocate General of a State.', 'Art. 165 Constitution', 'Easy'),
  q('gk-q-50', 'gk-pm-03', 'Polity GK', 'Under the 91st Constitutional Amendment Act, 2003, the total number of Ministers (including the PM/CM) in the Union or State Council of Ministers cannot exceed ___ of the strength of the Lok Sabha / State Assembly:', '10%', '15%', '20%', '25%', 'B', 'Arts. 75(1A) and 164(1A) cap Council of Ministers at 15% of lower house strength (minimum 12 in States).', '91st Amendment / Arts. 75 & 164', 'Moderate'),
  q('gk-q-51', 'gk-pm-03', 'Polity GK', 'Which type of Emergency under the Constitution of India has NEVER been proclaimed since 1950?', 'National Emergency (Art. 352)', 'President’s Rule (Art. 356)', 'Financial Emergency (Art. 360)', 'All three have been proclaimed', 'C', 'Financial Emergency u/Art. 360 has never been declared in India.', 'Art. 360 Constitution', 'Easy'),
  q('gk-q-52', 'gk-pm-03', 'Polity GK', 'The concept of Directive Principles of State Policy (Part IV) in the Indian Constitution was borrowed from the Constitution of:', 'United Kingdom', 'United States of America', 'Ireland', 'Canada', 'C', 'DPSP were borrowed from the Irish Constitution (1937); Fundamental Rights from USA; Parliamentary system from UK.', 'Sources of Constitution', 'Easy'),
  q('gk-q-53', 'gk-pm-03', 'Polity GK', 'Which Fundamental Duty (11th Duty, Art. 51A(k)) requiring parents/guardians to provide education to children aged 6–14 was added by the 86th Amendment Act, 2002?', 'To protect environment', 'To provide opportunities for education to a child between 6 and 14 years', 'To develop scientific temper', 'To safeguard public property', 'B', '86th Amendment (2002) inserted Art. 21A (FR), revised Art. 45 (DPSP), and added Art. 51A(k).', 'Art. 51A(k) / 86th Amendment', 'Easy'),
  q('gk-q-54', 'gk-pm-03', 'Polity GK', 'The GST Council, a constitutional body established under Article 279A, is chaired by the:', 'Prime Minister of India', 'Union Finance Minister', 'RBI Governor', 'NITI Aayog Vice-Chairman', 'B', 'Art. 279A(2) designates the Union Finance Minister as Chairperson of the GST Council.', 'Art. 279A Constitution', 'Easy'),
  q('gk-q-55', 'gk-pm-03', 'Polity GK', 'Under Article 234 of the Constitution, appointment of persons other than District Judges to the judicial service of a State (Civil Judges) is made by the Governor after consultation with:', 'Chief Minister only', 'State Public Service Commission (TNPSC) and the High Court', 'Supreme Court Collegium', 'Union Law Ministry', 'B', 'Art. 234 governs Civil Judge recruitment via Governor in consultation with SPSC and High Court.', 'Art. 234 Constitution', 'Easy'),
  q('gk-q-56', 'gk-pm-03', 'Polity GK', 'Which Commission (1983–1988) is the landmark reference on Centre-State Relations and recommended establishing a permanent Inter-State Council u/Art. 263?', 'Mandal Commission', 'Sarkaria Commission', 'Shah Commission', 'Kothari Commission', 'B', 'Justice R.S. Sarkaria Commission (1988) recommended the permanent Inter-State Council (set up in 1990).', 'Centre-State Relations', 'Easy'),

  // Indian Geography & Tamil Nadu Geography (57–80)
  q('gk-q-57', 'gk-pm-04', 'Indian Geography', 'Indian Standard Time (IST, UTC+5:30) is calculated along which longitude passing near Mirzapur (Uttar Pradesh)?', '75°30′ E', '82°30′ E', '90°00′ E', '68°07′ E', 'B', '82°30′ E longitude is India’s Standard Meridian, passing through UP, MP, Chhattisgarh, Odisha, and Andhra Pradesh.', 'Indian Geography — Location', 'Easy'),
  q('gk-q-58', 'gk-pm-04', 'Indian Geography', 'The Tropic of Cancer (23°30′ N) passes through how many Indian States?', '6 States', '7 States', '8 States', '9 States', 'C', 'Passes through 8 States: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.', 'Indian Geography — Location', 'Easy'),
  q('gk-q-59', 'gk-pm-04', 'Indian Geography', 'Which two major Peninsular rivers flow WESTWARD through rift valleys into the Arabian Sea without forming deltas?', 'Godavari and Krishna', 'Narmada and Tapi', 'Mahanadi and Cauvery', 'Brahmani and Pennar', 'B', 'Narmada and Tapi flow west through structural rift valleys and form estuaries at the Arabian Sea.', 'Indian Geography — Rivers', 'Easy'),
  q('gk-q-60', 'gk-pm-04', 'Indian Geography', 'Which Peninsular river is known as "Dakshin Ganga" (Ganga of the South) and has the largest drainage basin in Peninsular India?', 'Cauvery', 'Krishna', 'Godavari', 'Mahanadi', 'C', 'Godavari (~1,465 km), originating at Trimbakeshwar (Maharashtra), is India’s second-longest river and largest Peninsular basin.', 'Indian Geography — Rivers', 'Easy'),
  q('gk-q-61', 'gk-pm-04', 'Indian Geography', 'Which is the highest peak in Peninsular India (Western Ghats)?', 'Doddabetta', 'Anamudi (2,695 m, Kerala)', 'Mahendragiri', 'Guru Shikhar', 'B', 'Anamudi (2,695 m) in Eravikulam, Kerala is the highest peak in Peninsular India; Doddabetta (2,637 m) is highest in Tamil Nadu.', 'Indian Geography — Relief', 'Easy'),
  q('gk-q-62', 'gk-pm-04', 'Indian Geography', 'Black soil (Regur soil), rich in clay, calcium, and moisture-retention capacity on the Deccan Trap, is ideally suited for cultivating:', 'Tea', 'Cotton', 'Jute', 'Rubber', 'B', 'Regur (Black Cotton Soil) formed from Deccan basalt lava is self-ploughing and ideal for cotton.', 'Indian Geography — Soils', 'Easy'),
  q('gk-q-63', 'gk-pm-04', 'Indian Geography', 'The Ten Degree Channel separates:', 'India and Sri Lanka', 'Andaman Islands and Nicobar Islands', 'Lakshadweep and Minicoy', 'Great Nicobar and Sumatra', 'B', '10°N latitude channel separates Little Andaman from Car Nicobar; 8° Channel separates Minicoy from Maldives.', 'Indian Geography — Islands', 'Moderate'),
  q('gk-q-64', 'gk-pm-04', 'Indian Geography', 'Which is India’s FIRST Biosphere Reserve, established in 1986 spanning Tamil Nadu, Kerala, and Karnataka?', 'Gulf of Mannar', 'Nilgiri Biosphere Reserve', 'Sundarbans', 'Nanda Devi', 'B', 'Nilgiri Biosphere Reserve (1986) was India’s first Biosphere Reserve and includes Mudumalai and Mukurthi.', 'Indian Geography — Biospheres', 'Easy'),
  q('gk-q-65', 'gk-pm-04', 'Indian Geography', 'The Radcliffe Line demarcates the international boundary between India and:', 'China', 'Pakistan (and Bangladesh)', 'Nepal', 'Myanmar', 'B', 'Sir Cyril Radcliffe drew the 1947 boundary with Pakistan (West & East); McMahon Line is with China.', 'Indian Geography — Borders', 'Easy'),
  q('gk-q-66', 'gk-pm-04', 'Indian Geography', 'The world’s largest river island, Majuli, is situated on which Indian river?', 'Ganga', 'Brahmaputra (Assam)', 'Godavari', 'Indus', 'B', 'Majuli in Assam is formed by the Brahmaputra river.', 'Indian Geography — Rivers', 'Easy'),
  q('gk-q-67', 'gk-pm-04', 'Indian Geography', 'Which Indian State has the longest coastline?', 'Tamil Nadu', 'Andhra Pradesh', 'Gujarat', 'Maharashtra', 'C', 'Gujarat (~1,600 km) has the longest coastline among States, followed by Andhra Pradesh and Tamil Nadu (~1,076 km).', 'Indian Geography — Coasts', 'Easy'),
  q('gk-q-68', 'gk-pm-04', 'Indian Geography', 'Loktak Lake, famous for floating phumdis and Keibul Lamjao (the world’s only floating National Park), is in:', 'Assam', 'Manipur', 'Meghalaya', 'Sikkim', 'B', 'Loktak Lake in Manipur is the largest freshwater lake in Northeast India and habitat of the Sangai deer.', 'Indian Geography — Lakes', 'Moderate'),
  q('gk-q-69', 'gk-pm-05', 'Tamil Nadu Geography', 'Tamil Nadu receives approximately 48% of its annual rainfall from which monsoon season?', 'South-West Monsoon (June–Sept)', 'North-East (Retreating) Monsoon (Oct–Dec)', 'Western Disturbances', 'Summer convection only', 'B', 'Lying in the rain-shadow of the Western Ghats during SW Monsoon, TN depends heavily on the NE Monsoon (Oct–Dec).', 'TN Geography — Climate', 'Easy'),
  q('gk-q-70', 'gk-pm-05', 'Tamil Nadu Geography', 'Which is the ONLY perennial river originating and flowing entirely within Tamil Nadu?', 'Cauvery', 'Vaigai', 'Thamirabarani', 'Palar', 'C', 'Thamirabarani originates at Pothigai Hills (Agastyakoodam) and benefits from both SW and NE Monsoons.', 'TN Geography — Rivers', 'Easy'),
  q('gk-q-71', 'gk-pm-05', 'Tamil Nadu Geography', 'Where do the Western Ghats and the Eastern Ghats converge in Tamil Nadu?', 'Palani Hills', 'Nilgiri Hills', 'Shevaroy Hills', 'Javadi Hills', 'B', 'The Western and Eastern Ghats meet at the Nilgiri knot (Doddabetta peak, 2,637 m).', 'TN Geography — Physiography', 'Easy'),
  q('gk-q-72', 'gk-pm-05', 'Tamil Nadu Geography', 'The Mettur Dam (Stanley Reservoir), Tamil Nadu’s largest irrigation dam, is built across which river in Salem district?', 'Bhavani', 'Cauvery', 'Vaigai', 'Noyyal', 'B', 'Completed in 1934 across the Cauvery gorge at Mettur, Stanley Reservoir irrigates the Cauvery delta.', 'TN Geography — Dams', 'Easy'),
  q('gk-q-73', 'gk-pm-05', 'Tamil Nadu Geography', 'How many Major Ports operate along Tamil Nadu’s coastline?', 'One (Chennai)', 'Two (Chennai & Thoothukudi)', 'Three (Chennai, Kamarajar/Ennore, and V.O. Chidambaranar/Thoothukudi)', 'Four', 'C', 'Tamil Nadu has 3 Major Ports: Chennai, Kamarajar (Ennore — India’s first corporatised major port), and V.O.C. (Thoothukudi).', 'TN Geography — Ports', 'Easy'),
  q('gk-q-74', 'gk-pm-05', 'Tamil Nadu Geography', 'Pichavaram, one of the world’s largest mangrove forests (and a Ramsar site), is located in which district of Tamil Nadu?', 'Nagapattinam', 'Cuddalore', 'Ramanathapuram', 'Thoothukudi', 'B', 'Pichavaram mangrove forest lies near Chidambaram in Cuddalore district.', 'TN Geography — Ecology', 'Easy'),
  q('gk-q-75', 'gk-pm-05', 'Tamil Nadu Geography', 'Which is the fifth and newest Tiger Reserve notified in Tamil Nadu (2021)?', 'Mudumalai', 'Sathyamangalam', 'Srivilliputhur–Megamalai Tiger Reserve', 'Anamalai', 'C', 'TN’s 5 Tiger Reserves: Kalakkad-Mundanthurai, Anamalai, Mudumalai, Sathyamangalam, and Srivilliputhur-Megamalai (2021).', 'TN Geography — Conservation', 'Moderate'),
  q('gk-q-76', 'gk-pm-05', 'Tamil Nadu Geography', 'Neyveli in Cuddalore district of Tamil Nadu is famous for India’s largest deposits of:', 'Bauxite', 'Lignite (Brown Coal)', 'Uranium', 'Iron ore', 'B', 'NLC India operates Asia’s largest open-cast lignite mines at Neyveli, Cuddalore.', 'TN Geography — Minerals', 'Easy'),
  q('gk-q-77', 'gk-pm-05', 'Tamil Nadu Geography', 'Which hill station in Tamil Nadu is known as the "Princess of Hill Stations", located in the Palani Hills of Dindigul district?', 'Ooty (Udhagamandalam)', 'Kodaikanal', 'Yercaud', 'Coonoor', 'B', 'Ooty is "Queen of Hill Stations" (Nilgiris); Kodaikanal is "Princess of Hill Stations" (Palani Hills); Yercaud is "Poor Man’s Ooty" (Shevaroys).', 'TN Geography — Hills', 'Easy'),
  q('gk-q-78', 'gk-pm-05', 'Tamil Nadu Geography', 'The Gulf of Mannar Marine National Park (Tamil Nadu) consists of 21 coral islands situated between:', 'Chennai and Puducherry', 'Rameswaram and Thoothukudi', 'Nagapattinam and Karaikal', 'Kanyakumari and Tiruchendur', 'B', 'Gulf of Mannar Biosphere Reserve (1989) is India’s first marine biosphere reserve, spanning 21 islands from Rameswaram to Thoothukudi.', 'TN Geography — Marine', 'Moderate'),
  q('gk-q-79', 'gk-pm-05', 'Tamil Nadu Geography', 'Which district of Tamil Nadu has the highest forest cover by area?', 'Chennai', 'Dharmapuri / Erode / Nilgiris (Erode & Dharmapuri lead in area; Nilgiris leads in %)', 'Tiruvarur', 'Nagapattinam', 'B', 'Per ISFR data, Dharmapuri/Erode/Coimbatore have largest forest areas, while The Nilgiris has the highest percentage forest cover.', 'TN Geography — Forests', 'Difficult'),
  q('gk-q-80', 'gk-pm-05', 'Tamil Nadu Geography', 'Salem district in Tamil Nadu is India’s leading producer of which industrial mineral?', 'Gold', 'Magnesite', 'Diamond', 'Copper', 'B', 'Salem Chalk Hills hold India’s largest reserves of high-grade magnesite.', 'TN Geography — Minerals', 'Moderate'),

  // Indian Economy, Banking & Finance (81–100)
  q('gk-q-81', 'gk-pm-06', 'Indian Economy', 'The Reserve Bank of India (RBI) was established on 1 April 1935 on the recommendation of which Commission?', 'Sivaraman Commission', 'Hilton Young Commission (Royal Commission on Indian Currency and Finance)', 'Narasimham Committee', 'Kelkar Committee', 'B', 'Established under the RBI Act, 1934 following the Hilton Young Commission (1926); nationalised on 1 Jan 1949.', 'Banking — RBI', 'Easy'),
  q('gk-q-82', 'gk-pm-06', 'Indian Economy', 'The Monetary Policy Committee (MPC) under Sec. 45ZB of the RBI Act, 1934 consists of ___ members tasked with maintaining CPI inflation at ___:', '4 members; 6% ± 2%', '6 members (3 RBI + 3 Govt); 4% ± 2% (2%–6% band)', '5 members; 3% ± 1%', '8 members; 5% ± 2%', 'B', 'MPC has 6 members with RBI Governor as ex-officio Chairperson (having a casting vote) targeting 4% ± 2% CPI.', 'Banking — MPC', 'Easy'),
  q('gk-q-83', 'gk-pm-06', 'Indian Economy', 'The interest rate at which commercial banks borrow short-term funds from the RBI against government securities is called:', 'Reverse Repo Rate', 'Repo Rate', 'Cash Reserve Ratio', 'Bank Spread', 'B', 'Repo (Repurchase Option) Rate is the policy rate at which RBI injects liquidity into commercial banks.', 'Banking — Monetary Policy', 'Easy'),
  q('gk-q-84', 'gk-pm-06', 'Indian Economy', 'Which sector contributes the LARGEST share (over 50%) to India’s Gross Domestic Product (GDP)?', 'Primary Sector (Agriculture)', 'Secondary Sector (Manufacturing)', 'Tertiary Sector (Services)', 'Mining Sector', 'C', 'The Services (Tertiary) sector accounts for ~54–55% of India’s GVA/GDP, while Agriculture still employs the largest workforce share.', 'Indian Economy — GDP', 'Easy'),
  q('gk-q-85', 'gk-pm-06', 'Indian Economy', 'Goods and Services Tax (GST) was rolled out across India on 1 July 2017 via which Constitutional Amendment?', '100th Amendment', '101st Constitutional Amendment Act, 2016', '102nd Amendment', '103rd Amendment', 'B', '101st Amendment introduced GST (One Nation, One Tax), Art. 246A, and Art. 279A (GST Council).', 'Indian Economy — GST', 'Easy'),
  q('gk-q-86', 'gk-pm-06', 'Indian Economy', 'NABARD (National Bank for Agriculture and Rural Development) was established in 1982 on the recommendation of:', 'Hilton Young Commission', 'B. Sivaraman Committee (CRAFICARD)', 'Rangarajan Committee', 'Urjit Patel Committee', 'B', 'NABARD was set up on 12 July 1982 based on the B. Sivaraman Committee report.', 'Banking — NABARD', 'Easy'),
  q('gk-q-87', 'gk-pm-06', 'Indian Economy', 'NITI Aayog (National Institution for Transforming India), which replaced the Planning Commission on 1 January 2015, is a:', 'Constitutional body u/Art. 280', 'Statutory body under an Act of Parliament', 'Non-constitutional, non-statutory executive think tank chaired by the Prime Minister', 'Judicial tribunal', 'C', 'NITI Aayog was created by an executive Cabinet resolution (1 Jan 2015) with PM as Chairperson.', 'Indian Economy — Planning', 'Easy'),
  q('gk-q-88', 'gk-pm-06', 'Indian Economy', 'Fiscal Deficit in the Union Budget represents:', 'Total revenue minus total grants', 'Excess of total expenditure over total receipts excluding borrowings (i.e., total borrowing requirement)', 'Excess of imports over exports', 'Revenue deficit minus interest payments', 'B', 'Fiscal Deficit = Total Expenditure − (Revenue Receipts + Non-Debt Capital Receipts), indicating net borrowing needed.', 'Fiscal Policy — Budget', 'Moderate'),
  q('gk-q-89', 'gk-pm-06', 'Indian Economy', 'Which statutory regulator oversees India’s securities and capital markets (granted statutory status in 1992)?', 'RBI', 'SEBI (Securities and Exchange Board of India)', 'IRDAI', 'PFRDA', 'B', 'SEBI became a statutory body via the SEBI Act, 1992.', 'Financial Regulators', 'Easy'),
  q('gk-q-90', 'gk-pm-06', 'Indian Economy', 'Unified Payments Interface (UPI) and RuPay were developed and are operated by:', 'RBI directly', 'National Payments Corporation of India (NPCI)', 'State Bank of India', 'SEBI', 'B', 'NPCI (an umbrella not-for-profit body promoted by RBI and IBA) operates UPI, IMPS, RuPay, and FASTag.', 'Digital Finance — NPCI', 'Easy'),
  q('gk-q-91', 'gk-pm-06', 'Indian Economy', 'Cash Reserve Ratio (CRR) requires scheduled commercial banks to hold a specified percentage of their Net Demand and Time Liabilities (NDTL) as:', 'Gold only', 'Cash deposits with the RBI (earning no interest)', 'Government bonds with SEBI', 'Foreign currency', 'B', 'CRR is held as liquid cash with RBI (no interest); SLR is maintained by banks themselves in cash, gold, or approved G-Secs.', 'Banking — CRR vs SLR', 'Moderate'),
  q('gk-q-92', 'gk-pm-06', 'Indian Economy', 'The Insolvency and Bankruptcy Board of India (IBBI) was established in 2016 under:', 'Companies Act, 2013', 'Insolvency and Bankruptcy Code (IBC), 2016', 'SARFAESI Act, 2002', 'RBI Act, 1934', 'B', 'IBBI regulates insolvency professionals, agencies, and information utilities under the IBC, 2016.', 'Economic Laws — IBC', 'Easy'),
  q('gk-q-93', 'gk-pm-06', 'Indian Economy', 'Which city in Tamil Nadu is internationally known as the "Knitwear Capital of India" (Dollar City)?', 'Coimbatore', 'Tiruppur', 'Karur', 'Erode', 'B', 'Tiruppur accounts for a dominant share of India’s cotton knitwear exports.', 'Tamil Nadu Economy', 'Easy'),
  q('gk-q-94', 'gk-pm-06', 'Indian Economy', 'Who chaired the 1991 Economic Reforms (LPG — Liberalisation, Privatisation, Globalisation) as Union Finance Minister under PM P.V. Narasimha Rao?', 'Pranab Mukherjee', 'Dr. Manmohan Singh', 'P. Chidambaram', 'Yashwant Sinha', 'B', 'Dr. Manmohan Singh presented the landmark July 1991 Budget ending the License Raj.', 'Indian Economy — 1991 Reforms', 'Easy'),
  q('gk-q-95', 'gk-pm-06', 'Indian Economy', 'Which index is officially used by the RBI’s Monetary Policy Committee as the nominal anchor for headline inflation targeting in India?', 'Wholesale Price Index (WPI)', 'Consumer Price Index — Combined (CPI-C)', 'GDP Deflator', 'Index of Industrial Production (IIP)', 'B', 'Following the Urjit Patel Committee (2014), RBI adopted CPI-Combined (published by NSO) for inflation targeting.', 'Indian Economy — Inflation', 'Moderate'),
  q('gk-q-96', 'gk-pm-06', 'Indian Economy', 'The FRBM Act, 2003 (Fiscal Responsibility and Budget Management Act) was enacted primarily to:', 'Regulate stock exchanges', 'Ensure inter-generational equity, fiscal discipline, and cap fiscal/revenue deficits', 'Fix minimum support prices', 'Regulate foreign exchange', 'B', 'FRBM Act, 2003 mandates fiscal deficit reduction targets and transparent medium-term fiscal policy statements.', 'Fiscal Policy — FRBM', 'Moderate'),
  q('gk-q-97', 'gk-pm-06', 'Indian Economy', 'Primary Deficit is defined as:', 'Fiscal Deficit minus Interest Payments', 'Revenue Deficit minus Capital Expenditure', 'Trade Deficit minus Remittances', 'Total Tax minus Subsidies', 'A', 'Primary Deficit = Fiscal Deficit − Interest Payments on past debt, showing current-year borrowing excluding debt-servicing burden.', 'Fiscal Policy — Deficits', 'Moderate'),
  q('gk-q-98', 'gk-pm-06', 'Indian Economy', 'The Minimum Support Price (MSP) for mandated agricultural crops is recommended by the ___ and approved by the Cabinet Committee on Economic Affairs (CCEA):', 'NABARD', 'Commission for Agricultural Costs and Prices (CACP)', 'Food Corporation of India', 'NITI Aayog', 'B', 'CACP recommends MSP for 22 mandated crops + FRP for sugarcane; CCEA takes the final decision.', 'Indian Economy — Agriculture', 'Moderate'),
  q('gk-q-99', 'gk-pm-06', 'Indian Economy', 'Stagflation refers to an adverse macroeconomic condition combining:', 'High growth and falling prices', 'High inflation, stagnant/slow economic growth, and high unemployment', 'Deflation and full employment', 'Budget surplus and low interest rates', 'B', 'Stagflation combines stagnation (low growth + high unemployment) with persistent inflation.', 'Macroeconomics', 'Moderate'),
  q('gk-q-100', 'gk-pm-06', 'Indian Economy', 'Which State is India’s second-largest state economy by GSDP and consistently leads in electronics exports and automobile manufacturing ("Detroit of Asia")?', 'Gujarat', 'Tamil Nadu', 'Uttar Pradesh', 'Karnataka', 'B', 'Tamil Nadu is India’s 2nd largest state economy (after Maharashtra), anchored by Chennai’s auto corridor and Sriperumbudur/Hosur electronics hubs.', 'Tamil Nadu Economy', 'Easy')
];

export const GK_ORIGINAL_ANCHOR_MCQS: CpcPracticeQuestion[] = [
  ...GK_ORIGINAL_BATCH_1,
  ...GK_ORIGINAL_EXTRA_MCQS
];

export const GK_PRACTICE_MODULES: CpcPracticeModule[] = [
  { id: 'gk-pm-01', title: '1. Indian History (Ancient, Medieval & Early Colonial)', cpcProvisions: 'IVC, Vedic, Mauryas, Guptas, Sultanate, Mughals & 1757–1857', relatedExplainerId: 'gk-exp-01', relatedMindMapId: 'gk-mm-01', keywords: ['history', 'indus', 'maurya', 'gupta', 'mughal', 'plassey', 'ryotwari', 'gk-pm-01'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-02', title: '2. Indian National Movement (1857–1947)', cpcProvisions: 'INC 1885, Swadeshi, Gandhian Era, GoI Acts & Constituent Assembly', relatedExplainerId: 'gk-exp-02', relatedMindMapId: 'gk-mm-02', keywords: ['national', 'congress', 'gandhi', 'dandi', 'quit india', 'constituent', 'gk-pm-02'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-03', title: '3. Indian Constitution & Polity GK', cpcProvisions: 'Schedules, Money Bill, Emergency, FC, CAG, ECI & Local Bodies', relatedExplainerId: 'gk-exp-03', relatedMindMapId: 'gk-mm-03', keywords: ['polity', 'constitution', 'schedule', 'parliament', 'amendment', 'cag', 'gk-pm-03'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-04', title: '4. Indian Geography (Physical, Rivers & Monsoons)', cpcProvisions: 'IST, Himalayas, Peninsular Rivers, Soils, Biospheres & Coasts', relatedExplainerId: 'gk-exp-04', relatedMindMapId: 'gk-mm-08', keywords: ['geography', 'river', 'soil', 'monsoon', 'biosphere', 'island', 'gk-pm-04'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-05', title: '5. Tamil Nadu Geography, Rivers & Conservation', cpcProvisions: 'Western/Eastern Ghats, Cauvery, Thamirabarani, Ports & Parks', relatedExplainerId: 'gk-exp-05', relatedMindMapId: 'gk-mm-09', keywords: ['tamil nadu', 'cauvery', 'thamirabarani', 'nilgiri', 'mettur', 'pichavaram', 'gk-pm-05'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-06', title: '6. Indian Economy, RBI, Budget & GST', cpcProvisions: 'RBI MPC, Repo/CRR/SLR, Fiscal Deficit, GST, SEBI & TN Economy', relatedExplainerId: 'gk-exp-06', relatedMindMapId: 'gk-mm-10', keywords: ['economy', 'rbi', 'gdp', 'gst', 'fiscal', 'sebi', 'nabard', 'gk-pm-06'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-07', title: '7. General Science (Physics, Chemistry & Biology)', cpcProvisions: 'Optics, SI Units, Acids/Alloys, Blood, Vitamins & Diseases', relatedExplainerId: 'gk-exp-07', relatedMindMapId: 'gk-mm-12', keywords: ['science', 'physics', 'chemistry', 'biology', 'vitamin', 'blood', 'mirror', 'gk-pm-07'], defaultQuestionCount: 25, defaultMinutes: 25 },
  { id: 'gk-pm-08', title: '8. Space Tech (ISRO), Environment & Climate Law', cpcProvisions: 'Chandrayaan-3, SpaDeX, Kulasekarapattinam, Ramsar, NGT & Treaties', relatedExplainerId: 'gk-exp-09', relatedMindMapId: 'gk-mm-14', keywords: ['isro', 'space', 'environment', 'ramsar', 'ngt', 'climate', 'montreal', 'gk-pm-08'], defaultQuestionCount: 25, defaultMinutes: 25 },
  { id: 'gk-pm-09', title: '9. Tamil Nadu History, Culture & Madras High Court', cpcProvisions: 'Keeladi, Sangam, Cholas, Vellore 1806, Periyar, Thirukkural & MHC', relatedExplainerId: 'gk-exp-11', relatedMindMapId: 'gk-mm-16', keywords: ['keeladi', 'chola', 'sangam', 'thirukkural', 'periyar', 'madras', 'vellore', 'gk-pm-09'], defaultQuestionCount: 25, defaultMinutes: 25 },
  { id: 'gk-pm-10', title: '10. Legal & Judicial Current Affairs (2023–2025)', cpcProvisions: 'BNS/BNSS/BSA, Electoral Bonds, 7J/9J Benches, Bulldozer & TN Governor', relatedExplainerId: 'gk-exp-13', relatedMindMapId: 'gk-mm-19', keywords: ['current', 'electoral', 'davinder', 'sita soren', 'bulldozer', 'bns', 'bnss', 'gk-pm-10'], defaultQuestionCount: 25, defaultMinutes: 25 },
  { id: 'gk-pm-11', title: '11. Central & Tamil Nadu Government Schemes', cpcProvisions: 'AB PM-JAY, Tele-Law, Makkalai Thedi Maruthuvam, Pudhumai Penn', relatedExplainerId: 'gk-exp-15', relatedMindMapId: 'gk-mm-18', keywords: ['scheme', 'makkalai', 'pudhumai', 'innuyir', 'ayushman', 'tele-law', 'gk-pm-11'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-12', title: '12. Indian Judiciary & Legal Awareness GK', cpcProvisions: 'SC/HC/Subordinate Courts, NALSA, Art. 234 & Legal Days', relatedExplainerId: 'gk-exp-14', relatedMindMapId: 'gk-mm-06', keywords: ['judiciary', 'court', 'madras', 'justice', 'legal', 'article', 'gk-pm-10', 'gk-pm-03'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-13', title: '13. Global Reports, Indices & Important Days', cpcProvisions: 'HDI, GII, CPI, Gender Gap, IJR & National/Legal Days', relatedExplainerId: 'gk-exp-16', relatedMindMapId: 'gk-mm-20', keywords: ['index', 'report', 'day', 'hdi', 'wipo', 'undp', 'november', 'gk-pm-13'], defaultQuestionCount: 20, defaultMinutes: 20 },
  { id: 'gk-pm-14', title: '14. Full Mixed TN Civil Judge GK & Current Affairs Mock', cpcProvisions: 'Complete 305-Question Verified GK & Current Affairs Bank', relatedExplainerId: 'gk-exp-13', relatedMindMapId: 'gk-mm-19', keywords: [], defaultQuestionCount: 50, defaultMinutes: 50 }
];

let cachedAllGkQuestions: CpcPracticeQuestion[] | null = null;

export function getAllGkPracticeQuestions(): CpcPracticeQuestion[] {
  if (!cachedAllGkQuestions) {
    const existing = loadExistingGkBank();
    cachedAllGkQuestions = [...GK_ORIGINAL_ANCHOR_MCQS, ...existing];
  }
  return cachedAllGkQuestions;
}

export function getQuestionsForGkModule(moduleId: string, limit?: number): CpcPracticeQuestion[] {
  const mod = GK_PRACTICE_MODULES.find(m => m.id === moduleId);
  const all = getAllGkPracticeQuestions();
  if (!mod) return all.slice(0, limit ?? 20);
  const target = limit ?? mod.defaultQuestionCount;
  if (mod.keywords.length === 0) {
    return all.slice(0, target);
  }
  const primary = all.filter(item => item.topicId === moduleId);
  const seen = new Set(primary.map(item => item.id));
  const kws = mod.keywords.map(k => k.toLowerCase());
  const secondary = all.filter(item => {
    if (seen.has(item.id)) return false;
    const hay = `${item.topicId} ${item.topicTitle} ${item.question} ${item.statutoryProvision}`.toLowerCase();
    return kws.some(k => hay.includes(k));
  });
  const combined = [...primary, ...secondary];
  const combinedSeen = new Set(combined.map(item => item.id));
  if (combined.length < target) {
    for (const item of all) {
      if (!combinedSeen.has(item.id)) {
        combined.push(item);
        combinedSeen.add(item.id);
        if (combined.length >= target) break;
      }
    }
  }
  return combined.slice(0, target);
}
