"""MOVEPUNCH1 (S600): the before / after film of the man hit - ONE tool, ONE fixed side camera (the ring camera's own
pictures, one fixed crop over every run), the same compositor for both halves. Each exchange is 1.0 s: the run's pictures
shown at their own times (-0.42 ... +0.30 s from the contact, real speed), the last picture held to the end of the second.
    python tools/movepunch_film.py <out.mp4> <label>:<dir>:<run> [...]
The first half of the arguments is TODAY, the second half NEW (or any order: each exchange is labelled).
Writes <out.mp4> (24 fps) and <out>_frames.jpg (every 3rd frame, 8 a second, for opening with the file tool)."""
import json, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw

FPS = 24
EX_S = 1.0
T0 = -0.42
BG = (95, 104, 120, 255)


def parse(spec):
    p = spec.split(':')
    return p[0], p[1] + ':' + p[2], p[3]   # label, windows dir, run


def main():
    out = Path(sys.argv[1]); ex = [parse(s) for s in sys.argv[2:]]
    runs = []
    box = None
    for lab, d, run in ex:
        row = json.loads((Path(d) / 'frames.json').read_text())['runs'][run]
        runs.append((lab, Path(d), row))
        for f in row['files']:
            for s in ('red', 'blue'):
                b = Image.open(Path(d) / f.replace('.png', '_solo_%s.png' % s)).getchannel('A').getbbox()
                if b: box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    box = (box[0] - 40, box[1] - 50, box[2] + 40, box[3] + 20)
    tmp = Path(tempfile.mkdtemp(prefix='mpfilm_')); thumbs = []; n = 0
    for lab, d, row in runs:
        offs = row['offs']
        for k in range(int(EX_S * FPS)):
            t = T0 + k / FPS
            j = max([i for i in range(len(offs)) if offs[i] <= t + 1e-6] or [0])
            canvas = Image.new('RGBA', (box[2] - box[0], box[3] - box[1]), BG)
            for s in ('blue', 'red'):
                canvas.alpha_composite(Image.open(d / row['files'][j].replace('.png', '_solo_%s.png' % s)).convert('RGBA').crop(box))
            fr = canvas.convert('RGB'); dr = ImageDraw.Draw(fr)
            dr.rectangle([0, 0, fr.width, 22], fill=(0, 0, 0))
            dr.text((8, 5), '%s   %+4d ms' % (lab, round(t * 1000)), fill=(255, 220, 0) if abs(offs[j]) < 1e-6 else (255, 255, 255))
            fr = fr.resize((fr.width // 2 * 2, fr.height // 2 * 2)); fr.save(tmp / ('f%05d.png' % n))
            if n % 3 == 0: thumbs.append(fr)
            n += 1
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', str(tmp / 'f%05d.png'),
                    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', str(out)], check=True)
    w, h = thumbs[0].size; sc = 200.0 / w; tw, th = int(w * sc), int(h * sc); cols = 12
    S = Image.new('RGB', (tw * cols, th * ((len(thumbs) + cols - 1) // cols)), (30, 30, 30))
    for i, fr in enumerate(thumbs): S.paste(fr.resize((tw, th)), ((i % cols) * tw, (i // cols) * th))
    S.save(str(out).replace('.mp4', '_frames.jpg'), quality=80)
    for p in tmp.glob('*.png'): p.unlink()
    tmp.rmdir()
    print('MP_FILM %s %d frames %.1f s' % (out, n, n / FPS))


main()
