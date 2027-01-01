#!/usr/bin/env python3
"""Prepare footdryers.com for launch. Run only after DNS for footdryers.com is live."""
from pathlib import Path
import re
import shutil

root = Path(__file__).resolve().parent.parent
shutil.copyfile(root / "launch" / "robots.txt", root / "robots.txt")
shutil.copyfile(root / "launch" / "CNAME", root / "CNAME")

for p in root.rglob("*.html"):
    rel = p.relative_to(root).as_posix()
    if ".git" in p.parts:
        continue
    s = p.read_text()
    if rel not in ("thanks.html", "404.html"):
        tag = '<meta name="robots" content="noindex">'
        s = s.replace(tag + chr(10), "").replace(tag, "")
    s = s.replace(
        "https://rafwebstudiob.github.io/footdryers/thanks.html?lead=1",
        "https://footdryers.com/thanks.html?lead=1",
    )
    if rel == "404.html":
        head, sep, tail = s.partition("<script>(function(){if(location.hostname")
        head = re.sub(r'(href|src)="/footdryers/', lambda m: m.group(1) + '="/', head)
        s = head + sep + tail
    p.write_text(s)

print("Launch files prepared. Review, commit and push the changes.")
