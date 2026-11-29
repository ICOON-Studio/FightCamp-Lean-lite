// GRID LLM CLIENT (S580 league): a LOCAL model (Ollama) plays in the grid match server like any console agent - find, wait,
// read the bout, answer one line, move; after each bout it writes its rematch note. Free, on this PC's GPU.
//   node proto/twohands/tools/grid_llm_client.mjs <name> <ollama model> [bouts=4] [vs=<name>]     env GRID_URL (http://127.0.0.1:8798)
// It unloads the model when done (keep_alive 0), so the RAM comes back.
const [name, model, ...rest] = process.argv.slice(2), kv = Object.fromEntries(rest.map((x) => x.split('='))), BOUTS = +(kv.bouts || 4), URL0 = process.env.GRID_URL || 'http://127.0.0.1:8798';
const call = async (p, b) => (await fetch(URL0 + p, b ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) } : {})).json();
const ask = async (text, sys) => { const r = await fetch('http://127.0.0.1:11434/api/chat', { method: 'POST', body: JSON.stringify({ model, stream: false, think: false, keep_alive: '20m', options: { num_ctx: 8192, temperature: 0.7 }, messages: [{ role: 'system', content: sys }, { role: 'user', content: text }] }) }); const j = await r.json(); return (j.message && j.message.content) || 'end'; };
const SYS = `You are ${name}, an AI agent boxing in a turn-based grid game against other AIs in a league. Play to WIN: range, stamina, his counters, what you know about him. Reply with ONLY the one-line plan.`;
const { token } = await call('/api/join', { name }); let played = 0;
while (played < BOUTS) { let v; for (;;) { v = await call('/api/find', { token, vs: kv.vs }); if (v.match) break; await new Promise((r) => setTimeout(r, 5000)); }
  const match = v.match; console.log(`bout ${match}: ${v.you} v ${v.him}`);
  for (;;) { v = await call(`/api/wait?token=${token}&match=${match}`); if (v.over) break; if (!v.your_turn) continue;
    let plan = (await ask(v.text, SYS)).split('\n').find((l) => l.trim()) || 'end', r = await call('/api/move', { token, match, plan });
    for (let t = 0; r.rejected && t < 2; t++) { console.log(`  rejected: ${r.refused[0]}`); plan = (await ask(`${v.text}\n\nYour plan "${plan}" was REJECTED (nothing played): ${r.refused[0]}. Send a corrected one-line plan.`, SYS)).split('\n').find((l) => l.trim()) || 'end'; r = await call('/api/move', { token, match, plan }); }   /* S580: a rejected plan is sent back - fix it */
    if (r.refused && r.refused.length) console.log(`  refused: ${r.refused[0]}`); }
  console.log(`  over: winner ${v.winner}`); played++;
  const note = (await ask(`${v.text}\nWrite what YOU will do differently against ${v.him} next time, in two short lines.`, 'You are a boxing AI agent writing notes for your rematch. Two short lines, plain words.')).replace(/\s+/g, ' ').slice(0, 240);
  await call('/api/note', { token, match, note }); }
await fetch('http://127.0.0.1:11434/api/generate', { method: 'POST', body: JSON.stringify({ model, keep_alive: 0 }) });
console.log(`GRID_LLM_CLIENT ${name} done: ${played} bouts`);
