#!/bin/bash
# OVERHAND2 (copy of OVERHAND1's): render batches one at a time (SHARPMEN1's runner, own copy): waits while another windowed Godot runs or the
# watchdog is RED. usage: run_batches.sh <batches.tsv> <outroot> [set=m]   (tsv: name<TAB>tool<TAB>args)
cd /e/FightCamp/wt/overhand2
B=$1; R=$2; SET=${3:-m}
GD=C:/Users/user/AppData/Local/Programs/Godot/Godot_v4.7.2-stable_win64.exe
mkdir -p "$R"
while IFS=$'\t' read -r name tool args; do
  [ -z "$name" ] && continue
  [ -f "$R/$name.done" ] && continue
  while true; do
    n=$(powershell -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \"Name like 'Godot%'\" | Where-Object { \$_.CommandLine -match '--windowed' }).Count")
    if [ "${n:-0}" -gt 0 ] 2>/dev/null; then echo "$(date +%T) $name wait: a windowed Godot runs" >> "$R/progress.txt.wait"; sleep 5; continue; fi
    powershell -NoProfile -ExecutionPolicy Bypass -File ops/Tools/pc_watchdog.ps1 -Once > "$R/wd.txt" 2>&1; rc=$?
    [ $rc -ne 1 ] && break
    echo "$(date +%T) $name wait: watchdog RED" >> "$R/progress.txt"; sleep 120
  done
  mkdir -p "$R/$name"; t0=$(date +%s)
  echo "$(date +%T) $name start" >> "$R/progress.txt"
  python ops/Tools/godot_slot.py run --who overhand2 -- python tools/hidden_desktop.py run --timeout=3000 --log=$R/$name.log $GD --path . --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/$tool.gd -- $R/$name $args > "$R/$name.run.txt" 2>&1
  rc=$?
  s=$(grep -h -E 'PICS2D_ANIM runs=|PICS2D_[A-Z]+ runs=' "$R/$name.log" 2>/dev/null | tail -1)
  echo "$(date +%T) $name rc=$rc $(( ($(date +%s)-t0)/60 )) min | $s" >> "$R/progress.txt"
  touch "$R/$name.done"
done < "$B"
echo "$(date +%T) ALL DONE" >> "$R/progress.txt"
