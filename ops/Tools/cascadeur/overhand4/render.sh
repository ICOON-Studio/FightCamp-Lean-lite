#!/bin/bash
# OVERHAND4 (S602): render ONE landed red overhand (range 2, the ring camera) from a baked take, dense frames, on the hidden
# desktop through godot_slot - one windowed Godot at a time, never on RED. Same tool and settings as round 3's sheet run.
#   bash ops/Tools/cascadeur/overhand4/render.sh <baked_dir> <out_dir>
cd /e/FightCamp/wt/overhand4
OH=$1; OUT=$2
GD=C:/Users/user/AppData/Local/Programs/Godot/Godot_v4.7.2-stable_win64.exe
OFFS=$(python -c "print(','.join('%.3f' % (-0.433 + i / 30) for i in range(20)))")
while true; do
  n=$(powershell -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \"Name like 'Godot%'\" | Where-Object { \$_.CommandLine -match '--windowed' }).Count")
  if [ "${n:-0}" -gt 0 ] 2>/dev/null; then sleep 5; continue; fi
  powershell -NoProfile -ExecutionPolicy Bypass -File /e/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once > /dev/null 2>&1; rc=$?
  [ $rc -ne 1 ] && break
  echo "watchdog RED, waiting"; sleep 60
done
mkdir -p "$OUT"
python ops/Tools/godot_slot.py run --who overhand4 -- python tools/hidden_desktop.py run --timeout=900 --log=$OUT.log $GD --path . --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/pics2d_anim_overhand.gd -- $OUT art=toon set=m south=blue layers=0 speed=2.0 px=1024 range=2 oh=$OH oh_up=0.05 only=red_overhand_landed_r2 offs=$OFFS > $OUT.run.txt 2>&1
echo "rc=$? $(grep -h -E 'PICS2D_ANIM runs=' $OUT.log | tail -1)"
