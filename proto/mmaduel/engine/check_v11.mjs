// MMACORE2: the v1.1 acceptance tests of spec 18 that the headless engine covers (1-31, 46, 47, 49, 50).
// Not covered here: 48 (save migration - no save schema in this engine) and 32-45 (career, economy, balance gates: those
// are measured by v11/run.mjs + v11/report.mjs). Prints "MMACORE2 CHECK: <passed>/<total>" and every failing id.
import { loadV11, validateDeck } from './v11/content.mjs';
import { createMatch, cloneState, here } from './v11/state.mjs';
import { cardOf, hitChance, critChance, oddsFor, canPlay } from './v11/odds.mjs';
import { resolveSlot, applyDamage } from './v11/resolve.mjs';
import { checkPlan, commitPlan, startActivation, endActivation, advance, runMatch, playActivation } from './v11/turn.mjs';
import { judgeCards, decideBout } from './v11/judges.mjs';
import { makeLookahead, makeGreedy, makeDefender } from './v11/bots.mjs';
import { publicStrip, readCard } from './v11/view.mjs';
import { enumeratePlans } from './v11/sim.mjs';
import { makePlan } from './v11/plans.mjs';

const C = loadV11('v11');
const B = 'fighter_pressure_boxer', K = 'fighter_kickboxer', W = 'fighter_chain_wrestler', J = 'fighter_bjj_technician';
const results = [];
function check(id, fn) {
  try { const r = fn(); results.push({ id, ok: r === true, why: r === true ? '' : String(r) }); }
  catch (e) { results.push({ id, ok: false, why: 'threw ' + e.message.split('\n')[0] }); }
}
const eq = (a, b, what) => (JSON.stringify(a) === JSON.stringify(b) ? true : what + ': got ' + JSON.stringify(a) + ' want ' + JSON.stringify(b));
const all = (...xs) => xs.find((x) => x !== true) ?? true;
function bare(fa = B, fb = B, range = 'MID', seed = 7) {
  const st = createMatch(C, fa, fb, seed);
  for (const f of st.f) { f.draw = []; f.hand = []; f.discard = []; f.sta = 10; }
  st.first = 0; st.order = [0, 1, 0, 1, 0, 1, 0, 1]; st.active = 0; st.range = range; st.actNo = 1; st.log = [];
  return st;
}
function give(st, pi, id) { st.inst.push(id); const iid = st.inst.length - 1; st.f[pi].hand.push(iid); return iid; }
const pass = { commit: () => [], read: () => null, react: () => null };
const reactWith = (id, readSlot = null) => ({ commit: () => [], read: (st, d) => readSlot, react: (st, pi, k, opts) => opts.find((i) => st.inst[i] === id) ?? null });
function run(st, ctl, plan) { const e = commitPlan(st, 0, plan); if (e) throw new Error('commit: ' + e); for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, ctl, k); }

check('01 AP cap 3', () => { const st = bare(); const p = ['jab', 'jab', 'cross', 'body_jab'].map((id) => ({ iid: give(st, 0, id), zone: id === 'body_jab' ? 'BODY' : 'HEAD' }));
  return eq(checkPlan(st, 0, p), 'AP cap', 'four 1-AP cards'); });
check('02 2-AP card takes two adjacent slots', () => { const st = bare(); const r = give(st, 0, 'roundhouse'), j = give(st, 0, 'jab');
  commitPlan(st, 0, [{ iid: r, zone: 'HEAD' }, { iid: j, zone: 'HEAD' }]); const s = publicStrip(st);
  return all(eq([st.plan.cards[0].start, st.plan.cards[0].width, st.plan.cards[1].start], [0, 2, 2], 'slots'), eq([s[0].timing, s[1].timing, s[2].timing], ['SLOW', 'SLOW', 'FAST'], 'tells')); });
check('03 four slots even when blank', () => { const st = bare(); commitPlan(st, 0, [{ iid: give(st, 0, 'jab'), zone: 'HEAD' }]); const s = publicStrip(st);
  return all(eq(s.length, 4, 'strip'), eq(s.map((x) => (x ? x.tell : null)), ['ATTACK', null, null, null], 'blank slots')); });
check('04 illegal range rejected', () => { const st = bare(); return eq(checkPlan(st, 0, [{ iid: give(st, 0, 'hook'), zone: 'HEAD' }]), 'illegal hook at slot 1', 'hook at MID'); });
check('05 illegal position rejected', () => { const st = bare(); return all(eq(checkPlan(st, 0, [{ iid: give(st, 0, 'guard_pass'), zone: null }]), 'illegal guard_pass at slot 1', 'guard pass standing'),
  eq(checkPlan(st, 0, [{ iid: give(st, 0, 'triangle_choke'), zone: null }]), 'illegal triangle_choke at slot 1', 'triangle standing')); });
check('06 stamina below cost rejected', () => { const st = bare(); st.f[0].sta = 1; return eq(checkPlan(st, 0, [{ iid: give(st, 0, 'cross'), zone: 'HEAD' }]), 'illegal cross at slot 1', 'cross at 1 stamina'); });
check('07 hit clamps 35-90', () => all(eq(hitChance(0, 20), 35, 'low'), eq(hitChance(20, 0), 90, 'high'), eq(hitChance(5, 3), 82, 'spec 3.8 jab')));
check('08 crit clamps 5-25', () => { const st = bare(); const f = st.f[0];
  f.s = { ...f.s, accuracy: 1 }; f.combo = 0; const lo = critChance(st, 0, C.cards.jab);
  f.s = { ...f.s, accuracy: 9 }; f.combo = 3; const hi = critChance(st, 0, C.cards.hook);
  f.s = { ...f.s, accuracy: 4 }; f.combo = 0;
  return all(eq(lo, 5, 'low'), eq(hi, 25, 'high'), eq(critChance(st, 0, C.cards.jab), 9, 'spec jab 9%'), eq(critChance(st, 0, C.cards.hook), 11, 'spec hook 11%')); });
check('09 displayed odds = resolver odds', () => { let bad = 0, n = 0;
  for (let s = 1; s < 60; s++) { const st = bare(B, W, 'MID', s); const ids = ['jab', 'cross', 'single_leg']; const id = ids[s % 3]; const iid = give(st, 0, id); const c = C.cards[id];
    const shown = oddsFor(st, 0, c, c.zones[0] || null); run(st, [pass, pass], [{ iid, zone: c.zones[0] || null }]); const ev = st.log.find((e) => e.t === 'ODDS');
    n++; if (shown.hit != null ? !(ev.hit === shown.hit && ev.crit === shown.crit) : ev.chance !== shown.chance) bad++; }
  return eq(bad, 0, 'mismatches of ' + n); });
check('10 same seed + commands = same events', () => {
  const a = runMatch(C, K, W, makeLookahead(11), makeLookahead(12), 4242, { record: true });
  const b = runMatch(C, K, W, makeLookahead(11), makeLookahead(12), 4242, {});
  const c = runMatch(C, K, W, null, null, 4242, { replay: a.cmds });
  return all(eq(JSON.stringify(b.st.log) === JSON.stringify(a.st.log), true, 'rerun'), eq(JSON.stringify(c.st.log) === JSON.stringify(a.st.log), true, 'replay'), eq(a.st.log.length > 50, true, 'a real bout')); });
check('11 Read reveals one slot only', () => { const st = bare(); st.f[1].reads = 1; st.f[1].token = 1; give(st, 1, 'slip');
  const p = ['jab', 'cross', 'body_jab'].map((id) => ({ iid: give(st, 0, id), zone: id === 'body_jab' ? 'BODY' : 'HEAD' }));
  commitPlan(st, 0, p); let seen = null;
  const d = { read: () => 1, react: (s2) => { seen = publicStrip(s2).map((x) => x && x.card); return null; } };
  st.plan.cards[0].resolved = false; resolveSlot(st, [pass, d], 0);
  return eq(seen, [null, 'cross', null, null], 'revealed before slot 1 resolves'); });
check('12 Read does not use the Reaction token', () => { const st = bare(); st.f[1].reads = 1; st.f[1].token = 1; give(st, 1, 'slip'); let tok = null;
  run(st, [pass, { read: () => 0, react: (s2) => { tok = s2.f[1].token; return null; } }], [{ iid: give(st, 0, 'jab'), zone: 'HEAD' }]);
  return all(eq(tok, 1, 'token after Read'), eq(st.f[1].reads, 0, 'Read spent')); });
check('13 one reaction per opposing activation', () => { const st = bare(); st.f[1].token = 1; give(st, 1, 'high_guard'); give(st, 1, 'high_guard'); give(st, 1, 'slip');
  const p = ['jab', 'jab', 'cross'].map((id) => ({ iid: give(st, 0, id), zone: 'HEAD' }));
  run(st, [pass, { read: () => null, react: (s2, pi, k, opts) => opts[0] }], p);
  return eq(st.log.filter((e) => e.t === 'REACT').length, 1, 'reactions'); });
check('14 Feint shows ATTACK, deals nothing', () => { const st = bare(); run(st, [pass, pass], [{ iid: give(st, 0, 'shoulder_feint'), zone: null }]);
  return all(eq(st.plan.cards[0].tell, 'ATTACK', 'tell'), eq(st.log.filter((e) => e.t === 'DMG').length, 0, 'damage events'), eq(st.f[0].exposed, true, 'ignored feint = EXPOSED')); });
check('15 reacting to a Feint spends the reaction, gives Momentum', () => { const st = bare(); st.f[1].token = 1; give(st, 1, 'high_guard');
  run(st, [pass, reactWith('high_guard')], [{ iid: give(st, 0, 'shoulder_feint'), zone: null }]);
  return all(eq(st.f[1].hand.length, 0, 'reaction gone'), eq(st.f[1].token, 0, 'token gone'), eq(st.f[0].mom, 1, 'momentum')); });
check('16 Reading a Feint reveals it before the response', () => { const st = bare(); st.f[1].token = 1; st.f[1].reads = 1; give(st, 1, 'high_guard'); let saw = null;
  run(st, [pass, { read: () => 0, react: (s2, pi, k) => { saw = readCard(s2, k); return null; } }], [{ iid: give(st, 0, 'shoulder_feint'), zone: null }]);
  return all(eq(saw && saw.id, 'shoulder_feint', 'revealed'), eq(st.f[1].hand.length, 1, 'declined, reaction kept')); });
check('17 Guaranteed Crit does not guarantee a hit', () => { let miss = 0, critLanded = 0, landed = 0;
  for (let s = 1; s < 200; s++) { const st = bare(J, W, 'MID', s); st.f[0].sureCrit = 2; run(st, [pass, pass], [{ iid: give(st, 0, 'jab'), zone: 'HEAD' }]);
    if (st.log.some((e) => e.t === 'MISS')) miss++; else { landed++; if (st.log.some((e) => e.t === 'CRIT')) critLanded++; } }
  return all(eq(miss > 0, true, 'some misses'), eq(critLanded, landed, 'every landed one crits')); });
check('18 Second Wind: no replay in the same activation', () => { const st = bare(); const r = give(st, 0, 'roundhouse'); st.f[0].hand = []; st.f[0].discard = [r];
  const sw = give(st, 0, 'second_wind'); const j = give(st, 0, 'jab');
  const err = checkPlan(st, 0, [{ iid: sw, zone: null }, { iid: r, zone: 'HEAD' }]);
  run(st, [pass, pass], [{ iid: sw, zone: null }, { iid: j, zone: 'HEAD' }]);
  return all(eq(err, 'not in hand', 'plan naming the card to come back'), eq(st.f[0].hand.includes(r), true, 'back in hand'), eq(st.f[0].recycled.includes(r), true, 'marked RECYCLED')); });
check('19 bonus draw cap 2 an activation', () => { const st = bare(); for (let i = 0; i < 8; i++) { st.inst.push('jab'); st.f[0].draw.push(st.inst.length - 1); }
  const p = [{ iid: give(st, 0, 'read_the_tape'), zone: null }, { iid: give(st, 0, 'jab'), zone: 'HEAD' }, { iid: give(st, 0, 'jab'), zone: 'HEAD' }];
  commitPlan(st, 0, p); st.force = 'success';
  for (let k = 0; k < 3; k++) resolveSlot(st, [pass, pass], k);
  const h1 = st.f[0].hand.length; st.f[0].arm.tape = true; st.f[0].landed = 2;
  st.plan.cards.push({ iid: give(st, 0, 'jab'), zone: 'HEAD', start: 3, width: 1, tell: 'ATTACK', timing: 'FAST' }); st.f[0].hand.pop(); resolveSlot(st, [pass, pass], 3);
  return all(eq(h1, 2, 'drew 2'), eq(st.f[0].hand.length, 2, 'no third'), eq(st.f[0].bonusDrawn, 2, 'cap')); });
check('20 deck 16..24', () => all(eq(validateDeck(C, Array(25).fill('jab')).some((e) => e.startsWith('DECK_SIZE')), true, '25'), eq(validateDeck(C, Array(15).fill('jab')).some((e) => e.startsWith('DECK_SIZE')), true, '15'), eq(validateDeck(C, C.decks[B]), [], 'starter ok')));
check('21 copy limit 2', () => eq(validateDeck(C, ['jab', 'jab', 'jab', ...C.decks[B].slice(3)]).some((e) => e.startsWith('COPIES jab')), true, 'three jabs'));
check('22 knockdown is KNOCKDOWN, not OPEN_GUARD', () => { const st = bare(K, B); st.force = 'success'; run(st, [pass, pass], [{ iid: give(st, 0, 'roundhouse'), zone: 'HEAD' }]);
  return all(eq(here(st), 'KNOCKDOWN', 'state'), eq(st.ground, null, 'no ground'), eq(st.score[0][0].kd, 1, 'scored')); });
check('23 Technical Stand-Up back to STANDING', () => { const st = bare(W, B); st.kd = { down: 0, by: 1 };
  run(st, [pass, pass], [{ iid: give(st, 0, 'technical_standup'), zone: null }]);
  const g = bare(W, B); g.ground = { pos: 'OPEN_GUARD', top: 1 }; g.force = 'success'; run(g, [pass, pass], [{ iid: give(g, 0, 'technical_standup'), zone: null }]);
  return all(eq(here(st), 'STANDING', 'from knockdown'), eq(here(g), 'STANDING', 'from guard')); });
check('24 ground strikes need a ground position', () => { const st = bare(W, B); const e1 = checkPlan(st, 0, [{ iid: give(st, 0, 'ground_pound'), zone: 'HEAD' }]);
  st.ground = { pos: 'HALF_GUARD', top: 0 }; const e2 = checkPlan(st, 0, [{ iid: st.f[0].hand[0], zone: 'HEAD' }]);
  st.kd = { down: 1, by: 0 }; st.ground = null; const e3 = checkPlan(st, 0, [{ iid: st.f[0].hand[0], zone: 'HEAD' }]);
  return all(eq(e1, 'illegal ground_pound at slot 1', 'standing'), eq(e2, null, 'top half guard'), eq(e3, 'illegal ground_pound at slot 1', 'over a knockdown')); });
check('25 submission at 4, not 3', () => { const st = bare(J, B); st.ground = { pos: 'CLOSED_GUARD', top: 1 }; st.sub = { att: 0, progress: 2, type: 'ARM' }; st.force = 'success';
  run(st, [pass, pass], [{ iid: give(st, 0, 'armbar'), zone: null }]); const at3 = !st.over;
  st.f[0].hand = []; st.plan = null; run(st, [pass, pass], [{ iid: give(st, 0, 'armbar'), zone: null }]);
  return all(eq(at3, true, 'no finish at 3'), eq(st.over && st.over.method, 'SUBMISSION', 'finish at 4')); });
check('26 full escape clears submission progress', () => { const st = bare(B, J); st.ground = { pos: 'MOUNT', top: 1 }; st.sub = { att: 1, progress: 3, type: 'ARM' }; st.force = 'success';
  run(st, [pass, pass], [{ iid: give(st, 0, 'bridge_escape'), zone: null }]);
  return all(eq(st.sub, null, 'progress'), eq(st.ground, { pos: 'HALF_GUARD', top: 0 }, 'position reset (swept)')); });
check('27 two stalled top activations = referee stand-up', () => { const st = bare(W, B); st.ground = { pos: 'OPEN_GUARD', top: 0 };
  const idle = [pass, pass]; const tops = [];
  for (let i = 0; i < 4 && !st.over; i++) { playActivation(st, idle); tops.push(st.ground ? 'G' : 'S'); advance(st); }
  return all(eq(tops, ['G', 'G', 'S', 'S'], 'ground after each activation'), eq(st.log.filter((e) => e.t === 'REF_STANDUP').length, 1, 'stand-ups'), eq(st.f[1].mom, 1, 'bottom +1 momentum')); });
check('28 passive top control scores 0', () => { const st = bare(W, B); st.ground = { pos: 'MOUNT', top: 0 }; playActivation(st, [pass, pass]);
  const j = judgeCards(st); return all(eq(st.score[0][0], { dmg: { HEAD: 0, BODY: 0, LEGS: 0 }, kd: 0, td: 0, adv: 0, sub: 0 }, 'round score'), eq(j.BALANCED, [10, 10], 'balanced card')); });
check('29 KO at head 0', () => { const st = bare(); st.f[1].head = 1; applyDamage(st, 0, 1, 'HEAD', 2); return eq(st.over && [st.over.method, st.over.winner, st.f[1].head], ['KO', 0, 0], 'result'); });
check('30 TKO at body or legs 0', () => { const a = bare(); a.f[1].body = 1; applyDamage(a, 0, 1, 'BODY', 3); const b = bare(); b.f[1].legs = 2; applyDamage(b, 0, 1, 'LEGS', 2);
  return all(eq(a.over.method, 'TKO_BODY', 'body'), eq(b.over.method, 'TKO_LEGS', 'legs')); });
check('31 judges reproducible, ties handled', () => { const st = bare(); st.round = 3; st.score = [st.score[0], JSON.parse(JSON.stringify(st.score[0])), JSON.parse(JSON.stringify(st.score[0]))];
  decideBout(st); const tie = st.over.method; st.over = null;
  st.score[1][0].dmg.HEAD = 6; st.score[2][1].kd = 1; const j1 = JSON.stringify(judgeCards(st)), j2 = JSON.stringify(judgeCards(cloneState(st)));
  decideBout(st);
  return all(eq(tie, 'DRAW', 'all 10-10'), eq(j1, j2, 'same cards'), eq(judgeCards(st).BALANCED, [28, 29], '10-8 knockdown round + a 10-9')); });
check('46 no endless no-progress top control', () => { let worst = 0;
  for (let s = 0; s < 40; s++) { const { st } = runMatch(C, W, B, makePlan('TD', 'NEVER', 0), makePlan('PASSIVE', 'NEVER', 0), 700 + s, {});
    let run_ = 0; for (const e of st.log) { if (e.t === 'END') { if (e.at !== 'STANDING' && e.p === 0 && !['CLINCH', 'KNOCKDOWN'].includes(e.at)) run_++; else if (e.p === 0) run_ = 0; worst = Math.max(worst, run_); } if (e.t === 'CONTROL_OK' && e.p === 0) run_ = 0; if (e.t === 'DMG' && e.p === 0) run_ = 0; } }
  return eq(worst <= 2, true, 'longest no-progress top run ' + worst); });
check('47 save-load round trip keeps state and RNG', () => {
  const a = runMatch(C, B, W, makeGreedy(), makeGreedy(), 9191, {});
  const st = createMatch(C, B, W, 9191); const ctl = [makeGreedy(), makeGreedy()];
  for (let i = 0; i < 10; i++) { playActivation(st, ctl); advance(st); }
  const saved = JSON.parse(JSON.stringify(st));
  while (!saved.over) { playActivation(saved, ctl); if (!saved.over) advance(saved); }
  return eq(JSON.stringify(saved.log) === JSON.stringify(a.st.log), true, 'continued log'); });
check('49 the AI never sees a hidden card or target', () => { let diff = 0, windows = 0, caught = 0;
  for (let s = 0; s < 30; s++) { const st = createMatch(C, B, K, 300 + s); const ctl = [makeLookahead(1), makeLookahead(2)];
    for (let i = 0; i < 8 && !st.over; i++) {
      startActivation(st); const a = st.active, d = 1 - a; const plan = ctl[a].commit(st, a); commitPlan(st, a, plan);
      for (let k = 0; k < st.plan.cards.length && !st.over; k++) {
        const twin = cloneState(st);
        for (const s2 of twin.plan.cards) { if (s2.revealed) continue; const c = cardOf(twin, s2.iid);
          const alt = Object.values(C.cards).find((x) => x.id !== c.id && x.tell === c.tell && x.timing === c.timing && x.ap === c.ap && x.kind !== 'REACTION');
          if (alt) { twin.inst = twin.inst.slice(); twin.inst[s2.iid] = alt.id; s2.zone = alt.zones[0] || null; } }
        twin.f[a].hand = twin.f[a].hand.slice().reverse();
        const D1 = makeDefender(), D2 = makeDefender();
        const r1 = D1.read(st, d, k), r2 = D2.read(twin, d, k); windows++;
        if (r1 !== r2) diff++;
        const peek = (S) => (cardOf(S, S.plan.cards[k].iid).dmg >= 3 ? 'R' : 'N'); // a cheating mutant: reads the hidden card
        if (peek(st) !== peek(twin)) caught++;
        resolveSlot(st, ctl, k);
      }
      if (!st.over) endActivation(st, ctl); st.plan = null; if (!st.over) advance(st);
    } }
  return all(eq(diff, 0, 'decisions that changed when the hidden cards changed'), eq(windows > 20, true, 'windows tested ' + windows), eq(caught > 0, true, 'the peeking mutant is caught')); });
check('50 an odds snapshot for every offensive option', () => { let missing = 0, opts = 0;
  for (let s = 0; s < 20; s++) { const st = createMatch(C, [B, K, W, J][s % 4], [W, J, B, K][s % 4], 500 + s); const ctl = [makeLookahead(3), makeLookahead(4)];
    for (let i = 0; i < 10 && !st.over; i++) { startActivation(st);
      for (const p of enumeratePlans(st, st.active)) for (const x of p) { const c = cardOf(st, x.iid); if (c.tell !== 'ATTACK' || c.kind === 'FEINT') continue; opts++; const o = oddsFor(x.proj, st.active, c, x.zone); if (!o || (o.hit == null && o.chance == null)) missing++; }
      const plan = ctl[st.active].commit(st, st.active); commitPlan(st, st.active, plan); for (let k = 0; k < st.plan.cards.length && !st.over; k++) resolveSlot(st, ctl, k);
      if (!st.over) endActivation(st, ctl); st.plan = null; if (!st.over) advance(st); } }
  return all(eq(missing, 0, 'options without odds'), eq(opts > 100, true, 'options seen ' + opts)); });

const pass_ = results.filter((r) => r.ok).length;
for (const r of results) if (!r.ok) console.log('FAIL ' + r.id + ': ' + r.why);
console.log('MMACORE2 CHECK: ' + pass_ + '/' + results.length);
