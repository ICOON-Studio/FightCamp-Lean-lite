// MMAART2 (S607): makes our own vector art for the fight page - the status icons (img/status), the hit sprites, the ink stamp
// frame, the finish icons (img/fx) and the arena's truss / banner / crowd shapes (img/arena). Drawn in code, nothing generated
// or bought (owner S607: "do not use ludo for art, i want you to make your own"). node proto/mmaduel/web/make_art.mjs
// (img/arena/ropes.webp is cut from our ring painting by make_arena.py.)
import { writeFileSync, mkdirSync } from 'node:fs';
const IMG = new URL('./img/', import.meta.url);
const put = (p, s) => { const u = new URL(p, IMG); mkdirSync(new URL('.', u), { recursive: true }); writeFileSync(u, s); };
const svg = (body, vb = '0 0 64 64', extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra}>${body}</svg>\n`;
// one style for every status icon: 64 px, white, 5 px round strokes (a few small filled parts); the page recolours them by CSS mask
const S = (d) => `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const STATUS_SVG = {
 "rattled": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"38\" r=\"14\"/><path d=\"M24 36h4M36 36h4M26 45q6-4 12 0\"/></g><g fill=\"#fff\"><path d=\"M14 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/><path d=\"M32 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/><path d=\"M50 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/></g>",
 "winded": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 14v14M30 28c-10-4-18 6-18 18 0 8 4 10 10 8 6-2 8-8 8-14V28zM34 28c10-4 18 6 18 18 0 8-4 10-10 8-6-2-8-8-8-14V28z\"/><path d=\"M34 14v14\"/></g>",
 "limping": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 6v22l-4 16 6 14h12\"/><path d=\"M38 20l6 6-6 4 6 6-6 4\"/></g>",
 "gassed": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"18\" width=\"42\" height=\"28\" rx=\"4\"/><path d=\"M56 27v10\"/></g><rect x=\"14\" y=\"24\" width=\"8\" height=\"16\" fill=\"#fff\"/>",
 "cage": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"8\" width=\"48\" height=\"48\" rx=\"3\"/><path d=\"M8 32L32 8M8 56L56 8M32 56L56 32M8 32l24 24M8 8l48 48M32 8l24 24\"/></g>",
 "focus": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"18\"/><path d=\"M32 4v10M32 50v10M4 32h10M50 32h10\"/></g><circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"#fff\"/>",
 "opening": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 8L10 14v16c0 12 8 20 16 24\"/><path d=\"M38 8l16 6v16c0 12-8 20-16 24\"/><path d=\"M32 18v22M24 32l8 8 8-8\"/></g>",
 "combo": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"24\" width=\"26\" height=\"16\" rx=\"8\"/><rect x=\"32\" y=\"24\" width=\"26\" height=\"16\" rx=\"8\"/><path d=\"M24 32h16\"/></g>",
 "offbal": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 40L56 22\"/><path d=\"M32 31l-10 23h20z\"/></g><circle cx=\"14\" cy=\"28\" r=\"6\" fill=\"#fff\"/>",
 "chopped": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 6v52M42 6v52\"/><path d=\"M12 20l40 6M12 34l40 6M12 48l40 6\"/></g>",
 "ribs": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6v52\"/><path d=\"M32 16c-12 0-20 4-22 10M32 16c12 0 20 4 22 10M32 28c-12 0-20 4-22 10M32 28c12 0 20 4 22 10M32 40c-10 0-16 3-18 8M32 40c10 0 16 3 18 8\"/></g>",
 "surecrit": "<path d=\"M32 2l7 17 18-6-10 16 15 11-19 2 2 19-13-14-13 14 2-19-19-2 15-11-10-16 18 6z\" fill=\"#fff\"/><path d=\"M32 20v14\" stroke=\"#000\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"42\" r=\"3\" fill=\"#000\"/>",
 "guard": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z\"/><path d=\"M22 31l7 7 13-14\"/></g>",
 // S623: the new fight's statuses (engine/status.mjs)
 "cut": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6c10 14 17 22 17 32a17 17 0 0 1-34 0C15 28 22 20 32 6z\"/></g>",
 "pushed": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M56 32H14M28 16L12 32l16 16\"/><path d=\"M54 14v36\"/></g>",
 "lock": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"12\" y=\"28\" width=\"40\" height=\"28\" rx=\"4\"/><path d=\"M20 28V20a12 12 0 0 1 24 0v8M32 38v8\"/></g>",
 "calm": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><path d=\"M25 22v20M39 22v20\"/></g>",
 "freehit": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 22h44v7a4 4 0 0 0 0 8v7H10v-7a4 4 0 0 0 0-8z\"/><path d=\"M26 28v10M36 28v10\"/></g>",
 "shot": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"16\" cy=\"18\" r=\"7\"/><path d=\"M18 30l14 8 12 2M32 38l-6 14H12M44 40l10-12M44 40l8 12\"/></g>",
 "up": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 56V12M16 28l16-18 16 18\"/></g>",
 "grip": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 22c14-12 30-12 44 0M10 42c14 12 30 12 44 0\"/><path d=\"M54 22l-10 2M10 42l10-2\"/><circle cx=\"32\" cy=\"32\" r=\"6\"/></g>",
 "return": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M50 18A22 22 0 1 0 54 36\"/><path d=\"M52 6v14H38\"/></g>",
 "breath": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 24h30a8 8 0 1 0-8-8M8 36h42a8 8 0 1 1-8 8M8 48h18\"/></g>",
 "eye": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 32c8-12 18-18 28-18s20 6 28 18c-8 12-18 18-28 18S12 44 4 32z\"/><circle cx=\"32\" cy=\"32\" r=\"8\"/></g>",
 "grit": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M34 6c2 12 16 16 16 32a18 18 0 0 1-36 0c0-8 4-12 8-18 2 6 4 8 8 10 0-10-2-16 4-24z\"/></g>",
 "cards": "<g fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"10\" y=\"14\" width=\"26\" height=\"38\" rx=\"3\"/><path d=\"M40 16l12 4-8 34-8-2\"/></g>"
};
for (const [k, b] of Object.entries(STATUS_SVG)) put('status/' + k + '.svg', svg(b));
// hit sprites and finish icons (200 px, centre 100,100)
const rays = (n, r0, r1, w, rot = 0, jag = 0) => Array.from({ length: n }, (_, i) => { const a = rot + i * 2 * Math.PI / n, rr1 = r1 * (1 - (i % 2) * jag); return `<path d="M${(100 + Math.cos(a) * r0).toFixed(1)} ${(100 + Math.sin(a) * r0).toFixed(1)}L${(100 + Math.cos(a) * rr1).toFixed(1)} ${(100 + Math.sin(a) * rr1).toFixed(1)}" stroke-width="${w}"/>`; }).join('');
const star = (n, r0, r1, rot = 0) => { let p = ''; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r0 : r1, a = rot + i * Math.PI / n; p += (i ? 'L' : 'M') + (100 + Math.cos(a) * r).toFixed(1) + ' ' + (100 + Math.sin(a) * r).toFixed(1); } return p + 'Z'; };
const FX = {
  impact_jab: svg(`<g stroke="#fff" stroke-linecap="round">${rays(6, 22, 52, 7, 0.3)}</g><circle cx="100" cy="100" r="12" fill="#fff"/>`, '0 0 200 200'),
  impact_power: svg(`<path d="${star(9, 26, 70, 0.2)}" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/><g stroke="#fff" stroke-linecap="round">${rays(9, 76, 96, 6, 0.55)}</g>`, '0 0 200 200'),
  impact_crit: svg(`<path d="${star(12, 30, 92, 0.1)}" fill="#ffd33d" stroke="#111" stroke-width="6" stroke-linejoin="round"/><path d="${star(12, 16, 52, 0.36)}" fill="#fff"/><g stroke="#ffd33d" stroke-linecap="round">${rays(12, 92, 99, 5, 0.36)}</g>`, '0 0 200 200'),
  sweat_drop: svg('<path d="M10 1C14 8 18 12 18 16a8 8 0 0 1-16 0c0-4 4-8 8-15z" fill="#dff1ff" stroke="#4d7fa8" stroke-width="1.5"/><path d="M7 15a3 3 0 0 0 3 3" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>', '0 0 20 26'),
  impact_frame: svg('<rect width="16" height="9" fill="#fff"/>', '0 0 16 9'),
  stamp_frame: svg('<defs><filter id="ink" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.7 1.25"/><feComposite in="SourceGraphic" operator="in"/></filter></defs><g filter="url(#ink)"><path d="M6 8L234 4 236 92 4 96z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M16 17L224 14 226 83 14 86z" fill="none" stroke="#fff" stroke-width="3"/></g>', '0 0 240 100'),
  camera_flash: svg(`<path d="${star(4, 5, 40, 0)}" fill="#fff"/><path d="${star(4, 3, 20, Math.PI / 4)}" fill="#fff"/>`, '0 0 200 200'),
  ko_burst: svg(`<g fill="#fff">${Array.from({ length: 14 }, (_, i) => { const a = i * 2 * Math.PI / 14 + 0.1, r0 = 60, r1 = 96 + ((i * 37) % 20), w = 0.07; return `<path d="M${(100 + Math.cos(a - w) * r0).toFixed(1)} ${(100 + Math.sin(a - w) * r0).toFixed(1)}L${(100 + Math.cos(a) * r1).toFixed(1)} ${(100 + Math.sin(a) * r1).toFixed(1)}L${(100 + Math.cos(a + w) * r0).toFixed(1)} ${(100 + Math.sin(a + w) * r0).toFixed(1)}Z"/>`; }).join('')}</g>`, '0 0 200 200'),
  tko_wave: svg(S('<path d="M10 54L42 14M54 54L22 14"/><path d="M42 14l6-6M22 14l-6-6"/>').replace('stroke-width="5"', 'stroke-width="7"'), '0 0 64 64'),
  sub_tap: svg(S('<path d="M20 58V24a5 5 0 0 1 10 0v14M30 34a5 5 0 0 1 10 0v6M40 38a5 5 0 0 1 10 0v6c0 8-4 14-10 14H24"/><path d="M14 10l4 6M30 4v8M46 10l-4 6"/>'), '0 0 64 64'),
  judge_card: svg('<path d="M6 4h52v56H6z" fill="#f3efe4" stroke="#111" stroke-width="3"/><path d="M12 14h40M12 22h40" stroke="#b8ae98" stroke-width="2"/>', '0 0 64 64'),
  bell: svg(S('<path d="M16 46c4-4 4-10 4-18a12 12 0 0 1 24 0c0 8 0 14 4 18z"/><path d="M28 52a4 4 0 0 0 8 0M32 8v4"/>'), '0 0 64 64'),
};
for (const [k, b] of Object.entries(FX)) put('fx/' + k + '.svg', b);
// the arena: a lighting truss with six lamp cans (flat faces, no beams), the cage-side banner, a set of crowd silhouettes
let truss = '<g stroke="#1c2432" stroke-width="4" fill="none"><path d="M0 6H1920M0 30H1920"/>';
for (let x = 0; x < 1920; x += 40) truss += `<path d="M${x} 6L${x + 20} 30L${x + 40} 6"/>`;
truss += '</g>';
for (const x of [380, 620, 860, 1060, 1300, 1540]) truss += `<g transform="translate(${x} 30)"><rect x="-6" y="0" width="12" height="10" fill="#1c2432"/><path d="M-18 10h36l-6 26h-24z" fill="#111722" stroke="#2c3648" stroke-width="2"/><rect x="-11" y="33" width="22" height="5" rx="2" fill="#f4ecd2"/></g>`;
put('arena/truss.svg', svg(truss, '0 0 1920 72'));
put('arena/banner.svg', svg('<path d="M0 0H560L540 52H0z" fill="#0b1220"/><path d="M0 0H560" stroke="#ffd33d" stroke-width="3"/><path d="M0 49H541" stroke="#22304a" stroke-width="3"/><g fill="#ffd33d" opacity=".85"><path d="M24 12h14l-5 28H19zM44 12h14l-5 28H39z"/></g>', '0 0 560 52'));
let ppl = '';
for (let i = 0; i < 6; i++) { const x = 30 + i * 60, h = 34 + (i * 7) % 10, w = 24 + (i * 5) % 8; ppl += `<g transform="translate(${x} 100)" fill="#fff"><ellipse cx="0" cy="${-h - 14}" rx="${9 + i % 3}" ry="${11 + i % 2}"/><path d="M${-w} 0C${-w} ${-h} ${-w / 2} ${-h} 0 ${-h}S${w} ${-h} ${w} 0z"/></g>`; }
put('arena/crowd_people.svg', svg(ppl, '0 0 380 100'));
console.log('made', Object.keys(STATUS_SVG).length, 'status icons,', Object.keys(FX).length, 'fx files, 3 arena files');
