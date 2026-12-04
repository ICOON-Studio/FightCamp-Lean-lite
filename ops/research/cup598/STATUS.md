# CUP598 status (S598, 4 Dec, paused)

PAUSED: Claude Code stopped John's run and both balance lanes because the PC was critically low on memory (RAM 88-95%: New World, Claude, other workers' probes). They are restarted only when the owner says so.

Done:
- Runner: proto/twohands/tools/cup598/cup.mjs + hooks.mjs. Every version runs the card-fight server's own API on its rules copy, in one process. The one-rep trial (Opus, CUR, 1 bout + rating) is in trial/.
- Round 1 (r1/):
  - Opus and Fable: all 4 versions, 3 bouts each (2 v the house + 1 v each other), rated.
  - John: CUR and M31A rated; M32B2 2 of 3 bouts played; H1A not played.
  - Gemma: not played (the watchdog read RED on memory).
  - Ziva: absent (it lives in the Godot editor; this cup runs node only).
  - Table: r1/table.md.
- Fix copy C2 (proto/twohands/tools/cup598/c2/; versions.json): clinchAfter1, critMax 35, gasBreath 3, and the judges' round card shown live.
  - Zero-diff: switches off = live, every line identical (zero_c2_result.txt).
  - Balance so far (balance/agg.mjs): bouts ending early rise from 29% to 42% with all three switches on, which fails the bar. Single-switch arms were started to find the cause: clinchAfter1 alone gives 34% (1 seed).

Next on restart:
1. Resume John: mode=round r=1 seats=john (finished bouts are skipped).
2. Run Gemma once the watchdog is not RED.
3. Finish the balance lanes (balance/run_lane.sh jobs_lane1.txt / jobs_lane2.txt) and tune C2's early endings back to within 5 of today.
4. Post the round 1 table to the board, then play round 2 on C2.
