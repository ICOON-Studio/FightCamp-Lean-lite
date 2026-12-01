"""DOLALIVE1 (S586; owner S585: "can you play it live on chrome with dola ?") - Dola in the other corner of core3.html.

The owner plays core3.html?vs=dola (page server 8797, match server site/core3_match.mjs on 8803). This relay sits on side 1:
it waits until the seat owes a plan, sends Dola the state as text (the rules once a bout), reads her one-line answer
"PLAN: slip+cross" from her chat and plays it. A bad answer gets the error back once; after that the relay covers up
(High Guard) so the bout never hangs - the server's house bot takes over anyway after its wait.

    python proto/twohands/tools/dola_live_relay.py                 # Dola: her app must run WITH its debug port (cici.py status)
    python proto/twohands/tools/dola_live_relay.py --seat echo     # no chat: a stand-in that answers from a list (the test)
    options: --port 8803  --wait 150 (seconds for her answer)  --bouts 1  --log <dir>

Never `cici.py launch` from here: it opens a window on the owner's screen - he starts it, or says yes first.
One beat at a time is 72 messages a bout; for a live match pick "4 at a time" (18 messages) on the page before New bout.
"""
import argparse, os, re, subprocess, sys, time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
ap = argparse.ArgumentParser()
ap.add_argument('--seat', default='dola', choices=['dola', 'echo'])
ap.add_argument('--port', default='8803')
ap.add_argument('--wait', type=int, default=150)
ap.add_argument('--bouts', type=int, default=1)
ap.add_argument('--log', default='E:/FightCamp/tmp/dolalive')
A = ap.parse_args()
os.makedirs(A.log, exist_ok=True)
ENV = dict(os.environ, C3PORT=A.port, C3WHO='dola')
HOLD = os.path.join(ROOT, 'ops', 'AgentComms', 'dola_live.flag')
LOG = open(os.path.join(A.log, time.strftime('relay_%m%d_%H%M%S.log')), 'w', encoding='utf-8')


def say(*a):
    line = time.strftime('%H:%M:%S ') + ' '.join(str(x) for x in a)
    print(line, flush=True); LOG.write(line + '\n'); LOG.flush()


def cli(*a, timeout=3600):
    return subprocess.run(['node', 'proto/twohands/tools/core3_cli.mjs', *a], capture_output=True, text=True, encoding='utf-8', env=ENV, cwd=ROOT, timeout=timeout).stdout.strip()


ECHO = ['PLAN: stepin', 'I think he will jab, so:\nPLAN: slip+cross', 'PLAN: high+jab', 'plan: Jab', 'PLAN: uppercut+banana', 'PLAN: stepin+jab | high']
echo_n = [0]


def ask(text, new):
    """Send one message to the seat, return the text of its reply ('' = no answer)."""
    if A.seat == 'echo':
        echo_n[0] += 1; return ECHO[(echo_n[0] - 1) % len(ECHO)]
    msg = os.path.join(A.log, 'msg.txt'); out = os.path.join(A.log, 'transcript.txt')
    open(msg, 'w', encoding='utf-8').write(text)
    open(HOLD, 'w').write(time.strftime('%H:%M:%S'))   # the seat queue leaves her chat alone while this file is fresh (seat_queue.py _dola_reachable)
    cmd = [sys.executable, 'ops/Tools/cici/cici.py', 'send', '--file', msg, '--wait', '20', '--out', out] + (['--new'] if new else [])
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace', cwd=ROOT, timeout=240)
    if 'REFUSING' in r.stdout or 'FAIL' in r.stdout or 'no CDP' in r.stdout:
        say('CHAT PROBLEM:', r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr.strip()[-200:]); return ''
    # S586 (the first real beats): the send returns as soon as the chat moves, which can be before her answer is there -
    # the chat is read again until a PLAN: line stands after this message's mark, or the wait is over
    mark = re.findall(r'\[\[beat \w+\]\]', text)[-1]; t0 = time.time(); after = ''
    while True:
        body = open(out, encoding='utf-8', errors='replace').read() if os.path.exists(out) else ''
        after = body.rsplit(mark, 1)[-1] if mark in body else ''
        if re.search(r'PLAN\s*:', after, flags=re.I) or time.time() - t0 > A.wait or 'No plan needed' in text: return after
        time.sleep(3)
        subprocess.run([sys.executable, 'ops/Tools/cici/cici.py', 'read', '--out', out], capture_output=True, text=True, encoding='utf-8', errors='replace', cwd=ROOT, timeout=90)


def plan_of(reply):
    """The LAST 'PLAN: ...' line of her answer, as the cli wants it; '' if there is none."""
    m = re.findall(r'PLAN\s*:\s*([A-Za-z_ ]+(?:\s*\+\s*[A-Za-z_ ]+)?(?:\s*\|\s*[A-Za-z_ ]+(?:\s*\+\s*[A-Za-z_ ]+)?)*)', reply, flags=re.I)
    return re.sub(r'\s+', '', m[-1]).lower() if m else ''


def bout_no(state):
    m = re.match(r'bout (\d+)', state); return int(m.group(1)) if m else 0


say(f'relay up: seat {A.seat}, match server 127.0.0.1:{A.port}; waiting for the owner to start a bout on core3.html?vs=dola')
done = 0; cur = 0; n = 0; told = 0
while done < A.bouts:
    st = cli('wait')
    if not st or st.startswith('no bout'):
        time.sleep(2); continue
    b = bout_no(st)
    if 'BOUT OVER' in st:
        if b == cur and told != b:
            told = b; done += 1; say('BOUT OVER:', st.splitlines()[0])
            if A.seat == 'dola': ask('The bout is over.\n' + '\n'.join(st.splitlines()[:6]) + f'\nNo plan needed. In three lines: what decided it, and one rule you would change. [[beat {n + 1}]]', False)
        time.sleep(3); continue
    first = b != cur
    if first: cur = b; n = 0
    n += 1
    text = ((cli('help') + '\nWith more than one beat an exchange: PLAN: <beat> | <beat> | ...\n\n') if first else '') + st + f'\nAnswer with ONE line starting PLAN: (card ids, lower case). [[beat {n}]]'
    t0 = time.time(); reply = ask(text, first); p = plan_of(reply)
    res = cli('plan', p) if p else 'ERROR no line starting PLAN: in the answer'
    say(f'beat {n}: answer {p or repr(reply[-80:])} in {time.time() - t0:.0f} s -> {res}')
    if res.startswith('ERROR') and 'already planned' not in res:
        reply = ask(f'That was not accepted: {res}\nLook at YOUR CARDS above (a card marked NOT NOW cannot be played) and answer again with ONE line starting PLAN: [[beat {n}b]]', False)
        p = plan_of(reply); res = cli('plan', p) if p else 'ERROR no plan'
        say(f'beat {n} again: {p} -> {res}')
        if res.startswith('ERROR') and 'already planned' not in res: say(f'beat {n}: covering up for her ->', cli('plan', 'high'))
if os.path.exists(HOLD): os.remove(HOLD)
say('relay done')
