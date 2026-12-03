/* cardface.js (CARDFACE2, S597, his board marks 2026-12-03-10; CARDFACE3 the same day, his evening note): the card face of the fight -
   a SMALL INK FIGURE (dark silhouette, thin gold rim, like the card's own ink and gold) in the bottom-right corner of the painting that
   lights the part a punch hits (its POWER is the light's colour) or the part a defence covers; a punch's speed as 1-3 gold chevrons;
   and the game fonts (Bebas Neue for names and big numbers, slanted; Barlow SemiBold upright for small labels; both OFL, fonts/).
   Pure: functions that return HTML/CSS strings; injectCardFace() adds the fonts + styles once. Nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';

/* POWER by the card's printed damage, one scale on every card (CARDS dmg 2-3 / 4-7 / 9 = the light / medium / heavy weights) */
export const POWER = [
  { max: 3, name: 'LIGHT', col: '#ffe36e' },
  { max: 7, name: 'MEDIUM', col: '#ff9a2e' },
  { max: 99, name: 'HEAVY', col: '#ff3b30' }];
export const powerOf = (id) => POWER.find((p) => CARDS[id].dmg <= p.max);
const DEF = '#4da3ff', MOVE = '#5fe08e', TRICK = '#b48cff';

/* where a punch lands on a man FACING you: his right side is on your left. A lead (left) hook hits his right side, a rear hook
   his left; an uppercut the chin; the overhand comes over the top of his left side; body hooks the ribs, body straights the gut */
export function zoneOf(id) { const c = CARDS[id]; if (!c) return '';
  if (c.zone === 'body') return c.line === 'hook' ? (c.hand === 'lead' ? 'ribsL' : 'ribsR') : 'gut';
  if (c.line === 'up') return 'chin';
  if (c.line === 'hook') return id === 'over' ? 'topR' : c.hand === 'lead' ? 'templeL' : 'templeR';
  return 'face'; }

/* the figure, viewBox 40 x 64, standing in guard. P: the shapes of each part */
const P = {
  head: '<circle cx="20" cy="9.5" r="6.8"/>',
  face: '<circle cx="20" cy="9.5" r="6.8"/>',
  chin: '<path d="M14.6 12.6 Q20 19.4 25.4 12.6 Q20 15.4 14.6 12.6Z"/>',
  templeL: '<path d="M20 2.7 A6.8 6.8 0 0 0 20 16.3 Q16.6 9.5 20 2.7Z"/>',
  templeR: '<path d="M20 2.7 A6.8 6.8 0 0 1 20 16.3 Q23.4 9.5 20 2.7Z"/>',
  topR: '<path d="M14 6 A6.8 6.8 0 0 1 26.6 8 Q20 4.4 14 6Z"/><path d="M20 2.7 A6.8 6.8 0 0 1 20 16.3 Q23.4 9.5 20 2.7Z"/>',
  torso: '<path d="M11 21 Q20 18 29 21 L27 40 Q20 42 13 40Z"/>',
  gut: '<ellipse cx="20" cy="31.5" rx="5.4" ry="5.6"/>',
  ribsL: '<path d="M11.4 24 L15.6 24.5 L15.4 38.5 L13.1 39.6Z"/>',
  ribsR: '<path d="M28.6 24 L24.4 24.5 L24.6 38.5 L26.9 39.6Z"/>',
  legs: '<path d="M14.6 40.5 L12.4 52 L11.6 62 L15.4 62 L16.6 52 L19 41.6Z M25.4 40.5 L27.6 52 L28.4 62 L24.6 62 L23.4 52 L21 41.6Z"/>' };
/* the arms, by pose: where the gloves are */
const ARMS = {
  guard: 'M11 22 L7.8 31 L14 18.4 M29 22 L32.2 31 L26 18.4', gloves: [[15.2, 16.4], [24.8, 16.4]],
  high: 'M11 22 L8.2 28 L16 9.8 M29 22 L31.8 28 L24 9.8', glovesHigh: [[16.2, 8.6], [23.8, 8.6]],
  low: 'M11 22 L9 30 L15.4 31 M29 22 L31 30 L24.6 31', glovesLow: [[15.6, 30.4], [24.4, 30.4]],
  hold: 'M11 22 L4.6 26 L8 19 M29 22 L35.4 26 L32 19', glovesHold: [[8, 18.2], [32, 18.2]] };

/* CARDFACE3 (his evening note 3 Dec: "the holo is terrible looking compared to the background art , one says fast which is speed the
   other says mid wihch range"): the figure is no longer a cyan holo. It is drawn like the card itself - a solid dark INK silhouette
   (the card frame's dark) with a thin GOLD rim like the card border, small, in the bottom-right corner of the painting; only the
   part hit glows in the power colour (a defence: the covered part in the defence blue). No word beside it: a punch's speed is
   1-3 gold chevrons (hover: "Speed: fast / medium / slow"), never FAST / MID / SLOW (MID is a range word on this screen). */
export const INK = '#15110b', RIM = '#ffc83a';
export const SPEED_N = ['', 3, 2, 1];                        /* by weight: light = 3 chevrons (fast), medium 2, heavy 1 */
export const SPEED_T = ['', 'fast', 'medium', 'slow'];
/* the figure as SVG. lit: [[shapes, colour, dashed?]] drawn over the ink; o: { pose, head:[dx,dy], ghost, scale, dx, dim } */
export function figure(lit, o = {}) {
  const pose = o.pose || 'guard', arms = { guard: [ARMS.guard, ARMS.gloves], high: [ARMS.high, ARMS.glovesHigh], low: [ARMS.low, ARMS.glovesLow], hold: [ARMS.hold, ARMS.glovesHold] }[pose];
  const hd = o.head || [0, 0];
  /* one body: the rim pass (gold, a little wider) under the ink pass, so the gold shows as a thin edge all round */
  const shapes = (armW) => '<g transform="translate(' + hd[0] + ' ' + hd[1] + ')">' + P.head + '</g>' + P.torso + P.legs
    + '<path d="' + arms[0] + '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="' + armW + '"/>'
    + arms[1].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2.7"/>').join('');
  const body = (op) => '<g opacity="' + op + '"><g fill="' + RIM + '" stroke="' + RIM + '" stroke-width="1.7" stroke-linejoin="round">' + shapes(4.6) + '</g>'
    + '<g fill="' + INK + '" stroke="' + INK + '" stroke-width="0.2" stroke-linejoin="round">' + shapes(2.8) + '</g></g>';
  const ghostBody = (headOnly) => '<g fill="none" stroke="' + RIM + '" stroke-width="0.9" stroke-dasharray="2 1.5" opacity=".55">' + (headOnly ? P.head : P.head + P.torso + P.legs) + '</g>';
  const tf = 'translate(' + (o.dx || 0) + ' 0) translate(20 62) scale(' + (o.scale || 1) + ') translate(-20 -62)';
  const ghost = o.ghost ? '<g transform="translate(' + (o.ghost.dx || 0) + ' 0) translate(20 62) scale(' + (o.ghost.scale || 1) + ') translate(-20 -62)">' + ghostBody(o.ghost.headOnly) + '</g>' : '';
  const L = lit.map(([sh, col, dash]) => '<g fill="' + col + '" stroke="' + col + '" stroke-width="' + (dash ? 1.1 : 0.5) + '"' + (dash ? ' fill-opacity=".22" stroke-dasharray="2.2 1.4"' : ' fill-opacity=".95"') + ' filter="url(#cfGlow)">' + sh + '</g>').join('');
  return '<svg class="cffig" viewBox="-2 0 44 64" width="34" height="50" aria-hidden="true">' + ghost + '<g transform="' + tf + '"' + (o.dim ? ' opacity=".5"' : '') + '>' + body(1) + L + '</g></svg>'; }

/* the face of one card by its picture id: { svg, speed (0-3 chevrons; 0 = not a punch), col, tip } */
export function face(id) {
  const c = CARDS[id];
  if (c) { const p = powerOf(id), z = zoneOf(id), sh = P[z] || P.face;
    return { svg: figure([[sh, p.col]]), speed: SPEED_N[c.w], col: p.col, tip: p.name.toLowerCase() + ' power to the ' + { face: 'head', chin: 'chin', templeL: 'side of the head', templeR: 'side of the head', topR: 'top of the head', gut: 'body', ribsL: 'ribs', ribsR: 'ribs' }[z] }; }
  const head = (dx, dy) => '<g transform="translate(' + dx + ' ' + dy + ')">' + P.head + '</g>';
  const d = (svg, tip, col = DEF) => ({ svg, speed: 0, col, tip });
  switch (id) {
    case 'guard': return d(figure([[P.head, DEF], [P.torso, DEF]]), 'covers the head and the body front');
    case 'blockhigh': return d(figure([[P.head, DEF]], { pose: 'high' }), 'covers the head');
    case 'blocklow': return d(figure([[P.torso, DEF]], { pose: 'low' }), 'covers the body');
    case 'slip': return d(figure([[head(-6, 2.4), DEF]], { head: [-6, 2.4], ghost: { headOnly: 1 } }), 'the head moves off the line of a straight punch');
    case 'roll': return d(figure([[head(-3.4, 7.6), DEF]], { head: [-3.4, 7.6], ghost: { headOnly: 1 } }), 'the head dips under a hook');
    case 'clinch': return d(figure([[P.torso, DEF]], { pose: 'hold' }), 'ties him up');
    case 'takeit': return d(figure([], { dim: 1 }), 'nothing covered', '#9aa6bd');
    case 'feint': return d(figure([[P.head, TRICK, 1], [P.torso, TRICK, 1]]), 'he looks at your first punch', TRICK);
    case 'in': return d(figure([[P.legs, MOVE]], { scale: 1.06, ghost: { scale: 0.84 } }), 'a step closer', MOVE);
    case 'back': return d(figure([[P.legs, MOVE]], { scale: 0.84, ghost: { scale: 1.06 } }), 'a step away', MOVE);
    case 'circle': return d(figure([[P.legs, MOVE]], { dx: 4, ghost: { dx: -6 } }), 'off the ropes', MOVE);
    default: return null; } }

/* the speed of a punch: 1-3 gold chevrons, lit by speed, the rest dark (hover: the word) */
export const chevrons = (n) => '<span class="cfsp" data-tip="Speed: ' + SPEED_T[4 - n] + '">' + [1, 2, 3].map((i) => '<i class="' + (i <= n ? 'on' : '') + '"></i>').join('') + '</span>';
/* the corner badge: the speed chevrons (a punch) and the ink figure, bottom right of the painting, above the name. No word. */
export function faceRow(id) { const f = face(id); if (!f) return '';
  return '<div class="cfrow" data-cf="' + id + '" data-tip="' + f.tip + '">' + (f.speed ? chevrons(f.speed) : '') + f.svg + '</div>'; }

/* the fonts and the card face styles; scoped under .cf so a page turns them on with one class */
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
.cfrow{order:-1;display:flex;align-items:flex-end;justify-content:flex-end;gap:4px;height:50px;margin:0 7px -4px auto;padding:0;width:max-content;position:relative;z-index:2}
.cfrow .cffig{flex:none;filter:drop-shadow(0 1px 2px #000c)}
.cfsp{display:flex;gap:1px;margin-bottom:3px;filter:drop-shadow(0 1px 1px #000)}.cfsp i{width:7px;height:11px;background:#3a2f1a;clip-path:polygon(0 0,45% 0,100% 50%,45% 100%,0 100%,55% 50%)}.cfsp i.on{background:#ffc83a}
.ac.off .cfrow{opacity:.5}
.ac.haspk .cfrow{height:40px;margin-top:-2px}.ac.haspk .cffig{width:27px;height:40px}.ac.haspk h3{font-size:24px}
`;
/* add the fonts, the styles and the glow filter once */
export function injectCardFace(doc = document) { if (doc.getElementById('cfcss')) return;
  const s = doc.createElement('style'); s.id = 'cfcss'; s.textContent = CF_CSS; doc.head.appendChild(s);
  const d = doc.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = '<svg width="0" height="0"><defs><filter id="cfGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
  doc.body.appendChild(d); }
