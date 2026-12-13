// FIGHT2PORT3B (S621): what the page's screen files hold besides the rules - which painting a card shows where the men are (scene.mjs),
// the four fighters' lines (run.mjs WHO), the style names and the powers' words (hud.mjs), the six boxes of "How it plays"
// (screens.mjs) - read OUT OF those files (they need a browser, so they are not imported) and written as one json for the game.
// Nothing here is typed by hand.   node tools/fight2/dump_art.mjs [--check]   (--check: exit 1 when the json is not the page's)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), WEB = join(ROOT, 'proto/mmaduel/fight2/web'), OUT = join(ROOT, 'assets/data/fight2_art.json');
const src = f => readFileSync(join(WEB, f), 'utf8').replace(/\r/g, '');
// the literal after `const NAME = `, up to its closing bracket (strings are skipped, so a bracket in the words does not end it)
function table(text, name) {
  const at = text.indexOf(`const ${name} = `); if (at < 0) throw new Error(`no ${name}`);
  const from = at + `const ${name} = `.length; let i = from, deep = 0, q = '';
  for (; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue; }
    if (c === "'" || c === '"' || c === '`') q = c; else if (c === '{' || c === '[') deep++; else if ((c === '}' || c === ']') && --deep === 0) break;
  }
  return new Function(`return ${text.slice(from, i + 1)}`)();
}
const scene = src('scene.mjs'), hud = src('hud.mjs'), run = src('run.mjs'), scr = src('screens.mjs');
const panel = scr.slice(scr.indexOf('export function rulesPanel'), scr.indexOf('// the best turn of a man'));
const RULES = [...panel.matchAll(/<h3>(.*?)<\/h3><p>(.*?)<\/p>/g)].map(m => [m[1], m[2]]);
const D = { ART: table(scene, 'ART'), TOPART: table(scene, 'TOPART'), LOWART: table(scene, 'LOWART'), POS: table(scene, 'POS'), RANGE: { long: 'LONG', mid: 'MID', close: 'CLOSE' }, ARTN: table(hud, 'ARTN'), POWERS: table(hud, 'POWERS'), PLACE: table(hud, 'PLACE'), WHO: table(run, 'WHO'), RULES };
const pics = new Set(['ART', 'TOPART', 'LOWART'].flatMap(k => Object.values(D[k])));
for (const p of pics) if (!existsSync(join(ROOT, 'assets/fight2/cards', p + '.webp'))) { console.error('missing painting', p); process.exitCode = 1; }
if (RULES.length !== 6) { console.error('How it plays has', RULES.length, 'boxes, not 6'); process.exitCode = 1; }
const text = JSON.stringify(D, null, 1) + '\n';
if (process.argv.includes('--check')) { const same = existsSync(OUT) && readFileSync(OUT, 'utf8').replace(/\r/g, '') === text; console.log(same ? 'fight2_art.json is the page\'s' : 'fight2_art.json is STALE'); if (!same) process.exitCode = 1; } else { writeFileSync(OUT, text); console.log('wrote', OUT, Object.keys(D.ART).length, 'cards,', pics.size, 'paintings'); }
