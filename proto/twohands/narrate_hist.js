/* narrate_hist.js (NARRATE7, S597) - the HISTORY modal's page: every exchange so far, newest first - its headline (the net
   result), the hero punch, the WHY (two lines), the damage both ways - and the round story at each bell. Opened only by the
   booth's HISTORY button or the H key; ESC or the button closes it (narrate_booth.js). Our style: dark panel, no glow. */
export function histHTML(hist, h) { const { esc, mark, lines, nb, ico } = h;
  const row = (x) => x.bell
    ? `<div class="hr bell"><b>${mark(x.text)}</b><ol>${(x.story || []).map((l) => `<li>${mark(l)}</li>`).join('')}</ol></div>`
    : `<div class="hr" style="--c:${x.k === 0 ? '#3d8bff' : '#ff3b4a'}"><span class="hn">R${x.r} &middot; ${x.n}</span><b>${mark(nb(x.text))}</b>${x.hero ? `<div class="hh">${mark(nb(x.hero))}</div>` : ''}`
      + `${x.beats && x.beats.length ? `<ol class="bt" style="margin:4px 0 6px 18px;padding:0;font-size:18px;line-height:1.3;color:#e6ebf5">${x.beats.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}${x.why ? `<p>${mark(x.why)}</p>` : ''}${x.sub ? `<p class="s">${esc(x.sub)}</p>` : ''}${x.total ? `<i>${esc(x.total)}</i>` : ''}${x.chain ? `<details><summary>every punch</summary><div class="ch">${lines(x.chain)}</div></details>` : ''}</div>`;
  return `<div class="hp"><div class="hhd"><span>${ico('eye')} HISTORY</span><button class="hx">CLOSE <b>ESC</b></button></div><div class="hl">${hist.length ? hist.map(row).join('') : '<div class="hr"><p>Nothing yet - the first exchange is still to come.</p></div>'}</div></div>`; }
