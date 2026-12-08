// COMEBACK1 (S608): "the puncher's chance" as a rule, a measured trial. Off unless rules.comeback is set, so every default log
// stays byte-identical. Rule keys (absent = off):
//   comeback        "kd"     (Fable / Ludo) - when he is behind, the Puncher's Chance (a 2-slot Heavy to the head) joins his basic
//                            actions; if it LANDS on an opening (he gave it no answer, or his answer FAILED) it is a knockdown,
//                            whatever the damage (the normal knockdown path: st.kd, a scored knockdown, he retreats on his turn)
//                   "unlock" (Arena) - when one of his own zones is at half or less, Last Stand (a 2-slot, 3-breath, 4-damage
//                            strike) joins his basic actions; no knockdown rule of its own
//   comebackBehind  kd: how far behind arms it, in health points: (the other man's head + body + legs) - (his own) >= this.
//                   The three bars are on screen all bout, both men's, so he can see it coming and so can the other man.
//                   unlock: the share of a zone's health at or below which it unlocks (default 0.5 = half)
//   comebackUses    how many times a bout (default 1)
// The state carries f.cb = { iid, armed, used }: armed is the one flag a page could light ("his chance is live").
// Hooks: v12/state.mjs createMatch (setup) + cloneF; v12/turn.mjs startActivation (arm / disarm); v12/resolve.mjs resolveSlot
// (fired, the answer for the opening) and strike (the knockdown); v12/bots.mjs belief / harm / prevented / tellDefender.
import { logEv } from '../v12/state.mjs';

export const on = (st) => !!st.rules.comeback;
export const ID = { kd: 'puncher_chance', unlock: 'last_stand' };
export const uses = (st) => st.rules.comebackUses || 1;

// The card is built from the Cross (same answers fit it: high guard, slip, parry, Basic Cover, the Guard), never from a file.
export function cardDef(cross, mode) {
  const base = { ...cross, cd: 0, tags: [], combo_bonus: 0, basic: true, src: 'COMEBACK1', ap: 2, cost_ap: 2, sta: 3, cost_stamina: 3, mom: 0, cost_momentum: 0,
    source_positions: ['STANDING', 'CLINCH'], destination_position_on_success: 'no_change', destination_position_on_failure: 'no_change' };
  if (mode === 'kd') return { ...base, id: ID.kd, name: "Puncher's Chance", type: 'STRIKE', kind: 'STRIKE', timing: 'SLOW', zones: ['HEAD'], attack_family: { HEAD: 'HIGH_PUNCH' }, dmg: 4, hit_bonus: 0, crit_bonus: 1, cb: 'kd' };
  return { ...base, id: ID.unlock, name: 'Last Stand', type: 'STRIKE', kind: 'STRIKE', timing: 'SLOW', zones: ['HEAD', 'BODY'], attack_family: { HEAD: 'HIGH_PUNCH', BODY: 'BODY_PUNCH' }, dmg: 4, hit_bonus: 0, crit_bonus: 0, cb: 'unlock' };
}
export function setup(st) {
  const mode = st.rules.comeback;
  if (!ID[mode]) throw new Error('comeback must be kd or unlock, not ' + mode);
  const def = cardDef(st.C.cross, mode);
  st.C = { ...st.C, [def.id]: def };
  for (const f of st.f) { st.inst.push(def.id); f.cb = { iid: st.inst.length - 1, armed: false, used: 0 }; }
}
const total = (f) => f.head + f.body + f.legs;
export const gapOf = (st, p) => total(st.f[1 - p]) - total(st.f[p]);
// Is fighter p behind by the rule (from what both men see: the bars)?
export function behind(st, p) {
  const R = st.rules, f = st.f[p];
  if (R.comeback === 'kd') return gapOf(st, p) >= (R.comebackBehind ?? 8);
  const q = R.comebackBehind ?? 0.5;
  return f.head <= q * R.head || f.body <= q * R.body || f.legs <= q * f.legsMax;
}
// At the start of his own turn: armed while behind and not used up (the card joins / leaves his basic actions).
export function turnStart(st, p) {
  const f = st.f[p], cb = f.cb, want = cb.used < uses(st) && behind(st, p);
  if (want === cb.armed) return;
  cb.armed = want;
  f.basics = want ? f.basics.concat(cb.iid) : f.basics.filter((x) => x !== cb.iid);
  logEv(st, want ? 'CB_ARM' : 'CB_DISARM', { p, gap: gapOf(st, p), hp: [f.head, f.body, f.legs] });
}
export const isCb = (c) => !!c.cb;
// The chance resolves (legally): one use spent; at the cap it leaves his basics at once.
export function fired(st, p, c) {
  const f = st.f[p], cb = f.cb;
  cb.used++;
  if (cb.used >= uses(st)) { cb.armed = false; f.basics = f.basics.filter((x) => x !== cb.iid); }
  logEv(st, 'CB_FIRE', { p, card: c.id, used: cb.used, gap: gapOf(st, p) });
}
// The knockdown on an opening: it landed (the hit roll), the defender gave it no answer or his answer FAILED, standing.
export function landed(st, a, c, res) {
  if (c.cb !== 'kd' || st.over || st.ground || st.kd) return;
  if (st.cbAns && res !== 'FAIL') return;
  const d = 1 - a;
  st.kd = { down: d, by: a }; st.clinch = false; st.score[st.round - 1][a].kd++; st.cage = { on: -1, n: 0 };
  logEv(st, 'KNOCKDOWN', { p: a });
  logEv(st, 'CB_KD', { p: a });
}
// ---- the bots
// a lit chance is public: the defender's belief over a hidden attack slot holds it (one copy) while it is armed
export function beliefAdd(st, a, cnt) { const cb = st.f[a].cb; if (cb && cb.armed && cb.used < uses(st)) cnt[ID[st.rules.comeback]] = 1; }
// the threat a defender plays against: the attacker's kd chance is lit
export const threat = (st, a) => st.rules.comeback === 'kd' && !!st.f[a].cb && st.f[a].cb.armed && st.f[a].cb.used < uses(st);
// harm units of the forced knockdown (the bots' existing knockdown weight, 4) for a hit chance h
export const kdValue = (st, c, h) => (c.cb === 'kd' && !st.ground ? h * 4 : 0);
