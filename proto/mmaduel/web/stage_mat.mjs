// S607 owner comment C587 on the ground still: "we already have the camera transition effect, why you do not use it for top-down
// or isometric view". On the ground the stage's camera tilts up (the grid page's 3D transition) onto the mat seen from above at an
// angle, and the two men are drawn from above in the engine's position (who is on top, which position). Stage (stage.mjs) owns
// the switch; this file only draws. Nothing is written on or near the men.
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

// A body seen from above in its own frame: x along the spine (head = +x), y across (left -, right +).
// Joints: h head, sl/sr shoulders, hl/hr hips, el/er elbows, wl/wr hands, kl/kr knees, fl/fr feet.
const FLAT = { h: [158, 0], sl: [104, -44], sr: [104, 44], hl: [-26, -27], hr: [-26, 27], el: [44, -78], er: [44, 78], wl: [-6, -92], wr: [-6, 92], kl: [-124, -38], kr: [-124, 38], fl: [-226, -44], fr: [-226, 44] };
const KNEEL = { h: [104, 0], sl: [64, -46], sr: [64, 46], hl: [-34, -29], hr: [-34, 29], el: [70, -84], er: [70, 84], wl: [132, -50], wr: [132, 50], kl: [-4, -70], kr: [-4, 70], fl: [-112, -56], fr: [-112, 56] };
const SIT = { h: [58, 0], sl: [30, -46], sr: [30, 46], hl: [-22, -29], hr: [-22, 29], el: [20, -88], er: [20, 88], wl: [80, -66], wr: [80, 66], kl: [-14, -96], kr: [-14, 96], fl: [-96, -84], fr: [-96, 84] };
const pose = (base, over = {}) => ({ ...base, ...over });
// Each position: B = the man underneath, T = the man on top; { at: [x, y], ang (radians, 0 = head to +x), pose }.
// The bottom man lies head to the left (ang PI) in the middle of the mat.
const PI = Math.PI;
const POS = {
  CLOSED_GUARD: {
    B: { at: [880, 250], ang: PI, pose: pose(FLAT, { kl: [-96, -96], kr: [-96, 96], fl: [-196, -14], fr: [-200, 14], el: [70, -86], er: [70, 86], wl: [120, -40], wr: [120, 40] }) },
    T: { at: [1032, 250], ang: PI, pose: KNEEL } },
  OPEN_GUARD: {
    B: { at: [880, 250], ang: PI, pose: pose(FLAT, { kl: [-110, -104], kr: [-110, 104], fl: [-178, -66], fr: [-178, 66], el: [62, -88], er: [62, 88], wl: [104, -54], wr: [104, 54] }) },
    T: { at: [1062, 250], ang: PI, pose: pose(KNEEL, { wl: [120, -58], wr: [120, 58] }) } },
  HALF_GUARD: {
    B: { at: [880, 250], ang: PI, pose: pose(FLAT, { kl: [-110, -70], fl: [-200, -20], kr: [-120, 10], fr: [-220, 30], wl: [70, -36], wr: [40, 70] }) },
    T: { at: [990, 236], ang: PI + 0.22, pose: pose(KNEEL, { kr: [-30, 40], fr: [-150, 30], wl: [130, -30], wr: [110, 66] }) } },
  SIDE_CONTROL: {
    B: { at: [880, 288], ang: PI, pose: pose(FLAT, { wl: [70, -110], el: [92, -90], wr: [20, 98] }) },
    T: { at: [846, 220], ang: PI / 2, pose: pose(KNEEL, { h: [112, -10], kl: [-6, -84], kr: [-6, 84], fl: [-84, -92], fr: [-84, 92], wl: [134, -72], wr: [140, 44] }) } },
  MOUNT: {
    B: { at: [880, 250], ang: PI, pose: pose(FLAT, { el: [84, -86], er: [84, 86], wl: [132, -50], wr: [132, 50] }) },
    T: { at: [850, 250], ang: PI, pose: pose(SIT, { kl: [-6, -100], kr: [-6, 100], fl: [-92, -92], fr: [-92, 92], wl: [96, -40], wr: [96, 40], el: [50, -84], er: [50, 84] }) } },
  BACK_CONTROL: {
    B: { at: [900, 250], ang: PI, pose: pose(SIT, { kl: [-60, -60], kr: [-60, 60], fl: [-140, -70], fr: [-140, 70], wl: [90, -20], wr: [90, 20] }) },
    T: { at: [990, 250], ang: PI, pose: pose(SIT, { h: [36, 18], kl: [8, -104], kr: [8, 104], fl: [-40, -78], fr: [-40, 78], el: [30, -60], er: [30, 60], wl: [118, -10], wr: [118, 14] }) } },
};

function place(spec) {
  const c = Math.cos(spec.ang), s = Math.sin(spec.ang), [ox, oy] = spec.at, out = {};
  for (const [k, [x, y]] of Object.entries(spec.pose)) out[k] = [ox + x * c - y * s, oy + x * s + y * c];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  // the side view's names too, so Stage.hit() and the zones work in either view: n neck, p pelvis, kf a knee
  out.n = mid(out.sl, out.sr); out.p = mid(out.hl, out.hr); out.kf = out.kl;
  return out;
}
// Where each man is on the mat for a ground state: [joints of seat 0, joints of seat 1], and who is drawn last.
export function composeMat(s) {
  const g = POS[s.ground.pos] || POS.OPEN_GUARD, top = s.ground.top, j = [];
  j[top] = place(g.T); j[1 - top] = place(g.B);
  const order = s.ground.pos === 'BACK_CONTROL' ? [top, 1 - top] : [1 - top, top];
  // the guard player's legs wrap over the top man's hips (closed / half guard): drawn again after him
  const legsOver = ['CLOSED_GUARD', 'HALF_GUARD'].includes(s.ground.pos) ? 1 - top : -1;
  return { joints: j, order, armsOver: s.ground.pos === 'BACK_CONTROL' ? top : -1, legsOver };
}

const seg = (g, a, b, w, col) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
export function matFigure(parent, j, c, seat, armsOnly = false, legsOnly = false) {
  const g = el('g', { class: 'fig', 'data-seat': seat }, parent);
  if (legsOnly) { seg(g, j.kl, j.fl, 20, c.main); seg(g, j.kr, j.fr, 20, c.main); seg(g, j.hl, j.kl, 27, c.main); seg(g, j.hr, j.kr, 27, c.main); return g; }
  const arms = () => { seg(g, j.sl, j.el, 18, c.main); seg(g, j.el, j.wl, 15, c.main); seg(g, j.sr, j.er, 18, c.main); seg(g, j.er, j.wr, 15, c.main);
    for (const w of [j.wl, j.wr]) el('circle', { cx: w[0], cy: w[1], r: 11, fill: c.glove }, g); };
  if (armsOnly) { arms(); return g; }
  seg(g, j.hl, j.kl, 27, c.main); seg(g, j.kl, j.fl, 20, c.main); seg(g, j.hr, j.kr, 27, c.main); seg(g, j.kr, j.fr, 20, c.main);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  seg(g, j.hl, lerp(j.hl, j.kl, 0.38), 31, c.shorts); seg(g, j.hr, lerp(j.hr, j.kr, 0.38), 31, c.shorts);
  el('polygon', { points: [j.sl, j.sr, j.hr, j.hl].map((p) => p.join(',')).join(' '), fill: c.main, stroke: c.main, 'stroke-width': 12, 'stroke-linejoin': 'round' }, g);
  arms();
  el('circle', { cx: j.h[0], cy: j.h[1], r: 27, fill: c.main }, g);
  el('circle', { cx: j.h[0], cy: j.h[1], r: 17, fill: c.dark }, g);   // the top of the head, seen from above
  return g;
}
// Click zones from above: his head, body, legs (or the whole man for 'self').
export function matZones(parent, j, who, onPick) {
  const g = el('g', { class: 'zones ' + who }, parent);
  const add = (target, make) => { const z = el('g', { class: 'zone', 'data-target': target }, g); make(z); z.addEventListener('click', (e) => { e.stopPropagation(); onPick(target); }); };
  const thick = (z, a, b, w) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'stroke-width': w, 'stroke-linecap': 'round', class: 'zs' }, z);
  const legs = (z) => { thick(z, j.hl, j.kl, 44); thick(z, j.kl, j.fl, 38); thick(z, j.hr, j.kr, 44); thick(z, j.kr, j.fr, 38); };
  const body = (z) => thick(z, j.n, j.p, 96);
  const head = (z) => el('circle', { cx: j.h[0], cy: j.h[1], r: 40, class: 'zs' }, z);
  if (who === 'him') { add('legs', legs); add('body', body); add('head', head); } else add('self', (z) => { legs(z); body(z); head(z); });
  return g;
}
// The mat from above: the cage's eight sides, the canvas, the centre ring.
export function matScene(svg) {
  const cx = 960, cy = 250, rx = 820, ry = 232, pts = [];
  for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i + Math.PI / 8; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  const poly = pts.map((p) => p[0].toFixed(0) + ',' + p[1].toFixed(0)).join(' ');
  el('polygon', { points: poly, fill: '#9aa3ae', stroke: '#1b2230', 'stroke-width': 18, 'stroke-linejoin': 'round' }, svg);
  el('polygon', { points: poly, fill: 'none', stroke: '#5d6673', 'stroke-width': 4, transform: 'translate(' + cx * 0.04 + ',' + cy * 0.04 + ') scale(.96)' }, svg);
  for (const p of pts) el('circle', { cx: p[0], cy: p[1], r: 13, fill: '#1b2230' }, svg);
  el('ellipse', { cx, cy, rx: 300, ry: 150, fill: 'none', stroke: '#c9ced6', 'stroke-width': 4, opacity: 0.55 }, svg);
  return poly;
}
