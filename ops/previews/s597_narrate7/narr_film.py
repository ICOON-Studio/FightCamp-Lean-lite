# NARRATE7: any port (PORT env); voices read from the main checkout (the worktree has LFS pointers). NARRATE6: port 8799 (the NARRATE6 worktree). NARRATE3 (copy of NARRATE2's, uses this folder's narr_play.py): film the fight page as a player plays it (narr_play.py real video=1), then lay the narrator's voice on at the times
# the page played each line.  python ops/previews/s597_narrate2/narr_film.py <work_dir> <look> <seconds> <seed> <out.mp4>
import sys, os, json, subprocess
sys.stdout.reconfigure(encoding='utf-8')
WORK, LOOK, SECS, SEED, OUT = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5]
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
if len(sys.argv) < 7 or sys.argv[6] != 'noplay':   # NARRATE4: 'noplay' re-cuts the film from the last recording
    r = subprocess.run([sys.executable, os.path.join(HERE, 'narr_play.py'), WORK, LOOK, 'real', SECS, SEED, '1'], capture_output=True, text=True, encoding='utf-8')
    print(r.stdout); print(r.stderr[-800:])
J = json.load(open(os.path.join(WORK, 'voice_log.json'))); fr = J['frames']; VIDEO = J.get('video'); t0 = J['vt0'] if VIDEO else fr[0][1]   # NARRATE4: a real video when narr_play recorded one
if not VIDEO:
  with open(os.path.join(WORK, 'frames.txt'), 'w') as f:
    for i, (p, t) in enumerate(fr):
        d = (fr[i + 1][1] - t) / 1000 if i + 1 < len(fr) else 0.5
        f.write(f"file '{p.replace(chr(92), '/')}'\nduration {d:.3f}\n")
    f.write(f"file '{fr[-1][0].replace(chr(92), '/')}'\n")
ins, flt = [], []
for i, v in enumerate(J['vlog']):
    src = v['src'].split('/fight4.html')[0] if False else v['src']
    import re; rel = re.split(r'127\.0\.0\.1:\d+/', src)[-1]; path = os.path.join('E:/FightCamp/Lean', 'proto', 'twohands', rel.replace('/', os.sep))
    if not os.path.exists(path): continue
    ms = max(0, int(v['t'] - t0)); ins += ['-i', path]; flt.append(f'[{len(ins) // 2}:a]adelay={ms}|{ms},volume=1.0[a{i}]')
cmd = ['ffmpeg', '-y', '-loglevel', 'error'] + (['-i', VIDEO] if VIDEO else ['-f', 'concat', '-safe', '0', '-i', os.path.join(WORK, 'frames.txt')]) + ins
if flt:
    labels = ''.join(f'[a{i}]' for i in range(len(J['vlog'])) if f'[a{i}]' in ';'.join(flt))
    cmd += ['-filter_complex', ';'.join(flt) + f';{labels}amix=inputs={labels.count("[")}:normalize=0[aout]', '-map', '0:v', '-map', '[aout]', '-c:a', 'aac']
cmd += ['-vf', 'scale=1920:1080,format=yuv420p', '-r', '10', '-c:v', 'libx264', '-crf', '24', '-shortest', OUT] if not flt else ['-r', '25' if VIDEO else '10', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', OUT]
e = subprocess.run(cmd, capture_output=True, text=True); print('ffmpeg', e.returncode, e.stderr[-600:])
print('FILM', OUT, 'video' if VIDEO else 'frames', VIDEO or len(fr), 'voice lines', len(flt))
