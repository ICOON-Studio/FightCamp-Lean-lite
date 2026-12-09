// MMAWEB1 stage: the cage and two clean silhouettes in the position the engine says (standing at its range, clinch,
// knockdown, the six ground positions with who is on top). Click zones: his head / body / legs, yourself, the floor.
// GROUNDART1 (S608): on the ground the rendered men (stage_art.mjs / stage_mat.mjs GroundArt) and zones from their joints.
// Nothing is written on or near the men: the position words live in the stage corner badge (play.mjs).
import { composeMat, matFigure, matZones, matScene } from './stage_mat.mjs';   // S607 C587: the ground from above
import { StageArt, PX, RX, TY } from './stage_art.mjs';   // MMAART1: the rendered men (the stick men stay as the fallback)
import { FIG, RANGE_D } from './clips.mjs';
const NS = 'http://www.w3.org/2000/svg';
const FLOOR = 440, CX = 960;
// HUDCLEAN1 (S610, owner: "why the ropes are so high, the fight scene is covered by menus"): the stage (the men, their click zones,
// the ground) is drawn 10% bigger about the men's feet and 6 px lower (#stage scale / translate, hudclean.css); the ring painting
// and the crowd behind it sit 60 px lower. toFrame maps a stage point to #stagebox px (the fx layer, the finish, the Guard meter).
export const SK = 1.1, SDY = 6, SOY = 450;
export const toFrame = (x, y) => [CX + (x - CX) * SK, SOY + SDY + (y - SOY) * SK];
export const COL = [{ main: '#3d7fe0', dark: '#24508f', shorts: '#13284d', glove: '#0d1424' }, { main: '#d9534a', dark: '#8f2f2a', shorts: '#4a1412', glove: '#1a0d0c' }];

// A standing pose, facing right, feet origin (local x, y up negative). Joints: h head, n neck, p pelvis, kf/ff front knee/foot,
// kb/fb back knee/foot, ef/hf front elbow/hand, eb/hb back elbow/hand.
const STAND = { h: [20, -318], n: [8, -287], p: [-6, -168], kf: [36, -90], ff: [66, 0], kb: [-42, -86], fb: [-74, 0], ef: [50, -232], hf: [74, -284], eb: [24, -222], hb: [46, -296] };
const CLINCH = { h: [46, -300], n: [30, -272], p: [-6, -166], kf: [30, -88], ff: [54, 0], kb: [-44, -84], fb: [-78, 0], ef: [74, -238], hf: [104, -272], eb: [62, -226], hb: [98, -254] };
const local = (pose, ox, dir) => Object.fromEntries(Object.entries(pose).map(([k, [x, y]]) => [k, [ox + dir * x, FLOOR + y]]));
// Ground compositions in stage coordinates: B = bottom man (back on the mat, head to the left), T = top man.
const G = {
  CLOSED_GUARD: {
    B: { h: [742, 398], n: [776, 398], p: [930, 396], kf: [1012, 316], ff: [1078, 300], kb: [992, 330], fb: [1062, 318], ef: [820, 330], hf: [880, 300], eb: [800, 350], hb: [860, 330] },
    T: { h: [912, 246], n: [944, 268], p: [1060, 336], kf: [1036, 422], ff: [1132, 432], kb: [1066, 424], fb: [1160, 434], ef: [900, 334], hf: [862, 368], eb: [920, 340], hb: [884, 376] } },
  OPEN_GUARD: {
    B: { h: [742, 398], n: [776, 398], p: [930, 396], kf: [986, 322], ff: [1032, 340], kb: [968, 336], fb: [1012, 364], ef: [820, 340], hf: [870, 312], eb: [800, 356], hb: [852, 336] },
    T: { h: [930, 236], n: [960, 258], p: [1076, 330], kf: [1052, 420], ff: [1148, 432], kb: [1082, 422], fb: [1176, 434], ef: [918, 326], hf: [884, 360], eb: [940, 332], hb: [904, 368] } },
  HALF_GUARD: {
    B: { h: [742, 400], n: [776, 400], p: [930, 398], kf: [990, 340], ff: [1050, 370], kb: [1010, 410], fb: [1110, 420], ef: [810, 350], hf: [850, 320], eb: [790, 366], hb: [830, 344] },
    T: { h: [860, 300], n: [890, 312], p: [1010, 346], kf: [1000, 424], ff: [1096, 432], kb: [1046, 424], fb: [1140, 434], ef: [850, 356], hf: [810, 380], eb: [870, 366], hb: [834, 390] } },
  SIDE_CONTROL: {
    B: { h: [742, 404], n: [776, 404], p: [930, 402], kf: [1010, 380], ff: [1090, 420], kb: [1000, 400], fb: [1086, 426], ef: [800, 360], hf: [840, 330], eb: [780, 380], hb: [810, 360] },
    T: { h: [760, 322], n: [796, 330], p: [920, 330], kf: [960, 424], ff: [1052, 430], kb: [900, 426], fb: [990, 434], ef: [820, 384], hf: [790, 404], eb: [840, 388], hb: [812, 408] } },
  MOUNT: {
    B: { h: [742, 404], n: [776, 404], p: [930, 402], kf: [1010, 404], ff: [1100, 424], kb: [1000, 410], fb: [1094, 428], ef: [800, 352], hf: [830, 316], eb: [780, 370], hb: [806, 340] },
    T: { h: [880, 206], n: [890, 238], p: [916, 352], kf: [860, 424], ff: [946, 432], kb: [884, 426], fb: [970, 434], ef: [840, 300], hf: [798, 352], eb: [860, 306], hb: [818, 360] } },
  BACK_CONTROL: {
    B: { h: [866, 246], n: [884, 276], p: [948, 392], kf: [870, 352], ff: [790, 424], kb: [886, 366], fb: [812, 428], ef: [850, 330], hf: [870, 296], eb: [866, 340], hb: [890, 306] },
    T: { h: [952, 226], n: [966, 258], p: [1030, 388], kf: [930, 352], ff: [860, 404], kb: [950, 372], fb: [884, 414], ef: [910, 276], hf: [872, 262], eb: [930, 300], hb: [880, 290] } },
};
const DOWN = { h: [-74, -150], n: [-62, -122], p: [0, -34], kf: [64, -86], ff: [126, 0], kb: [54, -40], fb: [118, -4], ef: [-24, -96], hf: [8, -120], eb: [-76, -64], hb: [-96, -4] };

// Where each man stands, from a snapshot (or a live state): { joints: [j0, j1], label } for seats 0 / 1.
export function compose(s) {
  if (s.ground) {
    const g = G[s.ground.pos] || G.OPEN_GUARD, top = s.ground.top, j = [];
    j[top] = g.T; j[1 - top] = g.B;
    return { joints: j, ground: true };
  }
  if (s.kd) {
    const down = s.kd.down, j = [];
    const dx = down === 0 ? 860 : 1060, sx = down === 0 ? 1140 : 780;
    j[down] = local(DOWN, dx, down === 0 ? 1 : -1);
    j[1 - down] = local(STAND, sx, down === 0 ? -1 : 1);
    return { joints: j, kd: true };
  }
  if (s.clinch) return { joints: [local(CLINCH, CX - 76, 1), local(CLINCH, CX + 76, -1)] };
  const gap = { LONG: 440, MID: 310, CLOSE: 220 }[s.range] || 310;
  return { joints: [local(STAND, CX - gap / 2, 1), local(STAND, CX + gap / 2, -1)] };
}

const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const seg = (g, a, b, w, col) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
function figure(parent, j, c, seat) {
  const g = el('g', { class: 'fig', 'data-seat': seat }, parent);
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const d = sub(j.p, j.n), L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], v = [-u[1], u[0]];
  const poly = (pts, fill) => el('polygon', { points: pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), fill, stroke: fill, 'stroke-width': 7, 'stroke-linejoin': 'round' }, g);
  const glove = (p) => el('circle', { cx: p[0], cy: p[1], r: 10, fill: c.glove }, g);
  // far arm and far leg, darker
  seg(g, j.n, j.eb, 17, c.dark); seg(g, j.eb, j.hb, 14, c.dark); glove(j.hb);
  seg(g, j.p, j.kb, 25, c.dark); seg(g, j.kb, j.fb, 18, c.dark);
  seg(g, lerp(j.p, j.kb, 0.02), lerp(j.p, j.kb, 0.42), 29, c.shorts);
  // torso: shoulders 24 wide each side, waist 18
  const sh = add(j.n, u, 6), w0 = lerp(j.n, j.p, 0.78);
  poly([add(sh, v, 24), add(j.p, v, 18), add(j.p, v, -18), add(sh, v, -24)], c.main);
  poly([add(w0, v, 19.5), add(add(j.p, u, 10), v, 19), add(add(j.p, u, 10), v, -19), add(w0, v, -19.5)], c.shorts);
  seg(g, j.p, j.kf, 25, c.main); seg(g, j.kf, j.ff, 18, c.main);
  seg(g, lerp(j.p, j.kf, 0.02), lerp(j.p, j.kf, 0.42), 29, c.shorts);
  seg(g, j.n, lerp(j.n, j.h, 0.55), 17, c.main);
  el('circle', { cx: j.h[0], cy: j.h[1], r: 23, fill: c.main }, g);
  seg(g, j.n, j.ef, 17, c.main); seg(g, j.ef, j.hf, 14, c.main); glove(j.hf);
  return g;
}
// MMAART1: click zones on a rendered man, from where he stands in the guard picture (clips.mjs FIG: 480 px picture units, the
// picture mirrored into the ring box): his head, his body, his legs (or the whole man for 'self').
// HUDCLEAN1: built once, then moved onto the man in each picture shown (place(b, slide)): the box sat on the guard picture's
// spot while the waiting take had walked him away, and its hover drew a white box and circle in the gap between the men.
function artZones(parent, b, who, onPick) {
  const g = el('g', { class: 'zones art ' + who }, parent), parts = [];
  const add = (target, make) => { const z = el('g', { class: 'zone', 'data-target': target }, g); make(z); z.addEventListener('click', (e) => { e.stopPropagation(); onPick(target); }); };
  const box = (z, fa, fb, pad = 0) => parts.push(['rect', el('rect', { rx: 14, class: 'zs' }, z), fa, fb, pad]);
  const head = (z) => parts.push(['head', el('circle', { class: 'zs' }, z)]);
  if (who === 'him') { add('legs', (z) => box(z, 0.52, 1)); add('body', (z) => box(z, 0.17, 0.52, 6)); add('head', head); }
  else add('self', (z) => { box(z, 0.17, 1); head(z); });
  g.place = (bb, sl = [0, 0]) => {
    const X = (x) => RX - x * PX + sl[0], Y = (y) => TY + y * PX + sl[1], [x0, y0, x1, y1, hx] = bb, h = y1 - y0;
    for (const [k, e, fa, fb, pad] of parts) {
      if (k === 'head') { e.setAttribute('cx', X(hx)); e.setAttribute('cy', Y(y0 + 0.09 * h)); e.setAttribute('r', 0.085 * h * PX + 4); continue; }
      e.setAttribute('x', X(x1) + pad); e.setAttribute('y', Y(y0 + fa * h)); e.setAttribute('width', Math.max(10, (x1 - x0) * PX - 2 * pad)); e.setAttribute('height', (fb - fa) * h * PX);
    }
  };
  g.place(b);
  return g;
}
// Click zones on one man: head, body, legs (or the whole man for 'self').
function zones(parent, j, who, onPick) {
  const g = el('g', { class: 'zones ' + who }, parent);
  const add = (target, make) => {
    const z = el('g', { class: 'zone', 'data-target': target }, g);
    make(z);
    z.addEventListener('click', (e) => { e.stopPropagation(); onPick(target); });
  };
  const thick = (z, a, b, w) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'stroke-width': w, 'stroke-linecap': 'round', class: 'zs' }, z);
  if (who === 'him') {
    add('legs', (z) => { thick(z, j.p, j.kf, 46); thick(z, j.kf, j.ff, 40); thick(z, j.p, j.kb, 46); thick(z, j.kb, j.fb, 40); });
    add('body', (z) => { const a = [j.n[0] + (j.p[0] - j.n[0]) * 0.12, j.n[1] + (j.p[1] - j.n[1]) * 0.12]; thick(z, a, j.p, 76); });
    add('head', (z) => el('circle', { cx: j.h[0], cy: j.h[1], r: 38, class: 'zs' }, z));
  } else add('self', (z) => { thick(z, j.n, j.p, 76); thick(z, j.p, j.kf, 46); thick(z, j.kf, j.ff, 40); thick(z, j.p, j.kb, 46); thick(z, j.kb, j.fb, 40); el('circle', { cx: j.h[0], cy: j.h[1], r: 38, class: 'zs' }, z); });
  return g;
}
function cage(svg0) {
  const d = el('defs', {}, svg0), svg = el('g', { class: 'cagebg' }, svg0);   // MMAART1: hidden when the ring picture is up
  const pat = el('pattern', { id: 'mesh', width: 22, height: 22, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 22, stroke: '#9aa7b8', 'stroke-width': 1.2, opacity: 0.22 }, pat);
  el('line', { x1: 0, y1: 0, x2: 22, y2: 0, stroke: '#9aa7b8', 'stroke-width': 1.2, opacity: 0.22 }, pat);
  const mat = el('linearGradient', { id: 'mat', x1: 0, y1: 0, x2: 0, y2: 1 }, d);
  el('stop', { offset: 0, 'stop-color': '#5d6673' }, mat); el('stop', { offset: 1, 'stop-color': '#aab2bd' }, mat);
  el('rect', { x: 0, y: 40, width: 1920, height: 330, fill: 'url(#mesh)' }, svg);
  for (const x of [170, 610, 1310, 1750]) el('rect', { x: x - 9, y: 30, width: 18, height: 352, fill: '#1b2230' }, svg);
  el('rect', { x: 0, y: 28, width: 1920, height: 14, fill: '#1b2230' }, svg);
  el('path', { d: 'M -40 490 L 120 372 L 1800 372 L 1960 490 Z', fill: 'url(#mat)' }, svg);
  el('ellipse', { cx: CX, cy: 438, rx: 380, ry: 34, fill: 'none', stroke: '#c9ced6', 'stroke-width': 3, opacity: 0.5 }, svg);
}

export class Stage {
  constructor(host, onPick) {
    this.host = host; this.onPick = onPick; this.armed = false;
    this.svg = el('svg', { viewBox: '0 0 1920 490', class: 'stage-svg' });
    host.appendChild(this.svg);
    cage(this.svg);
    this.floor = el('rect', { x: 0, y: 372, width: 1920, height: 118, class: 'floorzone', 'data-target': 'floor' }, this.svg);
    this.floor.addEventListener('click', () => this.armed && this.onPick('floor'));
    this.men = el('g', { class: 'men' }, this.svg);
    this.fx = el('g', { class: 'fxlayer' }, this.svg);
    this.joints = null; this.key = '';
    // S607 C587: the mat seen from above, a second picture the camera tilts onto when the fight goes to the ground.
    this.mat = el('svg', { viewBox: '0 0 1920 490', class: 'stage-svg mat-svg' });
    host.appendChild(this.mat);
    const matPoly = matScene(this.mat);
    this.matFloor = el('polygon', { points: matPoly, class: 'floorzone', 'data-target': 'floor', fill: 'transparent' }, this.mat);
    this.matFloor.addEventListener('click', () => this.armed && this.onPick('floor'));
    const zoom = 'translate(960 250) scale(1.45) translate(-960 -250)';   // the camera is closer on the mat
    this.matMen = el('g', { class: 'men', transform: zoom }, this.mat);
    this.matFx = el('g', { class: 'fxlayer', transform: zoom }, this.mat);
    this.onGround = false;
    // MMAART1: the rendered men in the old page's ring box, under the click zones; redraw once the pictures are known
    this.art = new StageArt(host, host.closest('#frame') || document.body);
    this.art.onFrame = () => this.follow();   // HUDCLEAN1: the zones follow the men picture by picture
    window.mmaStage = this;   // GROUNDART1: the film tool (tools/groundart1_film.py demo) drives named states
    this.art.ready.then((ok) => { if (ok && this.last) { this.key = ''; this.draw(this.last[0], this.last[1]); } });
  }
  // HUDCLEAN1: the boxes of the picture on screen (measured once a picture, then cached) -> the zones and the contact points
  follow() {
    const sh = this.art.shown; if (!this.az || !sh || sh.wide) return;
    this.art.measure(sh.u).then((mb) => { if (!mb || this.art.shown !== sh || !this.az) return; const sl = this.art.slideOf(sh.m); this.mb = { blue: mb.blue, red: mb.red, sl }; this.az[0].place(mb.blue, sl); this.az[1].place(mb.red, sl); });
  }
  figOf(s, seat, human) { const col = seat === human ? 'blue' : 'red', m = this.mb; if (m && this.az) return { b: m[col], sl: m.sl }; return { b: FIG[s.clinch ? 'clinch' : RANGE_D[s.range] || 2][col], sl: [0, 0] }; }
  arm(on) { this.armed = on; this.svg.classList.toggle('armed', on); this.mat.classList.toggle('armed', on); }
  draw(s, human = 0) {
    this.last = [s, human]; this.art.setState(s, human);
    const ground = !!s.ground;
    if (ground !== this.onGround) { this.onGround = ground; this.key = ''; }
    // GROUNDART1: our rendered men on the ground (the camera move is in their frames: stage_mat.mjs GroundArt); the S607 tilt
    // onto the flat mat stays only as the fallback when the ground pictures fail
    const gart = this.art.G.ok;
    this.host.classList.toggle('ground', ground && !gart);
    if (ground) return gart ? this.drawGroundZones(s, human) : this.drawMat(s, human);
    const C = compose(s), artOn = this.art.on && !s.kd, key = JSON.stringify(C.joints) + artOn;
    if (key === this.key) return;
    this.key = key; this.joints = C.joints;
    this.men.innerHTML = '';
    const order = C.ground ? [s.ground.top === 0 ? 1 : 0, s.ground.top] : [0, 1];
    if (C.ground && s.ground.pos === 'BACK_CONTROL') order.reverse();
    for (const p of order) figure(this.men, C.joints[p], COL[p === human ? 0 : 1], p);
    if (artOn) { const b = FIG[s.clinch ? 'clinch' : RANGE_D[s.range] || 2]; this.az = [artZones(this.men, b.blue, 'you', (t) => this.armed && this.onPick(t)), artZones(this.men, b.red, 'him', (t) => this.armed && this.onPick(t))]; this.follow(); }
    else {
    this.az = null;
    zones(this.men, C.joints[human], 'you', (t) => this.armed && this.onPick(t));
    zones(this.men, C.joints[1 - human], 'him', (t) => this.armed && this.onPick(t));
    }
    this.men.classList.remove('fade'); void this.men.getBBox(); this.men.classList.add('fade');
  }
  // GROUNDART1: the click zones of the rendered hold (its joints, from the manifest), in the stage's own coordinates
  drawGroundZones(s, human) {
    const z = this.art.G.zonesFor(s.ground.pos, s.ground.top === human ? 'blue' : 'red'), key = 'gart' + JSON.stringify(s.ground);
    if (!z) return this.drawMat(s, human);
    if (key === this.key) return;
    this.key = key; this.men.innerHTML = '';
    this.joints = []; this.joints[human] = z.blue; this.joints[1 - human] = z.red;
    matZones(this.men, z.blue, 'you', (t) => this.armed && this.onPick(t));
    matZones(this.men, z.red, 'him', (t) => this.armed && this.onPick(t));
  }
  drawMat(s, human) {
    const M = composeMat(s), key = 'mat' + JSON.stringify(M.joints);
    if (key === this.key) return;
    this.key = key; this.joints = M.joints;
    this.matMen.innerHTML = '';
    for (const p of M.order) matFigure(this.matMen, M.joints[p], COL[p === human ? 0 : 1], p);
    if (M.legsOver >= 0) matFigure(this.matMen, M.joints[M.legsOver], COL[M.legsOver === human ? 0 : 1], M.legsOver, false, true);
    if (M.armsOver >= 0) matFigure(this.matMen, M.joints[M.armsOver], COL[M.armsOver === human ? 0 : 1], M.armsOver, true);
    matZones(this.matMen, M.joints[human], 'you', (t) => this.armed && this.onPick(t));
    matZones(this.matMen, M.joints[1 - human], 'him', (t) => this.armed && this.onPick(t));
    this.matMen.classList.remove('fade'); void this.matMen.getBBox(); this.matMen.classList.add('fade');
  }
  // Short strike lines where a hit lands + a small shake of the man hit. No glow.
  hit(victim, zone, big = false) {
    if (!this.joints) return;
    if (this.art.on && !this.onGround && !this.host.classList.contains('artfail')) return;   // MMAART1: the rendered clip shows the hit
    const j = this.joints[victim], at = zone === 'HEAD' ? j.h : zone === 'LEGS' ? j.kf : [(j.n[0] + j.p[0]) / 2, (j.n[1] + j.p[1]) / 2];
    const flat = this.onGround && !this.art.G.ok;   // the S607 mat is zoomed; the rendered ground is drawn in stage px
    const g = el('g', { class: 'strike' + (big ? ' big' : '') }, flat ? this.matFx : this.fx);
    const n = big ? 7 : 5;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + 0.3, r0 = big ? 34 : 26, r1 = big ? 78 : 56;
      el('line', { x1: at[0] + Math.cos(a) * r0, y1: at[1] + Math.sin(a) * r0, x2: at[0] + Math.cos(a) * r1, y2: at[1] + Math.sin(a) * r1 }, g);
    }
    setTimeout(() => g.remove(), 520);
    const f = (flat ? this.matMen : this.men).querySelector('.fig[data-seat="' + victim + '"]');
    if (f) { f.classList.remove('shake'); void f.getBBox(); f.classList.add('shake'); }
  }
  // MMAART2: where a hit lands, in frame px: the rendered man's head / body / legs (clips.mjs FIG, the guard picture at this
  // range or the clinch), else the stick man's joints (the mat is zoomed 1.45 about 960,250).
  contact(victim, zone) {
    const s = this.last && this.last[0], human = this.last ? this.last[1] : 0, top = (this.host.closest('#stagebox') || this.host).offsetTop || 150;
    let x, y;
    if (s && !s.ground && !s.kd && this.art.on && !this.host.classList.contains('artfail')) {
      const { b: [x0, y0, x1, y1, hx], sl } = this.figOf(s, victim, human), h = y1 - y0;
      x = RX - (zone === 'HEAD' ? hx : (x0 + x1) / 2) * PX + sl[0]; y = TY + (zone === 'HEAD' ? y0 + 0.1 * h : zone === 'LEGS' ? y0 + 0.7 * h : y0 + 0.36 * h) * PX + sl[1];
    } else if (this.joints && this.joints[victim]) {
      const j = this.joints[victim];
      [x, y] = zone === 'HEAD' ? j.h : zone === 'LEGS' ? j.kf : [(j.n[0] + j.p[0]) / 2, (j.n[1] + j.p[1]) / 2];
      if (this.onGround && !this.art.G.ok) { x = 960 + (x - 960) * 1.45; y = 250 + (y - 250) * 1.45; }
    } else return null;
    [x, y] = toFrame(x, y);   // HUDCLEAN1: the stage's scale
    return { x, y: y + top };
  }
  // MMAART2: a standing man's left / right edge in frame px (the guard picture's box), for the finish's grey; null elsewhere
  manBox(seat) {
    const s = this.last && this.last[0], human = this.last ? this.last[1] : 0;
    if (!s || s.ground || s.kd || !this.art.on || this.host.classList.contains('artfail')) return null;
    const { b: [x0, , x1], sl } = this.figOf(s, seat, human);
    return { x0: toFrame(RX - x1 * PX + sl[0], 0)[0], x1: toFrame(RX - x0 * PX + sl[0], 0)[0] };
  }
  // Highlight the zones the player can click now (his head / body / legs that have options; self; floor).
  enable(targets) {
    for (const z of this.host.querySelectorAll('.zone')) z.classList.toggle('on', targets.has(z.dataset.target));
    this.floor.classList.toggle('on', targets.has('floor')); this.matFloor.classList.toggle('on', targets.has('floor'));
  }
}
