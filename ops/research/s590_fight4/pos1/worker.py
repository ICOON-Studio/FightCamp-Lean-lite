#!/usr/bin/env python3
"""One synchronous node child per worker; run at most two workers total."""
import pathlib, subprocess, sys, time
D = pathlib.Path(__file__).parent
for line in (D / 'matrix.tsv').read_text().splitlines():
    name, command = line.split('\t')
    claim = D / ('.claim_' + name)
    try:
        claim.mkdir()
    except FileExistsError:
        continue
    print('START', name, flush=True)
    t = time.monotonic()
    with (D / (name + '.txt')).open('w') as out:
        result = subprocess.run(command.split(), stdout=out, stderr=subprocess.STDOUT)
    with (D / 'matrix_status.tsv').open('a') as out:
        out.write(f'{name}\t{result.returncode}\t{time.monotonic()-t:.3f}\t{command}\n')
    print('DONE', name, 'exit', result.returncode, flush=True)
    if result.returncode:
        sys.exit(result.returncode)
