#!/bin/sh
# S589 fight4: rounds one after another through round2.sh (LEVELS passes through), the PC watchdog read before each.
#   [LEVELS="2"] sh ops/research/s589_fight4/queue2.sh <jobs> <name=tune> ...   last line QUEUE_DONE
cd "$(dirname "$0")/../../.." || exit 1
J=$1; shift
for a in "$@"; do n=${a%%=*}; t=${a#*=}
  while ! powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; do echo "QUEUE $n waits: the PC reads RED"; node -e "setTimeout(()=>{},60000)"; done
  echo "QUEUE $n start $(date +%H:%M)"; sh ops/research/s589_fight4/round2.sh "$n" "$t" "$J" > ops/research/s589_fight4/round_$n.log 2>&1; echo "QUEUE $n done $(date +%H:%M)"
done
echo QUEUE_DONE
