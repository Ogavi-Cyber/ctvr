"""Build the CTVR calculator: one self-contained page at calculator/site/index.html.

Copyright 2026 Ogavi Holdings LLC. SPDX-License-Identifier: AGPL-3.0-or-later
(commercial license available; see LICENSES/COMMERCIAL.md).

The page embeds the model data and calibration cases from model/, so the calculator,
the scorer and the method always use the same numbers. Run from anywhere:

    python3 calculator/build.py
"""
import base64
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "model"
SRC = ROOT / "calculator" / "src"
OUT = ROOT / "calculator" / "site" / "index.html"


def embed(obj):
    return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")


model = json.loads((ASSETS / "tvr-model.json").read_text(encoding="utf-8"))
cases = json.loads((ASSETS / "calibration-cases.json").read_text(encoding="utf-8"))
js = (SRC / "calc.js").read_text(encoding="utf-8")
js = js.replace("__MODEL__", embed(model)).replace("__PRESETS__", embed(cases))
page = (SRC / "template.html").read_text(encoding="utf-8").replace("__JS__", js)
# Content Security Policy: only this page's own script may run, and the page can't send data anywhere.
scripts = re.findall(r"<script>(.*?)</script>", page, re.S)
assert len(scripts) == 1, "expected exactly one inline script"
digest = base64.b64encode(hashlib.sha256(scripts[0].encode("utf-8")).digest()).decode()
page = page.replace("__SCRIPT_HASH__", f"'sha256-{digest}'")
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(page, encoding="utf-8")
print(f"Wrote {OUT.relative_to(ROOT)} ({len(page):,} characters), model v{model.get('version')}")
