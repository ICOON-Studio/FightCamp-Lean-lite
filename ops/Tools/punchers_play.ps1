# S628 (owner: "When I click play, why the game is not focused?"): Windows refuses focus to a window started by a scheduled task
# (foreground lock), so the game opened behind his other windows. The "PunchersChance Play" task runs this instead of the .exe:
# it starts the game (or, if it is already open, takes that one), waits for its window and brings it to the front: ALT-key
# unlock + AttachThreadInput to the current foreground thread + SetForegroundWindow, retried until it holds ~3 s.
# It exits once the game is in front: the task (MultipleInstances IgnoreNew) must not stay "running" while he plays, or a
# second click on Play would be ignored instead of bringing the open game back to the front.
$builds = "E:\PunchersChance\Builds"
$exe = Join-Path $builds "PunchersChance.exe"
Add-Type -Namespace PC -Name Win -MemberDefinition @'
[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
[DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
[DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
[DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr h);
[DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
[DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, IntPtr pid);
[DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a, uint b, bool attach);
[DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();
[DllImport("kernel32.dll")] public static extern bool FreeConsole();
[DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
'@
$p = Get-Process -Name PunchersChance -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero } | Select-Object -First 1
# A Godot .exe attaches to its parent's console, which kept the task's headless conhost (and so the task) alive for as long
# as he played: drop our console first so the game has none to attach to. (explorer.exe <exe> from the task started nothing.)
if (-not $p) { [PC.Win]::FreeConsole() | Out-Null; Start-Process -FilePath $exe -WorkingDirectory $builds }
$deadline = (Get-Date).AddSeconds(40)
$held = 0
while ((Get-Date) -lt $deadline) {
    if (-not $p -or $p.HasExited) {
        $p = Get-Process -Name PunchersChance -ErrorAction SilentlyContinue | Select-Object -First 1
        if (-not $p) { Start-Sleep -Milliseconds 500; continue }
    }
    $p.Refresh()
    $h = $p.MainWindowHandle
    if ($h -ne [IntPtr]::Zero) {
        $fg = [PC.Win]::GetForegroundWindow()
        if ($fg -eq $h) { $held++; if ($held -ge 6) { break } }  # in front for ~3 s: done
        else {
            $held = 0
            $me = [PC.Win]::GetCurrentThreadId()
            $other = [PC.Win]::GetWindowThreadProcessId($fg, [IntPtr]::Zero)
            $attached = $other -ne 0 -and $other -ne $me -and [PC.Win]::AttachThreadInput($me, $other, $true)
            [PC.Win]::keybd_event(0x12, 0, 0, [UIntPtr]::Zero)   # ALT down: lifts the foreground lock for this call
            if ([PC.Win]::IsIconic($h)) { [PC.Win]::ShowWindow($h, 9) | Out-Null }  # SW_RESTORE only when minimised
            [PC.Win]::BringWindowToTop($h) | Out-Null
            [PC.Win]::SetForegroundWindow($h) | Out-Null
            [PC.Win]::keybd_event(0x12, 0, 2, [UIntPtr]::Zero)   # ALT up
            if ($attached) { [PC.Win]::AttachThreadInput($me, $other, $false) | Out-Null }
        }
    }
    Start-Sleep -Milliseconds 500
}
