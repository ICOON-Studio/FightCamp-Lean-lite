// MMACORE3 loop probe (brief "Feedback loops"): LOOKAHEAD v LOOKAHEAD bouts with full logs on every pairing.
// node v12/probe_loops.mjs [n per pairing=25] [--arm json]  ->  momentum spent and the hit-rate lift of Pressure Burst,
// CAGE_PRESSURE shares, movement-only / pass activations, edge repeats, takedown-repeat loops, LIMPING.
import { loadV12 } from './content.mjs';
import { runMatch } from './turn.mjs';
import { makeLookahead } from './bots.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const n = +(args[0] || 25), ai = args.indexOf('--arm'), arm = ai >= 0 ? JSON.parse(args[ai + 1]) : {};
const C = loadV12('v12', arm), F = Object.keys(C.decks);
const T = { bouts: 0, acts: 0, momSpent: 0, burstStrikes: 0, burstHits: 0, strikes: 0, hits: 0, chainTries: 0, chainOk: 0, ctrlTries: 0, ctrlOk: 0,
  cage1: 0, cage3: 0, cageEv: 0, pivots: 0, moveOnly: 0, pass: 0, pingPong: 0, edgeRep: 0, ref: 0, tds: 0, tdAfterUp: 0, disengage: 0, limp: 0, forced: 0, noAtk: 0 };
const MOVES = new Set(['step_in_basic', 'close_distance', 'step_back', 'step_in', 'reset_distance', 'pivot_out']);
for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
  const seed = hashSeed('loops', fa, fb, i);
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed);
  T.bouts++;
  let pend = null, burst = [false, false], chain = [false, false], lastMoveOnly = [false, false], upSince = false, cur = -1, plan = '';
  for (const e of st.log) {
    switch (e.t) {
      case 'START': T.acts++; cur = e.p; burst[e.p] = false; chain[e.p] = false; if (e.cage >= 1) T.cage1++; if (e.cage >= 3) T.cage3++; break;
      case 'AVAIL': if (e.cls === 'voluntary_pass') T.pass++; if (e.cls === 'forced_idle') T.forced++; if (e.cls === 'no_attack') T.noAtk++; break;
      case 'COMMIT': {
        const cards = e.cards ? e.cards.split(' ').map((x) => x.split(':')[0]) : [];
        const mo = cards.length > 0 && cards.every((c) => MOVES.has(c));
        if (mo) { T.moveOnly++; if (lastMoveOnly[1 - e.p]) T.pingPong++; }
        lastMoveOnly[e.p] = mo; break;
      }
      case 'MOM_SPENT': T.momSpent++; if (e.card === 'pressure_burst') burst[e.p] = true; else chain[e.p] = true; break;
      case 'CONTEST': if (e.p !== cur && burst[cur] && e.res === 'FULL') burst[cur] = false; break; // an evaded strike used it up
      case 'ODDS':
        if (e.hit != null) { pend = burst[e.p] ? 'b' : 's'; burst[e.p] = false; if (pend === 'b') T.burstStrikes++; else T.strikes++; }
        else if (e.chance != null && chain[e.p]) T.chainTries++; else if (e.chance != null) T.ctrlTries++;
        break;
      case 'DMG': if (e.p === cur && pend) { if (pend === 'b') T.burstHits++; else T.hits++; pend = null; } break;
      case 'MISS': pend = null; break;
      case 'CONTROL_OK': if (chain[e.p]) { T.chainOk++; chain[e.p] = false; } else T.ctrlOk++; if (['single_leg', 'double_leg', 'bodylock_throw'].includes(e.card)) { T.tds++; if (upSince) T.tdAfterUp++; upSince = false; } break;
      case 'FAILED': if (chain[e.p]) chain[e.p] = false; break;
      case 'CAGE': T.cageEv++; break;
      case 'PIVOT_OUT': T.pivots++; break;
      case 'EDGE_REPEAT': T.edgeRep++; break;
      case 'REF_STANDUP': T.ref++; upSince = true; break;
      case 'DISENGAGE': T.disengage++; upSince = true; break;
      case 'LIMPING': T.limp++; break;
      case 'ROUND_END': upSince = false; break;
    }
  }
}
const r = (x, d = 2) => (x / T.bouts).toFixed(d), p = (a, b) => (b ? (100 * a / b).toFixed(1) : '-');
console.log(JSON.stringify({ arm, bouts: T.bouts,
  'momentum spent / bout': r(T.momSpent), 'hit rate, strikes after Pressure Burst / all other strikes': p(T.burstHits, T.burstStrikes) + ' / ' + p(T.hits, T.strikes) + ' (' + T.burstStrikes + ' burst strikes)',
  'control success after Chain Drive / other control': p(T.chainOk, T.chainTries) + ' / ' + p(T.ctrlOk, T.ctrlTries) + ' (' + T.chainTries + ' tries)',
  'activations starting under CAGE_PRESSURE 1+ / at 3': p(T.cage1, T.acts) + ' / ' + p(T.cage3, T.acts), 'cage pressure events / bout': r(T.cageEv), 'Pivot Outs / bout': r(T.pivots),
  'movement-only activations': p(T.moveOnly, T.acts), 'movement-only answered by movement-only (ping-pong)': p(T.pingPong, T.acts), 'voluntary passes': p(T.pass, T.acts),
  'forced idle': p(T.forced, T.acts), 'no-attack activations (no attack legal)': p(T.noAtk, T.acts),
  'edge repeats (not scored) / bout': r(T.edgeRep), 'referee stand-ups / bout': r(T.ref), 'Stand Away / bout': r(T.disengage),
  'takedowns / bout': r(T.tds), 'takedowns right after a stand-up or Stand Away (same round) / bout': r(T.tdAfterUp), 'LIMPING set / bout': r(T.limp) }, null, 1));
