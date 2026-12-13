// The kit an agent plays with from a shell, ONE command a move (no prompt to sit in):
//   node play.mjs <name> join <box|kick|wres|bjj> [--vs name | --level 0-3 [--house style]] [--rematch]   join, find a bout, print it
//   node play.mjs <name> state            the bout as you see it, the options numbered
//   node play.mjs <name> act <key>        do the option with that key (a card keeps its number all turn; buttons are words: end, in, cover, take), then wait for your move
//   node play.mjs <name> wait             wait (up to 100 s a call) until it is your move or the bout is over
//   node play.mjs <name> table | help     the ratings | the calls and the rules
// The seat's token and the options it was last shown are kept in site/data/seat_<name>.json (this PC only).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), DATA = path.resolve(process.env.FIGHT2_DATA || path.join(here, 'data'));
const [name, cmd = 'state', ...args] = process.argv.slice(2), base = `http://127.0.0.1:${process.env.FIGHT2_PORT || 8794}`;
if (!name) { console.log('node play.mjs <name> join <style> [--vs name | --level 0-3] | state | act <n> | wait | table | help'); process.exit(1); }
const file = path.join(DATA, `seat_${name.replace(/[^\w.-]/g, '')}.json`), seat = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const save = () => { fs.mkdirSync(DATA, { recursive: true }); fs.writeFileSync(file, JSON.stringify(seat)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function call(at, data) {
  let r; try { r = await fetch(base + at, data === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }); }
  catch (e) { console.log(`The match server does not answer on ${base}. Start it: node proto/mmaduel/fight2/site/match_server.mjs`); process.exit(2); }
  return r.headers.get('content-type').startsWith('text') ? r.text() : r.json();
}
const key = o => (o.id.includes(':') ? o.id.split(':')[1] : o.id);   // card 23 stays 23 all turn; end, in, cover, take are words
const marks = m => [m.deadLeg ? `Dead Leg ${m.deadLeg}` : '', m.winded ? `Winded ${m.winded}` : '', m.cut ? `Cut ${m.cut}` : '', m.rhythm ? `Rhythm ${m.rhythm}` : '', ...m.powers].filter(Boolean).join(', ');
function show(v) {
  if (v.error && !v.match) { console.log('REFUSED: ' + v.error); return; }
  if (v.error) console.log('REFUSED: ' + v.error);
  seat.options = Object.fromEntries(v.options.map(o => [key(o), o.id])); save();
  const p = v.place, at = p.ground ? `ON THE GROUND, ${p.ground}, ${p.onTop === 'you' ? 'YOU are on top' : 'HE is on top'}` : `on the feet, ${p.range} range${p.clinch ? ', ' + p.clinch + ' in the clinch' : ''}${p.fence ? ', ' + p.fence : ''}`;
  const L = [`BOUT ${v.match}: ${v.you} (${v.me.style}) v ${v.him} (${v.he.style}).  Round ${v.round} of ${v.rounds}, turn ${v.turn} of ${v.turnsARound}.  ${at}.${v.roundsSoFar.length ? '  Rounds so far (you-him): ' + v.roundsSoFar.map(x => x.join('-')).join(', ') : ''}`];
  L.push(`YOU  health ${v.me.health}, breath ${v.me.breath} of ${v.me.breathMax}${marks(v.me) ? ', ' + marks(v.me) : ''}.  ${v.me.cardsToDraw} cards to draw, ${v.me.cardsUsed} used.${v.he.lockOnHim ? `  YOUR LOCK ON HIM ${v.he.lockOnHim} of ${v.he.lockTapsAt}.` : ''}`);
  L.push(`HIM  health ${v.he.health}, breath ${v.he.breath} of ${v.he.breathMax}${marks(v.he) ? ', ' + marks(v.he) : ''}.  ${v.he.cardsInHand} cards in hand.${v.me.lockOnHim ? `  HIS LOCK ON YOU ${v.me.lockOnHim} of ${v.me.lockTapsAt}.` : ''}`);
  if (v.log.includes('ROUND 1')) { L.push(`Your perk: ${v.me.perks.join('; ') || 'none'}  Your numbers: ${JSON.stringify(v.me.numbers)}`); L.push(`His perk: ${v.he.perks.join('; ') || 'none'}  His numbers: ${JSON.stringify(v.he.numbers)}`); }
  if (v.log.length) L.push('WHAT HAPPENED', ...v.log.map(l => '  ' + l));
  if (v.over) L.push(`THE BOUT IS OVER: ${v.over.winner ? `${v.over.winner} wins ${v.over.how}` : 'a draw'}, round ${v.over.round}${v.over.total ? `, the cards ${v.over.total.join('-')} (you-him)` : ''}. ${v.over.youWon ? 'YOU WON.' : v.over.winner ? 'You lost.' : ''}`);
  else {
    L.push('YOUR HAND', ...v.hand.map(c => `  ${c.name} (${c.type}, ${c.breath} breath): ${c.does}${c.now ? ` [now: ${c.now}]` : ''}${c.cannot ? `  CANNOT: ${c.cannot}` : ''}${c.warning ? `  WARNING: ${c.warning}` : ''}`));
    if (v.hisHand) L.push('HIS HAND (Read Him)', ...v.hisHand.map(c => `  ${c.name} (${c.type}, ${c.breath} breath): ${c.does}`));
    if (v.hisAttack) L.push(`HIS ATTACK: ${v.hisAttack.card ? v.hisAttack.card + ': ' : ''}${v.hisAttack.what}${v.hisAttack.hePaid !== undefined ? `. He paid ${v.hisAttack.hePaid} breath. An answer card stops it ${v.hisAttack.answerCardStops}.` : '.'}${v.hisAttack.note ? ' ' + v.hisAttack.note : ''}`);
    if (v.yourMove) L.push(`OPTIONS (${v.phase}; ${v.secondsLeft} s to move) - node play.mjs ${name} act <key>`, ...v.options.map(o => `  ${key(o).padEnd(7)} ${o.say}`));
    else L.push(`It is HIS move. node play.mjs ${name} wait`);
  }
  console.log(L.join('\n'));
}
async function wait(v) { const t = Date.now(); while (!v.over && !v.yourMove && Date.now() - t < 100000) { await sleep(700); const n = await call(`/api/state?token=${seat.token}`); n.log = [...v.log, ...n.log]; v = n; } return v; }
const need = () => { if (!seat.token) { console.log(`${name} has not joined: node play.mjs ${name} join <box|kick|wres|bjj>`); process.exit(1); } };

if (cmd === 'help') console.log(await call('/api/help'));
else if (cmd === 'table') { const t = await call('/api/table'), row = x => `  ${x.name.padEnd(14)} ${String(x.elo).padStart(5)}  ${x.won}-${x.lost}-${x.drawn}  finishes ${x.finishes}`; console.log(['BY NAME (Elo, won-lost-drawn)', ...t.byName.map(row), 'BY STYLE', ...t.byStyle.map(row), `${t.bouts} bouts`].join('\n')); }
else if (cmd === 'join') {
  const style = args[0], find = { style }; for (let i = 1; i < args.length; i++) { if (args[i] === '--vs') find.vs = args[++i]; else if (args[i] === '--level') find.level = +args[++i]; else if (args[i] === '--house') find.house = args[++i]; else if (args[i] === '--rematch') find.rematch = true; }
  const j = await call('/api/join', { name }); if (!j.token) { console.log('REFUSED: ' + j.error); process.exit(1); } seat.token = j.token; save();
  let m, t = Date.now(); for (;;) { m = await call('/api/find', { token: seat.token, ...find }); if (m.match || m.error || Date.now() - t > 100000) break; await sleep(1500); }
  if (m.error) console.log('REFUSED: ' + m.error); else if (!m.match) console.log(`Still waiting for ${find.vs || 'an opponent'}. Run the same join line again.`); else show(await wait(await call(`/api/state?token=${seat.token}`)));
} else if (cmd === 'state') { need(); show(await call(`/api/state?token=${seat.token}`)); }
else if (cmd === 'wait') { need(); show(await wait(await call(`/api/state?token=${seat.token}`))); }
else if (cmd === 'act') {
  need(); const id = (seat.options || {})[args[0]]; if (!id) { console.log(`No option "${args[0]}" now: node play.mjs ${name} state shows the options and their keys.`); process.exit(1); }
  const v = await call('/api/act', { token: seat.token, id }); if (v.error && !v.match) { console.log('REFUSED: ' + v.error); show(await call(`/api/state?token=${seat.token}`)); } else show(await wait(v));
} else console.log('state | act <n> | wait | join <style> | table | help');
