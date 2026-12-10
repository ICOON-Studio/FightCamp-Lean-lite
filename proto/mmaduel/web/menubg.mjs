// S607 front end: the living background behind the intro and the menus (owner: "use special effects, motion, animate background,
// fading, blur ... Impress me"). MENUBG2 (S608, his "the animated background barely move need something more lively"): fight night.
// One canvas, 1920x1080 in frame coordinates, every layer moved by one slow camera (a push-in / pull-out and a pan; each layer its
// own share of it, so the corners and the arena slide past each other):
//  - the two fighters' paintings in their corners (blue left, red right); every 2 s one corner THROWS - a quick lunge toward the
//    middle (shift + scale), an impact shake and a white wash of the arena lights at the contact point, then settles; the corners
//    alternate and every fifth beat both meet in the middle (the clash, with the impact sound when sound is on, menu screens only);
//  - every 8 s the pairing cross-fades to another two of the four paintings we own, so the menu shows the roster;
//  - overhead light beams sweep across the haze, camera flashes pop in the crowd, the haze rolls, dust hangs in the light, the
//    red / blue corner lights breathe with the beat; film grain and a vignette on top.
// No glow: light is a wash on the picture, never a halo on text or buttons. The corner light, the beams and the flashes stay right
// of the menu words' column (x < 900), so the words keep their contrast on the brightest frame. Nothing here draws over them (they sit on
// their own layer above this canvas). Stops drawing when the menu is closed or the tab is hidden; with reduced motion it paints one
// still frame (t = 0: the fighters at rest, no flash). The numbers are shared with scripts/ui/mmaduel/PCFrontBg.gd: change both.
// MENUFILM1 (S614, his "try our 3d fighters first then we see if free footqage is better"): a second MODE, FILM (the default) - a
// 20 s looping film of OUR two 3D men in MMA kit in the cage, trading the beats a real bout decided (tools/menufilm1_film.gd; graded
// dark and soft for the words; img/menufilm1.webm, mp4 fallback) plays in a <video> UNDER this canvas, and the canvas then draws only
// the air over it on a clear frame: the haze, the dust, the grain and the vignette (no paintings, corner washes, beams, flashes or
// impact washes - the film has its own light). PAINTED is the fight night above. Reduced motion = the painted still.
const W = 1920, H = 1080, CX = W / 2, CY = H * 0.45, TAU = Math.PI * 2;
export const BG = {
  BEAT: 2.0, THROW_AT: 0.4, PAIR: 8.0, FADE: 0.75, LUNGE: 115, LUNGE_CLASH: 75, LUNGE_SCALE: 0.07,
  ZOOM: 0.045, ZOOM_T: 12, PAN_X: 22, PAN_X_T: 17, PAN_Y: 10, PAN_Y_T: 13,
  F_BACK: 0.45, F_BLUE: 0.9, F_RED: 1.1, F_AIR: 1.3,
};
const ROSTER = ['img/boxing.webp', 'img/bjj.webp', 'img/kickboxing.webp', 'img/wrestling.webp'];
let cv = null, cx = null, run = false, raf = 0, t0 = 0, reduced = false;
let grain = null, mouse = [0, 0], ease = [0, 0], pairs = [], cache = new Map(), lastClash = -1, cost = [0, 0];
let film = null, mode = 'film';   // MENUFILM1: the <video> layer and the mode ('film' | 'painted')
const filmOn = () => !!film && mode === 'film' && !reduced;
export function initFilm(video) { film = video; film.muted = true; applyMode(); }
export function setMode(m) { mode = m === 'painted' ? 'painted' : 'film'; applyMode(); }
export const bgMode = () => (filmOn() ? 'film' : 'painted');
function applyMode() {
  if (!film) return;
  const on = filmOn();
  film.style.display = on ? '' : 'none';
  if (on && run) film.play().catch(() => {}); else film.pause();
  if (!run) frame(performance.now());
}
const haze = Array.from({ length: 12 }, (_, i) => ({ x: (i * 211) % W, y: 300 + ((i * 397) % 700), r: 260 + ((i * 73) % 220), v: 18 + (i % 5) * 9, a: 0.025 + (i % 3) * 0.012 }));
const dust = Array.from({ length: 150 }, (_, i) => ({ x: 560 + ((i * 137) % 800), y: (i * 229) % H, s: 0.6 + ((i * 7) % 10) / 6, v: 6 + (i % 7) * 3.3, p: (i * 0.37) % 6.28 }));
const BEAMS = [[0.46, 0.18, 7.1, 0.0], [0.55, 0.22, 5.3, 1.7], [0.70, 0.26, 6.4, 3.1], [0.88, 0.32, 8.3, 4.4]];   // x, swing (rad), period, phase
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const FLASHES = Array.from({ length: 60 }, (_, j) => ({ per: 1.3 + hash(j) * 2.7, off: hash(j + 99) * 4 }));

function load(src) { return new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; }); }
function makeGrain() {
  const g = document.createElement('canvas'); g.width = g.height = 256;
  const c = g.getContext('2d'), d = c.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 22; }
  c.putImageData(d, 0, 0); return g;
}
export function initBg(canvas) {
  cv = canvas; cv.width = W; cv.height = H; cx = cv.getContext('2d');
  grain = makeGrain();
  addEventListener('mousemove', (e) => { mouse = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5]; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (cv && cv.isConnected && cv.dataset.on === '1') start(); });
  window.__mbgCost = () => (cost[1] ? +(cost[0] / cost[1]).toFixed(3) : null);   // ms of script per frame (the film tool reads it)
}
// the pairs the menu cycles through: the chosen two first, then the rest of the roster in fixed pairs
export function pairList(a, b, roster = ROSTER) {
  const s = [a, b, ...roster].filter((x, i, l) => l.indexOf(x) === i);
  while (s.length < 4) s.push(s[s.length % 2]);
  return [[a, b], [s[2], s[3]], [s[1], s[2]], [s[3], s[0]], [s[0], s[2]], [s[1], s[3]]];
}
export async function setFighters(srcBlue, srcRed) {
  const list = pairList(srcBlue, srcRed);
  const ims = await Promise.all(list.flat().map((s) => cache.get(s) || load(s).then((im) => (cache.set(s, im), im))));
  pairs = list.map((_, i) => [ims[i * 2], ims[i * 2 + 1]]);
  if (!run) frame(performance.now());
}
export function setReduced(v) { reduced = v; if (v) { stop(); frame(performance.now()); } applyMode(); }
export function start() { if (!cv) return; cv.dataset.on = '1'; if (reduced) return frame(performance.now()); if (run) return; run = true; t0 = t0 || performance.now(); applyMode(); raf = requestAnimationFrame(loop); }
export function stop() { run = false; cancelAnimationFrame(raf); if (film) film.pause(); if (cv) cv.dataset.on = cv.dataset.on === '1' && document.hidden ? '1' : '0'; }
function loop(now) { if (!run) return; const a = performance.now(); frame(now); cost[0] += performance.now() - a; cost[1]++; raf = requestAnimationFrame(loop); }

// ---- the timeline (seconds): pure, shared with PCFrontBg.gd
// the throw's shape over its 1.2 s: a pull back, the strike, a hold, the settle
export function throwShape(tau) {
  if (tau <= 0 || tau >= 1.2) return 0;
  if (tau < 0.18) return -0.25 * Math.sin((Math.PI / 2) * tau / 0.18);
  if (tau < 0.30) { const u = (tau - 0.18) / 0.12; return -0.25 + 1.25 * (1 - (1 - u) * (1 - u)); }
  if (tau < 0.42) return 1;
  const u = (tau - 0.42) / 0.78; return 1 - u * u * (3 - 2 * u);
}
export function impact(tau) { return tau < 0.30 || tau > 0.8 ? 0 : Math.exp(-(tau - 0.30) / 0.09); }
// who throws this beat: 0 blue, 1 red, 2 both (the clash, every fifth beat)
export function beatKind(n) { return n % 5 === 4 ? 2 : n % 2; }
export function state(t) {
  const n = Math.floor(t / BG.BEAT), tau = t - n * BG.BEAT - BG.THROW_AT, kind = beatKind(n);
  const e = throwShape(tau), I = impact(tau);
  const k = Math.max(0, Math.floor((t + 0.4) / BG.PAIR)), fade = k === 0 ? 1 : Math.min(1, (t + 0.4 - k * BG.PAIR) / BG.FADE);
  const zoom = BG.ZOOM * (0.5 - 0.5 * Math.cos(TAU * t / BG.ZOOM_T));
  const amp = (kind === 2 ? 18 : 12) * I;
  const pan = [BG.PAN_X * Math.sin(TAU * t / BG.PAN_X_T) + amp * Math.sin(tau * 90), BG.PAN_Y * Math.sin(TAU * t / BG.PAN_Y_T) + amp * 0.6 * Math.cos(tau * 77)];
  const hitX = kind === 2 ? W * 0.6 : kind ? W * 0.56 : W * 0.62;
  return { n, tau, kind, e, I, k, fade, zoom, pan, hitX };
}

// one painting baked once per corner: greyed, tinted to the corner, faded at both sides of its half (frame coordinates at rest)
function corner(side) { const half = side ? W * 0.5 : W * 0.46; return { half, x0: side ? W - half : W * 0.3 }; }
function baked(im, side) {
  const key = '_b' + side; if (im[key]) return im[key];
  const { half } = corner(side), c = document.createElement('canvas'); c.width = Math.round(half); c.height = H + 200;
  const g = c.getContext('2d'), k = Math.max(half / im.width, H / im.height) * 1.12, w = im.width * k, h = im.height * k;
  g.filter = 'grayscale(.35) contrast(1.08) brightness(.82)';
  g.drawImage(im, (half - w) / 2, 100 + (H - h) / 2, w, h); g.filter = 'none';
  g.globalCompositeOperation = 'multiply'; g.fillStyle = side ? '#c2554d' : '#4f7fcf'; g.fillRect(0, 0, half, H + 200);
  g.globalCompositeOperation = 'destination-in';
  const m = g.createLinearGradient(0, 0, half, 0), st = side ? [0, 0.42, 0.85, 1] : [0, 0.22, 0.58, 1];
  m.addColorStop(st[0], 'rgba(0,0,0,0)'); m.addColorStop(st[1], 'rgba(0,0,0,1)'); m.addColorStop(st[2], 'rgba(0,0,0,1)'); m.addColorStop(st[3], 'rgba(0,0,0,0)');
  g.fillStyle = m; g.fillRect(0, 0, half, H + 200);
  return (im[key] = c);
}
// the camera for a layer with share f: frame point -> screen point, and its scale
const camS = (S, f) => 1 + S.zoom * f;
const cam = (S, f, x, y) => [CX + (x - CX) * camS(S, f) + S.pan[0] * f, CY + (y - CY) * camS(S, f) + S.pan[1] * f];
function fighter(im, side, t, S, alpha) {
  const { half, x0 } = corner(side), f = side ? BG.F_RED : BG.F_BLUE;
  const ms = t * 1000, throws = S.kind === 2 || S.kind === side, e = throws ? S.e : 0, L = S.kind === 2 ? BG.LUNGE_CLASH : BG.LUNGE;
  const dx = (side ? -1 : 1) * (14 * Math.sin(ms / 11000 + side) + L * e) + ease[0] * (side ? 26 : 18), dy = ease[1] * 16 + 10 * Math.cos(ms / 13000) - 12 * e;
  const sp = (1 + 0.036 * Math.sin(ms / 9000 + side * 2)) * (1 + BG.LUNGE_SCALE * e), sc = sp * camS(S, f);
  const [px, py] = cam(S, f, x0 + half / 2 + dx, H / 2 + dy), b = baked(im, side);
  cx.globalAlpha = alpha; cx.drawImage(b, px - (half / 2) * sc, py - (H / 2 + 100) * sc, half * sc, (H + 200) * sc); cx.globalAlpha = 1;
}
function wash(x, y, r, rgb, a) {
  if (a <= 0.003) return;
  const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2);
}
function clashSound(S) {
  if (S.kind !== 2 || S.I <= 0 || lastClash === S.n || reduced) return;
  lastClash = S.n;
  const scr = cv.closest('#menu')?.dataset.screen; if (scr !== 'main' && scr !== 'intro') return;
  try { if (localStorage.getItem('pc_sound') === 'off') return; const a = new Audio('snd/punch_power_head_2.ogg'); a.volume = 0.3 * (+(localStorage.getItem('pc_volume') || 80) / 100); a.play().catch(() => {}); } catch (e) { /* no audio */ }
}
function frame(now) {
  const t = reduced ? 0 : (now - (t0 || now)) / 1000, S = state(t);
  ease[0] += (mouse[0] - ease[0]) * 0.04; ease[1] += (mouse[1] - ease[1]) * 0.04;
  if (filmOn()) { cx.clearRect(0, 0, W, H); return air(t, S); }   // MENUFILM1: the film plays under; only the air over it
  const sky = cx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0b1424'); sky.addColorStop(1, '#05080f');
  cx.fillStyle = sky; cx.fillRect(0, 0, W, H);
  // the corner lights breathing with the beat (back layer), the thrower's corner a touch brighter
  const br = 0.5 + 0.5 * Math.sin(TAU * t / BG.BEAT);
  const [bx, by] = cam(S, BG.F_BACK, W * 0.50, H * 0.55), [rx, ry] = cam(S, BG.F_BACK, W * 0.82, H * 0.55);
  wash(bx, by, 600, '61,127,224', 0.07 + 0.05 * br + (S.kind !== 1 ? 0.08 * Math.max(0, S.e) : 0));
  wash(rx, ry, 760, '217,83,74', 0.07 + 0.05 * (1 - br) + (S.kind !== 0 ? 0.08 * Math.max(0, S.e) : 0));
  // the fighters: this pair, and the last one fading out
  const P = pairs[S.k % (pairs.length || 1)], Q = S.fade < 1 ? pairs[(S.k - 1) % (pairs.length || 1)] : null;
  for (const side of [0, 1]) { if (Q && Q[side]) fighter(Q[side], side, t, S, 1 - S.fade); if (P && P[side]) fighter(P[side], side, t, S, S.fade); }
  // the light from above: a cone over the middle of the ring, popping with each impact
  const [kx, ky] = cam(S, BG.F_BACK, W / 2, -120);
  const cone = cx.createRadialGradient(kx, ky, 40, kx, ky + 500, 900);
  cone.addColorStop(0, `rgba(255,236,190,${0.16 + 0.12 * S.I})`); cone.addColorStop(1, 'rgba(255,236,190,0)');
  cx.fillStyle = cone; cx.fillRect(0, 0, W, H);
  // the overhead beams sweeping across the haze
  for (const [bx0, sw, per, ph] of BEAMS) {
    const a = sw * Math.sin(TAU * t / per + ph), [ox, oy] = cam(S, BG.F_BACK, W * bx0, -60), len = 1400;
    const ex = ox + Math.sin(a) * len, ey = oy + Math.cos(a) * len, nx = Math.cos(a), ny = -Math.sin(a);
    const g = cx.createLinearGradient(ox, oy, ex, ey); g.addColorStop(0, 'rgba(255,244,220,.10)'); g.addColorStop(1, 'rgba(255,244,220,0)');
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(ox - nx * 18, oy - ny * 18); cx.lineTo(ox + nx * 18, oy + ny * 18); cx.lineTo(ex + nx * 150, ey + ny * 150); cx.lineTo(ex - nx * 150, ey - ny * 150); cx.closePath(); cx.fill();
  }
  // camera flashes in the crowd: small, random, many
  if (!reduced) for (let j = 0; j < FLASHES.length; j++) {
    const F = FLASHES[j], c = Math.floor((t + F.off) / F.per), u = t + F.off - c * F.per;
    if (u > 0.09) continue;
    const [fx, fy] = cam(S, BG.F_BACK, W * (0.48 + 0.50 * hash(j * 31 + c)), H * (0.50 + 0.30 * hash(j * 17 + c * 7))), a = 1 - u / 0.09;
    wash(fx, fy, 34, '255,255,255', 0.28 * a); cx.fillStyle = `rgba(255,255,255,${0.9 * a})`; cx.fillRect(fx - 2.5, fy - 2.5, 5, 5);
  }
  // the impact: the arena lights wash white at the contact point
  if (S.I > 0) { const [hx, hy] = cam(S, 1, S.hitX, H * 0.38); wash(hx, hy, 900, '255,255,255', (S.kind === 2 ? 0.30 : 0.20) * S.I); }
  clashSound(S);
  air(t, S);
}
// haze rolling across, dust in the light, the grain and the vignette: the front layers, over the painting or the film
function air(t, S) {
  const zs = camS(S, BG.F_AIR);
  for (const b of haze) {
    const [x, y] = cam(S, BG.F_AIR, ((b.x + t * b.v) % (W + 2 * b.r)) - b.r, b.y + Math.sin(t / 7 + b.r) * 30);
    wash(x, y, b.r * zs, '170,185,210', b.a);
  }
  for (const d of dust) {
    const y0 = (d.y - t * d.v + H * 10) % H, x0 = d.x + Math.sin(t / 2.6 + d.p) * 14, [x, y] = cam(S, BG.F_AIR, x0, y0);
    const inLight = Math.max(0, 1 - Math.abs(x0 - W / 2) / 520) * Math.max(0, 1 - y0 / 900);
    cx.fillStyle = `rgba(255,240,210,${0.08 + inLight * 0.45})`; cx.fillRect(x, y, d.s, d.s);
  }
  // the canvas floor line of the ring, far away (the painting's; the film has its own floor)
  if (!filmOn()) { cx.fillStyle = 'rgba(232,237,245,.05)'; cx.fillRect(0, cam(S, BG.F_BACK, 0, H * 0.78)[1], W, 2); }
  // grain + vignette
  if (grain) { const ox = (Math.random() * 256) | 0, oy = (Math.random() * 256) | 0; cx.save(); cx.translate(-ox, -oy); cx.fillStyle = cx.createPattern(grain, 'repeat'); cx.fillRect(0, 0, W + 256, H + 256); cx.restore(); }
  const v = cx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.72)');
  cx.fillStyle = v; cx.fillRect(0, 0, W, H);
}
