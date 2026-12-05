// RTMIX3 helper: print one bout's events (no jabs) for x v y bots. node docs/rtmix3/trace.mjs x={json} y={json} [bot=..] [tune=..] [seed=..] [max=80]
import { D, FIGHTERS } from '../../proto/twohands/rt/rt_data.mjs';
import { newGame, step } from '../../proto/twohands/rt/rt_rules.mjs';
import { makeBot, BOT } from '../../proto/twohands/rt/rt_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map(a => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]));
if (arg.tune) for (const kv of arg.tune.split(',')) { const [path, v] = kv.split(':'), ks = path.split('.'); let o = ks[0] === 'F' ? (ks.shift(), FIGHTERS) : D; while (ks.length > 1) o = o[ks.shift()]; o[ks[0].replace(/!$/, '')] = +v; }
if (arg.bot) Object.assign(BOT, JSON.parse(arg.bot));
const seed = +(arg.seed || 77), ox = JSON.parse(arg.x || '{}'), oy = JSON.parse(arg.y || '{}');
const s = newGame(seed, arg.a || 'boxer', arg.b || 'counter'), X = makeBot(ox.kind || 'reader', { seed, ...ox }), Y = makeBot(oy.kind || 'reader', { seed: seed + 1, ...oy });
let lines = 0, g = 0; const max = +(arg.max || 80);
while (!s.over && g++ < 20000) { step(s, [X(s, 0), Y(s, 1)]);
  for (const e of s.ev) if (e.type !== 'jab' && e.type !== 'stance' && lines++ < max) console.log(JSON.stringify(e), 'stam', s.f[0].stam.toFixed(0), s.f[1].stam.toFixed(0), 'blk', s.f[0].block, s.f[1].block); }
console.log('over', JSON.stringify(s.over), 'card', s.f[0].card, s.f[1].card, 'feints', s.f[0].n.feint, s.f[1].n.feint);
