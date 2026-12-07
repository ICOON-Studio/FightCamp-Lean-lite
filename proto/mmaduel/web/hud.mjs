// MMAWEB1 top HUD: the two fighter panels (three health bars, the breath bar (engine: stamina), fatigue, Reads, the answer token,
// momentum, status tags) and the round box (round, whose turn, the turns of the round, the rounds scored so far).
import { roundEdge } from '../engine/v13/judge13.mjs';
import { PROFILES } from '../engine/v11/judges.mjs';
import { STYLE } from './words.mjs';

const pips = (n, max, cls, tip) => '<span class="pips ' + cls + '" data-tip="' + tip + '">' + Array.from({ length: max }, (_, i) => '<i class="' + (i < n ? 'on' : '') + '"></i>').join('') + '</span>';
function bar(label, v, max, key) {
  const f = Math.max(0, v) / max, cls = f <= 0.25 ? 'low' : f <= 0.5 ? 'mid' : '';
  return '<div class="hp" data-tip="res:' + key + '"><span class="hl">' + label + '</span><span class="hb"><i class="' + cls + '" style="width:' + (100 * f).toFixed(1) + '%"></i></span><b data-hp="' + key + '">' + v + '</b><span class="hm">/' + max + '</span></div>';
}
export function panelHTML(s, p, ctx) {
  const f = s.f[p], R = ctx.R, me = p === ctx.human, fid = ctx.ids[p], st = STYLE[fid];
  const tags = [];
  if (f.head <= 6) tags.push(['RATTLED', 'res:HEAD']);
  if (f.body <= 10) tags.push(['WINDED', 'res:BODY']);
  if (f.limp) tags.push(['LIMPING', 'res:LEGS']);
  if (f.fat >= 3) tags.push(['GASSED', 'res:FAT']);
  if (s.cage.on === p && s.cage.n > 0) tags.push(['ON THE CAGE ' + s.cage.n, 'res:CAGE']);
  const sf = Math.max(0, f.sta) / R.maxSta, scls = sf <= 0.25 ? 'low' : sf <= 0.5 ? 'mid' : '';
  return '<div class="pinfo"><div class="pname">' + ctx.names[p].toUpperCase() + '</div><div class="psub">' + (me ? 'YOU' : 'THE COMPUTER') + ' · ' + st.short + '</div>'
    + '<div class="bars">' + bar('HEAD', f.head, R.head, 'HEAD') + bar('BODY', f.body, R.body, 'BODY') + bar('LEGS', f.legs, R.legs, 'LEGS') + '</div>'
    + '<div class="res"><span class="sta" data-tip="res:STA">BREATH <span class="sb"><i class="' + scls + '" style="width:' + (100 * sf).toFixed(1) + '%"></i></span><b data-sta="' + p + '">' + f.sta + '</b><small>/' + R.maxSta + '</small></span>'
    + '<span class="fat" data-tip="res:FAT">FATIGUE <b>' + f.fat + '</b></span>'
    + '<span class="tok" data-tip="res:READ">READ ' + pips(f.reads, R.readsMax, 'rd', 'res:READ') + '</span>'
    + '<span class="tok" data-tip="res:MOM">MOMENTUM ' + pips(f.mom, R.momMax, 'mom', 'res:MOM') + '</span></div>'
    + '<div class="tags">' + tags.map(([t, k]) => '<span data-tip="' + k + '">' + t + '</span>').join('') + '</div></div>';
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
