// The four styles against each other with the two-hands starting decks (S626): who wins, and what a man can do when he is attacked.
//   LANES=6 node tools/fight2/table4.mjs 60 '{"dealPlace":2}' [level4]      N bouts a pairing, both think (DEEP=14)
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { options, blocked, def, price } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { RULES, fighter, BUILDS } from '../../proto/mmaduel/fight2/engine/twohands.mjs';
import { CARDS } from '../../proto/mmaduel/fight2/engine/cards.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
// COST='trip=3,low-kick=2' tries a price without touching the game; PAYER=1: both men resist every takedown, hold, pass and get-up they can pay for
const COST = (process.env.COST || '').split(',').filter(Boolean).map(x => x.split('=')), PAYER = !!process.env.PAYER; for (const [id, n] of COST) { if (!CARDS[id]) throw new Error('no card ' + id); CARDS[id].cost = +n; }
const K = ['box', 'kick', 'wres', 'bjj'], DEEP = +(process.env.DEEP || 14);
if (!isMainThread) {
  for (const j of workerData.jobs) { const st = {}; for (const k of K) st[k] = { t: 0, none: 0, use: 0, hit: 0, f1: 0, f2: 0, ans: 0 }; let seen = null;
    const spy = (s, rng) => { const ans = s.phase === 'answer', w = ans ? (s.turn === 'A' ? 'B' : 'A') : s.turn, f = s.f[w], x = st[f.art];
      if (s.phase === 'main') { const k = s.round * 100 + s.n; if (k !== seen) { seen = k; x.t++; const ok = f.hand.filter(c => blocked(s, w, c) === null); x.use += ok.length; if (!ok.some(c => def(c).type === 'Attack')) x.none++; } }
      let o = bots.think(s, rng, { n: DEEP }); if (PAYER && ans && !['punch', 'kick', 'knee', 'elbow', 'feint'].includes(s.pend.kind) && o.k !== 'answer') { const q = options(s), k = ['hard', 'cover'].find(k => q.some(x => x.k === k)); if (k) o = { k }; }
      if (ans && s.pend.kind !== 'feint') { const n = new Set(options(s).filter(q => q.k === 'answer').map(q => f.hand.find(c => c.u === q.u).id)).size; x.hit++; if (n) x.f1++; if (n > 1) x.f2++; if (o.k === 'answer') x.ans++; }
      return o; };
    const L = workerData.lvl, b0 = { extra: [], attrs: {} }, A = fighter(j.a, L ? BUILDS[j.a] : b0), B = fighter(j.b, L ? BUILDS[j.b] : b0), sw = j.i % 2, s = bout(sw ? j.b : j.a, sw ? j.a : j.b, 7000 + (j.i >> 1), spy, spy, { da: (sw ? B : A).deck, db: (sw ? A : B).deck, aa: (sw ? B : A).attrs, ab: (sw ? A : B).attrs, ka: (sw ? B : A).perks, kb: (sw ? A : B).perks, rules: workerData.rules });
    const won = s.over.w ? ((s.over.w === 'A') !== !!sw ? 1 : 0) : 0.5; parentPort.postMessage({ p: j.a + '-' + j.b, won, how: s.over.how, r: s.over.round, st }); }
} else {
  const [n = '60', rj = '{}', lvl = ''] = process.argv.slice(2), rules = { ...RULES, ...JSON.parse(rj) }, jobs = [], W = +(process.env.LANES || 4), got = []; let left = W;
  for (let i = 0; i < +n; i++) for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) jobs.push({ a: K[a], b: K[b], i });
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: { rules, lvl, jobs: jobs.filter((_, i) => i % W === w) } }).on('message', m => got.push(m)).on('error', e => { throw e; }).on('exit', () => { if (--left) return;
    const pc = (a, b) => Math.round(100 * a / Math.max(1, b)), win = {}, N = {}; for (const m of got) { const [a, b] = m.p.split('-'); win[a] = (win[a] || 0) + m.won; win[b] = (win[b] || 0) + 1 - m.won; N[a] = (N[a] || 0) + 1; N[b] = (N[b] || 0) + 1; }
    console.log(`rules ${rj} ${lvl || 'starting decks'}, ${n} a pairing, think ${DEEP} v think ${DEEP}${process.env.COST ? ', prices ' + process.env.COST : ''}${PAYER ? ', both resist whenever they can' : ''}`);
    console.log('  wins   ' + K.map(k => `${k} ${pc(win[k], N[k])}`).join('  ') + '   | ' + [...new Set(got.map(m => m.p))].sort().map(p => { const g = got.filter(m => m.p === p); return `${p} ${pc(g.reduce((x, m) => x + m.won, 0), g.length)}`; }).join('  '));
    const how = {}; for (const m of got) how[m.how] = (how[m.how] || 0) + 1; console.log('  ends   ' + Object.entries(how).map(([k, v]) => `${k} ${pc(v, got.length)}`).join('  ') + `   rounds ${(got.reduce((x, m) => x + m.r, 0) / got.length).toFixed(2)}   taps in round 1: ${pc(got.filter(m => m.how === 'tap' && m.r === 1).length, got.length)}%`);
    for (const k of K) { const S = q => got.reduce((x, m) => x + m.st[k][q], 0); console.log(`  ${k.padEnd(5)} usable ${(S('use') / S('t')).toFixed(1)}  no attack ${pc(S('none'), S('t'))}%  | attacked: a card fits ${pc(S('f1'), S('hit'))}%, two kinds ${pc(S('f2'), S('hit'))}%, he uses one ${pc(S('ans'), S('hit'))}%`); } });
}
