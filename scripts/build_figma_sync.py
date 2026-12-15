#!/usr/bin/env python3
"""Write the JavaScript that syncs our tokens into Figma Variables.

Run from the project root:
  python3 scripts/build_figma_sync.py primitives
  python3 scripts/build_figma_sync.py theme violet-dusk light [round]

Writes tokens/figma/<part>.js. Claude sends that file's code to Figma
through the Figma connection (use_figma). The code is safe to run again:
it finds variables by name and updates them instead of duplicating.

Why one theme at a time: the free Figma plan allows one mode per
collection, so the "Theme" collection holds one palette + mode, and this
script repoints it when you want to see another theme.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "tokens/figma"


def load(p):
    return json.loads((ROOT / p).read_text())


def walk(node, path=()):
    """Yield (path, token) for every token in a DTCG tree."""
    if isinstance(node, dict) and "$value" in node:
        yield path, node
        return
    if isinstance(node, dict):
        for k, v in node.items():
            if not k.startswith("$") and not k.startswith("_"):
                yield from walk(v, path + (k,))


def num(v):
    return float(str(v).replace("px", "").replace("em", ""))


# Where each group shows up in Figma's pickers (so text colors never clutter the border picker, etc.)
COLOR_SCOPES = {
    "background": ["FRAME_FILL", "SHAPE_FILL"],
    "text": ["TEXT_FILL", "SHAPE_FILL"],      # SHAPE_FILL so icons can use text colors
    "border": ["STROKE_COLOR"],
}


def primitives():
    color = load("tokens/primitives/color.json")["color"]
    layout = load("tokens/primitives/layout.json")
    shape = load("tokens/primitives/shape.json")
    typo = load("tokens/primitives/typography.json")
    # compact: {palette: {scale: [11 hexes, 50→950]}}; the Figma code expands the names
    colors = {}
    for path, tok in walk(color):
        if len(path) < 3:
            continue  # color.white is added separately
        colors.setdefault(path[0], {}).setdefault(path[1], []).append(tok["$value"][1:])
    numbers = []  # [name, value, scopes]
    for path, tok in walk(layout["space"]):
        numbers.append(["space/" + path[-1], num(tok["$value"]), []])
    for path, tok in walk(shape["radius"]):
        numbers.append(["radius/" + path[-1], num(tok["$value"]), []])
    for path, tok in walk(shape["blur"]):
        numbers.append(["blur/" + path[-1], num(tok["$value"]), ["EFFECT_FLOAT"]])
    for path, tok in walk(layout["border-width"]):
        numbers.append(["border-width/" + path[-1], num(tok["$value"]), ["STROKE_FLOAT"]])
    for path, tok in walk(layout["opacity"]):
        numbers.append(["opacity/" + path[-1], round(tok["$value"] * 100, 2), ["OPACITY"]])
    for path, tok in walk(layout["size"]):
        numbers.append(["size/" + "/".join(path), num(tok["$value"]), ["WIDTH_HEIGHT"]])
    for path, tok in walk(typo["font-size"]):
        numbers.append(["font-size/" + "/".join(path), num(tok["$value"]), ["FONT_SIZE"]])
    for path, tok in walk(typo["font-weight"]):
        numbers.append(["font-weight/" + path[-1], tok["$value"], ["FONT_WEIGHT"]])
    numbers.append(["focus-ring/width", 3.0, ["STROKE_FLOAT"]])
    numbers.append(["focus-ring/offset", 2.0, []])
    strings = [["font-family/" + path[-1], tok["$value"][0], ["FONT_FAMILY"]]
               for path, tok in walk(typo["font-family"])]
    return {"collection": "Primitives", "mode": "Value", "colors": colors, "numbers": numbers, "strings": strings}


def theme(palette, mode, roundness="round"):
    t = load(f"tokens/themes/{palette}.{mode}.json")
    pal_name = load("tokens/primitives/color.json")["color"][palette]["$description"]
    colors = []  # [role name, primitive name, scopes, css var]
    for path, tok in walk(t["color"]):
        ref = tok["$value"].strip("{}").replace(".", "/")  # color/violet-dusk/primary/600
        group, name = path[0], "/".join(path[1:])
        colors.append([f"{group}/{name}", ref, COLOR_SCOPES[group],
                       "var(--color-" + "-".join(path) + ")"])
    roles = load("tokens/semantic/roles.json")
    numbers = []  # [role name, primitive name, scopes, css var]
    for group, sizes in roles["space"].items():
        if group.startswith("_"):
            continue
        for k, ref in sizes.items():
            numbers.append([f"space/{group}/{k}", ref.replace(".", "/"), ["GAP"], f"var(--space-{group}-{k})"])
    rnd = load("tokens/options/roundness.json")["roundness"][roundness]
    for k, tok in rnd.items():
        if k.startswith("$"):
            continue
        numbers.append([f"radius/{k}", tok["$value"].strip("{}").replace(".", "/"), ["CORNER_RADIUS"], f"var(--radius-{k})"])
    return {"collection": "Theme", "mode": f"{pal_name} · {mode.title()} · {roundness.title()}",
            "colors": colors, "numbers": numbers, "primitives": "Primitives"}


JS_PRIMITIVES = r"""
const P = __DATA__;
const hex = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255 });
const cols = await figma.variables.getLocalVariableCollectionsAsync();
let col = cols.find(c => c.name === P.collection) || figma.variables.createVariableCollection(P.collection);
if (col.modes[0].name !== P.mode) col.renameMode(col.modes[0].modeId, P.mode);
const mode = col.modes[0].modeId;
const existing = new Map((await figma.variables.getLocalVariablesAsync()).filter(v => v.variableCollectionId === col.id).map(v => [v.name, v]));
let created = 0, updated = 0;
function upsert(name, type, value, scopes) {
  let v = existing.get(name);
  if (!v) { v = figma.variables.createVariable(name, col, type); created++; } else updated++;
  v.setValueForMode(mode, value);
  v.scopes = scopes;
  v.hiddenFromPublishing = scopes.length === 0;
  return v;
}
const STEPS = [50,100,200,300,400,500,600,700,800,900,950];
upsert('color/white', 'COLOR', hex('#FFFFFF'), []);
for (const [pal, scales] of Object.entries(P.colors))
  for (const [scale, hexes] of Object.entries(scales))
    hexes.forEach((h, i) => upsert(`color/${pal}/${scale}/${STEPS[i]}`, 'COLOR', hex('#' + h), []));
for (const [n, val, sc] of P.numbers) upsert(n, 'FLOAT', val, sc);
for (const [n, val, sc] of P.strings) upsert(n, 'STRING', val, sc);
return { collectionId: col.id, created, updated, total: col.variableIds.length };
"""

JS_THEME = r"""
const T = __DATA__;
const all = await figma.variables.getLocalVariablesAsync();
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const prim = cols.find(c => c.name === T.primitives);
if (!prim) throw new Error('Run the primitives sync first');
const primVars = new Map(all.filter(v => v.variableCollectionId === prim.id).map(v => [v.name, v]));
let col = cols.find(c => c.name === T.collection) || figma.variables.createVariableCollection(T.collection);
col.renameMode(col.modes[0].modeId, T.mode);
const mode = col.modes[0].modeId;
const existing = new Map(all.filter(v => v.variableCollectionId === col.id).map(v => [v.name, v]));
let created = 0, updated = 0; const missing = [];
function upsert(name, type, primName, scopes, css) {
  const p = primVars.get(primName);
  if (!p) { missing.push(name + ' -> ' + primName); return; }
  let v = existing.get(name);
  if (!v) { v = figma.variables.createVariable(name, col, type); created++; } else updated++;
  v.setValueForMode(mode, { type: 'VARIABLE_ALIAS', id: p.id });
  v.scopes = scopes;
  v.setVariableCodeSyntax('WEB', css);
}
for (const [n, p, sc, css] of T.colors) upsert('color/' + n, 'COLOR', p, sc, css);
for (const [n, p, sc, css] of T.numbers) upsert(n, 'FLOAT', p, sc, css);
return { collectionId: col.id, mode: T.mode, created, updated, missing, total: col.variableIds.length };
"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    part = sys.argv[1] if len(sys.argv) > 1 else "primitives"
    if part == "primitives":
        js = JS_PRIMITIVES.replace("__DATA__", json.dumps(primitives(), separators=(",", ":")))
        name = "primitives"
    else:
        args = sys.argv[2:] + ["violet-dusk", "light", "round"][len(sys.argv[2:]):]
        js = JS_THEME.replace("__DATA__", json.dumps(theme(*args[:3]), separators=(",", ":")))
        name = "theme"
    out = OUT / f"{name}.js"
    out.write_text(js.strip() + "\n")
    print(f"Wrote {out.relative_to(ROOT)} ({len(js):,} characters)")


if __name__ == "__main__":
    main()
