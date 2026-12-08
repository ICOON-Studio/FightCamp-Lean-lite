// DEADTURN2 check (the RED_TEST): node check_deadturn2.mjs   (run from proto/mmaduel/engine)
// On TEST 1.8 (rules_v18.json + content_v18.json + rulings.json, as the page plays it), 16 pairings x 25 bouts LOOKAHEAD v LOOKAHEAD:
// D1 the designer's split is logged for every activation and its buckets sum to every activation (the log's START events);
// D2 each turn's attack count equals TOURNEY1's independent count (dead_t1 legalNow) and every useful non-attack is a legal one-card
//    plan that is not an attack, with a reason its re-resolution proves; every Read reason had room for a Read;
// D3 forced empty + single option under 30% of all turns and under 40% for every fighter, no-attack turns under 10%;
// D4 TEST 1.8 = its base (LIVE 1.6, or TEST 1.7 = 1.6 + FIVEFIX1's kit) + only the named changes (stats, damage, health, judge keys untouched).
// Red on main: there is no rules_v18.json and no deadturn2/taxo_d2.mjs.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const V18 = join(HERE, 'rules_v18.json');
ok(existsSync(V18), 'rules_v18.json exists'); ok(existsSync(join(HERE, 'content_v18.json')), 'content_v18.json exists'); ok(existsSync(join(HERE, 'deadturn2', 'taxo_d2.mjs')), 'deadturn2/taxo_d2.mjs exists');
if (fail) { console.log('RESULT: check_deadturn2 -> ' + pass + '/' + (pass + fail) + ' (red: no TEST 1.8)'); process.exit(1); }
const { runMatch, checkPlan } = await import('./v12/turn.mjs');
const { makeLookahead } = await import('./v12/bots.mjs');
const { hashSeed } = await import('./rng.mjs');
const { cardOf } = await import('./v12/odds.mjs');
const { legalNow } = await import('./tourney1/dead_t1.mjs');
const { classify, usefulOf, isAtk, BUCKETS } = await import('./deadturn2/taxo_d2.mjs');
const { loadD2 } = await import('./deadturn2/load_d2.mjs');
const C = loadD2('CTL', V18);
const NB = +(process.argv[2] || 25);   // bouts a pairing (16 pairings): 25 = 400 bouts, the 10% bar needs the sample
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const tot = BUCKETS.map(() => 0), byF = {};
let acts = 0, logged = 0, d2bad = 0, d2n = 0;
const spy = (bot) => new Proxy(bot, { get(t, k) {
  if (k !== 'commit') return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
  return (st, pi) => {
    const L = classify(st, pi), f = st.f[pi].id;
    logged++; tot[BUCKETS.indexOf(L.bucket)]++;
    const b = byF[f] || (byF[f] = BUCKETS.map(() => 0)); b[BUCKETS.indexOf(L.bucket)]++;
    // D2: the attack count against TOURNEY1's own count; each useful option re-proved
    if (legalNow(st, pi).atk !== L.atk.length) d2bad++;
    for (const [id, why] of Object.entries(L.useful)) {
      d2n++;
      const iid = st.f[pi].hand.concat(st.f[pi].basics).find((i) => st.inst[i] === id && checkPlan(st, pi, [{ iid: i, zone: (cardOf(st, i).zones[0] ?? null) }]) === null);
      const c = iid != null ? cardOf(st, iid) : null;
      if (!c || isAtk(c) || usefulOf(st, pi, iid, c.zones[0] ?? null) !== why || (why === 'read' && st.f[pi].reads >= st.rules.readsMax)) d2bad++;
    }
    return t.commit(st, pi);
  };
} });
for (const fa of F) for (const fb of F) for (let i = 0; i < NB; i++) {
  const s = hashSeed('checkD2', fa, fb, i);
  const { st } = runMatch(C, fa, fb, spy(makeLookahead(hashSeed(s, 'a'))), spy(makeLookahead(hashSeed(s, 'b'))), s, {});
  acts += st.log.filter((e) => e.t === 'START').length;
}
const n = tot.reduce((a, b) => a + b, 0), es = (v) => (v[0] + v[2]) / v.reduce((a, b) => a + b, 0), na = (v) => (v[0] + v[1]) / v.reduce((a, b) => a + b, 0);
ok(n === acts && logged === acts, 'D1 split sums to every activation (' + n + ' v ' + acts + ')');
console.log('SPLIT ' + BUCKETS.map((b, j) => b + ' ' + (100 * tot[j] / n).toFixed(1)).join(' ') + ' | E+S ' + (100 * es(tot)).toFixed(1) + ' no attack ' + (100 * na(tot)).toFixed(1));
console.log('BY FIGHTER ' + F.map((f) => f.replace('fighter_', '') + ' E+S ' + (100 * es(byF[f])).toFixed(1) + ' no attack ' + (100 * na(byF[f])).toFixed(1)).join('; '));
ok(d2bad === 0, 'D2 attack counts agree and ' + d2n + ' useful options re-proved (' + d2bad + ' bad)');
ok(es(tot) < 0.30, 'D3 forced empty + single option < 30% (' + (100 * es(tot)).toFixed(1) + ')');
for (const f of F) ok(es(byF[f]) < 0.40, 'D3 ' + f + ' E+S < 40% (' + (100 * es(byF[f])).toFixed(1) + ')');
ok(na(tot) < 0.10, 'D3 no-attack turns < 10% (' + (100 * na(tot)).toFixed(1) + ')');
// D4: v18 = its base + the named changes only
const r18 = JSON.parse(readFileSync(V18, 'utf8')), BASE = (r18.d2_changes && r18.d2_changes.base) || 'v16', r16 = JSON.parse(readFileSync(join(HERE, 'rules_' + BASE + '.json'), 'utf8'));
const c16 = JSON.parse(readFileSync(join(HERE, r16.content.file), 'utf8')), c18 = JSON.parse(readFileSync(join(HERE, 'content_v18.json'), 'utf8'));
const allowed = new Set(r18.d2_changes ? Object.keys(r18.d2_changes.rules || {}) : []);
const rk = new Set([...Object.keys(r16.rules), ...Object.keys(r18.rules)]);
ok([...rk].every((k) => allowed.has(k) || JSON.stringify(r16.rules[k]) === JSON.stringify(r18.rules[k])), 'D4 rules keys = ' + BASE + ' + the named ones');
const cardsOk = c16.cards.every((c) => { const d = c18.cards.find((x) => x.id === c.id); if (!d) return false; const a = { ...c }, b = { ...d }; const named = (r18.d2_changes.cards || {})[c.id] || {}; for (const k of Object.keys(named)) { delete a[k]; delete b[k]; } return JSON.stringify(a) === JSON.stringify(b); });
ok(cardsOk && c18.cards.length === c16.cards.length, 'D4 every card = ' + BASE + ' but the named fields (damage, odds untouched)');
ok(JSON.stringify(c16.fighters) === JSON.stringify(c18.fighters) && JSON.stringify(c16.decks) === JSON.stringify(c18.decks), 'D4 fighters (stats) and decks unchanged');
console.log('RESULT: check_deadturn2 -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);
