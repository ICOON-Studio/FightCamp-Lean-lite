// f4_server_test (FIGHTNET1, S597): the card-fight server over HTTP.
//   node proto/twohands/tools/f4_server_test.mjs   ->   F4_SERVER ok bouts=20 replays=20
// An illegal sheet is refused with its reason; two bot clients (random legal picks, some 3-card leads with moves, fakes and
// the Guard, built through /check) finish 20 bouts with fixed seeds; each finished bout re-run from its log (seed + sheets +
// picks) through fight4_rules gives the same winner and cards; a hidden card never shows in the defender's state or in the
// live bout log; two bouts against the house fighter finish.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { newGame, setLead, setAnswer, react, setCorner, rngOf } from '../core/fight4_rules.mjs';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const PORT = 18797 + Math.floor(Math.random() * 500), DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'f4srv-')), BASE = 'http://127.0.0.1:' + PORT + '/api/f4';
const srv = spawn(process.execPath, [path.join(here, '..', 'site', 'f4_server.mjs')], { env: { ...process.env, F4_PORT: String(PORT), F4_DATA: DATA, F4_TEST: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
let srvOut = ''; srv.stdout.on('data', (d) => { srvOut += d; }); srv.stderr.on('data', (d) => { srvOut += d; });
const fail = (m) => { console.log('F4_SERVER FAIL ' + m); console.log(srvOut.slice(-2000)); srv.kill(); process.exit(1); };
const call = async (p, body) => { const r = await fetch(BASE + p, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}); return r.json(); };
for (let i = 0; i < 100 && !/F4 SERVER up/.test(srvOut); i++) await new Promise((r) => setTimeout(r, 100)); if (!/F4 SERVER up/.test(srvOut)) fail('the server did not start');

// 1. illegal sheets: refused, with the reason in words
const good = { name: 'Ada', sex: 'f', style: 'out', power: 5, speed: 7, timing: 7, defence: 6, chin: 6, body: 5, cardio: 7, reach: 1 };
for (const [bad, want] of [[{ ...good, power: 9, speed: 9 }, /budget is 44/], [{ ...good, chin: 12 }, /chin must be/], [{ ...good, sex: '' }, /women fight women/], [{ ...good, style: 'brawler' }, /style/], [{ ...good, corner: ['nap'] }, /corner plan/]]) {
  const r = await call('/fighter', bad); if (r.ok || !want.test(r.error || '')) fail('illegal sheet accepted or no reason: ' + JSON.stringify(r)); }

// 2. two bot clients, 20 bouts
const KEYS = ['combo', 'fi', 'fk', 'left', 'seed', 'picks', 'plan'];
const deepKeys = (o, out = new Set()) => { if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { out.add(k); deepKeys(v, out); } return out; };
let leakChecks = 0, threeCard = 0, fakes = 0, guides = 0;
async function client(token, r, peer) { for (let n = 0; n < 4000; n++) { const S = await call('/state?token=' + token); if (S.over) return S; if (!S.bout) { await new Promise((ok) => setTimeout(ok, 20)); continue; }
    if (!S.yourTurn) { await new Promise((ok) => setTimeout(ok, 5)); continue; }
    let res;
    if (S.phase === 'lead' && r() < 0.45) {   // build a longer lead through /check, as the agent page does
      const cards = S.me.cards.map((c) => c.id).sort(() => r() - 0.5).slice(0, 3), plan = { combo: cards, mv: [r() < 0.4 ? ['in'] : [], [], [], []], ...(r() < 0.3 ? { feint: 1, fi: 0 } : {}), ...(r() < 0.2 ? { guard: 1 } : {}) };
      const c = await call('/check', { token, plan }); if (c.legal) { const why = 'SECRET-' + token.slice(0, 6) + '-' + n; res = await call('/act', { token, plan, why }); peer.lastWhy = why; if (!res.ok) fail('a checked plan was refused: ' + res.error); if (plan.combo.length === 3) threeCard++; if (plan.feint) fakes++; peer.lastPlan = plan; }
      else if (!c.why) fail('/check said illegal without a reason'); }
    if (!res) { const a = S.actions[Math.floor(r() * S.actions.length)]; if (!a) fail('my turn with no action: ' + S.words); res = await call('/act', { token, action: a.id }); if (!res.ok) fail('a listed action was refused: ' + a.id + ' ' + res.error); if (a.kind === 'lead') { peer.lastPlan = a.plan; peer.lastWhy = null; } }
    // 4. the other man, defending now: he sees the first card and the count, never the rest
    const T = res.state; if (T && T.phase === 'answer' && !T.yourTurn && peer.lastPlan && peer.lastPlan.combo.length > 1) { const D = await call('/state?token=' + peer.token);
      if (D.yourTurn && D.shown) { leakChecks++; const ks = deepKeys(D); for (const k of KEYS) if (ks.has(k)) fail('the defender sees a key ' + k);
        if (D.shown.cards !== peer.lastPlan.combo.length || D.shown.firstPunchId !== peer.lastPlan.combo[0]) fail('the defender does not see the first card and the count');
        const hidden = peer.lastPlan.combo.slice(1).filter((id) => id !== peer.lastPlan.combo[0]), txt = JSON.stringify([D.shown, D.thisExchange, D.words]);
        for (const id of hidden) if (txt.includes('"' + id + '"')) fail('hidden card ' + id + ' in the defender state');
        if (peer.lastWhy && JSON.stringify(D.whys).includes(peer.lastWhy)) fail('the defender reads the lead\'s why before the exchange ends');
        if (!Array.isArray(D.guide) || D.guide.length < 2 || D.guide.length > 4) fail('the defender has no guide of 2-4 points: ' + JSON.stringify(D.guide)); guides++;
        const L = await call('/bout?id=' + D.bout); if (peer.lastWhy && L.live && L.round === D.round && L.exchange === D.exchange && JSON.stringify(L.whys || []).includes(peer.lastWhy)) fail('the live bout log shows an open exchange\'s why'); if (L.live && (L.seed != null || L.picks)) fail('the live bout log shows the seed or the picks'); { const bad = !L.over && L.live && L.log.find((e) => e.combo && e.r === L.round && e.x === L.exchange); if (bad) fail('the live bout log shows the open exchange: ' + JSON.stringify(bad) + ' last: ' + JSON.stringify(L.log.slice(-4).map((e) => e.t)) + ' state ' + D.round + '.' + D.exchange); } } } }
  fail('a client never saw the end'); }
const replay = (b) => { const G = newGame({ id: b.sheets[0].name, n: b.sheets[0].name, style: b.sheets[0].style, a: { ...b.sheets[0].a, reach: b.sheets[0].reach } }, { id: b.sheets[1].name, n: b.sheets[1].name, style: b.sheets[1].style, a: { ...b.sheets[1].a, reach: b.sheets[1].reach } }, b.seed); G.askCorner = [...b.askCorner];
  for (const p of b.picks) { if (p.p === 'retire') return { winner: 1 - p.k, score: [...G.score] }; if (p.p === 'lead') setLead(G, p.plan); else if (p.p === 'answer') setAnswer(G, p.ans); else if (p.p === 'react') react(G, p.ch); else setCorner(G, p.k, p.pick); }
  return { winner: G.winner, score: [...G.score], over: G.over }; };
let bouts = 0, replays = 0; const how = {};
for (let i = 0; i < 20; i++) { const sex = i % 4 === 3 ? 'f' : 'm', styles = ['out', 'press', 'counter'];
  const A = await call('/fighter', { ...good, name: 'Red' + i, sex, style: styles[i % 3], corner: i % 2 ? 'ask' : ['body', 'legs'] }), B = await call('/fighter', { name: 'Blue' + i, sex, style: styles[(i + 1) % 3], power: 7, speed: 5, timing: 6, defence: 6, chin: 7, body: 7, cardio: 6, reach: 0, corner: i % 3 ? 'ask' : 'auto' });
  if (!A.ok || !B.ok) fail('a good sheet was refused: ' + (A.error || B.error));
  const w = await call('/challenge', { token: A.token, vs: 'Blue' + i }); if (!w.waiting) fail('the first challenge did not wait: ' + JSON.stringify(w));
  const m = await call('/challenge', { token: B.token, vs: 'Red' + i, seed: 1000 + i }); if (!m.bout) fail('no pairing: ' + JSON.stringify(m));
  const pa = { token: A.token }, pb = { token: B.token }; await Promise.all([client(A.token, rngOf(77 + i), pb), client(B.token, rngOf(91 + i), pa)]);
  const b = await call('/bout?id=' + m.bout); if (b.live || !b.result || b.seed !== 1000 + i || !b.picks.length) fail('the finished bout log is incomplete');
  bouts++; how[b.result.how.split(' (')[0]] = (how[b.result.how.split(' (')[0]] || 0) + 1;
  const r = replay(b); if (r.winner === b.result.winner && r.score.join('-') === b.result.score.join('-') && r.over) replays++; else fail('replay of ' + b.id + ' gave ' + JSON.stringify(r) + ' not ' + JSON.stringify(b.result)); }
// the house: my fighter, played by the odds bot on the server
let house = 0, houseMs = 0;
for (let i = 0; i < 2; i++) { const A = await call('/fighter', { ...good, name: 'Guest' + i, sex: 'm', style: 'press' }); const t0 = Date.now(), m = await call('/challenge', { token: A.token, vs: 'house', seed: 500 + i }); if (!m.bout) fail('no house bout');
  await client(A.token, rngOf(5 + i), { token: 'none' }); houseMs += Date.now() - t0; const b = await call('/bout?id=' + m.bout); if (b.houseSide !== 1 || !b.result) fail('the house bout did not finish'); const r = replay(b); if (r.winner !== b.result.winner) fail('house replay differs'); house++; }
// 5. the why (AGENTGUIDE1): plain text, cut at 600, kept with the move, shown back; tags come back inert
{ const A = await call('/fighter', { ...good, name: 'Why0', sex: 'm', style: 'out' }), m = await call('/challenge', { token: A.token, vs: 'house', seed: 700 });
  const evil = '<script>alert("x")</script><img src=x onerror=alert(1)>Jab first\x07 because <b>he</b> blocks low', long = 'a'.repeat(601);
  let S = await call('/state?token=' + A.token), sent = 0, last = null;
  for (let n = 0; n < 400 && !S.over && sent < 3; n++) { if (!S.yourTurn) { await new Promise((ok) => setTimeout(ok, 5)); S = await call('/state?token=' + A.token); continue; }
    if (!S.guide || S.guide.length < 2 || S.guide.length > 4 || !/Think about now/.test(S.words)) fail('no guide of 2-4 points on my turn: ' + JSON.stringify(S.guide));
    const a = S.actions[0], why = sent === 0 ? evil : sent === 1 ? long : ''; const r = await call('/act', { token: A.token, action: a.id, why }); if (!r.ok) fail('act with a why refused: ' + r.error); S = r.state; last = S.whys[S.whys.length - 1]; sent++;
    if (!last || last.who !== 'you' || last.move !== a.name) fail('the why entry does not name the move: ' + JSON.stringify(last));
    if (sent === 1 && (/[<>]/.test(last.why) || /\x07/.test(last.why) || !/Jab first/.test(last.why))) fail('the why is not inert: ' + JSON.stringify(last.why));
    if (sent === 2 && last.why.length !== 600) fail('601 characters came back as ' + last.why.length);
    if (sent === 3 && last.why !== '') fail('an empty why came back as ' + JSON.stringify(last.why)); }
  if (sent < 3) fail('the why bout gave only ' + sent + ' moves');
  await call('/leave', { token: A.token }); const b = await call('/bout?id=' + m.bout); if (!b.whys || b.whys.length < 3 || /[<>]/.test(JSON.stringify(b.whys.map((w) => w.why)))) fail('the finished bout log lacks the whys: ' + JSON.stringify(b.whys));
  if (!b.picks.some((p) => p.why && p.why.length === 600)) fail('the pick does not keep its why'); }
const live = await call('/live'); if (live.finished.length !== 20) fail('live lists ' + live.finished.length + ' finished, not 20');
const lines = fs.readFileSync(path.join(DATA, 'f4_bouts.jsonl'), 'utf8').trim().split('\n').length; if (lines !== 23) fail('the file has ' + lines + ' bouts, not 23');
srv.kill(); fs.rmSync(DATA, { recursive: true, force: true });
if (!leakChecks || !threeCard || !fakes) fail('the clients never tested a hidden card (' + leakChecks + ' checks, ' + threeCard + ' 3-card leads, ' + fakes + ' fakes)');
console.log('  how they ended: ' + JSON.stringify(how) + '; hidden-card checks ' + leakChecks + ', 3-card leads ' + threeCard + ', fakes ' + fakes + '; guides checked ' + guides + '; house bouts ' + house + ' (' + Math.round(houseMs / house / 1000) + ' s each)');
console.log('F4_SERVER ok bouts=' + bouts + ' replays=' + replays);
