// NWGREY3 runner (run from proto/mmaduel/engine, idle priority; the mapping: env NW_MAP, build2.mjs).
//   node nwgrey3/run3.mjs grow [--per 12] [--n 4] [--arts A,B] --out name
//       step 1, the +11 swing: per art 'per' builds drawn at the start (9 placed) and 'per' at the run end (20 placed), each v the
//       run-end field (today's four at 20 + 3 drawn an art) for n bouts a pairing; thresholds off, live Cardio. Rows: lvl, b, art, o, i, w.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadNW2 } from '../nwgrey2/load2.mjs';
import { loadNW3 } from './load3.mjs';
import { TREES, NODES } from './tree3.mjs';
import { ARTS, gridOf, buildId, variant } from '../nwgrey2/build2.mjs';
import { fieldOf } from '../nwgrey2/grid2.mjs';
import { idOf } from './load3.mjs';
import { readFileSync } from 'node:fs';
import { checkPlan } from '../v12/turn.mjs';
import { cardOf, canPlay } from '../v12/odds.mjs';
import { allPlans, planName } from '../v12/plans.mjs';
import { EXTRA_PLANS } from '../v14/plans14.mjs';
import { parsePlanV15, GUARD_PLANS, METER_PLANS } from '../v15/plans15.mjs';
const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY3/rows';
const t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';
export function drawn(art, placed, per, tag) {
  const G = gridOf(art, placed), out = [], seen = new Set();
  for (let k = 0; out.length < per && k < 100000; k++) { const g = G[hashSeed(tag, variant(), art, placed, k) % G.length], id = buildId(g); if (!seen.has(id)) { seen.add(id); out.push({ ...g, id }); } }
  return out;
}
function bout(C, b, o, i, tag) {
  const seat = i % 2, seed = hashSeed('nw3' + tag, b.id, o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  return { st, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0 };
}
//   node nwgrey3/run3.mjs node --art BOXING --codes BO1,BO2 [--own 16] [--n 2] [--placed 20] --out name
//       step 2, a node's solo swing: 'own' builds of the art drawn at the run end, each with ONLY that node (a signature: equipped
//       alone) and with none, v the run-end field (no build rules), the same seeds; caps on. Rows: code ('none' = baseline), b, o, i, w, nw.
// the passive nodes (a cost or a chance, priced by the bots through the same odds) are counted from the bout log: a card of the kind
// the node touches, played by its owner (an upper bound: the condition, e.g. 'until a punch lands', is not in the log)
const PASSIVE = { BO1: (c) => c.family === 'PUNCH' && c.timing === 'FAST', BOX: (c) => c.kind === 'STRIKE' && c.timing === 'FAST', BO2: (c) => c.kind === 'MOVE',
  BP3: (c) => c.kind === 'CAGE' || (c.kind === 'MOVE' && c.dir === 'CLOSER'), WC1: (c) => c.kind === 'TAKEDOWN' || c.kind === 'CLINCH', WC2: (c) => c.kind === 'TAKEDOWN',
  WC4: (c) => c.kind === 'TAKEDOWN', WC6: (c) => c.kind === 'TAKEDOWN', WCX: (c) => c.kind === 'TAKEDOWN', WC8: (c) => c.kind === 'GROUND', WG2: (c) => c.kind === 'GROUND', WG3: (c) => c.kind === 'ESCAPE' || c.kind === 'STANDUP' };
let CUR = null;
const nwCount = (st) => {
  const o = {}, T = CUR && CUR.rules.nwThr;
  for (const e of st.log) {
    if (e.t === 'NW') o[e.k] = (o[e.k] || 0) + 1;
    else if (e.t === 'SLOT' && e.card) {
      if (e.card.startsWith('sig_')) o[e.card] = (o[e.card] || 0) + 1;
      const c = CUR && CUR.cards[e.card], mine = T && T[st.f[e.p].id], his = T && T[st.f[1 - e.p].id];
      if (c && mine) for (const k of Object.keys(mine)) if (PASSIVE[k] && PASSIVE[k](c)) o[k] = (o[k] || 0) + 1;
      if (c && his && his.WG7 && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) o.WG7 = (o.WG7 || 0) + 1;
    }
  }
  return o;
};
if (mode === 'node') {
  mkdirSync(OUT, { recursive: true });
  const art = opt('art', 'BOXING'), n = +opt('n', 2), placed = +opt('placed', 20), F = fieldOf(placed);
  const own = drawn(art, placed, +opt('own', 16), 'nw3own'), codes = ['none', ...opt('codes', '').split(',').filter(Boolean)];
  const file = join(OUT, opt('out', 'node') + '.jsonl'); writeFileSync(file, '');
  for (const code of codes) {
    const B = own.map((b) => ({ ...b, tree: code === 'none' ? [] : [code] }));
    const C = (CUR = loadNW3('CTL', { builds: [...B, ...F], car: 'live', trees: 1, sigs: 1, cap: 1 }));
    let c = 0;
    for (const b of own) for (const o of F) for (let i = 0; i < n; i++) { const r = bout(C, b, o, i, 'n'); appendFileSync(file, JSON.stringify({ code, b: b.id, o: o.id, i, w: r.w, nw: nwCount(r.st) }) + '\n'); c++; }
    console.log('node ' + art + ' ' + code + ' ' + c + ' bouts ' + secs());
  }
} else if (mode === 'field') {
  // the search rows (as nwgrey2 run2 field): --builds f.json --fieldf f.json [--n 4] [--part k/K] [--rr 1: self-pairs out] --out name
  mkdirSync(OUT, { recursive: true });
  const J = (f) => JSON.parse(readFileSync(f, 'utf8')).map((b) => ({ ...b, id: idOf(b) }));
  let B = J(opt('builds')); const F = J(opt('fieldf')), n = +opt('n', 4);
  const [pk, pK] = opt('part', '1/1').split('/').map(Number); B = B.filter((b, i) => i % pK === pk - 1);
  const C = (CUR = loadNW3('CTL', { builds: [...B, ...F], car: 'live', trees: 1, sigs: 1, cap: 1, ladder: 1 })), file = join(OUT, opt('out', 'field') + '.jsonl');
  writeFileSync(file, '');
  let c = 0;
  for (const b of B) for (const o of F) { if (b.id === o.id) continue; for (let i = 0; i < n; i++) { const r = bout(C, b, o, i, opt('seedtag', 'f')); appendFileSync(file, JSON.stringify({ b: b.id, o: o.id, i, w: r.w, m: r.st.over.method, act: r.st.actNo, nw: nwCount(r.st) }) + '\n'); if (++c % 2000 === 0) console.log(c + ' bouts ' + secs()); } }
  console.log('DONE field ' + variant() + ' ' + B.length + ' builds x ' + F.length + ' x ' + n + ' = ' + c + ' bouts ' + secs() + ' -> ' + file);
} else if (mode === 'fixed') {
  // the fixed-plan grid (KD20 / DEADTURN2 style: every fixed plan v LOOKAHEAD, each fighter, seat swapped), with each plan's
  // "fire when ready" twin (/SIG: a ready signature goes into the plan first, else last, else in place of its last card).
  // --fighters f.json (the four as builds) [--sigs 0|1] [--plans a,b] [--n 8] --out name
  mkdirSync(OUT, { recursive: true });
  const FB = JSON.parse(readFileSync(opt('fighters'), 'utf8')).map((b) => ({ ...b, id: idOf(b) })), sigs = opt('sigs', '1') === '1', n = +opt('n', 8);
  const C = (CUR = loadNW3('CTL', { builds: FB, car: 'live', trees: 1, sigs, cap: 1, ladder: 1 })), file = join(OUT, opt('out', 'fixed') + '.jsonl');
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
  for (const nm of names) for (const tw of sigs ? [0, 1] : [0]) for (const b of FB) for (let i = 0; i < n; i++) {
    const o = FB[i % FB.length], seat = i % 2, seed = hashSeed('nw3fixed', nm, b.id, i), P0 = parsePlanV15(nm.replace(/\/SIG$/, '')), P = tw ? fwr(P0) : P0;
    const ctl = [P, makeLookahead(hashSeed(seed, 'L'))], [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id], [ca, cb] = seat ? [ctl[1], ctl[0]] : ctl;
    const { st } = runMatch(C, fa, fb, ca, cb, seed, {});
    appendFileSync(file, JSON.stringify({ plan: nm + (tw ? '/SIG' : ''), b: b.id, o: o.id, i, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0, sig: Object.entries(nwCount(st)).filter(([k]) => k.startsWith('sig_')).reduce((s, [, v]) => s + v, 0) }) + '\n');
    if (++c % 1000 === 0) console.log(c + ' bouts ' + secs());
  }
  console.log('DONE fixed ' + variant() + ' sigs ' + sigs + ' ' + names.length + ' plans = ' + c + ' bouts ' + secs() + ' -> ' + file);
} else if (mode === 'grow2') {
  // step 1, PAIRED: per art 'per' fresh builds (9 placed) and each one grown by 11 points (one point at a time to a bar drawn among the
  // bars below their cap), both v the run-end field with the same opponent and seed (pair k, o, i). Rows: art, k, lvl, b, o, i, w.
  mkdirSync(OUT, { recursive: true });
  const per = +opt('per', 16), n = +opt('n', 4), arts = opt('arts', Object.keys(ARTS).join(',')).split(','), F = fieldOf(20);
  const { BARS, bars: barsOf, capOf } = await import('../nwgrey2/build2.mjs');
  const P = [];
  for (const art of arts) drawn(art, 9, per, 'nw3grow2').forEach((s, k) => {
    const b = barsOf(s);
    for (let j = 0; j < 11; j++) { const open = BARS.filter((x) => b[x] < capOf(art, x)); b[open[hashSeed('nw3add', art, k, j) % open.length]]++; }
    const e = { art, bars: b }; P.push({ art, k, s, e: { ...e, id: buildId(e) } });
  });
  const B = P.flatMap((p) => [p.s, p.e]), C = loadNW2('CTL', { builds: [...B, ...F], car: 'live' }), file = join(OUT, opt('out', 'grow2') + '.jsonl');
  writeFileSync(file, '');
  let c = 0;
  for (const p of P) for (const [lvl, b] of [[9, p.s], [20, p.e]]) for (const o of F) for (let i = 0; i < n; i++) {
    const seat = i % 2, seed = hashSeed('nw3pair', p.art, p.k, o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
    const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
    appendFileSync(file, JSON.stringify({ art: p.art, k: p.k, lvl, b: b.id, o: o.id, i, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0 }) + '\n'); c++;
  }
  console.log('DONE grow2 ' + variant() + ' ' + arts.join(',') + ' ' + P.length + ' pairs x ' + F.length + ' x ' + n + ' x 2 = ' + c + ' bouts ' + secs() + ' -> ' + file);
} else if (mode === 'grow') {
  mkdirSync(OUT, { recursive: true });
  const per = +opt('per', 12), n = +opt('n', 4), arts = opt('arts', Object.keys(ARTS).join(',')).split(','), F = fieldOf(20);
  const B = arts.flatMap((a) => [9, 20].flatMap((p) => drawn(a, p, per, 'nw3grow').map((b) => ({ ...b, lvl: p }))));
  const C = loadNW2('CTL', { builds: [...B, ...F], car: 'live' }), file = join(OUT, opt('out', 'grow') + '.jsonl');
  writeFileSync(file, '');
  let c = 0;
  for (const b of B) for (const o of F) for (let i = 0; i < n; i++) { const r = bout(C, b, o, i, 'g'); appendFileSync(file, JSON.stringify({ lvl: b.lvl, b: b.id, art: b.art, o: o.id, i, w: r.w }) + '\n'); c++; }
  console.log('DONE grow ' + variant() + ' ' + arts.join(',') + ' ' + B.length + ' builds x ' + F.length + ' x ' + n + ' = ' + c + ' bouts ' + secs() + ' -> ' + file);
}
