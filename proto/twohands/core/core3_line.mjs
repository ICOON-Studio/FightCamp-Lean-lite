// CORE v3 (S585): one fixed LINE against the fair bot, read from the log - why does a line that never thinks win?
//   node proto/twohands/core/core3_line.mjs [line=turtle] [n=10] [seed=7] [N=90] [tune=...] [log=1]
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange, POOL, CARDS, TUNE, shapeLine, rngOf } from './core3_rules.mjs';
import { fairPlan, LINES, BOT } from './core3_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('bot.')) { BOT[k.slice(4)] = +v; continue; } if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
if (arg.N) BOT.N = +arg.N;
const L = arg.line || 'turtle', n = +(arg.n || 10), seed = +(arg.seed || 7), ids = Object.keys(POOL), T = { bot: {}, line: {} }, add = (o, k, v = 1) => { o[k] = (o[k] || 0) + v; };
let w = 0, m = 0, i = 0; const how = {}, per = {};
for (const a of ids) for (const b of ids) for (let j = 0; j < n; j++) { const s = seed * 5000 + i++, k = j % 2, G = newGame(k ? b : a, k ? a : b, s), r = rngOf(s * 7 + 3), nm = [G.f[0].n, G.f[1].n]; let h = 0;
  while (!G.over && h++ < 120) { const plans = [0, 1].map((q) => (q === k ? LINES[L](G, q) : fairPlan(G, q, r))); const sh = plans.map(shapeLine), one = (o) => { const x = Math.floor(r() * o.length); return o.map((v, y) => (y === x ? v : null)); };
    plans[1 - k] = fairPlan(G, 1 - k, r, { mine: sh[1 - k], his: one(sh[k]), base: plans[1 - k] }); for (const id of plans[1 - k].flat()) add(T.bot, 'card_' + id); exchange(G, plans); }
  const res = G.winner === k ? 1 : G.winner < 0 ? 0.5 : 0; w += res; m++; add(how, `${G.winner === k ? 'LINE' : G.winner < 0 ? 'draw' : 'bot'} ${G.how}`); const lf = G.f[k].id; per[lf] ||= [0, 0]; per[lf][0] += res; per[lf][1]++;
  for (const l of G.log) { let x; const who = (name) => (name === nm[k] ? T.line : T.bot);
    if ((x = l.t.match(/^(\w+): (.+) lands (\d+) to the (\w+)$/))) { add(who(x[1]), 'landed'); add(who(x[1]), 'dmg_' + x[4], +x[3]); }
    else if ((x = l.t.match(/^(\w+)'s guard takes/))) add(who(x[1]), 'blocks'); else if ((x = l.t.match(/^GUARD BREAK: (\w+)/))) add(who(x[1]), 'broken');
    else if ((x = l.t.match(/^(\w+): .+ falls short/))) add(who(x[1]), 'short'); else if ((x = l.t.match(/^KNOCKDOWN: (\w+)'s counter/))) add(who(x[1]), 'kd'); else if ((x = l.t.match(/^KNOCKDOWN: (\w+) walked onto/))) add(who(x[1]), 'kdTaken'); }
  if (arg.log && j === 0 && a === 'silk' && b === 'iron') console.log(G.log.map((l) => `  R${l.r}.${l.x} ${l.t}`).join('\n')); }
const pb = (v) => ((v || 0) / m).toFixed(1);
console.log(`LINE ${L} v the fair bot (N=${BOT.N}, tune ${arg.tune || '-'}): wins ${Math.round((100 * w) / m)}% of ${m}; as ${Object.entries(per).map(([id, [a, b]]) => `${id} ${Math.round((100 * a) / b)}%`).join(', ')}`);
console.log(`  how: ${Object.entries(how).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')}`);
for (const [nm, t] of Object.entries(T)) console.log(`  ${nm.padEnd(4)} a bout: landed ${pb(t.landed)}, damage head ${pb(t.dmg_head)} body ${pb(t.dmg_body)}, blocked his ${pb(t.blocks)}, guard broken ${pb(t.broken)}, fell short ${pb(t.short)}, knockdowns by counter ${pb(t.kd)}, put down by a heavy punch ${pb(t.kdTaken)}`);
console.log(`  the bot's cards a bout: ${Object.entries(T.bot).filter(([k]) => k.startsWith('card_')).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k.slice(5)} ${pb(v)}`).join(', ')}`);
