# S576 grid 2 (cup r25K bout 2: Check the Kick too strong - Dola, Ziva x2): checkLow (the owner's words: it checks the LOW kick only), checkWhiff (a missed check costs 2). kickLong ON. n=200, seeds 7/11/13.
cd /e/FightCamp/Lean
for v in "kick=1" "kick=1 k.checkLow=1" "kick=1 k.checkWhiff=1" "kick=1 k.checkLow=1 k.checkWhiff=1"; do
 for sd in 7 11 13; do out=$(node proto/octagon/pool_sim.mjs v6=1 n=200 seed=$sd $v); echo "[$v s$sd] $(echo "$out" | awk 'NR>1 && !/^KICKS/{printf "%s %s ",$1,$2}') $(echo "$out" | grep '^KICKS' | cut -c15-200)"; done
done
echo GRID_DONE
