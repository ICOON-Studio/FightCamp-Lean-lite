// CLINCH1 check (the RED_TEST): node check_clinch1.mjs [NB]   (run from proto/mmaduel/engine)
// Red on main: no clinch1 key (no content_clinch1.json, no clinch1/ hooks).
// K1 off = byte-identical: TEST 2.1 bouts (LOOKAHEAD v LOOKAHEAD, 16 pairings) give the same log with this tree as with the v12 files of
//    the commit this branch grew from (git merge-base HEAD origin/main, shown into a temp copy of the engine) - the hooks change nothing
//    without the key (the merge base, not origin/main itself: main moves on with other workers' layers)
// K2 content: decks keep their size, every swap and kit card exists, no LIVE / TEST file carries a clinch1 key
// K3 the rules on built states: a Knee to the Head is illegal without HIS head control; a grip ends when answered (a FULL
//    Cross-Face Frame); Pummel takes the underhook; a cut grows one grade a turn at most; a grade-3 cut stops the bout at the end
//    of round 1 (TKO_CUT) and not at the final bell; the corner closes 2 -> 1; the referee breaks a workless clinch after 2 turns;
//    a failed break adds +1; Push Off ends at MID; the Elbow on the Break fires on Step Back and not on Frame and Break
// K3b the rules of rounds 15-17 and critics round 2 (critic B: untested): a grip's own threat is met only by a specialist (gripNoCover
//    1 / 2), the setup, the cut's sight, his back (once; takedowns only), the doctor live in the last round, grip control once a round
// K4 a short run on (16 pairings x NB): the clinch is entered, grips are won, every bout ends within its activations
import { readFileSync, existsSync, mkdtempSync, cpSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const done = () => { console.log('RESULT: check_clinch1 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed')); process.exit(fail ? 1 : 0); };
if (!existsSync(join(HERE, 'content_clinch1.json')) || !existsSync(join(HERE, 'clinch1', 'cl.mjs'))) { ok(false, 'no clinch1 key (content_clinch1.json / clinch1/cl.mjs)'); done(); }
const { loadCL, X } = await import('./clinch1/load_cl.mjs');
const { runMatch, endActivation, advance, startActivation } = await import('./v12/turn.mjs');
const { createMatch, newRoundScore } = await import('./v12/state.mjs');
const { legalNow, cardOf } = await import('./v12/odds.mjs');
const { resolveSlot } = await import('./v12/resolve.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');
const CL = await import('./clinch1/cl.mjs');
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const OFF = loadCL('OFF'), ON = loadCL('ON');
// K1
const NB0 = 1, seeds = [];
for (const fa of F) for (const fb of F) for (let i = 0; i < NB0; i++) seeds.push([fa, fb, hashSeed('checkCL1off', fa, fb, i)]);
const logsOf = (turn, bots, rng) => seeds.map(([fa, fb, s]) => JSON.stringify(turn.runMatch(OFF, fa, fb, bots.makeLookahead(rng.hashSeed(s, 'a')), bots.makeLookahead(rng.hashSeed(s, 'b')), s, {}).st.log));
const mine = logsOf({ runMatch }, { makeLookahead }, { hashSeed });
let tmp = null, theirs = null;
try {
  tmp = mkdtempSync(join(tmpdir(), 'clinch1_off_'));
  cpSync(HERE, join(tmp, 'engine'), { recursive: true, filter: (p) => !p.includes('node_modules') && !p.endsWith('.jsonl') });
  const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
  const base = execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { cwd: root, encoding: 'utf8' }).trim();
  for (const f of ['state', 'odds', 'resolve', 'turn', 'bots']) {
    const rel = 'proto/mmaduel/engine/v12/' + f + '.mjs';
    writeFileSync(join(tmp, 'engine', 'v12', f + '.mjs'), execFileSync('git', ['show', base + ':' + rel], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 24 }));
  }
  const U = (p) => pathToFileURL(join(tmp, 'engine', p)).href;
  theirs = logsOf(await import(U('v12/turn.mjs')), await import(U('v12/bots.mjs')), await import(U('rng.mjs')));
} catch (e) { console.log('K1 could not build the main copy: ' + e.message.slice(0, 200)); }
const same = theirs ? mine.filter((x, i) => x === theirs[i]).length : 0;
ok(theirs && same === seeds.length, 'K1 off: ' + same + '/' + seeds.length + ' TEST 2.1 bout logs byte-identical to the merge base');
if (tmp) try { rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* temp */ }
// K2
for (const fid of F) ok(ON.decks[fid].length === OFF.decks[fid].length, 'K2 ' + fid + ' deck stays ' + OFF.decks[fid].length + ' (' + ON.decks[fid].length + ')');
ok(Object.values(X.swaps).flat().every(([o, i]) => OFF.cards[o] && ON.cards[i]) && Object.values(X.kit).flat().every((id) => ON.cards[id]), 'K2 every swap and kit card exists');
const rulesFiles = readdirSync(HERE).filter((f) => /^(rules_v1\d.*|rulings|kd_test|test21)\.json$/.test(f));
ok(rulesFiles.length >= 5 && rulesFiles.every((f) => !readFileSync(join(HERE, f), 'utf8').includes('clinch1')), 'K2 no LIVE / TEST file carries clinch1 (' + rulesFiles.length + ' files)');
ok(!OFF.rules.clinch1 && !!ON.rules.clinch1, 'K2 the key: OFF none, ON set');
// K3 built states
const KB = 1, BJ = 0;
const mk = (s = 11) => { const st = createMatch(ON, 'fighter_bjj_technician', 'fighter_kickboxer', s, {}); st.log = []; return st; };
const give = (st, p, id) => { const f = st.f[p]; let i = f.hand.concat(f.draw, f.basics).find((x) => st.inst[x] === id); if (i == null) { st.inst.push(id); i = st.inst.length - 1; } if (f.draw.includes(i)) f.draw.splice(f.draw.indexOf(i), 1); if (!f.hand.includes(i) && !f.basics.includes(i)) f.hand.push(i); return i; };
const inClinch = (st, who, kind) => { st.clinch = true; st.range = 'CLOSE'; st.ground = null; st.cl.grip = { who, kind, age: 0 }; };
let st = mk(); const kh = give(st, KB, 'knee_head'); st.f[KB].sta = 9;
inClinch(st, -1, 'TIE'); ok(!legalNow(st, KB, cardOf(st, kh)), 'K3 Knee to the Head illegal at OPEN TIE');
inClinch(st, BJ, 'HEAD'); ok(!legalNow(st, KB, cardOf(st, kh)), 'K3 ... illegal with HIS head held');
inClinch(st, KB, 'UNDER'); ok(!legalNow(st, KB, cardOf(st, kh)), 'K3 ... illegal with an underhook');
inClinch(st, KB, 'HEAD'); ok(legalNow(st, KB, cardOf(st, kh)), 'K3 ... legal with his head control');
st.clinch = false; ok(!legalNow(st, KB, cardOf(st, kh)), 'K3 ... illegal standing');
// a grip ends when answered: Knee to the Head v a Cross-Face Frame (forced FULL by the contest loop)
const tryAnswer = (atkId, rxId, gripKind, check) => {
  for (let t = 0; t < 300; t++) {
    const s = mk(100 + t); const a = give(s, KB, atkId); const r = give(s, BJ, rxId); s.f[KB].sta = 9; inClinch(s, KB, gripKind); s.active = KB; s.f[BJ].token = 1;
    const c = cardOf(s, a); s.f[KB].hand.splice(s.f[KB].hand.indexOf(a), 1);
    s.plan = { pi: KB, cards: [{ iid: a, zone: c.zones[0] || null, tell: c.tell, timing: c.timing, start: 0, width: Math.max(1, c.ap), revealed: false, resolved: false }] };
    const ctl = []; ctl[BJ] = { read: () => null, react: (x, d, k, opts) => (opts.includes(r) ? r : null) }; ctl[KB] = { read: () => null, react: () => null };
    resolveSlot(s, ctl, 0);
    const e = s.log.find((x) => x.t === 'CONTEST');
    if (e && e.res === 'FULL') return check(s);
  }
  return false;
};
ok(tryAnswer('knee_head', 'cross_face_frame', 'HEAD', (s) => s.cl.grip.kind === 'TIE' && s.cl.grip.who === -1 && s.log.some((x) => x.t === 'GRIP_LOST')), 'K3 a FULL Cross-Face Frame breaks his head control (OPEN TIE)');
ok(tryAnswer('underhook', 'pummel', 'TIE', (s) => s.cl.grip.kind === 'UNDER' && s.cl.grip.who === BJ), 'K3 a FULL Pummel takes the underhook for the defender');
// cuts: one grade a turn; the doctor at the end of round 1, not at the final bell; the corner
st = mk(); st.cl.cut[BJ] = 1; st.actNo = 5;
for (let t = 0; t < 50; t++) CL.landed(st, KB, { id: 'short_elbow', cut: 100 }, 'HEAD', 2, false);
ok(st.cl.cut[BJ] === 2, 'K3 a cut grows one grade a turn at most (50 elbows in one turn: grade ' + st.cl.cut[BJ] + ')');
st = mk(); st.cl.cut[BJ] = 3; st.act = st.order.length - 1; advance(st);
ok(st.over && st.over.method === 'TKO_CUT' && st.over.winner === KB && st.over.round === 1, 'K3 grade 3 at the end of round 1: TKO_CUT (' + JSON.stringify(st.over) + ')');
st = mk(); st.rules = { ...st.rules, clinch1: { ...st.rules.clinch1, cornerClose: 1 } }; st.cl.cut[BJ] = 2; st.act = st.order.length - 1; advance(st);
ok(!st.over && st.cl.cut[BJ] === 1 && st.round === 2, 'K3 cornerClose 1: the corner closes 2 -> 1, the bout goes on');
st = mk(); st.cl.cut[BJ] = 2; st.act = st.order.length - 1; advance(st);
ok(!st.over && st.cl.cut[BJ] === (st.rules.clinch1.cornerClose ? 1 : 2), 'K3 the file\'s corner rule at the bell (cornerClose ' + st.rules.clinch1.cornerClose + ')');
st = mk(); st.round = st.rules.rounds; while (st.score.length < st.round) st.score.push(newRoundScore()); st.cl.cut[BJ] = 3; st.act = st.order.length - 1; advance(st);
ok(st.over && st.over.method !== 'TKO_CUT', 'K3 at the final bell the judges decide (' + (st.over && st.over.method) + ')');
// the referee's clinch break
st = mk(); inClinch(st, -1, 'TIE'); const RB = st.rules.clinch1.refBreak;
for (let t = 0; t < RB - 1; t++) { st.active = t % 2 ? BJ : KB; startActivation(st); endActivation(st, null); }
ok(st.clinch && st.cl.idle === RB - 1, 'K3 ' + (RB - 1) + ' workless turns: still in the clinch');
st.active = RB % 2 ? KB : BJ; startActivation(st); endActivation(st, null);
ok(!st.clinch && st.log.some((x) => x.t === 'REF_BREAK'), 'K3 ' + RB + ' workless turns: the referee breaks it');
// breaks: a failed break +1; Push Off to MID; the trap
st = mk(); inClinch(st, -1, 'TIE'); const pf = st.f[BJ].basics.find((i) => st.inst[i] === 'push_off');
const a0 = (await import('./v12/odds.mjs')).ctrlAtt(st, BJ, cardOf(st, pf)); CL.broke(st, BJ, cardOf(st, pf), false);
ok((await import('./v12/odds.mjs')).ctrlAtt(st, BJ, cardOf(st, pf)) === a0 + 1, 'K3 a failed break: +1 on the next');
const breakRun = (id, trap) => { for (let t = 0; t < 300; t++) { const s = mk(400 + t); inClinch(s, -1, 'TIE'); s.cl.trap[KB] = trap ? 1 : 0; s.active = BJ; const i = s.f[BJ].basics.find((x) => s.inst[x] === id); s.f[BJ].sta = 9;
  s.plan = { pi: BJ, cards: [{ iid: i, zone: null, tell: 'NO_ATTACK', timing: 'STANDARD', start: 0, width: 1, revealed: false, resolved: false }] }; resolveSlot(s, null, 0); if (!s.clinch) return s; } return null; };
let s1 = breakRun('push_off', false); ok(s1 && s1.range === 'MID', 'K3 Push Off ends at MID (' + (s1 && s1.range) + ')');
s1 = breakRun('push_off', true); ok(s1 && s1.log.some((x) => x.t === 'TRAP_HIT'), 'K3 the Elbow on the Break fires on Push Off');
st = mk(); inClinch(st, -1, 'TIE'); ok(!legalNow(st, BJ, cardOf(st, st.f[BJ].basics.find((i) => st.inst[i] === 'step_back'))), 'K3 Step Back (free) does not leave the clinch');
s1 = breakRun('frame_and_break', true); ok(s1 && !s1.log.some((x) => x.t === 'TRAP_HIT') && s1.range === 'CLOSE', 'K3 ... not on Frame and Break');
// K3b
{
  const s = mk(); inClinch(s, KB, 'HEAD'); const C1 = s.rules.clinch1;
  const ids = ['basic_cover', 'guard', 'cross_face_frame'].map((id) => give(s, BJ, id)), kh2 = cardOf(s, give(s, KB, 'knee_head')), jab = cardOf(s, give(s, KB, 'jab'));
  s.rules = { ...s.rules, clinch1: { ...C1, gripNoCover: 2 } };
  const o2 = CL.gripOpts(s, BJ, ids, kh2).map((i) => s.inst[i]);
  ok(o2.length === 1 && o2[0] === 'cross_face_frame', 'K3b gripNoCover 2: only the specialist meets Knee to the Head (' + o2 + ')');
  ok(CL.gripOpts(s, BJ, ids, jab).length === 3, 'K3b ... a jab may still be met by Basic Cover / the Guard');
  s.rules = { ...s.rules, clinch1: { ...C1, gripNoCover: 1 } };
  ok(CL.gripOpts(s, BJ, ids, kh2).every((i) => !s.C[s.inst[i]].basic), 'K3b gripNoCover 1: no basic at all');
  s.rules = { ...s.rules, clinch1: { ...C1, setup: 1, holdHit: 2 } };
  const h0 = CL.hitMod(s, KB, kh2); s.cl.setup = [0, 0]; s.cl.setup[KB] = 0; CL.turnStart(s, KB);
  ok(s.cl.setup[KB] === 1 && CL.hitMod(s, KB, kh2) === h0 + 1, 'K3b the grip kept into his turn sets him up (+1)');
  s.rules = { ...s.rules, clinch1: { ...C1, cutSight: 1 } }; s.cl.cut[BJ] = 1;
  ok(CL.sightMinus(s, BJ, 'HEAD') === 1 && CL.sightMinus(s, BJ, 'BODY') === 0, 'K3b a cut man answers head shots 1 worse');
  s.log = []; CL.missed(s, KB, { backOnMiss: 1 }); CL.missed(s, KB, { backOnMiss: 1 });
  ok(s.log.filter((e) => e.t === 'BACK_GIVEN').length === 1, 'K3b his back is given once');
  const td = { kind: 'TAKEDOWN', control: 2 }, gr = { kind: 'CLINCH', control: 2, grip: 'HEAD', cl: 1 };
  s.cl.setup = [0, 0]; s.cl.back = [0, 0]; const b0 = [CL.ctrlMod(s, BJ, td), CL.ctrlMod(s, BJ, gr)]; s.cl.back[KB] = 1;
  ok(CL.ctrlMod(s, BJ, td) > b0[0] && CL.ctrlMod(s, BJ, gr) === b0[1], 'K3b his back helps takedowns, not grips');
  const s2 = mk(); s2.round = s2.rules.rounds; while (s2.score.length < s2.round) s2.score.push(newRoundScore()); s2.rules = { ...s2.rules, clinch1: { ...C1, doctorLive: 1 } }; s2.cl.cut[BJ] = 2; s2.actNo = 40;
  CL.landed(s2, KB, { id: 'short_elbow', cut: 100 }, 'HEAD', 1, false);
  ok(s2.over && s2.over.method === 'TKO_CUT', 'K3b doctorLive: grade 3 in the last round stops it at once');
  const s3 = mk(); inClinch(s3, -1, 'TIE'); const adv0 = s3.score[0][KB].adv;
  CL.ctlOK(s3, KB, gr); s3.cl.grip = { who: -1, kind: 'TIE', age: 0 }; CL.ctlOK(s3, KB, gr);
  ok(s3.score[0][KB].adv === adv0 + 1, 'K3b the same grip twice in a round scores once');
}
// K4
const NB = +(process.argv[2] || 1);
let n = 0, bad = 0, cin = 0, grips = 0, acts = 0, clA = 0;
for (const fa of F) for (const fb of F) for (let i = 0; i < NB; i++) {
  const s = hashSeed('checkCL1on', fa, fb, i), x = runMatch(ON, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
  n++; if (x.actNo > 24) bad++;
  for (const e of x.log) { if (e.t === 'CLINCH_IN') cin++; if (e.t === 'GRIP') grips++; if (e.t === 'START') { acts++; if (e.at === 'CLINCH') clA++; } }
}
console.log('K4 ON: ' + n + ' bouts, clinches ' + cin + ', grips won ' + grips + ', turns in the clinch ' + (100 * clA / acts).toFixed(1) + '%');
ok(cin > 0 && grips > 0, 'K4 the clinch is entered and grips are won');
ok(bad === 0, 'K4 every bout ends within its activations');
done();
