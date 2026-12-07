// MMAART2 (S607): hits you feel. At the clip's contact (or the DMG event when no clip plays): an impact sprite by size at the
// contact point (jab / power / crit, img/fx/impact_*.svg, our own vector art), sweat spray on a big head shot, a short white
// impact frame on power and crit (a flat frame, no glow), the stage shaken by the damage, a big crit number in the hurt man's
// corner (never near the men), and a knockdown: 0.6 s of slow motion and a push-in on the contact. Godot: the same sprites,
// a CanvasLayer for the frame, camera offset noise for the shake, Engine.time_scale 0.3 for 0.6 s and a camera zoom 1.14.
let L = null, F = null, U = null, stage = null, freeze = false;
const LAYERS = ['#ringbg', '#arena', '#stage'];
export function initHitFx(frame, st, u, opts = {}) {
  F = frame; stage = st; U = u; freeze = !!opts.freeze; L = frame.querySelector('#fxlayer');
}
const spd = () => Math.max(1, (U && U.speed) || 1);
const stageTop = () => { const b = F && F.querySelector('#stagebox'); return b ? b.offsetTop : 150; };
const layers = () => LAYERS.map((s) => F.querySelector(s)).filter(Boolean);
function el(cls, css, html) { const e = document.createElement('div'); e.className = cls; Object.assign(e.style, css || {}); if (html) e.innerHTML = html; L.appendChild(e); return e; }
const gone = (e, ms) => { if (!freeze) setTimeout(() => e.remove(), ms / spd()); };
export function sizeOf(d, crit) { return crit ? 'crit' : d >= 3 ? 'power' : 'jab'; }
// the contact point in frame px (stage.contact) for the man hit and the zone
export function impact(victim, zone, d, crit) {
  if (!L || !stage) return null;
  const pt = stage.contact(victim, zone), size = sizeOf(d, crit);
  if (!pt) return null;
  const px = { jab: 90, power: 140, crit: 190 }[size];
  const im = el('impact ' + size, { left: pt.x - px / 2 + 'px', top: pt.y - px / 2 + 'px', width: px + 'px', height: px + 'px', '--rot': (Math.random() * 60 - 30).toFixed(0) + 'deg', animationDuration: (size === 'jab' ? 220 : 320) / spd() + 'ms' },
    '<img src="img/fx/impact_' + size + '.svg" alt="">');
  gone(im, size === 'jab' ? 260 : 380);
  if (zone === 'HEAD' && size !== 'jab') sweat(pt, victim);
  if (size !== 'jab') flashFrame(size === 'crit' ? 0.62 : 0.42);
  shake(Math.min(14, 2 + d * 1.6 + (crit ? 4 : 0)));
  if (crit) critNumber(victim, d);
  return pt;
}
// the drops fly away from the man who threw (he stands on the other side)
function sweat(pt, victim) {
  const away = victim === U.human ? -1 : 1;
  for (let i = 0; i < 14; i++) {
    const a = (-60 + Math.random() * 100) * Math.PI / 180, r = 60 + Math.random() * 110;
    const e = el('sweat', { left: pt.x + 'px', top: pt.y + 'px', '--dx': (away * Math.cos(a) * r).toFixed(0) + 'px', '--dy': (Math.sin(a) * r - 20).toFixed(0) + 'px', '--s': (0.5 + Math.random() * 0.7).toFixed(2), animationDuration: (420 + Math.random() * 160) / spd() + 'ms' }, '<img src="img/fx/sweat_drop.svg" alt="">');
    gone(e, 620);
  }
}
function flashFrame(op) {
  const t = stageTop(), e = el('iframe1', { top: t + 'px', height: 640 - t + 'px', opacity: op });
  setTimeout(() => { e.style.opacity = 0; }, 55 / spd()); gone(e, 260);
}
export function shake(amp) {
  if (freeze) return;
  for (const e of layers()) { e.style.setProperty('--amp', amp + 'px'); e.classList.remove('shk'); void e.offsetWidth; e.classList.add('shk'); e.style.animationDuration = 300 / spd() + 'ms'; }
}
function critNumber(victim, d) {
  const left = victim === U.human, t = stageTop();
  const e = el('critnum ' + (left ? 'you' : 'him'), { left: (left ? 90 : 1490) + 'px', top: t + 330 + 'px', animationDuration: 1000 / spd() + 'ms' }, '<small>CRIT</small>-' + d);
  gone(e, 1050);
}
// a knockdown: the clip slows for 0.6 s and the camera pushes in on the contact, then eases back
export function knockdownMoment(pt) {
  if (!stage || freeze) return;
  const art = stage.art, was = art.speed;
  art.speed = was * 0.3;
  setTimeout(() => { if (art.speed < was) art.speed = was; }, 600);
  push(pt || { x: 960, y: 400 }, 1.14, 260, 1500 / spd());
}
// a slow camera move: scale k toward pt over ms, hold, return (hold 0 = stay until release())
export function push(pt, k, ms, hold) {
  const t = stageTop();
  for (const e of layers()) {
    const oy = e.id === 'stage' ? pt.y - t : pt.y;
    e.style.transformOrigin = pt.x + 'px ' + oy + 'px'; e.style.transition = 'transform ' + ms + 'ms ease-out, filter .6s'; e.style.transform = 'scale(' + k + ')';
  }
  if (hold) setTimeout(release, hold);
}
export function release() { for (const e of layers()) { e.style.transition = 'transform .5s ease-in-out, filter .6s'; e.style.transform = ''; } }
// the first damage the card that resolves at log event i does to the man hit, and whether a crit / knockdown comes with it
export function slotHit(log, i) {
  const p = log[i].p;
  let crit = false;
  for (let j = i + 1; j < log.length; j++) {
    const e = log[j];
    if (e.t === 'SLOT' || e.t === 'END' || e.t === 'ROUND_END' || e.t === 'OVER') return null;
    if (e.t === 'CRIT') crit = true;
    if (e.t === 'DMG' && e.p === p) {
      if (!(e.d > 0)) return null;
      let kd = false;
      for (let k = j + 1; k < log.length && !['SLOT', 'END', 'ROUND_END'].includes(log[k].t); k++) if (log[k].t === 'KNOCKDOWN') kd = true;
      return { j, victim: 1 - p, zone: e.z, d: e.d, crit, kd };
    }
  }
  return null;
}
