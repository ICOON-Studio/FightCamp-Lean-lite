// MMAART1 (S607) - THE SOUNDS: the old fight page's own (snd/), on the page's events. No voice lines. Nothing plays before the
// player's first click or key (the browser's rule); the SOUND button beside SPEED turns it on and off, remembered (default ON).
import { ASSET, SOUNDS } from './clips.mjs';
const KEY = 'pc_sound';
// the menu's Settings (menu.mjs) share the switch: pc_sound 'on' | 'off', pc_volume 0..100
const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
let on = true;
let unlocked = false;
const POOL = {};
export const soundOn = () => (on = !/^(off|0)$/.test(get(KEY, 'on')));
export function setSound(v) { on = !!v; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* private window */ } }
const master = () => Math.max(0, Math.min(1, (+get('pc_volume', '80') || 0) / 100));
export function initSound(root) {
  const go = () => { unlocked = true; root.removeEventListener('pointerdown', go, true); removeEventListener('keydown', go, true); };
  root.addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
}
function pick(name) { const f = SOUNDS[name]; return Array.isArray(f) ? f[Math.floor(Math.random() * f.length)] : f; }
// play('jab' | 'power' | 'body' | 'big' | 'block' | 'miss' | 'fall' | 'oooh' | 'cheer' | 'bellStart' | 'bellEnd', volume 0..1)
export function play(name, vol = 0.8) {
  if (!soundOn() || !unlocked || !SOUNDS[name]) return;
  const f = pick(name), src = ASSET + 'snd/' + f + '.ogg', list = POOL[f] || (POOL[f] = []);
  let a = list.find((x) => x.paused || x.ended);
  if (!a) { if (list.length >= 4) return; a = new Audio(src); a.preload = 'auto'; a.addEventListener('error', () => console.warn('MMAART1: sound missing:', src), { once: true }); list.push(a); }
  a.volume = Math.max(0, Math.min(1, vol * master())); try { a.currentTime = 0; } catch (e) { /* not loaded yet */ }
  const p = a.play(); if (p && p.catch) p.catch(() => {});
}
// warm the files (no sound plays): during the pick screen
export function warmSounds() { for (const k of Object.keys(SOUNDS)) for (const f of [].concat(SOUNDS[k])) if (!POOL[f]) { const a = new Audio(ASSET + 'snd/' + f + '.ogg'); a.preload = 'auto'; POOL[f] = [a]; } }
// a landed hit: by where it lands and how big
export function hitSound(zone, d, crit) {
  if (crit || d >= 5) { play('big', 0.9); play('oooh', 0.55); return; }
  if (zone === 'HEAD') return play(d >= 3 ? 'power' : 'jab', 0.8);
  play('body', 0.8);
}
