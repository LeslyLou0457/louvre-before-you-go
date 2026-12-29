# Source for the stroopwafel progress bar (Netherlands; the Rijksmuseum, and the Van Gogh
# Museum after it), from the mockup approved by the product owner on 29 Dec 2026
# (project files, design/rijksmuseum/stroopwafel.py). Same frame as the other foods:
# viewBox 1000x100, drawn eaten from its right end in sheet coordinates, mirrored on screen.
# A fanned row of overlapping stroopwafels (top view: waffle grid, caramel peeping at the rim)
# and, at the far end, the last one warming on a coffee cup, as the Dutch eat them.
# Bite edge = the baguette v1 bite (shared via foods_src.py). Hand-typed SVG, no AI images.
import math, random, os, sys
HERE_SW = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(HERE_SW, "foods_src.py")).read().split("# ---------- hot dog")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))", f"HERE={HERE_SW!r}"), ns)
BITE, LINE, CRUMBS, x_for, filt, smooth, INK = ns["BITE"], ns["LINE"], ns["CRUMBS"], ns["x_for"], ns["filt"], ns["smooth"], ns["INK"]
R0 = 42          # waffle radius
CX = [170 + i * 56 for i in range(15)]   # 170 ... 954
DIP = {2: "choc", 5: "sprinkle", 8: "choc", 11: "white", 13: "sprinkle"}
def waffle(cx, cy, i, uid, r0=None):
    q = random.Random(i + 5)
    R0 = r0 or (42 * q.uniform(.9, 1.04))
    pts = [(cx + R0 * math.cos(a) * (1 + q.uniform(-.025, .025)), cy + R0 * .96 * math.sin(a) * (1 + q.uniform(-.025, .025))) for a in [2 * math.pi * j / 12 for j in range(12)]]
    d = smooth(pts)
    s = f'<g transform="rotate({q.uniform(-8,8):.1f} {cx} {cy})">'
    s += f'<ellipse cx="{cx+1}" cy="{cy+4}" rx="{R0+1}" ry="{R0*.96}" fill="#8A4E1C"/>'          # caramel layer + bottom wafer
    s += f'<path d="{d}" fill="url(#wf{uid})"/>'
    s += f'<clipPath id="c{uid}{i}"><path d="{d}"/></clipPath><g clip-path="url(#c{uid}{i})">'
    for k in range(-6, 7):
        o = k * 12
        s += f'<line x1="{cx+o-40}" y1="{cy-40}" x2="{cx+o+40}" y2="{cy+40}" stroke="#A86A28" stroke-width="2.8"/>'
        s += f'<line x1="{cx+o+40}" y1="{cy-40}" x2="{cx+o-40}" y2="{cy+40}" stroke="#A86A28" stroke-width="2.8"/>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{R0-4}" fill="none" stroke="#C98B44" stroke-width="3" opacity=".7"/></g>'
    kind = DIP.get(i)
    if kind in ("choc", "white", "sprinkle"):
        col = "#5a3020" if kind != "white" else "#f4ecdc"
        s += f'<g clip-path="url(#c{uid}{i})"><path d="M{cx-50},{cy+4} q12,-6 24,0 t24,0 t24,0 t24,0 V{cy+50} H{cx-50}Z" fill="{col}"/>'
        if kind == "sprinkle":
            for k in range(14):
                a, b = q.uniform(-30, 30), q.uniform(10, 30)
                s += f'<rect x="{cx+a:.1f}" y="{cy+b:.1f}" width="6" height="2.4" rx="1.2" fill="{q.choice(("#ef7d1a","#f6f4ee","#d8402e","#2a4fa0"))}" transform="rotate({q.uniform(0,180):.0f} {cx+a:.1f} {cy+b:.1f})"/>'
        s += '</g>'
    s += f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2.2"/>'
    s += f'<path d="M{cx-R0*.55:.1f},{cy+R0*.86:.1f} Q{cx:.1f},{cy+R0*1.12:.1f} {cx+R0*.6:.1f},{cy+R0*.84:.1f}" fill="none" stroke="#5E3010" stroke-width="2" opacity=".8"/>'
    return s + '</g>'
def cup():
    return (f'<ellipse cx="42" cy="97" rx="40" ry="4" fill="#f6f4ee" stroke="{INK}" stroke-width="1.6"/><path d="M14,97 q6,-3 12,0 M34,97 q6,-3 12,0 M54,97 q6,-3 12,0" stroke="#2a4fa0" stroke-width="1.4" fill="none"/>'
            f'<path d="M6,58 L74,58 L68,96 L14,96Z" fill="#F4F1EA" stroke="{INK}" stroke-width="2.2"/>'
            f'<path d="M14,70 L68,70 M16,80 L66,80" stroke="#2A4FB0" stroke-width="3" opacity=".85"/>'
            f'<path d="M74,64 q14,2 10,14 q-3,8 -12,8" fill="none" stroke="{INK}" stroke-width="2.6"/>'
            f'<path d="M24,40 q-6,-8 0,-16 M40,40 q-6,-8 0,-16" fill="none" stroke="#8a857c" stroke-width="2" stroke-linecap="round" opacity=".7"/>')
def parts(uid):
    """The pieces the app puts together: the waffles (inside the bite clip) and the cup with its warming waffle (never eaten)."""
    ws = "".join(waffle(cx, 50, i, uid) for i, cx in reversed(list(enumerate(CX))))
    cupw = cup() + f'<g transform="translate(0 -22) scale(1 .55) translate(0 40)">{waffle(44, 50, 99, uid+"t")}</g>'
    return ws, cupw
def stroopwafel(p, uid):
    X = x_for(p); show = 0 if p <= 0 else 1
    ws = "".join(waffle(cx, 50, i, uid) for i, cx in reversed(list(enumerate(CX))))
    top = waffle(40, 50, 99, uid).replace(f'cy="54"', 'cy="54"')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,83,3)}
<radialGradient id="wf{uid}" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="#EFC27A"/><stop offset=".65" stop-color="#D9A04E"/><stop offset="1" stop-color="#B8782F"/></radialGradient>
<clipPath id="bite{uid}"><path transform="translate({X:.1f} 0)" d="{BITE}"/></clipPath></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})">{cup()}<g transform="translate(0 -22) scale(1 .55) translate(0 40)">{waffle(44, 50, 99, uid+"t")}</g>
<g clip-path="url(#bite{uid})">{ws}</g>
<g transform="translate({X:.1f} 0)" opacity="{show}">{CRUMBS.replace("#", "#") }</g></g></g></svg>'''
