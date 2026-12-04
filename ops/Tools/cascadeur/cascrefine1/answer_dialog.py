"""CASCREFINE1: answer Cascadeur's 'Apply AutoPhysics' dialog FROM OUTSIDE the app (the 2026.3 script server runs nothing
while a modal is open, so casctest1/dialog.py can no longer reach it). Enumerates the hidden desktop's windows and posts
Enter (the default button, [All Frames]) to the dialog.   python answer_dialog.py [title] [desktop]"""
import ctypes, sys
from ctypes import wintypes
title = sys.argv[1] if len(sys.argv) > 1 else "Apply AutoPhysics"
desk = sys.argv[2] if len(sys.argv) > 2 else "FightCampCascadeur"
u = ctypes.WinDLL("user32", use_last_error=True)
u.OpenDesktopW.restype = ctypes.c_void_p
u.OpenDesktopW.argtypes = [wintypes.LPCWSTR, wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
u.PostMessageW.argtypes = [ctypes.c_void_p, ctypes.c_uint, ctypes.c_size_t, ctypes.c_ssize_t]
h = u.OpenDesktopW(desk, 0, False, 0x10000000)   # GENERIC_ALL
u.SetThreadDesktop.argtypes = [ctypes.c_void_p]
print("joined", bool(u.SetThreadDesktop(ctypes.c_void_p(h))))   # posted keys/clicks reach a window only from a thread on its desktop
if not h:
    print("ANSWER no desktop", desk, ctypes.get_last_error()); sys.exit(2)
found = []
PROC = ctypes.WINFUNCTYPE(ctypes.c_bool, ctypes.c_void_p, ctypes.c_void_p)
def cb(w, l):
    t = ctypes.create_unicode_buffer(200); u.GetWindowTextW(ctypes.c_void_p(w), t, 200)
    if t.value: found.append((w, t.value))
    return True
u.EnumDesktopWindows(ctypes.c_void_p(h), PROC(cb), 0)
hit = [w for w, t in found if t == title and u.IsWindowVisible(ctypes.c_void_p(w))]
mode = sys.argv[3] if len(sys.argv) > 3 else "enter"
for w in hit:
    if mode == "close":
        u.PostMessageW(w, 0x0010, 0, 0)
    elif mode.startswith("click:"):   # click:<x fraction>,<y fraction> of the client area
        fx, fy = (float(v) for v in mode[6:].split(","))
        r = wintypes.RECT(); u.GetClientRect(ctypes.c_void_p(w), ctypes.byref(r))
        lp = (int(r.bottom * fy) << 16) | int(r.right * fx)
        u.PostMessageW(w, 0x0200, 0, lp); u.PostMessageW(w, 0x0201, 1, lp); u.PostMessageW(w, 0x0202, 0, lp)
        print("click", r.right, r.bottom)
    else:
        u.PostMessageW(w, 0x0100, 0x0D, 0); u.PostMessageW(w, 0x0101, 0x0D, 0)
print("ANSWER", title, "windows", len(found), "answered", len(hit), [t for _, t in found][:12])
