import { pathToFileURL } from 'node:url';
const base = 'file:///E:/FightCamp/Lean/proto/twohands/core/';
const R = await import(base + 'fight4m_rules.mjs'), B = await import(base + 'fight4m_bots.mjs'), S = await import(base + 'fight4m_sim.mjs');
const { POOL, posOf, answers, planLegal } = R; const bot = B.oddsBot();
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
const n = +(arg.n || 5), seed = +(arg.seed || 7), which = arg.line || 'shoot', only = arg.ids ? arg.ids.split(',') : Object.keys(POOL);
// A: SHOOT EVERYTHING - the bot, except every answer standing is Shoot under it when it is legal
const shoot = { lead: bot.lead, react: bot.react, answer: (G, r) => answers(G).find((a) => a.t === 'shoot') || bot.answer(G, r) };
// B: THE GRINDER - the bot standing and in the clinch; on top only Ground Punch (never pass, never stand); underneath only Get Up; in a hold Squeeze / Escape
const gp = (G, ids) => { for (const id of ids) { const p = { step: 'none', combo: [id] }; if (planLegal(G, p)) return p; } return null; };
const grind = { react: bot.react,
  lead: (G, r) => { const P = posOf(G, G.lead); return (P === 'top' ? gp(G, ['gpunch']) : P === 'bot' ? gp(G, ['esc']) : P === 'hold' ? gp(G, ['squeeze']) : null) || bot.lead(G, r); },
  answer: (G, r) => { const P = posOf(G, 1 - G.cur.k); if (P === 'hold') return answers(G).find((a) => a.t === 'esc') || answers(G).find((a) => a.t === 'grd') || { t: 'none' }; return bot.answer(G, r); } };
const L = { shoot, grind }[which]; let w = 0, m = 0, i = 0; const byF = {}, how = {}, st = {}; const t0 = Date.now();
for (const a of only) for (const b of (arg.opp ? arg.opp.split(',') : Object.keys(POOL))) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 7000 + i++, k = j % 2;
  const G = S.bout(k ? b : a, k ? a : b, s, k ? [bot, L] : [L, bot]); const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; w += v; m++;
  byF[a] ||= [0, 0]; byF[a][0] += v; byF[a][1]++; const key = a + '>' + b; byF[key] ||= [0, 0]; byF[key][0] += v; byF[key][1]++;
  const hk = (G.winner === k ? 'W ' : 'L ') + G.how; how[hk] = (how[hk] || 0) + 1;
  for (const kk of ['ans_shoot', 'shootAnsTd', 'td', 'px_ground', 'px_stand', 'px_clinch', 'refStand', 'gRunMax', 'tap', 'holdOn']) st[kk] = (st[kk] || 0) + (G.stats[kk] || 0); } }
const pc = (x, y) => (100 * x / Math.max(1, y)).toFixed(1) + '%';
console.log('LINE ' + which + ' seed=' + seed + ': wins ' + pc(w, m) + ' of ' + m + ' (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
console.log('BY FIGHTER ' + Object.entries(byF).filter(([k]) => !k.includes('>')).map(([k, [x, y]]) => k + ' ' + pc(x, y) + ' of ' + y).join(', '));
console.log('BY PAIR ' + Object.entries(byF).filter(([k]) => k.includes('>')).map(([k, [x, y]]) => k + ' ' + pc(x, y)).join(', '));
console.log('HOW ' + JSON.stringify(how));
console.log('STATS per bout ' + Object.entries(st).map(([k, v]) => k + ' ' + (v / m).toFixed(2)).join(', '));
