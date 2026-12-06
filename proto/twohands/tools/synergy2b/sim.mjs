// SYNERGY2B shared harness (S603): SYNERGY2A's population, spec parser and bout loop (copied from tools/synergy2a/synergy2a_probe.mjs,
// which runs on import), with the answer switches as spec letters. <spec>: off | letters P D C (the effects) O F L S (stances), '+pay',
// then @tune=value,...   The answer switches (all 0 = SYNERGY2A): pkIn, pkCover (Picked Apart), daLead, daCrit, daClinch (Dead Arm),
// coSide (Cut Off) - set with @, e.g. C@fxCoGap=2,coSide=25.
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, planLegal, rngOf, TUNE, CARDS } from '../../core/fight4_rules.mjs';
export const IDS = ['silk', 'iron', 'ghost'], STYLE = { silk: 'out', iron: 'press', ghost: 'counter' }, PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b])).filter(([a, b]) => a !== b);
export const SW = { P: { fxPicked: 1 }, D: { fxDeadArm: 1 }, C: { fxCutOff: 1 }, O: { stance: 1, stOpen: 10 }, F: { stance: 1, stOutside: 10 }, L: { stance: 1, stLiver: 10 }, S: { stance: 1, stOpen: 10, stSparred: 1 } };
export const PAY = { syPay: 1, mkCap: 2, mkDecay: 0, mkClean: 0 }, BASE = { ...TUNE };
export function applySpec(spec) { for (const k of Object.keys(TUNE)) TUNE[k] = BASE[k]; const [head, over] = spec.split('@'), [arm, pay] = head.split('+'), set = {};
  if (arm !== 'off') for (const ch of arm) { if (!SW[ch]) throw new Error('arm ' + spec); Object.assign(set, SW[ch]); } if (pay === 'pay') Object.assign(set, PAY); else if (pay) throw new Error('arm ' + spec);
  for (const kv of (over || '').split(',').filter(Boolean)) { const [k, v] = kv.split('='); if (!(k in TUNE)) throw new Error('no TUNE.' + k); set[k] = +v; }
  Object.assign(TUNE, set); return set; }
export const stanceOf = (G, j) => { if (j % 4 === 1) G.f[0].stance = 'southpaw'; if (j % 4 === 3) G.f[1].stance = 'southpaw'; for (const f of G.f) if (f.stance !== 'southpaw' && Math.floor(j / 4) % 2 === 0) f.sparredSouthpaws = 1; };
export const withFoot = (bot) => (TUNE.stOutside ? { ...bot, lead: (G, r) => { const p = bot.lead(G, r); const q = { ...p, out: 1 }; return p.combo.some((id) => CARDS[id].hand === 'rear') && planLegal(G, q) ? q : p; } } : bot);
// one decision of the bout loop (the driver of every probe); stop(G) = true pauses before the decision (a branch point)
export function step(G, bots, r) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k]));
  else if (G.phase === 'react') react(G, bots[G.win.who].react(G, r[G.win.who])); else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); } else throw new Error('stuck in ' + G.phase); }
export function play(G, bots, r, stop) { let n = 0; while (!G.over && n++ < 8000) { if (stop && stop(G)) return G; step(G, bots, r); } if (!G.over && !(stop && stop(G))) throw new Error('bout did not end'); return G; }
export function bout(a, b, seed, bots, j) { const G = newGame(a, b, seed), r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)]; stanceOf(G, j); bots = bots.map(withFoot); return play(G, bots, r); }
export const early = (G) => !String(G.how).startsWith('the judges');
