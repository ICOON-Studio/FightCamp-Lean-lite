# HUDFX1 critics: run from the main session (a worker's headless launch was refused by the permission classifier).
# Each critic reads BRIEF.md in its own folder (outside the repo), writes review.md + tenten.html there.
# Then: python tools/render_mockup.py E:/FightCamp/tmp/hudfx1_critic1/tenten.html E:/FightCamp/tmp/hudfx1_critic2/tenten.html
$claude = "$env:USERPROFILE\.local\bin\claude.exe"
foreach ($n in 1,2) {
  $d = "E:\FightCamp\tmp\hudfx1_critic$n"
  Start-Process -WindowStyle Hidden -WorkingDirectory $d -FilePath $claude -ArgumentList @('-p', "Read BRIEF.md in this folder and do exactly what it says. Work only in this folder. Open every image with the Read tool. Write review.md and tenten.html here. Do not ask questions.", '--model', 'claude-opus-5-5', '--allowedTools', 'Read', 'Write', 'Edit', 'Glob', '--add-dir', $d, '--output-format', 'text') -RedirectStandardOutput "$d\run.log"
}
