/* FIGHT4PIC (S588) - THE TRADE IN ONE PICTURE. Owner S551: "the player can understand the actions by seeing every card
   being executed by the fighters". A trade (he takes the punch with no defence and throws his own) played as two runs in a
   row, each with the other man standing in his guard. Here the two punches are ONE scene built from the one-man layers
   (img/layers/, LAYERS1 S572): each man is drawn from HIS OWN attack run, the two runs lined up on their contact (offs 0),
   so both gloves travel at once; after the contact a man who was HIT shows the frames after the contact of the other
   man's landed run (his reaction); a man who was missed keeps his own frames to the end.
   Placement (layers_ui.js's rule, copied, not imported): each man stands on the spot the page's idle picture gives that
   range (blue_guard_bob[_r<d>], the picture fight4 shows between exchanges) plus his own movement root[k] - root[0]; the
   gap to the last picture shown is carried over and eased out (x0.45 a frame), as layers_ui blends a run boundary. */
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
  const carry = {}, prev = {}; for (const x of M) { const w0 = sp[x.side]; carry[x.side] = last && last[x.side] != null && Math.abs(last[x.side] - w0) < 0.3 ? last[x.side] - w0 : 0; }
  const steps = times.map((t) => { const st = { t, pos: {} };
    for (const x of M) { const a = x.att, ca = a.contact; let file, want, root;
      if (x.re && t > 0) { const r = x.re, j = near(r.offs, t, r.contact); file = r.files[j]; root = r.root[j]; want = sp[x.side] + (r.root[j] - r.root[0]);
        if (!x.hitAt) { x.hitAt = 1; carry[x.side] = prev[x.side] - want; } }   /* hit: his reaction where the other man's landed run has him (it ends where today's run ends); the gap from where his own punch had taken him is eased out like a run boundary */
      else { let i = 0; for (let k = 0; k < a.offs.length; k++) if (a.offs[k] <= t + 1e-6) i = k; file = a.files[i]; root = a.root[i]; want = sp[x.side] + mv(x, i); }
      want += carry[x.side]; carry[x.side] *= 0.45; prev[x.side] = want; st[x.side] = { file, dx: want - root }; st.pos[x.side] = want; }
    return st; });
  /* the way back to the guard: the last picture holds, then 3 frames of the range's guard (blue_guard_bob) carry the gap to
     the guard spot and ease it out (x0.45 a frame) - the idle picture that follows then lands within a pixel or two */
  if (steps.length) { steps[steps.length - 1].hold = 260; const s = d >= 3 ? '' : `_r${d}`, g = { blue: L.runs[`blue_guard_bob${s}_blue`], red: L.runs[`blue_guard_bob${s}_red`] }, end = steps[steps.length - 1].pos, c = { blue: end.blue - sp.blue, red: end.red - sp.red };
    for (let k = 0; k < 3; k++) { const st = { t: null, tail: 1, pos: {} };
      for (const side of ['blue', 'red']) { const r = g[side], i = Math.min(k, r.files.length - 1); c[side] *= 0.45; const want = sp[side] + (r.root[i] - r.root[0]) + c[side]; st[side] = { file: r.files[i], dx: want - r.root[i] }; st.pos[side] = want; }
      steps.push(st); } }
  return { steps, files: [...new Set(steps.flatMap((s) => [s.blue.file, s.red.file]))], carryIn: Object.fromEntries(M.map((x) => [x.side, last && last[x.side] != null ? last[x.side] - sp[x.side] : null])) };
}
const PRE = {};
export const warmLayers = (files) => Promise.race([Promise.all(files.map((f) => PRE[f] || (PRE[f] = new Promise((ok) => { const e = new Image(); e.onload = e.onerror = ok; e.src = 'img/layers/' + f; })))), new Promise((r) => setTimeout(r, 1500))]);
