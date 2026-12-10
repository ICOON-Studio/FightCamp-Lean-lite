// NWGREY3 check (the RED_TEST): node check_nwgrey3.mjs   (run from proto/mmaduel/engine)
// T1 trees + signatures + caps OFF = byte-identical bout logs (no key; builds added; the ladder alone = NWGREY2's), LIVE 1.9 and TEST 2.1
// T2 grapplers that grow: the +11 swing (docs/nwgrey3/grow.json, nwgrey3/run3.mjs grow) - a grappler's +11 points buy within a factor
//    1.5 of a striker's: RED on NWGREY2's packages (ECB2), green on the pick; today's four rebuild every engine stat within 1 (the pick)
// T3 the tree rules: rows need 2 / 4 points in the tree, a capstone 6, one capstone an art in 10 points
// T4 signatures: cooldown in his own turns, one a turn, outside the deck (copies, kit)
// T5 Arena's caps: one bonus of each kind (+1), his breath -1 an event, +1 Momentum a round from all build triggers
// T6 every node's solo swing inside 2-6 (capstone 4-6) - docs/nwgrey3/swing.json (nwgrey3/run3.mjs node)
import { readFileSync, existsSync } from 'node:fs';
import * as B from './nwgrey2/build2.mjs';
import { todayBuilds } from './nwgrey2/fit2.mjs';
import { loadNW2 } from './nwgrey2/load2.mjs';
import { loadNW3 } from './nwgrey3/load3.mjs';
import * as T3 from './nwgrey3/tree3.mjs';
import * as S3 from './nwgrey3/sig3.mjs';
import * as NW from './nwgrey1/thr.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch } from './v12/state.mjs';
import { canPlay } from './v12/odds.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const C19 = JSON.parse(readFileSync(new URL('./content_v19.json', import.meta.url), 'utf8'));
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'], TEST21 = 'BRM+SND+FLS+BRE';
const PICK3 = JSON.parse(readFileSync(new URL('./nwgrey3/pick3.json', import.meta.url), 'utf8'));
const logOf = (C, fa, fb, i) => { const s = hashSeed('nw3check', fa, fb, i); return JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log); };
// T1
B.setVariant('ECB2');
for (const arm of ['CTL', TEST21]) {
  const base = loadK20(arm), plain = loadNW3(arm, {}), withB = loadNW3(arm, { builds: [{ art: 'BOXING', bars: { POW: 6, SPD: 9, WRS: 2, GND: 2, IQ: 5, CAR: 2 }, tree: ['BO1', 'BO5'] }] });
  const lad2 = loadNW2(arm, { today: true, thr: ['POW4', 'SPD4', 'IQ4', 'CAR4', 'WRS7'], thrV: 2 }), lad3 = loadNW3(arm, { today: true }); lad3.rules.nwThr = lad2.rules.nwThr; lad3.rules.nwThrV = 2;
  let same = 0, tot = 0, lad = 0;
  for (const [fa, fb] of [[F[0], F[2]], [F[1], F[3]], [F[3], F[0]], [F[2], F[1]]]) for (let i = 0; i < 2; i++) { const L = logOf(base, fa, fb, i); tot++; if (L === logOf(plain, fa, fb, i) && L === logOf(withB, fa, fb, i)) same++; if (logOf(lad2, fa, fb, i) === logOf(lad3, fa, fb, i)) lad++; }
  ok(same === tot, 'T1 ' + arm + ': ' + same + '/' + tot + ' bout logs byte-identical with trees / signatures / caps off');
  ok(lad === tot, 'T1 ' + arm + ': the ladder alone through the NWGREY3 hooks = NWGREY2 (' + lad + '/' + tot + ')');
}
// T2
const G = existsSync(new URL('../../../docs/nwgrey3/grow.json', import.meta.url)) ? JSON.parse(readFileSync(new URL('../../../docs/nwgrey3/grow.json', import.meta.url), 'utf8')) : null;
ok(G && G.ECB2 && !G.ECB2.pass && G.ECB2.ratio > 1.5, 'T2 RED on NWGREY2 (ECB2): the strikers\' +11 more than 1.5x the grapplers\' (' + (G && G.ECB2 && G.ECB2.ratio.toFixed(2)) + ')');
ok(G && G[PICK3.map] && G[PICK3.map].pass, 'T2 the pick ' + PICK3.map + ': within a factor 1.5 (' + (G && G[PICK3.map] && G[PICK3.map].ratio.toFixed(2)) + ')');
B.setVariant(PICK3.map);
const TB = todayBuilds();
ok(TB && TB.placed === PICK3.runEnd, 'T2 today\'s four sit at the run end (' + (TB && TB.placed) + ' placed)');
for (const id of F) { const s = B.statsOf(TB.builds[id].bars), t = C19.fighters[id].stats; ok(B.STATS.every((k) => Math.abs(s[k] - t[k]) <= 1), 'T2 ' + id + ' every engine stat within 1'); }
ok(['WRESTLING', 'BJJ'].every((a) => { const k = B.ARTS[a].p, s = B.statsOf({ POW: 2, SPD: 2, WRS: 2, GND: 2, IQ: 2, CAR: 2, [k]: B.floorOf(a, k) }); return (k === 'WRS' ? s.wrestling : s.grappling) < 5; }), 'T2 a fresh grappler starts below his cap (his art bar at its floor reads under 5)');
B.setVariant('ECB2');
// T3
ok(!T3.legal('BOXING', ['BO4']) && T3.legal('BOXING', ['BO1', 'BO2', 'BO4']), 'T3 a row-2 node needs 2 points in its tree');
ok(!T3.legal('BOXING', ['BO1', 'BO2', 'BO3', 'BO7']) && T3.legal('BOXING', ['BO1', 'BO2', 'BO3', 'BO4', 'BO7']), 'T3 a row-3 node needs 4');
ok(!T3.legal('BOXING', ['BO1', 'BO2', 'BO3', 'BO4', 'BO5', 'BOX']) && T3.legal('BOXING', ['BO1', 'BO2', 'BO3', 'BO4', 'BO5', 'BO6', 'BOX']), 'T3 a capstone needs 6');
ok(T3.picksOf('WRESTLING', 10).every((p) => !(p.includes('WCX') && p.includes('WGX'))), 'T3 one capstone an art in 10 points');
ok(T3.sigsOf(['BO5', 'BO9', 'BP5']).length === 2, 'T3 two signature slots');
// T4
const Cs = loadNW3('CTL', { builds: [{ id: 'nw3_box', art: 'BOXING', bars: { POW: 6, SPD: 9, WRS: 2, GND: 2, IQ: 5, CAR: 2 }, tree: ['BO5', 'BO9'] }], sigs: 1 });
const cross = Cs.cards.sig_BO5, jab = Cs.cards.sig_BO9;
ok(cross && cross.basic && cross.nwSig === 5 && cross.sta === Cs.cards.cross.sta + 1 && cross.dmg === Cs.cards.cross.dmg && !Cs.decks.nw3_box.some((x) => x.startsWith('sig_')) && Cs.rules.kit.nw3_box.includes('sig_BO5') && Cs.rules.kit.nw3_box.includes('sig_BO9'), 'T4 signatures are copies outside the deck, in his kit (cooldown 5, 1 more breath)');
let st = createMatch(Cs, 'nw3_box', F[2], 3); st.range = 'MID'; const f = st.f[0];
f.sta = 10; ok(canPlay(st, 0, cross) && canPlay(st, 0, jab), 'T4 both signatures ready at the start');
f.usedBasics = ['sig_BO5']; ok(!canPlay(st, 0, jab), 'T4 one signature a turn');
const seq = []; S3.turnStart(st, f); f.usedBasics = []; for (let t = 0; t < 5; t++) { seq.push(canPlay(st, 0, cross) ? 1 : 0); S3.turnStart(st, f); }
ok(seq.join('') === '00001', 'T4 cooldown 5: blocked his next 4 turns, back on the fifth (' + seq.join('') + ')');
// T5 caps
const Cc = loadK20('CTL'); Cc.rules.nwThr = { [F[0]]: { BO1: 1, BOX: 1, BO4: 1, BPX: 1, BP4: 1, BP8: 1, BO3: 1 }, [F[2]]: {} }; Cc.rules.nwTree = 1;
const mk = (cap) => { Cc.rules.nwCap = cap; const s = createMatch(Cc, F[0], F[2], 5); s.log = []; s.range = 'MID'; return s; };
const two = (s) => { s.f[0].landed = 1; s.f[0].nwBodyAct = s.actNo; s.f[0].nwCS = 1; return NW.dmgPlus(s, 0, Cc.cards.cross, 'HEAD'); };
st = mk(0); ok(NW.hitPlus(st, 0, Cc.cards.jab) === 2 && two(st) === 3, 'T5 control arm: without the caps bonuses of a kind stack');
st = mk(1); ok(NW.hitPlus(st, 0, Cc.cards.jab) === 1 && two(st) === 1, 'T5 caps: +1 hit, +1 damage at most a card');
st = mk(1); st.f[0].landed = 2; st.f[0].mom = 0; NW.endTurn(st, 0); NW.endTurn(st, 0); ok(st.f[0].mom === 1, 'T5 caps: +1 Momentum a round from all build triggers (' + st.f[0].mom + ')');
st.round = 2; NW.endTurn(st, 0); ok(st.f[0].mom === 2, 'T5 caps: the next round +1 again');
st = mk(1); st.f[0].nwBodyAct = st.actNo; const s0 = st.f[1].sta; NW.landed(st, 0, 'HEAD', 3); ok(st.f[1].sta === s0 - 1, 'T5 caps: his breath -1 an event');
// T6
const SW = existsSync(new URL('../../../docs/nwgrey3/swing.json', import.meta.url)) ? JSON.parse(readFileSync(new URL('../../../docs/nwgrey3/swing.json', import.meta.url), 'utf8')) : null;
ok(SW && Object.keys(SW.nodes).length >= 40, 'T6 every node measured (' + (SW ? Object.keys(SW.nodes).length : 0) + ')');
if (SW) for (const [k, v] of Object.entries(SW.nodes)) { const cap = k.endsWith('X'); ok(cap ? v.d >= 4 && v.d <= 6 : v.d >= 2 && v.d <= 6, 'T6 ' + k + ' solo swing ' + v.d.toFixed(1) + (cap ? ' (capstone 4-6)' : ' (2-6)')); }
console.log('RESULT: check_nwgrey3 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
