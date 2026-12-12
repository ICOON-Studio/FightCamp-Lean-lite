// Seeded PRNG (mulberry32). The state is a plain uint32 kept in the match state, so a cloned state
// continues the same stream. Used ONLY for shuffles and the seeded first-activator pick (spec 4.1, 4.3).
export function nextU32(st) {
  let t = (st.rng = (st.rng + 0x6D2B79F5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}
export function randInt(st, n) { return nextU32(st) % n; }
export function shuffle(st, arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randInt(st, i + 1);
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}
// A free-standing generator for bots (their sampling must never touch the match stream).
export function makeRng(seed) {
  const s = { rng: seed >>> 0 };
  return { u32: () => nextU32(s), int: (n) => nextU32(s) % n, float: () => nextU32(s) / 4294967296 };
}
export function hashSeed(...parts) {
  let h = 2166136261 >>> 0;
  for (const p of parts) for (const ch of String(p)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}
