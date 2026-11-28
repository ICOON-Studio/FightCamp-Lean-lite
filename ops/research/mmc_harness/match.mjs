// MMCPLAY1 (our code): their AI v their AI, N bouts, one line per turn, counts at the end.
// Usage: node match.mjs [bouts=20] [out.json] [--quiet]   (needs `node extract.mjs` once)
// Offline: no network, no Steam, nothing saved (save functions are stubs; we check the save folders did not change).
import fs from 'node:fs';
import path from 'node:path';
import * as E from './engine.mjs';
import { linkLine, allLinks, boutStats } from './report.mjs';

const N = +(process.argv[2] || 20), OUT = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : undefined, QUIET = process.argv.includes('--quiet');
const WATCH = [process.env.APPDATA + '/MixedMartialCards-demo', process.env.APPDATA + '/MixedMartialCards-shared', 'E:/SteamLibrary/steamapps/common/Mixed Martial Cards Demo'];
const stamp = () => { const m = {}; const walk = (d) => { let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch { return; } for (const e of es) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { const st = fs.statSync(p); m[p] = st.size + ':' + st.mtimeMs; } } }; WATCH.forEach(walk); return m; };
const before = stamp();

const decks = process.env.DECKS ? process.env.DECKS.split(',') : E.deckNames();
const say = console.log; const all = [];
for (let b = 0; b < N; b++) {
  const d1 = decks[b % decks.length], d2 = decks[Math.floor(b / decks.length) % decks.length];
  const comms = E.makeComms();
  const g = E.makeGame({ deck1: d1, deck2: d2, name1: 'Red', name2: 'Blue', ai1: 'hard', ai2: 'hard' });
  console.log = () => {}; console.warn = () => {};
  await E.startGame(comms, g);
  let printed = 0;
  for (let i = 0; i < 20000 && !g.winner; i++) {
    await E.tick(comms, g); await E.advance(200);
    if (!QUIET) { const ls = allLinks(g); for (; printed < ls.length; printed++) { const x = ls[printed]; say(linkLine(g, x.link, { prefix: `b${b + 1} R${x.round} E${x.ex + 1} ` })); } }
  }
  console.log = say;
  const s = boutStats(g); s.decks = [d1, d2]; all.push(s);
  say(`== bout ${b + 1}: Red(${d1}) v Blue(${d2}) -> ${s.winner || 'none'} | ${s.how} | rounds ${s.rounds} | hp ${s.hp.join('-')} | turns ${s.links} in ${s.exchanges} exchanges`);
}

// totals
const sum = (f) => all.reduce((a, s) => a + f(s), 0);
const T = { bouts: all.length, links: sum((s) => s.links), exchanges: sum((s) => s.exchanges), kept: sum((s) => s.kept), lost: sum((s) => s.lost), attacks: sum((s) => s.attacks), longRange: sum((s) => s.longRange), feints: sum((s) => s.feints), feintBitten: sum((s) => s.feintBitten), feintCalled: sum((s) => s.feintCalled), createDistance: sum((s) => s.createDistance), clinchOrGrapple: sum((s) => s.clinchOrGrapple), grappleLinks: sum((s) => s.grappleLinks) };
const merge = (k) => { const o = {}; for (const s of all) for (const [a, v] of Object.entries(s[k])) o[a] = (o[a] || 0) + v; return o; };
T.windows = merge('windows'); T.linksWithAnswer = merge('linksWithAnswer'); T.modes = merge('modes'); T.reasons = merge('reasons'); T.cards = merge('cards');
T.how = {}; for (const s of all) T.how[s.how] = (T.how[s.how] || 0) + 1;
T.hpDamage = sum((s) => s.hpDamage); T.hhpDamage = sum((s) => s.hhpDamage); T.damagingLinks = sum((s) => s.damagingLinks); T.distanceCards = merge('distanceCards');
T.wins = {}; for (const s of all) { const d = s.winner === 'Red' ? s.decks[0] : s.winner === 'Blue' ? s.decks[1] : 'none'; T.wins[d] = (T.wins[d] || 0) + 1; }
const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '-');
say('\n== TOTALS over ' + T.bouts + ' bouts');
say(`turns ${T.links} (${(T.links / T.bouts).toFixed(1)} a bout) in ${T.exchanges} exchanges (${(T.links / T.exchanges).toFixed(2)} turns an exchange)`);
say(`initiative: kept ${pct(T.kept, T.links)} of turns, changed hands ${pct(T.lost, T.links)}`);
say(`answer windows used (share of turns with at least one card there): predict ${pct(T.linksWithAnswer.predict, T.links)}, react ${pct(T.linksWithAnswer.react, T.links)}, surprise ${pct(T.linksWithAnswer.surprise, T.links)}, no answer ${pct(T.linksWithAnswer.none, T.links)}`);
say(`attacks ${T.attacks}: long range ${pct(T.longRange, T.attacks)}; modes ${JSON.stringify(T.modes)}`);
say(`damage: ${pct(T.damagingLinks, T.links)} of turns hurt someone; ${(T.hpDamage / T.bouts).toFixed(0)} HP + ${(T.hhpDamage / T.bouts).toFixed(0)} head HP a bout`);
say(`distance / clinch cards played: ${JSON.stringify(T.distanceCards)}`);
say(`feints ${T.feints}: bitten ${T.feintBitten}, called ${T.feintCalled}`);
say(`create distance ${T.createDistance} turns (${pct(T.createDistance, T.links)}); clinch/grappling entries ${T.clinchOrGrapple}, grappling turns ${T.grappleLinks}`);
say('why the initiative went where it went: ' + JSON.stringify(Object.fromEntries(Object.entries(T.reasons).sort((a, b) => b[1] - a[1]))));
say('results: ' + JSON.stringify(T.how) + ' wins by deck: ' + JSON.stringify(T.wins));
const after = stamp(); const changed = Object.keys({ ...before, ...after }).filter((k) => before[k] !== after[k]);
say(`save/install check: ${changed.length} files changed under ${WATCH.length} watched folders` + (changed.length ? ': ' + changed.slice(0, 5).join(', ') : ''));
if (OUT) fs.writeFileSync(OUT, JSON.stringify({ totals: T, bouts: all, savesChanged: changed }, null, 1));
