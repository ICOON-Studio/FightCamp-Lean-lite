// MMAART2 (S607): the show's tables, pure (no DOM) so check_web.mjs can read them. Every status the engine can set has one of
// our own icons (img/status/<file>.svg, drawn by us: 64 px, white 5 px round strokes, recoloured by CSS mask); every way a bout
// can end has its finish sequence. The Godot screen copies these two tables as they are.
export const STATUS = {
  RATTLED: { file: 'rattled', from: 'head <= 6' },
  WINDED: { file: 'winded', from: 'body <= 10' },
  LIMPING: { file: 'limping', from: 'limp' },
  GASSED: { file: 'gassed', from: 'fat >= 3' },
  CAGE: { file: 'cage', from: 'cage.on' },
  FOCUS: { file: 'focus', from: 'focus' },
  OPENING: { file: 'opening', from: 'exposed' },
  COMBO: { file: 'combo', from: 'combo' },
  SURECRIT: { file: 'surecrit', from: 'sureCrit' },
  OFFBAL: { file: 'offbal', from: 'offBal' },
  CHOPPED: { file: 'chopped', from: 'chop' },
  RIBS: { file: 'ribs', from: 'ribPen' },
  GUARD: { file: 'guard', from: 'gZ' },
};
// the engine's fighter fields that are a status (-> the STATUS key) and the ones that are a resource or a bar (no icon)
export const STATUS_FIELDS = { head: 'RATTLED', body: 'WINDED', limp: 'LIMPING', fat: 'GASSED', focus: 'FOCUS', exposed: 'OPENING', combo: 'COMBO',
  sureCrit: 'SURECRIT', offBal: 'OFFBAL', chop: 'CHOPPED', ribPen: 'RIBS', gZ: 'GUARD', gN: 'GUARD' };
export const NOT_STATUS = ['legs', 'legsMax', 'sta', 'mom', 'reads', 'token', 'a2n', 'a2read', 'hand', 'draw', 'at', 'sig', 'sigV', 'id', 'sw'];   // RULEFIX1: id / sw feed rulefix.costShown (the fizzle's taxed cost), not statuses
export const statusUrl = (key) => (STATUS[key] ? 'img/status/' + STATUS[key].file + '.svg' : null);

// The finish of each method (the engine's stop(st, winner, METHOD) and decideBout13's DECISION / DRAW).
// look: the sequence's shape in show.mjs; icon: img/fx/<icon>.svg; title: the word slammed in.
export const FINISH = {
  KO: { look: 'ko', icon: 'ko_burst', title: 'KNOCKOUT', sub: 'out on his feet' },
  TKO_BODY: { look: 'tko', icon: 'tko_wave', title: 'TKO', sub: 'the body gave out' },
  TKO_KD: { look: 'tko', icon: 'tko_wave', title: 'TKO', sub: 'too many knockdowns' },   // COMEBACK2 KD3 (measured, in no rule set yet)
  TKO_LEGS: { look: 'tko', icon: 'tko_wave', title: 'TKO', sub: 'the legs gave out' },
  SUBMISSION: { look: 'sub', icon: 'sub_tap', title: 'SUBMISSION', sub: 'he tapped' },
  DECISION: { look: 'dec', icon: 'judge_card', title: 'DECISION', sub: 'the judges' },
  DRAW: { look: 'dec', icon: 'judge_card', title: 'DRAW', sub: 'the judges' },
};
// the stamp words on a resolved card (ink stamps): the outcome, from the log
export const STAMP_WORDS = ['LANDED', 'CRIT', 'BLOCKED', 'SLIPPED', 'MISSED'];
