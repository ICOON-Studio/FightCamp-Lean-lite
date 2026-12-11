// WRESTLE0 check (the RED_TEST): node check_wrestle0.mjs   (run from proto/mmaduel/engine)
// Red before the layer exists: no wr_ keys, no wrestle0/ hooks.
// K0 keys off by default: the base (TEST 2.1) carries no wr_ key
// K1 all keys off = byte-identical bout logs on the base (CTL, no wr_ keys) vs the same bouts with wr_ keys explicitly 0
// K2 A (wr_pullNeedsGrip): Pull Guard at MID is not legal and says why; at CLOSE legal; in clinch legal
// K3 B (wr_pullAnswered): Sprawl / Underhook Frame stop a Pull Guard on a scripted bout (FULL answer)
// K4 C (wr_pullPrice): a stopped pull leaves him sitting (PULL_SIT, KD position, pullSit flag); a failed roll leaves him sitting;
//    the puller stays down through the other man's turn (KD_RETREAT suppressed once) then stands up at end of his next turn
// K5 A off: Pull Guard at MID is still legal on the base (no regression)
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const done = () => { console.log('RESULT: check_wrestle0 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed')); process.exit(fail ? 1 : 0); };

if (!existsSync(join(HERE, 'wrestle0', 'wr.mjs'))) { ok(false, 'no wrestle0/wr.mjs'); done(); }
const { loadWR } = await import('./wrestle0/load_wr.mjs');
const { GRIP_WHY, gripBlocked } = await import('./wrestle0/wr.mjs');
const { runMatch, startActivation } = await import('./v12/turn.mjs');
const { createMatch, posOf } = await import('./v12/state.mjs');
const { legalNow, cardOf, reactionFits } = await import('./v12/odds.mjs');
const { resolveSlot } = await import('./v12/resolve.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');

const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const CTL = loadWR('CTL');
const A = loadWR('A');
const B = loadWR('B');
const C = loadWR('C');

// K0
ok(!('wr_pullNeedsGrip' in CTL.rules) && !('wr_pullAnswered' in CTL.rules) && !('wr_pullPrice' in CTL.rules), 'K0 base carries no wr_ key');
ok(A.rules.wr_pullNeedsGrip === 1 && !('wr_pullAnswered' in A.rules) && !('wr_pullPrice' in A.rules), 'K0 A sets only wr_pullNeedsGrip');
ok(B.rules.wr_pullAnswered === 1 && !('wr_pullNeedsGrip' in B.rules), 'K0 B sets only wr_pullAnswered');
ok(C.rules.wr_pullPrice === 1 && !('wr_pullNeedsGrip' in C.rules), 'K0 C sets only wr_pullPrice');

// K1 byte-identical bout logs when keys are off
const NB0 = 1;
const seeds = [];
for (const fa of F) for (const fb of F) for (let i = 0; i < NB0; i++) seeds.push([fa, fb, hashSeed('checkWR0off', fa, fb, i)]);
const logsOf = (content) => seeds.map(([fa, fb, s]) => JSON.stringify(runMatch(content, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log));
const baseLogs = logsOf(CTL);
const explicitZero = (() => { const c = loadWR('CTL'); c.rules.wr_pullNeedsGrip = 0; c.rules.wr_pullAnswered = 0; c.rules.wr_pullPrice = 0; return c; })();
const zeroLogs = logsOf(explicitZero);
const same = baseLogs.filter((x, i) => x === zeroLogs[i]).length;
ok(same === seeds.length, 'K1 keys off/zero: ' + same + '/' + seeds.length + ' bout logs byte-identical to base');

// helpers for scripted states
const mk = (content, s = 11, fa = 'fighter_bjj_technician', fb = 'fighter_pressure_boxer') => { const st = createMatch(content, fa, fb, s, {}); st.log = []; return st; };
const give = (st, p, id) => {
  const f = st.f[p]; let i = f.hand.concat(f.draw, f.basics).find((x) => st.inst[x] === id);
  if (i == null) { st.inst.push(id); i = st.inst.length - 1; }
  if (f.draw.includes(i)) f.draw.splice(f.draw.indexOf(i), 1);
  if (f.hand.includes(i)) f.hand.splice(f.hand.indexOf(i), 1);
  if (!f.hand.includes(i) && !f.basics.includes(i)) f.hand.push(i);
  return i;
};
const plan1 = (st, p, iid, zone = null) => {
  const c = cardOf(st, iid); st.active = p;
  st.f[p].hand = st.f[p].hand.filter((x) => x !== iid);
  st.plan = { pi: p, cards: [{ iid, zone: zone ?? (c.zones[0] || null), tell: c.tell, timing: c.timing, start: 0, width: Math.max(1, c.ap), revealed: false, resolved: false }] };
};
const reactWith = (st, def, iid) => {
  st.f[def].token = 1;
  return { read: () => null, react: (_s, _d, _k, opts) => (opts.includes(iid) ? iid : null) };
};
const ctlPair = (aCtl, dCtl) => { const c = []; c[0] = aCtl || { read: () => null, react: () => null }; c[1] = dCtl || { read: () => null, react: () => null }; return c; };

// K2 / A: grip needed
{
  const st = mk(A); const p = 0; const pg = give(st, p, 'pull_guard');
  st.range = 'MID'; st.clinch = false; st.ground = null; st.kd = null;
  ok(!legalNow(st, p, cardOf(st, pg)), 'K2 A: Pull Guard at MID is not legal with wr_pullNeedsGrip');
  ok(gripBlocked(st, p, cardOf(st, pg)) === true, 'K2 A: gripBlocked says blocked at MID');
  ok(GRIP_WHY === 'you need a hand on him: step in first', 'K2 A: reason is "' + GRIP_WHY + '"');

  st.range = 'CLOSE';
  ok(legalNow(st, p, cardOf(st, pg)), 'K2 A: Pull Guard at CLOSE is legal');

  st.range = 'MID'; st.clinch = true;
  ok(legalNow(st, p, cardOf(st, pg)), 'K2 A: Pull Guard in the clinch is legal (even at MID range field)');
}

// K5 A off: MID still legal on base
{
  const st = mk(CTL); const p = 0; const pg = give(st, p, 'pull_guard');
  st.range = 'MID'; st.clinch = false; st.ground = null; st.kd = null;
  ok(legalNow(st, p, cardOf(st, pg)), 'K5 A off: Pull Guard at MID is legal on base');
}

// K3 / B: Sprawl / Underhook Frame stop a Pull Guard on a scripted bout
// We force a FULL reaction by making the defender's reaction very strong vs a weak attacker.
// Use scripted resolve: give defender the reaction card and a controller that picks it; seed until FULL.
const tryPullStop = (rxId, content, label) => {
  for (let t = 0; t < 400; t++) {
    const st = mk(content, 1000 + t);
    const a = 0, d = 1; // BJJ pulls
    st.range = 'CLOSE'; st.clinch = false; st.ground = null; st.kd = null;
    const pg = give(st, a, 'pull_guard');
    const rx = give(st, d, rxId);
    // make sure defender has token and stamina
    st.f[d].token = 1; st.f[d].sta = 9; st.f[a].sta = 9;
    plan1(st, a, pg);
    const ctl = ctlPair({ read: () => null, react: () => null }, { read: () => null, react: (_s, _d, _k, opts) => (opts.includes(rx) ? rx : null) });
    resolveSlot(st, ctl, 0);
    const contest = st.log.find((e) => e.t === 'CONTEST' && e.card === rxId);
    if (contest && contest.res === 'FULL') {
      const pulled = st.log.some((e) => e.t === 'CONTROL_OK' && e.card === 'pull_guard');
      const fit = contest.fit === true;
      return { ok: !pulled && fit, st, contest };
    }
  }
  return { ok: false, st: null, contest: null };
};

{
  const r = tryPullStop('sprawl', B, 'B+sprawl');
  ok(r.ok, 'K3 B: Sprawl FULL-stops a Pull Guard on a scripted bout (fit=' + (r.contest && r.contest.fit) + ', pulled=' + (r.st && r.st.log.some((e) => e.t === 'CONTROL_OK' && e.card === 'pull_guard')) + ')');
}
{
  const r = tryPullStop('underhook_frame', B, 'B+underhook');
  ok(r.ok, 'K3 B: Underhook Frame FULL-stops a Pull Guard on a scripted bout (fit=' + (r.contest && r.contest.fit) + ', pulled=' + (r.st && r.st.log.some((e) => e.t === 'CONTROL_OK' && e.card === 'pull_guard')) + ')');
}

// K3b: Sprawl does NOT fit pull guard when key B is off (baseline)
{
  const st = mk(CTL);
  const c = Object.values(CTL.cards).find((x) => x.id === 'pull_guard');
  const rc = Object.values(CTL.cards).find((x) => x.id === 'sprawl');
  ok(reactionFits(st, rc, c, null) == null, 'K3b B off: Sprawl does not fit Pull Guard on base');
  // Underhook Frame already fits by family even on base (it answers CLINCH_ENTRY) - but it's not in decks
  const uf = Object.values(CTL.cards).find((x) => x.id === 'underhook_frame');
  ok(reactionFits(st, uf, c, null) != null, 'K3b: Underhook Frame already fits Pull Guard by family (base)');
}

// K4 / C: stopped pull leaves him sitting
{
  // FULL reaction stop -> sitting
  for (let t = 0; t < 400; t++) {
    const st = mk(C, 2000 + t);
    const a = 0, d = 1;
    st.range = 'CLOSE'; st.clinch = false; st.ground = null; st.kd = null;
    const pg = give(st, a, 'pull_guard');
    const rx = give(st, d, 'underhook_frame'); // fits CLINCH_ENTRY already
    st.f[d].token = 1; st.f[d].sta = 9; st.f[a].sta = 9;
    plan1(st, a, pg);
    const ctl = ctlPair({ read: () => null, react: () => null }, { read: () => null, react: (_s, _d, _k, opts) => (opts.includes(rx) ? rx : null) });
    resolveSlot(st, ctl, 0);
    const contest = st.log.find((e) => e.t === 'CONTEST' && e.card === 'underhook_frame');
    if (contest && contest.res === 'FULL') {
      const sit = st.log.find((e) => e.t === 'PULL_SIT');
      ok(!!sit && sit.p === a, 'K4 C: stopped pull logs PULL_SIT for the puller');
      ok(!!st.kd && st.kd.down === a && st.kd.by === d, 'K4 C: puller is KNOCKED_DOWN (sitting), defender over him');
      ok(st.kd.pullSit === true, 'K4 C: pullSit flag set (stays through other man\'s turn)');
      ok(posOf(st, a) === 'KNOCKED_DOWN' && posOf(st, d) === 'OVER_DOWNED', 'K4 C: positions are KNOCKED_DOWN / OVER_DOWNED');
      ok(!st.ground && !st.clinch, 'K4 C: not in guard, not in clinch - sitting on the ground');
      ok(!st.log.some((e) => e.t === 'CONTROL_OK' && e.card === 'pull_guard'), 'K4 C: pull did not succeed');
      break;
    }
    if (t === 399) ok(false, 'K4 C: could not find a FULL stop in 400 seeds');
  }
}

// K4b: failed roll -> sitting
{
  let found = false;
  for (let t = 0; t < 400; t++) {
    const st = mk(C, 3000 + t);
    const a = 0, d = 1;
    st.range = 'CLOSE'; st.clinch = false; st.ground = null; st.kd = null;
    const pg = give(st, a, 'pull_guard');
    st.f[a].sta = 9; st.f[d].sta = 9; st.f[d].token = 0; // no reaction
    plan1(st, a, pg);
    const ctl = ctlPair({ read: () => null, react: () => null }, { read: () => null, react: () => null });
    resolveSlot(st, ctl, 0);
    const failed = st.log.find((e) => e.t === 'FAILED' && e.card === 'pull_guard');
    if (failed) {
      const sit = st.log.find((e) => e.t === 'PULL_SIT');
      ok(!!sit && sit.p === a, 'K4b C: failed pull logs PULL_SIT for the puller');
      ok(!!st.kd && st.kd.down === a, 'K4b C: failed pull leaves puller sitting');
      ok(!st.log.some((e) => e.t === 'CONTROL_OK' && e.card === 'pull_guard'), 'K4b C: pull did not succeed');
      found = true; break;
    }
  }
  if (!found) ok(false, 'K4b C: could not find a failed pull roll in 400 seeds');
}

// K4c: puller stays down through the other man's turn, then stands up at end of his next turn
{
  for (let t = 0; t < 400; t++) {
    const st = mk(C, 4000 + t);
    const a = 0, d = 1;
    st.range = 'CLOSE'; st.clinch = false; st.ground = null; st.kd = null;
    const pg = give(st, a, 'pull_guard');
    const rx = give(st, d, 'underhook_frame');
    st.f[d].token = 1; st.f[d].sta = 9; st.f[a].sta = 9;
    plan1(st, a, pg);
    const ctl = ctlPair({ read: () => null, react: () => null }, { read: () => null, react: (_s, _d, _k, opts) => (opts.includes(rx) ? rx : null) });
    resolveSlot(st, ctl, 0);
    const contest = st.log.find((e) => e.t === 'CONTEST' && e.card === 'underhook_frame');
    if (contest && contest.res === 'FULL' && st.kd && st.kd.down === a) {
      // end puller's turn - should NOT retreat (pullSit skips once)
      const { endActivation: endAct } = await import('./v12/turn.mjs');
      const noCtl = null;
      endAct(st, noCtl);
      ok(!!st.kd && st.kd.down === a, 'K4c C: after puller\'s turn ends he is STILL sitting (not back on his feet for free)');
      ok(st.kd.pullSit === false, 'K4c C: pullSit flag consumed');
      ok(!st.log.some((e) => e.t === 'KD_RETREAT' && e.p === a), 'K4c C: no KD_RETREAT at end of puller\'s turn');

      // simulate defender's turn ending (defender was OVER_DOWNED) - kd should persist
      st.active = d;
      endAct(st, noCtl);
      ok(!!st.kd && st.kd.down === a, 'K4c C: after defender\'s turn ends puller is still down (defender had the window)');

      // puller's next turn ends - NOW he stands up
      st.active = a;
      endAct(st, noCtl);
      ok(!st.kd, 'K4c C: after puller\'s next turn he stands up (KD_RETREAT)');
      ok(st.log.some((e) => e.t === 'KD_RETREAT' && e.p === a), 'K4c C: KD_RETREAT logged at end of puller\'s next turn');
      break;
    }
    if (t === 399) ok(false, 'K4c C: could not find a FULL stop in 400 seeds');
  }
}

// K4d: C off = no sitting on failed pull
{
  let found = false;
  for (let t = 0; t < 400; t++) {
    const st = mk(CTL, 5000 + t); // CTL has no wr_pullPrice
    const a = 0, d = 1;
    st.range = 'CLOSE'; st.clinch = false; st.ground = null; st.kd = null;
    const pg = give(st, a, 'pull_guard');
    st.f[a].sta = 9; st.f[d].sta = 9; st.f[d].token = 0;
    plan1(st, a, pg);
    const ctl = ctlPair({ read: () => null, react: () => null }, { read: () => null, react: () => null });
    resolveSlot(st, ctl, 0);
    const failed = st.log.find((e) => e.t === 'FAILED' && e.card === 'pull_guard');
    if (failed) {
      ok(!st.log.some((e) => e.t === 'PULL_SIT'), 'K4d C off: no PULL_SIT on failed pull');
      ok(!st.kd, 'K4d C off: puller is not sitting on failed pull');
      found = true; break;
    }
  }
  if (!found) ok(false, 'K4d C off: could not find a failed pull roll in 400 seeds');
}

done();
