// F2LAYOUT1 (S622): does anything on the fight page lie over anything else, over the two men, or off the frame?
// Opens proto/mmaduel/fight2/web in a headless browser (nothing on a monitor) at real moments of real bouts - found by playing the
// engine here with the page's own opponent and seed, then clicking the same choices in the page - and reads the rectangles off the page.
//   node tools/fight2/layout_check.mjs [--size=1920x1080] [--web=<dir with another copy of the page>] [--shots=<dir>] [--only=a,b] [--list]
// Prints  F2LAYOUT: <states> states, <overlaps> overlaps, <off> off the frame   and leaves with 0 only at 0 and 0.
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { dirname, join, normalize, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), ENG = join(ROOT, 'proto/mmaduel/fight2/engine');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const [VW, VH] = arg('size', '1920x1080').split('x').map(Number), WEB = arg('web', ''), SHOTS = arg('shots', ''), ONLY = arg('only', '').split(',').filter(Boolean);
const eng = f => import(pathToFileURL(join(ENG, f)).href);
const { newFight, act, actor, options, cost } = await eng('fight.mjs'), bots = await eng('bots.mjs'), { makeRng } = await eng('rng.mjs'), { fighter, BUILDS, RULES } = await eng('twohands.mjs'), { stepFirst, blocked } = await eng('fight.mjs'), { TEXT } = await eng('cards_text.mjs');

// ---- the moments: each is looked for at every decision of yours --------------------------------------------------------
const main = s => s.phase === 'main' && s.turn === 'A', ans = s => s.phase === 'answer' && s.turn === 'B', on = (s, w, p) => s.ground && s.ground.top === w && s.ground.place === p;
const some = s => options(s).some(o => o.k === 'card'), feet = s => main(s) && some(s) && !s.ground && !s.clinch;
const STATES = {
  turn_long: s => feet(s) && s.range === 'long', turn_mid: s => feet(s) && s.range === 'mid', turn_close: s => feet(s) && s.range === 'close',
  clinch_mine: s => main(s) && s.clinch === 'A', clinch_his: s => main(s) && s.clinch === 'B',
  ask_punch: s => ans(s) && s.pend.kind === 'punch' && !s.ground, ask_kick: s => ans(s) && s.pend.kind === 'kick', ask_takedown: s => ans(s) && s.pend.kind === 'shot' && options(s).length > 3,
  ask_hold: s => ans(s) && s.pend.kind === 'hold' && s.f.A.lock > 0 && options(s).length > 1, ask_pass: s => ans(s) && s.pend.kind === 'pass' && options(s).length > 2, ask_getup: s => ans(s) && s.pend.kind === 'escape' && options(s).length > 2, ask_feint: s => ans(s) && s.pend.kind === 'feint' && options(s).length > 1,
  under_lock: s => main(s) && s.ground && s.ground.top === 'B' && s.f.A.lock > 1, under_side: s => main(s) && on(s, 'B', 'side'), under_mount: s => main(s) && on(s, 'B', 'mount'),
  top_guard: s => main(s) && on(s, 'A', 'guard'), top_side: s => main(s) && on(s, 'A', 'side'), top_mount: s => main(s) && on(s, 'A', 'mount'), top_back: s => main(s) && on(s, 'A', 'mount'),
  pick_throw: s => s.phase === 'pick' && s.turn === 'A' && s.pend.kind === 'throw', pick_card: s => s.phase === 'pick' && s.turn === 'A' && s.pend.kind !== 'throw' && s.pend.from.length > 3,
  nothing: s => main(s) && !some(s) && s.f.A.hand.length > 0, his_hand: s => main(s) && s.f.A.reading && s.f.B.hand.length > 1, step_card: s => feet(s) && s.f.A.hand.filter(c => blocked(s, 'A', c) === null && stepFirst(s, 'A', c)).length > 1, ask_counter: s => ans(s) && options(s).length > 4 && options(s).some(o => o.k === 'counter'), loadw: s => feet(s) && !!s.f.B.load && s.f.A.held.length === 3, my_load: s => feet(s) && !!s.f.A.load && s.f.A.loadAt !== s.round * 100 + s.n, junk: s => main(s) && s.f.A.dead + s.f.A.wind + (s.f.A.rock || 0) > 2, ask_low: s => ans(s) && s.pend.kind === 'punch' && s.f.A.breath < 2,
  big_hand: s => main(s) && s.f.A.hand.length >= 6, marks: s => main(s) && s.f.A.dead + s.f.A.wind > 1 && s.f.B.dead + s.f.B.wind > 0, long_turn: s => main(s) && s.f.A.t.cards >= 7,
  round_end: s => main(s) && s.round === 2 && s.f.A.t.cards === 0 && s.n < 3, bout_end: s => !!s.over, bout_end_ko: s => !!s.over && s.over.how === 'ko' && s.over.w === 'A' && !s.ground,
  card_first: s => feet(s) && s.f.A.hand.length >= 5, card_last: s => main(s) && s.ground && s.f.A.hand.length >= 5,
  card_up: s => feet(s) && s.range === 'mid' && s.f.A.hand.length >= 5, log_open: s => feet(s) && s.n > 4 };
const FIVE = process.argv.includes('--five'), T5 = await eng('twodecks.mjs');   // TEST 5's two men
const HOVER = { loadw: .3,  card_up: .5, card_first: 0, card_last: .999, big_hand: .5 }, ORDER = Object.keys(STATES);
// no test deck holds a card that takes the back: the mount, with the place changed on the page
const PATCH = { top_back: () => { const f = window.f2; f.s.ground.place = 'back'; const p = f.scene.place({ ground: { top: 'A', place: 'back' } }); if (f.draw) f.draw(); return p; } };
function seek(want) {
  const left = new Set(want), out = {}, K = ['box', 'wres', 'kick', 'bjj'];
  for (let seed = 1; left.size && seed < 900; seed++) {
    const me = K[seed % 4], him = K[(seed % 4 + 1 + (seed >> 2) % 3) % 4], my = makeRng(seed * 31), rng = makeRng(seed ^ 0x55aa), picks = [];
    const rare = seed > 300 ? ['read-him', 'read-him', 'patience', 'patience', 'kick-off-the-jab', 'switch-the-attack'] : [];   // the choosing cards are in no starting deck
    const k5 = seed % 2 ? 'striker' : 'grappler', s = FIVE ? newFight({ A: T5.mma(k5, 'You'), B: T5.mma(T5.rival(k5), T5.MEN[T5.rival(k5)].name, true), seed, rules: T5.RULES5, first: 'A' }) : newFight({ A: { ...fighter(me, BUILDS[me], 'You'), deck: [...fighter(me).deck, ...rare] }, B: fighter(him, BUILDS[him], 'Blake'), seed, rules: RULES });
    const look = () => { for (const k of left) if (seed > ORDER.indexOf(k) % 9 && STATES[k](s)) { left.delete(k); out[k] = { me: FIVE ? k5 : me, him, seed, rare: rare.length ? 1 : 0, picks: picks.map(p => ({ ...p })) }; } };
    for (let n = 0; n < 400; n++) {
      if (s.over) { look(); break; }
      if (actor(s) === 'B') { act(s, FIVE ? T5.keepsWord(s, 'B', bots.novice(s, rng)) : bots.novice(s, rng)); continue; }
      const o = options(s); if (s.phase === 'answer' && o.length === 1) { act(s, { k: 'take' }); continue; }
      look(); const p = my.int(5) ? bots.quick(s, my) : o[my.int(o.length)]; picks.push(p); act(s, p);
    }
  }
  if (left.size) console.log('never reached:', [...left].join(', '));
  return out;
}

// ---- the page server (127.0.0.1, a free port) and the browser -----------------------------------------------------------
const TYPE = { '.svg': 'image/svg+xml', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' }, PAGE = '/proto/mmaduel/fight2/web/';
export function serve() {
  const srv = http.createServer((q, r) => {
    const p = normalize(decodeURIComponent(q.url.split('?')[0])).replace(/\\/g, '/'), f = WEB && p.startsWith(PAGE) ? join(WEB, p.slice(PAGE.length)) : join(ROOT, p);
    if (p.includes('..') || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': TYPE[extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(readFileSync(f));
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok({ srv, url: 'http://127.0.0.1:' + srv.address().port + PAGE + 'index.html' })));
}
export async function browser() {   // the Playwright that is on this PC: the node one, or the one inside Python's
  let pw; try { pw = await import('playwright'); } catch (e) { const d = execFileSync('python', ['-c', 'import playwright,os;print(os.path.dirname(playwright.__file__))'], { windowsHide: true }).toString().trim(); pw = await import(pathToFileURL(join(d, 'driver/package/index.mjs')).href); }
  return (pw.chromium || pw.default.chromium).launch({ channel: 'msedge', headless: true, args: ['--mute-audio'] });
}
export async function goTo(page, url, st) {   // the same bout, the same choices, up to the moment
  await page.goto(url + '?go=1&fast=1&mind=novice&me=' + st.me + '&him=' + st.him + '&seed=' + st.seed + (st.rare ? '&rare=1' : ''));
  for (const p of st.picks) { await page.waitForFunction(() => window.f2 && window.f2.U.live, null, { timeout: 60000 }); await page.evaluate(o => window.f2.choose(o), p); }
  await page.waitForFunction(() => window.f2 && (window.f2.U.live || window.f2done), null, { timeout: 60000 });
}

// ---- the rectangles, in the frame's own 1920 x 1080 ---------------------------------------------------------------------
export async function read(page) {
  return page.evaluate(async () => {
    const fr = document.querySelector('#frame').getBoundingClientRect(), k = 1920 / fr.width, box = r => [(r.left - fr.left) * k, (r.top - fr.top) * k, (r.right - fr.left) * k, (r.bottom - fr.top) * k];
    const seen = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 2 && r.height > 2 && c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0.05; };
    const SEL = '.man,.holo,.mid,#round,#order,#stand,.lk,#log,#wholelog,#his,#chain,#acts button,#top button,#ask,.opt,#pick,#pickbar,#pick .card,#pick button,#hand .card,#nomove,#piles,#handt,#loadw,#held,#plan,#next,.fin h1,.fin h2,.en,.el,.et,.rnds,.er,.why,.fin .bt button,#tip';
    const fin = document.querySelector('.scr.fin'), els = [...(fin || document).querySelectorAll(SEL)].filter(seen), C = els.map((e, i) => ({ i, n: (e.id ? '#' + e.id : '.' + e.className.split(' ').slice(0, 2).join('.')) + (e.dataset.o ? ':' + e.dataset.o : e.dataset.sys ? ':' + e.dataset.sys : e.dataset.id ? ':' + e.dataset.id : ''), r: box(e.getBoundingClientRect()), hand: !!e.closest('#hand'), up: e.matches('.up'), in: els.map((o, j) => (o !== e && o.contains(e) ? j : -1)).filter(j => j >= 0),
      cut: (e.matches('button,#nomove,#ask,#pickbar,.man,#tip,.et,.rnds,.er,.why') && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2)) }));
    // the men: the opaque part of the pictures shown now, looked at for two seconds (they walk about while they wait)
    const { menBoxes } = await import('/proto/mmaduel/web/stage_art.mjs'), M = {}, add = (n, b) => { const o = M[n]; M[n] = o ? [Math.min(o[0], b[0]), Math.min(o[1], b[1]), Math.max(o[2], b[2]), Math.max(o[3], b[3])] : b; };
    const alpha = im => { const S = 240, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, S, S); const d = x.getImageData(0, 0, S, S).data; let a = S, b = S, e = 0, f = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) if (d[(j * S + i) * 4 + 3] > 40) { a = Math.min(a, i); b = Math.min(b, j); e = Math.max(e, i + 1); f = Math.max(f, j + 1); } return e ? [a / S, b / S, e / S, f / S] : null; };
    const place = (im, f) => { const r = im.getBoundingClientRect(); return box({ left: r.right - f[2] * r.width, right: r.right - f[0] * r.width, top: r.top + f[1] * r.height, bottom: r.top + f[3] * r.height }); };   // the ring is mirrored
    // the long waiting take: every step of the walk, not only the two seconds watched (a foot came down into the question, S622)
    const art = window.f2 && window.f2.scene.art, W = art && art.waitP;
    if (W && W.files.length > 10 && !document.querySelector('#stage').classList.contains('gnd')) for (let i = 0; i < W.files.length; i += 5) { const im = new Image(); im.src = art.url('anim', W.files[i]); await im.decode().catch(() => {}); const b = menBoxes(im), a = document.querySelector('#aimg'); if (b) for (const n of ['red', 'blue']) add(n, place(a, b[n].slice(0, 4).map(v => v / 480))); }
    for (let t = 0; t < 10; t++) {
      const q = s => document.querySelector(s), ok = im => im && im.complete && im.naturalWidth && seen(im);
      if (q('#stage').classList.contains('gnd')) { const g = q('#gimg'); if (ok(g)) add('men', place(g, alpha(g))); }
      else { const a = q('#aimg'); if (ok(a)) { const b = !a.classList.contains('wide') && menBoxes(a); if (b) for (const n of ['red', 'blue']) add(n, place(a, b[n].slice(0, 4).map(v => v / 480))); else { const f = alpha(a); if (f) add('men', place(a, f)); } }
        for (const [n, s] of [['blue', '#layb'], ['red', '#layr']]) { const l = q(s); if (ok(l)) { const f = alpha(l); if (f) add(n, place(l, f)); } } }
      await new Promise(r => setTimeout(r, 200));
    }
    const w = document.documentElement;
    if (fin) { for (const k in M) delete M[k]; M.none = [0, 0, 0, 0]; }   // the end of a fight is a whole screen: no men, no hud behind it to keep clear of
    return { C, M, page: [fr.left, fr.top, fr.right - w.clientWidth, fr.bottom - w.clientHeight] };
  });
}
export function judge({ C, M, page }) {
  const hit = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 2 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 2, over = [], off = [];
  for (const a of C) for (const b of C) if (a.i < b.i && !a.in.includes(b.i) && !b.in.includes(a.i) && hit(a.r, b.r) && !(a.hand && b.hand && (a.up || b.up))) over.push(a.n + ' x ' + b.n);   // the card that stands up may lean over its neighbours in the hand
  for (const a of C) for (const [n, r] of Object.entries(M)) if (hit(a.r, r)) over.push(a.n + ' over ' + (n === 'men' ? 'the men' : n === 'blue' ? 'your man' : 'his man'));
  for (const a of C) { if (a.r[0] < -1 || a.r[1] < -1 || a.r[2] > 1921 || a.r[3] > 1081) off.push(a.n); else if (a.cut) off.push(a.n + ' (its words are cut)'); }
  for (const [n, r] of Object.entries(M)) if (r[0] < -1 || r[1] < -1 || r[2] > 1921 || r[3] > 1081) off.push(n);
  if (!Object.keys(M).length) off.push('no men in the picture');
  if (page[0] < -1 || page[1] < -1 || page[2] > 1 || page[3] > 1) off.push('the frame itself');
  return { over, off };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const want = Object.keys(STATES).filter(k => !ONLY.length || ONLY.includes(k)), found = seek(want);
  if (process.argv.includes('--list')) { console.log(JSON.stringify(found)); process.exit(0); }
  const { srv, url } = await serve(), B = await browser(); if (SHOTS) mkdirSync(SHOTS, { recursive: true });
  const todo = want.filter(k => found[k]), rows = {}; let nO = want.length - todo.length, over = 0, off = 0;
  const work = async () => {
    const page = await B.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: VW < 1000 ? 2 : 1 });
    for (let k; (k = todo.shift());) {
      try {
        await goTo(page, url, found[k]); await page.waitForTimeout(700);
        if (PATCH[k]) { await page.evaluate(PATCH[k]); await page.waitForTimeout(900); }   // the camera moves there first
        if (k === 'log_open') { const b = await page.$('#wholelog'); if (b) await b.click(); }
        if (k in HOVER) { const c = await page.$$('#hand .card'); await c[Math.floor(c.length * HOVER[k])].hover({ force: true }); await page.waitForTimeout(350); }
        const got = await read(page), j = judge(got); rows[k] = j; over += j.over.length; off += j.off.length;
        if (SHOTS) await page.screenshot({ path: join(SHOTS, k + '.png') });
        console.log(k.padEnd(13), j.over.length, 'overlaps', j.off.length, 'off', Object.entries(got.M).map(([n, r]) => n + ' ' + r.map(Math.round).join(',')).join(' | '), [...j.over, ...j.off.map(x => 'OFF ' + x)].slice(0, 14).join('; '));
      } catch (e) { nO++; console.log(k, 'FAILED', e.message.split('\n')[0]); }
    }
    await page.close();
  };
  await Promise.all([work(), work(), work()]); await B.close(); srv.close();
  console.log('F2LAYOUT: ' + Object.keys(rows).length + ' states, ' + over + ' overlaps, ' + off + ' off the frame' + (nO ? ', ' + nO + ' states not read' : ''));
  process.exit(over || off || nO ? 1 : 0);
}
