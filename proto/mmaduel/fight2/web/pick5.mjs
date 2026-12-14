// TEST 5, before the bell (S627): the two men, how each one wins, where each one is the better man, what their numbers and perks give them.
// Three things to press: the other man, how good the opponent is, FIGHT. The rules panel of this test is here too.
import { MEN, RULES5 as R5, rival } from '../engine/twodecks.mjs';
import { R as BASE } from '../engine/fight.mjs';
import { KIND, LINE, LINEHIS, NUMBERS, PERKSAY, PERKHIS } from '../engine/plan.mjs';
import { RANK } from '../engine/run.mjs';
import { esc } from './hud.mjs';

const RULES5 = { ...BASE, ...R5 };
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, put = (k, x) => { try { localStorage.setItem(k, x); } catch (e) { /* private window */ } };
const HOWGOOD = ['Easy', 'Normal', 'Hard', 'Very hard'], MIND = { striker: ['novice', 'think20', 'think50', 'champion'], grappler: ['rookie', 'novice', 'amateur', 'champion'] };
// S627, TEST 5.2: each side has its own opponents (he found the Striker easy, the Grappler hard). A player who never looks ahead wins as the Striker 67 / 47 / 12 / 4 %,
// as the Grappler 41 / 24 / 9 / 3 %; the best single repeated plan (tools/fight2/plans5.mjs) 89 / 76 / 43 / 7 and 85 / 68 / 50 %
const bar = (n, o) => `<em class="${n > o ? 'up' : ''}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</em><b>${n}</b>`;
export function pickScreen(host, go) {
  let me = keep('f5_me', 'striker'), lvl = +keep('f5_level', 1); if (!MEN[me]) me = 'striker';
  const man = (k, you) => { const m = MEN[k], o = MEN[rival(k)], N = NUMBERS(m.attrs, RULES5), P = NUMBERS(o.attrs, RULES5);
    const place = (t, at) => `<div class="pb"><span>${t}</span>${bar(m.rate[at], o.rate[at])}<u>${m.rate[at] > o.rate[at] ? `+${RULES5.better} damage per hit` : ''}</u></div>`;
    return `<div class="p5 ${you ? 'you' : 'him'}"><h3>${you ? 'YOU' : 'OPPONENT'}</h3><h2>${KIND[k]} <small>${esc(m.name)}</small><small class="cx">Complexity: ${k === 'striker' ? 'Low' : 'High'}</small></h2><p class="ln"><i>${you ? 'Game plan' : 'His game plan'}</i>${you ? LINE[k] : LINEHIS[k]}</p>${place('Striking', 'feet')}${place('Ground', 'mat')}
    <div class="nb">${N.map((x, i) => `<div class="${x[1] > P[i][1] ? 'up' : ''}"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`).join('')}</div>
    <div class="pk">${m.perks.map(p => `<div><b>${p}</b>${you ? PERKSAY[p] : PERKHIS[p]}</div>`).join('')}</div>${you ? '' : `<button data-me="${k}">Play as the ${KIND[k]}</button>`}</div>`; };
  const paint = () => { put('f5_me', me); put('f5_level', lvl);
    host.innerHTML = `<div class="scr pick5"><h1>Puncher's Chance <small>TEST 5.2</small></h1>${man(me, true)}${man(rival(me), false)}
    <div class="ft5"><span>Difficulty</span>${RANK.map((r, i) => `<button data-lvl="${i}" class="${i === lvl ? 'on' : ''}">${r}<small>${HOWGOOD[i]}</small></button>`).join('')}<button class="go" data-go="1">FIGHT</button></div><button class="hw" data-rules="1">How to play</button></div>`; };
  host.onmouseover = null;
  host.onclick = ev => { const q = n => ev.target.closest(`[data-${n}]`); let x; if ((x = q('me'))) me = x.dataset.me; else if ((x = q('lvl'))) lvl = +x.dataset.lvl; else if (q('rules')) return rulesPanel5(host); else if (q('go')) { host.onclick = null; return go({ mma: me, mind: MIND[me][lvl] }); } else return undefined; return paint(); };
  paint();
}
export function rulesPanel5(host) {
  let h = document.querySelector('#screen2'); if (!h) { h = document.createElement('div'); h.id = 'screen2'; host.parentElement.appendChild(h); }
  const R = RULES5, b = (t, p) => `<div><h3>${t}</h3><p>${p}</p></div>`;
  h.innerHTML = `<div class="scr rules"><h1>How to play</h1><div class="rg">${b('Win', `KO: take his ${R.health} HP to 0. Submission: 6 of 6. Or win on the judges' cards after 3 rounds (3 turns each).`)}
  ${b('Stamina', 'Cards cost stamina. You recover some each turn. Defending on his turn costs stamina too: save 1 or 2.')}
  ${b('Two decks', 'Standing deck and ground deck. A takedown or a stand-up switches both fighters at once. Unplayed cards stay in hand. Stand Up ends your turn.')}
  ${b('Advantage', `Striking applies standing, Ground on the ground. The higher rating deals +${R.better} damage per hit. A higher Ground rating also helps takedowns and top control.`)}
  ${b('His next attack', `Always his first attack next turn. Interrupt it: ${R.loadBreak}+ damage in one hit, or take the fight to the ground or back to standing.`)}
  ${b('Defence', `You hold up to 3 defence cards. A successful defence stops the attack and adds +${R.stopCard} cost to his next one. Block: 1 less damage. Power strikes (base cost 3+) can be countered.`)}
  ${b('Injuries', 'Dead Leg: takedowns and Stand Up cost more. Winded: less stamina recovery. Rocked: easier to knock down. Bleed: damage each turn, never a knockout. The first three are cards in your hand: play one to remove it.')}
  ${b('Knockdown and submission', `Standing: 9 head damage in one turn is a knockdown. Submission: +${R.lockTurn} at most per turn, tap out at 6. Escape early, it costs less.`)}</div><button data-x="1">Close</button></div>`;
  h.onclick = e => { if (e.target.closest('[data-x]')) h.innerHTML = ''; };
}
