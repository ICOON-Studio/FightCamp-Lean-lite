
import { TUNE, rngOf, newGame, setLead, setAnswer, react, POOL } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_rules.mjs';
import { oddsBot, LINES, BOT } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_bots.mjs';
import { bout } from 'file:///E:/FightCamp/Lean/proto/twohands/core/fight4m_sim.mjs';
const tune = process.argv[2] || ''; for (const kv of tune.split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +v; else if (k.includes('.')) { const [id, f] = k.split('.'); POOL[id].a[f] = +v; } else TUNE[k] = +v; }
const [L, me, him, s] = [process.argv[3], process.argv[4], process.argv[5], +process.argv[6]];
const G = bout(me, him, s, [LINES[L], oddsBot()]);
console.log(G.log.filter(l => !l.note || l.step || /caught|jam|steps/.test(l.t)).map(l => 'R' + l.r + '.' + l.x + ' [' + l.pos + ' d' + l.d + '] ' + l.t + '  ' + l.s.map(x => x.join('/')).join(' | ')).join('\n'));
console.log('WINNER', G.winner, G.how);
