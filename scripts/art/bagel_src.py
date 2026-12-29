# Source for the bagel progress bar (USA, New York; The Met), from the mockup approved by the
# product owner on 29 Dec 2026 (project files, design/met/bagel.py). Same frame as the other
# foods: viewBox 1000x100, drawn eaten from its right end in sheet coordinates, mirrored on screen.
# A row of overlapping New York bagels seen from above, each a different kind (plain glossy,
# sesame, poppy, everything, salt, cinnamon raisin), and at the far end a sliced bagel with a
# schmear of cream cheese and lox on deli paper, beside a blue-and-white paper coffee cup.
# Bite edge = the baguette v1 bite (shared via foods_src.py). Hand-typed SVG, no AI images.
import math, random, os, sys
HERE_BG = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(HERE_BG, "foods_src.py")).read().split("# ---------- hot dog")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))", f"HERE={HERE_BG!r}"), ns)
BITE, LINE, CRUMBS, x_for, filt, smooth, INK = ns["BITE"], ns["LINE"], ns["CRUMBS"], ns["x_for"], ns["filt"], ns["smooth"], ns["INK"]
CX = [190 + i * 54 for i in range(15)]          # 190 ... 946
KINDS = ["sesame", "plain", "poppy", "everything", "salt", "sesame", "raisin", "poppy", "plain", "everything", "sesame", "salt", "poppy", "raisin", "everything"]
DOUGH = {"plain": ("#E9B56A", "#B8742E"), "sesame": ("#E7B064", "#B06C2A"), "poppy": ("#E2AA5E", "#A9682B"),
         "everything": ("#DFA65B", "#A4632A"), "salt": ("#EBBB72", "#B97832"), "raisin": ("#D9A36A", "#9E6234")}
def bagel(cx, cy, i, uid, kind):
    q = random.Random(i * 7 + 3)
    R0 = 40 * q.uniform(.93, 1.05); hole = R0 * q.uniform(.24, .3)
    pts = [(cx + R0 * math.cos(a) * (1 + q.uniform(-.04, .04)), cy + R0 * .94 * math.sin(a) * (1 + q.uniform(-.04, .04))) for a in [2 * math.pi * j / 12 for j in range(12)]]
    d = smooth(pts); hx, hy = cx + q.uniform(-3, 3), cy + q.uniform(-3, 3)
    hp = smooth([(hx + hole * math.cos(a) * (1 + q.uniform(-.12, .12)), hy + hole * .9 * math.sin(a) * (1 + q.uniform(-.12, .12))) for a in [2 * math.pi * j / 8 for j in range(8)]])
    lt, dk = DOUGH[kind]
    s = f'<g><ellipse cx="{cx+2}" cy="{cy+5}" rx="{R0}" ry="{R0*.9}" fill="#7a4a1e" opacity=".55"/>'
    s += f'<path d="{d}" fill="url(#bg{uid}{kind})"/>'
    s += f'<path d="{hp}" fill="#F4ECDB"/><path d="{hp}" fill="none" stroke="{dk}" stroke-width="5" opacity=".75"/>'
    # glossy highlight crescent
    s += f'<path d="M{cx-R0*.62:.1f},{cy-R0*.28:.1f} Q{cx-R0*.3:.1f},{cy-R0*.78:.1f} {cx+R0*.28:.1f},{cy-R0*.7:.1f}" fill="none" stroke="#FBE6B8" stroke-width="5" stroke-linecap="round" opacity=".7"/>'
    s += f'<clipPath id="c{uid}{i}"><path d="{d}"/></clipPath><g clip-path="url(#c{uid}{i})">'
    def seeds(n, cols, w=4.2, h=2.2):
        out = ""
        for _ in range(n):
            a = q.uniform(0, 2 * math.pi); rr = q.uniform(hole + 6, R0 - 4)
            x, y = cx + rr * math.cos(a), cy + rr * .92 * math.sin(a)
            out += f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{w}" ry="{h}" fill="{q.choice(cols)}" transform="rotate({q.uniform(0,180):.0f} {x:.1f} {y:.1f})"/>'
        return out
    if kind == "sesame": s += seeds(34, ("#FBF3DC", "#F2E2B8"))
    elif kind == "poppy": s += seeds(70, ("#2b2622", "#3d3632"), 1.9, 1.5)
    elif kind == "everything": s += seeds(22, ("#FBF3DC",)) + seeds(30, ("#2b2622",), 1.9, 1.5) + seeds(10, ("#C98A3A", "#E8D7A6"), 3.4, 2.4)
    elif kind == "salt":
        for _ in range(16):
            a = q.uniform(0, 2 * math.pi); rr = q.uniform(hole + 6, R0 - 5); x, y = cx + rr * math.cos(a), cy + rr * .92 * math.sin(a)
            s += f'<rect x="{x-2.2:.1f}" y="{y-2.2:.1f}" width="4.4" height="4.4" fill="#FFFFFF" stroke="#d9d4cb" stroke-width=".6" transform="rotate({q.uniform(0,90):.0f} {x:.1f} {y:.1f})"/>'
    elif kind == "raisin":
        s += seeds(9, ("#4a2230", "#5c2a36"), 4, 3)
        s += f'<path d="M{cx-R0:.1f},{cy+4} q{R0*.5:.1f},-14 {R0:.1f},-4 t{R0:.1f},6" fill="none" stroke="#8a5328" stroke-width="3" opacity=".5"/>'
    s += '</g>'
    s += f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2.2"/><path d="{hp}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    return s + '</g>'
def cup():
    """A blue-and-white paper coffee cup with a key pattern, as at New York delis (decoration, no text)."""
    key = "".join(f'<path d="M{10+k*12},76 v-6 h8 v4 h-4" fill="none" stroke="#F6F3EC" stroke-width="1.6"/>' for k in range(5))
    return (f'<path d="M8,30 L74,30 L68,96 L14,96Z" fill="#2357A8" stroke="{INK}" stroke-width="2.2"/>'
            f'<rect x="10" y="66" width="62" height="14" fill="#1A4389"/>{key}'
            f'<ellipse cx="41" cy="48" rx="14" ry="9" fill="#F6F3EC" stroke="#E3C25A" stroke-width="2"/><path d="M35,48 q6,-6 12,0" stroke="#2357A8" stroke-width="1.6" fill="none"/>'
            f'<rect x="4" y="22" width="74" height="10" rx="3" fill="#F6F3EC" stroke="{INK}" stroke-width="2"/>'
            f'<path d="M30,16 q-6,-8 0,-14 M48,16 q-6,-8 0,-14" fill="none" stroke="#8a857c" stroke-width="2" stroke-linecap="round" opacity=".7"/>')
def lox(uid):
    """The last one: a halved bagel, cream cheese and lox, capers, on deli paper."""
    return (f'<path d="M88,94 L160,92 L176,100 L80,100Z" fill="#F4EEDC" stroke="{INK}" stroke-width="1.4"/>'
            f'<g transform="translate(128 54)"><ellipse rx="40" ry="38" fill="#E3AC62" stroke="{INK}" stroke-width="2.2"/>'
            f'<ellipse rx="34" ry="32" fill="#FBF8F0" stroke="#E9E1CC" stroke-width="2"/>'
            f'<path d="M-30,-6 q10,-14 24,-6 q10,-16 26,-2 q8,8 -4,16 q-14,10 -24,2 q-12,6 -22,-10Z" fill="#F08A5D" stroke="#C9603A" stroke-width="1.4"/>'
            f'<path d="M-20,-4 q8,-6 16,0 M2,-8 q8,-6 14,2" stroke="#FFD0B4" stroke-width="1.6" fill="none"/>'
            f'<circle cx="-8" cy="12" r="2.6" fill="#5E7A34"/><circle cx="8" cy="8" r="2.6" fill="#5E7A34"/><circle cx="14" cy="18" r="2.4" fill="#5E7A34"/>'
            f'<path d="M-14,18 q6,4 10,-2" stroke="#7d5aa0" stroke-width="2" fill="none"/>'
            f'<ellipse rx="9" ry="8" fill="#F4ECDB" opacity="0"/></g>')
def bagelbar(p, uid):
    X = x_for(p); show = 0 if p <= 0 else 1
    grads = "".join(f'<radialGradient id="bg{uid}{k}" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="{lt}"/><stop offset=".7" stop-color="{dk}"/><stop offset="1" stop-color="#8A5122"/></radialGradient>' for k, (lt, dk) in DOUGH.items())
    bs = "".join(bagel(cx, 50, i, uid, KINDS[i]) for i, cx in reversed(list(enumerate(CX))))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,61,3)}{grads}
<clipPath id="bite{uid}"><path transform="translate({X:.1f} 0)" d="{BITE}"/></clipPath></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})">{cup()}{lox(uid)}
<g clip-path="url(#bite{uid})">{bs}</g>
<path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="{INK}" stroke-width="2.2" opacity="{show}"/>
<g transform="translate({X:.1f} 0)" opacity="{show}">{CRUMBS}</g></g></g></svg>'''
def parts(uid):
    """The pieces the app puts together: gradient defs, the bagels (inside the bite clip), and the cup and lox bagel at the end (never eaten)."""
    grads = "".join(f'<radialGradient id="bg{uid}{k}" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="{lt}"/><stop offset=".7" stop-color="{dk}"/><stop offset="1" stop-color="#8A5122"/></radialGradient>' for k, (lt, dk) in DOUGH.items())
    bs = "".join(bagel(cx, 50, i, uid, KINDS[i]) for i, cx in reversed(list(enumerate(CX))))
    return grads, bs, cup() + lox(uid)
