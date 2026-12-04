/* NARRATE4 (S597) - the web fight page's strip pictures and the holo badge, kept out of fight4.html (500-line rule).
   snapRing: the pair frame the ring is showing (both men, the real picture or the two one-man layers) as a small copy for a
   strip tile - owner 3 Dec on the strip: "need to show action reaction from both fighters". pairTiles puts the copy taken at
   each beat's contact into its tile. holoC: the .exe look since HUDC2 - a full holo figure (~130 px) with the HEAD and BODY
   rings BESIDE it, nothing written on the figure, the hurt part lit (owner 3 Dec: "where is the holo ?"). */
import { holoFig } from './f4_holo.js';   /* HOLOFIX1: our holo picture on the plate */

/* the ring box: 410 px, translate(1431.5, 141) scale(-2.3) on the 1920 stage. A tile shows stage x 600..1320, y 300..(300 + h / s) */
const RX = 1431.5, RY = 141, RS = 2.3, CX = 960, TOP = 318, SPAN = 560;
export function snapRing(ring) {
  const imgs = [...ring.querySelectorAll('img')].filter((i) => (i.classList.contains('lay') ? i.style.display === 'block' : i.style.visibility !== 'hidden') && i.getAttribute('src'));
  return imgs.map((i) => ({ src: i.getAttribute('src'), tr: i.style.translate || '', wide: i.classList.contains('wide') }));
}
export function snapHTML(list, w) { if (!list || !list.length) return '';
  const s = w / SPAN, x = (RX - (CX - SPAN / 2)) * s, y = (RY - TOP) * s;
  return '<div class="pr" style="transform:translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (-RS * s).toFixed(4) + ',' + (RS * s).toFixed(4) + ')">'
    + list.map((p) => '<img src="' + p.src + '" alt="" draggable="false"' + (p.wide ? ' class="wide"' : '') + (p.tr ? ' style="translate:' + p.tr + '"' : '') + '>').join('') + '</div>'; }
/* every tile whose first line names a beat we have a picture of gets the pair picture instead of the card painting */
export function pairTiles(beats, pics, keyOf, names) {
  for (const bt of beats.querySelectorAll('.bt')) { const o = bt.querySelector('.o .lc h4'), oc = o && o.closest('.lc'); if (o && names && !o.querySelector('.nm')) { const k = oc.classList.contains('me') ? 'me' : 'he'; o.insertAdjacentHTML('afterbegin', '<span class="nm ' + k + '">' + names[k] + '</span>'); } const lc = bt.querySelector('.lc[data-tip]'), p = lc && pics.get(keyOf(lc.getAttribute('data-tip'))), pic = bt.querySelector('.pic');
    for (const s of bt.querySelectorAll('.o .same')) s.textContent = s.textContent.replace(/^the same /, '');   /* his one pick, said once per tile */
    for (const b of bt.querySelectorAll('.lc .bs')) b.textContent = b.textContent.replace(/^crit: /, '').replace(/needed (\d+) or less/, 'needs ≤$1');   /* the roll line fits the tile */
    for (const b of bt.querySelectorAll('.lc .bs')) { const c = b.closest('.lc'), t = b.textContent.trim(); if (t && c && !(c.dataset.tip || '').includes(t)) c.dataset.tip = (c.dataset.tip ? c.dataset.tip + '<br>' : '') + t; }   /* NARRATE6: the roll / cover line is shown on hover (the tile keeps the 26 px outcome word) */
    if (!pic || !p) continue; const w = pic.clientWidth || 220; pic.classList.add('pair'); pic.innerHTML = '<div class="pc0">' + snapHTML(p, w) + '</div>'; } }

/* the holo figure: OUR HOLO (HOLOFIX1, owner: "fix the holo everywhere"): the muscle picture (f4_holo.js holoFig, ~132 px), the
   part he is hurt in lit red through its mask, a fresh hit (cH / cB: what this exchange just took) flashes that part white; the
   numbers stay in the two rings beside it. No drawn figure, no blur. sex: 'f' for a woman (holo_f). */
/* KICKFIGHT2 (S597): lg = { v, max, hurt, more } in a kickboxing bout - a third ring, LEGS, under BODY (the legs of our holo lit red when
   hurt; nothing redrawn), "1 MORE" under it when one more low kick hurts them. */
export function holoC(k, col, head, hmax, body, bmax, hurtH, hurtB, cH = 0, cB = 0, sex = 'm', lg = null) {
  const fig = holoFig({ sex, h: 132, cls: 'fig', lit: { head: hurtH ? 'red' : '', body: hurtB ? 'red' : '', legs: lg && lg.hurt ? 'red' : lg && lg.more ? 'amber' : '' }, flash: cH ? 'head' : cB ? 'body' : '' });
  const ring = (cls, v, max, hurt, c, tip) => { const f = Math.max(0, Math.min(1, v / max)), r = 21, L = 2 * Math.PI * r;
    return '<div class="rg ' + cls + (hurt ? ' hurt' : '') + '"><svg viewBox="0 0 50 50" width="50" height="50"><circle cx="25" cy="25" r="' + r + '" fill="#05070cd9" stroke="#ffffff26" stroke-width="5"/>'
      + '<circle cx="25" cy="25" r="' + r + '" fill="none" stroke="' + (hurt ? '#ff4d4d' : c) + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + (L * f).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 25 25)"/></svg><b>' + v + '</b><i>' + tip + '</i></div>'; };
  return fig + ring('rh', head, hmax, hurtH, col, 'HEAD') + ring('rb', body, bmax, hurtB, col, 'BODY') + (lg ? ring('rl' + (lg.more && !lg.hurt ? ' more' : ''), Math.max(0, lg.v), lg.max, lg.hurt, col, lg.hurt ? 'HURT' : lg.more ? '1 MORE' : 'LEGS') : '');
}
