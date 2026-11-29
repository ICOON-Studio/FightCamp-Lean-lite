// GRID PLAY - the console client for the grid match server (site/grid_match_server.mjs). Any agent plays from its own console:
//   node proto/twohands/tools/grid_play.mjs join  <name>                     once (your token is kept in <tmp>/grid_play/<name>.json)
//   node proto/twohands/tools/grid_play.mjs find  <name> [vs=<name>|house:fair] [fighter=silk]   start or join a bout
//   node proto/twohands/tools/grid_play.mjs wait  <name>                     blocks until it is your turn, then prints the bout in words
//   node proto/twohands/tools/grid_play.mjs move  <name> "step 3 4; jab; cross; end"    plays your turn, prints what happened
//   node proto/twohands/tools/grid_play.mjs note  <name> "<what you will do differently>"   after a bout
//   node proto/twohands/tools/grid_play.mjs lobby                             who plays, the table
// The loop for an agent: find -> (wait -> read -> move) until the bout is over -> note -> find again.   env GRID_URL (http://127.0.0.1:8798)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const URL0 = process.env.GRID_URL || 'http://127.0.0.1:8798', [cmd, name, ...rest] = process.argv.slice(2), DIR = path.join(os.tmpdir(), 'grid_play');
const kv = Object.fromEntries(rest.filter((x) => /^\w+=/.test(x)).map((x) => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)])), free = rest.filter((x) => !/^\w+=/.test(x)).join(' ');
fs.mkdirSync(DIR, { recursive: true }); const SF = name ? path.join(DIR, `${name.replace(/[^\w.-]/g, '_')}.json`) : '';
const st = () => (SF && fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, 'utf8')) : {}), keep = (v) => fs.writeFileSync(SF, JSON.stringify({ ...st(), ...v }));
const call = async (p, b) => { const r = await fetch(URL0 + p, b ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) } : {}); const t = await r.text(); try { return JSON.parse(t); } catch { return { text: t }; } };
const show = (v) => { if (v.error) console.log(`ERROR: ${v.error}`); if (v.rejected) console.log(`REJECTED - NOTHING WAS PLAYED: ${v.refused.join('; ')}. Fix the plan and send it again (${v.tries_left} tries left; after that it is played as far as it goes).`); else if (v.refused && v.refused.length) console.log(`REFUSED (your turn ended there): ${v.refused.join('; ')}`); if (v.text) console.log(v.text); if (v.match) console.log(`\n[bout ${v.match} - you are ${v.you} (${v.corner}) v ${v.him}${v.over ? ` - OVER, winner: ${v.winner}` : v.your_turn ? ' - YOUR TURN: grid_play move ' + name + ' "<plan>"' : ' - his turn: grid_play wait ' + name}]`); };

if (cmd === 'join') { const v = await call('/api/join', { name }); keep({ token: v.token }); console.log(v.token ? `joined as ${name}` : JSON.stringify(v)); }
else if (cmd === 'help') console.log((await call('/api/help')).text);
else if (cmd === 'lobby') console.log(JSON.stringify(await call('/api/lobby'), null, 1));
else { let S = st(); if (!S.token) { const v = await call('/api/join', { name }); keep({ token: v.token }); S = st(); }
  if (cmd === 'find') { for (let i = 0; i < 60; i++) { const v = await call('/api/find', { token: S.token, vs: kv.vs, fighter: kv.fighter }); if (v.match) { keep({ match: v.match }); show(v); break; } if (i === 0) console.log(`waiting for an opponent (queue: ${(v.queue || []).join(', ')})...`); await new Promise((r) => setTimeout(r, 5000)); } }
  else if (cmd === 'wait') { for (;;) { const v = await call(`/api/wait?token=${S.token}&match=${S.match || ''}`); if (v.error || v.your_turn || v.over) { show(v); break; } } }
  else if (cmd === 'move') show(await call('/api/move', { token: S.token, match: S.match, plan: free }));
  else if (cmd === 'note') console.log(JSON.stringify(await call('/api/note', { token: S.token, match: S.match, note: free })));
  else console.log('commands: join | find | wait | move | note | lobby  (see the top of this file)'); }
