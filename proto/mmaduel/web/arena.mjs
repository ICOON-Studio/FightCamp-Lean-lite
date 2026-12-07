// MMAART2 (S607): the arena around the ring, drawn by us. Under the men, over the ring painting (img/ring_bg_c.webp):
// a lighting truss (img/arena/truss.svg), rows of crowd silhouettes in the dark behind the ropes (canvas, the shapes of
// img/arena/crowd_people.svg) that sway slowly, the ropes and posts cut from our own ring painting laid back over them
// (img/arena/ropes.webp, made by make_arena.py), cage-side banners at the sides (img/arena/banner.svg) and camera flashes
// in the crowd on the big moments. The middle, where the men stand, stays plain: no flash and no banner there.
// Godot: a Node2D under the fighters: a crowd shader or a few hundred Sprite2D silhouettes with a sine sway, a flash sprite pool.
const BGK = 1920 / 1344, BGY = -135;   // #ringbg: 1344 px painting scaled to 1920 wide, 135 px up
let cv = null, cx = null, people = [], flashes = [], raf = 0, last = 0, freeze = false;
const MEN = [700, 1260];                // the men's band (frame x): nothing flashes there
export function initArena(frame, opts = {}) {
  freeze = !!opts.freeze;
  const a = document.createElement('div'); a.id = 'arena';
  a.innerHTML = '<canvas id="crowd" width="1920" height="400"></canvas><img id="ropes" src="img/arena/ropes.webp" alt="" draggable="false">'
    + '<img class="banner l" src="img/arena/banner.svg" alt=""><img class="banner r" src="img/arena/banner.svg" alt=""><span class="bword l">PUNCHER\'S CHANCE</span><span class="bword r">PUNCHER\'S CHANCE</span>'
    + '<img id="truss" src="img/arena/truss.svg" alt="">';
  const bg = frame.querySelector('#ringbg');
  if (bg && bg.nextSibling) frame.insertBefore(a, bg.nextSibling); else frame.insertBefore(a, frame.querySelector('#stagebox'));
  const r = a.querySelector('#ropes'); r.style.top = (100 * BGK + BGY).toFixed(1) + 'px'; r.style.height = (380 * BGK).toFixed(1) + 'px';
  cv = a.querySelector('#crowd'); cx = cv.getContext('2d');
  // three rows behind the ropes (canvas y 0 = frame y 140)
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const [base, sc, col, n] of [[230, 0.8, '#121a2b', 46], [300, 0.95, '#0e1524', 40], [372, 1.1, '#0a0f1b', 34]]) {
    for (let i = 0; i < n; i++) people.push({ x: (i + rnd() * 0.6) * (1920 / n), y: base + rnd() * 8, s: sc * (0.85 + rnd() * 0.3), col, ph: rnd() * 6.28, sp: 0.6 + rnd() * 0.9, w: 0.8 + rnd() * 0.4 });
  }
  if (freeze) draw(0); else raf = requestAnimationFrame(tick);
  return a;
}
function person(p, t) {
  const bob = Math.sin(t * p.sp + p.ph) * 1.6 * p.s, x = p.x, y = p.y + bob, s = p.s, w = 24 * s * p.w, h = 36 * s;
  cx.fillStyle = p.col; cx.beginPath();
  cx.ellipse(x, y - h - 12 * s, 10 * s, 12 * s, 0, 0, 6.283);
  cx.moveTo(x - w, y + 40); cx.bezierCurveTo(x - w, y - h, x - w / 2, y - h, x, y - h); cx.bezierCurveTo(x + w / 2, y - h, x + w, y - h, x + w, y + 40);
  cx.fill();
}
function flash4(x, y, r, a) {
  cx.globalAlpha = a; cx.fillStyle = '#fff'; cx.beginPath();
  for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * 0.14 : r; cx.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); }
  cx.closePath(); cx.fill(); cx.globalAlpha = 1;
}
function draw(t) {
  cx.clearRect(0, 0, 1920, 400);
  for (const p of people) { cx.globalAlpha = p.x > MEN[0] + 60 && p.x < MEN[1] - 60 ? 0.3 : 0.62; person(p, t); } cx.globalAlpha = 1;
  const now = performance.now();
  flashes = flashes.filter((f) => now - f.t0 < 260);
  for (const f of flashes) { const k = (now - f.t0) / 260; flash4(f.x, f.y, f.r * (k < 0.25 ? 1 : 1 - (k - 0.25)), k < 0.25 ? 1 : 1 - k); }
}
function tick(ms) {
  raf = requestAnimationFrame(tick);
  if (ms - last < 60 && !flashes.length) return;   // the sway at ~15 fps; flashes at full rate
  last = ms; draw(ms / 1000);
}
// camera flashes in the crowd (n of them over ms), outside the men's band
export function flashCrowd(n = 6, ms = 700) {
  if (!cx) return;
  for (let i = 0; i < n; i++) setTimeout(() => {
    let x = Math.random() * 1920; if (x > MEN[0] && x < MEN[1]) x = x < 980 ? MEN[0] - Math.random() * 500 : MEN[1] + Math.random() * 500;
    flashes.push({ x, y: 120 + Math.random() * 230, r: 14 + Math.random() * 16, t0: performance.now() });
    if (freeze) draw(0);
  }, Math.random() * ms);
}
export function stopArena() { cancelAnimationFrame(raf); }
