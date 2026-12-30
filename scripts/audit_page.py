#!/usr/bin/env python3
"""Linen UIX page audit: opens a page in headless Chromium and checks what a screenshot can't.

  uv run --with playwright python audit_page.py URL_OR_FILE [--widths 390 1024 1440] [--themes dark light]
        [--theme-attr data-theme] [--shots DIR] [--json]

Per width and theme it checks: sideways overflow, console errors, text contrast (computed colours, WCAG AA),
images without alt, links/buttons without a name, small tap targets, and whether the first 12 focusable elements
show a visible focus style. Themes are applied by setting the --theme-attr on <html> (and emulating the OS
colour scheme). Read-only: it never writes to the page's files. Exit 1 on any error finding.
First time only: `uv run --with playwright python -m playwright install chromium`.
"""
import argparse, json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

JS = r"""
() => {
  const out = [];
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}; };
  const over = (f, b) => ({ r: f.r*f.a + b.r*(1-f.a), g: f.g*f.a + b.g*(1-f.a), b: f.b*f.a + b.b*(1-f.a), a: 1 });
  const L = c => { const f = v => { v/=255; return v<=.03928 ? v/12.92 : Math.pow((v+.055)/1.055, 2.4); }; return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b); };
  const ratio = (a,b) => { const x=L(a), y=L(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
  const label = e => e.tagName.toLowerCase() + (e.id ? '#'+e.id : '') + (e.className && typeof e.className === 'string' ? '.'+e.className.trim().split(/\s+/).slice(0,2).join('.') : '');
  const visible = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width>0 && r.height>0 && s.visibility!=='hidden' && s.display!=='none' && +s.opacity>0; };
  // background of an element: blend ancestors; give up (null) at gradients/images
  const bgOf = e => { let stack=[]; for (let n=e; n; n=n.parentElement) { const s=getComputedStyle(n); if (s.backgroundImage!=='none') return null; const c=parse(s.backgroundColor); if (c && c.a>0) { stack.push(c); if (c.a===1) break; } }
    let base={r:255,g:255,b:255,a:1}; if (!stack.length || stack[stack.length-1].a<1) { const rc=parse(getComputedStyle(document.documentElement).backgroundColor); if (rc && rc.a>0) base=rc; }
    return stack.reverse().reduce((acc,c)=>over(c,acc), base); };
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode; if (!t.nodeValue.trim()) continue;
    const e = t.parentElement; if (!e || seen.has(e) || !visible(e) || ['SCRIPT','STYLE','NOSCRIPT'].includes(e.tagName)) continue; seen.add(e);
    const s = getComputedStyle(e); const fg = parse(s.color); const bg = bgOf(e); if (!fg || !bg) continue;
    const f = over(fg, bg); const r = ratio(f, bg);
    const px = parseFloat(s.fontSize), bold = +s.fontWeight >= 700; const large = px >= 24 || (px >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (r < need) out.push({rule:'contrast', sev:'error', msg:`${r.toFixed(2)}:1 (need ${need}) "${t.nodeValue.trim().slice(0,28)}"`, el:label(e)});
  }
  document.querySelectorAll('img').forEach(i => { if (visible(i) && !i.hasAttribute('alt')) out.push({rule:'img-alt', sev:'error', msg:'image without alt (use alt="" if decorative)', el:label(i)}); });
  document.querySelectorAll('a[href],button,[role=button],input,select,textarea').forEach(e => {
    if (!visible(e)) return; const r = e.getBoundingClientRect();
    const name = (e.getAttribute('aria-label')||e.getAttribute('aria-labelledby')||e.innerText||e.value||e.getAttribute('title')||e.getAttribute('placeholder')||'').trim() || (e.id && document.querySelector(`label[for="${e.id}"]`)) || e.closest('label');
    if (!name && e.type !== 'hidden') out.push({rule:'no-name', sev:'error', msg:'interactive element without an accessible name', el:label(e)});
    if ((r.width < 24 || r.height < 24) && e.type !== 'hidden' && !(e.tagName==='A' && getComputedStyle(e).display==='inline')) out.push({rule:'tap-target', sev:'warn', msg:`${Math.round(r.width)}x${Math.round(r.height)}px, minimum 24x24 (32 on touch)`, el:label(e)});
  });
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push({rule:'overflow-x', sev:'error', msg:`page is ${document.documentElement.scrollWidth}px wide in a ${innerWidth}px window`, el:'html'});
  return out;
}
"""

FOCUS = r"""
() => { const sel='a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const els=[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden"&&!e.disabled}).slice(0,12);
  const snap=e=>{const s=getComputedStyle(e);return [s.outlineStyle,s.outlineWidth,s.outlineColor,s.boxShadow,s.borderColor,s.backgroundColor].join('|')};
  const bad=[]; els.forEach(e=>{const a=snap(e); e.focus({focusVisible:true}); const b=snap(e); e.blur(); if(a===b) bad.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/)[0]:''));});
  return bad; }
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("target")
    ap.add_argument("--widths", nargs="*", type=int, default=[390, 1024, 1440])
    ap.add_argument("--themes", nargs="*", default=["dark", "light"])
    ap.add_argument("--theme-attr", default="data-theme")
    ap.add_argument("--shots")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    url = a.target if "://" in a.target else Path(a.target).resolve().as_uri()
    findings = []
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        for theme in a.themes:
            for w in a.widths:
                ctx = br.new_context(viewport={"width": w, "height": 900}, color_scheme=theme)
                pg = ctx.new_page()
                logs = []
                pg.on("console", lambda m, logs=logs: logs.append(m.text) if m.type == "error" else None)
                pg.on("pageerror", lambda e, logs=logs: logs.append(str(e)))
                pg.goto(url, wait_until="networkidle")
                pg.evaluate("(a)=>document.documentElement.setAttribute(a[0],a[1])", [a.theme_attr, theme])
                pg.wait_for_timeout(300)
                for f in pg.evaluate(JS):
                    findings.append({"theme": theme, "width": w, **f})
                for el in pg.evaluate(FOCUS):
                    findings.append({"theme": theme, "width": w, "rule": "focus-style", "sev": "error", "msg": "no visible change on keyboard focus", "el": el})
                for l in logs:
                    findings.append({"theme": theme, "width": w, "rule": "console", "sev": "error", "msg": l[:120], "el": "console"})
                if a.shots:
                    Path(a.shots).mkdir(parents=True, exist_ok=True)
                    pg.screenshot(path=f"{a.shots}/{theme}-{w}.png", full_page=False)
                ctx.close()
        br.close()
    # de-duplicate across widths: same finding reported once with the widths it appeared at
    merged = {}
    for f in findings:
        k = (f["theme"], f["rule"], f["el"], f["msg"])
        merged.setdefault(k, {**f, "widths": []})["widths"].append(f["width"])
    res = list(merged.values())
    errs = sum(r["sev"] == "error" for r in res)
    if a.json:
        print(json.dumps(res, indent=1))
    else:
        for r in res:
            print(f"[{r['theme']:5} @{','.join(map(str, r['widths']))}] {r['sev']:5} {r['rule']}: {r['msg']}  <{r['el']}>")
        print(f"\n{len(res)} finding(s), {errs} error(s); themes {a.themes}, widths {a.widths}")
    sys.exit(1 if errs else 0)


main()
