// GUARDPOOL1 arms: each = v14 (rules_v14.json + content_v14.json) + v15g rule keys. A+B merges. Values chosen by GUARDPOOL1.
// The designers' variants: A (Arena / Ludo) a Guard answer, whole body or one zone; B (Fable) a passive Guard on unanswered
// hits; C (Ziva) answers cost breath; D Basic Cover becomes a small Guard.
import { content15, rulesV14 } from './content15.mjs';

export const ARMS15 = {
  V14: { rules: {}, why: 'v14 as it is (the control)' },
  A3: { rules: { guardPool: 3 }, why: 'A: a Guard answer of 3 on the whole body (Basic Cover and the specialists stay)' },
  A4: { rules: { guardPool: 4 }, why: 'A: a Guard answer of 4 on the whole body' },
  A5: { rules: { guardPool: 5 }, why: 'A: a Guard answer of 5 on the whole body' },
  AZ5: { rules: { guardZonePool: 5 }, why: 'A: a Guard answer of 5 on one zone (head, body or legs)' },
  AZ6: { rules: { guardZonePool: 6 }, why: 'A: a Guard answer of 6 on one zone' },
  B2: { rules: { guardPassive: 2 }, why: 'B: a passive Guard of 2 every enemy turn on the hits you did not answer' },
  B1: { rules: { guardPassive: 1 }, why: 'B: a passive Guard of 1' },
  C: { rules: { rxBreathSpec: 1, rxBreathGuard: 1, rxBreathCover: 0 }, why: 'C: an answer costs breath: Guard 1, specialist 1, Basic Cover 0' },
  D2: { rules: { coverGuard: 2 }, why: 'D: Basic Cover becomes a Guard of 2 on the whole body (no contest)' },
  D3: { rules: { coverGuard: 3 }, why: 'D: Basic Cover becomes a Guard of 3' },
  D4: { rules: { coverGuard: 4 }, why: 'D: Basic Cover becomes a Guard of 4 (= A with Basic Cover replaced)' },
  // GUARDPOOL1's own lever: a cap on what the Guard soaks from any one hit (many small hits drain it, one big shot only dents it)
  A2: { rules: { guardPool: 2 }, why: 'A: a Guard answer of 2 on the whole body' },
  H1: { rules: { guardPerHit: 1 }, why: 'the Guard soaks at most 1 point of any one hit' },
  H2: { rules: { guardPerHit: 2 }, why: 'the Guard soaks at most 2 points of any one hit' },
  GC1: { rules: { guardCtrl: 1 }, why: 'a control attack into a whole-body Guard loses 1 control and uses one point' },
  GC2: { rules: { guardCtrl: 2 }, why: 'a control attack into a whole-body Guard loses 2 control and uses one point' },
  BOXP5: { rules: {}, patches: ['BOXP5'], why: 'the Boxer hits harder: Power 4 -> 5' },
  BOXA5: { rules: {}, patches: ['BOXA5'], why: 'the Boxer is more accurate: Accuracy 4 -> 5' },
  CALL: { rules: { rxBreathSpec: 1, rxBreathGuard: 1, rxBreathCover: 1 }, why: 'every answer costs 1 breath (specialist, Guard and Basic Cover alike)' },
  CW1: { rules: { coverMinus: 1 }, why: 'Basic Cover contests 1 weaker (MMACORE4 key coverMinus, off in v14)' },
  AZ4: { rules: { guardZonePool: 4 }, why: 'A: a Guard answer of 4 on one zone' },
};
export function arm15(name, extra = {}) {
  let keys = {};
  const patches = [];
  for (const p of name.split('+')) { const a = ARMS15[p]; if (!a) throw new Error('unknown arm ' + p); keys = { ...keys, ...a.rules }; for (const x of a.patches || []) if (!patches.includes(x)) patches.push(x); }
  return { keys: { ...keys, ...extra }, rules: { ...rulesV14(), ...keys, ...extra }, patches };
}
export const armContent = (name, extra = {}) => { const a = arm15(name, extra); return content15(a.keys, a.patches); };
