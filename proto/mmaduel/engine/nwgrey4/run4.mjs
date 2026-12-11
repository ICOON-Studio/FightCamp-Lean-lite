// NWGREY4 runner (run from proto/mmaduel/engine, idle priority; variant G unless NW_MAP). Rows under MMA_ROWS (default
// E:/FightCamp/wt_tmp/NWGREY4/rows).
//   node nwgrey4/run4.mjs node --art BOXING --codes BO1,BO2 [--sigs A|B] [--own 16] [--n 2] [--placed 20] [--tag nw4own] --out name
//       a node's solo swing: 'own' builds of the art drawn at 'placed' bar points, each with ONLY that node (a signature: equipped
//       alone, arm --sigs) and with none, v the run-end field (no build rules), the same seeds; caps on. Rows: code, b, o, i, w, nw.
//   node nwgrey4/run4.mjs field --builds f.json --fieldf f.json [--sigs A|B] [--n 4] [--part k/K] [--seedtag f] --out name
//   node nwgrey4/run4.mjs fixed --fighters f.json [--sigs A|B] [--plans a,b] [--n 8] --out name   (the fixed-plan grid + /SIG twins)
import { appendFileSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { runMatch, checkPlan } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { setVariant, variant, gridOf, buildId } from '../nwgrey2/build2.mjs';
import { fieldOf } from '../nwgrey2/grid2.mjs';
import { loadNW4, idOf } from './load4.mjs';
import { PASSIVE } from './tree4.mjs';
import { cardOf, canPlay } from '../v12/odds.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
if (!process.env.NW_MAP) setVariant('G');
const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY4/rows';
const t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';
export function drawn(art, placed, per, tag) {
  const G = gridOf(art, placed), out = [], seen = new Set();
  for (let k = 0; out.length < per && k < 100000; k++) { const g = G[hashSeed(tag, variant(), art, placed, k) % G.length], id = buildId(g); if (!seen.has(id)) { seen.add(id); out.push({ ...g, id }); } }
  return out;
}
function bout(C, b, o, i, tag) {
  const seat = i % 2, seed = hashSeed('nw4' + tag, b.id, o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  return { st, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0 };
}
let CUR = null;
export const nwCount = (st) => {
  const o = {}, T = CUR && CUR.rules.nwThr;
  for (const e of st.log) {
    if (e.t === 'NW') o[e.k] = (o[e.k] || 0) + 1;
    else if (e.t === 'SLOT' && e.card) {
      if (e.card.startsWith('sig_')) o[e.card] = (o[e.card] || 0) + 1;
      const c = CUR && CUR.cards[e.card], mine = T && T[st.f[e.p].id];
      if (c && mine) for (const k of Object.keys(mine)) if (PASSIVE[k] && PASSIVE[k](c)) o[k] = (o[k] || 0) + 1;
    }
  }
  return o;
};
const sigs = opt('sigs', 'A');
if (mode === 'node') {
  mkdirSync(OUT, { recursive: true });
  const art = opt('art', 'BOXING'), n = +opt('n', 2), placed = +opt('placed', 20), F = fieldOf(20);
  const own = drawn(art, placed, +opt('own', 16), opt('tag', 'nw4own')), codes = [...(opt('skipnone') ? [] : ['none']), ...opt('codes', '').split(',').filter(Boolean)];
  const file = join(OUT, opt('out', 'node') + '.jsonl'); writeFileSync(file, '');
  for (const code of codes) {
    const B = own.map((b) => ({ ...b, tree: code === 'none' ? [] : [code] }));
    const C = (CUR = loadNW4('CTL', { builds: [...B, ...F], trees: 1, sigs, cap: 1 }));
    let c = 0;
    for (const b of own) for (const o of F) for (let i = 0; i < n; i++) { const r = bout(C, b, o, i, 'n'); appendFileSync(file, JSON.stringify({ code, sigs, b: b.id, o: o.id, i, w: r.w, nw: nwCount(r.st) }) + '\n'); c++; }
    console.log('node ' + art + ' ' + code + ' ' + c + ' bouts ' + secs());
  }
  console.log('DONE node ' + art + ' ' + codes.length + ' codes ' + secs());
} else if (mode === 'field') {
  mkdirSync(OUT, { recursive: true });
  const J = (f) => JSON.parse(readFileSync(f, 'utf8')).map((b) => ({ ...b, id: idOf(b) }));
  let B = J(opt('builds')); const F = J(opt('fieldf')), n = +opt('n', 4);
  const [pk, pK] = opt('part', '1/1').split('/').map(Number); B = B.filter((b, i) => i % pK === pk - 1);
  const C = (CUR = loadNW4('CTL', { builds: [...B, ...F], trees: 1, sigs, cap: 1 })), file = join(OUT, opt('out', 'field') + '.jsonl');
  writeFileSync(file, '');
  let c = 0;
  for (const b of B) for (const o of F) { if (b.id === o.id) continue; for (let i = 0; i < n; i++) { const r = bout(C, b, o, i, opt('seedtag', 'f')); appendFileSync(file, JSON.stringify({ b: b.id, o: o.id, i, w: r.w, m: r.st.over.method, act: r.st.actNo, nw: nwCount(r.st) }) + '\n'); if (++c % 2000 === 0) console.log(c + ' bouts ' + secs()); } }
  console.log('DONE field ' + variant() + ' ' + B.length + ' builds x ' + F.length + ' x ' + n + ' = ' + c + ' bouts ' + secs() + ' -> ' + file);
} else if (mode === 'fixed') {
  mkdirSync(OUT, { recursive: true });
  const FB = JSON.parse(readFileSync(opt('fighters'), 'utf8')).map((b) => ({ ...b, id: idOf(b) })), n = +opt('n', 8);
  const C = (CUR = loadNW4('CTL', { builds: FB, trees: 1, sigs, cap: 1 })), file = join(OUT, opt('out', 'fixed') + '.jsonl');
  const fwr = (p) => ({ ...p, name: p.name + '/SIG', commit(st, pi) {
    const plan = p.commit(st, pi) || [], f = st.f[pi];
    for (const iid of f.basics) {
      const c = cardOf(st, iid); if (!c.nwSig || !canPlay(st, pi, c) || plan.some((x) => x.iid === iid)) continue;
      const s = { iid, zone: c.zones.length ? c.zones[0] : null };
      for (const cand of [[s, ...plan], [...plan, s], [...plan.slice(0, -1), s]]) if (!checkPlan(st, pi, cand)) return cand;
    }
    return plan;
  } });
  const names = opt('plans') ? opt('plans').split(',') : [...allPlans().map(planName), ...EXTRA_PLANS, ...GUARD_PLANS, ...METER_PLANS];
  writeFileSync(file, '');
  let c = 0;
  for (const nm of names) for (const tw of [0, 1]) for (const b of FB) for (let i = 0; i < n; i++) {
    const o = FB[i % FB.length], seat = i % 2, seed = hashSeed('nw4fixed', nm, b.id, i), P0 = parsePlanV15(nm), P = tw ? fwr(P0) : P0;
    const ctl = [P, makeLookahead(hashSeed(seed, 'L'))], [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id], [ca, cb] = seat ? [ctl[1], ctl[0]] : ctl;
    const { st } = runMatch(C, fa, fb, ca, cb, seed, {});
    appendFileSync(file, JSON.stringify({ plan: nm + (tw ? '/SIG' : ''), b: b.id, o: o.id, i, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0, sig: Object.entries(nwCount(st)).filter(([k]) => k.startsWith('sig_')).reduce((s, [, v]) => s + v, 0) }) + '\n');
    if (++c % 1000 === 0) console.log(c + ' bouts ' + secs());
  }
  console.log('DONE fixed ' + variant() + ' sigs ' + sigs + ' ' + names.length + ' plans = ' + c + ' bouts ' + secs() + ' -> ' + file);
}
