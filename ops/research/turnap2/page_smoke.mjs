import { start, options, play, botStep, view } from 'file:///E:/FightCamp/Lean/proto/twohands/turnap_page.mjs';
for (const over of [{}, { faceDown: 1 }]) { let bouts = 0, dec = 0, fdSeen = 0; for (const [a, b] of [['silk','iron'],['iron','ghost'],['ghost','silk']]) for (let s = 1; s <= 3; s++) { const G = start(a, b, s, over); let r = s * 99 + 1, g = 0;
  while (!G.over && g++ < 4000) { if (botStep(G)) continue; const o = options(G); if (!o.length) throw new Error('no options in phase ' + G.phase); fdSeen += o.some((x) => x.kind === 'fd') ? 1 : 0; r = (r * 1103515245 + 12345) % 2147483648; play(G, o[r % o.length]); dec++; }
  if (!G.over) throw new Error('not over'); view(G); bouts++; }
console.log('TURNAP_PAGE_SMOKE ok ' + (over.faceDown ? 'fd=1 ' : '') + 'bouts=' + bouts + ' player decisions=' + dec + (over.faceDown ? ' face-down offers=' + fdSeen : '')); }
