// MMAART1 (S607) - OUR HOLO on this page: the old fight page's own holoFig (proto/twohands/f4_holo.js: the bought ecorche muscle
// figure, a lit part tinted through its mask; never a figure drawn from circles or tubes; no glow). That file points at img/holo/
// relative to the page it was written for, so its pictures are pointed at the page server's /img/holo/ here. Loaded once at boot;
// until it loads (or if it cannot), the panels and cards simply show no figure.
import { ASSET } from './clips.mjs';
let H = null;
export const holoReady = import(ASSET + 'f4_holo.js').then((m) => { H = m; return true; }).catch((e) => { console.warn('MMAART1: no holo figure:', e.message); return false; });
export const holo = (o) => (H ? H.holoFig(o).split('img/holo/').join(ASSET + 'img/holo/') : '');
// a fighter's damage -> the colour of the part: amber at the status mark, red near the end (a quarter left), none above
export const hurtCol = (v, max, mark) => (v <= Math.max(1, Math.floor(max / 4)) ? 'red' : v <= mark ? 'amber' : null);
