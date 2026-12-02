// FX1 (S593) - the fight's big moments shown, not written. Owner S593 on the HE IS OPEN row ("He is hurt. One more punch,
// or bank it." + "A press costs 1 more stamina than the punch, comes undefended and has crit +10. You have 23 stamina."):
// "these needs to be shown with visual special effects deckbuilding games have a tone of effects the do not use the text like that".
// S594: the slam sits on the ring (y 168-384 on v0.594.2), not over the names and bars (CARDHUD1: it covered the HUD).
// One file, no page edits: FX.moment(stage, kind, opts) slams a title over the ring (flash, shake, burst, sparks); FX.icon(name)
// and FX.badges([...]) put the rule on a card as icons + numbers (the words go to the tooltip). FX.freeze(t) stops every
// animation at t seconds - for stills. The page wires it in CARDHUD1 (after ANSWERPICS1 hands fight4.html back).
(() => {
  const css = `
.fx-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:50}
.fx-flash{position:absolute;inset:0;animation:fxFlash .55s ease-out forwards}
.fx-vig{position:absolute;inset:0;animation:fxVig 1.6s ease-out forwards}
.fx-burst{position:absolute;left:50%;top:276px;width:1400px;height:1400px;margin:-700px 0 0 -700px;animation:fxBurst 1.1s cubic-bezier(.15,.8,.3,1) forwards}
.fx-ring{position:absolute;left:50%;top:276px;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:10px solid;animation:fxRing .8s ease-out forwards}
.fx-title{position:absolute;left:0;right:0;top:206px;text-align:center;animation:fxSlam .5s cubic-bezier(.2,1.6,.4,1) forwards}
.fx-title:before{content:"";position:absolute;left:18%;right:18%;top:6px;height:96px;background:linear-gradient(90deg,#0000,#0a0d17e6 18%,#0a0d17e6 82%,#0000);border-top:3px solid var(--fxc);border-bottom:3px solid var(--fxc);transform:skewX(-12deg);z-index:-1}
.fx-title b{display:inline-block;font:900 84px/1.25 "Bahnschrift","Segoe UI",sans-serif;letter-spacing:4px;color:#fff;
  -webkit-text-stroke:5px #0a0d17;paint-order:stroke fill;text-shadow:0 0 30px var(--fxc),0 0 70px var(--fxc),6px 8px 0 #0a0d17;transform:skewX(-8deg)}
.fx-title i{display:block;margin-top:14px;font:800 22px "Bahnschrift","Segoe UI",sans-serif;font-style:normal;letter-spacing:6px;color:var(--fxc);text-shadow:0 2px 6px #000;animation:fxSub .9s ease-out forwards}
.fx-spark{position:absolute;left:50%;top:276px;width:12px;height:12px;border-radius:3px;background:var(--fxc);box-shadow:0 0 12px var(--fxc);animation:fxSpark 1s ease-out forwards}
.fx-shake{animation:fxShake .42s cubic-bezier(.36,.07,.19,.97) both}
.fx-hurt{animation:fxHurt .9s ease-in-out 3}
.fx-crack{position:absolute;inset:0;animation:fxCrack 1.2s ease-out forwards}
@keyframes fxFlash{0%{opacity:.85}100%{opacity:0}}
@keyframes fxVig{0%{opacity:0}20%{opacity:1}100%{opacity:.55}}
@keyframes fxBurst{0%{transform:scale(.1) rotate(0);opacity:1}70%{opacity:.9}100%{transform:scale(1) rotate(25deg);opacity:0}}
@keyframes fxRing{0%{transform:scale(1);opacity:1}100%{transform:scale(22);opacity:0;border-width:1px}}
@keyframes fxSlam{0%{transform:scale(3.2);opacity:0;filter:blur(12px)}60%{transform:scale(.92);opacity:1;filter:blur(0)}100%{transform:scale(1)}}
@keyframes fxSub{0%,35%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}
@keyframes fxSpark{0%{transform:translate(0,0) rotate(0) scale(1.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(540deg) scale(.2);opacity:0}}
@keyframes fxShake{10%,90%{translate:-2px 1px}20%,80%{translate:5px -3px}30%,50%,70%{translate:-9px 4px}40%,60%{translate:9px -4px}}   /* translate, not transform: the page scales #stage with transform (S594) */
.fx-title b svg{width:70px;height:70px;vertical-align:-6px;margin-right:16px}
@keyframes fxHurt{0%,100%{filter:none}50%{filter:drop-shadow(0 0 18px #ff2b2b) saturate(1.6) brightness(1.15)}}
@keyframes fxCrack{0%{opacity:0;transform:scale(1.3)}25%{opacity:1;transform:scale(1)}100%{opacity:.85}}
/* cards that carry the rule as icons */
.fx-card{animation:fxRise .55s cubic-bezier(.2,1.4,.4,1) both}
.fx-card.go{box-shadow:0 0 0 4px var(--fxc,#ffc83a),0 0 34px var(--fxc,#ffc83a);animation:fxRise .55s cubic-bezier(.2,1.4,.4,1) both,fxPulse 1.3s ease-in-out .6s infinite}
@keyframes fxRise{0%{transform:translateY(120px) rotate(-6deg) scale(.8);opacity:0}100%{transform:none;opacity:1}}
@keyframes fxPulse{0%,100%{box-shadow:0 0 0 4px var(--fxc,#ffc83a),0 0 22px var(--fxc,#ffc83a)}50%{box-shadow:0 0 0 6px var(--fxc,#ffc83a),0 0 48px var(--fxc,#ffc83a)}}
.fx-badges{display:flex;gap:8px;flex-wrap:wrap}
.fx-b{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 5px;border-radius:22px;background:#0b1020;border:2px solid var(--bc);font:900 19px "Bahnschrift","Segoe UI",sans-serif;color:var(--bc);animation:fxPop .45s cubic-bezier(.2,1.8,.4,1) both}
.fx-b svg{width:30px;height:30px;flex:none}
@keyframes fxPop{0%{transform:scale(0)}100%{transform:scale(1)}}
.fx-gem{position:relative;width:54px;height:62px;display:inline-flex;align-items:center;justify-content:center;font:900 28px "Bahnschrift","Segoe UI",sans-serif;color:#1a1a1a}
.fx-gem svg{position:absolute;inset:0;width:100%;height:100%}.fx-gem span{position:relative}
.fx-gem em{position:absolute;right:-12px;top:-10px;font-style:normal;font-size:15px;background:#ff5d5d;color:#fff;border-radius:10px;padding:1px 6px;border:2px solid #0a0d17}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // ---------- icons (one stroke family, filled, readable at 30 px) ----------
  const I = {
    bolt: (c) => `<svg viewBox="0 0 32 32"><path d="M18 2 6 18h8l-2 12 14-18h-8z" fill="${c}" stroke="#0a0d17" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
    crit: (c) => `<svg viewBox="0 0 32 32"><path d="M16 1l3.2 8.6L28 6l-4.4 8.2L31 18l-8.6 1.6L24 29l-8-5.2L8 29l1.6-9.4L1 18l7.4-3.8L4 6l8.8 3.6z" fill="${c}" stroke="#0a0d17" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="#0a0d17"/></svg>`,
    noguard: (c) => `<svg viewBox="0 0 32 32"><path d="M16 2 4 7v8c0 7 5 12 12 15 7-3 12-8 12-15V7z" fill="#1d2438" stroke="${c}" stroke-width="2.5"/><path d="M10 10 22 22M22 10 10 22" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`,
    guard: (c) => `<svg viewBox="0 0 32 32"><path d="M16 2 4 7v8c0 7 5 12 12 15 7-3 12-8 12-15V7z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
    fist: (c) => `<svg viewBox="0 0 32 32"><rect x="5" y="9" width="20" height="15" rx="7" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/><rect x="9" y="22" width="12" height="7" rx="2" fill="#fff" stroke="#0a0d17" stroke-width="2"/><path d="M24 14c4 0 5 5 1 6" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
    stop: (c) => `<svg viewBox="0 0 32 32"><path d="M10 2h12l8 8v12l-8 8H10l-8-8V10z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/><rect x="9" y="14" width="14" height="4" rx="1" fill="#0a0d17"/></svg>`,
    swap: (c) => `<svg viewBox="0 0 32 32"><path d="M4 11h19l-5-5M28 21H9l5 5" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    heart: (c) => `<svg viewBox="0 0 32 32"><path d="M16 29S3 20 3 11a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 18-13 18z" fill="${c}" stroke="#0a0d17" stroke-width="2.5"/></svg>`,
  };
  const COL = { gold: '#ffc83a', red: '#ff5d5d', blue: '#5aa0ff', grn: '#3ccf7a', org: '#ff9a3c', dim: '#8d99b3' };
  const icon = (n, c = 'gold') => I[n](COL[c] || c);
  // a badge: {i: icon, t: text, c: colour, tip: the words}
  const badges = (list) => `<div class="fx-badges">${list.map((b, n) => `<span class="fx-b" style="--bc:${COL[b.c] || b.c};animation-delay:${0.35 + n * 0.12}s" title="${b.tip || ''}">${icon(b.i, b.c)}${b.t}</span>`).join('')}</div>`;
  // the stamina cost as a gem; plus = the extra a press adds
  const gem = (n, plus) => `<span class="fx-gem" title="Costs ${n} stamina"><svg viewBox="0 0 54 62"><path d="M27 2 52 16v30L27 60 2 46V16z" fill="#ffc83a" stroke="#0a0d17" stroke-width="3.5"/><path d="M27 2v58M2 16l25 14 25-14" fill="none" stroke="#fff6" stroke-width="2"/></svg><span>${n}</span>${plus ? `<em>+${plus}</em>` : ''}</span>`;
  // ---------- the moments ----------
  const M = {
    open:    { t: 'HE IS OPEN', s: '', c: '#5aa0ff', vig: 'radial-gradient(ellipse at 50% 45%,#0000 35%,#06204acc 100%)', shake: 1 },
    broken:  { t: 'GUARD BROKEN', s: '', c: '#5aa0ff', vig: 'radial-gradient(ellipse at 50% 45%,#0000 35%,#06204acc 100%)', shake: 1, crack: 1 },
    hurt:    { t: 'YOU ARE HURT', s: '', c: '#ff5d5d', vig: 'radial-gradient(ellipse at 50% 45%,#0000 30%,#5a0000dd 100%)', shake: 2 },
    missed:  { t: 'HE MISSED', s: '', c: '#ffc83a', vig: 'radial-gradient(ellipse at 50% 45%,#0000 40%,#3a2a00aa 100%)', shake: 0 },
    crit:    { t: 'CRITICAL!', s: '', c: '#ff9a3c', vig: 'radial-gradient(ellipse at 50% 45%,#0000 30%,#4a1800cc 100%)', shake: 2 },
    kd:      { t: 'DOWN!', s: '', c: '#ff5d5d', vig: 'radial-gradient(ellipse at 50% 45%,#0000 20%,#000e 100%)', shake: 3, crack: 1 },
    /* S594 (FIGHT4CLEAR1): the lead changing hands with its cause as an icon, the referee on holding, a feint */
    leadme:  { t: 'YOUR LEAD', s: '', c: '#5aa0ff', vig: 'radial-gradient(ellipse at 50% 45%,#0000 45%,#06204a99 100%)', shake: 0 },
    leadhe:  { t: 'HIS LEAD', s: '', c: '#ff5d5d', vig: 'radial-gradient(ellipse at 50% 45%,#0000 45%,#4a060699 100%)', shake: 0 },
    warn:    { t: 'WARNING', s: 'HOLDING', c: '#ffc83a', vig: 'radial-gradient(ellipse at 50% 45%,#0000 40%,#3a2a00aa 100%)', shake: 1 },
    point:   { t: 'POINT TAKEN', s: 'HOLDING', c: '#ff5d5d', vig: 'radial-gradient(ellipse at 50% 45%,#0000 30%,#5a0000cc 100%)', shake: 2, crack: 1 },
    feint:   { t: 'FEINT!', s: '', c: '#c58cff', vig: 'radial-gradient(ellipse at 50% 45%,#0000 40%,#2a0a4aaa 100%)', shake: 1 },
  };
  const burstSvg = (c) => `<svg class="fx-burst" viewBox="-100 -100 200 200">${Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, w = 0.09; return `<path d="M0 0 L${Math.cos(a - w) * 100} ${Math.sin(a - w) * 100} L${Math.cos(a + w) * 100} ${Math.sin(a + w) * 100}z" fill="${c}" opacity="${i % 2 ? 0.35 : 0.6}"/>`; }).join('')}</svg>`;
  const crackSvg = () => `<svg class="fx-crack" viewBox="0 0 100 100" preserveAspectRatio="none"><g fill="none" stroke="#fff" stroke-width=".5" opacity=".75"><path d="M50 48 30 20 22 4M50 48 78 14M50 48 92 52M50 48 70 90M50 48 34 96M50 48 6 62M30 20 12 26M78 14 96 10M70 90 88 84M6 62 4 80"/></g></svg>`;
  function moment(stage, kind, o = {}) {
    const m = M[kind]; if (!m) return; const L = document.createElement('div'); L.className = 'fx-layer'; L.style.setProperty('--fxc', m.c);
    const sparks = Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2 + i, d = 260 + (i * 47) % 260; return `<i class="fx-spark" style="--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d * 0.6}px;animation-delay:${0.05 + (i % 5) * 0.03}s"></i>`; }).join('');
    L.innerHTML = `<div class="fx-vig" style="background:${m.vig}"></div><div class="fx-flash" style="background:${m.c}"></div>${burstSvg(m.c)}<div class="fx-ring" style="border-color:${m.c}"></div>${m.crack ? crackSvg() : ''}${sparks}<div class="fx-title"><b>${o.icon ? icon(o.icon, m.c) : ''}${o.title || m.t}</b>${(o.sub ?? m.s) ? `<i>${o.sub ?? m.s}</i>` : ''}</div>`;
    stage.appendChild(L);
    if (m.shake) { stage.classList.remove('fx-shake'); void stage.offsetWidth; stage.classList.add('fx-shake'); }
    if (o.hurt) o.hurt.classList.add('fx-hurt');
    if (!o.keep) setTimeout(() => { L.style.transition = 'opacity .35s'; L.style.opacity = '0'; setTimeout(() => L.remove(), 400); }, o.ms || 1500);
    return L;
  }
  // stills: every animation on the page stopped at t seconds
  function freeze(t) { document.querySelectorAll('*').forEach((el) => { const s = getComputedStyle(el); if (s.animationName && s.animationName !== 'none') { const d = parseFloat(s.animationDelay) || 0; el.style.animationDelay = `${d - t}s`; el.style.animationPlayState = 'paused'; } }); }
  window.FX = { moment, icon, badges, gem, freeze, MOMENTS: M };
})();
