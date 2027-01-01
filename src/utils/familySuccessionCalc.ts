export interface HinduSuccessionInput {
  estateValue: number;
  isCoparcenary: boolean;
  hasSpouse: boolean;
  hasMother: boolean;
  sons: number;
  daughters: number;
}

export interface ShareLine {
  heir: string;
  fraction: string;
  amount: number;
  basis: string;
}

export interface SuccessionResult {
  valid: boolean;
  error?: string;
  regime: 'Hindu (HSA 1956 Post-2005)' | 'Muslim (Sunni Hanafi)';
  doctrineApplied?: string;
  shares: ShareLine[];
  summary: string;
}

/**
 * Deterministic Hindu Intestate & Coparcenary Share Calculator (HSA 1956 + 2005 Amendment — Vineeta Sharma).
 */
export function computeHinduSuccession(input: HinduSuccessionInput): SuccessionResult {
  if (!Number.isFinite(input.estateValue) || input.estateValue <= 0) {
    return { valid: false, error: 'Estate value must be a positive number.', regime: 'Hindu (HSA 1956 Post-2005)', shares: [], summary: '' };
  }
  const sons = Math.max(0, Math.floor(input.sons));
  const daughters = Math.max(0, Math.floor(input.daughters));
  const class1Count = (input.hasSpouse ? 1 : 0) + (input.hasMother ? 1 : 0) + sons + daughters;
  if (class1Count === 0) {
    return { valid: false, error: 'Select at least one Class I heir (Spouse, Mother, Son, or Daughter).', regime: 'Hindu (HSA 1956 Post-2005)', shares: [], summary: '' };
  }

  const shares: ShareLine[] = [];
  if (!input.isCoparcenary) {
    const perHeir = input.estateValue / class1Count;
    if (input.hasSpouse) shares.push({ heir: 'Widow / Spouse', fraction: `1/${class1Count}`, amount: Math.round(perHeir), basis: 'Class I Heir (Sec. 8 & 10 HSA)' });
    if (input.hasMother) shares.push({ heir: 'Mother', fraction: `1/${class1Count}`, amount: Math.round(perHeir), basis: 'Class I Heir (Sec. 8 & 10 HSA)' });
    if (sons > 0) shares.push({ heir: `Each Son (×${sons})`, fraction: `1/${class1Count}`, amount: Math.round(perHeir), basis: 'Class I Heir (Sec. 8 & 10 HSA)' });
    if (daughters > 0) shares.push({ heir: `Each Daughter (×${daughters})`, fraction: `1/${class1Count}`, amount: Math.round(perHeir), basis: 'Class I Heir (Sec. 8 & 10 HSA)' });
    return {
      valid: true,
      regime: 'Hindu (HSA 1956 Post-2005)',
      doctrineApplied: 'Self-Acquired / Separate Property — Equal Class I Division (Sec. 8 & 10)',
      shares,
      summary: `Separate estate ₹${input.estateValue.toLocaleString('en-IN')} divides equally among ${class1Count} Class I heirs (₹${Math.round(perHeir).toLocaleString('en-IN')} each).`
    };
  }

  // Coparcenary property: Notional Partition u/s 6(3) (Vineeta Sharma: Daughters = equal coparceners by birth!)
  const coparceners = 1 + sons + daughters; // Deceased father + sons + daughters
  const coparcenaryShare = input.estateValue / coparceners; // Father's notional share = 1/coparceners
  const fatherEstatePerClass1 = coparcenaryShare / class1Count;

  if (input.hasSpouse) {
    shares.push({
      heir: 'Widow / Spouse',
      fraction: `1/${coparceners * class1Count}`,
      amount: Math.round(fatherEstatePerClass1),
      basis: `Class I share from father’s 1/${coparceners} notional share (Sec. 6(3) & 8)`
    });
  }
  if (input.hasMother) {
    shares.push({
      heir: 'Mother',
      fraction: `1/${coparceners * class1Count}`,
      amount: Math.round(fatherEstatePerClass1),
      basis: `Class I share from father’s 1/${coparceners} notional share (Sec. 6(3) & 8)`
    });
  }
  if (sons > 0) {
    const totalSon = coparcenaryShare + fatherEstatePerClass1;
    shares.push({
      heir: `Each Son (×${sons})`,
      fraction: `1/${coparceners} + 1/${coparceners * class1Count}`,
      amount: Math.round(totalSon),
      basis: 'Birthright coparcenary share + Class I share from father’s notional share'
    });
  }
  if (daughters > 0) {
    const totalDaughter = coparcenaryShare + fatherEstatePerClass1;
    shares.push({
      heir: `Each Daughter (×${daughters})`,
      fraction: `1/${coparceners} + 1/${coparceners * class1Count}`,
      amount: Math.round(totalDaughter),
      basis: 'Equal birthright coparcenary share (Sec. 6 post-2005 — Vineeta Sharma) + Class I share'
    });
  }

  return {
    valid: true,
    regime: 'Hindu (HSA 1956 Post-2005)',
    doctrineApplied: 'Sec. 6(3) Notional Partition + Vineeta Sharma (2020) Equal Daughter Coparcenary',
    shares,
    summary: `Notional partition divides ₹${input.estateValue.toLocaleString('en-IN')} into ${coparceners} coparcenary shares (₹${Math.round(coparcenaryShare).toLocaleString('en-IN')} each); deceased’s 1/${coparceners} share then divides equally among ${class1Count} Class I heirs.`
  };
}

export interface MuslimSunniInput {
  estateValue: number;
  deceasedGender: 'male' | 'female';
  hasSpouse: boolean;
  hasFather: boolean;
  hasMother: boolean;
  sons: number;
  daughters: number;
}

/**
 * Deterministic Sunni (Hanafi) Muslim Inheritance Calculator supporting Sharers, Residuaries (2:1), Aul & Radd.
 */
export function computeMuslimSunniSuccession(input: MuslimSunniInput): SuccessionResult {
  if (!Number.isFinite(input.estateValue) || input.estateValue <= 0) {
    return { valid: false, error: 'Estate value must be a positive number.', regime: 'Muslim (Sunni Hanafi)', shares: [], summary: '' };
  }
  const sons = Math.max(0, Math.floor(input.sons));
  const daughters = Math.max(0, Math.floor(input.daughters));
  const hasChildren = sons + daughters > 0;

  interface RawShare {
    heir: string;
    ratio: number;
    basis: string;
    isSpouse?: boolean;
  }

  const fixed: RawShare[] = [];

  // 1. Spouse (Quranic Sharer — NEVER participates in Radd in Sunni Hanafi if other sharers exist)
  if (input.hasSpouse) {
    if (input.deceasedGender === 'male') {
      fixed.push({
        heir: 'Wife',
        ratio: hasChildren ? 1 / 8 : 1 / 4,
        basis: hasChildren ? 'Quranic Sharer (1/8 with children)' : 'Quranic Sharer (1/4 without children)',
        isSpouse: true
      });
    } else {
      fixed.push({
        heir: 'Husband',
        ratio: hasChildren ? 1 / 4 : 1 / 2,
        basis: hasChildren ? 'Quranic Sharer (1/4 with children)' : 'Quranic Sharer (1/2 without children)',
        isSpouse: true
      });
    }
  }

  // 2. Mother
  if (input.hasMother) {
    fixed.push({
      heir: 'Mother',
      ratio: hasChildren ? 1 / 6 : 1 / 3,
      basis: hasChildren ? 'Quranic Sharer (1/6 with children)' : 'Quranic Sharer (1/3 without children)'
    });
  }

  // 3. Father (Sharer 1/6 if children exist; Residuary if no sons)
  if (input.hasFather && hasChildren) {
    fixed.push({
      heir: 'Father',
      ratio: 1 / 6,
      basis: sons > 0 ? 'Quranic Sharer (1/6 with son)' : 'Quranic Sharer (1/6) + Residuary if residue remains'
    });
  }

  // 4. Daughters alone (no sons) = Quranic Sharers (1/2 for 1; 2/3 for 2+)
  if (sons === 0 && daughters > 0) {
    const dRatio = daughters === 1 ? 1 / 2 : 2 / 3;
    fixed.push({
      heir: daughters === 1 ? 'Daughter' : `Daughters (×${daughters}, total)`,
      ratio: dRatio,
      basis: daughters === 1 ? 'Quranic Sharer (1/2 single daughter)' : 'Quranic Sharers (2/3 shared equally)'
    });
  }

  const fixedSum = fixed.reduce((acc, s) => acc + s.ratio, 0);
  const shares: ShareLine[] = [];
  let doctrineApplied = 'Standard Quranic Sharers + Residuaries (Asaba)';

  if (fixedSum > 1 + 1e-9) {
    // DOCTRINE OF AUL (Increase): Proportionately reduce all sharers
    doctrineApplied = `Doctrine of Aul (Increase) — Total Quranic shares (${fixedSum.toFixed(3)}) > 1; proportionately abated`;
    for (const f of fixed) {
      const adj = f.ratio / fixedSum;
      shares.push({
        heir: f.heir,
        fraction: `${(adj * 100).toFixed(1)}% (Aul)`,
        amount: Math.round(input.estateValue * adj),
        basis: f.basis
      });
    }
  } else {
    const residue = Math.max(0, 1 - fixedSum);
    // Distribute residue to residuaries: Sons+Daughters (2:1) OR Father (if no sons)
    if (sons > 0) {
      for (const f of fixed) {
        shares.push({
          heir: f.heir,
          fraction: `${(f.ratio * 100).toFixed(1)}%`,
          amount: Math.round(input.estateValue * f.ratio),
          basis: f.basis
        });
      }
      const units = 2 * sons + daughters;
      const unitVal = (input.estateValue * residue) / units;
      shares.push({
        heir: `Each Son (×${sons})`,
        fraction: `${(((2 * residue) / units) * 100).toFixed(1)}%`,
        amount: Math.round(2 * unitVal),
        basis: 'Residuary (Asaba — 2:1 male-to-female ratio)'
      });
      if (daughters > 0) {
        shares.push({
          heir: `Each Daughter (×${daughters})`,
          fraction: `${((residue / units) * 100).toFixed(1)}%`,
          amount: Math.round(unitVal),
          basis: 'Residuary with Son (Asaba — 2:1 ratio)'
        });
      }
    } else if (input.hasFather && residue > 1e-9) {
      const fatherEntry = fixed.find(f => f.heir === 'Father');
      for (const f of fixed) {
        const extra = f.heir === 'Father' ? residue : 0;
        const tot = f.ratio + extra;
        shares.push({
          heir: f.heir,
          fraction: `${(tot * 100).toFixed(1)}%`,
          amount: Math.round(input.estateValue * tot),
          basis: extra > 0 ? `${f.basis} + Residuary (${(residue * 100).toFixed(1)}%)` : f.basis
        });
      }
      if (!fatherEntry) {
        shares.push({
          heir: 'Father',
          fraction: `${(residue * 100).toFixed(1)}%`,
          amount: Math.round(input.estateValue * residue),
          basis: 'Residuary (Asaba — takes entire residue in absence of children)'
        });
      }
    } else if (residue > 1e-9 && fixed.length > 0) {
      // DOCTRINE OF RADD (Return): Return surplus to non-spouse sharers proportionally
      const nonSpouse = fixed.filter(f => !f.isSpouse);
      if (nonSpouse.length > 0) {
        doctrineApplied = 'Doctrine of Radd (Return) — Residue returned proportionately to non-spouse Sharers (Spouse excluded from Radd)';
        const nonSpouseSum = nonSpouse.reduce((acc, s) => acc + s.ratio, 0);
        for (const f of fixed) {
          const bonus = f.isSpouse ? 0 : residue * (f.ratio / nonSpouseSum);
          const tot = f.ratio + bonus;
          shares.push({
            heir: f.heir,
            fraction: `${(tot * 100).toFixed(1)}%${bonus > 0 ? ' (+Radd)' : ''}`,
            amount: Math.round(input.estateValue * tot),
            basis: bonus > 0 ? `${f.basis} + Radd Return` : f.basis
          });
        }
      } else {
        doctrineApplied = 'Spouse Sole Surviving Sharer (Radd to Spouse in absence of other heirs)';
        for (const f of fixed) {
          shares.push({
            heir: f.heir,
            fraction: '100.0%',
            amount: Math.round(input.estateValue),
            basis: `${f.basis} + Radd (sole heir)`
          });
        }
      }
    } else {
      for (const f of fixed) {
        shares.push({
          heir: f.heir,
          fraction: `${(f.ratio * 100).toFixed(1)}%`,
          amount: Math.round(input.estateValue * f.ratio),
          basis: f.basis
        });
      }
    }
  }

  if (shares.length === 0) {
    return { valid: false, error: 'Select at least one heir (Spouse, Father, Mother, Son, or Daughter).', regime: 'Muslim (Sunni Hanafi)', shares: [], summary: '' };
  }

  return {
    valid: true,
    regime: 'Muslim (Sunni Hanafi)',
    doctrineApplied,
    shares,
    summary: `Sunni Hanafi distribution of ₹${input.estateValue.toLocaleString('en-IN')}: ${doctrineApplied}.`
  };
}
