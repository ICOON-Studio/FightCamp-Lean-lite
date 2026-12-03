# HUDFX1 critics in one terminal tab (S596): two fresh claude -p critics in parallel, each in its own folder, then wait.
$claude = "$env:USERPROFILE\.local\bin\claude.exe"
$jobs = foreach ($n in 1, 2) {
  Start-Job -ArgumentList $claude, $n -ScriptBlock {
    param($c, $n)
    $d = "E:\FightCamp\tmp\hudfx1_critic$n"
    Set-Location $d
    & $c -p "Read BRIEF.md in this folder and do exactly what it says. Work only in this folder. Open every image with the Read tool. Write review.md and tenten.html here. Do not ask questions." --model claude-opus-5-5 --allowedTools Read Write Edit Glob --add-dir $d --output-format text *> "$d\run.log"
    "critic $n exit $LASTEXITCODE"
  }
}
$jobs | Wait-Job | Receive-Job
"HUDFX1 CRITICS DONE"
