// FIVEFIX1 (S608, the critics' five fixes; owner Q-S294-439 "Yes, build all five"): the range sentence, the why-you-lost line,
// the judges' rounds, the first bout (the one-step bot + a 3-step coach), the difficulty setting, the hand on screen.
// Every number is read from the engine's own state and log (START carries breath, CONTROL_OK / DMG the cards, judge13 the rounds).
import { cardOf } from '../engine/v12/odds.mjs';
import { roundEdge } from '../engine/v13/judge13.mjs';
import { PROFILES } from '../engine/v11/judges.mjs';
import { makeGreedy } from '../engine/v12/bots.mjs';
import { planOptions } from './options.mjs';
import { POS, FAM } from './words.mjs';
import { stretched } from '../engine/deadturn2/rc.mjs';   // REVIEWFIX2 1: a strike one range out works only at a price

const ATK = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT' && c.kind !== 'REACTION';
const plural = (w) => (/(ch|sh|s)$/.test(w) ? w + 'es' : w + 's');
const uniq = (a) => [...new Set(a)];
const join = (a) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

// ---- 5. THE RANGE SENTENCE: where you are, which of your cards reach him now, and which ranges none of them reaches
// REVIEWFIX2 1 (REVIEW609: "Your cards reach: ... Hook, Long Jab" while both were tagged OFF RANGE): reach = the attacks that work
// from here, price = the ones that are legal only one range out (OFF RANGE: more breath, less to hit).
export function rangeFacts(st, pi) {
  const f = st.f[pi], atk = planOptions(st, pi, []).filter((o) => ATK(o.card));
  const reach = uniq(atk.filter((o) => !stretched(st, pi, o.card)).map((o) => o.card.name));
  const price = uniq(atk.filter((o) => stretched(st, pi, o.card)).map((o) => o.card.name)).filter((n) => !reach.includes(n));
  let where;
  if (st.kd) where = st.kd.down === pi ? 'You are DOWN' : 'He is DOWN';
  else if (st.ground) where = 'You are ' + (st.ground.top === pi ? 'on top' : 'underneath') + ' in ' + (POS[st.ground.pos] || st.ground.pos).toUpperCase();
  else if (st.clinch) where = 'You are in the CLINCH';
  else where = 'You are at ' + st.range;
  // standing: the ranges no attack of yours (hand + basics) is ever legal from
  const none = [];
  if (!st.ground && !st.kd) {
    const own = uniq(f.hand.concat(f.basics)).map((i) => cardOf(st, i)).filter((c) => ATK(c) && (c.source_positions || []).includes('STANDING'));
    for (const r of ['LONG', 'MID', 'CLOSE']) if (r !== st.range || st.clinch) { if (!own.some((c) => (c.legal_ranges || c.ranges || []).includes(r))) none.push(r); }
  }
  return { where, reach, price, none };
}
export function rangeSentence(st, pi) {
  const F = rangeFacts(st, pi);
  return F.where + '. ' + (F.reach.length ? 'Work from here: ' + F.reach.slice(0, 5).join(', ') + '.' : !F.price.length ? 'Nothing of yours reaches him from here.' : 'Nothing works clean from here.')
    + (F.price.length ? ' At a price (off range): ' + F.price.slice(0, 4).join(', ') + '.' : '')
    + (F.none.length ? ' Nothing of yours reaches ' + join(F.none) + '.' : '');
}

// ---- 2. WHY YOU LOST: one plain line from the fight's own log
function deckOf(st, me) { const f = st.f[me]; return f.hand.concat(f.draw, f.discard, f.exhaust, f.cooldown.map((x) => x.iid)); }
function answersIn(st, me, fam) {   // the deck's own answers to an attack family (Basic Cover is everyone's, not counted)
  const n = {};
  for (const iid of deckOf(st, me)) { const c = cardOf(st, iid); if (c.kind === 'REACTION' && !c.basic && (c.response_tags || []).includes(fam)) n[c.name] = (n[c.name] || 0) + 1; }
  return n;
}
const countLine = (n) => { const e = Object.entries(n); return e.length ? e.map(([k, v]) => v + ' ' + k).join(', ') : 'no card'; };
const that = (n) => (Object.values(n).reduce((a, b) => a + b, 0) > 1 ? ' that stop ' : ' that stops ');
export function whyOf(st, me) {
  const o = st.over;
  if (!o) return null;
  if (o.winner !== me) return lossLine(st, me);
  // a win says how you won it: the same log read from his side
  const m = lossLine(st, 1 - me);
  return { won: true, fam: null, text: m.text.replace(/^He beat you with/, 'You beat him with').replace(/^His /, 'Your ').replace(/,? ?:? ?your deck has[^.]*/, '').replace(/hurt you most/, 'hurt him most')
    .replace(/put you down/, 'put him down').replace(/He made you tap/, 'You made him tap').replace(/You were out of breath/, 'He was out of breath').replace(/: a Breathe or a lighter strip/, '').replace(/^He won more rounds on the cards/, 'You won more rounds on the cards').replace(/^He outlanded you: /, 'You outlanded him: ').replace(/^He won the rounds on control/, 'You won the rounds on control') };
}
function lossLine(st, me) {
  const o = st.over, him = 1 - me, L = st.log || [], C = st.C || {};
  let cur = null, td = 0, tdTry = 0, turns = 0, low = 0, lastBy = null, lastFam = null;
  const fam = {}, famN = {}, kdBy = {};
  for (const e of L) {
    if (e.t === 'START' && e.p === me) { turns++; if (e.sta <= 2) low++; }
    if (e.t === 'SLOT') cur = e.p === him ? e.card : null;
    if (!cur) continue;
    const c = C[cur] || {};
    if (e.t === 'SLOT' && c.kind === 'TAKEDOWN') tdTry++;
    if (e.t === 'CONTROL_OK' && e.p === him && c.kind === 'TAKEDOWN') td++;
    if (e.t === 'DMG' && e.p === him && e.d > 0) { lastBy = c.name || cur; const af0 = c.attack_family; lastFam = af0 && typeof af0 === 'object' ? af0[e.z] : af0 || null; }
    if (e.t === 'DMG' && e.p === him && e.d > 0) { const af = c.attack_family, f = af && typeof af === 'object' ? af[e.z] : af; if (f) { fam[f] = (fam[f] || 0) + e.d; famN[f] = (famN[f] || 0) + 1; } }
    if (e.t === 'KNOCKDOWN' && e.p === him) kdBy[c.name || cur] = (kdBy[c.name || cur] || 0) + 1;
  }
  const top = Object.entries(fam).sort((a, b) => b[1] - a[1])[0];
  const sub = o.method === 'SUBMISSION' || /SUB/.test(o.method || '');
  const cand = [];
  if (sub) cand.push({ w: 99, fam: 'NECK_SUB', text: 'He made you tap in round ' + o.round + ': your deck has ' + countLine({ ...answersIn(st, me, 'NECK_SUB'), ...answersIn(st, me, 'ARM_SUB') }) + ' against a submission.' });
  if (td >= 2) cand.push({ w: td * 4, fam: 'TAKEDOWN', text: 'He beat you with takedowns: ' + td + ' landed of ' + tdTry + ', your deck has ' + countLine(answersIn(st, me, 'TAKEDOWN')) + ' against a takedown.' });
  const kd = Object.entries(kdBy).sort((a, b) => b[1] - a[1])[0];
  if (kd) cand.push({ w: 30 + kd[1], fam: top && top[0], text: 'His ' + kd[0] + ' put you down ' + (kd[1] === 1 ? 'once' : kd[1] + ' times') + '.' });
  // the finish: the card that ended it (the last damage he did)
  if (/^(KO|TKO)/.test(o.method || '') && lastBy) cand.push({ w: 60, fam: lastFam, text: 'His ' + lastBy + ' finished it in round ' + o.round + (lastFam ? ', your deck has ' + countLine(answersIn(st, me, lastFam)) + that(answersIn(st, me, lastFam)) + 'a ' + (FAM[lastFam] || lastFam).toLowerCase() : '') + '.' });
  // a decision: what the judges' points came from (damage, or control: takedowns, positions, submission tries)
  if (/DECISION|DRAW/.test(o.method || '')) {
    const sum = (p, f) => st.score.reduce((a, r) => a + f(r[p]), 0), dmg = (x) => x.dmg.HEAD + x.dmg.BODY + x.dmg.LEGS, ctl = (x) => 2 * x.td + x.adv + 2 * x.sub;
    const dd = [sum(him, dmg), sum(me, dmg)], cc = [sum(him, ctl), sum(me, ctl)];
    if (dd[0] > dd[1]) cand.push({ w: (dd[0] - dd[1]) / 2 + 5, fam: top && top[0], text: 'He outlanded you: ' + dd[0] + ' damage to ' + dd[1] + '.' });
    if (cc[0] > cc[1]) cand.push({ w: (cc[0] - cc[1]) * 1.5 + 5, fam: td ? 'TAKEDOWN' : null, text: 'He won the rounds on control: takedowns ' + sum(him, (x) => x.td) + ' to ' + sum(me, (x) => x.td) + ', positions won ' + sum(him, (x) => x.adv) + ' to ' + sum(me, (x) => x.adv) + '.' });
  }
  if (top) cand.push({ w: top[1] / 2, fam: top[0], text: 'His ' + plural((FAM[top[0]] || top[0]).toLowerCase()) + ' hurt you most: ' + famN[top[0]] + ' landed for ' + top[1] + ' damage, your deck has ' + countLine(answersIn(st, me, top[0])) + ' that stops one.' });
  if (turns && low / turns >= 0.3) cand.push({ w: 8 + 20 * low / turns, fam: null, text: 'You were out of breath in ' + low + ' of ' + turns + ' turns (2 breath or less): a Breathe or a lighter strip.' });
  const best = cand.sort((a, b) => b.w - a.w)[0];
  return best ? { won: false, fam: best.fam, text: best.text } : { won: false, fam: null, text: 'He won more rounds on the cards.' };
}
// ---- the judges' rounds and the damage by round (the engine's roundEdge: 10-9, 10-8 on a knockdown or a wide round)
export function judgeRounds(st) {
  const out = {};
  for (const [name, w] of Object.entries(PROFILES)) out[name] = st.score.map((r) => { const e = roundEdge(st.rules, r, w); if (e.win < 0) return [10, 10]; const big = r[e.win].kd >= 1 || e.gap >= st.rules.tenEightMargin; const s = [0, 0]; s[e.win] = 10; s[1 - e.win] = big ? 8 : 9; return s; });
  return out;
}
export const dmgByRound = (st) => st.score.map((r) => r.map((s) => s.dmg.HEAD + s.dmg.BODY + s.dmg.LEGS));
export function whyHTML(st, me) {
  const w = whyOf(st, me), J = judgeRounds(st), D = dmgByRound(st), you = (p) => (p === me ? 'you' : 'him');
  const rows = Object.entries(J).map(([n, rs]) => '<tr><th>' + n.toLowerCase() + '</th>' + rs.map((s) => '<td><b class="' + you(s[me] > s[1 - me] ? me : s[me] < s[1 - me] ? 1 - me : -1) + '">' + s[me] + '-' + s[1 - me] + '</b></td>').join('') + '</tr>').join('');
  const dm = '<tr><th>damage</th>' + D.map((d) => '<td><b class="you">' + d[me] + '</b>-<b class="him">' + d[1 - me] + '</b></td>').join('') + '</tr>';
  return '<div class="ewhy ' + (w.won ? 'won' : 'lost') + '" data-why="1">' + w.text + '</div><table class="erounds"><tr><th></th>' + D.map((_, i) => '<td>R' + (i + 1) + '</td>').join('') + '</tr>' + rows + dm + '</table>';
}

// ---- 3. THE FIRST BOUT: the one-step bot on a fresh save, a 3-step coach on turn 1; DIFFICULTY in Settings
const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private */ } } };
export const boutsPlayed = () => +ls.get('pc_bouts', '0') || 0;
export const noteBout = () => ls.set('pc_bouts', String(boutsPlayed() + 1));
// pc_diff: 'learner' | 'fighter' | unset (= Learner for the very first bout, Fighter after it)
export function difficulty() { const d = ls.get('pc_diff', ''); return d === 'learner' || d === 'fighter' ? d : boutsPlayed() === 0 ? 'learner' : 'fighter'; }
export const DIFF = { learner: { name: 'LEARNER', bot: 'GREEDY', line: 'plays its best-looking strip for this turn; never Reads, answers by the ? alone' },
  fighter: { name: 'FIGHTER', bot: 'LOOKAHEAD', line: 'reads its hand two turns ahead, Reads your cards and answers them' } };
export const learnerBot = () => makeGreedy();
export function coachOn() { return ls.get('pc_coach', '') === 'again' || boutsPlayed() === 0; }
export const coachAgain = () => ls.set('pc_coach', 'again');
export const coachDone = () => ls.set('pc_coach', 'done');
export const COACH = [
  ['1', 'Click his head, body or legs - or a card in YOUR HAND (left)'],
  ['2', 'The card goes on your strip: its % is how often it lands'],
  ['3', 'Click GO: your cards play out, he answers one'],
];
export function coachHTML(step) {
  return '<div id="coach" data-coach="' + step + '"><div class="cstep">' + COACH.map(([n, t], i) => '<div class="cs' + (i === step ? ' on' : i < step ? ' done' : '') + '"><b>' + n + '</b><span>' + t + '</span></div>').join('')
    + '</div><span class="btn ghost small" data-act="coachoff">HIDE</span></div>';
}
// ---- 1. the speed, remembered
export const savedSpeed = () => { const v = +ls.get('pc_speed', '1'); return [1, 2, 4].includes(v) ? v : 1; };
export const saveSpeed = (v) => ls.set('pc_speed', String(v));
export { ls as store };
