// MMCPLAY1 (our code): a chat seat with NO shell plays the Mixed Martial Cards demo's rules one decision per message.
// Same shape as ops/Tools/play_by_message.mjs (Puncher's chance): this driver is the seat's hands - it sends what
// play_cli.mjs shows, reads ONE play line back, plays it, sends the result. After the last bout: the report.
//   node play_by_message.mjs <seat> <dir> [via=dola|test] [bouts=AllRounderKicker:match-4:41,Combos+D:LegDecimator+D:42]
// Resumable: <dir>/driver.json; run the same command again. Everything said is in <dir>/driver.log.
// Ends with DRIVER DONE <seat> or DRIVER STALLED <seat> <why>.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const [seat, dirArg, ...rest] = process.argv.slice(2);
const arg = Object.fromEntries(rest.filter((a) => a.includes('=')).map((a) => a.split('=')));
if (!seat || !dirArg) { console.log('usage: play_by_message.mjs <seat> <dir> [via=dola|test] [bouts=deck:opp:seed,...]'); process.exit(2); }
const DIR = path.resolve(dirArg), VIA = arg.via || 'dola', SEAT = seat.toUpperCase();
const BOUTS = (arg.bouts || 'AllRounderKicker:match-4:41,Combos+D:LegDecimator+D:42').split(',').map((b) => { const [deck, opp, seed] = b.split(':'); return { deck, opp, seed }; });
fs.mkdirSync(DIR, { recursive: true });
const LOG = path.join(DIR, 'driver.log'), STATE = path.join(DIR, 'driver.json');
const log = (s) => fs.appendFileSync(LOG, `[${new Date().toISOString().slice(11, 19)}] ${s}\n`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const st = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : { bout: 0, phase: 'intro', n: 0, plays: 0 };
const save = () => fs.writeFileSync(STATE, JSON.stringify(st));
const stall = (why) => { log('STALLED ' + why); console.log(`DRIVER STALLED ${seat} ${why}`); process.exit(1); };
const cli = (...a) => { const r = spawnSync(process.execPath, [path.join(HERE, 'play_cli.mjs'), ...a], { cwd: HERE, encoding: 'utf8', timeout: 600000 }); return { out: (r.stdout || '').trim(), code: r.status }; };
const boutFile = (i) => path.join(DIR, `b${i + 1}.json`);
const OPPNAME = (o) => (o.startsWith('match-') ? 'their campaign opponent ' + o : 'their AI with the ' + o + ' deck');

// ---- Dola: her desktop app through ops/Tools/cici/cici.py (as the S558-S577 playtests did)
async function dolaAsk(text, want, maxMin) {
  const tag = `[message ${++st.n} of this playtest]`, f = path.join(DIR, `msg_${String(st.n).padStart(3, '0')}.txt`), tr = path.join(DIR, 'transcript.txt');
  fs.writeFileSync(f, `${text}\n\n${tag}`);
  const r = spawnSync('python', ['ops/Tools/cici/cici.py', 'send', ...(st.dolaChat ? [] : ['--new']), '--file', f, '--wait', '150', '--out', tr], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  log('dola send: ' + String(r.stdout || r.stderr || '').trim().split('\n').slice(-1)[0].slice(0, 160)); st.dolaChat = 1; save();
  const vis = path.join(DIR, 'visible.txt'), ui = /^(Show More|Show Less|Today \d.*|Yesterday.*|Chat|Create Videos|Create Images|Writing|Homework|Translate)$/;
  const clean = (s) => s.split(/\r?\n/).filter((l) => !ui.test(l.trim())).join('\n').trim();
  const after = () => { let all = ''; try { all = fs.readFileSync(vis, 'utf8'); } catch {} const i = all.lastIndexOf(tag); return i >= 0 ? clean(all.slice(i + tag.length)) : ''; };
  const lastBlock = () => { let all = ''; try { all = fs.readFileSync(tr, 'utf8'); } catch {} return clean(all.split('----- MESSAGE BREAK -----').pop() || ''); };
  const reread = (whole) => { spawnSync('python', ['ops/Tools/cici/cici.py', 'read', '--visible-only', '--out', vis], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
    if (whole) spawnSync('python', ['ops/Tools/cici/cici.py', 'read', '--out', tr], { cwd: ROOT, encoding: 'utf8', timeout: 180000 }); };
  const long = !/Answer with ONE line/.test(text.slice(-400));
  for (const t0 = Date.now(); ;) {
    reread(long); let reply = after(); if (long && !(reply && want(reply)) && want(lastBlock())) reply = lastBlock();
    if (reply && want(reply)) { await sleep(6000); reread(long); const again = long && want(lastBlock()) && lastBlock().length > after().length ? lastBlock() : after(); return again && want(again) ? again : reply; }
    if (Date.now() - t0 > maxMin * 60000) { if (reply) return reply; stall('no usable reply from dola in ' + maxMin + ' min'); }
    await sleep(15000);
  }
}
// via=test: a fixed answer (proves the driver end to end in seconds)
async function testAsk(full) { st.n++; fs.appendFileSync(path.join(DIR, 'sent.txt'), `\n=== ${st.n} ===\n${full}\n`);
  return /NOW WRITE YOUR REPORT/.test(full.slice(-1500)) ? 'x'.repeat(1600) + '\nREPORT END' : st.n % 3 ? 'PLAY 2\nWHY: test' : 'PASS\nWHY: test'; }
const ask = VIA === 'test' ? testAsk : dolaAsk;

function parsePlay(reply) {
  const lines = reply.split(/\r?\n/).map((l) => l.replace(/[`*>]/g, ' ').trim());
  for (let i = lines.length - 1; i >= 0; i--) { const m = lines[i].match(/^\W*play\s*[:#]?\s*(\d+)\b/i); if (m) return m[1]; if (/^\W*pass\W*$/i.test(lines[i])) return 'pass'; }
  return null;
}
const FORM = 'Answer with ONE line: PLAY <number from the list>   (or the one word: PASS)\nand ONE line starting WHY: . Nothing else.';

const PRIMER = fs.readFileSync(path.join(HERE, 'PRIMER.md'), 'utf8');
let carry = '';
if (st.phase === 'intro') { carry = `You are ${seat[0].toUpperCase() + seat.slice(1)}. This is a PLAYTEST of another studio's card fighting game (Mixed Martial Cards, demo), played on ITS OWN rules, so we can learn from how it is built. You have no shell, so you play BY MESSAGE: I am your hands. I send you what the game shows, you answer with one play, I play it and send you what happened. ${BOUTS.length} bouts, played to win. Do not write the report until I ask for it after the last bout.\n\n${PRIMER}\n`; st.phase = 'bout'; save(); }
while (st.phase === 'bout' && st.bout < BOUTS.length) {
  const b = BOUTS[st.bout], f = boutFile(st.bout);
  let shown;
  if (!fs.existsSync(f)) { shown = cli('new', f, `deck=${b.deck}`, `opp=${b.opp}`, `seed=${b.seed}`).out; log(`bout ${st.bout + 1} new: ${b.deck} v ${b.opp} seed ${b.seed}`); }
  else shown = '(the bout goes on)\n' + cli('show', f).out;
  let msg = `${carry}\n=== BOUT ${st.bout + 1} of ${BOUTS.length}: your deck ${b.deck}, against ${OPPNAME(b.opp)} ===\n${shown}\n\n${FORM}`; carry = '';
  for (;;) {
    if (/BOUT OVER/.test(shown)) { carry = `THE END OF BOUT ${st.bout + 1}:\n${shown}\n`; break; }
    const reply = await ask(msg, (r) => !!parsePlay(r), 12);
    const play = parsePlay(reply); if (!play) stall('no play line in the reply');
    const why = (reply.split(/\r?\n/).find((l) => /^\W*why\b/i.test(l.trim())) || '').trim();
    const r = cli('play', f, play); st.plays++; save();
    log(`b${st.bout + 1} ${play} | ${why.slice(0, 200)} | code ${r.code}`);
    fs.appendFileSync(path.join(DIR, `b${st.bout + 1}.why.txt`), `${play}  ${why}\n`);
    shown = r.out;
    msg = r.code === 2 ? `${r.out}\nThat number is not in the list. Nothing was played; choose again from the list above.\n\n${FORM}` : `${r.out}\n\n${FORM}`;
  }
  st.bout++; save();
}
if (st.phase === 'bout') { st.phase = 'report'; save(); }
if (st.phase === 'report') {
  const logs = BOUTS.map((b, i) => `--- BOUT ${i + 1} (${b.deck} v ${b.opp}) ---\n` + (fs.existsSync(boutFile(i) + '.log.txt') ? fs.readFileSync(boutFile(i) + '.log.txt', 'utf8').split('\n').filter((l) => /last turn|BOUT OVER|^> /.test(l)).join('\n') : '')).join('\n');
  const msg = `${carry}\nALL ${BOUTS.length} BOUTS ARE OVER. For your memory, every turn as it was played:\n\n${logs}\n\nNOW WRITE YOUR REPORT, MMCPLAY1_${SEAT}.md, as ONE message, in this order:\n1. FUN, DEPTH, CLARITY: a score 1-10 each, one line of why each, tied to a turn you played.\n2. THE STRUCTURE: for each of these, does it make decisions interesting or dead, and which turn showed it: the initiative; the three answer windows (prediction / reaction / surprise); long range; create distance; the feint mode; the clinch door; the exchange that gets dearer the longer it runs.\n3. BUGS you saw in their game (or 'none seen').\n4. BUILD: 1-10 as a game you would play again, and the one thing that would raise it most.\n5. UP TO THREE IDEAS for PUNCHER'S CHANCE (our boxing card game, described in the primer) taken from their structure: each with the problem in our game it solves and how it would work in ours.\nEnd the message with the line: REPORT END`;
  const reply = await ask(msg, (r) => r.length > 1200 && /REPORT END/i.test(r), 25);
  fs.mkdirSync(path.join(ROOT, 'ops/research/mmcplay1'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, `ops/research/mmcplay1/MMCPLAY1_${SEAT}.md`), `# MMCPLAY1 - ${seat} (played by message, ops/research/mmc_harness/play_by_message.mjs, S577)\n\n${reply}\n`);
  log('report saved, ' + reply.length + ' chars'); st.phase = 'done'; save();
}
log('DONE'); console.log(`DRIVER DONE ${seat} plays=${st.plays} dir=${DIR}`);
