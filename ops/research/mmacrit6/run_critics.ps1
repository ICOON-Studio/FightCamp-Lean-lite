# MMACRIT6 critics (S596, GRAPPLEMAP5): two fresh claude -p critics in parallel in the repo, each writes its own files, then wait.
$claude = "$env:USERPROFILE\.local\bin\claude.exe"
$jobs = foreach ($w in 'A', 'B') {
  Start-Job -ArgumentList $claude, $w -ScriptBlock {
    param($c, $w)
    Set-Location 'E:\FightCamp\Lean'
    & $c -p "You are MMACRIT6 critic $w, a FRESH critic. Read ops/research/MMACRIT6_BRIEF.md and do exactly what it says for Critic $w only (respect its do-not-open list). Work in E:\FightCamp\Lean; scratch files only in E:\FightCamp\wt_tmp\MMACRIT6. Long runs write to files. Nothing opens on the monitors. No questions. Write ops/research/MMACRIT6_$w.md and ops/research/mmacrit6/${w}_10.html (+ its PNG via tools/render_mockup.py, opened with the Read tool). Last line of your page: MMACRIT6-$w DONE. Commit only your own files by pathspec and push." --model claude-opus-5-5 --permission-mode auto --output-format text *> "E:\FightCamp\wt_tmp\MMACRIT6\critic_$w.log"
    "critic $w exit $LASTEXITCODE"
  }
}
$jobs | Wait-Job | Receive-Job
"MMACRIT6 CRITICS DONE"
