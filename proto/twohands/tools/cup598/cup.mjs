// CUP598 (S598, owner Q-S294-385: "make a short tourname (fable,opus,ziva,john,gemma) and provide feedback after every round ... target
// aroung 7.5-8"; Q-387: "include each version in the tournament"). Players PLAY whole bouts through the card-fight server's own API
// (site/f4_server.mjs: the same words, actions and odds an agent gets), one process, every version on its own rules copy (hooks.mjs).
//   node proto/twohands/tools/cup598/cup.mjs mode=trial ver=CUR seat=opus out=<dir>          one bout v the house, end to end
//   node proto/twohands/tools/cup598/cup.mjs mode=round r=1 vers=CUR,M31A,M32B2,H1A seats=opus,fable,gemma,john out=<dir> [fresh=opus]
// Seats: opus / fable (Messages API, the Console key), gemma (Ollama gemma4:12b on this PC, think off, num_ctx 8192), john (Grok bot,
// ops/Tools/grokbot_direct.mjs, one thread: his bouts run one at a time), house (the server's bot), random (tests). Each API seat plays
// 2 bouts v the house + the API seats' bouts v each other; gemma and john play 3 v the house (run them in their own process). Ziva is not here:
// it lives in the Godot editor and this cup runs node only. Each seat plays its bouts of a version, then rates that version (JSON).
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { register } from 'node:module'; import { pathToFileURL } from 'node:url';
import { EventEmitter } from 'node:events'; import { spawnSync } from 'node:child_process';
os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL);
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), TW = path.resolve(HERE, '..', '..'), ROOT = path.resolve(TW, '..', '..');
const OUT = path.resolve(arg.out || path.join(ROOT, 'ops/research/cup598/trial')); fs.mkdirSync(path.join(OUT, 'bouts'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'ratings'), { recursive: true });
const LOG = path.join(OUT, 'round.log'), log = (s) => { const l = '[' + new Date().toISOString().slice(11, 19) + '] ' + s; fs.appendFileSync(LOG, l + '\n'); console.log(l); };
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
process.env.F4_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'cup598-')); process.env.F4_TEST = '1'; process.env.F4_MOVE_S = '1000000';

// ---- THE VERSIONS (fix rounds add theirs in versions.json beside this file: {ID: {dir, variant, show, tune, name, note}}) ----
const LOADS = 'Card loads: Jab 4, Stiff Jab 4, Body Jab 5, Cross 7, Body Cross 8, Left Hook 8, Check Hook 8, Right Hook 8, Uppercut 8, Left Body Hook 9, Overhand 9.';
export const VERSIONS = {
  CUR: { dir: 'core', name: 'the current card fight (live rules)', note: '' },
  M31A: { dir: 'tools/match31', variant: 'A', name: 'match the last card (MATCH31 A)', note: 'THIS VERSION - MATCH THE CARD: every punch of a combination must match the card before it by AREA (head / body) or KIND (straight / hook / uppercut). Your OPENER must match the other man\'s last punch. Matching his last punch by both area and kind is a CLEAN COUNTER (+10 hit). A FAKE matches anything and names the area of your next punch (+10 hit when his answer does not cover that area). Two or more of your punches landing in a row PIN him: -2 stamina next exchange. A slip or roll that makes him miss gives a counter that need not match. A trade, a fire-back and a press must match too. Only legal moves are listed.' },
  M32B2: { dir: 'tools/match31', variant: 'B2', name: 'bust at the line: go on or stand (MATCH32 B2)', note: 'THIS VERSION - BUST AT THE LINE (like the card game 31): every punch carries a LOAD. ' + LOADS + ' A punch that does not land adds 5 STRAIN on top. The LINE is 24. You plan up to 4 punches, but after EACH punch of yours you see landed / stopped and your load, then choose: GO ON (the next planned card), SWAP it for another card, ADD one more card (4 at most), or STAND (end the combination). Over 24 after a punch = BUST: the combination stops and he gets a free counter. STAND with your whole load at 20-24 = you keep the lead (even if nothing landed) and +12% damage on your next opener. Below 20 you keep the lead only if a punch landed. Your punches do +20% damage x (planned load / 24). Every GO ON card shows its bust chance.' },
  H1A: { dir: 'tools/hidden1', show: 1, name: 'the hidden lead: only the area shown (HIDDEN1 A)', note: 'THIS VERSION - THE HIDDEN LEAD: when he leads you do NOT see his first punch, only its AREA ("a HEAD punch" / "a BODY punch") and how many cards follow. The numbers on your answers are averages over his cards that fit what you see. Read his habits.' } };
try { Object.assign(VERSIONS, JSON.parse(fs.readFileSync(path.join(HERE, 'versions.json'), 'utf8'))); } catch (e) { /* none yet */ }
register(new URL('./hooks.mjs', import.meta.url), { data: { dirs: Object.fromEntries(Object.entries(VERSIONS).map(([v, x]) => [v, pathToFileURL(path.join(TW, x.dir)).href])) } });
const ENG = {};
const QS_ID = { jab: 'jab', stiff: 'jab', bjab: 'body_jab', cross: 'cross', bcross: 'body_cross', hook: 'left_hook', check: 'left_hook', rhook: 'right_hook', bhook: 'body_hook', over: 'overhand', upper: 'uppercut' };   /* the strip's card names (as fight4_q.html) */
async function engine(v) { if (ENG[v]) return ENG[v]; const V = VERSIONS[v]; if (!V) throw new Error('no version ' + v);
  const S = await import(pathToFileURL(path.join(TW, 'site', 'f4_server.mjs')).href + '?cupv=' + v), R = await import(pathToFileURL(path.join(TW, V.dir, 'fight4_rules.mjs')).href + '?cupv=' + v);
  if (V.variant) R.setVariant(V.variant); if (V.show != null) R.TUNE.show = V.show; Object.assign(R.TUNE, V.tune || {});
  const call = (p, body) => new Promise((ok, no) => { const req = new EventEmitter(); req.method = body ? 'POST' : 'GET'; req.url = '/api/f4' + p; req.destroy = () => {};
    S.f4Handle(req, { writeHead() {}, end(s) { try { ok(JSON.parse(s)); } catch (e) { ok(s); } } }).catch(no); if (body) setImmediate(() => { req.emit('data', JSON.stringify(body)); req.emit('end'); }); });
  const help = String(await call('/help')), i = help.indexOf('THE FIGHT:');
  const rules = 'You are a boxer in PUNCHER\'S CHANCE, a turn-based boxing card game, playing to win.\n\n' + help.slice(i) + '\n\nYour fighter sheet: ' + help.split('\n').find((l) => l.includes('power: more damage')).trim() + (V.note ? '\n\n' + V.note : '') +
    '\n\nHOW YOU ANSWER: each message shows the bout as you see it and a numbered list of YOUR MOVES. Reply with exactly two lines:\nPICK <number>\nWHY: <at most 30 words - what you read and why this move>\nWhen you lead you may instead send a plan the list does not show (for example three punches): PLAN {"combo":["jab","cross","hook"],"mv":[[],[],[],[]]} - card ids from your card list; mv = the steps before each punch and one list after the last ("in", "back", "circle"); "feint":1,"fi":0 fakes the card at that slot; "guard":1 raises your guard. Then the WHY line.';
  const RS = V.qs ? await import(pathToFileURL(path.join(TW, 'core', 'fight4_readstrip.mjs')).href) : null;
  return (ENG[v] = { V, S, R, call, rules, RS }); }

// ---- what a seat reads each move: the server's words + the version's extra facts + the numbered moves ----
function patch(E, B, k, S) { const { V, R } = E, G = B.G, cur = G.cur, X = [];
  if (V.qs && S.phase === 'answer' && cur && cur.k !== k) {   /* S605 (owner: "start the trournament with the ???? rules"): his turn as the ? strip, as fight4_q.html shows it */
    const Qk = ((B.qs = B.qs || [null, null])[k] = B.qs[k] || { book: E.RS.newBook(), last: null, pend: null }), d0 = R.dist(G);
    if (Qk.last !== cur) { Qk.last = cur; if (Qk.pend) E.RS.observe(Qk.book, Qk.pend.seq, Qk.pend.range); const it = [];
      cur.combo.forEach((id, i) => { for (const x of (cur.mv && cur.mv[i]) || []) it.push({ s: x === 'in' ? 'step_in' : 'step_back', mv: x }); it.push({ s: QS_ID[id] || 'cross', id, i }); });
      for (const x of (cur.mv && cur.mv[cur.combo.length]) || []) it.push({ s: x === 'in' ? 'step_in' : 'step_back', mv: x }); if (cur.guard) it.push({ s: 'guard_high', guard: 1 });
      Qk.items = it.slice(0, 4); Qk.pend = { seq: [0, 1, 2, 3].map((j) => (Qk.items[j] ? Qk.items[j].s : null)), range: ['close', 'close', 'mid', 'long', 'long'][Math.max(0, Math.min(4, d0))] };
      Qk.lv = E.RS.reveal(Qk.book, Qk.pend.seq, Qk.pend.range, { key: 'exact' }); }
    const id = cur.combo[0], C = R.CARDS, nm = C[id].n, j0 = Qk.items.findIndex((x) => x.i === 0), L = j0 >= 0 ? Qk.lv[j0].level : 3, f = G.f[cur.k], d = R.distAt(G, 0);
    const cell = (x, j) => { const l = Qk.lv[j].level; if (l <= 0) return '?'; if (l === 1) return x.mv ? 'a STEP' : x.guard ? 'a GUARD' : 'an ATTACK'; if (x.mv) return x.mv === 'in' ? 'STEP IN' : x.mv === 'back' ? 'STEP BACK' : 'STEP (' + x.mv + ')'; if (x.guard) return 'GUARD UP'; return l === 2 ? 'a ' + C[x.id].zone.toUpperCase() + ' punch' : C[x.id].n + ' (named)'; };
    X.push('HIS TURN ON THE ? STRIP (his next 4 things in order; a slot opens only as far as you have SEEN him do that same thing from this range before: ? -> its kind -> kind and area -> named): ' + Qk.items.map((x, j) => (j + 1) + ') ' + cell(x, j)).join(' | ') + '.');
    if (L < 3) { const sn = L >= 2 ? 'a ' + C[id].zone.toUpperCase() + ' punch' : L === 1 ? 'an attack you cannot name' : 'a card you cannot read (?)', fit = f.list.filter((c) => (L < 2 || C[c].zone === C[id].zone) && R.odds(G, cur.k, c, { d }).reach);
      const rep = (s) => ['leads with a ', 'you see his ', 'follows his ', 'stops his ', 'does not stop a '].reduce((t, w) => t.split(w + nm).join((w === 'leads with a ' ? 'leads with ' : w === 'you see his ' ? 'you see ' : w === 'follows his ' ? 'follows ' : w === 'stops his ' ? 'stops ' : 'does not stop ') + sn), s);
      S.words = rep(S.words).split('\n').filter((l) => !/Best stop on paper/.test(l)).join('\n').replace('The first punch is all you see', 'The strip below is all you see');
      for (const a of S.actions) { const ans = JSON.parse(a.id.slice(a.id.indexOf(':') + 1)); if (ans.t === 'trade' || ans.t === 'back' || ans.t === 'clinch') { a.odds = rep(a.odds); continue; }
        const os = fit.map((c) => R.odds(G, cur.k, c, { def: ans, d })), av = (fn) => Math.round(os.reduce((t, o) => t + fn(o), 0) / Math.max(1, os.length));
        a.odds = 'against ' + sn + ' (his ' + fit.length + ' cards that fit what you see): stops it ' + av((o) => o.stop || 0) + '% on average; it hits ' + av((o) => o.hit) + '%, crit ' + av((o) => o.crit) + '%'; } } }
  if (V.show && S.phase === 'answer' && cur && cur.k !== k) { const id = cur.combo[0], nm = R.CARDS[id].n, sn = R.shownName(id), f = G.f[cur.k], d = R.distAt(G, 0);
    const fit = f.list.filter((c) => R.fitsShown(c, id) && R.odds(G, cur.k, c, { d }).reach), rep = (s) => ['leads with a ', 'you see his ', 'follows his ', 'stops his ', 'does not stop a '].reduce((t, w) => t.split(w + nm).join(w + sn), s);
    S.words = rep(S.words).split('\n').filter((l) => !/Best stop on paper/.test(l)).join('\n');
    for (const a of S.actions) { const ans = JSON.parse(a.id.slice(a.id.indexOf(':') + 1)); if (ans.t === 'trade' || ans.t === 'back' || ans.t === 'clinch') { a.odds = rep(a.odds); continue; }
      const os = fit.map((c) => R.odds(G, cur.k, c, { def: ans, d })), av = (fn) => Math.round(os.reduce((t, o) => t + fn(o), 0) / Math.max(1, os.length));
      a.odds = 'against ' + sn + ' (his ' + fit.length + ' fitting cards): stops it ' + av((o) => o.stop || 0) + '% on average; it hits ' + av((o) => o.hit) + '%, crit ' + av((o) => o.crit) + '%'; } }
  if (V.variant === 'B2') { for (const a of S.actions) { if (a.kind !== 'react') continue; const c = JSON.parse(a.id.slice(6)); if (c.t === 'go') a.name = (c.swap ? 'SWAP to ' : c.add ? 'ADD one more: ' : 'GO ON: ') + R.CARDS[c.id].n + ' (load ' + R.LOAD[c.id] + ', BUST ' + R.bustOdds(G, c.id) + '%)'; if (c.t === 'stand') a.name = 'STAND'; }
    if (cur && !cur.ended && cur.load != null) X.push((cur.k === k ? 'Your' : 'His') + ' load this combination: ' + cur.load + ' planned + ' + (cur.strain || 0) + ' strain = ' + (cur.load + (cur.strain || 0)) + ' / line ' + R.TUNE.line + '.');
    if (S.phase === 'lead' && S.yourTurn) X.push(LOADS + (G.f[k].carry ? ' Your next opener carries +' + G.f[k].carry + '%.' : '')); }
  const T = R.TUNE; if (T.clinchAfter1) for (const a of S.actions) if (a.name === 'Clinch' && a.kind === 'answer') a.odds = a.odds.replace('no punch lands', 'his FIRST punch lands first (no defence), then no other punch lands');
  if (T.gasBreath && S.phase === 'lead' && S.yourTurn && G.f[k].st < T.gasBreath) X.push('You are under ' + T.gasBreath + ' stamina: you cannot lead a punch - breathe or step.');
  if (V.score) { const F = G.f, o = 1 - k, gn = (i) => F[i].genR || 0, ag = (i) => (F[i].aggR || 0) - T.aggrHold * (F[i].clR || 0); X.push('THE JUDGES THIS ROUND so far: points you ' + G.roundDealt[k] + ' - him ' + G.roundDealt[o] + ' (a clean punch scores its weight 1/2/3, a crit +1; knockdowns you ' + G.kdR[k] + ' - him ' + G.kdR[o] + ', a knockdown wins the round). If the points end within ' + T.genClose + ', the round goes to ring generalship (you ' + gn(k) + ' - him ' + gn(o) + ': an exchange ending with him on the ropes, or you closing the distance on your lead), then effective aggression (you ' + ag(k) + ' - him ' + ag(o) + ': clean punches landed while leading, minus ' + T.aggrHold + ' a hold).'); }
  if (V.variant === 'A' && S.phase === 'lead' && S.yourTurn) { const ref = R.openRef(G, k); X.push(ref ? 'Match rule: your opener must match his last punch, ' + R.CARDS[ref].n + ' (' + R.CARDS[ref].zone.toUpperCase() + ' or ' + R.TYPE_N[R.typeOf(ref)] + '); a match by both is a clean counter.' : 'Match rule: no punch of his yet - any opener.'); }
  return X; }
function stateText(E, B, k, S, notes) { const X = patch(E, B, k, S), L = [S.words, ...X, 'Your cards: ' + S.me.cards.map((c) => c.id + ' = ' + c.name + ' (cost ' + c.cost + ', reach ' + c.reach.join('/') + ')').join(', ')];
  if (notes.length) L.push('Your own notes so far this bout (newest last): ' + notes.slice(-3).join(' | '));
  L.push('YOUR MOVES:'); S.actions.forEach((a, i) => L.push((i + 1) + ') ' + a.name + ' [cost ' + a.cost + ']' + (a.kind === 'lead' && a.punches.length ? ' - ' + a.punches.map((p) => p.name + '@' + p.range + (p.reaches ? '' : ' NO REACH') + ' hit ' + p.hit + '% crit ' + p.crit + '% dmg ' + p.dmg + '(' + p.critDmg + ')').join('; ') : a.odds ? ' - ' + a.odds : '')));
  L.push('Reply with the line PICK <number> (or PLAN {...}) first, then WHY: ...'); return L.join('\n'); }

// ---- the seats ----
const USE = { in: 0, out: 0, cacheR: 0, cacheW: 0, calls: 0 }, KEY = () => fs.readFileSync(path.join(process.env.USERPROFILE, '.fightcamp', 'console_api_key.txt'), 'utf8').trim();
const MODEL = { opus: 'claude-opus-5-5', fable: 'claude-fable-5-2', opusfresh: 'claude-opus-5-5', fablefresh: 'claude-fable-5-2' };
async function claude(model, system, user, max) { for (let t = 0; t < 5; t++) { try {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': KEY(), 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify({ model, max_tokens: max, system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }], messages: [{ role: 'user', content: user }] }) });
    const d = await r.json(); if (d.content) { const u = d.usage || {}; USE.in += u.input_tokens || 0; USE.out += u.output_tokens || 0; USE.cacheR += u.cache_read_input_tokens || 0; USE.cacheW += u.cache_creation_input_tokens || 0; USE.calls++; return d.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim(); }
    log('API ' + model + ' error ' + JSON.stringify(d).slice(0, 240)); if (/credit balance/i.test(JSON.stringify(d))) return null; } catch (e) { log('API ' + model + ' ' + e.message); } await sleep(4000 * (t + 1)); } return ''; }
let gemmaQ = Promise.resolve();
function gemma(system, user, max, ctx = 8192) { const run = async () => { for (let t = 0; t < 3; t++) { try { const r = await fetch('http://127.0.0.1:11434/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: 'gemma4:12b', stream: false, think: false, messages: [{ role: 'system', content: system }, { role: 'user', content: user }], options: { num_ctx: ctx, num_predict: max } }) });
      const d = await r.json(); if (d.message) return String(d.message.content || '').trim(); log('gemma error ' + JSON.stringify(d).slice(0, 200)); } catch (e) { log('gemma ' + e.message); } await sleep(3000); } return ''; };
  const p = gemmaQ.then(run); gemmaQ = p.catch(() => ''); return p; }
let grokN = 0;
async function grok(bot, text, want, maxMin = 10) { const f = path.join(OUT, 'grok', bot + '_' + String(++grokN).padStart(4, '0') + '.txt'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text);
  const sent = Date.now() - 5000, gd = path.join(ROOT, 'ops/Tools/grokbot_direct.mjs');
  for (let t = 0; ; t++) { const r = spawnSync('node', [gd, 'send', bot, f], { cwd: ROOT, encoding: 'utf8' }); if ((r.stdout || '').includes('GROKBOT SENT')) break; log('grok send failed: ' + (r.stdout || r.stderr || '').trim().slice(-200)); if (t >= 3) return null; await sleep(30000); }
  const tail = path.join(OUT, 'grok', bot + '_tail.json'); let last = '', lastAt = Date.now();
  for (;;) { await sleep(6000); spawnSync('node', [gd, 'tail', bot, '40', '--out', tail], { cwd: ROOT, encoding: 'utf8' }); let d = null; try { d = JSON.parse(fs.readFileSync(tail, 'utf8')); } catch (e) { /* not yet */ }
    const reply = ((d && d.entries) || []).filter((e) => e.kind === 'send-message' && Number(e.timestampMs || 0) > sent && (e.message || {}).type === 'text').map((e) => String(e.message.content || '')).join('\n\n');
    if (reply !== last) { last = reply; lastAt = Date.now(); } const quiet = (Date.now() - lastAt) / 1000; if (reply && want(reply) && quiet >= 8) return reply; if (quiet > maxMin * 60) return reply || null; } }
const GROK = { john: 'john' };
async function ask(seat, system, user, max, kind, first) {   /* kind: 'move' | 'rate'; first: the first message of a bout (a chat seat gets the rules then) */
  if (MODEL[seat]) return claude(MODEL[seat], system, user, kind === 'rate' ? 6000 : 2500);   /* Fable thinks before it answers: room for that */
  if (seat === 'gemma') return gemma(system, user, kind === 'rate' ? 900 : 120, kind === 'rate' ? 16384 : 8192);
  if (GROK[seat]) return grok(GROK[seat], (first ? system + '\n\n' : '') + user, kind === 'rate' ? (s) => /\}\s*$/.test(s.trim()) : (s) => /PICK\s*\d+|PLAN\s*\{/i.test(s));
  if (seat === 'random') { if (kind === 'rate') return '{"fun":5,"mechanics":5,"depth":5,"clarity":5,"fifth_axis":"test","fifth":5,"lowest":"fun","changes":["a","b","c"],"moment":{"bout":"t","lines":"#1","what":"test"},"summary":"test seat."}'; const n = user.split('\n').filter((l) => /^\d+\) /.test(l)).length; return 'PICK ' + (1 + Math.floor(Math.random() * n)) + '\nWHY: random test seat'; }
  throw new Error('no seat ' + seat); }

// ---- one bout ----
const SHEETS = [{ style: 'press', power: 8, speed: 5, timing: 6, defence: 6, chin: 7, body: 6, cardio: 6, reach: 0 }, { style: 'out', power: 5, speed: 7, timing: 7, defence: 6, chin: 6, body: 5, cardio: 7, reach: 1 }, { style: 'counter', power: 7, speed: 6, timing: 8, defence: 6, chin: 6, body: 5, cardio: 6, reach: 0 }];
const NICK = { opus: 'Opus', fable: 'Fable', gemma: 'Gemma', john: 'John', random: 'Rando', opusfresh: 'Nova', fablefresh: 'Fresca' };
export async function bout(v, seats, sheetIx, seed, tag) { const E = await engine(v), { S, call } = E, tok = [], sh = [], notes = [[], []], moves = [], t0 = Date.now(); let fallbacks = 0, firsts = [1, 1];
  for (let k = 0; k < 2; k++) { if (seats[k] === 'house') { tok.push('house'); sh.push({ ...S.HOUSE, a: { ...S.HOUSE.a } }); continue; }
    const r = await call('/fighter', { name: NICK[seats[k]] + ' ' + (seedOf(tag) % 46656).toString(36) + k, sex: 'm', corner: 'ask', ...SHEETS[sheetIx[k]] }); if (!r.ok) throw new Error('sheet: ' + r.error); tok.push(r.token); sh.push(r.sheet); }
  const B = S.startBout(sh, tok, seed); log(tag + ' ' + v + ' start ' + seats.join(' v ') + ' seed ' + seed);
  for (let g = 0; !B.over && g < 600; g++) { const w = S.awaiting(B.G).filter((k) => tok[k] !== 'house'); if (!w.length) throw new Error('stuck: nobody to move');
    for (const k of w) { if (B.over || !S.awaiting(B.G).includes(k)) continue; const St = S.view(B, k); St.words = St.words.replace(/ \d+ s left\./, ''); const seat = seats[k], text = stateText(E, B, k, St, notes[k]); let err = '', done = false; if (arg.mode === 'trial') fs.appendFileSync(path.join(OUT, 'prompts.txt'), '\n\n===== ' + seat + ' =====\n' + text);
      for (let t = 0; t < 3 && !done; t++) { const tt = Date.now(), rep = await ask(seat, E.rules, (err ? 'Your last reply was refused: ' + err + '. Start your reply with the line PICK <number>.\n\n' : '') + text, 400, 'move', firsts[k]); firsts[k] = 0;
        if (rep === null) throw new Error('seat ' + seat + ' unreachable');
        const pk = /PICK\s*(\d+)/i.exec(rep || ''), pl = /PLAN\s*(\{.*\})/i.exec(rep || ''), why = ((/WHY:\s*([\s\S]*)/i.exec(rep || '') || [])[1] || '').trim().slice(0, 400); let body = null;
        if (pl && St.phase === 'lead') { try { body = { token: tok[k], plan: JSON.parse(pl[1]), why }; } catch (e) { err = 'the PLAN is not JSON'; continue; } }
        else if (pk && St.actions[+pk[1] - 1]) body = { token: tok[k], action: St.actions[+pk[1] - 1].id, why }; else { err = 'no PICK <number> from the list'; log(tag + ' unreadable reply from ' + seat + ': ' + String(rep).slice(0, 160).replace(/\s+/g, ' ')); continue; }
        const res = await call('/act', body); if (!res.ok) { err = res.error; continue; } done = true; notes[k].push(why.slice(0, 160));
        moves.push({ k, seat, r: B.G.round, phase: St.phase, move: B.whys[B.whys.length - 1].move, why, ms: Date.now() - tt, tries: t + 1 }); }
      if (!done) { const a = St.actions[Math.floor(Math.random() * St.actions.length)]; await call('/act', { token: tok[k], action: a.id, why: '(the runner picked this at random: the reply could not be read - not the player\'s choice)' }); fallbacks++; moves.push({ k, seat, r: B.G.round, phase: St.phase, move: a.name, why: 'FALLBACK', fallback: 1 }); log(tag + ' FALLBACK ' + seat + ': ' + err); } } }
  const o = S.boutOut(B, true), res = { tag, v, seats, sheets: sh.map((s) => s.style), seed, result: o.result, minutes: +((Date.now() - t0) / 60000).toFixed(1), fallbacks, moves, log: o.log.map((e) => e.t) };
  fs.writeFileSync(path.join(OUT, 'bouts', tag + '.json'), JSON.stringify(res, null, 1));
  fs.writeFileSync(path.join(OUT, 'bouts', tag + '.txt'), seats.map((s, k) => (s === 'house' ? 'HOUSE BOT' : s) + ' = ' + sh[k].name + ' (' + sh[k].style + ')').join(' v ') + '\n' + o.log.map((e, i) => '#' + i + ' ' + e.t + B.whys.filter((w) => w.i === i + 1).map((w) => '\n      [' + seats[w.k] + ' chose ' + w.move + '] ' + w.why).join('')).join('\n') + '\nRESULT: ' + JSON.stringify(o.result) + '\n');
  log(tag + ' ' + v + ' done ' + (o.result.winner < 0 ? 'draw' : seats[o.result.winner] + ' wins by ' + o.result.how) + ' in ' + res.minutes + ' min, fallbacks ' + fallbacks); return res; }

// ---- the rating: the seat reads ITS OWN bouts of the version and fills the sheet ----
export async function rate(v, seat, tags, history = '') { const E = await engine(v), who = (t) => { const b = JSON.parse(fs.readFileSync(path.join(OUT, 'bouts', t + '.json'), 'utf8')); return b.seats.indexOf(seat); };
  const cap = seat === 'gemma' ? 90 : 400, txt = tags.map((t) => { const L = fs.readFileSync(path.join(OUT, 'bouts', t + '.txt'), 'utf8').split('\n'); return '=== BOUT ' + t + ' (you are side ' + who(t) + ', your moves are marked [' + seat + ' chose ...]) ===\n' + (L.length > cap ? [...L.slice(0, cap / 2), '... (middle cut) ...', ...L.slice(-cap / 2)] : L).join('\n'); }).join('\n\n');
  const q = 'You just PLAYED the bouts below of this version of the game (' + E.V.name + '). Now rate THE GAME you played, as a player who judges games of this kind. Be honest: low scores are fine.' + (history ? '\n\n' + history : '') + '\n\n' + txt +
    '\n\nAnswer with ONE JSON object and nothing else: {"fun":1-10,"mechanics":1-10,"depth":1-10,"clarity":1-10,"fifth_axis":"<the thing YOU judge such games on most, in 2-4 words>","fifth":1-10,"lowest":"<your lowest axis>","changes":["<change 1 that would lift your lowest score most>","<2>","<3>"],"moment":{"bout":"<tag>","lines":"<the log line numbers, e.g. #41-#44>","what":"<what happened and what it shows>"},"summary":"<two sentences>"}';
  for (let t = 0; t < 3; t++) { const rep = await ask(seat, E.rules, q, 1400, 'rate', !!GROK[seat]); if (rep === null) return null; const m = /\{[\s\S]*\}/.exec(rep || ''); if (m) { try { const j = JSON.parse(m[0]); j.seat = seat; j.v = v; j.bouts = tags; fs.writeFileSync(path.join(OUT, 'ratings', v + '_' + seat + '.json'), JSON.stringify(j, null, 1)); log('RATED ' + v + ' ' + seat + ' ' + ['fun', 'mechanics', 'depth', 'clarity', 'fifth'].map((x) => x + ' ' + j[x]).join(' ')); return j; } catch (e) { /* again */ } } }
  log('no rating JSON from ' + seat + ' for ' + v); return null; }

// ---- the table: version x player x axis, mean and spread ----
const AX = ['fun', 'mechanics', 'depth', 'clarity', 'fifth'];
export function table(dir, title) { const rs = fs.readdirSync(path.join(dir, 'ratings')).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, 'ratings', f), 'utf8')));
  const bs = fs.readdirSync(path.join(dir, 'bouts')).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, 'bouts', f), 'utf8')));
  const vers = [...new Set(rs.map((r) => r.v))].sort((a, b) => (a === 'CUR' ? -1 : b === 'CUR' ? 1 : 0)), L = ['# ' + title, ''];
  const rec = (v, s) => { let w = 0, l = 0, d = 0, fb = 0, mv = 0; for (const b of bs.filter((x) => x.v === v && x.seats.includes(s))) { const k = b.seats.indexOf(s); if (b.result.winner < 0) d++; else if (b.result.winner === k) w++; else l++; fb += b.moves.filter((m) => m.seat === s && m.fallback).length; mv += b.moves.filter((m) => m.seat === s).length; } return w + '-' + l + (d ? '-' + d : '') + (fb ? ' (' + fb + ' of ' + mv + ' moves fell back)' : ''); };
  const mean = (a) => a.reduce((t, x) => t + x, 0) / Math.max(1, a.length), sd = (a) => Math.sqrt(mean(a.map((x) => (x - mean(a)) ** 2)));
  for (const v of vers) { const R0 = rs.filter((r) => r.v === v); L.push('## ' + v + ' - ' + (VERSIONS[v] ? VERSIONS[v].name : v), '', '| player | record | fun | mechanics | depth | clarity | own axis | lowest |', '|---|---|---|---|---|---|---|---|');
    for (const r of R0) L.push('| ' + r.seat + ' | ' + rec(v, r.seat) + ' | ' + AX.slice(0, 4).map((x) => r[x]).join(' | ') + ' | ' + r.fifth + ' (' + r.fifth_axis + ') | ' + r.lowest + ' |');
    L.push('| **mean** | | ' + AX.map((x) => '**' + mean(R0.map((r) => +r[x])).toFixed(1) + '**').join(' | ') + ' | |', '| spread (sd, min-max) | | ' + AX.map((x) => { const a = R0.map((r) => +r[x]); return sd(a).toFixed(1) + ', ' + Math.min(...a) + '-' + Math.max(...a); }).join(' | ') + ' | |', '');
    for (const r of R0) L.push('- **' + r.seat + '** - ' + r.summary + ' Changes: ' + (r.changes || []).map((c, i) => (i + 1) + ') ' + c).join(' ') + ' Moment: ' + (r.moment ? r.moment.bout + ' ' + r.moment.lines + ' - ' + r.moment.what : '-'));
    L.push(''); }
  const md = L.join('\n'); fs.writeFileSync(path.join(dir, 'table.md'), md); return md; }

// ---- the modes ----
const seedOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 900000000 + 1;
if (arg.serve) (await import('./serve.mjs')).serve(+arg.serve, () => ENG, VERSIONS, TW);   // S603: watch the cup live (serve.mjs)
if (arg.mode === 'trial') { const v = arg.ver || 'CUR', s = arg.seat || 'opus', tag = 'trial_' + v + '_' + s; await bout(v, [s, 'house'], [0, 2], seedOf(tag), tag); await rate(v, s, [tag]); console.log(table(OUT, 'CUP598 trial')); console.log('USAGE ' + JSON.stringify(USE)); console.log('CUP598_TRIAL_DONE'); process.exit(0); }
if (arg.mode === 'table') { console.log(table(OUT, arg.title || 'CUP598')); process.exit(0); }
if (arg.mode === 'round') { const r = +(arg.r || 1), vers = arg.vers.split(','), seats = arg.seats.split(','), hist = arg.hist ? JSON.parse(fs.readFileSync(arg.hist, 'utf8')) : {}, tasks = [];
  for (const [pri, v] of vers.entries()) { const pv = seats.filter((s) => MODEL[s]); for (const s of seats) for (let j = 0; j < (MODEL[s] && pv.length >= 2 ? 2 : 3); j++) tasks.push({ v, pri, seats: [s, 'house'], sheet: [j % 3, 0], tag: 'r' + r + '_' + v + '_' + s + '_h' + (j + 1) });
    if (pv.length >= 2) for (let i = 0; i < (pv.length === 2 ? 1 : pv.length); i++) tasks.push({ v, pri, seats: [pv[i], pv[(i + 1) % pv.length]], sheet: [i % 2, (i + 1) % 2], tag: 'r' + r + '_' + v + '_' + pv[i] + '_v_' + pv[(i + 1) % pv.length] });
    if (arg.fresh) for (let j = 0; j < 2; j++) tasks.push({ v, pri, seats: [arg.fresh + 'fresh', 'house'], sheet: [j, 0], tag: 'r' + r + '_' + v + '_' + arg.fresh + 'fresh_h' + (j + 1) }); }
  const busy = new Set(), dead = new Set(), doneT = new Set(), rated = new Set(), run = []; let left = tasks.length;
  const mine = (v, s) => tasks.filter((t) => t.v === v && t.seats.includes(s));
  const next = () => { for (const t of tasks) { if (t.started) continue; const ss = t.seats.filter((s) => s !== 'house'); if (ss.some((s) => dead.has(s))) { t.started = 1; t.fin = 1; left--; log('SKIP ' + t.tag + ' (a seat is absent)'); continue; } if (ss.some((s) => busy.has(s))) continue; return t; } return null; };
  const go = async (t) => { t.started = 1; const ss = t.seats.filter((s) => s !== 'house'); ss.forEach((s) => busy.add(s));
    try { if (fs.existsSync(path.join(OUT, 'bouts', t.tag + '.json'))) log('have ' + t.tag); else await bout(t.v, t.seats, t.sheet, seedOf(t.tag), t.tag); doneT.add(t.tag); }
    catch (e) { log('ABSENT ' + ss.join('/') + ' in ' + t.tag + ': ' + e.message); for (const s of ss) if (/unreachable/.test(e.message) && e.message.includes(s)) dead.add(s); }
    t.fin = 1; for (const s of ss) { const m = mine(t.v, s), k = t.v + '_' + s, got = m.filter((x) => doneT.has(x.tag)).map((x) => x.tag);
      if (!rated.has(k) && m.every((x) => x.fin) && got.length && !dead.has(s)) { rated.add(k); if (!fs.existsSync(path.join(OUT, 'ratings', k + '.json'))) await rate(t.v, s, got, s.endsWith('fresh') ? '' : hist[s] || ''); } }
    ss.forEach((s) => busy.delete(s)); t.running = 0; left--; };
  log('ROUND ' + r + ': ' + tasks.length + ' bouts, versions ' + vers.join(',') + ', seats ' + seats.join(',') + (arg.fresh ? ' + ' + arg.fresh + 'fresh' : ''));
  while (left > 0) { let t; while ((t = next())) { t.running = 1; run.push(go(t)); } await sleep(2000); }
  await Promise.all(run); fs.writeFileSync(path.join(OUT, 'usage.json'), JSON.stringify(USE)); table(OUT, 'CUP598 round ' + r); log('USAGE ' + JSON.stringify(USE)); console.log('CUP598_ROUND_DONE'); process.exit(0); }
