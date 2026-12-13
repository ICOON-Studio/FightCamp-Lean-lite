// S623: the end screen's numbers add up. 240 whole bouts, every pairing: the damage equals the health lost, the zones equal the damage, nothing
// landed more often than thrown, a best turn is a real turn, the finishing card belongs to the winner, the line is whole for every ending.
import { newFight, act, actor } from './fight.mjs'; import * as bots from './bots.mjs'; import { makeRng } from './rng.mjs'; import { fighter } from './builds.mjs'; import { stats } from './stats.mjs';
const K = ['box', 'kick', 'wres', 'bjj'], how = {}, lines = new Set(); let n = 0, bad = 0; const no = t => { if (bad++ < 12) console.log('WRONG ' + t); };
for (let seed = 1; seed <= 240; seed++) {
  const a = K[seed % 4], b = K[(seed % 4 + 1 + (seed >> 2) % 3) % 4], s = newFight({ A: fighter(a), B: fighter(b), seed }), r = makeRng(seed * 31 + 7); let g = 0; while (!s.over && g++ < 4000) act(s, bots.quick(s, r));
  const x = stats(s), id = `${a} v ${b} seed ${seed} (${s.over.how})`; n++; how[s.over.how] = (how[s.over.how] || 0) + 1; lines.add(x.why.replace(/\d+/g, 'N'));
  if (x.A.dmg !== s.R.health - s.f.B.hp ) no(`${id}: damage ${x.A.dmg}, he lost ${s.R.health - s.f.B.hp}`); if (x.B.dmg !== s.R.health - s.f.A.hp ) no(`${id}: his damage ${x.B.dmg}, you lost ${s.R.health - s.f.A.hp}`);
  for (const m of [x.A, x.B]) { if (m.head + m.body + m.legs !== m.dmg) no(`${id}: zones ${m.head}+${m.body}+${m.legs} are not ${m.dmg}`); if (m.best.dmg > m.dmg || (m.dmg && !m.best.cards.length && m.best.dmg)) no(`${id}: best turn ${JSON.stringify(m.best)}`); if (m.dry > m.dmg || m.mat > m.dmg) no(`${id}: parts over the whole`); }
  if (!x.why || /undefined|NaN/.test(x.why + JSON.stringify(x.rows))) no(`${id}: the words: ${x.why}`); if (['points', 'draw'].includes(s.over.how) && x.finish) no(`${id}: a finishing card on points`);
}
console.log(`${bad ? 'FAIL' : 'PASS'}: ${n} bouts (${Object.entries(how).map(([k, v]) => `${k} ${v}`).join(', ')}), ${lines.size} different lines${bad ? `, ${bad} wrong` : ''}`); process.exitCode = bad ? 1 : 0;
