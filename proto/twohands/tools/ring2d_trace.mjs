// RING2D2 TRACE - step 1 of ops/research/TASK_RING2D2.md: why ring fights go the distance. Node only.
//   node proto/twohands/tools/ring2d_trace.mjs n=16 seed=1      writes docs/ring2d2/trace.json + prints the table
// Three arms on the SAME seeds, the engine AS MERGED (R2D1's numbers - the trace runs before anything changes):
//   f4     - the same three ring men through fight4_rules itself (the probe's f4 arm)
//   slots0 - the ring engine, slots, sweet spots OFF (spotOn 0)
//   slots1 - the same ring engine, slots, sweet spots ON (spotOn 1)
// Counts per bout: knockdowns, damage per landed punch, landed punches a round, and the share of punches thrown off
// their sweet spot. The ring arms read the engine's per-punch spot stat; f4's punches carry no spot stat, so the trace
// reads its LOG: the tile a punch was thrown at, mapped to cm (a tile is 60 cm on the centre line), judged against both
// number sets' spots (the d on a punch line is read after the punch - a pushed man moves first; noted in the result).
// Verdict: which candidate explains the early-ending gap (the fall-off's half floor / the reserve pacing / the escape).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import fs from 'node:fs';
import { rngOf } from '../core/fight4_rules.mjs';
import { newGame as rNew, setLead, setAnswer, react, setRT, RT, fallOff, RPOOL, JOHN } from '../core/ring2d_rules.mjs';
import { newGame as fNew, setLead as fLead, setAnswer as fAnswer, react as fReact } from '../core/fight4_rules.mjs';
import { oddsBot } from '../core/fight4_bots.mjs';
import { HOUSE } from '../core/ring2d_bots.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const N = +(arg.n || 16), SEED = +(arg.seed || 1);
const PAIRS = []; for (const a of Object.keys(RPOOL)) for (const b of Object.keys(RPOOL)) PAIRS.push([a, b]);
const lateOf = (r, x) => (r - 1) * 10 + (x - 1) >= 20;   /* the last third of a 3 x 10 exchange bout */
const JOHN_SPOTS = Object.fromEntries(Object.entries(JOHN.toe).map(([id, t]) => [id, [t[0] + JOHN.conv, t[1]]]));   /* John's spots in engine cm */
const johnFall = (cm, id) => { const s = JOHN_SPOTS[id] || [120, 60], x = Math.abs(cm - s[0]) / s[1]; return x <= 1 ? 1 : Math.max(0.5, 2 - x); };

// one bout's raw numbers: the stats the engines share, plus a log scan (lead cards + their steps, backs, start distances)
function boutOf(G, f4) { const st = G.stats || {};
  const scan = { leads: [[], []], steps: [[], []], caughtBack: 0, okBack: 0, startD: [0, 0, 0] };
  let offR2 = 0, onR2 = 0, offJ = 0, onJ = 0, dmgOffR2 = 0, dmgOnR2 = 0;
  for (const l of G.log) { if (l.combo) scan.leads[l.lk !== undefined ? l.lk : G.lead].push({ n: l.combo.length + (l.fk ? 1 : 0), late: lateOf(l.r, l.x) });
    else if (l.step && l.k !== undefined) scan.steps[l.k].push({ late: lateOf(l.r, l.x) });
    if (l.start && l.d) scan.startD[Math.min(2, l.r - 1)] += f4 ? l.d * 60 : l.d;   /* f4's d is tiles; a tile is 60 cm */
    if (typeof l.t === 'string') { if (l.t.includes('is caught stepping back')) scan.caughtBack++; else if (l.t.includes('steps back (rolled')) scan.okBack++; }
    if (f4 && l.p) { const cm = l.d * 60, sR = fallOff(cm, l.id), sJ = johnFall(cm, l.id);
      if (sR < 1 - 1e-9) offR2++; else onR2++; if (sJ < 1 - 1e-9) offJ++; else onJ++;
      if (l.res === 'hit' || l.res === 'crit') { if (sR < 1 - 1e-9) dmgOffR2 += l.dmg; else dmgOnR2 += l.dmg; } } }
  let leadE = 0, leadEn = 0, leadL = 0, leadLn = 0, stepE = 0, stepL = 0;
  for (const m of [0, 1]) { for (const l of scan.leads[m]) { leadE += l.late ? 0 : l.n; leadEn += l.late ? 0 : 1; leadL += l.late ? l.n : 0; leadLn += l.late ? 1 : 0; }
    for (const l of scan.steps[m]) { stepE += l.late ? 0 : 1; stepL += l.late ? 1 : 0; } }
  return { how: G.how, winner: G.winner, styles: G.f.map((f) => f.style), rounds: G.round, kds: G.kds[0] + G.kds[1],
    dealt: G.f[0].dealt + G.f[1].dealt, landed: (G.f[0].landedN || 0) + (G.f[1].landedN || 0), thrown: (G.f[0].thrownN || 0) + (G.f[1].thrownN || 0),
    breath: st.breath || 0, backs: st.ans_back || 0, caughtBack: scan.caughtBack, okBack: scan.okBack,
    leadE: leadEn ? leadE / leadEn : 0, leadL: leadLn ? leadL / leadLn : 0, stepE, stepL,
    dByRound: scan.startD,
    offspot: st.offspot || 0, onspot: st.onspot || 0, offLand: st.offLand || 0, onLand: st.onLand || 0, dmgOff: st.dmgOff || 0, dmgOn: st.dmgOn || 0,
    f4offR2: offR2, f4onR2: onR2, f4offJ: offJ, f4onJ: onJ, f4dmgOffR2: dmgOffR2, f4dmgOnR2: dmgOnR2 }; }

function run(name, f4, spotOn) {
  setRT({ nums: 'r2d1', spotOn: spotOn ? 1 : 0 });   /* the trace runs the engine AS MERGED: R2D1's numbers */
  const B = []; let i = 0;
  for (const [a, b] of PAIRS) for (const corner of [0, 1]) for (let j = 0; j < N; j++) {
    const s = SEED * 100000 + i++, A = corner ? b : a, Bm = corner ? a : b;
    if (f4) { const G = fNew(RPOOL[A], RPOOL[Bm], s), r = rngOf(s * 7 + 3), ob = oddsBot(1); let g = 0;
      while (!G.over && g++ < 3000) { if (G.phase === 'lead') fLead(G, ob.lead(G, r)); else if (G.phase === 'answer') fAnswer(G, ob.answer(G, r)); else fReact(G, ob.react(G, r)); }
      B.push(boutOf(G, true)); }
    else { const G = rNew(A, Bm, s, { turnMode: 'slots', ...(spotOn ? {} : { angle: 0 }) }), r = rngOf(s * 7 + 3); let g = 0;
      while (!G.over && g++ < 3000) { if (G.phase === 'lead') setLead(G, HOUSE[G.f[G.lead].id].lead(G, r)); else if (G.phase === 'answer') setAnswer(G, HOUSE[G.f[1 - G.cur.k].id].answer(G, r)); else react(G, HOUSE[G.f[G.win.who].id].react(G, r)); }
      B.push(boutOf(G, false)); } }
  const sum = (f) => B.reduce((t, x) => t + f(x), 0);
  const earlyOf = (S) => Math.round((1000 * S.filter((x) => !x.how.startsWith('the judges')).length) / Math.max(1, S.length)) / 10;
  const howSplit = {}; for (const x of B) if (!x.how.startsWith('the judges')) howSplit[x.how] = (howSplit[x.how] || 0) + 1;
  const endRound = [0, 0, 0]; for (const x of B) if (!x.how.startsWith('the judges') && x.rounds <= 3) endRound[x.rounds - 1]++;   /* where the EARLY endings land */
  const outSub = B.filter((x) => x.styles.includes('out')), coSub = B.filter((x) => x.styles.includes('out') && x.styles.includes('press'));
  const sub = (S) => ({ bouts: S.length, early: earlyOf(S), rounds: Math.round((100 * S.reduce((t, x) => t + x.rounds, 0)) / Math.max(1, S.length)) / 100 });
  return { arm: name, bouts: B.length, early: earlyOf(B),
    rounds: Math.round((100 * sum((x) => x.rounds)) / B.length) / 100, kds: Math.round((100 * sum((x) => x.kds)) / B.length) / 100,
    dealt: Math.round((10 * sum((x) => x.dealt)) / B.length) / 10, dmgPerLanded: Math.round((100 * sum((x) => x.dealt)) / Math.max(1, sum((x) => x.landed))) / 100,
    thrownAR: Math.round((100 * sum((x) => x.thrown) / Math.max(1, sum((x) => x.rounds) * 2))) / 100, landedAR: Math.round((100 * sum((x) => x.landed) / Math.max(1, sum((x) => x.rounds) * 2))) / 100,
    offspotShare: Math.round((1000 * sum((x) => x.offspot)) / Math.max(1, sum((x) => x.offspot) + sum((x) => x.onspot))) / 10,
    offLandShare: Math.round((1000 * sum((x) => x.offLand)) / Math.max(1, sum((x) => x.offLand) + sum((x) => x.onLand))) / 10,
    dmgOffShare: Math.round((1000 * sum((x) => x.dmgOff)) / Math.max(1, sum((x) => x.dmgOff) + sum((x) => x.dmgOn))) / 10,
    f4offspotR2: Math.round((1000 * sum((x) => x.f4offR2)) / Math.max(1, sum((x) => x.f4offR2) + sum((x) => x.f4onR2))) / 10,
    f4offspotJ: Math.round((1000 * sum((x) => x.f4offJ)) / Math.max(1, sum((x) => x.f4offJ) + sum((x) => x.f4onJ))) / 10,
    f4dmgOffR2: Math.round((1000 * sum((x) => x.f4dmgOffR2)) / Math.max(1, sum((x) => x.f4dmgOffR2) + sum((x) => x.f4dmgOnR2))) / 10,
    breath: Math.round((100 * sum((x) => x.breath)) / B.length) / 100, backs: Math.round((100 * sum((x) => x.backs)) / B.length) / 100,
    caughtBack: Math.round((100 * sum((x) => x.caughtBack)) / B.length) / 100, okBack: Math.round((100 * sum((x) => x.okBack)) / B.length) / 100,
    leadCardsEarly: Math.round((100 * sum((x) => x.leadE)) / Math.max(1, B.length)) / 100,
    leadCardsLate: Math.round((100 * sum((x) => x.leadL)) / Math.max(1, B.length)) / 100,
    stepsLateShare: Math.round((1000 * sum((x) => x.stepL)) / Math.max(1, sum((x) => x.stepE) + sum((x) => x.stepL))) / 10,
    howSplit, endRound,
    outSub: sub(outSub), chaseOut: sub(coSub), coBacks: Math.round((100 * coSub.reduce((t, x) => t + x.backs, 0)) / Math.max(1, coSub.length)) / 100, coCaught: Math.round((100 * coSub.reduce((t, x) => t + x.caughtBack, 0)) / Math.max(1, coSub.length)) / 100,
    dByRound: [0, 1, 2].map((ri) => Math.round((10 * sum((x) => x.dByRound[ri])) / Math.max(1, sum((x) => (x.rounds > ri ? 1 : 0)))) / 10) };
}

/* arm=f4|slots0|slots1 (comma list) re-runs only those arms and merges them into the existing trace.json */
const want = (arg.arm || 'f4,slots0,slots1').split(',');
const prev = fs.existsSync('docs/ring2d2/trace.json') ? JSON.parse(fs.readFileSync('docs/ring2d2/trace.json')) : {};
const f4 = want.includes('f4') ? run('f4', true, 0) : prev.f4, s0 = want.includes('slots0') ? run('slots0', false, 0) : prev.slots0, s1 = want.includes('slots1') ? run('slots1', false, 1) : prev.slots1;
const rows = [['arm', 'early%', 'rounds', 'kd/bout', 'dealt', 'dmg/landed', 'thr/ld a rnd', 'off-spot%', 'dmg off-spot%', 'breath', 'backs', 'caught'],
  [f4.arm, f4.early, f4.rounds, f4.kds, f4.dealt, f4.dmgPerLanded, `${f4.thrownAR}/${f4.landedAR}`, f4.f4offspotR2, f4.f4dmgOffR2, f4.breath, f4.backs, f4.caughtBack],
  [s0.arm, s0.early, s0.rounds, s0.kds, s0.dealt, s0.dmgPerLanded, `${s0.thrownAR}/${s0.landedAR}`, s0.offspotShare, s0.dmgOffShare, s0.breath, s0.backs, s0.caughtBack],
  [s1.arm, s1.early, s1.rounds, s1.kds, s1.dealt, s1.dmgPerLanded, `${s1.thrownAR}/${s1.landedAR}`, s1.offspotShare, s1.dmgOffShare, s1.breath, s1.backs, s1.caughtBack]];
console.log(rows.map((r) => r.join(' | ')).join('\n'));
console.log(`f4 punches off-spot: ${f4.f4offspotR2}% on R2D1's spots, ${f4.f4offspotJ}% on John's (dmg dealt from off-spot punches on R2D1's spots: ${f4.f4dmgOffR2}%)`);
console.log(`end rounds f4/s0/s1: ${JSON.stringify(f4.endRound)} / ${JSON.stringify(s0.endRound)} / ${JSON.stringify(s1.endRound)}`);
console.log(`out-sub early f4/s0/s1: ${f4.outSub.early}/${s0.outSub.early}/${s1.outSub.early} (rounds ${f4.outSub.rounds}/${s0.outSub.rounds}/${s1.outSub.rounds}); chaser-out bouts backs f4/s0/s1 ${f4.coBacks}/${s0.coBacks}/${s1.coBacks}, caught ${f4.coCaught}/${s0.coCaught}/${s1.coCaught}`);
console.log(`lead cards early->late f4 ${f4.leadCardsEarly}->${f4.leadCardsLate}, s0 ${s0.leadCardsEarly}->${s0.leadCardsLate}, s1 ${s1.leadCardsEarly}->${s1.leadCardsLate}`);
console.log(`exchange-start cm by round f4 ${f4.dByRound.join('/')} s0 ${s0.dByRound.join('/')} s1 ${s1.dByRound.join('/')}`);
const dir = 'docs/ring2d2'; fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(`${dir}/trace.json`, JSON.stringify({ seed: SEED, n: N, f4, slots0: s0, slots1: s1 }, null, 1));
console.log(`wrote ${dir}/trace.json`);
