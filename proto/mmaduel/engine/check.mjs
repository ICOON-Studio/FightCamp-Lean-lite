// Executable checks: the kit's acceptance scenarios the match engine covers (qa/acceptance_tests.json),
// boundary tests for the integer formulas (7.1, 9.2, 9.3) and the integration tests of 28.2.
// Prints "MMACORE CHECK: <passed>/<total>" and every failing id.
import { loadContent, validateDeck } from './content.mjs';
import { createMatch, recovery, blockReduction, mod2 } from './state.mjs';
import { startActivation, endActivation, advance, canPlay } from './rules.mjs';
import { playCard, contest, reactionScore, strikeScore } from './effects.mjs';
import { runMatch } from './match.mjs';
import { makeLookahead } from './bots.mjs';
import { makePlan } from './plans.mjs';

const C = loadContent();
const B = 'fighter_pressure_boxer', K = 'fighter_kickboxer', W = 'fighter_chain_wrestler', J = 'fighter_bjj_technician';
const results = [];
const NOT_ENGINE = { T012: 'career/ranked content layer', T021: 'career map', T022: 'reward ledger', T023: 'mastery',
  T024: 'career upgrades', T025: 'online reaction timer', T027: 'fight camp', T028: 'achievements' };
function check(id, fn) {
  try { const r = fn(); results.push({ id, ok: r === true, why: r === true ? '' : String(r) }); }
  catch (e) { results.push({ id, ok: false, why: 'threw ' + e.message.split('\n')[0] }); }
}
const eq = (a, b, what) => (JSON.stringify(a) === JSON.stringify(b) ? true : what + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b));
const all = (...xs) => xs.find((x) => x !== true) ?? true;

// A bare test state: fighter 0 active, empty hands, standing at the given range.
function bare(fa, fb, range = 'MID') {
  const st = createMatch(C, fa, fb, 7);
  for (const f of st.f) { f.draw = []; f.hand = []; f.discard = []; f.sta = 10; f.ap = 3; }
  st.active = 0; st.range = range; st.actNo = 1; st.log = [];
  return st;
}
function give(st, pi, id) { st.inst.push(id); const iid = st.inst.length - 1; st.f[pi].hand.push(iid); return iid; }
const pass = { act: () => null, react: () => null };
const reactWith = (id) => ({ act: () => null, react: (st, pi, q, opts) => opts.find((i) => st.inst[i] === id) ?? null });
function counting(inner) { const c = { calls: 0, act: () => null, react: (...a) => { c.calls++; return inner.react(...a); } }; return c; }

check('T001', () => { const st = bare(W, B); st.f[1].head = 2; const iid = give(st, 0, 'cross');
  playCard(st, [pass, pass], 0, iid, 'HEAD'); return all(eq(st.f[1].head, 0, 'head'), eq(st.over && [st.over.method, st.over.winner], ['KO', 0], 'result')); });

function evadeCase(acc, speed) {
  const st = bare(B, B); st.f[0].s = { ...st.f[0].s, accuracy: acc, speed: 3 }; st.f[1].s = { ...st.f[1].s, speed, defense: 3 };
  give(st, 1, 'slip'); const iid = give(st, 0, 'cross'); st.f[1].token = 1;
  const score = strikeScore(st, 0, st.C.cross, st.C.cross.effects[1], false);
  const rs = reactionScore(st, 1, st.C.slip, { c: st.C.cross });
  playCard(st, [pass, reactWith('slip')], 0, iid, 'HEAD');
  return { st, score, rs, res: st.log.find((e) => e.t === 'CONTEST')?.res };
}
check('T002', () => { const r = evadeCase(5, 7); return all(eq([r.score, r.rs], [7, 9], 'scores'), eq(r.res, 'FULL', 'contest'), eq(r.st.f[1].head, 18, 'no damage')); });
check('T003', () => { const r = evadeCase(5, 5); return all(eq([r.score, r.rs], [7, 7], 'scores'), eq(r.res, 'PARTIAL', 'contest'), eq(r.st.f[1].head, 16, 'partial -1')); });
check('T004', () => { const r = evadeCase(6, 5); return all(eq([r.score, r.rs], [8, 7], 'scores'), eq(r.res, 'FAIL', 'contest'), eq(r.st.f[1].head, 15, 'full damage')); });

check('T005', () => { const st = bare(B, B); give(st, 1, 'high_guard'); give(st, 1, 'high_guard'); st.f[1].token = 1;
  const d = counting(reactWith('high_guard')); const a = give(st, 0, 'jab'), b = give(st, 0, 'jab');
  playCard(st, [pass, d], 0, a, 'HEAD'); playCard(st, [pass, d], 0, b, 'HEAD');
  return all(eq(d.calls, 1, 'reaction offers'), eq(st.f[1].head, 18 - 0 - 2, 'second jab lands')); });

check('T006', () => { const st = bare(W, B); st.f[0].s = { ...st.f[0].s, accuracy: 2 }; give(st, 1, 'counter_hook'); st.f[1].token = 1; st.f[0].token = 1;
  give(st, 0, 'high_guard'); const att = counting(reactWith('high_guard')); const iid = give(st, 0, 'cross');
  playCard(st, [att, reactWith('counter_hook')], 0, iid, 'HEAD');
  return all(eq(att.calls, 0, 'attacker offered a reaction to the counter'), eq(st.f[0].head, 16, 'counter 2 head')); });

check('T007', () => { const st = bare(K, B); st.f[0].cooldown = [{ iid: give(st, 0, 'spinning_back_kick'), rem: 1 }]; st.f[0].hand = [];
  startActivation(st); return all(eq(st.f[0].hand.map((i) => st.inst[i]), ['spinning_back_kick'], 'drawn after cooldown'), eq(st.f[0].gassedNew, 0, 'no gassed')); });

function subCase(react) {
  const st = bare(J, W); st.ground = { pos: 'CLOSED_GUARD', top: 1 }; st.sub = { att: 0, def: 1, type: 'TRIANGLE_CHOKE', progress: 2 };
  if (react) { give(st, 1, 'hip_escape'); st.f[1].s = { ...st.f[1].s, grappling: 9 }; } st.f[1].token = 1;
  const iid = give(st, 0, 'sig_triangle'); playCard(st, [pass, react ? reactWith('hip_escape') : pass], 0, iid, null); return st;
}
check('T008', () => { const st = subCase(false); return eq(st.over && [st.over.method, st.over.winner], ['SUBMISSION', 0], 'tapout'); });
check('T009', () => { const st = subCase(true); return all(eq(st.sub, null, 'threat cleared'), eq(st.over, null, 'match continues')); });

check('T010', () => { const st = bare(W, J); st.ground = { pos: 'MOUNT', top: 0 }; st.active = 1; const iid = give(st, 1, 'bridge_escape');
  playCard(st, [pass, pass], 1, iid, null); return eq([st.ground.pos, st.ground.top], ['HALF_GUARD', 1], 'position'); });

check('T011', () => {
  const go = (replay) => runMatch(C, W, J, makeLookahead(11), makeLookahead(12), 424242, replay ? { replay } : {});
  const a = go(), b = go(), c = go(a.cmds);
  const fin = (r) => JSON.stringify([r.st.f, r.st.over, r.st.score]);
  return all(eq(JSON.stringify(a.st.log) === JSON.stringify(b.st.log), true, 'same seed logs'), eq(JSON.stringify(a.st.log) === JSON.stringify(c.st.log), true, 'replayed command list log'),
    eq(fin(a) === fin(c), true, 'final state'));
});

check('T013', () => { for (const f of [B, K, W, J]) { const e = validateDeck(C, f, C.decks[f].card_ids); if (e.length) return f + ' ' + e.join(';'); } return true; });
check('T014', () => { const e = validateDeck(C, B, C.decks[B].card_ids.slice(0, 19)); return e.some((x) => x.startsWith('DECK_SIZE')) ? true : 'no count error: ' + e; });
check('T015', () => { const st = bare(B, B); st.f[0].body = 10; const r10 = recovery(st, st.f[0]); st.f[0].body = 11; const r11 = recovery(st, st.f[0]);
  st.f[0].body = 10; st.f[0].fat = 3; const both = recovery(st, st.f[0]); return all(eq([r11, r10], [2, 1], 'winded -1 once'), eq(both, 0, 'winded + fatigue 3')); });
check('T016', () => { const st = bare(B, B); st.act = 7; st.f[0].sta = 7; st.f[0].fat = 2; st.f[0].mom = 2; advance(st);
  return eq([st.f[0].sta, st.f[0].fat, st.f[0].mom, st.round], [10, 1, 1, 2], 'round break'); });
check('T017', () => { const st = bare(W, B); st.f[0].s = { ...st.f[0].s, accuracy: 2 }; give(st, 1, 'counter_hook'); st.f[1].token = 1;
  const iid = give(st, 0, 'cross'); playCard(st, [pass, reactWith('counter_hook')], 0, iid, 'HEAD');
  const res = st.log.find((e) => e.t === 'CONTEST')?.res; return all(eq(res, 'FULL', 'margin 2'), eq(st.f[1].head, 18, 'negated'), eq(st.f[0].head, 16, 'counter 2')); });
check('T018', () => { const st = bare(B, K); startActivation(st); const ap1 = st.f[0].ap; endActivation(st, null);
  st.f[0].discard.push(give(st, 0, 'jab')); st.f[0].hand.pop(); st.f[0].discard.push(st.f[0].discard.pop()); startActivation(st); const ap2 = st.f[0].ap; endActivation(st, null);
  return all(eq(ap1, 3, 'current activation'), eq(ap2, 2, 'next activation'), eq(st.f[0].gassed, 0, 'one stack consumed')); });
check('T019', () => { const core = C.fighters[B].core_deck_ids.concat(C.fighters[B].signature_card_ids);
  const flex = ['recover_breath', 'low_kick', 'low_kick', 'roundhouse', 'roundhouse', 'teep', 'hook', 'hook', 'body_jab', 'body_jab'];
  const e = validateDeck(C, B, core.concat(flex)); return e.some((x) => x.startsWith('STYLE_AFFINITY')) ? true : 'accepted: ' + e; });
check('T020', () => { const st = bare(B, K); st.edge = 1; const iid = give(st, 0, 'circle_out');
  if (!canPlay(st, 0, iid)) return 'circle_out has requires_arena_edge_self: fighter_a cannot play it while fighter_b is pinned (kit data contradicts T020, hole H10)';
  playCard(st, [pass, pass], 0, iid, null); return eq(st.edge, null, 'edge'); });
check('T026', () => { const st = createMatch(C, B, K, 5); for (const f of st.f) { const z = [...f.draw, ...f.hand, ...f.discard, ...f.cooldown.map((c) => c.iid), ...f.exhaust];
  if (z.length !== 20 || new Set(z).size !== 20) return 'zones of ' + f.id; } return eq(new Set([...st.f[0].draw, ...st.f[0].hand, ...st.f[1].draw, ...st.f[1].hand]).size, 40, 'instances'); });

// Boundary tests for the integer formulas.
check('B-mod2', () => eq([1, 2, 3, 4, 5].map(mod2), [-1, -1, 0, 0, 1], 'floor((x-3)/2)'));
check('B-recovery', () => { const st = bare(B, B); const f = st.f[0]; const out = [];
  for (const cardio of [1, 2, 3, 4, 5]) for (const fat of [0, 2, 3, 5, 6]) { f.s = { ...f.s, cardio }; f.fat = fat; out.push(recovery(st, f)); }
  return eq(out, [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0, 3, 3, 2, 2, 1], 'cardio x fatigue'); });
check('B-block', () => eq([1, 2, 3, 4, 5].map((d) => blockReduction(C.cards.high_guard, { s: { defense: d } })), [3, 3, 4, 4, 5], 'block 3 + floor((Def-1)/2)'));
check('B-contest', () => eq([-3, -1, 0, 1, 2, 5].map(contest), ['FAIL', 'FAIL', 'PARTIAL', 'PARTIAL', 'FULL', 'FULL'], 'margins'));
check('B-fast-slow', () => { const st = bare(B, B); const base = reactionScore(st, 1, C.cards.slip, { c: C.cards.cross });
  return eq([reactionScore(st, 1, C.cards.slip, { c: C.cards.jab }) - base, reactionScore(st, 1, C.cards.slip, { c: C.cards.roundhouse }) - base], [-1, 1], 'FAST -1 / SLOW +1'); });
check('B-damage-floor', () => { const st = bare(J, B); const iid = give(st, 0, 'jab'); playCard(st, [pass, pass], 0, iid, 'HEAD'); return eq(st.f[1].head, 17, 'jab 2 + PowerMod -1'); });
check('B-stamina-cap', () => { const st = bare(K, B); st.f[0].sta = 9; startActivation(st); return eq(st.f[0].sta, 10, 'capped at 10'); });
check('I-TKO-body', () => { const st = bare(B, K); st.f[1].body = 2; const iid = give(st, 0, 'body_jab'); playCard(st, [pass, pass], 0, iid, 'BODY'); return eq(st.over && st.over.method, 'TKO_BODY', 'tko'); });
check('I-TKO-legs', () => { const st = bare(B, K); st.f[1].legs = 3; const iid = give(st, 0, 'low_kick'); playCard(st, [pass, pass], 0, iid, 'LEGS'); return eq(st.over && st.over.method, 'TKO_LEGS', 'tko'); });
check('I-knockdown', () => { const st = bare(K, B); const iid = give(st, 0, 'roundhouse'); playCard(st, [pass, pass], 0, iid, 'HEAD');
  return all(eq(st.ground, { pos: 'OPEN_GUARD', top: 0 }, 'knockdown to ground'), eq(st.f[1].stunPending, true, 'stunned'), eq(st.score[0][0].knockdown, 1, 'scored')); });
check('I-op-cap', () => { const st = bare(B, B); st.rules = { ...st.rules, opCap: 1 }; const iid = give(st, 0, 'cross');
  try { playCard(st, [pass, pass], 0, iid, 'HEAD'); return 'no cap'; } catch (e) { return e.message.startsWith('EFFECT_QUEUE_CAP') ? true : e.message; } });
check('I-decision', () => { const jabOnce = { act: (st, pi) => (st.actNo <= 2 ? makePlan('HEAD', 'NEVER').act(st, pi) : null), react: () => null };
  const { st } = runMatch(C, B, B, jabOnce, jabOnce, 99, {}); const p = makePlan('PASSIVE', 'NEVER'); const d = runMatch(C, B, B, p, p, 98, {}).st;
  return all(eq(st.over.actNo, 24, 'three full rounds'), eq(['DECISION', 'DRAW'].includes(st.over.method), true, 'decision'), eq(d.over.method, 'DRAW', 'no scoring = draw')); });
check('I-hand-limit', () => { const st = bare(B, K); for (let i = 0; i < 9; i++) give(st, 0, 'jab'); endActivation(st, null); return eq(st.f[0].hand.length, 7, 'hand 7'); });
check('I-fatigue', () => { const st = bare(B, K); st.f[0].sta = 1; const iid = give(st, 0, 'jab'); playCard(st, [pass, pass], 0, iid, 'HEAD'); endActivation(st, null); return eq(st.f[0].fat, 1, 'fatigue at 0 stamina'); });

const fails = results.filter((r) => !r.ok);
console.log('MMACORE CHECK: ' + (results.length - fails.length) + '/' + results.length);
for (const f of fails) console.log('FAIL ' + f.id + ' - ' + f.why);
console.log('not engine scope (career / online / meta): ' + Object.entries(NOT_ENGINE).map(([k, v]) => k + ' ' + v).join('; '));
