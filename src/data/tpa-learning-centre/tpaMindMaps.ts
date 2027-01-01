import type { CpcMindMapEntry } from '../cpc-learning-centre/types';
import type { VisualMindNode } from '../../types/visualLearning';

function stat(provision: string) {
  return {
    actName: 'Transfer of Property Act, 1882',
    provision,
    lawVersion: 'TPA 1882 (Current — incl. 1929, 2001 & 2002 Amendments)',
    sourceUrl: 'https://www.indiacode.nic.in/handle/123456789/2338',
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
  summary: string,
  branches: VisualMindNode[]
): CpcMindMapEntry {
  return {
    id,
    title,
    cpcProvisions,
    relatedExplainerId,
    relatedPracticeTopicId,
    revisionNotes: [summary, ...branches.map(b => `${b.title}: ${b.shortExplanation}`)],
    rootNode: {
      id: `${id}-root`,
      title,
      level: 'subject',
      shortExplanation: summary,
      detailedExplanation: summary,
      statutory: stat(cpcProvisions),
      examImportance: 'Critical',
      difficulty: 'Moderate',
      children: branches
    }
  };
}

export const TPA_MIND_MAPS: CpcMindMapEntry[] = [
  makeMap('tpa-mm-1', '1. TPA at a Glance (Chapters I–VIII)', 'Secs. 1–137 TPA', 'tpa-exp-transfer', 'tpa-prac-general', 'Complete 8-chapter architecture of the Transfer of Property Act, 1882.', [
    leaf('tpa-mm1-a', 'Ch. I–II: General Principles & Doctrines', 'Secs. 1–53A', 'Definitions, Sec. 6 bars, restraints, perpetuity, election, ostensible owner, estoppel, lis pendens, part performance.'),
    leaf('tpa-mm1-b', 'Ch. III–IV: Sale, Mortgage & Charges', 'Secs. 54–104', 'Sale (Sec. 54), 6 Mortgages (Sec. 58), Redemption/Clog (Sec. 60), Priority/Subrogation (Secs. 78–94), Charges (Sec. 100).'),
    leaf('tpa-mm1-c', 'Ch. V–VIII: Lease, Exchange, Gift & Actionable Claims', 'Secs. 105–137', 'Leases (Secs. 105–117), Exchange (Secs. 118–121), Gift (Secs. 122–129), Actionable Claims (Secs. 130–137).')
  ]),
  makeMap('tpa-mm-2', '2. General Principles of Transfer', 'Secs. 5–9 TPA', 'tpa-exp-transfer', 'tpa-prac-general', 'Inter vivos transfer, attestation, competency, operation & oral transfers.', [
    leaf('tpa-mm2-a', 'Living Person Conveyance (Sec. 5)', 'Sec. 5', 'Excludes wills, partition, family settlement & court transfers u/s 2(d).'),
    leaf('tpa-mm2-b', 'Attestation & Notice (Sec. 3)', 'Sec. 3', '2+ witnesses with animus attestandi; Actual & Constructive notice (Registration, Possession, Agent).'),
    leaf('tpa-mm2-c', 'Competency & Legal Incidents (Secs. 7–9)', 'Secs. 7–9', 'Transferor = Sec. 11 ICA + title; Minor can be transferee; Oral transfer valid unless writing mandated.')
  ]),
  makeMap('tpa-mm-3', '3. Transferable & Non-Transferable Property', 'Sec. 6(a)–(i) TPA', 'tpa-exp-transferable', 'tpa-prac-transferable', 'General alienability rule vs 10 statutory non-transferable categories.', [
    leaf('tpa-mm3-a', 'Spes Successionis & Re-entry', 'Sec. 6(a)–(c)', 'Expectancy of heir, mere right of re-entry, and easement apart from dominant heritage are non-transferable.'),
    leaf('tpa-mm3-b', 'Future Maintenance & Mere Right to Sue', 'Sec. 6(d)–(e)', 'Future maintenance barred (past arrears transferable!); mere right to sue for unliquidated damages barred.'),
    leaf('tpa-mm3-c', 'Public Office, Pensions & Unlawful Transfers', 'Sec. 6(f)–(i)', 'Public salary, pensions, Sec. 23 ICA unlawful objects, and untransferable occupancy tenures barred.')
  ]),
  makeMap('tpa-mm-4', '4. Rule Against Perpetuity & Unborn Person', 'Secs. 13–18 TPA', 'tpa-exp-perpetuity', 'tpa-prac-perpetuity', 'Balancing family settlements with free alienability of property.', [
    leaf('tpa-mm4-a', 'Transfer for Unborn Person (Sec. 13)', 'Sec. 13', 'Prior life interest in living person + WHOLE absolute remainder to unborn (no life estate to unborn!).'),
    leaf('tpa-mm4-b', 'Perpetuity Period (Sec. 14)', 'Sec. 14', 'Maximum vesting = Last surviving life in being + 18 years minority (+ gestation).'),
    leaf('tpa-mm4-c', 'Accumulation & Public Benefit (Secs. 17–18)', 'Secs. 17–18', 'Accumulation capped at life of transferor or 18 yrs; Sec. 18 exempts charitable/public benefit transfers.')
  ]),
  makeMap('tpa-mm-5', '5. Vested & Contingent Interest', 'Secs. 19–30 TPA', 'tpa-exp-vested-contingent', 'tpa-prac-vested', 'Immediate fixed right vs uncertain future condition.', [
    leaf('tpa-mm5-a', 'Vested Interest (Sec. 19 & 20)', 'Secs. 19–20', 'Certain event (e.g., after A\'s death); immediately transferable & heritable; unborn vests on birth.'),
    leaf('tpa-mm5-b', 'Contingent Interest (Sec. 21)', 'Sec. 21', 'Uncertain event; transferable but NOT heritable if transferee dies before contingency.'),
    leaf('tpa-mm5-c', 'Condition Precedent vs Subsequent', 'Secs. 25–30', 'Sec. 26 Condition Precedent = Substantial compliance; Sec. 29 Condition Subsequent = Strict compliance.')
  ]),
  makeMap('tpa-mm-6', '6. Doctrine of Election', 'Secs. 35–37 TPA', 'tpa-exp-election', 'tpa-prac-election', 'No approbate and reprobate — choose to confirm or dissent.', [
    leaf('tpa-mm6-a', 'Essential Conditions', 'Sec. 35', 'Transfer of another\'s property + direct benefit to true owner in the SAME instrument.'),
    leaf('tpa-mm6-b', 'Confirm vs Dissent & Compensation', 'Sec. 35', 'Confirm = keep benefit, transfer property; Dissent = keep property, forfeit benefit; compensate if for value or transferor died.'),
    leaf('tpa-mm6-c', 'Timelines & Apportionment', 'Secs. 35–37', '1-year notice to elect; 2-year enjoyment = presumed election; Sec. 36 time / Sec. 37 estate apportionment.')
  ]),
  makeMap('tpa-mm-7', '7. Ostensible Ownership', 'Sec. 41 TPA', 'tpa-exp-ostensible-owner', 'tpa-prac-ostensible', 'Ramcoomar Koondoo estoppel protecting bona fide purchasers for value.', [
    leaf('tpa-mm7-a', 'Ostensible Owner + Real Owner\'s Consent', 'Sec. 41', 'Apparent owner holds all indicia of title with express/implied consent of competent real owner.'),
    leaf('tpa-mm7-b', 'Consideration + Reasonable Care + Good Faith', 'Sec. 41', 'Burden on transferee to prove diligent inquiry into title deeds, EC, and possession; never applies to gifts.'),
    leaf('tpa-mm7-c', 'Impact of Benami Act 1988/2016', 'Sec. 41', 'Prohibits benami holdings except statutory fiduciary/HUF/spouse exceptions.')
  ]),
  makeMap('tpa-mm-8', '8. Feeding the Grant by Estoppel', 'Sec. 43 TPA', 'tpa-exp-feeding-estoppel', 'tpa-prac-feeding', 'Subsequently acquired title feeds earlier unauthorized transfer for consideration.', [
    leaf('tpa-mm8-a', '4 Statutory Ingredients', 'Sec. 43', 'Fraudulent/erroneous representation + consideration + subsequent acquisition + option of transferee while contract subsists.'),
    leaf('tpa-mm8-b', 'Jumma Masjid (1962 CB) Reconciliation', 'Secs. 6(a) & 43', 'Sec. 6(a) = known spes successionis (void); Sec. 43 = erroneous belief in present title (valid on later inheritance).'),
    leaf('tpa-mm8-c', 'Sec. 41 vs Sec. 43 Distinction', 'Secs. 41 & 43', 'Sec. 41 needs real owner consent & reasonable care; Sec. 43 needs subsequent title acquisition & NO duty of inquiry.')
  ]),
  makeMap('tpa-mm-9', '9. Doctrine of Lis Pendens', 'Sec. 52 TPA', 'tpa-exp-lis-pendens', 'tpa-prac-lis-pendens', 'Pendente lite alienations remain subservient to final judicial decree.', [
    leaf('tpa-mm9-a', 'Public Policy Rationale', 'Sec. 52', 'Bellamy v. Sabine & Jayaram Mudaliar (1972 SC): founded on necessity, NOT notice.'),
    leaf('tpa-mm9-b', 'Pendency Window (Explanation)', 'Sec. 52 Expl.', 'Runs from presentation of plaint until complete satisfaction/discharge of decree (incl. appeals & execution).'),
    leaf('tpa-mm9-c', 'Effect of Transfer', 'Sec. 52', 'NOT void ab initio — valid inter se, strictly bound by court decree (Thomson Press 2013 SC).')
  ]),
  makeMap('tpa-mm-10', '10. Fraudulent Transfer', 'Sec. 53 TPA', 'tpa-exp-fraudulent', 'tpa-prac-fraudulent', 'Voidable transfers made to defeat or delay creditors.', [
    leaf('tpa-mm10-a', 'Sec. 53(1): Defeating Creditors', 'Sec. 53(1)', 'Voidable at option of creditor via representative suit on behalf of ALL creditors (O.I R.8 CPC).'),
    leaf('tpa-mm10-b', 'Genuine Creditor Preference Valid', 'Sec. 53(1)', 'Musahar Sahu v. Hakim Lal (1915 PC): Paying one genuine creditor over others is NOT fraudulent.'),
    leaf('tpa-mm10-c', 'Bona Fide Purchaser Protected & Sec. 53(2)', 'Sec. 53(2)', 'Bona fide purchaser for value without notice safe; gratuitous transfer defrauding subsequent transferee voidable.')
  ]),
  makeMap('tpa-mm-11', '11. Doctrine of Part Performance', 'Sec. 53A TPA', 'tpa-exp-part-performance', 'tpa-prac-part-perf', 'Equitable shield protecting transferee in possession under written contract.', [
    leaf('tpa-mm11-a', 'Six Statutory Ingredients', 'Sec. 53A', 'Written signed contract + consideration + possession + act in furtherance + readiness & willingness.'),
    leaf('tpa-mm11-b', '2001 Registration Act Amendment', 'Sec. 17(1A) Reg. Act', 'Post-24 Sept 2001: Contract MUST be registered to invoke Sec. 53A (Ameer Minhaj 2018 SC).'),
    leaf('tpa-mm11-c', 'Shield Not Sword & Limitation Survival', 'Sec. 53A', 'Probodh Kumar Das (shield only); Shrimant Shamrao Suryavanshi (2002 SC — survives time-barred specific performance).')
  ]),
  makeMap('tpa-mm-12', '12. Sale of Immovable Property', 'Sec. 54 TPA', 'tpa-exp-sale', 'tpa-prac-sale', 'Transfer of ownership for money price vs Agreement to Sell.', [
    leaf('tpa-mm12-a', 'Essentials & Registration', 'Sec. 54', 'Tangible ≥ ₹100 or ANY intangible/reversion = Registered deed; Tangible < ₹100 = Reg. deed OR delivery.'),
    leaf('tpa-mm12-b', 'Agreement to Sell (No Interest)', 'Sec. 54', 'Creates ONLY personal right to sue for specific performance — NO interest or charge on land.'),
    leaf('tpa-mm12-c', 'GPA Sales Invalid (Suraj Lamp 2011)', 'Sec. 54', 'GPA/SA/Will convey NO ownership; unpaid price does not void registered sale (Vidyadhar 1999 SC).')
  ]),
  makeMap('tpa-mm-13', '13. Rights & Liabilities of Buyer and Seller', 'Secs. 55–57 TPA', 'tpa-exp-buyer-seller', 'tpa-prac-buyer-seller', 'Implied statutory duties, covenant for title, and reciprocal charges.', [
    leaf('tpa-mm13-a', 'Seller Duties & Covenant for Title', 'Sec. 55(1)–(2)', 'Disclose LATENT defects, produce title deeds, clear pre-sale encumbrances; Sec. 55(2) covenant runs with land.'),
    leaf('tpa-mm13-b', 'Seller Charge vs Buyer Charge', 'Sec. 55(4)(b) & 55(6)(b)', '55(4)(b) Seller\'s charge for unpaid price (no cancellation — Dahiben 2020); 55(6)(b) Buyer\'s charge for prepaid price.'),
    leaf('tpa-mm13-c', 'Marshalling by Subsequent Purchaser', 'Sec. 56', 'Buyer of one of two mortgaged plots can compel mortgagee to satisfy debt first from unsold plot.')
  ]),
  makeMap('tpa-mm-14', '14. Mortgage Overview & Registration', 'Secs. 58–59 TPA', 'tpa-exp-mortgage-types', 'tpa-prac-mortgage', 'Transfer of interest in specific immovable property to secure debt.', [
    leaf('tpa-mm14-a', 'Mortgage vs Sale vs Charge', 'Secs. 58 & 100', 'Sale = full ownership; Mortgage = transfer of interest; Charge = security WITHOUT transfer of interest.'),
    leaf('tpa-mm14-b', 'Registration & Attestation (Sec. 59)', 'Sec. 59', 'Principal ≥ ₹100 = Registered + 2 witnesses, EXCEPT Mortgage by Deposit of Title Deeds (Sec. 58(f)).'),
    leaf('tpa-mm14-c', 'Enforcement Procedure', 'O.XXXIV CPC', 'Preliminary decree + final decree for foreclosure/sale/redemption under Order XXXIV CPC.')
  ]),
  makeMap('tpa-mm-15', '15. Six Types of Mortgage (Sec. 58)', 'Sec. 58(b)–(g) TPA', 'tpa-exp-mortgage-types', 'tpa-prac-mortgage-types', 'Complete matrix of all 6 statutory mortgage classifications.', [
    leaf('tpa-mm15-a', 'Simple (58b) & English (58e)', 'Secs. 58(b), (e)', 'Both have personal liability & Sale remedy; English involves absolute transfer + reconveyance.'),
    leaf('tpa-mm15-b', 'Conditional Sale (58c) & Usufructuary (58d)', 'Secs. 58(c), (d)', 'Neither has personal liability; 58(c) = same-doc proviso + Foreclosure; 58(d) = possession + rents only.'),
    leaf('tpa-mm15-c', 'Deposit of Title Deeds (58f) & Anomalous (58g)', 'Secs. 58(f), (g)', '58(f) = notified towns, NO registration u/s 59, Sale remedy; 58(g) = hybrid/contractual.')
  ]),
  makeMap('tpa-mm-16', '16. Right of Redemption', 'Secs. 60, 60A, 91 TPA', 'tpa-exp-redemption-clog', 'tpa-prac-redemption', 'Indefeasible statutory right of mortgagor & interested persons to redeem.', [
    leaf('tpa-mm16-a', 'Statutory Nature & Integrity', 'Sec. 60', 'Cannot be contracted out; no partial redemption unless mortgagee acquires share of mortgagor.'),
    leaf('tpa-mm16-b', 'Who May Redeem (Sec. 91)', 'Sec. 91', 'Mortgagor, co-mortgagor, puisne mortgagee, lessee, surety, and creditor with court sale order.'),
    leaf('tpa-mm16-c', '30-Year Limitation & Singh Ram (2014)', 'Art. 61(a) Lim. Act', '30 years from when right to redeem accrues; for usufructuary mortgage, runs ONLY after debt is paid!')
  ]),
  makeMap('tpa-mm-17', '17. Clog on Redemption', 'Sec. 60 TPA', 'tpa-exp-redemption-clog', 'tpa-prac-clog', 'Once a mortgage, always a mortgage — voiding oppressive fetters.', [
    leaf('tpa-mm17-a', 'Classic Clogs Void Per Se', 'Sec. 60', 'Default converting mortgage to sale, penalty barring redemption, post-redemption collateral advantage.'),
    leaf('tpa-mm17-b', 'Long Term Test: Seth Ganga Dhar vs Pomal Kanji', 'Sec. 60', '85-yr term alone ≠ clog (Seth Ganga Dhar 1958); 99-yr + oppressive clauses = CLOG (Pomal Kanji 1989).'),
    leaf('tpa-mm17-c', 'Valid Extinguishment', 'Sec. 60 Proviso', 'Only by independent subsequent sale/release OR court decree of foreclosure/sale.')
  ]),
  makeMap('tpa-mm-18', '18. Priority, Marshalling, Contribution & Subrogation', 'Secs. 78–94 TPA', 'tpa-exp-mortgage-priority', 'tpa-prac-priority', 'Resolving competing mortgages and multi-property securities.', [
    leaf('tpa-mm18-a', 'Priority (Sec. 78) & No Tacking (Sec. 93)', 'Secs. 78, 79, 93', 'Prior mortgagee postponed for fraud/gross negligence; Tacking prohibited u/s 93 (narrow Sec. 79 exception).'),
    leaf('tpa-mm18-b', 'Marshalling (Sec. 81) vs Contribution (Sec. 82)', 'Secs. 81–82', 'Subsequent mortgagee compels prior mortgagee to exhaust unencumbered plot first; Marshalling > Contribution.'),
    leaf('tpa-mm18-c', 'Subrogation (Sec. 92) & Puisne (Sec. 94)', 'Secs. 92 & 94', 'Full redemption required; Conventional subrogation = REGISTERED deed; Puisne = Redeem Up, Foreclose Down.')
  ]),
  makeMap('tpa-mm-19', '19. Lease of Immovable Property & Lease vs Licence', 'Secs. 105–108 TPA', 'tpa-exp-lease-basics', 'tpa-prac-lease', 'Right to enjoy immovable property, registration, notices & TN Tenancy link.', [
    leaf('tpa-mm19-a', 'Creation & Registration (Secs. 105 & 107)', 'Secs. 105 & 107', 'Lease > 1 yr or yearly rent = Registered & signed by BOTH lessor and lessee.'),
    leaf('tpa-mm19-b', 'Notice Periods & Sec. 108(B)(e)', 'Secs. 106 & 108', '6 months (Agri/Mfg) vs 15 days (others); Sec. 108(B)(e) destruction option replaces Sec. 56 ICA.'),
    leaf('tpa-mm19-c', 'Lease vs Licence & TN TNRRRLT Act 2017', 'Sec. 105 / Sec. 52 IEA', 'Intention test (Associated Hotels 1959; Delta 1999); TN urban tenancies governed by TNRRRLT Act 2017.')
  ]),
  makeMap('tpa-mm-20', '20. Determination of Lease, Forfeiture & Holding Over', 'Secs. 111–116 TPA', 'tpa-exp-lease-determination', 'tpa-prac-lease-det', '8 modes of termination, waiver distinctions, relief & holding over.', [
    leaf('tpa-mm20-a', '8 Exhaustive Modes (Sec. 111)', 'Sec. 111(a)–(h)', 'Efflux, event, lessor interest ends, merger, express/implied surrender, forfeiture + notice, notice to quit.'),
    leaf('tpa-mm20-b', 'Waiver (Secs. 112 vs 113) & Relief (Secs. 114/114A)', 'Secs. 112–114A', 'Sec. 112 unilateral waiver of forfeiture vs Sec. 113 mutual waiver of notice; Sec. 114 rent relief.'),
    leaf('tpa-mm20-c', 'Holding Over (Sec. 116) vs Sufferance', 'Sec. 116', 'Holding over = continued possession + lessor assent (renewed u/s 106); Sufferance = NO assent.')
  ]),
  makeMap('tpa-mm-21', '21. Exchange of Property', 'Secs. 118–121 TPA', 'tpa-exp-exchange', 'tpa-prac-exchange', 'Mutual transfer of ownership of property for property.', [
    leaf('tpa-mm21-a', 'Definition & Sale Distinction', 'Sec. 118', 'Covers movable & immovable; neither or both money only; owelty money keeps it Exchange.'),
    leaf('tpa-mm21-b', 'Execution & Reciprocal Rights', 'Secs. 118 & 120', 'Mode follows Sec. 54 Sale (registered ≥ ₹100 immovable); each party is seller for given, buyer for taken.'),
    leaf('tpa-mm21-c', 'Title Defect & Money Warranty', 'Secs. 119 & 121', 'Sec. 119 return of property/damages on title defect; Sec. 121 warranty of genuineness of money.')
  ]),
  makeMap('tpa-mm-22', '22. Gift of Property', 'Secs. 122–125, 129 TPA', 'tpa-exp-gift', 'tpa-prac-gift', 'Voluntary gratuitous transfer of existing property accepted during donor\'s lifetime.', [
    leaf('tpa-mm22-a', 'Essentials & Future Property Bar', 'Secs. 122 & 124', 'No consideration + existing property + acceptance during donor\'s lifetime; Sec. 124 voids future gift.'),
    leaf('tpa-mm22-b', 'Registration & Possession (Sec. 123)', 'Sec. 123', 'Immovable of ANY value = Registered + 2 witnesses; physical possession NOT mandatory (Renikuntla 2014 SC).'),
    leaf('tpa-mm22-c', 'Muslim Hiba Exemption (Sec. 129)', 'Sec. 129', 'Oral Muslim Hiba + possession delivery saved from Chapter VII registration rules (Hafeeza Bibi 2011 SC).')
  ]),
  makeMap('tpa-mm-23', '23. Revocation of Gift', 'Sec. 126 TPA', 'tpa-exp-gift-revocation', 'tpa-prac-gift-rev', 'Strict irrevocability of completed gifts and narrow statutory exceptions.', [
    leaf('tpa-mm23-a', 'No Unilateral Revocation', 'Sec. 126', 'Gift revocable at donor\'s mere will is VOID; completed gift irrevocable (Smt. Ashokan 2007 SC).'),
    leaf('tpa-mm23-b', 'Two Statutory Grounds', 'Sec. 126', '(1) Agreed specified event independent of donor\'s will; (2) Contract rescission grounds (NOT failure of consideration).'),
    leaf('tpa-mm23-c', 'Senior Citizens Act Sec. 23', 'Sec. 23 MWPSC Act', 'Requires express maintenance condition in gift deed (Sudesh Chhikara 2022 SC).')
  ]),
  makeMap('tpa-mm-24', '24. Onerous Gift', 'Sec. 127 TPA', 'tpa-exp-gift-revocation', 'tpa-prac-onerous', 'Burdened gifts — single transfer vs separate transfers & minor donee.', [
    leaf('tpa-mm24-a', 'Single Transfer Rule', 'Sec. 127', 'One transfer containing beneficial + burdened property → donee must accept ALL or NOTHING.'),
    leaf('tpa-mm24-b', 'Separate Transfers Rule', 'Sec. 127', 'Two independent transfers → donee is free to accept beneficial gift and reject onerous one.'),
    leaf('tpa-mm24-c', 'Minor Donee Protection', 'Sec. 127', 'Minor donee not bound by onerous acceptance; may repudiate on attaining majority (K. Balakrishnan 2004 SC).')
  ]),
  makeMap('tpa-mm-25', '25. Universal Donee', 'Sec. 128 TPA', 'tpa-exp-gift-revocation', 'tpa-prac-universal', 'Donee of donor\'s entire estate and creditor protection.', [
    leaf('tpa-mm25-a', 'Who is a Universal Donee', 'Sec. 128', 'Donee receiving donor\'s WHOLE property (movable + immovable) by gift.'),
    leaf('tpa-mm25-b', 'Liability for Existing Debts', 'Sec. 128', 'Personally liable for ALL debts/liabilities of donor existing at time of gift — NOT future debts.'),
    leaf('tpa-mm25-c', 'Liability Cap', 'Sec. 128', 'Strictly capped to the EXTENT OF THE PROPERTY comprised in the gift (prevents fraud on creditors).')
  ]),
  makeMap('tpa-mm-26', '26. Actionable Claims', 'Secs. 3 & 130–137 TPA', 'tpa-exp-actionable-claims', 'tpa-prac-actionable', 'Transfer of unsecured debts and beneficial movable interests.', [
    leaf('tpa-mm26-a', 'Scope (Sec. 3)', 'Sec. 3', 'Includes unsecured debt, rent arrears, lottery ticket (Sunrise Associates 2006 CB); EXCLUDES secured debt & court decree.'),
    leaf('tpa-mm26-b', 'Mode, Notice & Prior Equities', 'Secs. 130–132', 'Signed writing ONLY (no registration); Sec. 131 written notice binds debtor; Sec. 132 subject to set-offs.'),
    leaf('tpa-mm26-c', 'Judicial & Legal Bar (Sec. 136)', 'Sec. 136', 'Judges, legal practitioners & court officers strictly barred from buying/trafficking in actionable claims.')
  ])
];
