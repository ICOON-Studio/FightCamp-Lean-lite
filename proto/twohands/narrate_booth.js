/* narrate_booth.js (NARRATE7, S597) - the narrator's page part (fight4.html), out of narrate4.js (500-line rule): the booth on
   screen, the voice and the HISTORY modal. The words come from narrate4.js / narrate7.js; nothing here decides a WHY. */
/* One DOM, three looks (board Q-S294-374): a = booth slabs (his pick, the default since NARRATE2), on the side of the man who
   acts, y 300-596 between the plates / his picks and the moment banners (604+); the HITS / CRIT! words go to the other edge
   (fight4.html edge()); b = a broadcast bar over the strip + the analyst box on the right; c = the story rail on the right.
   ?narr=a|b|c picks; ?narr=0 hides. Sizes at 1080p from the critic's list: headline 30, why 26 bold warm, chain 22, older 20. */
import { BOOTH_CSS } from './narrate_css.js';   /* NARRATE6: the booth CSS lives in its own file (500-line rule) */
import { newNarrator, onLine, onPartial, onExchange, onRound, fightStory, plain, PG } from './narrate4.js';
import { histHTML } from './narrate_hist.js';   /* NARRATE7: the HISTORY modal */
export { BOOTH_CSS };
const tk = (...a) => PG.tk(...a), vb = (...a) => PG.vb(...a), Who = (...a) => PG.Who(...a);   /* read at call time: narrate4.js imports this file */
const SV = { mic: 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z', eye: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  hit: 'M12 1l2.6 6.3L21 5l-3 6 5 3-6.5 1 1 7-5.5-4.5L6.5 22l1-7L1 14l5-3-3-6 6.4 2.3z', shield: 'M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z', bell: 'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z',
  spk: 'M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z', miss: 'M4 12h12M12 6l7 6-7 6', down: 'M12 3v14M5 11l7 7 7-7' };
const ico = (n, c) => `<svg viewBox="0 0 24 24"${c ? ` style="color:${c}"` : ''}><path ${n === 'miss' || n === 'down' ? 'fill="none" stroke="currentColor" stroke-width="3"' : 'fill="currentColor"'} d="${SV[n]}"/></svg>`;
const RICO = { kd: ['down', '#ff4d5a'], crit: ['hit', '#ffd200'], hurt: ['hit', '#ff4d5a'], hit: ['hit', '#5fe08e'], counter: ['hit', '#3dd9ff'], trade: ['hit', '#ffd200'], feint: ['eye', '#b98cff'], shield: ['shield', '#9aa6bd'], miss: ['miss', '#9aa6bd'], clinch: ['shield', '#cfd6e6'], card: ['bell', '#ffd200'], breath: ['miss', '#5a6478'] };
const wave = '<span class="wv">' + [0, 1, 2, 3, 4].map((i) => `<i style="animation-delay:${i * 0.09}s"></i>`).join('') + '</span>';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const mark = (s) => esc(s).replace(/\[\[([\dgdaq])\|([^\]]*)\]\]/g, (_, k, t) => `<span class="k${k}">${t}</span>`).replace(/\[(\d{1,2})\]/g, '<span class="bnt">$1</span>');   /* RESOLVE3: the deciding beat's number [n] is a yellow tag */
const lines = (s) => String(s || '').split('\n').map((l) => `<div class="cl">${mark(l)}</div>`).join('');   /* NARRATE6: one chain unit a block, its wrap hung under the words */

/* the booth on a page. root: the 1920x1080 stage; o: { look: 'a'|'b'|'c'|'0', artOf(id) -> picture url, me: the player (0) } */
export function booth(root, o) {
  const look = ['a', 'b', 'c'].includes(o.look) ? o.look : o.look === '0' ? '' : 'a', me = o.me == null ? 0 : o.me;
  if (!document.getElementById('narrcss')) { const st = document.createElement('style'); st.id = 'narrcss'; st.textContent = BOOTH_CSS; document.head.appendChild(st); }
  let el = null, com = null, N = null, acc = [], rows = [], live = null, story = null, hist = [], hb = null, hm = null, on = localStorage.getItem('f4comm') !== 'off', have = null, q = [], cur = null, G = null, side = me;
  fetch('snd/voice/voice.json').then((r) => r.json()).then((j) => { have = new Set(Object.keys(j.have || {})); if (N) N.have = have; }).catch(() => { have = new Set(); if (N) N.have = have; });
  if (look) { el = document.createElement('div'); el.id = 'narr'; el.className = 'n' + look; root.appendChild(el); root.classList.add('narr-' + look);
    com = document.createElement('button'); com.id = 'ncom'; com.dataset.tip = 'The commentary voice: on or off. The words stay on screen either way.'; root.appendChild(com);
    const paint = () => { com.className = on ? '' : 'off'; com.innerHTML = `${ico('spk')} COMMENTARY <b>${on ? 'ON' : 'OFF'}</b>`; };
    hb = document.createElement('button'); hb.id = 'nhist'; hb.dataset.tip = 'Every exchange so far, newest first (H). ESC closes it.'; hb.innerHTML = `${ico('eye')} HISTORY <b>H</b>`; hb.onclick = () => api.history(); root.appendChild(hb);   /* NARRATE7: the full log lives here, the booth keeps 5 lines */
    addEventListener('keydown', (ev) => { if (ev.code === 'KeyH' && !ev.ctrlKey && !ev.metaKey && !/INPUT|TEXTAREA/.test((ev.target || {}).tagName || '')) { ev.preventDefault(); api.history(); } else if (ev.code === 'Escape' && hm) { ev.preventDefault(); api.history(false); } });
    com.onclick = () => { on = !on; localStorage.setItem('f4comm', on ? 'on' : 'off'); if (!on) { q = []; if (cur) cur.pause(); cur = null; el.classList.remove('talk'); } paint(); }; paint(); }
  /* THE VOICE: one line at a time; a big line cuts in, the rest wait (at most three waiting, the oldest dropped) */
  const playNext = () => { if (cur || !q.length || !on) return; const v = q.shift(), a = new Audio(v.file); a.volume = 0.85; cur = a; if (el) el.classList.add('talk');
    const end = () => { if (cur === a) { cur = null; if (el) el.classList.remove('talk'); setTimeout(playNext, 120); } }; a.onended = end; a.onerror = end; a.play().catch(end); };
  const speak = (vs, big) => { vs = (vs || []).filter(Boolean); if (!vs.length || !on || !look) return; if (big) { q = []; if (cur) { cur.pause(); cur = null; } } q.push(...vs); while (q.length > 3) q.shift(); playNext(); };
  const thumbs = (ids) => ids.slice(0, 3).map((id) => (o.artOf && o.artOf(id) ? `<img src="${o.artOf(id)}" alt="">` : '')).join('');
  const nx = (r) => (r.next || r.tag ? `<div class="nx">${esc(r.next || '')}${r.tag ? `<i>${esc(r.tag)}</i>` : ''}</div>` : '');
  const storyHTML = (r) => `<ol>${(r.story || []).map((l) => `<li class="${/^(Try|Keep going)/.test(l) ? 'tr' : ''}">${mark(l)}</li>`).join('')}</ol>`;
  const rowHTML = (r, top) => r.bell ? `<div class="nr bell${top ? ' top' : ' old'}"><span class="ri">${ico('bell', '#ffd200')}</span><span class="t">${mark(r.text)}</span>${top ? `<div class="an">${storyHTML(r)}</div>` : ''}</div>`
    : `<div class="nr${top ? ' top' : ' old'}" style="--c:${r.k === 0 ? '#3d8bff' : '#ff3b4a'}"${r.tip ? ` data-tip="${esc(r.tip)}"` : ''}><span class="n">${r.n}</span><span class="th">${thumbs(r.cards || [])}</span><span class="t">${mark(r.text)}</span><span class="ri">${ico(...(RICO[r.res] || RICO.hit))}</span>${top && r.chain ? `<div class="ch">${lines(r.chain)}</div>` : ''}${r.why && top ? `<div class="an">${ico('eye')}<span>${mark(r.why)}</span></div>` : ''}${top ? nx(r) : ''}</div>`;
  /* NARRATE6 (critic: "the WHY card sits right on the range buttons"): the booth ends 24 px above whatever tray / strip is up under
     it (read from the page, so a moved tray moves the limit), and steps its sizes t1..t4 (floor 22) until it fits; with the hand up
     the WHY keeps 3 lines */
  const TRAY = ['range', 'coming', 'q', 'cards', 'last', 'gobox'];
  const need = () => [...el.children].reduce((s, c) => s + (c.classList.contains('chs') ? c.scrollHeight : c.offsetHeight) + (parseFloat(getComputedStyle(c).marginTop) || 0), 0);
  const fit = () => { if (!el || look !== 'a') return; const st = root.getBoundingClientRect(), sc = st.width / 1920 || 1, x0 = 32, x1 = x0 + 640; let lim = 1080 - 24;   /* NARRATE7: the booth stays on the left edge */
    for (const id of TRAY) { const x = document.getElementById(id); if (!x || !x.offsetParent || (!x.textContent.trim() && !x.querySelector('img,button'))) continue;
      for (const y of [x, ...x.querySelectorAll('*')]) { const r = y.getBoundingClientRect(); if (!r.height || !r.width) continue;   /* the cards stand taller than their row: read every box in the tray */
        const a = (r.left - st.left) / sc, b = (r.right - st.left) / sc; if (b < x0 || a > x1) continue; const t = (r.top - st.top) / sc - 24; if (t < lim) { lim = t; el.dataset.lim = id + ':' + (y.id || y.className || y.tagName) + ':' + Math.round(t + 24); } } }
    el.style.maxHeight = Math.max(240, lim - 244) + 'px'; el.classList.toggle('hand', !root.classList.contains('playing') && !root.classList.contains('done'));
    el.classList.remove('t1', 't2', 't3', 't4', 't5'); const mx = Math.max(240, lim - 244); for (const c of ['t1', 't2', 't3', 't4', 't5']) if (need() > mx) el.classList.add(c); };   /* NARRATE7 (SOFA): each step drops content (tag, total, second WHY line, chain to 3, chain to 2 + the hero line), never the type size */
  let fitQ = 0; const refit = () => { if (fitQ) return; fitQ = requestAnimationFrame(() => { fitQ = 0; fit(); setTimeout(fit, 320); }); };   /* the hand is drawn after the stage class changes, and its cards slide in */
  if (look === 'a') { const mo = new MutationObserver(() => { fit(); refit(); });   /* at once (before the frame is drawn), then again after the cards slide in */ mo.observe(root, { attributes: true, attributeFilter: ['class'] }); for (const id of ['ans', 'coming']) { const x = document.getElementById(id); if (x) mo.observe(x, { childList: true, subtree: true }); } }
  let pendB = false, take = '', pb = [], pdec = null, pcards = [];   /* pb: RESOLVE1 - the beat lines of the exchange that just ended (HISTORY keeps every line) */   /* pendB: an exchange began on a corner / bell line - the booth waits for its first real line; take: the round's one takeaway */
  /* d: what to show now - { k (whose side), n, text, chain, why, next, tag, tip } or a bell { bell, k, text, story } */
  /* NARRATE6: NEXT = who attacks + the lead rule; the punch that decided it in grey under it */
  const nxA = (d) => { if (!d.next) return ''; const i = d.next.indexOf(' - '), who0 = (i < 0 ? d.next : d.next.slice(0, i)).replace(/^NEXT:\s*/i, '');   /* NARRATE7: NEXT: IRON ATTACKS - the rule, third person; the grey punch line is gone (it is in HISTORY) */
    return `<div class="nx"><b>NEXT: ${esc(who0)}</b>${d.rule ? ' - ' + esc(d.rule) : ''}</div>`; };
  const cap5 = (s) => { const L = String(s || '').split('\n'); return L.length <= 5 ? L.join('\n') : [...L.slice(0, 4), `[[g|+${L.length - 4} more - HISTORY (H)]]`].join('\n'); };   /* NARRATE7: at most 5 log lines */
  const nb = (s) => String(s || '').replace(/ ([−-]\d)/g, '\xa0$1');   /* a damage number never wraps away from its punch */
  const stRow = (t) => (t ? `<div class="st${/TIRED|IN A ROW/.test(t) ? ' am' : ''}">${ico('hit')}<span>${esc(t)}</span></div>` : '');
  const draw = (d, popIt) => { if (!el || !d) return; const moved = d.k !== side; side = d.k; const pop = popIt ? ' pop' : '';   /* NARRATE5 (critic: the booth jumps sides every exchange): a side change slides the whole booth in 150 ms from its own edge; the edge colour says who acts */
    if (look === 'a') { el.classList.add('L'); el.classList.toggle('kR', side !== me); el.classList.toggle('bell', !!d.bell); }   /* NARRATE7 (critic 17): the booth stays put; the edge colour says who acts */
    const hd = `<div class="nhd"><span>${ico('mic')} RINGSIDE · ROUND ${N ? Math.min(N.round, (G && G.round) || N.round) : 1}</span>${wave}</div>`;
    const P = `<div class="npb${pop}"><span class="who">${ico(d.bell ? 'bell' : 'mic')}<span>${d.bell ? 'BELL' : look === 'b' ? 'LIVE' : 'PLAY-BY-PLAY'}${d.n && !d.bell ? ' · EXCHANGE ' + d.n : ''}</span></span>${look === 'b' ? wave : ''}<b>${mark(nb(d.text))}</b>${d.hero && look === 'a' ? `<div class="hero">${mark(nb(d.hero))}</div>` : ''}${d.chain && look !== 'a' ? `<div class="ch">${lines(d.chain)}</div>` : ''}</div>`
      + (look === 'a' && (d.chain || d.total) ? `<div class="chs${pop}">${lines(cap5(d.chain))}${d.total ? `<i>${esc(d.total)}</i>` : ''}</div>` : '');
    const A = d.bell ? `<div class="nay${pop}"><span class="who">${ico('eye')}<span>ROUND STORY</span></span>${storyHTML(d)}</div>`
      : d.why ? `<div class="nay on${pop}"${d.tip ? ` data-tip="${esc(d.tip)}"` : ''}><span class="who">${ico('eye')}<span>WHY</span></span><p>${mark(d.why)}</p>${d.sub && look === 'a' ? `<small class="pc">${esc(d.sub)}</small>` : ''}${look === 'a' ? nxA(d) + stRow(d.tag) : nx(d)}</div>` : '<div class="nay none"></div>';
    const R = look === 'c' ? [live, ...rows].filter(Boolean).slice(0, 5).map((r, i) => rowHTML(r, i === 0)).join('') : '';
    el.innerHTML = (look === 'c' ? hd : '') + (look === 'c' ? '' : P + A) + `<div class="nrows">${R}</div>`;
    const hb0 = look === 'a' && el.querySelector('.npb > b'); if (hb0) for (let fs = 40; fs > 28 && hb0.scrollHeight > fs * 1.6; ) { fs -= 2; hb0.style.fontSize = fs + 'px'; }   /* RESOLVE3: a long headline steps 40 -> 28 to stay on one line, then wraps (never cut) */
    fit(); };
  const api = {
    look,
    get spoke() { return N ? N.spoke : []; },
    get side() { return look === 'a' ? me : side; },   /* NARRATE7: look A's booth is always on the player's (left) edge */
    fixed: look === 'a',
    /* NARRATE7: the HISTORY modal - every exchange newest first; it never opens by itself. open: true / false / toggle */
    history(open) { if (open == null) open = !hm; if (!open) { if (hm) hm.remove(); hm = null; return; } if (hm || !N) return;
      hm = document.createElement('div'); hm.id = 'nhmod'; hm.innerHTML = histHTML(hist, { esc, mark, lines, nb, ico }); root.appendChild(hm); hm.querySelector('.hx').onclick = () => api.history(false); },   /* look A: the side the booth is on (fight4.html puts the HITS / CRIT! words and the banners on the other) */
    /* a new bout: G from newGame; CARDS / TUNE from the rules */
    start(g, CARDS, TUNE) { G = g; pendB = false; take = ''; N = newNarrator({ ids: g.f.map((f) => f.id), names: g.f.map((f) => f.n), me, CARDS, TUNE, have }); acc = []; rows = []; live = null; story = null; hist = []; api.history(false); q = []; if (cur) cur.pause(); cur = null; side = me;
      const s = document.getElementById('nstory'); if (s) s.remove(); if (el) { el.innerHTML = ''; el.classList.remove('talk'); } },
    /* every log line AFTER its picture has played (fight4.html playNew) */
    line(e) { if (!N) return;
      if (e.round) { const r = onRound(N, e), d = { bell: 1, k: side, text: r.pbp.text, story: r.story }; hist.unshift({ bell: 1, text: r.pbp.text, story: r.story }); take = plain(r.adv || r.an.text);   /* the round story stays on the booth's side: the NEXT banner already took the other edge */ if (live) rows.unshift(live); rows.unshift(d); live = null; acc = []; draw(d, 1); speak([r.pbp.voice, r.pbp.voice2, r.an.voice], 1); return; }
      if (e.end) { story = fightStory(N, e); speak(story.voice, 1); return; }
      if (e.corner != null) return;
      if (pendB && e.lead == null) { pendB = false; api.begin(e); }   /* NARRATE6: the exchange that began on the corner line opens here */
      if (e.start && !acc.length && live) { rows.unshift(live); live = null; }
      const fresh = !acc.length; acc.push(e); const b = onLine(N, e);
      /* NARRATE3 (critic round 1: the WHY and the round story were gone in 1.5 s): his opening step / answer does not redraw the booth - the last result or the round story stays while you choose, until the first punch (or a big beat) of the new exchange */
      if (b) speak([b.voice], b.big);
      if (e.lead == null) { const x = onPartial(N, acc);   /* NARRATE5: every line of the exchange (steps and answers too) - the chain grows as it plays */ live = { n: e.x, k: x.k, last: x.last, cards: acc.filter((l) => l.p).map((l) => l.id), res: x.icon, text: x.text, chain: x.chain, why: x.why || '' }; draw(live, !!b); }   /* NARRATE7: a crit / a new hurt says why before the hurt choice */
      if (e.lead != null) { const x = onExchange(N, acc); acc = []; live = { ...x.row, tip: x.an && x.an.tip ? x.an.tip : '' }; if (pdec && pdec.text) { live.why = pdec.text; live.sub = ''; live.hero = pdec.b.text; } pdec = null;   /* RESOLVE2: the Why names the beat that decided it, the history's headline is that beat */ hist.unshift({ r: N.round, n: live.n, k: live.k, text: live.text, hero: live.hero, why: live.why, sub: live.sub, total: live.total, chain: live.chain, beats: pb, cards: pcards }); pb = []; draw(live, 1); speak([x.pbp.voice, x.an && x.an.voice], 0); rows.unshift(live); live = null; while (rows.length > 6) rows.pop(); } },
    /* NARRATE5 (critic: the booth lagged 0.5-1 s into a new exchange, the round story stayed 13 s into round 2): the moment an exchange starts, before its first picture, the booth clears to a one-line LAST and who attacks */
    begin(e) { if (!N || !el || !e) return; if (e.corner != null || e.round || e.end) { pendB = true; return; }   /* NARRATE6 (critic: a round-2 slab over the corner stool, the round story gone in 4.5 s): a corner line never opens the next exchange's booth */
      const k = e.lk != null ? e.lk : e.v && e.v.lead != null ? e.v.lead : e.k != null ? e.k : side;
      draw({ n: e.x, k, last: N.last || '', text: `${tk(k, Who(N, k).toUpperCase())} ${vb(N, k, 'lead', 'leads')}`, chain: '' }); },
    /* RESOLVE1: the beat lines f4_resolve.js said during the exchange, given just before its verdict line */
    beats(l, d, c) { pb = (l || []).slice(); pdec = d || null; pcards = (c || []).slice(); },
    /* NARRATE6: the round's one takeaway for the corner screen (its Try / Keep line, or why the round went that way) */
    takeaway() { return take; },
    /* the end panel's story (fight4.html shows it under the result) */
    storyHTML() { return story ? `<div id="nstory">${story.lines.map((l, i) => (i === 0 ? `<b>${esc(l)}</b>` : esc(l))).join('<br>')}</div>` : ''; },
    stop() { q = []; if (cur) cur.pause(); cur = null; },
  };
  window.f4Narr = api;   /* tests read the voice record (repeats per round) */
  return api;
}
