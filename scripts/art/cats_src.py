import math,random,re
def blob(cx,cy,rx,ry,seed,j=0.06,n=10,rot=0):
    r=random.Random(seed);pts=[]
    for i in range(n):
        a=2*math.pi*i/n+rot;k=1+r.uniform(-j,j)
        pts.append((cx+rx*k*math.cos(a),cy+ry*k*math.sin(a)))
    d=f"M{(pts[0][0]+pts[-1][0])/2:.1f},{(pts[0][1]+pts[-1][1])/2:.1f}"
    for i in range(n):
        p=pts[i];q=pts[(i+1)%n];m=((p[0]+q[0])/2,(p[1]+q[1])/2)
        d+=f" Q{p[0]:.1f},{p[1]:.1f} {m[0]:.1f},{m[1]:.1f}"
    return d+"Z"
def P(d,f,o=None): return f'<path d="{d}" fill="{f}"'+(f' opacity="{o}"' if o else '')+'/>'
def S(d,c,w=3,o=None): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"'+(f' opacity="{o}"' if o else '')+'/>'
def E(x,y,rx,ry,f,rot=0): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}" transform="rotate({rot} {x} {y})"/>'
INK="#2A1C17"
def ears(fur,inner,big=1.0,sd=1):
    s=big
    l=f"M{100-62*s:.0f},{108-10*s:.0f} Q{100-66*s:.0f},{60-36*s:.0f} {100-56*s:.0f},{52-30*s:.0f} Q{100-40*s:.0f},{60-20*s:.0f} {100-20*s:.0f},{78-6*s:.0f}Z"
    r=f"M{100+62*s:.0f},{108-10*s:.0f} Q{100+66*s:.0f},{60-36*s:.0f} {100+56*s:.0f},{52-30*s:.0f} Q{100+40*s:.0f},{60-20*s:.0f} {100+20*s:.0f},{78-6*s:.0f}Z"
    li=f"M{100-52*s:.0f},{98-6*s:.0f} Q{100-56*s:.0f},{66-30*s:.0f} {100-52*s:.0f},{62-26*s:.0f} Q{100-40*s:.0f},{70-16*s:.0f} {100-30*s:.0f},{82-6*s:.0f}Z"
    ri=li.replace("M","M").split()
    ri=re.sub(r'(-?\d+),',lambda m:f"{200-int(m.group(1))},",li)
    return P(l,fur)+P(r,fur)+P(li,inner)+P(ri,inner)
def face(eye="bean",iris=None,mouth="#c8372d",nose="#e58a96",ey=112):
    s=""
    if eye=="bean":
        for x in (78,122):
            if iris:
                s+=E(x,ey,9,10,iris)+E(x,ey+1,4.5,7,INK)+E(x+2.5,ey-3,1.8,1.8,"#fbfaf6")
            else: s+=E(x,ey,4,5,INK)
    else: # blissful squint
        s+=S(f"M68,{ey} Q78,{ey+7} 88,{ey}",INK,3.4)+S(f"M112,{ey} Q122,{ey+7} 132,{ey}",INK,3.4)
    s+=P(f"M94,{ey+14} Q100,{ey+11} 106,{ey+14} Q101,{ey+21} 100,{ey+21} Q99,{ey+21} 94,{ey+14}Z",nose)
    s+=S(f"M93,{ey+27} Q97,{ey+31} 100,{ey+26} Q103,{ey+31} 107,{ey+27}",mouth,2.6)
    return s
def whisk(c="#8d8a92"):
    return "".join(S(d,c,1.3,.7) for d in ["M60,132 L30,128","M60,138 L32,142","M140,132 L170,128","M140,138 L168,142"])
# ---------- heads ----------
def lulu_head(sd=11):
    fur="#d6d5da";g=""
    g+=ears(fur,"#e9b7bd",1.0)
    g+=P(blob(100,118,62,52,sd,.04),fur)
    g+=P(blob(100,140,30,20,sd+1,.08),"#fbfaf6")
    for d in ["M100,70 L100,92","M88,72 Q86,82 90,92","M112,72 Q114,82 110,92","M76,80 Q74,88 78,95","M124,80 Q126,88 122,95"]:
        g+=S(d,"#5f5c64",4.2,.9)
    g+=S("M42,118 Q54,116 62,122","#5f5c64",3.4,.8)+S("M158,118 Q146,116 138,122","#5f5c64",3.4,.8)
    g+=S("M66,102 Q78,96 90,102","#5f5c64",2.2,.6)+S("M110,102 Q122,96 134,102","#5f5c64",2.2,.6)
    g+=face(iris="#7fb0d8",ey=112)+whisk()
    return g
def lulu_beret():
    return P(blob(84,62,34,12,5,.05,rot=-.15),"#c8372d")+P(blob(80,50,3,4,6),"#c8372d")
def tt_head(sd=21):
    fur="#9c8f80";g=""
    g+=ears(fur,"#d9a6a0",1.25)
    g+=P(blob(100,118,60,50,sd,.04),fur)
    g+=P(blob(100,142,28,18,sd+1,.08),"#f4efe6")
    for d in ["M100,72 L100,94","M88,74 Q86,84 90,94","M112,74 Q114,84 110,94","M44,120 Q56,118 64,124","M156,120 Q144,118 136,124","M50,134 Q58,132 64,136","M150,134 Q142,132 136,136"]:
        g+=S(d,"#4a4038",4,.85)
    g+=face(eye="squint",nose="#b97a72",ey=112)+whisk("#6b6058")
    g+=E(66,128,8,4,"#e8836b")+E(134,128,8,4,"#e8836b")
    return g
def lesly_head(sd=31):
    g=""
    g+=ears("#fbfaf6","#f0b9b4",.9)
    # turban: blue wrap + yellow tail
    g+=P("M150,70 Q176,64 178,96 Q176,136 162,168 Q152,140 150,110Z","#f2c14e")
    g+=P(blob(100,118,58,50,sd,.04),"#fbfaf6")
    g+=P(blob(66,108,24,22,sd+2,.12),"#e0883a")  # orange patch
    g+=P(blob(150,96,12,14,sd+3,.14),"#2a2422") # black patch
    g+=P(blob(100,70,58,26,sd+4,.05),"#2A3F8F")
    g+=P(blob(100,52,30,14,sd+5,.08),"#f2c14e")
    g+=S("M58,78 Q100,66 142,78","#4b62b4",2.4,.8)
    g+=face(ey=114,nose="#e58a96")
    g+=E(66,130,7,3.5,"#e8836b")+E(134,130,7,3.5,"#e8836b")
    g+=E(46,150,8,9,"#d9d3c6")+E(47,149,6.5,7.5,"#fbfaf6")+E(44,146,2.2,2.2,"#ffffff")  # pearl
    g+=S("M46,136 L46,141","#c9c3b6",1.6)
    return g
def frame(inner,seed,vb="0 0 200 200",fid="gc"):
    return f'<g filter="url(#{fid})">{inner}</g>'
# ---------- bodies ----------
def lulu_body(belly=False):
    fur="#d6d5da"
    if belly:
        return P(blob(100,190,64,56,41,.03),fur)+P(blob(100,196,44,40,42,.04),"#fbfaf6")+S("M76,170 Q100,176 124,170","#5f5c64",3,.5)+E(66,236,16,9,fur)+E(134,236,16,9,fur)
    return P(blob(100,190,46,46,43,.04),fur)+P(blob(100,186,24,30,44,.06),"#fbfaf6")+E(80,232,13,8,"#fbfaf6")+E(120,232,13,8,"#fbfaf6")+S("M146,220 Q178,210 170,180","#d6d5da",12)+S("M160,206 L170,202","#5f5c64",3.5,.8)
def tt_body():
    fur="#9c8f80"
    return P(blob(100,192,44,44,51,.04),fur)+P(blob(100,182,24,26,52,.06),"#f4efe6")+S("M66,200 L136,200","#4a4038",3,.4)
lesly_body=lambda:P("M44,236 Q48,170 100,166 Q152,170 156,236Z","#b08a3e")+P("M70,172 Q100,196 130,172 Q120,166 100,166 Q80,166 70,172Z","#fbfaf6")
FILTER='''<filter id="gc" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="852" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="859" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.9 0.4" result="na"/><feComposite in="na" in2="d" operator="in" result="grain"/><feMerge><feMergeNode in="d"/><feMergeNode in="grain"/></feMerge></filter>'''
sym={}
sym["lulu-h"]=("0 0 200 200",lulu_head()+lulu_beret())
sym["tt-h"]=("-10 -20 220 220",tt_head()+P("M86,160 L100,168 L86,176Z M114,160 L100,168 L114,176Z","#f2c14e"))
sym["lesly-h"]=("0 0 200 200",lesly_head())
sym["lulu-f"]=("0 0 200 250",lulu_body()+lulu_head()+lulu_beret())
sym["lulu-belly"]=("-10 0 220 250",lulu_body(True)+"<g transform='translate(0,14)'>"+lulu_head().replace(face(iris="#7fb0d8",ey=112),face(eye="squint",ey=112))+lulu_beret()+"</g>")
sign=P(blob(100,212,74,34,61,.03),"#f5f0e6")+S("M30,186 Q100,176 170,188","#8a5a3c",3,.6)+E(40,214,13,11,"#9c8f80")+E(160,214,13,11,"#9c8f80")
sym["tt-f"]=("-10 -20 220 280",tt_body()+tt_head()+sign)
sym["lesly-f"]=("0 0 200 250",lesly_body()+lesly_head())
# Lulu chewing: head turned, baguette end in mouth
chew=lulu_head().replace(face(iris="#7fb0d8",ey=112),face(iris="#7fb0d8",ey=112).replace('#c8372d','#c8372d'))
sym["lulu-chew"]=("0 0 210 250",lulu_body()+lulu_head()+lulu_beret()+P("M150,136 Q190,130 206,140 Q190,154 150,150Z","#e39a3a")+S("M100,138 Q126,146 152,144","#2a1c17",0)+P(blob(140,142,7,5,71),"#c8372d"))
defs="".join(f'<symbol id="{k}" viewBox="{v[0]}"><g filter="url(#gc)">{v[1]}</g></symbol>' for k,v in sym.items())
open("/tmp/cats/defs.svg","w").write(f'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>{FILTER}{defs}</defs></svg>')
