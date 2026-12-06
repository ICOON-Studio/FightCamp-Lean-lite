// Run: node docs/runcrit1/road_lines_a.mjs 4000 _ need=1,2,1,1 maxB=12 hurtLvl=0.9 tuneLoss=0.5 tuneStep=0
// (road2 reads its rule args from argv[4..] at import: NEED / LVL are fixed then, so FINAL must come on the command line)
// RUNCRIT1 critic A: no-reading lines on the RUNDESIGN2 road harness (road2.mjs, FINAL rules). Read-only import.
import { STRAT, RULE, FINAL, run } from '../../ops/research/roadcrit2/road2.mjs';
Object.assign(RULE, Object.fromEntries(FINAL.split(' ').map((x) => x.split('=')).map(([k, v]) => [k, isNaN(+v) ? v : +v])));
const WK = { 2: [['L', 'T'], ['L', 'S'], ['T', 'S'], ['R']], 3: [['L', 'T', 'S'], ['R', 'L'], ['R', 'T'], ['R', 'S']] };
const legal = (S) => WK[S.days].filter((w) => !w.includes('L') || S.left.length);
const learnWk = (S) => legal(S).find((w) => w.includes('L')) || legal(S).find((w) => !w.includes('R')) || legal(S)[0];
let rngK = 12345; const r01 = () => { rngK ^= rngK << 13; rngK >>>= 0; rngK ^= rngK >>> 17; rngK ^= rngK << 5; rngK >>>= 0; return rngK / 4294967296; };
// DOUBLE (RUN_WEEK): the learn day takes two items, a knock at 15% puts head at 0.9 at the next bell
const dbl = (S, w) => { if (w.includes('L') && S.left.length >= 2) { S.got = [...S.got, S.left[0]]; S.left = S.left.slice(1); if (r01() < 0.15) S.head = Math.min(S.head, 0.9); } return w; };
STRAT.always_pads = (S) => ['even', learnWk(S)];                      // always the coach day, never rest, the even man
STRAT.always_danger_pads = (S) => ['danger', learnWk(S)];             // always the hardest man + always the coach day
STRAT.always_double = (S) => ['even', dbl(S, learnWk(S))];            // always DOUBLE on Pads
STRAT.always_double_danger = (S) => ['danger', dbl(S, learnWk(S))];
STRAT.first_offer = (S) => ['tune', legal(S)[0]];                     // always the first card of every screen
STRAT.danger_when_fresh = (S) => [S.head < 1 ? 'even' : 'danger', S.head < 1 ? (legal(S).find((w) => w.includes('R')) || legal(S)[0]) : learnWk(S)];
const R = +(process.argv[2] || 4000);
for (const n of ['random', 'reader', 'always_pads', 'always_danger_pads', 'always_double', 'always_double_danger', 'first_offer', 'danger_when_fresh']) console.log('LINE', JSON.stringify(run(n, R)));
