"""exchflow_jumps.py - EXCHFLOW1: python tools/exchflow_jumps.py <trace.json> [...] (tools/exchflow_trace.py on each)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from exchflow_trace import trace_main  # noqa: E402

for p in sys.argv[1:]:
    trace_main(p)
