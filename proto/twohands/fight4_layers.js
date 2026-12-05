/* FIGHT4PIC (S588) - THE TRADE IN ONE PICTURE. Owner S551: "the player can understand the actions by seeing every card
   being executed by the fighters". A trade (he takes the punch with no defence and throws his own) played as two runs in a
   row, each with the other man standing in his guard. Here the two punches are ONE scene built from the one-man layers
   (img/layers/, LAYERS1 S572): each man is drawn from HIS OWN attack run, the two runs lined up on their contact (offs 0),
   so both gloves travel at once; after the contact a man who was HIT shows the frames after the contact of the other
   man's landed run (his reaction); a man who was missed keeps his own frames to the end.
   Placement (layers_ui.js's rule, copied, not imported): each man stands on the spot the page's idle picture gives that
   range (blue_guard_bob[_r<d>], the picture fight4 shows between exchanges) plus his own movement root[k] - root[0]; the
   gap to the last picture shown is carried over and eased out (x0.45 a frame), as layers_ui blends a run boundary. */
import './f4_shadows.js';   /* GROUND1 (S601): the boots' contact shadows on the ring (the page imports this file, so the layer rides with it) */
let L = null;
export const layersReady = fetch('img/layers/frames.json').then((r) => r.json()).then((j) => { L = j; return j; }).catch(() => null);
const real = (RUNS, run) => (run && RUNS[run] && RUNS[run].same_as ? RUNS[run].same_as : run);   /* the overhand plays the rear hook's frames: its layers are the rear hook's */
export const layerRow = (RUNS, run, side) => (L && run ? L.runs[`${real(RUNS, run)}_${side}`] || null : null);
/* S591, the trade's draw order: who was in front in the take, a letter a layer frame (tools/layers_front.py -> img/layers/front.json).
   frontOf(layer file) = 'blue' | 'red' | null (the take has no overlap there, or the run was never read). */
let FRONT = {}; export const frontReady = fetch('img/layers/front.json').then((r) => r.json()).then((j) => { FRONT = j; }).catch(() => {});
export const frontOf = (file) => { const m = /^(.*)_(?:blue|red)_(\d+)\.webp$/.exec(file || ''), c = m && FRONT[m[1]] ? FRONT[m[1]][+m[2]] : ''; return c === 'b' ? 'blue' : c === 'r' ? 'red' : null; };
let FILE = null;   /* two-man picture file -> [run, frame], to read where each man stood in the last picture shown */
export function posIn(RUNS, f, m) { if (!L) return null; if (!FILE) { FILE = {}; for (const [run, row] of Object.entries(RUNS)) if (!row.same_as) (row.files || []).forEach((x, k) => { FILE[x] = [run, k]; }); }
  const at = FILE[f]; if (!at) return null; const out = {};
  for (const s of ['blue', 'red']) { const r = L.runs[`${at[0]}_${s}`]; if (!r || r.root[at[1]] == null) return null; out[s] = r.root[Math.min(at[1], r.root.length - 1)] + (m || 0); }
  return out; }
function spots(d) { const s = d >= 3 ? '' : `_r${d}`, b = L.runs[`blue_guard_bob${s}_blue`], r = L.runs[`blue_guard_bob${s}_red`]; return b && r ? { blue: b.root[0], red: r.root[0] } : null; }
/* shared by tradePlan and answerPlan: the gap to the last picture shown (eased out x0.45 a frame), one man placed in a step,
   and the end - the way back to the guard: the last picture holds, then 3 frames of the range's guard (blue_guard_bob) carry
   the gap to the guard spot and ease it out (x0.45 a frame) - the idle picture that follows then lands within a pixel or two */
const carryOf = (last, sp, sides) => Object.fromEntries(sides.map((s) => [s, last && last[s] != null && Math.abs(last[s] - sp[s]) < 0.3 ? last[s] - sp[s] : 0]));
function put(st, side, file, root, want, carry) { want += carry[side]; carry[side] *= 0.45; st[side] = { file, dx: want - root }; st.pos[side] = want; return want; }
function done(steps, d, sp, last, sides) {
  if (steps.length) { steps[steps.length - 1].hold = 260; const s = d >= 3 ? '' : `_r${d}`, g = { blue: L.runs[`blue_guard_bob${s}_blue`], red: L.runs[`blue_guard_bob${s}_red`] }, end = steps[steps.length - 1].pos, c = { blue: end.blue - sp.blue, red: end.red - sp.red };
    for (let k = 0; k < 3; k++) { const st = { t: null, tail: 1, pos: {} };
      for (const side of ['blue', 'red']) { const r = g[side], i = Math.min(k, r.files.length - 1); c[side] *= 0.45; const want = sp[side] + (r.root[i] - r.root[0]) + c[side]; st[side] = { file: r.files[i], dx: want - r.root[i] }; st.pos[side] = want; }
      steps.push(st); } }
  return { steps, files: [...new Set(steps.flatMap((s) => [s.blue.file, s.red.file]))], carryIn: Object.fromEntries(sides.map((x) => [x, last && last[x] != null ? last[x] - sp[x] : null])) };
}
const near = (offs, t, from) => { let j = from || 0; for (let i = j; i < offs.length; i++) if (Math.abs(offs[i] - t) < Math.abs(offs[j] - t)) j = i; return j; };
/* men: [{ side, run, react }] - run = his own attack run (two-man name), react = the other man's landed run when he was hit.
   Returns the steps to draw ({ blue: {file, dx}, red: {file, dx}, pos }) or { miss: [what has no layers] }. */
export function tradePlan(RUNS, men, d, last) {
  if (!L) return { miss: ['layers not loaded'] };
  const sp = spots(d), miss = []; if (!sp) miss.push(`blue_guard_bob${d >= 3 ? '' : '_r' + d}`);
  /* no stand-ins: the runs with no layers (the jab and body jab landed at Close, the blue body hook landed) have none at any
     range that fits - a Mid jab drawn at Close puts the glove through his head - so those trades play today's two runs */
  const M = men.map((x) => { const att = layerRow(RUNS, x.run, x.side), re = x.react ? layerRow(RUNS, x.react, x.side) : null;
    if (!att) miss.push(`${x.run || '(no run)'}_${x.side}`); if (x.react && !re) miss.push(`${x.react}_${x.side}`);
    if (att && !(att.contact >= 0)) miss.push(`${x.run}_${x.side} has no contact frame`); return { ...x, att, re }; });
  if (miss.length) return { miss };
  const times = [...new Set(M.flatMap((x) => x.att.offs.map((t) => Math.round(t * 1000))))].sort((a, b) => a - b).map((t) => t / 1000);
  /* his own movement, toward the other man only: in a missed run the render moved the attacker off (a cross missed at Close
     backs red 0.43 m away), which a trade does not have. Both men step in at once in a trade, so each covers part of the
     way: the two steps are scaled so together they close the gap of the longer one (two jabs at Long would otherwise
     stand inside each other). */
  const tow = (x, i) => { const dd = x.att.root[i] - x.att.root[0]; return Math.max(0, x.side === 'blue' ? -dd : dd); };
  for (const x of M) x.reach = Math.max(0, ...x.att.root.slice(0, x.att.contact + 1).map((_, i) => tow(x, i)));
  const sum = M.reduce((s, x) => s + x.reach, 0), big = Math.max(...M.map((x) => x.reach)), sc = sum > 0.02 ? big / sum : 1;
  const mv = (x, i) => tow(x, i) * sc * (x.side === 'blue' ? -1 : 1);
  const carry = carryOf(last, sp, M.map((x) => x.side)), prev = {};
  const steps = times.map((t) => { const st = { t, pos: {} };
    for (const x of M) { const a = x.att, ca = a.contact; let file, want, root;
      if (x.re && t > 0) { const r = x.re, j = near(r.offs, t, r.contact); file = r.files[j]; root = r.root[j]; want = sp[x.side] + (r.root[j] - r.root[0]);
        if (!x.hitAt) { x.hitAt = 1; carry[x.side] = prev[x.side] - want; } }   /* hit: his reaction where the other man's landed run has him (it ends where today's run ends); the gap from where his own punch had taken him is eased out like a run boundary */
      else { let i = 0; for (let k = 0; k < a.offs.length; k++) if (a.offs[k] <= t + 1e-6) i = k; file = a.files[i]; root = a.root[i]; want = sp[x.side] + mv(x, i); }
      prev[x.side] = put(st, x.side, file, root, want, carry); }
    return st; });
  return done(steps, d, sp, last, M.map((x) => x.side));
}
/* ANSWERPICS1 (S592): a punch SLIPPED or BLOCKED at Long / Mid as one scene from the bought pack (ANIMOANS1): the attacker
   from his own LANDED one-man run (his glove goes where the head was), the defender from his one-man answer run
   <side>_ans_<slip|blockhigh|blocklow>[_r<d>]; the two runs lined up on their contact frames (tools/animo_ans_sheets.py's
   rule). Placement as tradePlan: the range's guard spot, the attacker's own movement TOWARD the other man only, the
   defender's own movement; the carry-in and the way back to the guard shared. att = { side, run }, def = { side, ans }.
   The step at the contact carries contact: 1. Returns tradePlan's shape, or { miss: [...] }.
   A BLOCK STOPS THE PUNCH SHORT: the block takes bring the defender's arms (and head) toward the punch, so a landed run's
   glove would end past the raised glove / forearm on the face or ribs. STOP = how far the attacker stops short at the
   contact, metres [Long, Mid], measured on the part masks at the contact frame, both men attacking (the glove's front 26 px
   on the blocking arm, at most 2 px on any other part of him): ramped in from his first frame, held to his last, eased out
   by the scene's end. A punch with no entry (the hooks, the uppercut) plays today's run. */
const STOP = { blockhigh: { jab: [0.13, 0.19, 0.24], cross: [0.14, 0.30, 0.34] }, blocklow: { body_jab: [0.20, 0.20, 0.30], body_cross: [0.20, 0.24, 0.36] } };   /* [Long, Mid, Close]; Close measured by ANIMOCLOSE1 (S594) */
export function answerPlan(RUNS, att, def, d, last) {
  if (!L) return { miss: ['layers not loaded'] };
  const s = d >= 3 ? '' : `_r${d}`, sp = spots(d), miss = [], dn = `${def.side}_ans_${def.ans}${s}`, a = layerRow(RUNS, att.run, att.side), r = L.runs[`${dn}_${def.side}`];
  const fam = (att.run || '').replace(/^(blue|red)_/, '').replace(/_landed(_r\d)?$/, ''), B = def.ans === 'slip' || def.ans === 'roll' ? 0 :   /* S594: the roll goes under the hook (ANIMOANS1: 0 px at every range), no stop */ STOP[def.ans] && STOP[def.ans][fam] ? STOP[def.ans][fam][d >= 3 ? 0 : d === 2 ? 1 : 2] : null;
  if (B == null) miss.push(`no stop measured for ${fam} v ${def.ans}`); if (!sp) miss.push(`blue_guard_bob${s}`); if (!a || !(a.contact >= 0)) miss.push(`${att.run || '(no run)'}_${att.side}${a ? ' has no contact frame' : ''}`); if (!r || !(r.contact >= 0)) miss.push(`${dn}_${def.side}`);
  if (miss.length) return { miss };
  const sh = a.offs[a.contact] - r.offs[r.contact], at = (offs, t) => { let i = 0; for (let k = 0; k < offs.length; k++) if (offs[k] <= t + 1e-6) i = k; return i; };
  const times = [...a.offs, ...r.offs.map((t) => t + sh)].sort((x, y) => x - y).filter((t, k, A) => !k || t - A[k - 1] > 0.03);   /* the two clocks merged; steps closer than 0.03 s are one */
  const tc = a.offs[a.contact], sg = att.side === 'blue' ? -1 : 1, carry = carryOf(last, sp, ['blue', 'red']), t0 = a.offs[0], tA = a.offs[a.offs.length - 1], tE = times[times.length - 1];
  const back = (t) => B * (t <= tc ? Math.max(0, (t - t0) / (tc - t0 || 1)) : t <= tA ? 1 : Math.max(0, 1 - (t - tA) / (tE - tA || 1)));
  const steps = times.map((t) => { const st = { t, pos: {} }, i = at(a.offs, t), j = at(r.offs, t - sh);
    if (Math.abs(t - tc) < 0.016) st.contact = 1;
    put(st, att.side, a.files[i], a.root[i], sp[att.side] + sg * (Math.max(0, sg * (a.root[i] - a.root[0])) - back(t)), carry);
    put(st, def.side, r.files[j], r.root[j], sp[def.side] + (r.root[j] - r.root[0]), carry); return st; });
  if (!steps.some((x) => x.contact)) steps[near(steps.map((x) => x.t), tc)].contact = 1;
  return { ...done(steps, d, sp, last, ['blue', 'red']), run: dn };
}
const PRE = {};
export const warmLayers = (files) => Promise.race([Promise.all(files.map((f) => PRE[f] || (PRE[f] = new Promise((ok) => { const e = new Image(); e.onload = e.onerror = ok; e.src = 'img/layers/' + f; })))), new Promise((r) => setTimeout(r, 1500))]);
