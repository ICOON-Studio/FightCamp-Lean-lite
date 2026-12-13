// The check of the FIGHT2 match server: 24 bouts through HTTP (16 seat v seat with the four styles and the four seat minds, 8 against
// the house bot at its four levels). For every state a seat receives: nothing hidden is in it (his hand, the name of an attack that
// still waits for an answer, a move id that is not the seat's own card). For every bout: the recorded picks replayed by the engine
// alone give the same winner, the same way, the same log length.    node check_server.mjs     (FIGHT2_LEAK=1: the mutant, must fail)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { newFight, act, actor, options, other, where, has } from '../engine/fight.mjs';
import { words, N } from '../engine/words.mjs';
import { TEXT } from '../engine/cards_text.mjs';
import { fighter, BUILDS } from '../engine/builds.mjs';
import { makeRng } from '../engine/rng.mjs';
import { api, choose } from './match_bot.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fight2srv-')); process.env.FIGHT2_DATA = dir; process.env.MOVE_LIMIT_S = '600';
const { serve, matches, STYLES, MINDS } = await import('./match_server.mjs');
const sv = await serve(0), raw = api(`http://127.0.0.1:${sv.address().port}`);
let calls = 0, leaks = 0, diffs = 0, bouts = 0; const notes = [], call = (...a) => { calls++; return raw(...a); };
const leak = t => { leaks++; if (notes.length < 12) notes.push('LEAK ' + t); };
const HE = ['name', 'style', 'health', 'breath', 'breathMax', 'deadLeg', 'winded', 'cut', 'rhythm', 'lockOnHim', 'lockTapsAt', 'perks', 'powers', 'numbers', 'cardsInHand'];

// a state the seat w received, against the truth (M.s) at that moment; `from` = where his log stood before the call
function scan(M, w, v, from) {
  const s = M.s, o = other(w), f = s.f[w], p = s.pend, know = has(f, 'Film Study') || (f.attrs.iq || 4) >= 10, tag = `${M.id} ${w}`;
  if (Object.keys(v.he).some(k => !HE.includes(k)) || typeof v.he.cardsInHand !== 'number') leak(`${tag}: more of him than a seat may see`);
  if (('hisHand' in v) !== !!f.reading) leak(`${tag}: his hand shown without Read Him`);
  const own = new Set([...f.hand, ...f.pile, ...f.disc].map(c => c.u));
  for (const x of v.options) { const u = x.id.split(':')[1]; if (u !== undefined && !own.has(+u)) leak(`${tag}: option ${x.id} is not his own card`); }
  const hid = !s.over && s.phase === 'answer' && actor(s) === w && p && p.card && p.kind !== 'feint' && !know;
  if (hid) {
    if (v.hisAttack && v.hisAttack.card) leak(`${tag}: the waiting attack is named (${v.hisAttack.card})`);
    const ev = s.log.slice(from), e = [...ev].reverse().find(x => x.t === 'play' && x.w === o && x.u === p.u);
    if (e && TEXT[e.id].type === 'Attack') { const line = words(e, w, M.names), fair = ev.filter(x => x !== e && words(x, w, M.names) === line).length;
      if (v.log.filter(l => l === line).length > fair) leak(`${tag}: the log names the waiting attack (${line})`); }
  }
  // his draws are never spelled out: the engine's words say nothing for them, so a line naming a card he drew would be ours
  for (const e of s.log.slice(from)) if (e.t === 'draw' && e.w === o && e.n === 1 && v.log.some(l => l === `${M.names[o]} draws ${N(e.ids[0])}.`)) leak(`${tag}: his draw is named`);
}
function replay(r) {
  const s = newFight({ A: fighter(r.styles[0], BUILDS[r.styles[0]], r.names[0]), B: fighter(r.styles[1], BUILDS[r.styles[1]], r.names[1]), seed: r.seed, rules: r.rules || {} });
  for (const [w, k, u] of r.picks) { if (s.over || actor(s) !== w || !options(s).some(x => x.k === k && x.u === u)) return `pick ${w} ${k} ${u ?? ''} is not legal in the replay`; act(s, u === undefined ? { k } : { k, u }); }
  if (!s.over) return 'the replay does not end';
  return s.over.w === r.winner && s.over.how === r.how && s.log.length === r.log ? null : `replay ${s.over.w} ${s.over.how} ${s.log.length} v recorded ${r.winner} ${r.how} ${r.log}`;
}
// one bout, driven move by move from here so the truth cannot move between a call and its scan
async function bout(i, seats, find) {
  const rng = makeRng(1000 + i), T = [];
  for (const x of seats) { const { token } = await call('/api/join', { name: x.name }); T.push({ ...x, token }); }
  let id = null; for (let n = 0; !id && n < 50; n++) for (const [k, x] of T.entries()) { const m = await call('/api/find', { token: x.token, style: x.style, ...find(k) }); if (m.match) id = m.match; }
  const M = matches.get(id), seat = t => (M.tokens.A === t ? 'A' : 'B');
  for (let n = 0; n < 3000; n++) {
    let moved = false;
    for (const x of T) {
      const w = seat(x.token), from = M.at[w], v = await call(`/api/state?token=${x.token}`); scan(M, w, v, from);
      if (!v.over && v.yourMove) { const f2 = M.at[w], a = await call('/api/act', { token: x.token, id: choose(v, x.mind, rng).id }); if (a.error && !a.over) throw new Error(`${x.name}: ${a.error}`); scan(M, w, a, f2); moved = true; }
    }
    if (M.s.over) break; if (!moved) throw new Error(`${id}: nobody can move`);
  }
  for (const x of T) { const w = seat(x.token), from = M.at[w], v = await call(`/api/state?token=${x.token}`); scan(M, w, v, from); if (!v.over) throw new Error(`${id}: not over for ${x.name}`); }
  bouts++;
}
const jobs = [];
for (let i = 0; i < 16; i++) jobs.push(() => bout(i, [{ name: `a${i}`, style: STYLES[i % 4], mind: MINDS[i % 4] }, { name: `b${i}`, style: STYLES[(i + 1 + (i >> 2)) % 4], mind: MINDS[(i >> 2) % 4] }], k => ({ vs: k ? `a${i}` : `b${i}`, rematch: i % 2 === 1 })));
for (let i = 0; i < 8; i++) jobs.push(() => bout(16 + i, [{ name: `h${i}`, style: STYLES[i % 4], mind: MINDS[3 - (i % 4)] }], () => ({ level: i % 4, house: STYLES[(i + 2) % 4] })));
try {
  for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(j => j()));
  // a refused move costs nothing, and the calls that need no token answer
  const { token } = await call('/api/join', { name: 'late' }); await call('/api/find', { token, style: 'box', level: 0 });
  const bad = await call('/api/act', { token, id: 'card:99999' }); if (!bad.error) { diffs++; notes.push('a move that is not offered was not refused'); }
  const help = await call('/api/help'), tab = await call('/api/table'), lob = await call('/api/lobby');
  if (!/HOW IT PLAYS/.test(help) || tab.bouts !== bouts || !Array.isArray(lob.bouts)) { diffs++; notes.push('help, table or lobby is wrong'); }
  const rows = fs.readFileSync(path.join(dir, 'matches.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  if (rows.length !== bouts) { diffs++; notes.push(`${rows.length} results on file for ${bouts} bouts`); }
  for (const r of rows) { const d = replay(r); if (d) { diffs++; if (notes.length < 12) notes.push(`DIFF ${r.id}: ${d}`); } }
  const how = {}; for (const r of rows) how[r.how] = (how[r.how] || 0) + 1;
  console.log('ended: ' + Object.entries(how).map(([k, n]) => `${k} ${n}`).join(', ') + '; styles on the table: ' + tab.byStyle.map(x => `${x.name} ${x.elo}`).join(', '));
} catch (e) { diffs++; notes.push('ERROR ' + e.message); }
sv.close(); fs.rmSync(dir, { recursive: true, force: true });
for (const n of notes) console.log(n);
console.log(`FIGHT2 SERVER: ${bouts} bouts, ${calls} calls, ${leaks} leaks, ${diffs} differences`);
process.exit(leaks || diffs || bouts !== 24 ? 1 : 0);
