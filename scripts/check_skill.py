#!/usr/bin/env python3
"""Checks Linen UIX's own structure. Read-only. Exit 1 on any problem.

  python3 scripts/check_skill.py [ROOT]

Checks: SKILL.md frontmatter; every module has valid frontmatter whose name equals its file name;
SKILL.md lists every module and lists no missing one; every relative markdown link resolves;
every preset has valid tokens (both themes, all roles) and, except _template, passes contrast;
script files compile.
"""
import ast, re, subprocess, sys
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent)
problems = []
bad = lambda m: problems.append(m)


def front(p):
    t = p.read_text()
    m = re.match(r"---\n(.*?)\n---\n", t, re.S)
    if not m:
        return None, t
    d = {}
    for ln in m.group(1).splitlines():
        if ":" in ln and not ln.startswith(" "):
            k, v = ln.split(":", 1)
            d[k.strip()] = v.strip()
    return d, t


skill = root / "SKILL.md"
sd, st = front(skill) if skill.exists() else (None, "")
if not sd:
    bad("SKILL.md missing or without frontmatter")
else:
    for k in ("name", "description"):
        if not sd.get(k):
            bad(f"SKILL.md frontmatter lacks {k}")
    if sd.get("name") != "linen-uix":
        bad("SKILL.md name must be linen-uix")
    if len(st) > 12000:
        bad(f"SKILL.md is {len(st)} chars; keep the router short (max 12000), move detail into modules")

mods = sorted((root / "modules").glob("*.md"))
for m in mods:
    d, t = front(m)
    if not d:
        bad(f"{m.name}: no frontmatter")
        continue
    for k in ("name", "description", "load_when"):
        if not d.get(k):
            bad(f"{m.name}: frontmatter lacks {k}")
    if d.get("name") != m.stem:
        bad(f"{m.name}: name '{d.get('name')}' must equal file name '{m.stem}'")
    if len(t.splitlines()) > 260:
        bad(f"{m.name}: {len(t.splitlines())} lines; split it (limit 260)")
    if f"modules/{m.name}" not in st:
        bad(f"{m.name}: not listed in SKILL.md")
for ref in set(re.findall(r"modules/([a-z0-9-]+)\.md", st)):
    if not (root / "modules" / f"{ref}.md").exists():
        bad(f"SKILL.md lists modules/{ref}.md which does not exist")

for md in list(root.rglob("*.md")):
    if "node_modules" in md.parts:
        continue
    for target in re.findall(r"\]\(([^)#\s]+)(?:#[^)]*)?\)", md.read_text()):
        if re.match(r"[a-z]+:", target):
            continue
        if not (md.parent / target).exists():
            bad(f"{md.relative_to(root)}: broken link {target}")

sys.path.insert(0, str(root / "scripts"))
for pdir in sorted((root / "presets").iterdir()):
    tj = pdir / "tokens.json"
    if not tj.exists():
        bad(f"{pdir.name}: tokens.json missing")
        continue
    r = subprocess.run([sys.executable, str(root / "scripts/tokens.py"), "check", str(tj)], capture_output=True, text=True)
    if "missing" in r.stdout or "must be" in r.stdout or "not a known role" in r.stdout:
        bad(f"{pdir.name}: malformed tokens.json\n" + r.stdout)
    elif pdir.name != "_template" and r.returncode:
        bad(f"{pdir.name}: contrast fails\n" + "\n".join(l for l in r.stdout.splitlines() if "FAIL" in l))
    if pdir.name != "_template" and not (pdir / "README.md").exists():
        bad(f"{pdir.name}: README.md missing")

for s in (root / "scripts").glob("*.py"):
    try:
        ast.parse(s.read_text())
    except SyntaxError as e:
        bad(f"{s.name}: {e}")

print(f"{len(mods)} modules, {len(list((root/'presets').iterdir()))} presets checked")
if problems:
    print("\n".join("  - " + p for p in problems))
    sys.exit(1)
print("ok")
