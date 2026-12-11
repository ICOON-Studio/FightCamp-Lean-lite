# WRESTLE0B - the guard pull on the full instrument (S616, 11 Dec)

**For the owner: your grip rule works. With the grip, a Sprawl that answers a pull, and an off-balance price on a failed pull
(arm ABC2), the game passes 9 of 10 checks, BJJ no longer beats everyone, and strikers v grapplers is even (50.8). The one miss:
the Kickboxer beats BJJ 60.8% (limit 60).**

KD20's instrument (kd20/run_k20 via wrestle0b/run_w0b.mjs) on TEST 2.1: 4,800 bouts a pairing set, premiums 2,400, policies,
the fixed-plan grid and the picked plans re-run (docs/wrestle0b/tables.md).
| arm | gates | READCARD1 bar | BJJ | nobody beats all three | strikers v grapplers | worst pairing | Read premium |
|---|---|---|---|---|---|---|---|
| CTL (today) | 10/10 | 7/7 | 52.5 | FAIL (BJJ) | 47.5 | Wrestler v Kickboxer 58.3 | 11.4 |
| A grip only | 6/9 (no premium run) | 4/7 | 48.7 | PASS | 50.8 | Kickboxer v BJJ 61.3 | - |
| ABC2 grip + sprawl + off-balance | 9/10 | 7/7 | 48.1 | PASS | 50.8 | Kickboxer v BJJ 60.8 | 8.1 |
| ABC grip + sprawl + sitting | 5/9 (no premium run) | 2/7 | - | FAIL (Boxer) | 53.9 | Kickboxer v BJJ 69.5 | - |
Arena's small sample (N=400) said the grip alone drops BJJ to 45.0; the full sample says 48.7. The sitting price is too harsh.
Verdict: ABC2 is the candidate for the TEST row (his board, Q-S294-469).
