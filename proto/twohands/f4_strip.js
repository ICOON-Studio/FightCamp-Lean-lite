/* NARRATE4 (S597) - the web fight page's strip pictures and the holo badge, kept out of fight4.html (500-line rule).
   snapRing: the pair frame the ring is showing (both men, the real picture or the two one-man layers) as a small copy for a
   strip tile - owner 3 Dec on the strip: "need to show action reaction from both fighters". pairTiles puts the copy taken at
   each beat's contact into its tile. holoC: the .exe look since HUDC2 - a full holo figure (~130 px) with the HEAD and BODY
   rings BESIDE it, nothing written on the figure, the hurt part lit (owner 3 Dec: "where is the holo ?"). */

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

/* the holo figure: head, neck, a torso to the hips, arms and legs; head and torso fill to what is left (white = what this
   exchange just took, draining), the hurt part glows red; the two rings beside it carry the numbers */
export function holoC(k, col, head, hmax, body, bmax, hurtH, hurtB, cH = 0, cB = 0) {
  const id = 'hc' + k, HC = hurtH ? '#ff4d4d' : col, BC = hurtB ? '#ff4d4d' : col;
  const fill = (frac, top, bot, c, op) => { const y = bot - (bot - top) * Math.max(0, Math.min(1, frac)); return '<rect x="0" y="' + y.toFixed(1) + '" width="80" height="' + (bot - y).toFixed(1) + '" fill="' + c + '" opacity="' + op + '"/>'; };
  const torso = 'M21 31 Q39 26 57 31 L54 52 Q52 62 50 72 L28 72 Q26 62 24 52 Z', st = (c, w = 2) => 'stroke="' + c + '" stroke-width="' + w + '" fill="none"'   /* HUDC6 (no glow): no blur */;
  const fig = '<svg class="fig" viewBox="0 0 78 132" width="78" height="132"><defs><clipPath id="h' + id + '"><circle cx="39" cy="15" r="11"/></clipPath><clipPath id="b' + id + '"><path d="' + torso + '"/></clipPath>'
    + '<filter id="g' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
    + '<g clip-path="url(#h' + id + ')"><rect width="80" height="30" fill="#05070c" opacity=".75"/>' + (cH ? fill((head + cH) / hmax, 4, 26, '#fff', '.9') : '') + fill(head / hmax, 4, 26, HC, hurtH ? '.95' : '.6') + '</g>'
    + '<g clip-path="url(#b' + id + ')"><rect y="26" width="80" height="50" fill="#05070c" opacity=".75"/>' + (cB ? fill((body + cB) / bmax, 28, 72, '#fff', '.9') : '') + fill(body / bmax, 28, 72, BC, hurtB ? '.95' : '.6') + '</g>'
    + '<circle cx="39" cy="15" r="11" ' + st(cH ? '#fff' : HC, hurtH ? 3 : 2) + '/><path d="' + torso + '" ' + st(cB ? '#fff' : BC, hurtB ? 3 : 2) + '/>'
    + '<path d="M35 26v4M43 26v4" ' + st(col) + '/>'
    + '<path d="M21 32 Q13 46 12 60 L10 80 M57 32 Q65 46 66 60 L68 80" ' + st(col) + ' opacity=".75"/><circle cx="10" cy="84" r="4" ' + st(col) + ' opacity=".75"/><circle cx="68" cy="84" r="4" ' + st(col) + ' opacity=".75"/>'
    + '<path d="M28 72 L26 100 L24 128 M50 72 L52 100 L54 128 M33 72 L39 84 L45 72" ' + st(col) + ' opacity=".75"/></svg>';
  const ring = (cls, v, max, hurt, c, tip) => { const f = Math.max(0, Math.min(1, v / max)), r = 21, L = 2 * Math.PI * r;
    return '<div class="rg ' + cls + (hurt ? ' hurt' : '') + '"><svg viewBox="0 0 50 50" width="50" height="50"><circle cx="25" cy="25" r="' + r + '" fill="#05070cd9" stroke="#ffffff26" stroke-width="5"/>'
      + '<circle cx="25" cy="25" r="' + r + '" fill="none" stroke="' + (hurt ? '#ff4d4d' : c) + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + (L * f).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 25 25)"/></svg><b>' + v + '</b><i>' + tip + '</i></div>'; };
  return fig + ring('rh', head, hmax, hurtH, col, 'HEAD') + ring('rb', body, bmax, hurtB, col, 'BODY');
}
