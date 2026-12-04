/* f4_resolve.js (RESOLVE1, S597) - EACH BEAT RESOLVES ON SCREEN, CARD AGAINST CARD, AND THE NARRATOR SAYS IT AS IT HAPPENS.
   The owner (4 Dec), on the play-by-play box (YOU WIN IT 5-0 / a list of six lines / WHY): "i dont like this as it is , i want the
   text/narration to appear as it happens , how about you you play each beat and each to card are resolved like hearthstone does
   with animating the cards". A card game's attack resolve in OUR look (no assets, sounds or layouts taken from any game):
   1. the thrower's card lifts from his side (your hand row; his corner, face down) and slides to the middle, over the ring floor
      (never over the men's faces), 2. the answer card comes from the other side and turns face up as it arrives (the rules' own
   record of what the punch met), 3. contact: a short hard shake and strike lines (no glow) while the ring plays its picture,
   4. the result stamps on the cards in its colour, 5. the damage number flies to the hit man's holo part (stamina in green),
   6. AT THE SAME MOMENT the narrator's line for this beat types in (narrate_beat.js; the number biggest) - at most 3 lines, the
   older step up and fade, 7. the cards shrink into the history chip row. About 1.4 s a beat; 1x / 2x on a button; Space skips to
   the end of the exchange. The words: narrate_beat.js (the .exe: F4NarrateBeat.gd + Fight4Resolve.gd, the same timings). */
import { beatOf } from './narrate_beat.js';
export const BEAT_MS = 1400;
/* each stage of a beat as a share of its time (the .exe's Fight4Resolve.T_* are the same numbers) */
export const T = { lift: 0.2, ans: 0.15, arrive: 0.35, flip: 0.42, hit: 0.45, stamp: 0.47, fly0: 0.5, fly1: 0.8, shrink: 0.82 };
export const TONE_C = { land: '#ff7a45', crit: '#ffd200', trade: '#ffb020', stop: '#9fb4d6', dodge: '#3dd9ff', miss: '#9aa6bd', feint: '#b98cff', kd: '#ff4d5a' };
const SIDE_C = ['#3d8bff', '#ff3b4a'];
const CSS = `
#rs{position:absolute;inset:0;pointer-events:none;z-index:6}
.rc{position:absolute;left:0;top:0;width:150px;height:222px;will-change:transform}
.rc .f,.rc .bk{position:absolute;inset:0;clip-path:polygon(0 0,88% 0,100% 8%,100% 100%,12% 100%,0 92%)}
.rc .f{background:#111;border:4px solid var(--c);overflow:hidden}.rc .f img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.rc .f .nm{position:absolute;left:0;right:0;bottom:0;padding:30px 4px 8px;background:linear-gradient(#0000,#000e 45%);text-align:center;font:italic 700 19px/1.05 Bahnschrift,"Segoe UI",sans-serif;color:#fff;text-transform:uppercase}
.rc .f .wh{position:absolute;left:0;top:0;padding:1px 10px 2px;background:var(--c);font:italic 700 13px Bahnschrift,"Segoe UI",sans-serif;letter-spacing:1px;color:#fff}
.rc .bk{background:repeating-linear-gradient(135deg,#141a28 0 10px,#1c2436 10px 20px);border:4px solid #55607a}.rc.up .bk{display:none}.rc:not(.up) .f{visibility:hidden}
.rst{position:absolute;left:0;top:0;white-space:nowrap;font:italic 900 40px/1 Bahnschrift,"Segoe UI",sans-serif;letter-spacing:3px;padding:6px 18px 4px;color:var(--tc);border:5px solid var(--tc);background:#05070cf0}
.rnum{position:absolute;left:0;top:0;white-space:nowrap;font:italic 900 70px/1 Bahnschrift,"Segoe UI",sans-serif;color:#ff4d5a;-webkit-text-stroke:4px #0a0d17;paint-order:stroke fill}.rnum.st{font-size:44px;color:#5fe08e}
.rsl{position:absolute;left:0;top:0;width:0;height:0}.rsl i{position:absolute;left:0;top:-3px;width:84px;height:6px;background:#fff;transform-origin:0 50%}.rsl i:nth-child(odd){background:var(--tc)}
#rstk{position:absolute;right:14px;top:300px;width:560px;height:290px;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;z-index:7;pointer-events:none}
#rstk .tl{background:#05070cf2;border-left:8px solid var(--c);padding:6px 14px 8px 16px;font:italic 700 26px/1.12 Bahnschrift,"Segoe UI",sans-serif;color:#fff;transition:opacity .25s}
#rstk .tl big{display:inline-block;font-size:64px;line-height:.85;color:#ffd200;margin:0 8px 0 6px;vertical-align:-10px}#rstk .tl small{font-size:22px;color:#e6ebf5}
#rstk .tl.o1{opacity:.6}#rstk .tl.o2{opacity:.32}
#rsch{position:absolute;left:470px;right:470px;top:770px;height:32px;display:flex;justify-content:center;gap:6px;z-index:6;pointer-events:none}
#rsch .chp{height:32px;padding:0 10px;background:#05070ceb;border-left:5px solid var(--c);font:italic 700 16px/32px Bahnschrift,"Segoe UI",sans-serif;white-space:nowrap;color:#e9edf5}#rsch .chp b{color:var(--tc);margin-left:6px}
#rsspd{position:absolute;right:560px;top:176px;z-index:9;background:#111827;color:#e9edf5;border:2px solid #2d3a57;font:italic 700 15px Bahnschrift,"Segoe UI",sans-serif;padding:4px 12px;cursor:pointer;transform:skewX(-10deg)}#rsspd b{color:#ffd200}
#stage.rs-on.playing #narr,#stage.rs-on #combo{opacity:0!important}#stage.rs-on:not(.playing) #rstk{opacity:0}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* root: the 1920 x 1080 stage. o: { me, CARDS, artOf(id), fast } */
export function resolver(root, o) {
  if (!document.getElementById('rscss')) { const st = document.createElement('style'); st.id = 'rscss'; st.textContent = CSS; document.head.appendChild(st); }
  const on = !o.fast, lay = document.createElement('div'), tk = document.createElement('div'), ch = document.createElement('div'); lay.id = 'rs'; tk.id = 'rstk'; ch.id = 'rsch';
  let N = null, acc = [], spd = +(localStorage.getItem('f4rspd') || 1) === 2 ? 2 : 1, skip = false, playing = false, said = [], all = [];
  if (on) { root.append(lay, tk, ch); const b = document.createElement('button'); b.id = 'rsspd'; b.dataset.tip = 'How fast each beat plays: 1x or 2x. Space skips to the end of the exchange.';
    const paint = () => { b.innerHTML = `SPEED <b>${spd}x</b>`; }; paint(); b.onclick = () => { spd = spd === 1 ? 2 : 1; localStorage.setItem('f4rspd', String(spd)); paint(); }; root.appendChild(b);
    addEventListener('keydown', (ev) => { if (ev.code === 'Space' && playing && !document.getElementById('goon')) { ev.preventDefault(); ev.stopImmediatePropagation(); skip = true; } }, true); }
  const sc = () => root.getBoundingClientRect().width / 1920 || 1;
  /* a box of the page in stage pixels */
  const box = (sel) => { const el = root.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(), s0 = root.getBoundingClientRect(), s = sc(); return { x: (r.left - s0.left) / s, y: (r.top - s0.top) / s, w: r.width / s, h: r.height / s }; };
  const art = (id) => (o.artOf && o.artOf(id)) || (id ? `img/cards_b/${id}.webp` : '');
  const card = (k, id, name, who) => { const c = document.createElement('div'); c.className = 'rc'; c.style.setProperty('--c', SIDE_C[k]);
    c.innerHTML = `<div class="bk"></div><div class="f">${art(id) ? `<img src="${art(id)}" alt="">` : ''}<span class="wh">${esc(who)}</span><div class="nm">${esc(name)}</div></div>`; lay.appendChild(c); return c; };
  const at = (el, x, y, s = 1, r = 0) => { el.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`; };
  const anim = (el, kf, ms, delay = 0) => el.animate(kf, { duration: Math.max(1, ms), delay, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.catch(() => {});
  const tf = (x, y, s = 1, r = 0) => ({ transform: `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)` });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  /* the narrator's line for this beat: typed in, the number biggest; at most 3 lines, the older step up and fade */
  function say(b) { const el = document.createElement('div'); el.className = 'tl'; el.style.setProperty('--c', SIDE_C[b.kind === 'kd' ? b.d : b.k]);
    el.innerHTML = b.num ? `${esc(b.words)} FOR<big>${b.num}</big><small>${esc(b.rest)}</small>` : esc(b.words); tk.appendChild(el); said.push(b.text); all.push(b.text);
    const L = [...tk.children]; while (L.length > 3) L.shift().remove(); [...tk.children].reverse().forEach((x, i) => { x.classList.toggle('o1', i === 1); x.classList.toggle('o2', i === 2); }); return el; }
  function chip(b) { const c = document.createElement('span'); c.className = 'chp'; c.style.setProperty('--c', SIDE_C[b.kind === 'kd' ? b.d : b.k]); c.style.setProperty('--tc', TONE_C[b.tone]);
    const nm = b.kind === 'kd' ? 'DOWN' : (N.CARDS[b.id] || {}).n || b.id; c.innerHTML = `${esc(String(nm).toUpperCase())}<b>${b.kind === 'kd' ? '' : b.stamp}${b.num ? ' ' + b.num : ''}</b>`; ch.appendChild(c); while (ch.children.length > 7) ch.firstChild.remove(); }
  /* where a man's holo part and stamina sit on his plate (stage pixels) */
  const partAt = (k, zone) => { const h = box(k === o.me ? '#pme .holo' : '#phim .holo'); if (!h) return { x: k === o.me ? 80 : 1840, y: 80 }; return { x: h.x + h.w / 2, y: h.y + h.h * (zone === 'body' ? 0.55 : zone === 'legs' ? 0.85 : 0.22) }; };
  const staAt = (k) => { const s = box(k === o.me ? '#pme .k.st b' : '#phim .k.st b'); return s ? { x: s.x + s.w / 2, y: s.y + s.h / 2 } : partAt(k, 'body'); };
  async function fly(text, cls, from, to, ms, delay) { const n = document.createElement('div'); n.className = 'rnum' + (cls ? ' ' + cls : ''); n.textContent = text; lay.appendChild(n); at(n, from.x - 30, from.y - 35, 0.4);
    await anim(n, [tf(from.x - 30, from.y - 35, 0.4), tf(from.x - 30, from.y - 80, 1.25), tf(to.x - 30, to.y - 35, 0.7)], ms, delay); n.remove(); }
  const api = {
    get on() { return on; }, get skip() { return skip; }, get speed() { return spd; }, get lines() { return all; },
    /* how much faster the page's waits run now: Space skips (x40), 2x while an exchange plays */
    rate() { return skip ? 40 : playing ? spd : 1; },
    start(G) { N = { names: G.f.map((f) => f.n), me: o.me, CARDS: N0(o) }; acc = []; all = []; api.begin(); api.end(); ch.innerHTML = ''; },
    /* a new exchange: the ticker and the chips clear, the booth steps aside until the verdict */
    begin() { acc = []; said = []; skip = false; tk.innerHTML = ''; ch.innerHTML = ''; lay.innerHTML = ''; if (on) { playing = true; root.classList.add('rs-on'); } },
    /* every line of the exchange, in order: its beat (or null) */
    feed(e) { if (!N || e.round || e.end || e.corner != null) return null; acc.push(e); return beatOf(N, e, acc); },
    /* the verdict: the booth's headline + Why take the spot back; the chips stay until the next exchange */
    end() { playing = false; skip = false; root.classList.remove('rs-on'); tk.innerHTML = ''; return said.slice(); },
    /* one beat on screen; ctx: { before: the bars before this line, after: the bars after it } (stamina numbers from the rules' bars) */
    async play(b, ctx = {}) { if (!on || !b) return; const say1 = () => say(b);
      if (skip) { say1(); chip(b); return; }
      const ms = BEAT_MS / spd, mid = { x: 960, y: 640 }, L = b.k === o.me ? 0 : 1;
      if (b.kind === 'kd') { const st = document.createElement('div'); st.className = 'rst'; st.style.setProperty('--tc', TONE_C.kd); st.textContent = 'DOWN!'; lay.appendChild(st); at(st, mid.x - 90, mid.y - 30, 1.8, -6);
        say1(); await anim(st, [tf(mid.x - 90, mid.y - 30, 1.8, -6), tf(mid.x - 90, mid.y - 30, 1, -6)], ms * 0.15); await sleep(ms * 0.7); st.remove(); chip(b); return; }
      const name = b.kind === 'feint' ? 'FEINT' : (N.CARDS[b.id] || {}).n || b.id, who = (k) => (k === o.me ? 'YOU' : String(N.names[k]).toUpperCase());
      const A = card(b.k, b.kind === 'feint' ? 'feint' : b.id, name, who(b.k)), D = card(b.d, b.ansArt, b.ans, who(b.d));
      const xA = L === 0 ? 802 : 968, xD = L === 0 ? 968 : 802, y = 526;   /* the thrower's card on his own side of the middle */
      const fromA = b.k === o.me ? { x: 640, y: 880 } : { x: 1700, y: 190 }, fromD = b.d === o.me ? { x: -170, y } : { x: 1940, y };
      if (b.k === o.me) A.classList.add('up'); at(A, fromA.x, fromA.y, 0.8); at(D, fromD.x, fromD.y, 0.9);
      anim(A, [tf(fromA.x, fromA.y, 0.8), tf(xA, y - 30, 1.12), tf(xA, y, 1.06)], ms * T.lift);
      await sleep(ms * T.ans); anim(D, [tf(fromD.x, fromD.y, 0.9), tf(xD, y, 1.06)], ms * (T.arrive - T.ans));
      await sleep(ms * (T.arrive - T.ans)); A.classList.add('up');   /* his card turns over as it arrives */
      await anim(D, [tf(xD, y, 1.06), { transform: `translate(${xD}px,${y}px) scale(0.02,1.06)` }], ms * (T.flip - T.arrive) / 2); D.classList.add('up'); await anim(D, [{ transform: `translate(${xD}px,${y}px) scale(0.02,1.06)` }, tf(xD, y, 1.06)], ms * (T.flip - T.arrive) / 2);
      await sleep(ms * (T.hit - T.flip));
      /* contact: the cards knock, a hard shake, strike lines (hard white and result-colour bars, no glow) */
      const tc = TONE_C[b.tone], land = b.tone === 'land' || b.tone === 'crit' || b.tone === 'trade', dir = L === 0 ? 1 : -1;
      anim(A, [tf(xA, y, 1.06), tf(xA + 14 * dir, y - 4, 1.06, 2 * dir), tf(xA, y, 1.06)], 140); anim(D, [tf(xD, y, 1.06), tf(xD + 10 * dir, y + 2, 1.06, -3 * dir), tf(xD, y, 1.06)], 140);
      if (land) { const a = document.getElementById('arena'); if (a) { a.classList.remove('shk'); void a.offsetWidth; a.classList.add('shk'); } }
      const sl = document.createElement('div'); sl.className = 'rsl'; sl.style.setProperty('--tc', tc); sl.innerHTML = [-60, -25, 15, 50, 160, 200].map((r) => `<i style="transform:rotate(${r}deg) translateX(18px)"></i>`).join(''); lay.appendChild(sl); at(sl, 960, y + 111);
      anim(sl, [{ opacity: 1, transform: 'translate(960px,' + (y + 111) + 'px) scale(.3)' }, { opacity: 1, transform: 'translate(960px,' + (y + 111) + 'px) scale(1.15)' }, { opacity: 0, transform: 'translate(960px,' + (y + 111) + 'px) scale(1.3)' }], 220).then(() => sl.remove());
      const ln = say1();
      await sleep(ms * (T.stamp - T.hit));
      const st = document.createElement('div'); st.className = 'rst'; st.style.setProperty('--tc', tc); st.textContent = b.stamp; lay.appendChild(st); const sx = 960 - b.stamp.length * 15 - 18, sy = y + 70;
      anim(st, [tf(sx, sy, 1.7, -8), tf(sx, sy, 1, -6)], 120);
      /* the numbers fly: damage to the hit man's holo part, the stamina the rules took (green) to the stamina */
      const flights = []; if (b.num) flights.push(fly('-' + b.num, '', { x: 960, y: y - 30 }, partAt(b.d, b.zone), ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp)));
      const bf = ctx.before, af = ctx.after; if (bf && af) for (const k of [0, 1]) { const dS = (bf[k] || [])[2] - (af[k] || [])[2]; if (dS > 0) flights.push(fly('-' + dS, 'st', { x: k === L ? xA + 75 : xD + 75, y: y + 20 }, staAt(k), ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp) + 60)); }
      await sleep(ms * (T.shrink - T.stamp));
      /* the two cards shrink into the history chip row */
      const to = { x: 960, y: 786 }; await Promise.all([anim(A, [tf(xA, y, 1.06), tf(to.x - 75, to.y - 111, 0.12)], ms * (1 - T.shrink)), anim(D, [tf(xD, y, 1.06), tf(to.x - 75, to.y - 111, 0.12)], ms * (1 - T.shrink)), anim(st, [{ opacity: 1 }, { opacity: 0 }], ms * (1 - T.shrink)), ...flights]);
      A.remove(); D.remove(); st.remove(); chip(b); void ln; },
  };
  window.f4rs = api;   /* tests and the page's wait() read it */
  return api;
}
const N0 = (o) => o.CARDS;
