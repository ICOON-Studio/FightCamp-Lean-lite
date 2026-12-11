// WRESTLE0 measurement. Node only. Smaller samples first; reports N for every number.
// Usage:
//   node wrestle0/measure_wr.mjs onerep [--arm CTL] [--n 50]
//   node wrestle0/measure_wr.mjs pairs  [--arm CTL] [--n 200]
//   node wrestle0/measure_wr.mjs report [--arm CTL] [--n 200]  (pairs + the BJJ-matchup detail)
// Runs from proto/mmaduel/engine.
import { loadWR } from './load_wr.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { newDt, counted } from '../tourney1/dead_t1.mjs';

const args = process.argv.slice(2);
const mode = args[0] || 'onerep';
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const armName = opt('arm', 'CTL');
const N = +opt('n', mode === 'onerep' ? 50 : 200);
const C = loadWR(armName);
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const BJJ = 'fighter_bjj_technician';
const short = (id) => ({ fighter_pressure_boxer: 'BOX', fighter_kickboxer: 'KICK', fighter_chain_wrestler: 'WRES', fighter_bjj_technician: 'BJJ' }[id] || id);

function isGroundPos(at) {
  if (!at) return false;
  return /_(?:TOP|BOTTOM)$/.test(String(at));
}

function bout(fa, fb, seed) {
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  return st;
}

function statsFor(st, fa, fb) {
  const bjjSeat = fa === BJJ ? 0 : fb === BJJ ? 1 : -1;
  let pullPlayed = 0, pullWorks = 0, pullAnswered = 0, pullFailed = 0, pullSit = 0;
  const pullRanges = { MID: 0, CLOSE: 0, CLINCH: 0, OTHER: 0 };
  let groundTurns = 0, totalTurns = 0, bjjGroundTurns = 0, bjjTurns = 0;
  let noDmgTurns = 0; // for standNoDmg context not needed
  let stuckTurns = 0; // turns with no attack card played
  let bjjStuckTurns = 0;
  // walk log
  for (const e of st.log) {
    if (e.t === 'START') {
      totalTurns++;
      const onGround = isGroundPos(e.at) || e.at === 'KNOCKDOWN' || e.at === 'OVER_DOWNED' ? false : false;
      // better: use at field directly
      const ground = typeof e.at === 'string' && (e.at.endsWith('_TOP') || e.at.endsWith('_BOTTOM') || ['OPEN_GUARD','CLOSED_GUARD','HALF_GUARD','SIDE_CONTROL','MOUNT','BACK_CONTROL'].includes(e.at));
      if (ground) { groundTurns++; if (e.p === bjjSeat) bjjGroundTurns++; }
      if (e.p === bjjSeat) bjjTurns++;
    }
    if (e.t === 'AVAIL') {
      if (e.cls === 'no_attack' || e.cls === 'forced_idle' || e.cls === 'voluntary_pass' || e.cls === 'chose_no_attack') stuckTurns++;
      if (e.p === bjjSeat && (e.cls === 'no_attack' || e.cls === 'forced_idle' || e.cls === 'voluntary_pass' || e.cls === 'chose_no_attack')) bjjStuckTurns++;
    }
    if (e.t === 'CONTROL_OK' && e.card === 'pull_guard') { pullPlayed++; pullWorks++; }
    if (e.t === 'FAILED' && e.card === 'pull_guard') { pullPlayed++; pullFailed++; }
    if (e.t === 'CONTEST' && e.vs === 'pull_guard') {
      pullAnswered++;
      // a FULL stop means the pull was stopped (counted as played but not worked/failed in the same way)
      // but we need to be careful not to double count - see below
    }
    if (e.t === 'PULL_SIT') pullSit++;
  }
  // pull accounting: walk the log in order, tracking range/clinch as moves resolve.
  const order = ['LONG','MID','CLOSE'];
  const CLOSER = new Set(['close_distance','step_in','step_in_basic','shoot_distance_fakeout','step_in_elbow_fake','level_change_fake','switch_stance_outside','switch_stance_inside','cage_cut']);
  const AWAY = new Set(['step_back','reset_distance','pivot_out']);
  const STANDUP = new Set(['technical_standup','technical_standup_basic']);
  let pullAttempts = 0, pullWorked = 0, pullStopped = 0, pullRolledFail = 0, pullAnsweredAny = 0;
  const ranges2 = { MID: 0, CLOSE: 0, CLINCH: 0, UNKNOWN: 0 };
  let lastRange = null, lastClinch = false;
  function noteRange() {
    if (lastClinch) ranges2.CLINCH++;
    else if (lastRange === 'MID') ranges2.MID++;
    else if (lastRange === 'CLOSE') ranges2.CLOSE++;
    else ranges2.UNKNOWN++;
  }
  for (let i = 0; i < st.log.length; i++) {
    const e = st.log[i];
    if (e.t === 'START') { lastRange = e.range; lastClinch = (e.at === 'CLINCH'); }
    if (e.t === 'SLOT') {
      const cid = e.card;
      if (CLOSER.has(cid)) { const oi = order.indexOf(lastRange); if (oi >= 0 && oi < 2) lastRange = order[oi + 1]; }
      if (AWAY.has(cid)) { const oi = order.indexOf(lastRange); if (oi > 0) lastRange = order[oi - 1]; }
      if (cid === 'push_off') { lastClinch = false; lastRange = 'MID'; }
      if (cid === 'frame_and_break') { lastClinch = false; lastRange = 'CLOSE'; }
      if (STANDUP.has(cid)) { lastClinch = false; lastRange = 'CLOSE'; }
    }
    if (e.t === 'CLINCH_IN') { lastClinch = true; lastRange = 'CLOSE'; }
    if (e.t === 'CLINCH_BREAK' || e.t === 'REF_BREAK') { lastClinch = false; if (e.t === 'REF_BREAK') lastRange = 'CLOSE'; }
    if (e.t === 'CONTEST' && e.vs === 'pull_guard') {
      pullAnsweredAny++;
      if (e.res === 'FULL') { pullAttempts++; pullStopped++; noteRange(); }
    }
    if (e.t === 'CONTROL_OK' && e.card === 'pull_guard') {
      let hadContest = false, contestRes = null;
      for (let j = i - 1; j >= 0 && j > i - 10; j--) {
        if (st.log[j].t === 'CONTEST' && st.log[j].vs === 'pull_guard') { hadContest = true; contestRes = st.log[j].res; break; }
        if (st.log[j].t === 'START' || st.log[j].t === 'END') break;
      }
      if (!hadContest || contestRes !== 'FULL') { pullAttempts++; pullWorked++; noteRange(); }
    }
    if (e.t === 'FAILED' && e.card === 'pull_guard') {
      let hadContest = false, contestRes = null;
      for (let j = i - 1; j >= 0 && j > i - 10; j--) {
        if (st.log[j].t === 'CONTEST' && st.log[j].vs === 'pull_guard') { hadContest = true; contestRes = st.log[j].res; break; }
        if (st.log[j].t === 'START' || st.log[j].t === 'END') break;
      }
      if (!hadContest || contestRes !== 'FULL') { pullAttempts++; pullRolledFail++; noteRange(); }
    }
  }

  // ground share
  let groundAct = 0, totalAct = 0, bjjGroundAct = 0, bjjAct = 0;
  for (const e of st.log) {
    if (e.t === 'START') {
      totalAct++;
      const ground = isGroundPos(e.at);
      if (ground) groundAct++;
      if (e.p === bjjSeat) { bjjAct++; if (ground) bjjGroundAct++; }
    }
  }

  // stuck turns: AVAIL cls no_attack / forced_idle / voluntary_pass / chose_no_attack
  let stuck = 0, stuckN = 0, bjjStuck = 0, bjjStuckN = 0;
  for (const e of st.log) {
    if (e.t === 'AVAIL') {
      stuckN++; const isStuck = (e.cls === 'no_attack' || e.cls === 'forced_idle' || e.cls === 'voluntary_pass' || e.cls === 'chose_no_attack');
      if (isStuck) stuck++;
      if (e.p === bjjSeat) { bjjStuckN++; if (isStuck) bjjStuck++; }
    }
  }

  const winner = st.over ? st.over.winner : -1;
  const bjjWin = bjjSeat >= 0 ? (winner === bjjSeat ? 1 : st.over && st.over.winner === -1 ? 0.5 : 0) : null;
  return {
    winner, method: st.over ? st.over.method : null, bjjSeat, bjjWin,
    pullAttempts, pullWorked, pullStopped, pullRolledFail, pullAnsweredAny,
    ranges: ranges2,
    groundAct, totalAct, bjjGroundAct, bjjAct,
    stuck, stuckN, bjjStuck, bjjStuckN,
    acts: st.actNo,
  };
}

function agg(rows, label) {
  const n = rows.length;
  const sum = (k) => rows.reduce((a, r) => a + (r[k] || 0), 0);
  const bjjRows = rows.filter((r) => r.bjjWin != null);
  const bjjN = bjjRows.length;
  const bjjWins = bjjRows.reduce((a, r) => a + r.bjjWin, 0);
  const groundShare = sum('totalAct') ? (100 * sum('groundAct') / sum('totalAct')) : 0;
  const bjjGroundShare = sum('bjjAct') ? (100 * sum('bjjGroundAct') / sum('bjjAct')) : 0;
  const stuckPct = sum('stuckN') ? (100 * sum('stuck') / sum('stuckN')) : 0;
  const bjjStuckPct = sum('bjjStuckN') ? (100 * sum('bjjStuck') / sum('bjjStuckN')) : 0;
  const pulls = sum('pullAttempts');
  const pullPerBout = pulls / n;
  const answeredPct = pulls ? (100 * sum('pullAnsweredAny') / pulls) : 0;
  const workedPct = pulls ? (100 * sum('pullWorked') / pulls) : 0;
  const stoppedPct = pulls ? (100 * sum('pullStopped') / pulls) : 0;
  const failPct = pulls ? (100 * sum('pullRolledFail') / pulls) : 0;
  const mid = sum('ranges') ? null : null;
  const ranges = rows.reduce((a, r) => { for (const k of Object.keys(r.ranges)) a[k] = (a[k] || 0) + r.ranges[k]; return a; }, {});
  return {
    label, n,
    bjjWinPct: bjjN ? (100 * bjjWins / bjjN) : null,
    bjjN,
    groundSharePct: groundShare,
    bjjGroundSharePct: bjjGroundShare,
    stuckPct,
    bjjStuckPct,
    pulls, pullPerBout, answeredPct, workedPct, stoppedPct, failPct,
    ranges,
    avgActs: sum('acts') / n,
  };
}

function fmt(a) {
  const lines = [];
  lines.push(`## ${a.label}`);
  lines.push(`N=${a.n} bouts (BJJ N=${a.bjjN})`);
  if (a.bjjWinPct != null) lines.push(`BJJ win rate: ${a.bjjWinPct.toFixed(1)}% (N=${a.bjjN})`);
  lines.push(`Ground share (all turns): ${a.groundSharePct.toFixed(1)}% (${a.n} bouts)`);
  lines.push(`BJJ ground share (BJJ turns): ${a.bjjGroundSharePct.toFixed(1)}%`);
  lines.push(`Stuck turns (no attack / forced / voluntary pass): ${a.stuckPct.toFixed(1)}% overall, BJJ ${a.bjjStuckPct.toFixed(1)}%`);
  lines.push(`Pull Guard attempts: ${a.pulls} total (${a.pullPerBout.toFixed(2)}/bout)`);
  lines.push(`  worked ${a.workedPct.toFixed(1)}% | stopped ${a.stoppedPct.toFixed(1)}% | failed(roll) ${a.failPct.toFixed(1)}% | answered(any contest) ${a.answeredPct.toFixed(1)}%`);
  lines.push(`  ranges: MID ${a.ranges.MID||0} CLOSE ${a.ranges.CLOSE||0} CLINCH ${a.ranges.CLINCH||0} UNKNOWN ${a.ranges.UNKNOWN||0}`);
  lines.push(`Avg acts: ${a.avgActs.toFixed(1)}`);
  return lines.join('\n');
}

function runPair(fa, fb, n, label) {
  const rows = [];
  for (let i = 0; i < n; i++) rows.push(statsFor(bout(fa, fb, hashSeed('wr0', label, armName, fa, fb, i)), fa, fb));
  return agg(rows, label);
}

function runPairs(n, label) {
  const rows = [];
  for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) rows.push(statsFor(bout(fa, fb, hashSeed('wr0pairs', label, armName, fa, fb, i)), fa, fb));
  return agg(rows, label);
}

function runBjjVs(fb, n, label) {
  const rows = [];
  for (let i = 0; i < n; i++) rows.push(statsFor(bout(BJJ, fb, hashSeed('wr0bjj', label, armName, fb, i)), BJJ, fb));
  return agg(rows, label);
}

function runBjjOverall(n, label) {
  const rows = [];
  for (const fb of F) for (let i = 0; i < n; i++) {
    const swap = i % 2 === 1;
    const fa = swap ? fb : BJJ;
    const fb2 = swap ? BJJ : fb;
    rows.push(statsFor(bout(fa, fb2, hashSeed('wr0bjjall', label, armName, fb, i)), fa, fb2));
  }
  return agg(rows, label);
}

if (mode === 'onerep') {
  console.log('WRESTLE0 one-rep trial arm=' + armName + ' n=' + N + ' per matchup');
  console.log(fmt(runBjjVs('fighter_pressure_boxer', N, `BJJ vs BOX (${armName}, N=${N})`)));
  console.log('');
  console.log(fmt(runBjjVs('fighter_chain_wrestler', N, `BJJ vs WRES (${armName}, N=${N})`)));
} else if (mode === 'report') {
  console.log('WRESTLE0 report arm=' + armName + ' n=' + N);
  console.log(fmt(runPairs(N, `All 4x4 pairs (${armName}, N=${N} each = ${N*16})`)));
  console.log('');
  for (const fb of F) {
    if (fb === BJJ) continue;
    console.log(fmt(runBjjVs(fb, N, `BJJ vs ${short(fb)} (${armName}, N=${N})`)));
    console.log('');
  }
  console.log(fmt(runBjjOverall(N, `BJJ overall (all 4 matchups, both seats, ${armName}, N=${N*4})`)));
} else if (mode === 'pairs') {
  console.log('WRESTLE0 pairs arm=' + armName + ' n=' + N);
  console.log(fmt(runPairs(N, `All 4x4 pairs (${armName}, N=${N} each = ${N*16})`)));
} else {
  console.log('unknown mode ' + mode);
  process.exit(1);
}
