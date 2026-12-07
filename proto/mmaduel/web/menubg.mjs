// S607 front end: the living background behind the intro and the menus (owner: "use special effects, motion, animate background,
// fading, blur ... Impress me"). One canvas, 1920x1080 in frame coordinates: the two fighters' paintings face off from their
// corners (blue left, red right), drifting slowly and leaning with the mouse; arena haze rolls across; dust hangs in the light
// from above; film grain and a vignette sit on top. No glow: light is a soft wash, never a halo on text or buttons.
// Stops drawing when the menu is closed or the tab is hidden; with reduced motion it paints one still frame.
const W = 1920, H = 1080;
let cv = null, cx = null, run = false, raf = 0, t0 = 0, reduced = false;
let imgs = [null, null], grain = null, layerL = null, layerR = null, mouse = [0, 0], ease = [0, 0];
const haze = Array.from({ length: 12 }, (_, i) => ({ x: (i * 211) % W, y: 300 + ((i * 397) % 700), r: 260 + ((i * 73) % 220), v: 6 + (i % 5) * 3, a: 0.025 + (i % 3) * 0.012 }));
const dust = Array.from({ length: 150 }, (_, i) => ({ x: 560 + ((i * 137) % 800), y: (i * 229) % H, s: 0.6 + ((i * 7) % 10) / 6, v: 4 + (i % 7) * 2.2, p: (i * 0.37) % 6.28 }));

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
  for (const k of [0, 1]) { const l = document.createElement('canvas'); l.width = W; l.height = H; if (k) layerR = l; else layerL = l; }
  addEventListener('mousemove', (e) => { mouse = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5]; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (cv && cv.isConnected && cv.dataset.on === '1') start(); });
}
export async function setFighters(srcBlue, srcRed) { imgs = await Promise.all([load(srcBlue), load(srcRed)]); if (!run) frame(performance.now()); }
export function setReduced(v) { reduced = v; if (v) { stop(); frame(performance.now()); } }
export function start() { if (!cv) return; cv.dataset.on = '1'; if (reduced) return frame(performance.now()); if (run) return; run = true; t0 = t0 || performance.now(); raf = requestAnimationFrame(loop); }
export function stop() { run = false; cancelAnimationFrame(raf); if (cv) cv.dataset.on = cv.dataset.on === '1' && document.hidden ? '1' : '0'; }
function loop(now) { if (!run) return; frame(now); raf = requestAnimationFrame(loop); }

// One painting in its corner: cover-fit into a half, drifted, tinted toward its corner colour, faded into the middle.
function fighter(im, side, t) {
  // blue stands centre-left (clear of the menu's dark side), red on the right: they meet in the middle
  const half = side ? W * 0.5 : W * 0.46, x0 = side ? W - half : W * 0.3;
  const k = Math.max(half / im.width, H / im.height) * (1.12 + 0.04 * Math.sin(t / 9000 + side * 2));
  const w = im.width * k, h = im.height * k;
  const px = (side ? -1 : 1) * 14 * Math.sin(t / 11000 + side) + ease[0] * (side ? 26 : 18), py = ease[1] * 16 + 10 * Math.cos(t / 13000);
  // drawn on its own layer, then faded out at both sides through an alpha mask (no dark band where the two meet)
  const L = side ? layerR : layerL, c = L.getContext('2d');
  c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
  c.filter = 'grayscale(.35) contrast(1.08) brightness(.82)';
  c.drawImage(im, x0 + (half - w) / 2 + px, (H - h) / 2 + py, w, h);
  c.filter = 'none';
  c.globalCompositeOperation = 'multiply'; c.fillStyle = side ? '#c2554d' : '#4f7fcf'; c.fillRect(x0, 0, half, H);
  c.globalCompositeOperation = 'destination-in';
  const m = c.createLinearGradient(x0, 0, x0 + half, 0);
  if (side) { m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.42, 'rgba(0,0,0,1)'); m.addColorStop(0.85, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); }
  else { m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.22, 'rgba(0,0,0,1)'); m.addColorStop(0.58, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); }
  c.fillStyle = m; c.fillRect(0, 0, W, H);
  cx.drawImage(L, 0, 0);
}
function frame(now) {
  const t = now - (t0 || now);
  ease[0] += (mouse[0] - ease[0]) * 0.04; ease[1] += (mouse[1] - ease[1]) * 0.04;
  const sky = cx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0b1424'); sky.addColorStop(1, '#05080f');
  cx.fillStyle = sky; cx.fillRect(0, 0, W, H);
  if (imgs[0]) fighter(imgs[0], 0, t);
  if (imgs[1]) fighter(imgs[1], 1, t);
  // the light from above: a soft cone over the middle of the ring
  const cone = cx.createRadialGradient(W / 2, -120, 40, W / 2, 380, 900);
  cone.addColorStop(0, 'rgba(255,236,190,.16)'); cone.addColorStop(1, 'rgba(255,236,190,0)');
  cx.fillStyle = cone; cx.fillRect(0, 0, W, H);
  // haze rolling across
  for (const b of haze) {
    const x = ((b.x + (reduced ? 0 : t / 1000) * b.v) % (W + 2 * b.r)) - b.r, y = b.y + Math.sin(t / 7000 + b.r) * 30;
    const g = cx.createRadialGradient(x, y, 0, x, y, b.r); g.addColorStop(0, `rgba(170,185,210,${b.a})`); g.addColorStop(1, 'rgba(170,185,210,0)');
    cx.fillStyle = g; cx.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
  }
  // dust in the light
  for (const d of dust) {
    const y = (d.y - (reduced ? 0 : t / 1000) * d.v + H * 10) % H, x = d.x + Math.sin(t / 2600 + d.p) * 14;
    const inLight = Math.max(0, 1 - Math.abs(x - W / 2) / 520) * Math.max(0, 1 - y / 900);
    cx.fillStyle = `rgba(255,240,210,${0.08 + inLight * 0.45})`; cx.fillRect(x, y, d.s, d.s);
  }
  // the canvas floor line of the ring, far away
  cx.fillStyle = 'rgba(232,237,245,.05)'; cx.fillRect(0, H * 0.78, W, 2);
  // grain + vignette
  if (grain) { cx.globalAlpha = 1; const ox = (Math.random() * 256) | 0, oy = (Math.random() * 256) | 0; cx.save(); cx.translate(-ox, -oy); cx.fillStyle = cx.createPattern(grain, 'repeat'); cx.fillRect(0, 0, W + 256, H + 256); cx.restore(); }
  const v = cx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.72)');
  cx.fillStyle = v; cx.fillRect(0, 0, W, H);
}
