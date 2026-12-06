// LIMB_PAGE (S577, owner: "playtest it with ziva" - the ropes row on limb.html): play the PAGE itself (limb.html, script your
// fighter) step by step from a shell, in a headless Edge that stays open between commands (nothing opens on a monitor).
// A seat looks (a screenshot + every word on the screen), clicks what a player would click (by its words), and rolls.
//   node proto/twohands/tools/limb_page.mjs start <dir> [me=<fighter>] [him=<fighter>] [seed=<n>]
//   node proto/twohands/tools/limb_page.mjs look  <dir>            -> <dir>/look_<n>.png + the screen in words
//   node proto/twohands/tools/limb_page.mjs click <dir> "<words>"  -> clicks the visible button/option with those words (a card by its name, e.g. "jab"; "slot 2" = your action 2), then look
//   node proto/twohands/tools/limb_page.mjs plan  <dir>            -> steps through the exchanges of the last roll to your next plan
//   node proto/twohands/tools/limb_page.mjs hover <dir> "<words>"  -> its tooltip
//   node proto/twohands/tools/limb_page.mjs stop  <dir>
// (page server: http://127.0.0.1:8797, python proto/cardgame/serve.py 8797 twohands)
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const [cmd, dir, ...rest] = process.argv.slice(2), arg = Object.fromEntries(rest.filter((x) => /^[a-z]+=/.test(x)).map((x) => x.split('=')));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
if (!cmd || !dir) { console.log('usage: limb_page.mjs start|look|click|hover|stop <dir> [...]'); process.exit(2); }
fs.mkdirSync(dir, { recursive: true });
const SF = path.join(dir, 'page_state.json'), st = fs.existsSync(SF) ? JSON.parse(fs.readFileSync(SF, 'utf8')) : {};
const save = () => fs.writeFileSync(SF, JSON.stringify(st));

if (cmd === 'stop') { if (st.pid) try { execFileSync('taskkill', ['/T', '/F', '/PID', String(st.pid)], { stdio: 'ignore' }); } catch (e) {} st.pid = 0; save(); console.log('STOPPED'); process.exit(0); }
if (cmd === 'start') {
  if (st.pid) try { execFileSync('taskkill', ['/T', '/F', '/PID', String(st.pid)], { stdio: 'ignore' }); } catch (e) {}
  const port = 9400 + Math.floor(Math.random() * 400), prof = path.resolve(dir, 'edge_profile');
  const q = new URLSearchParams({ ...(arg.me ? { me: arg.me } : {}), ...(arg.him ? { him: arg.him } : {}), seed: arg.seed || '7' }).toString();
  const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--disable-sync', '--disable-features=msImplicitSignin,msEdgeSyncConsent,msSignInFre', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--window-size=1920,1080', `http://127.0.0.1:8797/limb.html?${q}`], { stdio: 'ignore', detached: true, windowsHide: true });
  edge.unref(); Object.assign(st, { pid: edge.pid, port, n: 0 }); save(); await sleep(3000);
}

let ws, seq = 0; const wait = {};
async function connect() { for (let i = 0; i < 50; i++) { try { const l = await (await fetch(`http://127.0.0.1:${st.port}/json/list`)).json(); const pg = l.find((t) => t.type === 'page' && /limb\.html/.test(t.url));   /* only the game's tab (S577: a fresh profile opened an Edge sign-in page first) */ if (pg) return pg.webSocketDebuggerUrl; } catch (e) {} await sleep(200); } throw new Error('no Edge running - run start first'); }
const send = (method, params = {}) => new Promise((ok, no) => { const id = ++seq; wait[id] = (m) => (m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result.value; };
// the clickable things a player sees, in screen order, with their words
const ITEMS = `[...document.querySelectorAll('.parts button, .opt, .slot[data-i], #roll, #new, label')].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden' && !e.querySelector('select'))`;   /* the fighter pickers: choose at start (me= him=) */
async function look() {
  st.n = (st.n || 0) + 1; save();
  const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 } }); const f = path.resolve(dir, `look_${st.n}.png`); fs.writeFileSync(f, Buffer.from(r.data, 'base64'));
  const t = await ev(`(() => { const T = (s) => { const e = document.querySelector(s); return e && e.offsetParent ? e.innerText.replace(/\\n+/g, ' | ').trim() : ''; };
    const items = ${ITEMS}.map((e) => (e.classList.contains('off') ? '[greyed] ' : e.classList.contains('on') ? '[chosen] ' : '') + e.innerText.replace(/\\s+/g, ' ').trim() + (e.title ? '  {tooltip: ' + e.title.slice(0, 160) + '}' : ''));
    return ['TOP: ' + T('header') + ' ' + (document.getElementById('rd') ? document.getElementById('rd').textContent + ' · ' + document.getElementById('jd').textContent : ''),
      'RANGE: ' + [...document.querySelectorAll('#ring > *')].map((d) => (d.classList.contains('at') ? '[' + d.textContent.trim() + ']' : d.textContent.trim())).join(' '),
      'YOU: ' + T('#pY'), 'HIM: ' + T('#pH'), 'YOUR ACTIONS: ' + T('#sY'), 'HIS ACTIONS: ' + T('#sH'), 'RESULT: ' + T('#res') + ' ' + T('#over'),
      'LOG (newest first): ' + (document.getElementById('log') ? document.getElementById('log').innerText.split('\\n').slice(0, 14).join(' | ') : ''),
      'CLICKABLE: ' + items.join(' || ')].join('\\n'); })()`);
  console.log(`SCREENSHOT ${f}\n${t}`);
}
try {
  ws = new WebSocket(await connect()); await new Promise((ok) => { ws.onopen = ok; });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && wait[m.id]) { wait[m.id](m); delete wait[m.id]; } };
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  if (cmd === 'click' || cmd === 'hover') {
    const words = rest.filter((x) => !/^[a-z]+=/.test(x)).join(' ').toLowerCase().trim();
    const got = await ev(`(() => { const w = ${JSON.stringify(words)}, it = ${ITEMS}, norm = (e) => e.innerText.replace(/\\s+/g, ' ').trim().toLowerCase();
      const sq = (t) => t.replace(/[^a-z0-9]/g, ''), sl = /^slot ([0-9])$/.exec(w);   /* S577: 'slot 2' = your action 2 (a bare '2' matched '2 dmg'); words match with spaces and signs ignored */
      const e = sl ? document.querySelector('.slot[data-i="' + (+sl[1] - 1) + '"]') : it.find((x) => sq(norm(x)) === sq(w)) || it.find((x) => x.classList.contains('opt') && x.querySelector('.n') && sq(x.querySelector('.n').innerText.toLowerCase()) === sq(w)) || it.find((x) => sq(norm(x)).includes(sq(w))); if (!e) return 'NOT FOUND: no visible button with the words "' + w + '"';
      if (${JSON.stringify(cmd)} === 'hover') return 'TOOLTIP: ' + (e.title || '(none)');
      if (e.classList.contains('off')) return 'GREYED: "' + norm(e) + '" cannot be chosen now' + (e.title ? ' - ' + e.title : '');
      const inp = e.tagName === 'LABEL' ? e.querySelector('input') || document.getElementById(e.htmlFor) : null; if (inp && inp.disabled) return 'GREYED: "' + norm(e) + '"';
      e.click(); return 'CLICKED: ' + norm(e); })()`);
    console.log(got); await sleep(700);
  }
  if (cmd === 'plan') console.log('PLAN: ' + await ev(`(async () => { const b = document.getElementById('roll'); for (let i = 0; i < 6 && b.textContent.trim() !== 'ROLL'; i++) { b.click(); await new Promise((r) => setTimeout(r, 400)); } return b.textContent.trim() === 'ROLL' ? 'ready - set your 2 actions' : 'the bout is over'; })()`));   /* S577: step through the reveal to the next plan */
  if (cmd !== 'hover') await look();
} catch (e) { console.log('LIMB_PAGE FAIL ' + e.message); process.exitCode = 1; } finally { try { ws && ws.close(); } catch (e) {} }
