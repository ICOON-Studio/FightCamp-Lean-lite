// LLMPLAY (S610, owner's "Yes, run it" to Q-S294-449: Gemma and Strata play for the beginner numbers). A seat of the fight played
// by a LOCAL language model (Ollama gemma4 or the Strata desktop app) through the engine's own bot interface (commit / read / react),
// the way the page asks a player: his hand in words, the cards he cannot play now marked NOT NOW with the reason, his ? strip.
// Counts what the designer asked to measure (docs/S608_RECONCILIATION_AND_NEXT_WORK.md s8): refused attempts (the engine's checkPlan
// reason, retried with the reason shown), turns with nothing worth playing, unreadable answers, passes. Never a gate: a probe.
import { execFileSync } from 'node:child_process';
import { checkPlan, availability } from '../v12/turn.mjs';
import { canPlay } from '../v12/odds.mjs';
import { publicStrip, currentSlot, readCard } from '../v12/view.mjs';
import { kindBand } from '../v12/view.mjs';

const MODELS = {
  gemma: { url: 'http://127.0.0.1:11434/v1/chat/completions', model: 'gemma4:12b', extra: { reasoning_effort: 'none' } },   // both models think first unless told not to (S610: max_tokens ran out on the thinking)
  strata: { url: (process.env.STRATA_URL || 'http://127.0.0.1:47831') + '/v1/chat/completions', model: 'inkling-2-mini-gsq-rco-iq3_s', extra: { reasoning_effort: 'none' } },
};
const SYSTEM = `You play Puncher's Chance, a one-on-one MMA card fight, as a NEW player. Win by knocking him out (HEAD to 0), stopping him
(BODY or LEGS to 0), a submission, or the judges after 3 rounds. Each turn you put cards on your strip (a few places, a few points);
every card costs breath. Strikes only work at their ranges (LONG, MID, CLOSE). On HIS turn his cards show as ? (ATTACK or NO ATTACK,
an attack also says STRIKE, GRAPPLE or PUSH). You may Read one ? to see it (Reads are limited) and answer an attack with an answer
card (block, slip, sprawl...). Answer exactly in the form asked, nothing else.`;

export function ask(seat, prompt, maxTokens = 60) {
  const M = MODELS[seat];
  const body = JSON.stringify({ model: M.model, stream: false, max_tokens: maxTokens, temperature: 0.4, ...M.extra,
    messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: prompt }] });
  try {
    const out = execFileSync('curl', ['-s', '--max-time', '180', '-H', 'content-type: application/json', '--data-binary', '@-', M.url], { input: body, encoding: 'utf8', maxBuffer: 1 << 22 });
    const d = JSON.parse(out);
    return ((d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '').trim();
  } catch (e) { return ''; }
}

const cardLine = (st, pi, iid, n) => {
  const c = st.C[st.inst[iid]], ok = canPlay(st, pi, c);
  return n + '. ' + c.name + ' (' + c.kind.toLowerCase() + ', ' + c.ap + ' pt, ' + (c.cost_stamina ?? c.sta ?? 0) + ' breath'
    + (c.zones && c.zones.length ? ', target ' + c.zones.join('/') : '') + (c.legal_ranges && c.legal_ranges.length ? ', range ' + c.legal_ranges.join('/') : '') + ')'
    + (ok ? '' : '  NOT NOW');
};
const me = (st, pi) => { const f = st.f[pi], o = st.f[1 - pi];
  return 'Round ' + st.round + '. Range ' + st.range + (st.ground ? ', on the ground (' + st.ground + ')' : '') + '. You: head ' + f.head + ' body ' + f.body + ' legs ' + f.legs
    + ' breath ' + f.sta + ' Reads ' + f.reads + '. Him: head ' + o.head + ' body ' + o.body + ' legs ' + o.legs + ' breath ' + o.sta + '.'; };

// one LLM seat; S = the measures (shared object, the runner writes it out per bout)
export function makeLlmBot(seat, S) {
  return {
    name: 'LLM_' + seat,
    commit(st, pi) {
      const f = st.f[pi], ids = f.hand.concat(f.basics.filter((i) => !f.usedBasics.includes(st.inst[i])));
      const av = availability(st, pi);
      S.turns++; if (!av.attack) S.noAttack++;
      const list = ids.map((iid, i) => cardLine(st, pi, iid, i + 1)).join('\n');
      let note = '', plan = null;
      for (let tryN = 0; tryN < 3; tryN++) {
        const t0 = Date.now();
        const a = ask(seat, me(st, pi) + '\nYOUR TURN: up to ' + st.rules.slots + ' places and ' + st.rules.ap + ' points. Your cards:\n' + list + note
          + '\nAnswer with the card numbers in order, each strike with its target, like "2 HEAD, 5" or "4 BODY". Or PASS.');
        S.secs += (Date.now() - t0) / 1000; S.asks++;
        if (/^\s*pass/i.test(a)) { S.passes++; if (av.attack) S.passWithAttack++; return []; }
        const parts = a.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
        const p = [];
        let bad = !parts.length, nocard = 0;
        for (const x of parts) {
          const m = x.match(/(\d+)\s*([A-Za-z]*)/);
          if (!m) { bad = true; break; }
          if (!ids[+m[1] - 1]) { nocard = +m[1]; break; }
          const iid = ids[+m[1] - 1], c = st.C[st.inst[iid]], z = (m[2] || '').toUpperCase();
          p.push({ iid, zone: c.zones && c.zones.length ? (c.zones.includes(z) ? z : c.zones[0]) : null });
        }
        if (nocard) { S.refused++; S.reasons['no such card'] = (S.reasons['no such card'] || 0) + 1; note = '\n(REFUSED: there is no card ' + nocard + ' - your cards are 1 to ' + ids.length + '. Try again.)'; continue; }
        if (bad) { if (S.samples.length < 6) S.samples.push(a.slice(0, 120)); S.unreadable++; note = '\n(Your answer "' + a.slice(0, 40) + '" could not be read. Use the numbers.)'; continue; }
        const err = checkPlan(st, pi, p);
        if (!err) { plan = p; break; }
        S.refused++; S.reasons[err.replace(/ [a-z_0-9]+ at slot \d$/, '').replace(/ [a-z_0-9]+$/, '')] = (S.reasons[err.replace(/ [a-z_0-9]+ at slot \d$/, '').replace(/ [a-z_0-9]+$/, '')] || 0) + 1;
        note = '\n(REFUSED: ' + err + '. Try again.)';
      }
      if (!plan) { S.gaveUp++; return []; }
      return plan;
    },
    read(st, d, k) {
      if (st.f[d].reads <= 0 || st.f[d].token <= 0) return null;
      const strip = publicStrip(st), cur = currentSlot(st, k), s = strip[cur];
      if (!s || s.card || s.tell !== 'ATTACK') return null;
      S.readAsks++;
      const a = ask(seat, me(st, d) + '\nHIS TURN: his next card shows ? ATTACK' + (s.band ? ' · ' + s.band : '') + '. You have ' + st.f[d].reads + ' Reads. Read it? Answer YES or NO.', 8);
      if (/yes/i.test(a)) { S.reads++; return cur; }
      return null;
    },
    react(st, d, k, opts) {
      if (!opts.length) return null;
      const cur = currentSlot(st, k), r = readCard(st, k), s = publicStrip(st)[cur];
      const shown = r ? st.C[r.id].name + (r.zone ? ' to the ' + r.zone : '') : '? ATTACK' + (s && s.band ? ' · ' + s.band : '');
      const list = opts.map((iid, i) => (i + 1) + '. ' + st.C[st.inst[iid]].name).join('\n');
      S.reactAsks++;
      const a = ask(seat, me(st, d) + '\nHIS ATTACK: ' + shown + '. Your answers:\n' + list + '\nAnswer with one number, or 0 to take it.', 8);
      const n = +((a.match(/\d+/) || ['0'])[0]);
      if (n >= 1 && n <= opts.length) { S.answers++; return opts[n - 1]; }
      return null;
    },
  };
}
export const newMeasures = () => ({ turns: 0, noAttack: 0, asks: 0, secs: 0, passes: 0, passWithAttack: 0, unreadable: 0, refused: 0, reasons: {},
  gaveUp: 0, samples: [], readAsks: 0, reads: 0, reactAsks: 0, answers: 0 });
export { kindBand };
