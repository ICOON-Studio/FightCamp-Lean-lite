// FIVEFIX1 item 4 runner: the TOURNEY1 runner (same seeds, bots, dead-turn count) with FIVEFIX1's arms added.
// node fivefix1/run_f1.mjs <mode> --base v15 --arm T16+BXL [--n N]   (run from proto/mmaduel/engine)
import './arms_f1.mjs';
await import('../tourney1/run_t1.mjs');
