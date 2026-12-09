// DECKPICK1: the GAUNTLET mode of the fight page - one fighter, 8 bouts against the ladder, a reward scene after each bout
// (pick 1 of 3 cards as real card faces, or skip for money; pay to cut a card), the deck view that shows what changed, the
// run's end. Every rule is engine/run/run.mjs + run_rules.json (the page adds none); each bout is the page's own Duel loop with
// the run deck and the ladder's boosters on him. S544: a decision is a scene with cards; S545: the page you land on says what
// changed (NEW is a plain tag, no pop-up); S597: no glow; our own hover panel; one 1920x1080 screen.
import { Duel, Need, FIGHTERS, snap } from './duel.mjs';
import { cardFace } from './board.mjs';
import { STYLE, FAM, ZONE, does } from './words.mjs';
import { createMatch, pmod } from '../engine/v12/state.mjs';
import { playActivation, advance } from '../engine/v12/turn.mjs';
import * as R from '../engine/run/run.mjs';
import { RULESETS, RULES_DEFAULT, rulesName } from './loader.mjs';   // REVIEWFIX2 8: the run's own rules
import { runRules } from './reviewfix2.mjs';
import { whyOf } from './fivefix.mjs';   // FIVEFIX1 item 2: the loss card's why line, the pick leans to its answer

let A = null, RR = null, box = null;
export const G = { fid: FIGHTERS[0], seed: 0, run: null, offer: null, scene: 'pick', changed: null, removing: false, last: null, rules: null };
// REVIEWFIX2 8 (REVIEW609: "the Gauntlet took the rules I last tried", its tape said TEST 2.0): a run plays LIVE unless the
// player picks another set for the run on its pick screen; a ?gauntlet= link keeps the rules in its address.
const runSets = () => RULESETS.filter((r) => r.name !== 'OLD');

// The page's Duel with the run deck in the content and the ladder's boosters put on him before the first turn (Duel.run's
// loop otherwise unchanged).
class GDuel extends Duel {
  constructor(C, o, boosters) { super(C, o); this.boosters = boosters; }
  run() {
    const cur = [0, 0], st = createMatch(this.C, this.fa, this.fb, this.seed, {});
    R.applyBoosters(st, 1, this.boosters);
    const snaps = [], log = [];
    const me = this.human;   // RULEFIX1 A
    log.push = function (e) { Array.prototype.push.call(this, e); snaps.push(snap(st, me)); return this.length; };
    st.log = log;
    const ctl = [0, 1].map((s) => this.seat(s, cur));
    this.q = null;
    try { while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); } } catch (e) { if (!(e instanceof Need)) throw e; this.q = e.q; }
    this.st = st; this.snaps = snaps; this.runs++;
    return this.q;
  }
}

export async function initGauntlet(api) {
  A = api;
  RR = await fetch('../engine/run/run_rules.json', { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error('run_rules.json ' + r.status); return r.json(); });
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'gauntlet.css'; document.head.appendChild(css);
  box = document.createElement('div'); box.id = 'gaunt'; box.className = 'overlay hidden';
  document.querySelector('#frame').appendChild(box);
  box.addEventListener('click', onClick);
  const q = new URLSearchParams(location.search);
  if (q.has('gauntlet') && runSets().some((r) => r.v === q.get('rules'))) G.rules = q.get('rules');
}
const C = () => A.U.C;
const short = (fid) => STYLE[fid].short;
const money = (n) => '$' + n;
const show = (html) => { box.innerHTML = html; box.classList.remove('hidden'); };
export const gauntletActive = () => !!A && !!A.U.gauntlet;

export function gauntletOpen(fid, seed) {
  G.fid = fid || G.fid; G.seed = seed != null ? seed >>> 0 : (Math.random() * 4e9) >>> 0; G.scene = 'pick'; G.run = null;
  if (!new URLSearchParams(location.search).has('gauntlet')) G.rules = null;   // REVIEWFIX2 8: LIVE unless picked for this run
  document.querySelector('#pick').classList.add('hidden'); document.querySelector('#end').classList.add('hidden');
  draw();
}
export async function startRun(fid = G.fid, seed = G.seed) {
  const want = runRules(G.rules, RULES_DEFAULT);
  if (C().rulesKey !== want) await A.setRules(want, false);   // REVIEWFIX2 8
  G.fid = fid; G.seed = seed >>> 0; G.run = R.newRun(C(), RR, fid, G.seed); G.offer = null; G.changed = null; G.removing = false;
  history.replaceState(null, '', '?gauntlet=' + fid.replace('fighter_', '') + '&seed=' + G.seed + (want !== RULES_DEFAULT ? '&rules=' + want : '') + (A.U.freeze ? '&freeze=1' : ''));
  return nextBout();
}
function nextBout() {
  const run = G.run, opp = R.opponent(run, RR), seed = R.boutSeed(run);
  G.scene = 'bout'; G.offer = null; G.changed = null; G.removing = false;
  box.classList.add('hidden');
  const duel = new GDuel(R.boutContent(C(), run), { fa: run.fid, fb: opp.fid, seed, human: 0 }, opp.boosters);
  return A.start(run.fid, opp.fid, String(seed), { duel, gauntlet: G, names: [C().fighters[run.fid].name, opp.name], bio: opp });
}
// the bout is over (play.mjs showEnd): purse, then the reward scene - or the run's end
export function gauntletOver(st) {
  const run = G.run, opp = R.opponent(run, RR), won = st.over.winner === 0, why = whyOf(st, 0), beat = won ? null : (why && why.fam) || R.beatBy(st, 0);
  R.recordBout(run, RR, won, { name: opp.name, fid: opp.fid, method: st.over.method, round: st.over.round });
  G.last = { won, draw: st.over.winner < 0, opp, method: st.over.method, round: st.over.round, why: why && why.text };
  if (run.bout >= RR.rules.bouts) { G.scene = 'end'; return draw(); }
  G.offer = R.makeOffer(C(), RR, run, { lost: !won, beatBy: beat });
  G.scene = 'reward'; G.changed = null;
  draw();
}
function take(id) {
  const run = G.run, before = { n: run.deck.length, cash: run.cash }, err = R.takeOffer(C(), RR, run, G.offer, id);
  if (err) { G.msg = err; return draw(); }
  G.changed = { kind: id ? 'add' : 'skip', id, before, after: { n: run.deck.length, cash: run.cash } };
  G.scene = 'deck'; G.removing = false; G.msg = null; draw();
}
function cut(id) {
  const run = G.run, before = { n: run.deck.length, cash: run.cash }, price = R.removePrice(RR, run), err = R.removeCard(RR, run, id, G.offer);
  if (err) { G.msg = err; return draw(); }
  G.changed = { kind: 'cut', id, price, before, after: { n: run.deck.length, cash: run.cash }, prev: G.changed };
  G.removing = false; G.msg = null; G.scene = 'deck'; draw();
}
function onClick(e) {
  const a = e.target.closest('[data-g]');
  if (!a) return;
  e.stopPropagation();
  const [k, v] = a.dataset.g.split(':');
  if (k === 'fighter') { G.fid = v; return draw(); }
  if (k === 'grules') { G.rules = v === RULES_DEFAULT ? null : v; return draw(); }   // REVIEWFIX2 8
  if (k === 'start') return startRun();
  if (k === 'single') { box.classList.add('hidden'); A.U.gauntlet = null; return A.showPick(); }
  if (k === 'take') return take(v);
  if (k === 'skip') return take(null);
  if (k === 'deck') { G.scene = 'deck'; G.removing = false; return draw(); }
  if (k === 'back') { G.scene = 'reward'; G.removing = false; return draw(); }
  if (k === 'cutmode') { G.scene = 'deck'; G.removing = !G.removing; return draw(); }
  if (k === 'cut' && G.removing) return cut(v);
  if (k === 'fight') return nextBout();
  if (k === 'again') return gauntletOpen(G.fid);
}

// ---- words and pieces
function boosterChips(b) {
  const out = [];
  if (b.health) out.push('<i class="bh">+' + b.health + ' HEALTH</i>');
  if (b.breath) out.push('<i class="bb">+' + b.breath + ' BREATH</i>');
  if (b.reads) out.push('<i class="br">+' + b.reads + ' READ</i>');
  return out.length ? out.join('') : '<i class="none">NO EXTRAS</i>';
}
function oppChip(o, extra = '') {
  return '<div class="gopp ' + extra + '" data-tip="gb:' + o.boosters.health + ':' + o.boosters.breath + ':' + o.boosters.reads + '"><b>' + (o.index + 1) + '</b><span class="gn">' + o.name.toUpperCase()
    + '</span><span class="gs">' + short(o.fid) + '</span><span class="bchips">' + boosterChips(o.boosters) + '</span></div>';
}
// the real damage for your fighter: the card's number + his power bonus (as the fight page shows it)
const realDmg = (c) => Math.max(0, c.dmg + pmod(C().fighters[G.run ? G.run.fid : G.fid].stats.power));
function cardLine(c) {
  if (c.kind === 'STRIKE') return '<b class="dm">' + realDmg(c) + '</b> dmg · ' + c.zones.map((z) => ZONE[z]).join(' / ') + (c.hit_bonus ? ' · <b>' + (c.hit_bonus > 0 ? '+' : '') + c.hit_bonus + '</b> hit' : '');   // TOURNEY1: was "+-1 hit"
  if (c.kind === 'REACTION') return 'stops ' + [...new Set((c.response_tags || []).map((t) => FAM[t] || t))].slice(0, 3).join(', ');
  return '';
}
function bigCard(id, tags) {
  const c = C().cards[id];
  return '<div class="gpick" data-tip="gc:' + id + '"><div class="gtags">' + tags.join('') + '</div><div class="slot card gbig">' + cardFace(c, { line: cardLine(c) }) + '</div>'
    + '<div class="gdoes">' + does(c) + '</div><span class="btn go gtake" data-g="take:' + id + '">TAKE</span></div>';
}
function cutButton() {
  const run = G.run, why = R.canRemove(RR, run, G.offer);
  return why ? '<span class="btn off" data-tip="gw:' + encodeURIComponent(why) + '">CUT A CARD ' + money(R.removePrice(RR, run)) + '</span>'
    : '<span class="btn' + (G.removing ? ' on' : '') + '" data-g="cutmode">' + (G.removing ? 'CANCEL THE CUT' : 'CUT A CARD ' + money(R.removePrice(RR, run))) + '</span>';
}
const nextOpp = () => R.opponent(G.run, RR);
function bottom(left) {
  return '<div class="gbot"><div class="gbl">' + left + '</div><div class="gnext"><span>NEXT</span>' + oppChip(nextOpp(), 'big') + '</div></div>';
}
function head() {
  const run = G.run, L = G.last, res = L.draw ? 'DRAW' : L.won ? 'YOU WON' : 'HE WON', cls = L.won ? 'you' : 'him';
  return '<div class="ghead"><div class="gres ' + cls + '">' + res + '</div><div class="gsub">BOUT ' + run.bout + ' OF ' + RR.rules.bouts + ' · ' + L.opp.name.toUpperCase() + ' (' + short(L.opp.fid) + ') · ' + L.method.replace('_', ' ')
    + '</div><div class="gcash"><span>PURSE +' + money(L.won ? RR.rules.purseWin : RR.rules.purseLoss) + '</span><b>' + money(run.cash) + '</b></div>'
    + '<div class="gtally">' + run.results.map((r) => '<i class="' + (r.won ? 'w' : 'l') + '">' + (r.won ? 'W' : 'L') + '</i>').join('') + '</div></div>'
    + (L.why ? '<div class="gwhy ' + (L.won ? 'won' : 'lost') + '" data-why="1">' + L.why + '</div>' : '');   // FIVEFIX1 item 2
}

// ---- scenes
function rulesRow() {   // REVIEWFIX2 8: which rules this run plays, said and pickable on its pick screen
  const cur = runRules(G.rules, RULES_DEFAULT);
  return '<div class="grules" data-grules="' + cur + '"><span class="plab2">RULES FOR THIS RUN</span>' + runSets().map((r) => '<span class="btn ghost small rv' + (r.v === cur ? ' on' : '') + '" data-g="grules:' + r.v + '" data-tip="rv:' + r.v + '">' + rulesName(r) + '</span>').join('')
    + '<span class="rvline">' + (cur === RULES_DEFAULT ? 'The Gauntlet plays the LIVE rules unless you pick another set here.' : 'This run plays ' + rulesName(RULESETS.find((r) => r.v === cur)) + ': ' + (RULESETS.find((r) => r.v === cur) || {}).line) + '</span></div>';
}
function scenePick() {
  const run = R.newRun(C(), RR, G.fid, G.seed), ladder = RR.ladder.map((_, i) => R.opponent(run, RR, i));
  const fc = (fid) => { const F = C().fighters[fid], st = STYLE[fid];
    return '<div class="gfp' + (fid === G.fid ? ' sel' : '') + '" data-g="fighter:' + fid + '"><div class="fpaint" style="background-image:url(img/' + st.paint + '.webp)"></div><div class="fname">' + F.name.toUpperCase() + '</div><div class="fline">' + st.line + '</div><div class="gdeck">' + (RR.starter[fid] || []).length + ' CARDS TO START</div></div>'; };
  return '<div class="gtitle">THE GAUNTLET</div><div class="gline">Eight bouts in a row. After each bout pick a card for your deck - or skip it for money. Pay to cut a card you do not want.</div>'
    + '<div class="gfrow">' + FIGHTERS.map(fc).join('') + '</div>' + rulesRow()
    + '<div class="glad"><div class="glt">THE LADDER - ' + short(G.fid) + '</div>' + ladder.map((o) => oppChip(o)).join('') + '</div>'
    + '<div class="ggo"><span class="btn ghost" data-g="single">SINGLE BOUT</span><span class="btn go" data-g="start">START THE GAUNTLET</span></div>';
}
function sceneReward() {
  const O = G.offer, run = G.run, n = R.count(run.deck);
  const cards = O.cards.map((id) => {
    const c = C().cards[id], t = [];
    if (c.rarity === 'RARE') t.push('<i class="rare">RARE</i>'); else if (c.rarity === 'UNCOMMON') t.push('<i class="unc">UNCOMMON</i>');
    if (id === O.answer) t.push('<i class="ans">ANSWERS HIS ' + (FAM[O.beatBy] || O.beatBy).toUpperCase() + '</i>');
    if (n[id]) t.push('<i class="have">YOU HAVE ' + n[id] + '</i>');
    return bigCard(id, t);
  });
  const note = O.full ? 'Your deck is full (' + RR.rules.deckMax + '): cut a card first, or skip.' : O.lost ? 'After a loss: one of two, ' + (O.answer ? 'one answers what beat you.' : 'or skip.') : O.pity ? 'A rare card is in this pick.' : 'One card goes into your deck.';
  return head() + '<div class="gpt">PICK ONE CARD <small>' + note + '</small></div>'
    + '<div class="gcards">' + cards.join('') + '<div class="gskip" data-g="skip" data-tip="gs"><b>SKIP</b><span>+' + money(RR.rules.skipCash) + '</span></div></div>'
    + (G.msg ? '<div class="gmsg">' + G.msg + '</div>' : '')
    + bottom('<span class="btn" data-g="deck">YOUR DECK (' + run.deck.length + ')</span>' + cutButton());
}
function sceneDeck() {
  const run = G.run, ch = G.changed, newAt = ch && ch.kind === 'add' ? run.deck.lastIndexOf(ch.id) : -1;
  const order = run.deck.map((id, i) => [id, i]);
  const cards = order.map(([id, i]) => '<div class="slot card gmini' + (G.removing ? ' click' : '') + (i === newAt ? ' gnew' : '') + '" data-tip="gc:' + id + '"' + (G.removing ? ' data-g="cut:' + id + '"' : '') + '>'
    + cardFace(C().cards[id], { line: cardLine(C().cards[id]) }) + (i === newAt ? '<div class="newtag">NEW</div>' : '') + '</div>').join('');
  const lines = [];
  for (let c = ch; c; c = c.prev) {
    if (c.kind === 'add') lines.unshift('<span class="gch">NEW <b>' + C().cards[c.id].name.toUpperCase() + '</b> · ' + c.before.n + ' → ' + c.after.n + ' cards</span>');
    if (c.kind === 'skip') lines.unshift('<span class="gch">SKIPPED · ' + money(c.before.cash) + ' → ' + money(c.after.cash) + '</span>');
    if (c.kind === 'cut') lines.unshift('<span class="gch cut">CUT <b>' + C().cards[c.id].name.toUpperCase() + '</b> for ' + money(c.price) + ' · ' + c.before.n + ' → ' + c.after.n + ' cards · ' + money(c.before.cash) + ' → ' + money(c.after.cash) + '</span>');
  }
  const top = '<div class="ghead deck"><div class="gres">YOUR DECK <small>' + run.deck.length + ' CARDS · ' + RR.rules.deckMin + ' TO ' + RR.rules.deckMax + '</small></div><div class="gchs">' + lines.join('') + '</div><div class="gcash"><span>MONEY</span><b>' + money(run.cash) + '</b></div></div>';
  const hint = G.removing ? '<div class="gpt cutting">CLICK A CARD TO CUT IT <small>' + money(R.removePrice(RR, run)) + ' · the next cut costs ' + money(R.removePrice(RR, run) + RR.rules.removeStep) + '</small></div>' : '';
  const open = G.offer && !G.offer.done;
  const btns = (open ? '<span class="btn" data-g="back">BACK TO THE PICK</span>' : '') + cutButton() + (open ? '' : '<span class="btn go" data-g="fight">FIGHT BOUT ' + (run.bout + 1) + '</span>');
  return top + hint + '<div class="ggrid' + (run.deck.length > 18 ? ' dense' : '') + '">' + cards + '</div>' + (G.msg ? '<div class="gmsg">' + G.msg + '</div>' : '') + bottom(btns);
}
function sceneEnd() {
  const run = G.run, st = R.newRun(C(), RR, run.fid, run.seed);
  const chips = run.results.map((r) => '<div class="gend ' + (r.won ? 'w' : 'l') + '"><b>' + (r.i + 1) + '</b><span class="gn">' + r.name.toUpperCase() + '</span><span class="gs">' + short(r.fid) + '</span><i>' + (r.won ? 'WON' : 'LOST') + ' · ' + r.method.replace('_', ' ') + '</i></div>').join('');
  const nm = (ids) => (ids.length ? ids.map((id) => C().cards[id].name).join(', ') : 'none');
  return '<div class="gtitle">THE GAUNTLET IS OVER</div><div class="gbig2 ' + (run.wins * 2 >= RR.rules.bouts ? 'you' : 'him') + '">YOU WON ' + run.wins + ' OF ' + RR.rules.bouts + '</div>'
    + '<div class="gends">' + chips + '</div>'
    + '<div class="gsum"><div>YOUR DECK <b>' + st.deck.length + ' → ' + run.deck.length + '</b> cards</div><div>TAKEN <b>' + nm(run.added) + '</b></div><div>CUT <b>' + nm(run.removed) + '</b></div><div>MONEY LEFT <b>' + money(run.cash) + '</b></div></div>'
    + '<div class="ggo"><span class="btn ghost" data-g="single">SINGLE BOUT</span><span class="btn go" data-g="again">NEW GAUNTLET</span></div>';
}
function draw() {
  const s = G.scene;
  box.className = 'overlay g-' + s;
  show(s === 'pick' ? scenePick() : s === 'reward' ? sceneReward() : s === 'deck' ? sceneDeck() : s === 'end' ? sceneEnd() : '');
}
// our hover panel for the gauntlet's cards and chips (play.mjs's tip provider asks here for keys starting with g)
export function gauntletTip(key) {
  const [k, ...p] = key.split(':');
  if (k === 'gc') {
    const c = C().cards[p[0]], n = G.run ? R.count(G.run.deck)[c.id] || 0 : 0, rows = [];
    if (c.kind !== 'REACTION') rows.push(['turn points', c.ap]);
    rows.push(['breath', c.sta, 'sg']); if (c.mom) rows.push(['momentum', c.mom]);
    if (c.kind === 'STRIKE') { rows.push(['damage', realDmg(c), 'dm']); rows.push(['to hit', (c.hit_bonus >= 0 ? '+' : '') + c.hit_bonus]); if (c.crit_bonus) rows.push(['crit', '+' + c.crit_bonus]); }
    rows.push(['rarity', c.rarity.toLowerCase()]); rows.push(['in your deck', n]);
    return { title: c.name.toUpperCase(), rows, foot: does(c) };
  }
  if (k === 'gb') return { title: 'HIS EXTRAS', rows: [['health', '+' + p[0] + ' head, body, legs'], ['breath', '+' + p[1] + ' at the start'], ['Reads', '+' + p[2] + ' at the start']], foot: 'The ladder gets harder: each opponent may start with more health, breath or Reads than you.' };
  if (k === 'gg') return { title: 'THE GAUNTLET', rows: [['bouts', RR.rules.bouts], ['after each bout', 'pick 1 of ' + RR.rules.offerSize + ' cards'], ['cut a card', 'from ' + money(RR.rules.removeBase)]], foot: 'One fighter, eight bouts against a ladder that gets harder. Your deck grows between bouts.' };
  if (k === 'gs') return { title: 'SKIP', rows: [['money', '+' + money(RR.rules.skipCash)]], foot: 'Keep your deck as it is and take the money. Money pays for cutting cards.' };
  if (k === 'gw') return { title: 'NOT NOW', rows: [], foot: decodeURIComponent(p.join(':')) };
  return null;
}
// hooks for the headless stills and checks
window.GAUNT = {
  G, startRun, gauntletOpen, take, cut, draw,
  play() { return window.MMA.stepUntil(() => false); },
  deck() { G.scene = 'deck'; G.removing = false; draw(); },
  cutMode() { G.scene = 'deck'; G.removing = true; draw(); },
};
