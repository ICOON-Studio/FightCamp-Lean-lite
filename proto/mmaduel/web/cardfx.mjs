// MMAART2 (S607): cards in play. After each board render the cells are compared with the last render: a card you add flies
// from your panel (where you picked it) to its place, his face-down cards are dealt in from his side, a ? turns over with a
// 3D flip when it is Read or resolves, the card that resolves lunges forward and its painting grows for a beat, and a new
// stamp is pressed on like a rubber stamp (LANDED / CRIT / BLOCKED / SLIPPED / MISSED, img/fx/stamp_frame.svg as the ink
// frame). Classes are added once (the next render draws plain cells), so nothing replays. Godot: the same diff on the strip's
// slot nodes, Tweens for fly / deal / lunge, a scale-x flip for the ?.
let prev = new Map();
export function resetBoardFx() { prev = new Map(); }
const scaleOf = (frame) => { const m = /scale\(([\d.]+)\)/.exec(frame.style.transform || ''); return m ? +m[1] : 1; };
function from(el, src, frame) {
  if (!src) return false;
  const k = scaleOf(frame), a = el.getBoundingClientRect(), b = src.getBoundingClientRect();
  el.style.setProperty('--fx', ((b.left + b.width / 2 - a.left - a.width / 2) / k).toFixed(0) + 'px');
  el.style.setProperty('--fy', ((b.top + b.height / 2 - a.top - a.height / 2) / k).toFixed(0) + 'px');
  return true;
}
export function boardFx(frame) {
  const now = new Map();
  let deal = 0;
  for (const row of ['rowHim', 'rowYou']) for (const e of frame.querySelectorAll('#' + row + ' .slot')) now.set(row + ':' + e.dataset.s, e);
  for (const [k, e] of now) {
    const p = prev.get(k), kind = e.dataset.kind, mine = k.startsWith('rowYou');
    if (kind === 'card' || kind === 'answer') {
      if (p && p.kind === 'q' && p.card === '') e.classList.add('flip');
      else if (!p || p.kind === 'empty' || p.card !== e.dataset.card) {
        if (mine && from(e, frame.querySelector('#left'), frame)) e.classList.add('flyin');
        else if (!mine && from(e, frame.querySelector('#right'), frame)) { e.classList.add('dealin'); e.style.animationDelay = (deal++ * 90) + 'ms'; }
      }
    } else if (kind === 'q' && (!p || p.kind !== 'q') && from(e, frame.querySelector('#right'), frame)) { e.classList.add('dealin'); e.style.animationDelay = (deal++ * 90) + 'ms'; }
    if (e.classList.contains('cur') && !(p && p.cur)) e.classList.add('lunge');
    if (e.dataset.stamp && (!p || p.stamp !== e.dataset.stamp)) e.classList.add('newstamp');
  }
  prev = new Map([...now].map(([k, e]) => [k, { kind: e.dataset.kind, card: e.dataset.card || '', cur: e.classList.contains('cur'), stamp: e.dataset.stamp || '' }]));
}
