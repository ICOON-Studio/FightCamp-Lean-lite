#!/bin/sh
# S585 - how much is thinking worth, how much is information worth.  sh ops/research/s585_core3/skill_round.sh [jobs=5] [n=6] [seeds="31 32 33"] [tune=...]
# One file an arm and seed in ops/research/s585_core3/skill/<tag>_<arm>_s<seed>.txt ; read with skill_table.py. Never edit rules or bots while it runs.
cd "$(dirname "$0")/../../.." || exit 1
J=${1:-5}; N=${2:-6}; SEEDS=${3:-"31 32 33"}; TUNE=${4:-}; TAG=${TAG:-base}
ARMS="noise|| think|N:200,level:2|N:30,level:1 think_all|N:200,level:2,show:all|N:30,level:1,show:all think_none|N:200,level:2,show:none|N:30,level:1,show:none think_first|N:200,level:2,show:first|N:30,level:1,show:first seeAll|show:all|show:one seeNone|show:one|show:none seeFirst|show:first|show:one memory|memory:1|memory:0 depth|level:2|level:1 wide|N:200|N:30"
for arm in $ARMS; do for s in $SEEDS; do echo "$arm|$s"; done; done | xargs -P "$J" -I{} sh -c 'x="{}"; IFS="|"; set -- $x; node proto/twohands/core/core3_skill.mjs n='"$N"' seed=$4 a=$2 b=$3 tune='"$TUNE"' > ops/research/s585_core3/skill/'"$TAG"'_$1_s$4.txt 2>&1'
echo SKILL_ROUND_DONE $TAG
