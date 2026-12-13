// S607 owner comment C587 on the ground still: "we already have the camera transition effect, why you do not use it for top-down
// or isometric view". GROUNDART1 (S608, owner: "fix the animation and the camera for transition to the ground", "why the
// grappling is not mapped on our fighters yet ?", "i want smooth transition of the camera when the fight goes to the ground
// from top down and the same smoothness when they stand up"): the ground is OUR rendered men now (GroundArt at the end of this
// file; frames in img/ground/ made by tools/groundart1_render.gd from the cleaned GrappleMap data) and the camera moves with
// them, side view to straight above and back, inside the frames themselves; the floor under them is drawn in the same camera
// every frame and the arena picture slides up as the camera tips down. The flat stick shapes below stay only as the fallback
// when a picture fails to load. Stage (stage.mjs) owns the switch; nothing is written on or near the men.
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

// ---- GROUNDART1: the rendered ground. Manifest img/ground/frames.json (tools/groundart1_pack.py):
//   runs[name] = { from, to, flip, kind: 'hold' | 'down' | 'ground' | 'up', blue: V, red: V } - V is the run with OUR blue man
//   (the player) on top (at the end of a way down, at the start of the others), red the same with him on top.
//   V.fr = [[file, ms, x, y, w, h, a0, a1, a2, a3, a4, a5, k], ...]: a picture cropped out of the render_px square at x y w h,
//   shown for ms; a* = the floor in that frame's camera (floor metres x z -> render px u v); k = the camera's progress from the
//   standing view (0) to straight above (1). V.zones (holds) = each man's joints in render px. mat = the canvas from above.
const GDIR = 'img/ground/';
const RUN_DOWN = { OPEN_GUARD: 'td_open', HALF_GUARD: 'throw_half', CLOSED_GUARD: 'pull_closed' };
const RUN_UP = { OPEN_GUARD: 'up_open', CLOSED_GUARD: 'up_closed', HALF_GUARD: 'up_half', SIDE_CONTROL: 'up_side', MOUNT: 'up_mount', BACK_CONTROL: 'up_back' };
// the #ring box on the stage (stage_art.mjs: 410 box units, 640 stage px, mirrored, its right edge at x 1318, top -22); the
// stage's top in the frame; the arena picture's floor line (frame px: ring_bg_c.webp row 462 at 1920 wide, 135 px up)
const BOX = 410, SC = 640 / 410, RX = 1318, TY = -22, STAGE_TOP = 150, PAINT_FLOOR = 522, PAD = 2000;
const RISE = 900;   // frame px the arena picture slides up while the camera turns from the side to straight above
export class GroundArt {
  constructor(art) {
    this.art = art; this.ok = false; this.cur = null; this.loopT = 0; this.gen = 0;
    this.wrap = document.createElement('div'); this.wrap.id = 'gwrap';
    this.mat = document.createElement('img'); this.mat.id = 'gmat'; this.mat.alt = ''; this.mat.draggable = false;
    this.img = document.createElement('img'); this.img.id = 'gimg'; this.img.alt = ''; this.img.draggable = false;
    this.wrap.appendChild(this.mat);
    art.ring.insertBefore(this.img, art.ring.firstChild); art.ring.insertBefore(this.wrap, art.ring.firstChild);
    // S621 (player P1, TOURNEY2B: "the two men disappeared: an empty standing ring", then standing men over "Side control" for the
    // rest of the bout): ONE picture that did not arrive switched the ground off for good. A missed picture now keeps the last one
    // that did arrive and is asked for again next time round; the ground gives up only when no picture of it ever came.
    this.img.addEventListener('load', () => { this.good = this.img.getAttribute('src'); });
    this.img.addEventListener('error', () => {
      const u = this.img.getAttribute('src'); if (!u) return;
      console.warn('GROUNDART1: picture missing:', u); delete this.art.PRE[u];
      if (this.good && u !== this.good) { this.img.src = this.good; return; }
      console.warn('GROUNDART1: no ground picture arrived, the mat stands in'); this.fail();
    });
    this.ready = this.load();
  }
  async load() {
    try {
      this.M = await fetch(GDIR + 'frames.json').then((r) => { if (!r.ok) throw new Error('frames.json ' + r.status); return r.json(); });
      this.mat.src = GDIR + this.M.mat.file; this.wrap.style.background = this.M.mat.bg || ''; this.ok = true;
    } catch (e) { console.warn('GROUNDART1: no rendered ground, the mat from above stays:', e.message); }
    return this.ok;
  }
  fail() { this.ok = false; this.off(); this.art.host.classList.add('gfail'); }
  // what the stage plays when the fight goes from p to s (p = the last snapshot, null at the start): a run and the hold it
  // lands in, a hold alone (no run for that change, or the fast speeds), a way up (the standing pictures then take over), or null
  jobFor(p, s, human) {
    const col = (seat) => (seat === human ? 'blue' : 'red'), g0 = p && p.ground, g1 = s.ground, fast = this.art.speed >= 8;
    if (!g0 && !g1) return null;
    if (g1 && g0 && g0.pos === g1.pos && g0.top === g1.top) return null;
    if (!g0) return { run: fast ? null : RUN_DOWN[g1.pos] || null, col: col(g1.top), hold: g1.pos, hcol: col(g1.top) };
    if (!g1) return { run: fast ? null : RUN_UP[g0.pos], col: col(g0.top), up: 1 };
    const flip = g0.top !== g1.top, R = this.M.runs;
    const name = Object.keys(R).find((n) => R[n].from === g0.pos && R[n].to === g1.pos && !!R[n].flip === flip);
    return { run: fast ? null : name || null, col: col(g0.top), hold: g1.pos, hcol: col(g1.top) };
  }
  // one frame: the picture, the floor under it in the same camera, the arena picture slid up as far as the floor line rose
  frame(f) {
    const [file, , x, y, w, h, a0, a1, a2, a3, a4, a5, cam] = f, rp = this.M.render_px, k = BOX / rp, m = this.M.mat, q = 1 / m.ppm;
    const im = this.img, u = GDIR + file;
    if (im.getAttribute('src') !== u) im.src = u;
    im.style.left = (x * k).toFixed(2) + 'px'; im.style.top = (y * k).toFixed(2) + 'px'; im.style.width = (w * k).toFixed(2) + 'px'; im.style.height = (h * k).toFixed(2) + 'px';
    const rise = cam * RISE, clip = (PAINT_FLOOR - rise - STAGE_TOP - TY) / SC;
    this.wrap.style.top = clip.toFixed(1) + 'px'; this.wrap.style.visibility = cam > 0 ? '' : 'hidden';   // the painted floor until the camera moves
    const A = a0 * q * k, C = a1 * q * k, E = (a2 - (a0 * m.cx + a1 * m.cy) * q) * k + PAD, B = a3 * q * k, D = a4 * q * k, F = (a5 - (a3 * m.cx + a4 * m.cy) * q) * k - clip;
    this.mat.style.transform = 'matrix(' + [A, B, C, D, E, F].map((v) => v.toFixed(5)).join(',') + ')';
    this.art.bg.style.transform = rise ? 'translateY(' + (-rise).toFixed(1) + 'px)' : '';
  }
  on() { this.art.host.classList.add('gnd'); }
  off() { this.stopLoop(); this.art.host.classList.remove('gnd'); this.art.bg.style.transform = ''; this.cur = null; }
  stopLoop() { clearTimeout(this.loopT); this.loopT = 0; this.gen++; }
  variant(name, col) { const r = this.M.runs[name]; return r && (r[col] || r[col === 'blue' ? 'red' : 'blue']); }
  warm(v) { return Promise.all(v.fr.map((f) => this.art.load1(GDIR + f[0]))); }
  // a run, then the hold it lands in (a way up ends the ground: the standing pictures take over)
  async play(job) {
    if (!this.ok) return;
    this.stopLoop();
    const v = job.run && this.variant(job.run, job.col);
    if (v) {
      await Promise.race([this.warm(v), new Promise((r) => setTimeout(r, 2500))]);
      this.on(); this.art.hideStand(); this.cur = null;
      (window.mmaClips || (window.mmaClips = [])).push({ t: Math.round(performance.now()), runs: ['ground:' + job.run + ':' + job.col] });   // read by the film tool
      // S623 (the new fight): a part of the run (from..to), backwards (rev), faster (quick); stay = leave the last picture up, he is asked now
      const fr = v.fr.slice(job.from || 0, job.to === undefined ? undefined : job.to + 1); if (job.rev) fr.reverse();
      for (const f of fr) { this.frame(f); await this.art.wait(f[1] / (job.quick || 1)); }
    }
    if (job.stay) return;
    if (job.up) { this.off(); return; }
    this.hold(job.hold, job.hcol);
  }
  // the hold: both men breathing (its frames forth and back), until the next job
  hold(pos, col) {
    const v = this.variant('hold_' + pos, col);
    if (!v) return;
    this.stopLoop(); this.on(); this.art.hideStand(); this.cur = { pos, col, v };
    const gen = this.gen, n = v.fr.length, seq = n > 2 ? [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)] : [...Array(n).keys()];
    let i = 0;
    const tick = () => { if (gen !== this.gen) return; const f = v.fr[seq[i]]; this.frame(f); i = (i + 1) % seq.length; this.loopT = setTimeout(tick, f[1] / Math.max(0.25, this.art.speed)); };
    this.frame(v.fr[0]);
    this.warm(v).then(() => { if (gen === this.gen) tick(); });
  }
  // a hold's click zones on the stage (stage px): { blue, red } joints with the mat's names (h n p hl hr kl kr fl fr kf)
  zonesFor(pos, col) {
    const v = this.ok && this.variant('hold_' + pos, col);
    if (!v || !v.zones) return null;
    const out = {}, kk = 640 / this.M.render_px, P = (p) => [RX - p[0] * kk, TY + p[1] * kk];
    for (const c of ['blue', 'red']) { const z = v.zones[c], o = {}; for (const key in z) o[key] = P(z[key]); o.kf = o.kl; out[c] = o; }
    return out;
  }
}
