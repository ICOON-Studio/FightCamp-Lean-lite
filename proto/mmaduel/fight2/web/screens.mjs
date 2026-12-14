// Before and after the fight: make your own fighter, how it plays, and how it ended.
import { TEXT, PERKS, ATTRS } from '../engine/cards_text.mjs';
import { POINTS, STATS } from '../engine/builds.mjs';
import { BUILDS, SIZE, COPIES, startOf, split, deckWhy, isAnswer } from '../engine/twohands.mjs';
import { N, LABEL, TY } from '../engine/words.mjs';
import { artOf } from './scene.mjs';
import { ARTN, esc, says } from './hud.mjs';
import { WHO } from './run.mjs';
import { RANK, MIND, BOUTS, RANKWHY } from '../engine/run.mjs';

const SN = { power: ATTRS[0], speed: ATTRS[1], tech: ATTRS[2], iq: ATTRS[3], cond: ATTRS[4] };
const load = () => { try { return JSON.parse(localStorage.getItem('f2_build2') || '{}'); } catch (e) { return {}; } };
const save = x => { try { localStorage.setItem('f2_build2', JSON.stringify(x)); } catch (e) { /* private window */ } };
const copy = b => JSON.parse(JSON.stringify(b));
// one bout: the whole deck is his to change (owner S619: "is it possible before the fight to remove /add cards from other arts ?").
// Two parts (S626): the attack cards dealt on your turn, the defence cards dealt on his (sizes: twohands.mjs SIZE). A thinner deck deals
// its best cards every turn (three cards out took a plain Boxer from 39 % to 95 %, docs/fight2/RUN_S618.md).
const deckIds = (me, b) => b.deck || (b.deck = [...startOf(me), ...b.extra]);
const mini = (id, o = {}) => {
  const t = TEXT[id];
  return `<div class="mc ${t.art} ${o.on ? 'on' : ''}" ${o.add ? `data-add="${id}"` : o.rem ? `data-rem="${id}"` : ''} data-card="${id}"><div class="pic" style="background-image:url(${artOf(id)})"></div><i>${t.cost}</i><b>${t.name}${o.n > 1 ? ' x' + o.n : ''}</b></div>`;
};

export function buildScreen(host, go, run = null) {
  const mem = load(), all = { ...copy(BUILDS), ...(mem.all || {}) };
  let me = mem.me || 'box', tab = 'own', lvl = mem.lvl ?? 1;
  const paint = () => {
    const b = all[me], spent = STATS.reduce((n, k) => n + (b.attrs[k] || 0), 0), left = POINTS - spent, count = {};
    save({ me, all, lvl });
    const pool = Object.keys(TEXT).filter(id => (tab === 'def' ? isAnswer(id) : !isAnswer(id) && (tab === 'own' ? TEXT[id].art === me : TEXT[id].art === tab))).sort((a, b) => (TEXT[b].art === me) - (TEXT[a].art === me));
    const deck = deckIds(me, b), std = [...startOf(me)], no = deckWhy(deck), fits = !no, parts = split(deck);
    for (const id of deck) count[id] = (count[id] || 0) + 1;
    const isNew = id => { const i = std.indexOf(id); if (i < 0) return true; std.splice(i, 1); return false; }, fresh = {}; for (const id of deck) if (isNew(id)) fresh[id] = true;
    const part = (k, t, L) => { const [lo, hi] = SIZE[k], bad = L.length < lo || L.length > hi; return `<h2 class="pt ${k}">${t} <small class="${bad ? 'bad' : ''}">${L.length} cards, ${lo} to ${hi}</small></h2><div class="mcs">${[...new Set(L)].map(id => mini(id, { n: count[id], rem: true, on: fresh[id] })).join('')}</div>`; };
    const who = Object.entries(WHO).map(([k, w]) => `<button data-me="${k}" class="${k === me ? 'on' : ''}"><div class="pic" style="background-image:url(${artOf(w.pic)})"></div><span><b>${w.name}</b>${w.line}</span></button>`).join('');
    const tabs = [['own', ARTN[me]], ['def', 'Defence'], ...['box', 'kick', 'wres', 'bjj', 'any'].filter(x => x !== me).map(x => [x, ARTN[x]])].map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('');
    const stats = STATS.map(k => `<div class="sr"><b>${SN[k][0]}</b><button data-dn="${k}" ${b.attrs[k] ? '' : 'disabled'}>-</button><em>${4 + (b.attrs[k] || 0)}</em><button data-up="${k}" ${left && (b.attrs[k] || 0) < 6 ? '' : 'disabled'}>+</button><span>${SN[k][2]}</span></div>`).join('');
    const perks = PERKS.filter(p => new RegExp(ARTN[me] + '|Any').test(p[1])).map(p => `<button data-perk="${esc(p[0])}" class="${b.perk === p[0] ? 'on' : ''}"><b>${p[0]}</b>${p[2]}</button>`).join('');
    host.innerHTML = `<div class="scr build"><h1>Puncher's Chance <small>the new fight, TEST 4</small></h1>
    <button class="go runb" data-run="${run ? 'on' : 'new'}">${run ? 'Go on with your run' : 'Start a run'}<small>${run ? `bout ${run.bout + 1} of ${BOUTS}, your ${WHO[run.me].name} is level ${run.level}` : `four bouts as the ${WHO[me].name}, from the starting deck: you win the rest`}</small></button><div class="who">${who}</div>
    <div class="col deck">${part('atk', 'Attack', parts[0])}${part('def', 'Defence', parts[1])}<p class="hint">${no ? `<b>${no}</b>` : 'Click a card to take it out. Gold: not in the starting deck.'}</p></div>
    <div class="col pool"><h2>Every card <small>click one to add it, three of a card at most</small></h2><div class="tabs">${tabs}</div><div class="mcs">${pool.map(id => mini(id, { add: true, on: !!count[id], n: count[id] || 0 })).join('')}</div><div id="cd"><p>Point at a card to read it.</p></div></div>
    <div class="col mine"><h2>Your numbers <small>${left ? left + ' points left' : 'all points spent'}</small></h2>${stats}<h2>One perk</h2><div class="pks">${perks}</div></div>
    <div class="ft"><button data-reset="1">Reset to Default</button><button data-rules="1">How it plays</button><span class="vs">One bout against a</span><span class="lv">${RANK.map((r, i) => `<button data-lvl="${i}" class="${i === lvl ? 'on' : ''}">${r}</button>`).join('')}</span>${Object.keys(WHO).filter(k => k !== me).map(k => `<button class="go" ${fits ? '' : 'disabled'} data-go="${k}">${WHO[k].name}</button>`).join('')}</div></div>`;
  };
  const note = t => { const d = host.querySelector('#cd'); if (d) d.innerHTML = `<p class="bad">${esc(t)}</p>`; return undefined; };
  host.onclick = ev => {
    const q = n => ev.target.closest(`[data-${n}]`), b = all[me]; let x;
    if ((x = q('me'))) { me = x.dataset.me; tab = 'own'; }
    else if ((x = q('tab'))) tab = x.dataset.tab;
    else if ((x = q('rem'))) { const d = deckIds(me, b), i = d.lastIndexOf(x.dataset.rem); if (i >= 0) d.splice(i, 1); }
    else if ((x = q('add'))) {
      const id = x.dataset.add, d = deckIds(me, b), have = d.filter(i => i === id).length;
      if (have >= COPIES) return note(`Three ${TEXT[id].name} at most.`); const k = isAnswer(id) ? 'def' : 'atk', L = split(d)[k === 'def' ? 1 : 0]; if (L.length >= SIZE[k][1]) return note(`${SIZE[k][1]} ${k === 'def' ? 'defence' : 'attack'} cards at most: take one out first.`);
      d.push(id);
    } else if ((x = q('up'))) { if (!x.disabled) b.attrs[x.dataset.up] = (b.attrs[x.dataset.up] || 0) + 1; }
    else if ((x = q('dn'))) { if (!x.disabled) b.attrs[x.dataset.dn]--; }
    else if ((x = q('perk'))) b.perk = x.dataset.perk;
    else if (q('reset')) all[me] = copy(BUILDS[me]);
    else if ((x = q('lvl'))) lvl = +x.dataset.lvl;
    else if ((x = q('run'))) { host.onclick = host.onmouseover = null; return go(x.dataset.run === 'on' ? { runOn: run } : { runNew: me }); }
    else if (q('rules')) return rulesPanel(host);
    else if ((x = q('go'))) { if (x.disabled) return undefined; host.onclick = host.onmouseover = null; return go({ me, him: x.dataset.go, build: copy(all[me]), mind: MIND[lvl] }); }
    else return undefined;
    return paint();
  };
  host.onmouseover = ev => {
    const c = ev.target.closest('[data-card]'), d = host.querySelector('#cd'), l = ev.target.closest('[data-lvl]'); if (!d) return;
    if (l) { d.innerHTML = `<h3>${RANK[+l.dataset.lvl]} <small>the same fighter at every level: only how well he plays changes</small></h3><p>${esc(RANKWHY[+l.dataset.lvl])}</p>`; return; }
    if (!c) return;
    const t = TEXT[c.dataset.card];
    d.innerHTML = `<h3>${t.name} <small>${TY(t.type)}, ${t.cost} stamina, ${ARTN[t.art]}</small></h3>${t.feet !== '-' ? `<p><b>On the feet</b>${esc(t.feet)}</p>` : ''}${[['top', 'On top'], ['under', 'Underneath']].filter(([k]) => says(t, k) !== '-').map(([k, n]) => `<p><b>${n}</b>${N(c.dataset.card, k) !== t.name ? N(c.dataset.card, k) + '. ' : ''}${esc(says(t, k))}</p>`).join('')}<p><b>${TY(t.type)}</b>${esc(LABEL[t.type])}</p><p><b>Goes with</b>${esc(t.goes)}</p>`;
  };
  paint();
}

export function rulesPanel(host) {
  let h = document.querySelector('#screen2');
  if (!h) { h = document.createElement('div'); h.id = 'screen2'; host.parentElement.appendChild(h); }
  h.innerHTML = `<div class="scr rules"><h1>How it plays</h1><div class="rg">
  <div><h3>Breath is everything</h3><p>A fight is 3 rounds of 3 turns each. Cards cost stamina. You get 5 back at the start of your turn, 3 when you are underneath, and hold up to 10. What you leave is what you defend with.</p></div>
  <div><h3>One card at a time</h3><p>Your turn deals you 5 attack cards that work where you are. Play one, see what it does, play the next. Out of range? The card steps you in or out first, for 1 more stamina. What you do not play you keep: you draw 3 more next turn, and hold 7.</p></div>
  <div><h3>Load a card</h3><p>Once a turn you can LOAD an attack you hold. Next turn it costs 1 less and hits 2 harder. He sees what kind it is. One hit of 4 or more knocks it out of your hand. He loads too: you see it all through your turn.</p></div>
  <div><h3>Bad cards</h3><p>Damage goes into the hand. Dead Leg, Winded and Rocked are cards: they take a place in your hand and hurt you while you hold them. Play one to be rid of it. The corner takes one of each away between rounds.</p></div>
  <div><h3>He defends</h3><p>He holds up to 3 defence cards of his own. He can also counter one big swing a turn (a strike that normally costs 3 stamina or more: 45%, and your turn ends), or cover up for 1 breath: the hit is 1 softer, but your card still does what it does. A defence card stops it, and a clean stop ends your turn.</p></div>
  <div><h3>His turn</h3><p>You see where it is going and what he paid for it. You hold up to 3 defence cards and see them during your own turn. Use one, cover up, or take it. A big swing (a strike that normally costs 3 or more) you can also counter: 2 stamina, and if you are late it lands in full.</p></div>
  <div><h3>The ground</h3><p>Guard, side, mount: every step up makes ground hits 1 harder. Getting up costs 4 stamina, 5 from a worse place than guard, and he can try to hold you down. Underneath, 6 to the head in one turn makes you shell up: the rest of his turn does half. There your cards change: short elbows make room and bring that price down.</p></div>
  <div><h3>Winning</h3><p>Empty his health, make him tap, or win the rounds. Hold cards tighten the Lock: at 6 he taps out. He can pull free of a hold for stamina; the Lock slips 1 a turn and is gone when the men stand up or the bell rings. A round goes to the man who did more damage and spent more time on top; level after three, more health left wins. Standing, 9 to the head in one turn drops a man.</p></div></div><button data-x="1">Close</button></div>`;
  h.onclick = e => { if (e.target.closest('[data-x]')) h.innerHTML = ''; };
}
