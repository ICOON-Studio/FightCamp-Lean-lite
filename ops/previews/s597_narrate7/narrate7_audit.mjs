// NARRATE7 audit (S597): 50 bot bouts (seed 4242+), every exchange: the WHY the narrator writes v the cause the rules recorded.
//   node ops/previews/s597_narrate7/narrate7_audit.mjs [nar=before|after] [n=50] [seed=4242] [check=1] [show=0] [out=<file.json>]
// before = narrate4.js as it was on main (before/narrate4_before.js), after = proto/twohands/narrate4.js. The cause is the rules' own
// record (fight4_rules.mjs causeOf, on the lead line) - the trace written where the rolls are made. check=1 also replays every bout on
// the rules as they were (before/fight4_rules_before.mjs + its bot) and proves the record changed no roll (log text and state equal).
// Classes: right = the WHY's first line names the recorded top cause's kind (anywhere in the line); empty = it names no cause ("got through", "nothing
// covered"); wrong = it names another cause.
import fs from 'node:fs';
import { newGame, setLead, setAnswer, react, setCorner, cornerAuto, rngOf, CARDS, TUNE, POOL } from '../../../proto/twohands/core/fight4_rules.mjs';
import { oddsBot } from '../../../proto/twohands/core/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const NAR = arg.nar || 'after', n = +(arg.n || 50), seed0 = +(arg.seed || 4242), show = +(arg.show || 0);
const M = await import(NAR === 'before' ? './before/narrate4_before.js' : '../../../proto/twohands/narrate4.js');
const IDS = ['silk', 'iron', 'ghost'], PAIRS = []; for (const a of IDS) for (const b of IDS) if (a !== b) PAIRS.push([a, b]);
function play(api, bots, a, b, s) { const G = api.newGame(a, b, s), r = [api.rngOf(s * 7 + 3), api.rngOf(s * 11 + 5)]; let g = 0;
  while (!G.over && g++ < 3000) { if (G.phase === 'lead') api.setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') { const o = 1 - G.cur.k; api.setAnswer(G, bots[o].answer(G, r[o])); }
    else if (G.phase === 'react') { const w = G.win.who; api.react(G, bots[w].react(G, r[w])); } else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) api.setCorner(G, k, api.cornerAuto(G, k)); } }
  return G; }
/* what kind of cause a WHY line names: the earliest match wins; 'empty' only when nothing else matched */
const KINDS = [
  ['odds', /lands \d+% of the time|the right answer, it works|this one was in the|it stops \d+%|just missed|is a hard range|crit chance|came through|to land from|chance was/i],
  ['wrong', /only beats|went to the body\.|went upstairs\.|still reached|lost its reach|moved the wrong way|does not cover the|under the gloves|over the gloves|came straight|is a hook|is an uppercut/i],
  ['open', /no defence|caught stepping back|was caught|were caught|tried to tie|picked no defence|took it/i],
  ['def', /a slip beats straight|a roll beats hooks|\b(slipped|rolled under) (your|you|his|the|[A-Z]\w+'s)\b|\bblocked (high|low)(?! -)|right into the (block|gloves)|could not reach|hit the block so hard|nothing gets through|into the gloves|hit the gloves|guard was up|covered up|checked|made \w+ miss/i],
  ['counter', /counter/i],
  ['trade', /faster punch|traded|punch into a punch|walked onto it|both threw|chose to trade|punching too|punched back|stood and punched|lighter punch/i],
  ['feint', /feint/i],
  ['range', /too far|too close|smothered|jammed/i],
  ['tired', /tired|no stamina|out of gas|running on empty/i],
  ['hurt', /already hurt|is hurt|hurt now|puts a man down|hurt there|knock/i],
  ['tie', /holding|holds|tie/i],
  ['crit', /crits more|full reach|behind the jab|body punch brought|still fresh|on the ropes|kept the lead|press adds power|guard was broken|\bcrit\b/i],
  ['quiet', /no punch thrown|breath/i]];
const FAM = { def: 'def', wrong: 'wrong', open: 'open', counter: 'counter', trade: 'trade', feint: 'feint', range: 'range', tired: 'tired', hurt: 'hurt', tie: 'hurt', odds: 'odds', crit: 'odds', quiet: 'quiet' };
/* every kind the line names (a line may name a defence and the counter it opened) */
export function kindsOf(t) { const s = new Set(); for (const [k, re] of KINDS) if (re.test(t)) s.add(FAM[k]); return s; }
export function kindOf(t) { let best = null, at = 1e9; for (const [k, re] of KINDS) { const m = re.exec(t); if (m && m.index < at) { at = m.index; best = k; } }
  if (best) return best; return /nothing covered|got through|got past|came in clean/i.test(t) ? 'empty' : 'other'; }
const tab = {}, ex = [], P = (M.plain || ((s) => s));
let exN = 0, diffs = 0;
const before = arg.check === '1' ? await import('./before/fight4_rules_before.mjs') : null, botB = before ? (await import('./before/fight4_bots_before.mjs')).oddsBot : null;
for (let i = 0; i < n; i++) { const [a, b] = PAIRS[i % PAIRS.length], s = seed0 + i;
  const api = { newGame, setLead, setAnswer, react, setCorner, cornerAuto, rngOf }, G = play(api, [oddsBot(1), oddsBot(1)], a, b, s);
  if (before) { const H = play(before, [botB(1), botB(1)], a, b, s); const L1 = G.log.map((l) => l.t + JSON.stringify(l.s) + JSON.stringify(l.v)), L2 = H.log.map((l) => l.t + JSON.stringify(l.s) + JSON.stringify(l.v));
    if (L1.length !== L2.length || L1.some((x, j) => x !== L2[j])) { diffs++; console.log('ROLL DIFF', a, b, s); } }
  const N = M.newNarrator({ ids: [a, b], names: G.f.map((f) => f.n), me: 0, CARDS, TUNE }); let acc = [];
  for (const e of G.log) {
    if (e.round) { M.onRound(N, e); acc = []; continue; } if (e.end) { M.fightStory(N, e); continue; } if (e.corner != null) continue;
    acc.push(e); M.onLine(N, e); if (e.lead == null) { M.onPartial(N, acc); continue; }
    const x = M.onExchange(N, acc); acc = []; exN++; const cz = e.cause || [], top = cz[0] ? cz[0].k : 'none', why = P(x.an.text || ''), got = kindOf(why);
    const ks = kindsOf(why), cls = !ks.size ? 'empty' : ks.has(FAM[top]) ? 'right' : 'wrong';   /* right = the line names the recorded top cause (anywhere in it) */
    const t = (tab[top] ||= { n: 0, right: 0, empty: 0, wrong: 0 }); t.n++; t[cls]++;
    if (cls !== 'right') ex.push({ bout: `${a}-${b} s${s}`, r: e.r, x: e.x, cause: cz.map((c) => c.k).join(' > '), got, why, sub: P(x.an.sub || ''), head: P(x.pbp.text) }); } }
const tot = Object.values(tab).reduce((t, v) => ({ n: t.n + v.n, right: t.right + v.right, empty: t.empty + v.empty, wrong: t.wrong + v.wrong }), { n: 0, right: 0, empty: 0, wrong: 0 });
const pc = (x) => (100 * x / Math.max(1, tot.n)).toFixed(1);
console.log(`NARRATE7_AUDIT nar=${NAR} bouts=${n} exchanges=${exN} right=${tot.right} (${pc(tot.right)}%) empty=${tot.empty} (${pc(tot.empty)}%) wrong=${tot.wrong} (${pc(tot.wrong)}%)${before ? ' roll_diffs=' + diffs : ''}`);
for (const [k, v] of Object.entries(tab).sort((x, y) => y[1].n - x[1].n)) console.log(`  ${k.padEnd(8)} n=${String(v.n).padStart(4)} right=${String(v.right).padStart(4)} empty=${String(v.empty).padStart(4)} wrong=${String(v.wrong).padStart(4)}`);
if (show) for (const e of ex.slice(0, show)) console.log(`  [${e.bout} R${e.r} x${e.x}] cause ${e.cause} | read as ${e.got} | ${e.why}`);
if (arg.out) fs.writeFileSync(arg.out, JSON.stringify({ nar: NAR, n, seed0, tot, tab, ex }, null, 1));
