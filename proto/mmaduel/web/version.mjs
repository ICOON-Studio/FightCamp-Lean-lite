// MMAWEB1: the running version and the changelog (newest first). Every change a player can see adds one line here.
export const CHANGES = [
  ['0.606.5', 'The game is Puncher’s Chance: the page and its title say so (it said MMA Duel, the name of the rules it was built from).'],
  ['0.606.4', 'Costs on every card (gold = turn points, green = breath, purple = momentum). Statuses always shown in each panel - RATTLED, WINDED, LIMPING, GASSED, CAGE - dim until they are on, with a red mark on the bar where each starts; short-lived ones (focus, opening, combo, off balance, chopped) appear while they last. Fighter stats (power, speed...) in the panel, and a card shows its real damage (card + power bonus). A fight log that stays (top right): every card, his answer or why he had none. HAND is now YOUR CARDS.'],
  ['0.606.3', 'A card that only works if an earlier card on your strip works says so: ONLY IF TECHNICAL STAND-UP WORKS (50%) - ELSE IT FIZZLES (a low kick from the ground after a stand-up). Long card names are no longer cut off.'],
  ['0.606.2', 'Breath: a green BREATH bar in each fighter panel (it was a small STAMINA number) - every card costs breath, hover it for how it comes back; Recover Breath shows what it gives (+3 breath, 1 fatigue off). The cut-off painting in the fighter panels is gone.'],
  ['0.606.1', 'First playable fight page: pick your fighter and his, play the tuned v13 rules against the computer (the LOOKAHEAD bot). Classic board - his 4 slots on top, yours below; his turn shows only ? (attack or not) until you Read it. Click his head, body or legs to build your turn; hit %, crit %, damage and stamina on every option; every blocked, missed or fizzled card says why.'],
];
export const VERSION = CHANGES[0][0];
