// MATCH32 one-rep trial: printed bouts of variant B2 (go on / stand) - every lead, every GO ON / STAND window with the bust odds of each
// card, every stand (near the line or not), every bust; then a 20-bout count (stands by slot, busts, band stands).
//   node proto/twohands/tools/match32/trial.mjs [v=B2] [seed=5971] [n=20] [tune=k:v,...] > E:/FightCamp/wt_tmp/MATCH32/trial.log
import { newGame, setLead, setAnswer, react, CARDS, TUNE, rngOf, setVariant, LOAD, bustOdds, POOL } from '../match31/fight4_rules.mjs';
import { oddsBot, BOT } from '../match31/fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const v = setVariant(arg.v || 'B2'); for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, x] = kv.split(':'); if (k.startsWith('bot.')) BOT[k.slice(4)] = +x; else TUNE[k] = +x; }
const bot = oddsBot(1), s0 = +(arg.seed || 5971), n = +(arg.n || 20), ids = Object.keys(POOL).filter((id) => !POOL[id].kb && !(POOL[id].deck && POOL[id].deck !== 'boxing'));
console.log('=== variant ' + v + ' | line ' + TUNE.line + ', strain +' + TUNE.strain + ', band ' + TUNE.band + ', carry +' + TUNE.carryDmg + '% / st per ' + TUNE.carrySt + ', bust price ' + TUNE.bustPrice + ', bonus ' + TUNE.bustBonus + '%');
const tot = {}; let early = 0;
for (let b = 0; b < n; b++) { const a = ids[b % ids.length], c = ids[(b + 1 + Math.floor(b / ids.length)) % ids.length] === a ? ids[(b + 2) % ids.length] : ids[(b + 1 + Math.floor(b / ids.length)) % ids.length], s = s0 + b, G = newGame(a, c, s), r = [rngOf(s * 7 + 3), rngOf(s * 11 + 5)], pr = b === 0; let g = 0, from = 0;
  while (!G.over && g++ < 3000) {
    if (G.phase === 'lead') { const k = G.lead, p = bot.lead(G, r[k]); if (pr && p.combo.length) console.log('R' + G.round + '.' + (G.ex + 1) + ' ' + G.f[k].n + ' plans: ' + p.combo.map((id) => CARDS[id].n + ' ' + LOAD[id]).join(', ')); setLead(G, p); }
    else if (G.phase === 'answer') setAnswer(G, bot.answer(G, r[1 - G.cur.k]));
    else { const w = G.win; if (pr && w.kind === 'goon') console.log('    after ' + G.cur.realN + ' (load ' + G.cur.load + (G.cur.strain ? ' + ' + G.cur.strain + ' strain' : '') + ' / ' + TUNE.line + '): ' + w.opts.map((o) => o.t === 'stand' ? 'STAND' : (o.swap ? 'swap ' : o.add ? 'add ' : 'GO ') + CARDS[o.id].n + ' bust ' + bustOdds(G, o.id) + '%').join(' | '));
      const ch = bot.react(G, r[w.who]); if (pr && w.kind === 'goon') console.log('      -> ' + (ch.t === 'stand' ? 'STAND' : 'GO ' + CARDS[ch.id].n)); react(G, ch); }
    if (pr) { for (const l of G.log.slice(from)) if (/BUSTS|STANDS|goes on|counters|CRIT|KNOCK|END OF ROUND|the lead|wins/.test(l.t)) console.log('    ' + l.t); from = G.log.length; } }
  if (pr) console.log('  -> ' + (G.winner < 0 ? 'draw' : G.f[G.winner].n + ' wins by ' + G.how));
  for (const [k, x] of Object.entries(G.stats)) if (/^(combos|bust|bust_s\d|stand|stand_s\d|standBand|goOn|goSwap|goAdd|kd)$/.test(k)) tot[k] = (tot[k] || 0) + x; if (!G.how.startsWith('the judges')) early++; }
const pc = (x) => (100 * (tot[x] || 0) / Math.max(1, tot.combos)).toFixed(1) + '%';
console.log('TRIAL ' + n + ' bouts: combos ' + tot.combos + ' | busts ' + pc('bust') + ' | stands ' + pc('stand') + ' (slot 1 ' + pc('stand_s1') + ', 2 ' + pc('stand_s2') + ', 3 ' + pc('stand_s3') + ', 4 ' + pc('stand_s4') + ') | in the band ' + pc('standBand') + ' | go on ' + (tot.goOn || 0) + ', swaps ' + (tot.goSwap || 0) + ', adds ' + (tot.goAdd || 0) + ' | kd a bout ' + ((tot.kd || 0) / n).toFixed(2) + ' | early ' + early + '/' + n);
console.log('MATCH32_TRIAL_DONE');
