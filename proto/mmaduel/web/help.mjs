// S607 owner: "check if ... all rules are clear for unexperienced players". HOW TO PLAY: a button beside EDIT HUD and a panel
// with the whole game in eight lines (words.mjs HOW_TO_PLAY). It opens by itself on a player's first visit.
import { HOW_TO_PLAY } from './words.mjs';
const SEEN = 'pc_howto_seen';
export function initHelp(frame) {
  const btn = document.createElement('div'); btn.id = 'helpBtn'; btn.textContent = 'HOW TO PLAY';
  const box = document.createElement('div'); box.id = 'helpBox'; box.className = 'hidden';
  box.innerHTML = '<div class="hpan"><div class="htitle">HOW TO PLAY</div>' + HOW_TO_PLAY.map(([k, t]) => '<div class="hline"><b>' + k + '</b><span>' + t + '</span></div>').join('')
    + '<div class="hfoot">Hover any word, bar or number in the fight to see what it does.</div><span class="btn go" data-help="close">GOT IT</span></div>';
  const show = (on) => box.classList.toggle('hidden', !on);
  btn.addEventListener('click', (e) => { e.stopPropagation(); show(box.classList.contains('hidden')); });
  box.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('[data-help]') || e.target === box) { show(false); try { localStorage.setItem(SEEN, '1'); } catch (err) { /* private mode */ } } });
  frame.appendChild(btn); frame.appendChild(box);
  let seen = false; try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) { seen = true; }
  if (!seen && !new URLSearchParams(location.search).has('go')) show(true);
}
