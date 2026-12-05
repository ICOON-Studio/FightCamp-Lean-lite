// RTMIX3 helper: one pair of fighters, both readers (bot={json} defaults, tune=...), a bout's averages a side. node docs/rtmix3/pairwhy.mjs a=boxer b=counter [bot=..] [tune=..] [n=200]
import { D, FIGHTERS } from '../../proto/twohands/rt/rt_data.mjs';
import { newGame, step } from '../../proto/twohands/rt/rt_rules.mjs';
import { makeBot, BOT } from '../../proto/twohands/rt/rt_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')));
if (arg.tune) for (const kv of arg.tune.split(',')) { const [path, v] = kv.split(':'), ks = path.split('.'); let o = ks[0] === 'F' ? (ks.shift(), FIGHTERS) : D; while (ks.length > 1) o = o[ks.shift()]; o[ks[0].replace(/!$/, '')] = +v; }
if (arg.bot) Object.assign(BOT, JSON.parse(arg.bot));
const n = +(arg.n || 200), A = arg.a || 'boxer', Bk = arg.b || 'counter';
const Z = () => ({ win: 0, stop: 0, wind: 0, head: 0, body: 0, clean: 0, onT: 0, late: 0, evd: 0, dmgOut: 0, headDmgOut: 0, bodyDmgOut: 0, jab: 0, kd: 0, card: 0, stam: 0, tk: 0, feint: 0 });
const T = [Z(), Z()];
for (let k = 0; k < n; k++) { const seed = 9000 + k * 7919, sw = k % 2, s = newGame(seed, sw ? Bk : A, sw ? A : Bk), bots = [makeBot('reader', { seed }), makeBot('reader', { seed: seed + 1 })];
  const who = side => T[(side ^ sw)]; let g = 0;
  while (!s.over && g++ < 20000) { step(s, [bots[0](s, 0), bots[1](s, 1)]);
    for (const e of s.ev) { if (e.who < 0) continue; const m = who(e.who), ot = who(1 - e.who);
      if (e.type === 'windup') { m.wind++; m[D.punches[e.id].h]++; } else if (e.type === 'clean') { m.clean++; m.dmgOut += e.dmg; m[e.h + 'DmgOut'] += e.dmg; }
      else if (e.type === 'blocked') { if (e.late) ot.late++; else ot.onT++; ot.dmgOut += e.dmg; ot[D.punches[e.id].h + 'DmgOut'] += e.dmg; }
      else if (e.type === 'evaded') ot.evd++; else if (e.type === 'jab') m.jab++; else if (e.type === 'knockdown') ot.kd++; else if (e.type === 'feint') m.feint++; } 
    if (s.phase === 'fight') for (const f of s.f) { const m = who(f.side); m.stam += f.stam; m.tk++; } }
  const w = who(s.over.winner); w.win++; if (s.over.how === 'stopped') w.stop++; for (const f of s.f) who(f.side).card += f.card; }
for (const [i, nm] of [[0, FIGHTERS[A].name], [1, FIGHTERS[Bk].name]]) { const m = T[i], p = x => (m[x] / n).toFixed(1);
  console.log(nm + ': win ' + (100 * m.win / n).toFixed(1) + '% (stop ' + (100 * m.stop / n).toFixed(1) + ') | wind-ups ' + p('wind') + ' head ' + p('head') + ' body ' + p('body') + ' | his punches: clean ' + p('clean') + ' in time ' + p('onT') + ' late ' + p('late') + ' evaded ' + p('evd') + ' | dmg out ' + p('dmgOut') + ' (head ' + p('headDmgOut') + ' body ' + p('bodyDmgOut') + ') jabs ' + p('jab') + ' feints ' + p('feint') + ' kd given ' + p('kd') + ' card ' + p('card') + ' stam ' + (m.stam / m.tk).toFixed(1)); }
