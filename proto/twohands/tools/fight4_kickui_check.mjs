// KICKUI1 (S600): the owner's kickboxing screen bugs that a node check can see (the rules' one legality, one wording, the corner,
// the debug line). The page itself: tools/fight4_kickui_page.py.   node proto/twohands/tools/fight4_kickui_check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newGame, planLegal, planWhy, KICK_END, TUNE, cornerGives } from '../core/fight4_rules.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), rd = (f) => fs.readFileSync(path.join(here, '..', f), 'utf8');
let ok = 0, bad = 0; const t = (name, v) => { if (v) ok++; else { bad++; console.log('FAIL ' + name); } };
const at = (d) => { const G = newGame('silk', 'iron', 3, 'kickboxing'); G.phase = 'lead'; G.lead = 0; G.x = [3, 3 + d]; return G; };
const P = (c, mv) => ({ step: 'none', combo: c, mv: mv || [[], ...c.map(() => [])] });
t('bug 1: Low Kick -> Jab is not legal, the reason is the one wording', !planLegal(at(2), P(['lowk', 'jab'])) && planWhy(at(2), P(['lowk', 'jab'])) === KICK_END);
t('bug 1: Jab -> Knee -> Cross is not legal, same wording', planWhy(at(1), P(['jab', 'knee', 'cross'])) === KICK_END);
t('bug 2: two kicks are never legal, same wording', planWhy(at(2), P(['jab', 'lowk', 'bodyk'])) === KICK_END && planWhy(at(3), P(['teep', 'bodyk'])) === KICK_END);
t('a kick LAST is legal: Jab -> Cross -> Body Kick', planWhy(at(2), P(['jab', 'cross', 'bodyk'])) === '');
t('planLegal is planWhy === "" on reach, stamina, steps', planWhy(at(3), P(['hook'])).includes('does not reach') && !planLegal(at(3), P(['hook'])) && planWhy(at(2), P(['jab'], [['back', 'in'], []])) === 'undoes your last step');
{ const G = at(2); G.f[0].st = 1; t('stamina: the reason names the cost', /^needs \d+ stamina, you have 1$/.test(planWhy(G, P(['jab', 'cross'])))); }
t('KICK_END is "A kick ends the combination"', KICK_END === 'A kick ends the combination');
const page = ['fight4.html', 'cardface.js', 'f4_hand.js', 'fight4_hud.js', 'f4_strip.js'].map(rd).join('\n');
t('bug 3: no second wording of the kick rule on the page', !/kick ends it|one kick only|one kick a combination|a kick ends the combination \(/.test(page));
t('bug 7: the debug line "his kicks from ..." is gone', !/his kicks from/.test(rd('fight4.html')));
const { cornerShown } = await import('../fight4_hud.js').catch(() => ({}));
if (cornerShown) { const G = newGame('silk', 'iron', 3, 'kickboxing'), f = G.f[0], g = (p) => cornerGives(f, p);
  t('bug 5: a full head is not offered (Ice and the towel +0)', !cornerShown(g, !!TUNE.cornerBreath).includes('cut'));
  f.head -= 9; f.st -= 2; t('bug 5: a hurt head and a used tank are offered', cornerShown(g, 1).includes('cut') && cornerShown(g, 1).includes('legs'));
  t('bug 5: never no pick at all', cornerShown(() => 0, 0).length === 1); } else t('fight4_hud.js imports in node', false);
console.log(`KICKUI_CHECK ok=${ok} bad=${bad}`); process.exit(bad ? 1 : 0);
