/* cardface.js (CARDFACE2 / 3 / 4 / 5, S597): the face of a fight card.
   CARDFACE5 (his marks of 4 Dec on cards v2 / v3 - "why you dont make our holo smaller ?", "stop using this annoying glow remove it
   from everywhere and use better effect", "remove the word costs ?", "use different colours for damage and stamina" - then the
   CARDFACE4C critic's list): the card's figure is OUR HOLO (the fight screen's holo drawing: fight4_hud.js holo(), cyan outline,
   dark inside), small (32 x 46, in a 34 x 50 seat - smaller than CARDFACE4's 36 x 54 figure) in a plain dark seat bottom-right, the part it hits lit RED, a hook's arc from its side, the
   uppercut's rising stroke; speed = three short notches on the seat's rim. NO GLOW anywhere: no flare in the painting (a crisp
   impact mark instead - 4 short white strike lines on the spot the punch lands, no blur), no glow filter, no glowing frame or
   streak. Damage RED, stamina GREEN (the cost coin), crit GOLD; every number labelled (DMG / CRIT / x crit damage). One short
   line (18 characters at most, shortLine()), the full sentence in the hover. On PLAY the card flashes 2 frames and shakes 4 px.
   Pure: functions that return HTML/CSS strings; injectCardFace() adds the fonts + styles once. Nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';

/* POWER by the card's printed damage, one scale on every card (CARDS dmg 2-3 / 4-7 / 9 = the light / medium / heavy weights):
   the frame's colour. The lit target on the holo is always RED (damage is red). */
export const POWER = [
  { max: 3, name: 'LIGHT', col: '#ffe36e' },
  { max: 7, name: 'MEDIUM', col: '#ff9a2e' },
  { max: 99, name: 'HEAVY', col: '#ff3b30' }];
export const powerOf = (id) => POWER.find((p) => CARDS[id].dmg <= p.max);
const DEF = '#4da3ff', MOVE = '#5fe08e', TRICK = '#b48cff';
export const HOLO = '#6fd3ff', HIT_RED = '#ff3b30', STAM = '#2fd677', CRIT_GOLD = '#ffc83a';

/* the painting of each card id (the same files as fight4_hud.js ART / Fight4Kit.ART: img/cards_b/<name>.webp, 384 x 576) */
export const PAINT = { feint: 'feint', jab: 'jab', stiff: 'stiff', cross: 'cross', hook: 'hook', check: 'check', rhook: 'rhook', upper: 'upper', over: 'over', bjab: 'bjab', bhook: 'bhook', bcross: 'bjab',
  guard: 'guard', in: 'stepin', back: 'back', circle: 'circle', blockhigh: 'blockhigh', blocklow: 'blocklow', slip: 'slip', roll: 'roll', clinch: 'clinch', takeit: 'takeit' };
/* MARKS - per painting, in 0..1 of the painting: hit = where the punch lands on the red-trunks man (the strike lines; null = none;
   a defence's spot is kept for the test but draws nothing), men = the two painted fighters head to knee [x0, y0, x1, y1] (the seat
   must never sit on them). The SAME numbers are in scripts/ui/fight4/Fight4CardSeat.gd MARKS (tests/fight4_cardface_test.gd
   reads this file and compares). */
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
/* THE SEAT at hand size (150 x 236): the holo's rect, right edge, under the painted men's knees (y >= 0.69 of the painting).
   Both homes use it scaled. */
export const SEAT = { w: 150, h: 236, seat: [110, 168, 34, 50] };
/* the painting's crop in a card of w x h: CSS object-fit cover, object-position 50% 35% (the .exe does the same) -> [ox, oy, scale] */
export function crop(w, h) { const s = Math.max(w / 384, h / 576); return [(w - 384 * s) * 0.5, (h - 576 * s) * 0.35, s]; }
/* a card-space rect -> painting 0..1 rect (for the test) */
export function toPaint(r, w, h) { const [ox, oy, s] = crop(w, h); return [(r[0] - ox) / s / 384, (r[1] - oy) / s / 576, (r[0] + r[2] - ox) / s / 384, (r[1] + r[3] - oy) / s / 576]; }
export const overlaps = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

/* where a punch lands on a man FACING you: his right side is on your left. A lead (left) hook hits his right side, a rear hook
   his left; an uppercut the chin; the overhand comes over the top of his left side; body hooks the ribs, body straights the gut */
export function zoneOf(id) { const c = CARDS[id]; if (!c) return '';
  if (c.zone === 'legs') return 'legs';   /* CARDFACE5: a low kick lights the legs */
  if (c.zone === 'body') return c.line === 'hook' ? (c.hand === 'lead' ? 'ribsL' : 'ribsR') : 'gut';
  if (c.line === 'up') return 'chin';
  if (c.line === 'hook') return id === 'over' ? 'topR' : c.hand === 'lead' ? 'templeL' : 'templeR';
  return 'face'; }

/* OUR HOLO, front-on: the fight screen's holo (fight4_hud.js holo(): head circle r 27 at 60,34, the body trapezoid, the arms), viewBox
   0 0 120 174, with two short legs so a step / a low kick has somewhere to light. P: part shapes. Same numbers in Fight4CardFace.gd. */
const P = {
  head: '<circle cx="60" cy="34" r="27"/>',
  face: '<circle cx="60" cy="34" r="27"/>',
  chin: '<path d="M35.8 46 A27 27 0 0 0 84.2 46Z"/>',
  templeL: '<path d="M60 7 A27 27 0 0 0 60 61Z"/>',
  templeR: '<path d="M60 7 A27 27 0 0 1 60 61Z"/>',
  topR: '<path d="M35.8 22 A27 27 0 0 1 84.2 22Z"/>',
  torso: '<path d="M24 72 Q60 60 96 72 L90 150 Q60 158 30 150Z"/>',
  gut: '<ellipse cx="60" cy="112" rx="17" ry="19"/>',
  ribsL: '<path d="M25 76 L43 72 L41 148 L31 150Z"/>',
  ribsR: '<path d="M95 76 L77 72 L79 148 L89 150Z"/>',
  legs: '<path d="M36 152 L46 154 L42 174 L32 174Z M84 152 L74 154 L78 174 L88 174Z"/>' };
const ARMS = '<path d="M24 74 L10 118 L16 140 M96 74 L110 118 L104 140" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
/* the marks that say HOW (in the lit colour, 6 units thick, no blur): a hook an arc from its side, the overhand an arc over the top,
   the uppercut a rising stroke under the chin, a body hook an arc at the ribs; straights none */
const AH = (x, y, a) => '<path d="M0 -7 L10 0 L0 7Z" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"/>';
const MK = {
  templeL: '<path d="M4 64 Q6 8 30 16" fill="none"/>' + AH(31, 16.5, 18),
  templeR: '<path d="M116 64 Q114 8 90 16" fill="none"/>' + AH(89, 16.5, 162),
  topR: '<path d="M112 52 Q102 -8 66 2" fill="none"/>' + AH(64, 2.5, 165),
  chin: '<path d="M60 104 L60 70" fill="none"/>' + AH(60, 66, -90),
  ribsL: '<path d="M6 150 Q4 100 22 104" fill="none"/>' + AH(24, 104.5, 12),
  ribsR: '<path d="M114 150 Q116 100 98 104" fill="none"/>' + AH(96, 104.5, 168) };
export const SPEED_N = ['', 3, 2, 1];                        /* by weight: light = 3 notches (fast), medium 2, heavy 1 */
export const SPEED_T = ['', 'fast', 'medium', 'slow'];
/* the holo as SVG (32 x 46 at hand size). lit: [[shapes, colour, dashed?]]; mk: a mark (svg, colour);
   o: { head:[dx,dy] (the head moved: slip / roll), ghost: 'head' | 'scale:<s>' | 'dx:<x>', scale, dx, dim } */
export function figure(lit, mk = '', mkCol = '', o = {}) {
  const hd = o.head || [0, 0], line = (c, w, extra = '') => 'fill="#05070c" fill-opacity=".72" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"' + extra;
  const body = '<g ' + line(HOLO, 3.6) + '><g transform="translate(' + hd[0] + ' ' + hd[1] + ')">' + P.head + '</g>' + P.torso + P.legs + '</g><g stroke="' + HOLO + '" stroke-width="3.6" stroke-opacity=".6">' + ARMS + '</g>';
  let ghost = '';
  if (o.ghost) { const [k, v] = String(o.ghost).split(':'), t = k === 'scale' ? 'translate(60 174) scale(' + v + ') translate(-60 -174)' : k === 'dx' ? 'translate(' + v + ' 0)' : '';
    ghost = '<g fill="none" stroke="' + HOLO + '" stroke-width="2.4" stroke-dasharray="6 5" opacity=".55" transform="' + t + '">' + (k === 'head' ? P.head : P.head + P.torso + P.legs) + '</g>'; }
  const tf = 'translate(' + (o.dx || 0) + ' 0) translate(60 174) scale(' + (o.scale || 1) + ') translate(-60 -174)';
  const L = lit.map(([sh, col, dash]) => '<g fill="' + col + '" stroke="' + col + '" stroke-width="' + (dash ? 3 : 1.5) + '"' + (dash ? ' fill-opacity=".2" stroke-dasharray="7 5"' : ' fill-opacity=".92"') + '>' + sh + '</g>').join('');
  const M = mk ? '<g class="cfmk" fill="' + mkCol + '" stroke="' + mkCol + '" stroke-width="6" stroke-linecap="round">' + mk + '</g>' : '';
  return '<svg class="cffig" viewBox="-2 -4 124 180" width="32" height="46" aria-hidden="true">' + ghost + '<g transform="' + tf + '"' + (o.dim ? ' opacity=".5"' : '') + '>' + body + L + '</g>' + M + '</svg>'; }

/* the face of one card by its picture id: { svg, speed (0-3 notches; 0 = not a punch), col (the frame), pw (1-3; 0 = not a punch), tip, mark } */
export function face(id) {
  const c = CARDS[id];
  if (c) { const p = powerOf(id), z = zoneOf(id), sh = P[z] || P.face;
    return { svg: figure([[sh, HIT_RED]], MK[z] || '', HIT_RED), speed: SPEED_N[c.w], col: p.col, pw: POWER.indexOf(p) + 1, mark: z, tip: 'Lands on the ' + { face: 'head', chin: 'chin, from below', templeL: 'side of the head, from his right', templeR: 'side of the head, from his left', topR: 'top of the head, over his guard', gut: 'body', ribsL: 'ribs, from his right', ribsR: 'ribs, from his left' }[z] + '. ' + p.name.toLowerCase() + ' power.' }; }
  const head = (dx, dy) => '<g transform="translate(' + dx + ' ' + dy + ')">' + P.head + '</g>';
  const d = (svg, mark, tip, col = DEF) => ({ svg, speed: 0, col, pw: 0, mark, tip });
  switch (id) {
    case 'guard': return d(figure([], '<path d="M60 0 L96 12 L93 76 Q88 108 60 126 Q32 108 27 76 L24 12Z" fill-opacity=".18" stroke-width="4"/>', DEF), 'shield', 'Covers the head and the body front.');
    case 'blockhigh': return d(figure([[P.head, DEF]], '<rect x="22" y="40" width="76" height="13" rx="6" stroke-width="2"/>', DEF), 'bar_high', 'A wall in front of the head.');
    case 'blocklow': return d(figure([[P.torso, DEF]], '<rect x="22" y="104" width="76" height="13" rx="6" stroke-width="2"/>', DEF), 'bar_low', 'A wall in front of the belly.');
    case 'slip': return d(figure([[head(-26, 6), DEF]], '<path d="M100 40 L44 40" fill="none"/>' + AH(40, 40, 180), DEF, { head: [-26, 6], ghost: 'head' }), 'side_arrow', 'The head moves off the line of a straight punch.');
    case 'roll': return d(figure([[head(0, 18), DEF]], '<path d="M24 12 Q24 80 60 80 Q96 80 96 12" fill="none"/>' + AH(96, 8, -90), DEF, { head: [0, 18], ghost: 'head' }), 'u_arc', 'The head dips under a hook.');
    case 'clinch': return d(figure([], '<path d="M6 82 Q10 128 60 124 Q110 128 114 82" fill="none" stroke-width="7"/><path d="M12 66 Q20 100 60 96 Q100 100 108 66" fill="none" stroke-width="7"/>', DEF), 'arms', 'Ties him up.');
    case 'takeit': return d(figure([], '', '', { dim: 1 }), 'none', 'Nothing covered.', '#9aa6bd');
    case 'feint': return d(figure([[P.head, TRICK, 1], [P.torso, TRICK, 1]]), 'dashed', 'He looks at the punch you fake.', TRICK);
    case 'in': return d(figure([[P.legs, MOVE]], '', '', { scale: 1.04, ghost: 'scale:0.84' }), 'legs', 'A step closer.', MOVE);
    case 'back': return d(figure([[P.legs, MOVE]], '', '', { scale: 0.84, ghost: 'scale:1.04' }), 'legs', 'A step away.', MOVE);
    case 'circle': return d(figure([[P.legs, MOVE]], '', '', { dx: 12, ghost: 'dx:-18' }), 'legs', 'Off the ropes.', MOVE);
    default: return null; } }

/* SPEED: three short notches on the seat's top rim, n lit (cream), the rest dim (hover: the word) */
export const notches = (n) => '<span class="cfsp" data-tip="Speed: ' + SPEED_T[4 - n] + ' (' + n + ' of 3 notches). The faster punch goes first when two meet.">' + [1, 2, 3].map((i) => '<i class="' + (i <= n ? 'on' : '') + '"></i>').join('') + '</span>';
export const streaks = notches, chevrons = notches;   /* the old names (CARDFACE3 / 4) */
/* THE IMPACT MARK (no glow): 4 short sharp white strike lines round the spot the punch lands, a 1.5 px dark edge under them for
   contrast on bright art. Drawn only for a punch. */
export const STRIKE = [[-150, 7, 17], [-95, 8, 19], [-35, 7, 17], [25, 8, 16]];
const strikeSvg = () => '<svg viewBox="-20 -20 40 40" width="40" height="40">' + ['#000a', '#fff'].map((c, k) => '<g stroke="' + c + '" stroke-width="' + (k ? 2.4 : 4.4) + '" stroke-linecap="butt">'
  + STRIKE.map(([a, r0, r1]) => { const t = (a * Math.PI) / 180; return '<line x1="' + (Math.cos(t) * r0).toFixed(1) + '" y1="' + (Math.sin(t) * r0).toFixed(1) + '" x2="' + (Math.cos(t) * r1).toFixed(1) + '" y2="' + (Math.sin(t) * r1).toFixed(1) + '"/>'; }).join('') + '</g>').join('') + '</svg>';
/* everything the card face adds to a painted card: the strike lines in the painting (a punch), the corner falloff under HIT,
   the holo seat with its speed notches. Absolutely placed (cardface CSS), so the card's own flow (name, numbers, line) is untouched. */
export function faceRow(id, strike = true) { const f = face(id); if (!f) return '';
  const m = MARKS[PAINT[id]], h = strike && m && m.hit && f.pw ? m.hit : null;   /* strike = false: another deck's painting (its spot is not ours) */
  return (h ? '<div class="cfhit" style="--fx:' + h[0] + ';--fy:' + h[1] + '">' + strikeSvg() + '</div>' : '') + '<div class="cffade"></div>'
    + '<div class="cfseat pw' + f.pw + '" data-cf="' + id + '" data-mark="' + f.mark + '" data-tip="' + f.tip + '">' + (f.speed ? notches(f.speed) : '') + f.svg + '</div>'; }

/* THE SHORT LINE (critic 2: "one line, at most 18 characters, written for the space"): the card's line as it stands on the card;
   the full sentence stays in the hover panel. Unknown lines longer than 18 are cut at a word and the hover keeps them. */
export const LINE_MAX = 18;
const SHORT = [
  [/^COMBO \+(\d+) behind the .*/, 'combo crit +$1'], [/^\+ next punch crit \+(\d+)/, 'next +$1 crit'], [/^\+ head crit \+(\d+) after/, '+ head crit +$1'],
  [/^\+ head punches crit \+(\d+)/, '+ head crit +$1'], [/^\+ cannot be slipped/, "+ can't be slipped"], [/^- miss it and he leads/, '- miss: he leads'],
  [/^does not reach from \w+/, 'too far from here'], [/^needs (\d+) stamina/, 'needs $1 stamina'], [/^costs (\d+): not enough stamina/, 'needs $1 stamina'],
  [/^cooldown: back in (\d+)/, 'back in $1'], [/^no stamina or no guard/, 'no stamina / guard'], [/^\+ works on his .*/, '+ beats his punch'],
  [/^- a kick: only a Roll.*/, '- kick: Roll only'], [/^- his .* cannot be slipped/, "- can't slip it"], [/^the ropes are behind you/, 'ropes behind you'],
  [/^\+ his .* falls short/, '+ he falls short'], [/^- his .* still reaches/, '- still reaches'], [/^\+ land yours: he stops/, '+ land: he stops'],
  [/^nothing of yours reaches/, 'nothing reaches'], [/^too far: Close or Mid only/, 'Close or Mid only'], [/^- the referee takes a POINT/, '- loses a POINT'],
  [/^- the referee warns you/, '- ref warns you'], [/^\+ his combination ends, you lead/, '+ you lead'], [/^costs nothing/, 'free'],
  [/^the exchange ends here/, 'ends the exchange'], [/^- each block wears your guard \((\d+)\)/, '- wears guard ($1)'], [/^- if it fails you have no defence/, '- fail: no defence'],
  [/^\+ land it and he stops/, '+ land: he stops'], [/^\+ no defence for him/, "+ he can't defend"], [/^shows the first punch/, 'shows 1st punch'],
  [/^with (\d+) punches at most/, '$1 punches at most'], [/^your guard is broken/, 'guard broken'], [/^costs (\d+)$/, '$1 stamina'],
  [/^- not his counter/, '- not his counter'], [/^a kick ends the combination/, 'kick ends it'], [/^one kick a combination/, 'one kick only']];
export function shortLine(s) { let t = String(s || '').replace(/<[^>]+>/g, '').trim(); for (const [re, to] of SHORT) if (re.test(t)) { t = t.replace(re, to); break; }
  if (t.length <= LINE_MAX) return t; const cut = t.slice(0, LINE_MAX + 1), j = cut.lastIndexOf(' '); return (j > 8 ? cut.slice(0, j) : t.slice(0, LINE_MAX)).trim(); }

/* the legend strip over the hand (the first three fights; then the hover of a notch or the seat says it) */
export const LEGEND_FIGHTS = 3;
export function legend() { return '<div class="cfleg"><span>' + notches(3) + ' speed</span><span><i class="cflg"></i> where it lands</span><span><i class="cfld"></i> damage</span><span><i class="cfls"></i> stamina</span></div>'; }
/* the page counts the fights it has opened (localStorage); true while the legend should show */
export function legendOn(store = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!store) return true; const k = 'pc_cf_legend', n = +(store.getItem(k) || 0);
  if (!legendOn.counted) { legendOn.counted = 1; store.setItem(k, String(n + 1)); } return n < LEGEND_FIGHTS; }

/* ON PLAY (critic: "nothing soft"): the card he just clicked flashes 2 frames and shakes 4 px. The hand is redrawn after each click,
   so the click is remembered (id + time) and jolt(row) - called by f4_hand.js groupHand after every draw - plays it on the new card. */
let played = null;
export function jolt(row) { if (!played || performance.now() - played.t > 400) return; const el = row.querySelector('.ac[data-id="' + played.id + '"]'); played = null;
  if (el) { el.classList.remove('cfjolt'); void el.offsetWidth; el.classList.add('cfjolt'); } }

/* the fonts and the card face styles; scoped under .cf, the new face under X = a card that carries a holo seat */
const X = '.cf .ac:has(>.cfseat)', Y = '.cf .ac';
export const CF_CSS = String.raw`
@font-face{font-family:'CF Display';src:url(fonts/BebasNeue-Regular.ttf) format('truetype');font-display:block}
@font-face{font-family:'CF Label';src:url(fonts/Barlow-SemiBold.ttf) format('truetype');font-display:block}
.cf .ac h3{font-family:'CF Display',sans-serif;font-weight:400;font-style:italic;font-size:26px;line-height:1;letter-spacing:.6px;margin:0 8px;text-shadow:0 2px 0 #000,0 1px 3px #000;white-space:normal;overflow:visible;text-overflow:clip}
.cf .ac .nb b,.cf .ac .big,.cf .ac .num,.cf .cost{font-family:'CF Display',sans-serif;font-weight:400;font-style:italic;letter-spacing:.5px}
.cf .ac .nb b{font-size:23px;margin-top:0}.cf .ac .nb span:first-child b{font-size:27px}.cf .ac .big{font-size:30px;padding:2px 9px 0}
.cf .cost{font-size:25px;font-style:normal;padding-top:2px}.cf .ac .num{font-size:22px}
.cf .ac .nb span,.cf .ac .nb span i{font-family:'CF Label',sans-serif;font-size:10px;letter-spacing:1px;font-style:normal}
.cf .ac .sm,.cf .ac .fx1{font-family:'CF Label',sans-serif;font-style:normal}
.cf .ac .k{margin:0 6px}
` + [
  /* NO GLOW (his "stop using this annoying glow remove it from everywhere"): the picked card is a plain 3 px gold frame, no inner
     bloom, no sheen sweep; no frame has a glowing inset */
  '.cf .ac.pick::after{border-color:#ffd34d;border-width:3px;box-shadow:none;background:none;animation:none}', '.cf .ac::after{box-shadow:inset 0 0 0 1px #0008}',
  /* a. one thin frame (2.5 px) in the power colour (punch) or the family colour */
  X + '::after{border-width:2.5px;box-shadow:none}', X + ':has(>.cfseat.pw1)::after{border-color:#ffe36e}', X + ':has(>.cfseat.pw2)::after{border-color:#ff9a2e}', X + ':has(>.cfseat.pw3)::after{border-color:#ff3b30}',
  X + '.pick::after{border-color:#ffd34d;border-width:3px}',
  X + '::before{height:44%;background:linear-gradient(#0000,#000c 34%,#000f 66%)}',
  /* STAMINA IS GREEN (his "use different colours for damage and stamina"): the cost coin is a green coin with a dark number */
  '.cf .ac>.cost{background:radial-gradient(circle at 35% 30%,#b9ffd2,#2fd677 48%,#0f7a3c);color:#06210f}',
  X + '>.cost{left:7px;top:7px;width:30px;height:30px;font-size:22px;box-shadow:0 1px 3px #000c,inset 0 -2px 0 #0004}',
  /* 7. IN SLOT n: a blue slot coin beside the cost coin, the card dimmed 30% - nothing across the painting */
  '.cf .ac>.num{left:42px!important;top:7px;transform:none;min-width:0;width:28px;height:28px;padding:0;border-radius:50%;font-size:19px;font-style:normal;box-shadow:0 1px 3px #000c;border:2px solid #cfe2ff;background:#2f7bff}', '.cf .ac>.num small{display:none}',
  '.cf .ac.pick>.art{opacity:.7}', '.cf .ac.pick:has(>.num)>*:not(.art):not(.num):not(.cost):not(.cfseat){opacity:.7}',
  /* 8. HIT / STOPS: a big plain number on a soft dark corner falloff (a shadow, never a glow), the number with a hard dark edge */
  X + '>.cffade{position:absolute;right:0;top:0;width:104px;height:78px;background:radial-gradient(ellipse at 100% 0,#000e 0,#000b 40%,#0000 74%);z-index:1;pointer-events:none}',
  /* (every card, with or without a holo: another deck's grappling card reads the same) */
  Y + ' .nb span:first-child{right:9px;top:9px;padding:0;background:none;border:0;text-align:right}', Y + ' .nb span:first-child i{font-size:11px;letter-spacing:1.5px;color:#e9edf5;text-shadow:0 1px 2px #000}',
  Y + ' .nb span:first-child b{font-size:34px;line-height:.9;text-shadow:0 2px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 3px 4px #000}',
  Y + ' .big{right:9px;top:12px;padding:0;max-width:96px;background:none;border:0;font-size:31px;line-height:.9;text-shadow:0 2px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 3px 4px #000}',
  /* the bottom: the name over the full width, under it the labelled numbers left of the seat, the one short line full width under all */
  X + '{padding-bottom:4px}', X + ' h3{margin:0 6px 3px;text-align:left;white-space:normal;overflow:visible;text-overflow:clip;line-height:.95}',
  X + ' .nb{margin:0 44px 0 8px;justify-content:flex-start;flex-wrap:wrap;column-gap:7px;row-gap:1px;min-height:44px;align-content:flex-start;align-items:baseline}',
  Y + ' .nb{justify-content:flex-start;flex-wrap:wrap;column-gap:7px;row-gap:1px;align-items:baseline}', Y + ' .nb span:not(:first-child){display:flex;align-items:baseline;gap:3px;position:static}',
  Y + ' .nb span:not(:first-child) i{display:inline;font:700 10px/1 "CF Label",sans-serif;letter-spacing:.8px;color:#d7deeb;text-shadow:0 1px 1px #000}',
  Y + ' .nb span:not(:first-child) b{font-size:19px;line-height:1;margin:0;letter-spacing:0;white-space:nowrap;text-shadow:0 1px 0 #000}',
  /* 3. DAMAGE RED, CRIT GOLD, x crit damage red */
  Y + ' .nb .d b{color:#ff5a4f}', Y + ' .nb .c b{color:#ffc83a}', Y + ' .nb .x b{color:#ff5a4f}', Y + ' .nb .x i{color:#ff9d93}', Y + ' .nb .c b.up{color:#ffc83a}', Y + ' .nb .c b.up::after{content:"\\25B2";font-size:9px;margin-left:1px;color:#5fe08e}',
  /* 5. the one short line: full width at the foot, under the seat, never cut (18 characters fit at 14 px) */
  X + ' .fx1{margin:3px 8px 0 8px;text-align:left;font-size:14px;line-height:16px;height:16px;white-space:nowrap;overflow:visible;max-height:none;-webkit-line-clamp:unset}',
  X + ' .sm{margin:0 44px 2px 9px;text-align:left;font-size:13px;line-height:1.1}', X + ' .pk{margin:4px 6px 0}',
  X + ':not(:has(.fx1)) .nb,' + X + ':not(:has(.fx1)) .sm{margin-bottom:19px}',
  /* 2. THE IMPACT MARK in the painting: crisp white strike lines on the spot the punch lands (no blur, no blend, no pulse) */
  X + '>.cfhit{position:absolute;z-index:1;pointer-events:none;width:40px;height:40px;margin:-20px 0 0 -20px;left:calc(50% + (var(--fx) - .5) * max(100%, 157.34px));top:calc(var(--fy) * 100%)}', X + '>.cfhit svg{display:block}',
  '.ac.off>.cfhit{opacity:.4}',
  /* 1. OUR HOLO, small, in a plain dark seat bottom-right (no gold, no medallion), under the painted men; 6. speed notches on its rim */
  X + '>.cfseat{position:absolute;z-index:4;right:6px;bottom:18px;width:34px;height:50px;box-sizing:border-box;border-radius:7px;display:flex;align-items:flex-end;justify-content:center;background:#05070cc4;border:1px solid #6fd3ff55;opacity:1!important;filter:none!important}',
  X + '>.cfseat .cffig{flex:none;display:block}', X + ':not(:has(.fx1))>.cfseat{bottom:8px}',
  X + '>.cfseat>.cfsp{position:absolute;left:3px;top:-4px;display:flex;gap:2px}',
  '.cfsp{display:inline-flex;gap:3px}.cfsp i{display:block;width:7px;height:5px;background:#fff2d6;opacity:.22;transform:skewX(-30deg);border:1px solid #000a}.cfsp i.on{opacity:1}',
  X + '.off h3,' + X + '.off .nb,' + X + '.off .k{opacity:.6}',
  /* ON PLAY: 2 white frames + a 4 px shake, nothing soft */
  '.cf .ac.cfjolt{animation:cfjolt .2s steps(1,end)}', '.cf .ac.cfjolt>.art::after{content:"";position:absolute;inset:0;background:#fff;animation:cfflash .07s steps(1,end) forwards}',
  '@keyframes cfjolt{0%{translate:4px 0}25%{translate:-4px 0}50%{translate:3px 0}75%{translate:-2px 0}100%{translate:0 0}}', '@keyframes cfflash{0%{opacity:.85}50%{opacity:.5}100%{opacity:0}}',
  /* the legend over the hand */
  '#q .cfleg{display:inline-flex;margin-left:14px;vertical-align:middle;letter-spacing:0;text-transform:none;font-style:normal;padding:1px 9px}',
  '.cfleg{display:flex;gap:16px;align-items:center;font:600 13px "CF Label",sans-serif;color:#e9edf5;background:#0b0e16d9;border:1px solid #ffffff33;border-radius:5px;padding:3px 10px;width:max-content;text-shadow:0 1px 1px #000}',
  '.cfleg span{display:flex;align-items:center;gap:5px}.cfleg .cfsp{gap:2px}.cfleg i.cflg{width:13px;height:13px;background:#ff3b30;border-radius:50%;border:2px solid #6fd3ff}',
  '.cfleg i.cfld{width:12px;height:12px;border-radius:2px;background:#ff5a4f}.cfleg i.cfls{width:13px;height:13px;border-radius:50%;background:#2fd677}',
  /* the answer cards with buttons (Block high / low, Slip / Roll): the two choices are full-width halves on their own row, the seat a little higher */
  '.cf .ac.haspk .pk{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:4px 6px 0;flex-wrap:nowrap}', '.cf .ac.haspk .pk button.b{min-width:0;padding:3px 2px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:clip;transform:none}',
  '.cf .ac.haspk .pk button.b:nth-child(n+3){grid-column:auto}', '.cf .ac.haspk:has(>.cfseat) .sm{margin-right:44px}', '.cf .ac.haspk:has(>.cfseat)>.cfseat{bottom:44px}'
].join('\n');
/* add the fonts and the styles once (no SVG filter any more: nothing on a card is blurred) */
export function injectCardFace(doc = document) { if (doc.getElementById('cfcss')) return;
  const s = doc.createElement('style'); s.id = 'cfcss'; s.textContent = CF_CSS; doc.head.appendChild(s);
  doc.addEventListener('click', (e) => { const c = e.target.closest && e.target.closest('.ac.click[data-id]'); if (c) played = { id: c.dataset.id, t: performance.now() }; }, true); }
