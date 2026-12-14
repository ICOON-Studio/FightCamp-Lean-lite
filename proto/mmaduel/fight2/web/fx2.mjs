// HITFX2 (S624, the owner after a Lock he never saw: "everything that changes need some visual special effect to make the player aware i
// didnt eveen notice the lock on me use motion effects to link events in the fight"). NOTHING CHANGES WITHOUT BEING SEEN: each event of the
// fight's log has an effect that starts where it happened (the glove, the choke, the card) and travels to what it changed (the bar, the
// Lock, the status), louder the nearer it is to ending the fight. Our own flat shapes and icons, drawn in code: no glow (S597), no
// sentences (S593), the picture never shakes (S624). They play BESIDE the action: nothing here is waited for (tools/fight2/pace.mjs).
// EVENTS says what each event looks like; engine/check_events.mjs fails when the rules can log one that is not in it.
let F = null, L = null, SC = null;
const $ = q => F.querySelector(q), $$ = q => [...F.querySelectorAll(q)], sp = () => Math.max(0.5, SC.speed), off = () => !F || SC.speed >= 8 || matchMedia('(prefers-reduced-motion: reduce)').matches;
export function initFx2(frame, layer, scene) { F = frame; L = layer; SC = scene; }

// ---- places on the screen (frame px) -----------------------------------------------------------------------------------
const K = () => F.getBoundingClientRect().width / 1920;
const rect = e => { const r = e.getBoundingClientRect(), f = F.getBoundingClientRect(), k = K(); return { x: (r.left - f.left) / k, y: (r.top - f.top) / k, w: r.width / k, h: r.height / k }; };
const mid = e => { if (!e) return null; const r = rect(e); return [r.x + r.w / 2, r.y + r.h / 2]; };
const side = w => (w === 'A' ? 'you' : 'him');
const bar = w => $(`.man.${side(w)} .hp`), pip = (w, i) => $$(`.man.${side(w)} .br em i`)[i], plate = w => $(`.man.${side(w)} .mk`), tile = () => $$('#chain .st').pop(), handAt = w => (w === 'A' ? [960, 1000] : mid($('.man.him .plain')) || [1780, 170]);
const lockRow = on => $(on === 'B' ? '.lk.lkme' : '.lk.lkhim');

// ---- the pieces --------------------------------------------------------------------------------------------------------
function el(cls, [x, y], css = {}, html = '') { const e = document.createElement('div'); e.className = 'f2 ' + cls; e.style.left = x + 'px'; e.style.top = y + 'px'; for (const [k, v] of Object.entries(css)) e.style.setProperty(k, v); e.innerHTML = html; L.appendChild(e); return e; }
const run = (e, frames, ms, o = {}) => { const a = e.animate(frames, { duration: ms / sp(), easing: 'ease-out', fill: 'both', ...o, delay: (o.delay || 0) / sp() }); return a.finished.catch(() => {}); };
const gone = e => () => e.remove();
// from one place to another on a bow: it leaves quickly, and whatever it reaches answers (land)
function fly(cls, a, b, { ms = 420, n = 1, gap = 45, bow = 70, size = [1, 1], html = '', css = {}, land = null, spread = 0 } = {}) {
  if (off() || !a || !b) { if (land) land(); return; }
  for (let i = 0; i < n; i++) {
    const s = [a[0] + (Math.random() - 0.5) * spread, a[1] + (Math.random() - 0.5) * spread], e = el(cls, s, css, html), dx = b[0] - s[0], dy = b[1] - s[1], f = [];
    for (let k = 0; k <= 8; k++) { const t = k / 8, u = t * t * (3 - 2 * t); f.push({ transform: `translate(-50%,-50%) translate(${(dx * u).toFixed(1)}px,${(dy * u - bow * Math.sin(Math.PI * u)).toFixed(1)}px) scale(${(size[0] + (size[1] - size[0]) * u).toFixed(2)})`, opacity: t > 0.94 ? 0.6 : 1 }); }
    run(e, f, ms, { delay: i * gap, easing: 'linear' }).then(() => { e.remove(); if (land && i === n - 1) land(); });
  }
}
// something falls off and is gone
function fall(cls, at, css = {}, html = '', dx = 30) { if (off() || !at) return; const e = el(cls, at, css, html), s = Math.random() < 0.5 ? -1 : 1; run(e, [{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(-50%,-50%) translate(${s * dx}px,-14px) rotate(${s * 18}deg)`, opacity: 1, offset: 0.25 }, { transform: `translate(-50%,-50%) translate(${s * dx * 2}px,130px) rotate(${s * 80}deg)`, opacity: 0 }], 620, { easing: 'ease-in' }).then(gone(e)); }
// what was reached jumps once
const knock = (e, k = 1.12, ms = 260) => { if (e && !off()) run(e, [{ transform: 'none' }, { transform: `scale(${k})` }, { transform: 'none' }], ms, { fill: 'none' }); };
const ring = (at, col, r = 60, w = 8, ms = 360) => { if (off() || !at) return; const e = el('ring', at, { '--c': col, '--w': w + 'px', width: 2 * r + 'px', height: 2 * r + 'px' }); run(e, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], ms).then(gone(e)); };
const icon = (n, good) => `<i class="ic ${good ? 'up' : 'down'}" style="-webkit-mask-image:url(img/status/${n}.svg);mask-image:url(img/status/${n}.svg)"></i>`;

// ---- the Lock: the one that ends a fight with no blood ------------------------------------------------------------------
// a chain round the men, one link for each step: the new links close with a thud and one flies to the row. From two short of the tap the
// edges of the picture close in on the man who is held, and stay
const LINK = on => `<svg viewBox="0 0 120 64"><rect x="7" y="7" width="106" height="50" rx="25" fill="none" stroke="#0a0f18" stroke-width="20"/><rect x="7" y="7" width="106" height="50" rx="25" fill="none" stroke="${on ? 'var(--c)' : '#3a465e'}" stroke-width="12"/></svg>`;
function lockUp(e, spot, max) {
  const me = e.w === 'A', col = me ? '#ff5146' : '#9a7cf0', from = e.at - e.n, at = spot(e.w, 'body'), hot = e.at >= max - 2, w = hot ? 150 : 112, g = w * 0.72, x0 = Math.max(490 + w, Math.min(1430 - w - g * (max - 1), at[0] - g * (max - 1) / 2)), y = Math.max(190, at[1] - (hot ? 150 : 120));
  if (!off()) {
    const box = el('chain2', [0, 0], { '--c': col });
    for (let i = 0; i < max; i++) {
      const k = document.createElement('div'), fresh = i >= from && i < e.at; k.className = 'lnk'; k.style.cssText = `left:${x0 + i * g}px;top:${y}px;width:${w}px;`; k.innerHTML = LINK(i < e.at); box.appendChild(k);
      if (fresh) run(k, [{ transform: 'translate(-50%,-50%) translateY(-90px) rotate(40deg) scale(1.7)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.92)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], 300, { delay: 60 + 130 * (i - from), easing: 'ease-in' }).then(() => { ring([x0 + i * g, y], col, hot ? 110 : 80, hot ? 12 : 8); SC.sound('block', 0.35 + 0.1 * i); });
      else k.style.transform = 'translate(-50%,-50%)';
    }
    run(box, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], hot ? 1500 : 1050).then(gone(box));
    for (let i = from; i < e.at; i++) { const row = lockRow(e.w), p = row && row.querySelectorAll('em i')[i]; setTimeout(() => fly('lnk1', [x0 + i * g, y], mid(p), { ms: 380, bow: 20, size: [1, 0.35], html: LINK(1), css: { '--c': col }, land: () => knock(lockRow(e.w), hot ? 1.1 : 1.05) }), (420 + 130 * (i - from)) / sp()); }
  }
  squeeze(me ? e.at : 0, max);
}
// how close he is to tapping stands round the picture for as long as it is true: flat bars, harder at one short of the tap
export function squeeze(n, max) { const k = !F ? 0 : n >= max - 1 ? 2 : n >= max - 2 ? 1 : 0; for (const i of [1, 2]) F.classList.toggle('held' + i, k === i); }
function lockDown(e, max) { const row = lockRow(e.w), P = row ? [...row.querySelectorAll('em i')] : []; for (let i = e.at; i < e.at - e.n; i++) fall('lnk1', mid(P[i]) || [960, 90], { '--c': e.w === 'A' ? '#ff5146' : '#9a7cf0', scale: 0.5 }, LINK(1)); squeeze(e.w === 'A' ? e.at : 0, max); }

// ---- damage -------------------------------------------------------------------------------------------------------------
function impact(e, at) {
  if (off() || !at) return; const z = e.crit ? 'crit' : e.dmg >= 3 ? 'power' : 'jab', px = { jab: 96, power: 150, crit: 220 }[z];
  if (!e.dmg) { ring(at, '#c8d0dc', 50, 10); return; }
  const m = el('imp', at, { width: px + 'px', height: px + 'px' }, `<img src="img/fx/impact_${z}.svg" alt="">`), r = Math.random() * 60 - 30;
  run(m, [{ transform: `translate(-50%,-50%) rotate(${r}deg) scale(.3)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${r}deg) scale(1.1)`, opacity: 1, offset: 0.4 }, { transform: `translate(-50%,-50%) rotate(${r}deg) scale(1.2)`, opacity: 0 }], z === 'jab' ? 240 : 340).then(gone(m));
  if (e.zone === 'head' && z !== 'jab') for (let i = 0; i < 12; i++) { const a = (-60 + Math.random() * 100) * Math.PI / 180, d = 60 + Math.random() * 110, s = e.w === 'A' ? 1 : -1, q = el('drop', at, { scale: 0.5 + Math.random() * 0.7 }, '<img src="img/fx/sweat_drop.svg" alt="">'); run(q, [{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(-50%,-50%) translate(${s * Math.cos(a) * d}px,${Math.sin(a) * d + 30}px)`, opacity: 0 }], 520).then(gone(q)); }
}
// the number flies from where it landed to his bar, and the piece of the bar it took drops off
function drop(w, n, hp, full, at) {
  const b = bar(w); if (!b || !n) return; const r = rect(b), pw = r.w * n / full, left = w === 'A' ? r.x + r.w * hp / full : r.x + r.w - r.w * hp / full - pw, big = n >= 6;
  const piece = off() ? null : el('chunk', [left + pw / 2, r.y + r.h / 2], { width: pw + 'px', height: r.h + 4 + 'px', transform: 'translate(-50%,-50%)' });
  fly('num', at, [left + pw / 2, r.y + r.h / 2], { ms: 360, bow: 40, size: [big ? 1.3 : 0.9, 0.5], html: '-' + n, land: () => { if (piece) piece.remove(); fall('chunk', [left + pw / 2, r.y + r.h / 2], { width: pw + 'px', height: r.h + 4 + 'px' }); knock($(`.man.${side(w)} .nm b`), big ? 1.5 : 1.25); } });
}
// ---- breath: blocks leave the bar for what they paid for, or come into it from where they were won ------------------------
function spend(w, from, n, to) { for (let i = 0; i < Math.min(n, 9); i++) setTimeout(() => fly('blk', mid(pip(w, from - 1 - i)), to || mid(tile()) || [960, 830], { ms: 320, bow: 30, size: [1, 0.6] }), i * 45 / sp()); if (from - n <= 0 && from > 0) empty(w); }
function win(w, from, n, at, lost = false) { for (let i = 0; i < Math.min(Math.abs(n), 9); i++) setTimeout(() => { if (lost) fall('blk bad', mid(pip(w, from - 1 - i))); else fly('blk', at, mid(pip(w, from + i)), { ms: 340, bow: 50, spread: 26, land: () => knock(pip(w, from + i), 1.5, 180) }); }, i * 45 / sp()); if (lost && from + n <= 0 && from > 0) empty(w); }
// no breath left: the next attack cannot be answered
function empty(w) { const b = $(`.man.${side(w)} .br`); if (!b || off()) return; const r = rect(b), e = el('empty', [r.x + r.w / 2, r.y + r.h / 2], { width: r.w + 16 + 'px', height: r.h + 8 + 'px' }); run(e, [0, 1, 0, 1, 0].map(o => ({ opacity: o, transform: 'translate(-50%,-50%)' })), 900, { delay: 320 }).then(gone(e)); }
const AIM = { shot: 'shot', post: 'focus', ride: 'lock', freeroll: 'freehit', brace: 'guard', grip: 'grip', hidden: 'lock', sees: 'eye', crowd: 'grit', centre: 'up', curl: 'guard' };   // set on himself (S626)
const status = (w, ic, good, at) => fly('stf', at, mid(plate(w)), { ms: 460, bow: 50, size: [1.5, 0.5], html: icon(ic, good), land: () => knock(plate(w), 1.12) });
const cards = (w, n, a, b) => fly('cd', a, b, { n: Math.min(n, 6), gap: 60, ms: 340, bow: 40, size: w === 'A' ? [0.5, 1] : [0.8, 0.5] });
// his card or yours is broken: the tile comes apart in two halves
function snapTile(t = tile()) { if (!t || off()) return; const r = rect(t), c = [r.x + r.w / 2, r.y + r.h / 2], pic = t.querySelector('.pic'), bg = pic ? pic.style.backgroundImage : ''; for (const s of [-1, 1]) { const e = el('half', c, { width: r.w + 'px', height: r.h + 'px', 'background-image': bg || 'none', 'clip-path': s < 0 ? 'polygon(0 0,56% 0,44% 100%,0 100%)' : 'polygon(56% 0,100% 0,100% 100%,44% 100%)' }); run(e, [{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: `translate(-50%,-50%) translate(${s * 34}px,46px) rotate(${s * 9}deg)`, opacity: 0 }], 520, { easing: 'ease-in' }).then(gone(e)); } }
// whose turn it is: one flat bar crosses the gap under the men to his side
function sweep(w, thick = 10) { if (off()) return; const e = el('sweep', [960, 803], { height: thick + 'px', background: w === 'A' ? 'var(--you)' : w === 'B' ? 'var(--him)' : 'var(--gold)' }), o = w === 'A' ? 'right' : 'left'; e.style.transformOrigin = o; run(e, [{ transform: 'translate(-50%,-50%) scaleX(0)' }, { transform: 'translate(-50%,-50%) scaleX(1)', offset: 0.45 }, { transform: 'translate(-50%,-50%) scaleX(1)', opacity: 0 }], 620).then(gone(e)); }
const chev = (at, up = 1) => { if (off() || !at) return; for (let i = 0; i < 3; i++) { const e = el('chev', [at[0], at[1] - up * i * 30], { rotate: up > 0 ? '0deg' : '180deg' }); run(e, [{ transform: 'translate(-50%,-50%) translateY(20px)', opacity: 0 }, { transform: 'translate(-50%,-50%)', opacity: 1, offset: 0.5 }, { transform: 'translate(-50%,-50%) translateY(-24px)', opacity: 0 }], 520, { delay: i * 80 }).then(gone(e)); } };
// where the men are: the lit word slides from the old place to the new one (read before and after a redraw)
let place = null;
export function placed() { const e = F && $('.pl span.on'); if (!e) { place = null; return; } const r = rect(e), was = place; place = { ...r, t: e.textContent }; if (!was || was.t === place.t || off()) return; const m = el('slide', [was.x, was.y], { width: was.w + 'px', height: was.h + 'px', background: getComputedStyle(e).backgroundColor }); run(m, [{ left: was.x + 'px', top: was.y + 'px', width: was.w + 'px' }, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px' }], 380, { easing: 'ease-in-out' }).then(() => { m.remove(); knock(e, 1.22); }); }

// ---- what every event looks like ---------------------------------------------------------------------------------------
// c = { s, v (the bars BEFORE the event), spot(w, zone), o (the other man) }; a text = why nothing of its own is needed
let strike = false;   // what he walks through is a strike (a hold or a takedown he lets happen fires nobody up)
export const EVENTS = {
  round: () => sweep(null, 16), turn: e => sweep(e.w), bell: () => { sweep(null, 22); squeeze(0, 6); knock($('#round .clock'), 1.4, 420); },
  play: (e, c) => { strike = ['punch', 'kick', 'knee', 'elbow'].includes(e.kind); if (e.cost) spend(e.w, e.breath + e.cost, e.cost); knock(tile(), 1.12); },
  answer: (e, c) => { spend(e.w, c.v[e.w].breath, e.cost); knock(tile(), 1.1); }, cover: (e, c) => { spend(e.w, c.v[e.w].breath, e.cost, c.spot(e.w, 'head')); ring(c.spot(e.w, 'body'), '#c8d0dc', 90, 8); },
  hit: (e, c) => impact(e, c.spot(c.o, e.zone)), hurt: (e, c) => { if (e.why !== 'hit') impact({ dmg: e.n, zone: e.zone, w: c.o }, c.spot(e.w, e.zone)); drop(e.w, e.n, e.hp, c.s.R.health, c.spot(e.w, e.zone)); },
  stop: (e, c) => { snapTile(); ring(c.spot(e.w, 'body'), e.w === 'A' ? '#5f8fdd' : '#ff6a60', 120, 12, 420); },
  breath: (e, c) => win(e.w, c.v[e.w].breath, e.n, e.why === 'turn' ? c.spot(e.w, 'body') : mid(tile()) || c.spot(e.w, 'body'), e.n < 0 && !['step', 'getup', 'letup', 'break', 'feint', 'cradle', 'card'].includes(e.why)),
  draw: e => cards(e.w, e.n, e.w === 'A' ? [60, 780] : [1880, 330], handAt(e.w)), fetch: e => cards(e.w, 1, e.w === 'A' ? [180, 780] : [1880, 330], handAt(e.w)), return: e => cards(e.w, 1, mid(tile()) || [180, 780], handAt(e.w)), throw: e => cards(e.w, 1, handAt(e.w), [180, 780]),
  snap: (e, c) => { if (e.id) fly('cd', handAt(e.w), c.spot(e.w, 'head'), { ms: 300, land: () => fall('cd', c.spot(e.w, 'head')) }); },
  mark: (e, c) => status(e.w, { dead: 'limping', rock: 'rattled' }[e.k] || 'winded', false, c.spot(e.w, { dead: 'legs', rock: 'head' }[e.k] || 'body')), cut: (e, c) => { if (!e.n) return; for (let i = 0; i < 4; i++) fall('blood', c.spot(e.w, 'head'), {}, '', 10 + 8 * i); status(e.w, 'cut', false, c.spot(e.w, 'head')); }, liver: (e, c) => status(e.w, 'ribs', false, c.spot(e.w, 'body')),
  lock: (e, c) => { if (e.n > 0) lockUp(e, c.spot, c.s.R.lock); else if (e.n < 0) lockDown(e, c.s.R.lock); else ring(mid(lockRow(e.w)), '#c8d0dc', 50, 8); }, tear: () => squeeze(0, 6), pull: (e, c) => fly('cd', handAt(e.w), c.spot(e.w, 'body'), { ms: 320 }),
  shell: (e, c) => { status(e.w, 'guard', true, c.spot(e.w, 'head')); ring(c.spot(e.w, 'head'), '#c8d0dc', 110, 12, 420); }, cradle: (e, c) => status(e.w, 'grip', false, c.spot(e.w, 'body')), uncradle: (e, c) => { fall('stf', c.spot(e.w, 'body'), {}, icon('grip', false)); },
  ground: (e, c) => chev(c.spot(c.o, 'body'), -1), stand: (e, c) => { squeeze(0, 6); chev(c.spot('A', 'body')); chev(c.spot('B', 'body')); }, try: (e, c) => { if (e.cost) spend(e.w, c.v[e.w].breath, e.cost, c.spot(e.w, 'body')); chev(c.spot(e.w, 'body')); }, room: (e, c) => chev(c.spot(e.w, 'body')),
  clinch: (e, c) => { const a = c.spot('A', 'body'), b = c.spot('B', 'body'); ring([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], '#e8c35a', 120, 12, 420); }, free: (e, c) => { const a = c.spot('A', 'body'), b = c.spot('B', 'body'); fall('lnk1', [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], { '--c': '#e8c35a' }, LINK(1)); },
  fence: (e, c) => status(e.w === 'A' ? 'B' : 'A', 'cage', false, c.spot(e.w === 'A' ? 'B' : 'A', 'body')), step: () => knock($('.pl span.on'), 1.2), push: (e, c) => ring(c.spot(e.w, 'body'), '#c8d0dc', 90, 8),
  feint: (e, c) => { if (e.paid) ring(c.spot(e.w, 'head'), '#c8d0dc', 70, 8); else status(c.o, 'freehit', true, c.spot(e.w, 'head')); }, sure: (e, c) => status(e.w, 'freehit', true, mid(tile()) || c.spot(e.w, 'body')), take: (e, c) => { if (!strike || !c.s.R.grit) return; if (e.w === 'A') fly('stf', c.spot(e.w, 'head'), handAt('A'), { ms: 520, bow: -40, size: [1.6, 0.8], html: icon('grit', true) }); else status(e.w, 'grit', true, c.spot(e.w, 'head')); },
  fooled: () => snapTile(), late: () => snapTile(), wait: (e, c) => status(e.w, 'return', true, c.spot(e.w, 'body')), matreturn: (e, c) => chev(c.spot(e.w, 'body'), -1), read: e => { const h = $('#his'); if (h) knock(h, 1.05); else status(e.w, 'eye', true, mid(tile()) || [960, 830]); },
  rhythm: (e, c) => status(e.w, 'combo', true, mid(tile()) || c.spot(e.w, 'body')), feinthigh: (e, c) => status(e.w, 'opening', true, c.spot(c.o, 'body')), fold: (e, c) => status(e.w, 'pushed', false, c.spot(e.w, 'body')),
  jam: (e, c) => status(e.w, 'pushed', false, c.spot(e.w, 'legs')), aim: (e, c) => (AIM[e.k] ? status(e.w, AIM[e.k], true, c.spot(e.w, 'body')) : status(e.w, e.k === 'chop' ? 'chopped' : e.k === 'skip' ? 'focus' : 'opening', true, c.spot(e.k === 'skip' ? e.w : c.o, e.k === 'chop' ? 'legs' : 'head'))),
  load: (e, c) => status(e.w, 'shot', true, handAt(e.w)), burn: (e, c) => status(e.w, 'breath', true, handAt(e.w)), fewer: (e, c) => status(e.w, 'cards', false, c.spot(e.w, 'body')),
  knock: (e, c) => fly('cd', handAt(e.w), c.spot(e.w, 'head'), { ms: 300, land: () => fall('cd', c.spot(e.w, 'head')) }),
  dealdef: e => !e.held && cards(e.w, e.n, e.w === 'A' ? [60, 780] : [1880, 330], handAt(e.w)), reshuffle: e => cards(e.w, 3, [180, 780], [60, 780]), counter: (e, c) => ring(c.spot(e.ok ? c.o : e.w, 'head'), e.w === 'A' ? '#5f8fdd' : '#ff6a60', 120, 12, 420),
  ring: (e, c) => status(e.w, 'cage', false, c.spot(e.w, 'body')), bait: (e, c) => status(e.w, 'guard', true, c.spot(e.w, 'head')),
  stumble: (e, c) => status(e.w, 'rattled', false, c.spot(e.w, 'head')), down: (e, c) => { const was = SC.speed; if (off()) return; SC.speed = was * 0.35; setTimeout(() => { SC.speed = was; }, 520); ring(c.spot(e.w, 'head'), '#ff5146', 190, 18, 620); knock($(`.man.${side(e.w)} .pt`), 1.3, 420); },
  over: () => squeeze(0, 6), end: 'the sweep of the next turn says it',
};
// app.mjs show() calls this once for every event, after the bars are drawn; was = the bars before it
export function link(e, s, was, spot) { const f = EVENTS[e.t]; if (typeof f !== 'function' || !F) return; const o = e.w === 'A' ? 'B' : 'A'; try { f(e, { s, v: was, spot, o }); } catch (x) { console.error('fx2 ' + e.t, x); } }
