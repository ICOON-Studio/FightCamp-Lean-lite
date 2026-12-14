// The run's two screens: the road (four men, your fighter, the next bout) and the reward after a win (one move on your deck,
// 2 points, a perk at level 3). The rules are engine/run.mjs; nothing here decides anything.
import { TEXT, PERKS, ATTRS } from '../engine/cards_text.mjs';
import { STATS } from '../engine/builds.mjs';
import { LABEL, TY } from '../engine/words.mjs';
import { isAnswer } from '../engine/twohands.mjs';
import { BOUTS, PTS, MAXPT, RANK, foe, take, takeDef, spend, cutWhy, perk as setPerk, next } from '../engine/run.mjs';
import { artOf } from './scene.mjs';
import { ARTN, esc } from './hud.mjs';

export const WHO = {
  box: { pic: 'cross', name: 'Boxer', line: 'Every punch that lands makes the next one better. Cheap punches feed the big ones.' },
  kick: { pic: 'low-kick', name: 'Kickboxer', line: 'Kicks leave marks that last the round. Dead legs and a winded man make the big kicks cheap.' },
  wres: { pic: 'double-leg', name: 'Wrestler', line: 'Take him down, climb, get stamina back while he loses it. A stopped shot feeds the next.' },
  bjj: { pic: 'armbar', name: 'BJJ', line: 'The Lock. Every hold tightens it, at 6 he taps. Being underneath is fine.' } };
const SN = { power: ATTRS[0], speed: ATTRS[1], tech: ATTRS[2], iq: ATTRS[3], cond: ATTRS[4] };
export const loadRun = () => { try { return JSON.parse(localStorage.getItem('f2_run2') || 'null'); } catch (e) { return null; } };
export const saveRun = r => { try { if (r) localStorage.setItem('f2_run2', JSON.stringify(r)); else localStorage.removeItem('f2_run2'); } catch (e) { /* private window */ } };

const mini = (c, i, o = {}) => { const t = TEXT[c.id];
  return `<div class="mc ${t.art} ${o.on ? 'on' : ''} ${o.pick ? 'pk' : ''}" ${o.pick ? `data-i="${i}"` : ''} data-card="${c.id}" data-plus="${c.up ? 1 : 0}"><div class="pic" style="background-image:url(${artOf(c.id)})"></div><i>${t.cost}</i>${o.fresh ? '<u>NEW</u>' : ''}<b>${t.name}${c.up ? '+' : ''}</b></div>`; };
const big = (id, on, k = 'take') => { const t = TEXT[id];
  return `<div class="card rc ${t.art} ${on ? 'on' : ''}" data-${k}="${id}" data-card="${id}"><div class="pic" style="background-image:url(${artOf(id)})"></div><div class="co">${t.cost}</div><div class="cn">${t.name}</div><div class="ty">${TY(t.type)}, ${ARTN[t.art]}</div><div class="tx">${esc(t.feet !== '-' ? t.feet : t.ground)}</div></div>`; };
// the card he points at, in words (the same panel on both screens)
function read(host, ev) {
  const c = ev.target.closest('[data-card]'), d = host.querySelector('#cd'); if (!d || !c) return;
  const t = TEXT[c.dataset.card], up = c.dataset.plus === '1';
  d.innerHTML = `<h3>${t.name}${up ? '+' : ''} <small>${TY(t.type)}, ${t.cost} stamina, ${ARTN[t.art]}</small></h3>${t.feet !== '-' ? `<p><b>On the feet</b>${esc(t.feet)}</p>` : ''}${t.ground !== '-' ? `<p><b>On the ground</b>${esc(t.ground)}</p>` : ''}
  <p class="${up ? 'has' : ''}"><b>${up ? 'Stronger' : 'Made stronger'}</b>${esc(t.up)}</p><p><b>${TY(t.type)}</b>${esc(LABEL[t.type])}</p><p><b>Goes with</b>${esc(t.goes)}</p>`;
}
const built = b => [b.extra.length ? `${b.extra.length} won card${b.extra.length > 1 ? 's' : ''}` : 'starting deck', ...(Object.keys(b.attrs).length ? [`${Object.values(b.attrs).reduce((a, n) => a + n, 0)} points`] : []), ...(b.perk ? [b.perk] : [])].join(', ');
const road = run => run.foes.map((f, i) => { const x = foe(run, i), st = i < run.bout ? 'won' : i === run.bout && !run.done ? 'now' : 'later';
  return `<div class="rf ${st}"><div class="pic" style="background-image:url(${artOf(WHO[x.art].pic)})"></div><em>BOUT ${i + 1}${st === 'won' ? ' · WON' : ''}</em><b>${esc(x.name)}</b><span>${x.rank} ${WHO[x.art].name}</span><p>${x.says}</p><p class="bd">${built(x.build)}</p></div>`; }).join('');
// his numbers; what the last reward changed is shown as was -> now, with NEW on it (owner S544: a click shows what changed)
const mine = (run, n = run.fresh || {}) => `<div class="nums">${STATS.map(k => { const v = 4 + (run.attrs[k] || 0), d = (n.pts || {})[k] || 0; return `<span class="${d ? 'new' : ''}"><b>${d ? `${v - d} → ${v}` : v}</b>${SN[k][0]}</span>`; }).join('')}${run.perks.map(p => `<span class="pk ${n.perk ? 'new' : ''}"><b>${esc(p)}</b>${n.perk ? 'new perk' : 'perk'}</span>`).join('')}</div>`;

// the road: where you are, who is next, what your man is now
export function roadScreen(host, run, fight, quit) {
  const x = run.done ? null : foe(run);
  host.onmouseover = ev => read(host, ev);
  host.innerHTML = `<div class="scr run"><h1>${run.done ? 'You won the run' : 'The run'} <small>${run.done ? `four wins${run.lost ? `, ${run.lost} bout${run.lost > 1 ? 's' : ''} fought twice` : ', not one lost'}` : `four bouts, each man better than the last. Win and your fighter grows.`}</small></h1>
  <div class="road">${road(run)}</div>
  <div class="you"><h2>Your ${WHO[run.me].name} <small>level ${run.level}, ${run.deck.filter(c => !isAnswer(c.id)).length} attack and ${run.deck.filter(c => isAnswer(c.id)).length} defence cards${run.fresh && run.fresh.cut ? `, ${esc(run.fresh.cut)} thrown out` : ''}</small></h2>${mine(run)}<div class="mcs">${run.deck.map((c, i) => mini(c, i, { fresh: run.fresh && (run.fresh.i === i || run.fresh.d === i) })).join('')}</div></div>
  <div id="cd"><p>Point at a card to read it.</p></div>
  <div class="ft"><button data-quit="1">${run.done ? 'Back to the fighters' : 'Give up the run'}</button>${run.done ? '<button class="go" data-new="1">A new run</button>' : `<button class="go" data-fight="1">Fight ${esc(x.name)}<small>bout ${run.bout + 1} of ${BOUTS}: the ${x.rank} ${WHO[x.art].name}</small></button>`}</div></div>`;
  host.onclick = ev => { const q = n => ev.target.closest(`[data-${n}]`); if (q('fight')) fight(run); else if (q('new')) quit(run.me); else if (q('quit')) quit(); };
}

// after a win: ONE move on the deck (held until he goes on, so a wrong click costs nothing), his points, and at level 3 a perk
export function rewardScreen(host, run, done) {
  const o = run.owe, base = { ...run.attrs }; let mode = 'card', sel = null, pk = null, df = null;
  const paint = () => {
    const x = foe(run), noCut = cutWhy(run), okCut = !noCut, perks = PERKS.filter(p => new RegExp(ARTN[run.me] + '|Any').test(p[1]));
    const stats = STATS.map(k => `<div class="sr"><b>${SN[k][0]}</b><button data-dn="${k}" ${(run.attrs[k] || 0) > (base[k] || 0) ? '' : 'disabled'}>-</button><em>${4 + (run.attrs[k] || 0)}</em><button data-up="${k}" ${run.points && (run.attrs[k] || 0) < MAXPT ? '' : 'disabled'}>+</button><span>${SN[k][2]}</span></div>`).join('');
    const pick = mode === 'card' ? `<div class="offer">${o.offer.map(id => big(id, sel && sel.k === 'card' && sel.id === id)).join('')}</div>`
      : `<p class="hint">${mode === 'up' ? 'Click the card to make stronger. Point at it to read what it gains.' : okCut ? 'Click the card to throw out: one card in a run. A thinner deck brings your best cards round sooner.' : esc(noCut)}</p>
        <div class="mcs">${run.deck.map((c, i) => mini(c, i, { pick: mode === 'up' ? !c.up : okCut && !cutWhy(run, i), on: sel && sel.k === mode && sel.i === i })).join('')}</div>`;
    const need = !sel ? 'Pick your move on the deck first.' : o.def && !df ? 'Pick your defence card first.' : o.perk && !pk ? 'Pick your perk first.' : '';
    host.innerHTML = `<div class="scr run rew"><h1>You win <small>level ${run.level}: one move on your deck, ${PTS} points${o.perk ? ', a perk' : ''}</small></h1>
    <div class="col left"><h2>One move on your deck</h2>
      <div class="tabs">${[['card', 'Take a card'], ['up', 'Make a card stronger'], ['cut', 'Throw a card out'], ['skip', 'Take nothing']].map(([k, n]) => `<button data-mode="${k}" class="${(k === 'skip' ? sel && sel.k === 'skip' : mode === k) ? 'on' : ''}">${n}</button>`).join('')}</div>
      ${pick}${o.def ? `<h2 class="pt def">And a defence card</h2><div class="offer defs">${o.defs.map(id => big(id, df === id, 'defc')).join('')}</div>` : ''}<div id="cd"><p>Point at a card to read it.</p></div></div>
    <div class="col mine"><h2>Your numbers <small>${run.points ? run.points + (run.points > 1 ? ' points' : ' point') + ' to spend' : 'all points spent'}</small></h2>${stats}
      ${o.perk ? `<h2>Your perk</h2><div class="pks">${perks.map(p => `<button data-perk="${esc(p[0])}" class="${pk === p[0] ? 'on' : ''}"><b>${p[0]}</b>${p[2]}</button>`).join('')}</div>` : run.perks.length ? `<h2>Your perk</h2><div class="pks"><button class="on" disabled><b>${esc(run.perks[0])}</b>${(PERKS.find(p => p[0] === run.perks[0]) || [])[2] || ''}</button></div>` : `<p class="hint">A perk comes at level 3.</p>`}</div>
    <div class="ft"><span class="vs">${need || (run.points ? 'Points you keep can be spent after the next win.' : '')}</span><button class="go" data-go="1" ${need ? 'disabled' : ''}>On to bout ${run.bout + 1}<small>${esc(x.name)}, the ${x.rank} ${WHO[x.art].name}</small></button></div></div>`;
  };
  host.onmouseover = ev => read(host, ev);
  host.onclick = ev => {
    const q = n => ev.target.closest(`[data-${n}]`); let x;
    if ((x = q('mode'))) { if (x.dataset.mode === 'skip') sel = { k: 'skip' }; else { mode = x.dataset.mode; if (sel && sel.k !== mode) sel = null; } }
    else if ((x = q('take'))) sel = { k: 'card', id: x.dataset.take };
    else if ((x = q('defc'))) df = x.dataset.defc;
    else if ((x = q('i'))) sel = { k: mode, i: +x.dataset.i };
    else if ((x = q('up'))) { if (!x.disabled) spend(run, x.dataset.up, 1); }
    else if ((x = q('dn'))) { if (!x.disabled) spend(run, x.dataset.dn, -1); }
    else if ((x = q('perk'))) pk = x.dataset.perk;
    else if ((x = q('go'))) {
      if (x.disabled) return undefined;
      const pts = {}; for (const k of STATS) if ((run.attrs[k] || 0) > (base[k] || 0)) pts[k] = run.attrs[k] - (base[k] || 0);
      // what this reward changed, for the road screen: the card that is new or stronger (its place in the deck), the one thrown out, the points, the perk
      run.fresh = { pts, perk: o.perk, cut: sel.k === 'cut' ? TEXT[run.deck[sel.i].id].name : null, i: sel.k === 'card' ? run.deck.length : sel.k === 'up' ? sel.i : -1 };
      take(run, sel); if (o.def) { run.fresh.d = run.deck.length; takeDef(run, df); } if (o.perk) setPerk(run, pk); next(run); host.onclick = host.onmouseover = null; return done(run); }
    else return undefined;
    return paint();
  };
  paint();
}
export { RANK };
