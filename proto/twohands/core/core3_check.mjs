// CORE v3 check (S585): every row of the what-beats-what table, momentum, the hurt marks and the knockdown, each played
// as one fixed exchange and read from the log - the rules must do what the cut list page (ops/research/CUTLIST_S585.md)
// tells the owner.   node proto/twohands/core/core3_check.mjs   -> CORE3_CHECK ok <n> / FAIL lines, exit 1 on a fail
import { newGame, exchange, legal, cardCost, TUNE } from './core3_rules.mjs';
let n = 0, bad = 0;
const ok = (name, cond, G) => { n++; if (!cond) { bad++; console.log(`FAIL ${name}\n${G ? G.log.map((l) => '    ' + l.t).join('\n') : ''}`); } };
// a fresh bout at distance d (1 Close, 2 Mid, 3 Long); set = changes to a fighter before the exchange
function at(a, b, d, set = {}) { const G = newGame(a, b, 1); G.x = [2, 2 + d]; G.d = d; for (const [k, v] of Object.entries(set)) Object.assign(G.f[+k], v); return G; }
const has = (G, re) => G.log.some((l) => re.test(l.t));
const run = (G, p0, p1) => { exchange(G, [p0, p1]); return G; };
let G;

// row 1: a guard stops the punches of its side
G = run(at('silk', 'iron', 2), [['cross']], [['high']]); ok('1a High Guard stops the Cross', has(G, /Iron's guard takes the Cross/) && G.f[1].head === G.f[1].headMax, G);
G = run(at('silk', 'iron', 2), [['bjab']], [['high']]); ok('1b High Guard does not stop a body punch (2, no bonus)', has(G, /Body Jab lands 2 to the body/), G);
G = run(at('silk', 'iron', 2), [['cross']], [['high', 'cross']]); ok('1c guard then punch: the free hand (left) catches his right', has(G, /Iron's guard takes the Cross/), G);
G = run(at('silk', 'iron', 2), [['jab']], [['high', 'cross']]); ok('1d ...and not his left: the Jab lands', has(G, /Silk: Jab lands 3/), G);
G = run(at('silk', 'iron', 1), [['slip'], ['hook']], [['high'], ['cross']]);   /* beat 1 he sets a High Guard (held), beat 2 he throws his right */
ok('1e the hand that punches guards nothing against a hook', has(G, /right hand is punching: nothing is there for the Left Hook/) && has(G, /Silk: Left Hook lands 7/), G);
G = run(at('silk', 'iron', 1), [['slip'], ['jab']], [['high'], ['cross']]); ok('1f ...but a jab is still caught', has(G, /Iron's guard takes the Jab/), G);
G = run(at('silk', 'iron', 2), [['cross', 'high']], [['jab']]); ok('1g punch then guard: a faster punch lands before the guard is up', has(G, /Iron: Jab lands 3/), G);
// row 2: the faster punch first; a landed faster punch stops his heavy one
G = run(at('silk', 'iron', 2, { 1: { mo: 2 } }), [['jab']], [['over']]); ok('2 the Jab lands first and stops the Overhand', has(G, /Silk: Jab lands 3/) && has(G, /Iron: his Overhand is beaten to it/), G);
// row 3: reads
G = run(at('silk', 'iron', 2), [['cross']], [['slip', 'cross']]);
ok('3a Slip beats the Cross, the counter lands +4; a FRESH man is not knocked down', has(G, /Iron slips the Cross - and counters/) && has(G, /Iron: Cross lands 9/) && !has(G, /KNOCKDOWN/) && G.round === 1, G);
G = run(at('silk', 'iron', 2, { 0: { head: 44 } }), [['cross'], ['jab']], [['slip', 'cross']]);
ok('3a2 the same counter on a man it leaves HURT is a knockdown: the exchange stops, the round goes on', has(G, /KNOCKDOWN: Iron's counter and Silk was hurt - Silk beats the count/) && !has(G, /Silk: Jab/) && G.round === 1 && G.ex === 1 && G.kds[1] === 1 && !G.over, G);
G = at('silk', 'iron', 2, { 0: { head: 44 } }); G.ex = 5; run(G, [['cross']], [['slip', 'cross']]); ok('3a3 a knockdown takes the round 10-8 at its end', has(G, /Round 1 to Iron, 10-8 \(the knockdown\)/) && G.round === 2 && G.score[1] === 10 && G.score[0] === 8, G);
G = run(at('silk', 'iron', 2), [['cross']], [['slip', 'jab']]); ok('3b a jab counter lands +4 but is no knockdown', has(G, /Iron: Jab lands 7/) && !has(G, /KNOCKDOWN/), G);
G = run(at('silk', 'iron', 1), [['hook']], [['slip']]); ok('3c a Slip set for a hook: it lands +2', has(G, /Iron reads it wrong/) && has(G, /Silk: Left Hook lands 9/), G);
G = run(at('ghost', 'iron', 2), [['slip', 'cross']], [['cross']]); ok('3d the counter-puncher: his counter +2 more (11)', has(G, /Ghost: Cross lands 11/), G);
G = run(at('ghost', 'iron', 1, { 1: { mo: 1 } }), [['roll', 'cross']], [['hook']]); ok('3e Roll beats the hook', has(G, /Ghost rolls under the Left Hook - and counters/), G);
// row 4: the feint
G = run(at('silk', 'iron', 3), [['stepin', 'feint']], [['slip']]); ok('4 a Feint uses up his Slip', has(G, /Feint - Iron's Slip goes on empty air/), G);
ok('4b a Feint pairs only with a step (alone it is allowed)', !legal(at('silk', 'iron', 2), 0, [['feint', 'high']]) && legal(at('silk', 'iron', 2), 0, [['feint']]) && legal(at('silk', 'iron', 2), 0, [['stepin', 'feint']]), null);
// row 5: a punch at a man stepping in
G = run(at('silk', 'iron', 3), [['cross']], [['stepin', 'high']]); ok('5a stepping in behind a guard is safe', has(G, /Iron's guard takes the Cross/), G);
G = run(at('silk', 'iron', 3), [['cross']], [['stepin', 'bjab']]); ok('5b a punch at a man stepping in lands +2', has(G, /Iron walks onto it/) && has(G, /Silk: Cross lands 7/), G);
// momentum
G = run(at('silk', 'iron', 2), [['jab']], [['low']]); ok('M1 a landed jab earns 1', G.f[0].mo === TUNE.mo0 + 1, G);
G = run(at('silk', 'iron', 2), [['jab']], [['high']]); ok('M2 a blocked jab earns 1 each', G.f[0].mo === TUNE.mo0 + 1 && G.f[1].mo === TUNE.mo0 + 1, G);
G = run(at('silk', 'iron', 2), [['cross']], [['high']]); ok('M3 a blocked cross earns the blocker only', G.f[0].mo === TUNE.mo0 && G.f[1].mo === TUNE.mo0 + 1, G);
ok('M4 the Overhand needs 2 momentum', !legal(at('silk', 'iron', 2, { 1: { mo: 1 } }), 1, [['over']]) && legal(at('silk', 'iron', 2, { 1: { mo: 2 } }), 1, [['over']]), null);
G = run(at('silk', 'iron', 1), [['hook']], [['low']]); ok('M5 the Left Hook spends 1', G.f[0].mo === TUNE.mo0 - 1, G);
G = run(at('silk', 'iron', 2), [['jab'], ['bjab'], ['stiff']], [['low']]); ok('M6 at most 2 earned in an exchange', G.f[0].mo === Math.min(TUNE.moMax, TUNE.mo0 + TUNE.moExch), G);
ok('M7 each punch once an exchange', !legal(at('silk', 'iron', 2), 0, [['jab'], ['jab']]) && legal(at('silk', 'iron', 2), 0, [['jab'], ['stiff']]) && legal(at('silk', 'iron', 2), 0, [['high'], ['high'], ['stepin'], ['stepin']]), null);
// hurt shows
G = at('silk', 'iron', 2); G.f[1].body = Math.floor(G.f[1].bodyMax / 2); ok('H1 body under half: a step costs 1 more', cardCost(G.f[1], 'stepin') === 2 && cardCost(G.f[0], 'stepin') === 1 && cardCost(G.f[1], 'jab') === 1, null);
{ const first = (G, re1, re2) => G.log.findIndex((l) => re1.test(l.t)) < G.log.findIndex((l) => re2.test(l.t));
  G = run(at('silk', 'iron', 2), [['jab']], [['jab']]); ok('H2 jab against jab: the quicker man (Silk) lands first', first(G, /Silk: Jab lands/, /Iron: Jab lands/), G);
  G = at('silk', 'iron', 2); G.f[0].head = Math.floor(G.f[0].headMax / 2); run(G, [['jab']], [['jab']]); ok('H3 head under half: his jab is one speed slower, Iron lands first', first(G, /Iron: Jab lands/, /Silk: Jab lands/), G); }
// the out-fighter's cards
G = run(at('silk', 'iron', 3), [['stiff']], [['stepin', 'high']]); ok('S1 the Stiff Jab on his gloves puts him back out', has(G, /stops Iron at the door/) && G.d === 3, G);
G = at('silk', 'iron', 1); G.x = [0, 1]; run(G, [['circle']], [['high']]); ok('S2 Circle Out on the ropes turns him', has(G, /Silk turns him/) && G.x[0] === 1 && G.x[1] === 0, G);
G = run(at('silk', 'iron', 3), [['cross']], [['high']]); ok('S3 long arms: his Cross reaches at Long', has(G, /guard takes the Cross/), G);
G = run(at('ghost', 'iron', 3), [['cross']], [['high']]); ok('S4 ...another man\'s falls short', has(G, /Ghost: Cross falls short/), G);
// the pressure fighter: Walk In, and the heavy punch on a punching man
G = run(at('silk', 'iron', 3, { 0: { head: 46 }, 1: { mo: 2 } }), [['cross']], [['walkin', 'over']]);
ok('K1 Walk In takes his cross on the guard, the Overhand lands on a punching man it leaves hurt: knockdown', has(G, /Iron's guard takes the Cross/) && has(G, /KNOCKDOWN: Silk walked onto the Overhand and Silk was hurt/) && G.kds[1] === 1, G);
G = run(at('silk', 'iron', 3, { 1: { mo: 2 } }), [['cross']], [['walkin', 'over']]); ok('K1b ...on a fresh man it only lands', has(G, /Iron: Overhand lands 8/) && !has(G, /KNOCKDOWN/), G);
G = at('silk', 'iron', 2, { 0: { head: 44 } }); G.kds[1] = 2; run(G, [['cross']], [['slip', 'cross']]); ok('K2 three knockdowns win the bout', G.over && G.winner === 1 && G.how === '3 knockdowns', G);
// what was CUT stays cut
G = run(at('silk', 'iron', 2), [['cross']], [['stepout']]); ok('C1 a punch thrown alone carries no penalty and no bonus', has(G, /Silk: Cross lands 5/), G);
G = at('silk', 'iron', 2); G.f[1].gm = 1; run(G, [['jab'], ['cross']], [['high']]); ok('C2 a broken guard: the next punch lands plain (no x1.5)', has(G, /GUARD BREAK/) && has(G, /Silk: Cross lands 5/), G);
G = at('silk', 'iron', 2); { const st0 = G.f[1].st; run(G, [['bjab']], [['stepout']]); ok('C3 body damage takes no stamina', G.f[1].st === Math.min(G.f[1].stMax, st0 - 1 + TUNE.stBack), G); }
console.log(bad ? `CORE3_CHECK FAIL ${bad} of ${n}` : `CORE3_CHECK ok ${n}`); process.exit(bad ? 1 : 0);
