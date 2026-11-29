// GRID_FAIR (S579, GRIDBOT1): the game's real shape - a FREE player who reads the shown next turn (grid_bots.mjs fairAction)
// v the COMMITTED opponent (grid_rules.mjs botAction: he shows his next turn and does it), every fighter in both roles.
//   node proto/twohands/tools/grid_fair.mjs [n=20] [seed=7] [opp=reader|plain] [tune=speedCounter:0] [pool=truck.cardio:7]
// Bars: every fighter 40-60% over both roles; "player side" = how often the free reader of intents wins (the difficulty).
import { newGame, act, botAction, POOL, HOOK, TUNE, planIntent, intentSpot } from '../grid_rules.mjs';
import { fairAction, readerIntent, smartIntent, fairCards, BOTCFG } from '../grid_bots.mjs';
if (process.argv.includes('cards=fair')) HOOK.freeTurn = fairCards;
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), NB = +(arg.n || 20);
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); TUNE[k] = +v; } if (arg.rock) TUNE.rockMode = arg.rock;
for (const kv of (arg.pool || '').split(',').filter(Boolean)) { const [who, v] = kv.split(':'), [id, at] = who.split('.'); POOL[id].a[at] = +v; }   /* S580 owner: "maybe add attributes (different setups for each fighter) to see if they can counter-act balance issues" - pool=truck.cardio:7,ghost.speed:8 */
let seed = +(arg.seed || 7); const r = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }; Math.random = r;
const plan0 = { reader: readerIntent, smart: smartIntent }[arg.opp || 'reader'] || planIntent, lie = +(arg.lie || 0); BOTCFG.info = arg.info || 'full'; BOTCFG.reply = arg.opp === 'fair' ? 'fair' : 'bot'; if (arg.depth) BOTCFG.depth = +arg.depth; if (arg.noise) BOTCFG.noise = +arg.noise;
HOOK.planIntent = (G, k) => { const f = G.f[k], real = plan0(G, k); f.shownIntent = null;   /* lie=0.25: 1 in 4 shown plans is a different plan (he does the real one) */
  if (lie && r() < lie) { const alt = planIntent(G, k); if (alt.move !== real.move || alt.act !== real.act) { const keep = f.intent; f.intent = alt; alt.spot = intentSpot(G, k); f.intent = keep; f.shownIntent = alt; } }
  return real; };   /* (opp=fair: both sides free, see below) */
const ids = Object.keys(POOL), W = Object.fromEntries(ids.map((id) => [id, { w: 0, n: 0, pw: 0, pn: 0 }])), how = {}; let pl = 0, n = 0, turns = 0, blue = 0, first = 0;
for (const a of ids) for (const b of ids) { if (a === b) continue; for (const pk of [0, 1]) for (let i = 0; i < NB; i++) {
  const G = newGame(a, b); if (arg.opp !== 'fair') G.f[pk].isFree = 1; let h = 0; const t0 = Date.now();
  while (!G.over && h++ < 600) act(G, G.turn === pk || arg.opp === 'fair' ? fairAction(G) : botAction(G, r));
  n++; turns += G.half + (G.round - 1) * 12; how[G.how] = (how[G.how] || 0) + 1;
  for (const [k, id] of [[0, a], [1, b]]) { const s = W[id], win = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; s.w += win; s.n++; if (k === pk) { s.pw += win; s.pn++; } }
  pl += G.winner === pk ? 1 : G.winner < 0 ? 0.5 : 0; blue += G.winner === 0 ? 1 : G.winner < 0 ? 0.5 : 0; first += G.winner === G.first ? 1 : G.winner < 0 ? 0.5 : 0; } }
console.log(`GRID_FAIR opp=${arg.opp || 'reader'} info=${BOTCFG.info} lie=${lie} ${n} bouts, endings ${Object.entries(how).map(([k, v]) => `${k} ${Math.round((100 * v) / n)}%`).join(', ')}; the free player (reads intents) wins ${Math.round((100 * pl) / n)}%; blue wins ${Math.round((100 * blue) / n)}%, the man who opens round 1 wins ${Math.round((100 * first) / n)}%; noise ${BOTCFG.noise}`);
for (const [id, s] of Object.entries(W).sort((x, y) => y[1].w / y[1].n - x[1].w / x[1].n)) console.log(`  ${id.padEnd(10)} ${String(Math.round((100 * s.w) / s.n)).padStart(3)}%  ${(100 * s.w) / s.n > 60 || (100 * s.w) / s.n < 40 ? 'OUT' : 'ok '}  (as the player ${Math.round((100 * s.pw) / s.pn)}%, ${POOL[id].style})`);
