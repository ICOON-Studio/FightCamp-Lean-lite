// TEST 5, before the bell (S627): the two men, how each one wins, where each one is the better man, what their numbers and perks give them.
// Three things to press: the other man, how good the opponent is, FIGHT. The rules panel of this test is here too.
import { MEN, RULES5 as R5, rival } from '../engine/twodecks.mjs';
import { R as BASE } from '../engine/fight.mjs';
import { KIND, LINE, NUMBERS, PERKSAY, PERKHIS } from '../engine/plan.mjs';
import { RANK, MIND } from '../engine/run.mjs';
import { esc } from './hud.mjs';

const RULES5 = { ...BASE, ...R5 };
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, put = (k, x) => { try { localStorage.setItem(k, x); } catch (e) { /* private window */ } };
const HOWGOOD = ['plays by habit', 'thinks now and then', 'thinks most moves through', 'thinks every move through'];
const bar = (n, o) => `<em class="${n > o ? 'up' : ''}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</em><b>${n}</b>`;
export function pickScreen(host, go) {
  let me = keep('f5_me', 'striker'), lvl = +keep('f5_lvl', 1); if (!MEN[me]) me = 'striker';
  const man = (k, you) => { const m = MEN[k], o = MEN[rival(k)], N = NUMBERS(m.attrs, RULES5), P = NUMBERS(o.attrs, RULES5);
    const place = (t, at) => `<div class="pb"><span>${t}</span>${bar(m.rate[at], o.rate[at])}<u>${m.rate[at] > o.rate[at] ? `every hit does ${RULES5.better} more` : ''}</u></div>`;
    return `<div class="p5 ${you ? 'you' : 'him'}"><h3>${you ? 'YOU' : 'OPPONENT'}</h3><h2>${KIND[k]} <small>${esc(m.name)}</small></h2><p class="ln"><i>${you ? 'How you win' : 'How he wins'}</i>${LINE[k].replace(/his|him/gi, x => (you ? x : { his: 'your', him: 'you' }[x.toLowerCase()]))}</p>${place('Standing', 'feet')}${place('Ground', 'mat')}
    <div class="nb">${N.map((x, i) => `<div class="${x[1] > P[i][1] ? 'up' : ''}"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`).join('')}</div>
    <div class="pk">${m.perks.map(p => `<div><b>${p}</b>${you ? PERKSAY[p] : PERKHIS[p]}</div>`).join('')}</div>${you ? '' : `<button data-me="${k}">Play as the ${KIND[k]}</button>`}</div>`; };
  const paint = () => { put('f5_me', me); put('f5_lvl', lvl);
    host.innerHTML = `<div class="scr pick5"><h1>Puncher's Chance <small>TEST 5</small></h1>${man(me, true)}${man(rival(me), false)}
    <div class="ft5"><span>Opponent</span>${RANK.map((r, i) => `<button data-lvl="${i}" class="${i === lvl ? 'on' : ''}">${r}<small>${HOWGOOD[i]}</small></button>`).join('')}<button class="go" data-go="1">FIGHT</button></div><button class="hw" data-rules="1">How to play</button></div>`; };
  host.onmouseover = null;
  host.onclick = ev => { const q = n => ev.target.closest(`[data-${n}]`); let x; if ((x = q('me'))) me = x.dataset.me; else if ((x = q('lvl'))) lvl = +x.dataset.lvl; else if (q('rules')) return rulesPanel5(host); else if (q('go')) { host.onclick = null; return go({ mma: me, mind: MIND[lvl] }); } else return undefined; return paint(); };
  paint();
}
export function rulesPanel5(host) {
  let h = document.querySelector('#screen2'); if (!h) { h = document.createElement('div'); h.id = 'screen2'; host.parentElement.appendChild(h); }
  const R = RULES5, b = (t, p) => `<div><h3>${t}</h3><p>${p}</p></div>`;
  h.innerHTML = `<div class="scr rules"><h1>How to play</h1><div class="rg">${b('Win', `Take his ${R.health} health, choke him until he taps, or win more rounds. 3 rounds, 3 turns each.`)}
  ${b('Breath', 'Cards cost breath (the green number). You get some back every turn. What you leave is what you defend with on his turn.')}
  ${b('Two decks', 'Standing, you play your standing deck. On the ground, your ground deck. When the fight changes place, so do your cards, at once. Cards you do not play you keep. Getting up, or letting him up, ends your turn.')}
  ${b('The better man', `The man with the higher number where the fight is does ${R.better} more with every hit. On the ground he is also harder to shake off.`)}
  ${b('His next attack', `You always see what he throws first on his next turn. Hit him for ${R.loadBreak} or more in one hit and he loses it. Or change the place.`)}
  ${b('His turn', `You hold 3 defence cards. A card that fits stops his attack 75% of the time or more, and his next one costs ${R.stopCard} more. Or cover up for 1 breath, or take it. A strike of 3 breath or more you can counter.`)}
  ${b('Hurt', 'Damage puts bad cards in the hand. Dead Leg: takedowns and getting up cost more. Winded: less breath. Rocked: easier to drop. Play one to be rid of it.')}
  ${b('Knockdown and choke', `Standing, 9 damage to the head in one turn drops a man; he shells up and the rest of that turn does half. A choke that lands tightens the Lock, by ${R.lockTurn} at most in one turn: at 6 he taps. Pull free early.`)}</div><button data-x="1">Close</button></div>`;
  h.onclick = e => { if (e.target.closest('[data-x]')) h.innerHTML = ''; };
}
