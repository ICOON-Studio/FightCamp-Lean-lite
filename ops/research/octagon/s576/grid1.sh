# S576 grid 1 (kicks on v6.9; cup r25K, Claude): kickLong (kicks +1 speed at Long), pawNoCut (the Range Jab opens no cut). n=200, seeds 7/11/13.
cd /e/FightCamp/Lean
for v in "kick=1" "kick=1 kickLong=1" "kick=1 pawNoCut=1" "kick=1 kickLong=1 pawNoCut=1" "pawNoCut=1"; do
 for sd in 7 11 13; do out=$(node proto/octagon/pool_sim.mjs v6=1 n=200 seed=$sd $v); echo "[$v s$sd] $(echo "$out" | head -1 | grep -o 'cuts [0-9.]*\|finishes [0-9]*%' | tr '\n' ' ') $(echo "$out" | awk 'NR>1 && !/^KICKS/{printf "%s %s ",$1,$2}') $(echo "$out" | grep '^KICKS' | cut -c15-200)"; done
done
echo GRID_DONE
