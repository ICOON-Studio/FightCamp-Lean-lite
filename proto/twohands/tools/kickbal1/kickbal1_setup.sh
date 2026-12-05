#!/usr/bin/env bash
# KICKBAL1: make the scratch core the probe runs on - main's proto/twohands/core + docs/kickbal1/scratch.patch (every new switch 0 = main).
#   sh proto/twohands/tools/kickbal1/kickbal1_setup.sh [dest, default E:/FightCamp/wt_tmp/kickbal1/core]   then KICKBAL1_CORE=<dest>
cd "$(dirname "$0")/../../../.." || exit 1
R=$(pwd); D=$1; [ -z "$D" ] && D=E:/FightCamp/wt_tmp/kickbal1/core
T=$D.tmp; rm -rf "$T" && mkdir -p "$T/proto/twohands/core" && for f in fight4_rules.mjs fight4_bots.mjs; do tr -d '\r' < proto/twohands/core/$f > "$T/proto/twohands/core/$f"; done   # the patch is made on LF copies
(cd "$T" && patch -s -p1 < "$R/docs/kickbal1/scratch.patch") || exit 1
mkdir -p "$D" && cp "$T/proto/twohands/core/"*.mjs "$D/" && rm -rf "$T"
node --check "$D/fight4_rules.mjs" && node --check "$D/fight4_bots.mjs" && echo "KICKBAL1_CORE=$D"
