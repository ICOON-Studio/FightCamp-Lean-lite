// NARRATE1: make the narrator's voice files with Ludo speech presets (PAID: 1 credit a line). Skips a file already on disk;
// the request id makes a re-run of the same words return Ludo's job instead of charging again.
// node ops/previews/s597_narrate1/make_voice.mjs [dry=1] [jobs=4]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto'; import { execFileSync, execFile } from 'node:child_process';
import { BANK, CAST } from '../../../proto/twohands/narrate4.js';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => x.split('='))), DIR = 'proto/twohands/snd/voice', TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'narrate1_'));
fs.mkdirSync(DIR, { recursive: true });
const todo = []; for (const [key, lines] of Object.entries(BANK)) lines.forEach((text, i) => { const f = path.join(DIR, key + '_' + (i + 1) + '.ogg'); if (!fs.existsSync(f)) todo.push({ key, i, text, f, who: key.startsWith('an_') ? CAST.an : CAST.pbp }); });
console.log('lines to make', todo.length); if (arg.dry) process.exit(0);
const run = (cmd, a) => new Promise((res) => execFile(cmd, a, { shell: true, timeout: 240000, maxBuffer: 1 << 24 }, (e, so, se) => res({ e, so, se })));
let ok = 0, fail = 0;
async function one(t) { const id = 'narrate1-' + t.key + '-' + t.i + '-' + crypto.createHash('sha1').update(t.who.voice + t.who.delivery + t.text).digest('hex').slice(0, 8), name = t.key + '_' + (t.i + 1);
  const q = (s) => '"' + s.replace(/"/g, '\\"') + '"';
  const r = await run('npx', ['-y', '@ludoai/cli', 'audio', 'speech-preset', '--text', q(t.text), '--voice-preset-id', q(t.who.voice), '--delivery', q(t.who.delivery), '--language', 'English', '--request-id', id, '--max-credits', '1', '--name', name, '--out', q(TMP), '--json', '--quiet']);
  let j = null; try { j = JSON.parse(r.so); } catch {}
  const src = j && j.files && j.files[0] ? (j.files[0].absolute_path || j.files[0].path) : null;
  if (!src || !fs.existsSync(src)) { fail++; console.log('FAIL', name, (r.se || r.so || '').slice(0, 300)); return; }
  const c = await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', q(src), '-ac', '1', '-ar', '48000', '-c:a', 'libvorbis', '-q:a', '5', q(t.f)]);
  if (c.e) { fail++; console.log('FFMPEG FAIL', name, c.se); return; } ok++; console.log('made', name, JSON.stringify(t.text)); }
const jobs = +(arg.jobs || 4), q = todo.slice(0, +(arg.limit || todo.length)); await Promise.all(Array.from({ length: jobs }, async () => { while (q.length) await one(q.shift()); }));
const have = {}; for (const f of fs.readdirSync(DIR)) { const m = /^(.*)_(\d+)\.ogg$/.exec(f); if (m) have[m[1]] = Math.max(have[m[1]] || 0, +m[2]); }
fs.writeFileSync(path.join(DIR, 'voice.json'), JSON.stringify({ cast: CAST, have }, null, 1));
fs.rmSync(TMP, { recursive: true, force: true }); console.log('made', ok, 'failed', fail, 'keys with files', Object.keys(have).length);
