// NWGREY2 runner (run from proto/mmaduel/engine, idle priority). The mapping variant: env NW_MAP (build2.mjs).
//   node nwgrey2/run2.mjs trial --placed P [--n 50] [--thr none|all] [--thrv 2] [--car live] [--arm CTL]
//       the one-rep trial: 8 extremes (per art the pure build and the tank) v the field of 16, then the field against itself (by art)
//   node nwgrey2/run2.mjs field --builds f.json --fieldf f.json [--n 4] [--part k/K] --out name   (the search rows, slim)
//   node nwgrey2/run2.mjs ident [--n 20]   today's four as builds v as written: byte-identical bout logs, LIVE 1.9 and TEST 2.1
import { appendFileSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority: the PC is his */ }
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadK20 } from '../kd20/load_k20.mjs';
import { loadNW2, ALL_THR2 } from './load2.mjs';
import { ARTS, BARS, bars, buildId, variant, barsLine } from './build2.mjs';
import { fieldOf, extremesOf } from './grid2.mjs';
export const TEST21 = 'BRM+SND+FLS+BRE';
const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const arm = opt('arm', 'CTL'), thrOpt = opt('thr', 'none'), thr = thrOpt === 'none' ? null : thrOpt === 'all' ? ALL_THR2 : thrOpt.split(',');
const thrV = +opt('thrv', 0) || 0, car = opt('car', null), n = +opt('n', 50), thrBar = opt('thrbar', '0') === '1';
const OUT = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/NWGREY2/rows';
const nwCount = (st) => { const o = {}; for (const e of st.log) if (e.t === 'NW') o[e.k] = (o[e.k] || 0) + 1; return o; };
// per owner: fires of a rule by the fighter who owns it, and how many fighter-bouts owned it
const ownFires = {}, ownBouts = {};
function ownTally(C, st) {
  const R = C.rules; if (!R.nwThr) return;
  for (const f of st.f) { const t = R.nwThr[f.id] || {}; for (const k of Object.keys(t)) ownBouts[k] = (ownBouts[k] || 0) + 1; }
  for (const e of st.log) if (e.t === 'NW' && e.k !== 'CARL') ownFires[e.k] = (ownFires[e.k] || 0) + 1;
  for (const [k, v] of Object.entries(passiveUses(C, st))) ownFires[k] = (ownFires[k] || 0) + v;
}
// the passive rules, counted from the bout log: a real strike (ODDS) or a played card (SLOT) of the owner that the rule touches
// (GRP10 / W10 / G7: every SUB / TAKEDOWN / GROUND card he played - an upper bound, the condition is not in the log)
export function passiveUses(C, st) {
  const R = C.rules, o = {}, own = (p, k) => { const t = R.nwThr[st.f[p].id]; return t && t[k]; }, add = (k) => { o[k] = (o[k] || 0) + 1; };
  for (const e of st.log) {
    const c = e.card && C.cards[e.card]; if (!c) continue;
    if (e.t === 'SLOT') {
      if ((c.kind === 'ESCAPE' || c.kind === 'STANDUP') && own(e.p, 'GRP4')) add('GRP4');
      if ((c.kind === 'TAKEDOWN' || c.kind === 'CLINCH') && own(e.p, 'W4')) add('W4');
      if (c.kind === 'SUB' && own(e.p, 'GRP10')) add('GRP10');
      if (c.kind === 'TAKEDOWN' && own(e.p, 'W10')) add('W10');
      if (c.kind === 'GROUND' && own(e.p, 'G7')) add('G7');
    }
  }
  return o;
}
const ownLine = () => Object.keys(ownBouts).sort().map((k) => k + ' ' + ((ownFires[k] || 0) / ownBouts[k]).toFixed(2) + '(' + ownBouts[k] + ')').join(' ');
function fbout(C, b, o, i, tag) {
  const seat = i % 2, seed = hashSeed('nw2' + tag, b.id, o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
  const { st } = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
  return { st, w: st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0 };
}
if (mode === 'field' && opt('owners') && thrOpt === 'none') { /* the swing baseline: owners of one code, thresholds off */ }
const t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(0) + 's';
const tagOf = () => variant() + ' arm ' + arm + ' thr ' + thrOpt + (thrV ? ' v' + thrV : '') + (car ? ' car ' + car : '');
if (mode === 'trial') {
  const placed = +opt('placed', 8), field = fieldOf(placed, +opt('per', 3)), ex = extremesOf(placed);
  const C = loadNW2(arm, { builds: [...field, ...ex], thr, thrV, car, thrBar });
  let maxAct = 0; const bad = [], fires = {}; let nb = 0;
  const tally = (st) => { ownTally(C, st); maxAct = Math.max(maxAct, st.actNo); nb++; for (const [c, x] of Object.entries(nwCount(st))) fires[c] = (fires[c] || 0) + x; };
  console.log('TRIAL ' + tagOf() + ' placed ' + placed + ' field ' + field.map((b) => b.id.replace('nw2_', '')).join(' '));
  for (const b of ex) {
    let w = 0;
    for (let i = 0; i < n; i++) { const r = fbout(C, b, field[(i * 7) % field.length], i, 'x'); w += r.w; tally(r.st); }
    console.log('  ' + b.kind + ' ' + b.id.replace('nw2_', '') + ' [' + barsLine(bars(b)) + '] ' + (100 * w / n).toFixed(0) + '%' + (w / n > 0.8 ? ' BAD >80%' : ''));
    if (w / n > 0.8) bad.push(b.id);
  }
  const art = {}, per = {}, k = +opt('self', 4);
  for (let x = 0; x < field.length; x++) for (let y = x + 1; y < field.length; y++) for (let i = 0; i < k; i++) {
    const r = fbout(C, field[x], field[y], i, 's'); tally(r.st);
    for (const [f, w] of [[field[x], r.w], [field[y], 1 - r.w]]) { (art[f.art] = art[f.art] || []).push(w); (per[f.id] = per[f.id] || []).push(w); }
  }
  const m = (l) => (100 * l.reduce((p, q) => p + q, 0) / l.length);
  const arts = Object.keys(ARTS).map((a) => [a, m(art[a])]), spread = Math.max(...arts.map((x) => x[1])) - Math.min(...arts.map((x) => x[1]));
  console.log('  SELF by art ' + arts.map(([a, v]) => a + ' ' + v.toFixed(1)).join(' / ') + ' (spread ' + spread.toFixed(1) + (arts.every(([, v]) => v >= 45 && v <= 55) ? ', all 45-55' : ', OUT of 45-55') + ')');
  console.log('  SELF best ' + Object.entries(per).map(([id, l]) => [id, m(l)]).sort((p, q) => q[1] - p[1]).slice(0, 3).map(([id, v]) => id.replace('nw2_', '') + ' ' + v.toFixed(0)).join(', '));
  console.log('  FIRES per owner-bout ' + ownLine() + ' (SPD10 / IQ7 / IQ10 not counted: a round opener, a hand size and a rattled state, not moves)');
  console.log('  FIRES a bout ' + Object.entries(fires).sort().map(([c, x]) => c + ' ' + (x / nb).toFixed(2)).join(' ') + ' | most activations ' + maxAct + (bad.length ? ' | STOP ' + bad.join(',') : '') + ' | ' + nb + ' bouts ' + secs());
} else if (mode === 'field') {
  mkdirSync(OUT, { recursive: true });
  const J = (f) => JSON.parse(readFileSync(f, 'utf8')).map((b) => ({ ...b, id: b.id || buildId(b) }));
  let B = J(opt('builds')); const F = J(opt('fieldf'));
  const [pk, pK] = (opt('part', '1/1')).split('/').map(Number); B = B.filter((b, i) => i % pK === pk - 1);
  if (opt('owners')) { const { bars: bb, owned: ow } = await import('./build2.mjs'); const { trained: tr } = await import('./load2.mjs'); const code = opt('owners'); B = B.filter((b) => ow(thrBar ? bb(b) : tr(bb(b), b.art), [code])[code]).slice(0, +opt('maxown', 24)); }
  const C = loadNW2(arm, { builds: [...B, ...F], thr, thrV, car, thrBar }), file = join(OUT, opt('out', 'field') + '.jsonl'), seedTag = opt('seedtag', 'f');
  writeFileSync(file, '');
  let c = 0;
  for (const b of B) for (const o of F) for (let i = 0; i < n; i++) {
    const r = fbout(C, b, o, i, seedTag);
    appendFileSync(file, JSON.stringify({ b: b.id, o: o.id, i, w: r.w, m: r.st.over.method, act: r.st.actNo, nw: nwCount(r.st) }) + '\n');
    if (++c % 2000 === 0) console.log(c + ' bouts ' + secs());
  }
  console.log('DONE field ' + tagOf() + ' ' + B.length + ' builds x ' + F.length + ' x ' + n + ' = ' + c + ' bouts ' + secs() + ' -> ' + file);
} else if (mode === 'ident') {
  const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
  for (const a of ['CTL', TEST21]) {
    const C0 = loadK20(a), C1 = loadNW2(a, { today: true }); let same = 0, tot = 0;
    for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
      const s = hashSeed('nw2ident', fa, fb, i), L = (C) => JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log);
      tot++; if (L(C0) === L(C1)) same++;
    }
    console.log('IDENT ' + variant() + ' ' + a + ': ' + same + '/' + tot + ' bout logs byte-identical (today as written v today as builds)');
  }
}
