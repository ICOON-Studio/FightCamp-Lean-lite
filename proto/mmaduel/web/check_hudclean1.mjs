// HUDCLEAN1 (S610) checks: the fight scene, not the menus. node proto/mmaduel/web/check_hudclean1.mjs -> HUDCLEAN1 CHECK: <pass>/<total>
// RED on main: HC_WEB=<a copy of origin/main's proto/mmaduel/web/> node proto/mmaduel/web/check_hudclean1.mjs (the same file, main's modules).
// What a node check can see: the page's own functions on live bouts (the rules' Duel, LOOKAHEAD bots, seeds hashSeed('hudclean1', i)) and
// its source. The layout itself (the share of the stage under panels, the men's height, the zones on the men) is measured in a real
// browser by docs/hudclean1/shots_hudclean1.py, whose numbers (shots_before.json / shots_after.json) are read here: C1.
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const WEB = process.env.HC_WEB ? pathToFileURL(process.env.HC_WEB.replace(/[\\/]?$/, '/')) : new URL('./', import.meta.url);
const ENG = new URL('../engine/', import.meta.url), DOCS = new URL('../../../docs/hudclean1/', import.meta.url);
const src = (f) => { try { return readFileSync(new URL(f, WEB), 'utf8'); } catch (e) { return ''; } };
const imp = async (f) => { try { return await import(new URL(f, WEB).href); } catch (e) { return {}; } };
const { buildContent, applyRulings } = await imp('loader.mjs');
const { Duel, FIGHTERS } = await imp('duel.mjs');
const { tipFor } = await imp('turnui.mjs');
const { panelHTML } = await imp('hud.mjs');
const HC = await imp('hudclean.mjs');   // absent on main
const { makeLookahead } = await import(new URL('v12/bots.mjs', ENG).href);
const { defaultDiscard } = await import(new URL('v12/turn.mjs', ENG).href);
const { hashSeed } = await import(new URL('rng.mjs', ENG).href);
const rj = JSON.parse(readFileSync(new URL('rules_v19.json', ENG), 'utf8'));
const C = applyRulings(buildContent(rj, JSON.parse(readFileSync(new URL(rj.content.file, ENG), 'utf8'))), JSON.parse(readFileSync(new URL('rulings.json', ENG), 'utf8')));
let pass = 0, total = 0;
const fails = [], per = {};
const ok = (d, cond, what) => { total++; per[d] = per[d] || [0, 0]; per[d][1]++; if (cond) { pass++; per[d][0]++; } else if (fails.length < 30) fails.push(d + ' ' + what); };
const txt = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const MOVE = ['GROUND', 'SUB', 'ESCAPE', 'STANDUP', 'TAKEDOWN', 'PULL_GUARD', 'FOLLOW', 'DISENGAGE'];

// C1 THE STAGE (browser numbers): under 10% of the stage covered by panels at LONG, MID, CLOSE and on the ground; the men bigger
const J = (s) => { const u = new URL('shots_' + s + '.json', DOCS); return existsSync(u) ? JSON.parse(readFileSync(u, 'utf8')) : null; };
const shots = J(process.env.HC_WEB ? 'before' : 'after');
for (const k of ['long', 'mid', 'close', 'ground']) ok('C1', shots && shots[k] && shots[k].measure.coverPct < 10, k + ': ' + (shots && shots[k] ? shots[k].measure.coverPct + '% of the stage under panels' : 'not measured'));
// C2 THE STRAY BOX: the click zones follow the man in the picture shown (measured from its pixels), not the guard picture's spot
ok('C2', /menBoxes/.test(src('stage_art.mjs')) && /onFrame/.test(src('stage_art.mjs')) && /follow\(\)/.test(src('stage.mjs')), 'the zones are placed once from the guard picture\'s fixed box (clips.mjs FIG)');
ok('C2', !/stroke-dasharray: 8 6/.test(src('hudclean.css') || src('mmaduel.css')) || /stroke-dasharray: none/.test(src('hudclean.css')), 'the zone hover draws a white dashed box and circle');
// C3 THE LOG: a window (LOG / L), not a panel over the ring
ok('C3', /#flog, #frame\.v15 #flog \{ display: none; \}/.test(src('hudclean.css')) && /hudclean\.css/.test(src('mmaduel.html')), 'the fight log is a panel over the ring');
ok('C3', /KeyL/.test(src('hudclean.mjs')) && /Escape/.test(src('hudclean.mjs')), 'no L / Esc for the log window');

let n = { commit: 0, ground: 0, guardUp: 0, cards: 0, moves: 0 };
const seen = new Set();
for (let i = 0; i < 16; i++) {
  const seed = hashSeed('hudclean1', i), human = i % 2;
  const duel = new Duel(C, { fa: FIGHTERS[i % 4], fb: FIGHTERS[(i >> 2) % 4], seed, human }), hb = makeLookahead(hashSeed(seed, 'h'));
  const U = { human, C, duel, R: C.rules, ids: [FIGHTERS[i % 4], FIGHTERS[(i >> 2) % 4]], names: ['A', 'B'] };
  let q = duel.run(), k = 0;
  while (q && k++ < 4000) {
    const st = q.st;
    if (q.t === 'commit' && n.commit < 400) {
      n.commit++;
      // C4 THE POSITION LINE: slim - no reach sentence on the ring (it is in the hover), ON THE CAGE only when on
      const h = HC.slimBadge ? HC.slimBadge(U, st, q) : '';
      ok('C4', !!h && !/YOU REACH|ONLY OFF RANGE/.test(h) && txt(h).length < 70, 'seed ' + i + ' the position box: "' + txt(h).slice(0, 90) + '"');
      ok('C4', !h || /ON THE CAGE/.test(h) === (st.cage.on >= 0 && st.cage.n > 0), 'seed ' + i + ' ON THE CAGE shown while off / missing while on');
      if (st.ground) n.ground++;
      // C5 STATUS CHIPS only while on; the trait chips are gone from the panel (the profile card / the name's hover)
      if (panelHTML && n.commit % 5 === 0) for (const p of [0, 1]) {
        let ph = ''; try { ph = panelHTML(st, p, { ...U, R: C.rules }); } catch (e) { ph = ''; }
        const chips = (/<div class="chips">(.*?)<\/div>/.exec(ph) || [])[1] || '', f = st.f[p];
        const want = (f.head <= 6) + (f.body <= 10) + !!f.limp + (f.fat >= 3) + (st.cage.on === p && st.cage.n > 0);
        ok('C5', (chips.match(/<span/g) || []).length === want && !/class="trait/.test(ph), 'seed ' + i + ' chips ' + (chips.match(/<span/g) || []).length + ' shown, ' + want + ' on' + (/class="trait/.test(ph) ? ', trait chips in the panel' : ''));
      }
      // C6 EVERY CARD SAYS WHAT IT DOES (hand, NOT NOW, strip, answers): a hover with words; a ground move from where -> to where, works %
      for (const iid of st.f[q.pi].hand.concat(st.f[q.pi].basics)) {
        const id = st.inst[iid], c = C.cards[id]; if (!c || seen.has(id + (st.ground ? 'g' : ''))) continue; seen.add(id + (st.ground ? 'g' : '')); n.cards++;
        const t = tipFor(U, 'card:' + id), all = t ? txt(t.title + ' ' + (t.rows || []).map((r) => r[0] + ' ' + r[1]).join(' ') + ' ' + t.foot) : '';
        ok('C6', !!t && all.length > 20, id + ': no hover');
        if (MOVE.includes(c.kind) && st.ground) { n.moves++; ok('C6', /works/.test(all) && /(grappling|wrestling) v/.test(all) && (/->|-&gt;/.test(t.foot || '') || c.kind === 'SUB' || /no_change/.test(JSON.stringify(c.destination_position_on_success))), id + ' (a ground move) does not say from where to where / how often: ' + all.slice(0, 160)); }
      }
    }
    // C7 THE GUARD METER: the Guard card's hover shows the meter; while a Guard is up the page has a meter with the points left
    for (const p of [0, 1]) if (st.f[p].gZ && C.rules.guardPool && n.guardUp < 60) {
      n.guardUp++;
      const t = tipFor(U, 'card:guard'), rows = t ? t.rows.map((r) => String(r[1])).join(' ') : '';
      ok('C7', /class="gmb"/.test(rows), 'the Guard card\'s hover has no meter');
      const m = HC.guardMeterHTML ? HC.guardMeterHTML(st.f[p].gN, C.rules.guardPool, '') : '';
      ok('C7', (m.match(/<i class="on"/g) || []).length === st.f[p].gN, 'the meter does not show ' + st.f[p].gN + ' points left');
    }
    const v = q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : q.t === 'commit' ? hb.commit(q.st, q.pi) : defaultDiscard(q.st, q.pi);
    q = duel.answer(v);
  }
}
// C6 the ANSWERS line under the hand: each name has its hover
ok('C6', /ans\.push\('<span data-tip="card:/.test(src('turnui.mjs')), 'the ANSWERS names under the hand have no hover');
ok('POP', n.commit > 100 && n.ground > 10 && n.guardUp > 5 && n.moves > 5, 'population too thin ' + JSON.stringify(n));
console.log('HUDCLEAN1 population: ' + JSON.stringify(n));
console.log('HUDCLEAN1 per check: ' + JSON.stringify(per));
for (const f of fails) console.log('FAIL', f);
console.log('HUDCLEAN1 CHECK: ' + pass + '/' + total + (process.env.HC_WEB ? ' (page: ' + process.env.HC_WEB + ')' : ''));
process.exitCode = pass === total ? 0 : 1;
