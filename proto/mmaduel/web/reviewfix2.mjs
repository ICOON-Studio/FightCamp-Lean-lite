// REVIEWFIX2 (S610, docs/review609/fable/REVIEW609_FABLE.md section 2): the defects a judge met in play - lines that said
// something untrue, a click that swapped instead of adding, screens that reloaded or could not be reached. No rule here:
// every list is the engine's own (planOptions, posOf, the log); this file only says it right. Pure (no DOM): check_reviewfix2.mjs.
import { posOf } from '../engine/v12/state.mjs';

// 3. A knockout is a KNOCKDOWN the bout ends on (the engine logs KNOCKDOWN, then OVER with a KO / TKO method).
export const isKO = (log, i) => { const n = log && log[i + 1]; return !!n && n.t === 'OVER' && /^(KO|TKO)/.test(n.method || ''); };
// the words of a knockdown event (log[i]) for the log line, the ribbon and the position box; H = the human seat
export function kdWords(log, i, H) {
  const e = log[i], ko = isKO(log, i), him = e.p === H;
  return { title: ko ? 'KNOCKOUT' : 'KNOCKDOWN', sub: ko ? (him ? 'he is out' : 'you are out') : (him ? 'he is down' : 'you are down') };
}

// 4. The YOUR TURN header: what a click does where you are (on the ground there is no floor step).
// targets: the click targets that have a card now (planOptions(...).map(o => o.target)).
export function turnHint(st, pi, targets) {
  const at = posOf(st, pi), T = new Set(targets || []);
  if (at === 'KNOCKED_DOWN') return 'you are down · click yourself to get up or breathe';
  if (at === 'OVER_DOWNED') return 'he is down · click his body to follow him down · yourself to breathe';
  if (st.ground) {
    const top = st.ground.top === pi;
    return 'on the ground · click his head, body or legs to ' + (top ? 'strike, pass or submit' : 'strike, sweep or submit')
      + (T.has('floor') ? ' · the floor to stand away' : '') + ' · yourself to ' + (top ? 'set up or breathe' : 'escape, get up or breathe');
  }
  return 'click his head, body or legs · the floor to step · yourself to set up';
}

// 5. ADD, NOT SWAP: the panel line under a strip card that is selected (a click there swaps; anywhere else adds)
export const SWAP_LINE = 'This card is on your strip: click a card below to SWAP it, TAKE IT OFF, or BACK to add more cards.';

// 10. A new bout from the pick screen draws a new number, unless the player typed one.
// shown = the number on the pick screen, typed = what the box holds now, fought = the last bout's number.
export function boutNumber(shown, typed, fought, draw) {
  const t = String(typed == null ? '' : typed).trim();
  if (t && t !== String(shown)) return t;                  // the player typed a number: play it
  if (String(shown) === String(fought)) return draw();    // the box still shows the last bout's number: a new one
  return String(shown);
}
// the number the pick screen shows when it opens: never the bout just fought
export const pickNumber = (seed, fought, draw) => (String(seed) === String(fought) ? draw() : String(seed));

// 8. The Gauntlet plays LIVE unless the player picks a rule set for the run itself (on its pick screen).
export const runRules = (picked, live) => picked || live;

// 7. Settings: the Rules row in a few words (each set's own line is its hover), not the 150-word essay
export const RULES_ROW = 'LIVE is the game as it plays now; TEST is the next rules being tried; OLD sets are kept to compare. Hover a set for what it changes.';
