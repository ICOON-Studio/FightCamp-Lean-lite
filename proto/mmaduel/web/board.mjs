// MMAWEB1 board: the classic two rows - his slots on top, yours below. Render only: play.mjs builds the cells.
// Cell: { span, kind: 'empty'|'q'|'card'|'answer', num, id, card, tell, line, stamp: {txt, cls}, read, cur, act, hint, sel }
import { ART } from './words.mjs';
import { artUrl, answerKind } from './clips.mjs';   // MMAART1: the paintings of img/cards_b
import { holo } from './holo.mjs';   // MMAART1: our holo, small, the zone the card hits

const ICON = {
  MOVE: '<path d="M8 32h36M34 20l12 12-12 12" />', DISENGAGE: '<path d="M32 50V14M20 26l12-12 12 12" />', STANDUP: '<path d="M32 50V14M20 26l12-12 12 12" />',
  ESCAPE: '<path d="M14 44c10-22 26-28 36-28M40 8l10 8-8 10" />', RECOVERY: '<path d="M32 12v40M12 32h40" />',
  SETUP: '<path d="M32 8l6 18h18l-14 11 5 18-15-11-15 11 5-18L8 26h18z" />', SPECIAL: '<path d="M32 8l6 18h18l-14 11 5 18-15-11-15 11 5-18L8 26h18z" />',
  MOMENTUM: '<path d="M36 6L14 36h16l-4 22 24-32H34z" />', FEINT: '<path d="M10 40c8-20 20-20 26-8s16 12 22-8" />',
  REACTION: '<path d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z" />', CAGE: '<path d="M14 10v44M50 10v44M14 22h36M14 42h36M24 32h26M40 24l10 8-10 8" />',
};
// A card face drops " (basic)" from its name (the basics are marked elsewhere); a long name gets a smaller size, never cut (S606).
const nm = (card) => card.name.replace(' (basic)', '');
// S606 (owner: "i do not see any cost on the cards is that on purpose ?"): every card face carries its costs in the corner -
// gold circle = turn points (the circles under GO), green = breath, purple = momentum. opts.sta: the real breath cost now
// (staCost: limping / stance can change it), else the printed one.
function gems(card, opts) {
  const sta = opts.sta != null ? opts.sta : card.sta || 0, g = [];
  if (card.kind !== 'REACTION') g.push('<i class="gap" data-tip="res:AP">' + card.ap + '</i>');
  g.push('<i class="gsta" data-tip="res:STA">' + sta + '</i>');
  if (card.mom) g.push('<i class="gmom" data-tip="res:MOM">' + card.mom + '</i>');
  return '<div class="gems">' + g.join('') + '</div>';
}
// MMAART1: the holo in the card's corner - the zone a strike hits lit red, the zone an answer covers lit blue (the old card face's rule)
const ZP = { HEAD: 'head', BODY: 'body', LEGS: 'legs' }, AP = { blockhigh: 'head', blocklow: 'body', check: 'legs' };
function cardHolo(card) {
  if (card.kind === 'STRIKE' && card.zones && card.zones.length) return holo({ h: 46, lit: Object.fromEntries(card.zones.map((z) => [ZP[z], 'red']).filter((x) => x[0])), cls: 'chol' });
  const a = card.kind === 'REACTION' ? AP[answerKind(card.id, 'HEAD')] : null;
  return a ? holo({ h: 46, lit: { [a]: 'blue' }, cover: true, cls: 'chol' }) : '';
}
export function cardFace(card, opts = {}) {
  const art = artUrl(card.id), old = ART[card.id];
  const pic = art ? '<div class="art" style="background-image:url(' + art + ')' + (old ? ',url(img/cards/' + old + '.webp)' : '') + '">' + gems(card, opts) + cardHolo(card) + '</div>'
    : old ? '<div class="art" style="background-image:url(img/cards/' + old + '.webp)">' + gems(card, opts) + cardHolo(card) + '</div>'
    : '<div class="art ic ' + card.kind.toLowerCase() + '"><svg viewBox="0 0 64 64">' + (ICON[card.kind] || ICON.SETUP) + '</svg>' + gems(card, opts) + '</div>';
  return pic + '<div class="cname' + (nm(card).length > 13 ? ' long' : '') + '">' + nm(card).toUpperCase() + '</div>' + (opts.line ? '<div class="cnums">' + opts.line + '</div>' : '');
}
function cellHTML(c, row) {
  const cls = ['slot', 's' + (c.span || 1), c.kind];
  if (c.cur) cls.push('cur'); if (c.act) cls.push('click'); if (c.sel) cls.push('sel'); if (c.shut) cls.push('shut');   // COMEBACK2: a place lost to the count
  if (c.tell) cls.push(c.tell === 'ATTACK' ? 'atk' : 'noatk');
  let inner = '<div class="snum">' + c.num + '</div>';
  if (c.kind === 'q') inner += '<div class="qm">?</div><div class="tell">' + (c.tell === 'ATTACK' ? 'ATTACK' + (c.band ? ' · ' + c.band : '') : 'NO ATTACK') + '</div>' + (c.hint ? '<div class="hint">' + c.hint + '</div>' : '');
  else if (c.kind === 'card' || c.kind === 'answer') inner += cardFace(c.card, { line: c.line, sta: c.sta });
  else inner += c.hint ? '<div class="hint big">' + c.hint + '</div>' : '';
  if (c.read) inner += '<div class="eye" data-tip="res:READ"><svg viewBox="0 0 64 40"><path d="M2 20C14 4 50 4 62 20 50 36 14 36 2 20z"/><circle cx="32" cy="20" r="8"/></svg>' + (c.read === 'him' ? 'HE READ IT' : 'READ') + '</div>';
  if (c.stamp && c.stamp.w) inner += '<div class="ink w-' + c.stamp.w.toLowerCase() + '"><span>' + c.stamp.w + '</span></div>';   // MMAART2: the ink stamp
  if (c.stamp) inner += '<div class="stamp ' + (c.stamp.cls || '') + '">' + c.stamp.txt + '</div>';
  const tip = c.card && (c.kind !== 'q') ? ' data-tip="card:' + c.card.id + ':' + row + ':' + (c.num - 1) + '"' : c.kind === 'q' ? ' data-tip="q:' + (c.tell || '') + '"' : '';
  const data = ' data-s="' + (c.start != null ? c.start : c.num - 1) + '" data-kind="' + c.kind + '" data-card="' + (c.card ? c.card.id : '') + '" data-stamp="' + (c.stamp ? String(c.stamp.txt).replace(/"/g, '') : '') + '"';   // MMAART2: cardfx.mjs reads these
  return '<div class="' + cls.join(' ') + '"' + data + tip + (c.act ? ' data-act="' + c.act + '"' : '') + '>' + inner + '</div>';
}
// rows: [hisCells, yourCells]; each a list covering the strip's slots (3 since S607) (span 2 cells count twice).
export function renderBoard(root, rows, labels) {
  root.querySelector('#rowHim').innerHTML = rows[0].map((c) => cellHTML(c, 'him')).join('');
  root.querySelector('#rowYou').innerHTML = rows[1].map((c) => cellHTML(c, 'you')).join('');
  root.querySelector('#labHim').innerHTML = labels[0];
  root.querySelector('#labYou').innerHTML = labels[1];
}
