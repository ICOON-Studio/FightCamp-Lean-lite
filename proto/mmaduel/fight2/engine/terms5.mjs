// THE WORDS OF THE FIGHT (S627, owner: "i keep reading the same weird wording like underneath instead of from bottom position"). Standard MMA and card game terms only.
// One glossary: stamina, top / bottom position, full guard / side control / mount / back control, submission, cage, unblockable, power strike, block, discard, draw, cost, bleed.
// A card: what it does, numbers first, no "you" where it can be left out. Numbers must match cards.mjs (check_terms.mjs holds them to what the card really does).
import { TEXT } from './cards_text.mjs';
const SHORT = '1 head damage. Stand Up: -1 cost this turn.', FULL = 'top position, full guard';
export const CARD = {
  'low-kick': { feet: '1 leg damage. Dead Leg +1.', ground: '1 leg damage. Dead Leg +1.', top: 'Heel Kick', un: 'Heel Kick' },
  'calf-kick': { feet: '1 leg damage. Dead Leg +2.' },
  'teep': { name: 'Push Kick', top: 'Push Kick', un: 'Technical Stand-Up', feet: '1 body damage. Pushes him back 1 range. His next attack: +1 cost. His next draw: -1.', ground: 'Back to standing. Your turn goes on.' },
  'jab': { top: 'Short Punch', un: 'Short Punch', feet: '1 head damage. On hit: draw 1.', ground: '1 head damage. On hit: draw 1.' },
  'cross': { top: 'Ground Punch', un: 'Short Elbow', feet: '3 head damage. -1 cost after a Jab.', ground: '3 head damage.', under: SHORT },
  'chop-the-tree': { name: 'Set Up Leg Kick', feet: 'Your next leg kick this turn is unblockable. Dead Leg +1.' },
  'head-kick': { feet: '6 head damage. -1 cost for each Dead Leg on him.' },
  'upkick': { under: '2 head damage. Stand Up: -1 cost this turn.' },
  'elbow': { un: 'Short Elbow', feet: '3 head damage. Bleed +1. Pushes him to mid range.', ground: '3 head damage. Bleed +1.', under: SHORT },
  'shoulder-feint': { name: 'Feint', top: 'Feint', un: 'Bridge', feet: 'He pays 1 stamina, or your next punch is unblockable.', ground: 'He pays 1 stamina, or your next strike is unblockable.', under: 'He pays 1 stamina, or your next Stand Up is unblockable.' },
  'grind': { ft: 'Clinch Pressure', top: 'Top Pressure', un: 'Posture Control', feet: '+1 stamina.', ground: '+2 stamina. Draw 1. He loses 1 stamina and discards 1 attack.', under: '+1 stamina. He loses 1 stamina.' },
  'deep-breath': { name: 'Recover', feet: '+3 stamina. Your next card cannot be an attack.', ground: '+3 stamina. Your next card cannot be an attack.' },
  'sprawl': { top: 'Heavy Hips', un: 'Sprawl', feet: `Stops a takedown. Puts you in ${FULL}.`, ground: 'Stops a stand-up.' },
  'lean-back': { un: 'Head Movement', feet: 'Stops a head punch or head kick. Moves you to long range.', ground: 'Bottom position: stops a head strike.' },
  'slip': { feet: 'Stops a head punch. Your next punch is free.', ground: 'Stops a punch or elbow. Your next punch is free.' },
  'hip-escape': { ft: 'Catch the Kick', feet: `Stops a leg or body kick. Takes him down: ${FULL}.`, ground: 'Stops a guard pass or ground strike. Back to full guard.' },
  'knee-shield': { under: 'Stops a guard pass or body strike. 1 damage, Submission +2.' },
  'level-jab': { name: 'Takedown Jab', feet: '1 head damage. Next takedown this turn: -1 cost.' },
  'overhand': { top: 'Hammer Fist', un: 'Short Elbow', feet: '4 head damage. Critical after a Feint or a Slip.', ground: '4 head damage.', under: SHORT },
  'double-leg': { top: 'Guard Pass', un: 'Double Leg Sweep', feet: `Takedown: ${FULL}. 3 body damage.`, ground: 'Advance position. From mount: 2 head damage.', under: `Sweep: ${FULL}.` },
  'single-leg': { top: 'Knee Cut Pass', un: 'Single Leg Sweep', feet: `Takedown: ${FULL}. 1 body damage. Returns to your hand if stopped.`, ground: 'Advance position. From mount: 1 head damage.', under: `Sweep: ${FULL}.` },
  'level-change': { feet: 'Next takedown: -1 cost, or next punch: +2 damage. Draw 1.' },
  'cage-pressure': { feet: 'Push him to the cage. Draw 1. His next draw: -1. His Step Out: +1 cost. Your takedowns: -1 cost.', ground: 'Draw 1. His next draw: -1. His Stand Up: +1 cost.' },
  'ground-and-pound': { ft: 'Body Punches', un: 'Short Elbow', feet: '2 body damage.', ground: 'Head strikes. +1 damage in side control, +2 in mount or back control.', under: SHORT },
  'pass': { ft: 'Snap Down', top: 'Guard Pass', un: 'Shrimp Escape', feet: 'He discards 1 defence card.', ground: 'Advance position. Draw 1. From mount: 1 head damage.', under: 'Improve position. From full guard: Stand Up -2 cost this turn.' },
  'short-elbows': { name: 'Elbows', ground: '2 head damage. Bleed +1.' },
  'posture-up': { ground: 'Next ground strike this turn: +2 damage.' },
  'ride': { name: 'Leg Ride', ground: 'He cannot stand up next turn. Draw 1.' },
  'back-take': { top: 'Take the Back', un: 'Back Sweep', feet: '1 body damage. Back clinch: your next takedown is unblockable.', ground: 'Take back control. Submission +2. Submissions cost 1 less there.', under: 'Sweep to back control. Submission +2.' },
  'choke': { ft: 'Standing Guillotine', feet: 'Submission +2, or +3 once it is 3 or more.', ground: 'Back control: Submission +4. Elsewhere: +2, or +3 once it is 3 or more.' },
  'cover-and-drive': { name: 'Cover and Close', feet: 'Blocks 2 damage. Moves you to close range.' },
  'high-guard': { top: 'Cover Up', un: 'Cover Up', feet: 'Blocks 3 head damage.', ground: 'Blocks 3 head damage.' },
  'underhook': { feet: 'Stops a clinch or a knee. Puts you in clinch control.', ground: 'Stops a sweep.' },
  'crossface': { ground: 'Stops a sweep or a stand-up. 2 head damage.' },
  'heavy-base': { ground: 'Blocks 2 Submission.' },
  'dead-leg': { feet: 'In hand: takedowns and Stand Up cost +1. His Head Kick costs -1. Play it to remove it.', ground: 'In hand: Stand Up and takedowns cost +1. Play it to remove it.' },
  'winded': { feet: 'In hand: -1 stamina recovery. Play it to remove it.', ground: 'In hand: -1 stamina recovery. Play it to remove it.' },
  'rocked': { feet: 'In hand: a knockdown takes 2 less head damage. Play it to remove it.', ground: 'In hand: a knockdown takes 2 less head damage. Play it to remove it.' } };
// what a defence card is for, in the place he is in (the list "Your defence")
export const STOP = { sprawl: ['takedown', 'stand-up'], 'lean-back': ['head strike', 'head strike'], slip: ['head punch', 'punch, elbow'], 'hip-escape': ['leg, body kick', 'guard pass, strike'], 'knee-shield': ['', 'guard pass, body'], 'cover-and-drive': ['blocks 2', ''], 'high-guard': ['blocks 3, head', 'blocks 3, head'], underhook: ['clinch, knee', 'sweep'], crossface: ['', 'sweep, stand-up'], 'heavy-base': ['', 'submission'] };
export function useTerms() { for (const [id, t] of Object.entries(CARD)) for (const [k, x] of Object.entries(t)) { const was = TEXT[id][k]; if (was === '-') continue; TEXT[id][k] = x; } }   // '-' is a rule (nothing here), never a word
