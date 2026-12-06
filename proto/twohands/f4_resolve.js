/* f4_resolve.js (RESOLVE1 S597, RESOLVE2 S600) - EACH BEAT RESOLVES ON SCREEN, CARD AGAINST CARD, AND THE NARRATOR SAYS IT AS IT HAPPENS.
   The owner (4 Dec): "i want the text/narration to appear as it happens , how about you you play each beat and each to card are
   resolved like hearthstone does with animating the cards". Owner S562: "i told you do not put text or anything near the fighters".
   RESOLVE2, from the RESOLVE1 critic (docs/resolve1/critic_review.md, 5/10): the meeting lives in a DUEL LANE below the boots
   (LANE: y 850-1076, the hand's place when it is open), never on the men; every beat gets its own meeting (punches, trades with
   both punch cards, feints, steps, knockdowns), the previous pair is gone before a new line types; the THROWER's card is bigger,
   in his colour, tagged THROWS and lunges in; the ANSWER card is tagged ANSWER, turns over, and is struck: cracked and dimmed when
   it fails, held up as a shield when it works; the damage number flies from the stamp along the lane and up the ring's edge to the
   hit man's plate - never across a face or a body; no stamina numbers on the meeting (the plate shows stamina); one narrator line
   with "BEAT 1 OF 3" dots; the verb follows the damage; at the verdict the beat that decided it is marked DECIDED IT in the strip
   and the booth's Why names it (f4_resolve_why.js). Our look: flat colours, hard edges, no glow, nothing taken from any game.
   The .exe twin: scripts/ui/fight4/Fight4Resolve.gd (the same places, timings and words). */
import { verdictOf, stampWord, goodSide, VW } from './f4_verdict.js';   /* RESOLVE4: one verdict card, one words table (the .exe: Fight4Verdict.gd) */
import { decided, beatsWith, stepOf, verbOf } from './f4_resolve_why.js';
import { beatOf } from './narrate_beat.js';
export const BEAT_MS = 1750;   /* RESOLVE3 (critic item 1): RESOLVE2's 1400 + 25%, the cap; the pair + stamp hold 1.05 s at 1x */
/* each stage of a beat as a share of its time (the .exe's Fight4Resolve.T is the same). RESOLVE3: the pair arrives in the same
   0.7 s as before, then BOTH cards and the stamp HOLD to the end of the beat and stay in the lane until the next beat replaces them
   (never an empty lane while the line is up); a knockdown's DOWN! lands over the pair that put him down */
export const T = { lift: 0.16, ans: 0.12, arrive: 0.28, flip: 0.34, hit: 0.38, stamp: 0.4, fly0: 0.42, fly1: 0.7 };
export const TONE_C = { land: '#ff7a45', crit: '#ffd200', trade: '#ffb020', stop: '#9fb4d6', dodge: '#3dd9ff', miss: '#9aa6bd', feint: '#b98cff', kd: '#ff4d5a' };
/* THE DUEL LANE (stage px): two cards 166 x 226 below the boots - RESOLVE4: from y 878, under GROUND1's FLOOR 872, drawn 0.84 x about (960, 878); the men's box is x 680-1260, y 290-850 (tests/fight4_resolve_why_test.gd) */
export const LANE = { y: 878, scale: 0.84, left: 772, right: 982, w: 166, h: 226, stampY: 930, flyY: 958, edgeX: [118, 1802] };
const SIDE_C = ['#3d8bff', '#ff3b4a'];
const CSS = `
#rs{position:absolute;inset:0;pointer-events:none;z-index:8}
#rslane{position:absolute;left:760px;top:872px;width:400px;height:208px;background:linear-gradient(#05070c00,#05070cd9 18%);border-top:3px solid #2d3a57;opacity:0;transition:opacity .2s;pointer-events:none}#stage.rs-on.playing #rslane{opacity:1}
.rc{position:absolute;left:0;top:0;width:166px;height:226px;will-change:transform;transform-origin:50% 50%}
.rc .f,.rc .bk{position:absolute;inset:0;clip-path:polygon(0 0,88% 0,100% 8%,100% 100%,12% 100%,0 92%)}
.rc .f{background:#111;border:4px solid var(--c);overflow:hidden}.rc .f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.rc .f .nm{position:absolute;left:0;right:0;bottom:0;padding:26px 4px 7px;background:linear-gradient(#0000,#000e 40%);text-align:center;font:italic 700 20px/1.05 Bahnschrift,"Segoe UI",sans-serif;color:#fff;text-transform:uppercase}
.rc .f .nm small{display:block;font-size:15px;font-weight:600;text-transform:none;color:#ffd9a8;margin-top:2px}
.rc .f .wh{position:absolute;left:0;top:0;padding:2px 10px 2px;background:var(--c);font:italic 700 15px Bahnschrift,"Segoe UI",sans-serif;letter-spacing:1px;color:#fff;white-space:nowrap}
.rc.ans .f .wh{background:#2a3348;color:#dfe6f3;border-bottom:2px solid var(--c)}
.rc .bk{background:repeating-linear-gradient(135deg,#141a28 0 10px,#1c2436 10px 20px);border:4px solid #55607a}.rc .bk::after{content:'?';position:absolute;left:0;right:0;top:40px;text-align:center;font:900 96px/140px Bahnschrift,"Segoe UI",sans-serif;color:#55607a}
#rsln{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:960px 878px;transform:scale(.84)}   /* RESOLVE4: the lane's cards, stamps and lines, 0.84 x so they end at 1068 */
#rsv{position:absolute;left:1262px;top:878px;width:640px;height:194px;box-sizing:border-box;padding:4px 16px 0;background:#0a0d14f0;border:3px solid var(--vc);border-radius:6px;z-index:9;display:none;color:#e6ebf5}
#stage.rs-v.playing #rsv{display:block}#stage.rs-v #narr,#stage.rs-v #combo,#stage.rs-v .lend,#stage.rs-v #gobox,#stage.rs-v #rstk,#stage.rs-v #arena .fx-layer{opacity:0!important;pointer-events:none}   /* RESOLVE4: the verdict card says it once - no booth box, no rope caption, no big words, no second button */
#rsv .vh{font:italic 900 44px/54px Bahnschrift,"Segoe UI",sans-serif;color:var(--vc);white-space:nowrap;letter-spacing:1px;-webkit-text-stroke:2px #05070c;paint-order:stroke fill}
#rsv .vt{display:flex;align-items:center;gap:10px;height:36px;font:italic 900 28px/36px Bahnschrift,"Segoe UI",sans-serif;white-space:nowrap}#rsv .vt .a{color:#3d8bff}#rsv .vt .b{color:#ff3b4a}
#rsv .vt .bar{flex:1;height:12px;display:flex;background:#ffffff1a;border-radius:2px;overflow:hidden}#rsv .vt .bar i{display:block;height:100%}
#rsv .vw{font:italic 600 22px/30px Bahnschrift,"Segoe UI",sans-serif;color:#e6ebf5;white-space:nowrap}
#rsv .vn{position:absolute;left:16px;right:16px;bottom:10px;height:52px;border:3px solid #111;background:#ffd200;color:#111;font:italic 900 34px/46px Bahnschrift,"Segoe UI",sans-serif;text-align:left;padding:0 20px;cursor:pointer;animation:rsvp 1s infinite ease-in-out}
#rsv .vn small{float:right;font-size:18px}@keyframes rsvp{50%{transform:scale(1.03)}}
#stage .fx-streak{display:none}   /* RESOLVE4 (critic item 12): no streaks across the fighters */.rc.up .bk{display:none}.rc:not(.up) .f{visibility:hidden}
.rc .ck{position:absolute;inset:0;display:none}.rc.broke .ck{display:block}.rc.broke .f img{filter:grayscale(.85) brightness(.45)}
.rc .ck i{position:absolute;left:50%;top:0;width:5px;height:100%;background:#f3f6fb;transform-origin:50% 0}.rc .ck i:nth-child(2){background:var(--tc);height:60%;top:38%}.rc .ck i:nth-child(3){width:4px;height:44%;top:8%}
.rc.held .f{border-color:#f3f6fb}.rc.held .f::after{content:'';position:absolute;inset:6px;border:4px solid var(--tc)}.rc.spent .f img{filter:grayscale(.7) brightness(.5)}
.rst{position:absolute;left:0;top:0;z-index:5;white-space:nowrap;font:italic 900 42px/1 Bahnschrift,"Segoe UI",sans-serif;letter-spacing:3px;padding:6px 18px 4px;color:var(--tc);border:5px solid var(--tc);background:#05070cf2}
.rnum{position:absolute;left:0;top:0;white-space:nowrap;font:italic 900 64px/1 Bahnschrift,"Segoe UI",sans-serif;color:#ff4d5a;-webkit-text-stroke:4px #0a0d17;paint-order:stroke fill}
.rnum.hold{animation:rsChip 1.38s ease-out forwards}@keyframes rsChip{0%,86%{opacity:1}100%{opacity:0}}   /* RESOLVE4B: the chip holds 1.2 s where it landed, then goes */
.rsl{position:absolute;left:0;top:0;width:0;height:0}.rsl i{position:absolute;left:0;top:-3px;width:70px;height:6px;background:#fff;transform-origin:0 50%}.rsl i:nth-child(odd){background:var(--tc)}
.rhit{position:absolute;left:0;top:0;width:60px;height:60px;border:6px solid var(--tc);border-radius:50%;box-sizing:border-box;z-index:9}.rhit.kd{border-radius:0;width:auto;height:auto;border-width:4px;background:#05070cf2;padding:2px 10px}.rhit.kd b{font:italic 900 30px/1 Bahnschrift,"Segoe UI",sans-serif;color:var(--tc);letter-spacing:2px}
#stage.rs-on.playing .fx-t-ghost{visibility:hidden}   /* RESOLVE3 (critic item 6): a feint is said once - the lane's FEINT stamp and the line, not the big words too */
#rstk{position:absolute;right:14px;top:300px;width:560px;display:flex;flex-direction:column;gap:6px;z-index:7;pointer-events:none}
#rstk .bc{font:italic 700 20px Bahnschrift,"Segoe UI",sans-serif;letter-spacing:2px;color:#ffd200;padding:2px 4px}#rstk .bc i{display:inline-block;width:13px;height:13px;margin-left:8px;border:2px solid #ffd200;transform:skewX(-10deg)}#rstk .bc i.on{background:#ffd200}
#rstk .tl{background:#05070cf2;border-left:8px solid var(--c);padding:6px 14px 8px 16px;font:italic 700 28px/1.12 Bahnschrift,"Segoe UI",sans-serif;color:#fff}
#rstk .tl big{display:inline-block;font-size:64px;line-height:.85;color:#ffd200;margin:0 8px 0 6px;vertical-align:-10px}#rstk .tl small{font-size:24px;color:#e6ebf5}
#rsspd{position:absolute;right:560px;top:176px;z-index:9;background:#111827;color:#e9edf5;border:2px solid #2d3a57;font:italic 700 15px Bahnschrift,"Segoe UI",sans-serif;padding:4px 12px;cursor:pointer;transform:skewX(-10deg)}#rsspd b{color:#ffd200}
#stage.rs-on.playing #narr,#stage.rs-on #combo{opacity:0!important}#stage.rs-on:not(.playing) #rstk{opacity:0}
#stage.rs-on.playing .tiles{width:700px}#stage:not(.playing) #rs{visibility:hidden}   /* RESOLVE3: the held pair never sits over the open hand */
#stage .bt.on .pic{position:absolute;left:0;right:0;top:28px;bottom:0;height:auto;z-index:0}#stage .bt.on > .lc{position:relative;z-index:1;margin-top:auto}#stage .bt.on{background:#0b1020ee;color:#fff;outline:4px solid #ffd200;outline-offset:-4px}#stage .bt.on .w{background:#ffd200;color:#111}#stage .bt.on .lc .st,#stage .bt.on .lc h4,#stage .bt.on .lc.me h4,#stage .bt.on .lc.he h4{color:#fff}
#nhmod ol.rb{list-style:none;margin:6px 0 6px;padding:0;width:100%}#nhmod ol.rb li{display:flex;align-items:center;gap:10px;margin:4px 0;padding:4px 8px;border-left:5px solid var(--c);background:#0b1020}#nhmod ol.rb img{width:44px;height:60px;object-fit:cover;border:2px solid var(--c)}#nhmod ol.rb img.an{border-color:#55607a;width:38px;height:52px}#nhmod ol.rb .bn{font:italic 700 22px Bahnschrift;color:#ffd200;width:24px}#nhmod ol.rb .bx{flex:1;font:italic 700 22px/1.2 Bahnschrift;color:#e6ebf5}
#narr .bnt,#nhmod .bnt{display:inline-block;background:#ffd200;color:#111;font-style:normal;font-weight:900;padding:0 7px;margin:0 3px;line-height:1.1}
#stage .bt .dec{position:absolute;left:0;right:0;top:0;z-index:3;background:#ffd200;color:#111;font:italic 900 18px/22px Bahnschrift,"Segoe UI",sans-serif;letter-spacing:1px;text-align:center}   /* RESOLVE4 item 6: a gold ribbon */#stage .bt.decd{outline:4px solid #ffd200;outline-offset:-4px}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* root: the 1920 x 1080 stage. o: { me, CARDS, artOf(id), fast } */
export function resolver(root, o) {
  if (!document.getElementById('rscss')) { const st = document.createElement('style'); st.id = 'rscss'; st.textContent = CSS; document.head.appendChild(st); }
  const on = !o.fast, lay = document.createElement('div'), tk = document.createElement('div'), ln0 = document.createElement('div'); lay.id = 'rs'; tk.id = 'rstk'; ln0.id = 'rslane'; const lnW = document.createElement('div'), vc = document.createElement('div'); lnW.id = 'rsln'; vc.id = 'rsv'; let lead = null, ver = null;
  const clear = () => { lay.innerHTML = ''; lay.appendChild(lnW); lnW.innerHTML = ''; };
  const kept = localStorage.getItem('f4rspd');   /* his choice, kept; none yet: 1x in round 1, 2x after (critic item 11) */
  let N = null, acc = [], ahead = [], tot = 0, nb = 0, spd = kept === '2' ? 2 : 1, skip = false, playing = false, said = [], all = [], dec = null, round = 1, paint = null, saidC = [], i0 = null;
  if (on) { root.append(ln0, lay, tk, vc); clear();
    /* RESOLVE4 (critic items 3, 11): the strip's tiles say the stamp's word for the same outcome (VW.out) */
    const ONE = [[/\bLANDS\b/g, VW.out.land], [/\bMISSES\b|\bFALLS SHORT\b/g, VW.out.miss], [/\bROLLED UNDER\b/g, VW.out.dodge]], bt = root.querySelector('#beats');
    if (bt) new MutationObserver(() => { const w = document.createTreeWalker(bt, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { let s = n.nodeValue; for (const [re, to] of ONE) s = s.replace(re, to); if (s !== n.nodeValue) n.nodeValue = s; } }).observe(bt, { childList: true, subtree: true });
    new MutationObserver(() => { if (ver) drawV(); }).observe(root.querySelector('#gobox') || root, { childList: true, subtree: true }); const b = document.createElement('button'); b.id = 'rsspd'; b.dataset.tip = 'How fast each beat plays: 1x or 2x (kept). Space skips to the end of the exchange.';
    paint = () => { b.innerHTML = `SPEED <b>${spd}x</b>`; }; paint(); b.onclick = () => { spd = spd === 1 ? 2 : 1; localStorage.setItem('f4rspd', String(spd)); paint(); }; root.appendChild(b);
    addEventListener('keydown', (ev) => { if (ev.code === 'Space' && playing && !document.getElementById('goon')) { ev.preventDefault(); ev.stopImmediatePropagation(); skip = true; } }, true); }
  const sc = () => root.getBoundingClientRect().width / 1920 || 1;
  const box = (sel) => { const el = root.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(), s0 = root.getBoundingClientRect(), s = sc(); return { x: (r.left - s0.left) / s, y: (r.top - s0.top) / s, w: r.width / s, h: r.height / s }; };
  const art = (id) => (o.artOf && o.artOf(id)) || (id ? `img/cards_b/${id}.webp` : '');
  const who = (k) => (k === o.me ? 'YOU' : String(N.names[k]).toUpperCase());
  const card = (k, id, name, tag, sub, ans) => { const c = document.createElement('div'); c.className = 'rc' + (ans ? ' ans' : ''); c.style.setProperty('--c', SIDE_C[k]);
    c.innerHTML = `<div class="bk"></div><div class="f">${art(id) ? `<img src="${art(id)}" alt="">` : ''}<span class="wh">${esc(tag)}</span><div class="nm">${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ''}</div><div class="ck"><i style="transform:rotate(14deg)"></i><i style="transform:rotate(-22deg)"></i><i style="transform:rotate(38deg)"></i></div></div>`; lnW.appendChild(c); return c; };
  const anim = (el, kf, ms, delay = 0) => el.animate(kf, { duration: Math.max(1, ms), delay, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.catch(() => {});
  const tf = (x, y, s = 1, r = 0) => ({ transform: `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)` });
  const at = (el, x, y, s = 1, r = 0) => { el.style.transform = tf(x, y, s, r).transform; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  /* ONE narrator line + the beat counter ("BEAT 2 OF 4" and its dots); the line types in with its beat */
  function say(b) { said.push(b.text); all.push(b.text); nb++; saidC.push({ k: b.kind === 'kd' ? b.d : b.k, a: b.kind === 'kd' ? '' : art(b.kind === 'feint' ? 'feint' : b.id), b: b.ansArt ? art(b.ansArt) : '', t: verbOf(b) + (b.num ? ` FOR ${b.num} ${b.rest}` : '') }); const words = verbOf(b), n = Math.max(tot, nb);
    tk.innerHTML = `<div class="bc">BEAT ${nb} OF ${n}${Array.from({ length: n }, (_, i) => `<i class="${i < nb ? 'on' : ''}"></i>`).join('')}</div><div class="tl" style="--c:${SIDE_C[b.kind === 'kd' ? b.d : b.k]}">${b.num ? `${esc(words)} FOR<big>${b.num}</big><small>${esc(b.rest)}</small>` : esc(words)}</div>`; }
  /* where a man's holo part sits on his plate (stage pixels) */
  const partAt = (k, zone) => { const h = box(k === o.me ? '#pme .holo' : '#phim .holo'); if (!h) return { x: k === o.me ? 80 : 1840, y: 80 }; return { x: h.x + h.w / 2, y: h.y + h.h * (zone === 'body' ? 0.55 : zone === 'legs' ? 0.85 : 0.22) }; };
  /* the number: out of the stamp, along the lane to the ring's edge on the hit man's side, up the edge to his plate - never over the men.
     RESOLVE4B (critic item 5): it LANDS on the head or body ring as a chip and stays 1.2 s (it used to go at once, and a still caught
     it mid-air over the exchange box); the .exe twin (Fight4Resolve._dmg) lands it the same way. */
  async function fly(text, k, zone, ms, delay) { const n = document.createElement('div'); n.className = 'rnum'; n.textContent = text; lay.appendChild(n);
    const ex = LANE.edgeX[k === o.me ? 0 : 1], to = partAt(k, zone), y = LANE.flyY; at(n, 930, y - 32, 0.4);
    await anim(n, [tf(930, y - 32, 0.4), { ...tf(930, y - 40, 1.2), offset: 0.15 }, { ...tf(ex - 40, y - 32, 1), offset: 0.5 }, tf(to.x - 30, to.y - 30, 0.6)], ms, delay);
    n.classList.add('hold'); mark(to, '#ff4d5a', ''); setTimeout(() => n.remove(), 1200); }   /* the chip holds 1.2 s, where it landed */
  /* RESOLVE3 (critic items 5 and 10): where it lands on his body figure, a hard ring lights the spot (no glow), and a knockdown
     puts DOWN on the fallen man's figure - on the plate, never on the men in the ring */
  function mark(to, c, word) { const m = document.createElement('div'); m.className = 'rhit' + (word ? ' kd' : ''); m.style.setProperty('--tc', c); m.innerHTML = word ? `<b>${word}</b>` : ''; lay.appendChild(m);
    at(m, to.x - 30, to.y - 30, 0.5); return anim(m, [tf(to.x - 30, to.y - 30, 0.5), { ...tf(to.x - 30, to.y - 30, 1.25), opacity: 1, offset: 0.35 }, { ...tf(to.x - 30, to.y - 30, 1.4), opacity: word ? 1 : 0 }], word ? 500 : 420).then(() => { if (!word) m.remove(); }); }
  /* RESOLVE4: THE ONE VERDICT CARD (the .exe: Fight4VerdictCard.gd) - the deciding event in the winner's colour, the tug bar, the Why,
     one pulsing next action (it presses the page's own Continue, which steps aside) */
  function drawV() { const v = ver, g = root.querySelector('#goon'), gt = g ? g.textContent : '', c = v.side < 0 ? '#ffd200' : SIDE_C[v.side === o.me ? 0 : 1];
    const nx = /THE RESULT/.test(gt) ? { word: VW.the_result, sub: VW.go_sub } : /NEXT ROUND/.test(gt) ? { word: VW.next_round, sub: VW.go_sub } : v.next, t = v.dmg[0] + v.dmg[1], f0 = t ? (100 * v.dmg[0]) / t : 50;
    vc.style.setProperty('--vc', c);
    vc.innerHTML = `<div class="vh">${esc(v.head)}</div><div class="vt"><span class="a">${esc(v.names[0])} ${v.dmg[0]}</span><span class="bar">${t ? `<i style="width:${f0}%;background:#3d8bff"></i><i style="width:${100 - f0}%;background:#ff3b4a"></i>` : ''}</span><span class="b">${v.dmg[1]} ${esc(v.names[1])}</span></div><div class="vw">${esc(v.why)}</div><button class="vn" data-tip="Space or Enter">${esc(nx.word)}<small>${esc(nx.sub)} &#9654;</small></button>`;
    const h = vc.querySelector('.vh'), cx = (drawV.cx ||= document.createElement('canvas').getContext('2d')); let fs = 44;   /* 44 px; a long card name steps down, never cut */
    for (; fs > 26; fs -= 2) { cx.font = `italic 900 ${fs}px Bahnschrift, "Segoe UI", sans-serif`; if (cx.measureText(v.head).width + fs * 0.1 * v.head.length <= 600) break; } h.style.fontSize = fs + 'px';
    vc.querySelector('.vn').onclick = () => { const b = root.querySelector('#goon'); if (b) b.click(); }; }
  const api = {
    get verdict() { return ver; },
    get on() { return on; }, get skip() { return skip; }, get speed() { return spd; }, get lines() { return all; }, get decided() { return dec; }, get cards() { return saidC.slice(); }, get count() { return [nb, tot, ahead.length, acc.length]; },
    /* how much faster the page's waits run now: Space skips (x40), the speed while an exchange plays */
    rate() { return skip ? 40 : playing ? spd : 1; },
    start(G) { N = { names: G.f.map((f) => f.n), me: o.me, CARDS: o.CARDS }; acc = []; all = []; dec = null; api.begin(); api.end(); },
    /* a new exchange: the line clears, the booth steps aside until the verdict */
    begin() { acc = []; said = []; saidC = []; i0 = null; ahead = []; tot = 0; nb = 0; skip = false; tk.innerHTML = ''; clear(); dec = null; ver = null; lead = null; root.classList.remove('rs-v'); root.querySelectorAll('#beats .dec').forEach((x) => x.remove());
      if (on) { playing = true; root.classList.add('rs-on'); } },
    /* every line of the exchange, in order: its beat (or null). L, i: the whole log and this line's place (the beat count looks ahead) */
    feed(e, L, i) { if (!N || e.round || e.end || e.corner != null) return null; if (e.r != null) round = e.r;
      if (!acc.length) { i0 = i; if (kept == null && !localStorage.getItem('f4rspd')) { spd = round > 1 ? 2 : 1; if (paint) paint(); } }
      if (L && i0 != null) { ahead = []; for (let j = i0; j < L.length && !L[j].round && !L[j].end; j++) { ahead.push(L[j]); if (L[j].lead != null) break; } tot = beatsWith(N, ahead.filter((x) => x.corner == null)).length; }   /* the log grows as he picks: the count is read again each line */
      if (e.lead != null) { lead = e.lead; return null; }   /* RESOLVE4: the verdict line names who leads next (the card's one action) */
      acc.push(e); return beatOf(N, e, acc) || stepOf(N, e); },
    /* the verdict: the booth's headline + Why take the spot back; the beat that decided it is marked in the strip */
    end() { playing = false; skip = false; root.classList.remove('rs-on'); tk.innerHTML = ''; clear(); dec = N && acc.length ? decided(N, acc) : null;
      ver = N && acc.length && on ? verdictOf(N, acc, lead) : null; if (ver) { drawV(); root.classList.add('rs-v'); } return said.slice(); },
    /* DECIDED IT on the strip's tile of that punch (the thrower's row, the same card, the same turn of it) - after the strip has drawn the verdict */
    mark() { const d = dec; if (!d || !N) return; const nm = String((N.CARDS[d.b.id] || {}).n || d.b.id).toLowerCase(), row = d.b.k === o.me ? 'me' : 'he';
      const nth = beatsWith(N, acc).slice(0, d.i).filter(({ b }) => b.kind === 'punch' && b.k === d.b.k && b.id === d.b.id).length;
      const T0 = [...root.querySelectorAll(`#beats .bt.${row}`)].filter((t) => (t.querySelector('h4') || t).textContent.toLowerCase().includes(nm)); const t = T0[nth - 1] || T0[T0.length - 1];
      if (t && !t.querySelector('.dec')) { t.classList.add('decd'); const m = document.createElement('span'); m.className = 'dec'; m.textContent = d.w < 0 ? 'BIGGEST PUNCH' : d.w === o.me ? 'WON IT FOR YOU' : `WON IT FOR ${String(N.names[d.w]).toUpperCase()}`;   /* S604 (owner: 'what decided means ?'): say who it won the exchange for */ t.appendChild(m); } },
    /* one beat on screen, in the duel lane */
    async play(b) { if (!on || !b) return;
      if (skip) { clear(); say(b); return; }
      const ms = BEAT_MS / spd, L = b.k === o.me ? 0 : 1, Y = LANE.y, sy = LANE.stampY;
      const stamp = (word, tc, x) => { const st = document.createElement('div'); st.className = 'rst'; st.style.setProperty('--tc', tc); st.textContent = word; lnW.appendChild(st); const w = word.length * 27 + 46; at(st, x - w / 2, sy - 30, 1.7, -6); anim(st, [tf(x - w / 2, sy - 30, 1.7, -6), tf(x - w / 2, sy - 30, 1, -6)], 120); return st; };
      if (b.kind === 'kd') { lay.querySelectorAll('.rst').forEach((x) => x.remove()); say(b); stamp(stampWord(b), SIDE_C[b.k], 960); mark(partAt(b.d, 'head'), TONE_C.kd, 'DOWN');   /* RESOLVE4 item 14: DOWN inside his head ring */ await sleep(ms * 0.85); return; }
      clear();
      const thrX = L === 0 ? LANE.left : LANE.right, ansX = L === 0 ? LANE.right : LANE.left, dir = L === 0 ? 1 : -1;
      const nm = b.kind === 'feint' ? 'FEINT' : b.kind === 'step' ? b.stamp : (N.CARDS[b.id] || {}).n || b.id;
      const A = card(b.k, b.kind === 'feint' ? 'feint' : b.id, nm, `${who(b.k)} - ${b.kind === 'step' ? 'MOVES' : b.kind === 'feint' ? 'FEINTS' : 'THROWS'}`, '', false);
      let D = null;
      if (b.kind !== 'step') { let aId = b.ansArt, aNm = b.ans, sub = '';
        if (b.ans === 'Trade') { const tr = ahead.find((l) => l.p && l.k === b.d); if (tr) { aId = tr.id; aNm = 'TRADE: ' + ((N.CARDS[tr.id] || {}).n || tr.id); } }
        if (b.ans === 'No defence' && ahead.some((l) => l.p && l.k === b.d)) sub = b.d === o.me ? 'you were punching' : 'he was punching';
        D = card(b.d, aId, aNm, `${who(b.d)} - ANSWER`, sub, true); }
      const fromA = b.k === o.me ? { x: thrX - 120, y: 1100 } : { x: 1940, y: Y }, fromD = b.d === o.me ? { x: -180, y: Y } : { x: 1940, y: Y };
      if (b.k === o.me) A.classList.add('up'); at(A, fromA.x, fromA.y, 0.8);
      anim(A, [tf(fromA.x, fromA.y, 0.8), tf(thrX, Y, 1)], ms * T.lift);
      if (D) { at(D, fromD.x, fromD.y, 0.8); await sleep(ms * T.ans); anim(D, [tf(fromD.x, fromD.y, 0.8), tf(ansX, Y, 0.9)], ms * (T.arrive - T.ans)); await sleep(ms * (T.arrive - T.ans)); }
      else await sleep(ms * T.arrive);
      A.classList.add('up');
      /* RESOLVE3 (critic item 4, "the Hearthstone move"): the thrower's card STRIKES the answer card - it travels into it, the answer
         turns over on contact, then the result moves them: a block bounces it back, a slip lets it pass behind, a trade has both
         cards strike, a landed punch drives the answer card back */
      const tc = TONE_C[b.tone] || TONE_C.miss, land = b.tone === 'land' || b.tone === 'crit' || b.tone === 'trade', stop = b.tone === 'stop', dodge = b.tone === 'dodge';
      const reach = D ? Math.abs(ansX - thrX) - LANE.w + 24 : 34, hitX = thrX + reach * dir, passX = thrX + (reach + 96) * dir;
      if (D) { A.style.zIndex = dodge ? '0' : '2'; D.style.zIndex = '1'; }   /* it passes behind a slip, else strikes over the answer */
      if (D && b.tone === 'trade') anim(D, [tf(ansX, Y, 0.9), tf(ansX - 26 * dir, Y, 0.92, -2 * dir)], ms * (T.flip - T.arrive));
      await anim(A, [tf(thrX, Y, 1), tf(dodge ? passX : hitX, Y, 1.04, 3 * dir)], ms * (T.flip - T.arrive));
      if (D) { const dx = b.tone === 'trade' ? ansX - 26 * dir : ansX; await anim(D, [tf(dx, Y, 0.9), { transform: `translate(${dx}px,${Y}px) scale(0.02,0.9)` }], ms * (T.hit - T.flip) / 2); D.classList.add('up'); anim(D, [{ transform: `translate(${dx}px,${Y}px) scale(0.02,0.9)` }, tf(dx, Y, 0.9)], ms * (T.hit - T.flip) / 2); }
      else await sleep(ms * (T.hit - T.flip));
      /* the result moves the cards; strike lines in the lane (hard bars, no glow) */
      if (stop || !D) anim(A, [tf(hitX, Y, 1.04, 3 * dir), tf(thrX - 18 * dir, Y, 1, -2 * dir), tf(thrX, Y, 1)], 240);
      else if (dodge) anim(A, [tf(passX, Y, 1.04, 3 * dir), tf(thrX, Y, 1)], 260);
      else if (land) anim(A, [tf(hitX, Y, 1.04, 3 * dir), tf(thrX + 18 * dir, Y, 1)], 200);
      else anim(A, [tf(hitX, Y, 1.04, 3 * dir), tf(thrX, Y, 1)], 220);
      if (D) { D.style.setProperty('--tc', tc); const dx = b.tone === 'trade' ? ansX - 26 * dir : ansX; anim(D, [tf(dx, Y, 0.9), tf(ansX + (land ? 22 : stop ? 6 : 0) * dir, Y + (land ? 6 : 0), land ? 0.86 : 0.9, land ? -5 * dir : 0), tf(ansX + (land ? 10 : 0) * dir, Y, land ? 0.88 : 0.9)], 220); if (land) D.classList.add('broke'); else if (stop || dodge) D.classList.add('held'); }
      if (!land && b.kind === 'punch') A.classList.add('spent');
      /* RESOLVE4 (critic item 12): no effect on the fighters - the ring no longer shakes */
      if (b.kind !== 'step') { const sl = document.createElement('div'); sl.className = 'rsl'; sl.style.setProperty('--tc', tc); sl.innerHTML = [-60, -25, 15, 50, 160, 200].map((r) => `<i style="transform:rotate(${r}deg) translateX(14px)"></i>`).join(''); lnW.appendChild(sl);
        anim(sl, [{ opacity: 1, transform: `translate(960px,${Y + 90}px) scale(.3)` }, { opacity: 1, transform: `translate(960px,${Y + 90}px) scale(1.1)` }, { opacity: 0, transform: `translate(960px,${Y + 90}px) scale(1.25)` }], 220).then(() => sl.remove()); }
      say(b);
      await sleep(ms * (T.stamp - T.hit));
      const gs = goodSide(b), st = stamp(stampWord(b), gs < 0 ? TONE_C.miss : SIDE_C[gs], 960);   /* RESOLVE4 items 3, 4, 11: one word per outcome, in the colour of whose good news it is */
      const fl = b.num ? fly('-' + b.num, b.d, b.zone, ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp)) : null;
      await sleep(ms * (1 - T.stamp));   /* the pair and the stamp hold; the next beat clears them */
      if (fl) await fl; },
  };
  window.f4rs = api;   /* tests and the page's wait() read it */
  return api;
}
