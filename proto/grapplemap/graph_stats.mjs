// GRAPPLEMAP2 (S596): the WHOLE GrappleMap database as a graph - counts, tags, ways out of each position, the largest
// connected part - and the CUT to our fight: every GrappleMap position sorted into one of our map's positions by its tags,
// and the transitions between our positions counted. Only counts and our own position names come out (their data stays out).
//   node proto/grapplemap/graph_stats.mjs [path/to/GrappleMap.txt]   (default E:/FightCamp/tmp/grapplemap/GrappleMap.txt)
import fs from 'node:fs';
import { parseGrappleMap } from './parse.mjs';
const file = process.argv[2] || 'E:/FightCamp/tmp/grapplemap/GrappleMap.txt';
const g = parseGrappleMap(fs.readFileSync(file, 'utf8'));
const out = [], log = (s) => out.push(s);
const nNodes = g.positions.length + new Set(g.transitions.flatMap((t) => [t.fromNode, t.toNode]).filter((x) => x >= g.positions.length)).size;
log('GRAPPLEMAP WHOLE DATABASE (sha256 ' + g.counts.sha256 + ')');
log('named positions ' + g.counts.positions + ', unnamed nodes (transition ends with no named pose) ' + (nNodes - g.counts.positions) + ', nodes ' + nNodes);
log('transitions ' + g.counts.transitions + ' (frames ' + g.counts.frames + '), with an unnamed end ' + g.unlinked);
const bidir = g.transitions.filter((t) => t.props.includes('bidirectional')).length;
log('transitions marked bidirectional ' + bidir + '; properties seen: ' + [...new Set(g.transitions.flatMap((t) => t.props))].join(', '));
// tags, most used first
const tags = [...g.tagCount.entries()].sort((a, b) => b[1] - a[1]);
log('tags ' + tags.length + ' distinct, ' + g.counts.tagUses + ' uses');
log('TAGS (uses) ' + tags.map(([t, c]) => t + ' ' + c).join(', '));
// degrees: ways out of each node (a bidirectional transition is a way out of both ends)
const outs = new Map(), ins = new Map(); const add = (m, k) => m.set(k, (m.get(k) || 0) + 1);
for (const t of g.transitions) { add(outs, t.fromNode); add(ins, t.toNode); if (t.props.includes('bidirectional')) { add(outs, t.toNode); add(ins, t.fromNode); } }
const ids = [...new Set([...g.positions.map((p) => p.id), ...outs.keys(), ...ins.keys()])];
const deg = ids.map((i) => outs.get(i) || 0), hist = {};
for (const d of deg) { const b = d >= 10 ? '10+' : String(d); hist[b] = (hist[b] || 0) + 1; }
const mean = deg.reduce((a, b) => a + b, 0) / deg.length, sorted = [...deg].sort((a, b) => a - b);
log('WAYS OUT a node: mean ' + mean.toFixed(2) + ', median ' + sorted[Math.floor(sorted.length / 2)] + ', max ' + sorted[sorted.length - 1] + '; dead ends (0 ways out) ' + deg.filter((d) => d === 0).length);
log('  histogram ' + Object.entries(hist).sort((a, b) => (a[0] === '10+' ? 99 : +a[0]) - (b[0] === '10+' ? 99 : +b[0])).map(([k, v]) => k + ':' + v).join(' '));
const top = ids.map((i) => [i, outs.get(i) || 0]).sort((a, b) => b[1] - a[1]).slice(0, 12);
log('  the busiest positions (ways out): ' + top.map(([i, d]) => (g.positions[i] ? g.positions[i].name : 'node ' + i) + ' ' + d).join('; '));
// the largest connected part (undirected) and strongly connected (directed, bidirectional both ways)
const adj = new Map(), radj = new Map(); const link = (m, a, b) => { if (!m.has(a)) m.set(a, []); m.get(a).push(b); };
for (const i of ids) { adj.set(i, []); radj.set(i, []); }
for (const t of g.transitions) { link(adj, t.fromNode, t.toNode); link(radj, t.toNode, t.fromNode); if (t.props.includes('bidirectional')) { link(adj, t.toNode, t.fromNode); link(radj, t.fromNode, t.toNode); } }
const seen = new Set(); let comps = [];
for (const s of ids) { if (seen.has(s)) continue; const st = [s], c = []; seen.add(s); while (st.length) { const x = st.pop(); c.push(x); for (const y of [...adj.get(x), ...radj.get(x)]) if (!seen.has(y)) { seen.add(y); st.push(y); } } comps.push(c.length); }
comps.sort((a, b) => b - a);
log('CONNECTED PARTS (either direction) ' + comps.length + ': largest ' + comps[0] + ' nodes (' + ((100 * comps[0]) / ids.length).toFixed(1) + '%), next ' + comps.slice(1, 6).join(', '));
// Kosaraju for the largest strongly connected part
const order = [], vis = new Set();
for (const s of ids) { if (vis.has(s)) continue; const st = [[s, 0]]; vis.add(s); while (st.length) { const top2 = st[st.length - 1], [x, i] = top2, nb = adj.get(x); if (i < nb.length) { top2[1]++; const y = nb[i]; if (!vis.has(y)) { vis.add(y); st.push([y, 0]); } } else { order.push(x); st.pop(); } } }
const comp = new Map(); let scc = [];
for (const s of order.reverse()) { if (comp.has(s)) continue; let n = 0; const st = [s]; comp.set(s, scc.length); while (st.length) { const x = st.pop(); n++; for (const y of radj.get(x)) if (!comp.has(y)) { comp.set(y, scc.length); st.push(y); } } scc.push(n); }
const sccS = [...scc].sort((a, b) => b - a);
log('STRONGLY CONNECTED (you can get back where you were) ' + scc.length + ' parts: largest ' + sccS[0] + ' nodes (' + ((100 * sccS[0]) / ids.length).toFixed(1) + '%)');

// THE CUT: each named position goes to one of our positions by its tags (first rule that matches wins; the tag names are
// GrappleMap's, the position names ours). Most transitions end in an UNNAMED node (a pose between two moves), so a move
// is followed through unnamed nodes (depth 6) to the next named position: one "way" from our position to our position.
export const CUT = [
  ['back', ['back', 'seatbelt', 'lower_back_control', 'crab_ride', 'rear_naked_choke']],
  ['mount', ['mount', 's_mount', 'three_quarter_mount', 'technical_mount']],
  ['side', ['side_control', 'north_south', 'knee_on_belly', 'twister_side', 'judo_side', 'crucifix', 'side_ctrl', 'kesa_gatame']],
  ['half', ['half_guard', 'deep_half', 'z_guard', 'lockdown', 'quarter_guard', 'dogfight', 'knee_shield', 'reverse_half']],
  ['turtle', ['turtle', 'all_fours', 'bottom_kneeling', 'front_headlock']],
  ['guard', ['full_guard', 'closed_guard', 'butterfly', 'rubber_guard', 'x_guard', 'spider_guard', 'slx', '50_50', 'octopus', 'inverted_guard', 'engaged_butterfly', 'leg_over_shoulder', 'bottom_supine', 'bottom_seated']],
  ['shot', ['single_leg_takedown', 'double_leg_takedown', 'ankle_pick', 'knee_pick', 'sprawl']],
  ['clinch', ['collar_tie', 'underhook', 'overhook', 'top_underhook', 'bottom_underhook', 'whizzer', 'two_on_one', 'body_lock', 'top_double_unders', 'bottom_double_unders', 'arm_drag', 'headlock', 'irish_collar']],
  ['stand', ['standing', 'footsies']],
];
const tagSet = new Set(tags.map(([t]) => t));
const cutOf = (p) => { for (const [ours, ts] of CUT) if (p.tags.some((t) => ts.includes(t))) return ours; return null; };
const our = new Map(); for (const p of g.positions) our.set(p.id, cutOf(p));
const byOur = {}; for (const [, v] of our) byOur[v || '(no tag of ours)'] = (byOur[v || '(no tag of ours)'] || 0) + 1;
log('');
log('CUT RULE (our position <- GrappleMap tags that exist in the file): ' + CUT.map(([o, ts]) => o + ' <- ' + ts.filter((t) => tagSet.has(t)).join('/')).join(' | '));
log('GrappleMap named positions per our position: ' + Object.entries(byOur).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
const SUB = ['armbar', 'triangle', 'kimura', 'americana', 'rear_naked_choke', 'guillotine', 'arm_triangle', 'omoplata', 'monoplata', 'knee_bar', 'heel_hook', 'toehold', 'darce', 'arm_choke', 'neck_crank', 'baseball_bat_choke', 'vice_grip', 'shoulder_lock', 'twister'];
const fromT = new Map(); for (const t of g.transitions) { if (!fromT.has(t.fromNode)) fromT.set(t.fromNode, []); fromT.get(t.fromNode).push(t); }
const isNamed = (n) => n < g.positions.length;
// a way: from a named position, through unnamed nodes only, to the next named position (or a submission tag on the way)
const ways = []; // [fromOur, toOur, subTag|null, steps]
for (const p of g.positions) { const a = our.get(p.id); if (!a) continue;
  const st = (fromT.get(p.id) || []).map((t) => [t, 1, null]);
  let guard = 0; while (st.length && guard++ < 20000) { const [t, d, sub0] = st.pop(), sub = sub0 || t.tags.find((x) => SUB.includes(x)) || null;
    if (isNamed(t.toNode)) { ways.push([a, our.get(t.toNode), sub, d]); continue; }
    if (d >= 6) { if (sub) ways.push([a, 'hold', sub, d]); continue; }
    const nx = fromT.get(t.toNode) || []; if (!nx.length) { if (sub) ways.push([a, 'hold', sub, d]); continue; }
    for (const t2 of nx) st.push([t2, d + 1, sub]); } }
const E = {}, subs = {}; let inside = 0, toOther = 0;
for (const [a, b, sub, d] of ways) { if (sub) { const k = a + ' ' + sub; subs[k] = (subs[k] || 0) + 1; continue; } if (!b) { toOther++; continue; } if (a === b) { inside++; continue; } const k = a + ' -> ' + b; E[k] = (E[k] || 0) + 1; }
log('ways from a position of ours (followed through unnamed nodes): ' + ways.length + '; inside one of our positions ' + inside + ', to a position with no tag of ours ' + toOther + ', submissions ' + Object.values(subs).reduce((x, y) => x + y, 0));
log('BETWEEN OUR POSITIONS (ways) ' + Object.entries(E).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
const outOf = {}; for (const k of Object.keys(E)) { const [a, , b] = k.split(' '); (outOf[a] ||= new Set()).add(b); }
log('OUR POSITIONS: where each leads in GrappleMap ' + Object.entries(outOf).map(([a, s]) => a + ' -> ' + [...s].join('/')).join(' | '));
log('SUBMISSIONS BY WHERE THEY START (ways) ' + Object.entries(subs).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
log('strikes in the file: transitions tagged with a strike ' + g.transitions.filter((t) => t.tags.some((x) => /punch|strike|elbow_strike|knee_strike|slam/.test(x))).length + ' (the tag "kick" is used ' + (g.tagCount.get('kick') || 0) + ' times: a leg push in guard work, not a strike)');
console.log(out.join('\n'));
