// MMACORE4 arms: each lever = ALL3_SPEC (MMACORE3's best arm) + one rule flag, default off in v12. Values chosen here.
export const ALL3_SPEC = { narrow: true, readStakes: 2, stakesSpecOnly: true, drawPerAct: 2, hpScale: 0.6667, stallBoth: true, subMax: 3 };
const L = (x) => ({ ...ALL3_SPEC, ...x });
export const ARMS = {
  ALL3_SPEC: { rules: ALL3_SPEC },
  // family 1: the ? strip
  COVERCAP: { rules: L({ coverCap: true }), why: 'Basic Cover is PARTIAL at best' },
  COVER1: { rules: L({ coverPerRound: 1 }), why: 'Basic Cover once a round' },
  COVERWEAK: { rules: L({ coverMinus: 2 }), why: 'Basic Cover contests at -2' },
  SPECX: { rules: L({ specBonus: 2 }), why: 'a specialist +2 against its own family' },
  MISFIT: { rules: L({ misfitPunish: 2 }), why: 'a specialist that does not fit: +2 damage / +2 control to the attack' },
  READS2: { rules: L({ reads0: 2, readsPerRound: 2, readsMax: 3 }), why: 'Reads: start 2, +2 a round, hold 3' },
  TELLBAND: { rules: L({ tellBand: true }), why: 'the tell also names the target band (head / body / legs / grapple)' },
  STAKE3: { rules: L({ readStakes: 3 }), why: 'the Read payoff hits back 3' },
  STAKE4: { rules: L({ readStakes: 4 }), why: 'the Read payoff hits back 4' },
  // family 1, second round (structural, after the first eight moved the oracle 4 points at most)
  TELLHIDE: { rules: L({ tellHide: true }), why: 'the ? shows attack or not, never the timing class (the owner\'s ?-strip: attack or not, then which)' },
  SPECCOUNTER: { rules: L({ specCounter: 2 }), why: 'a FULL by a fitting specialist card hits back 2, Read or not' },
  SPECCOUNTER3: { rules: L({ specCounter: 3 }), why: 'a FULL by a fitting specialist card hits back 3, Read or not' },
  SPECCOUNTER1: { rules: L({ specCounter: 1 }), why: 'a FULL by a fitting specialist card hits back 1, Read or not' },
  // the ? strip candidate (the four that stack: no single one moved the oracle more than 4)
  STRIP: { rules: L({ tellHide: true, specCounter: 2, reads0: 2, readsPerRound: 2, readsMax: 3, readStakes: 3 }), why: 'TELLHIDE + SPECCOUNTER + READS2 + STAKE3' },
  STRIP1: { rules: L({ tellHide: true, specCounter: 1, reads0: 2, readsPerRound: 2, readsMax: 3, readStakes: 3 }), why: 'STRIP with the counter at 1' },
  // the final candidate's rule flags (decks: content_v13.json, patches in v13/final.mjs)
  FINAL: { rules: L({ tellHide: true, specCounter: 1, reads0: 2, readsPerRound: 2, readsMax: 3, readStakes: 4, mustScore: true, boutTiebreak: true }), why: 'STRIP1 + STAKE4 + MUSTSCORE_TB' },
  FINAL3: { rules: L({ tellHide: true, specCounter: 1, reads0: 2, readsPerRound: 2, readsMax: 3, readStakes: 4, mustScore: true, boutTiebreak: true, initiative: 'pair' }), why: 'FINAL + the order inside a round alternates (A B B A A B B A)' },
  // family 2: draws
  MUSTSCORE: { rules: L({ mustScore: true }), why: 'a 10-10 round only when damage, control and momentum are all level' },
  MUSTSCORE_TB: { rules: L({ mustScore: true, boutTiebreak: true }), why: 'must-score + a level bout goes to damage, then control' },
};
export function armRules(name, extra = {}) {
  if (!ARMS[name] && !name.includes('+')) throw new Error('unknown arm ' + name);
  // a combination: A+B+C merges the flags of each arm over ALL3_SPEC
  const parts = name.split('+');
  let r = { ...ALL3_SPEC };
  for (const p of parts) { if (!ARMS[p]) throw new Error('unknown arm ' + p); r = { ...r, ...ARMS[p].rules }; }
  return { ...r, ...extra };
}
