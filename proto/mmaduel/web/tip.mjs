// MMAWEB1: our own hover panel (never the browser's title tooltip). An element with data-tip="<key>" asks tipFor(key)
// for { title, rows: [[label, value, cls]], foot }. The panel sits beside what is hovered, clamped to the 1920x1080 frame,
// and never over the men in the middle of the stage.
import { statusUrl } from './showdata.mjs';   // MMAART2: the status icon in its tip
let box = null, provider = () => null, frame = null;
const MEN = { x0: 600, x1: 1320, y0: 160, y1: 640 }; // design coordinates of the space the men use
export function initTips(frameEl, tipFor) {
  frame = frameEl; provider = tipFor;
  box = document.createElement('div'); box.className = 'tip'; box.style.display = 'none'; frame.appendChild(box);
  frame.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-tip]');
    if (!t) { box.style.display = 'none'; return; }
    show(t);
  });
  frame.addEventListener('mouseleave', () => { box.style.display = 'none'; });
}
export function hideTip() { if (box) box.style.display = 'none'; }
function scaleOf() { const m = /scale\(([\d.]+)\)/.exec(frame.style.transform || ''); return m ? +m[1] : 1; }
function show(t) {
  const d = provider(t.dataset.tip, t);
  if (!d) { box.style.display = 'none'; return; }
  const ic = /^res:/.test(t.dataset.tip) ? statusUrl(t.dataset.tip.slice(4)) : null;
  box.innerHTML = '<div class="tt">' + (ic ? '<i class="sic big" style="--ic:url(' + ic + ')"></i>' : '') + d.title + '</div>' + (d.rows || []).map((r) => '<div class="tr"><span>' + r[0] + '</span><b class="' + (r[2] || '') + '">' + r[1] + '</b></div>').join('') + (d.foot ? '<div class="tf">' + d.foot + '</div>' : '');
  box.style.display = 'block';
  const k = scaleOf(), fr = frame.getBoundingClientRect(), r = t.getBoundingClientRect();
  const x0 = (r.left - fr.left) / k, y0 = (r.top - fr.top) / k, w = r.width / k, h = r.height / k;
  const bw = box.offsetWidth, bh = box.offsetHeight;
  let x = x0 + w / 2 - bw / 2, y = y0 - bh - 12;
  if (y < 8) y = y0 + h + 12;
  x = Math.max(8, Math.min(1920 - bw - 8, x)); y = Math.max(8, Math.min(1080 - bh - 8, y));
  // never over the men: slide to the side of the stage middle
  if (x < MEN.x1 && x + bw > MEN.x0 && y < MEN.y1 && y + bh > MEN.y0) x = x0 + w / 2 < 960 ? Math.max(8, MEN.x0 - bw - 8) : MEN.x1 + 8;
  box.style.left = x + 'px'; box.style.top = y + 'px';
}
