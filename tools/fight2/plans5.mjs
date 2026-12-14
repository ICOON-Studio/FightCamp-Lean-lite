// Is there ONE repeated plan that beats the Grappler? Greedy players who always defend when they can and prefer one kind of card. node tools/fight2/plans5.mjs [bouts] [opponent] [striker|grappler] [rules json]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
const E = new URL('../../proto/mmaduel/fight2/engine/', import.meta.url).href;
const { newFight, act, actor, options, kindOf, top, under } = await import(E + 'fight.mjs'); const b = await import(E + 'bots.mjs'); const { makeRng } = await import(E + 'rng.mjs'); const { CARDS } = await import(E + 'cards.mjs');
const { mma, RULES5, rival, keepsWord } = await import(E + 'twodecks.mjs');
const want = { // score of a card id / option for each plan
  striker: { legs: x => /low-kick|calf-kick|chop/.test(x) ? 9 : /head-kick/.test(x) ? 7 : 2, headkick: x => /head-kick/.test(x) ? 9 : 2, teep: x => /teep/.test(x) ? 9 : /low-kick|calf/.test(x) ? 5 : 2, hands: x => /jab|cross|elbow/.test(x) ? 9 : 2, bigfirst: x => CARDS[x].cost * 3, cheap: x => 9 - CARDS[x].cost * 2 },
  grappler: { shoot: x => /leg|level-change|cage/.test(x) ? 9 : /ground|elbows|pass/.test(x) ? 8 : 2, choke: x => /choke|back|pass|ride/.test(x) ? 9 : /leg/.test(x) ? 8 : 2, pound: x => /ground-and|elbows/.test(x) ? 9 : /leg/.test(x) ? 7 : 2, hands: x => /jab|overhand/.test(x) ? 9 : 2, bigfirst: x => CARDS[x].cost * 3, cheap: x => 9 - CARDS[x].cost * 2 } };
function play(s, r, P, save) { const o = options(s), w = actor(s), f = s.f[w]; if (o.length === 1) return o[0];
  if (s.phase === 'pick') return b.quick(s, r);
  if (s.phase === 'answer') { if (s.pend.kind === 'feint') return o[o.length - 1]; const a = o.filter(x => x.k === 'answer'); if (a.length) return a[0]; return o.find(x => x.k === 'cover') || o[o.length - 1]; }
  const up = o.find(x => x.k === 'getup'); if (up && f.rate.feet > f.rate.mat) return up; const un = o.find(x => x.k === 'uncradle' || x.k === 'break'); if (un) return un; const let_ = o.find(x => x.k === 'letup'); if (let_ && f.rate.feet > f.rate.mat) return let_;
  const c = o.filter(x => x.k === 'card').map(x => { const h = f.hand.find(q => q.u === x.u), d = CARDS[h.id]; return { x, c: d.cost, n: d.type === 'Attack' ? P(h.id) : d.type === 'Junk' ? 1 : 4 }; }).filter(q => f.breath - q.c >= save).sort((a, b) => b.n - a.n);
  return c.length ? c[0].x : o.find(x => x.k === 'end') || o[o.length - 1]; }
const [N = 120, M = 'novice', me = 'striker', RJ = '{}'] = process.argv.slice(2);
if (!isMainThread) { const out = {}; for (const [p, save, i] of workerData) { const s = newFight({ A: mma(me), B: mma(rival(me), null, true), seed: 5000 + i, first: 'A', rules: { ...RULES5, ...JSON.parse(RJ) } }), r = makeRng(i * 31 + 7); let n = 0;
    while (!s.over && n++ < 4000) { const w = actor(s); act(s, w === 'A' ? play(s, r, want[me][p], save) : keepsWord(s, w, b[M](s, r))); } const k = `${p}, saves ${save}`; (out[k] ||= [0, 0]); out[k][1]++; if (s.over.w === 'A') out[k][0]++; } parentPort.postMessage(out); }
else { const jobs = []; for (const p in want[me]) for (const sv of [0, 2]) for (let i = 0; i < +N; i++) jobs.push([p, sv, i]); const T = {}; let left = 6;
  for (let w = 0; w < 6; w++) new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: jobs.filter((_, i) => i % 6 === w) }).on('message', o => { for (const k in o) { (T[k] ||= [0, 0]); T[k][0] += o[k][0]; T[k][1] += o[k][1]; } if (!--left) console.log(`${me} v ${M}: ` + Object.entries(T).sort((a, b) => b[1][0] - a[1][0]).map(([k, v]) => `${k} ${Math.round(100 * v[0] / v[1])}%`).join(' | ')); }); }
