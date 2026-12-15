#!/usr/bin/env python3
"""Build tokens/preview/primitives.html from every token file.

Run from the project root:  python3 scripts/build_primitives_preview.py

It copies all JSON in tokens/primitives and tokens/options into the page
template (scripts/templates/primitives-template.html), so the preview always
shows the real token values. Edit tokens, re-run, refresh.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "scripts/templates/primitives-template.html"
OUT = ROOT / "tokens/preview/primitives.html"


def merge(a, b):
    for k, v in b.items():
        if k in a and isinstance(a[k], dict) and isinstance(v, dict):
            merge(a[k], v)
        else:
            a[k] = v
    return a


def main():
    tree = {}
    files = sorted((ROOT / "tokens/primitives").glob("*.json")) + sorted((ROOT / "tokens/options").glob("*.json"))
    for f in files:
        merge(tree, json.loads(f.read_text()))
    page = TEMPLATE.read_text().replace("/*__TOKENS__*/{}", json.dumps(tree))
    OUT.write_text(page)
    print(f"Built {OUT.relative_to(ROOT)} from {len(files)} token files")


if __name__ == "__main__":
    main()
