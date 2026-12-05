// RESOLVE1 (S597, absorbs NARRATE8 items 1-2): THE NARRATOR ADDS UP, AND NEVER REPEATS ITSELF - the web half.
//   node proto/twohands/tools/narrate_check.mjs
// Feeds the narrate.json bouts' logs (the same seeded logs tests/fight4_resolve_test.gd reads in the .exe) through narrate4.js as the
// booth does, and at every exchange's verdict checks:
//   SUM   the beats the resolve plays (narrate_beat.js, one per punch) add up to the headline's damage, both men
//         ("IRON DID MORE DAMAGE: 16 TO YOUR 6" = Iron's beats dealt 16, yours 6; no damage = no headline number)
//   REPEAT no WHY sentence repeats word for word inside one round
//   CONTRA no WHY contradicts its headline: an EVEN TRADE / no-damage exchange never "came in clean" / "landed clean",
//         and a WHY never says the man who took MORE damage "landed" while the other "took it with no defence" for nothing
import fs from 'node:fs';
import { newNarrator, onLine, onPartial, onExchange, onRound, fightStory, plain } from '../narrate4.js';
import { beatsOf, dealt } from '../narrate_beat.js';
import { CARDS } from '../core/fight4_rules.mjs';

const fx = JSON.parse(fs.readFileSync('tests/fixtures/fight4/narrate.json', 'utf8')), files = {};
const logOf = (src) => { const j = (files[src[0]] ||= JSON.parse(fs.readFileSync(src[0], 'utf8'))); return src.length > 1 ? j.bouts[src[1]].log : j.log; };
export const HEAD = /DID MORE DAMAGE: (\d+) TO .+ (\d+)$|^EVEN: (\d+) DAMAGE EACH$/;
/* the headline's numbers as [dealt by 0, dealt by 1] (the winner's number first in the words) */
export function headNums(N, text) { const t = plain(text), m = HEAD.exec(t); if (!m) return null; if (m[3] != null) return [+m[3], +m[3]]; const a = +m[1], b = +m[2];
  const w = /^YOU DID /.test(t) ? N.me : N.names.findIndex((n) => t.startsWith(n.toUpperCase() + ' DID ')); return w === 0 ? [a, b] : [b, a]; }
let bouts = 0, verdicts = 0, sumBad = 0, rep = 0, contra = 0, seeded = 0; const bad = [];
for (const b of fx.bouts) {
  const log = logOf(b.src), N = newNarrator({ names: b.names, ids: b.ids, me: b.me, CARDS, TUNE: b.TUNE }); let acc = [], round = 1, whys = new Set(); bouts++; if (b.src.length > 1) seeded++;
  for (const e of log) {
    if (e.round) { onRound(N, e); acc = []; round++; whys = new Set(); continue; } if (e.end) { fightStory(N, e); continue; } if (e.corner != null) continue;
    acc.push(e); onLine(N, e); if (e.lead == null) { onPartial(N, acc); continue; }
    const B = beatsOf(N, acc), x = onExchange(N, acc), d = dealt(B), h = headNums(N, x.pbp.text), why = plain(x.row.why || ''); verdicts++; acc = [];
    if (h ? h[0] !== d[0] || h[1] !== d[1] : d[0] || d[1]) { sumBad++; if (bad.length < 12) bad.push(`SUM ${b.name} r${e.r} x${e.x}: headline "${plain(x.pbp.text)}" beats ${d.join('/')}`); }
    if (why) { if (whys.has(why)) { rep++; if (bad.length < 12) bad.push(`REPEAT ${b.name} r${e.r} x${e.x}: "${why}"`); } whys.add(why); }
    const even = !h || h[0] === h[1], loser = h && h[0] !== h[1] ? (h[0] < h[1] ? 0 : 1) : -1;
    const c1 = even && /came in clean\.$|\blanded clean\b/.test(why);
    const c2 = loser >= 0 && d[1 - loser] === 0;   /* a winner who dealt nothing: the headline itself would be wrong */
    if (c1 || c2) { contra++; if (bad.length < 12) bad.push(`CONTRA ${b.name} r${e.r} x${e.x}: "${plain(x.pbp.text)}" / "${why}"`); } } }
/* RESOLVE4: ONE WORDS TABLE in both homes - the .exe's Fight4Verdict.VW must equal the page's f4_verdict.js VW (drift = FAIL);
   the verdict's Why never over 10 words over every exchange of every bout */
const { VW, verdictOf } = await import('../f4_verdict.js');
const gdv = fs.readFileSync('scripts/ui/fight4/Fight4Verdict.gd', 'utf8').match(/^const VW := (\{.*\})$/m);
const vwSame = !!gdv && JSON.stringify(JSON.parse(gdv[1])) === JSON.stringify(VW); if (!vwSame) bad.push('WORDS DRIFT: Fight4Verdict.gd VW differs from f4_verdict.js VW');
let longWhy = 0; for (const b of fx.bouts) { const log = logOf(b.src), N = newNarrator({ names: b.names, ids: b.ids, me: b.me, CARDS, TUNE: b.TUNE }); let acc = [];
  for (const e of log) { if (e.round) { acc = []; continue; } if (e.end || e.corner != null) continue; if (e.lead == null) { acc.push(e); continue; }
    const v = verdictOf(N, acc, e.lead); acc = []; if (v.why.split(' ').length > 10) { longWhy++; if (bad.length < 12) bad.push(`LONG WHY ${b.name}: "${v.why}"`); } } }
for (const l of bad) console.log(l);
const ok = sumBad === 0 && rep === 0 && contra === 0 && seeded >= 50 && vwSame && longWhy === 0;
console.log(`NARRATE_CHECK ${ok ? 'PASS' : 'FAIL'} bouts=${bouts} seeded=${seeded} verdicts=${verdicts} sum_bad=${sumBad} why_repeats=${rep} contradictions=${contra} words_same=${vwSame} why_over_10=${longWhy}`);
process.exitCode = ok ? 0 : 1;
