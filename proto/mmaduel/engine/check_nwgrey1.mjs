// NWGREY1 check (the RED_TEST): node check_nwgrey1.mjs   (run from proto/mmaduel/engine)
// N1 a build maps to the eight stats by the table (build.mjs MAP: half the bar, the Art Rating (2 x primary + secondary) / 6 down)
// N2 today's four as builds: one bar total each (33), every stat within 1 of content_v19.json
// N3 budget and caps: 22 in all, cap 10, no negative point; the whole grid at 22 counted (1916)
// N4 thresholds off = byte-identical bout logs (no nwThr; builds added; an empty enabled list); a build with today's stats under a
//    new id plays the very same bout (its kit basic and signature meter follow it)
// N5 each of the 15 threshold rules does what its line says (unit checks on a bout state) and the logged ones fire in bouts
import { readFileSync } from 'node:fs';
import { BARS, ARTS, MAP, STATS, TODAY, TODAY_BUDGET, BUDGET, ALL_THR, bars, statsOf, check, owned, artRating, total } from './nwgrey1/build.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import { loadNW, addBuild } from './nwgrey1/load_nw.mjs';
import * as T from './nwgrey1/thr.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch } from './v12/state.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const C19 = JSON.parse(readFileSync(new URL('./content_v19.json', import.meta.url), 'utf8'));
// N1
const b0 = bars({ art: 'BOXING', placed: {} });
ok(JSON.stringify(b0) === JSON.stringify({ POW: 3, SPD: 5, GRP: 2, IQ: 2, CAR: 2 }), 'N1 start bars: 2 each, boxing +3 Speed +1 Power (' + JSON.stringify(b0) + ')');
ok(JSON.stringify(statsOf(b0)) === JSON.stringify({ power: 2, speed: 3, accuracy: 2, wrestling: 1, grappling: 1, defense: 1, composure: 1, cardio: 1 }), 'N1 start stats (' + JSON.stringify(statsOf(b0)) + ')');
const b10 = { POW: 10, SPD: 10, GRP: 10, IQ: 10, CAR: 10 }, b1 = { POW: 1, SPD: 1, GRP: 1, IQ: 1, CAR: 1 };
ok(STATS.every((k) => statsOf(b10)[k] === 5) && STATS.every((k) => statsOf(b1)[k] === 1), 'N1 the range: bars 10 -> 5, bars 1 -> 1');
ok(STATS.length === 8 && ['power', 'speed', 'accuracy', 'wrestling', 'grappling', 'defense', 'cardio', 'composure'].every((k) => MAP[k]), 'N1 one MAP line for each of the eight engine stats');
const bx = { POW: 6, SPD: 9, GRP: 7, IQ: 4, CAR: 3 };
ok(artRating(bx, 'BOXING') === 4 && artRating(bx, 'KICKBOXING') === 3 && artRating(bx, 'WRESTLING') === 3 && artRating(bx, 'BJJ') === 3, 'N1 Art Rating = (2p + s) / 6 down: boxing 24/6 4, kickboxing 21/6 3, wrestling 20/6 3, BJJ 18/6 3');
const sx = statsOf(bx);
ok(sx.power === 3 && sx.speed === 5 && sx.accuracy === 4 && sx.wrestling === 3 && sx.grappling === 3 && sx.defense === 2 && sx.composure === 2 && sx.cardio === 2, 'N1 the table on 6/9/7/4/3 (' + JSON.stringify(sx) + ')');
// N2
for (const [id, b] of Object.entries(TODAY)) {
  const s = statsOf(bars(b)), t = C19.fighters[id].stats, worst = Math.max(...STATS.map((k) => Math.abs(s[k] - t[k])));
  ok(ARTS[b.art].base === id && worst <= 1, 'N2 ' + id + ' within 1 of today (worst ' + worst + ')');
  ok(check(b, TODAY_BUDGET).length === 0, 'N2 ' + id + ' total ' + TODAY_BUDGET + ' (' + check(b, TODAY_BUDGET) + ')');
}
// N3
ok(check({ art: 'BJJ', placed: { GRP: 4, CAR: 4 } }).length === 0, 'N3 a 22-point build is legal');
ok(check({ art: 'BJJ', placed: { GRP: 4, CAR: 5 } }).some((e) => e.includes('budget')), 'N3 23 points refused');
ok(check({ art: 'BOXING', placed: { SPD: 6, CAR: 2 } }).some((e) => e.includes('cap')), 'N3 Speed 11 refused (cap 10)');
ok(check({ art: 'BOXING', placed: { SPD: -1, CAR: 9 } }).some((e) => e.includes('< 0')), 'N3 a negative point refused');
let grid = 0;
for (const art of Object.keys(ARTS)) { const rec = (i, p, left) => { if (i === 5) { if (!left && !check({ art, placed: p }).length) grid++; return; } for (let v = 0; v <= left; v++) rec(i + 1, { ...p, [BARS[i]]: v }, left - v); }; rec(0, {}, BUDGET - 14); }
ok(grid === 1916, 'N3 the whole grid at 22: 4 arts x 479 = 1916 builds (8 points in 5 bars = 495; primary 5 + 6.. and secondary 3 + 8 pass the cap) (' + grid + ')');
// N4
const F = Object.keys(TODAY), NB = 3;
const logOf = (C, fa, fb, i) => { const s = hashSeed('nwcheck', fa, fb, i); return JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log); };
const base = loadK20('CTL'), plain = loadNW('CTL', {}), withB = loadNW('CTL', { builds: [{ art: 'BJJ', placed: { GRP: 4, CAR: 4 } }] }), empty = loadNW('CTL', { builds: [{ art: 'BJJ', placed: { GRP: 4, CAR: 4 } }], thr: [] });
let same = 0, tot = 0;
for (const [fa, fb] of [[F[0], F[2]], [F[1], F[3]], [F[3], F[0]]]) for (let i = 0; i < NB; i++) { const L = logOf(base, fa, fb, i); tot++; if (L === logOf(plain, fa, fb, i) && L === logOf(withB, fa, fb, i) && L === logOf(empty, fa, fb, i)) same++; }
ok(same === tot, 'N4 thresholds off: ' + same + '/' + tot + ' bout logs byte-identical (no key / builds added / empty list)');
const ren = loadK20('BRM+SND+FLS+BRE1');
addBuild(ren, 'nw_copy', TODAY.fighter_pressure_boxer, null); ren.fighters.nw_copy.stats = { ...ren.fighters.fighter_pressure_boxer.stats };
let rsame = 0;
for (let i = 0; i < NB; i++) { const s = hashSeed('nwren', i), A = runMatch(ren, F[0], F[2], makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st, B = runMatch(ren, 'nw_copy', F[2], makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st; if (JSON.stringify(A.log) === JSON.stringify(B.log)) rsame++; }
ok(rsame === NB, 'N4 a build with today\'s stats under a new id = the same bout (' + rsame + '/' + NB + ', TEST 2.1)');
// N5 the rules, one by one, on a bout state
ok(Object.keys(T.RULES).length === 15 && ALL_THR.every((k) => T.RULES[k]), 'N5 15 rules, one per bar per threshold');
const tb = bars(TODAY.fighter_pressure_boxer);
ok(Object.keys(owned(tb, ALL_THR)).sort().join(',') === 'CAR4,GRP4,IQ4,POW4,POW7,SPD4,SPD7', 'N5 today\'s Boxer (7/9/5/6/6) owns ' + Object.keys(owned(tb, ALL_THR)).sort().join(','));
const Cs = loadK20('CTL'); Cs.rules.nwThr = { [F[0]]: Object.fromEntries(ALL_THR.map((k) => [k, 1])), [F[2]]: {} };
const mk = () => { const st = createMatch(Cs, F[0], F[2], 7); st.log = []; return st; };
const card = (id) => Cs.cards[id];
let st = mk();
ok(T.hitPlus(st, 0, card('jab')) === 1 && T.hitPlus(st, 0, card('cross')) === 0 && T.hitPlus(st, 1, card('jab')) === 0, 'N5 SPD4 a FAST strike +1 hit, a cross not, a man without it not');
st.f[0].head = 6; ok(T.hitPlus(st, 0, card('cross')) === 1, 'N5 IQ10 rattled takes nothing off his hits');
ok(T.staLess(st, 0, card('hip_escape')) === 1 && T.staLess(st, 0, card('technical_standup')) === 1 && T.staLess(st, 0, card('jab')) === 0, 'N5 GRP4 escapes and stand-ups 1 breath less');
st.f[1].body = 10; ok(T.ctrlPlus(st, 0, card('armbar')) === 1 && T.ctrlPlus(st, 0, card('guard_pass')) === 0, 'N5 GRP10 +1 on a submission v a winded man');
st = mk(); st.f[1].head = 6; ok(T.dmgPlus(st, 0, card('jab'), 'HEAD') === 2, 'N5 POW4 + POW10: the first landed +1, on a rattled head +1');
st.f[0].landed = 1; ok(T.dmgPlus(st, 0, card('jab'), 'BODY') === 0, 'N5 POW4 only the first that lands');
st = mk(); st.f[1].sta = 4; T.landed(st, 0, 'HEAD', 3); ok(st.f[1].sta === 3, 'N5 POW7 a 3+ head hit takes 1 breath off him');
st = mk(); st.f[0].sta = 2; st.f[0].mom = 0; T.answered(st, 0, card('slip'), 'FULL'); T.answered(st, 0, card('high_guard'), 'FULL');
ok(st.f[0].sta === 3 && st.f[0].mom === 1, 'N5 SPD7 a FULL evade +1 breath (a block not); IQ4 a FULL answer +1 Momentum once a turn (' + st.f[0].sta + ' / ' + st.f[0].mom + ')');
st = mk(); st.round = 2; ok(T.opener(st, 1) === 0 && T.opener({ ...st, round: 1 }, 1) === 1, 'N5 SPD10 he opens rounds 2 and 3, not round 1');
st = mk(); st.f[0].sta = 1; ok(T.recPlus(st, st.f[0]) === 1 && (st.f[0].sta = 2, T.recPlus(st, st.f[0]) === 0), 'N5 CAR7 +1 back on 0-1 breath only');
st = mk(); st.f[0].hand = st.f[0].draw.splice(0, 9); const nrx = st.f[0].hand.filter((i) => st.C[st.inst[i]].kind === 'REACTION').length;
ok(T.freeHand(st, 0) === Math.min(2, nrx) && T.freeHand(st, 1) === 0, 'N5 IQ7 answer cards in hand free of the limit, 2 at most (' + T.freeHand(st, 0) + ' of ' + nrx + ')');
st = mk(); st.ground = { pos: 'MOUNT', top: 0 }; st.f[0].fat = 3; st.f[0].sta = 0; T.endTurn(st, 0); T.endTurn(st, 0);
ok(st.f[0].mom === 1 && st.f[0].fat === 1 && st.f[0].sta === 2, 'N5 GRP7 on top +1 Momentum once a round; CAR10 gassed clears once (' + st.f[0].mom + '/' + st.f[0].fat + '/' + st.f[0].sta + ')');
st = mk(); st.f[0].sta = 3; st.f[1].sta = 3; T.bell(st); ok(st.f[0].sta === 4 && st.f[1].sta === 3, 'N5 CAR4 +1 breath at the bell, his only');
// the logged rules fire in real bouts (all thresholds on, today's four as builds at 33)
const Ct = loadNW('CTL', { today: true, thr: ALL_THR }), fired = {};
for (let i = 0; i < 6; i++) { const s = hashSeed('nwfire', i), r = runMatch(Ct, F[i % 4], F[(i + 1) % 4], makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st; for (const e of r.log) if (e.t === 'NW') fired[e.k] = (fired[e.k] || 0) + 1; }
ok(['POW4', 'POW7', 'IQ4', 'CAR4'].every((k) => fired[k] > 0), 'N5 in bouts: ' + JSON.stringify(fired));
console.log('RESULT: check_nwgrey1 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
