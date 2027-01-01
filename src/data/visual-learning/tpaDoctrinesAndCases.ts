import type { VisualDoctrineNode, VisualCaseNode, ActComparisonRow } from '../../types/visualLearning';
import { TPA_URL } from './tpaMindMaps';

export const TPA_DOCTRINES: VisualDoctrineNode[] = [
  {
    id: 'tpa-doc-election',
    name: 'A. Doctrine of Election (Sec. 35)',
    constitutionalBasis: 'Section 35 TPA',
    meaning: 'No one may "approbate and reprobate" — a person taking a benefit under an instrument must also accept its burden (relinquishing his own property transferred by the same instrument).',
    whenApplies: 'Transferor professes to transfer property he does not own and confers a benefit on the true owner in the SAME transaction.',
    legalTest: 'Did owner elect to confirm (keep benefit, give up property) or dissent (keep property, forfeit benefit)? 2-year enjoyment = implied confirmation.',
    keyCases: ['Cooper v. Cooper (1874)', 'Muhammad Afzal v. Ghulam Kasim'],
    hypotheticalExample: 'A gifts B’s house to C and gives ₹10 Lakh to B in the same deed → B must elect either to keep ₹10L (confirming C’s title) or keep his house (forfeiting ₹10L).',
    relatedProvisions: ['Sec. 35 TPA', 'Sec. 180–190 ISA 1925'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-ostensible',
    name: 'B. Transfer by Ostensible Owner (Sec. 41)',
    constitutionalBasis: 'Section 41 TPA',
    meaning: 'Exception to Nemo Dat Quod Non Habet: Bona fide transferee for consideration from an apparent owner with real owner’s express/implied consent gets valid title.',
    whenApplies: 'Real owner holds out another as apparent owner, and purchaser buys for value after reasonable care to verify title.',
    legalTest: '4 Conditions: (1) Ostensible owner, (2) Real owner’s consent, (3) Consideration, (4) Reasonable care & good faith (Ramcoomar Koondoo).',
    keyCases: ['Ramcoomar Koondoo v. Macqueen (1872 PC)'],
    hypotheticalExample: 'Real owner registers land in brother’s name for years; bona fide buyer verifies revenue & EC records and buys for market value → protected u/s 41.',
    relatedProvisions: ['Sec. 41 TPA', 'Benami Transactions Prohibition Act'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-estoppel',
    name: 'C. Feeding the Grant by Estoppel (Sec. 43)',
    constitutionalBasis: 'Section 43 TPA',
    meaning: 'If a transferor fraudulently/erroneously represents authority to transfer immovable property for consideration and later acquires title, transfer operates on the subsequently acquired interest at transferee’s option.',
    whenApplies: 'Fraudulent/erroneous representation + consideration + subsequent acquisition of title while contract subsists.',
    legalTest: 'Jumma Masjid (1962): Even if transferor was actually a spes successionis heir (Sec. 6(a)), bona fide transferee misled by representation of present title gets protection u/s 43!',
    keyCases: ['Jumma Masjid, Mercara v. Kodimaniandra Deviah (1962)'],
    hypotheticalExample: 'X represents he owns ancestral land and sells it to Y; 2 years later X inherits it from his father → Y can enforce sale against X u/s 43.',
    relatedProvisions: ['Sec. 43 TPA', 'Sec. 6(a) TPA', 'Sec. 121 BSA / 115 IEA'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-lispendens',
    name: 'D. Doctrine of Lis Pendens (Sec. 52)',
    constitutionalBasis: 'Section 52 TPA',
    meaning: 'Pendente lite nihil innovetur — during pendency of a non-collusive suit involving direct right to immovable property, neither party may transfer it so as to affect the other party’s rights under the decree.',
    whenApplies: 'Active, non-collusive suit/proceeding in competent court where right to immovable property is directly & specifically in question.',
    legalTest: 'CRITICAL TRAP: Transfer pendente lite is NOT void ab initio — it is merely SUBSERVIENT to the final decree (Jayaram Mudaliar 1972)!',
    keyCases: ['Bellamy v. Sabine (1857)', 'Jayaram Mudaliar v. Ayyaswami (1972)'],
    hypotheticalExample: 'Defendant sells disputed land during pending title suit; plaintiff wins decree → buyer is bound by decree without needing a separate suit.',
    relatedProvisions: ['Sec. 52 TPA', 'Order XXII Rule 10 CPC'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-fraud',
    name: 'E. Fraudulent Transfer (Sec. 53)',
    constitutionalBasis: 'Section 53 TPA',
    meaning: 'Transfer of immovable property made with intent to defeat or delay creditors is VOIDABLE at the option of any defeated/delayed creditor (representative suit u/O.I R.8 CPC).',
    whenApplies: 'Debtor alienates property to shield assets from creditors, or gratuitously to defraud subsequent transferee (53(2)).',
    legalTest: 'Exception: Bona fide transferee for value in good faith is protected; preferring ONE genuine creditor over another is NOT fraudulent u/s 53.',
    keyCases: ['Musahar Sahu v. Lala Hakim Lal (1915 PC)'],
    hypotheticalExample: 'Insolvent trader gifts his only building to his brother-in-law days before attachment → voidable at creditors’ suit u/s 53.',
    relatedProvisions: ['Sec. 53 TPA', 'Order I Rule 8 CPC'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-partperf',
    name: 'F. Doctrine of Part Performance (Sec. 53A)',
    constitutionalBasis: 'Section 53A TPA (2001 Amendment)',
    meaning: 'Protects transferee who took possession under a written, signed (and post-2001 REGISTERED) contract for consideration and is ready & willing to perform.',
    whenApplies: 'Written registered contract + possession taken/continued in part performance + readiness & willingness.',
    legalTest: 'SHIELD ONLY, NOT A SWORD (Probodh Kumar Das): Protects possession defensively; does NOT confer ownership title. Post-2001 (Sec. 17(1A) Registration Act), unregistered sale agreement CANNOT invoke Sec. 53A!',
    keyCases: ['Probodh Kumar Das v. Dantmara Tea Co. (1940 PC)', 'Shrimant Shamrao Suryavanshi (2002)'],
    hypotheticalExample: 'Buyer paid 90% price & holds possession under registered agreement; seller sues for eviction → buyer defends possession u/s 53A even if specific performance is time-barred.',
    relatedProvisions: ['Sec. 53A TPA', 'Sec. 17(1A) Registration Act'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-perpetuity',
    name: 'G. Rule Against Perpetuity & Unborn Transfers (Secs. 13 & 14)',
    constitutionalBasis: 'Sections 13, 14 & 18 TPA',
    meaning: 'Property cannot be tied up beyond the lifetime of one or more living persons PLUS the minority (18 years) of the ultimate unborn beneficiary.',
    whenApplies: 'Successive inter vivos dispositions deferring vesting beyond life(s) in being + 18 years.',
    legalTest: 'Check: (1) Prior interest to living person(s), (2) Absolute interest to unborn (Sec. 13), (3) Vesting cannot be delayed beyond 18 yrs of unborn (Sec. 14). Public charity exempt (Sec. 18).',
    keyCases: ['Girjesh Dutt v. Data Din (1934)'],
    hypotheticalExample: 'Transfer to A for life, then to A’s unborn child when that child turns 25 → VOID u/s 14 (exceeds 18 yrs minority).',
    relatedProvisions: ['Secs. 13–18 TPA', 'Sec. 114 ISA 1925'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  },
  {
    id: 'tpa-doc-lease-licence',
    name: 'H. Lease (Sec. 105 TPA) vs Licence (Sec. 52 Easements Act)',
    constitutionalBasis: 'Sec. 105 TPA vs Sec. 52 Indian Easements Act',
    meaning: 'Lease transfers an INTEREST in immovable property with exclusive possession (heritable & transferable); Licence grants only a personal permission to use without creating an interest.',
    whenApplies: 'Determining whether an occupant is a protected tenant/lessee or a revocable licensee (label in deed is NOT conclusive!).',
    legalTest: 'Associated Hotels v. R.N. Kapoor (1959): Look at SUBSTANCE & INTENTION — exclusive possession is prime (though not sole) indicator of Lease.',
    keyCases: ['Associated Hotels of India Ltd. v. R.N. Kapoor (1959)', 'C.M. Beena v. P.N. Ramachandra Rao (2004)'],
    hypotheticalExample: 'Cloakroom/shop inside hotel lobby with exclusive key, fixed monthly rent & non-interference held to be a Lease despite being titled "Licence".',
    relatedProvisions: ['Sec. 105 TPA', 'Sec. 52 Easements Act', 'TN RRLT Act 2017'],
    verificationStatus: 'Verified',
    sourceUrl: TPA_URL
  }
];

export const TPA_MORTGAGE_COMPARISONS: ActComparisonRow[] = [
  { topic: '1. Simple Mortgage (Sec. 58(b))', historicalAct: 'Possession: NO', historicalSection: 'Personal Liability: YES', currentAct: 'Remedy: SALE ONLY (Court)', currentSection: 'Reg: Always (any value)', keyChange: 'No foreclosure; mortgagee sues for money (Sec. 68) or court sale u/s 67.', verificationStatus: 'Verified' },
  { topic: '2. Conditional Sale (Sec. 58(c))', historicalAct: 'Possession: Ostensible Sale', historicalSection: 'Personal Liability: NO', currentAct: 'Remedy: FORECLOSURE ONLY', currentSection: 'Reg: ≥₹100 (Same Deed!)', keyChange: 'Condition of resale MUST be in the SAME deed (Proviso to 58(c)); no personal covenant.', verificationStatus: 'Verified' },
  { topic: '3. Usufructuary Mortgage (Sec. 58(d))', historicalAct: 'Possession: YES (Mandatory)', historicalSection: 'Personal Liability: NO', currentAct: 'Remedy: RETAIN POSSESSION', currentSection: 'Reg: ≥₹100', keyChange: 'Mortgagee appropriates rents/profits; NEITHER foreclosure NOR sale u/s 67!', verificationStatus: 'Verified' },
  { topic: '4. English Mortgage (Sec. 58(e))', historicalAct: 'Possession: Absolute Transfer', historicalSection: 'Personal Liability: YES', currentAct: 'Remedy: SALE (Court / Sec. 69)', currentSection: 'Reg: ≥₹100', keyChange: 'Personal covenant to repay on fixed date + absolute transfer subject to re-transfer.', verificationStatus: 'Verified' },
  { topic: '5. Deposit of Title Deeds (Sec. 58(f))', historicalAct: 'Possession: NO (Title Deeds)', historicalSection: 'Personal Liability: YES', currentAct: 'Remedy: SALE (Same as Simple)', currentSection: 'Reg: NOT Required (Sec. 59!)', keyChange: 'Equitable mortgage in notified towns (Chennai/Madurai/Coimbatore etc.); oral deposit valid.', verificationStatus: 'Verified' },
  { topic: '6. Anomalous Mortgage (Sec. 58(g))', historicalAct: 'Possession: Per Contract', historicalSection: 'Personal Liability: Per Contract', currentAct: 'Remedy: Per Deed / Custom', currentSection: 'Reg: ≥₹100', keyChange: 'Combination (e.g., Simple-Usufructuary); governed strictly by contract terms (Sec. 98).', verificationStatus: 'Verified' },
  { topic: 'Sale vs Agreement to Sell (Sec. 54)', historicalAct: 'Agreement: NO Title/Charge', historicalSection: 'Personal Right Only (SRA)', currentAct: 'Sale: Ownership Transfers', currentSection: 'Reg: Mandatory ≥₹100', keyChange: 'Suraj Lamp (2011): GPA/Agreement/Will CANNOT convey immovable title without registered Sale Deed.', verificationStatus: 'Verified' }
];

export const TPA_LANDMARK_CASES: VisualCaseNode[] = [
  { id: 'tc-narandas', name: 'Narandas Karsondas v. S.A. Kamtam', year: 1977, articles: 'Sec. 54, 60 & 69 TPA', factsBrief: 'Mortgagor sought to redeem property after mortgagee auctioned it u/s 69 but before conveyance deed was registered.', constitutionalIssue: 'When is a mortgagor’s right of redemption extinguished in a private auction sale u/s 69?', principle: 'Right of redemption u/s 60 is extinguished ONLY upon execution and registration of conveyance deed (not on mere fall of hammer/contract of sale).', significance: 'Landmark authority on Sec. 54 (contract creates no title) & Sec. 60 redemption survival.', connectedDoctrines: ['Right of Redemption', 'Sale vs Agreement'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-surajlamp', name: 'Suraj Lamp & Industries Pvt. Ltd. v. State of Haryana', year: 2011, articles: 'Sec. 54 & 53A TPA', factsBrief: 'Widespread practice of transferring urban land via SA/GPA/Will combos to evade stamp duty.', constitutionalIssue: 'Whether General Power of Attorney + Agreement to Sell + Will conveys legal title to immovable property.', principle: 'Immovable property can be lawfully transferred ONLY by a registered deed of conveyance u/s 54; SA/GPA/Will transfers do NOT confer title.', significance: 'Frequently tested in TN Civil Judge Prelims & Mains.', connectedDoctrines: ['Sale vs Agreement to Sell'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-jayaram', name: 'Jayaram Mudaliar v. Ayyaswami', year: 1972, articles: 'Sec. 52 TPA', factsBrief: 'Disputed joint-family property was sold via revenue auction during pendency of a partition suit.', constitutionalIssue: 'Whether doctrine of Lis Pendens u/s 52 applies to involuntary/court/revenue sales and whether transfer is void.', principle: 'Sec. 52 applies to involuntary sales as well; pendente lite transfer is NOT void ab initio but strictly subservient to the decree.', significance: 'Leading Supreme Court precedent on Lis Pendens.', connectedDoctrines: ['Doctrine of Lis Pendens'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-ramcoomar', name: 'Ramcoomar Koondoo v. Macqueen', year: 1872, articles: 'Sec. 41 TPA', factsBrief: 'Father bought land in mistress’s name; after his death she sold it to bona fide purchaser for value.', constitutionalIssue: 'Whether real owner’s heirs can recover land from a bona fide purchaser who bought from ostensible owner.', principle: 'Natural equity principle codified in Sec. 41: where real owner permits another to hold himself out as ostensible owner, bona fide purchaser for value taking reasonable care is protected.', significance: 'Foundation of Sec. 41 Ostensible Ownership.', connectedDoctrines: ['Ostensible Ownership'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-jummamasjid', name: 'Jumma Masjid, Mercara v. Kodimaniandra Deviah', year: 1962, articles: 'Sec. 43 & Sec. 6(a) TPA', factsBrief: 'Reversioners fraudulently represented they were present owners and sold land; later they inherited it.', constitutionalIssue: 'Reconciling Sec. 6(a) (Spes Successionis void) with Sec. 43 (Feeding the Grant by Estoppel).', principle: 'Sec. 6(a) applies where transferee knows it is a mere expectancy; Sec. 43 protects a bona fide transferee for consideration misled by fraudulent representation of present title.', significance: 'Classic statutory harmony between Sec. 6(a) & Sec. 43.', connectedDoctrines: ['Feeding the Grant by Estoppel'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-shyamsingh', name: 'Shyam Singh v. Daryao Singh', year: 2003, articles: 'Sec. 54 & Specific Performance', factsBrief: 'Assignee of agreement to repurchase immovable property sought specific performance.', constitutionalIssue: 'Whether right to repurchase under an agreement is assignable unless expressly barred.', principle: 'Benefit of a contract to purchase/repurchase property is assignable u/s 15(b) SRA unless personal in nature or expressly prohibited.', significance: 'Bridges TPA transferability with Specific Relief Act.', connectedDoctrines: ['Sale vs Agreement to Sell'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-gangadhar', name: 'Seth Ganga Dhar v. Shankar Lal', year: 1958, articles: 'Sec. 60 TPA', factsBrief: 'Mortgage deed barred redemption for 85 years and allowed mortgagee to retain property permanently thereafter.', constitutionalIssue: 'Whether an 85-year postponement of redemption is an invalid clog on equity of redemption.', principle: 'Long term alone is not automatically a clog unless oppressive/unconscionable; however, clause converting mortgage into irredeemable sale is VOID as a clog.', significance: 'Classic Supreme Court test on Clog on Redemption.', connectedDoctrines: ['Right of Redemption'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-pomal', name: 'Pomal Kanji Govindji v. Vrajlal Karsandas Purohit', year: 1989, articles: 'Sec. 60 TPA', factsBrief: '99-year usufructuary mortgage with onerous rebuilding terms imposed on needy mortgagor.', constitutionalIssue: 'Whether 99-year term combined with oppressive conditions constitutes a clog u/s 60.', principle: '99-year postponement plus unconscionable terms preventing redemption in practice is a VOID clog; courts must look at bargaining inequality & inflation.', significance: 'Modern equity standard protecting mortgagors u/s 60.', connectedDoctrines: ['Right of Redemption'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-associated', name: 'Associated Hotels of India Ltd. v. R.N. Kapoor', year: 1959, articles: 'Sec. 105 TPA vs Sec. 52 Easements Act', factsBrief: 'Barber occupied cloakroom spaces inside Imperial Hotel under an agreement styled "licence".', constitutionalIssue: 'Test to distinguish a Lease from a Licence.', principle: '4-Point Test: Look to substance, not label; if exclusive possession & interest in property is transferred, it is a Lease (not Licence).', significance: 'Most cited judgment on Lease vs Licence in India.', connectedDoctrines: ['Lease vs Licence'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-anthony', name: 'Anthony v. K.C. Ittoop & Sons', year: 2000, articles: 'Sec. 105 & 107 TPA · Sec. 49 Reg. Act', factsBrief: 'Tenant occupied building under an unregistered 5-year lease deed and paid monthly rent.', constitutionalIssue: 'Legal status of a tenant inducted under a void/unregistered lease exceeding 1 year.', principle: 'Though 5-year term is void u/s 107, actual delivery of possession & acceptance of rent creates a valid month-to-month lease u/s 106/107.', significance: 'Essential practical ruling for Rent & Civil Judges.', connectedDoctrines: ['Lease vs Licence'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-balakrishnan', name: 'K. Balakrishnan v. K. Kamalam', year: 2004, articles: 'Sec. 122 & 127 TPA', factsBrief: 'Mother gifted land to minor son retaining life interest; son’s acceptance disputed after her death.', constitutionalIssue: 'Whether a minor can accept a gift and how acceptance is inferred.', principle: 'A minor is competent to accept a non-onerous gift; acceptance can be implied from donor’s conduct, retention of deed on minor’s behalf & silence.', significance: 'Key precedent on Sec. 122 acceptance by minors.', connectedDoctrines: ['Valid Gift'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-renikuntla', name: 'Renikuntla Rajamma v. K. Sarwanamma', year: 2014, articles: 'Sec. 122 & 123 TPA', factsBrief: 'Donor executed registered gift deed reserving life-time enjoyment/possession for herself.', constitutionalIssue: 'Whether delivery of possession is mandatory for a valid Hindu gift under Sec. 123 TPA.', principle: '3-Judge Bench: Sec. 123 overrides old Hindu law — delivery of possession is NOT essential once gift deed is registered, attested by 2 witnesses & accepted.', significance: 'Settled law on Sec. 123 gift validity.', connectedDoctrines: ['Valid Gift'], verificationStatus: 'Verified', sourceUrl: TPA_URL },
  { id: 'tc-thota', name: 'Thota Ganga Laxmi v. Government of Andhra Pradesh', year: 2010, articles: 'Sec. 126 TPA · Sec. 31 SRA', factsBrief: 'Vendor unilaterally executed and registered a cancellation deed nullifying an earlier registered conveyance.', constitutionalIssue: 'Whether a registered sale/gift deed can be unilaterally cancelled before the Sub-Registrar.', principle: 'Unilateral cancellation deed of a completed registered conveyance is VOID & non est; cancellation can ONLY be sought through a Civil Court decree u/s 31 SRA.', significance: 'Vital real-estate & Civil Judge Mains authority.', connectedDoctrines: ['Valid Gift', 'Sale vs Agreement'], verificationStatus: 'Verified', sourceUrl: TPA_URL }
];
