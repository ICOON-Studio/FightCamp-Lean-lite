// Before and after the fight: make your own fighter, how it plays, and how it ended.
import { TEXT, PERKS, ATTRS } from '../engine/cards_text.mjs';
import { deckOf } from '../engine/decks.mjs';
import { BUILDS, POINTS, EXTRAS, STATS } from '../engine/builds.mjs';
import { N, LABEL } from '../engine/words.mjs';
import { artOf } from './scene.mjs';
import { ARTN, esc, says } from './hud.mjs';
import { WHO } from './run.mjs';
import { RANK, MIND, BOUTS, RANKWHY } from '../engine/run.mjs';

const SN = { power: ATTRS[0], speed: ATTRS[1], tech: ATTRS[2], iq: ATTRS[3], cond: ATTRS[4] };
const load = () => { try { return JSON.parse(localStorage.getItem('f2_build') || '{}'); } catch (e) { return {}; } };
const save = x => { try { localStorage.setItem('f2_build', JSON.stringify(x)); } catch (e) { /* private window */ } };
const copy = b => JSON.parse(JSON.stringify(b));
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
    const pool = Object.keys(TEXT).filter(id => (tab === 'own' ? TEXT[id].art === me : TEXT[id].art === tab));
    for (const id of deckOf(me)) count[id] = (count[id] || 0) + 1;
    const who = Object.entries(WHO).map(([k, w]) => `<button data-me="${k}" class="${k === me ? 'on' : ''}"><div class="pic" style="background-image:url(${artOf(w.pic)})"></div><span><b>${w.name}</b>${w.line}</span></button>`).join('');
    const tabs = [['own', ARTN[me]], ...['box', 'kick', 'wres', 'bjj', 'any'].filter(x => x !== me).map(x => [x, ARTN[x]])].map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('');
    const stats = STATS.map(k => `<div class="sr"><b>${SN[k][0]}</b><button data-dn="${k}" ${b.attrs[k] ? '' : 'disabled'}>-</button><em>${4 + (b.attrs[k] || 0)}</em><button data-up="${k}" ${left && (b.attrs[k] || 0) < 6 ? '' : 'disabled'}>+</button><span>${SN[k][2]}</span></div>`).join('');
    const perks = PERKS.filter(p => new RegExp(ARTN[me] + '|Any').test(p[1])).map(p => `<button data-perk="${esc(p[0])}" class="${b.perk === p[0] ? 'on' : ''}"><b>${p[0]}</b>${p[2]}</button>`).join('');
    host.innerHTML = `<div class="scr build"><h1>Puncher's Chance <small>the new fight, TEST 3.2</small></h1>
    <button class="go runb" data-run="${run ? 'on' : 'new'}">${run ? 'Go on with your run' : 'Start a run'}<small>${run ? `bout ${run.bout + 1} of ${BOUTS}, your ${WHO[run.me].name} is level ${run.level}` : `four bouts as the ${WHO[me].name}, from the starting deck: you win the rest`}</small></button><div class="who">${who}</div>
    <div class="col deck"><h2>Your deck <small>${deckOf(me).length + b.extra.length} cards</small></h2><div class="mcs">${Object.entries(count).map(([id, n]) => mini(id, { n })).join('')}</div>
      <h3>Three cards you won <small>click one to take it out</small></h3><div class="mcs won">${b.extra.map(id => mini(id, { rem: true, on: true })).join('')}${'<div class="mc empty"><b>pick a card</b></div>'.repeat(EXTRAS - b.extra.length)}</div></div>
    <div class="col pool"><h2>Cards you can win <small>from any style</small></h2><div class="tabs">${tabs}</div><div class="mcs">${pool.map(id => mini(id, { add: true, on: b.extra.includes(id) })).join('')}</div><div id="cd"><p>Point at a card to read it.</p></div></div>
    <div class="col mine"><h2>Your numbers <small>${left ? left + ' points left' : 'all points spent'}</small></h2>${stats}<h2>One perk</h2><div class="pks">${perks}</div></div>
    <div class="ft"><button data-reset="1">Back to the standard fighter</button><button data-rules="1">How it plays</button><span class="vs">One bout against a</span><span class="lv">${RANK.map((r, i) => `<button data-lvl="${i}" class="${i === lvl ? 'on' : ''}">${r}</button>`).join('')}</span>${Object.keys(WHO).filter(k => k !== me).map(k => `<button class="go" ${b.extra.length === EXTRAS ? '' : 'disabled'} data-go="${k}">${WHO[k].name}</button>`).join('')}</div></div>`;
  };
  host.onclick = ev => {
    const q = n => ev.target.closest(`[data-${n}]`), b = all[me]; let x;
    if ((x = q('me'))) { me = x.dataset.me; tab = 'own'; }
    else if ((x = q('tab'))) tab = x.dataset.tab;
    else if ((x = q('rem'))) b.extra = b.extra.filter(i => i !== x.dataset.rem);
    else if ((x = q('add'))) {
      const id = x.dataset.add;
      if (b.extra.includes(id)) b.extra = b.extra.filter(i => i !== id); else if (b.extra.length < EXTRAS) b.extra.push(id); else b.extra = [...b.extra.slice(1), id];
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
    d.innerHTML = `<h3>${t.name} <small>${t.type}, ${t.cost} breath, ${ARTN[t.art]}</small></h3>${t.feet !== '-' ? `<p><b>On the feet</b>${esc(t.feet)}</p>` : ''}${[['top', 'On top'], ['under', 'Underneath']].filter(([k]) => says(t, k) !== '-').map(([k, n]) => `<p><b>${n}</b>${N(c.dataset.card, k) !== t.name ? N(c.dataset.card, k) + '. ' : ''}${esc(says(t, k))}</p>`).join('')}<p><b>${t.type}</b>${esc(LABEL[t.type])}</p><p><b>Goes with</b>${esc(t.goes)}</p>`;
  };
  paint();
}

export function rulesPanel(host) {
  let h = document.querySelector('#screen2');
  if (!h) { h = document.createElement('div'); h.id = 'screen2'; host.parentElement.appendChild(h); }
  h.innerHTML = `<div class="scr rules"><h1>How it plays</h1><div class="rg">
  <div><h3>Breath is everything</h3><p>Cards cost breath. You get 5 back at the start of your turn, 3 when you are underneath, and hold up to 10. What you leave is what you defend with.</p></div>
  <div><h3>One card at a time</h3><p>Play a card, see what it does, play the next. Point at a card: the cards it would make better light up and say how. Every turn you get a fresh hand; unused answer cards stay.</p></div>
  <div><h3>He answers</h3><p>He can cover up for 1 breath: the hit is 1 softer, but your card still does what it does. An answer card stops it, and a clean stop ends your turn.</p></div>
  <div><h3>His turn</h3><p>You see where it is going and what he paid for it. Use an answer card, cover up, or take it and keep your breath.</p></div>
  <div><h3>The ground</h3><p>Guard, side, mount: every step up makes ground hits 1 harder. Getting up costs 4 breath, 5 from a worse place than guard, and he can try to hold you down. Underneath, your cards change: short elbows make room and bring that price down.</p></div>
  <div><h3>Winning</h3><p>Empty his health, or win the rounds. A round goes to the man who did more damage and spent more time on top. 9 or more to the head in one turn drops a man.</p></div></div><button data-x="1">Close</button></div>`;
  h.onclick = e => { if (e.target.closest('[data-x]')) h.innerHTML = ''; };
}

// the best turn of a man: most damage, and with how many cards
function tally(s, x) {
  const T = []; let c = 0, d = 0, dmg = 0;
  for (const e of s.log) {
    if (e.t === 'turn' && e.w === x) { c = 0; d = 0; }
    if (e.t === 'play' && e.w === x) c++;
    const n = e.t === 'hit' && e.w === x ? e.dmg : e.t === 'hurt' && (e.why === 'slam' || e.why === 'counter') && e.w !== x ? e.n : 0; d += n; dmg += n;
    if ((e.t === 'end' && e.w === x) || e.t === 'over') T.push([c, d]);
  }
  return { dmg, best: T.reduce((a, b) => (b[1] > a[1] ? b : a), [0, 0]) };
}
// btns: [[words, what it does, is it the main one]]
export function endScreen(host, s, btns) {
  const w = s.over.w, pts = s.over.how === 'points' || s.over.how === 'draw', a = tally(s, 'A'), b = tally(s, 'B');
  const how = { ko: 'Knockout', body: 'Stopped by a body shot', legs: 'Stopped on leg kicks', tap: 'Submission', points: 'On points', draw: 'On points' }[s.over.how];
  host.onclick = host.onmouseover = null;
  host.innerHTML = `<div class="scr end ${w === 'A' ? 'win' : 'loss'}"><h1>${w === 'A' ? 'You win' : w ? 'You lose' : 'A draw'}</h1><h2>${how}${pts ? ' ' + s.over.total.join(' to ') : `, round ${s.over.round}`}</h2>
  <table><tr><th></th><th>You</th><th>${esc(s.f.B.name)}</th></tr>${s.score.map((r, i) => `<tr><td>Round ${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}
  <tr><td>Damage done</td><td>${a.dmg}</td><td>${b.dmg}</td></tr><tr><td>Best turn</td><td>${a.best[0]} cards, ${a.best[1]} damage</td><td>${b.best[0]} cards, ${b.best[1]} damage</td></tr></table>
  <div>${btns.map((b, i) => `<button ${b[2] ? 'class="go"' : ''} data-b="${i}">${b[0]}</button>`).join('')}</div></div>`;
  host.onclick = e => { const x = e.target.closest('[data-b]'); if (x) btns[+x.dataset.b][1](); };
}
