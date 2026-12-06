# rename_project.ps1 - rename E:\FightCamp to E:\PunchersChance (owner S605: "what if you rename fightcamp to PunchersChance",
# then "Yes, at session end"). Run it from a plain PowerShell window with EVERY Claude session and terminal tab closed:
#   powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\rename_project.ps1
# -DryRun prints what it would do and who holds the folder, and changes nothing.
# What it does: stops our scheduled tasks and their processes, renames the folder, leaves a LINK at the old name (a junction:
# every old path keeps working until the tool files are cleaned in the next session), links Claude's memory folder to the new
# name, points the scheduled tasks at the new path, repairs the git worktrees, starts the tasks again and checks the board.
# If the rename is refused (something still holds the folder) it changes nothing and starts the tasks again.
param([switch]$DryRun)
$ErrorActionPreference = 'Stop'
$old = 'E:\FightCamp'; $new = 'E:\PunchersChance'; $log = Join-Path $env:TEMP 'rename_project.log'
function Say($t) { $line = (Get-Date -Format 'HH:mm:ss') + ' ' + $t; Write-Host $line; Add-Content -Path $log -Value $line -Encoding utf8 }
Set-Location C:\
if (-not (Test-Path $old)) { Say "NOTHING TO DO: $old does not exist"; exit 0 }
if ((Get-Item $old).Attributes -band [IO.FileAttributes]::ReparsePoint) { Say "ALREADY DONE: $old is a link"; exit 0 }
if (Test-Path $new) { Say "STOP: $new already exists"; exit 2 }

$tasks = @(Get-ScheduledTask | Where-Object { ($_.Actions | Out-String) -match 'FightCamp' })
$wasRunning = @($tasks | Where-Object { $_.State -eq 'Running' } | ForEach-Object { $_.TaskName })
Say ("tasks pointing at the folder: " + $tasks.Count + "; running: " + ($wasRunning -join ', '))

$me = $PID
$procs = @(Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $me -and (($_.CommandLine -match 'FightCamp') -or ($_.ExecutablePath -match 'FightCamp')) })
$ours = @($procs | Where-Object { $_.Name -match '^(python|pythonw|node|powershell|pwsh|conhost|Godot.*|FightCamp|sh|bash|git|cmd)(\.exe)?$' })
$theirs = @($procs | Where-Object { $ours.ProcessId -notcontains $_.ProcessId })
foreach ($p in $procs) { Say ("  holds it: " + $p.Name + " pid " + $p.ProcessId) }
if ($theirs.Count -gt 0) {
    Say "CLOSE THESE FIRST (Claude sessions, browsers on a project profile, the Godot editor), then run again:"
    foreach ($p in $theirs) { Say ("  " + $p.Name + " pid " + $p.ProcessId) }
    if (-not $DryRun) { exit 3 }
}
if ($DryRun) { Say "DRY RUN: nothing changed"; exit 0 }

foreach ($t in $tasks) { try { Stop-ScheduledTask -TaskName $t.TaskName -TaskPath $t.TaskPath } catch {} }
Start-Sleep -Seconds 3
foreach ($p in $ours) { try { Stop-Process -Id $p.ProcessId -Force -ErrorAction Stop } catch {} }
Start-Sleep -Seconds 3

$renamed = $false
try { Rename-Item -LiteralPath $old -NewName 'PunchersChance'; $renamed = $true; Say "renamed $old -> $new" }
catch { Say ("RENAME REFUSED, nothing changed: " + $_.Exception.Message) }

if ($renamed) {
    cmd /c mklink /J "$old" "$new" | Out-Null
    Say "link left at $old (old paths keep working)"
    $projects = Join-Path $env:USERPROFILE '.claude\projects'
    $memOld = Join-Path $projects 'E--FightCamp-Lean'; $memNew = Join-Path $projects 'E--PunchersChance-Lean'
    if ((Test-Path $memOld) -and -not (Test-Path $memNew)) { cmd /c mklink /J "$memNew" "$memOld" | Out-Null; Say "Claude memory linked for the new folder name" }
    foreach ($t in $tasks) {
        try {
            $acts = @($t.Actions | ForEach-Object {
                $a = $_
                $exe = $a.Execute -replace 'E:\\FightCamp', $new
                $arg = if ($a.Arguments) { $a.Arguments -replace 'E:\\FightCamp', $new } else { $null }
                $wd = if ($a.WorkingDirectory) { $a.WorkingDirectory -replace 'E:\\FightCamp', $new } else { $null }
                $p = @{ Execute = $exe }
                if ($arg) { $p.Argument = $arg }
                if ($wd) { $p.WorkingDirectory = $wd }
                New-ScheduledTaskAction @p
            })
            Set-ScheduledTask -TaskName $t.TaskName -TaskPath $t.TaskPath -Action $acts | Out-Null
        } catch { Say ("  task NOT repointed (still works through the link): " + $t.TaskName + " - " + $_.Exception.Message) }
    }
    Say "scheduled tasks pointed at $new"
    try { & git -C "$new\Lean" worktree repair 2>&1 | ForEach-Object { Say ("  git: " + $_) } } catch { Say "  git worktree repair failed - run it by hand" }
}

foreach ($n in $wasRunning) { try { Start-ScheduledTask -TaskName $n } catch { Say ("  could not start " + $n) } }
Start-Sleep -Seconds 8
try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 10 'http://127.0.0.1:8787/api/roadmap'; Say ("ops board answers: " + $r.StatusCode) } catch { Say "OPS BOARD DOES NOT ANSWER - tell Claude" }
if ($renamed) { Say "DONE. Open the next Claude session in $new\Lean" } else { exit 4 }
