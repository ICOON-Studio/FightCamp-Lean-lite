# S628 (owner: "add a switch for the exe on board"): the board runs in session 0, so it starts the game through this Interactive
# task, which opens it on his own desktop (same pattern as register_play_tasks.ps1). Board targets punchers_play / punchers_close
# in AgentComms/launch_targets.json run "schtasks /run" and "/end" on it. Safe to re-run.
$builds = "E:\PunchersChance\Builds"
$exe = Join-Path $builds "PunchersChance.exe"
$user = "$env:USERDOMAIN\$env:USERNAME"
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive -RunLevel Limited
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 0) -MultipleInstances IgnoreNew
# S628 focus fix: the task runs Tools/punchers_play.ps1 (starts the game and brings it to the front), hidden like every task here.
$script = "E:\FightCamp\Lean\ops\Tools\punchers_play.ps1"
$action = New-ScheduledTaskAction -Execute "conhost.exe" -Argument "--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`"" -WorkingDirectory $builds
Register-ScheduledTask -TaskName "PunchersChance Play" -Action $action -Principal $principal -Settings $settings -Description "Ops board Play switch (S628)" -Force | Out-Null
Get-ScheduledTask -TaskName "PunchersChance Play" | ForEach-Object { "{0} | {1} | {2}" -f $_.TaskName, $_.Principal.LogonType, $_.Actions[0].Execute }
