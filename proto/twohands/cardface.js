/* cardface.js (CARDFACE2 / 3 / 4 / 5, S597): the face of a fight card.
   CARDFACE5 (his marks of 4 Dec on cards v2 / v3 - "why you dont make our holo smaller ?", "stop using this annoying glow remove it
   from everywhere and use better effect", "remove the word costs ?", "use different colours for damage and stamina" - then the
   CARDFACE4C critic's list): the card's figure is OUR HOLO (HOLOFIX1: the muscle picture, f4_holo.js -
   never a drawn figure), small (32 x 46, in a 34 x 50 seat - smaller than CARDFACE4's 36 x 54 figure) in a plain dark seat bottom-right, the part it hits lit RED, a hook's arc from its side, the
   uppercut's rising stroke; speed = three short notches on the seat's rim. NO GLOW anywhere: no flare in the painting (a crisp
   impact mark instead - 4 short white strike lines on the spot the punch lands, no blur), no glow filter, no glowing frame or
   streak. Damage RED, stamina GREEN (the cost coin), crit GOLD; every number labelled (DMG / CRIT / x crit damage). One short
   line (18 characters at most, shortLine()), the full sentence in the hover. On PLAY the card flashes 2 frames and shakes 4 px.
   Pure: functions that return HTML/CSS strings; injectCardFace() adds the fonts + styles once. Nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';
import { holoFig, sexOf, VIEW } from './f4_holo.js';   /* HOLOFIX1: the card's figure is OUR HOLO picture */

/* POWER by the card's printed damage, one scale on every card (CARDS dmg 2-3 / 4-7 / 9 = the light / medium / heavy weights):
   the frame's colour. The lit target on the holo is always RED (damage is red). */
export const POWER = [
  { max: 3, name: 'LIGHT', col: '#ffe36e' },
  { max: 7, name: 'MEDIUM', col: '#ff9a2e' },
  { max: 99, name: 'HEAVY', col: '#ff3b30' }];
export const powerOf = (id) => POWER.find((p) => CARDS[id].dmg <= p.max);
const DEF = '#4da3ff', MOVE = '#5fe08e', TRICK = '#b48cff';
/* CARDFACE6B (his OK on the sheet, Q-S294-395 "Holo on every card: red where it lands, blue where it covers"): a defence lights
   the part it COVERS in COVER blue on a dimmed figure. COVERS = the parts a card covers (Fight4CardFace.gd COVERS: the same table,
   tests/fight4_cardface_test.gd compares the homes). */
export const COVER = '#2f7bff';
export const COVERS = { blockhigh: ['head'], blocklow: ['body'], guard: ['head', 'body'], slip: ['head'], roll: ['head'], clinch: ['arms'] };
const cov = (id) => Object.fromEntries(COVERS[id].map((p) => [p, COVER]));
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

/* OUR HOLO (HOLOFIX1, owner 4 Dec: "fix the holo everywhere"): the bought muscle figure (f4_holo.js holoFig), cropped head to the
   thighs (CROPS.card) at 32 x 46 - never a figure drawn from circles and lines. The part a punch hits is lit RED through its mask
   (chin / temple / top of the head / gut / ribs / legs); what a defence covers is lit WHITE; steps light the legs green; the feint
   the head and body purple. The marks that say HOW stay short hard lines over the picture (a dark edge under each, no blur), in the
   card crop's units (VIEW.card 80 x 115: x = % of the picture's width - 10, y = % of its width down from the top). Same numbers in
   scripts/ui/fight4/Fight4CardFace.gd. */
let SEX = 'm';
export function setCardSex(s) { SEX = sexOf(s); }
const AH = (x, y, a) => '<path d="M0 -4.5 L6.5 0 L0 4.5Z" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"/>';
const MK = {
  templeL: '<path d="M24 40 Q22 6 31 9" fill="none"/>' + AH(33, 10, 20),
  templeR: '<path d="M56 40 Q58 6 49 9" fill="none"/>' + AH(47, 10, 160),
  topR: '<path d="M57 24 Q56 -2 45 1.5" fill="none"/>' + AH(43, 2, 165),
  chin: '<path d="M40 38 L40 27" fill="none"/>' + AH(40, 24, -90),
  ribsL: '<path d="M20 72 Q17 50 26 51" fill="none"/>' + AH(28, 51.5, 10),
  ribsR: '<path d="M60 72 Q63 50 54 51" fill="none"/>' + AH(52, 51.5, 170),
  bar_high: '<rect x="28" y="12" width="24" height="6" rx="2"/>',
  bar_low: '<rect x="26" y="60" width="28" height="6" rx="2"/>',
  shield: '<path d="M40 0 L54 4 L53 34 Q50 52 40 60 Q30 52 27 34 L26 4Z" fill-opacity=".18" stroke-width="3"/>',
  side_arrow: '<path d="M54 12 L30 12" fill="none"/>' + AH(27, 12, 180),
  u_arc: '<path d="M30 2 Q30 30 40 30 Q50 30 50 2" fill="none"/>' + AH(50, 1, -90),
  arms: '<path d="M12 52 Q14 80 40 78 Q66 80 68 52 M16 40 Q20 64 40 62 Q60 64 64 40" fill="none"/>' };
export const MARK_UNITS = VIEW.card;
export const SPEED_N = ['', 3, 2, 1];                        /* by weight: light = 3 notches (fast), medium 2, heavy 1 */
export const SPEED_T = ['', 'fast', 'medium', 'slow'];
/* the holo on a card (32 x 46 at hand size). lit: {part: colour}; mk: a MK key; mkCol: its colour; o: {ghost:{scale|dx}, scale, dx, dim} */
export function figure(lit, mk = '', mkCol = '', o = {}) {
  const m = MK[mk] ? ['#000000b0', mkCol].map((c, k) => '<g class="' + (k ? 'cfmk' : 'cfmke') + '" fill="' + c + '" stroke="' + c + '" stroke-width="' + (k ? 4 : 6.5) + '" stroke-linecap="round" stroke-linejoin="round">' + MK[mk] + '</g>').join('') : '';
  return holoFig({ sex: SEX, h: 46, crop: 'card', lit, marks: m, cls: 'cffig', ghost: o.ghost, scale: o.scale, dx: o.dx, dim: o.dim, cover: o.cover }); }

/* the face of one card by its picture id: { svg, speed (0-3 notches; 0 = not a punch), col (the frame), pw (1-3; 0 = not a punch), tip, mark } */
export function face(id) {
  const c = CARDS[id];
  if (c) { const p = powerOf(id), z = zoneOf(id);
    return { svg: figure({ [z === 'face' ? 'head' : z]: HIT_RED }, MK[z] ? z : '', HIT_RED), speed: SPEED_N[c.w], col: p.col, pw: POWER.indexOf(p) + 1, mark: z, tip: 'Lands on the ' + { face: 'head', chin: 'chin, from below', templeL: 'side of the head, from his right', templeR: 'side of the head, from his left', topR: 'top of the head, over his guard', gut: 'body', ribsL: 'ribs, from his right', ribsR: 'ribs, from his left', legs: 'legs' }[z] + '. ' + p.name.toLowerCase() + ' power.' }; }
  const d = (svg, mark, tip, col = DEF) => ({ svg, speed: 0, col, pw: 0, mark, tip });
  switch (id) {
    case 'guard': return d(figure(cov(id), 'shield', DEF, { cover: 1 }), 'shield', 'Covers the head and the body front.');
    case 'blockhigh': return d(figure(cov(id), 'bar_high', DEF, { cover: 1 }), 'bar_high', 'A wall in front of the head.');
    case 'blocklow': return d(figure(cov(id), 'bar_low', DEF, { cover: 1 }), 'bar_low', 'A wall in front of the belly.');
    case 'slip': return d(figure(cov(id), 'side_arrow', DEF, { cover: 1 }), 'side_arrow', 'The head moves off the line of a straight punch.');
    case 'roll': return d(figure(cov(id), 'u_arc', DEF, { cover: 1 }), 'u_arc', 'The head dips under a hook.');
    case 'clinch': return d(figure(cov(id), 'arms', DEF, { cover: 1 }), 'arms', 'Ties him up.');
    case 'takeit': return d(figure({}, '', '', { dim: 1 }), 'none', 'Nothing covered.', '#9aa6bd');
    case 'feint': return d(figure({ head: TRICK, body: TRICK }), 'dashed', 'He looks at the punch you fake.', TRICK);
    case 'in': return d(figure({ legs: MOVE }, '', '', { scale: 1.04, ghost: { scale: 0.84 } }), 'legs', 'A step closer.', MOVE);
    case 'back': return d(figure({ legs: MOVE }, '', '', { scale: 0.84, ghost: { scale: 1.04 } }), 'legs', 'A step away.', MOVE);
    case 'circle': return d(figure({ legs: MOVE }, '', '', { dx: 5, ghost: { dx: -7 } }), 'legs', 'Off the ropes.', MOVE);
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
  [/^- not his counter/, '- not his counter'], [/^IN (\d+)%: jams any kick.*/, 'IN $1%: jams the kick']];
export function shortLine(s) { let t = String(s || '').replace(/<[^>]+>/g, '').trim(); for (const [re, to] of SHORT) if (re.test(t)) { t = t.replace(re, to); break; }
  const M = 2 * LINE_MAX; if (t.length <= M) return t; const cut = t.slice(0, M + 1), j = cut.lastIndexOf(' '); return (j > 8 ? cut.slice(0, j) : t.slice(0, M)).trim(); }   /* KICKUI1 bug 6: two lines of 18 - a sentence is never chopped at one line ("IN 67%: jams any") */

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
  X + ' .fx1{margin:3px 8px 0 8px;text-align:left;font-size:14px;line-height:16px;min-height:16px;height:auto;white-space:normal;overflow:visible;max-height:32px;-webkit-line-clamp:unset}',   /* KICKUI1 bug 6: the line may take two rows */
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
