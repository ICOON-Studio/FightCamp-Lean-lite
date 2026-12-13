// 4. Six fixed, one-line habits; thinking is the unmodified engine bot. The only bot-specific filtering is for cards the plan forbids.
import * as bots from '../bots.mjs';
import { options, actor, cost, kindOf, def, clone, under, other } from '../fight.mjs';
import { ARTS, PLAIN, BUILDS, laneRows, measure, args, save, pct, fmt, last } from './common.mjs';

const o = s => options(s), w = s => actor(s), card = (s, x) => s.f[w(s)].hand.find(c => c.u === x.u);
const attack = (s, x) => x.k === 'card' && def(card(s, x)).type === 'Attack';
const ground = (s, x) => (x.k === 'card' || x.k === 'answer') && (kindOf(s, w(s), card(s, x)) === 'shot' || (s.phase === 'answer' && (card(s, x).id === 'pull-guard' || card(s, x).id === 'sprawl' || (card(s, x).id === 'hip-escape' && !s.ground && s.R.catch))));
function filtered(s, rng, allow) { const c = clone(s), f = c.f[w(c)]; f.hand = f.hand.filter(x => allow(c, { k: 'card', u: x.u })); return bots.quick(c, rng); }
const dearest = (s, rng) => s.phase === 'answer' ? o(s).find(x => x.k === 'take') : s.phase === 'main' ? (o(s).filter(x => attack(s, x)).sort((a, b) => cost(s, w(s), card(s, b)) - cost(s, w(s), card(s, a)))[0] || bots.quick(s, rng)) : bots.quick(s, rng);
const foeAttacked = s => s.log.some(e => e.t === 'play' && e.w === other(w(s)) && def({ id: e.id }).type === 'Attack');
const defence = (s, rng) => s.phase === 'answer' ? (o(s).find(x => x.k === 'answer') || o(s).find(x => x.k === 'cover') || o(s).find(x => x.k === 'pay') || o(s).find(x => x.k === 'take')) : s.phase === 'main' ? (foeAttacked(s) ? (o(s).filter(x => attack(s, x)).sort((a, b) => cost(s, w(s), card(s, a)) - cost(s, w(s), card(s, b)))[0] || bots.quick(s, rng)) : o(s).find(x => x.k === 'card' && def(card(s, x)).type !== 'Attack' && cost(s, w(s), card(s, x)) === 0) || o(s).find(x => x.k === 'end')) : bots.quick(s, rng);
const grounder = (s, rng) => s.phase === 'main' && !s.ground ? (o(s).find(x => ground(s, x)) || bots.quick(s, rng)) : s.phase === 'answer' && !s.ground ? (o(s).find(x => x.k === 'answer' && ground(s, x)) || bots.quick(s, rng)) : bots.quick(s, rng);
const upright = (s, rng) => s.phase === 'main' && s.ground ? (o(s).find(x => x.k === (under(s, w(s)) ? 'getup' : 'letup')) || filtered(s, rng, (c, x) => !ground(c, x))) : filtered(s, rng, (c, x) => !ground(c, x));
const cover = (s, rng) => s.phase === 'answer' ? (o(s).find(x => x.k === 'hard') || o(s).find(x => x.k === 'cover') || o(s).find(x => x.k === 'pay') || o(s).find(x => x.k === 'take')) : bots.quick(s, rng);
const cheap = (s, rng) => filtered(s, rng, (c, x) => cost(c, w(c), card(c, x)) <= 1);
export const PLANS = { dearest, defence, grounder, upright, cover, cheap };
export const PLAN_NAMES = { dearest: 'a dearest attack / never answer', defence: 'b never attacks first / keeps breath', grounder: 'c shoots or pulls to ground', upright: 'd never ground / get up at once', cover: 'e hard or cover / no answer card', cheap: 'f only free and 1-breath cards' };

export function planRows(plans = Object.keys(PLANS), styles = ARTS) {
  return plans.flatMap(plan => styles.flatMap(me => [0, 3].flatMap(level => ARTS.filter(him => him !== me).map(him => ({ plan, me, him, level, a: me, b: him, A: level ? BUILDS[me] : PLAIN, B: level ? BUILDS[him] : PLAIN, pa: plan, pb: 'think', kind: 'bout' })))));
}
export async function plans(n, opt = {}) {
  const rows = planRows(opt.plans, opt.styles), baseN = opt.adaptive && n > 100 ? 100 : n, data = await laneRows(rows, baseN, { ...opt, which: 'worker' });
  const out = rows.map((r, i) => ({ ...r, ...measure(data[i]) }));
  if (baseN < n) { const groups = new Set(out.filter(r => r.rate >= 35).map(r => `${r.plan}:${r.me}:${r.level}`)); const close = out.map((r, i) => ({ r, i })).filter(({ r }) => groups.has(`${r.plan}:${r.me}:${r.level}`)); if (close.length) { const more = await laneRows(close.map(x => rows[x.i]), n, { ...opt, which: 'worker' }); close.forEach(({ i }, k) => out[i] = { ...rows[i], ...measure(more[k]) }); } }
  return out;
}
if (process.argv[1]?.endsWith('/plans.mjs')) {
  const q = args(), rows = await plans(q.n, q);
  console.log('Population: fixed plan as each style vs each of the three other styles; opponent thinks; plain and current level 4; sides swapped, paired seeds. Draw = half.');
  for (const plan of q.plans || Object.keys(PLANS)) for (const me of q.styles || ARTS) for (const level of [0, 3]) {
    const rs = rows.filter(r => r.plan === plan && r.me === me && r.level === level); const sum = rs.reduce((a, r) => a + r.rate, 0) / rs.length;
    console.log(`${plan.padEnd(8)} ${me.padEnd(4)} ${level ? 'L4' : 'P '} field ${fmt(sum)} | ${rs.map(r => `${r.him} ${pct(r)}`).join(' | ')}`);
  }
  await save(q.out || `results/plans-${q.n}.json`, { n: q.n, seed: q.seed, adaptive: !!q.adaptive, baseN: q.adaptive && q.n > 100 ? 100 : q.n, rows });
  const bad = rows.filter(r => r.rate === 0 || r.rate === 100); if (bad.length) console.log('TRIAL EXTREMES: ' + bad.map(r => `${r.plan}:${r.me}:${r.him}:${r.level}`).join(', '));
  last('plans', `${rows.length} cells; n=${q.adaptive && q.n > 100 ? '100/200 adaptive' : q.n}; ${bad.length} extreme cells`);
}
