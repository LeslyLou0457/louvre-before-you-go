import math, random
OUT="/mnt/project-files/louvre/design/baguette-v1"
INK="#2A1C17"
def smooth(p, closed=True):
    n=len(p); d=f"M{p[0][0]:.1f},{p[0][1]:.1f}"
    rng = range(n) if closed else range(n-1)
    for i in rng:
        p0=p[i-1] if (closed or i>0) else p[i]; p1=p[i]; p2=p[(i+1)%n]
        p3=p[(i+2)%n] if (closed or i+2<n) else p2
        c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6); c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        d+=f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d+("Z" if closed else "")
r=random.Random(7)
L,R=16,984
def top(x):  # top edge y
    t=(x-L)/(R-L); return 50-31*math.sin(math.pi*t)**0.35 - 2*math.sin(t*9)
def bot(x):
    t=(x-L)/(R-L); return 52+28*math.sin(math.pi*t)**0.4 + 1.5*math.sin(t*7+1)
xs=[L+ (R-L)*i/28 for i in range(1,28)]
body=[(L,53)]+[(x,top(x)+r.uniform(-.8,.8)) for x in xs]+[(R,47)]+[(x,bot(x)+r.uniform(-.8,.8)) for x in reversed(xs)]
BODY=smooth(body)
# outline: loose, separate jitter, slight offset
ol=[(x+r.uniform(-2,2),y+r.uniform(-1.6,1.6)) for x,y in body]
OUTLINE=smooth(ol)
# scores: slashes along top third
scores=[];slashes=[]
for i in range(10):
    cx=90+i*89+r.uniform(-14,14); cy=(top(cx)+bot(cx))/2-6+r.uniform(-2,2)
    w=40+r.uniform(-8,10); h=8+r.uniform(-1,2)
    a=-0.5+r.uniform(-.14,.14)
    pts=[]
    for k in range(10):
        th=2*math.pi*k/10; px=w*math.cos(th)/2; py=h*math.sin(th)/2*(1+0.4*math.cos(th))
        pts.append((cx+px*math.cos(a)-py*math.sin(a), cy+px*math.sin(a)+py*math.cos(a)))
    scores.append(smooth(pts))
    x0,y0=cx-w/2*math.cos(a)-2,cy-w/2*math.sin(a)+2.5; x1,y1=cx+w/2*math.cos(a)+3,cy+w/2*math.sin(a)+1.5
    slashes.append(f"M{x0:.1f},{y0:.1f} Q{cx:.1f},{cy+4:.1f} {x1:.1f},{y1:.1f}")
# watercolour blooms
blooms=[]
for i in range(26):
    x=r.uniform(40,960); y=r.uniform(top(x)+4,bot(x)-4)
    col=r.choice(["#D9762A","#E8902E","#C55A1E","#F0B24A","#B8561D"])
    pts=[(x+ (16+r.uniform(-6,8))*math.cos(2*math.pi*k/8), y+(6+r.uniform(-2,3))*math.sin(2*math.pi*k/8)) for k in range(8)]
    blooms.append(f'<path d="{smooth(pts)}" fill="{col}" opacity="{r.uniform(.25,.5):.2f}"/>')
# crust speckle
speck="".join(f'<circle cx="{(x:=r.uniform(30,970)):.1f}" cy="{r.uniform(top(x)+3,bot(x)-2):.1f}" r="{r.uniform(.6,1.4):.1f}" fill="{r.choice(["#7A3E15","#FBE3A6"])}" opacity=".55"/>' for _ in range(90))
# bite edge (local x=0): scallops carved leftwards
def bite_edge(seed):
    q=random.Random(seed); y=12; x=q.uniform(-2,2)
    d=f"M-1200,-20 L{x+6:.1f},-20 L{x:.1f},{y}"
    for h in [22,26,20,24]:
        y2=min(y+h*q.uniform(.9,1.1),92); x2=q.uniform(-4,5); rr=h*q.uniform(.62,.8)
        d+=f" A{rr:.1f},{rr:.1f} 0 0 0 {x2:.1f},{y2:.1f}"; y=y2
    d+=f" L6,120 L-1200,120Z"; return d
BITE=bite_edge(3)
def bite_line(seed):
    return BITE.split(" L6,120")[0].replace("M-1200,-20 L6,-20 L","M")
LINE=bite_line(3)
CRUMBS="".join(f'<path d="{smooth([(cx+ s*math.cos(2*math.pi*k/5)*(1+r.uniform(-.3,.3)), cy+s*.8*math.sin(2*math.pi*k/5)) for k in range(5)])}" fill="{c}"/>'
   for cx,cy,s,c in [(16,88,5.5,"#E8B66A"),(34,94,3.6,"#C9762A"),(6,96,3,"#F3D89A"),(52,90,3.2,"#E8B66A"),(26,80,2.4,"#B8561D"),(70,95,2.2,"#D9963F")])
def x_for(p): return 95+(1-p)*925   # p in 0..1 eaten; 0 -> 1020 (off the end)
def svg(p, uid, w=1000):
    X=x_for(p); show=0 if p<=0 else 1
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" width="100%" role="img" aria-label="Baguette, {int(p*100)}% eaten">
<defs>
<filter id="gw{uid}" x="-2%" y="-20%" width="104%" height="140%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed="41" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="44" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.12 0 0 0 0 0.03 0 0 0 -0.9 0.42" result="na"/>
<feComposite in="na" in2="d" operator="in" result="grain"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="grain"/></feMerge></filter>
<linearGradient id="crust{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C25E"/><stop offset=".45" stop-color="#E39A3A"/><stop offset=".8" stop-color="#C46E27"/><stop offset="1" stop-color="#8E4A1C"/></linearGradient>
<linearGradient id="toast{uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A3A12" stop-opacity=".45"/><stop offset=".08" stop-color="#7A3A12" stop-opacity="0"/><stop offset=".92" stop-color="#7A3A12" stop-opacity="0"/><stop offset="1" stop-color="#7A3A12" stop-opacity=".45"/></linearGradient>
<clipPath id="bite{uid}"><path class="bite-edge" transform="translate({X:.1f} 0)" d="{BITE}"/></clipPath>
<clipPath id="body{uid}"><path d="{BODY}"/></clipPath>
</defs>
<g filter="url(#gw{uid})">
<g clip-path="url(#bite{uid})">
<path d="{BODY}" fill="url(#crust{uid})"/>
<g clip-path="url(#body{uid})">{''.join(blooms)}<rect width="1000" height="100" fill="url(#toast{uid})"/>{speck}
{''.join(f'<path d="{s}" fill="#FCE3A2" opacity=".9"/>' for s in scores)}
<path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="#F6DFA8" stroke-width="16" opacity="{show}"/>
<path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="#E7C27A" stroke-width="5" opacity="{show*0.7}" stroke-dasharray="2 5"/>
</g>
<path d="{OUTLINE}" fill="none" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>
{''.join(f'<path d="{s}" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>' for s in slashes)}
<g clip-path="url(#body{uid})"><path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="{INK}" stroke-width="2.2" opacity="{show}"/></g>
</g>
<g transform="translate({X:.1f} 0)" opacity="{show}">{CRUMBS}</g>
</g></svg>'''
open(f"{OUT}/../baguette-v1/.keep","w").close()
for p in [0,.25,.5,.75,1]:
    open(f"{OUT}/baguette-{int(p*100):03d}.svg","w").write(svg(p,f"{int(p*100)}"))

import re
big=svg(.25,"L")
head=re.sub(r'<svg ','<svg class="head" ',open("/mnt/project-files/louvre/design/heads-v1/rembrandt.svg").read().split("?>")[-1],1)
rows="".join(f'<div class="st"><span>{p}% eaten</span><div class="p390">{svg(p/100,"a"+str(p))}</div><div class="p320">{svg(p/100,"b"+str(p))}</div></div>' for p in [0,25,50,75,100])
page=f'''<title>Baguette v1</title>
<meta name="claude:search" content="Design review sheet for a hand-painted gouache-style baguette used as a level progress bar. Shows a large interactive baguette with a bite slider, five eaten states at phone widths on warm off-white paper, and an artist head for style comparison.">
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Work+Sans:wght@400;600&display=swap" rel="stylesheet">
<style>
/* VOICE work review sheet. IDEA a painter's sample sheet. PICTURE the baguette large. COLOUR page #F5F0E6, ink #2A1C17, crust ochre. TYPE Fraunces + Work Sans. LAYOUT large view on top, states below with head beside. */
:root{{color-scheme:light;--bg:#F5F0E6;--ink:#2A1C17;--mute:#6b5a4e;--rule:#e2d8c6}}
*{{box-sizing:border-box;min-width:0}}
body{{background:var(--bg);color:var(--ink);font:16px/1.55 "Work Sans",system-ui,sans-serif;margin:0}}
.band{{padding-block:clamp(24px,4vw,48px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px));max-width:1240px;margin:auto}}
h1{{font:600 clamp(32px,5vw,48px)/1.05 Fraunces,serif;letter-spacing:-.02em;margin:0 0 6px}}
h2{{font:600 22px/1.2 Fraunces,serif;margin:0 0 12px}}
p{{margin:0 0 10px;max-width:68ch}}
.big{{margin:18px 0 8px}}
input[type=range]{{width:100%;max-width:520px;accent-color:#C46E27;height:44px}}
.grid{{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:32px;align-items:start}}
.st{{border-top:1px solid var(--rule);padding:12px 0;display:grid;grid-template-columns:90px 390px 320px;gap:16px;align-items:center}}
.st span{{font-size:14px;color:var(--mute)}}
.p390{{width:390px}}.p320{{width:320px}}
.head{{width:200px;height:200px;display:block}}
figcaption{{font-size:14px;color:var(--mute)}}
code,pre{{font:13px/1.5 ui-monospace,monospace}}
pre{{overflow-x:auto;background:#ece3d2;padding:12px;border-radius:6px}}
@media(max-width:1000px){{.grid{{grid-template-columns:minmax(0,1fr)}}.st{{grid-template-columns:minmax(0,1fr)}}}}
@media(max-width:440px){{.p390,.p320{{width:100%}}}}
</style>
<div class="band">
<h1>Baguette v1</h1>
<p>Progress bar for a level. Hand-coded SVG, same gouache filter as the approved heads. The bite edge is one clipPath that slides, so any percentage works.</p>
<div class="big" id="big">{big}</div>
<label for="pct">Eaten: <b id="pv">25</b>%</label><br><input id="pct" type="range" min="0" max="100" value="25">
</div>
<div class="band grid">
<div><h2>Five states at phone width (390 px, 320 px)</h2>{rows}</div>
<figure style="margin:0"><h2>Style check</h2>{head}<figcaption>Approved head (Rembrandt, heads v1) at its native size.</figcaption></figure>
</div>
<div class="band">
<h2>How it plugs in</h2>
<p>viewBox 1000 x 100, width 100%: 39 px tall at 390 px, 32 px at 320 px. Bread is eaten from the right; the heel (left tip) stays at 100%. Only one number changes: the x translate on the bite path, its crumb-face strokes and the crumb group.</p>
<pre>x = 95 + (1 - eaten) * 925   // eaten in 0..1; 0 puts the edge past the tip
&lt;path className="bite-edge" transform={{`translate(${{x}} 0)`}} d={{BITE}} /&gt;
// crumbs: opacity 0 when eaten === 0. Give each instance unique filter/clip ids (useId).</pre>
<p>Don't animate the filtered group on phones; jump the translate, or animate only when reduced motion is off.</p>
</div>
<script>{{const r=document.getElementById("pct"),v=document.getElementById("pv"),b=document.getElementById("big");
r.addEventListener("input",()=>{{const e=r.value/100,x=95+(1-e)*925;v.textContent=r.value;
b.querySelectorAll('[transform^="translate"]').forEach(n=>n.setAttribute("transform","translate("+x.toFixed(1)+" 0)"));
b.querySelectorAll("path[stroke-dasharray], g[opacity]").forEach(n=>n.setAttribute("opacity",e>0?(n.tagName=="g"?1:.7):0));
b.querySelectorAll('path[stroke-width="16"],path[stroke-width="2.2"]').forEach(n=>n.setAttribute("opacity",e>0?1:0));}});}}</script>'''
open(f"{OUT}/index.html","w").write(page)
open(f"{OUT}/NOTES.md","w").write("""# Baguette v1

Hand-coded SVG progress bar, gouache filter matching heads-v1 (feTurbulence + feDisplacementMap + grain). Generator: baguette.py (copy saved here).

- Files: baguette-000/025/050/075/100.svg (eaten %), index.html (review sheet).
- viewBox 1000x100, width 100%: 39 px tall at 390 px, 32 px at 320 px.
- Eaten from the right; heel (left tip) remains at 100%, with crumbs.
- Cut to any %: the clipPath `bite` holds one scalloped path (4 concave arcs); translate it by x = 95 + (1 - eaten) * 925. The crumb-face strokes and crumb group use the same translate. Hide crumbs at 0%.
- Per-instance ids needed (React useId) since filter/clip ids are global in inline SVG.
- Self-critique, round 1: bites were a sawtooth zigzag, body too thin at 320 px, scores identical. Fixed: concave arc bites, thicker body, varied score angle/length, bigger crumbs.
- Open: heel is small at 320 px (~30 px); the cats are not drawn (awaiting direction).
""")
