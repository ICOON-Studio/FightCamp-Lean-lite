// PROGRESS2 probe (S597): the progression levers on the card fight's own rules (proto/twohands/core/fight4_rules.mjs), no rule
// file edited - each man's dealt list (G.f[k].list) is set after newGame, as Phase 4's "known moves -> the dealt deck" would.
//   node proto/twohands/tools/progress2_probe.mjs probe=trial|P1|P2|P3|P4 [seeds=4] [n=240] [rounds=3]
// Population: the house men silk (out), iron (press), ghost (counter) - every ordered pair, the mirror included (the two men
// then differ in their dealt cards only), corners swapped every bout. Both corners: the house odds bot, level 1.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, POOL, CARDS, TUNE, BASICS, KICKS, STYLES, rngOf } from '../core/fight4_rules.mjs';
import { oddsBot, BOT } from '../core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (arg.N) BOT.N = +arg.N;
const SEEDS = +(arg.seeds || 4), N = +(arg.n || 240), IDS = ['silk', 'iron', 'ghost'], bot = oddsBot(1), t0 = Date.now();
const PAIRS = IDS.flatMap((a) => IDS.map((b) => [a, b]));
const TODAY = (id) => { const P = POOL[id]; return [...BASICS, ...STYLES[P.style], ...(TUNE.outBody && P.style === 'out' ? ['bcross'] : [])]; };
const FULL10 = [...BASICS, 'stiff', 'check', 'over', 'upper', 'bhook', 'rhook'];
// one bout: spec = {list, deck, kick} for each man; returns {G, thrown: {k: {id: n}}}
function bout(ida, idb, sa, sb, seed, rounds) {
  const pa = { ...POOL[ida], id: 'A', a: { ...POOL[ida].a, ...(sa.kick ? { kick: sa.kick } : {}) } }, pb = { ...POOL[idb], id: 'B', a: { ...POOL[idb].a, ...(sb.kick ? { kick: sb.kick } : {}) } };
  const deck = (sa.deck || sb.deck) ? [sa.deck || 'boxing', sb.deck || 'boxing'] : undefined;
  const save = TUNE.rounds; TUNE.rounds = rounds; const G = newGame(pa, pb, seed, deck); TUNE.rounds = save; G.T = G.T || undefined;
  if (sa.list) G.f[0].list = [...sa.list]; if (sb.list) G.f[1].list = [...sb.list];
  const r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)], thrown = [{}, {}]; let guard = 0;
  const saveR = TUNE.rounds; TUNE.rounds = rounds;
  try { while (!G.over && guard++ < 8000) {
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); for (const id of p.combo) thrown[k][id] = (thrown[k][id] || 0) + 1; setLead(G, p); }
    else if (G.phase === 'answer') { const o = 1 - G.cur.k; setAnswer(G, bot.answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; react(G, bot.react(G, r[w])); }
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw new Error('stuck in ' + G.phase); } } finally { TUNE.rounds = saveR; }
  if (!G.over) throw new Error('bout did not end');
  return { G, thrown }; }
// X's share (draw = half) over seeds x n bouts; X = spec x, Y = spec y; corners swap every bout. Returns per-seed shares.
function duel(x, y, rounds = 3, tag = '') { const per = []; let all = 0, m = 0, early = 0, thr = {};
  for (let s = 1; s <= SEEDS; s++) { let w = 0; for (let j = 0; j < N; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
      const { G, thrown } = flip ? bout(b, a, y, x, seed, rounds) : bout(a, b, x, y, seed, rounds), kx = flip ? 1 : 0;
      w += G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; if (!String(G.how).startsWith('the judges')) early++;
      for (const [id, c] of Object.entries(thrown[kx])) thr[id] = (thr[id] || 0) + c; }
    per.push(w / N); all += w; m += N; }
  const p = all / m, se = Math.sqrt(per.reduce((t, v) => t + (v - p) ** 2, 0) / Math.max(1, per.length - 1) / per.length), ci = 1.96 * Math.sqrt((p * (1 - p)) / m);
  return { tag, p, per, ci, early: early / m, thrown: Object.fromEntries(Object.entries(thr).map(([k, v]) => [k, +(v / m).toFixed(2)])) }; }
const pc = (v) => (100 * v).toFixed(1);
const line = (d) => console.log(`${d.tag}: ${pc(d.p)}% (95% +/- ${pc(d.ci)}; seeds ${d.per.map(pc).join(' / ')}; ending early ${pc(d.early)}%) thrown a bout ${JSON.stringify(d.thrown)}`);
function card(id, ch) { const nid = id + '_' + Object.keys(ch).join(''); CARDS[nid] = { ...CARDS[id], ...ch }; return nid; }
function swap(list, id, nid) { return list.map((x) => (x === id ? nid : x)); }
const P = arg.probe || 'trial';
const ALLB = [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook'];
const SPEC = { full10: () => ({ list: FULL10 }), row1: () => ({ list: BASICS }), six: () => ({ list: [...BASICS, 'bhook', 'upper'] }), five: () => ({ list: [...BASICS, 'bhook'] }),
  hyb4: () => ({ list: [...ALLB, 'teep'], deck: 'kickboxing', kick: 4 }), hyb5: () => ({ list: [...ALLB, 'teep'], deck: 'kickboxing', kick: 5 }), hybLow: () => ({ list: [...ALLB, 'teep', 'lowk'], deck: 'kickboxing', kick: 5 }),
  boxer: () => ({ list: ALLB, deck: 'boxing' }), pickOver: () => ({ list: FULL10.filter((x) => x !== 'rhook') }), pickRhook: () => ({ list: FULL10.filter((x) => x !== 'over') }), kicker: () => ({ list: [...ALLB, ...KICKS], deck: 'kickboxing' }) };
const specOf = (name) => { const m = /^(cheap|sharp)_(\w+)$/.exec(name); if (m) { const id = m[2], nid = card(id, m[1] === 'cheap' ? { cost: CARDS[id].cost - 1 } : { hit: CARDS[id].hit + 5 }); return { list: swap(FULL10, id, nid) }; } return SPEC[name](); };
if (P === 'one') { const s = +arg.seed, rounds = +(arg.rounds || 3), x = specOf(arg.x), y = specOf(arg.y); let w = 0, early = 0; const thr = {};
  for (let j = 0; j < N; j++) { const [a, b] = PAIRS[j % PAIRS.length], flip = j % 2, seed = s * 100000 + j * 7 + 1;
    const { G, thrown } = flip ? bout(b, a, y, x, seed, rounds) : bout(a, b, x, y, seed, rounds), kx = flip ? 1 : 0;
    w += G.winner === kx ? 1 : G.winner < 0 ? 0.5 : 0; if (!String(G.how).startsWith('the judges')) early++; for (const [id, c] of Object.entries(thrown[kx])) thr[id] = (thr[id] || 0) + c; }
  console.log('ONE ' + JSON.stringify({ x: arg.x, y: arg.y, seed: s, rounds, n: N, w, early, thrown: thr, sec: Math.round((Date.now() - t0) / 1000), N: BOT.N })); }
console.log(`PROGRESS2 probe=${P} seeds=${SEEDS} n=${N} pairs=${PAIRS.map((p) => p.join('-')).join(',')} bot=odds level 1 (N=${BOT.N})`);
if (P === 'trial') { // one printed bout of each pairing (the one-rep trial)
  const show = (tag, x, y, rounds = 3) => { const { G, thrown } = bout('silk', 'iron', x, y, 4242, rounds); console.log(`TRIAL ${tag}: winner ${G.winner} by ${G.how}, score ${G.score}, A threw ${JSON.stringify(thrown[0])}, B threw ${JSON.stringify(thrown[1])}`); };
  show('P1 4 cards v 10 cards', { list: BASICS }, { list: FULL10 });
  show('P2 a 12-round bout (throws per card)', { list: FULL10 }, { list: FULL10 }, 12);
  show('P3 check+teep hybrid v kickboxer', { list: [...TODAY('silk'), 'teep'], deck: 'kickboxing', kick: 4 }, { list: [...TODAY('iron'), ...KICKS], deck: 'kickboxing' });
  show('P4 cheaper overhand v sharper overhand', { list: swap(FULL10, 'over', card('over', { cost: 2 })) }, { list: swap(FULL10, 'over', card('over', { hit: CARDS.over.hit + 5 })) });
  console.log(`(${((Date.now() - t0) / 1000).toFixed(1)} s)`); }
if (P === 'P1') { // the bigger deck wins 55-70%
  line(duel({ list: FULL10 }, { list: BASICS }, 3, 'P1 10 cards v 4 (row 1)'));
  line(duel({ list: [...BASICS, 'bhook', 'upper'] }, { list: BASICS }, 3, 'P1b 6 cards (+body hook, uppercut) v 4'));
  line(duel({ list: FULL10 }, { list: [...BASICS, 'bhook', 'upper'] }, 3, 'P1c 10 cards v 6'));
  line(duel({ list: [...BASICS, 'bhook'] }, { list: BASICS }, 3, 'P1d 5 cards (+body hook) v 4'));
  line(duel({ list: FULL10 }, { list: FULL10 }, 3, 'P1 control: 10 v 10')); }
if (P === 'P2') { // throws per card in a 12-round and a 4-round bout (what an uncapped per-throw gain would give)
  line(duel({ list: FULL10 }, { list: FULL10 }, 12, 'P2 12 rounds, 10 v 10'));
  line(duel({ list: FULL10 }, { list: FULL10 }, 4, 'P2 4 rounds (pro debut), 10 v 10'));
  line(duel({ list: BASICS }, { list: FULL10 }, 3, 'P2 3 rounds (amateur), 4 v 10')); }
if (P === 'P3') { // a boxer with check + teep v a full kickboxer: 25-45%
  const kb = (id) => ({ list: [...TODAY(id), ...KICKS], deck: 'kickboxing' });
  const kbAll = { list: null, deck: 'kickboxing' };
  line(duel({ list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', 'teep'], deck: 'kickboxing', kick: 4 }, { list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', ...KICKS], deck: 'kickboxing' }, 3, 'P3 hybrid (check + teep, kicking 4) v kickboxer'));
  line(duel({ list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', 'teep'], deck: 'kickboxing', kick: 5 }, { list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', ...KICKS], deck: 'kickboxing' }, 3, 'P3s hybrid at kicking 5 v kickboxer'));
  line(duel({ list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook'], deck: 'boxing' }, { list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', ...KICKS], deck: 'kickboxing' }, 3, 'P3 control: pure boxer (kicking 3) v kickboxer'));
  line(duel({ list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', 'teep', 'lowk'], deck: 'kickboxing', kick: 5 }, { list: [...BASICS, 'stiff', 'check', 'bcross', 'over', 'upper', 'bhook', 'rhook', ...KICKS], deck: 'kickboxing' }, 3, 'P3 step 2: + low kick (kicking 5) v kickboxer')); }
if (P === 'P4') { // Sharp: "cheaper" v "sharper (+5 hit)" on each card of cost 2+; who wins in each cell = the bot career's pick
  const only = arg.cards ? arg.cards.split(',') : ['cross', 'hook', 'check', 'over', 'upper', 'bhook', 'rhook'];
  for (const id of only) { const ch = card(id, { cost: CARDS[id].cost - 1 }), sh = card(id, { hit: CARDS[id].hit + 5 });
    const d = duel({ list: swap(FULL10, id, ch) }, { list: swap(FULL10, id, sh) }, 3, `P4 ${id}: cheaper v +5 hit`); line(d);
    const cells = d.per.filter((v) => v > 0.5).length, ties = d.per.filter((v) => v === 0.5).length; console.log(`   picks: cheaper in ${cells} of ${d.per.length} seeds, +hit in ${d.per.length - cells - ties}`);
    line(duel({ list: swap(FULL10, id, sh) }, { list: FULL10 }, 3, `P4 ${id}: +5 hit (plain Sharp step) v Usable`)); } }
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
