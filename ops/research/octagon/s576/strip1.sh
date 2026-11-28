# S576 strip test 1 (owner: "Yes, test mode"): strip mode (6 slots a round, one change after each reveal) v no change v the one-card fight. n=60, seeds 7/11/13.
cd /e/FightCamp/Lean
for sd in 7 11 13; do echo "[one card s$sd] $(node proto/octagon/pool_sim.mjs v6=1 n=60 seed=$sd | awk 'NR>1 && !/^KICKS|^ONE/{printf "%s %s ",$1,$2}') $(node proto/octagon/pool_sim.mjs v6=1 n=60 seed=$sd | grep '^ONE')"; done
for v in "" "change=0"; do for sd in 7 11 13; do out=$(node proto/octagon/strip_sim.mjs n=60 seed=$sd $v); echo "[strip ${v:-change=1} s$sd] $(echo "$out" | awk 'NR>1{printf "%s %s ",$1,$2}') | $(echo "$out" | head -1 | cut -c1-400)"; done; done
echo STRIP_DONE
