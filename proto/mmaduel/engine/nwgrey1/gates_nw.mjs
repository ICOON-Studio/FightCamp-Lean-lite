// NWGREY1 re-fit: the 10 release gates of one arm's rows as numbers (READCARD1's measure(), KD20's tables) -> JSON on stdout.
// MMA_ROWS=<dir> node nwgrey1/gates_nw.mjs <label>     (one process a rows dir: tables14 reads MMA_ROWS when it loads)
import { measure } from '../v14/tables14.mjs';
import { FIGHTERS, SHORT } from '../v11/report.mjs';
const nm = process.argv[2], m = measure(nm);
if (!m) { console.log(JSON.stringify({ nm, missing: true })); process.exit(0); }
const g = m.g, f = g.fin, ft = g.ft;
const num = [f.round3, f.finish, f.share.DECISION, f.share.DRAW, f.firstDecisive, g.svg, ft.maxSide, m.R.top.length ? g.bp.worst : null, m.rp, m.lg].map((x) => (x == null ? null : +(100 * x).toFixed(2)));
console.log(JSON.stringify({ nm, n: m.n, top: m.R.top.length, G: g.G.map(([k, v, ok]) => [k, v, ok]), num, pass: g.nPass, gates: g.nGates, win: Object.fromEntries(FIGHTERS.map((x) => [SHORT[x], +(100 * ft.win[x]).toFixed(1)])), maxPair: ft.maxPair, beatsAll: ft.beatsAll.map((x) => SHORT[x]) }));
