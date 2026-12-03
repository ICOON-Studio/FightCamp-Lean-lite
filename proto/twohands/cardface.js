/* cardface.js (CARDFACE2, S597, his board marks 2026-12-03-10): the card face of the fight - a SMALL HOLO BODY in place of the
   "FAST · HEAD" line that lights the part a punch hits (its POWER is the light's colour) or the part a defence covers, and the
   game fonts (Bebas Neue for names and big numbers, slanted; Barlow SemiBold upright for small labels; both OFL, files in fonts/).
   Pure: functions that return HTML/CSS strings; injectCardFace() adds the fonts + styles once. Nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';

/* POWER by the card's printed damage, one scale on every card (CARDS dmg 2-3 / 4-7 / 9 = the light / medium / heavy weights) */
export const POWER = [
  { max: 3, name: 'LIGHT', col: '#ffe36e' },
  { max: 7, name: 'MEDIUM', col: '#ff9a2e' },
  { max: 99, name: 'HEAVY', col: '#ff3b30' }];
export const powerOf = (id) => POWER.find((p) => CARDS[id].dmg <= p.max);
export const SPEED_W = ['', 'FAST', 'MID', 'SLOW'];   /* by weight: speed 3 / 2 / 1 on the page */
const HOLO = '#5fd8ff', DEF = '#4da3ff', MOVE = '#5fe08e', TRICK = '#b48cff';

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

/* the figure as SVG. lit: [[shapes, colour, dashed?]] drawn over the holo; o: { pose, head:[dx,dy], ghost, scale, dx, dim } */
/* the impact point of each target, and a small spark drawn there in the power colour */
const HIT_AT = { face: [20, 9.5], chin: [20, 15.6], templeL: [14.6, 8.6], templeR: [25.4, 8.6], topR: [22.6, 4.2], gut: [20, 31.5], ribsL: [13.6, 31], ribsR: [26.4, 31] };
const spark = ([x, y], col) => '<g transform="translate(' + x + ' ' + y + ')" filter="url(#cfGlow)"><path d="M0 -5.2 L1.2 -1.2 L5.2 0 L1.2 1.2 L0 5.2 L-1.2 1.2 L-5.2 0 L-1.2 -1.2Z" fill="' + col + '"/><circle r="1.5" fill="#fff"/></g>';
export function figure(lit, o = {}) {
  const pose = o.pose || 'guard', arms = { guard: [ARMS.guard, ARMS.gloves], high: [ARMS.high, ARMS.glovesHigh], low: [ARMS.low, ARMS.glovesLow], hold: [ARMS.hold, ARMS.glovesHold] }[pose];
  const hd = o.head || [0, 0], body = (op, dash) => '<g fill="' + HOLO + '1f" stroke="' + HOLO + '" stroke-width="1.35" stroke-linejoin="round" opacity="' + op + '"' + (dash ? ' stroke-dasharray="2 1.6" fill-opacity="0"' : '') + '>'
    + '<g transform="translate(' + hd[0] + ' ' + hd[1] + ')">' + P.head + '</g>' + P.torso + P.legs
    + '<path d="' + arms[0] + '" fill="none" stroke-linecap="round" stroke-width="2.2"/>'
    + arms[1].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2.7"/>').join('') + '</g>';
  const tf = 'translate(' + (o.dx || 0) + ' 0) translate(20 62) scale(' + (o.scale || 1) + ') translate(-20 -62)';
  const ghost = o.ghost ? '<g transform="translate(' + (o.ghost.dx || 0) + ' 0) translate(20 62) scale(' + (o.ghost.scale || 1) + ') translate(-20 -62)">' + (o.ghost.headOnly ? '<g fill="none" stroke="' + HOLO + '" stroke-width="1" stroke-dasharray="2 1.6" opacity=".7">' + P.head + '</g>' : body(0.5, true)) + '</g>' : '';
  const L = lit.map(([sh, col, dash]) => '<g fill="' + col + '" stroke="' + col + '" stroke-width="' + (dash ? 1.3 : 0.6) + '"' + (dash ? ' fill-opacity=".18" stroke-dasharray="2.2 1.4"' : ' fill-opacity=".9"') + ' filter="url(#cfGlow)">' + sh + '</g>').join('');
  return '<svg class="cffig" viewBox="-2 0 44 64" width="38" height="55" aria-hidden="true">' + ghost + '<g transform="' + tf + '"' + (o.dim ? ' opacity=".45"' : '') + '>' + body(1) + L + (o.spark ? spark(HIT_AT[o.spark[0]], o.spark[1]) : '') + '</g></svg>'; }

/* the face of one card by its picture id: { svg, word, wcol, tip } */
export function face(id) {
  const c = CARDS[id];
  if (c) { const p = powerOf(id), z = zoneOf(id), sh = z.startsWith('ribs') || z === 'gut' || z === 'chin' || z.startsWith('temple') || z === 'topR' ? P[z] : P.face;
    return { svg: figure([[sh, p.col]], { spark: [z, p.col] }), word: SPEED_W[c.w], wcol: p.col, tip: p.name + ' power to the ' + { face: 'head', chin: 'chin', templeL: 'side of the head', templeR: 'side of the head', topR: 'top of the head', gut: 'body', ribsL: 'ribs', ribsR: 'ribs' }[z] }; }
  const head = (dx, dy) => '<g transform="translate(' + dx + ' ' + dy + ')">' + P.head + '</g>';
  switch (id) {
    case 'guard': return { svg: figure([[P.head, DEF], [P.torso, DEF]]), word: 'GUARD', wcol: DEF, tip: 'covers the head and the body front' };
    case 'blockhigh': return { svg: figure([[P.head, DEF]], { pose: 'high' }), word: 'HIGH', wcol: DEF, tip: 'covers the head' };
    case 'blocklow': return { svg: figure([[P.torso, DEF]], { pose: 'low' }), word: 'LOW', wcol: DEF, tip: 'covers the body' };
    case 'slip': return { svg: figure([[head(-6, 2.4), DEF]], { head: [-6, 2.4], ghost: { headOnly: 1 } }), word: 'SLIP', wcol: DEF, tip: 'the head moves off the line of a straight punch' };
    case 'roll': return { svg: figure([[head(-3.4, 7.6), DEF]], { head: [-3.4, 7.6], ghost: { headOnly: 1 } }), word: 'ROLL', wcol: DEF, tip: 'the head dips under a hook' };
    case 'clinch': return { svg: figure([[P.torso, DEF]], { pose: 'hold' }), word: 'HOLD', wcol: DEF, tip: 'ties him up' };
    case 'takeit': return { svg: figure([], { dim: 1 }), word: 'NONE', wcol: '#9aa6bd', tip: 'nothing covered' };
    case 'feint': return { svg: figure([[P.head, TRICK, 1], [P.torso, TRICK, 1]]), word: 'SHOW', wcol: TRICK, tip: 'he looks at your first punch' };
    case 'in': return { svg: figure([[P.legs, MOVE]], { scale: 1.06, ghost: { scale: 0.84, dx: 0 } }), word: 'IN', wcol: MOVE, tip: 'a step closer' };
    case 'back': return { svg: figure([[P.legs, MOVE]], { scale: 0.84, ghost: { scale: 1.06 } }), word: 'BACK', wcol: MOVE, tip: 'a step away' };
    case 'circle': return { svg: figure([[P.legs, MOVE]], { dx: 4, ghost: { dx: -6 } }), word: 'OFF', wcol: MOVE, tip: 'off the ropes' };
    default: return null; } }

/* the row that replaces the kind line: the figure, and one small word beside it (the speed of a punch, the kind of a defence) */
export function faceRow(id) { const f = face(id); if (!f) return '';
  return '<div class="cfrow" data-cf="' + id + '">' + f.svg + '<span class="cfw" style="color:' + f.wcol + '">' + f.word + '</span></div>'; }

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
.cfrow{display:flex;align-items:center;justify-content:center;gap:6px;height:58px;margin:1px auto 1px;padding:1px 10px 1px 6px;width:max-content;background:linear-gradient(90deg,#03101acc,#03101a99);border:1px solid #5fd8ff40;border-radius:7px;box-shadow:inset 0 0 10px #5fd8ff1c}
.cfrow .cffig{flex:none;filter:drop-shadow(0 0 3px #5fd8ff66)}
.cfrow .cfw{font-family:'CF Label',sans-serif;font-size:13px;letter-spacing:1.6px;text-shadow:0 1px 2px #000}
.ac.off .cfrow{opacity:.5}
.ac.haspk .cfrow{height:44px;margin-top:-2px}.ac.haspk .cffig{width:30px;height:43px}.ac.haspk h3{font-size:24px}
`;
/* add the fonts, the styles and the glow filter once */
export function injectCardFace(doc = document) { if (doc.getElementById('cfcss')) return;
  const s = doc.createElement('style'); s.id = 'cfcss'; s.textContent = CF_CSS; doc.head.appendChild(s);
  const d = doc.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = '<svg width="0" height="0"><defs><filter id="cfGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
  doc.body.appendChild(d); }
