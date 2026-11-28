// MMCPLAY1 (our code): make one of their obfuscated modules READABLE for notes (string-table calls -> literals,
// proxy-object string constants -> literals). Output goes to the scratch folder only; it is never run and never
// copied into the repo. Usage: node deob.mjs <in.js> <out.js>
import fs from 'node:fs';
import vm from 'node:vm';
const [, , inp, out] = process.argv;
const s = fs.readFileSync(inp, 'utf8');
const skipStr = (j) => { const q = s[j]; for (j++; j < s.length; j++) { if (s[j] === '\\') j++; else if (s[j] === q) return j; } return j; };
const close = (j, open, shut) => { let d = 0; for (; j < s.length; j++) { const c = s[j]; if (c === "'" || c === '"' || c === '`') j = skipStr(j); else if (c === open) d++; else if (c === shut && --d === 0) return j; } return j; };
const fnSrc = (i) => s.slice(i, close(s.indexOf('{', i), '{', '}') + 1);
// 1. string-array functions: function X(){const a=[...];X=function(){return a;};return X();}
const arrays = [];
for (const m of s.matchAll(/function (_0x[0-9a-f]+)\(\)\{/g)) { const src = fnSrc(m.index); if (src.includes(m[1] + '=function(){')) arrays.push({ name: m[1], src }); }
// 2. decoders: functions that call an array function
const decoders = [], cand = [];
for (const m of s.matchAll(/function (_0x[0-9a-f]+)\(_0x[0-9a-f]+,_0x[0-9a-f]+\)\{/g)) cand.push({ name: m[1], src: fnSrc(m.index) });
const known = new Set(arrays.map((a) => a.name)), globalAlias = [];
for (let grow = true; grow;) { grow = false;
  for (const c of cand) if (!known.has(c.name) && [...known].some((k) => c.src.includes(k + '(') || c.src.includes('=' + k + ','))) { decoders.push(c); known.add(c.name); grow = true; }
  for (const m of s.matchAll(/(?:^|[;}])\s*(?:const|var|let) (_0x[0-9a-f]+)=(_0x[0-9a-f]+);/g)) if (known.has(m[2]) && !known.has(m[1])) { globalAlias.push('var ' + m[1] + '=' + m[2] + ';'); known.add(m[1]); grow = true; }
}
// 3. rotation IIFEs: (function(a,b){...}(arrayFn, number));
const rots = [];
for (const m of s.matchAll(/\(function\(_0x[0-9a-f]+,_0x[0-9a-f]+\)\{/g)) {
  const e = close(m.index, '(', ')'); const src = s.slice(m.index, e + 1);
  if ([...known].some((a) => src.includes('}(' + a + ','))) rots.push(src + ';');
}
const ctx = {}; vm.createContext(ctx);
vm.runInContext([...arrays.map((a) => a.src), ...decoders.map((d) => d.src), ...globalAlias, ...rots, 'this.T={' + decoders.map((d) => d.name + ':' + d.name).join(',') + '};'].join('\n'), ctx);
// 4. aliases: const A=B where B is a decoder (or an alias of one), to a fixed point
const alias = new Map(decoders.map((d) => [d.name, d.name]));
for (let changed = true; changed;) { changed = false; for (const m of s.matchAll(/(_0x[0-9a-f]+)=(_0x[0-9a-f]+)[,;)]/g)) if (alias.has(m[2]) && !alias.has(m[1])) { alias.set(m[1], alias.get(m[2])); changed = true; } }
let n = 0, w = 0, p = 0;
const num = String.raw`((?:\s*[-+]?\s*\(?-?0x[0-9a-f]+\)?\s*(?:\*\s*\(?-?0x[0-9a-f]+\)?)?)+)`;
const call = new RegExp(String.raw`\b(_0x[0-9a-f]{4,6})\(` + num + String.raw`(?:\s*,\s*'((?:[^'\\]|\\.)*)')?\)`, 'g');
const decode = (t) => t.replace(call, (m, fn, nexpr, key) => {
  if (!alias.has(fn)) return m;
  try { const v = ctx.T[alias.get(fn)](vm.runInContext(nexpr, ctx), key === undefined ? undefined : key.replace(/\\(.)/g, '$1')); if (typeof v !== 'string') return m; n++; return JSON.stringify(v); } catch { return m; }
});
// proxy call-wrappers: 'Abcde':function(a,b,..){return a(b,..);}  ->  X["Abcde"](f,  becomes  f(
const unwrap = (t) => {
  const wrap = new Set();
  for (const m of t.matchAll(/['"]([A-Za-z]{5})['"]:function\((_0x[0-9a-f]+)((?:,_0x[0-9a-f]+)*)\)\{return \2\(([^()]*)\);\}/g)) if (m[4] === m[3].slice(1)) wrap.add(m[1]);
  return t.replace(/\b_0x[0-9a-f]+\["([A-Za-z]{5})"\]\((_0x[0-9a-f]+|[A-Za-z_$][\w$]*),?/g, (m, k, f) => (wrap.has(k) ? (w++, f + '(') : m));
};
let r = s;
for (let i = 0; i < 3; i++) r = decode(unwrap(decode(r)));
// proxy-object string constants: 'abcde':"text" -> X["abcde"] becomes "text" (keys are random 5 letters)
const consts = new Map(), dup = new Set();
for (const m of r.matchAll(/['"]([A-Za-z]{5})['"]:("(?:[^"\\]|\\.)*"(?:\+"(?:[^"\\]|\\.)*"|\+'(?:[^'\\]|\\.)*')*)/g)) { if (consts.has(m[1]) && consts.get(m[1]) !== m[2]) dup.add(m[1]); consts.set(m[1], m[2]); }
r = r.replace(/\b_0x[0-9a-f]+\["([A-Za-z]{5})"\](?!\s*\()/g, (m, k) => (consts.has(k) && !dup.has(k) ? (p++, '(' + consts.get(k) + ')') : m));
fs.writeFileSync(out, r);
console.log(inp, '->', out, 'arrays', arrays.length, 'decoders', decoders.length, 'aliases', alias.size, 'strings', n, 'wrappers', w, 'proxy consts', p);
