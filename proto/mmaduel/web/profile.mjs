// HUDTOP2 (S609, owner, on the eight attribute meters in the top panels: "there is no need for these to be shown on the fight screen
// these should be inside the players profile card"): THE FIGHTER PROFILE CARD. A click on a fighter's holo or name in his top panel
// opens his card (our painting of his style, his name, the eight attributes as pips with the number, his edge and gap, his style
// meter, his own kit cards); a click outside, Esc or the close mark shuts it. It changes no state: the strip, the hand and the
// question stay as they were, so closing returns exactly where you were. Both corners open one (the attributes are public).
// Every line has our own hover (turnui tipFor: stat:, trait:, sig:, card:).
import { STYLE } from './words.mjs';
import { statMax, METER_AT, METER_MAX } from './hud.mjs';

const ATTR = ['power', 'speed', 'accuracy', 'defense', 'cardio', 'wrestling', 'grappling', 'composure'];
const P = { frame: null, U: null, box: null, hint: null, open: -1, s: null, duel: null };
const short = (t) => String(t).split(':')[0].replace(/\.$/, '');
const first = (t) => String(t).split(/(?<=\.)\s/)[0];

// Esc closes the card before anything else hears it (the pause menu, the strip's cancel): registered when the module loads,
// so it runs ahead of the listeners the page adds at boot.
addEventListener('keydown', (e) => {
  if (P.open < 0 || e.code !== 'Escape') return;
  e.stopImmediatePropagation(); e.preventDefault(); closeProfile();
}, true);

export function initProfile(frame, U) {
  if (P.frame) return;
  P.frame = frame; P.U = U;
  P.box = document.createElement('div'); P.box.id = 'prof'; P.box.className = 'hidden'; frame.appendChild(P.box);
  P.hint = document.createElement('div'); P.hint.className = 'tip phint'; P.hint.style.display = 'none'; frame.appendChild(P.hint);
  // a click on a holo or a name opens that man's card; while a card is open, a click outside it only closes it
  frame.addEventListener('click', (e) => {
    const t = e.target;
    if (P.open >= 0) {
      if (t.closest && t.closest('.pclose')) { e.stopPropagation(); return closeProfile(); }
      if (t.closest && t.closest('#prof')) { e.stopPropagation(); return; }
      e.stopPropagation(); e.preventDefault(); return closeProfile();
    }
    const who = t.closest && t.closest('#pYou .phol, #pYou .pkName, #pHim .phol, #pHim .pkName');
    if (!who) return;
    e.stopPropagation();
    openProfile(who.closest('#pYou') ? U.human : 1 - U.human);
  }, true);
  frame.addEventListener('mouseover', (e) => {
    const who = e.target.closest && e.target.closest('#pYou .phol, #pYou .pkName, #pHim .phol, #pHim .pkName');
    if (!who || P.open >= 0) { P.hint.style.display = 'none'; return; }
    const me = !!who.closest('#pYou');
    const F = U.C && U.ids ? U.C.fighters[U.ids[me ? U.human : 1 - U.human]] : null, tr = F && F.traits ? '<div class="tr"><span>edge</span><b class="up">+ ' + short(F.traits.edge) + '</b></div><div class="tr"><span>gap</span><b class="down">- ' + short(F.traits.gap) + '</b></div>' : '';   // HUDCLEAN1: the trait chips left the panel
    P.hint.innerHTML = '<div class="tt">' + (me ? 'YOUR CARD' : 'HIS CARD') + '</div>' + tr + '<div class="tf">' + (me ? 'Click: your attributes, style, your own cards.' : 'Click: his attributes, style, his own cards.') + '</div>';
    P.hint.style.display = 'block';
    const k = (/scale\(([\d.]+)\)/.exec(frame.style.transform || '') || [0, 1])[1], fr = frame.getBoundingClientRect(), r = who.getBoundingClientRect();
    const x = (r.left - fr.left) / k, y = (r.bottom - fr.top) / k + 10;
    P.hint.style.left = Math.max(8, Math.min(1920 - P.hint.offsetWidth - 8, me ? x : x + r.width / k - P.hint.offsetWidth)) + 'px';
    P.hint.style.top = y + 'px';
  });
}

// the HUD's every render: remember the picture (the style meter shows its value now); a new bout closes a card left open
export function noteProfile(s, U) {
  if (P.duel !== U.duel) { P.duel = U.duel; if (P.open >= 0) closeProfile(); }
  P.s = s;
  if (P.open >= 0) P.box.innerHTML = cardHTML(P.open);
}
export const profileOpen = () => P.open;
export function openProfile(p) {
  if (!P.U || !P.U.duel) return;
  P.open = p; P.hint.style.display = 'none';
  P.box.className = p === P.U.human ? 'you' : 'him';
  P.box.innerHTML = cardHTML(p);
}
export function closeProfile() {
  P.open = -1;
  if (P.box) { P.box.className = 'hidden'; P.box.innerHTML = ''; }
  const tip = P.frame && P.frame.querySelector('.tip:not(.phint)'); if (tip) tip.style.display = 'none';
}

function pips(n, max, cls = '') { return '<span class="ppips ' + cls + '">' + Array.from({ length: max }, (_, i) => '<i class="' + (i < n ? 'on' : '') + '"></i>').join('') + '</span>'; }

export function cardHTML(p) {
  const U = P.U, C = U.C, fid = U.ids[p], F = C.fighters[fid], st = STYLE[fid] || {}, me = p === U.human;
  const vals = U.duel.st.f[p].s, max = statMax(C), R = U.duel.st.rules || C.rules, s = P.s || U.duel.st;
  const attr = ATTR.map((k) => { const v = +vals[k] || 0;
    return '<div class="pa" data-tip="stat:' + k.toUpperCase() + ':' + v + ':' + max + '"><span class="pal">' + k.toUpperCase() + '</span>' + pips(v, max) + '<b>' + v + '</b><small>/' + max + '</small></div>'; }).join('');
  const traits = F.traits ? '<div class="ptr"><span class="trait edge" data-tip="trait:' + fid + ':edge">+ ' + short(F.traits.edge) + '</span><span class="trait gap" data-tip="trait:' + fid + ':gap">- ' + short(F.traits.gap) + '</span></div>' : '';
  let sig = '';
  if (F.signature && R.sigStyle) {
    const k = F.signature.kind, mx = METER_MAX(R, k), at = METER_AT(R, k), v = (s.f && s.f[p] && s.f[p].sigV) || 0;
    sig = '<div class="psig" data-tip="sig:' + fid + '"><div class="psh"><span class="psn">' + F.signature.name.toUpperCase() + '</span>' + pips(v, mx, v >= at ? 'pay' : '') + '<b>' + v + '</b><small>/' + mx + '</small><span class="psa">PAYS FROM ' + at + '</span></div>'
      + '<div class="psx">' + first(F.signature.text) + '</div></div>';
  }
  const kit = (R.kit && R.kit[fid]) || [];
  const kitH = kit.length ? '<div class="pkit"><span class="pkl">' + (me ? 'YOUR OWN CARD' : 'HIS OWN CARD') + (kit.length > 1 ? 'S' : '') + '</span>' + kit.map((id) => '<span class="pkc" data-tip="card:' + id + (me ? '' : ':him') + '">' + ((C.cards[id] || {}).name || id).toUpperCase() + '</span>').join('') + '</div>' : '';
  return '<span class="pclose" title="">&#x2715;</span>'
    + '<div class="phead"><div class="ppaint" style="background-image:url(img/' + (st.paint || 'boxing') + '.webp)"></div>'
    + '<div class="pid"><div class="pwho">' + (me ? 'YOU' : 'CPU') + '</div><div class="pnm">' + String(U.names[p]).toUpperCase() + '</div>'
    + '<div class="pstyle">' + (st.short || '') + '</div><div class="pln">' + (st.line || '') + '</div>' + traits + '</div></div>'
    + '<div class="pattr">' + attr + '</div>' + sig + kitH;
}
