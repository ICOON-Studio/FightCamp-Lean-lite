// RINGCLICK1 CHECK - the click-the-men page (ringclick.html) played headless through the page's OWN functions
// (ringclick_ui.js: the same calls the clicks make). Bouts against the house bot run to their end with no error, and every
// click path is used at least once with success. page=1 also serves the page and loads it in headless Chrome / Edge
// (docs/ringclick1/shots.py, Playwright): no console error, a bout to its end, the four screenshots.
//   node proto/twohands/tools/ringclick_check.mjs [bouts=6] [page=1]
import * as M from '../ringclick_ui.js';
import { spawnSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const arg = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const used = {}, PATHS = ['him:head', 'him:body', 'floor:in', 'floor:back', 'floor:sideL', 'floor:sideR', 'preview', 'self:guard', 'slot:swap', 'slot:remove', 'hand:add', 'play',
  'his:turn', 'ans:self:head', 'ans:self:body', 'ans:floor:back', 'ans:him:trade', 'ans:slip', 'ans:roll', 'ans:clinch', 'ans:list', 'ans:play', 'react'];
const ok = (k, v) => { if (v !== null && v !== undefined && v !== false) used[k] = (used[k] || 0) + 1; return v; };
let fails = 0; const fail = (m) => { fails++; console.log('FAIL ' + m); };
const S = M.S, n = +(arg.bouts || 6), res = []; let hisN = 0, myN = 0;
for (let b = 0; b < n; b++) { const foe = Object.keys(M.FOES)[b % 3]; M.newBout(foe, 1000 + b); const G = S.G; let t = 0;
  try {
    while (!G.over && t++ < 600) {
      if (M.myLead()) { const r = myN++ % 7;
        if (r === 1) ok('floor:in', M.clickFloor('in')); if (r === 3) ok('floor:sideL', M.clickFloor('sideL')); if (r === 5) ok('floor:sideR', M.clickFloor('sideR'));
        ok('preview', M.previewStep('back'));
        ok('him:head', M.clickHim('head'));
        if (r === 4) { const o = M.options('body').find((x) => x.legal); if (o) ok('hand:add', M.addCard(o.id)); } else ok('him:body', M.clickHim(t % 2 ? 'body' : 'head'));
        if (r === 0) ok('floor:back', M.clickFloor('back'));
        const ps = S.strip.findIndex((x) => x.t === 'punch');
        if (ps >= 0) { const alt = M.options(S.strip[ps].zone, ps).find((o) => o.legal && o.id !== S.strip[ps].id); if (alt) { S.pick = ps; ok('slot:swap', M.swapSlot(ps, alt.id)); } }
        if (r === 2 && S.strip.length > 1) { ok('slot:remove', M.removeSlot(S.strip.length - 1)); }
        if (r === 6) ok('self:guard', M.clickSelf('head') === 'guard up' ? 1 : null);
        let out = M.playTurn(); if (!out) { const why = S.msg; S.strip = []; S.guard = 0; out = M.playTurn(); if (!out) throw new Error('an empty turn would not play: ' + why + ' / ' + S.msg); }
        ok('play', out); }
      else if (G.phase === 'lead') { ok('his:turn', M.hisTurn()); }
      else if (M.hisLead()) { ok('ans:list', M.answerOptions().length ? 1 : null); const r = hisN++ % 8;
        const pick = [() => ok('ans:self:head', M.clickSelf('head')), () => ok('ans:self:body', M.clickSelf('body')), () => ok('ans:floor:back', M.clickFloor('back')), () => ok('ans:him:trade', M.clickHim(t % 2 ? 'head' : 'body')),
          () => ok('ans:slip', M.button('slip')), () => ok('ans:roll', M.button('roll')), () => ok('ans:clinch', M.button('clinch')), () => M.pickAnswer({ t: 'none' })][r];
        pick(); ok('ans:play', M.playAnswer()); }
      else if (M.myReact()) { const o = M.reactOptions(); ok('react', M.pickReact(o[t % o.length])); }
      else throw new Error('stuck in phase ' + G.phase); }
    if (!G.over) fail('bout ' + b + ' did not end in 600 steps');
    res.push(foe + ': ' + (G.winner === 0 ? 'you win' : G.winner === 1 ? 'he wins' : 'draw') + ' by ' + G.how + ', round ' + G.round + ', cards ' + G.score.join('-'));
  } catch (e) { fail('bout ' + b + ' threw: ' + (e.stack || e)); } }
for (const r of res) console.log('  ' + r);
const miss = PATHS.filter((p) => !used[p]); if (miss.length) fail('click paths never used with success: ' + miss.join(', '));
console.log('paths used: ' + PATHS.map((p) => p + ' ' + (used[p] || 0)).join(', '));
const lines = ['ringclick.html', 'ringclick_ui.js', 'tools/ringclick_check.mjs'].map((f) => [f, fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').split('\n').length]);
for (const [f, l] of lines) if (l > 500) fail(f + ' has ' + l + ' lines (500 at most)');
if (arg.page) { const root = fileURLToPath(new URL('..', import.meta.url)), types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.css': 'text/css' };
  const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); });
  await new Promise((ok2) => srv.listen(0, '127.0.0.1', ok2)); const port = srv.address().port;
  const py = await new Promise((done) => { import('node:child_process').then(({ spawn }) => { const c = spawn('python', ['docs/ringclick1/shots.py', String(port)], { cwd: path.join(root, '..', '..') }); let o = ''; c.stdout.on('data', (d) => (o += d)); c.stderr.on('data', (d) => (o += d)); c.on('close', (code) => done({ code, o })); }); });
  srv.close(); const last = py.o.trim().split('\n').pop(); let j = null; try { j = JSON.parse(last); } catch { fail('page check gave no result: ' + py.o.slice(-600)); }
  if (j) { if (j.errors.length) fail('page console errors: ' + j.errors.slice(0, 5).join(' | ')); if (!j.over) fail('the page bout did not reach its end'); console.log('page: loaded, ' + j.errors.length + ' console errors, bout over by ' + j.how); } }
console.log(fails ? 'RINGCLICK1_CHECK FAIL (' + fails + ')' : 'RINGCLICK1_CHECK PASS bouts=' + n + ' paths=' + PATHS.length + (arg.page ? ' page=1' : ''));
process.exit(fails ? 1 : 0);
