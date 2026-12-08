// TOURNEY1 seat CLAUDE: the player's head, injected into the page (it imports the page's own option module, so every number it
// reads is the number on the screen). It only DECIDES; play_tourney.py does every action with the page's own clicks.
// The plan (a player's, not the bot's): strikers take the best expected damage (hit% x dmg), grapplers take the position first;
// a Read on his first ATTACK ? while Reads last; answer a known card with a sure stop or the best stop, a blind one only at ~30%+.
async (base) => {
  const O = await import(base + 'options.mjs');
  const D = await import(base + '../engine/v12/odds.mjs');
  const U = window.MMA.U;
  const striker = (fid) => /boxer|kickboxer/.test(fid) && !/bjj/.test(fid);
  const ATK = (c) => c.tell === 'ATTACK' && c.kind !== 'FEINT';
  window.TB = {
    legal(st, pi) {   // the cards he can play now on an empty strip: all of them, and the attacks (tell ATTACK, no feint)
      const opts = O.planOptions(st, pi, []), ids = new Set(), atk = new Set();
      for (const o of opts) { ids.add(o.id); if (ATK(o.card)) atk.add(o.id); }
      return { all: [...ids], atk: [...atk] };
    },
    score(st, pi, o) {
      const c = o.card, n = o.n || {}, f = st.f[pi], s = striker(U.ids[pi]);
      const ch = (n.chance != null ? n.chance : n.hit != null ? n.hit : 60) / 100;
      switch (c.kind) {
        case 'STRIKE': return ch * (n.dmg || 0) + (n.crit || 0) / 100 * 1.5 - (n.sta || 0) * 0.08;
        case 'TAKEDOWN': case 'PULL_GUARD': return ch * (s ? 0.8 : 4.2);
        case 'CLINCH': return ch * (s ? 0.6 : 2.2);
        case 'GROUND': return ch * (s ? 1.6 : 3.2);
        case 'SUB': return ch * 7;
        case 'ESCAPE': case 'STANDUP': return ch * (s ? 3.5 : 0.7);
        case 'MOVE': case 'DISENGAGE': return 0.5;
        case 'RECOVERY': return f.sta <= 3 ? 2.5 : 0.1;
        case 'SETUP': if (c.effect_id === 'STUDY') return f.reads < st.rules.readsMax ? 0.9 : 0; return 0.7;
        case 'FEINT': return 0.7;
        case 'SPECIAL': return 0.8;
        default: return 0.6;
      }
    },
    next() {   // the next card to add, as {t, i} (target and its row index in the pick list), or null = GO
      const q = U.q, st = q.st, pi = q.pi;
      if (O.planAP(st, U.draft) >= st.rules.ap || O.planSlots(st, U.draft) >= st.rules.slots) return null;
      const opts = O.planOptions(st, pi, U.draft);
      let best = null, bs = 0.35;
      for (const o of opts) { const v = this.score(st, pi, o); if (v > bs) { bs = v; best = o; } }
      if (!best) return null;
      const list = O.targetOpts(opts, best.target, false);
      const i = list.findIndex((x) => x.iid === best.iid && x.zone === best.zone);
      return { t: best.target, i: i < 0 ? 0 : i, name: best.card.name, kind: best.card.kind };
    },
    his() {   // his turn: 'read:<start>' | 'ans:<iid>' | 'take' | 'goon'
      const q = U.q, st = q.st, d = q.pi, k = q.k, s = st.plan.cards[k];
      if (s.tell !== 'ATTACK') return 'goon';
      if (q.t === 'read' && !s.revealed && st.f[d].reads > 0 && st.f[d].token > 0) {
        const first = st.plan.cards.findIndex((x, j) => j >= k && x.tell === 'ATTACK' && (j === k || !x.resolved));
        if (first === k) return 'read:' + s.start;
      }
      if (st.f[d].token <= 0) return 'take';
      const opts = q.t === 'react' ? [...new Set(q.opts)] : O.answerOptions(st, d, k);
      let best = null, bv = -1;
      for (const iid of opts) {
        const v = s.revealed ? O.contestView(st, d, k, iid) : O.blindView(st, d, k, iid);
        const val = v.guard ? 30 + v.guard : s.revealed ? (!v.fit || v.fam === 'FEINT' ? -1 : v.sure ? 1000 : v.full + v.partial / 2) : v.full;
        if (val > bv) { bv = val; best = iid; }
      }
      const later = st.plan.cards.some((x, j) => j > k && x.tell === 'ATTACK');
      if (best == null || bv < (s.revealed ? 20 : later ? 30 : 18)) return 'take';
      return 'ans:' + best;
    },
    drop() {   // the card least use now: one he cannot play, else the cheapest strike, else the first
      const q = U.q, st = q.st, pi = q.pi, hand = st.f[pi].hand;
      const ok = new Set(O.planOptions(st, pi, []).map((o) => o.id));
      const dead = hand.find((iid) => { const c = D.cardOf(st, iid); return c.kind !== 'REACTION' && !ok.has(c.id); });
      return dead != null ? dead : hand[0];
    },
  };
  return true;
}
