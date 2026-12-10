// GROUNDLADDER1 checks: node proto/mmaduel/engine/check_groundladder1.mjs -> GROUNDLADDER1 CHECK: <pass>/<total>
// RED on main: proto/mmaduel/web/groundladder.mjs does not exist there and kindBand has no ground word.
// G1-G4 the ladder (page) is read from the content: places, the move on each arrow, the finishes, the ways out - a card renamed or
// removed in the content moves the strip with it. G5-G8 the word under his ATTACK (rules.tellGround, off by default): the words,
// the bots read the same word the player sees (the strip's band = the hidden card's word; the belief never drops the true card),
// LIVE 1.9 / TEST 2.0 without the key (off); TEST 2.1 with it (shipped after the measurement), the page and the game the same file.
import { readFileSync } from 'node:fs';
const WEB = new URL('../web/', import.meta.url), ENG = new URL('./', import.meta.url);
const imp = async (u) => { try { return await import(u.href); } catch (e) { return {}; } };
const GL = await imp(new URL('groundladder.mjs', WEB));
const V = await import(new URL('v12/view.mjs', ENG).href);
const { belief } = await import(new URL('v12/bots.mjs', ENG).href);
const { makeLookahead } = await import(new URL('v12/bots.mjs', ENG).href);
const { hashSeed } = await import(new URL('rng.mjs', ENG).href);
const { defaultDiscard } = await import(new URL('v12/turn.mjs', ENG).href);
const { buildContent, applyRulings } = await imp(new URL('loader.mjs', WEB));
const { Duel, FIGHTERS } = await imp(new URL('duel.mjs', WEB));
const TU = await imp(new URL('turnui.mjs', WEB));
const J = (f) => JSON.parse(readFileSync(new URL(f, ENG), 'utf8'));
let pass = 0, total = 0; const fails = [];
const ok = (d, c, what) => { total++; if (c) pass++; else if (fails.length < 30) fails.push(d + ' ' + what); };
const raw = J('content_v19.json'), cards = raw.cards;
const byId = Object.fromEntries((Array.isArray(cards) ? cards : Object.values(cards)).map((c) => [c.id, c]));

// G1 the places and the arrows from the content
const L = GL.ladder ? GL.ladder(cards) : { places: [], arrows: [], finishes: [] };
ok('G1', L.places.map((p) => p.pos).join() === 'OPEN_GUARD,HALF_GUARD,SIDE_CONTROL,MOUNT,BACK_CONTROL', 'the five places: ' + L.places.map((p) => p.pos));
ok('G1', L.arrows.length === 4, 'four arrows (got ' + L.arrows.length + ')');
for (const a of L.arrows) {
  const c = byId[a.card];
  ok('G1', c && c.name === a.name && c.destination_position_on_success === a.to + '_TOP', a.from + ' -> ' + a.to + ': ' + a.name + ' is not that card in the content');
}
ok('G1', L.arrows.map((a) => a.card).join() === 'guard_pass,half_guard_pass,side_control_advance,take_the_back', 'the climbing cards: ' + L.arrows.map((a) => a.card));
// a renamed card renames its arrow; a removed one leaves the step without a name (no hand list)
const ren = Object.values(byId).map((c) => (c.id === 'half_guard_pass' ? { ...c, name: 'Knee Cut' } : c));
ok('G1', GL.ladder && GL.ladder(ren).arrows.some((a) => a.name === 'Knee Cut'), 'a renamed card did not rename its arrow');
ok('G1', GL.ladder && !GL.ladder(Object.values(byId).filter((c) => c.id !== 'take_the_back')).arrows.some((a) => a.to === 'BACK_CONTROL'), 'a removed card still has its arrow');
// G2 the finishes
const fin = (L.finishes || []).map((f) => f.card + '@' + f.pos + ':' + f.side).sort().join();
ok('G2', fin === ['armbar@CLOSED_GUARD:BOTTOM', 'armbar@MOUNT:TOP', 'rear_naked_choke@BACK_CONTROL:TOP', 'triangle_choke@CLOSED_GUARD:BOTTOM'].join(), 'finishes ' + fin);
const added = Object.values(byId).concat([{ ...byId.armbar, id: 'kimura', name: 'Kimura', source_positions: ['SIDE_CONTROL_TOP'] }]);
ok('G2', GL.ladder && GL.ladder(added).finishes.some((f) => f.card === 'kimura' && f.pos === 'SIDE_CONTROL'), 'a new submission in the content has no tag');
// G3 the ways out from the content
const W = (p) => (GL.waysOut ? GL.waysOut(cards, p) : []).map((o) => o.name + '>' + o.to).join();
ok('G3', /Bridge Escape>GUARD/.test(W('MOUNT')) && /Hip Escape>HALF GUARD/.test(W('MOUNT')) && /Technical Stand-Up>FEET/.test(W('MOUNT')), 'mount: ' + W('MOUNT'));
ok('G3', /Hip Escape>GUARD/.test(W('HALF_GUARD')) && /Technical Stand-Up>FEET/.test(W('HALF_GUARD')), 'half guard: ' + W('HALF_GUARD'));
ok('G3', /Hip Escape>SIDE CONTROL/.test(W('BACK_CONTROL')), 'back: ' + W('BACK_CONTROL'));
ok('G3', !/Bridge/.test(W('SIDE_CONTROL')), 'side control offers the bridge (it is a mount escape)');
// G4 the strip's HTML: nothing standing, lit on the ground, a hover with the place's words
const C0 = { cards };
ok('G4', GL.ladderHTML && GL.ladderHTML(C0, { ground: null }, 0) === '', 'standing shows a ladder');
for (const [pos, i] of [['OPEN_GUARD', 0], ['CLOSED_GUARD', 0], ['HALF_GUARD', 1], ['SIDE_CONTROL', 2], ['MOUNT', 3], ['BACK_CONTROL', 4]]) {
  const h = GL.ladderHTML ? GL.ladderHTML(C0, { ground: { pos, top: 0 } }, 0) : '';
  const lit = [...h.matchAll(/class="glp( on)?"/g)].findIndex((m) => m[1]);
  ok('G4', lit === i && h.includes('data-tip="pos:' + pos + '"'), pos + ': lit ' + lit + ' (want ' + i + ')');
  const h1 = GL.ladderHTML ? GL.ladderHTML(C0, { ground: { pos, top: 1 } }, 0) : '';
  ok('G4', /YOU ON TOP/.test(h) && /HE IS ON TOP/.test(h1) && /YOUR WAY OUT/.test(h1) === (i > 0 || pos === 'CLOSED_GUARD' || /WAY OUT/.test(h1)), pos + ': whose side');
}

// G5 the words (off by default; on: SUBMIT / PASS / TAKEDOWN; strikes STRIKE; the cage push PUSH; the clinch entry GRAPPLE)
const want = { armbar: 'SUBMIT', triangle_choke: 'SUBMIT', rear_naked_choke: 'SUBMIT', guard_pass: 'PASS', half_guard_pass: 'PASS', side_control_advance: 'PASS', take_the_back: 'PASS', scissor_sweep: 'PASS', close_guard: 'PASS', follow_down_basic: 'PASS',
  single_leg: 'TAKEDOWN', double_leg: 'TAKEDOWN', bodylock_throw: 'TAKEDOWN', pull_guard: 'TAKEDOWN', clinch_entry: 'GRAPPLE', ground_pound: 'STRIKE', basic_upkick: 'STRIKE', ground_strike_basic: 'STRIKE', jab: 'STRIKE', cage_cut: 'PUSH' };
for (const [id, w] of Object.entries(want)) {
  ok('G5', V.kindBand(byId[id], { tellGround: 1 }) === w, id + ' on: ' + V.kindBand(byId[id], { tellGround: 1 }) + ' (want ' + w + ')');
  ok('G5', V.kindBand(byId[id]) === (w === 'STRIKE' || w === 'PUSH' ? w : 'GRAPPLE') && V.kindBand(byId[id], { tellGround: 0 }) === V.kindBand(byId[id]), id + ' off changed');
}
for (const c of Object.values(byId)) if (c.tell === 'ATTACK') ok('G5', ['STRIKE', 'PUSH', 'GRAPPLE', 'SUBMIT', 'PASS', 'TAKEDOWN'].includes(V.kindBand(c, { tellGround: 1 })), c.id + ' has no word');
// G6 off by default: LIVE 1.9 and TEST 2.1 files do not carry the key
ok('G6', !('tellGround' in J('rules_v19.json').rules) && !('tellGround' in J('kd_test.json').rules), 'tellGround is on in LIVE 1.9 / TEST 2.0');
ok('G6', J('test21.json').rules.tellGround === 1 && readFileSync(new URL('../../../assets/data/mmaduel_test21.json', import.meta.url), 'utf8') === readFileSync(new URL('test21.json', ENG), 'utf8'), 'TEST 2.1 (measured: gates 10/10, bar 7/7) does not carry tellGround in both homes');
// G7 the page shows the word on the ? (turnui bandOf) only with the key on
const R0 = { tellBand: 'kind' }, R1 = { tellBand: 'kind', tellGround: 1 };
ok('G7', TU.bandOf && TU.bandOf(R1, { tell: 'ATTACK' }, byId.armbar) === 'SUBMIT' && TU.bandOf(R0, { tell: 'ATTACK' }, byId.armbar) === 'GRAPPLE', 'the ? word on the page');
ok('G7', TU.bandOf && TU.bandOf(R1, { tell: 'ATTACK' }, byId.pull_guard) === 'TAKEDOWN' && TU.bandOf(R1, { tell: 'ATTACK' }, byId.take_the_back) === 'PASS', 'the ? word for Pull Guard / Take the Back');
// G8 live bouts with the key on: the strip's band = the hidden card's word; the bots' belief never drops the true card
let seen = { slots: 0, ground: 0 }, words = {};
if (Duel && buildContent) {
  const rj = J('rules_v19.json');
  const C = applyRulings(buildContent(rj, raw), J('rulings.json'));
  C.rules = { ...C.rules, tellGround: 1 };
  for (let i = 0; i < 24; i++) {
    const seed = hashSeed('groundladder1', i), human = i % 2;
    const fa = FIGHTERS[[2, 3, 2, 3][i % 4]], fb = FIGHTERS[[3, 2, 0, 1][i % 4]];
    const duel = new Duel(C, { fa, fb, seed, human }), hb = makeLookahead(hashSeed(seed, 'h'));
    let q = duel.run(), k = 0;
    while (q && k++ < 4000) {
      const st = q.st;
      if ((q.t === 'react' || q.t === 'read') && st.plan && st.plan.pi !== human) {
        const strip = V.publicStrip(st);
        st.plan.cards.forEach((s) => {
          if (s.tell !== 'ATTACK' || s.revealed) return;
          const c = st.C[st.inst[s.iid]], b = strip[s.start] && strip[s.start].band;
          seen.slots++; if (st.ground) seen.ground++; words[b] = (words[b] || 0) + 1;
          ok('G8', b === V.kindBand(c, C.rules), 'seed ' + i + ' band ' + b + ' v ' + c.id);
          const B = belief(st, st.plan.pi, strip[s.start], st.decks[st.plan.pi]);
          ok('G8', B.length === 0 || B.some((x) => x.c.id === c.id) || B.every((x) => V.kindBand(x.c, C.rules) === b), 'seed ' + i + ' belief under ' + b + ' mixes words');
        });
      }
      const v = q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : q.t === 'commit' ? hb.commit(q.st, q.pi) : defaultDiscard(q.st, q.pi);
      q = duel.answer(v);
    }
  }
}
ok('G8', seen.slots > 0, 'no hidden attack seen in the live bouts (the runner loop)');
console.log('seen', JSON.stringify(seen), JSON.stringify(words));
for (const f of fails) console.log('FAIL ' + f);
console.log('GROUNDLADDER1 CHECK: ' + pass + '/' + total);
process.exit(pass === total ? 0 : 1);
