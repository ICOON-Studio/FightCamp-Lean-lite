/* GROUND1 (S601) - THE FIGHTERS STAND ON THE CANVAS: a contact shadow under every boot on the web fight page.
   Owner, 5 Dec 2026, under the beat-screen drawing: "i see fighters shadow form their feet they are still look like they float".
   The page drew no shadow at all (the .exe has had them since THINKLIFE2, scripts/ui/fight4/Fight4Shadows.gd). This is that
   layer's twin, from the SAME table: f4_feet_data.js is made by tools/pics2d_life_feet.py --js from the page's own pictures,
   the way the .exe's Fight4FeetData.gd is made from assets/fight4 (proto/twohands/tools/ground1_check.mjs fails when the two
   disagree on a picture both have, or when the shapes below differ from Fight4Shadows.gd).
   Each boot gets a tight dark ellipse a little wider than the boot, centred on the sole line - its top half hidden under the
   boot, the bottom half on the canvas in front of it (the .exe's radial fall-off: 100% / 75% at 55% / 0 at the edge). A boot that rises keeps its shadow where it stood; the shadow shrinks and fades. No
   glow, no blur. The layer is the first child of #ring: under the men, over the ring (and the effects, z-index 1).
   Every picture of #ring (the pair picture #aimg, the one-man layers #layb / #layr) is mirrored by #ring's own transform, so a
   shadow box takes the picture's own box and translate and is mirrored with it: the offset to its boot is 0 by construction. */
const PIC = 480, SH_W = 0.62, SH_H = 0.32, SH_MIN = 3, SH_UP = 0.5, LIFT_U = 28, ALPHA = 0.62;   /* = tools/pics2d_life_feet.py shadow() */
let FEET = null;
export const feetReady = import('./f4_feet_data.js').then((m) => { FEET = m.FEET; draw(); return FEET; }).catch(() => null);
/* one boot's shadow in table units: [centre x, top, height, half width, alpha] */
export function shadowOf(x, w, g, l) { const lift = Math.min(1, Math.max(0, l / LIFT_U)), hw = w * SH_W * (1 - 0.35 * lift), hh = Math.max(SH_MIN, hw * SH_H);
  return [x, g - hh * SH_UP, hh, hw, ALPHA * (1 - 0.55 * lift)]; }
/* GROUND1 item 3 - the man's own soft core shadow (kept: with the boot shadows alone the guard still read as floating; side by side in
   docs/GROUND1_RESULT.md). Each man's PLANTED boots (a pair picture holds both men: split at the widest gap between boots - always
   when 3+ boots are planted, else only when the gap is over CORE_SPLIT units; a one-man layer is one man), one wide faint ellipse from his outer boot to his outer boot (+ CORE_PAD),
   CORE_UP of its height above his lowest sole (between his boots, never lower than their own shadows). [left x, top, height, width] in table units. Fight4Shadows.gd draws the same. */
const CORE_PAD = 14, CORE_H = 0.16, CORE_UP = 0.7, CORE_A = 0.28, CORE_SPLIT = 90;
export function coresOf(rows, one) { const p = rows.filter((b) => !b[3]).sort((a, b) => a[0] - b[0]); if (p.length < 2) return [];
  let cut = -1, gmax = 0; for (let i = 1; i < p.length; i++) { const g = p[i][0] - p[i - 1][0]; if (g > gmax) { gmax = g; cut = i; } }
  return (one || (gmax < CORE_SPLIT && p.length < 3) ? [p] : [p.slice(0, cut), p.slice(cut)]).filter((m) => m.length).map((m) => { const x0 = Math.min(...m.map((b) => b[0] - b[1] / 2)) - CORE_PAD, x1 = Math.max(...m.map((b) => b[0] + b[1] / 2)) + CORE_PAD, g = Math.max(...m.map((b) => b[2])), hh = (x1 - x0) / 2 * CORE_H;
    return [x0, g - hh * CORE_UP, hh, x1 - x0]; }); }
/* the table row of a picture path: img/anim/<run>_<k>.webp -> FEET[run][k]; img/layers/<run>_<k>.webp -> FEET['layers/' + run][k] */
export function rowOf(src, feet) { const m = /img\/(anim|layers)\/([^/?#]+)_(\d+)\.webp/.exec(src || ''), t = feet || FEET; if (!m || !t) return null;
  const r = t[(m[1] === 'layers' ? 'layers/' : '') + m[2]]; const s = r && r[+m[3]]; if (s == null) return null;
  return s.split(';').filter(Boolean).map((b) => b.split(',').map(Number)); }
const OFF = /[?&]shadows=0\b/.test(location.search), CORE = !/[?&]core=0\b/.test(location.search);   /* ?core=0: the boot shadows alone (item 3's comparison) */   /* the before stills only: the page as it was (no shadows, the HUD where it was) */
const ring = OFF ? null : document.getElementById('ring'), css = document.createElement('style');
css.textContent = '#f4sh{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}#f4sh i{position:absolute;display:block;border-radius:50%;pointer-events:none}';
/* NOTHING OVER THE BOOTS (GROUND1 item 4; owner S562 "do not put text or anything near the fighters"). The sweep of every picture
   the page draws (docs/ground1/ground1_sweep.py) puts the lowest sole or shadow at y 870 of the 1920 x 1080 stage, the men's
   boots between x 482 and 1395 (the 720 px low kick reaches x 153 at y < 790). Before this the hand's header and its legend
   sat at y 777-797 across x 466-1340 (over the red man's boots), the cards' tops at 843 and the dark fade from 740 (over every
   boot), and the exchange lane's title at 808. The HUD moves, never the men: the header and the legend go to the empty right
   corner above the hand (x 1254-1894, y 778-870: they show only while he picks or answers, when the men stand in their guard
   loop - x 591-1221); the hand, the exchange lane and the fade start at FLOOR 872 and the hand and the
   lane are drawn at 0.873 so they still end on the screen (236 -> 206 px cards; 189 px under a grouped hand's column tags). */
if (!OFF) css.textContent += '#ans{top:858px!important;bottom:auto!important}#ans>.row{margin-top:0!important;zoom:.873}#cdpile{zoom:.873}'
  + '#q{position:absolute!important;right:0;top:-80px;width:640px;white-space:normal!important;text-align:right;line-height:1.15;overflow:visible!important}'
  + '#q .cfleg{display:flex!important;margin:6px 0 0 auto!important;width:max-content}'
  + '#ans>.row:has(.ztag){zoom:.8;margin-top:26px!important}'   /* a grouped hand (kicks, MMA) has its HEAD / BODY / LEGS tags 20 px over the cards: cards from 890 */
  + /* zoom scales an element's own top / left too: #last at 1104 x .79 = 872, 38 x .79 = 30 */ '#fade{top:872px!important}#last{top:1104px!important;left:38px!important;right:38px!important;zoom:.79}#rslane{top:872px!important;height:208px!important}';
document.head.appendChild(css);
let lay = null; const pool = []; let drawn = [];
const vis = (e) => e && e.getAttribute('src') && e.style.display !== 'none' && e.style.visibility !== 'hidden' && getComputedStyle(e).display !== 'none';
function tr(e) { const v = (e.style.translate || '').trim().split(/\s+/).map(parseFloat); return [v[0] || 0, v[1] || 0]; }
function draw() {
  if (!ring) return; if (!lay || !lay.isConnected) { lay = document.createElement('div'); lay.id = 'f4sh'; ring.insertBefore(lay, ring.firstChild); }
  else if (ring.firstChild !== lay) ring.insertBefore(lay, ring.firstChild);
  drawn = []; let n = 0;
  if (FEET) for (const e of ring.querySelectorAll('img')) { if (!vis(e)) continue; const rows = rowOf(e.getAttribute('src')); if (!rows) continue;
    const wide = e.classList.contains('wide'), left = e.offsetLeft || (wide ? -205 : 0), u = (e.complete && e.naturalHeight ? e.offsetHeight : 410) / PIC, [tx, ty] = tr(e);   /* #ring img: 410 wide (a wide one 820, from -205); the table is in 480 units of its height */
    for (const [x, w, g, l] of rows) { const [cx, top, hh, hw, a] = shadowOf(x, w, g, l); const d = pool[n] || (pool[n] = document.createElement('i')); if (d.parentNode !== lay) lay.appendChild(d);
      d.style.cssText = `left:${(left + (cx - hw) * u + tx).toFixed(2)}px;top:${(top * u + ty).toFixed(2)}px;width:${(2 * hw * u).toFixed(2)}px;height:${(hh * u).toFixed(2)}px;`
        + `background:radial-gradient(closest-side,rgba(0,0,0,${a.toFixed(3)}) 0,rgba(0,0,0,${(a * 0.75).toFixed(3)}) 55%,rgba(0,0,0,0) 100%)`;
      d.style.display = 'block'; drawn.push({ img: e.id || e.className, src: e.getAttribute('src'), boot: [x, w, g, l], u, el: d, ring: [left + x * u + tx, g * u + ty] }); n++; } }
  if (CORE && FEET) for (const e of ring.querySelectorAll('img')) { if (!vis(e)) continue; const rows = rowOf(e.getAttribute('src')); if (!rows) continue;
    const left = e.offsetLeft || (e.classList.contains('wide') ? -205 : 0), u = (e.complete && e.naturalHeight ? e.offsetHeight : 410) / PIC, [tx, ty] = tr(e);
    for (const [x0, top, hh, w] of coresOf(rows, /\/layers\//.test(e.getAttribute('src')))) { const d = pool[n] || (pool[n] = document.createElement('i')); lay.insertBefore(d, lay.firstChild);   /* under the boots' own */
      drawn.push({ core: 1, src: e.getAttribute('src'), el: d });
      d.style.cssText = `left:${(left + x0 * u + tx).toFixed(2)}px;top:${(top * u + ty).toFixed(2)}px;width:${(w * u).toFixed(2)}px;height:${(hh * u).toFixed(2)}px;`
        + `background:radial-gradient(closest-side,rgba(0,0,0,${CORE_A}) 0,rgba(0,0,0,${(CORE_A * 0.65).toFixed(3)}) 60%,rgba(0,0,0,0) 100%);display:block`; n++; } }
  for (let i = n; i < pool.length; i++) pool[i].style.display = 'none';
}
if (ring) { ring.addEventListener('load', draw, true); new MutationObserver((ms) => { if (ms.some((m) => !(lay && lay.contains(m.target)))) draw(); }).observe(ring, { subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'style', 'class'] }); draw(); }
/* read by the checks (ground1_check's page pass): each boot drawn, in screen px - its centre and sole from the table, and its shadow's box */
window.f4Shadows = () => { if (!ring) return []; const R = ring.getBoundingClientRect(), k = R.width / 410, toS = ([x, y]) => [R.right - x * k, R.top + y * k];   /* #ring is mirrored */
  return drawn.filter((d) => d.el.style.display !== 'none').map((d) => { const s = d.el.getBoundingClientRect(); if (d.core) return { core: 1, src: d.src.split('/').pop(), shadow: [+s.left.toFixed(1), +s.top.toFixed(1), +s.right.toFixed(1), +s.bottom.toFixed(1)] };
    const [bx, by] = toS(d.ring), u = d.u * k;
    return { src: d.src.split('/').pop(), lift: d.boot[3], boot: [+bx.toFixed(1), +by.toFixed(1), +(d.boot[1] * u).toFixed(1)], shadow: [+s.left.toFixed(1), +s.top.toFixed(1), +s.right.toFixed(1), +s.bottom.toFixed(1)] }; }); };
