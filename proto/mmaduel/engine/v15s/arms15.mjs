// SIGNATURE1 arms: each = the v14 final (rules_v14.json + content_v14.json) + the signature keys. Every switch is off in the
// base, so an arm turns on exactly the meters it names. A+B merges; --extra JSON overrides (numbers, sigMask for the mirror test).
import { loadRulesV14 } from '../v14/content14.mjs';

// the signature keys (rules_v15s.json describes each once); the switches default OFF
export const SIG_DEFAULTS = {
  sigCombo: 0, comboMax: 3, comboDmg: 1, comboCarry: 0, comboRhythm: 0,
  sigChop: 0, chopMax: 3, chopAt: 2, chopCost: 1, chopStack: 0, chopKick: 0, chopBreak: 0, chopFrom: 0, chopHis: 0, chopRec: 0,
  sigControl: 0, ctlMax: 3, ctlStep: 1, ctlCostMax: 2, ctlDrain: 0, ctlDrainAt: 2, ctlClear: 2, ctlBreak: 1, ctlGuard: 0, ctlStall: 0, ctlStallAt: 2,
  sigThreat: 0, thrMax: 3, thrDouble: 2, thrNoCover: 1, thrPull: 0,
  sigW: 1,
};
export const ARMS15 = {
  V14: { rules: {}, why: 'the v14 final as it is (no meter)' },
  COMBO: { rules: { sigCombo: 1 }, why: 'Pressure Boxer: combo chain' },
  CHOP: { rules: { sigChop: 1 }, why: 'Range Kickboxer: Chop' },
  CONTROL: { rules: { sigControl: 1 }, why: 'Chain Wrestler: Control' },
  THREAT: { rules: { sigThreat: 1 }, why: 'BJJ Technician: submission threat' },
  ALL4: { rules: { sigCombo: 1, sigChop: 1, sigControl: 1, sigThreat: 1 }, why: 'all four meters' },
  // SIGNATURE1's tuned numbers (from the mirror screening, docs/SIGNATURE1_RESULT.md) - list after the meters: COMBO+T
  T: { rules: { comboCarry: 1, chopAt: 1, chopHis: 1, chopRec: 1, ctlDrain: 1, ctlDrainAt: 1, thrMax: 2, thrPull: 1 }, why: 'the tuned numbers: chain carries; Chop line 1 with his kicks and recovery taxed; Ride drain from Control 1; threat cap 2, a guard pull and a sub count' },
  CHOPK: { rules: { chopFrom: 1, chopAt: 2, chopHis: 0, chopRec: 1 }, why: 'Chop alternative: any landed kick builds it, line 2, steps / slips and recovery taxed' },
  S1: { rules: { thrMax: 3, ctlDrainAt: 2, ctlStall: 1 }, why: 'final trims: threat cap 3; Ride drain from Control 2; from Control 2 the referee waits one more turn' },
  // variants (listed after a meter)
  CARRY: { rules: { comboCarry: 1 }, why: 'the chain carries into his next turn (broken by a miss, a stop or the bell)' },
  RHYTHM: { rules: { comboRhythm: 1 }, why: 'a full chain at the end of his turn = +1 point next turn (Fable: Rhythm)' },
  KICK: { rules: { chopKick: 1 }, why: 'at the Chop line your leg kicks cost 1 breath less (Arena)' },
  DRAIN: { rules: { ctlDrain: 1 }, why: 'Control 2+: while under he loses 1 breath at the start of his turn (Fable: Ride)' },
  NODOUBLE: { rules: { thrDouble: 1 }, why: 'the threat payoff only blocks Basic Cover (no double progress)' },
  COVEROK: { rules: { thrNoCover: 0 }, why: 'the threat payoff only doubles progress (Basic Cover may answer)' },
};
export const BASE15 = () => ({ ...loadRulesV14().rules, ...SIG_DEFAULTS });
export function arm15(name, extra = {}) {
  let rules = {};
  for (const p of name.split('+')) {
    const a = ARMS15[p];
    if (!a) throw new Error('unknown arm ' + p);
    rules = { ...rules, ...a.rules };
  }
  return { rules: { ...BASE15(), ...rules, ...extra } };
}
