"""Run each published Python example in isolation and validate the HTML entry point."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

import html5lib

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--results", type=Path, help="Write actual stdout by exercise ID")
args = parser.parse_args()
html5lib.HTMLParser(strict=True).parse((ROOT / "index.html").read_bytes())
print("PASS HTML5", flush=True)
outputs, failures = {}, []
with tempfile.TemporaryDirectory(prefix="hocmay-examples-") as scratch:
    for module in sorted((ROOT / "content").glob("ch*/practice.js")):
        for p in json.loads(module.read_text("utf-8").split(" = ", 1)[1].strip()[:-1]):
            if "code" not in p:
                continue
            env = dict(os.environ, MPLBACKEND="Agg", PYTHONIOENCODING="utf-8",
                       MPLCONFIGDIR=scratch, OMP_NUM_THREADS="1", OPENBLAS_NUM_THREADS="1",
                       TMPDIR=scratch, TMP=scratch, TEMP=scratch)
            result = subprocess.run([sys.executable, "-"], input=p["code"], cwd=scratch,
                                    text=True, encoding="utf-8", capture_output=True, env=env,
                                    timeout=180)
            if result.returncode:
                failures.append(p["id"])
                print("FAIL", p["id"], result.stderr[-1800:], flush=True)
            else:
                outputs[p["id"]] = result.stdout.strip().replace(scratch, "<temp>")
                print("PASS", p["id"], flush=True)
if args.results:
    args.results.write_text(json.dumps(outputs, ensure_ascii=False, indent=2), encoding="utf-8")
if failures:
    raise SystemExit("Failed exercises: "+", ".join(failures))
print("PASS",len(outputs),"Python examples")
