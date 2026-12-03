// TURNAP3 page smoke (S596): (1) the page module plays 9+ bouts (random player, house bot), every helper the page calls;
// (2) the page's own inline script runs in node against a stub DOM and plays bouts by clicking its buttons.
//   node ops/research/turnap3/page_smoke.mjs [over=fd]
import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url'; import os from 'node:os';
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../../..'), PAGE = path.join(ROOT, 'proto/twohands');
const M = await import(url.pathToFileURL(path.join(PAGE, 'turnap_page.mjs')).href);
for (const over of [{}, { faceDown: 1 }]) { let bouts = 0, dec = 0, stacks = 0, groups = new Set(), notesN = 0;
  for (const [a, b] of [['silk', 'iron'], ['iron', 'ghost'], ['ghost', 'silk']]) for (let s = 1; s <= 3; s++) { const G = M.start(a, b, s, over); let r = s * 99 + 1, g = 0;
    while (!G.over && g++ < 4000) { if (M.botStep(G)) continue; const o = M.options(G); if (!o.length) throw new Error('no options in phase ' + G.phase); notesN += M.notes(G).length; M.scorecard(G); for (const x of o) { groups.add(x.group); if (x.stack) stacks++; if (!x.group) throw new Error('option without a group'); }
      r = (r * 1103515245 + 12345) % 2147483648; M.play(G, o[r % o.length]); dec++; }
    if (!G.over) throw new Error('not over'); const v = M.view(G); if (v.men.some((m) => m.head < 0 || m.body < 0)) throw new Error('negative head / body shown'); M.logGroups(G); M.scoringRule(); bouts++; }
  console.log('TURNAP_PAGE_SMOKE ok ' + (over.faceDown ? 'fd=1 ' : '') + 'bouts=' + bouts + ' player decisions=' + dec + ' stacks=' + stacks + ' groups=' + [...groups].sort().join(',') + ' notes=' + notesN); }
// (2) the inline script against a stub DOM
const html = fs.readFileSync(path.join(PAGE, 'turnap.html'), 'utf8'), js = html.split('<script type="module">')[1].split('</script>')[0];
const tmp = path.join(os.tmpdir(), 'turnap3_inline_' + process.pid + '.mjs');
fs.writeFileSync(tmp, js.replace("from './turnap_page.mjs'", 'from ' + JSON.stringify(url.pathToFileURL(path.join(PAGE, 'turnap_page.mjs')).href)));
const els = {}; const mk = (id) => ({ id, innerHTML: '', textContent: '', value: '', className: '', children: [], scrollTop: 0, scrollHeight: 0, clientHeight: 300, classList: { toggle() {} }, appendChild(c) { this.children.push(c); return c; }, querySelector() { return { textContent: '' }; },
  set innerHTML(v) { this._h = v; if (v === '') this.children = []; }, get innerHTML() { return this._h || ''; } });
const timers = []; globalThis.document = { getElementById: (id) => (els[id] ||= mk(id)), createElement: () => mk('') }; globalThis.location = { search: '?seed=7&you=silk&him=iron' }; globalThis.setTimeout = (fn) => { timers.push(fn); return timers.length; };
await import(url.pathToFileURL(tmp).href); fs.unlinkSync(tmp);
let clicks = 0, boutsDom = 0, r = 12345; const drain = () => { let n = 0; while (timers.length && n++ < 5000) timers.shift()(); };
for (let b = 0; b < 3; b++) { drain(); let guard = 0;
  while (!/win|draw/i.test(els.status.textContent) && guard++ < 3000) { const btns = els.opts.children.flatMap((c) => (c.children && c.children.length ? c.children : [])); if (!btns.length) { drain(); if (!timers.length && !els.opts.children.length) throw new Error('stuck: no buttons, status=' + els.status.textContent); continue; }
    r = (r * 1103515245 + 12345) % 2147483648; btns[r % btns.length].onclick(); clicks++; drain(); }
  if (!/win|draw/i.test(els.status.textContent)) throw new Error('DOM bout did not end'); boutsDom++;
  for (const id of ['m0', 'm1', 'card', 'rule', 'log', 'help']) if (!els[id].innerHTML) throw new Error('empty #' + id);
  if (/tyour|undefined|NaN/.test(els.m0.innerHTML + els.m1.innerHTML + els.card.innerHTML + els.log.innerHTML)) throw new Error('bad text on the page: ' + (els.m0.innerHTML + els.card.innerHTML).match(/.{0,40}(tyour|undefined|NaN).{0,40}/)[0]);
  if (b === 0 && els.seed.textContent !== 'seed 7') throw new Error('?seed= not read: ' + els.seed.textContent);
  els.new.onclick(); }
console.log('TURNAP_PAGE_DOM ok bouts=' + boutsDom + ' clicks=' + clicks);
