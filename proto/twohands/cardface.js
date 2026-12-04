/* cardface.js (CARDFACE2 / 3 / 4, S597): the face of a fight card. CARDFACE4 (the critic's list to 10/10 + his note "card frame
   needs optimizing", 3 Dec): ONE thin frame in the power / family colour with the painting edge to edge inside; the cost coin inside
   the top-left corner; HIT / STOPS as a big plain number on a soft dark corner fade (no box); the hit IN the painting (a soft flare
   in the power colour on the spot the punch lands, one x,y per painting: MARKS); the target figure 2x in a gold-rimmed MEDALLION
   seated at the card's right edge in the name band's shade, never over a painted fighter (MARKS.men, checked by the tests);
   speed as 3 cream motion streaks above the name (gold stays for cost only); the stats as three icons + numbers (labels on hover).
   Pure: functions that return HTML/CSS strings; injectCardFace() adds the fonts + styles once. Nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';

/* POWER by the card's printed damage, one scale on every card (CARDS dmg 2-3 / 4-7 / 9 = the light / medium / heavy weights) */
export const POWER = [
  { max: 3, name: 'LIGHT', col: '#ffe36e' },
  { max: 7, name: 'MEDIUM', col: '#ff9a2e' },
  { max: 99, name: 'HEAVY', col: '#ff3b30' }];
export const powerOf = (id) => POWER.find((p) => CARDS[id].dmg <= p.max);
const DEF = '#4da3ff', MOVE = '#5fe08e', TRICK = '#b48cff';

/* the painting of each card id (the same files as fight4_hud.js ART / Fight4Kit.ART: img/cards_b/<name>.webp, 384 x 576) */
export const PAINT = { feint: 'feint', jab: 'jab', stiff: 'stiff', cross: 'cross', hook: 'hook', check: 'check', rhook: 'rhook', upper: 'upper', over: 'over', bjab: 'bjab', bhook: 'bhook', bcross: 'bjab',
  guard: 'guard', in: 'stepin', back: 'back', circle: 'circle', blockhigh: 'blockhigh', blocklow: 'blocklow', slip: 'slip', roll: 'roll', clinch: 'clinch', takeit: 'takeit' };
/* MARKS - per painting, in 0..1 of the painting: hit = where the punch lands on the red-trunks man (the flare; a defence: where
   the cover meets his punch, in defence blue; null = none), men = the two painted fighters head to knee [x0, y0, x1, y1] (the
   shins and boots stand in the name band's shade). The SAME numbers are in scripts/ui/fight4/Fight4CardSeat.gd MARKS
   (tests/fight4_cardface_test.gd reads this file and compares). */
export const MARKS = {
  jab: { hit: [0.37, 0.25], men: [[0.05, 0.17, 0.48, 0.66], [0.52, 0.17, 0.93, 0.66]] },
  stiff: { hit: [0.36, 0.23], men: [[0.10, 0.22, 0.45, 0.66], [0.45, 0.18, 0.88, 0.66]] },
  cross: { hit: [0.30, 0.23], men: [[0.05, 0.22, 0.40, 0.66], [0.40, 0.20, 0.95, 0.66]] },
  hook: { hit: [0.33, 0.14], men: [[0.08, 0.12, 0.42, 0.66], [0.38, 0.10, 0.90, 0.66]] },
  check: { hit: [0.33, 0.16], men: [[0.08, 0.15, 0.40, 0.66], [0.35, 0.15, 0.85, 0.69]] },
  rhook: { hit: [0.32, 0.33], men: [[0.05, 0.30, 0.45, 0.69], [0.35, 0.10, 0.92, 0.69]] },
  upper: { hit: [0.35, 0.14], men: [[0.08, 0.10, 0.45, 0.66], [0.40, 0.10, 0.95, 0.68]] },
  over: { hit: [0.32, 0.21], men: [[0.05, 0.20, 0.45, 0.69], [0.25, 0.10, 0.90, 0.69]] },
  bjab: { hit: [0.31, 0.42], men: [[0.12, 0.18, 0.45, 0.66], [0.45, 0.20, 0.90, 0.66]] },
  bhook: { hit: [0.29, 0.39], men: [[0.10, 0.15, 0.45, 0.66], [0.40, 0.25, 0.92, 0.66]] },
  guard: { hit: [0.62, 0.22], men: [[0.08, 0.18, 0.45, 0.66], [0.50, 0.17, 0.88, 0.66]] },
  feint: { hit: null, men: [[0.08, 0.25, 0.40, 0.66], [0.40, 0.18, 0.90, 0.66]] },
  stepin: { hit: null, men: [[0.10, 0.17, 0.40, 0.66], [0.45, 0.15, 0.85, 0.66]] },
  back: { hit: null, men: [[0.08, 0.25, 0.40, 0.66], [0.55, 0.20, 0.95, 0.66]] },
  circle: { hit: null, men: [[0.08, 0.25, 0.35, 0.66], [0.55, 0.22, 0.85, 0.66]] },
  blockhigh: { hit: [0.63, 0.24], men: [[0.08, 0.20, 0.50, 0.66], [0.50, 0.18, 0.95, 0.66]] },
  blocklow: { hit: [0.66, 0.33], men: [[0.18, 0.25, 0.50, 0.66], [0.55, 0.18, 0.90, 0.66]] },
  slip: { hit: [0.62, 0.27], men: [[0.05, 0.18, 0.48, 0.66], [0.48, 0.20, 0.90, 0.66]] },
  roll: { hit: [0.60, 0.36], men: [[0.05, 0.20, 0.50, 0.66], [0.45, 0.22, 0.85, 0.66]] },
  clinch: { hit: null, men: [[0.15, 0.08, 0.70, 0.69], [0.40, 0.08, 0.92, 0.69]] },
  takeit: { hit: null, men: [[0.08, 0.20, 0.50, 0.66], [0.50, 0.18, 0.95, 0.66]] } };
/* THE SEAT at hand size (150 x 236): the medallion's rect, right edge, in the name band's shade. Both homes use it scaled. */
export const SEAT = { w: 150, h: 236, med: [102, 170, 44, 60] };
/* the painting's crop in a card of w x h: CSS object-fit cover, object-position 50% 35% (the .exe does the same) -> [ox, oy, scale] */
export function crop(w, h) { const s = Math.max(w / 384, h / 576); return [(w - 384 * s) * 0.5, (h - 576 * s) * 0.35, s]; }
/* a card-space rect -> painting 0..1 rect (for the test) */
export function toPaint(r, w, h) { const [ox, oy, s] = crop(w, h); return [(r[0] - ox) / s / 384, (r[1] - oy) / s / 576, (r[0] + r[2] - ox) / s / 384, (r[1] + r[3] - oy) / s / 576]; }
export const overlaps = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

/* where a punch lands on a man FACING you: his right side is on your left. A lead (left) hook hits his right side, a rear hook
   his left; an uppercut the chin; the overhand comes over the top of his left side; body hooks the ribs, body straights the gut */
export function zoneOf(id) { const c = CARDS[id]; if (!c) return '';
  if (c.zone === 'body') return c.line === 'hook' ? (c.hand === 'lead' ? 'ribsL' : 'ribsR') : 'gut';
  if (c.line === 'up') return 'chin';
  if (c.line === 'hook') return id === 'over' ? 'topR' : c.hand === 'lead' ? 'templeL' : 'templeR';
  return 'face'; }

/* THE FIGURE, front-on, viewBox 40 x 64: head, body, the two sides as separate zones; arms hang at the sides. P: part shapes */
const P = {
  head: '<circle cx="20" cy="9" r="6.6"/>',
  face: '<circle cx="20" cy="9" r="6.6"/>',
  chin: '<path d="M14.4 11.4 Q20 18.6 25.6 11.4 Q20 14.6 14.4 11.4Z"/>',
  templeL: '<path d="M20 2.4 A6.6 6.6 0 0 0 20 15.6 Q16.4 9 20 2.4Z"/>',
  templeR: '<path d="M20 2.4 A6.6 6.6 0 0 1 20 15.6 Q23.6 9 20 2.4Z"/>',
  topR: '<path d="M13.6 7.2 A6.6 6.6 0 0 1 26.4 7.2 Q20 4.6 13.6 7.2Z"/>',
  torso: '<path d="M12 18.6 Q20 16.6 28 18.6 L27 39 Q20 40.6 13 39Z"/>',
  gut: '<ellipse cx="20" cy="30" rx="5" ry="5.6"/>',
  ribsL: '<path d="M12.1 21 L16 21.4 L15.6 37.4 L13.1 38.4Z"/>',
  ribsR: '<path d="M27.9 21 L24 21.4 L24.4 37.4 L26.9 38.4Z"/>',
  legs: '<path d="M13.4 39.4 L12.6 51 L12.2 62 L16.2 62 L17 51 L19.4 40.2Z M26.6 39.4 L27.4 51 L27.8 62 L23.8 62 L23 51 L20.6 40.2Z"/>' };
const ARMS = '<path d="M11.4 19.6 L8.6 29 L8.4 37.6 M28.6 19.6 L31.4 29 L31.6 37.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
/* the marks that say HOW: hooks an arc from their side, the overhand an arc over the top, the uppercut an up arrow, body hooks an arc
   at the ribs; the defences: a bar, a low bar, a shield, a ghost head + side arrow, a U under the head, two arms round the body */
const AH = (x, y, a) => '<path d="M0 -2.4 L3.4 0 L0 2.4Z" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"/>';
const MK = {
  templeL: '<path d="M1.4 15 Q3 3.6 10.6 6" fill="none"/>' + AH(11.4, 6.4, 22),
  templeR: '<path d="M38.6 15 Q37 3.6 29.4 6" fill="none"/>' + AH(28.6, 6.4, 158),
  topR: '<path d="M33 12 Q30 -3 18 1.6" fill="none"/>' + AH(17.2, 2, 160),
  chin: '<path d="M20 28 L20 19.6" fill="none"/>' + AH(20, 18.6, -90),
  ribsL: '<path d="M2.6 37 Q2.4 26 9.8 26.6" fill="none"/>' + AH(10.6, 26.8, 10),
  ribsR: '<path d="M37.4 37 Q37.6 26 30.2 26.6" fill="none"/>' + AH(29.4, 26.8, 170) };
export const INK = '#2a2117', RIM = '#ffc83a';
export const SPEED_N = ['', 3, 2, 1];                        /* by weight: light = 3 streaks (fast), medium 2, heavy 1 */
export const SPEED_T = ['', 'fast', 'medium', 'slow'];
/* the figure as SVG (36 x 54 at hand size). lit: [[shapes, colour, dashed?]] over the ink; mk: a mark (svg, colour);
   o: { head:[dx,dy] (the head moved: slip / roll), ghost: 'head' | 'scale:<s>' | 'dx:<x>', scale, dx, dim } */
export function figure(lit, mk = '', mkCol = '', o = {}) {
  const hd = o.head || [0, 0];
  const shapes = '<g transform="translate(' + hd[0] + ' ' + hd[1] + ')">' + P.head + '</g>' + P.torso + P.legs;
  const body = '<g fill="' + INK + '" stroke="' + RIM + '" stroke-width="1" stroke-linejoin="round">' + shapes + '</g><g stroke="' + RIM + '" stroke-width="3.4">' + ARMS + '</g><g stroke="' + INK + '" stroke-width="1.8">' + ARMS + '</g>';
  let ghost = '';
  if (o.ghost) { const [k, v] = String(o.ghost).split(':'), t = k === 'scale' ? 'translate(20 62) scale(' + v + ') translate(-20 -62)' : k === 'dx' ? 'translate(' + v + ' 0)' : '';
    ghost = '<g fill="none" stroke="' + RIM + '" stroke-width="0.9" stroke-dasharray="2 1.5" opacity=".6" transform="' + t + '">' + (k === 'head' ? P.head : P.head + P.torso + P.legs) + '</g>'; }
  const tf = 'translate(' + (o.dx || 0) + ' 0) translate(20 62) scale(' + (o.scale || 1) + ') translate(-20 -62)';
  const L = lit.map(([sh, col, dash]) => '<g fill="' + col + '" stroke="' + col + '" stroke-width="' + (dash ? 1.1 : 0.5) + '"' + (dash ? ' fill-opacity=".22" stroke-dasharray="2.2 1.4"' : ' fill-opacity=".95"') + ' filter="url(#cfGlow)">' + sh + '</g>').join('');
  const M = mk ? '<g class="cfmk" fill="' + mkCol + '" stroke="' + mkCol + '" stroke-width="1.6" stroke-linecap="round" filter="url(#cfGlow)">' + mk + '</g>' : '';
  return '<svg class="cffig" viewBox="0 -1 40 64" width="36" height="54" aria-hidden="true">' + ghost + '<g transform="' + tf + '"' + (o.dim ? ' opacity=".55"' : '') + '>' + body + L + '</g>' + M + '</svg>'; }

/* the face of one card by its picture id: { svg, speed (0-3 streaks; 0 = not a punch), col, pw (1-3 power; 0 = not a punch), tip, mark } */
export function face(id) {
  const c = CARDS[id];
  if (c) { const p = powerOf(id), z = zoneOf(id), sh = P[z] || P.face;
    return { svg: figure([[sh, p.col]], MK[z] || '', p.col), speed: SPEED_N[c.w], col: p.col, pw: POWER.indexOf(p) + 1, mark: z, tip: p.name.toLowerCase() + ' power to the ' + { face: 'head', chin: 'chin, from below', templeL: 'side of the head, from his right', templeR: 'side of the head, from his left', topR: 'top of the head, over his guard', gut: 'body', ribsL: 'ribs, from his right', ribsR: 'ribs, from his left' }[z] }; }
  const head = (dx, dy) => '<g transform="translate(' + dx + ' ' + dy + ')">' + P.head + '</g>';
  const d = (svg, mark, tip, col = DEF) => ({ svg, speed: 0, col, pw: 0, mark, tip });
  switch (id) {
    case 'guard': return d(figure([], '<path d="M20 0.4 L31 4 L30 24 Q28 34 20 40 Q12 34 10 24 L9 4Z" fill-opacity=".2" stroke-width="1.5"/>', DEF), 'shield', 'covers the head and the body front');
    case 'blockhigh': return d(figure([[P.head, DEF]], '<rect x="10" y="9.4" width="20" height="4.4" rx="2" stroke-width=".6"/>', DEF), 'bar_high', 'a wall in front of the head');
    case 'blocklow': return d(figure([[P.torso, DEF]], '<rect x="10" y="27.6" width="20" height="4.4" rx="2" stroke-width=".6"/>', DEF), 'bar_low', 'a wall in front of the belly');
    case 'slip': return d(figure([[head(-8, 2), DEF]], '<path d="M30 9 L18 9" fill="none"/>' + AH(17, 9, 180), DEF, { head: [-8, 2], ghost: 'head' }), 'side_arrow', 'the head moves off the line of a straight punch');
    case 'roll': return d(figure([[head(0, 5.6), DEF]], '<path d="M8 4 Q8 22 20 22 Q32 22 32 4" fill="none"/>' + AH(32, 3.4, -90), DEF, { head: [0, 5.6], ghost: 'head' }), 'u_arc', 'the head dips under a hook');
    case 'clinch': return d(figure([], '<path d="M3 22 Q4 34 20 33 Q36 34 37 22" fill="none" stroke-width="2.6"/><path d="M5 18 Q8 27 20 26 Q32 27 35 18" fill="none" stroke-width="2.6"/>', DEF), 'arms', 'ties him up');
    case 'takeit': return d(figure([], '', '', { dim: 1 }), 'none', 'nothing covered', '#9aa6bd');
    case 'feint': return d(figure([[P.head, TRICK, 1], [P.torso, TRICK, 1]]), 'dashed', 'he looks at your first punch', TRICK);
    case 'in': return d(figure([[P.legs, MOVE]], '', '', { scale: 1.04, ghost: 'scale:0.84' }), 'legs', 'a step closer', MOVE);
    case 'back': return d(figure([[P.legs, MOVE]], '', '', { scale: 0.84, ghost: 'scale:1.04' }), 'legs', 'a step away', MOVE);
    case 'circle': return d(figure([[P.legs, MOVE]], '', '', { dx: 4, ghost: 'dx:-6' }), 'legs', 'off the ropes', MOVE);
    default: return null; } }

/* the speed of a punch: 3 cream motion streaks, n lit, the rest at 20% (hover: the word) */
export const streaks = (n) => '<span class="cfsp" data-tip="Speed: ' + SPEED_T[4 - n] + ' (' + n + ' of 3 streaks)">' + [1, 2, 3].map((i) => '<i class="' + (i <= n ? 'on' : '') + '"></i>').join('') + '</span>';
export const chevrons = streaks;   /* the old name (CARDFACE3) */
/* everything the card face adds to a painted card: the flare in the painting, the corner fade under HIT, the speed streaks, the
   medallion. Absolutely placed (cardface CSS), so the card's own flow (name, numbers, line) is untouched. */
export function faceRow(id) { const f = face(id); if (!f) return '';
  const m = MARKS[PAINT[id]], h = m && m.hit, fc = f.pw ? f.col : DEF;
  return (h ? '<div class="cfflare" style="--fx:' + h[0] + ';--fy:' + h[1] + ';--c:' + fc + '"></div>' : '') + '<div class="cffade"></div>'
    + (f.speed ? streaks(f.speed) : '') + '<div class="cfmed pw' + f.pw + '" data-cf="' + id + '" data-mark="' + f.mark + '" data-tip="' + f.tip + '">' + f.svg + '</div>'; }

/* the legend strip over the hand (the first three fights; then the hover of a streak or the medallion says it) */
export const LEGEND_FIGHTS = 3;
export function legend() { return '<div class="cfleg"><span>' + streaks(3) + ' speed</span><span><i class="cflg"></i> where it lands</span><span><i class="cflb"></i> what it covers</span><span><i class="cflm"></i> the target</span></div>'; }
/* the page counts the fights it has opened (localStorage); true while the legend should show */
export function legendOn(store = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!store) return true; const k = 'pc_cf_legend', n = +(store.getItem(k) || 0);
  if (!legendOn.counted) { legendOn.counted = 1; store.setItem(k, String(n + 1)); } return n < LEGEND_FIGHTS; }

const ICON = { d: 'M3 7 Q3 3 7 3 L13 3 Q15 3 15 5 L15 6 Q17 6 17 8 L17 12 Q17 16 13 17 L7 17 Q3 17 3 13Z', c: 'M10 1.5 L12.5 7.2 L18.6 7.6 L13.9 11.6 L15.4 17.6 L10 14.3 L4.6 17.6 L6.1 11.6 L1.4 7.6 L7.5 7.2Z',
  x: 'M10 0.8 L11.8 6.2 L17 3.2 L14 8.4 L19.4 10 L14 11.6 L17 16.8 L11.8 13.8 L10 19.2 L8.2 13.8 L3 16.8 L6 11.6 L0.6 10 L6 8.4 L3 3.2 L8.2 6.2Z' };
const icon = (k, col) => "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="' + ICON[k] + '" fill="' + col + '"/></svg>') + "\")";

/* the fonts and the card face styles; scoped under .cf, the new face under X = a card that carries a medallion */
const X = '.cf .ac:has(>.cfmed)';
export const CF_CSS = String.raw`
@font-face{font-family:'CF Display';src:url(fonts/BebasNeue-Regular.ttf) format('truetype');font-display:block}
@font-face{font-family:'CF Label';src:url(fonts/Barlow-SemiBold.ttf) format('truetype');font-display:block}
.cf .ac h3{font-family:'CF Display',sans-serif;font-weight:400;font-style:italic;font-size:26px;line-height:1;letter-spacing:.6px;margin:0 8px;text-shadow:0 2px 0 #000,0 0 10px #000c}
.cf .ac .nb b,.cf .ac .big,.cf .ac .num,.cf .cost{font-family:'CF Display',sans-serif;font-weight:400;font-style:italic;letter-spacing:.5px}
.cf .ac .nb b{font-size:23px;margin-top:0}.cf .ac .nb span:first-child b{font-size:27px}.cf .ac .big{font-size:30px;padding:2px 9px 0}
.cf .cost{font-size:25px;font-style:normal;padding-top:2px}.cf .ac .num{font-size:22px}
.cf .ac .nb span,.cf .ac .nb span i{font-family:'CF Label',sans-serif;font-size:10px;letter-spacing:1px;font-style:normal}
.cf .ac .sm,.cf .ac .fx1{font-family:'CF Label',sans-serif;font-style:normal}
.cf .ac .k{margin:0 6px}
` + [
  /* a. one thin frame (2.5 px) in the power colour (punch) or the family colour, no bevel, no inner shadow band */
  X + '::after{border-width:2.5px;box-shadow:none}', X + ':has(>.cfmed.pw1)::after{border-color:#ffe36e}', X + ':has(>.cfmed.pw2)::after{border-color:#ff9a2e}', X + ':has(>.cfmed.pw3)::after{border-color:#ff3b30}',
  X + '.pick::after{border-color:#ffd34d;box-shadow:inset 0 0 0 1px #ffd34d,inset 0 0 22px #ffd34d88}',
  X + '::before{height:42%;background:linear-gradient(#0000,#000c 38%,#000f 70%)}',
  /* c. the cost coin inside the top-left corner; the slot number a small blue coin inside the top edge */
  X + '>.cost{left:7px;top:7px;width:30px;height:30px;font-size:22px;box-shadow:0 1px 3px #000c,inset 0 -2px 0 #0004}',
  X + '>.num{top:7px;min-width:0;width:26px;height:26px;padding:0;border-radius:50%;font-size:18px;font-style:normal;box-shadow:0 1px 3px #000c;border:1.5px solid #cfe2ff}', X + '>.num small{display:none}',
  /* b. HIT / STOPS: a big plain number on a soft dark corner fade, no box */
  X + '>.cffade{position:absolute;right:0;top:0;width:96px;height:72px;background:radial-gradient(ellipse at 100% 0,#000d 0,#000a 38%,#0000 72%);z-index:1;pointer-events:none}',
  X + ' .nb span:first-child{right:9px;top:9px;padding:0;background:none;border:0;text-align:right}', X + ' .nb span:first-child i{font-size:11px;letter-spacing:1.5px;color:#e9edf5;text-shadow:0 1px 2px #000}',
  X + ' .nb span:first-child b{font-size:34px;line-height:.9;text-shadow:0 2px 0 #000,0 0 8px #000}',
  X + ' .big{right:9px;top:12px;padding:0;max-width:96px;background:none;border:0;font-size:31px;line-height:.9;text-shadow:0 2px 0 #000,0 0 8px #000}',
  /* the bottom: the name over the full width, under it the numbers and the line on the left, the medallion on the right */
  X + '{padding-bottom:5px}', X + ' h3{margin:0 6px 4px;text-align:left}', X + ':not(:has(.fx1)):not(:has(.pk)) h3{margin-bottom:34px}',
  X + ' .nb{margin:0 50px 0 8px;justify-content:flex-start;gap:3px;height:24px;align-items:center}', X + ' .nb span:not(:first-child){display:flex;align-items:center;gap:2px;position:relative}',
  X + ' .nb span:not(:first-child) i{position:absolute;bottom:100%;left:50%;transform:translate(-50%,-4px);background:#0b0e16f2;border:1px solid #ffc83a88;border-radius:4px;padding:2px 6px;font-size:11px;color:#e9edf5;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .1s;z-index:6}',
  X + ' .nb span:not(:first-child):hover i{opacity:1}',
  X + ' .nb span:not(:first-child)::before{content:"";width:11px;height:11px;flex:none;background:center/contain no-repeat}',
  X + ' .nb span:nth-child(2)::before{background-image:' + icon('d', '#ffb08a') + '}', X + ' .nb span:nth-child(3)::before{background-image:' + icon('c', '#ffc83a') + '}', X + ' .nb span:nth-child(4)::before{background-image:' + icon('x', '#ffb08a') + '}',
  X + ' .nb span:not(:first-child){gap:1px}', X + ' .nb span:not(:first-child) b{font-size:18px;line-height:1;margin:0;letter-spacing:-.2px;white-space:nowrap}', X + ' .nb .c b.up{position:relative}', X + ' .nb .c b.up::after{font-size:9px;position:absolute;right:-5px;top:-5px}',
  /* d. the extra line: one short line, 14 px, left of the medallion (two lines at most) */
  X + ' .fx1{margin:3px 50px 0 13px;text-align:left;font-size:14px;line-height:1.05;max-height:30px;min-height:29px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}', X + ' .sm{margin:0 50px 2px 9px;text-align:left;font-size:13px;line-height:1.1}',
  X + ' .pk{margin:4px 52px 0 6px;justify-content:flex-start}',
  /* 2. the hit in the painting: a soft additive flare in the power colour on the spot it lands */
  X + '>.cfflare{position:absolute;z-index:1;pointer-events:none;width:54px;height:54px;margin:-27px 0 0 -27px;left:calc(50% + (var(--fx) - .5) * max(100%, 157.34px));top:calc(var(--fy) * 100%);border-radius:50%;mix-blend-mode:screen;background:radial-gradient(circle,#fffbe8 0,color-mix(in srgb,var(--c) 85%,#fff) 14%,color-mix(in srgb,var(--c) 55%,#0000) 34%,#0000 68%);animation:cfpulse 2.4s ease-in-out infinite}',
  '@keyframes cfpulse{50%{transform:scale(1.1);opacity:.85}}', '.ac.off>.cfflare{opacity:.45;animation:none}',
  /* 1. the medallion: the cost coin's metal as a rim, dark warm inside, seated on the right edge in the shade; 6. never dimmed */
  X + '>.cfmed{position:absolute;z-index:4;right:4px;bottom:6px;width:44px;height:60px;box-sizing:border-box;border:2.5px solid #0000;border-radius:22px/26px;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 35%,#3b2a16,#160f07 72%) padding-box,linear-gradient(160deg,#fff3b0,#f2b81f 38%,#8a5a00 70%,#f2b81f) border-box;box-shadow:0 2px 5px #000d,inset 0 0 6px #000c;opacity:1!important;filter:none!important}',
  X + '>.cfmed .cffig{flex:none;margin-top:1px}',
  /* 5. speed: 3 cream streaks above the name (in the flow, before the name) */
  X + '>.cfsp{order:-1;position:relative;display:flex;gap:3px;margin:0 0 3px 8px;align-self:flex-start;filter:drop-shadow(0 1px 1px #000)}',
  '.cfsp{display:inline-flex;gap:3px}.cfsp i{display:block;width:14px;height:3.5px;border-radius:2px;background:#fff2d6;opacity:.2;transform:skewX(-35deg)}.cfsp i.on{opacity:1;box-shadow:0 0 4px #fff2d6aa}',
  X + '.off h3,' + X + '.off .nb,' + X + '.off .k{opacity:.6}',
  /* 7. the legend over the hand */
  '#q .cfleg{display:inline-flex;margin-left:14px;vertical-align:middle;letter-spacing:0;text-transform:none;font-style:normal;padding:1px 9px}',
  '.cfleg{display:flex;gap:16px;align-items:center;font:600 13px "CF Label",sans-serif;color:#e9edf5;background:#0b0e16d9;border:1px solid #ffc83a55;border-radius:5px;padding:3px 10px;width:max-content;text-shadow:0 1px 1px #000}',
  '.cfleg span{display:flex;align-items:center;gap:5px}.cfleg .cfsp{gap:2px}.cfleg .cfsp i{width:10px}.cfleg i.cflg{width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,#fffbe8,#ff9a2e 40%,#0000 72%)}',
  '.cfleg i.cflb{width:12px;height:12px;border-radius:2px;background:#4da3ff}.cfleg i.cflm{width:11px;height:15px;border-radius:6px/7px;border:2px solid #f2b81f;background:#2a1d0e}',
  /* the answer cards with buttons (Slip / Roll): the medallion a little smaller */
  '.cf .ac.haspk:has(>.cfmed)>.cfmed{width:38px;height:52px;border-radius:19px/23px}.cf .ac.haspk:has(>.cfmed) .cffig{width:31px;height:46px}'
].join('\n');
/* add the fonts, the styles and the glow filter once */
export function injectCardFace(doc = document) { if (doc.getElementById('cfcss')) return;
  const s = doc.createElement('style'); s.id = 'cfcss'; s.textContent = CF_CSS; doc.head.appendChild(s);
  const d = doc.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = '<svg width="0" height="0"><defs><filter id="cfGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
  doc.body.appendChild(d); }
