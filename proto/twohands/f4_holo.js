/* HOLOFIX1 (S597, owner 4 Dec: "i saw some pictures with our holo few sessions earlier and now it dissapeared form everywhere and you
   use your stupid tube like holo can you fix the holo everywhere show me our holo first"): OUR HOLO on the web pages - the bought
   ecorche muscle figure (assets/ui/body/holo_m.png / holo_f.png, baked for the web by tools/holo_web.py into img/holo/), never a
   figure drawn from circles and lines. A lit part is a flat colour through that part's mask, blended as a COLOUR over the picture,
   so the muscles still read (the .exe: scripts/ui/fight4/holo_part.gdshader, the same rule). No blur, no glow (owner: "no glow
   anywhere"): the picture's own light is the look. Men get holo_m, women holo_f.
   holoFig({sex, h, lit: {part: colour}, flash, crop, ghost, scale, dx, dim, marks, cls}) -> HTML
     part: head | body | arms | legs, or a card zone: chin | templeL | templeR | topR (head), gut | ribsL | ribsR (body)
     colour: 'red' | 'amber' | 'white' | 'blue' | 'green' | 'purple' | any #hex ('white' brightens instead of tinting)
     flash: a part (or true = the whole figure) under a white flash for a fresh hit
     crop: 'card' (head to the thighs, the card seat) or none (the whole figure); h = the box height in px
     ghost / scale / dx: a step card - the figure moved or scaled about its feet, a faint copy where it was
     marks: SVG markup drawn over the picture in crop units (VIEW[crop]); hard lines, no blur
     cover: a defence card (CARDFACE6B, his OK on Q-S294-395): the picture dimmed a little, the lit part a firm flat coat of its
       colour (blue = what the defence covers) - the .exe: holo_part.gdshader `cover` */
export const DIR = 'img/holo/';
export const SIZE = { m: [172, 300], f: [179, 300] };                 /* the baked pictures (tools/holo_web.py) */
export const CROPS = { full: [0, 0, 1, 1], card: [0.1, 0, 0.9, 0.66] };  /* x0 y0 x1 y1, fractions of the picture */
export const VIEW = { full: [100, 174], card: [80, 115] };   /* the marks' units: x = % of the picture's width, y = % of its WIDTH down (the man's
   proportions, so an arc is round), less the crop's corner; the woman's picture is 4% shorter (preserveAspectRatio none) */
export const COL = { red: '#ff3b30', amber: '#ff9a3c', white: '#ffffff', blue: '#4da3ff', green: '#5fe08e', purple: '#b48cff' };
export const PARTS = ['head', 'body', 'arms', 'legs', 'chin', 'templeL', 'templeR', 'topR', 'gut', 'ribsL', 'ribsR'];
export const sexOf = (s) => (String(s || 'm').toLowerCase().startsWith('f') ? 'f' : 'm');

/* a lit part: the colour blended as a COLOUR (the muscles keep their light) plus a thin flat coat of it, so red reads as red at
   32 px; white brightens (screen) instead */
const layer = (sx, part, col) => { const c = COL[col] || col, m = 'url(' + DIR + sx + '_' + part + '.png)', st = '" data-part="' + part + '" style="background:' + c + ';-webkit-mask-image:' + m + ';mask-image:' + m + '"></i>';
  return col === 'white' ? '<i class="h4l h4w' + st : '<i class="h4l' + st + '<i class="h4l h4c' + st; };

export function holoFig(o = {}) {
  const sx = sexOf(o.sex), [pw, ph] = SIZE[sx], cr = CROPS[o.crop] || CROPS.full;
  const h = o.h || 130, ih = h / (cr[3] - cr[1]), iw = ih * pw / ph, w = Math.round(iw * (cr[2] - cr[0]));
  const at = 'left:' + (-iw * cr[0]).toFixed(1) + 'px;top:' + (-ih * cr[1]).toFixed(1) + 'px;width:' + iw.toFixed(1) + 'px;height:' + ih.toFixed(1) + 'px';
  const tf = (s, dx) => (s && s !== 1) || dx ? ';transform:translateX(' + (dx || 0) + 'px) scale(' + (s || 1) + ');transform-origin:50% ' + (ih * cr[3]).toFixed(1) + 'px' : '';
  const img = '<img src="' + DIR + 'holo_' + sx + '.webp" alt="" draggable="false">';
  const lit = Object.entries(o.lit || {}).filter(([p, c]) => c && PARTS.includes(p)).map(([p, c]) => layer(sx, p, c)).join('');
  const fl = o.flash ? (o.flash === true ? '<i class="h4f4" style="-webkit-mask-image:url(' + DIR + 'holo_' + sx + '.webp);mask-image:url(' + DIR + 'holo_' + sx + '.webp)"></i>' : layer(sx, o.flash, 'white').replace('h4l h4w', 'h4l h4w h4fl')) : '';
  const ghost = o.ghost ? '<span class="h4i h4g" style="' + at + tf(o.ghost.scale, o.ghost.dx) + '">' + img + '</span>' : '';
  const [vw, vh] = VIEW[o.crop] || VIEW.full;
  const mk = o.marks ? '<svg class="h4m" viewBox="0 0 ' + vw + ' ' + vh + '" preserveAspectRatio="none" aria-hidden="true">' + o.marks + '</svg>' : '';
  return '<span class="h4 ' + (o.cls || '') + (o.cover ? ' h4cov' : '') + '" data-holo="' + sx + '" style="width:' + w + 'px;height:' + h + 'px">' + ghost
    + '<span class="h4i' + (o.dim ? ' h4d' : '') + '" style="' + at + tf(o.scale, o.dx) + '">' + img + lit + fl + '</span>' + mk + '</span>'; }

/* the styles, once a page (fight4.html is not ours to edit: the CSS comes from here) */
export const HOLO_CSS = [
  '.h4{position:relative;display:inline-block;overflow:hidden;flex:none;vertical-align:bottom}',
  '.h4i{position:absolute;isolation:isolate;display:block}', '.h4i>img{position:absolute;inset:0;width:100%;height:100%;display:block}',
  '.h4i.h4d{opacity:.5}', '.h4g{opacity:.28}',
  '.h4l{position:absolute;inset:0;display:block;-webkit-mask-size:100% 100%;mask-size:100% 100%;mix-blend-mode:color;opacity:.95}',
  '.h4l.h4c{mix-blend-mode:normal;opacity:.38}', '.h4l.h4w{mix-blend-mode:screen;opacity:.75}', '.h4l.h4fl{opacity:.9}',
  '.h4f4{position:absolute;inset:0;display:block;background:#fff;-webkit-mask-size:100% 100%;mask-size:100% 100%;opacity:.8}',
  '.h4m{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
  /* CARDFACE6B: a defence's figure - dimmed a little, the covered part lit firm (a flat coat, then the colour screened over it) */
  '.h4cov .h4i>img{filter:brightness(.7) saturate(.75)}', '.h4cov .h4l{mix-blend-mode:normal;opacity:.5}', '.h4cov .h4l.h4c{mix-blend-mode:screen;opacity:.85}'
].join('\n');
export function injectHolo(doc = document) { if (doc.getElementById('h4css')) return;
  const s = doc.createElement('style'); s.id = 'h4css'; s.textContent = HOLO_CSS; doc.head.appendChild(s); }
if (typeof document !== 'undefined') injectHolo();
