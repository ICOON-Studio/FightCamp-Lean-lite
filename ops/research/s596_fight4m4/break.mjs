// MMACRIT3-A break.mjs (E:/FightCamp/wt_tmp/MMACRIT3/break.mjs), copied by FIGHT4MMA4 with a tune= argument

import { posOf, planLegal, POOL } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_rules.mjs';
import { oddsBot } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_bots.mjs';
import { bout } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_sim.mjs';
import { TUNE, CARDS } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_rules.mjs';
import { BOT } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('=')));
// FIGHT4MMA4 copy of MMACRIT3-A's break.mjs: tune=bot.plan:0 etc. as in fight4m_sim
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else if (k.includes('.')) { const [id, f] = k.split('.'); CARDS[id][f] = +v; } else TUNE[k] = +v; }
const seed = +(arg.seed || 41), reps = +(arg.reps || 10), level = +(arg.level || 1);
const fair = oddsBot(level);
const tryPlans = (G, combos) => { for (const combo of combos) for (const pre of [[], ['in'], ['back'], ['in', 'in']]) { const p = { step: pre[0] || 'none', combo, mv: [pre, ...combo.map(() => [])] }; if (planLegal(G, p)) return p; } return null; };
// LINE 1 "pullsub": the submission man's first line - jab + Pull Guard (or bare pull) every standing lead; from the bottom Triangle every time
// (it scores 1 even when it fails and keeps his Guard), else Frame, else Reverse; in a hold Squeeze. Everything else the bot.
const pullsub = { answer: fair.answer, react: fair.react,
  lead: (G, r) => { const P = posOf(G, G.lead);
    const p = P === 'stand' ? tryPlans(G, [['jab', 'pull'], ['pull']]) : P === 'bot' ? tryPlans(G, [['gsub'], ['frame'], ['sweep']]) : P === 'hold' ? tryPlans(G, [['squeeze']]) : null;
    return p || fair.lead(G, r); } };
// LINE 2 "holdhit": the bot everywhere, but once he has a hold he never squeezes: Hold and Hit every lead (keeps the lead, cannot be Defended, never loosens).
const holdhit = { answer: fair.answer, react: fair.react,
  lead: (G, r) => (posOf(G, G.lead) === 'hold' && tryPlans(G, [['hhit']])) || fair.lead(G, r) };
const ids = Object.keys(POOL); let i = 0;
const run = (name, agent, who) => { let w = 0, m = 0, holdEx = 0, holds = 0, how = {}; const byP = {};
  for (const a of who) for (const b of ids) { if (a === b) continue; for (let j = 0; j < reps; j++) { const s = seed * 5000 + i++, k = j % 2;
    const G = bout(k ? b : a, k ? a : b, s, k ? [fair, agent] : [agent, fair]); const v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0;
    w += v; m++; byP[a + '>' + b] ||= [0, 0]; byP[a + '>' + b][0] += v; byP[a + '>' + b][1]++; holds += G.stats['holdBy' + k] || 0; holdEx += G.stats.leadIn_hold_hhit || 0;
    if (G.winner === k) how[G.how] = (how[G.how] || 0) + 1; } }
  const pc = (x, y) => (100 * x / y).toFixed(1) + '%';
  console.log(name + ' seed=' + seed + ' L' + level + ': wins ' + pc(w, m) + ' of ' + m + ' | holds by him a bout ' + (holds / m).toFixed(2) + ', Hold and Hit leads a bout (both men) ' + (holdEx / m).toFixed(2) + ' | wins by ' + JSON.stringify(how) + ' | ' + Object.entries(byP).map(([k, [x, y]]) => k + ' ' + pc(x, y)).join(', ')); };
const what = (arg.what || 'pullsub,holdhit,ctrl').split(',');
if (what.includes('ctrl')) run('CONTROL bot-vine', fair, ['vine']);
if (what.includes('pullsub')) run('LINE pullsub (vine)', pullsub, ['vine']);
if (what.includes('holdhit')) run('LINE holdhit (all four)', holdhit, ids);
if (what.includes('holdhitv')) run('LINE holdhit (vine)', holdhit, ['vine']);
