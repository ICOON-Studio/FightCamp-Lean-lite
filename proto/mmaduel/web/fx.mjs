// MMAWEB1 effects: a moment gets its own shape (a word that drops, a slam from the side, a lock that closes, a bell bar),
// floating numbers on the fighter panels, a stamp on a slot. No glow anywhere; everything sits above the men or on the board.
let layer = null, freeze = false, speed = 1;
export const setSpeed = (k) => { speed = k || 1; };
export function initFx(frameEl, opts = {}) { layer = frameEl.querySelector('#fxlayer'); freeze = !!opts.freeze; }
const LOOKS = { drop: 'r-drop', slam: 'r-slam', lock: 'r-lock', bell: 'r-bell', flat: 'r-flat' };
// A ribbon above the men (y 18..110 of the frame stage area). kind: drop | slam | lock | bell | flat; side: 0 you, 1 him, -1 none.
export function ribbon(text, kind = 'flat', side = -1, sub = '', ms = 1400) {
  if (!layer) return;
  const r = document.createElement('div');
  r.className = 'ribbon ' + (LOOKS[kind] || 'r-flat') + (side === 0 ? ' you' : side === 1 ? ' him' : '');
  r.innerHTML = '<span class="rw">' + text + '</span>' + (sub ? '<span class="rs">' + sub + '</span>' : '');
  layer.appendChild(r);
  const t = Math.max(250, ms / speed);
  if (!freeze) setTimeout(() => r.classList.add('out'), t), setTimeout(() => r.remove(), t + 400);
  return r;
}
export function clearRibbons() { if (layer) for (const r of layer.querySelectorAll('.ribbon')) r.remove(); }
// A number that floats off an element (damage red, stamina green).
export function floatNum(target, text, cls) {
  if (!target || !layer) return;
  const fr = layer.getBoundingClientRect(), r = target.getBoundingClientRect(), k = fr.width / 1920 || 1;
  const n = document.createElement('div');
  n.className = 'floatn ' + cls; n.textContent = text;
  n.style.left = ((r.left - fr.left) / k + r.width / k + 6) + 'px'; n.style.top = ((r.top - fr.top) / k - 6) + 'px';
  layer.appendChild(n);
  if (!freeze) setTimeout(() => n.remove(), Math.max(400, 1100 / speed));
}
export const wait = (ms) => new Promise((res) => setTimeout(res, ms));
