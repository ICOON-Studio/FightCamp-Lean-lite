// V15MIX1 arms. MIX = v14 + the v15g final (Guard 3 on the whole body, at most 1 off a hit, takedowns +2 harder, Boxer Accuracy 5)
// + the v15s final (the four meters at SIGNATURE1's numbers). Tuning arms change ONE number each and are listed after MIX:
// MIX+G2. A+B merges left to right; a "drop" removes a fighter patch.
import { readJson } from '../v14/content14.mjs';
import { buildV15, contentV15From } from './content15.mjs';

const G = () => readJson('rules_v15g.json'), S = () => readJson('rules_v15s.json');
export const BASE_G = () => ({ rules: G().rules, patches: G().content.patches });
export const BASE_S = () => ({ rules: S().rules });
export const ARMS15 = {
  MIX: { rules: {}, why: 'the two finals together: GUARD3 (rules_v15g.json) + the four meters (rules_v15s.json)' },
  // one-number tuning arms (the knobs the two results name)
  G2: { rules: { guardPool: 2 }, why: 'the Guard holds 2, not 3' },
  GC1: { rules: { guardCtrl: 1 }, why: 'a takedown / submission into a Guard is 1 harder, not 2' },
  BOXA4: { rules: {}, drop: ['BOXA5'], why: 'the Boxer\'s Accuracy back to 4 (BOXA5 dropped)' },
  CMB0: { rules: { comboCarry: 0 }, why: 'the Combo chain ends with his turn (does not carry)' },
  CHOP3: { rules: { chopAt: 3 }, why: 'Chop taxes from 3, not 2' },
  CTL3: { rules: { ctlDrainAt: 3 }, why: 'the Control drain starts at 3, not 2' },
  STALL0: { rules: { ctlStall: 0 }, why: 'the referee does not wait longer for Control' },
  CHOPC2: { rules: { chopCost: 2 }, why: 'from Chop 2 his steps and slips cost 2 more breath, not 1' },
  THR2X: { rules: { thrNoCover: 0 }, why: 'Basic Cover may answer the full-threat submission' },
  THRD1: { rules: { thrDouble: 1 }, why: 'the full-threat submission does not gain double' },
  SIGW0: { rules: { sigW: 0 }, why: 'the bots ignore a held meter (diagnostic)' },
  // the controls on this instrument (the two halves alone, same seeds)
  GONLY: { rules: { sigCombo: 0, sigChop: 0, sigControl: 0, sigThreat: 0 }, why: 'the Guard alone (v15g), every meter off' },
  SONLY: { rules: { guardPool: 0, guardPerHit: 0, guardCtrl: 0 }, drop: ['BOXA5'], why: 'the meters alone (v15s), no Guard, Boxer Accuracy 4' },
};
export function arm15(name, extra = {}) {
  let keys = {}, patches = [...BASE_G().patches];
  for (const p of name.split('+')) {
    const a = ARMS15[p];
    if (!a) throw new Error('unknown arm ' + p);
    keys = { ...keys, ...a.rules };
    for (const x of a.patches || []) if (!patches.includes(x)) patches.push(x);
    for (const x of a.drop || []) patches = patches.filter((y) => y !== x);
  }
  const rules = { ...BASE_G().rules, ...BASE_S().rules, ...keys, ...extra };
  return { keys: { ...keys, ...extra }, rules, patches };
}
export const armContent = (name, extra = {}) => { const a = arm15(name, extra); return contentV15From(buildV15(a.rules, a.patches), a.rules); };
