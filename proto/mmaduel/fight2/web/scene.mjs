// The picture: our own men, ring, paintings and sounds from the old page (proto/mmaduel/web), told by the new rules' events.
import { StageArt, RX, TY, PX } from '../../web/stage_art.mjs';
import { ASSET } from '../../web/clips.mjs';
import { play, initSound } from '../../web/sound.mjs';

const ART = { 'dead-leg': 'mma_lowk', 'winded': 'mma_bhook', 'rocked': 'mma_hook', 'jab': 'mma_jab', 'cross': 'mma_cross', 'lead-hook': 'mma_hook', 'body-hook': 'mma_bhook', 'breathe-behind-the-jab': 'bjab', 'shoulder-feint': 'feint', 'slip': 'slip', 'high-guard': 'blockhigh', 'one-two': 'cross', 'uppercut': 'mma_upper', 'overhand': 'mma_over',
  'liver-shot': 'bhook', 'pour-it-on': 'rhook', 'counter-right': 'kb_cross', 'low-kick': 'mma_lowk', 'teep': 'mma_teep', 'roundhouse': 'mma_bodyk', 'head-kick': 'mma_headk', 'switch-stance': 'kb_lowk', 'check': 'check', 'lean-back': 'back', 'short-knee': 'mma_knee', 'elbow': 'mma_elbow',
  'question-mark-kick': 'kb_headk', 'thai-clinch': 'mt_tie', 'kick-off-the-jab': 'kb_jab', 'conditioned-shins': 'kb_bodyk', 'double-leg': 'wr_shot', 'single-leg': 'mma_shot', 'ground-and-pound': 'mma_gpunch', 'grind': 'mma_gbody', 'level-change': 'stiff', 'pass': 'mma_bpunch', 'sprawl': 'wr_lock',
  'underhook': 'wr_tie', 'body-lock': 'mma_lock', 'mat-return': 'wr_lock', 'cage-pressure': 'stepin', 'heavy-hips': 'mma_gbody', 'cradle': 'mma_hhit', 'pull-guard': 'mma_pull', 'trip': 'mma_tie', 'armbar': 'mma_gsub', 'triangle': 'mma_tsub', 'angle': 'circle', 'squeeze': 'bjj_tsub', 'patience': 'guard',
  'hip-escape': 'bjj_pull', 'post-and-frame': 'blocklow', 'back-take': 'mma_hhit', 'choke': 'bjj_gsub', 'rubber-guard': 'bjj_pull', 'switch-the-attack': 'bjj_tsub', 'deep-breath': 'guard', 'read-him': 'takeit', 'second-wind': 'kb_over', 'corner-advice': 'back', 'old-trick': 'roll', 'superman-punch': 'kb_over', 'dirty-boxing': 'clinch', 'flying-knee': 'mma_hknee',
  // S626: the Boxer's new cards stand on the nearest picture we have until their own is made (CARDART2)
  'double-jab': 'bjab', 'body-jab': 'kb_bjab', 'check-hook': 'hook', 'shovel-hook': 'kb_bhook', 'cross-to-the-body': 'mma_bhook', 'corkscrew-uppercut': 'kb_upper', 'finishing-hook': 'kb_hook', 'find-the-rhythm': 'jab', 'feint-high': 'feint', 'cut-the-ring': 'stepin',
  // S626: the Wrestler's, BJJ's and the shared new cards, the same way
  'level-jab': 'mma_jab', 'snatch-single': 'mma_shot', 'high-crotch': 'wr_shot', 'outside-trip': 'mma_tie', 'knee-tap': 'mma_shot', 'short-elbows': 'mma_gpunch', 'hammer-fists': 'mma_gpunch', 'hand-fight': 'stiff', 're-shot': 'wr_shot', 'posture-up': 'mma_hhit', 'ride': 'mma_gbody',
  'front-headlock': 'wr_lock', 'duck-under': 'wr_tie', 'crossface': 'mma_hhit', 'dump-him': 'mma_shot', 'cover-and-drive': 'blockhigh', 'heavy-base': 'mma_gbody', 'cage-wrestler': 'stepin', 'motor': 'wr_shot',
  'stiff-jab': 'mma_jab', 'low-line-kick': 'mma_lowk', 'collar-tie-knee': 'mma_knee', 'imanari-roll': 'mma_pull', 'kimura': 'mma_gsub', 'omoplata': 'mma_tsub', 'heel-hook': 'bjj_gsub', 'upkick': 'mma_bpunch', 'break-his-posture': 'bjj_pull', 'grip-fight': 'mma_tie', 'bait-the-pass': 'mma_pull', 'hidden-hand': 'bjj_tsub',
  'guillotine': 'bjj_gsub', 'arm-drag': 'wr_tie', 'scissor-sweep': 'mma_hhit', 'knee-shield': 'mma_pull', 'stand-in-base': 'mma_hhit', 'closed-guard': 'bjj_pull', 'finisher': 'mma_tsub',
  'shake-it-off': 'guard', 'second-effort': 'guard', 'read-the-shoulder': 'takeit', 'change-of-plan': 'circle', 'crowd-behind-you': 'feint', 'take-the-centre': 'stepin', 'spinning-backfist': 'kb_over', 'shoulder-strike': 'clinch', 'foot-stomp': 'clinch', 'skip-knee': 'mma_knee', 'weather-the-storm': 'blockhigh', 'circle-away': 'circle', 'trade': 'kb_cross', 'veteran': 'guard',
  'range-jab': 'kb_jab', 'calf-kick': 'kb_lowk', 'oblique-kick': 'mma_lowk', 'switch-kick': 'kb_bodyk', 'spinning-back-kick': 'kb_teep', 'axe-kick': 'kb_headk', 'double-kick': 'mma_bodyk', 'chop-the-tree': 'kb_lowk', 'skip-step': 'stepin', 'look-down': 'feint', 'set-the-range': 'back', 'check-and-return': 'check',
  'step-in-knee': 'mma_knee', 'teep-him-off': 'mma_teep', 'catch-and-sweep': 'kb_bodyk', 'long-guard': 'blockhigh', 'frame-off': 'clinch', 'southpaw': 'kb_cross', 'break-the-base': 'mma_lowk',
  'draw-him-in': 'guard', 'catch-and-jab': 'jab', 'pull-counter': 'back', 'roll-and-hook': 'roll', 'elbows-in': 'blocklow', 'pivot-out': 'circle', 'body-investment': 'bhook', 'philly-shell': 'guard' };
// on the ground a boxing picture would lie: the man on top punches down, the man underneath punches up or holds on
const TOPART = { 'jab': 'mma_gpunch', 'cross': 'mma_gpunch', 'lead-hook': 'mma_gpunch', 'uppercut': 'mma_gpunch', 'overhand': 'mma_gpunch', 'elbow': 'mma_gpunch', 'body-hook': 'mma_gbody', 'liver-shot': 'mma_gbody', 'shoulder-feint': 'mma_gbody', 'slip': 'mma_hhit', 'high-guard': 'mma_hhit',
  'double-leg': 'mma_gbody', 'single-leg': 'mma_gbody', 'pass': 'mma_gbody', 'ground-and-pound': 'mma_gpunch', 'grind': 'mma_hhit', 'sprawl': 'mma_hhit', 'underhook': 'mma_hhit', 'body-lock': 'mma_hhit', 'mat-return': 'mma_hhit', 'short-knee': 'mma_gbody', 'roundhouse': 'mma_gbody' };
const LOWART = { 'jab': 'mma_bpunch', 'cross': 'mma_bpunch', 'lead-hook': 'mma_bpunch', 'uppercut': 'mma_bpunch', 'overhand': 'mma_bpunch', 'elbow': 'mma_bpunch', 'ground-and-pound': 'mma_bpunch', 'body-hook': 'mma_bpunch', 'liver-shot': 'mma_bpunch', 'shoulder-feint': 'mma_hhit',
  'slip': 'mma_pull', 'high-guard': 'mma_pull', 'grind': 'mma_pull', 'double-leg': 'mma_hhit', 'single-leg': 'mma_hhit', 'pass': 'mma_hhit' };
export const artOf = (id, at) => ASSET + 'img/cards_b/' + ((at === 'top' && TOPART[id]) || (at === 'under' && LOWART[id]) || ART[id] || 'guard') + '.webp';
const FAM = { 'level-jab': 'jab', 'stiff-jab': 'jab', 'low-line-kick': 'low_kick', 'collar-tie-knee': 'body_hook', 'skip-knee': 'body_hook', 'spinning-backfist': 'overhand', 'shoulder-strike': 'lead_hook', 'foot-stomp': 'low_kick', 'short-elbows': 'body_hook', 'hammer-fists': 'body_hook', 'upkick': 'body_hook', 'range-jab': 'jab', 'calf-kick': 'low_kick', 'oblique-kick': 'teep', 'switch-kick': 'low_kick', 'spinning-back-kick': 'teep', 'axe-kick': 'low_kick', 'double-kick': 'low_kick',
  'double-jab': 'jab', 'body-jab': 'jab', 'check-hook': 'lead_hook', 'shovel-hook': 'body_hook', 'cross-to-the-body': 'cross', 'corkscrew-uppercut': 'rear_uppercut', 'finishing-hook': 'lead_hook',
  'jab': 'jab', 'cross': 'cross', 'lead-hook': 'lead_hook', 'body-hook': 'body_hook', 'uppercut': 'rear_uppercut', 'overhand': 'overhand', 'liver-shot': 'body_hook', 'low-kick': 'low_kick', 'teep': 'teep', 'kick-off-the-jab': 'jab', 'superman-punch': 'overhand', 'dirty-boxing': 'lead_hook',
  'ground-and-pound': 'body_hook', 'elbow': 'rear_hook', 'roundhouse': 'low_kick', 'question-mark-kick': 'low_kick', 'short-knee': 'body_hook' };
const POS = { guard: 'OPEN_GUARD', side: 'SIDE_CONTROL', mount: 'MOUNT', back: 'BACK_CONTROL' }, RANGE = { long: 'LONG', mid: 'MID', close: 'CLOSE' }, D = { long: 3, mid: 2, close: 1 };
// S623 (owner, both men standing under "he shoots for a takedown": "why this doesnt being executed by the fighters ???"; "it can execute the
// plays and pause when plays input is needed"): a move STARTS when it is played and holds at the picture where the other man must choose.
// TRY = the run and the picture it holds on; WAYS = the runs from one place to another (top man the same), for every move that landed.
const TRY = { shot: { STAND: ['td_open', 24] }, escape: { OPEN_GUARD: ['up_open', 12], SIDE_CONTROL: ['up_side', 10], MOUNT: ['up_mount', 20], BACK_CONTROL: ['up_back', 14] }, pass: { OPEN_GUARD: ['open_half', 6], SIDE_CONTROL: ['side_mount', 6], MOUNT: ['mount_back', 12] } };
const WAYS = { 'STAND>OPEN_GUARD': ['td_open'], 'STAND>SIDE_CONTROL': ['td_open', 'open_half', 'half_side'], 'OPEN_GUARD>SIDE_CONTROL': ['open_half', 'half_side'], 'OPEN_GUARD>MOUNT': ['open_half', 'half_side', 'side_mount'], 'OPEN_GUARD>BACK_CONTROL': ['open_half', 'half_side', 'side_mount', 'mount_back'],
  'SIDE_CONTROL>MOUNT': ['side_mount'], 'SIDE_CONTROL>BACK_CONTROL': ['side_mount', 'mount_back'], 'MOUNT>BACK_CONTROL': ['mount_back'], 'SIDE_CONTROL>OPEN_GUARD': ['side_half', 'half_open'], 'MOUNT>SIDE_CONTROL': ['mount_half', 'half_side'], 'MOUNT>OPEN_GUARD': ['mount_half', 'half_open'],
  'BACK_CONTROL>SIDE_CONTROL': ['back_side'], 'BACK_CONTROL>OPEN_GUARD': ['back_side', 'side_half', 'half_open'], 'BACK_CONTROL>MOUNT': ['back_side', 'side_mount'] };
const HELD = 2;   // a strike holds this many pictures before its contact (1: the glove was already there, S623 film)
const ALT = { slipped: 'missed', rolled: 'missed', ko: 'landed' };

// F2LAYOUT1 (S622): THE CAMERA. Where the two men are in the picture in each place (picture px, read off every frame of every waiting
// picture), and the part of the screen that is kept clear for them: each place is shown as large as fits, whole, in that clear part.
const MEN = { feet: [667, 189, 1260, 647], 'down:A': [537, 216, 1167, 615], 'down:B': [753, 219, 1419, 621], 'guard:A': [880, 350, 1158, 522], 'guard:B': [843, 354, 1128, 525], 'side:A': [816, 320, 1149, 681], 'side:B': [838, 198, 1189, 555],
  'mount:A': [761, 319, 1212, 581], 'mount:B': [808, 301, 1245, 554], 'back:A': [740, 336, 1139, 549], 'back:B': [848, 332, 1260, 546] };
const CLEAR = { feet: [455, 97, 1465, 802], mat: [455, 142, 1465, 802] }, MOST = 2.4;   // MOST: nearer than this the pictures go soft

export class Scene {
  constructor(stage, cam) { this.cam = cam; this.art = new StageArt(stage, cam); this.follow(); this.near = undefined; this.art.onFrame = () => this.see(); this.s = { range: 'mid', ground: null, clinch: null }; this.ready = Promise.all([this.art.ready, this.art.G.ready]); initSound(document.body); }
  set speed(v) { this.art.speed = v; } get speed() { return this.art.speed; }
  snap() { const s = this.s; return { range: RANGE[s.range], clinch: s.clinch ? 1 : null, kd: null, ground: s.ground ? { pos: POS[s.ground.place], top: s.ground.top === 'A' ? 0 : 1 } : null }; }
  // the shot for where they are now; at(x, y) = a point of the picture on the screen
  aim(quick) {
    const g = this.s.ground, k = this.down ? 'down:' + (this.down === 'blue' ? 'A' : 'B') : g ? g.place + ':' + g.top : 'feet', b = MEN[k], c = CLEAR[g && !this.down ? 'mat' : 'feet'];
    const z = Math.min(MOST, (c[2] - c[0]) / (b[2] - b[0]), (c[3] - c[1]) / (b[3] - b[1])), x = (c[0] + c[2]) / 2 - z * (b[0] + b[2]) / 2, y = g && !this.down ? (c[1] + c[3]) / 2 - z * (b[1] + b[3]) / 2 : c[3] - z * b[3];
    this.look({ z, x, y, b }, quick ? 0 : 0.7);
  }
  look(shot, sec) { this.shot = shot; this.cam.style.transitionDuration = sec / Math.max(0.5, this.speed) + 's'; this.cam.style.transform = `translate(${shot.x.toFixed(1)}px,${shot.y.toFixed(1)}px) scale(${shot.z.toFixed(4)})`; }
  // going down, moving on the ground, standing up: the camera goes with the two men picture by picture, so both stay whole in the
  // clear part all the way (the close shot of the guard, taken too early, cut their heads off: played by hand, S622)
  follow() {
    const G = this.art.G, frame = G.frame.bind(G), play = G.play.bind(G), path = new Map();
    const box = f => { const k = 640 / G.M.render_px * 1.1, X = x => 960 + 1.1 * (1318 - 960) - x * k, Y = y => 606 + 1.1 * (-22 - 450) + y * k; return [X(f[2] + f[4]), Y(f[3]), X(f[2]), Y(f[3] + f[5])]; };
    G.frame = f => { frame(f); const p = path.get(f); if (p) this.look(p, f[1] / 1000); };
    G.play = async job => {
      path.clear(); const v = G.ok && job.run && G.variant(job.run, job.col);
      if (v) {
        const c = CLEAR.mat, B = v.fr.map(box), n = B.length, near = (i, r, g) => { const o = []; for (let j = Math.max(0, i - r); j <= Math.min(n - 1, i + r); j++) o.push(g(j)); return o; }, mean = a => a.reduce((x, y) => x + y, 0) / a.length;
        const fit = B.map(b => Math.min(MOST, (c[2] - c[0]) / (b[2] - b[0]), (c[3] - c[1]) / (b[3] - b[1]))), low = fit.map((_, i) => Math.min(...near(i, 5, j => fit[j]))), z = low.map((_, i) => mean(near(i, 5, j => low[j])));
        v.fr.forEach((f, i) => { const b = B[i], u = mean(near(i, 4, j => (B[j][0] + B[j][2]) / 2)), m = mean(near(i, 4, j => (B[j][1] + B[j][3]) / 2)), x = (c[0] + c[2]) / 2 - z[i] * u;
          let y = (c[1] + c[3]) / 2 - z[i] * m; y = Math.min(y, c[3] - z[i] * b[3]); y = Math.max(y, c[1] - z[i] * b[1]); path.set(f, { z: z[i], x, y, b }); });
      }
      await play(job); path.clear(); if (!job.stay) this.aim(!v);
    };
  }
  // a man on the ground: his head or his hips, wherever the picture has him (a hit on you was written on his side of the mat, S622)
  man(w, zone) { const g = this.s.ground, Z = g && this.art.G.zonesFor(POS[g.place], g.top === 'A' ? 'blue' : 'red'), j = Z && Z[w === 'A' ? 'blue' : 'red'], p = j && (zone === 'head' ? j.h : j.p || j.hl); return p ? this.at(960 + 1.1 * (p[0] - 960), 606 + 1.1 * (p[1] - 450)) : null; }
  // HITFX2: where each man IS in the picture on show (its own pixels, measured once a picture), so a hit bursts on him and not beside him
  see() { const sh = this.art.shown; this.boxes = this.boxes || new Map(); if (!sh || sh.wide) { this.near = undefined; return; } const b = this.boxes.get(sh.u); if (b) { this.near = { b, m: sh.m }; return; } if (this.boxes.has(sh.u)) return; this.boxes.set(sh.u, null); this.art.measure(sh.u).then(x => { this.boxes.set(sh.u, x); if (x && this.art.shown && !this.art.shown.wide) this.near = { b: x, m: sh.m }; }); }
  stood(w, zone) {
    const n = !this.s.ground && !this.down && this.near, b = n && n.b[w === 'A' ? 'blue' : 'red']; if (!b) return null;   // the last picture measured: this one, or the one or two before it
    const [x0, y0, x1, y1, hx] = b, h = y1 - y0, sl = this.art.slideOf(n.m), x = RX - (zone === 'head' ? hx : (x0 + x1) / 2) * PX + sl[0], y = TY + (y0 + h * (zone === 'head' ? 0.1 : zone === 'legs' ? 0.68 : 0.34)) * PX + sl[1];
    return this.at(960 + 1.1 * (x - 960), 606 + 1.1 * (y - 450));
  }
  at(x, y) { const s = this.shot; return [s.x + s.z * x, s.y + s.z * y]; }
  sync(s) { this.tried = this.held = null; this.s = { range: s.range, ground: s.ground && { ...s.ground }, clinch: s.clinch }; this.aim(true); this.art.setState(this.snap(), 0); return this.art.chain; }
  warm(a, b) { const N = new Set(); for (const [l, c] of [[a, 'blue'], [b, 'red']]) for (const id of l) if (FAM[id]) for (const o of ['landed', 'blocked']) for (const r of ['_r2', '_r1']) N.add(`${c}_${FAM[id]}_${o}${r}`); if (this.art.ANIM) this.art.warmRuns([...N].filter(n => this.art.ANIM[n]), false); }
  run(color, fam, out) { const A = this.art.ANIM || {}, d = D[this.s.range]; for (const o of [out, ALT[out], 'landed'].filter(Boolean)) for (const n of [d < 3 ? `${color}_${fam}_${o}_r${d}` : '', `${color}_${fam}_${o}`]) if (A[n]) return n; return null; }
  // a strike: resolves at the moment of contact, so the number, the bar and the sound land with the glove
  async strike(w, id, out, how) {
    const held = this.held && this.held.w === w ? HELD : 0; this.held = null;
    if (this.s.ground || !FAM[id] || !this.art.on) { await this.wait(260); return; }
    const c = w === 'A' ? 'blue' : 'red', v = w === 'A' ? 'red' : 'blue', fam = FAM[id], r = this.run(c, fam, out); if (!r) { if (held) this.art.idle(this.art.want); await this.wait(260); return; }
    const job = { list: [{ r }] }, d = D[this.s.range];
    if (out === 'ko') { this.down = v; this.art.kdRun = null; this.art.want = { kd: 1, down: v };   // he stays on the canvas: the last picture of the fall is the waiting picture
      const ld = this.run(c, fam, 'landed'), L = this.art.ANIM[ld]; if (/_ko/.test(r) && L && L.contact > 0) job.list = [{ r: ld, to: L.contact }, { r }]; else if (!/_ko/.test(r)) job.list = [{ r }, { r: v + '_knockdown', kd: 1 }]; }
    else if (how && (out === 'blocked' || out === 'slipped' || out === 'rolled')) job.answer = { att: { side: c, run: this.run(c, fam, 'landed') }, def: { side: v, ans: how }, d, back: held };
    if (held) job.list[0].back = held;
    const j = this.art.run(job); await j.contact; if (out === 'ko') this.aim();
  }
  // his strike starts and holds just before it lands: the other man reads the body, then chooses
  async windup(w, id) {
    const c = w === 'A' ? 'blue' : 'red', r = !this.s.ground && FAM[id] && this.art.on && this.speed < 8 ? this.run(c, FAM[id], 'landed') : null, at = r ? this.art.ANIM[r].contact : 0;
    if (!(at > HELD)) { await this.wait(200); return; }
    this.held = { w }; await this.art.run({ stay: 1, list: [{ r, to: at - HELD + 1 }] }).done;
  }
  // a takedown, a pass, a way up: it starts, and holds where the other man can still stop it
  async attempt(w, kind) {
    const g = this.s.ground, from = g ? POS[g.place] : 'STAND', t = TRY[kind] && TRY[kind][from]; if (!t || !this.art.G.ok || this.speed >= 8 || this.down) { await this.wait(260); return; }
    const col = (g ? g.top : w) === 'A' ? 'blue' : 'red'; 
    this.tried = { run: t[0], to: t[1], col, up: kind === 'escape' }; await this.art.run({ ground: { run: t[0], col, to: t[1], stay: 1, quick: 2.2 } }).done;
  }
  // it was stopped: the same pictures back to where they were
  async untry() { const t = this.tried, g = this.s.ground; if (!t) return; this.tried = null; await this.art.run({ ground: { run: t.run, col: t.col, to: t.to, rev: 1, quick: 3, up: g ? 0 : 1, hold: g && POS[g.place], hcol: g && (g.top === 'A' ? 'blue' : 'red') } }).done; }
  // the move landed: the rest of it, then the place the rules gave them
  trail(was, t) {
    const g = this.s.ground, art = this.art, go = job => art.run({ ground: job }); art.kdRun = art.clinchRun = null; art.lastS = this.snap(); art.want = g ? { ground: 1 } : { d: D[this.s.range] };
    if (!g) { go({ run: t.run, col: t.col, from: t.to + 1, up: 1 }); return; }
    const col = g.top === 'A' ? 'blue' : 'red', same = !t || t.col === col, way = (same && WAYS[(was ? POS[was.place] : 'STAND') + '>' + POS[g.place]]) || [], end = { hold: POS[g.place], hcol: col };
    if (!way.length || (t && way[0] !== t.run)) { go({ run: null, col, ...end }); return; }
    way.forEach((run, i) => go({ run, col, from: t && !i ? t.to + 1 : 0, quick: i ? 2.6 : 1.5, ...(i < way.length - 1 ? { stay: 1 } : end) }));
  }
  async move(w, kind) { const c = w === 'A' ? 'blue' : 'red', d = D[this.s.range], A = this.art.ANIM || {}, n = [`${c}_${kind}_r${d}`, `${c}_${kind}`].find(x => A[x]); if (n && this.art.on && !this.s.ground) { const j = this.art.run({ list: [{ r: n }] }); await j.done; } }
  async place(s, quick) { const was = this.s.ground, t = this.tried; this.tried = this.held = null; this.s = { ...this.s, ...s };
    { const g = this.s.ground; if (this.art.G.ok && !this.down && this.speed < 8 && (t ? g || t.up : g && was && was.top === g.top && was.place !== g.place)) { this.trail(was, t); if (!quick) await Promise.race([this.art.chain, this.wait(6500)]); return; } if (t) await this.art.run({ ground: { run: null, up: g ? 0 : 1, hold: g && POS[g.place], hcol: g && (g.top === 'A' ? 'blue' : 'red') } }).done; }
    const fell = this.s.ground && this.down; if (fell) this.down = null; if (!this.art.G.ok || (!this.s.ground && !was)) this.aim(); if (fell) { const t = this.s.ground.top === 'A' ? 'blue' : 'red'; this.art.want = { ground: 1 }; this.art.lastS = this.snap(); this.art.run({ ground: { run: null, col: t, hold: POS[this.s.ground.place], hcol: t } }); } else this.art.setState(this.snap(), 0); if (!quick) await Promise.race([this.art.chain, this.wait(4500)]); }
  finished() { return Promise.race([this.art.chain, this.wait(2500)]); }
  wait(ms) { return new Promise(r => setTimeout(r, ms / Math.max(0.5, this.speed))); }
  sound(n, v) { play(n, v); }
}
