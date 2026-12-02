// RUNDESIGN2 cell table: every (you, him, his level, your hand, his camp drill, your head at the bell) the road can deal,
// measured with real bouts of the house bot (both corners, sides alternated). Usage: node cells2.mjs <you> <n> > cells_<you>.jsonl
// One JSON line a cell: counts of SW (stoppage win) DW (decision win) D DL SL (stoppage loss), each split by "hurt" (head
// under 80% at the end), and the damage landed per card (the best punch his camp drills next).
import { fighter, bout } from './lib2.mjs';
import { rngOf } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4_rules.mjs';
const ATTR = ['power', 'speed', 'timing', 'defence', 'chin', 'cardio'];
function opp(rng, id, lvl) { const add = {}, k = Math.abs(lvl), sg = Math.sign(lvl), pool = [...ATTR]; for (let i = 0; i < k; i++) { const j = Math.floor(rng() * pool.length); add[pool[j]] = (add[pool[j]] || 0) + sg; pool.splice(j, 1); } return fighter(id, { add }); }
export const HANDS = { silk: { base: ['stiff', 'check'], over: ['stiff', 'check', 'over'], rhook: ['stiff', 'check', 'rhook'], both: ['stiff', 'check', 'over', 'rhook'] },
  ghost: { base: ['rhook', 'bhook'], over: ['rhook', 'bhook', 'over'] }, iron: { base: ['over', 'upper', 'bhook'], def: ['over', 'upper', 'bhook'] } };
const ADD = { iron: { def: { defence: 1 } } };   // Iron's own LEARN: HEAD MOVEMENT, +1 defence for the road (his cards do nothing for him, ROADCRIT1 A)
const you = process.argv[2], N = +(process.argv[3] || 60), RATE = +(process.argv[4] || 0.6);
const others = ['silk', 'iron', 'ghost'].filter((x) => x !== you);
function run(him, lvl, hand, head, drill) { const C = { you, him, lvl, hand, head, drill: drill || '', n: N, SW: [0, 0], DW: [0, 0], D: [0, 0], DL: [0, 0], SL: [0, 0], byCard: {}, drilled: 0 }; const t = Date.now();
  for (let s = 1; s <= N; s++) { const seed = 7000 + s + 1000 * (lvl + 3); const r = bout(fighter(you, { cards: HANDS[you][hand], add: (ADD[you] || {})[hand] }), opp(rngOf(seed * 3 + 1), him, lvl), seed, { head, drill: drill ? { id: drill, rate: RATE } : null });
    const cls = r.win === 1 ? (r.stopWin ? 'SW' : 'DW') : r.win === 0 ? (r.stopLoss ? 'SL' : 'DL') : 'D'; C[cls][r.headEnd < 0.8 ? 1 : 0]++; C.drilled += r.drilled;
    for (const [k, v] of Object.entries(r.byCard)) C.byCard[k] = (C.byCard[k] || 0) + v; }
  C.sec = Math.round((Date.now() - t) / 1000); console.log(JSON.stringify(C)); return C; }
// mode camp (node cells2.mjs <you> <n> <rate> camp): HIS CAMP as +1 defence for him (the drilled answer measured ~0, see RUNDESIGN2_RESULT)
if (process.argv[5] === 'camp') { for (const him of others) for (const hand of Object.keys(HANDS[you])) for (const lvl of [0, 1]) { const C = { you, him, lvl, hand, head: 1, drill: 'def', n: N, SW: [0, 0], DW: [0, 0], D: [0, 0], DL: [0, 0], SL: [0, 0], byCard: {}, drilled: 0 };
    for (let s = 1; s <= N; s++) { const seed = 7000 + s + 1000 * (lvl + 3); const H = opp(rngOf(seed * 3 + 1), him, lvl); H.a.defence += 1; const r = bout(fighter(you, { cards: HANDS[you][hand], add: (ADD[you] || {})[hand] }), H, seed, {});
      const cls = r.win === 1 ? (r.stopWin ? 'SW' : 'DW') : r.win === 0 ? (r.stopLoss ? 'SL' : 'DL') : 'D'; C[cls][r.headEnd < 0.8 ? 1 : 0]++; }
    console.log(JSON.stringify(C)); } console.log('CAMP_DONE', you); process.exit(0); }
// mode extra: SPAR (+1 defence for this bout) and the LEARN skills of the two styles no card helps (Iron FOOTWORK +1 speed, Ghost POWER +1 power)
if (process.argv[5] === 'extra') { const LH = { silk: ['base', 'over'], iron: ['base', 'spd'], ghost: ['base', 'pow'] }[you], XADD = { spd: { speed: 1 }, pow: { power: 1 } };
  for (const him of others) for (const hand of LH) for (const sp of [0, 1]) for (const lvl of [0, 1]) { if (!sp && hand === 'base') continue; const C = { you, him, lvl, hand, head: 1, drill: '', spar: sp, n: N, SW: [0, 0], DW: [0, 0], D: [0, 0], DL: [0, 0], SL: [0, 0], byCard: {}, drilled: 0 };
    for (let s = 1; s <= N; s++) { const seed = 7000 + s + 1000 * (lvl + 3); const add = { ...(XADD[hand] || {}) }; if (sp) add.defence = (add.defence || 0) + 1;
      const r = bout(fighter(you, { cards: HANDS[you][hand] || HANDS[you].base, add }), opp(rngOf(seed * 3 + 1), him, lvl), seed, {});
      const cls = r.win === 1 ? (r.stopWin ? 'SW' : 'DW') : r.win === 0 ? (r.stopLoss ? 'SL' : 'DL') : 'D'; C[cls][r.headEnd < 0.8 ? 1 : 0]++; }
    console.log(JSON.stringify(C)); } console.log('EXTRA_DONE', you); process.exit(0); }
// mode extra2: SPAR as the attribute each style's sparring sharpens for one bout (Iron ROADWORK +1 cardio, Ghost +1 speed) and Iron's LEARN CHIN (+1 chin)
if (process.argv[5] === 'extra2') { const J = you === 'iron' ? [['base', 2, { cardio: 1 }], ['chn', 0, { chin: 1 }]] : [['base', 2, { speed: 1 }]];
  for (const him of others) for (const [hand, sp, add] of J) for (const lvl of [0, 1]) { const C = { you, him, lvl, hand, head: 1, drill: '', spar: sp, n: N, SW: [0, 0], DW: [0, 0], D: [0, 0], DL: [0, 0], SL: [0, 0], byCard: {}, drilled: 0 };
    for (let s = 1; s <= N; s++) { const seed = 7000 + s + 1000 * (lvl + 3); const r = bout(fighter(you, { cards: HANDS[you].base, add }), opp(rngOf(seed * 3 + 1), him, lvl), seed, {});
      const cls = r.win === 1 ? (r.stopWin ? 'SW' : 'DW') : r.win === 0 ? (r.stopLoss ? 'SL' : 'DL') : 'D'; C[cls][r.headEnd < 0.8 ? 1 : 0]++; }
    console.log(JSON.stringify(C)); } console.log('EXTRA2_DONE', you); process.exit(0); }
const best = (C) => Object.entries(C.byCard).sort((a, b) => b[1] - a[1])[0][0];
for (const him of others) for (const hand of Object.keys(HANDS[you])) for (const lvl of [-2, -1, 0, 1, 2]) { const C = run(him, lvl, hand, 1, null); run(him, lvl, hand, 1, best(C)); }
for (const him of others) for (const head of [0.9, 0.8]) run(him, 0, 'base', head, null);
console.log('CELLS_DONE', you);
