// S607 front end (owner: "the edit hud should be an option in the settings, build a proper intro/landing/menu and start adding the
// menus as the design grows ... use special effects, motion, animate background, fading, blur, menu transition effect ... Impress
// me"). Screens: INTRO (ropes from both corners, the title punched in) -> MAIN MENU (fight, the gauntlet, how to play, settings,
// what's new; career shown locked until it exists) -> SETTINGS (gameplay / screen / sound) and WHAT'S NEW; in a fight, Esc opens
// the PAUSE menu over the blurred fight. Between screens: the corner wipe (blue from the left, red from the right, meet, split).
// Settings live in localStorage (pc_*): pc_hints, pc_rules, pc_intro, pc_motion, pc_menubg, pc_sound, pc_volume.
// MENUFILM1 (S614): the Menu background row (FILM / PAINTED / STILL) took the Motion row's place (the Screen column is full to the
// 1080 edge): FILM = our 3D men in the cage (menubg.mjs film mode), PAINTED = the fight-night painting, STILL = reduced motion.
import { initBg, initFilm, setMode, setFighters, start as bgStart, stop as bgStop, setReduced } from './menubg.mjs';
import { STYLE } from './words.mjs';
import { VERSION, CHANGES } from './version.mjs';
import { RULESETS, currentRules, rulesName, rulesTag } from './loader.mjs';
import { showHelp } from './help.mjs';
import { setHudEdit, resetHudLayout, hudEditOn } from './hudedit.mjs';

import { difficulty, DIFF } from './fivefix.mjs';
import { RULES_ROW } from './reviewfix2.mjs';   // REVIEWFIX2 7: the Rules row in a few words, each set's line on its hover   // FIVEFIX1 item 3: DIFFICULTY
const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private */ } } };
let F = null, A = null, root = null, screen = '', back = 'main', focus = 0, fromPause = false;
const QS = new URLSearchParams(location.search);
const reducedMotion = () => ls.get('pc_motion', '') === 'reduced' || matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuBg = () => (ls.get('pc_motion', '') === 'reduced' ? 'still' : ls.get('pc_menubg', 'film'));   // MENUFILM1: the row's value

// ---- sound (menu only; the fight's sounds are the fight's own)
const SND = {};
function sfx(name, vol = 1) {
  if (ls.get('pc_sound', 'on') === 'off') return;
  const a = SND[name] || (SND[name] = new Audio('snd/' + name + '.ogg'));
  try { a.currentTime = 0; a.volume = Math.min(1, vol * (+ls.get('pc_volume', '80') / 100)); a.play().catch(() => {}); } catch (e) { /* no audio */ }
}

const MAIN = [
  { id: 'fight', name: 'FIGHT', line: 'One bout against the computer. You pick both fighters.' },
  { id: 'gauntlet', name: 'THE GAUNTLET', line: 'Eight bouts in a row, each one harder. Win new cards between bouts.' },
  { id: 'help', name: 'HOW TO PLAY', line: 'The whole game in eight lines.' },
  { id: 'settings', name: 'SETTINGS', line: 'Hints, rules, your screen layout, sound.' },
  { id: 'news', name: "WHAT'S NEW", line: 'Every change to the game, newest first.' },
  { id: 'career', name: 'CAREER', line: 'Your own fighter from his first amateur bout to a title. Comes after the fighter scale-up.', locked: true },
];

export function initMenu(frame, api) {
  F = frame; A = api;
  root = document.createElement('div'); root.id = 'menu';
  root.innerHTML = '<video id="mfilm" muted loop playsinline autoplay preload="auto"><source src="img/menufilm1.webm" type="video/webm"><source src="img/menufilm1.mp4" type="video/mp4"></video>'
    + '<canvas id="mbg"></canvas><div id="mshade"></div><div id="mbody"></div>'
    + '<div id="mwipe"><i class="wl"></i><i class="wr"></i></div><div id="mflash"></div>';
  frame.appendChild(root);
  const pause = document.createElement('div'); pause.id = 'pause'; pause.className = 'hidden'; frame.appendChild(pause);
  const toMenu = document.createElement('div'); toMenu.id = 'toMenu'; toMenu.innerHTML = '<b></b>MENU'; toMenu.className = 'hidden'; frame.appendChild(toMenu);
  toMenu.addEventListener('click', (e) => { e.stopPropagation(); sfx('menu_back_1', 0.7); wipe(() => open('main')); });
  initBg(root.querySelector('#mbg'));
  setMode(ls.get('pc_menubg', 'film'));
  initFilm(root.querySelector('#mfilm'));
  setReduced(reducedMotion());
  root.addEventListener('click', onClick); pause.addEventListener('click', onPauseClick);
  root.addEventListener('mouseover', (e) => { const it = e.target.closest('.mi:not(.locked)'); if (it && it.dataset.i != null && +it.dataset.i !== focus) { focus = +it.dataset.i; mark(); sfx('ui_click_2', 0.25); } });
  addEventListener('keydown', onKey, true);
  frame.addEventListener('hudedit-done', () => { if (back === 'settings-after-edit') { back = 'main'; fromPause ? openPause() : open('settings'); } });
  // the pick and end screens get a way back to the menu
  new MutationObserver(syncToMenu).observe(frame.querySelector('#pick'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(syncToMenu).observe(frame.querySelector('#end'), { attributes: true, attributeFilter: ['class'] });
  faceoff();
  if (QS.get('go') === '1' || QS.has('gauntlet') || QS.has('auto') || QS.has('fast')) { close(true); return; }
  let seen = false; try { seen = sessionStorage.getItem('pc_intro_seen') === '1'; } catch (e) { /* */ }
  setTimeout(() => { faceoff(); open(ls.get('pc_intro', 'on') === 'off' || seen ? 'main' : 'intro'); }, 0);   // after boot has picked the fighters
}
function syncToMenu() {
  const t = F.querySelector('#toMenu'), vis = !F.querySelector('#pick').classList.contains('hidden') || !F.querySelector('#end').classList.contains('hidden');
  t.classList.toggle('hidden', !(vis && root.classList.contains('closed')));
}
function faceoff() {
  const p = A.U.pick || {}, a = STYLE[p.you], b = STYLE[p.him];
  setFighters(a ? 'img/' + a.paint + '.webp' : 'img/boxing.webp', b ? 'img/' + b.paint + '.webp' : 'img/bjj.webp');
}

// ---- screens
function open(name) {
  screen = name; fromPause = name === 'settings' && fromPause;
  root.classList.remove('closed'); root.dataset.screen = name; F.classList.add('inmenu');
  F.querySelector('#toMenu').classList.add('hidden');
  bgStart();
  const body = root.querySelector('#mbody');
  body.innerHTML = name === 'intro' ? introHTML() : name === 'main' ? mainHTML() : name === 'settings' ? settingsHTML() : newsHTML();
  focus = name === 'main' ? Math.max(0, MAIN.findIndex((m) => !m.locked && m.id === 'fight')) : 0;
  mark();
  if (name === 'intro') introPlay();
  if (name === 'main') { faceoff(); try { sessionStorage.setItem('pc_intro_seen', '1'); } catch (e) { /* */ } }
}
function close(now = false) {
  screen = ''; root.classList.add('closed'); F.classList.remove('inmenu'); bgStop();
  if (now) root.classList.add('instant'); else root.classList.remove('instant');
  syncToMenu();
}
const title = (cls = '') => '<div class="mtitle ' + cls + '"><span class="t1">PUNCHER<i>&#8217;</i>S</span><span class="t2">CHANCE</span></div>';
function introHTML() {
  return '<div class="intro' + (reducedMotion() ? ' still' : '') + '"><i class="rope blue"></i><i class="rope red"></i>' + title('big')
    + '<div class="isub">A card fight. Read him, answer him, land the one that counts.</div><div class="ipress">Click to start</div></div>';
}
function mainHTML() {
  const p = A.U.pick || {}, C = A.U.C, nm = (f) => (C && C.fighters[f] ? C.fighters[f].name.toUpperCase() : '');
  const rules = (RULESETS.find((r) => r.v === currentRules()) || {});
  return '<div class="mmain">' + title('small') + '<nav class="mlist">' + MAIN.map((m, i) => '<div class="mi' + (m.locked ? ' locked' : '') + '" data-i="' + i + '" data-go="' + m.id + '" tabindex="-1" style="--d:' + (i * 55) + 'ms"><span class="mn">' + m.name + '</span>' + (m.locked ? '<span class="lock">SOON</span>' : '') + '<span class="ml">' + m.line + '</span></div>').join('') + '</nav>'
    + '<div class="mface"><div class="fside you"><span class="fc">BLUE CORNER</span><b>' + nm(p.you) + '</b><small>' + (STYLE[p.you] ? STYLE[p.you].line : '') + '</small></div><div class="fvs">VS</div>'
    + '<div class="fside him"><span class="fc">RED CORNER</span><b>' + nm(p.him) + '</b><small>' + (STYLE[p.him] ? STYLE[p.him].line : '') + '</small></div>'
    + '<div class="fgo"><span class="mbtn go" data-go="quick">FIGHT THIS BOUT</span><span class="mbtn ghost" data-go="fight">CHANGE FIGHTERS</span></div>'
    + '<div class="frules">' + (rules.name || '') + ' rules ' + (rules.v ? rulesTag(rules) : '') + '</div></div>'
    + '<div class="mfoot">v' + VERSION + '<span>Hover anything in a fight to see what it does.</span></div></div>';
}
function seg(key, opts, cur, tip = null) { return '<div class="seg">' + opts.map(([v, l]) => '<span class="sg' + (v === cur ? ' on' : '') + '" data-set="' + key + ':' + v + '"' + (tip ? ' data-tip="' + tip(v) + '"' : '') + '>' + l + '</span>').join('') + '</div>'; }
function row(name, line, ctl) { return '<div class="srow"><div class="sl"><b>' + name + '</b><small>' + line + '</small></div><div class="sc">' + ctl + '</div></div>'; }
function settingsHTML() {
  const hints = ls.get('pc_hints', '0') === '1' ? '1' : '0';
  return '<div class="mset"><div class="mhead"><span class="mbtn ghost back" data-go="back">BACK</span><h2>SETTINGS</h2></div><div class="scols">'
    + '<section><h3>Gameplay</h3>'
    + row('Hints', 'On: the computer’s pick goes in when you click him, and the best card and answer are marked.', seg('pc_hints', [['0', 'OFF'], ['1', 'ON']], hints))
    + row('Rules', RULES_ROW, seg('pc_rules', RULESETS.map((r) => [r.v, rulesName(r)]), currentRules(), (v) => 'rv:' + v))   // REVIEWFIX2 7: was 150 words, DIFFICULTY and INTRO sat below 1080
    + row('Difficulty', 'Learner: ' + DIFF.learner.line + '. Fighter: ' + DIFF.fighter.line + '. Your first bout is against the Learner.', seg('pc_diff', [['learner', 'LEARNER'], ['fighter', 'FIGHTER']], difficulty()))   // FIVEFIX1
    + '</section><section><h3>Screen</h3>'
    + row('Intro', 'The title sequence when the game opens.', seg('pc_intro', [['on', 'PLAY'], ['off', 'SKIP']], ls.get('pc_intro', 'on')))   // REVIEWFIX2 7: in the Screen column, inside 1080
    + row('Fight screen layout', 'Move, resize, scale or hide any part of the fight screen. Opens a practice bout to edit on. Shortcut in a fight: E.', '<span class="mbtn" data-go="edithud">EDIT LAYOUT</span>')
    + row('Reset layout', 'Put every part of the fight screen back where it started.', '<span class="mbtn ghost" data-go="resethud">RESET</span>')
    + row('Menu background', 'Film: our two fighters in the cage. Painted: the fight-night painting. Still: no motion in the menus.', seg('pc_menubg', [['film', 'FILM'], ['painted', 'PAINTED'], ['still', 'STILL']], menuBg()))
    + '</section><section><h3>Sound</h3>'
    + row('Sound', 'Menu and fight sounds.', seg('pc_sound', [['on', 'ON'], ['off', 'OFF']], ls.get('pc_sound', 'on')))
    + row('Volume', '', '<input class="vol" type="range" min="0" max="100" value="' + ls.get('pc_volume', '80') + '" data-vol="1">')
    + '</section></div></div>';
}
function newsHTML() {
  return '<div class="mset news"><div class="mhead"><span class="mbtn ghost back" data-go="back">BACK</span><h2>WHAT&#8217;S NEW</h2></div><div class="nlist">'
    + CHANGES.slice(0, 30).map((c, i) => '<div class="nrow' + (i === 0 ? ' top' : '') + '"><b>v' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div></div>';
}
function mark() { root.querySelectorAll('.mi').forEach((el, i) => { el.classList.toggle('f', i === focus); const n = el.querySelector('.mn'); if (n) el.style.setProperty('--tw', (n.offsetWidth + 92) + 'px'); }); }

// ---- the intro: ropes, impact, title, then "click to start"
function introPlay() {
  if (reducedMotion()) { root.querySelector('.intro').classList.add('ready'); return; }
  setTimeout(() => { const i = root.querySelector('.intro'); if (i) i.classList.add('ready'); }, 2000);
  setTimeout(() => { if (screen !== 'intro') return; root.querySelector('#mflash').classList.remove('go'); void root.offsetWidth; root.querySelector('#mflash').classList.add('go'); root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake'); }, 640);
}
function enterMain() { sfx('punch_power_head_2', 0.8); setTimeout(() => sfx('bell_round_start_1', 0.55), 260); root.querySelector('.intro').classList.add('leave'); setTimeout(() => open('main'), 420); }

// ---- the corner wipe between screens
function wipe(mid) {
  const w = root.querySelector('#mwipe');
  root.classList.remove('closed'); root.classList.add('wiping'); bgStart();
  if (reducedMotion()) { mid(); root.classList.remove('wiping'); return; }
  w.className = 'in'; sfx('punch_miss_whoosh_1', 0.5);
  setTimeout(() => { mid(); w.className = 'out'; setTimeout(() => { w.className = ''; root.classList.remove('wiping'); }, 380); }, 330);
}
function go(id) {
  const U = A.U;
  if (id === 'fight') { sfx('menu_confirm_1', 0.8); return wipe(() => { close(); A.showPick(); }); }
  if (id === 'quick') { sfx('menu_confirm_1', 0.8); return wipe(() => { close(); A.start(U.pick.you, U.pick.him, String(Math.floor(Math.random() * 900000) + 100000)); }); }
  if (id === 'gauntlet') { sfx('menu_confirm_1', 0.8); return wipe(() => { close(); A.gauntletOpen(U.pick.you); }); }
  if (id === 'help') { sfx('menu_click_1', 0.7); return showHelp(true); }
  if (id === 'settings' || id === 'news') { sfx('menu_click_1', 0.7); return wipe(() => open(id)); }
  if (id === 'back') { sfx('menu_back_1', 0.7); if (fromPause) { fromPause = false; close(); return openPause(); } return wipe(() => open('main')); }
  if (id === 'edithud') {
    sfx('menu_confirm_1', 0.8); back = 'settings-after-edit';
    return wipe(() => { close(); if (!U.duel || !F.querySelector('#pick').classList.contains('hidden')) A.start(U.pick.you, U.pick.him, '478084'); setTimeout(() => setHudEdit(true), 300); });
  }
  if (id === 'resethud') { if (confirm('Put every part of the fight screen back where it started?')) { resetHudLayout(); sfx('menu_back_1', 0.7); } return; }
}
function set(key, v) {
  ls.set(key, v); sfx('ui_click_2', 0.5);
  if (key === 'pc_hints') { A.U.hints = v === '1'; A.rerender(); }
  if (key === 'pc_motion') setReduced(reducedMotion());
  if (key === 'pc_menubg') { if (v === 'still') ls.set('pc_motion', 'reduced'); else { ls.set('pc_motion', 'full'); setMode(v); } setReduced(reducedMotion()); }
  if (key === 'pc_rules') { A.setRules(v).then(() => { if (screen === 'settings') root.querySelector('#mbody').innerHTML = settingsHTML(); }); return; }   // REVIEWFIX2 6: in place, no reload
  root.querySelector('#mbody').innerHTML = settingsHTML();
}
function onClick(e) {
  e.stopPropagation();
  if (screen === 'intro') { const i = root.querySelector('.intro'); if (i && !i.classList.contains('ready') && !reducedMotion()) { i.classList.add('ready', 'skip'); return; } return enterMain(); }
  const s = e.target.closest('[data-set]'); if (s) { const [k, v] = s.dataset.set.split(':'); return set(k, v); }
  const v = e.target.closest('[data-vol]'); if (v) return;
  const g = e.target.closest('[data-go]'); if (g && !g.classList.contains('locked')) return go(g.dataset.go);
}
document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('#menu [data-vol]')) { ls.set('pc_volume', e.target.value); } });
document.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('#menu [data-vol]')) sfx('ui_click_2', 0.6); });

// ---- pause, in a fight
function inFight() { return root.classList.contains('closed') && F.querySelector('#pick').classList.contains('hidden') && F.querySelector('#end').classList.contains('hidden') && A.U.duel; }
function openPause() {
  const p = F.querySelector('#pause');
  p.innerHTML = '<div class="ppan"><h2>PAUSED</h2>' + [['resume', 'RESUME'], ['settings', 'SETTINGS'], ['help', 'HOW TO PLAY'], ['quit', 'QUIT TO MENU']].map(([k, l], i) => '<div class="pi' + (i === 0 ? ' f' : '') + '" data-p="' + k + '">' + l + '</div>').join('') + '<small>Esc to resume</small></div>';
  p.classList.remove('hidden'); F.classList.add('paused'); sfx('menu_click_1', 0.6);
}
function closePause() { F.querySelector('#pause').classList.add('hidden'); F.classList.remove('paused'); }
function onPauseClick(e) {
  e.stopPropagation();
  const k = e.target.closest('[data-p]'); if (!k) return;
  const a = k.dataset.p;
  if (a === 'resume') { sfx('menu_back_1', 0.6); return closePause(); }
  if (a === 'help') return showHelp(true);
  if (a === 'settings') { closePause(); fromPause = true; return wipe(() => { open('settings'); fromPause = true; }); }
  if (a === 'quit') { closePause(); sfx('menu_back_1', 0.7); return wipe(() => open('main')); }
}

// ---- keys: arrows / Enter in the menus, Esc for back and pause
function onKey(e) {
  if (e.target && e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
  if (hudEditOn()) return;
  const paused = !F.querySelector('#pause').classList.contains('hidden');
  if (paused) {
    const items = [...F.querySelectorAll('#pause .pi')], i = items.findIndex((x) => x.classList.contains('f'));
    if (e.code === 'Escape') { e.stopPropagation(); e.preventDefault(); return closePause(); }
    if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); items.forEach((x) => x.classList.remove('f')); items[(i + (e.code === 'ArrowDown' ? 1 : items.length - 1)) % items.length].classList.add('f'); sfx('ui_click_2', 0.25); return; }
    if (e.code === 'Enter') { e.stopPropagation(); return items[i] && items[i].click(); }
    e.stopPropagation(); return;
  }
  if (!root.classList.contains('closed')) {
    e.stopPropagation();
    if (screen === 'intro') { if (['Enter', 'Space', 'Escape'].includes(e.code)) onClick({ stopPropagation() {}, target: root }); return; }
    if (e.code === 'Escape' && screen !== 'main') return go('back');
    if (screen === 'main') {
      const n = MAIN.length;
      if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); do { focus = (focus + (e.code === 'ArrowDown' ? 1 : n - 1)) % n; } while (MAIN[focus].locked); mark(); sfx('ui_click_2', 0.25); }
      if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); go(MAIN[focus].id); }
    }
    return;
  }
  // in a fight: Esc pauses unless it is cancelling a card choice
  if (e.code === 'Escape' && inFight() && !(A.U.focus >= 0 || A.U.handOpen || A.U.pickT || A.U.msg)) { e.stopPropagation(); e.preventDefault(); openPause(); }
}
