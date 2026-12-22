# Source for the world map home and the country foods (mockups approved 22 Dec 2026).
# Mockup generator: world map home + country food progress bars (pasta, hot dog, tanghulu).
# Hand-typed SVG, no AI images. Food bars reuse the baguette v1 geometry (bite edge, x_for).
import math, random, re, json, sys, os
HERE=os.path.dirname(os.path.abspath(__file__))
SRC=os.path.join(HERE,"baguette_src.py")
ns={}; exec(open(SRC).read().split("def svg(p, uid")[0].replace('OUT="/mnt/project-files/louvre/design/baguette-v1"','OUT=""'), ns)
smooth=ns["smooth"]; BITE=ns["BITE"]; LINE=ns["LINE"]; x_for=ns["x_for"]; CRUMBS=ns["CRUMBS"]
INK="#2A1C17"
def filt(uid, seed=41, scale=4):
    return f'''<filter id="gw{uid}" x="-2%" y="-20%" width="104%" height="140%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="2" seed="{seed}" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="{scale}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="44" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.12 0 0 0 0 0.03 0 0 0 -0.9 0.42" result="na"/>
<feComposite in="na" in2="d" operator="in" result="grain"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="grain"/></feMerge></filter>'''
r=random.Random(11)
L,R=34,968
# ---------- hot dog ----------
def btop(x): t=(x-L)/(R-L); return 50-30*math.sin(math.pi*t)**0.3
def bbot(x): t=(x-L)/(R-L); return 52+38*math.sin(math.pi*t)**0.32+1.2*math.sin(t*8)
xs=[L+(R-L)*i/26 for i in range(1,26)]
bun=[(L,52)]+[(x,btop(x)+r.uniform(-.6,.6)) for x in xs]+[(R,50)]+[(x,bbot(x)+r.uniform(-.6,.6)) for x in reversed(xs)]
BUN=smooth(bun); BUNOL=smooth([(x+r.uniform(-2,2),y+r.uniform(-1.4,1.4)) for x,y in bun])
# front lip: lower part of bun from y~47 down
lipx=[L+8+(R-L-16)*i/30 for i in range(31)]
lip=[(x,41+2.5*math.sin(i*1.3)+r.uniform(-.5,.5)) for i,x in enumerate(lipx)]+[(x,bbot(x)-.5) for x in reversed(lipx)]
LIP=smooth(lip); LIPLINE=smooth([(x,y+r.uniform(-.8,.8)) for x,y in lip[:31]],closed=False)
# sausage: rounded band, sticks out of both ends
SX0,SX1=12,990
sau=[]
for i in range(41):
    x=SX0+(SX1-SX0)*i/40; sau.append((x,20+1.5*math.sin(i*.7)))
sau_b=[(x,y+26) for x,y in sau]
SAU=smooth([(SX0-8,33)]+sau+[(SX1+8,33)]+list(reversed(sau_b)))
SAUOL=smooth([(x+r.uniform(-1.5,1.5),y+r.uniform(-1.2,1.2)) for x,y in [(SX0-8,33)]+sau+[(SX1+8,33)]+list(reversed(sau_b))])
mus="M"+" L".join(f"{60+i*13:.1f},{(25 if i%2 else 37)+r.uniform(-1,1):.1f}" for i in range(70))
HL=smooth([(x,y+4) for x,y in sau[2:-2]],closed=False)
def hotdog(p, uid):
    X=x_for(p); show=0 if p<=0 else 1
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,52)}
<linearGradient id="bun{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D795"/><stop offset=".5" stop-color="#E8B468"/><stop offset="1" stop-color="#B9773A"/></linearGradient>
<linearGradient id="sau{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D0603E"/><stop offset=".6" stop-color="#B0442A"/><stop offset="1" stop-color="#83301D"/></linearGradient>
<clipPath id="bite{uid}"><path transform="translate({X:.1f} 0)" d="{BITE}"/></clipPath></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})"><g clip-path="url(#bite{uid})">
<path d="{BUN}" fill="url(#bun{uid})"/><path d="{BUNOL}" fill="none" stroke="{INK}" stroke-width="2.4"/>
<path d="{SAU}" fill="url(#sau{uid})"/><path d="{HL}" fill="none" stroke="#E88A68" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="{mus}" fill="none" stroke="#F2C14E" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="{SAUOL}" fill="none" stroke="{INK}" stroke-width="2.2"/>
<path d="{LIP}" fill="url(#bun{uid})"/><path d="{LIPLINE}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>
<path d="{BUNOL}" fill="none" stroke="{INK}" stroke-width="2.4"/>
<path transform="translate({X:.1f} 0)" d="{LINE}" fill="none" stroke="{INK}" stroke-width="2.2" opacity="{show}"/>
</g><g transform="translate({X:.1f} 0)" opacity="{show}">{CRUMBS}</g></g></g></svg>'''
# ---------- pasta ----------
def py(x): return 52+12*math.sin(x/58)+4*math.sin(x/21+1)
pts=[(x,py(x)) for x in range(70,996,6)]
STRAND=smooth(pts,closed=False)
SAUCE=smooth([(40+26*math.cos(a)*(1+r.uniform(-.18,.18)),60+20*math.sin(a)*(1+r.uniform(-.18,.18))) for a in [2*math.pi*k/10 for k in range(10)]])
LEAF="M30,44 Q44,26 64,36 Q48,50 30,44Z"
def pasta(p, uid):
    X=x_for(p)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,61,3)}
<clipPath id="cut{uid}"><rect x="0" y="0" width="{X-8:.1f}" height="100"/></clipPath></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})">
<g clip-path="url(#cut{uid})">
<path d="{STRAND}" fill="none" stroke="{INK}" stroke-width="17" stroke-linecap="round"/>
<path d="{STRAND}" fill="none" stroke="#F0C964" stroke-width="12" stroke-linecap="round"/>
<path d="{STRAND}" fill="none" stroke="#FBE6A6" stroke-width="2.2" stroke-linecap="round" transform="translate(0 -2)" opacity=".9"/>
</g>
<path d="{SAUCE}" fill="#C8372D"/><path d="{SAUCE}" fill="none" stroke="{INK}" stroke-width="2.2" transform="translate(1 -1)"/>
<circle cx="30" cy="58" r="4" fill="#E86A50"/><circle cx="52" cy="66" r="3" fill="#E86A50"/>
<path d="{LEAF}" fill="#5E8C3A"/><path d="M33,44 Q46,38 60,37" fill="none" stroke="#3E6A26" stroke-width="1.6"/>
</g></g></svg>'''
# ---------- tanghulu ----------
def berries(n):
    x0,x1=170,955; return [x0+(x1-x0)*(i+.5)/n for i in range(n)]
def tanghulu(n, k, uid):
    """n hawthorns, k eaten (from the display's left)."""
    rr=min(36, (955-170)/n/2-3)
    cs=berries(n); keep=cs[:n-k]   # sheet coords: eaten from the right
    stick_end = (keep[-1]+rr+18) if keep else 150
    b=""
    for i,cx in enumerate(keep):
        q=random.Random(i+3); cy=50+q.uniform(-2,2); rx=rr*q.uniform(.96,1.04); ry=rr*q.uniform(.9,.98)
        blobp=smooth([(cx+rx*math.cos(a)*(1+q.uniform(-.05,.05)),cy+ry*math.sin(a)*(1+q.uniform(-.05,.05))) for a in [2*math.pi*j/9 for j in range(9)]])
        b+=f'<path d="{blobp}" fill="url(#haw{uid})"/>'
        b+=f'<path d="M{cx-rx*.55:.1f},{cy+ry*.62:.1f} Q{cx:.1f},{cy+ry*1.02:.1f} {cx+rx*.62:.1f},{cy+ry*.55:.1f}" fill="none" stroke="#8E1E1A" stroke-width="5" opacity=".5" stroke-linecap="round"/>'
        b+=f'<path d="{blobp}" fill="none" stroke="{INK}" stroke-width="2.2" transform="translate({q.uniform(-1.5,1.5):.1f} {q.uniform(-1,1):.1f})"/>'
        b+=f'<path d="{blobp}" fill="none" stroke="#FFF4DA" stroke-width="3" opacity=".55" transform="translate(-2 -2) scale(1)"/>'
        b+=f'<ellipse cx="{cx-rx*.38:.1f}" cy="{cy-ry*.42:.1f}" rx="{rx*.2:.1f}" ry="{ry*.12:.1f}" fill="#FFFDF8" opacity=".9" transform="rotate(-25 {cx-rx*.38:.1f} {cy-ry*.42:.1f})"/>'
        b+=f'<circle cx="{cx+rx*.05:.1f}" cy="{cy-ry*.62:.1f}" r="2" fill="#FFFDF8" opacity=".8"/>'
        b+=f'<path d="M{cx+rx*.62:.1f},{cy+ry*.1:.1f} l3,-3 l3,4" fill="none" stroke="#3E2A1C" stroke-width="2" stroke-linecap="round"/>'
    stick=f'<path d="M8,{50:.1f} L{stick_end:.1f},49.5" stroke="{INK}" stroke-width="9" stroke-linecap="round"/><path d="M9,50 L{stick_end-1:.1f},49.5" stroke="#D9B27C" stroke-width="5.4" stroke-linecap="round"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>{filt(uid,71,3)}
<radialGradient id="haw{uid}" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#E8513F"/><stop offset=".6" stop-color="#C8372D"/><stop offset="1" stop-color="#9E2420"/></radialGradient></defs>
<g transform="translate(1000 0) scale(-1 1)"><g filter="url(#gw{uid})">{stick}{b}</g></g></svg>''', (1000-(keep[-1]+rr))/1000 if keep else None
# ---------- baguette (as in the app) ----------
bns={}; exec(open(SRC).read().split("open(f\"{OUT}/../baguette-v1/.keep\"")[0].replace('OUT="/mnt/project-files/louvre/design/baguette-v1"','OUT=""'), bns)
def baguette(p, uid):
    s=bns["svg"](p, uid)
    s=s.replace('width="100%" role="img" aria-label="Baguette, '+str(int(p*100))+'% eaten"','style="display:block;width:100%;height:auto" aria-hidden="true"')
    s=re.sub(r'(</defs>)\n?<g filter', r'\1<g transform="translate(1000 0) scale(-1 1)"><g filter', s,1)
    s=s.replace('</g></svg>','</g></g></svg>')
    return s
LULU=open("/tmp/mock/lulu.svg").read() if os.path.exists("/tmp/mock/lulu.svg") else ""  # mockup only
def lulu(uid):
    s=LULU.replace('lb"',uid+'"').replace('#plb)','#p'+uid+')').replace('#clb)','#c'+uid+')').replace('#hlb)','#h'+uid+')')
    s=s.replace('id="plb"',f'id="p{uid}"').replace('id="clb"',f'id="c{uid}"').replace('id="hlb"',f'id="h{uid}"')
    return s.replace('<svg ','<svg style="display:block;width:46px;height:46px" ',1)
def bar(kind, answered, total, uid, width=362):
    """One progress bar as the app lays it out (BaguetteBar.tsx): 56 px tall, 28 px lead, Lulu 46 px."""
    CAT=46; LEAD=28; share=answered/total; inner=width-LEAD
    if kind=="tanghulu":
        svg,edge=tanghulu(total, answered, uid)
        catx = LEAD + inner*(edge if edge is not None else 1) - CAT*0.72
    else:
        svg={"baguette":baguette,"pasta":pasta,"hotdog":hotdog}[kind](share, uid)
        edge=max(0,(925*share-20)/1000); catx=LEAD+inner*edge-CAT*0.72
    return (f'<div style="position:relative;width:{width}px;height:56px;overflow:hidden">'
            f'<div style="position:absolute;bottom:0;left:{LEAD}px;width:{inner}px">{svg}</div>'
            f'<div style="position:absolute;top:0;left:{catx:.1f}px">{lulu("l"+uid)}</div></div>')
# ---------- world map ----------
S=4
def P(lon,lat): return ((lon+125)*S,(72-lat)*S)
LAND=json.load(open(os.path.join(HERE,"world-land.json")))
def worldmap():
    q=random.Random(5); paths=""
    for name,pts in LAND.items():
        pp=[P(*xy) for xy in pts]
        paths+=f'<path d="{smooth(pp)}" fill="#A8B985"/>'
    blooms="".join(f'<ellipse cx="{q.uniform(0,1080):.0f}" cy="{q.uniform(0,456):.0f}" rx="{q.uniform(30,80):.0f}" ry="{q.uniform(8,20):.0f}" fill="#FFFDF8" opacity=".12"/>' for _ in range(30))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 456" style="display:block;width:100%;height:auto" aria-hidden="true"><defs>
<filter id="gm" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves="2" seed="9" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="4" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0 0.1 0 0 0 -0.9 0.4" result="na"/>
<feComposite in="na" in2="d" operator="in" result="g"/><feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter>
<clipPath id="mc"><rect width="1080" height="456" rx="14"/></clipPath></defs>
<g clip-path="url(#mc)"><rect width="1080" height="456" fill="#C9DCE0"/><g filter="url(#gm)">{blooms}{paths}</g></g></svg>'''
MUSEUMS=[("Louvre","Paris",2.35,48.86),("Uffizi","Florence",11.26,43.77),("National Gallery of Art","Washington, DC",-77.02,38.89),("MoMA","New York",-73.98,40.76),("Palace Museum","Beijing",116.39,39.92)]
def pins():
    out=[]
    for n,c,lon,lat in MUSEUMS:
        x,y=P(lon,lat); out.append((n,c,x/1080*100,y/456*100))
    return out
