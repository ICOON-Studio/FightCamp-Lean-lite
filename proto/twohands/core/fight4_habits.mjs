// FIGHT4 habits (S588): the plays Claude found in his own bout (ops/research/FIGHT4_PLAY_S587.md), each as ONE habit laid
// over the level-1 odds bot, against the plain level-1 bot. The style table cannot see these: the bot weighs one exchange,
// and each of these pays in the NEXT one. A habit far over 50% is a hole the bot does not use (and a player will);
// far under 50% it is a trap. The bar for a rule change: every habit 42-58% overall and for each fighter who can use it.
//   node proto/twohands/core/fight4_habits.mjs [n=20] [seed=30] [tune=k:v,...] [only=clinchClose,saver] [ids=silk,iron]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, answers, planLegal, reaches, POOL, CARDS, TUNE, rngOf, dist } from './fight4_rules.mjs';
import { oddsBot, BOT } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
const n = +(arg.n || 20), seed = +(arg.seed || 30), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), base = oddsBot(1), t0 = Date.now();   /* opp=<habit>: the other corner plays that habit instead of the plain bot */
const me = (G) => 1 - G.cur.k, has = (G, t, zone) => answers(G).find((a) => a.t === t && (!zone || a.zone === zone));
const over = (o) => ({ lead: base.lead, answer: base.answer, react: base.react, ...o });
const cut = (p, n) => ({ step: p.step, combo: p.combo.slice(0, n), ...(p.mv ? { mv: [...p.mv.slice(0, n), []] } : {}), ...(p.guard ? { guard: 1 } : {}) });   /* the first n punches of a plan, with the moves before them (TUNE.moves) */

export const HABITS = {
  // he ties up every time the other man is at Close and he is the faster man (the break gives him the lead): Claude did it 4 times, 3 held
  clinchClose: over({ answer: (G, r) => { const k = me(G); return (dist(G) <= 1 && G.f[k].a.speed > G.f[1 - k].a.speed && has(G, 'clinch')) || base.answer(G, r); } }),
  // he ties up at Close whoever is faster
  clinchAny: over({ answer: (G, r) => (dist(G) <= 1 && has(G, 'clinch')) || base.answer(G, r) }),
  // he reads the first punch: slip a straight one, roll under a hook, and always takes the counter
  readLine: over({ answer: (G, r) => { const c = CARDS[G.cur.combo[0]]; return (c.line === 'straight' ? has(G, 'slip') : c.line === 'hook' ? has(G, 'roll') : has(G, 'block', 'head')) || base.answer(G, r); },
    react: (G, r) => (G.win.kind === 'counter' ? G.win.opts[0] : base.react(G, r)) }),
  // he blocks where the first punch goes, every time (defending costs 1 and comes back)
  blockFirst: over({ answer: (G, r) => has(G, 'block', CARDS[G.cur.combo[0]].zone) || base.answer(G, r) }),
  // he never leads with more than two punches and takes a breath at 4 stamina or less
  saver: over({ lead: (G, r) => { const f = G.f[G.lead]; if (f.st <= 4) return { step: 'none', combo: [] }; const p = base.lead(G, r); return p.combo.length > 2 ? cut(p, 2) : p; } }),
  // he leads with ONE punch only (one clean punch keeps the lead, and it is cheap)
  single: over({ lead: (G, r) => { const p = base.lead(G, r); return p.combo.length > 1 ? cut(p, 1) : p; } }),
  // he steps back every time he leads from Mid or Close, and throws what still reaches from there
  keepLong: over({ lead: (G, r) => { const p = base.lead(G, r), k = G.lead; if (dist(G) > 2 || p.step !== 'none') return p; const q = { step: 'back', combo: p.combo.filter((id) => reaches(G.f[k], CARDS[id], dist(G) + 1)) }; return planLegal(G, q) ? q : p; } }),
  // he steps back from every attack he can
  backAway: over({ answer: (G, r) => has(G, 'back') || base.answer(G, r) }),
  // he shows a body punch first and then goes to the head (the answer to a man who blocks where the first punch goes)
  bodyFirst: over({ lead: (G, r) => { const p = base.lead(G, r), k = G.lead; if (!p.combo.length) return p; const d = dist(G) + (p.step === 'in' ? -1 : p.step === 'back' ? 1 : 0), body = G.f[k].list.filter((id) => CARDS[id].zone === 'body' && reaches(G.f[k], CARDS[id], d)).sort((x, y) => CARDS[x].cost - CARDS[y].cost)[0];
    if (!body) return p; const head = p.combo.filter((id) => CARDS[id].zone === 'head'); for (let n = Math.min(2, head.length); n >= 0; n--) { const q = { step: p.step, combo: [body, ...head.slice(0, n)] }; if (planLegal(G, q)) return q; } return p; } }),
  // he never uses a movement card inside or after his combination (TUNE.moves): one step before the punches at most, as in S587 - far under 50% = the new movement is worth having
  plainOnly: over({ lead: (G, r) => { const p = base.lead(G, r); if (!p.mv || p.mv.every((x, i) => !i || !x.length) && p.mv[0].length < 2) return p; const k = G.lead, step = p.mv[0][0] || 'none', d = dist(G) + (step === 'in' ? -1 : step === 'back' ? 1 : 0);
    const q = { step, combo: p.combo.filter((id) => reaches(G.f[k], CARDS[id], d)) }; return planLegal(G, q) ? q : { step: 'none', combo: [] }; } }),
  // not a habit: the two-step bot (for opp=level2 - does the deeper bot punish a habit the one-step bot cannot?)
  level2: oddsBot(2),
  // he answers every attack with his best punch (the first trade the rules list is not sorted: take the one the bot's own maths likes, else any)
  trader: over({ answer: (G, r) => { const a = base.answer(G, r); return a.t === 'trade' ? a : has(G, 'trade') || a; } }),
  // the corner (S590, tune=corner:1): the same pick every break, against a man whose corner picks by the rule of thumb (cornerAuto). One far over 50% = that pick is simply the best one
  cornerLegs: over({ corner: () => 'legs' }), cornerBody: over({ corner: () => 'body' }), cornerCut: over({ corner: () => 'cut' }),
};

function bout(a, b, s, bots) { const G = newGame(a, b, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)]; let guard = 0; if (bots.some((x) => x.corner)) G.cornerOf = bots.map((x) => x.corner || null);
  while (!G.over && guard++ < 3000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bots[o].answer(G, r[o])); } else { const w = G.win.who; react(G, bots[w].react(G, r[w])); } }
  return G; }
if (process.argv[1] && process.argv[1].endsWith('fight4_habits.mjs')) {
  const pc = (x, y) => `${Math.round((100 * x) / Math.max(1, y))}%`; let i = 0;
  console.log(`FIGHT4_HABITS n=${n} seed=${seed} tune=${arg.tune || '-'} (each habit on the level-1 bot v the plain level-1 bot; bar 42-58)`);
  for (const h of (arg.only ? arg.only.split(',') : Object.keys(HABITS))) { const W = {}; let w = 0, m = 0, early = 0;
    for (const a of ids) for (const b of ids) { if (a === b) continue; for (let j = 0; j < n; j++) { const s = seed * 3000 + i++, k = j % 2, OPP = arg.opp ? HABITS[arg.opp] : base, G = bout(k ? b : a, k ? a : b, s, k ? [OPP, HABITS[h]] : [HABITS[h], OPP]), v = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0;
      if (arg.log && W[a] === undefined && arg.log === a + ',' + b) console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t} [st ${l.s[0][2]}/${l.s[1][2]} g ${l.s[0][3]}/${l.s[1][3]}]`).join(String.fromCharCode(10)));
      w += v; m++; W[a] ||= {}; W[a][b] ||= [0, 0]; W[a][b][0] += v; W[a][b][1]++; if (!G.how.startsWith('the judges')) early++; } }
    console.log(`HABIT ${h}: wins ${pc(w, m)} of ${m}; ${ids.map((a) => `${a} ${pc(Object.values(W[a]).reduce((t, x) => t + x[0], 0), Object.values(W[a]).reduce((t, x) => t + x[1], 0))} (${Object.entries(W[a]).map(([b, x]) => `v ${b} ${pc(x[0], x[1])}`).join(', ')})`).join('; ')}; ending early ${pc(early, m)}`); }
  console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`); }
