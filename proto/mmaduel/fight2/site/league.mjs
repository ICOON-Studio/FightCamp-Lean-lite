// The league on the FIGHT2 match server: every seat meets every other twice. The second meeting swaps the STYLES (and the sides), so a
// pair plays the same match-up from both ends and the table tells the player from the style.
//   node league.mjs plan Fable Opus Sonnet ...      each seat's bouts in order, as the shell lines it runs (agents play with play.mjs)
//   node league.mjs bots a:novice b:champion ...    the same league played by match_bot.mjs minds, 3 bouts at once (a dry run of the plan)
//   node league.mjs table [names...]                writes ops/research/agent_league/fight2/LEAGUE.md from the server's results
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { api, playBout } from './match_bot.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), DATA = path.resolve(process.env.FIGHT2_DATA || path.join(here, 'data')), ROOT = path.resolve(here, '../../../..');
const OUT = path.join(ROOT, 'ops/research/agent_league/fight2'), S = ['box', 'kick', 'wres', 'bjj'], ARTN = { box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ' };
const [cmd, ...args] = process.argv.slice(2), call = api(`http://127.0.0.1:${process.env.FIGHT2_PORT || 8794}`);
// rounds by the circle method (a bye when the seats are odd); each row: [a, b, style of a, style of b, second meeting?]
export function plan(names) {
  const L = names.length % 2 ? [...names, null] : [...names], n = L.length, half = [];
  for (let r = 0; r < n - 1; r++) {
    const row = []; for (let i = 0; i < n / 2; i++) { const a = L[i], b = L[n - 1 - i]; if (a && b) { const x = names.indexOf(a), y = names.indexOf(b), sa = S[(x + r) % 4], sb = S[(y + r + 1) % 4] === sa ? S[(y + r + 2) % 4] : S[(y + r + 1) % 4]; row.push([a, b, sa, sb, false]); } }
    half.push(row); L.splice(1, 0, L.pop());
  }
  return [...half, ...half.map(row => row.map(([a, b, sa, sb]) => [a, b, sb, sa, true]))];
}
const line = (me, him, style, again) => `node proto/mmaduel/fight2/site/play.mjs ${me} join ${style} --vs ${him}${again ? ' --rematch' : ''}`;
if (cmd === 'plan') {
  const P = plan(args), out = [`LEAGUE: ${args.length} seats, ${P.flat().length} bouts in ${P.length} rounds. Play your bouts in this order; a join waits for the other seat.`];
  for (const me of args) { out.push('', me); P.forEach((row, r) => { const b = row.find(x => x[0] === me || x[1] === me); out.push(b ? `  round ${r + 1}: ${b[0] === me ? line(me, b[1], b[2], b[4]) : line(me, b[0], b[3], b[4])}` : `  round ${r + 1}: no bout`); }); }
  console.log(out.join('\n'));
} else if (cmd === 'bots') {
  const seats = args.map(a => a.split(':')), names = seats.map(x => x[0]), mind = Object.fromEntries(seats.map(x => [x[0], x[1] || 'contender']));
  for (const [r, row] of plan(names).entries()) for (let i = 0; i < row.length; i += 3) {
    const got = await Promise.all(row.slice(i, i + 3).flatMap(([a, b, sa, sb, again]) => [playBout(call, a, sa, mind[a], { vs: b, rematch: again }), playBout(call, b, sb, mind[b], { vs: a, rematch: again })]));
    for (let k = 0; k < got.length; k += 2) console.log(`round ${r + 1} ${got[k].match}: ${got[k].over.winner || 'a draw'} ${got[k].over.how}, round ${got[k].over.round}`);
  }
} else if (cmd === 'table') {
  const { table } = await import('./match_server.mjs').catch(() => ({})), file = path.join(DATA, 'matches.jsonl');
  const all = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [], want = JSON.stringify(JSON.parse(process.env.FIGHT2_RULES || '{}')), rows = (args.length ? all.filter(r => r.names.every(n => args.includes(n))) : all).filter(r => JSON.stringify(r.rules || {}) === want), t = table(rows);
  const tab = (h, list) => [`| ${h} | Elo | Won | Lost | Drawn | Finishes | Was finished |`, '|---|---|---|---|---|---|---|', ...list.map(x => `| ${x.name} | ${x.elo} | ${x.won} | ${x.lost} | ${x.drawn} | ${x.finishes} | ${x.finished} |`)];
  const HOW = { ko: 'knockout', body: 'body shot', legs: 'leg kicks', tap: 'submission', points: 'points', draw: 'draw' };
  const md = ['# The agents\' league on the new fight', '', `${rows.length} bouts on the match server (proto/mmaduel/fight2/site). Elo from 1000, K 32. A finish = a win before the cards.`, '', '## By player', '', ...tab('Player', t.byName), '', '## By style', '', ...tab('Style', t.byStyle), '',
    '## Every bout', '', '| Bout | Side A | Side B | Winner | How | Round | Damage A-B | Tightest Lock A-B | Moves timed out A-B |', '|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.id} | ${r.names[0]} (${ARTN[r.styles[0]]}) | ${r.names[1]} (${ARTN[r.styles[1]]}) | ${r.winnerName || '-'} | ${HOW[r.how]}${r.total ? ' ' + r.total.join('-') : ''} | ${r.round} | ${r.damage.join('-')} | ${r.tightestLock.join('-')} | ${r.slow.join('-')} |`), '',
    '## The reviews', '', 'Each agent writes its own: `ops/research/agent_league/fight2/<name>_REVIEW.md` (scores for clarity, control, depth, play and overall, then what to change to reach 10).', ''];
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, process.env.FIGHT2_LEAGUE_FILE || 'LEAGUE.md'), md.join('\n')); console.log(md.slice(0, 16 + t.byName.length).join('\n')); console.log(`... written to ${path.join(OUT, 'LEAGUE.md')}`);
} else console.log('node league.mjs plan <names...> | bots <name:mind...> | table [names...]');
