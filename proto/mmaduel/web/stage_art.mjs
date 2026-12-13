// MMAART1 (S607) - THE RENDERED MEN on the stage, standing and in the clinch: the old fight page's pictures (img/anim: both men in
// one picture, img/layers: one man a picture) in the old page's ring box (fight4.html #ring: 410 px, mirrored, the same slide
// rule), so every clip lines up as it does there. The ground: our men too, in the same box (GroundArt, stage_mat.mjs). Nothing is written on or
// near the men. A picture that does not load: the stick men show for that moment (stage.mjs) and the console says which.
import { ASSET, CLIPS, famOf, answerKind, RANGE_D, waitPlan, waitFrame, waitHomePath, WALK_MS } from './clips.mjs';
import { GroundArt } from './stage_mat.mjs';   // GROUNDART1: our men on the ground, the camera moving down and up with them
export const BOX = 410, SCALE = 640 / BOX, RX = 1318, TY = -22;   // the box on the stage: 640 px, its right edge at x 1318 (mirrored), top -22
export const PX = 640 / 480;                                       // stage px per picture px (the pictures are framed in 480 units)
const RANGE_M = { 3: 0, 2: 0.355, 1: 0.55 };
const ALT = { slipped: 'missed', rolled: 'missed', short: 'missed', ko: 'landed', checked: 'blocked' };
// the old knockdown clip (a kick, a punch with no knockout clip) was framed elsewhere: slid so the man left standing stays where his guard was
const KD_SHIFT = { blue_knockdown: { 3: 0.69, 2: 0.69, 1: 0.69 }, red_knockdown: { 3: -0.33, 2: -0.67, 1: -0.86 } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const colOf = (p, human) => (p === human ? 'blue' : 'red');
// HUDCLEAN1: both men's boxes in a two-man picture, from its alpha: [x0, y0, x1, y1, head x] in 480 picture units, blue = the
// right-hand man in the picture (mirrored onto the left of the stage). Touching men are split at the thinnest column between them.
const MS = 240;
export function menBoxes(im) {
  try {
    const cv = document.createElement('canvas'); cv.width = cv.height = MS; const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(im, 0, 0, MS, MS); const d = cx.getImageData(0, 0, MS, MS).data, col = new Array(MS).fill(0), on = (x, y) => d[(y * MS + x) * 4 + 3] > 40;
    for (let x = 0; x < MS; x++) for (let y = 0; y < MS; y++) if (on(x, y)) col[x]++;
    const xs = col.map((n, x) => (n > 2 ? x : -1)).filter((x) => x >= 0); if (xs.length < 8) return null;
    const lo = xs[0], hi = xs[xs.length - 1], a = lo + Math.round((hi - lo) * 0.3), b = lo + Math.round((hi - lo) * 0.7);
    let cut = a; for (let x = a; x <= b; x++) if (col[x] < col[cut]) cut = x;
    const box = (x0, x1) => { let y0 = MS, y1 = 0; for (let x = x0; x <= x1; x++) for (let y = 0; y < MS; y++) if (on(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const yh = y0 + (y1 - y0) * 0.12; let sx = 0, n = 0; for (let x = x0; x <= x1; x++) for (let y = y0; y <= yh; y++) if (on(x, y)) { sx += x; n++; }
      let c0 = x0, c1 = x1; while (c0 < x1 && col[c0] <= 2) c0++; while (c1 > c0 && col[c1] <= 2) c1--;
      const k = 480 / MS; return [c0 * k, y0 * k, (c1 + 1) * k, (y1 + 1) * k, (n ? sx / n : (c0 + c1) / 2) * k]; };
    return { red: box(lo, cut), blue: box(cut + 1, hi) };
  } catch (e) { return null; }
}

export class StageArt {
  constructor(host, frame) {
    this.host = host; this.on = false; this.speed = 1; this.want = null; this.chain = Promise.resolve(); this.playing = 0; this.idleT = 0; this.PRE = {};
    this.bg = document.createElement('div'); this.bg.id = 'ringbg'; this.bg.style.backgroundImage = 'url(' + ASSET + 'img/ring_bg_c.webp)';
    frame.insertBefore(this.bg, frame.firstChild);
    this.ring = document.createElement('div'); this.ring.id = 'ring';
    this.ring.style.transform = 'translate(' + RX + 'px,' + TY + 'px) scale(' + -SCALE + ',' + SCALE + ')';
    this.ring.innerHTML = '<img id="aimg" alt="" draggable="false"><img id="layb" class="lay" alt="" draggable="false"><img id="layr" class="lay" alt="" draggable="false">';
    this.cam = document.createElement('div'); this.cam.id = 'ringcam'; this.cam.appendChild(this.ring);   // tilts away like the side view when the fight goes down
    host.insertBefore(this.cam, host.firstChild);
    [this.aimg, this.layb, this.layr] = ['aimg', 'layb', 'layr'].map((id) => this.ring.querySelector('#' + id));
    this.G = new GroundArt(this);   // GROUNDART1: its pictures sit under the standing ones in the same box
    for (const im of [this.aimg, this.layb, this.layr]) {
      im.addEventListener('error', () => { if (!im.getAttribute('src')) return; console.warn('MMAART1: picture missing, the stick men stand in:', im.getAttribute('src')); host.classList.add('artfail'); });
      im.addEventListener('load', () => host.classList.remove('artfail'));
    }
    this.ready = this.load();
  }
  async load() {
    try {
      const aj = await fetch(ASSET + 'img/anim/frames.json').then((r) => { if (!r.ok) throw new Error('frames.json ' + r.status); return r.json(); });
      this.ANIM = aj.runs; this.CAM = aj.camera;
      // MMAGEAR1 (S608, owner: "if it is mma fight do not use the boxing gear"; Q-441 "different colour gloves for each fighter"):
      // the men re-rendered in the MMA kit (img/men_mma/, tools/mmagear1_align.py: same names, laid on the shipped frames, so every
      // table above still fits). A picture the MMA set has is drawn from it; any other stays the boxing one.
      try { const mj = await fetch('img/men_mma/files.json').then((r) => r.ok ? r.json() : { anim: [], layers: [] }); this.MMA = { anim: new Set(mj.anim), layers: new Set(mj.layers) }; }
      catch (e) { this.MMA = null; }
    } catch (e) { console.warn('MMAART1: no rendered men, the stick men stay:', e.message); return false; }
    // the old page's layer planners (fight4_layers.js answerPlan) and the boots' shadows it brings (f4_shadows.js, drawn under the
    // men in #ring): written for a page at the site root, so their relative 'img/' fetches are pointed there while they load
    const f0 = window.fetch;
    try { window.fetch = (u, o) => f0(typeof u === 'string' && u.startsWith('img/') ? ASSET + u : u, o); const m = await import(ASSET + 'fight4_layers.js'); window.fetch = f0; await m.layersReady; this.LY = m; }
    catch (e) { window.fetch = f0; console.warn('MMAART1: no layer planners (answers play the two-man runs):', e.message); }
    this.on = true; this.host.classList.add('art');
    if (this.want) this.idle(this.want);
    return true;
  }
  // ---- pictures
  slide(el, m) { const c = this.CAM, k = BOX / ((c && c.render_px) || 1024), a = (c && c.axis_px) || [325.18, -0.78]; el.style.translate = m ? (m * a[0] * k).toFixed(1) + 'px ' + (m * a[1] * k).toFixed(1) + 'px' : ''; }
  url(dir, f) { return this.MMA && this.MMA[dir] && this.MMA[dir].has(f) ? 'img/men_mma/' + dir + '/' + f : ASSET + 'img/' + dir + '/' + f; }
  // at most 6 pictures load at once (a bout's warm-up asked for hundreds together and the page server ran out of sockets)
  load1(u) {
    return this.PRE[u] || (this.PRE[u] = new Promise((ok) => {
      const go = () => { this.nload = (this.nload || 0) + 1; const e = new Image(); const fin = (v) => { this.nload--; const n = this.lq && this.lq.shift(); if (n) n(); ok(v); };
        e.onload = () => fin(true); e.onerror = () => { console.warn('MMAART1: picture missing:', u); fin(false); }; e.src = u; };
      if ((this.nload || 0) < 6) go(); else (this.lq || (this.lq = [])).push(go);
    }));
  }
  // urgent pictures (a clip about to play) jump the queue
  warm(dir, files, urgent = true) {
    const us = files.map((f) => this.url(dir, f));
    if (urgent && this.lq) for (const u of us) if (!this.PRE[u]) { this.PRE[u] = new Promise((ok) => { const e = new Image(); e.onload = () => ok(true); e.onerror = () => { console.warn('MMAART1: picture missing:', u); ok(false); }; e.src = u; }); }
    return Promise.race([Promise.all(us.map((u) => this.load1(u))), sleep(2500)]);
  }
  warmRuns(names, urgent = true) { const fs = []; for (const n of names) { const r = this.ANIM && this.ANIM[n]; if (r) fs.push(...r.files); } return this.warm('anim', fs, urgent); }
  hideStand() { this.idleStop(); this.aimg.style.visibility = 'hidden'; this.layb.style.display = this.layr.style.display = 'none'; }
  show(file, wide, m) { if (this.G.cur) this.G.off(); const a = this.aimg; this.layb.style.display = this.layr.style.display = 'none'; a.style.visibility = ''; a.classList.toggle('wide', !!wide); const u = this.url('anim', file); if (a.getAttribute('src') !== u) a.src = u; this.slide(a, m); this.shown = { u, wide: !!wide, m }; if (this.onFrame) this.onFrame(this.shown); }
  // HUDCLEAN1 (S610, owner on a white box and circle between the men: "wtf is this"): the click zones sit on the men in the
  // picture SHOWN (the waiting take walks them about and the Mid take is slid back), measured from its own pixels, not the
  // guard picture's fixed box. In picture units (480) like clips.mjs FIG, plus the slide in stage px.
  slideOf(m) { const c = this.CAM, k = BOX / ((c && c.render_px) || 1024), a = (c && c.axis_px) || [325.18, -0.78]; return m ? [-m * a[0] * k * SCALE, m * a[1] * k * SCALE] : [0, 0]; }
  measure(u) { return (this.MEAS || (this.MEAS = {}))[u] || (this.MEAS[u] = new Promise((ok) => { const im = new Image(); im.onload = () => ok(menBoxes(im)); im.onerror = () => ok(null); im.src = u; })); }
  // the old page's slide rule (fight4.html slideM): a red run rendered at Mid / Close is drawn back onto the pair's spot
  slideM(r, t) {
    if (KD_SHIFT[r]) return KD_SHIFT[r][this.d || 3];
    if (/^red_/.test(r) === /_getup/.test(r)) return 0;
    const m = /_r(\d)$/.exec(r), rg = m ? +m[1] : 3, st = /^red_(step_in|back_off)/.exec(r);
    if (!st) return -RANGE_M[rg];
    const to = m ? rg : st[1] === 'step_in' ? 2 : 3, from = st[1] === 'step_in' ? Math.min(3, to + 1) : Math.max(1, to - 1);
    return -(RANGE_M[from] + (RANGE_M[to] - RANGE_M[from]) * t);
  }
  wait(ms) { return sleep(ms / Math.max(0.25, this.speed)); }
  // ---- the waiting picture (IDLEFIX1, clips.mjs waitPlan): at Long and Mid the take played on in order, at Close the guard
  // bob; the clinch's last frame, the knockdown's last frame. Asked again for the same take while it plays: it carries on.
  idleStop() { clearInterval(this.idleT); this.idleT = 0; this.waitP = null; }
  idle(w) {
    this.want = w; if (!this.on || this.playing || !w) return;
    const P = !w.ground && !w.kd && !w.clinch ? waitPlan(this.ANIM, w.d) : null;
    if (P && this.idleT && this.waitP && this.waitP.run === P.run) return;
    this.idleStop();
    if (w.ground) return;
    if (w.kd) { const r = this.ANIM[this.kdRun || (w.down + '_knockdown')]; if (r) this.show(r.files[r.files.length - 1], /_ko(_r\d)?$/.test(this.kdRun || ''), this.slideM(this.kdRun || w.down + '_knockdown', 1)); return; }
    if (w.clinch) { const n = this.clinchRun || 'blue_clinch', r = this.ANIM[n]; if (r) this.show(r.files[r.files.length - 1], false, this.slideM(n, 1)); return; }
    this.d = w.d;
    if (!P) return;
    this.show(P.files[0], false, P.m);
    this.warm('anim', P.take ? P.files.slice(0, 24) : P.files).then(() => {
      if (this.idleT || this.playing || this.want !== w) return;
      if (P.take) this.warm('anim', P.files, false);   // the rest of the take loads behind the first two seconds
      const t0 = performance.now(); this.waitP = P; this.waitK = 0;
      this.idleT = setInterval(() => { const n = waitFrame(P, performance.now() - t0); if (n !== this.waitK) { this.waitK = n; this.show(P.files[n], false, P.m); } }, 40);
    });
  }
  // what the stage should show when no clip plays (from a snapshot); a knockdown that ends plays the get-up
  setState(s, human) {
    const w = s.ground ? { ground: 1 } : s.kd ? { kd: 1, down: colOf(s.kd.down, human) } : s.clinch ? { clinch: 1 } : { d: RANGE_D[s.range] || 2 };
    // GROUNDART1: going down, moving on the ground, standing up - the run plays in the clip chain (after the clip before it)
    const gj = this.G.ok ? this.G.jobFor(this.lastS, s, human) : null;
    this.lastS = s;
    if (gj) { this.want = w; this.kdRun = null; this.clinchRun = null; this.run({ ground: gj }); return; }
    const prev = this.want, key = JSON.stringify(w);
    if (prev && JSON.stringify(prev) === key) return;
    if (prev && prev.kd && !w.kd && !w.ground && this.kdRun && this.on) { const g = this.getupOf(this.kdRun); this.kdRun = null; if (g) { this.want = w; this.run({ list: [{ r: g, up: 1 }] }); return; } }
    if (!w.kd) this.kdRun = null;
    if (!w.clinch) this.clinchRun = null;
    this.idle(w);
  }
  getupOf(ko) { const m = /^(blue|red)_(.+)_ko(_r\d)?$/.exec(ko || ''); if (!m) return null; const gc = m[1] === 'red' ? 'blue' : 'red', rg = m[3] || ''; return [rg ? gc + '_getup' + rg : gc + '_getup_' + m[2], gc + '_getup'].find((x) => this.ANIM[x]) || null; }
  // ---- a clip: { list: [{ r, to, up }] } two-man runs in a row, or { answer: { att, def, d }, list } the old page's answerPlan
  // (one man a picture) with the list as its fallback. Returns { contact, done } promises; clips play one after the other.
  run(job) {
    let hit; const contact = new Promise((r) => { hit = r; });
    if ((!this.on && !(job && job.ground)) || !job) { hit(); return { contact, done: Promise.resolve() }; }
    const done = this.chain = this.chain.then(() => this.playJob(job, hit)).catch((e) => console.warn('MMAART1 clip:', e)).finally(() => hit());
    return { contact, done };
  }
  async playJob(job, hit) {
    const P = this.waitP, k = this.waitK;
    this.playing++; this.idleStop();
    try {
      if (!job.ground) for (const x of waitHomePath(P, k)) { this.show(P.files[x], false, P.m); await this.wait(WALK_MS); }   // IDLEFIX1: home first
      if (job.ground) { hit(); await this.G.play(job.ground); return; }
      if (job.answer && this.LY && await this.playAnswer(job.answer, hit)) return;
      const list = (job.list || []).filter((x) => x.r && this.ANIM[x.r]);
      (window.mmaClips || (window.mmaClips = [])).push({ t: Math.round(performance.now()), runs: list.map((x) => x.r), answer: job.answer ? job.answer.def.ans : null });   // read by the film tool
      if (!list.length) return;
      await this.warmRuns(list.map((x) => x.r));
      for (const { r, to, up, kd, from, back } of list) {
        const run = this.ANIM[r], wide = /_ko(_r\d)?$|_getup/.test(r), n = to || run.files.length, sp = up ? 400 : wide || kd ? 1000 : 0, c = run.contact >= 0 ? run.contact : n >> 1;
        if (/_clinch$/.test(r)) this.clinchRun = r;
        if (/_ko(_r\d)?$|_knockdown$/.test(r)) this.kdRun = r;
        for (let i = back ? Math.max(0, Math.min(n - 1, c - back)) : from || 0; i < n; i++) {   // S623: from where the wind-up was held
          this.show(run.files[i], wide, this.slideM(r, (run.offs[i] - run.offs[0]) / (run.offs[run.files.length - 1] - run.offs[0] || 1)));
          if (i === Math.min(n - 1, c)) hit();
          await this.wait(sp && i + 1 < n ? Math.max(60, (run.offs[i + 1] - run.offs[i]) * sp) : 75);
        }
        if (!to && !/_ko(_r\d)?$|_knockdown$|_clinch$/.test(r)) await this.wait(240);
      }
    } finally { this.playing--; if (!this.playing && !(job.ground || job).stay) this.idle(this.want); }   // stay (S623): the picture waits for his choice
  }
  // a punch blocked or slipped as one scene from the bought answers pack (fight4_layers.js answerPlan): false = not available
  async playAnswer(a, hit) {
    const P = this.LY.answerPlan(this.ANIM, a.att, a.def, a.d, null);
    if (P.miss) return false;
    await this.warm('layers', P.files);
    const lb = this.layb, lr = this.layr, top = a.att.side === 'blue' ? lb : lr, other = top === lb ? lr : lb;
    this.ring.insertBefore(other, this.aimg.nextSibling); this.ring.insertBefore(top, other.nextSibling);
    for (const s of a.back ? P.steps.slice(Math.max(0, P.steps.findIndex((x) => x.contact) - a.back)) : P.steps) {   // S623: from the held wind-up
      for (const [el, x] of [[lb, s.blue], [lr, s.red]]) { const u = this.url('layers', x.file); if (el.getAttribute('src') !== u) el.src = u; this.slide(el, x.dx); el.style.display = 'block'; }
      this.aimg.style.visibility = 'hidden';
      if (s.contact) hit();
      await this.wait(s.hold || 75);
    }
    return true;
  }
  // ---- warm the pictures a bout needs (the pick screen): the guard at the three ranges, the clinch, the knockdowns, and every
  // strike, step and feint of the two decks' cards
  warmBout(mine, his) {
    if (!this.on) return Promise.resolve();
    const names = new Set(['blue_guard_bob', 'blue_guard_bob_r1', 'blue_guard_bob_r2']);
    for (const [ids, c] of [[mine, 'blue'], [his, 'red']]) for (const id of new Set(ids)) { const e = CLIPS[id]; if (!e) continue;   // the man who throws it
      if (e.strike) for (const f of new Set(typeof e.strike === 'string' ? [e.strike] : Object.values(e.strike))) for (const o of ['landed', 'blocked', 'missed']) for (const s of ['', '_r2', '_r1']) names.add(c + '_' + f + '_' + o + s);
      if (e.run) for (const s of ['', '_r1', '_r2', '_r3']) names.add(c + '_' + e.run + s); }
    return this.warmRuns([...names].filter((n) => this.ANIM[n]), false);
  }
}

// ---- the log -> a clip. At the SLOT event i (a card resolving), read on to the next card and pick the run its outcome shows.
const runFor = (A, color, base, out, d) => { const tries = []; for (const o of [out, ALT[out], 'landed'].filter(Boolean)) { const n = color + '_' + base + '_' + o; if (out !== 'short' && d <= 2) tries.push(n + '_r' + d); tries.push(n); } return tries.find((n) => A[n]) || null; };
function koRuns(A, color, base, d) {
  const ko = runFor(A, color, base, 'ko', d), m = ko && /_ko(_r\d)?$/.exec(ko);
  if (!m) return null;
  const ld = color + '_' + base + '_landed' + (m[1] || ''), out = [];
  if (A[ld] && A[ld].contact > 0) out.push({ r: ld, to: A[ld].contact });
  out.push({ r: ko }); return out;
}
export function sceneFor(A, log, snaps, i, human) {
  const ev = log[i];
  if (!A || !ev) return null;
  if (ev.t === 'CONTROL_OK') { const e = CLIPS[ev.card]; return e && e.run === 'clinch' ? { list: [{ r: colOf(ev.p, human) + '_clinch' }] } : null; }
  if (ev.t !== 'SLOT') return null;
  const e = CLIPS[ev.card], s = snaps[i];
  if (!e || !s || s.ground || e.hold || e.ground) return null;
  const att = ev.p, color = colOf(att, human), other = color === 'blue' ? 'red' : 'blue', d = RANGE_D[s.range] || 2;
  let j = i + 1, react = null, res = null, dmg = null, miss = false, kd = false, fizz = false, ctl = false;
  for (; j < log.length; j++) {
    const x = log[j];
    if (x.t === 'SLOT' || x.t === 'END' || x.t === 'START') break;
    if (x.t === 'REACT' && x.p !== att) react = x.card;
    else if (x.t === 'CONTEST') res = x.res;
    else if (x.t === 'DMG' && x.p === att && dmg == null) dmg = x.d;
    else if (x.t === 'MISS' && x.p === att) miss = true;
    else if (x.t === 'KNOCKDOWN') kd = x.p === att;
    else if (x.t === 'FIZZLE') fizz = true;
    else if (x.t === 'CONTROL_OK') ctl = true;
  }
  if (fizz) return null;
  // the range after a move: the next event's snapshot; when the log stops there (the page waits for the player's answer), the step's own rule
  const d2 = j < log.length && snaps[j] ? RANGE_D[snaps[j].range] || d : e.run === 'step_in' ? Math.max(1, d - 1) : e.run === 'back_off' ? Math.min(3, d + 1) : d;
  if (e.run) {
    if (e.run === 'clinch') return null;                       // the clinch plays at its CONTROL_OK (it can fail)
    if (e.run === 'step_in') return { list: [{ r: [color + '_step_in_r' + d2, color + '_step_in'].find((n) => A[n]) }] };
    if (e.run === 'back_off') return { list: [{ r: [color + '_back_off_r' + d2, color + '_back_off'].find((n) => A[n]) }] };
    return { list: [{ r: [color + '_' + e.run + (d <= 2 ? '_r' + d : ''), color + '_' + e.run].find((n) => A[n]) }] };
  }
  const fam = famOf(ev.card, ev.zone);
  if (!fam) return null;
  const ak = react ? answerKind(react, ev.zone) : null, hook = /hook|overhand/.test(fam);
  let out = 'landed';
  if (miss) out = ak === 'slip' ? (hook ? 'rolled' : 'slipped') : 'missed';
  else if (res === 'FULL') out = ak === 'slip' ? (hook ? 'rolled' : 'slipped') : ak ? 'blocked' : 'missed';
  else if (dmg === 0) out = 'blocked';
  if (kd) {
    const ko = koRuns(A, color, fam, d);
    if (ko) return { list: ko, kd: 1 };
    return { list: [{ r: runFor(A, color, fam, 'landed', d) }, { r: other + '_knockdown', kd: 1 }], kd: 1 };
  }
  const job = { list: [{ r: runFor(A, color, fam, out, d) }] };
  if ((out === 'blocked' && (ak === 'blockhigh' || ak === 'blocklow')) || out === 'slipped' || out === 'rolled')
    job.answer = { att: { side: color, run: runFor(A, color, fam, 'landed', d) }, def: { side: other, ans: out === 'blocked' ? ak : out === 'rolled' ? 'roll' : 'slip' }, d };
  void ctl; return job;
}
