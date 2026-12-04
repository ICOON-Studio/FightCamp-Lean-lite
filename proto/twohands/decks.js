/* decks.js (DECKS1, S597): the DECKS page - one panel a discipline: the title band, our painting, a fan of three of its cards (the
   fight's own card face, fight4_hud.js pcard), the status in one line and PLAY. The fan opens every card of the deck. Data: decks_data.mjs. */
import { pcard } from './fight4_hud.js';
import { DECKS, STATUS, NOPLAY, FAN_AT, deckCards, card } from './decks_data.mjs';
const $ = (id) => document.getElementById(id);
$('ver').textContent = window.RS_CHANGES ? 'v' + window.RS_CHANGES[0].v : '';
const FAMC = { punch: '#ff7a45', kick: '#ff7a45', knee: '#ff7a45', elbow: '#ff7a45', trick: '#b48cff', defence: '#5fa8ff', move: '#5fe08e', grapple: '#ffb547', submission: '#ff4d5a', answer: '#5fa8ff' };
const KIND = { punch: 'PUNCH', kick: 'KICK', knee: 'KNEE', elbow: 'ELBOW', trick: 'TRICK', defence: 'DEFENCE', move: 'MOVE', grapple: 'GRAPPLE', submission: 'SUBMISSION', answer: 'ANSWER' };
const artH = (c) => (c.art ? '<div class="art"><img src="img/cards_b/' + c.art + '.webp" alt="" draggable="false"></div>' : '<div class="art none"></div>');
const tipOf = (c) => '<b>' + c.n + '</b> - ' + KIND[c.kind].toLowerCase() + (c.cost ? ', ' + c.cost + ' stamina' : ', free')
  + (c.hit != null ? '<br>Hit ' + c.hit + '% - damage ' + c.dmg + ' - crit ' + c.crit + '%' : c.base != null ? '<br>Works ' + c.base + '% before skills' : '')
  + (c.where ? '<br>Played ' + c.where : '') + (c.art ? '' : '<br><i>No painting yet.</i>');
/* one card in the fight's face: the numbers of a strike in boxes, a grapple's chance as one big number */
const face = (c) => { const body = c.hit != null ? '<div class="nb"><span><i>HIT</i><b>' + c.hit + '%</b></span><span class="d"><i>DAMAGE</i><b>' + c.dmg + '</b></span><span class="c"><i>CRIT</i><b>' + c.crit + '%</b></span></div>'
  : c.base != null ? '<div class="big">' + c.base + '%</div>' : '';
  const h = pcard({ cls: '', attrs: 'data-card="' + c.id + '"', tip: tipOf(c), art: c.kind === 'punch' ? c.id : undefined, artHTML: artH(c), cost: c.cost, name: c.n, kind: '<span style="color:' + FAMC[c.kind] + '">' + KIND[c.kind] + '</span>', body });
  return h.replace('style="--f:#ffd200"', 'style="--f:' + FAMC[c.kind] + '"'); };
function panel(d) {
  const n = d.ids.length, st = d.st;
  const at = ' at-' + FAN_AT[d.id][0];
  const fan = st === 'soon' ? '<div class="fan soon' + at + '" data-tip="' + NOPLAY.soon + '"><div class="cback">?</div><div class="cback">?</div><div class="cback">?</div><div class="lbl">NO CARDS YET</div></div>'
    : '<div class="fan' + at + '" data-deck="' + d.id + '" data-tip="Every card of the ' + d.n.toLowerCase() + ' deck">' + d.fan.map((id) => face(card(d, id))).join('') + '<div class="lbl">BROWSE ' + n + '</div></div>';
  const play = st === 'ready' ? '<a class="play" href="' + d.play + '" data-tip="Fight with this deck.">PLAY</a>' : '<span class="play off" data-tip="' + NOPLAY[st] + '">PLAY</span>';
  return '<div class="deck" id="deck_' + d.id + '" style="--dc:' + d.col + '"><div class="band">' + d.n + '</div><div class="pic"><img src="img/decks/' + d.id + '.webp" alt="" data-tip="' + d.tip + '">' + fan + '</div>'
    + '<div class="bar"><span class="st">' + (n ? '<b>' + n + '</b> CARDS' : '') + '<i class="' + st + '">' + STATUS[st] + '</i></span>' + play + '</div></div>'; }
$('grid').innerHTML = DECKS.map(panel).join('');
/* the page server refuses some of a burst of picture requests (fight4_hud.js loadArt): try a picture again, 3 times at most */
document.addEventListener('error', (e) => { const i = e.target; if (i.tagName !== 'IMG') return; const n = +(i.dataset.retry || 0); if (n >= 3) return;
  i.dataset.retry = n + 1; setTimeout(() => { i.src = i.src.split('?')[0] + '?r=' + (n + 1); }, 250 * (n + 1)); }, true);
/* BROWSE: every card of the deck, grouped by kind */
function browse(id) { const d = DECKS.find((x) => x.id === id); if (!d) return;
  const cs = deckCards(d), kinds = [...new Set(cs.map((c) => c.kind))];
  $('browse').style.setProperty('--dc', d.col); $('bt').textContent = d.n + ' - ' + cs.length + ' CARDS';
  $('bc').innerHTML = kinds.map((k) => '<div class="grp">' + KIND[k] + (k === 'punch' ? 'ES' : 'S') + '</div>' + cs.filter((c) => c.kind === k).map(face).join('')).join('');
  $('browse').classList.add('on'); $('browse').scrollTop = 0; }
const close = () => $('browse').classList.remove('on');
document.addEventListener('click', (e) => { const f = e.target.closest('.fan[data-deck]'); if (f) { browse(f.dataset.deck); return; } if (e.target.id === 'bx') close(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
/* our styled hover panel (never a default tooltip): beside the thing, kept on the screen. DECKS5 (critic DECKS4C S3: the box lay on the
   next panel's fighter): inside a deck panel it opens UNDER that panel (over the gap and the next title band), or above it when there
   is no room below - never over a painting. */
const tp = $('tip');
document.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-tip]'); if (!t) { tp.style.display = 'none'; return; }
  tp.innerHTML = t.dataset.tip; tp.style.display = 'block'; const r = t.getBoundingClientRect(), w = tp.offsetWidth, h = tp.offsetHeight;
  const dk = t.closest('.deck');
  if (dk) { const b = dk.getBoundingClientRect();
    tp.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.right - w)) + 'px';   /* right-aligned: the next title's name stays seen */
    tp.style.top = (b.bottom + 4 + h < innerHeight - 4 ? b.bottom + 4 : Math.max(8, b.top - h - 4)) + 'px'; return; }
  tp.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right + 10 + w < innerWidth ? r.right + 10 : r.left - w - 10)) + 'px';
  tp.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top)) + 'px'; });
window.DECKS_PAGE = { decks: DECKS.map((d) => d.id), browse, close };
