// f4_two_bots (FIGHTNET2, S597): two bot clients fight one bout on a card-fight server, so the .exe (TITLE > WATCH A FIGHT)
// has a live bout to watch. Random legal actions from /state (as an agent picks a button), some 2-3 card leads through /check.
//   node proto/twohands/tools/f4_two_bots.mjs [base=http://127.0.0.1:8797] [delay_ms=0] [seed=0] [save=<dir>]
// base: the server root (the public site needs a cookie: cookie=<pc=...>); base=spawn starts its own local server (F4_TEST=1,
// a temp data folder) - remake the watch test's data after a rules change: base=spawn seed=4242 save=tests/data delay_ms: a pause before each move (a watcher
// sees the bout grow). seed: only with a server run with F4_TEST=1. save: writes <dir>/fightnet1_live.json (the log after
// round 1) and <dir>/fightnet1_bout.json (the finished bout). Prints F4_TWO_BOTS bout=<id> how=<...> and the watch id.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { rngOf } from '../core/fight4_rules.mjs';

const arg = Object.fromEntries(process.argv.slice(2).map((a) => [a.split('=')[0], a.slice(a.indexOf('=') + 1)]));
let srv = null;
if (arg.base === 'spawn') { const port = 18950 + Math.floor(Math.random() * 400), here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  srv = spawn(process.execPath, [path.join(here, '..', 'site', 'f4_server.mjs')], { env: { ...process.env, F4_PORT: String(port), F4_TEST: '1', F4_DATA: fs.mkdtempSync(path.join(os.tmpdir(), 'f4bots-')) }, stdio: 'ignore' });
  arg.base = 'http://127.0.0.1:' + port; await new Promise((ok) => setTimeout(ok, 1500)); }
const BASE = (arg.base || 'http://127.0.0.1:8797').replace(/\/$/, '') + '/api/f4', DELAY = +(arg.delay_ms || 0), SEED = +(arg.seed || 0);
const H = { 'content-type': 'application/json', ...(arg.cookie ? { cookie: arg.cookie } : {}) };
const call = async (p, body) => { const r = await fetch(BASE + p, body ? { method: 'POST', headers: H, body: JSON.stringify(body) } : { headers: H }); return r.json(); };
const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
const tag = 'Ace Bo Cy Dax Eli Fox Gus Hal Ike Jax'.split(' ')[Math.floor(Math.random() * 10)];
const [na, nb] = [['Rocco', 'Vance', 'Mateo', 'Sully'][Math.floor(Math.random() * 4)] + tag, ['Brick', 'Kane', 'Duke', 'Ozzy'][Math.floor(Math.random() * 4)] + tag];
const A = await call('/fighter', { name: na, sex: 'm', style: 'press', power: 7, speed: 6, timing: 6, defence: 6, chin: 7, body: 6, cardio: 6, reach: 0, corner: 'ask' });
const B = await call('/fighter', { name: nb, sex: 'm', style: 'out', power: 5, speed: 7, timing: 7, defence: 6, chin: 6, body: 5, cardio: 7, reach: 1, corner: ['body', 'legs'] });
if (!A.ok || !B.ok) { console.log('F4_TWO_BOTS FAIL sheet ' + (A.error || B.error)); process.exit(1); }
await call('/challenge', { token: A.token, vs: nb });
const m = await call('/challenge', { token: B.token, vs: na, ...(SEED ? { seed: SEED } : {}) });
if (!m.bout) { console.log('F4_TWO_BOTS FAIL no pairing ' + JSON.stringify(m)); process.exit(1); }
console.log('F4_TWO_BOTS started bout=' + m.bout);
let savedLive = false;
async function client(token, r) { for (let n = 0; n < 6000; n++) { const S = await call('/state?token=' + token); if (S.over) return;
    if (!S.bout || !S.yourTurn) { await nap(15); continue; }
    if (DELAY) await nap(DELAY);
    if (arg.save && !savedLive && S.round >= 2) { savedLive = true; fs.writeFileSync(path.join(arg.save, 'fightnet1_live.json'), JSON.stringify(await call('/bout?id=' + m.bout))); }
    let done = false;
    if (S.phase === 'lead' && r() < 0.45) { const cards = S.me.cards.map((c) => c.id).sort(() => r() - 0.5).slice(0, 2 + (r() < 0.5 ? 1 : 0)), plan = { combo: cards, mv: [r() < 0.4 ? ['in'] : [], [], [], []], ...(r() < 0.3 ? { feint: 1, fi: 0 } : {}) };
      const c = await call('/check', { token, plan }); if (c.legal) { const res = await call('/act', { token, plan }); done = !!res.ok; } }
    if (!done) { const a = S.actions[Math.floor(r() * S.actions.length)]; if (!a) { console.log('F4_TWO_BOTS FAIL no action: ' + S.words); process.exit(1); } const res = await call('/act', { token, action: a.id }); if (!res.ok) { console.log('F4_TWO_BOTS FAIL ' + res.error); process.exit(1); } } } }
await Promise.all([client(A.token, rngOf(11)), client(B.token, rngOf(23))]);
const b = await call('/bout?id=' + m.bout);
if (arg.save) fs.writeFileSync(path.join(arg.save, 'fightnet1_bout.json'), JSON.stringify(b));
console.log('F4_TWO_BOTS bout=' + b.id + ' how=' + (b.result && b.result.how) + ' lines=' + b.log.length + ' picks=' + (b.picks || []).length);
if (srv) srv.kill();
