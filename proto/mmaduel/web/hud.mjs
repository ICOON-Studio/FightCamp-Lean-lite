// MMAWEB1 top HUD: the two fighter panels (three health bars, the breath bar (engine: stamina), fatigue, Reads, the answer token,
// momentum, status tags) and the round box (round, whose turn, the turns of the round, the rounds scored so far).
import { roundEdge } from '../engine/v13/judge13.mjs';
import { PROFILES } from '../engine/v11/judges.mjs';
import { STYLE } from './words.mjs';
import { holo, hurtCol } from './holo.mjs';
import { statusUrl } from './showdata.mjs';   // MMAART2: our status icons

// MMAART2: a status that starts pops in, one that ends fades (0.7 s, kept across re-renders by a negative animation delay);
// a short-lived one that ends is drawn once more, fading out. First sight of a fighter: no animation.
const T = { duel: null };
function track(ctx, p, key, on, lab, cls) {
  if (T.duel !== ctx.duel) { T.duel = ctx.duel; T[0] = {}; T[1] = {}; T.seen = new Set(); }
  const m = T[p], now = performance.now(), first = !T.seen.has(p + key);
  T.seen.add(p + key);
  if (!m[key] || m[key].on !== on) m[key] = { on, t: first ? -1e9 : now, lab: on ? lab : (m[key] && m[key].lab) || lab, cls: on ? cls : (m[key] && m[key].cls) || cls };
  else if (on) { m[key].lab = lab; m[key].cls = cls; }
  const age = now - m[key].t;
  return age < 700 ? { anim: on ? 'pop' : 'unpop', delay: ' style="animation-delay:-' + Math.round(age) + 'ms"', m: m[key] } : { anim: '', delay: '', m: m[key] };
}
const icon = (k) => (statusUrl(k) ? '<i class="sic" style="--ic:url(' + statusUrl(k) + ')"></i>' : '');   // MMAART1: our holo badge in each fighter's panel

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
// HUDTOP1 (S609, owner: "i cannot read the numbers in black background, remove the background(opaque) and use meters and improved
// layout"): no plate - light outlined type straight over the arena; one row per bar (label, bar, the value big, /max), the red
// corner mirrored (its bars fill from the outside edge, so both empty toward the middle).
function bar(label, v, max, key, mark, cls0 = 'hp') {
  const f = Math.max(0, v) / max, cls = f <= 0.25 ? 'low' : f <= 0.5 ? 'mid' : '';
  const m = mark ? '<em class="mk" style="--at:' + (100 * mark / max).toFixed(1) + '%"></em>' : '';
  const val = key === 'STA' ? '<b data-sta="' + mark + '">' : '<b data-hp="' + key + '">';
  return '<div class="' + cls0 + '" data-tip="res:' + key + '"><span class="hl">' + label + '</span><span class="hb"><i class="' + cls + '" style="width:' + (100 * f).toFixed(1) + '%"></i>' + (key === 'STA' ? '' : m) + '</span><span class="hv">' + val + v + '</b><span class="hm">/' + max + '</span></span></div>';
}
// HUDTOP1: the eight attributes as pip meters (filled out of the most any fighter has, at least 5), the exact number in the hover.
export const statMax = (C) => Math.max(5, ...Object.values(C.fighters || {}).flatMap((F) => Object.values(F.stats || {}).map(Number).filter((n) => n === n)));
const SHORT = { power: 'POWER', speed: 'SPEED', accuracy: 'ACCURACY', defense: 'DEFENSE', cardio: 'CARDIO', wrestling: 'WRESTLING', grappling: 'GRAPPLING', composure: 'COMPOSURE' };
function attrHTML(vals, max) {
  return '<div class="pkAttr">' + STATS.map((k) => { const v = +vals[k] || 0;
    return '<span class="at" data-tip="stat:' + k.toUpperCase() + ':' + v + ':' + max + '"><span class="al">' + SHORT[k] + '</span><span class="ap">'
      + Array.from({ length: max }, (_, i) => '<i class="' + (i < v ? 'on' : '') + '"></i>').join('') + '</span></span>'; }).join('') + '</div>';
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
function sigRow(s, p, ctx, temp = '') {
  const f = s.f[p], R = ctx.R, F = ctx.C.fighters[ctx.ids[p]], out = [];
  if (F.signature && f.sig) {
    const k = f.sig, max = METER_MAX(R, k), at = METER_AT(R, k), v = f.sigV || 0;
    const segs = Array.from({ length: max }, (_, i) => (i === at - 1 && at > 1 ? '<u></u>' : '') + '<i class="' + (i < v ? (v >= at ? 'on pay' : 'on') : '') + '"></i>').join('');
    out.push('<span class="meter' + (v >= at ? ' paying' : '') + '" data-tip="sig:' + ctx.ids[p] + '">' + F.signature.name.toUpperCase() + ' <span class="mseg">' + segs + '</span><b>' + v + '</b><small>/' + max + '</small></span>');
  }
  if (F.traits) out.push('<span class="trait edge" data-tip="trait:' + ctx.ids[p] + ':edge">+ ' + short(F.traits.edge) + '</span>', '<span class="trait gap" data-tip="trait:' + ctx.ids[p] + ':gap">- ' + short(F.traits.gap) + '</span>');
  if (f.gZ && R.guardPool) out.push('<span class="gpool pop" data-tip="res:GUARD">' + icon('GUARD') + 'GUARD ' + pips(f.gN, R.guardPool, 'gd', 'res:GUARD') + '</span>');
  return '<div class="sigrow">' + out.join('') + temp + '</div>';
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
  const vals = ctx.duel ? ctx.duel.st.f[p].s : {};
  const staCls = f.sta / R.maxSta <= 0.25 ? ' low' : '';
  return badgeHTML(f, p, R) + '<div class="pk">'
    + '<div class="pkA"><div class="pkName"><span class="pname">' + ctx.names[p].toUpperCase() + '</span><span class="pkWho">' + (me ? 'YOU' : 'CPU') + '</span></div>'
    + '<div class="pkBody">' + bar('HEAD', f.head, R.head, 'HEAD', 6) + bar('BODY', f.body, R.body, 'BODY', 10) + bar('LEGS', f.legs, R.legs, 'LEGS', legsMark) + '</div>'
    + bar('BREATH', f.sta, R.maxSta, 'STA', p, 'hp sta' + staCls) + '</div>'
    + '<div class="pkB"><div class="chips">' + chips.map(([t, on, k]) => { const a = track(ctx, p, k, !!on, t, ''); return '<span class="' + (on ? 'on ' : '') + a.anim + '"' + a.delay + ' data-tip="res:' + k + '">' + icon(k) + t + '</span>'; }).join('') + '</div>'
    + attrHTML(vals, statMax(ctx.C))
    + '<div class="pkTok"><span class="tk" data-tip="res:FAT"><span class="al">FATIGUE</span>' + fatPips(f.fat, R.fatMax) + '</span>'
    + '<span class="tk" data-tip="res:READ"><span class="al">READ</span>' + pips(f.reads, R.readsMax, 'rd', 'res:READ') + '</span>'
    + '<span class="tk" data-tip="res:MOM"><span class="al">MOMENTUM</span>' + pips(f.mom, R.momMax, 'mom', 'res:MOM') + '</span></div></div>'
    + sigRow(s, p, ctx, '<span class="temp">' + tempHTML(ctx, p, temp) + '</span>') + '</div>';
}
function tempHTML(ctx, p, temp) {
  const on = new Set(temp.map((x) => x[1])), out = [];
  for (const [t, k, c] of temp) { const a = track(ctx, p, k, true, t, c); out.push('<span class="' + c + ' ' + a.anim + '"' + a.delay + ' data-tip="res:' + k + '">' + icon(k) + t + '</span>'); }
  for (const k of ['FOCUS', 'OPENING', 'COMBO', 'SURECRIT', 'OFFBAL', 'CHOPPED', 'RIBS']) if (!on.has(k)) { const a = track(ctx, p, k, false, k, 'up'); if (a.anim === 'unpop') out.push('<span class="' + a.m.cls + ' ending"' + a.delay + '>' + icon(k) + a.m.lab + '</span>'); }
  return out.join('');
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
