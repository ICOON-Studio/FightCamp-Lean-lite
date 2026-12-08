// RULECHECK1 check 2 (PRODUCER / CONSUMER): every status, tag, effect, family, resource, card field, rule key and fighter
// flag the content or the rules declare - who produces it, who reads it. Source reads are found by text in the files the
// LIVE fight actually imports (walked from the engine entry points and the page's modules).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { findings } from './load.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), ENGINE = join(HERE, '..'), WEB = join(ENGINE, '..', 'web');
export function liveSources() {
  const seen = new Map();
  const walk = (file) => {
    if (seen.has(file) || !existsSync(file)) return;
    const src = readFileSync(file, 'utf8').replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '');
    seen.set(file, src);
    for (const m of src.matchAll(/(?:from\s+|import\()\s*'(\.[^']+\.mjs)'/g)) walk(resolve(dirname(file), m[1]));
  };
  walk(join(ENGINE, 'v12', 'turn.mjs')); walk(join(ENGINE, 'v12', 'bots.mjs'));
  for (const f of readdirSync(WEB)) if (f.endsWith('.mjs') && !/^(check|probe|make)_/.test(f)) walk(join(WEB, f));
  return seen;
}
const attacks = (C) => Object.values(C.cards).filter((c) => c.tell === 'ATTACK' && c.attack_family);

export function checkFlow(C) {
  const out = findings(), src = liveSources(), all = [...src.values()].join('\n');
  const engine = [...src].filter(([f]) => !f.startsWith(WEB)).map(([, s]) => s).join('\n');
  const cards = Object.values(C.cards);
  const read = (name, text = all) => new RegExp('(\\.|\\?\\.)' + name + '\\b|\\[\'' + name + '\'\\]|[{,]\\s*' + name + '\\s*[,}][^\\n]*=\\s*(c|R|rc)\\b').test(text);
  const add = (finding, ids, how) => out.add(finding, ids, how);
  // statuses
  const applied = new Map(), required = new Map();
  for (const c of cards) {
    for (const s of c.applies_status || []) applied.set(s, (applied.get(s) || []).concat(c.id));
    for (const s of c.requires_status || []) required.set(s, (required.get(s) || []).concat(c.id));
  }
  if (!read('applies_status', engine) && applied.size) add('declared but never read: card field applies_status (the engine uses its own rules for these statuses)', [...applied].map(([s, l]) => s + ' on ' + l.join(',')).join('; '), 'source scan');
  for (const [s, l] of required) {
    if (!applied.has(s)) add('status required but no card produces it', s + ' (' + l.join(',') + ')', 'content');
    if (!engine.includes("'" + s + "'")) add('status required but the engine never checks it', s, 'source scan');
  }
  for (const [s, l] of applied) if (!required.has(s) && !engine.includes("'" + s + "'")) add('status produced but never read', s + ' (' + l.join(',') + ')', 'content + source scan');
  // tags
  for (const t of new Set(cards.flatMap((c) => c.tags || []))) if (!engine.includes("'" + t + "'")) add('tag declared but never read', t, 'source scan');
  // attack families <-> answers
  const made = new Set(attacks(C).flatMap((c) => (typeof c.attack_family === 'object' ? Object.values(c.attack_family) : [c.attack_family])));
  const answered = new Set(cards.filter((c) => c.reaction).flatMap((c) => Object.keys(c.reaction.answers)));
  for (const f of answered) if (!made.has(f)) add('answer family no attack card produces', f + ' (' + cards.filter((c) => c.reaction && f in c.reaction.answers && !c.basic).map((c) => c.id).join(',') + ')', 'content');
  for (const f of made) if (f !== 'FEINT' && !cards.some((c) => c.reaction && !c.basic && Object.keys(c.reaction.answers)[0] === f)) add('attack family with no specialist answer (rules.narrow: a specialist stops only its first family)', f, 'content');
  // effects
  const handled = new Set([...engine.matchAll(/case '([A-Z_]+)':/g)].map((m) => m[1]));
  const used = new Set(cards.map((c) => c.effect_id).filter(Boolean));
  for (const e of used) if (!handled.has(e)) add('effect declared but the engine has no handler', e, 'content + source scan');
  const special = /function special\(st, a, c\)[\s\S]*?\n}\n/.exec(engine);
  for (const m of (special ? special[0] : '').matchAll(/case '([A-Z_]+)':/g)) if (!used.has(m[1])) add('effect handled but no card produces it', m[1], 'source scan');
  // card and reaction fields
  const INFO = new Set(['id', 'name', 'src', 'type', 'rarity']);
  for (const k of new Set(cards.flatMap((c) => Object.keys(c)))) if (!INFO.has(k) && k !== 'applies_status' && !read(k)) add('card field declared but never read', k, 'source scan');
  for (const k of new Set(cards.filter((c) => c.reaction).flatMap((c) => Object.keys(c.reaction)))) if (!read(k)) add('answer field declared but never read', 'reaction.' + k + ' (' + cards.filter((c) => c.reaction && k in c.reaction).length + ' cards)', 'source scan');
  // rule keys
  for (const k of Object.keys(C.rules)) if (!read(k) && !engine.includes("'" + k + "'")) add('rule key declared but never read', 'rules.' + k + ' = ' + JSON.stringify(C.rules[k]), 'source scan');
  // fighter flags (f.arm.x, f.roundArm.x) and fighter fields: written v read
  const flags = new Set([...engine.matchAll(/\.(arm|roundArm)\.(\w+)/g)].map((m) => m[1] + '.' + m[2]));
  for (const k of flags) {
    const hits = [...engine.matchAll(new RegExp('\\.' + k.replace('.', '\\.') + '\\b(\\s*(\\+=|-=|=(?!=)))?', 'g'))];
    if (!hits.some((m) => !m[2])) add('flag set but never read', k, 'source scan');
    if (!hits.some((m) => m[2])) add('flag read but never set', k, 'source scan');
  }
  const nf = /function newFighter[\s\S]*?return \{([\s\S]*?)\n  \};/.exec(src.get(join(ENGINE, 'v12', 'state.mjs')));
  for (const k of new Set([...(nf ? nf[1] : '').matchAll(/(?:^|[,{\n])\s*(\w+)(?=\s*[:,\n])/g)].map((m) => m[1]))) {
    if (!new RegExp('\\.' + k + '\\b(?!\\s*(=(?!=)|\\+=|-=|\\+\\+|--))').test(all)) add('fighter field kept but never read', k, 'source scan');
  }
  // resources: a cost some card asks must have a producer
  const gains = { mom: /\.mom = Math\.min\(/, reads: /\.reads(\s*\+=| = Math\.min\()/, sta: /\.sta = Math\.min\(/ };
  for (const [k, re] of Object.entries(gains)) if (!re.test(engine)) add('resource with no producer', k, 'source scan');
  return { found: out.list(), summary: 'producer/consumer: ' + src.size + ' live source files, ' + cards.length + ' cards, ' + Object.keys(C.rules).length + ' rule keys, ' + flags.size + ' flags' };
}
