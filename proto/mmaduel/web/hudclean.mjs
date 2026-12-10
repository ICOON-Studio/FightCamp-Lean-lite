// HUDCLEAN1 (S610, owner on a still of the fight screen: "why the ropes are so high, the fight scene is covered by menus, fix this,
// use tooltips or modals for things that can be hidden"; "what guard pass does, it has no tooltip"; "there is no meter for guard
// anywhere"). The fight is the hero; the HUD keeps what this turn needs, the rest is one hover or one click away:
// - the position box -> one slim line under the top bar (position · range chips · ON THE CAGE / a submission only when on), its
//   details (who is where, what reaches him) in its hover;
// - the fight log -> a window (the LOG button or L; Esc, L or a click outside shuts it), the last line small at the stage's edge;
// - a Guard meter beside the man whose Guard is up (points left, draining hit by hit, the hit it soaked named); nothing when down;
// - a ground move's hover in plain words from the card's own fields (from where -> to where, how often it works and on what).
// Display only: no rule, no number changes. The .exe does the same (scripts/ui/mmaduel/PCClean.gd).
import { POS, POS_TIP, RES } from './words.mjs';
import { logLines } from './flog.mjs';
import { rangeFacts } from './fivefix.mjs';
import { oddsFor } from '../engine/v12/odds.mjs';
import { toFrame } from './stage.mjs';
import { renderLadder } from './groundladder.mjs';   // GROUNDLADDER1: the ground ladder at the stage's bottom
const H = { frame: null, U: null, stage: null, open: false, duel: null };
const $ = (s) => H.frame.querySelector(s);
const strip = (t) => String(t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// L opens / shuts the log; Esc shuts it before anything else hears it (registered when the module loads, ahead of the page's own)
if (typeof addEventListener === 'function') addEventListener('keydown', (e) => {
  if (!H.frame || (e.target && e.target.tagName === 'INPUT')) return;
  if (e.code === 'KeyL' && H.U && H.U.duel && $('#pick').classList.contains('hidden')) { e.preventDefault(); e.stopImmediatePropagation(); return setLog(!H.open); }
  if (e.code === 'Escape' && H.open) { e.preventDefault(); e.stopImmediatePropagation(); setLog(false); }
}, true);

export function initClean(frame, U, stage) {
  H.frame = frame; H.U = U; H.stage = stage;
  const last = document.createElement('div'); last.id = 'flast'; last.innerHTML = '<span class="lbtn" data-tip="hc:log">LOG <small>L</small></span><span class="ltxt"></span>';
  $('#stagebox').appendChild(last);
  frame.appendChild($('#flog'));   // the log window sits over everything (it was inside the stage's layer)
  const gm = document.createElement('div'); gm.id = 'gmeter'; gm.className = 'hidden'; frame.appendChild(gm);
  const x = document.createElement('span'); x.className = 'lclose'; x.textContent = '✕';
  last.addEventListener('click', (e) => { e.stopPropagation(); setLog(true); });
  // while the log is open a click outside it only shuts it; the close mark shuts it
  frame.addEventListener('click', (e) => {
    if (!H.open) return;
    if (e.target.closest && e.target.closest('#flog') && !e.target.closest('.lclose')) { e.stopPropagation(); return; }
    e.stopPropagation(); e.preventDefault(); setLog(false);
  }, true);
  H.x = x;
}
export function setLog(on) {
  H.open = !!on; const f = $('#flog'); if (!f) return;
  f.classList.toggle('open', H.open);
  if (H.open) { if (!f.querySelector('.lclose')) f.appendChild(H.x); const ls = f.querySelector('.flines'); if (ls) ls.scrollTop = ls.scrollHeight; }
}
export const logOpen = () => H.open;

// every render: the last line at the stage's edge, the Guard meter; a new bout or the end shuts the log window
export function renderClean(U, s, upto) {
  if (!H.frame) return;
  if (H.duel !== U.duel || s.over) { H.duel = U.duel; if (H.open) setLog(false); }
  const L = U.duel ? logLines(U.duel.log, upto, U) : [];
  let t = ''; for (let i = L.length - 1; i >= 0 && !t; i--) if (!/^turn/.test(L[i].cls)) t = strip(L[i].html);
  $('#flast .ltxt').textContent = t;
  guardMeter(U, s, upto);
  renderLadder(H.frame, U, s);
}

// ---- the slim position line (was the STANDING / range / reach box in the stage's corner)
export function slimBadge(U, s, q) {
  const Hm = U.human, R = U.R;
  const ko = s.kd && s.over && /^(KO|TKO)/.test(s.over.method || '');
  const pos = s.kd ? (ko ? 'KNOCKOUT' : 'KNOCKDOWN') : s.ground ? POS[s.ground.pos].toUpperCase() : s.clinch ? 'CLINCH' : 'STANDING';
  const who = s.kd ? (s.kd.down === Hm ? (ko ? 'you are out' : 'you are down') : (ko ? 'he is out' : 'he is down')) : s.ground ? (s.ground.top === Hm ? 'you on top' : 'he is on top') : '';
  const key = s.kd ? 'KNOCKDOWN' : s.ground ? s.ground.pos : s.clinch ? 'CLINCH' : 'STANDING';
  let h = '<span class="bpos" data-tip="hc:pos:' + key + '">' + pos + (who ? ' <small>' + who + '</small>' : '') + '</span>';
  if (!s.ground && !s.kd) h += '<span class="brange" data-tip="hc:pos:' + key + '">' + (s.clinch ? ['CLINCH'] : ['LONG', 'MID', 'CLOSE']).map((r) => '<span class="' + (s.clinch || r === s.range ? 'on' : '') + '">' + r + '</span>').join('') + '</span>';
  if (s.cage.on >= 0 && s.cage.n > 0) h += '<span class="bsub" data-tip="res:CAGE">' + (s.cage.on === Hm ? 'YOU ARE' : 'HE IS') + ' ON THE CAGE <b>' + s.cage.n + '/3</b></span>';
  if (s.sub) h += '<span class="bsub ' + (s.sub.att === Hm ? 'you' : 'him') + '" data-tip="res:SUB">' + (s.sub.att === Hm ? 'YOUR ' : 'HIS ') + (s.sub.type === 'ARM' ? 'ARM LOCK' : 'CHOKE') + ' <b>' + s.sub.progress + '/' + R.subMax + '</b></span>';
  H.badge = { s, q };
  return h;
}
// the line's hover: where you are in plain words, what reaches him from here (REVIEWFIX2 1's reach facts), the place's own words
export function cleanTip(U, key) {
  const [, kind, a] = key.split(':');
  if (kind === 'log') return { title: 'FIGHT LOG', rows: [], foot: 'Every card of the bout in plain words. Click or press L to open it; Esc, L or a click outside shuts it.' };
  if (kind === 'guard') return guardTip(U, +a);
  if (kind !== 'pos') return null;
  const b = H.badge || {}, s = b.s, q = b.q, rows = [];
  if (s && s.ground) rows.push(['who', (s.ground.top === U.human ? 'you on top' : 'he is on top') + (/GUARD$/.test(s.ground.pos) ? (s.ground.top === U.human ? ', in his guard' : ', in your guard') : '')]);
  else if (s && !s.kd) rows.push(['range', s.clinch ? 'clinch' : s.range.toLowerCase()]);
  if (q && q.t === 'commit') { const F = rangeFacts(q.st, q.pi); rows.push(['you reach', F.reach.length ? F.reach.slice(0, 5).join(', ') : 'nothing from here']); if (F.price && F.price.length) rows.push(['off range', F.price.slice(0, 4).join(', '), 'sg']); }
  return { title: (POS[a] || a).toUpperCase(), rows, foot: POS_TIP[a] || '' };
}

// ---- the Guard meter: points left (draining hit by hit) beside the man whose Guard is up, the last hit it soaked named
export function guardMeterHTML(n, max, soak) {
  return '<div class="gmh">GUARD <b>' + n + '</b><small>/' + max + '</small></div><div class="gmb">' + Array.from({ length: max }, (_, i) => '<i class="' + (i < n ? 'on' : '') + '"></i>').join('') + '</div>' + (soak ? '<div class="gms">' + soak + '</div>' : '');
}
export function lastSoak(U, seat, upto) {
  const L = U.duel.log, C = U.C.cards;
  for (let i = Math.min(upto, L.length) - 1; i >= 0; i--) {
    const e = L[i];
    if (e.t === 'GUARD_SET' && e.p === seat) return '';
    if (e.t === 'GUARD_SOAK' && e.p === seat) { let nm = ''; for (let j = i - 1; j >= 0; j--) if (L[j].t === 'SLOT') { nm = C[L[j].card] ? C[L[j].card].name.replace(' (basic)', '') : ''; break; } return 'took ' + e.d + (e.zone === 'CONTROL' ? ' (a takedown ' + e.ctrl + ' harder)' : '') + (nm ? ' · ' + nm : ''); }
  }
  return '';
}
function guardMeter(U, s, upto) {
  const g = $('#gmeter'), R = U.R || U.C.rules, seat = [0, 1].find((p) => s.f[p].gZ && R.guardPool);
  if (seat == null || s.over) { g.className = 'hidden'; return; }
  const f = s.f[seat], me = seat === U.human;
  g.className = me ? 'you' : 'him'; g.dataset.tip = 'hc:guard:' + seat;
  g.innerHTML = guardMeterHTML(f.gN, R.guardPool, lastSoak(U, seat, upto));
  const st = H.stage, top = (H.frame.querySelector('#stagebox') || {}).offsetTop || 150, box = st && st.manBox ? st.manBox(seat) : null;
  const x = box ? (me ? box.x0 - 190 : box.x1 + 12) : (me ? 560 : 1180), y = top + toFrame(0, 150)[1];
  g.style.left = Math.max(12, Math.min(1720, x)) + 'px'; g.style.top = y + 'px';
}
function guardTip(U, seat) {
  const s = U.duel && U.duel.st, R = U.R || U.C.rules, f = s && s.f[seat];
  if (!f) return null;
  return { title: (seat === U.human ? 'YOUR' : 'HIS') + ' GUARD', rows: [['points left', guardMeterHTML(f.gN, R.guardPool, '')]], foot: RES.GUARD ? RES.GUARD.does : '' };
}
// the Guard card's hover: the same meter (full, or what is left while it is up)
export function guardCardRows(U, R, who) {
  const s = U.duel && U.duel.st, f = s && who != null ? s.f[who] : null, up = f && f.gZ;
  return [[up ? 'up now' : 'when you answer', guardMeterHTML(up ? f.gN : R.guardPool, R.guardPool, '')]];
}

// ---- a ground (or takedown, escape, stand-up) card in plain words, from its own fields
const LADDER = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
// the sources in one phrase: "on top in his open or closed guard"
const fromWords = (src) => { const top = src.filter((p) => /GUARD_TOP$/.test(p)).map((p) => POS[p.replace(/_TOP$/, '')].toLowerCase()), bot = src.filter((p) => /GUARD_BOTTOM$/.test(p)).map((p) => POS[p.replace(/_BOTTOM$/, '')].toLowerCase());
  const rest = src.filter((p) => !/GUARD_(TOP|BOTTOM)$/.test(p)).map(placeOf), out = [];
  if (top.length) out.push('on top in his ' + top.join(' or ').replace(/ guard or /g, ' or '));
  if (bot.length) out.push('underneath with him in your ' + bot.join(' or ').replace(/ guard or /g, ' or '));
  return [...new Set(out.concat(rest))].slice(0, 3).join(', or '); };
export const placeOf = (p) => { const m = /^(.*)_(TOP|BOTTOM)$/.exec(p); if (!m) return p === 'STANDING' ? 'standing' : p === 'CLINCH' ? 'in the clinch' : p === 'KNOCKED_DOWN' ? 'knocked down' : (POS[p] || p).toLowerCase();
  const g = /GUARD$/.test(m[1]), nm = POS[m[1]].toLowerCase();
  return m[2] === 'TOP' ? 'on top' + (g ? ' in his ' + nm : ', ' + nm) : 'underneath' + (g ? ' with him in your ' + nm : ', ' + nm); };
export const MOVE_KINDS = ['GROUND', 'SUB', 'ESCAPE', 'STANDUP', 'TAKEDOWN', 'PULL_GUARD', 'FOLLOW', 'DISENGAGE'];
export function moveWords(U, c, who) {
  if (!c || !MOVE_KINDS.includes(c.kind)) return null;
  const src = (c.source_positions || []).filter((p) => p !== 'OVER_DOWNED'), d = c.destination_position_on_success, rows = [];
  const dests = (d && typeof d === 'object' ? Object.values(d) : [d]).filter((t) => t && t !== 'no_change');
  const go = dests.length ? [...new Set(dests.map((t) => placeOf(t).replace(/^(on top|underneath)( in his| with him in your|,) /, '')))].join(' or ') : '';
  const to = dests[0], base = to && to.replace(/_(TOP|BOTTOM)$/, '');
  let step = '';
  if (base && /_TOP$/.test(to)) { const i = LADDER.indexOf(base), j = Math.max(...src.map((p) => LADDER.indexOf(p.replace(/_(TOP|BOTTOM)$/, '')))); if (i > j && i < LADDER.indexOf('MOUNT')) step = ' (a step toward mount)'; }
  const st = U.duel && U.duel.st, pi = who == null ? U.human : who, wr = c.kind === 'TAKEDOWN' || c.kind === 'PULL_GUARD';
  let od = null; try { od = st && (st.ground || !/GROUND|SUB|ESCAPE/.test(c.kind)) ? oddsFor(st, pi, c, null) : null; } catch (e) { od = null; }
  rows.push(['works', (od && od.chance != null ? od.chance + '%' : '-')], ['on', (pi === U.human ? 'your ' : 'his ') + (wr ? 'wrestling' : 'grappling') + ' v ' + (pi === U.human ? 'his' : 'yours')], ['points', c.ap], ['breath', c.sta, 'sg']);
  const line = '<b>' + fromWords(src).replace(/^./, (m) => m.toUpperCase()) + (go ? ' -&gt; ' + go + step : '') + '.</b>' + (c.kind === 'SUB' ? ' Submission +' + (c.progress || 1) + ': at 3 he taps.' : '');
  const after = base && POS_TIP[base] ? '<br>' + POS[base] + ': ' + POS_TIP[base] : c.kind === 'STANDUP' || c.kind === 'DISENGAGE' ? '<br>Back on your feet: strikes and takedowns at range again.' : '';
  return { title: c.name.toUpperCase(), rows, foot: line + after };
}
