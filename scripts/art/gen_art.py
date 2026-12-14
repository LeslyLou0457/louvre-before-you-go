# Generates src/doodles/art-data.ts from the approved design sources:
#  - artist heads v1 (project files design/heads-v1/*.svg) plus three new heads drawn here
#  - cats v1 (cats_src.py, from the cats review sheet)
#  - baguette v1 (baguette_src.py)
# Hand-typed SVG only. Run: python3 -I scripts/art/gen_art.py <heads-v1 dir> <out.ts>
import re, sys, json, os, random, math
HERE = os.path.dirname(os.path.abspath(__file__))
HEADS_DIR, OUT = sys.argv[1], sys.argv[2]

# ---- shared head geometry (copied from heads v1) ----
SH = "M62.9,182.9 C73.7,188.2 126.2,186.6 137.1,181.2 C148.1,175.8 139.5,155.7 128.7,150.5 C117.9,145.2 83.3,144.2 72.3,149.6 C61.4,155.0 52.1,177.6 62.9,182.9Z"
NECK = "M86.9,137.8 C91.2,132.3 108.0,132.9 112.4,138.6 C116.8,144.3 117.5,166.5 113.2,172.0 C108.9,177.5 91.0,177.0 86.6,171.3 C82.3,165.6 82.6,143.3 86.9,137.8Z"
FACE = "M132.2,104.1 C131.9,110.3 131.2,117.3 129.3,122.6 C127.5,127.8 124.9,131.5 121.0,135.4 C117.1,139.4 110.6,144.6 105.8,146.0 C100.9,147.5 96.0,145.6 91.9,144.1 C87.8,142.5 84.4,140.4 81.0,136.7 C77.6,133.1 73.6,127.8 71.3,122.1 C69.1,116.5 67.6,108.7 67.4,102.9 C67.3,97.0 68.7,92.1 70.7,87.0 C72.7,81.8 75.7,76.2 79.5,71.9 C83.2,67.7 88.4,63.1 93.2,61.7 C98.0,60.2 103.7,62.0 108.2,63.3 C112.6,64.7 116.2,65.9 119.9,69.7 C123.7,73.4 128.9,79.9 130.9,85.7 C132.9,91.4 132.4,98.0 132.2,104.1Z"
INKD = "#2A1C17"

def smooth(p):
    n=len(p); d=f"M{p[0][0]:.1f},{p[0][1]:.1f}"
    for i in range(n):
        p0=p[i-1];p1=p[i];p2=p[(i+1)%n];p3=p[(i+2)%n]
        c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6);c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        d+=f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d+"Z"
def blob(cx,cy,rx,ry,seed,j=.07,n=10,rot=0):
    r=random.Random(seed)
    return smooth([(cx+rx*(1+r.uniform(-j,j))*math.cos(2*math.pi*i/n+rot),cy+ry*(1+r.uniform(-j,j))*math.sin(2*math.pi*i/n+rot)) for i in range(n)])
def P(d,f,o=None): return f'<path d="{d}" fill="{f}"'+(f' opacity="{o}"' if o else "")+"/>"
def S(d,c,w=1.6,o=.7): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" opacity="{o}"/>'
def E(x,y,rx,ry,f): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}"/>'
def eyes(y=104,l=87,r=113,s=2.6,c=INKD): return E(l,y,s,round(s*1.08,2),c)+E(r,y,s,round(s*1.08,2),c)
def nose(y=115,c="#C98F74"): return E(101,y,1.5,1.62,c)
def mouth(y=127,c="#D8342A"): return E(100,y,2.3,2.48,c)

NEW = {}
# Théodore Géricault, after Alexandre-Marie Colin's portrait of him (1816, Musée des Beaux-Arts, Rouen):
# a big mop of auburn curls, long side whiskers, clean-shaven, pale; high white collar, dark coat.
g = P(SH,"#23252B") + P("M84,150 Q100,166 116,150 L112,140 Q100,148 88,140Z","#F4F0E8") + P(NECK,"#EFCDB6")
g += P(blob(100,80,46,30,3,.06),"#8A4A2E")
for i,(cx,cy,rr) in enumerate([(62,86,13),(70,66,14),(86,54,14),(104,50,15),(122,56,14),(136,70,13),(140,88,11),(58,104,10),(142,104,10)]):
    g += P(blob(cx,cy,rr,rr*.92,40+i,.12,8),"#8A4A2E")
g += P(FACE,"#F1CFB8")
g += P("M70,96 C66,108 68,124 76,134 C78,124 76,108 76,96Z","#8A4A2E")+P("M130,96 C134,108 132,124 124,134 C122,124 124,108 124,96Z","#8A4A2E")
g += P(blob(100,70,30,9,7,.1,8),"#8A4A2E")+P(blob(84,74,9,8,8,.15,7),"#8A4A2E")+P(blob(114,74,9,7,9,.15,7),"#8A4A2E")
for d in ["M70,70 q5,-6 10,0","M92,52 q5,-6 10,0","M116,56 q5,-6 10,0","M132,82 q5,-6 6,2"]: g += S(d,"#B4683F")
g += nose()
NEW["gericault"] = (g, eyes(), mouth())
# Paolo Veronese, after his presumed Self-Portrait (c. 1558-63, State Hermitage Museum, St Petersburg):
# dark short hair high on the brow, big full dark beard, black clothes with a small white collar.
g = P(SH,"#1B1918") + P("M86,150 Q100,160 114,150 L110,144 Q100,150 90,144Z","#F2EEE6") + P(NECK,"#D8A27D")
g += P(blob(100,84,36,30,11,.05),"#2A2422")
g += P(FACE,"#DDA982")
g += P("M70,90 C72,76 84,66 100,66 C116,66 128,76 130,90 C124,82 114,78 100,78 C86,78 76,82 70,90Z","#2A2422")
g += P("M66.5,110 C68,106 76,121 84,125 C92,129 108,129 116,125 C124,121 132,106 133.5,110 C136,124 134,146 126,158 C118,170 108,176 100,176 C92,176 82,170 74,158 C66,146 64,124 66.5,110Z","#2E2420")
g += P("M84,122 C88,118 112,118 116,122 C112,126 106,125 100,125 C94,125 88,126 84,122Z","#2E2420")
for d in ["M80,140 q2,10 6,18","M100,138 l0,26","M120,140 q-2,10 -6,18"]: g += S(d,"#4E403A",1.6,.7)
g += nose(114,"#B97E5C")
NEW["veronese"] = (g, eyes(), mouth(130,"#C8372D"))
# Baldassare Castiglione, after Raphael's portrait of him (c. 1514-15, Musée du Louvre, INV 611):
# huge soft black beret with a notch over a dark headcloth, big full brown beard, blue eyes,
# grey squirrel fur and black velvet, white shirt at the chest.
g = P("M50,186 C52,160 70,148 100,148 C130,148 148,160 150,186Z","#8F8A84")
g += P("M84,186 C86,166 92,152 100,150 C108,152 114,166 116,186Z","#1C1A1A")+P("M92,186 C94,170 97,160 100,158 C103,160 106,170 108,186Z","#F4F0E8")
g += P(NECK,"#EFC3A4")+P(FACE,"#F2C4A6")
g += P("M66,108 C68,104 76,120 86,124 C94,127 106,127 114,124 C124,120 132,104 134,108 C138,124 136,146 128,160 C120,172 110,178 100,178 C90,178 80,172 72,160 C64,146 62,124 66,108Z","#6B4A33")
g += P("M84,122 C88,117 112,117 116,122 C112,127 106,126 100,126 C94,126 88,127 84,122Z","#6B4A33")
for d in ["M82,138 q2,12 8,22","M100,136 l0,30","M118,138 q-2,12 -8,22"]: g += S(d,"#8E6447",1.6,.7)
g += P("M64,92 C64,80 80,72 100,72 C120,72 136,80 136,92 C124,86 112,84 100,84 C88,84 76,86 64,92Z","#2B2422")
g += P("M34,74 C30,56 50,36 76,32 C92,26 112,26 128,32 C152,38 170,52 166,70 C164,80 150,84 136,82 C122,78 112,72 100,74 C86,72 72,80 58,84 C46,86 36,82 34,74Z","#151213")
g += P("M118,30 L126,46 L134,32Z","#3A3533")+S("M50,66 Q100,54 152,64","#3A3533",2,.8)
g += nose(114,"#D89C80")
NEW["castiglione"] = (g, eyes(c="#2F4B6E",s=2.8), mouth(131,"#C8372D"))

def split_v1(name):
    s = open(f"{HEADS_DIR}/{name}.svg").read()
    inner = re.search(r'<g filter="[^"]+" clip-path="[^"]+">(.*?)</g>(?:<metadata|</svg>)', s, re.S).group(1)
    ell = re.findall(r'<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="([\d.]+)" ry="([\d.]+)" fill="([^"]+)"/>', inner)
    eyes_ = [e for e in ell if e[4] == INKD and float(e[2]) >= 2.5]
    mouth_ = [e for e in ell if float(e[2]) == 2.3 and float(e[1]) >= 120]
    assert len(eyes_) == 2 and len(mouth_) == 1, name
    for e in eyes_ + mouth_:
        inner = inner.replace('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s"/>' % e, "", 1)
    em = "".join(E(e[0],e[1],e[2],e[3],e[4]) for e in eyes_)
    m = mouth_[0]
    return inner, em, E(m[0],m[1],m[2],m[3],m[4])

HEADS = {}
for n in ["leonardo","delacroix","ingres","david","caravaggio","titian"]:
    HEADS[n] = split_v1(n)
HEADS.update(NEW)
def open_mouth(m):
    x,y,c = re.search(r'cx="([\d.]+)" cy="([\d.]+)".*fill="([^"]+)"', m).groups()
    return E(x,float(y)+1,3.4,4.2,c)+E(x,float(y)+1.8,2,2.6,"#5e1f1b")

# ---- cats ----
src = open(f"{HERE}/cats_src.py").read()
src = src.split("# ---------- bodies ----------")[0] + "\n" + src.split("# ---------- bodies ----------")[1].split("FILTER=")[0]
ns = {}; exec(src, ns)
INK = "#2A1C17"
# Lesly: the calico Pearl Earring cat. Eyes and mouth come out as separate layers; for 32 px the eyes,
# nose and pearl are drawn a little larger than on the review sheet.
les = ns["lesly_head"]()
les_face = ns["face"](ey=114, nose="#e58a96")
les_body = les.replace(les_face, "")
les_eyes = ns["E"](78,114,5.5,7,INK)+ns["E"](122,114,5.5,7,INK)
les_nose = ns["P"]("M93,127 Q100,123 107,127 Q101,135 100,135 Q99,135 93,127Z","#e58a96")
les_mouth = ns["S"]("M92,142 Q96,147 100,141 Q104,147 108,142","#c8372d",3.4)
les_mouth_open = ns["E"](100,144,5,5.5,"#c8372d")+ns["E"](100,145,3,3.4,"#5e1f1b")
les_body = les_body.replace('<ellipse cx="46" cy="150" rx="8" ry="9"', '<ellipse cx="46" cy="150" rx="10" ry="11"')
HEADS["guide"] = (les_body+les_nose, les_eyes, les_mouth)
lulu_head = ns["lulu_head"]() + ns["lulu_beret"]()
# Lulu biting the bar: her head, mouth open on the crust (the open mouth replaces the closed one).
lulu_bite = lulu_head.replace(ns["S"]("M93,139 Q97,143 100,138 Q103,143 107,139","#c8372d",2.6), ns["E"](100,142,9,7,"#7a2a22")+ns["E"](100,139,7,2.5,"#fbfaf6"))
lulu_belly = ns["lulu_body"](True)+"<g transform='translate(0,14)'>"+ns["lulu_head"]().replace(ns["face"](iris="#7fb0d8",ey=112),ns["face"](eye="squint",ey=112))+ns["lulu_beret"]()+"</g>"
crumbs = "".join(ns["E"](x,y,r,r*.8,c) for x,y,r,c in [(30,236,3,"#E8B66A"),(176,238,2.4,"#C9762A"),(186,230,2,"#E8B66A")])
lulu_belly += crumbs
# TT, paws raised to hold up the countdown sign above him, yellow bow tie at the neck.
fur="#9c8f80"
tt = (ns["S"]("M66,178 C30,160 14,90 26,30", fur, 15, 1) + ns["S"]("M134,178 C170,160 186,90 174,30", fur, 15, 1)
      + ns["E"](26,24,12,10,"#f4efe6")+ns["E"](174,24,12,10,"#f4efe6")
      + ns["tt_body"]() + ns["tt_head"]() + ns["P"]("M86,160 L100,168 L86,176Z M114,160 L100,168 L114,176Z","#f2c14e"))

# ---- baguette ----
bsrc = open(f"{HERE}/baguette_src.py").read().split("def svg(p, uid")[0]
bns = {}; exec(bsrc.replace('OUT="/mnt/project-files/louvre/design/baguette-v1"','OUT=""'), bns)
blooms = "".join(bns["blooms"])
scores = "".join(f'<path d="{s}" fill="#FCE3A2" opacity=".9"/>' for s in bns["scores"])
slashes = "".join(f'<path d="{s}" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>' for s in bns["slashes"])

data = {
  "HEADS": {k: {"body": v[0], "eyes": v[1], "mouth": v[2], "mouthOpen": open_mouth(v[2]) if k != "guide" else les_mouth_open} for k,v in HEADS.items()},
  "LULU_BITE": lulu_bite, "LULU_BELLY": lulu_belly, "TT": tt,
  "BAGUETTE": {"body": bns["BODY"], "outline": bns["OUTLINE"], "blooms": blooms, "speck": bns["speck"], "scores": scores,
               "slashes": slashes, "bite": bns["BITE"], "line": bns["LINE"], "crumbs": bns["CRUMBS"]},
}
with open(OUT,"w") as f:
    f.write("// GENERATED by scripts/art/gen_art.py from the approved design sheets (heads v1, cats v1,\n// baguette v1). Hand-typed SVG markup, no AI images. Do not edit by hand: edit the generator.\n\n")
    for k,v in data.items():
        f.write(f"export const {k} = {json.dumps(v, ensure_ascii=False)} as const;\n\n")
# standalone svgs for the review page
FILT='<filter id="g" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="852" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="859" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.9 0.4" result="na"/><feComposite in="na" in2="d" operator="in" result="grain"/><feMerge><feMergeNode in="d"/><feMergeNode in="grain"/></feMerge></filter>'
os.makedirs("/tmp/newheads", exist_ok=True)
for k,(b,e,m) in NEW.items():
    open(f"/tmp/newheads/{k}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="{k}"><defs>{FILT}<clipPath id="c"><rect width="200" height="200"/></clipPath></defs><g filter="url(#g)" clip-path="url(#c)">{b}{e}{m}</g></svg>')
print("ok", list(data["HEADS"]))
