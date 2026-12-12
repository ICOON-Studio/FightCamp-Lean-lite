// The picture: our own men, ring, paintings and sounds from the old page (proto/mmaduel/web), told by the new rules' events.
import { StageArt } from '../../web/stage_art.mjs';
import { ASSET } from '../../web/clips.mjs';
import { play, initSound } from '../../web/sound.mjs';

const ART = { 'jab': 'mma_jab', 'cross': 'mma_cross', 'lead-hook': 'mma_hook', 'body-hook': 'mma_bhook', 'breathe-behind-the-jab': 'bjab', 'shoulder-feint': 'feint', 'slip': 'slip', 'high-guard': 'blockhigh', 'one-two': 'cross', 'uppercut': 'mma_upper', 'overhand': 'mma_over',
  'liver-shot': 'bhook', 'pour-it-on': 'rhook', 'counter-right': 'kb_cross', 'low-kick': 'mma_lowk', 'teep': 'mma_teep', 'roundhouse': 'mma_bodyk', 'head-kick': 'mma_headk', 'switch-stance': 'kb_lowk', 'check': 'check', 'lean-back': 'back', 'short-knee': 'mma_knee', 'elbow': 'mma_elbow',
  'question-mark-kick': 'kb_headk', 'thai-clinch': 'mt_tie', 'kick-off-the-jab': 'kb_jab', 'conditioned-shins': 'kb_bodyk', 'double-leg': 'wr_shot', 'single-leg': 'mma_shot', 'ground-and-pound': 'mma_gpunch', 'grind': 'mma_gbody', 'level-change': 'stiff', 'pass': 'mma_bpunch', 'sprawl': 'wr_lock',
  'underhook': 'wr_tie', 'body-lock': 'mma_lock', 'mat-return': 'wr_lock', 'cage-pressure': 'stepin', 'heavy-hips': 'mma_gbody', 'cradle': 'mma_hhit', 'pull-guard': 'mma_pull', 'trip': 'mma_tie', 'armbar': 'mma_gsub', 'triangle': 'mma_tsub', 'angle': 'circle', 'squeeze': 'bjj_tsub', 'patience': 'guard',
  'hip-escape': 'bjj_pull', 'post-and-frame': 'blocklow', 'back-take': 'mma_hhit', 'choke': 'bjj_gsub', 'rubber-guard': 'bjj_pull', 'switch-the-attack': 'bjj_tsub', 'deep-breath': 'guard', 'read-him': 'takeit', 'second-wind': 'kb_over', 'corner-advice': 'back', 'old-trick': 'roll', 'superman-punch': 'kb_over', 'dirty-boxing': 'clinch', 'flying-knee': 'mma_hknee' };
// on the ground a boxing picture would lie: the man on top punches down, the man underneath punches up or holds on
const TOPART = { 'jab': 'mma_gpunch', 'cross': 'mma_gpunch', 'lead-hook': 'mma_gpunch', 'uppercut': 'mma_gpunch', 'overhand': 'mma_gpunch', 'elbow': 'mma_gpunch', 'body-hook': 'mma_gbody', 'liver-shot': 'mma_gbody', 'shoulder-feint': 'mma_gbody', 'slip': 'mma_hhit', 'high-guard': 'mma_hhit',
  'double-leg': 'mma_gbody', 'single-leg': 'mma_gbody', 'pass': 'mma_gbody', 'ground-and-pound': 'mma_gpunch', 'grind': 'mma_hhit', 'sprawl': 'mma_hhit', 'underhook': 'mma_hhit', 'body-lock': 'mma_hhit', 'mat-return': 'mma_hhit', 'short-knee': 'mma_gbody', 'roundhouse': 'mma_gbody' };
const LOWART = { 'jab': 'mma_bpunch', 'cross': 'mma_bpunch', 'lead-hook': 'mma_bpunch', 'uppercut': 'mma_bpunch', 'overhand': 'mma_bpunch', 'elbow': 'mma_bpunch', 'ground-and-pound': 'mma_bpunch', 'body-hook': 'mma_bpunch', 'liver-shot': 'mma_bpunch', 'shoulder-feint': 'mma_hhit',
  'slip': 'mma_pull', 'high-guard': 'mma_pull', 'grind': 'mma_pull', 'double-leg': 'mma_hhit', 'single-leg': 'mma_hhit', 'pass': 'mma_hhit' };
export const artOf = (id, at) => ASSET + 'img/cards_b/' + ((at === 'top' && TOPART[id]) || (at === 'under' && LOWART[id]) || ART[id] || 'guard') + '.webp';
const FAM = { 'jab': 'jab', 'cross': 'cross', 'lead-hook': 'lead_hook', 'body-hook': 'body_hook', 'uppercut': 'rear_uppercut', 'overhand': 'overhand', 'liver-shot': 'body_hook', 'low-kick': 'low_kick', 'teep': 'teep', 'kick-off-the-jab': 'jab', 'superman-punch': 'overhand', 'dirty-boxing': 'lead_hook',
  'ground-and-pound': 'body_hook', 'elbow': 'rear_hook', 'roundhouse': 'low_kick', 'question-mark-kick': 'low_kick', 'short-knee': 'body_hook' };
const POS = { guard: 'OPEN_GUARD', side: 'SIDE_CONTROL', mount: 'MOUNT', back: 'BACK_CONTROL' }, RANGE = { long: 'LONG', mid: 'MID', close: 'CLOSE' }, D = { long: 3, mid: 2, close: 1 };
const ALT = { slipped: 'missed', rolled: 'missed', ko: 'landed' };

export class Scene {
  constructor(stage, frame) { this.art = new StageArt(stage, frame); this.s = { range: 'mid', ground: null, clinch: null }; this.ready = Promise.all([this.art.ready, this.art.G.ready]); initSound(document.body); }
  set speed(v) { this.art.speed = v; } get speed() { return this.art.speed; }
  snap() { const s = this.s; return { range: RANGE[s.range], clinch: s.clinch ? 1 : null, kd: null, ground: s.ground ? { pos: POS[s.ground.place], top: s.ground.top === 'A' ? 0 : 1 } : null }; }
  sync(s) { this.s = { range: s.range, ground: s.ground && { ...s.ground }, clinch: s.clinch }; this.art.setState(this.snap(), 0); return this.art.chain; }
  warm(a, b) { const N = new Set(); for (const [l, c] of [[a, 'blue'], [b, 'red']]) for (const id of l) if (FAM[id]) for (const o of ['landed', 'blocked']) for (const r of ['_r2', '_r1']) N.add(`${c}_${FAM[id]}_${o}${r}`); if (this.art.ANIM) this.art.warmRuns([...N].filter(n => this.art.ANIM[n]), false); }
  run(color, fam, out) { const A = this.art.ANIM || {}, d = D[this.s.range]; for (const o of [out, ALT[out], 'landed'].filter(Boolean)) for (const n of [d < 3 ? `${color}_${fam}_${o}_r${d}` : '', `${color}_${fam}_${o}`]) if (A[n]) return n; return null; }
  // a strike: resolves at the moment of contact, so the number, the bar and the sound land with the glove
  async strike(w, id, out, how) {
    if (this.s.ground || !FAM[id] || !this.art.on) { await this.wait(260); return; }
    const c = w === 'A' ? 'blue' : 'red', v = w === 'A' ? 'red' : 'blue', fam = FAM[id], r = this.run(c, fam, out); if (!r) { await this.wait(260); return; }
    const job = { list: [{ r }] }, d = D[this.s.range];
    if (out === 'ko') { this.down = v; this.art.kdRun = null; this.art.want = { kd: 1, down: v };   // he stays on the canvas: the last picture of the fall is the waiting picture
      const ld = this.run(c, fam, 'landed'), L = this.art.ANIM[ld]; if (/_ko/.test(r) && L && L.contact > 0) job.list = [{ r: ld, to: L.contact }, { r }]; else if (!/_ko/.test(r)) job.list = [{ r }, { r: v + '_knockdown', kd: 1 }]; }
    else if (how && (out === 'blocked' || out === 'slipped' || out === 'rolled')) job.answer = { att: { side: c, run: this.run(c, fam, 'landed') }, def: { side: v, ans: how }, d };
    const j = this.art.run(job); await j.contact;
  }
  async move(w, kind) { const c = w === 'A' ? 'blue' : 'red', d = D[this.s.range], A = this.art.ANIM || {}, n = [`${c}_${kind}_r${d}`, `${c}_${kind}`].find(x => A[x]); if (n && this.art.on && !this.s.ground) { const j = this.art.run({ list: [{ r: n }] }); await j.done; } }
  async place(s, quick) { this.s = { ...this.s, ...s }; if (this.s.ground && this.down) { this.down = null; const t = this.s.ground.top === 'A' ? 'blue' : 'red'; this.art.want = { ground: 1 }; this.art.lastS = this.snap(); this.art.run({ ground: { run: null, col: t, hold: POS[this.s.ground.place], hcol: t } }); } else this.art.setState(this.snap(), 0); if (!quick) await Promise.race([this.art.chain, this.wait(4500)]); }
  finished() { return Promise.race([this.art.chain, this.wait(2500)]); }
  wait(ms) { return new Promise(r => setTimeout(r, ms / Math.max(0.5, this.speed))); }
  sound(n, v) { play(n, v); }
}
