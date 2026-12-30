# Source for the cream tea progress bar (United Kingdom; the British Museum), from the mockup approved by
# the product owner on 29 Dec 2026 (project files, design/british-museum/sconebar.py; "Approve list, cream
# tea bar", then "Approve, build it" to the mockups). Same frame as the other foods: viewBox 1000x100,
# drawn eaten from its right end in sheet coordinates, mirrored on screen.
# A row of split scones seen from the side, each topped with jam and clotted cream; some are jam-first, some
# cream-first (both ways people eat them), a few with a strawberry. At the far end: a teapot, a cup of tea on a
# saucer and a little pot of jam, never eaten. Bite edge = the baguette v1 bite (shared via foods_src.py).
# Hand-typed SVG, no AI images.
import math, random, os, sys
HERE_CT = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(HERE_CT, "foods_src.py")).read().split("# ---------- hot dog")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))", f"HERE={HERE_CT!r}"), ns)
BITE, LINE, CRUMBS, x_for, filt, smooth, INK = ns["BITE"], ns["LINE"], ns["CRUMBS"], ns["x_for"], ns["filt"], ns["smooth"], ns["INK"]
CX = [250 + i * 50 for i in range(15)]          # 250 ... 950
ORDER = ["jam", "cream", "jam", "jam", "cream", "jam", "cream", "jam", "jam", "cream", "jam", "cream", "jam", "cream", "jam"]
BERRY = {2, 6, 10, 13}
def scone(cx, i, uid):
    q = random.Random(i * 11 + 2)
    w = 44 * q.uniform(.94, 1.06); base = 92
    lo = f'M{cx-w/2:.1f},{base} q-3,-14 2,-24 H{cx+w/2-2:.1f} q5,10 2,24Z'                       # bottom half
    s = f'<g transform="rotate({q.uniform(-3,3):.1f} {cx} {base})"><ellipse cx="{cx+2}" cy="{base+2}" rx="{w/2+2:.1f}" ry="3" fill="#7a4a1e" opacity=".35"/>'
    s += f'<path d="{lo}" fill="url(#sc{uid})" stroke="{INK}" stroke-width="2"/>'
    s += f'<path d="M{cx-w/2+3:.1f},{base-20} H{cx+w/2-3:.1f}" stroke="#f3dcae" stroke-width="5" stroke-linecap="round" opacity=".8"/>'   # fluffy crumb face
    for k in range(5):
        x = cx - w / 2 + 6 + k * (w - 12) / 4
        s += f'<circle cx="{x:.1f}" cy="{base-21+q.uniform(-1,1):.1f}" r="1.2" fill="#d9b277"/>'
    jam = f'<path d="M{cx-w/2+2:.1f},{base-24} q{w*.25:.1f},-9 {w/2-2:.1f},-7 q{w*.25:.1f},-2 {w/2-2:.1f},7 q-6,6 -10,2 q-4,8 -9,1 q-5,6 -10,0 q-6,5 -10,-3Z" fill="#B3122E" stroke="{INK}" stroke-width="1.6"/><path d="M{cx-6:.1f},{base-30} q4,-2 8,0" stroke="#e46a7c" stroke-width="2" fill="none"/>'
    cream = f'<path d="M{cx-w/2+4:.1f},{base-26} q2,-12 {w*.25:.1f},-12 q4,-8 {w*.25-2:.1f},-4 q6,-6 {w*.25:.1f},2 q8,4 {w*.25-6:.1f},14 q-8,4 -14,0 q-8,5 -14,0 q-8,4 -12,0Z" fill="#FBF3DA" stroke="{INK}" stroke-width="1.6"/><path d="M{cx-4:.1f},{base-38} q6,-3 9,2" stroke="#ecd9a8" stroke-width="2" fill="none"/>'
    if ORDER[i] == "jam":
        s += jam.replace(f'{base-24}', f'{base-24}') + f'<g transform="translate(0 -6)">{cream}</g>'
    else:
        s += f'<g transform="translate(0 2)">{cream}</g>' + f'<g transform="translate(0 -12)">{jam}</g>'
    if i in BERRY:
        y = base - 48 if ORDER[i] == "jam" else base - 44
        s += f'<path d="M{cx-6},{y} q6,-10 12,0 q-2,10 -6,12 q-4,-2 -6,-12Z" fill="#d8283a" stroke="{INK}" stroke-width="1.2"/><path d="M{cx-4},{y-2} l4,-4 l4,4" stroke="#4f8a34" stroke-width="2" fill="none"/>'
        s += "".join(f'<circle cx="{cx+a}" cy="{y+b}" r=".8" fill="#f6e08a"/>' for a, b in ((-2, 3), (2, 2), (0, 6), (-3, 7), (3, 7)))
    return s + '</g>'
def teaset():
    """The far end: a teapot with a willow-blue band, a cup of tea on a saucer, a little jam pot with a spoon (decoration, no text)."""
    pot = (f'<g transform="translate(70 58)"><ellipse cx="0" cy="34" rx="44" ry="5" fill="#7a4a1e" opacity=".3"/>'
           f'<path d="M-34,6 q-4,30 14,34 h40 q18,-4 14,-34 q-6,-20 -34,-20 q-28,0 -34,20Z" fill="#F6F3EC" stroke="{INK}" stroke-width="2.2"/>'
           f'<path d="M-36,14 h72" stroke="#2A4FB0" stroke-width="5"/>' + "".join(f'<path d="M{-30+k*12},11 q3,4 6,0" stroke="#F6F3EC" stroke-width="1.4" fill="none"/>' for k in range(6)) +
           f'<path d="M34,4 q22,-6 22,-24 q-2,-4 -6,0 q-2,14 -16,14" fill="#F6F3EC" stroke="{INK}" stroke-width="2"/>'
           f'<path d="M-34,6 q-20,0 -18,16 q2,12 16,10" fill="none" stroke="{INK}" stroke-width="3"/>'
           f'<path d="M-16,-12 q16,-8 32,0" fill="#e7e2d6" stroke="{INK}" stroke-width="1.8"/><circle cx="0" cy="-18" r="4" fill="#2A4FB0" stroke="{INK}" stroke-width="1.2"/>'
           f'<path d="M50,-24 q-6,-8 0,-16 M58,-24 q-6,-8 0,-16" fill="none" stroke="#8a857c" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>')
    cup = (f'<g transform="translate(160 74)"><ellipse cx="0" cy="22" rx="30" ry="5" fill="#F6F3EC" stroke="{INK}" stroke-width="1.6"/>'
           f'<path d="M-20,0 h40 q-2,20 -20,20 q-18,0 -20,-20Z" fill="#F6F3EC" stroke="{INK}" stroke-width="2"/>'
           f'<ellipse cx="0" cy="1" rx="19" ry="3.6" fill="#a8652a" stroke="{INK}" stroke-width="1.2"/><path d="M-18,7 h36" stroke="#2A4FB0" stroke-width="2.4"/>'
           f'<path d="M20,4 q10,0 8,8 q-2,4 -10,4" fill="none" stroke="{INK}" stroke-width="2"/></g>')
    jar = (f'<g transform="translate(206 74)"><rect x="-10" y="2" width="20" height="20" rx="4" fill="#B3122E" stroke="{INK}" stroke-width="1.6"/>'
           f'<path d="M-12,2 h24 l-2,-6 h-20Z" fill="#F6F3EC" stroke="{INK}" stroke-width="1.2"/><path d="M-10,-4 q5,-3 10,0 q5,-3 10,0" stroke="#d8402e" stroke-width="1.2" fill="none"/>'
           f'<path d="M4,-4 L14,-24" stroke="#b9b09c" stroke-width="2.4"/><ellipse cx="15" cy="-26" rx="3" ry="4" fill="#d9d4cb" stroke="{INK}"/></g>')
    return pot + cup + jar
def sconebar(p, uid):
    X = x_for(p); show = 0 if p <= 0 else 1
    ss = "".join(scone(cx, i, uid) for i, cx in reversed(list(enumerate(CX))))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,71,3)}
<linearGradient id="sc{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B66C"/><stop offset=".6" stop-color="#D49A4E"/><stop offset="1" stop-color="#A8682A"/></linearGradient>
<clipPath id="bite{uid}"><path transform="translate({X:.1f} 0)" d="{BITE}"/></clipPath></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})">{teaset()}
<g clip-path="url(#bite{uid})">{ss}</g>
<path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="{INK}" stroke-width="2.2" opacity="{show}"/>
<g transform="translate({X:.1f} 0)" opacity="{show}">{CRUMBS}</g></g></g></svg>'''
def grad(uid):
    return f'<linearGradient id="sc{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B66C"/><stop offset=".6" stop-color="#D49A4E"/><stop offset="1" stop-color="#A8682A"/></linearGradient>'
def parts(uid):
    """The pieces the app puts together: the scone gradient, the scones (inside the bite clip), and the tea set at the end (never eaten)."""
    ss = "".join(scone(cx, i, uid) for i, cx in reversed(list(enumerate(CX))))
    return grad(uid), ss, teaset()
