// MMAWEB1 top HUD: the two fighter panels (three health bars, the breath bar (engine: stamina), fatigue, Reads, the answer token,
// momentum, status tags) and the round box (round, whose turn, the turns of the round, the rounds scored so far).
import { roundEdge } from '../engine/v13/judge13.mjs';
import { PROFILES } from '../engine/v11/judges.mjs';
import { STYLE } from './words.mjs';
import { holo, hurtCol } from './holo.mjs';   // MMAART1: our holo badge in each fighter's panel

// MMAART1: the holo badge - head / body / legs lit by damage (amber at the status mark, red near the end), a white flash on a
// fresh hit (the part that lost the most since the last picture), nothing written on the figure; the numbers stay in the bars.
const PREV = {};
function badgeHTML(f, p, R) {
  const legsMax = f.legsMax || R.legs, now = { head: f.head, body: f.body, legs: f.legs }, was = PREV[p] || now;
  let flash = null, big = 0;
  for (const k of ['head', 'body', 'legs']) { const d = (was[k] ?? now[k]) - now[k]; if (d > big) { big = d; flash = k; } }
  PREV[p] = now;
  const lit = { head: hurtCol(f.head, R.head, 6), body: hurtCol(f.body, R.body, 10), legs: hurtCol(f.legs, legsMax, Math.floor(legsMax / 2)) };
  return '<div class="phol" data-tip="res:HEAD">' + holo({ h: 120, lit, flash, cls: 'pholo' }) + '</div>';
}

const pips = (n, max, cls, tip) => '<span class="pips ' + cls + '" data-tip="' + tip + '">' + Array.from({ length: max }, (_, i) => '<i class="' + (i < n ? 'on' : '') + '"></i>').join('') + '</span>';
// S606 (owner: "add statuses and make their thresholds known and visible to the player"): each health bar carries a mark
// where its status starts (RATTLED / WINDED / LIMPING); the status chips are ALWAYS shown, dim until they are on, so the
// player sees what is coming. The short-lived ones (focus, opening, combo, off balance...) appear only while they last.
function bar(label, v, max, key, mark) {
  const f = Math.max(0, v) / max, cls = f <= 0.25 ? 'low' : f <= 0.5 ? 'mid' : '';
  const m = mark ? '<em class="mk" style="left:' + (100 * mark / max).toFixed(1) + '%"></em>' : '';
  return '<div class="hp" data-tip="res:' + key + '"><span class="hl">' + label + '</span><span class="hb"><i class="' + cls + '" style="width:' + (100 * f).toFixed(1) + '%"></i>' + m + '</span><b data-hp="' + key + '">' + v + '</b><span class="hm">/' + max + '</span></div>';
}
const STATS = ['power', 'speed', 'accuracy', 'defense', 'cardio', 'wrestling', 'grappling', 'composure'];
function fatPips(n, max) {
  return '<span class="fp">' + Array.from({ length: max }, (_, i) => (i === 2 || i === 4 ? '<u></u>' : '') + '<i class="' + (i < n ? (i >= 4 ? 'on hi' : i >= 2 ? 'on mid' : 'on') : '') + '"></i>').join('') + '</span>';
}
// V15MIX1: the style meter (name, value / max, the mark where it starts to pay, like the health bars), the two face-up traits
// (an edge and a gap) as plain chips, and the Guard pool while it is up (pips that drain one by one as his hits land).
export const METER_AT = (R, k) => ({ COMBO: 1, CHOP: R.chopAt, CONTROL: R.ctlDrainAt, THREAT: R.thrMax }[k]);
export const METER_MAX = (R, k) => ({ COMBO: R.comboMax, CHOP: R.chopMax, CONTROL: R.ctlMax, THREAT: R.thrMax }[k]);
const short = (t) => String(t).split(':')[0].replace(/\.$/, '');
function sigRow(s, p, ctx) {
  const f = s.f[p], R = ctx.R, F = ctx.C.fighters[ctx.ids[p]], out = [];
  if (F.signature && f.sig) {
    const k = f.sig, max = METER_MAX(R, k), at = METER_AT(R, k), v = f.sigV || 0;
    const segs = Array.from({ length: max }, (_, i) => (i === at - 1 && at > 1 ? '<u></u>' : '') + '<i class="' + (i < v ? (v >= at ? 'on pay' : 'on') : '') + '"></i>').join('');
    out.push('<span class="meter' + (v >= at ? ' paying' : '') + '" data-tip="sig:' + ctx.ids[p] + '">' + F.signature.name.toUpperCase() + ' <span class="mseg">' + segs + '</span><b>' + v + '</b><small>/' + max + '</small></span>');
  }
  if (F.traits) out.push('<span class="trait edge" data-tip="trait:' + ctx.ids[p] + ':edge">+ ' + short(F.traits.edge) + '</span>', '<span class="trait gap" data-tip="trait:' + ctx.ids[p] + ':gap">- ' + short(F.traits.gap) + '</span>');
  if (f.gZ && R.guardPool) out.push('<span class="gpool" data-tip="res:GUARD">GUARD ' + pips(f.gN, R.guardPool, 'gd', 'res:GUARD') + '</span>');
  return out.length ? '<div class="sigrow">' + out.join('') + '</div>' : '';
}
export function panelHTML(s, p, ctx) {
  const f = s.f[p], R = ctx.R, me = p === ctx.human, st = STYLE[ctx.ids[p]];
  const legsMark = Math.floor((f.legsMax || R.legs) / 2);
  const cage = s.cage.on === p && s.cage.n > 0;
  const chips = [['RATTLED', f.head <= 6, 'RATTLED'], ['WINDED', f.body <= 10, 'WINDED'], ['LIMPING', !!f.limp, 'LIMPING'],
    ['GASSED', f.fat >= 3, 'GASSED'], [cage ? 'ON THE CAGE ' + s.cage.n + '/3' : 'CAGE', cage, 'CAGE']];
  const temp = [];
  if (f.focus) temp.push(['FOCUS +' + f.focus, 'FOCUS', 'up']);
  if (f.exposed) temp.push(['OPENING +1', 'OPENING', 'up']);
  if (f.combo) temp.push(['COMBO ' + f.combo, 'COMBO', 'up']);
  if (f.sureCrit) temp.push(['SURE CRIT', 'SURECRIT', 'up']);
  if (f.offBal) temp.push(['OFF BALANCE', 'OFFBAL', 'down']);
  if (f.chop) temp.push(['CHOPPED -' + f.chop, 'CHOPPED', 'down']);
  if (f.ribPen) temp.push(['RIBS HURT', 'RIBS', 'down']);
  return badgeHTML(f, p, R) + '<div class="pinfo"><div class="pname">' + ctx.names[p].toUpperCase() + '</div>'
    + '<div class="chips">' + chips.map(([t, on, k]) => '<span class="' + (on ? 'on' : '') + '" data-tip="res:' + k + '">' + t + '</span>').join('') + '</div>'
    + '<div class="psub">' + (me ? 'YOU' : 'CPU') + ' · ' + STATS.map((k) => '<span data-tip="res:' + k.toUpperCase() + '">' + k.toUpperCase() + ' <b>' + (ctx.duel ? ctx.duel.st.f[p].s[k] : '') + '</b></span>').join('') + '</div>'
    + '<div class="bars">' + bar('HEAD', f.head, R.head, 'HEAD', 6) + bar('BODY', f.body, R.body, 'BODY', 10) + bar('LEGS', f.legs, R.legs, 'LEGS', legsMark)
    + '<span class="temp">' + temp.map(([t, k, c]) => '<span class="' + c + '" data-tip="res:' + k + '">' + t + '</span>').join('') + '</span></div>'
    + '<div class="res"><span class="sta" data-tip="res:STA">BREATH <span class="sb"><i class="' + (f.sta / R.maxSta <= 0.25 ? 'low' : f.sta / R.maxSta <= 0.5 ? 'mid' : '') + '" style="width:' + (100 * Math.max(0, f.sta) / R.maxSta).toFixed(1) + '%"></i></span><b data-sta="' + p + '">' + f.sta + '</b><small>/' + R.maxSta + '</small></span>'
    + '<span class="fat" data-tip="res:FAT">FATIGUE ' + fatPips(f.fat, R.fatMax) + '</span>'
    + '<span class="tok" data-tip="res:READ">READ ' + pips(f.reads, R.readsMax, 'rd', 'res:READ') + '</span>'
    + '<span class="tok" data-tip="res:MOM">MOMENTUM ' + pips(f.mom, R.momMax, 'mom', 'res:MOM') + '</span></div>' + sigRow(s, p, ctx) + '</div>';
}
// Who won each finished round on the three judges' cards (the engine's roundEdge, majority of the three).
export function roundWinners(s, R) {
  const out = [];
  const done = s.over ? s.score.length : s.round - 1;
  for (let r = 0; r < done; r++) {
    const v = [0, 0];
    for (const w of Object.values(PROFILES)) { const e = roundEdge(R, s.score[r], w); if (e.win >= 0) v[e.win]++; }
    out.push(v[0] >= 2 ? 0 : v[1] >= 2 ? 1 : -1);
  }
  return out;
}
export function midHTML(s, ctx) {
  const R = ctx.R, a = (s.first + s.round - 1) % 2, order = [];
  for (let i = 0; i < R.acts; i++) order.push(a, 1 - a);
  const turn = s.over ? 'FIGHT OVER' : s.active === ctx.human ? 'YOUR TURN' : 'HIS TURN';
  const rw = roundWinners(s, R);
  return '<div class="rnd">ROUND ' + Math.min(s.round, R.rounds) + '<small> / ' + R.rounds + '</small></div>'
    + '<div class="turn ' + (s.over ? '' : s.active === ctx.human ? 'you' : 'him') + '">' + turn + '</div>'
    + '<div class="acts" data-tip="res:TURNS">' + order.map((p, i) => '<i class="' + (p === ctx.human ? 'you' : 'him') + (i < s.act ? ' done' : i === s.act && !s.over ? ' now' : '') + '"></i>').join('') + '</div>'
    + '<div class="rw" data-tip="res:JUDGES">' + Array.from({ length: R.rounds }, (_, r) => '<span class="' + (r < rw.length ? (rw[r] === ctx.human ? 'you' : rw[r] < 0 ? 'even' : 'him') : '') + '">R' + (r + 1) + '</span>').join('') + '</div>';
}
export function renderHud(root, s, ctx) {
  root.querySelector('#pYou').innerHTML = panelHTML(s, ctx.human, ctx);
  root.querySelector('#pHim').innerHTML = panelHTML(s, 1 - ctx.human, ctx);
  root.querySelector('#mid').innerHTML = midHTML(s, ctx);
}
