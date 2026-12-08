// S607 owner: "check if ... all rules are clear for unexperienced players". HOW TO PLAY: a button beside EDIT HUD and a panel
// with the whole game in eight lines (words.mjs HOW_TO_PLAY). It opens by itself on a player's first visit.
import { HOW_TO_PLAY } from './words.mjs';
const SEEN = 'pc_howto_seen';
let showFn = () => {};
export const showHelp = (on = true) => showFn(on);   // S607: opened from the main menu and the pause menu
export function initHelp(frame) {
  const box = document.createElement('div'); box.id = 'helpBox'; box.className = 'hidden';
  box.innerHTML = '<div class="hpan"><div class="htitle">HOW TO PLAY</div>' + HOW_TO_PLAY.map(([k, t]) => '<div class="hline"><b>' + k + '</b><span>' + t + '</span></div>').join('')
    + '<div class="hfoot">Hover any word, bar or number in the fight to see what it does.</div><span class="btn ghost" data-help="coach">SHOW ME AGAIN</span> <span class="btn go" data-help="close">GOT IT</span></div>';
  const show = (on) => box.classList.toggle('hidden', !on);
  box.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('[data-help="coach"]')) frame.dispatchEvent(new Event('coach-again'));   // FIVEFIX1: the 3-step coach on your next turn
    if (e.target.closest('[data-help]') || e.target === box) { show(false); try { localStorage.setItem(SEEN, '1'); } catch (err) { /* private mode */ } } });
  frame.appendChild(box); showFn = show;
}
