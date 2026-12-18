#!/usr/bin/env python3
"""Apply the semantic roles (tokens/semantic/roles.json) to every palette, in
light and dark mode, check contrast, and fix what fails.

Run from the project root:  python3 scripts/build_themes.py
(run scripts/build_color_scales.py first if you changed a palette)

Writes:
  tokens/themes/<palette>.<mode>.json   role -> primitive reference (DTCG)
  tokens/themes/shared.<platform>.json  type and spacing roles (desktop, mobile)
  tokens/themes/contrast-report.md      every check, every fix, anything left
  tokens/preview/themes.html            the theme selector preview

How fixing works (in design terms): if a text color is too faint on its
background, it moves one step darker (light mode) or lighter (dark mode) on
its own scale until it passes. If white or dark text can't read on a button
fill, the fill moves instead, together with its hover and pressed states.
Every move is written to the report, so nothing changes silently.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROLES = json.loads((ROOT / "tokens/semantic/roles.json").read_text())
PRIM = json.loads((ROOT / "tokens/primitives/color.json").read_text())["color"]
OUT = ROOT / "tokens/themes"
STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]
MODES = ["light", "dark"]


def lum(h):
    def lin(c):
        c = int(h[c:c + 2], 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * lin(1) + 0.7152 * lin(3) + 0.0722 * lin(5)


def contrast(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True)
    return (x + 0.05) / (y + 0.05)


class Theme:
    def __init__(self, pid, mode):
        self.pid, self.mode = pid, mode
        self.pal = PRIM[pid]
        self.jobs = dict(PRIM["feedback"]["$extensions"]["roles"])     # base status colors: success -> green, …
        self.jobs.update(self.pal["$extensions"]["roles"])            # primary -> violet, success -> this palette's own success…
        self.roles = {}   # "group.name" -> {"scale": job, "step": i} | {"hex": …} | {"relative": …}
        self.fixes, self.notes = [], []
        if self.jobs["accent"] == self.jobs["primary"]:
            self.notes.append(f"No warm accent in this palette: accent uses another picked color from `{self.jobs['primary']}`.")
        self.used_picks = set()
        specs = [(f"{g}.{n}", spec) for g, items in ROLES["color"].items() for n, spec in items.items()]
        for key, _ in specs:                      # keep the order of roles.json
            self.roles[key] = None
        for key, spec in specs:
            if "auto" in spec or "relative" in spec:
                continue
            value = spec[mode]
            if value == "white":
                self.roles[key] = {"hex": "#FFFFFF", "ref": "{color.white}"}
                continue
            job, step = value.rsplit(".", 1)
            override = self.pal["$extensions"].get("accentStep", {}).get(mode)
            if key == "background.accent" and override:      # palette asks for a specific accent step in this mode
                step = override
            elif step.startswith("picked:"):
                step = self.pick(job, step.split(":")[1])
            self.roles[key] = {"scale": job, "step": STEPS.index(step)}
        self.autos = [(key, spec["auto"]) for key, spec in specs if "auto" in spec]
        for key, fills in self.autos:
            self.choose_on(key, fills)
        for key, spec in specs:
            if "relative" in spec:
                self.roles[key] = {"relative": spec["relative"], "base": spec["base"], "on": spec["on"]}

    def pick(self, job, target):
        """Your own picked color on this scale closest to the target step (each pick used once)."""
        sc, name = self.scale(job)
        picks = [k for k in STEPS if "Your picked" in sc[k].get("$description", "") and (name, k) not in self.used_picks]
        if not picks:
            return target
        best = min(picks, key=lambda k: abs(STEPS.index(k) - STEPS.index(target)))
        self.used_picks.add((name, best))
        return best

    def scale(self, job):
        """A job (primary, accent, neutral, success…) -> (the real scale, its path)."""
        name = self.jobs[job]
        if job in ("success", "warning", "error", "info") and name not in self.pal:
            return PRIM["feedback"][name], f"feedback.{name}"
        return self.pal[name], f"{self.pid}.{name}"

    def base_of(self, role):
        r = self.roles[role]
        return r["base"] if "relative" in r else role

    def resolve(self, role):
        """Relative roles (hover, pressed) step away from the text color sitting on them."""
        r = self.roles[role]
        if "relative" not in r:
            return r
        base = self.roles[r["base"]]
        on_light = lum(self.roles[r["on"]]["hex"]) > 0.5
        step = base["step"] + (r["relative"] if on_light else -r["relative"])
        return {"scale": base["scale"], "step": max(0, min(len(STEPS) - 1, step))}

    def hex(self, role):
        r = self.resolve(role)
        if "hex" in r:
            return r["hex"]
        sc, _ = self.scale(r["scale"])
        return sc[STEPS[r["step"]]]["$value"]

    def ref(self, role):
        r = self.resolve(role)
        if "hex" in r:
            return r["ref"]
        _, path = self.scale(r["scale"])
        return "{color." + path + "." + STEPS[r["step"]] + "}"

    def choose_on(self, role, fills):
        light = ("#FFFFFF", "{color.white}")
        neutral = self.jobs["neutral"]
        dark = (self.pal[neutral]["950"]["$value"], "{color." + self.pid + "." + neutral + ".950}")
        best = max((light, dark), key=lambda c: min(contrast(c[0], self.hex(f)) for f in fills))
        self.roles[role] = {"hex": best[0], "ref": best[1]}

    def move(self, role, toward_dark):
        r = self.roles[role]
        if "hex" in r or "relative" in r:
            return False
        nxt = r["step"] + (1 if toward_dark else -1)
        if not 0 <= nxt < len(STEPS):
            return False
        before = self.hex(role)
        r["step"] = nxt
        self.fixes.append(f"`{role}` {before} → {self.hex(role)} (step {STEPS[nxt]})")
        return True

    def failing(self):
        for key, fills in self.autos:
            self.choose_on(key, fills)
        return sum(1 for fg, bgs, minimum, _ in ROLES["contrast-checks"]["required"] for bg in bgs
                   if contrast(self.hex(fg), self.hex(bg)) < minimum)

    def repair(self):
        """If checks still fail after the step-by-step fixes (two checks pulling a color in opposite directions),
        try nearby shades of the colors involved, in both directions, and keep whatever fails least."""
        for _ in range(4):
            now = self.failing()
            if not now:
                return
            roles = set()
            for fg, bgs, minimum, fix in ROLES["contrast-checks"]["required"]:
                for bg in bgs:
                    if contrast(self.hex(fg), self.hex(bg)) < minimum:
                        roles.add(fg if fix == "fg" else self.base_of(bg))
            best = (now, None, None)
            for role in roles:
                r = self.roles.get(role)
                if not r or "hex" in r or "relative" in r:
                    continue
                start = r["step"]
                for d in (-1, 1, -2, 2, -3, 3):  # smallest change first: the brand color moves as little as possible
                    if 0 <= start + d < len(STEPS):
                        r["step"] = start + d
                        n = self.failing()
                        if n < best[0]:
                            best = (n, role, start + d)
                r["step"] = start
            if best[1] is None:
                self.failing()
                return
            r = self.roles[best[1]]
            before = self.hex(best[1])
            r["step"] = best[2]
            self.failing()
            self.fixes.append(f"`{best[1]}` {before} → {self.hex(best[1])} (step {STEPS[best[2]]}, chosen so every check passes)")

    def run_checks(self):
        for _ in range(40):
            # When a fill moves (e.g. a lighter primary in dark mode), re-pick the text on it: white or near-black,
            # whichever reads better now. Otherwise the two checks fight and the fill bounces back and forth.
            for key, fills in self.autos:
                self.choose_on(key, fills)
            changed = False
            for fg, bgs, minimum, fix in ROLES["contrast-checks"]["required"]:
                for bg in bgs:
                    if contrast(self.hex(fg), self.hex(bg)) >= minimum:
                        continue
                    if fix == "fg":
                        changed |= self.move(fg, lum(self.hex(fg)) < lum(self.hex(bg)))
                    else:  # move the fill (its hover/pressed follow) away from the text color
                        toward_dark = lum(self.hex(fg)) > lum(self.hex(bg))
                        changed |= self.move(self.base_of(bg), toward_dark)
                    break
            if not changed:
                break
        self.repair()
        results, fails, warns = [], [], []
        for fg, bgs, minimum, _ in ROLES["contrast-checks"]["required"]:
            for bg in bgs:
                c = contrast(self.hex(fg), self.hex(bg))
                results.append((fg, bg, c, minimum))
                if c < minimum:
                    fails.append(f"`{fg}` on `{bg}`: {c:.2f} (needs {minimum})")
        for fg, bgs, minimum, why in ROLES["contrast-checks"]["recommended"]:
            for bg in bgs:
                c = contrast(self.hex(fg), self.hex(bg))
                if c < minimum:
                    warns.append(f"`{fg}` on `{bg}`: {c:.2f} — {why}")
        return results, fails, warns

    def dtcg(self):
        tree = {"$description": f"{self.pal['$description']} · {self.mode}. Generated by scripts/build_themes.py — edit tokens/semantic/roles.json."}
        for role in self.roles:
            g, n = role.split(".", 1)
            tree.setdefault("color", {}).setdefault(g, {})[n] = {"$type": "color", "$value": self.ref(role)}
        return tree

    def resolved(self):
        return {role: self.hex(role) for role in self.roles}


def shared(platform):
    tree = {"type": {}, "space": {}}
    for name, t in ROLES["type"].items():
        if name.startswith("_"):
            continue
        fam = {"display": "{font-family.display}", "text": "{font-family.text}", "mono": "{font-family.mono}"}[t["family"]]
        tree["type"][name] = {"$type": "typography", "$value": {
            "fontFamily": fam,
            "fontSize": "{font-size." + platform + "." + str(t["size"]) + "}",
            "fontWeight": "{font-weight." + t["weight"] + "}",
            "lineHeight": "{line-height." + t["line-height"] + "}",
            "letterSpacing": "{letter-spacing." + t["letter-spacing"] + "}"}}
    for group, sizes in ROLES["space"].items():
        if group.startswith("_"):
            continue
        tree["space"][group] = {k: {"$type": "dimension", "$value": "{" + v + "}"} for k, v in sizes.items()}
    return tree


def main():
    OUT.mkdir(exist_ok=True)
    report = ["# Contrast report", "",
              "*Generated by `scripts/build_themes.py`. 4.5 = any text (WCAG AA), 3 = large text, icons and outlines.*", ""]
    preview = {}
    total_fail = 0
    for pid in [k for k in PRIM if not k.startswith("$") and k not in ("feedback", "white", "dataviz")]:
        for mode in MODES:
            t = Theme(pid, mode)
            results, fails, warns = t.run_checks()
            total_fail += len(fails)
            (OUT / f"{pid}.{mode}.json").write_text(json.dumps(t.dtcg(), indent=2) + "\n")
            preview.setdefault(pid, {"name": PRIM[pid]["$description"]})[mode] = {
                "colors": t.resolved(), "fixes": t.fixes, "fails": fails, "warns": warns, "notes": t.notes,
                "checks": [[f, b, round(c, 2), m] for f, b, c, m in results]}
            passed = sum(1 for *_, c, m in results if c >= m)
            report += [f"## {PRIM[pid]['$description']} · {mode}",
                       f"**{passed}/{len(results)} checks pass.**", ""]
            for label, items in (("Notes", t.notes), ("Fixed automatically", t.fixes), ("Still failing", fails), ("Worth a look", warns)):
                if items:
                    report += [f"**{label}**", *[f"- {i}" for i in items], ""]
    for platform in ("desktop", "mobile"):
        (OUT / f"shared.{platform}.json").write_text(json.dumps(shared(platform), indent=2) + "\n")
    (OUT / "contrast-report.md").write_text("\n".join(report) + "\n")

    # preview page
    tokens = {}
    for f in sorted((ROOT / "tokens/primitives").glob("*.json")) + sorted((ROOT / "tokens/options").glob("*.json")):
        for k, v in json.loads(f.read_text()).items():
            tokens[k] = v
    tokens.pop("color", None)
    page = (ROOT / "scripts/templates/themes-template.html").read_text()
    page = page.replace("/*__THEMES__*/{}", json.dumps(preview)).replace("/*__TOKENS__*/{}", json.dumps(tokens)).replace("/*__TYPE__*/{}", json.dumps(ROLES["type"]))
    (ROOT / "tokens/preview/themes.html").write_text(page)
    print(f"Built {len(preview) * 2} themes, {total_fail} failing checks left. Report: tokens/themes/contrast-report.md")


if __name__ == "__main__":
    main()
