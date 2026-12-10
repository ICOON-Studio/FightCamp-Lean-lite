// NWGREY3 signatures (rules.nwSig): a signature is a copy of one of the art's deck cards, kept outside the deck as one of his kit
// basics (always at hand, public like his kit), with a cooldown in his OWN turns (card.nwSig = k: used on his turn t, back on t + k),
// one signature a turn, 2 slots (tree3.sigsOf), no bell tick. Pure: the engine calls blocked() from odds.canPlay and turnStart() from
// turn.startActivation (one guarded line each). f.nwSig = { cardId: turns left } is replaced, never changed in place (look-ahead
// clones share the object).
export function blocked(st, pi, c) {
  const f = st.f[pi];
  if (f.nwSig && f.nwSig[c.id] > 0) return true;
  return f.usedBasics.some((id) => id !== c.id && st.C[id] && st.C[id].nwSig); // one a turn
}
// his turn starts: every cooldown -1; the signature he used last turn starts its cooldown (f.usedBasics still holds last turn's)
export function turnStart(st, f) {
  const cd = {};
  for (const [k, v] of Object.entries(f.nwSig || {})) if (v > 1) cd[k] = v - 1;
  for (const id of f.usedBasics) { const c = st.C[id]; if (c && c.nwSig > 1) cd[id] = c.nwSig - 1; }
  f.nwSig = cd;
}
// content: the signature copies (C.cards.sig_<card>), basic + kit, the cooldown on the card
// list: [[node code, deck card, cooldown, breath above the card's own]]; the copy's id is sig_<node>
export function addSigCards(C, list) {
  for (const [code, card, cd, sta] of list) {
    const id = 'sig_' + code, c = C.cards[card];
    if (!c) throw new Error('no deck card ' + card);
    C.cards[id] = { ...c, id, name: 'Signature: ' + c.name, basic: true, kit: true, nwSig: cd, sta: c.sta + (sta || 0), cost_stamina: c.sta + (sta || 0), src: 'NWGREY3 signature (copy of ' + card + ')' };
  }
}
