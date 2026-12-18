#!/usr/bin/env python3
"""Turn the palettes in tokens/source/palettes.json into 11-step color scales.

Run from the project root:  python3 scripts/build_color_scales.py

Writes:
  tokens/primitives/color.json      W3C design-token (DTCG) file
  tokens/preview/color-scales.html  a page to look at the scales

How it works (in design terms): every step has a target lightness, measured
in OKLCH so steps look evenly spaced to the eye. Your picked colors stay
exact and sit on the step closest to their lightness. Steps in between take
their hue and saturation from your nearest picked colors, and the very light
and very dark ends lose some saturation, like real paint mixed with white or
black. Colors the screen can't show are pulled back until they fit.
No AI involved: same input, same output, every time.
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tokens/source/palettes.json"
OUT_JSON = ROOT / "tokens/primitives/color.json"
OUT_HTML = ROOT / "tokens/preview/color-scales.html"

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
# Target lightness per step (OKLCH L, 0 = black, 1 = white)
TARGET_L = [0.975, 0.94, 0.88, 0.80, 0.71, 0.62, 0.53, 0.45, 0.37, 0.29, 0.21]
NEUTRAL_CHROMA = 0.016
FEEDBACK_ROLES = {}  # scale name -> job, e.g. green -> success
CHART_HELPERS = {}   # extra hues for multi-series charts (palettes.json -> chartHelpers)


# ---------- color math (OKLab / OKLCH, sRGB) ----------
def hex_to_rgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]


def rgb_to_hex(rgb):
    return "#" + "".join(f"{round(min(1, max(0, c)) * 255):02X}" for c in rgb)


def to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def from_lin(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055


def rgb_to_oklch(rgb):
    r, g, b = (to_lin(c) for c in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    C = math.hypot(A, B)
    H = math.degrees(math.atan2(B, A)) % 360
    return L, C, H


def oklch_to_rgb_lin(L, C, H):
    A = C * math.cos(math.radians(H))
    B = C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
    m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
    s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    ]


def oklch_to_hex(L, C, H):
    """Reduce chroma until the color fits on a normal (sRGB) screen."""
    lo, hi = 0.0, C
    rgb = oklch_to_rgb_lin(L, C, H)
    if all(-1e-4 <= c <= 1 + 1e-4 for c in rgb):
        return rgb_to_hex([from_lin(max(0, c)) for c in rgb])
    for _ in range(30):
        mid = (lo + hi) / 2
        if all(-1e-4 <= c <= 1 + 1e-4 for c in oklch_to_rgb_lin(L, mid, H)):
            lo = mid
        else:
            hi = mid
    return rgb_to_hex([from_lin(max(0, c)) for c in oklch_to_rgb_lin(L, lo, H)])


def luminance(hexc):
    r, g, b = (to_lin(c) for c in hex_to_rgb(hexc))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    x, y = sorted([luminance(a), luminance(b)], reverse=True)
    return (x + 0.05) / (y + 0.05)


def lerp_hue(h1, h2, t):
    d = ((h2 - h1 + 180) % 360) - 180
    return (h1 + d * t) % 360


# ---------- scale building ----------
def build_scale(anchors_hex, warnings, label):
    anchors = sorted(
        ({"hex": h.upper(), "lch": rgb_to_oklch(hex_to_rgb(h))} for h in anchors_hex),
        key=lambda a: -a["lch"][0],  # light to dark, like the steps
    )
    # 1. put each picked color on its nearest free step (keeping their order)
    slot = {}
    start = 0
    for a in anchors:
        L = a["lch"][0]
        options = sorted(range(start, len(STEPS)), key=lambda i: abs(TARGET_L[i] - L))
        if not options:
            warnings.append(f"{label}: no free step left for {a['hex']}, skipped")
            continue
        i = options[0]
        if abs(TARGET_L[i] - L) > 0.07:
            warnings.append(f"{label}: {a['hex']} sits far from step {STEPS[i]}'s usual lightness")
        slot[i] = a
        start = i + 1

    # 2. lightness ladder: picked colors fixed, the rest follow the target curve
    fixed = {i: a["lch"][0] for i, a in slot.items()}
    fixed.setdefault(0, max(TARGET_L[0], max(fixed.values(), default=0) + 0.01))
    fixed.setdefault(len(STEPS) - 1, min(TARGET_L[-1], min(fixed.values()) - 0.01))
    keys = sorted(fixed)
    Ls = []
    for i in range(len(STEPS)):
        if i in fixed:
            Ls.append(fixed[i])
            continue
        a = max(k for k in keys if k < i)
        b = min(k for k in keys if k > i)
        t = (TARGET_L[i] - TARGET_L[a]) / (TARGET_L[b] - TARGET_L[a])
        Ls.append(fixed[a] + t * (fixed[b] - fixed[a]))

    # 3. hue and chroma from the nearest picked colors
    placed = sorted(slot.items())
    out = []
    for i, L in enumerate(Ls):
        if i in slot:
            out.append({"step": STEPS[i], "hex": slot[i]["hex"], "picked": True})
            continue
        before = [(j, a) for j, a in placed if j < i]
        after = [(j, a) for j, a in placed if j > i]
        if before and after:
            (ja, a), (jb, b) = before[-1], after[0]
            t = (i - ja) / (jb - ja)
            C = a["lch"][1] + t * (b["lch"][1] - a["lch"][1])
            H = lerp_hue(a["lch"][2], b["lch"][2], t)
        else:
            j, a = (before[-1] if before else after[0])
            La, C, H = a["lch"]
            if L > La:  # lighter than every pick: fade towards white
                C *= max(0.12, (1 - L) / max(1e-3, 1 - La)) ** 0.9
            else:  # darker than every pick: fade towards black, more gently
                C *= max(0.35, (L - 0.08) / max(1e-3, La - 0.08)) ** 0.6
        out.append({"step": STEPS[i], "hex": oklch_to_hex(L, C, H), "picked": False})
    return out


def neutral_from(hexc):
    _, _, H = rgb_to_oklch(hex_to_rgb(hexc))
    return [{"step": s, "hex": oklch_to_hex(L, NEUTRAL_CHROMA * (0.7 if L > 0.9 else 1), H), "picked": False}
            for s, L in zip(STEPS, TARGET_L)]


def cusp_lightness(hue):
    """The lightness where this hue can be most saturated on screen (yellow: very light, red: mid)."""
    def max_c(L):
        lo, hi = 0.0, 0.4
        for _ in range(20):
            mid = (lo + hi) / 2
            ok = all(-1e-4 <= c <= 1 + 1e-4 for c in oklch_to_rgb_lin(L, mid, hue))
            lo, hi = (mid, hi) if ok else (lo, mid)
        return lo
    return max((i / 100 for i in range(30, 99)), key=max_c)


def feedback_scale(hue, chroma, light=0.0, keep=1.5, glow=0.0):
    """light: makes the middle steps brighter (+) or deeper (-). keep: how fast color fades toward the
    light and dark ends (lower = stays saturated longer). glow: pulls the middle steps toward the lightness
    where the hue is most vivid, the neon look."""
    out = []
    cusp = cusp_lightness(hue) if glow else 0
    for s, L in zip(STEPS, TARGET_L):
        w = max(0, 1 - abs(L - 0.6) * 2.2)
        L2 = L + light * w + (glow * w * (cusp - L) if glow else 0)
        L2 = min(0.985, max(0.15, L2))
        c = chroma * max(0.12, 1 - abs(L2 - 0.6) * keep)
        out.append({"step": s, "hex": oklch_to_hex(L2, c, hue), "picked": False})
    return out


# A status style is the character of a palette's status colors. Set it per palette with "statusStyle"
# in tokens/source/palettes.json (default: classic). Each style moves the base hues, then the palette
# harmonizing below still applies on top.
#   hue: where each status sits in its color family · chroma: strength · light: brighter/deeper · keep: saturation at the ends
STATUS_STYLES = {
    "classic": {"about": "Clear, familiar status colors that lean toward the palette",
                "hue": {}, "chroma": 1.0, "light": 0.0, "keep": 1.5, "lean": 1.0, "glow": 0},
    "neon":    {"about": "Electric and glowing: lime, laser yellow, hot red, cyan. Brightest fills, dark text on them",
                "hue": {"success": 142, "warning": 92, "error": 18, "info": 222}, "chroma": 2.2, "light": 0.0, "keep": 0.7, "lean": 0.3, "glow": 0.6},
    "soft":    {"about": "Gentle, powdery: lower strength, a little lighter",
                "hue": {}, "chroma": 0.6, "light": 0.04, "keep": 1.8, "lean": 1.0, "glow": 0},
    "earthy":  {"about": "Natural pigments: olive, ochre, brick, slate. Deeper and less saturated",
                "hue": {"success": 132, "warning": 70, "error": 32, "info": 238}, "chroma": 0.75, "light": -0.05, "keep": 1.5, "lean": 0.5, "glow": 0},
}


# ---------- status colors per palette ----------
# In design terms: each palette gets its own success, warning, error and info. They keep their meaning
# (error is always a red, success a green…) but lean a little toward the palette's own colors, take on its
# energy (calmer or more vivid), and step away from any palette color they could be mistaken for
# (an error that looks like the main button, a warning that looks like the accent).
STATUS_RANGE = {"error": (12, 40), "warning": (58, 96), "success": (128, 168), "info": (215, 262)}
HARMONIZE_MAX = 20    # degrees a status color may lean toward the palette's main color
HARMONIZE_PULL = 0.5  # how much of the gap it leans (before the limit)
MIN_GAP = 25          # degrees a status color keeps from any strong palette color
CHROMA_RANGE = (0.7, 1.3)


def hue_diff(a, b):
    return ((b - a + 180) % 360) - 180


def palette_colors(p_src):
    """The palette's strong (saturated) picked colors as OKLCH, main color first."""
    out = []
    for role in ("primary", "accent"):
        spec = p_src["scales"][p_src["roles"][role]]
        if isinstance(spec, dict):
            continue
        for h in spec:
            L, C, H = rgb_to_oklch(hex_to_rgb(h))
            if C > 0.08:   # pale tints are too soft to be mistaken for a status
                out.append({"hex": h.upper(), "role": role, "L": L, "C": C, "H": H})
    return out


def harmonize(job, base, strong, notes, label, lean=1.0):
    """Base {hue, chroma} -> this palette's {hue, chroma}, with a note of what moved and why."""
    lo, hi = STATUS_RANGE[job]
    hue, chroma = base["hue"], base["chroma"]
    if strong:
        main = max((c for c in strong if c["role"] == "primary"), key=lambda c: c["C"], default=strong[0])
        d = hue_diff(hue, main["H"])
        hue = hue + lean * max(-HARMONIZE_MAX, min(HARMONIZE_MAX, d * HARMONIZE_PULL))
        energy = main["C"] / 0.17   # a vivid main color makes vivid status colors, a calm one calmer
        chroma *= max(CHROMA_RANGE[0], min(CHROMA_RANGE[1], energy))
    hue = max(lo, min(hi, hue))
    # step away from look-alikes, in the direction that stays inside the color's meaning
    for _ in range(3):
        close = [c for c in strong if abs(hue_diff(hue, c["H"])) < MIN_GAP]
        if not close:
            break
        c = min(close, key=lambda c: abs(hue_diff(hue, c["H"])))
        options = [c["H"] - MIN_GAP, c["H"] + MIN_GAP]
        options = [(h % 360 if h % 360 <= hi + 1 else h % 360 - 360) for h in options]
        inside = [h for h in options if lo <= h <= hi]
        if not inside:   # no full gap possible: go as far as the color family allows
            away = hi if hue_diff(c["H"], hue) > 0 else lo
            notes.append(f"{label}: {job} moved {away - hue:+.0f}° (as far as it can while staying a {job} color) away from {c['hex']} ({c['role']}); the icon and wording tell them apart")
            hue = away
            break
        new = min(inside, key=lambda h: abs(h - hue))
        notes.append(f"{label}: {job} moved {new - hue:+.0f}° away from {c['hex']} ({c['role']}) so it isn't mistaken for it")
        hue = new
    return {"hue": round(hue % 360, 1), "chroma": round(chroma, 3)}


def status_scales(p_src, base, label, notes, style_name=None):
    strong = palette_colors(p_src)
    over = p_src.get("status", {}) if style_name is None else {}
    style_name = style_name or p_src.get("statusStyle", "classic")
    st = STATUS_STYLES[style_name]
    base = {k: {**b, "hue": st["hue"].get(b["role"], b["hue"])} for k, b in base.items()}
    scales, info = {}, {}
    for name, b in base.items():
        job = b["role"]
        o = over.get(job)
        if isinstance(o, str):            # your exact color, kept on its nearest step
            scales[job] = build_scale([o], notes, f"{label} / {job}")
            info[job] = {"how": "picked", "hex": o.upper()}
        else:
            hc = harmonize(job, b, strong, notes, label, st["lean"]) if not o else {**harmonize(job, b, strong, [], label, st["lean"]), **o}
            if not o:
                hc["chroma"] = round(hc["chroma"] * st["chroma"], 3)
            scales[job] = feedback_scale(hc["hue"], hc["chroma"], st["light"], st["keep"], st["glow"])
            info[job] = {"how": "set" if o else "harmonized", "style": style_name, **hc}
    return scales, info


# ---------- outputs ----------
def to_dtcg(palettes, feedback):
    def scale_tokens(scale, desc):
        return {str(x["step"]): {"$type": "color", "$value": x["hex"],
                                 **({"$description": desc} if x["picked"] else {})}
                for x in scale}
    tree = {"color": {"$description": "Primitive color scales. Generated by scripts/build_color_scales.py — edit tokens/source/palettes.json, not this file.",
                      "white": {"$type": "color", "$value": "#FFFFFF"}}}
    for pid, p in palettes.items():
        tree["color"][pid] = {"$description": p["name"], "$extensions": {"roles": p["roles"]}}
        for role, scale in p["scales"].items():
            tree["color"][pid][role] = scale_tokens(scale, "Your picked color")
        for job, scale in p["status"].items():
            tree["color"][pid][job] = scale_tokens(scale, "Your picked status color")
            tree["color"][pid][job]["$extensions"] = {"status": p["status_info"][job]}
        tree["color"][pid]["$extensions"]["roles"] = {**p["roles"], **{j: j for j in p["status"]}}
        if p.get("accentStep"):   # optional: use a different step of the accent scale in light or dark mode
            tree["color"][pid]["$extensions"]["accentStep"] = p["accentStep"]
    tree["color"]["feedback"] = {"$description": "The base status colors. Each palette makes its own from these (see each palette's success, warning, error and info scales).",
                                 "$extensions": {"roles": {v: k for k, v in FEEDBACK_ROLES.items()}},
                                 **{name: scale_tokens(scale, "") for name, scale in feedback.items()}}
    if CHART_HELPERS:
        tree["color"]["dataviz"] = {"$description": "Extra hues for charts with several series. Each theme picks from these after its own primary and accent (scripts/build-chart-colors.mjs).",
                                  **{name: scale_tokens(scale, "") for name, scale in CHART_HELPERS.items()}}
    return tree


def swatch(x):
    on_white, on_black = contrast(x["hex"], "#FFFFFF"), contrast(x["hex"], "#000000")
    text = "#FFFFFF" if on_white >= on_black else "#000000"
    best = max(on_white, on_black)
    grade = "AA" if best >= 4.5 else ("large" if best >= 3 else "✗")
    pick = '<span class="pick" title="Your picked color">●</span>' if x["picked"] else ""
    return (f'<div class="sw" style="background:{x["hex"]};color:{text}">'
            f'<span class="st">{x["step"]}{pick}</span>'
            f'<span class="hx">{x["hex"]}</span>'
            f'<span class="cr">{"white" if text == "#FFFFFF" else "black"} text {best:.1f} · {grade}</span></div>')


def scale_row(label, scale):
    return f'<div class="row"><div class="lbl">{label}</div><div class="scale">{"".join(swatch(x) for x in scale)}</div></div>'


def to_html(palettes, feedback, warnings):
    sections = []
    for pid, p in palettes.items():
        rows = "".join(scale_row(role, sc) for role, sc in p["scales"].items())
        rows += "".join(scale_row(f"{job} <small>{p['status_info'][job]['how']}</small>", sc) for job, sc in p["status"].items())
        sections.append(f'<section><h2>{p["name"]}</h2>{rows}</section>')
    fb = "".join(scale_row(role, sc) for role, sc in feedback.items())
    sections.append(f'<section><h2>Base status colors <small>each palette makes its own from these</small></h2>{fb}</section>')
    warn = ("<details><summary>Script notes</summary><ul>" + "".join(f"<li>{w}</li>" for w in warnings) + "</ul></details>") if warnings else ""
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Color Scales</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600&display=swap" rel="stylesheet">
<style>
:root{{--bg:#FAFAF9;--fg:#18181B;--muted:#6B6B70;--line:#E4E4E7}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#111113;--fg:#F4F4F5;--muted:#A1A1AA;--line:#2A2A2E}}}}
:root[data-theme="dark"]{{--bg:#111113;--fg:#F4F4F5;--muted:#A1A1AA;--line:#2A2A2E}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 "DM Sans",system-ui,sans-serif;padding:32px 16px 64px}}
main{{max-width:1200px;margin:0 auto}}
h1{{font-size:28px;margin:0 0 4px}} .intro{{color:var(--muted);margin:0 0 8px;max-width:70ch}}
.legend{{color:var(--muted);font-size:13px;margin-bottom:24px}}
section{{border-top:1px solid var(--line);padding:20px 0}}
h2{{font-size:18px;margin:0 0 12px}} h2 small{{font-weight:400;color:var(--muted);font-size:13px;margin-left:6px}}
.row{{display:grid;grid-template-columns:90px 1fr;gap:12px;align-items:stretch;margin-bottom:8px}}
.lbl{{font-size:13px;color:var(--muted);padding-top:6px;text-transform:capitalize}}
.scale{{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));border-radius:12px;overflow:hidden}}
.sw{{min-height:84px;padding:8px;display:flex;flex-direction:column;gap:2px;font-size:11px}}
.st{{font-weight:600;font-size:13px}} .hx{{opacity:.9;font-variant-numeric:tabular-nums}} .cr{{opacity:.75;margin-top:auto;font-size:10px}}
.pick{{margin-left:4px;font-size:10px}}
details{{margin-top:24px;color:var(--muted);font-size:13px}}
@media (max-width:820px){{
  .row{{grid-template-columns:1fr}} .lbl{{padding:0}}
  .scale{{grid-template-columns:repeat(6,minmax(0,1fr))}}
  .sw{{min-height:72px}}
}}
</style></head><body><main>
<h1>Color scales</h1>
<p class="intro">Your six palettes, each color expanded into an 11-step scale (50 = lightest, 950 = darkest), plus shared feedback colors. Generated by a script, so the numbers are exact and repeatable.</p>
<p class="legend">● = a color you picked, kept exactly · bottom line = the better text color on it, with its contrast: <b>AA</b> 4.5+ works for any text, <b>large</b> 3+ only for big text and icons, <b>✗</b> decoration only.</p>
{''.join(sections)}
{warn}
</main></body></html>"""


STYLE_PREVIEW = ROOT / "tokens/preview/status-styles.html"


def status_styles_html(src, base):
    JOBS = [("success", "Paid", "✓"), ("warning", "Due soon", "!"), ("error", "Failed", "✕"), ("info", "New", "i")]
    def chips(scales, dark):
        out = []
        for job, text, sym in JOBS:
            sc = {x["step"]: x["hex"] for x in scales[job]}
            fill = sc[400 if dark else 600]
            fg = "#FFFFFF" if contrast(fill, "#FFFFFF") >= contrast(fill, "#000000") else "#000000"
            sub_bg, sub_fg = (sc[900], sc[300]) if dark else (sc[100], sc[700])
            out.append(f'<span class="c" style="background:{fill};color:{fg}">{sym} {text}</span>'
                       f'<span class="c" style="background:{sub_bg};color:{sub_fg}">{sym} {text}</span>')
        return "".join(out)
    rows = []
    for pid, p in src["palettes"].items():
        current = p.get("statusStyle", "classic")
        brand = "".join(f'<i style="background:{h}"></i>' for h in [c["hex"] for c in palette_colors(p)][:3])
        cells = []
        for name, st in STATUS_STYLES.items():
            scales, _ = status_scales(p, base, p["name"], [], name)
            tag = ' <b class="now">in use</b>' if name == current else ""
            cells.append(f'<div class="cell"><h4>{name.capitalize()}{tag}</h4>'
                         f'<div class="mode light">{chips(scales, False)}</div><div class="mode dark">{chips(scales, True)}</div></div>')
        rows.append(f'<section><h2>{p["name"]} <span class="brand">{brand}</span></h2><div class="grid">{"".join(cells)}</div></section>')
    styles = "".join(f"<li><b>{k.capitalize()}</b>: {v['about']}</li>" for k, v in STATUS_STYLES.items())
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Status styles</title><style>
body{{margin:0;padding:32px 16px 64px;font:14px/1.5 system-ui,sans-serif;background:#FAFAF9;color:#18181B}} main{{max-width:1300px;margin:0 auto}}
h1{{margin:0 0 4px}} .intro{{color:#555;max-width:75ch}} section{{border-top:1px solid #e4e4e7;padding:16px 0}}
h2{{font-size:18px;margin:0 0 10px;display:flex;align-items:center;gap:10px}} .brand{{display:inline-flex;gap:4px}} .brand i{{width:18px;height:18px;border-radius:5px;display:inline-block}}
.grid{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}} .cell{{border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;background:#fff}}
h4{{margin:0;padding:8px 10px;font-size:13px}} .now{{font-size:11px;background:#18181B;color:#fff;border-radius:99px;padding:1px 8px;margin-left:4px}}
.mode{{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:8px 10px}} .light{{background:#fff}} .dark{{background:#121218}}
.c{{border-radius:99px;padding:3px 9px;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
@media(max-width:900px){{.grid{{grid-template-columns:1fr 1fr}}}}
</style></head><body><main><h1>Status styles</h1>
<p class="intro">Every palette in every status style, light mode on top, dark below. Pick one per palette with <code>"statusStyle"</code> in <code>tokens/source/palettes.json</code>. In the real themes the build still checks contrast and adjusts steps if needed.</p><ul>{styles}</ul>
{"".join(rows)}</main></body></html>"""


def main():
    src = json.loads(SRC.read_text())
    warnings = []
    palettes = {}
    for pid, p in src["palettes"].items():
        scales = {}
        for role, spec in p["scales"].items():
            label = f'{p["name"]} / {role}'
            scales[role] = neutral_from(spec["from"]) if isinstance(spec, dict) else build_scale(spec, warnings, label)
        palettes[pid] = {"name": p["name"], "scales": scales, "roles": p["roles"], "accentStep": p.get("accentStep", {})}
    base = {k: v for k, v in src["feedback"].items() if not k.startswith("_")}
    for pid, p in src["palettes"].items():
        palettes[pid]["status"], palettes[pid]["status_info"] = status_scales(p, base, p["name"], warnings)
    feedback = {k: feedback_scale(v["hue"], v["chroma"]) for k, v in base.items()}
    FEEDBACK_ROLES.update({k: v["role"] for k, v in src["feedback"].items() if not k.startswith("_")})
    CHART_HELPERS.update({k: feedback_scale(v["hue"], v["chroma"]) for k, v in src.get("chartHelpers", {}).items() if not k.startswith("_")})

    OUT_JSON.write_text(json.dumps(to_dtcg(palettes, feedback), indent=2) + "\n")
    OUT_HTML.write_text(to_html(palettes, feedback, warnings))
    STYLE_PREVIEW.write_text(status_styles_html(src, base))
    n = sum(len(p["scales"]) + len(p["status"]) for p in palettes.values()) + len(feedback)
    print(f"Built {n} scales → {OUT_JSON.relative_to(ROOT)} and {OUT_HTML.relative_to(ROOT)}")
    for w in warnings:
        print("  note:", w)


if __name__ == "__main__":
    main()
