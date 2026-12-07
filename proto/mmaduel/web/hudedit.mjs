// S607 HUD editor (owner: "make our hud editable so i can drag, move, resize things"). EDIT HUD (button bottom right, or key E)
// puts a box on every HUD piece: drag it to move, pull an edge or corner to resize, mouse wheel (or + / -) to scale its
// contents, H hides / shows it, arrows nudge (Shift 10 px). Every change is saved at once: in this browser (localStorage) and,
// through the page server, to hud_layout.json beside this file - the same file the Godot fight screen reads (MMAPORT3).
// Layout coordinates are the 1920x1080 frame's, absolute (not the parent box's), so another program can use them as they are.
export const PIECES = [
  ['pYou', 'YOUR PANEL'], ['mid', 'ROUND BOX'], ['pHim', 'HIS PANEL'], ['badge', 'POSITION'], ['flog', 'FIGHT LOG'],
  ['hdr', 'TURN LINE'], ['left', 'CHOICES PANEL'], ['rows', 'THE STRIP'], ['right', 'GO PANEL'],
];
const KEY = 'pc_hud_layout_v1', FILE = 'hud_layout.json', POST = '/mmaduel/hud_layout', GRID = 4, MIN = 40;
let frame = null, layer = null, bar = null, on = false, sel = null, snap = true, L = { version: 1, frame: [1920, 1080], pieces: {} };
let saveNote = '', saveTimer = null;
const EDIT_AT_START = new URLSearchParams(location.search).has('edit');   // read now: the page rewrites its address after boot
const $id = (id) => document.getElementById(id);
const scaleOf = () => { const m = /scale\(([\d.]+)\)/.exec(frame.style.transform || ''); return m ? +m[1] : 1; };
const sn = (v, free) => (snap && !free ? Math.round(v / GRID) * GRID : Math.round(v));
// The parent box's place in the frame (#top 0,0 / #stagebox 0,150 / #board 0,640).
function parentOff(el) { let x = 0, y = 0, p = el.offsetParent; while (p && p !== frame) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent; } return [x, y]; }
// Where a piece is now, in frame coordinates (scale not included in w / h: those are the box before its scale).
function rectOf(id) { const el = $id(id), [px, py] = parentOff(el); return { x: px + el.offsetLeft, y: py + el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }

const DEFAULTS = {};
function applyPiece(id) {
  const el = $id(id), p = L.pieces[id];
  if (!el) return;
  if (!p) { el.style.cssText = el.dataset.css0 || ''; return; }
  if (el.dataset.css0 == null) el.dataset.css0 = el.style.cssText;
  const [px, py] = parentOff(el);
  Object.assign(el.style, { left: (p.x - px) + 'px', top: (p.y - py) + 'px', right: 'auto', bottom: 'auto', width: p.w + 'px', height: p.h + 'px',
    transform: p.s && p.s !== 1 ? 'scale(' + p.s + ')' : '', transformOrigin: '0 0', display: p.hidden ? 'none' : '', boxSizing: 'border-box' });
}
function applyAll() { for (const [id] of PIECES) applyPiece(id); }

export async function initHudEdit(frameEl) {
  frame = frameEl;
  for (const [id] of PIECES) { const el = $id(id); if (el) { el.dataset.css0 = el.style.cssText; DEFAULTS[id] = rectOf(id); } }
  let got = null;
  try { const r = await fetch(FILE, { cache: 'no-store' }); if (r.ok) got = await r.json(); } catch (e) { /* no file yet */ }
  try { const loc = JSON.parse(localStorage.getItem(KEY) || 'null'); if (loc && (!got || (loc.saved || 0) > (got.saved || 0))) got = loc; } catch (e) { /* ignore */ }
  if (got && got.pieces) L = { version: 1, frame: [1920, 1080], pieces: got.pieces, saved: got.saved || 0 };
  applyAll();
  // S607 owner: "the edit hud should be an option in the settings" - no button on the fight screen; Settings opens it (and E).
  addEventListener('keydown', onKey, true);
  if (EDIT_AT_START) toggle(true);
  window.HUD = { layout: () => JSON.parse(JSON.stringify(L)), toggle, reset: resetAll };
}

export const hudEditOn = () => on;
export function setHudEdit(v) { toggle(!!v); }
export function resetHudLayout() { resetAll(); }
function toggle(force) {
  on = force != null ? force : !on;
  frame.classList.toggle('hudedit', on);
  if (on) build(); else { if (layer) layer.remove(); if (bar) bar.remove(); layer = bar = null; sel = null; }
}

function build() {
  layer = document.createElement('div'); layer.id = 'hudLayer'; frame.appendChild(layer);
  bar = document.createElement('div'); bar.id = 'hudBar'; frame.appendChild(bar);
  layer.addEventListener('pointerdown', onDown);
  layer.addEventListener('wheel', onWheel, { passive: false });
  layer.addEventListener('click', (e) => e.stopPropagation());
  bar.addEventListener('click', onBar);
  draw();
}

function draw() {
  if (!on) return;
  layer.innerHTML = PIECES.map(([id, name]) => {
    const el = $id(id); if (!el) return '';
    const p = L.pieces[id], hid = p && p.hidden, s = (p && p.s) || 1;
    const r = hid ? (p || DEFAULTS[id]) : rectOf(id), w = r.w * s, h = r.h * s;
    const hs = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map((d) => '<i class="hh ' + d + '" data-h="' + d + '"></i>').join('');
    return '<div class="hbox' + (id === sel ? ' sel' : '') + (hid ? ' hid' : '') + (p ? ' moved' : '') + '" data-id="' + id + '" style="left:' + r.x + 'px;top:' + r.y + 'px;width:' + w + 'px;height:' + h + 'px">'
      + '<b>' + name + (hid ? ' (HIDDEN)' : '') + '</b>' + (id === sel ? '<em>' + Math.round(r.x) + ', ' + Math.round(r.y) + ' · ' + Math.round(r.w) + ' x ' + Math.round(r.h) + (s !== 1 ? ' · ' + Math.round(s * 100) + '%' : '') + '</em>' : '') + hs + '</div>';
  }).join('');
  const name = sel ? PIECES.find((x) => x[0] === sel)[1] : '';
  const sr = sel ? rectOf(sel) : null;
  bar.classList.toggle('low', !!sr && sr.y < 200);   // the bar moves out of the way of the piece being edited
  bar.innerHTML = '<span class="ht">EDIT HUD</span><span class="hi">' + (sel ? '<b>' + name + '</b> · drag to move · edges to resize · wheel to scale · arrows nudge' : 'click a box to pick it · drag to move · edges and corners resize') + '</span>'
    + (sel ? '<span class="hb" data-a="hide">' + (L.pieces[sel] && L.pieces[sel].hidden ? 'SHOW' : 'HIDE') + '</span><span class="hb" data-a="one">RESET THIS</span>' : '')
    + '<span class="hb' + (snap ? ' on' : '') + '" data-a="snap">SNAP ' + (snap ? 'ON' : 'OFF') + '</span><span class="hb" data-a="all">RESET ALL</span><span class="hb" data-a="copy">COPY</span><span class="hb go" data-a="done">DONE</span>'
    + '<span class="hs">' + saveNote + '</span>';
}

function piece(id) { if (!L.pieces[id]) { const r = rectOf(id); L.pieces[id] = { x: r.x, y: r.y, w: r.w, h: r.h, s: 1, hidden: false }; } return L.pieces[id]; }

let drag = null;
function onDown(e) {
  const box = e.target.closest('.hbox'); if (!box) { sel = null; draw(); return; }
  e.preventDefault(); e.stopPropagation();
  const id = box.dataset.id, h = e.target.dataset.h || '', p = piece(id);
  sel = id; drag = { id, h, sx: e.clientX, sy: e.clientY, o: { ...p }, k: scaleOf() };
  layer.setPointerCapture(e.pointerId);
  layer.onpointermove = onMove; layer.onpointerup = layer.onpointercancel = () => { drag = null; layer.onpointermove = null; save(); draw(); };
  draw();
}
function onMove(e) {
  if (!drag) return;
  const p = L.pieces[drag.id], o = drag.o, dx = (e.clientX - drag.sx) / drag.k, dy = (e.clientY - drag.sy) / drag.k, free = e.altKey, s = o.s || 1;
  if (!drag.h) { p.x = sn(o.x + dx, free); p.y = sn(o.y + dy, free); }
  else {
    if (drag.h.includes('e')) p.w = Math.max(MIN, sn(o.w + dx / s, free));
    if (drag.h.includes('s')) p.h = Math.max(MIN, sn(o.h + dy / s, free));
    if (drag.h.includes('w')) { const w = Math.max(MIN, sn(o.w - dx / s, free)); p.x = o.x + (o.w - w) * s; p.w = w; }
    if (drag.h.includes('n')) { const h = Math.max(MIN, sn(o.h - dy / s, free)); p.y = o.y + (o.h - h) * s; p.h = h; }
  }
  p.x = Math.max(-p.w * s + MIN, Math.min(1920 - MIN, p.x)); p.y = Math.max(-p.h * s + MIN, Math.min(1080 - MIN, p.y));
  applyPiece(drag.id); draw();
}
function scaleBy(id, f) { const p = piece(id); p.s = Math.max(0.4, Math.min(2.5, Math.round(((p.s || 1) * f) * 100) / 100)); applyPiece(id); save(); draw(); }
function onWheel(e) {
  const box = e.target.closest('.hbox'); if (!box) return;
  e.preventDefault(); sel = box.dataset.id; scaleBy(sel, e.deltaY < 0 ? 1.05 : 1 / 1.05);
}
function onKey(e) {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (e.code === 'KeyE' && !e.ctrlKey && !e.metaKey) { e.stopPropagation(); toggle(); return; }
  if (!on) return;
  e.stopPropagation();
  if (e.code === 'Escape') { if (sel) { sel = null; draw(); } else toggle(false); return; }
  if (!sel) return;
  const p = piece(sel), n = e.shiftKey ? 10 : 1;
  const mv = { ArrowLeft: [-n, 0], ArrowRight: [n, 0], ArrowUp: [0, -n], ArrowDown: [0, n] }[e.code];
  if (mv) { e.preventDefault(); p.x += mv[0]; p.y += mv[1]; applyPiece(sel); save(); draw(); return; }
  if (e.key === '+' || e.key === '=') return scaleBy(sel, 1.05);
  if (e.key === '-') return scaleBy(sel, 1 / 1.05);
  if (e.code === 'KeyH') { p.hidden = !p.hidden; applyPiece(sel); save(); draw(); }
  if (e.code === 'Delete' || e.code === 'Backspace') { delete L.pieces[sel]; applyPiece(sel); save(); draw(); }
}
function resetAll() { L.pieces = {}; applyAll(); save(); draw(); }
async function onBar(e) {
  e.stopPropagation();
  const a = e.target.closest('[data-a]'); if (!a) return;
  const act = a.dataset.a;
  if (act === 'done') { toggle(false); frame.dispatchEvent(new CustomEvent('hudedit-done')); return; }
  if (act === 'snap') snap = !snap;
  if (act === 'all' && confirm('Put every HUD piece back where it started?')) return resetAll();
  if (act === 'one' && sel) { delete L.pieces[sel]; applyPiece(sel); save(); }
  if (act === 'hide' && sel) { const p = piece(sel); p.hidden = !p.hidden; applyPiece(sel); save(); }
  if (act === 'copy') { try { await navigator.clipboard.writeText(JSON.stringify(L, null, 1)); saveNote = 'COPIED'; } catch (err) { saveNote = 'COPY FAILED'; } }
  draw();
}

function save() {
  L.saved = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { /* private mode */ }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const r = await fetch(POST, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(L, null, 1) });
      saveNote = r.ok ? 'SAVED' : 'SAVED IN THIS BROWSER ONLY';
    } catch (err) { saveNote = 'SAVED IN THIS BROWSER ONLY'; }
    draw();
  }, 300);
}
