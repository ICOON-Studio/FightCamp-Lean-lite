"""careermap3_make.py - the painted career map WITH BRANCHES (S614).

The owner on look B (board Q-S294-461): "painted map but i do not see any brances for choices". This writes
docs/careermap3/city.html from docs/careermap2/city.html: the same code-drawn map (sea, coast, fields, four districts), but the
road is a web - every leg forks into two or three roads through different places and they meet again at the next fight.
    python tools/careermap3_make.py && python tools/render_mockup.py docs/careermap3/city.html docs/careermap3/city.png
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
src = (ROOT / "docs/careermap2/city.html").read_text(encoding="utf-8")

GRAPH = r"""// ---- CAREERMAP3: the road is a web. N = every stop, E = every road between two stops (waypoints, state)
const N = {
  gate: { x: 362, y: 748, k: 'gate' },
  f1a: { x: 318, y: 688, k: 'won', n: 'Danny Roe', s: 'Fight 1 - won', l: 'Won by knockout in round 2. $100 and a card.' },
  f1b: { x: 415, y: 700, k: 'bout', off: 1, n: 'Lee Park', s: 'Fight 1 - the road you did not take', l: 'A wrestler. You picked Danny Roe.' },
  g1: { x: 340, y: 612, k: 'won', n: 'Boxing gym', s: 'Done', l: 'Pad drill. Boxing +1.' },
  d1: { x: 425, y: 632, k: 'doc', off: 1, n: 'Clinic', s: 'The road you did not take', l: 'You were at full health, so you trained.' },
  you: { x: 452, y: 553, k: 'you' },
  a: { x: 585, y: 570, k: 'ev', open: 1, tag: 'COAST ROAD', n: 'The coast road', s: 'Road event', l: 'Something happens on the way: a small story with two or three choices. It can give cash, a card or a favour.' },
  b: { x: 600, y: 655, k: 'gym', open: 2, tag: 'THAI GYM', n: 'Thai gym', s: 'Gym of an art - $40', l: 'Kicks +1 and one kick card. From here: Sami, or the back room.' },
  c: { x: 548, y: 752, k: 'shop', open: 3, tag: 'GEAR SHOP', n: 'Gear shop', s: 'Shop - $90', l: 'One item for the whole run. You carry two.' },
  marco: { x: 745, y: 455, k: 'face' },
  sami: { x: 755, y: 575, k: 'face' },
  smoker: { x: 690, y: 725, k: 'hard', n: 'PIER 9 BACK ROOM', s: 'Fight 3 - the hard road', l: 'One round, odd rules, no rank. $180 cash and a rare card. Only the gym road and the shop road come here.', demo: 1 },
  teach: { x: 850, y: 500, k: 'teach', n: 'Old champion Alvarez', s: 'Teacher', l: 'His test: land 3 body shots in sparring. Pass and he teaches you one move, once.' },
  doc2: { x: 882, y: 580, k: 'doc', n: 'Clinic', s: 'Doctor - $50', l: 'Health +15%. Or fight on hurt and keep the cash.' },
  exam: { x: 965, y: 455, k: 'exam', n: 'Blue belt exam, or Koji Sato', s: 'Fight 4 - your pick', l: 'The exam opens the next row of your tree. Koji, No. 3, is the hard fight: $150, a rare card, his rank.' },
  ev2: { x: 1035, y: 372, k: 'ev', n: 'The north road', s: 'Road event', l: 'A second event. At most three in a run.' },
  gym2: { x: 1130, y: 405, k: 'gym', n: 'Wrestling room', s: 'Gym of an art - $40', l: 'Takedowns +1, or your second art.' },
  lev: { x: 1075, y: 270, k: 'bout', n: 'Lev Marsh', s: 'Fight 5', l: '$100 and a card. Ranked No. 6.' },
  rui: { x: 1125, y: 205, k: 'bout', n: 'Rui Castell', s: 'Fight 5', l: '$100 and a rare card. Ranked No. 5. Only the wrestling room road comes here.' },
  film: { x: 985, y: 312, k: 'teach', n: 'Film analyst', s: 'Teacher', l: 'Shows you two of the champion\'s habits before the belt fight.' },
  rest: { x: 1035, y: 140, k: 'doc', n: 'Rest day', s: 'Rest', l: 'Health back to 100%.' },
  tourn: { x: 930, y: 235, k: 'tourn', n: 'One-night tournament', s: 'Fight 6 - three men, one night', l: 'No rest between the two fights. $300 and a trophy item. One tournament a run.' },
  tarek: { x: 820, y: 152, k: 'hard', n: 'Tarek Mansour, No. 2', s: 'Fight 6 - the hard road', l: 'Win and you are next in line for the belt. $150 and a rare card.' },
  f7: { x: 655, y: 170, k: 'bout', n: 'Nadia Costa or Owen Hale', s: 'Fight 7 - at the docks', l: '$100 and a rare card.' },
  coach: { x: 590, y: 122, k: 'teach', n: 'Your coach', s: 'Last tune-up', l: 'Cut one card from your deck for $50.' },
  rest2: { x: 575, y: 240, k: 'doc', n: 'Rest at the docks', s: 'Rest', l: 'Health back to 100%. Then the ship.' },
  dock: { x: 482, y: 200, k: 'gate' },
};
const E = [
  ['gate', 'f1a', [], 'done'], ['gate', 'f1b', [], 'off'], ['f1a', 'g1', [], 'done'], ['f1a', 'd1', [[372, 668]], 'off'], ['f1b', 'd1', [], 'off'],
  ['g1', 'you', [[392, 572]], 'done'], ['d1', 'you', [], 'off'],
  ['you', 'a', [[520, 566]], 'open'], ['you', 'b', [[528, 602]], 'open'], ['you', 'c', [[496, 628], [516, 700]], 'open'],
  ['a', 'marco', [[640, 558], [690, 522]]], ['a', 'sami', [[670, 585]]], ['b', 'sami', [[680, 628]]], ['b', 'smoker', [[650, 700]]], ['c', 'smoker', [[620, 752]]],
  ['marco', 'teach', [[800, 470]]], ['sami', 'teach', [[805, 540]]], ['sami', 'doc2', [[820, 585]]], ['smoker', 'doc2', [[750, 668], [815, 625]]],
  ['teach', 'exam', [[910, 470]]], ['doc2', 'exam', [[935, 520]]],
  ['exam', 'ev2', [[1005, 405]]], ['exam', 'gym2', [[1050, 440]]],
  ['ev2', 'lev', [[1085, 333]]], ['gym2', 'lev', [[1112, 335]]], ['gym2', 'rui', [[1168, 330], [1162, 255]]],
  ['lev', 'film', [[1030, 300]]], ['lev', 'rest', [[1070, 200]]], ['rui', 'rest', [[1085, 165]]],
  ['film', 'tourn', []], ['rest', 'tourn', [[985, 185]]], ['rest', 'tarek', [[930, 135]]],
  ['tourn', 'f7', [[840, 232], [740, 205]]], ['tarek', 'f7', [[735, 172]]],
  ['f7', 'coach', []], ['f7', 'rest2', [[620, 215]]], ['coach', 'dock', [[530, 150]]], ['rest2', 'dock', [[525, 228]]],
];
const IN = [[560, 1010], [500, 920], [410, 822], [362, 748]];
const pts = (e) => [[N[e[0]].x, N[e[0]].y]].concat(e[2], [[N[e[1]].x, N[e[1]].y]]);
const ROADS = E.map(pts).concat([IN, [[990, 520], [1150, 560], [1400, 600]], [[900, 60], [940, 0]], [[1180, 250], [1290, 235], [1400, 215]], [[880, 640], [900, 760], [1010, 870], [1060, 1010]], [[300, 740], [250, 860], [240, 1010]]]);"""

OVERLAY = r"""const LANE = 'M420,200 Q372,150 318,150';
const stroke = (d, col, w, o, dash) => { const a = { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: o }; if (dash) { a['stroke-dasharray'] = dash; a['stroke-linecap'] = 'butt'; } el('path', a, route); };
const by = (st) => E.filter((e) => (e[3] || 'ahead') === st).map((e) => dOf(pts(e)));
for (const d of by('off')) { stroke(d, '#2c2015', 5, 0.4); stroke(d, '#cdbf9a', 2, 0.75, '4 7'); }
for (const d of by('ahead')) { stroke(d, '#2c2015', 7.5, 0.85); stroke(d, '#f4ecd2', 3.4, 0.95, '9 8'); }
for (const d of by('open')) { stroke(d, '#2c2015', 12, 1); stroke(d, '#fff6d8', 6.5, 1, '13 7'); }
for (const d of by('done').concat([dOf(IN)])) { stroke(d, '#2c2015', 10, 1); stroke(d, '#e0b548', 6, 1); }
el('path', { d: LANE, fill: 'none', stroke: '#16384a', 'stroke-width': 5, 'stroke-dasharray': '3 10', 'stroke-linecap': 'round' }, route);
el('path', { d: LANE, fill: 'none', stroke: '#f4ecd2', 'stroke-width': 2.5, 'stroke-dasharray': '3 10', 'stroke-linecap': 'round' }, route);

function banner(x, y, t, s, col) {
  const w = t.length * 11.5 + 30, gq = el('g', {}, labels);
  el('rect', { x: x - w / 2 + 3, y: y - 19, width: w, height: s ? 48 : 30, fill: '#2c2015', opacity: 0.35 }, gq);
  el('rect', { x: x - w / 2, y: y - 22, width: w, height: s ? 48 : 30, fill: '#f1e6c4', stroke: '#3b2a1a', 'stroke-width': 1.6 }, gq);
  el('text', { x, y: y + 1, 'font-family': 'Bebas', 'font-size': 25, fill: '#3b2a1a', 'text-anchor': 'middle', 'letter-spacing': 1.5 }, gq).textContent = t;
  if (s) el('text', { x, y: y + 19, 'font-family': 'Barlow', 'font-size': 15, fill: col, 'text-anchor': 'middle' }, gq).textContent = s;
}
banner(372, 772, '1  LOCAL HALL', 'Won 2 of 2', '#2f7a34');
banner(1105, 652, '2  REGIONAL SHOW', 'Fight 3 is here', '#96600a');
banner(1262, 150, '3  NATIONAL ARENA', 'Ahead', '#6b5a45');
banner(352, 318, '4  OVERSEAS CARD', 'By ship, to the belt fight', '#6b5a45');
el('text', { x: 300, y: 222, 'font-family': 'Bebas', 'font-size': 22, fill: '#3b2a1a', 'text-anchor': 'end', 'letter-spacing': 2 }, labels).textContent = 'BANGKOK';
el('text', { x: 44, y: 898, 'font-family': 'Bebas', 'font-size': 46, fill: '#3b2a1a', 'letter-spacing': 2 }, labels).textContent = 'THE ROAD TO THE BELT';
el('text', { x: 46, y: 920, 'font-family': 'Barlow', 'font-size': 16, fill: '#6b5a45' }, labels).textContent = 'Season 4 · 8 fights · you have won 2 · every fork is your pick';

// one drawing for every kind of place: the stops, the legend and the cards on the right use it
const INK = '#2c2015', RED = '#b5322c', GOLD = '#b98a1e';
function icon(k, q) {
  if (k === 'bout') el('circle', { r: 6.5, fill: 'none', stroke: INK, 'stroke-width': 2.8 }, q);
  if (k === 'hard') el('path', { d: 'M0,-9.5 l9.5,9.5 l-9.5,9.5 l-9.5,-9.5 z', fill: RED, stroke: INK, 'stroke-width': 1.2 }, q);
  if (k === 'exam') { el('rect', { x: -11, y: -4, width: 22, height: 8, rx: 2, fill: GOLD, stroke: INK, 'stroke-width': 1.2 }, q); el('rect', { x: -3.5, y: -6, width: 7, height: 12, rx: 1.5, fill: '#f4ecd2', stroke: INK, 'stroke-width': 1.8 }, q); }
  if (k === 'tourn') { el('path', { d: 'M-7.5,-9 h15 v4 a7.5,7.5 0 0 1 -15,0 z', fill: GOLD, stroke: INK, 'stroke-width': 1.5 }, q); el('path', { d: 'M0,2.5 v5 M-5.5,9 h11', stroke: INK, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, q); }
  if (k === 'gym') { el('path', { d: 'M-6,0 h12', stroke: INK, 'stroke-width': 3 }, q); for (const x of [-10.5, 6.5]) el('rect', { x, y: -6.5, width: 4, height: 13, rx: 1, fill: INK }, q); }
  if (k === 'teach') { let d = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.2 : 10, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1); } el('path', { d: d + 'z', fill: INK }, q); }
  if (k === 'shop') el('text', { x: 0, y: 8.5, 'font-family': 'Bebas', 'font-size': 25, fill: INK, 'text-anchor': 'middle' }, q).textContent = '$';
  if (k === 'doc') el('path', { d: 'M0,-8.5 v17 M-8.5,0 h17', stroke: RED, 'stroke-width': 4.6 }, q);
  if (k === 'ev') el('text', { x: 0, y: 8.5, 'font-family': 'Bebas', 'font-size': 25, fill: INK, 'text-anchor': 'middle' }, q).textContent = '?';
}
const lg = el('g', { transform: 'translate(56,948)', 'font-family': 'Barlow', 'font-size': 15, fill: '#3b2a1a' }, labels);
[['bout', 'fight', 0, 0], ['hard', 'hard fight', 82, 0], ['exam', 'belt exam', 196, 0], ['tourn', 'tournament', 306, 0],
 ['gym', 'gym', 0, 23], ['teach', 'teacher', 70, 23], ['shop', 'shop', 164, 23], ['doc', 'doctor, rest', 238, 23], ['ev', 'event', 356, 23]].forEach(([k, t, x, y]) => {
  icon(k, el('g', { transform: 'translate(' + x + ',' + (y - 5) + ') scale(.72)' }, lg)); el('text', { x: x + 13, y }, lg).textContent = t;
});

function sign(id) {
  const s = N[id]; if (s.k === 'gate' || s.k === 'you' || s.k === 'face') return;
  const q = el('g', { transform: 'translate(' + s.x + ',' + s.y + ')', class: 'stop', opacity: s.off ? 0.55 : 1 }, stops), big = (s.k === 'exam' || s.k === 'tourn' || s.k === 'hard') ? 19 : 16;
  if (s.open) el('circle', { r: big + 8, fill: '#e0b548', stroke: INK, 'stroke-width': 2 }, q);
  el('circle', { r: big + 3, fill: INK }, q);
  if (s.k === 'won') { el('circle', { r: big, fill: '#e0b548' }, q); el('path', { d: 'M-7,0 l5,5 l9,-10', fill: 'none', stroke: INK, 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, q); }
  else { el('circle', { r: big, fill: s.off ? '#d8ccab' : '#f4ecd2' }, q); icon(s.k, q); }
  q.dataset.n = s.n; q.dataset.s = s.s; q.dataset.l = s.l;
  if (s.open) {
    const up = id === 'a', ty = up ? -42 : 44, w = s.tag.length * 9.6 + 44, t = el('g', { transform: 'translate(0,' + ty + ')' }, q);
    el('rect', { x: -w / 2, y: -13, width: w, height: 26, rx: 4, fill: '#e0b548', stroke: INK, 'stroke-width': 1.6 }, t);
    el('circle', { cx: -w / 2 + 15, cy: 0, r: 10, fill: INK }, t);
    el('text', { x: -w / 2 + 15, y: 6.5, 'font-family': 'Bebas', 'font-size': 19, fill: '#e0b548', 'text-anchor': 'middle' }, t).textContent = s.open;
    el('text', { x: 13, y: 7, 'font-family': 'Bebas', 'font-size': 20, fill: INK, 'text-anchor': 'middle', 'letter-spacing': 1.2 }, t).textContent = s.tag;
  }
}
Object.keys(N).forEach(sign);
function face(x, y, file, name, ring, dx, dy) {
  const q = el('g', { transform: 'translate(' + x + ',' + y + ')' }, stops);
  el('circle', { r: 33, fill: '#2c2015' }, q); el('circle', { r: 27, fill: '#39424f' }, q);
  el('image', { href: ART + file, x: -80, y: -53, width: 143, height: 191 }, el('g', { 'clip-path': 'url(#c28)' }, q));
  el('circle', { r: 29, fill: 'none', stroke: ring, 'stroke-width': 4 }, q);
  const w = name.length * 10.5 + 18;
  el('rect', { x: dx - w / 2, y: dy - 13, width: w, height: 25, rx: 4, fill: ring === '#e0b548' ? '#e0b548' : '#2c2015', stroke: '#2c2015', 'stroke-width': 1.5 }, q);
  el('text', { x: dx, y: dy + 6, 'font-family': 'Bebas', 'font-size': 20, fill: ring === '#e0b548' ? '#2c2015' : '#f4ecd2', 'text-anchor': 'middle', 'letter-spacing': 1.5 }, q).textContent = name;
}
face(N.marco.x, N.marco.y, 'mh_boxer_01.png', 'MARCO', '#f4ecd2', 0, -46);
face(N.sami.x, N.sami.y, 'mh_boxer_07.png', 'SAMI', '#f4ecd2', 46, 44);
face(N.you.x, N.you.y, 'mh_boxer_03.png', 'YOU', '#e0b548', 0, -46);
face(222, 142, 'mh_boxer_08.png', 'CHAMPION', '#e0b548', 0, -46);

// the cards on the right carry the same drawings
document.querySelectorAll('svg.ico').forEach((v) => icon(v.dataset.k, el('g', { transform: 'scale(4.2)' }, v)));

const tip = document.getElementById('tip');
function show(q, x, y) {
  tip.querySelector('.tn').textContent = q.dataset.n; tip.querySelector('.tk').textContent = q.dataset.s; tip.querySelector('.tl').textContent = q.dataset.l;
  tip.style.display = 'block'; tip.style.left = (x + 330 > 1390 ? x - 334 : x + 32) + 'px'; tip.style.top = Math.min(1080 - tip.offsetHeight - 10, y + 70 - 22) + 'px';
}
document.querySelectorAll('.stop').forEach((q) => {
  const m = /translate\(([\d.]+),([\d.]+)\)/.exec(q.getAttribute('transform'));
  q.addEventListener('mouseenter', () => { demo.innerHTML = ''; show(q, +m[1], +m[2]); });
  q.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
});
const dm = Object.values(N).find((s) => s.demo), dq = [...document.querySelectorAll('.stop')].find((q) => q.dataset.n === dm.n);
show(dq, dm.x, dm.y);
el('path', { d: 'M0,0 l0,20 l5,-5 l4,9 l4,-2 l-4,-9 l7,0 z', transform: 'translate(' + (dm.x + 5) + ',' + (dm.y + 3) + ')', fill: '#f4ecd2', stroke: '#15181d', 'stroke-width': 1.5 }, demo);
</script>
</body>
</html>
"""


def road(no, k, name, kind, facts, go):
    rows = "".join('<div class="fact"><div class="k">%s</div><div class="v">%s</div></div>' % f for f in facts)
    return ('  <div class="road">\n    <div class="tile"><svg class="ico" data-k="%s" viewBox="-60 -60 120 120"></svg><div class="no h">%d</div></div>\n'
            '    <div class="txt"><div class="name h">%s</div><div class="kind">%s</div>%s<div class="go">%s</div></div>\n  </div>\n') % (k, no, name, kind, rows, go)


COL = ('<div class="col">\n  <div class="hd"><div class="h">YOUR NEXT STOP</div><span>Three roads leave the hall. Pick one.</span></div>\n'
       + road(1, "ev", "THE COAST ROAD", "Road event &middot; something happens on the way",
              [("COSTS", "Nothing"), ("GIVES", "Maybe cash, a card, a favour"), ("THEN", 'Marco <span class="low">low</span> &middot; Sami <span class="mid">medium</span>')], "TAKE THE COAST ROAD")
       + road(2, "gym", "THAI GYM", "Gym of an art &middot; train before the fight",
              [("COSTS", "$40"), ("GIVES", "Kicks +1 and a kick card"), ("THEN", 'Sami <span class="mid">medium</span> &middot; back room <span class="hard">hard</span>')], "TRAIN AT THE GYM")
       + road(3, "shop", "GEAR SHOP", "Shop &middot; one item for the whole run",
              [("COSTS", "$90 of your $240"), ("GIVES", "Gloves or shin pads"), ("THEN", 'Back room <span class="hard">hard</span> &middot; $180 cash')], "GO TO THE SHOP")
       + '  <div class="end">\n    <div class="pic"><div style="position:absolute;inset:0;opacity:.5;background:linear-gradient(#a51931 0 16.6%,#f4f5f8 16.6% 33.3%,#2d2a4a 33.3% 66.6%,#f4f5f8 66.6% 83.3%,#a51931 83.3%)"></div><img src="../../assets/ui/art/fullbody/mh_boxer_08.png" alt=""></div>\n'
         '    <div class="t">\n      <div class="lab h">AT THE END &middot; THE CHAMPION</div>\n      <div class="name h">SOMCHAI RATTANA</div>\n'
         '      <div class="pips"><i class="w"></i><i class="w"></i><i class="n"></i><i></i><i></i><i></i><i></i><i class="c"></i></div>\n'
         '      <div class="say"><b>Win 5 of your 8 fights</b> and beat him: the belt is yours.</div>\n    </div>\n  </div>\n</div>\n\n')

CSS = """.road { width: 480px; height: 236px; background: #1b2028; border: 2px solid #343c4a; border-radius: 10px; overflow: hidden; display: flex; margin-bottom: 12px; }
.road .tile { width: 132px; height: 100%; position: relative; flex: none; background: #eadfbd; border-right: 2px solid #3b2a1a; display: flex; align-items: center; justify-content: center; }
.road .tile svg { width: 120px; height: 120px; margin-top: 18px; }
.road .tile .no { position: absolute; left: 10px; top: 8px; width: 34px; height: 34px; border-radius: 50%; background: #2c2015; color: #e0b548; font-size: 26px; line-height: 37px; text-align: center; }
.road .txt { padding: 10px 16px 12px; flex: 1; display: flex; flex-direction: column; }
.road .name { font-size: 36px; line-height: 1; }
.road .kind { font-size: 15px; color: #9aa3b0; margin: 1px 0 6px; }
.road .fact { padding: 5px 0; }
.road .fact .k { width: 66px; }
.road .fact .v { font-size: 17px; white-space: nowrap; }
.road .go { font-size: 24px; padding: 7px 0 4px; }
.hard { color: #e0705f; }
"""

out = src
out = out.replace("the road to the belt, as a painted map (CAREERMAP2 B)", "the road to the belt, a painted map with branches (CAREERMAP3)")
out = out.replace("<!-- CAREERMAP2 look B (S613):", "<!-- CAREERMAP3 (S614, tools/careermap3_make.py): look B with BRANCHES - the owner on B: \"painted map but i do not see any brances\n     for choices\". Every leg forks into two or three roads through different places. Was: CAREERMAP2 look B (S613):")
out = out.replace(".end { width: 480px; height: 226px;", CSS + ".end { width: 480px; height: 186px;")
out = out.replace(".end .t { padding: 14px 16px 12px 16px; flex: 1; }", ".end .t { padding: 10px 16px 8px 16px; flex: 1; }")
out = out.replace(".pips { display: flex; gap: 6px; margin: 10px 0 8px; }", ".pips { display: flex; gap: 6px; margin: 8px 0 6px; }")
a, b = out.index('<div class="col">'), out.index('<div id="tip">')
out = out[:a] + COL + out[b:]
out, n1 = re.subn(r"const ROUTE = \[\[560, 1010\].*?\nconst ROADS = \[ROUTE,.*?\n", lambda m: GRAPH + "\n", out, flags=re.S)
out, n2 = re.subn(r"paper\(24, 876, 452, 112\);", "paper(24, 850, 452, 138);", out)
a = out.index("const B = [[690, 522]")
out = out[:a] + OVERLAY
assert n1 == 1 and n2 == 1, (n1, n2)
dst = ROOT / "docs/careermap3/city.html"
dst.parent.mkdir(parents=True, exist_ok=True)
dst.write_text(out, encoding="utf-8", newline="\n")
print("wrote", dst, len(out))
