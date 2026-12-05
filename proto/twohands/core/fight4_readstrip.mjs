// fight4_readstrip.mjs - the '?' strip (READSTRIP1D, Dola S601; fixed S602: exact key kept its own levels, seeded test).
// Pure: reveal(book, sequence, range, options) -> 4 slots {level, kind, lane, name}. Spec: ops/research/TASK_READSTRIP1D.md
const CARD_DATA = {
  jab: { kind: 'attack', lane: 'high', speed: 'fast' },
  body_jab: { kind: 'attack', lane: 'low', speed: 'fast' },
  cross: { kind: 'attack', lane: 'high', speed: 'medium' },
  body_cross: { kind: 'attack', lane: 'low', speed: 'medium' },
  left_hook: { kind: 'attack', lane: 'high', speed: 'medium' },
  right_hook: { kind: 'attack', lane: 'high', speed: 'medium' },
  body_hook: { kind: 'attack', lane: 'low', speed: 'medium' },
  overhand: { kind: 'attack', lane: 'high', speed: 'slow' },
  uppercut: { kind: 'attack', lane: 'high', speed: 'slow' },
  step_in: { kind: 'move', lane: 'in', speed: 'fast' },
  step_back: { kind: 'move', lane: 'back', speed: 'fast' },
  guard_high: { kind: 'guard', lane: 'high', speed: 'fast' },
  guard_low: { kind: 'guard', lane: 'low', speed: 'fast' },
  feint: { kind: 'attack', lane: 'high', speed: 'fast' }
};


function makeSlot (level, card = null, shownAs = null) {
  if (card === null) {
    return { level: 0, kind: null, lane: null, name: null };
  }
  const info = CARD_DATA[card];
  let kind = null;
  let lane = null;
  let name = null;
  if (level >= 1) { kind = info.kind; }
  if (level >= 2) {
    lane = (card === 'feint' && shownAs)
      ? CARD_DATA[shownAs].lane
      : info.lane;
  }
  if (level >= 3 && card !== 'feint') { name = card; }
  return { level, kind, lane, name };
}

function clamp (value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function exactLevel (count, read) {
  if (count === 0) { return read > 0 ? 1 : 0; }
  const effective = count + read;
  return effective >= 2 ? 3 : 1;
}

function levelFromCount (count, read, maxLevel = 3) {
  const effective = count > 0 ? count + read : 0;
  if (count === 0 && read > 0) { return Math.min(1, maxLevel); }
  let level = 0;
  if (effective >= 1) { level = 1; }
  if (effective >= 2) { level = 2; }
  if (effective >= 3) { level = 3; }
  return Math.min(level, maxLevel);
}

export function newBook () {
  return {
    sequences: [],
    byOpener: {},
    byPredecessor: {}
  };
}

export function observe (book, sequence, range) {
  const seq = [...sequence];
  book.sequences.push({ seq, range });

  if (seq.length >= 2) {
    const opener = seq.slice(0, 2).join('|');
    if (!book.byOpener[opener]) {
      book.byOpener[opener] = { count: 0, slots: [{}, {}] };
    }
    const entry = book.byOpener[opener];
    entry.count += 1;
    for (let i = 2; i < 4; i++) {
      const card = seq[i];
      if (!entry.slots[i - 2][card]) { entry.slots[i - 2][card] = 0; }
      entry.slots[i - 2][card] += 1;
    }
  }

  let predecessorKey = range;
  for (let i = 0; i < seq.length; i++) {
    const card = seq[i];
    if (!book.byPredecessor[predecessorKey]) {
      book.byPredecessor[predecessorKey] = {};
    }
    if (!book.byPredecessor[predecessorKey][card]) {
      book.byPredecessor[predecessorKey][card] = 0;
    }
    book.byPredecessor[predecessorKey][card] += 1;
    predecessorKey = card;
  }

  return book;
}

function getMaxPrefixMatch (sequences, testSeq) {
  let maxN = 0;
  for (const { seq } of sequences) {
    let n = 0;
    while (n < seq.length && n < testSeq.length && seq[n] === testSeq[n]) { n++; }
    if (n > maxN) { maxN = n; }
  }
  return maxN;
}

export function reveal (book, sequence, range, options = {}) {
  const opts = {
    key: 'exact',
    maxFree: 3,
    slowBonus: 1,
    read: 0,
    paidLook: null,
    movesFirst: true,
    ...options
  };

  const seq = sequence.map(c => c === undefined ? null : c);
  const strip = [];

  for (let i = 0; i < 4; i++) {
    const card = seq[i];
    if (card === null) {
      strip.push(makeSlot(0, null));
      continue;
    }

    let count = 0;
    let level = 0;
    const isMove = CARD_DATA[card]?.kind === 'move';
    const isFeint = card === 'feint';
    const shownAs = options.shownAs || null;

    if (opts.key === 'exact') {
      count = book.sequences.filter(s =>
        s.seq.length === seq.length && s.seq.every((c, j) => c === seq[j])
      ).length;
      if (count === 0) {
        const prefixN = getMaxPrefixMatch(book.sequences, seq);
        if (i < prefixN) {
          count = book.sequences.filter(s => s.seq.slice(0, prefixN).every((c, j) => c === seq[j])).length;
        }
      }
      level = exactLevel(count, opts.read);
    } else {
      if (opts.key === 'opener') {
        const entry = book.byOpener[seq.slice(0, 2).join('|')];
        if (i < 2) {
          count = entry ? entry.count : 0;
        } else {
          count = entry && entry.slots[i - 2][card] ? entry.slots[i - 2][card] : 0;
        }
      } else if (opts.key === 'habit') {
        const predEntry = book.byPredecessor[i === 0 ? range : seq[i - 1]];
        count = predEntry && predEntry[card] ? predEntry[card] : 0;
      }
      level = levelFromCount(count, opts.read);
    }

    if (CARD_DATA[card]?.speed === 'slow' && level < 3) {
      level += opts.slowBonus;
    }
    level = clamp(level, 0, Math.min(opts.maxFree, 3));

    if (isMove && opts.movesFirst && level < 1) {
      level = 1;
    }
    if (isFeint) {
      level = Math.min(level, 2);
    }
    if (opts.paidLook === i) {
      level = isFeint ? 2 : 3;
    }

    strip.push(makeSlot(level, card, shownAs));
  }

  return strip;
}

export function countNamed (strip) {
  return strip.filter(s => s.name !== null).length;
}

export function countHidden (strip) {
  return strip.filter(s => s.level === 0).length;
}
