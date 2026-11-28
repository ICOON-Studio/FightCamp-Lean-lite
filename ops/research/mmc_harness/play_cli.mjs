// MMCPLAY1 (our code): play the demo's rules from a shell - you on one side, their AI on the other.
// The bout is a seed + your moves, replayed on every call (their rules are deterministic under MMC_SEED), so a chat seat
// can play one message at a time.
//   node play_cli.mjs new  <state.json> [deck=Combos] [opp=LegDecimator] [seed=1] [ai=hard]   decks: Combos LegDecimator AllRounderKicker (+D = with distance/clinch cards)
//   node play_cli.mjs play <state.json> <n|pass>      n = the number of a legal play in the list printed last time
//   node play_cli.mjs show <state.json>
//   node play_cli.mjs live [deck=..] [opp=..] [seed=..]  type the plays at the prompt (stdin)
// Every view is appended to <state.json>.log.txt. You choose before you see his card (prediction window), after (react).
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const [cmd, file, ...rest] = process.argv.slice(2);
const kv = (arr) => Object.fromEntries(arr.filter((a) => a.includes('=')).map((a) => a.split('=')));

// The engine replaces Math.random from MMC_SEED at import time, so each call runs in a child with the seed set.
if (!process.env.MMC_CHILD && cmd !== 'help' && cmd) {
  let seed;
  if (cmd === 'new' || cmd === 'live') seed = kv(rest).seed || String(1 + Math.floor(Math.random() * 1e6));
  else seed = JSON.parse(fs.readFileSync(file, 'utf8')).seed;
  const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), cmd, file, ...rest, 'seed=' + seed], { env: { ...process.env, MMC_CHILD: '1', MMC_SEED: String(seed) }, stdio: 'inherit' });
  process.exit(r.status ?? 1);
}
if (!cmd || cmd === 'help') { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(0, 9).join('\n')); process.exit(0); }

const E = await import('./engine.mjs');
const { linkLine, allLinks } = await import('./report.mjs');

const WINDOW_WORDS = {
  'choose-attack+predict': ['ATTACK', 'You hold the initiative: play one attack card and pick its mode (normal / full power: double damage, double cost, punished double if countered / feint: costs 1, if he answers it he is Off rhythm), play an instant card, or PASS to end the exchange (both draw, he gets the initiative).'],
  'responder-predict': ['PREDICTION', 'He is choosing his attack now. Guess before you see it: a block or counter played here works without seeing his card (the only way to answer a long range attack), or PASS to wait and react after you see it.'],
  'responder-react': ['REACTION', 'His attack is shown below. Play a fitting block / dodge / counter, or PASS to take it (passing on a feint = you called the feint).'],
  'initiator-surprise': ['SURPRISE (yours)', 'Last chance for special cards before the turn resolves, or PASS.'],
  'responder-surprise': ['SURPRISE (yours)', 'Last chance for special cards before the turn resolves, or PASS.'],
};
const clean = (t) => String(t ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const MODES = ['committed', 'full-power', 'feint'];
const MODE_WORD = { committed: 'normal', 'full-power': 'FULL POWER', feint: 'feint' };

function boot(deck, opp, ai, rest) {
  const g = E.makeGame({ deck1: deck, deck2: opp, name1: 'You', name2: 'Him', ai1: null, ai2: ai || 'hard', restStamina: rest ?? 0 });
  return g;
}
// The rules sometimes ask a human to pick cards mid-turn (discard down to hand size, choose from a draw). A replayable
// bout cannot stop inside their rules, so those picks are made for you by a fixed rule (the smallest number allowed,
// the costliest cards first) and printed as a note. Their AI picks its own.
const NOTES = [];
const comms = E.makeComms((k, args) => {
  if (k === 'userSelectCards') {
    const r = args[0] || {}; const n = Math.max(0, r.min || 0);
    const cards = (r.allowedCards || []).slice().sort((x, y) => (y.costStamina || 0) - (x.costStamina || 0)).slice(0, n);   // fixed for every bout already played: never change (replays depend on it)
    NOTES.push(`the game asked you to pick ${r.min ?? 0}-${r.max ?? 0} cards (${clean(r.text || r.type)}); picked for you: ${cards.map((c) => c.name).join(', ') || 'none'}`);
    return Promise.resolve({ cards });
  }
  if (/^(select|choose|prompt|ask)/i.test(k)) NOTES.push('the game sent a ' + k + ' request (answered with nothing)');
  return undefined;
});
const quiet = () => { const l = console.log, w = console.warn; console.log = () => {}; console.warn = () => {}; return () => { console.log = l; console.warn = w; }; };

function legal(g, me) {
  const out = [{ kind: 'pass' }]; const seenName = new Set();
  for (const c of me.cards) {
    if (seenName.has(c.name)) continue; seenName.add(c.name);   // two copies of a card = one line
    const isAtk = (c.tags || []).includes('attack');
    const modes = isAtk && g.activeExchange.activeChainLink.phase === 'choose-attack+predict' && g.activeExchange.activeChainLink.initiatorId === me.id && g.fightState === 'standing' ? MODES : [undefined];
    for (const m of modes) { let ok = false; try { ok = E.L.canPlayCard(comms, g, me, c, m)?.canPlay; } catch { ok = false; } if (ok) out.push({ kind: 'card', card: c, mode: m }); }
  }
  return out;
}
// my decision: I am the active player, or he attacks and I may still predict (their prediction is made in his attack
// phase, at the same time as his choice: asked here before his card is played, so it is blind)
const predicting = (g) => { const cl = g.activeExchange?.activeChainLink; return !!cl && cl.phase === 'choose-attack+predict' && cl.responderId === g.player1.id && !cl.predictionPassed && !cl.playStack.some((p) => p.playerId === g.player1.id) && g.fightState === 'standing'; };
const mine = (g) => !g.winner && ((g.activePlayerId === g.player1.id && g.activeExchange?.activeChainLink?.phase !== 'resolve-chain-link') || predicting(g));

async function runUntilMe(g, budget = 40000) {
  for (let i = 0; i < budget && !g.winner && !mine(g); i++) { await E.tick(comms, g); await E.advance(200); }
  // settle: let the rules finish what they started before asking
  for (let k = 0; k < 8 && !g.winner; k++) { await E.advance(50); if (!mine(g)) return runUntilMe(g, budget); }
  // their game passes for you when PASS is the only thing you can do (autoPass): so do we, and say so
  if (!g.winner && mine(g) && legal(g, g.player1).length === 1 && process.env.MMC_NO_AUTOPASS !== '1') {
    const ph = passMeaning(g);
    if (process.env.MMC_DEBUG) { const cl = g.activeExchange.activeChainLink; process.stderr.write(`AUTOPASS ph=${ph} phase=${cl.phase} active=${g.activePlayerId === g.player1.id ? 'me' : 'him'} init=${cl.initiatorId === g.player1.id ? 'me' : 'him'} stack=${cl.playStack.map((p) => p.card.name).join('+')} hand=${g.player1.cards.map((c) => c.name + ':' + JSON.stringify(E.L.canPlayCard(comms, g, g.player1, c, 'committed'))).join(' ; ')}
`); }
    AUTOPASSED.push(ph); await E.settle(() => { g.timestampTurnChange = Math.min(g.timestampTurnChange ?? 0, Date.now() - 1100); return E.L.skipTurn(comms, g, g.player1.id); }); await E.advance(50); return runUntilMe(g, budget);
  }
}
const AUTOPASSED = [];
// CLAUDE'S RULE: how I played bouts 1-2 by hand, written down (a number from the legal list)
function claudeRule(g) {
  const me = g.player1, him = g.player2, cl = g.activeExchange.activeChainLink, opts = legal(g, me);
  const idx = (f) => { const i = opts.findIndex(f); return i >= 0 ? String(i + 1) : null; };
  const has = (s, n) => (s.statuses || []).some((x) => (x.type?.name || x.name) === n);
  const tags = (c) => c?.tags || [];
  const free = idx((o) => o.kind === 'card' && /^(Windmill|One-two)$/.test(o.card.name));
  if (predicting(g)) {   // blind guess only when I cannot react (Off rhythm); head is his most common line
    if (!has(me, 'Off Rhythm')) return '1';
    return idx((o) => o.kind === 'card' && /High guard/.test(o.card.name)) || idx((o) => o.kind === 'card' && /Panic Turtle/.test(o.card.name)) || '1';
  }
  if (cl.phase === 'choose-attack+predict' && cl.initiatorId === me.id) {
    if (cl.playStack.some((p) => p.playerId === me.id && tags(p.card).includes('attack'))) return '1';
    if (free) return free;
    const attacks = opts.filter((o) => o.kind === 'card' && tags(o.card).includes('attack'));
    const done = (g.activeExchange.previousChainLinks || []).length;
    if (!attacks.length || me.stamina < 8 || done >= 4) return '1';
    const names = new Set(attacks.map((o) => o.card.name));
    if (has(him, 'Off Rhythm')) { const full = attacks.filter((o) => o.mode === 'full-power').sort((a, b) => (b.card.damageHP || 0) + (b.card.damageHHP || 0) - (a.card.damageHP || 0) - (a.card.damageHHP || 0))[0]; if (full) return String(opts.indexOf(full) + 1); }
    if (names.size >= 2) { const f = attacks.find((o) => o.mode === 'feint'); if (f) return String(opts.indexOf(f) + 1); }
    const n = attacks.find((o) => o.mode === 'committed'); return n ? String(opts.indexOf(n) + 1) : '1';
  }
  if (cl.phase === 'responder-react') {
    const atk = cl.playStack.find((p) => p.playerId !== me.id && tags(p.card).includes('attack'))?.card; if (!atk) return '1';
    if ((g.activeExchange.previousChainLinks || []).length === 0 && Math.random() < 1 / 3) return '1';   // call one first attack in three
    const line = ['head', 'body', 'legs'].find((l) => tags(atk).includes(l));
    const counter = !tags(atk).includes('long') && !(atk.specialDescriptions || []).some((d) => /long range/i.test(d.title)) && idx((o) => o.kind === 'card' && tags(o.card).includes('counter'));
    if (counter) return counter;
    const fits = (o) => o.kind === 'card' && (tags(o.card).includes('block') || tags(o.card).includes('dodge')) && tags(o.card).includes(line);
    const best = opts.filter(fits).sort((a, b) => (/High guard|Protect the Body|Avoid a Leg|Lean Back|Leg check/.test(b.card.name) ? 1 : 0) - (/High guard|Protect the Body|Avoid a Leg|Lean Back|Leg check/.test(a.card.name) ? 1 : 0))[0];
    return best ? String(opts.indexOf(best) + 1) : '1';
  }
  if (/surprise/.test(cl.phase)) return free || '1';
  return '1';
}
// what PASS means in the window you are in
function passMeaning(g) {
  if (predicting(g)) return 'no prediction';
  const cl = g.activeExchange.activeChainLink, me = g.player1.id;
  if (cl.phase === 'choose-attack+predict') return cl.playStack.some((p) => p.playerId === me && (p.card?.tags || []).includes('attack')) ? 'done: send your attack' : 'end the exchange: both draw, he gets the initiative';
  if (cl.phase === 'responder-react') return 'no answer: take it (on a feint = you call it)';
  if (/surprise/.test(cl.phase)) return 'no surprise card';
  return 'pass';
}

async function apply(g, mv) {
  const me = g.player1; const opts = legal(g, me);
  const pick = mv === 'pass' ? opts[0] : opts[+mv - 1];
  if (!pick) throw new Error('no legal play number ' + mv + ' (there are ' + opts.length + ', 1 = PASS)');
  if (pick.kind === 'pass') await E.settle(() => { g.timestampTurnChange = Math.min(g.timestampTurnChange ?? 0, Date.now() - 1100); return E.L.skipTurn(comms, g, me.id); });
  else await E.settle(() => E.L.playCard(comms, g, me.id, pick.card, pick.mode, true));
  await E.advance(50);
}

// his stamina as their game shows it to you (a delayed value, so the cost of his face-down card does not show)
const bar = (p, his) => `HP ${p.health}/${p.healthMax}  head ${p.hhp}/${p.hhpMax}  stamina ${his ? p._staminaDisplayForOpponent ?? p.stamina : p.stamina}/${p.staminaMax}`;
const statuses = (p) => (p.statuses || []).map((s) => (s.type?.name || s.name) + (s.count > 1 ? ' x' + s.count : '')).join(', ') || 'none';
let G = null;   // the bout being shown (for the real stamina cost, which climbs during an exchange)
function cardLine(c, mode) {
  const sd = (c.specialDescriptions || []).map((d) => d.title).join(', ');
  if (mode === 'hidden') return `${c.name}  (${c.damageHP ? c.damageHP + ' dmg' : ''}${c.damageHHP ? ', ' + c.damageHHP + ' head' : ''}${(c.specialDescriptions || []).length ? ', ' + c.specialDescriptions.map((d) => d.title).join(', ') : ''}; his mode and cost are hidden) - ${clean(c.description).slice(0, 140)}`;
  let cost = c.costStamina ?? 0; try { const r = G && mode !== 'hidden' && E.L.getCardStaminaCost(c, G); if (typeof r === 'number') cost = r; } catch {}
  return `${c.name}${mode === 'hidden' ? ' [mode hidden]' : mode ? ' [' + MODE_WORD[mode] + ']' : ''}  (cost ${cost}${c.damageHP ? ', ' + c.damageHP + ' dmg' : ''}${c.damageHHP ? ', ' + c.damageHHP + ' head' : ''}${sd ? ', ' + sd : ''}) - ${clean(c.description).slice(0, 140)}`;
}

function view(g, seenLinks) {
  const me = g.player1, him = g.player2, L = []; G = g;
  const ls = allLinks(g);
  for (const x of ls.slice(seenLinks)) L.push('  last turn: ' + linkLine(g, x.link, { prefix: `R${x.round} E${x.ex + 1} ` }));
  if (g.winner) { L.push(`\nBOUT OVER: ${g.winner.username === 'You' ? 'YOU WIN' : 'HE WINS'} - ${clean((g.eventLog || []).map((e) => e.main).filter((t) => /wins/i.test(t)).pop())}`); L.push(`You ${bar(me)} | Him ${bar(him)}`); return L.join('\n'); }
  const cl = g.activeExchange.activeChainLink, ph = predicting(g) ? 'responder-predict' : cl.phase, [wname, wtext] = WINDOW_WORDS[ph] || [ph, ''];
  L.push(`\nRound ${g.round}  exchange ${g.activeExchange.exchangeIndex + 1}  turn ${(g.activeExchange.previousChainLinks || []).length + 1}  - ${cl.initiatorId === me.id ? 'YOU hold the initiative' : 'HE holds the initiative'}  [${g.fightState}]`);
  L.push(`You : ${bar(me)}  | statuses: ${statuses(me)} | hand ${me.cards.length}, deck ${me.drawPile.length}`);
  L.push(`Him : ${bar(him, true)}  | statuses: ${statuses(him)} | hand ${him.cards.length}, deck ${him.drawPile.length}`);
  const table = cl.playStack.map((p) => { const hidden = p.playerId !== me.id && ph === 'responder-predict' && (p.card?.tags || []).includes('attack'); return (p.playerId === me.id ? 'you: ' : 'him: ') + (hidden ? '(an attack, face down)' : cardLine(p.card, p.playerId === me.id ? p.attackMode : p.attackMode ? 'hidden' : undefined)); });
  L.push('On the table this turn: ' + (table.length ? '\n   ' + table.join('\n   ') : 'nothing yet'));
  while (NOTES.length) L.push('  note: ' + NOTES.shift());
  if (AUTOPASSED.length) { const c = {}; for (const w of AUTOPASSED.splice(0)) c[w] = (c[w] || 0) + 1; L.push('  note: passed for you (PASS was your only play): ' + Object.entries(c).map(([w, n]) => n + ' ' + w).join(', ')); }
  L.push(`\nWINDOW: ${wname} - ${wtext}`);
  L.push('Your legal plays:');
  legal(g, me).forEach((o, i) => L.push(`  ${i + 1}. ${o.kind === 'pass' ? 'PASS (' + passMeaning(g) + ')' : cardLine(o.card, o.mode)}`));
  return L.join('\n');
}

async function replay(st) {
  const g = boot(st.deck, st.opp, st.ai, st.rest); const back = quiet();
  try { await E.startGame(comms, g); await runUntilMe(g); for (const mv of st.moves) { await apply(g, mv); await runUntilMe(g); } } finally { back(); }
  if (st.moves.length) { NOTES.length = 0; AUTOPASSED.length = 0; }   // notes of turns already shown
  return g;
}

const a = kv(rest);
if (cmd === 'new') {
  const st = { deck: a.deck || 'Combos', opp: a.opp || 'LegDecimator', ai: a.ai || 'hard', seed: a.seed, rest: 30, moves: [], seen: 0 };
  const g = await replay(st); const v = view(g, 0); st.seen = allLinks(g).length;
  fs.writeFileSync(file, JSON.stringify(st, null, 1)); fs.appendFileSync(file + '.log.txt', `NEW bout seed ${st.seed}: you ${st.deck} v his ${st.opp} (${st.ai} AI)\n` + v + '\n');
  console.log(v);
} else if (cmd === 'show') {
  const st = JSON.parse(fs.readFileSync(file, 'utf8')); const g = await replay(st); console.log(view(g, st.seen));
} else if (cmd === 'play') {
  const st = JSON.parse(fs.readFileSync(file, 'utf8')); const mv = rest.find((x) => !x.includes('='));
  const g0 = await replay(st); if (g0.winner) { console.log('The bout is over.'); process.exit(0); }
  // continue THIS replay (a second replay in the same process would draw from an already used random stream)
  const back = quiet(); try { await apply(g0, mv); await runUntilMe(g0); } catch (e) { back(); console.log('NOT PLAYED: ' + e.message); process.exit(2); } back();
  st.moves.push(mv);
  const g = g0; const v = view(g, st.seen); st.seen = allLinks(g).length;
  fs.writeFileSync(file, JSON.stringify(st, null, 1)); fs.appendFileSync(file + '.log.txt', `\n> ${mv}\n` + v + '\n');
  console.log(v);
} else if (cmd === 'finish') {
  // finish a bout by CLAUDE'S RULE (written S577 after playing bouts 1-2 by hand; see claudeRule): node play_cli.mjs finish <state.json>
  const st = JSON.parse(fs.readFileSync(file, 'utf8')); const g = await replay(st);
  let v = view(g, st.seen); st.seen = allLinks(g).length; fs.appendFileSync(file + '.log.txt', '\n=== from here on: Claude\'s written rule ===\n');
  for (let k = 0; k < 3000 && !g.winner; k++) {
    const mv = claudeRule(g); const back = quiet(); try { await apply(g, mv); await runUntilMe(g); } finally { back(); }
    st.moves.push(mv); v = view(g, st.seen); st.seen = allLinks(g).length; fs.appendFileSync(file + '.log.txt', `\n> ${mv} (rule)\n` + v + '\n');
  }
  fs.writeFileSync(file, JSON.stringify(st, null, 1)); console.log(v);
} else if (cmd === 'live') {
  const st = { deck: a.deck || 'Combos', opp: a.opp || 'LegDecimator', ai: a.ai || 'hard', seed: a.seed, moves: [] };
  const g = boot(st.deck, st.opp, st.ai, st.rest); let back = quiet(); await E.startGame(comms, g); await runUntilMe(g); back();
  let seen = 0;
  if (a.auto) {   // auto=random: a random legal play every time (a smoke test of the whole loop)
    for (let k = 0; k < 3000 && !g.winner; k++) {
      console.log(view(g, seen)); seen = allLinks(g).length;
      const n = 1 + Math.floor(Math.random() * legal(g, g.player1).length); console.log('> ' + n);
      back = quiet(); try { await apply(g, String(n)); await runUntilMe(g); } finally { back(); }
    }
    console.log(view(g, seen)); process.exit(0);
  }
  const rl = (await import('node:readline')).createInterface({ input: process.stdin });
  console.log(view(g, seen)); seen = allLinks(g).length;
  for await (const line of rl) {
    const mv = line.trim(); if (!mv) continue; if (mv === 'quit') break;
    back = quiet(); try { await apply(g, mv); await runUntilMe(g); } catch (e) { back(); console.log('NOT PLAYED: ' + e.message); continue; } back();
    console.log(view(g, seen)); seen = allLinks(g).length; if (g.winner) break;
  }
  rl.close();
}
