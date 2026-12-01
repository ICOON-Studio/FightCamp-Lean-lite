#!/bin/sh
# S588 fight4: ONE-REP TRIALS - each switch alone on one seed (180 bouts, the level-1 bot, no lines), 3 at a time.
#   sh ops/research/s588_fight4/trial.sh [seed=30] <name=tune> ...      files: t_<name>_s<seed>.txt ; a trial reads +-9: it shows a switch acts, it decides nothing.
# NEVER edit fight4_rules.mjs / fight4_bots.mjs / fight4_sim.mjs while it runs.
cd "$(dirname "$0")/../../.." || exit 1
O=ops/research/s588_fight4; S=30
case "$1" in seed=*) S=${1#seed=}; shift;; esac
for a in "$@"; do echo "${a%%=*} ${a#*=}"; done | xargs -P 3 -L 1 sh -c 'node proto/twohands/core/fight4_sim.mjs n=30 seed='"$S"' level=1 lines=0 tune=$1 > '"$O"'/t_$0_s'"$S"'.txt 2>&1'
echo TRIALS_DONE
for a in "$@"; do n=${a%%=*}; printf '%-14s ' "$n"; sed -n 2p $O/t_${n}_s$S.txt | cut -c1-80; done
