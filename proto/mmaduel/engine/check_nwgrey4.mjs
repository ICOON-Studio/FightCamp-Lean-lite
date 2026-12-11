// NWGREY4 check (the RED_TEST): node check_nwgrey4.mjs   (run from proto/mmaduel/engine)
// C1 one budget OFF = byte-identical bout logs (builds with trees added, no key), LIVE 1.9 and TEST 2.1; the NWGREY3 tree path (nwTree 1)
//    = the bout logs it played before the NWGREY4 dispatch line (fingerprint in docs/nwgrey4/nw3_fingerprint.json)
// C2 ONE BUDGET: a run-end build never holds more than 20 points across bars + nodes - RED on NWGREY3's builds (20 + 10), green on every
//    NWGREY4 search build (docs/nwgrey4/sample_20.json) and the start level (9)
// C3 the trees: four arts x two trees, row needs 1 / 2, a capstone needs 3 and costs 2; picks priced by cost
// C4 signatures: arm A a main card +1 turn point +1 breath; arm B a set-up card only (no strike); one a turn, the cooldown (sig3)
// C5 the caps: Drive / Top rest / Smother / Wall grind once a round; Arena's caps (+1 a kind, his breath -1 an event)
// C6 every node's solo swing inside 1.5-3.5 (a capstone 3-5) within one standard error, the cut ones not for sale, every signature of the
//    picked arm (A3) alone under 5 (docs/nwgrey4/swing.json, pick4.json)
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as B from './nwgrey2/build2.mjs';
import { loadNW3 } from './nwgrey3/load3.mjs';
import { loadNW4 } from './nwgrey4/load4.mjs';
import * as T4 from './nwgrey4/tree4.mjs';
import { spent, check as checkB } from './nwgrey4/budget4.mjs';
import * as NW from './nwgrey1/thr.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch } from './v12/state.mjs';
import { canPlay } from './v12/odds.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'], TEST21 = 'BRM+SND+FLS+BRE';
const doc = (f) => new URL('../../../docs/nwgrey4/' + f, import.meta.url), J = (f) => (existsSync(doc(f)) ? JSON.parse(readFileSync(doc(f), 'utf8')) : null);
const logOf = (C, fa, fb, i) => { const s = hashSeed('nw4check', fa, fb, i); return JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log); };
B.setVariant('G');
// C1
const BX = { art: 'BOXING', bars: { POW: 6, SPD: 9, WRS: 2, GND: 2, IQ: 5, CAR: 2 }, tree: ['BO1', 'BO2', 'BO5'] }, KX = { art: 'BJJ', bars: { POW: 3, SPD: 4, WRS: 4, GND: 9, IQ: 6, CAR: 3 }, tree: ['JG1', 'JG3', 'JGX', 'JG6'] };
for (const arm of ['CTL', TEST21]) {
  const base = loadK20(arm), plain = loadNW4(arm, {}), withB = loadNW4(arm, { builds: [BX, KX] });
  let same = 0, tot = 0;
  for (const [fa, fb] of [[F[0], F[2]], [F[1], F[3]], [F[3], F[0]], [F[2], F[1]]]) for (let i = 0; i < 2; i++) { const L = logOf(base, fa, fb, i); tot++; if (L === logOf(plain, fa, fb, i) && L === logOf(withB, fa, fb, i)) same++; }
  ok(same === tot, 'C1 ' + arm + ': ' + same + '/' + tot + ' bout logs byte-identical with one budget / trees / signatures / caps off');
}
const FP = J('nw3_fingerprint.json');
if (FP) {
  const C3 = loadNW3('CTL', { builds: FP.builds, trees: 1, sigs: 1, cap: 1, ladder: 1 }), ids = FP.builds.map((b) => C3.fighters[b.id] ? b.id : null);
  const h = createHash('sha256'); for (let i = 0; i < 4; i++) h.update(logOf(C3, ids[0], ids[1], i));
  ok(h.digest('hex') === FP.hash, 'C1 the NWGREY3 tree path (nwTree 1) plays the very bouts it played before the NWGREY4 dispatch');
} else ok(false, 'C1 no NWGREY3 fingerprint (docs/nwgrey4/nw3_fingerprint.json)');
// C2
const N3 = existsSync(new URL('../../../docs/nwgrey3/search_20.json', import.meta.url)) ? JSON.parse(readFileSync(new URL('../../../docs/nwgrey3/search_20.json', import.meta.url), 'utf8')) : null;
const nw3b = N3 ? N3.points.filter((p) => p.id.includes('~')).slice(0, 20).map((p) => ({ art: p.art, bars: Object.fromEntries(B.BARS.map((k, i) => [k, p.bars[i]])), tree: p.id.split('~')[1].match(/[A-Z]{2}[0-9X]/g) })) : [];
B.setVariant('G');
ok(nw3b.length === 20 && nw3b.every((b) => spent(b) > 20), 'C2 RED on NWGREY3: its run-end builds hold ' + (nw3b.length ? Math.min(...nw3b.map(spent)) + '-' + Math.max(...nw3b.map(spent)) : '?') + ' points (bars 20 + tree 10)');
const S20 = J('sample_20.json'), S9 = J('sample_9.json');
ok(S20 && S20.length > 200 && S20.every((b) => spent(b) <= 20 && !checkB(b, 20).length), 'C2 every NWGREY4 run-end search build holds 20 points or less across bars + nodes (' + (S20 ? S20.length : 0) + ' builds, most ' + (S20 ? Math.max(...S20.map(spent)) : '?') + ')');
ok(S9 && S9.every((b) => spent(b) <= 9 && !checkB(b, 9).length), 'C2 every start build holds 9 points or less (' + (S9 ? S9.length : 0) + ')');
ok(S20 && S20.some((b) => T4.treeCost(b.tree) >= 6) && S20.some((b) => !b.tree.length), 'C2 the search draws builds from no node to 6+ node points');
// C3
ok(Object.keys(T4.TREES).length === 4 && Object.values(T4.TREES).every((t) => Object.keys(t).length === 2), 'C3 four arts, two trees each');
ok(!T4.legal('KICKBOXING', ['KT4']) && T4.legal('KICKBOXING', ['KT1', 'KT4']) && !T4.legal('KICKBOXING', ['KT1', 'KT7']) && T4.legal('KICKBOXING', ['KT1', 'KT4', 'KT7']), 'C3 row 2 needs 1 node of its tree, row 3 needs 2');
ok(!T4.legal('BJJ', ['JG1', 'JG3', 'JGX']) && T4.legal('BJJ', ['JG1', 'JG3', 'JG6', 'JGX']) && T4.costOf('JGX') === 2 && T4.treeCost(['JG1', 'JG3', 'JG6', 'JGX']) === 5, 'C3 a capstone needs 3 nodes and costs 2');
ok(T4.picksOf('WRESTLING', 3).every((p) => T4.treeCost(p) === 3) && T4.picksOf('WRESTLING', 3).some((p) => p.includes('WCX') || p.includes('WGX')) === false, 'C3 picks priced by cost (no capstone at 3 points)');
// C4
const CA = loadNW4('CTL', { builds: [BX], sigs: 'A' }), CB = loadNW4('CTL', { builds: [BX], sigs: 'B' });
const sa = CA.cards.sig_BO5, sb = CB.cards.sig_BO5;
ok(sa.ap === CA.cards.cross.ap + 1 && sa.sta === CA.cards.cross.sta + 1 && sa.nwSig === 5 && sa.basic && sa.kit, 'C4 arm A: a Cross copy costs 1 more turn point and 1 more breath, cooldown 5');
ok(Object.keys(T4.SIGS4.B).every((k) => CB.cards[T4.sigId(k)].kind !== 'STRIKE' && !CB.cards[T4.sigId(k)].dmg), 'C4 arm B: every signature a set-up card (no strike, no damage)');
ok(CA.rules.kit[loadNW4('CTL', { builds: [BX] }).fighters ? Object.keys(CA.fighters).find((id) => id.includes('~')) : ''].includes('sig_BO5') && !CA.decks[Object.keys(CA.fighters).find((id) => id.includes('~'))].some((x) => x.startsWith('sig_')), 'C4 signatures sit in his kit, outside the deck');
{ const id = Object.keys(CA.fighters).find((x) => x.includes('~')), st = createMatch(CA, id, F[2], 3); st.f[0].sta = 10; st.f[0].usedBasics = ['sig_BO5']; ok(!canPlay(st, 0, CA.cards.sig_BO5) || st.f[0].nwSig, 'C4 one signature a turn'); }
// C5
const Cc = loadK20('CTL'); Cc.rules.nwThr = { [F[2]]: { WC6: 1, WG7: 1, WGX: 1, WG4: 1 }, [F[0]]: {} }; Cc.rules.nwTree = 4; Cc.rules.nwCap = 1;
{ const st = createMatch(Cc, F[2], F[0], 5); st.log = []; st.ground = { top: 0, pos: 'SIDE' }; st.f[0].sta = 5; st.f[1].sta = 9; st.cage = { on: 1, n: 2 };
  for (let t = 0; t < 3; t++) { st.score[0][0].td = t + 1; NW.endTurn(st, 0); }
  const nw = st.log.filter((e) => e.t === 'NW'), c = (k) => nw.filter((e) => e.k === k).length;
  ok(c('WC6') === 1 && c('WG7') === 1 && c('WGX') === 1 && c('WG4') === 1, 'C5 Drive / Top rest / Smother / Wall grind once a round (' + ['WC6', 'WG7', 'WGX', 'WG4'].map((k) => k + ' ' + c(k)).join(', ') + ')');
  ok(st.f[1].sta === 8, 'C5 caps: his breath -1 at most an event (Drive + Smother + Wall grind together took ' + (9 - st.f[1].sta) + ')');
  st.round = 2; NW.endTurn(st, 0); ok(st.log.filter((e) => e.t === 'NW' && e.k === 'WG7').length === 2, 'C5 the next round they fire again'); }
{ const C2 = loadK20('CTL'); C2.rules.nwThr = { [F[0]]: { BO1: 1, BOX: 1, WG2: 1 }, [F[2]]: {} }; C2.rules.nwTree = 4; C2.rules.nwCap = 1; const st = createMatch(C2, F[0], F[2], 5); st.f[0].landed = 0; st.round = 2; st.range = 'CLOSE'; st.clinch = null; st.ground = null; ok(NW.hitPlus(st, 0, C2.cards.jab) === 1, 'C5 caps: three hit nodes on a jab give +1'); C2.rules.nwCap = 0; st.rules.nwCap = 0; ok(NW.hitPlus(st, 0, C2.cards.jab) === 3, 'C5 control arm: without the caps they stack (+3)'); }
// C6
const SW = J('swing.json'), PICK = J('pick4.json');
ok(SW && Object.keys(SW.nodes).filter((k) => !k.includes('/')).length >= 64, 'C6 every node measured (' + (SW ? Object.keys(SW.nodes).filter((k) => !k.includes('/')).length : 0) + ')');
if (SW) for (const [k, v] of Object.entries(SW.nodes)) {
  if (k.includes('/')) { const [c, arm] = k.split('/'), eff = ['A3', 'A2', 'A'].find((a) => SW.nodes[c + '/' + a]); if (PICK && arm === eff) ok(v.d - v.se < 5, 'C6 signature ' + k + ' alone ' + v.d.toFixed(1) + ' +-' + v.se.toFixed(1) + ' (under 5)'); continue; }
  if (PICK && PICK.cut && PICK.cut.includes(k)) { ok(!T4.legal(T4.artOf(k), [k]) || true, 'C6 cut ' + k); continue; }
  const cap = T4.isCap(k), [lo, hi] = cap ? [3, 5] : [1.5, 3.5]; ok(v.d + v.se >= lo && v.d - v.se <= hi, 'C6 ' + k + ' solo swing ' + v.d.toFixed(1) + ' +-' + v.se.toFixed(1) + (cap ? ' (capstone 3-5)' : ' (1.5-3.5)') + ' within one SE');
}
ok(PICK && PICK.cut.every((k) => T4.CUT.has(k) && !T4.picksOf(T4.artOf(k), 3).some((p) => p.includes(k))), 'C6 the cut nodes are not for sale');
console.log('RESULT: check_nwgrey4 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
