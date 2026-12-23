# Generates src/doodles/art-data.ts from the approved design sources:
#  - artist heads v1 (project files design/heads-v1/*.svg) plus the heads drawn here
#    (three in October, eight more in heads v2, December 2026, thirty-one for the NGA)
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
# Paolo Veronese, after his presumed Self-Portrait (c. 1558-63, State Hermitage Museum, St Petersburg),
# redrawn 2026-12-22 to match it: short chestnut hair off a high brow, trimmed red-brown beard,
# black doublet with gold buttons, small white ruff with a red edge.
HR="#74462B"; BD="#7E4A2E"
g = P(SH,"#1B1918") + P(NECK,"#DDA982") + P("M82,158 C92,156 108,156 118,158 L122,188 L78,188Z","#1B1918")
g += P("M80,154 q5,-6 10,-1 q5,-6 10,-1 q5,-6 10,-1 q5,-6 10,1 L120,161 Q100,167 80,161Z","#F2EEE6")
g += S("M81,162 Q100,168 119,162","#B8322A",1.8,.9)
for y in (172,180): g += E(100,y,1.8,1.8,"#C9A23A")
g += S("M100,156 L100,186","#2C2826",1.4,.8)
g += P(blob(100,80,34,24,11,.05),HR)
g += P(FACE,"#E2B08C")
g += P("M70,88 C72,72 84,62 100,62 C116,62 128,72 130,88 C126,80 120,76 112,76 C106,72 94,72 88,76 C80,76 74,80 70,88Z",HR)
for d in ["M80,70 q5,-4 10,-2","M104,66 q6,-3 12,1"]: g += S(d,"#9A6440",1.6,.8)
g += P("M67,106 C69,102 76,119 84,123 C92,127 108,127 116,123 C124,119 131,102 133,106 C135,120 132,136 125,146 C118,154 108,158 100,158 C92,158 82,154 75,146 C68,136 65,120 67,106Z",BD)
g += P("M85,121 C89,116 111,116 115,121 C111,125 106,124 100,124 C94,124 89,125 85,121Z",BD)
for d in ["M82,134 q2,6 6,10","M100,134 l0,18","M118,134 q-2,6 -6,10"]: g += S(d,"#A0684A",1.6,.7)
g += nose(114,"#B97E5C")
NEW["veronese"]=(g,eyes(c="#3E3A36"),mouth(130,"#C8372D"))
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

# ---- heads v2 (approved 2026-12-15; design/heads-v2/review) ----
def wig(cx,cy,col,hi,seed,big=1.0,side=True,curls=None):
    g=P(blob(cx,cy,48*big,34*big,seed,.06),col)
    pts=curls or [(56,92,14),(54,114,14),(58,136,13),(64,70,14),(144,92,14),(146,114,14),(142,136,13),(136,70,14),(80,54,15),(100,48,16),(120,54,15)]
    for i,(x,y,r) in enumerate(pts): g+=P(blob(x,y,r*big,r*.92*big,seed+10+i,.12,8),col)
    for i,(x,y,r) in enumerate(pts[:8]): g+=S(f"M{x-6},{y+2} q6,-7 12,0",hi,1.6,.75)
    return g
# --- Canova: Self-portrait, 1790, Uffizi. Dark hair brushed back off a high forehead, bunched over the ears; long pale face; dark coat, white shirt frill.
g=P(SH,"#24242A")+P("M84,150 Q100,170 116,150 L110,142 Q100,152 90,142Z","#F4F0E8")+P("M92,152 l8,22 l8,-22","#E8E2D6")+P(NECK,"#EFCDB6")
g+=P("M66,118 C58,100 60,80 70,70 C74,84 74,100 74,118Z","#2E2523")+P("M134,118 C142,100 140,80 130,70 C126,84 126,100 126,118Z","#2E2523")+P(blob(100,62,30,12,23,.08,9),"#2E2523")
g+=P(FACE,"#F0CCB2")
g+=P("M70,90 C70,74 82,62 92,60 C86,68 78,78 76,96Z","#2E2523")+P("M130,90 C130,74 118,62 108,60 C114,68 122,78 124,96Z","#2E2523")
for d in ["M60,86 q4,8 2,16","M140,86 q-4,8 -2,16"]: g+=S(d,"#4A3A36")
g+=nose(116,"#D49C80")
NEW["canova"]=(g,eyes(105),mouth(129))
# --- Guillaume Coustou: J.-F. Delyen, Portrait of Guillaume Coustou, 1725, Louvre INV 6408. Huge fair curled wig, open-necked white shirt, blue-grey coat.
g=P(SH,"#8E9AA6")+P("M82,150 Q100,176 118,150 L112,140 Q100,154 88,140Z","#F6F2EA")+P(NECK,"#F0CDB4")
g+=wig(100,86,"#D9C08A","#B39457",31,1.08)
g+=P(FACE,"#F2CDB3")+P(blob(100,66,24,8,35,.1,8),"#D9C08A")
g+=nose(115,"#D99B80")
NEW["coustou"]=(g,eyes(),mouth(128))
# --- Pierre Puget: Self-portrait, Musée Granet, Aix-en-Provence. Bald crown, bushy dark curls at the sides, wide white collar over black.
g=P(SH,"#1D1C1E")+P("M66,152 C78,146 92,148 100,156 C108,148 122,146 134,152 C128,166 112,168 100,160 C88,168 72,166 66,152Z","#F2EEE6")+P(NECK,"#E6B999")
for i,(x,y,r) in enumerate([(62,92,15),(58,112,14),(64,130,12),(138,92,15),(142,112,14),(136,130,12),(72,74,11),(128,74,11)]): g+=P(blob(x,y,r,r*.95,50+i,.14,8),"#3A2C26")
g+=P(FACE,"#ECC1A2")
for d in ["M56,98 q6,-6 12,0","M132,98 q6,-6 12,0","M58,120 q6,-6 12,0","M130,120 q6,-6 12,0"]: g+=S(d,"#5A463C")
g+=P(blob(100,121,10,2.2,57,.1,8),"#B58C76","0.6")
g+=nose(114,"#C98F74")
NEW["puget"]=(g,eyes(104),mouth(129))
# --- Barye: Léon Bonnat, Portrait of Barye, 1885, Walters Art Museum. Bald dome, grey side hair, heavy jowls and a stern look; black coat, white collar, black tie, red rosette.
g=P(SH,"#1B1A1C")+P("M84,150 Q100,160 116,150 L112,142 Q100,150 88,142Z","#F4F0E8")+P("M94,150 Q100,156 106,150 L104,146 Q100,150 96,146Z","#151313")+E(126,162,3,3,"#C8372D")+P(NECK,"#E9BFA0")
g+=P(FACE,"#EDC4A6")
g+=P("M68,112 C66,128 74,142 90,148 C80,138 74,126 74,112Z","#E2B393")+P("M132,112 C134,128 126,142 110,148 C120,138 126,126 126,112Z","#E2B393")
g+=P(blob(66,96,8,13,61,.12,8),"#B7B2AA")+P(blob(134,96,8,13,62,.12,8),"#B7B2AA")+P(blob(100,64,16,6,63,.12,8),"#C9C4BC","0.8")
g+=P("M78,95 C84,92 92,94 95,98 C90,97 84,97 78,98Z","#8A8279")+P("M122,95 C116,92 108,94 105,98 C110,97 116,97 122,98Z","#8A8279")
g+=nose(115,"#C98A6E")
NEW["barye"]=(g,eyes(103),mouth(130))
# --- Houdon: Rembrandt Peale, Portrait of Jean-Antoine Houdon, 1808. Grey hair brushed forward and receding, ruddy cheeks; black coat, white cravat and jabot.
g=P(SH,"#1F1E22")+P("M86,148 Q100,160 114,148 L112,140 Q100,148 88,140Z","#F6F2EA")+P("M92,152 C88,162 96,172 100,176 C104,172 112,162 108,152Z","#F0ECE4")+P(NECK,"#F0CBB0")
g+=P(blob(64,96,10,16,71,.12,8),"#9E9A94")+P(blob(136,96,10,16,72,.12,8),"#9E9A94")
g+=P(FACE,"#F2C9AE")
g+=P("M74,84 C76,70 88,62 100,62 C112,62 124,70 126,84 C118,76 108,72 100,74 C94,72 84,74 74,84Z","#A9A39A")+P(blob(96,70,10,6,73,.2,7),"#A9A39A")
g+=E(82,116,7,5,"#E9928A")+E(118,116,7,5,"#E9928A")
g+=nose(114,"#D2917A")
NEW["houdon"]=(g,eyes(103),mouth(128))
# --- Fra Angelico: Luca Signorelli, Deeds of the Antichrist (c. 1501), Orvieto Cathedral, traditional posthumous likeness. Black skullcap, Dominican black cloak over white.
g=P(SH,"#1A1919")+P("M84,148 L100,184 L116,148 Q100,156 84,148Z","#F1EDE4")+P(NECK,"#E4AE8C")
g+=P(FACE,"#E8B391")
g+=P("M64,94 C60,70 78,50 100,50 C122,50 140,70 136,94 C126,82 114,76 100,76 C86,76 74,82 64,94Z","#1C1B1D")
g+=nose(115,"#C4866A")
NEW["angelico"]=(g,eyes(105),mouth(129))
# --- Paolo Uccello: Five Masters of the Florentine Renaissance (Louvre, INV 267), his panel. Pale grey hood wrapped high, long white beard, red robe.
g=P(SH,"#A8382E")+P(NECK,"#E8B696")+P(FACE,"#ECBC9C")
g+=P("M70,112 C72,124 84,130 100,130 C116,130 128,124 130,112 C134,132 130,160 122,174 C114,184 86,184 78,174 C70,160 66,132 70,112Z","#ECE9E2")
g+=P("M84,122 C88,117 112,117 116,122 C112,127 106,126 100,126 C94,126 88,127 84,122Z","#E6E2DA")
for d in ["M86,138 q2,14 6,26","M100,136 l0,34","M114,138 q-2,14 -6,26"]: g+=S(d,"#BDB8AE")
g+=P("M60,104 C54,70 70,38 102,34 C134,32 150,62 144,100 C140,86 132,80 126,80 C118,72 82,72 74,80 C68,82 62,92 60,104Z","#C9C6C0")
for d in ["M70,60 q30,-14 64,-2","M66,76 q34,-12 70,0"]: g+=S(d,"#A8A49C",1.8,.8)
g+=nose(113,"#CC8C70")
NEW["uccello"]=(g,eyes(102),mouth(124))
# --- Watteau: Rosalba Carriera, Portrait of Antoine Watteau, 1721, Museo civico, Treviso. Big powdered grey wig, long pale face, white cravat, brown coat.
g=P(SH,"#6E5636")+P("M84,148 C86,160 94,176 100,180 C106,176 114,160 116,148 C108,152 92,152 84,148Z","#F6F3EE")+P(NECK,"#F3D6C2")
g+=wig(100,88,"#C7C3BC","#A29E96",81,1.05)
g+=P(FACE,"#F4D5C0")+P(blob(100,66,24,8,85,.1,8),"#C7C3BC")
g+=nose(116,"#DDA790")
NEW["watteau"]=(g,eyes(104,s=2.5),mouth(129))

# ---- NGA heads, batch 1 (December 2026; sheet in museums/nga/design/heads/) ----

# --- Mary Cassatt: Self-Portrait, c. 1880, gouache and watercolour, National Portrait Gallery,
# Smithsonian, NPG.76.33. Tall ochre-brown bonnet with a pale lilac-white band, reddish-brown hair
# curling at the forehead, dark blue-green dress with a white collar.
g = P(SH, "#1F4A4C") + P("M80,150 Q100,166 120,150 L114,142 Q100,152 86,142Z", "#F4F1EA") + P(NECK, "#F0CDB6")
g += P(blob(76, 104, 10, 18, 201, .1, 8), "#8C4A2C") + P(blob(124, 104, 10, 18, 202, .1, 8), "#8C4A2C")
g += P(FACE, "#F2D0BA")
# hair at the forehead
g += P("M72,92 C74,80 86,74 100,74 C114,74 126,80 128,92 C120,86 110,84 100,85 C90,84 80,86 72,92Z", "#8C4A2C")
for d in ["M80,86 q4,-5 8,0", "M96,82 q4,-5 8,0", "M112,84 q4,-5 8,0"]:
    g += S(d, "#B06A40")
# bonnet: tall crown, then the pale band across the brow
g += P("M60,84 C52,60 66,30 96,24 C126,18 148,38 144,62 C144,72 140,80 136,84Z", "#B07A3A")
g += P(blob(98, 44, 26, 12, 203, .12, 9), "#C9924A", ".75")
g += P("M58,84 C68,70 132,68 144,82 C146,90 130,92 100,90 C72,92 56,92 58,84Z", "#E8E2EC")
g += S("M66,82 C82,74 120,74 138,82", "#B9A9C6", 2.4, .8)
g += nose(116, "#D49A80")
NEW["cassatt"] = (g, eyes(104, c="#2E3A4E"), mouth(129, "#C8483A"))

# --- John Singleton Copley: Self-Portrait, 1769, pastel, Winterthur Museum. Powdered grey wig rolled
# at the sides, tied queue behind; open white shirt, gold-embroidered waistcoat, blue-green silk banyan.
g = P(SH, "#3E7A7A") + P("M80,150 C86,146 92,148 100,158 C108,148 114,146 120,150 L114,182 L86,182Z", "#C99A3E")
g += P("M84,150 Q100,170 116,150 L112,140 Q100,152 88,140Z", "#F6F2EA") + P(NECK, "#F0CDB4")
for i, (x, y) in enumerate([(90, 162), (100, 168), (110, 162), (94, 174), (106, 174)]):
    g += E(x, y, 1.6, 1.6, "#8A6424")
g += P(blob(100, 70, 34, 16, 212, .07, 9), "#C9C6C0")
g += P(blob(64, 98, 12, 16, 213, .1, 8), "#C9C6C0") + P(blob(136, 98, 12, 16, 214, .1, 8), "#C9C6C0")
g += P(FACE, "#F3D0B6")
g += P("M70,90 C70,74 84,62 100,62 C116,62 130,74 130,90 C122,80 112,76 100,76 C88,76 78,80 70,90Z", "#C9C6C0")
for d in ["M58,92 q6,-6 12,0", "M58,104 q6,-6 12,0", "M130,92 q6,-6 12,0", "M130,104 q6,-6 12,0"]:
    g += S(d, "#9C9892")
g += E(83, 118, 6, 4, "#EBA59A") + E(117, 118, 6, 4, "#EBA59A")
g += nose(115, "#D5967C")
NEW["copley"] = (g, eyes(104, c="#3A3A40"), mouth(128, "#C8483A"))

# --- Gilbert Stuart: Self-Portrait, 1778, Redwood Library and Athenaeum, Newport (Commons
# "Gilbert Stuart Selfportrait.jpg"). Broad dark hat pulled low, dark tousled hair over the ears,
# pale face with a long straight nose, white stock, black coat.
g = P(SH, "#1C1A1C") + P("M84,150 Q100,162 116,150 L112,140 Q100,150 88,140Z", "#F4F0E8") + P(NECK, "#F0CDB4")
g += P(blob(70, 98, 11, 17, 301, .14, 8), "#2E2420") + P(blob(130, 100, 10, 15, 302, .14, 8), "#2E2420")
g += P(FACE, "#F3D2BA")
g += P("M70,92 C72,80 84,74 100,76 C114,74 128,80 130,92 C120,86 110,84 100,86 C90,84 80,86 70,92Z", "#2E2420")
g += P(blob(82, 88, 8, 4, 303, .2, 7), "#2E2420")
# the hat: wide brim tipped down over the brow, round crown
g += P("M42,82 C54,70 80,66 100,66 C122,66 148,70 158,80 C150,86 130,84 100,82 C72,82 50,88 42,82Z", "#151315")
g += P("M70,70 C68,44 86,28 104,28 C124,28 136,46 132,70 C120,64 84,64 70,70Z", "#1F1C1F")
g += S("M52,80 C76,74 126,74 150,80", "#3A3538", 1.6, .6)
g += E(84, 118, 6, 4, "#EDA79A") + E(116, 118, 6, 4, "#EDA79A")
g += nose(116, "#D4977E")
NEW["stuart"] = (g, eyes(104, c="#3A3430"), mouth(129, "#C8483A"))

# --- Edgar Degas: Self-Portrait with White Collar, c. 1857, oil on paper on canvas, National
# Gallery of Art 1995.47.7. Thick brown hair swept back, heavy-lidded eyes, short brown beard and
# moustache, white collar, dark coat.
g = P(SH, "#2A2622") + P("M82,150 Q100,164 118,150 L114,140 Q100,152 86,140Z", "#F2EEE4") + P(NECK, "#E8C2A4")
g += P(blob(68, 92, 12, 18, 311, .14, 8), "#5A3E2A") + P(blob(132, 92, 12, 18, 312, .14, 8), "#5A3E2A")
g += P(FACE, "#EBC4A4")
g += P("M66,90 C64,66 82,52 100,52 C120,52 138,66 134,90 C126,76 114,70 100,72 C86,70 74,76 66,90Z", "#5A3E2A")
g += P(blob(92, 60, 14, 7, 313, .2, 8), "#6E4E36")
# beard along the jaw and chin, moustache
g += P("M72,118 C74,132 86,146 100,148 C114,146 126,132 128,118 C122,128 112,136 100,137 C88,136 78,128 72,118Z", "#5E4230")
g += P("M88,124 C94,120 106,120 112,124 C106,123 94,123 88,124Z", "#5E4230")
g += P("M80,100 C84,98 90,98 93,100", "none") + S("M80,99 C84,97 90,97 94,99", "#6A4A36", 2, .7) + S("M106,99 C110,97 116,97 120,99", "#6A4A36", 2, .7)
g += nose(114, "#C98C70")
NEW["degas"] = (g, eyes(104, s=2.4, c="#2E2620"), mouth(129, "#B8483C"))

# --- Frederic Edwin Church: cabinet photograph by Napoleon Sarony, New York (Commons
# "Frederic Edwin Church by Napoleon Sarony.jpg"). High forehead, hair receding and brushed back,
# big bushy side-whiskers joined to a drooping moustache, clean chin; bow tie, dark coat.
# The photo is black and white: hair drawn mid-brown (colour not documented in the source).
g = P(SH, "#3A3430") + P("M86,148 Q100,158 114,148 L112,140 Q100,148 88,140Z", "#F4F0E8")
g += P("M90,150 L100,156 L110,150 L110,160 L100,154 L90,160Z", "#1E1C1E") + P(NECK, "#F0CBB0")
g += P(FACE, "#F1CDB2")
g += P(blob(70, 86, 6, 9, 321, .14, 8), "#7A5A40") + P(blob(130, 86, 6, 9, 322, .14, 8), "#7A5A40")
g += P("M76,74 C82,64 92,60 100,60 C108,60 118,64 124,74 C116,70 108,68 100,68 C92,68 84,70 76,74Z", "#7A5A40", ".85")
# side-whiskers from the temples down the cheeks, joined to a drooping moustache
g += P("M70,92 C62,106 62,124 70,132 C76,136 84,134 88,128 C82,124 78,116 77,106 C76,100 74,96 70,92Z", "#7A5A40")
g += P("M130,92 C138,106 138,124 130,132 C124,136 116,134 112,128 C118,124 122,116 123,106 C124,100 126,96 130,92Z", "#7A5A40")
g += P("M84,128 C90,120 97,121 100,123 C103,121 110,120 116,128 C112,132 106,128 100,127 C94,128 88,132 84,128Z", "#7A5A40")
g += E(84, 114, 5, 3.6, "#EBA295") + E(116, 114, 5, 3.6, "#EBA295")
g += nose(114, "#D2927A")
NEW["church"] = (g, eyes(102, c="#3A3A40"), mouth(132, "#C8483A"))

# --- Raphael: Self-Portrait, c. 1504-1506, Uffizi (Commons "Raffaello Sanzio.jpg"). Young and
# beardless; soft black cap tipped back on the crown; long brown hair to the shoulders; dark eyes;
# long neck; black doublet with a thin white shirt edge.
g = P(SH, "#151315") + P("M84,152 Q100,158 116,152 L114,148 Q100,154 86,148Z", "#F2EEE4") + P(NECK, "#EFCFB2")
g += P(blob(70, 114, 10, 28, 331, .14, 8), "#5A3A24") + P(blob(130, 114, 10, 28, 332, .14, 8), "#5A3A24")
g += P(FACE, "#F2D3B6")
g += P("M66,96 C64,74 82,62 100,62 C118,62 136,74 134,96 C126,84 114,80 100,80 C86,80 74,84 66,96Z", "#5A3A24")
# the cap: a soft black beret worn on the back of the head
g += P("M60,84 C56,62 76,46 102,46 C128,46 148,60 144,80 C134,72 116,68 100,68 C84,68 70,74 60,84Z", "#141214")
g += P(blob(134, 66, 14, 9, 333, .2, 7), "#141214")
g += E(85, 118, 5, 3.4, "#EBA898") + E(115, 118, 5, 3.4, "#EBA898")
g += nose(116, "#D49C80")
NEW["raphael"] = (g, eyes(104, s=2.6, c="#2A2220"), mouth(130, "#C0504A"))

# --- Claude Monet: photograph by Nadar, 1899 (Commons "Claude Monet 1899 Nadar crop.jpg").
# Short cropped white hair, high forehead, a big full white beard down to the chest, heavy
# moustache; white collar, dark coat. (Photo is black and white; the hair and beard read white.)
g = P(SH, "#2A2A30") + P("M86,150 Q100,156 114,150 L112,144 Q100,150 88,144Z", "#F4F0E8") + P(NECK, "#EEC9AC")
g += P(FACE, "#EFC9AA")
g += P("M70,86 C70,66 84,56 100,56 C116,56 130,66 130,86 C124,74 112,70 100,70 C88,70 76,74 70,86Z", "#D8D4CC")
g += P(blob(70, 96, 5, 9, 341, .14, 8), "#D8D4CC") + P(blob(130, 96, 5, 9, 342, .14, 8), "#D8D4CC")
# the beard: full, from the cheekbones down past the chin
g += P("M68,104 C64,128 72,160 100,176 C128,160 136,128 132,104 C126,116 118,124 112,126 C106,124 94,124 88,126 C82,124 74,116 68,104Z", "#E2DED6")
g += P(blob(100, 158, 22, 14, 343, .18, 9), "#E2DED6")
g += P("M84,126 C90,118 97,119 100,121 C103,119 110,118 116,126 C110,128 105,126 100,125 C95,126 90,128 84,126Z", "#DCD8D0")
g += S("M90,140 C92,150 96,160 98,168", "#C9C4BA", 1.4, .6) + S("M110,140 C108,150 104,160 102,168", "#C9C4BA", 1.4, .6)
g += S("M82,98 C86,96 91,96 94,98", "#CFCAC0", 2.4, .9) + S("M106,98 C109,96 114,96 118,98", "#CFCAC0", 2.4, .9)
g += E(84, 114, 5, 3.4, "#E5A08E") + E(116, 114, 5, 3.4, "#E5A08E")
g += nose(114, "#CF8F74")
NEW["monet"] = (g, eyes(104, c="#3A3A44"), mouth(132, "#B8605A"))

# --- James McNeill Whistler: Gold and Brown: Self-Portrait, c. 1896-1898, National Gallery of Art
# 1959.3.2 for the face: dark curly hair, curled moustache, small tuft under the
# lip, white collar, black coat. Pennell, Life (1908): "the white lock and the eyeglass" were part of
# his personality, so both are drawn: a white curl above the brow and a monocle.
g = P(SH, "#121012") + P("M84,150 Q100,160 116,150 L112,142 Q100,150 88,142Z", "#F4F0E8")
g += P("M94,150 L100,156 L106,150 L104,160 L100,157 L96,160Z", "#121012") + P(NECK, "#EDC8A8")
g += P(blob(68, 92, 11, 15, 351, .22, 9), "#2A2220") + P(blob(132, 92, 11, 15, 352, .22, 9), "#2A2220")
g += P(FACE, "#EFCCAE")
g += P("M64,92 C60,66 80,48 100,48 C122,48 142,66 136,92 C128,78 116,72 100,72 C84,72 72,78 64,92Z", "#2A2220")
for i, (x, y) in enumerate([(72, 62), (86, 52), (116, 52), (130, 64), (100, 48)]):
    g += P(blob(x, y, 9, 7, 353 + i, .3, 8), "#2A2220")
# the white lock, a curl above the brow (left of centre)
g += P(blob(90, 70, 7, 5, 360, .3, 8), "#F2EFE8")
# curled moustache and the small tuft under the lip
g += P("M80,126 C86,118 96,120 100,123 C104,120 114,118 120,126 C124,124 126,120 124,118 C126,124 120,130 114,127 C108,126 104,126 100,126 C96,126 92,126 86,127 C80,130 74,124 76,118 C74,120 76,124 80,126Z", "#2A2220")
g += P(blob(100, 142, 3.4, 5, 361, .1, 6), "#2A2220")
g += S("M80,98 C84,95 90,95 94,98", "#2A2220", 2.4, .9) + S("M106,98 C110,95 116,95 120,98", "#2A2220", 2.4, .9)
g += E(84, 116, 5, 3.4, "#E9A091") + E(116, 116, 5, 3.4, "#E9A091")
g += nose(114, "#D0907A")
# the eyeglass over his right eye (our left), with its thin cord
mon = '<circle cx="86" cy="104" r="8" fill="none" stroke="#1A1A1A" stroke-width="1.6"/>'
mon += S("M78,106 C72,120 70,136 74,150", "#1A1A1A", 0.8, .8)
g += mon
NEW["whistler"] = (g, eyes(104, c="#2E2620"), mouth(133, "#B8483C"))

# --- Vincent van Gogh: Self-Portrait, 1889, National Gallery of Art 1998.74.5. Cropped
# orange-red hair, receding at the temples; short ginger beard and moustache; pale face with
# green shadows; blue painter's smock over a white shirt.
g = P(SH, "#2E5A9A") + P("M86,150 Q100,156 114,150 L110,142 Q100,150 90,142Z", "#F2EEE4") + P(NECK, "#E9C9A2")
g += P(FACE, "#EDCFA6")
g += P(blob(84, 104, 10, 12, 371, .2, 8), "#CFE0B8", ".55")
g += P("M72,88 C72,68 86,58 100,58 C116,58 128,68 128,88 C122,76 112,72 100,73 C88,72 78,76 72,88Z", "#D9772E")
g += P(blob(74, 92, 4, 9, 372, .14, 8), "#D9772E") + P(blob(126, 92, 4, 9, 373, .14, 8), "#D9772E")
# beard: short, ginger, along the jaw and chin; moustache
g += P("M70,110 C70,132 84,150 100,152 C116,150 130,132 130,110 C124,124 114,132 100,133 C86,132 76,124 70,110Z", "#C9602A")
g += P("M86,126 C92,120 98,121 100,123 C102,121 108,120 114,126 C108,128 104,127 100,127 C96,127 92,128 86,126Z", "#C9602A")
g += S("M81,99 C85,97 90,97 93,99", "#C9602A", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#C9602A", 2.2, .9)
g += nose(114, "#CE9470")
NEW["vangogh"] = (g, eyes(104, c="#3A6E6A"), mouth(134, "#B8503E"))

# --- Winslow Homer: photograph by Napoleon Sarony (Commons "Winslow Homer by Sarony.jpeg").
# Straw boater with a dark band, short dark hair, big drooping moustache, clean chin, high
# collar and tie, grey suit. (Black-and-white photo: the dark brown hair is a reading, not a
# documented colour.)
g = P(SH, "#7C7A74") + P("M86,148 Q100,156 114,148 L112,140 Q100,148 88,140Z", "#F4F0E8")
g += P("M96,148 L100,166 L104,148Z", "#2A2A2E") + P(NECK, "#EECAAC")
g += P(blob(70, 92, 5, 9, 381, .14, 8), "#3A2E26") + P(blob(130, 92, 5, 9, 382, .14, 8), "#3A2E26")
g += P(FACE, "#F0CBAE")
# the boater: flat crown, dark band, wide flat brim
g += P("M48,80 C60,74 140,74 152,80 C146,86 54,86 48,80Z", "#E0C98A")
g += P("M70,78 L72,52 C86,48 114,48 128,52 L130,78 C116,76 84,76 70,78Z", "#E6D194")
g += P("M71,72 C86,69 114,69 129,72 L130,78 C116,76 84,76 70,78Z", "#2A2A2E")
g += S("M76,60 L124,60", "#C9B072", 1.2, .6) + S("M74,66 L126,66", "#C9B072", 1.2, .6)
# moustache: big, drooping past the corners of the mouth
g += P("M78,130 C84,118 96,118 100,122 C104,118 116,118 122,130 C118,134 114,130 108,128 C104,127 100,127 100,127 C100,127 96,127 92,128 C86,130 82,134 78,130Z", "#3A2E26")
g += S("M82,98 C86,96 91,96 94,98", "#3A2E26", 2.4, .9) + S("M106,98 C109,96 114,96 118,98", "#3A2E26", 2.4, .9)
g += E(84, 114, 5, 3.4, "#E8A090") + E(116, 114, 5, 3.4, "#E8A090")
g += nose(116, "#D09078")
NEW["homer"] = (g, eyes(104, c="#3A3430"), mouth(137, "#B8483C"))

# --- Thomas Gainsborough: Self-Portrait, c. 1759, National Portrait Gallery, London (Commons
# "Thomas Gainsborough by Thomas Gainsborough.jpg"). His own brown hair brushed back and rolled
# over the ears, clean-shaven, black stock, white ruffle, brown coat with gilt buttons.
g = P(SH, "#5A3A28") + P("M88,146 Q100,152 112,146 L110,140 Q100,146 90,140Z", "#1A1818")
g += P(blob(108, 164, 8, 6, 391, .3, 8), "#F4F0E8") + P(NECK, "#F0CDB2")
for x, y in [(78, 166), (78, 176)]:
    g += E(x, y, 2.6, 2.6, "#D9B24A")
g += P(blob(70, 100, 9, 10, 392, .22, 8), "#6A4430") + P(blob(130, 100, 9, 10, 393, .22, 8), "#6A4430")
g += P(FACE, "#F2D0B4")
g += P("M68,96 C64,70 82,54 100,54 C120,54 138,70 132,96 C126,80 114,72 100,72 C86,72 74,80 68,96Z", "#6A4430")
g += S("M72,104 C70,96 72,92 76,90", "#583826", 2.4, .8) + S("M128,104 C130,96 128,92 124,90", "#583826", 2.4, .8)
g += S("M81,99 C85,97 90,97 93,99", "#5A3A28", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#5A3A28", 2.2, .9)
g += E(84, 118, 6, 4, "#EDA79A") + E(116, 118, 6, 4, "#EDA79A")
g += nose(116, "#D4977E")
NEW["gainsborough"] = (g, eyes(104, c="#3A3430"), mouth(130, "#C8483A"))

# ---- NGA heads, batch 5 (December 2026; sheet in museums/nga/design/heads5/) ----
# --- Edouard Manet: photograph by Nadar (Commons "Edouard Manet, en buste, de face - Nadar.jpg").
# High bald forehead, thick wavy hair bunched at the sides, full bushy beard and moustache, dark
# coat, white shirt, dark cravat. (Sepia photo: the chestnut colour is a reading, not documented.)
g = P(SH, "#2C2622") + P("M88,146 Q100,152 112,146 L110,140 Q100,146 90,140Z", "#F2EEE4")
g += P("M94,148 C96,156 104,156 106,148 L104,166 L96,166Z", "#1E1A18") + P(NECK, "#EBC6A6")
g += P(blob(68, 88, 15, 17, 501, .34, 9), "#6A4630") + P(blob(132, 88, 15, 17, 502, .34, 9), "#6A4630")
g += P(blob(76, 70, 9, 8, 503, .3, 8), "#6A4630") + P(blob(124, 70, 9, 8, 504, .3, 8), "#6A4630")
g += P(FACE, "#EFCBAB")
g += P("M74,80 C72,70 78,64 84,64 C80,70 79,76 80,84Z", "#6A4630") + P("M126,80 C128,70 122,64 116,64 C120,70 121,76 120,84Z", "#6A4630")
# beard: full and bushy, from the cheeks to well below the chin
g += P("M70,106 C66,136 80,162 100,166 C120,162 134,136 130,106 C124,122 114,130 100,131 C86,130 76,122 70,106Z", "#6E4A32")
g += P("M84,124 C90,117 97,118 100,121 C103,118 110,117 116,124 C110,128 105,126 100,126 C95,126 90,128 84,124Z", "#6E4A32")
g += S("M81,97 C85,95 90,95 93,97", "#5A3A28", 2.6, .9) + S("M107,97 C110,95 115,95 119,97", "#5A3A28", 2.6, .9)
g += nose(114, "#D2977A")
NEW["manet"] = (g, eyes(103, c="#3A3430"), mouth(134, "#B8503E"))

# --- Thomas Cole: Frederic Edwin Church, Portrait of Thomas Cole, c. 1845, graphite,
# National Gallery of Art 2025.89.17. Neat short hair combed flat, long clean-shaven face,
# high white collar, black bow tie, dark coat. (Pencil drawing: the brown hair is a reading.)
g = P(SH, "#2E3036") + P("M86,146 Q100,154 114,146 L112,138 Q100,146 88,138Z", "#F4F0E8")
g += P(NECK, "#EFCDB0")
g += P("M84,144 L100,150 L116,144 L112,154 L100,152 L88,154Z", "#F4F0E8")
g += P("M90,150 L100,155 L110,150 L110,160 L100,155 L90,160Z", "#1A1A1E")
g += P(FACE, "#F1CFB2")
g += P("M70,92 C68,66 84,56 100,56 C118,56 132,66 130,92 C126,80 116,72 100,72 C92,72 80,74 70,92Z", "#5A4232")
g += S("M80,70 C92,66 108,66 122,72", "#4A3426", 1.4, .6)
g += S("M81,99 C85,97 90,97 93,99", "#4A3426", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#4A3426", 2.2, .9)
g += E(84, 118, 5, 3.4, "#E8A494") + E(116, 118, 5, 3.4, "#E8A494")
g += nose(116, "#D4987C")
NEW["cole"] = (g, eyes(104, c="#3A3A40"), mouth(132, "#C05048"))

# --- John Constable: Ramsay Richard Reinagle, John Constable, c. 1799, National Portrait
# Gallery, London (Commons "John Constable by Ramsay Richard Reinagle.jpg"). Brown hair brushed
# forward over the brow, long sideburns, rosy cheeks, high white cravat, black coat.
g = P(SH, "#1E1E22") + P("M84,144 C90,160 110,160 116,144 L112,138 Q100,148 88,138Z", "#F4F2EC")
g += P(NECK, "#F2D0B6")
g += P("M84,142 C88,152 112,152 116,142 L118,154 C110,162 90,162 82,154Z", "#F4F2EC") + P(blob(100, 160, 8, 6, 511, .3, 8), "#F4F2EC")
g += P(FACE, "#F3D3B8")
g += P("M68,98 C62,66 84,52 102,54 C122,54 138,70 132,98 C128,84 124,78 118,76 C112,82 104,80 96,78 C86,80 78,82 74,88 C72,92 70,96 68,98Z", "#7A5232")
g += P("M70,96 C68,108 70,116 74,120 L76,100Z", "#7A5232") + P("M130,96 C132,108 130,116 126,120 L124,100Z", "#7A5232")
g += S("M81,99 C85,97 90,97 93,99", "#6A4428", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#6A4428", 2.2, .9)
g += E(84, 116, 7, 4.6, "#EE9A8C") + E(116, 116, 7, 4.6, "#EE9A8C")
g += nose(116, "#D8987E")
NEW["constable"] = (g, eyes(104, c="#4A3A30"), mouth(131, "#C8483A"))

# ---- NGA heads, batch 6 (December 2026; sheet in museums/nga/design/heads6/) ----
# --- J. M. W. Turner: Self-Portrait, c. 1799, Tate (Commons "Turner selfportrait (cropped).jpg").
# Tousled fair hair over the brow and ears, blue-grey eyes, long nose, clean-shaven, loose white
# cravat, dark coat with a blue lining at the collar.
g = P(SH, "#2A2624") + P("M80,146 C82,156 90,162 94,160 L92,146Z", "#3A5A8A") + P("M120,146 C118,156 110,162 106,160 L108,146Z", "#3A5A8A")
g += P(NECK, "#F0CBAA")
g += P("M84,142 C90,154 110,154 116,142 L114,158 C108,166 92,166 86,158Z", "#F4F0E6") + P(blob(100, 164, 9, 7, 601, .35, 8), "#F4F0E6")
g += P(blob(70, 96, 9, 13, 602, .3, 9), "#CBB48A") + P(blob(130, 96, 9, 13, 603, .3, 9), "#CBB48A")
g += P(FACE, "#F1C9A8")
g += P("M66,98 C60,66 82,52 100,52 C122,52 140,66 134,98 C130,84 122,76 114,76 C108,84 98,80 90,78 C80,80 72,86 66,98Z", "#CBB48A")
g += S("M84,64 C92,72 96,74 100,74", "#B39C74", 1.4, .7) + S("M106,62 C112,70 116,72 120,72", "#B39C74", 1.4, .7)
g += S("M81,99 C85,97 90,97 93,99", "#9A8460", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#9A8460", 2.2, .9)
g += E(84, 118, 6, 3.8, "#E89A86") + E(116, 118, 6, 3.8, "#E89A86")
g += nose(118, "#D08C70")
NEW["turner"] = (g, eyes(104, c="#5A7A8A"), mouth(133, "#B8483C"))

# ---- NGA heads, batch 7 (December 2026; sheet in museums/nga/design/heads7/) ----
# --- Francisco Goya: portrait by Vicente López Portaña, 1826, Prado (Commons "Vicente López Portaña -
# el pintor Francisco de Goya.jpg"). Heavy, broad face with jowls, bald crown, grey hair in tufts over
# the ears, a set frown, white shirt with a frilled front, grey-green coat.
g = P(SH, "#5E6A5C") + P("M80,146 C84,158 92,164 96,162 L94,146Z", "#4C584C") + P("M120,146 C116,158 108,164 104,162 L106,146Z", "#4C584C")
g += P(NECK, "#E8BFA0")
g += P("M86,142 C92,152 108,152 114,142 L112,160 C106,168 94,168 88,160Z", "#F4F0E6")
g += P(blob(100, 160, 8, 9, 701, .4, 9), "#F4F0E6") + S("M96,152 C99,156 101,156 104,152", "#D8D2C4", 1.2, .8) + S("M95,160 C99,164 101,164 105,160", "#D8D2C4", 1.2, .8)
g += P(blob(66, 98, 9, 12, 702, .35, 9), "#C9C4BA") + P(blob(134, 98, 9, 12, 703, .35, 9), "#C9C4BA")
g += P(FACE, "#E9BC9C")
# jowls: the lower cheeks fill out past the jaw
g += P(blob(76, 124, 9, 12, 704, .12, 8), "#E9BC9C") + P(blob(124, 124, 9, 12, 705, .12, 8), "#E9BC9C")
g += P(blob(100, 64, 7, 4, 706, .4, 7), "#C9C4BA", .8) + P(blob(76, 80, 7, 9, 707, .3, 7), "#C9C4BA") + P(blob(124, 80, 7, 9, 708, .3, 7), "#C9C4BA")
g += S("M80,98 C85,95 90,95 94,98", "#6A6058", 2.8, .9) + S("M106,98 C110,95 115,95 120,98", "#6A6058", 2.8, .9)
g += S("M96,93 L98,99", "#C08E70", 1.2, .7) + S("M104,93 L102,99", "#C08E70", 1.2, .7)
g += S("M90,134 C96,132 104,132 110,134", "#C08E70", 1.2, .5)
g += E(82, 118, 7, 4.4, "#E0907C") + E(118, 118, 7, 4.4, "#E0907C")
g += nose(117, "#C88468")
NEW["goya"] = (g, eyes(104, c="#3A3028"), mouth(130, "#A8483C"))

# --- Samuel F. B. Morse: photograph by Mathew Brady's studio, c. 1866-1872 (Commons "Samuel Morse.jpg").
# White hair swept back and over the ears, a long full white beard falling over the chest,
# light eyes under strong brows, dark coat with a row of medals.
g = P(SH, "#262428") + P(NECK, "#EECDB4")
g += P(blob(68, 96, 10, 15, 711, .3, 9), "#F2F0EA") + P(blob(132, 96, 10, 15, 712, .3, 9), "#F2F0EA")
g += P(FACE, "#F0CDB2")
g += P("M68,96 C62,66 82,52 100,52 C120,52 138,66 132,96 C126,80 116,72 100,72 C86,72 74,80 68,96Z", "#F2F0EA")
g += S("M80,62 C90,58 110,58 122,64", "#D8D4CA", 1.4, .7)
# the beard: from the cheeks to well below the chin
g += P("M72,112 C70,134 78,170 100,186 C122,170 130,134 128,112 C122,124 116,132 112,130 C106,126 94,126 88,130 C84,132 78,124 72,112Z", "#F4F2EC")
g += P("M84,126 C90,120 96,120 100,123 C104,120 110,120 116,126 C110,130 104,128 100,128 C96,128 90,130 84,126Z", "#E4E0D6")
g += S("M90,150 C94,160 96,168 98,176", "#D8D4CA", 1.2, .6) + S("M110,150 C106,160 104,168 102,176", "#D8D4CA", 1.2, .6)
g += E(72, 178, 2.6, 2.6, "#D8B450") + E(64, 176, 2.4, 2.4, "#D0D0D4") + E(136, 178, 2.6, 2.6, "#D8B450")
g += S("M81,98 C85,95 90,95 93,98", "#8A847A", 2.6, .9) + S("M107,98 C110,95 115,95 119,98", "#8A847A", 2.6, .9)
g += E(84, 114, 5, 3.4, "#E8A090") + E(116, 114, 5, 3.4, "#E8A090")
g += nose(115, "#D09078")
NEW["morse"] = (g, eyes(104, c="#4A5A68"), mouth(136, "#B8483C"))

# ---- NGA heads, batch 8 (December 2026; sheet in museums/nga/design/heads8/) ----
# --- Bartolomé Esteban Murillo: Self-Portrait, c. 1670-1673, National Gallery, London (Commons
# "Autorretrato de Murillo.jpg"). Long dark brown hair falling to the shoulders, high receding
# forehead, thin moustache, heavy-lidded eyes, wide white lace collar, black clothes.
g = P(SH, "#1E1C1E") + P(NECK, "#EEC6A8")
g += P(blob(66, 116, 13, 30, 801, .25, 10), "#4A3628") + P(blob(134, 116, 13, 30, 802, .25, 10), "#4A3628")
g += P("M62,150 C74,140 90,146 100,152 C110,146 126,140 138,150 C142,162 132,170 120,168 C112,170 106,166 100,162 C94,166 88,170 80,168 C68,170 58,162 62,150Z", "#F2EEE4")
g += S("M70,156 C76,160 82,160 86,158", "#D6D0C2", 1.2, .8) + S("M114,158 C118,160 124,160 130,156", "#D6D0C2", 1.2, .8) + S("M92,160 C96,164 104,164 108,160", "#D6D0C2", 1.2, .8)
g += P(FACE, "#EFC6A6")
g += P("M68,100 C64,76 78,58 92,56 C86,64 82,74 80,86 C76,90 72,94 68,100Z", "#4A3628") + P("M132,100 C136,76 122,58 108,56 C114,64 118,74 120,86 C124,90 128,94 132,100Z", "#4A3628")
g += S("M81,99 C85,97 90,97 93,99", "#4A3628", 2.2, .9) + S("M107,99 C110,97 115,97 119,99", "#4A3628", 2.2, .9)
g += S("M83,103 C86,101 90,101 92,103", "#C89A80", 1.2, .6) + S("M108,103 C110,101 114,101 117,103", "#C89A80", 1.2, .6)
g += P("M90,124 C94,121 98,122 100,123 C102,122 106,121 110,124 C106,125 102,125 100,125 C98,125 94,125 90,124Z", "#4A3628", .85)
g += E(84, 116, 6, 3.6, "#E8A090") + E(116, 116, 6, 3.6, "#E8A090")
g += nose(116, "#D09078")
NEW["murillo"] = (g, eyes(105, c="#3A2C24"), mouth(130, "#B04A40"))

# --- George Caleb Bingham: Self-Portrait of the Artist, c. 1834-1835, Saint Louis Art Museum (Commons
# "George Caleb Bingham - Self-Portrait of the Artist.jpg"). Short dark hair brushed up and to the
# side with a curl over the brow, clean-shaven, ruddy cheeks, high white collar, black coat and stock.
g = P(SH, "#1A1A1E") + P(NECK, "#F0C8A6")
g += P("M84,140 L90,158 L100,148 L110,158 L116,140 C110,146 90,146 84,140Z", "#F4F0E8") + P("M94,150 L100,160 L106,150 C102,148 98,148 94,150Z", "#1A1A1E")
g += P(blob(70, 96, 7, 11, 811, .3, 8), "#2A2220") + P(blob(130, 96, 7, 11, 812, .3, 8), "#2A2220")
g += P(FACE, "#F2C6A2")
g += P("M68,94 C64,70 80,52 102,52 C122,52 138,64 134,92 C130,80 122,72 112,70 C104,76 92,74 84,74 C76,78 72,86 68,94Z", "#2A2220")
g += P(blob(108, 60, 12, 8, 813, .35, 8), "#2A2220") + P("M84,74 C90,82 98,84 104,80 C98,78 92,76 84,74Z", "#2A2220")
g += S("M81,98 C85,96 90,96 93,98", "#2A2220", 2.4, .9) + S("M107,98 C110,96 115,96 119,98", "#2A2220", 2.4, .9)
g += E(82, 118, 7, 4.4, "#E8907C") + E(118, 118, 7, 4.4, "#E8907C")
g += nose(116, "#D08468")
NEW["bingham"] = (g, eyes(104, c="#3A3430"), mouth(130, "#B8483C"))

# ---- NGA heads, batch 9 (December 2026; sheet in museums/nga/design/heads9/) ----
# --- George Inness: cabinet card by Napoleon Sarony, after 1875 (Commons "George Inness by
# Napoleon Sarony.jpg", public domain). Dark wavy hair swept back over the ears, high forehead,
# small oval wire spectacles, long dark beard going grey at the chin, moustache, dark coat with a
# velvet collar over a white shirt.
g = P(SH, "#2A2624") + P("M76,146 C84,140 92,142 100,150 C108,142 116,140 124,146 L118,160 L82,160Z", "#4A4038") + P(NECK, "#EFC8A6")
g += P(blob(66, 98, 12, 18, 901, .3, 9), "#3A2E26") + P(blob(134, 98, 12, 18, 902, .3, 9), "#3A2E26")
g += P(FACE, "#F0C9A6")
g += P("M66,96 C60,68 80,48 102,48 C124,48 140,64 134,94 C130,78 124,64 112,58 C100,55 86,57 78,63 C72,72 68,84 66,96Z", "#3A2E26")
g += P(blob(84, 54, 11, 6, 903, .35, 8), "#3A2E26") + P(blob(118, 54, 10, 6, 904, .35, 8), "#3A2E26")
# long beard from the cheeks to well below the chin, greying at the tip
g += P("M76,116 C74,140 84,170 100,184 C116,170 126,140 124,116 C122,124 116,132 112,130 C106,126 94,126 88,130 C84,132 78,124 72,114Z", "#4A3C32")
g += P("M90,160 C94,172 98,180 100,184 C104,178 108,170 110,160 C104,166 96,166 90,160Z", "#8A8078")
g += P("M84,126 C90,119 96,120 100,123 C104,120 110,119 116,126 C110,130 104,128 100,128 C96,128 90,130 84,126Z", "#3A2E26")
g += S("M81,97 C85,95 90,95 93,97", "#3A2E26", 2.4, .9) + S("M107,97 C110,95 115,95 119,97", "#3A2E26", 2.4, .9)
g += E(83, 116, 5, 3.2, "#E8A090") + E(117, 116, 5, 3.2, "#E8A090")
g += nose(115, "#D09078")
# small oval wire spectacles
spec = '<ellipse cx="86" cy="105" rx="8" ry="5.6" fill="none" stroke="#8A7A5A" stroke-width="1.4"/>'
spec += '<ellipse cx="114" cy="105" rx="8" ry="5.6" fill="none" stroke="#8A7A5A" stroke-width="1.4"/>'
spec += S("M94,104 C97,102 103,102 106,104", "#8A7A5A", 1.2, .9) + S("M78,104 L68,101", "#8A7A5A", 1.1, .8) + S("M122,104 L132,101", "#8A7A5A", 1.1, .8)
NEW["inness"] = (g, eyes(105, c="#3A3430") + spec, mouth(134, "#B05048"))

# --- Hiram Powers: albumen photograph, c. 1860s, signed "Hiram Powers" (en.wikipedia
# "Hiram_Powers1.jpg"). Embroidered round skullcap, grey-white hair at the sides, deep-set
# eyes under strong brows, long nose, short white chin beard, dark suit and loose dark cravat.
g = P(SH, "#2A2A30") + P("M84,142 L90,156 L100,148 L110,156 L116,142 C110,148 90,148 84,142Z", "#F2EEE6")
g += P("M90,150 C94,146 106,146 110,150 C106,158 94,158 90,150Z", "#3A3440") + P(NECK, "#EEC9AC")
g += P(blob(68, 100, 9, 14, 911, .35, 9), "#E6E2DA") + P(blob(132, 100, 9, 14, 912, .35, 9), "#E6E2DA")
g += P(FACE, "#EFC9AA")
# the embroidered skullcap
g += P("M70,80 C70,58 84,48 100,48 C116,48 130,58 130,80 C120,74 110,72 100,72 C90,72 80,74 70,80Z", "#8A5A48")
g += S("M74,72 C86,66 114,66 126,72", "#C89A70", 1.4, .8) + S("M76,62 C88,56 112,56 124,62", "#C89A70", 1.2, .7)
for i, x in enumerate([82, 92, 102, 112, 120]):
    g += E(x, 66 - (i % 2) * 6, 1.6, 1.6, "#D8B080")
# short white chin beard
g += P("M80,128 C82,146 90,162 100,166 C110,162 118,146 120,128 C114,136 108,140 100,140 C92,140 86,136 80,128Z", "#F0EEE8")
g += P("M88,127 C94,123 98,124 100,125 C102,124 106,123 112,127 C106,129 104,128 100,128 C96,128 94,129 88,127Z", "#E2DED6")
g += S("M80,97 C85,94 90,94 94,97", "#6A6460", 2.8, .9) + S("M106,97 C110,94 115,94 120,97", "#6A6460", 2.8, .9)
g += E(84, 116, 5, 3.2, "#E4A090") + E(116, 116, 5, 3.2, "#E4A090")
g += nose(117, "#CC8C74")
NEW["powers"] = (g, eyes(105, c="#3A3A40"), mouth(134, "#B05048"))

# ---- NGA heads, batch 10 (December 2026; sheet in museums/nga/design/heads10/) ----
# --- Robert S. Duncanson: photograph, c. 1860s, unknown photographer (Commons "Robert S. Duncanson
# (1821-1872).jpg", public domain). Warm brown skin, high bald crown with thick dark curly hair
# at the sides, heavy dark moustache, strong brows, dark coat, white collar and light tie.
g = P(SH, "#24222A") + P("M84,142 L90,158 L100,148 L110,158 L116,142 C110,148 90,148 84,142Z", "#F2EEE6")
g += P("M94,148 L100,160 L106,148 C102,146 98,146 94,148Z", "#C8C0B0") + P(NECK, "#B07A58")
g += P(blob(66, 96, 11, 17, 1001, .4, 10), "#241C18") + P(blob(134, 96, 11, 17, 1002, .4, 10), "#241C18")
g += P(FACE, "#B98262")
g += P("M70,84 C70,64 84,54 100,54 C116,54 130,64 130,84 C126,74 118,68 112,66 C104,64 96,64 88,66 C80,68 74,74 70,84Z", "#241C18", ".9")
g += P("M78,74 C84,64 94,60 104,60 C112,60 120,64 124,72 C114,66 90,66 78,74Z", "#B98262")
g += P(blob(70, 80, 6, 8, 1003, .4, 8), "#241C18") + P(blob(130, 80, 6, 8, 1004, .4, 8), "#241C18")
g += P("M80,128 C84,118 94,118 100,122 C106,118 116,118 120,128 C114,126 108,126 100,127 C92,126 86,126 80,128Z", "#241C18")
g += S("M80,96 C85,93 90,93 94,96", "#241C18", 3, .9) + S("M106,96 C110,93 115,93 120,96", "#241C18", 3, .9)
g += E(83, 116, 5, 3.2, "#C8705C") + E(117, 116, 5, 3.2, "#C8705C")
g += nose(116, "#9A6448")
NEW["duncanson"] = (g, eyes(105, c="#2A201A"), mouth(136, "#8A4A3C"))

# ---- NGA heads, batch 11 (December 2026; sheet in museums/nga/design/heads11/) ----
# --- Paul Gauguin: photograph "Paul Gauguin Wearing a Breton Jacket", c. 1891, by Louis-Maurice
# Boutet de Monvel (Commons "Paul Gauguin 1891.png", public domain). Fair skin, thick wavy dark
# brown hair swept back and tousled on the crown, heavy-lidded eyes, hooked nose, drooping
# moustache, white collar, embroidered Breton jacket band at the neck.
g = P(SH, "#2A3550") + P("M70,150 L84,140 L100,154 L116,140 L130,150 L130,166 L70,166Z", "#2E4A7A")
g += S("M74,156 L82,150 L90,156 L98,150 L106,156 L114,150 L122,156", "#E0A030", 3, .9)
g += S("M74,162 L126,162", "#C8503C", 2.5, .8)
g += P("M86,140 L94,152 L100,146 L106,152 L114,140 C108,144 92,144 86,140Z", "#F2EEE6") + P(NECK, "#E2B894")
g += P(blob(68, 94, 12, 19, 1101, .45, 10), "#3A2618") + P(blob(132, 94, 12, 19, 1102, .45, 10), "#3A2618")
g += P(FACE, "#EEC7A2")
g += P("M66,90 C62,62 80,44 102,44 C124,44 140,60 134,90 C130,80 124,72 114,70 C106,68 94,68 86,70 C76,74 70,80 66,90Z", "#3A2618")
g += P(blob(84, 50, 12, 8, 1103, .5, 9), "#3A2618") + P(blob(112, 47, 13, 8, 1104, .5, 9), "#3A2618")
g += S("M80,95 C86,92 92,92 96,95", "#3A2618", 3, .9) + S("M104,95 C108,92 114,92 120,95", "#3A2618", 3, .9)
g += S("M82,104 C86,101 92,101 96,104", "#B8876A", 2.2, .9) + S("M104,104 C108,101 114,101 118,104", "#B8876A", 2.2, .9)
g += P("M99,98 C97,106 94,112 92,117 C95,121 103,122 107,119 C106,113 104,106 102,98Z", "#CC9474") + S("M93,117 C97,120 102,121 106,119", "#A8705A", 2, .8)
g += P("M84,128 C88,120 96,119 100,123 C104,119 112,120 116,128 C112,132 108,128 100,127 C92,128 88,132 84,128Z", "#3A2618")
g += E(84, 116, 5, 3, "#E09A84") + E(116, 116, 5, 3, "#E09A84")
NEW["gauguin"] = (g, eyes(108, c="#3A2A20"), mouth(135, "#9A5A4A"))

# ---- NGA heads, batch 13 (December 2026; sheet in museums/nga/design/heads13/) ----
# --- Filippino Lippi: self-portrait in the fresco "Disputation with Simon Magus and Crucifixion
# of Saint Peter", Brancacci Chapel, Santa Maria del Carmine, Florence, c. 1482-85 (Commons
# "Filippino Lippi 007.jpg", Yorck Project, public domain). Young, clean-shaven, thick curly
# dark-brown hair to the jaw, deep-blue soft cap, long straight nose, brown eyes, green cloak with
# a white collar over a red garment.
g = P(SH, "#7FB59A") + P("M70,150 L86,140 L100,152 L114,140 L130,150 L130,166 L70,166Z", "#8A2E2A")
g += P("M60,166 C66,150 78,142 90,141 L84,166Z", "#7FB59A") + P("M86,140 L100,150 L114,140 C110,145 90,145 86,140Z", "#F2EEE6")
g += P(NECK, "#D9A47C")
g += P(blob(68, 108, 20, 30, 1301, .55, 12), "#4A2E1C") + P(blob(132, 108, 20, 30, 1302, .55, 12), "#4A2E1C")
g += P(blob(66, 132, 11, 10, 1305, .6, 9), "#4A2E1C") + P(blob(134, 132, 11, 10, 1306, .6, 9), "#4A2E1C")
g += P(FACE, "#E6B48C")
g += P("M64,96 C60,70 76,54 100,54 C124,54 140,70 136,96 C130,84 122,78 112,76 C102,74 94,74 86,76 C76,80 68,86 64,96Z", "#4A2E1C")
g += P(blob(72, 78, 10, 10, 1303, .5, 9), "#4A2E1C") + P(blob(128, 78, 10, 10, 1304, .5, 9), "#4A2E1C")
g += P("M56,80 C54,48 78,30 106,30 C134,30 150,46 150,70 C150,78 146,84 142,84 C134,70 118,62 100,62 C82,62 68,70 60,84 C57,84 56,82 56,80Z", "#2F4F8C")
g += S("M64,70 C80,58 120,56 140,66", "#24407A", 2.5, .7)
g += S("M80,95 C86,92 92,92 96,95", "#4A2E1C", 3, .9) + S("M104,95 C108,92 114,92 120,95", "#4A2E1C", 3, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#C98E6A") + S("M95,118 C98,120 102,121 105,119", "#A8705A", 2, .8)
g += E(84, 117, 5, 3, "#E0907A") + E(116, 117, 5, 3, "#E0907A")
NEW["filippino"] = (g, eyes(108, c="#5A3A22"), mouth(133, "#A85A4A"))

# --- Diego Velázquez: self-portrait, c. 1650, Museo de Bellas Artes, Valencia (Commons
# "Diego Velázquez - Self-Portrait - WGA24430.jpg", public domain). Olive skin, long dark hair
# parted and falling in a full mass to the jaw, heavy eyebrows, upturned moustache, small tuft
# under the lip, flat white golilla collar, black clothes.
g = P(SH, "#22201E") + P("M52,150 C70,138 130,138 148,150 C142,158 122,160 100,160 C78,160 58,158 52,150Z", "#F2EEE6")
g += P(NECK, "#D2A07C")
g += P(blob(62, 104, 23, 33, 1311, .5, 12), "#2A1E18") + P(blob(138, 104, 23, 33, 1312, .5, 12), "#2A1E18")
g += P(FACE, "#E0B08A")
g += P("M62,98 C56,64 78,44 102,44 C126,44 144,62 138,98 C132,82 124,72 110,68 L102,62 L96,68 C82,72 70,82 62,98Z", "#2A1E18")
g += S("M78,93 C85,89 92,89 97,93", "#2A1E18", 4, .95) + S("M103,93 C108,89 115,89 122,93", "#2A1E18", 4, .95)
g += S("M82,103 C86,101 92,101 96,103", "#A87A5A", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#A87A5A", 2, .8)
g += P("M99,96 C97,106 94,112 92,118 C95,122 104,123 108,119 C106,112 104,104 102,96Z", "#C48A66") + S("M93,118 C97,121 103,122 107,119", "#9A6448", 2, .8)
g += P("M100,123 C92,121 86,123 80,119 C82,125 90,128 100,127 C110,128 118,125 120,119 C114,123 108,121 100,123Z", "#2A1E18") + S("M80,119 C78,116 77,113 78,110", "#2A1E18", 2.5, .9) + S("M120,119 C122,116 123,113 122,110", "#2A1E18", 2.5, .9)
g += P("M98,140 L102,140 L101,146 L99,146Z", "#2A1E18")
g += E(84, 116, 4, 3, "#D88A74") + E(116, 116, 4, 3, "#D88A74")
NEW["velazquez"] = (g, eyes(108, c="#2A1E18"), mouth(134, "#9A5A4A"))

# ---- NGA heads, batch 14 (December 2026; sheet in museums/nga/design/heads14/) ----
# --- Pietro Perugino: self-portrait in the frescoes of the Sala dell'Udienza, Collegio del Cambio,
# Perugia, c. 1500 (Commons "Pietro Perugino 031.jpg", Yorck Project, public domain). Broad, fleshy
# face with heavy jowls, small down-turned mouth, red soft cap, straight brown hair to the shoulders,
# black robe with a thin white collar.
g = P(SH, "#1E1C1E") + P("M84,141 C92,146 108,146 116,141 L114,146 C106,149 94,149 86,146Z", "#F2EEE6")
g += P(NECK, "#E8BFA0")
g += P(blob(62, 116, 18, 34, 1401, .4, 11), "#6A4428") + P(blob(138, 116, 18, 34, 1402, .4, 11), "#6A4428")
g += P(FACE, "#F0CBAE") + P(blob(100, 118, 38, 26, 1403, .1, 14), "#F0CBAE")
g += P("M60,78 C58,50 80,36 102,36 C124,36 144,50 140,78 C130,70 118,66 100,66 C82,66 70,70 60,78Z", "#C8503C")
g += S("M64,74 C82,64 118,64 136,74", "#A83C2C", 2.5, .7)
g += S("M80,94 C86,91 92,91 96,94", "#7A5A40", 2.5, .9) + S("M104,94 C108,91 114,91 120,94", "#7A5A40", 2.5, .9)
g += S("M82,103 C86,100 92,100 96,103", "#C0927A", 2, .8) + S("M104,103 C108,100 114,100 118,103", "#C0927A", 2, .8)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D8A486")
g += S("M74,124 C78,136 88,142 100,143 C112,142 122,136 126,124", "#D8A486", 2.2, .6)
g += E(80, 116, 7, 5, "#E8988A") + E(120, 116, 7, 5, "#E8988A")
NEW["perugino"] = (g, eyes(108, c="#4A3424"), mouth(134, "#B06A5A"))

# --- Gian Lorenzo Bernini: self-portrait as a young man, c. 1623, Galleria Borghese, Rome (Commons
# "Gian Lorenzo Bernini, self-portrait, c1623.jpg", public domain). Olive skin, thick tousled black
# hair, wide intense dark eyes under strong brows, thin moustache, flat white collar, dark clothes.
g = P(SH, "#26221E") + P("M58,148 C72,138 128,138 142,148 C136,156 120,158 100,158 C80,158 64,156 58,148Z", "#F2EEE6")
g += P(NECK, "#C99A74")
g += P(blob(64, 100, 19, 28, 1411, .35, 11), "#1E1714") + P(blob(136, 100, 19, 28, 1412, .35, 11), "#1E1714")
g += P(FACE, "#D8A882")
g += P("M62,94 C56,58 80,40 104,40 C128,40 146,58 138,94 C134,80 126,70 114,66 C104,74 90,72 82,68 C72,74 66,82 62,94Z", "#1E1714")
g += P(blob(82, 52, 18, 12, 1413, .3, 9), "#1E1714") + P(blob(116, 50, 19, 12, 1414, .3, 9), "#1E1714")
g += S("M78,92 C85,88 92,88 97,92", "#1E1714", 4, .95) + S("M103,92 C108,88 115,88 122,92", "#1E1714", 4, .95)
g += S("M82,103 C86,101 92,101 96,103", "#A47456", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#A47456", 2, .8)
g += P("M99,96 C97,106 94,112 92,118 C95,122 104,123 108,119 C106,112 104,104 102,96Z", "#C08A64")
g += P("M88,126 C94,123 100,124 100,125 C100,124 106,123 112,126 C106,127 100,127 100,127 C100,127 94,127 88,126Z", "#1E1714")
NEW["bernini"] = (g, eyes(108, c="#1E1714"), mouth(134, "#A85A4A"))

# --- Sir Joshua Reynolds: self-portrait, c. 1750, Yale Center for British Art, New Haven (Commons
# "Sir Joshua Reynolds - Self-Portrait - Google Art Project (2315517).jpg", public domain). Young,
# fair skin, pink cheeks, brown hair brushed back with soft curls over the ears, white shirt open at
# the neck under a dark brown coat.
g = P(SH, "#4A3628") + P("M86,140 L94,152 L100,146 L106,152 L114,140 C108,144 92,144 86,140Z", "#F2EEE6")
g += P("M100,146 L104,166 L96,166Z", "#F2EEE6") + P(NECK, "#EEC7A6")
g += P(blob(68, 92, 15, 18, 1421, .5, 10), "#7A5638") + P(blob(132, 92, 15, 18, 1422, .5, 10), "#7A5638") + P(blob(70, 112, 9, 9, 1425, .5, 9), "#7A5638") + P(blob(130, 112, 9, 9, 1426, .5, 9), "#7A5638")
g += P(FACE, "#F2D0B2")
g += P("M66,86 C60,70 64,56 74,50 C76,42 88,38 96,42 C102,36 114,38 118,44 C128,44 138,54 136,66 C140,74 138,82 134,88 C126,74 116,68 102,68 C88,68 74,74 66,86Z", "#7A5638") + S("M78,60 C90,52 110,50 124,58", "#5E4028", 2.2, .6)
g += S("M80,56 C92,46 112,44 126,52", "#5E4028", 2.5, .7) + S("M76,66 C90,54 114,52 130,62", "#5E4028", 2.5, .6)
g += S("M80,94 C86,91 92,91 96,94", "#6A4A30", 2.5, .9) + S("M104,94 C108,91 114,91 120,94", "#6A4A30", 2.5, .9)
g += S("M82,103 C86,101 92,101 96,103", "#C8A08A", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#C8A08A", 2, .8)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#DDAA8C")
g += E(82, 116, 6, 4, "#EA9A8C") + E(118, 116, 6, 4, "#EA9A8C")
NEW["reynolds"] = (g, eyes(108, c="#4A3A2C"), mouth(134, "#B8645A"))

# ---- NGA heads, batch 16 (December 2026; sheet in museums/nga/design/heads16/) ----
# --- Pierre-Auguste Renoir: photograph, c. 1875 (Commons "Pierre Auguste Renoir, uncropped image.jpg",
# Musée d'Orsay, public domain). Lean face, brown hair swept back from a high forehead, pointed brown
# beard and moustache, white stand collar, black bow tie, dark jacket.
g = P(SH, "#2C2A2C") + P("M84,140 L100,150 L116,140 L114,148 L100,156 L86,148Z", "#F2EEE6")
g += P("M90,148 L100,152 L110,148 L108,156 L100,153 L92,156Z", "#141214")
g += P(NECK, "#E6BC9C") + P(FACE, "#EEC8A8")
g += P("M66,98 C60,66 76,46 100,45 C124,45 140,64 134,98 C131,86 126,78 118,73 C110,69 92,69 84,73 C76,78 70,86 66,98Z", "#6E4E34")
g += S("M78,62 C88,54 112,52 126,60", "#5A3E28", 2.2, .6) + P(blob(69, 102, 4, 9, 1601, .3, 8), "#6E4E34") + P(blob(131, 102, 4, 9, 1602, .3, 8), "#6E4E34")
g += P("M76,118 C78,140 90,156 100,160 C110,156 122,140 124,118 C118,126 110,128 100,128 C90,128 82,126 76,118Z", "#7A5638")
g += P("M84,122 C90,118 96,118 100,121 C104,118 110,118 116,122 C110,125 104,124 100,124 C96,124 90,125 84,122Z", "#6A4A30")
g += S("M80,92 C86,89 92,89 96,92", "#5E4430", 2.5, .9) + S("M104,92 C108,89 114,89 120,92", "#5E4430", 2.5, .9)
g += S("M82,103 C86,101 92,101 96,103", "#C49A80", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#C49A80", 2, .8)
g += P("M99,96 C98,104 96,110 94,116 C97,119 103,120 106,117 C105,111 103,104 101,96Z", "#D8A688")
NEW["renoir"] = (g, eyes(108, c="#3E3428"), mouth(134, "#A8645A"))

# --- Amedeo Modigliani: photograph by Paul Guillaume in the studio, 1915 (Commons "Amedeo Modigliani in
# his studio.jpg", public domain). Square jaw, clean-shaven, thick dark wavy hair, heavy brows, white
# shirt open at the neck, brown corduroy jacket.
g = P(SH, "#6A5038") + S("M70,170 C76,160 78,152 82,146", "#54402C", 2.2, .6) + S("M130,170 C124,160 122,152 118,146", "#54402C", 2.2, .6)
g += P("M84,140 L100,156 L116,140 L112,150 L100,162 L88,150Z", "#F2EEE6")
g += P(NECK, "#DDB08C") + P(FACE, "#E6BC98") + P(blob(100, 124, 30, 18, 1611, .1, 12), "#E6BC98")
g += P("M64,100 C56,62 76,40 100,40 C126,40 146,62 136,100 C132,86 126,78 116,73 C110,79 92,79 86,73 C76,78 68,88 64,100Z", "#1C1816")
g += S("M76,56 C86,48 96,50 104,46 C112,50 120,48 128,56", "#3A322C", 2.2, .6) + P(blob(68, 102, 5, 9, 1614, .3, 8), "#1C1816") + P(blob(132, 102, 5, 9, 1615, .3, 8), "#1C1816")
g += S("M79,93 C85,90 92,90 97,92", "#1C1816", 3, .9) + S("M103,92 C108,90 115,90 121,93", "#1C1816", 3, .9)
g += S("M82,103 C86,101 92,101 96,103", "#B88A6C", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#B88A6C", 2, .8)
g += P("M99,96 C97,106 95,112 93,118 C96,122 104,123 107,119 C105,112 103,104 101,96Z", "#CC9A78")
g += S("M80,136 C88,146 112,146 120,136", "#C9A080", 2, .5)
NEW["modigliani"] = (g, eyes(108, c="#2A221C"), mouth(134, "#A85E52"))

# --- Henri de Toulouse-Lautrec: photograph by Paul Sescau, 1894 (Commons "Photolautrec.jpg", public
# domain). Black bowler hat, small round pince-nez, thick black beard and moustache, dark coat, white
# collar and dark tie.
g = P(SH, "#232026") + P("M86,140 L100,150 L114,140 L112,148 L100,154 L88,148Z", "#F2EEE6")
g += P("M96,150 L104,150 L106,168 L100,172 L94,168Z", "#4A3E44")
g += P(NECK, "#E8C2A2") + P(FACE, "#F0CCAE")
g += P(blob(69, 98, 4, 8, 1621, .3, 8), "#1A1716") + P(blob(131, 98, 4, 8, 1622, .3, 8), "#1A1716")
g += P("M72,114 C70,138 84,160 100,164 C116,160 130,138 128,114 C122,124 112,128 100,128 C88,128 78,124 72,114Z", "#1A1716")
g += P("M82,122 C90,117 96,117 100,120 C104,117 110,117 118,122 C110,126 104,125 100,125 C96,125 90,126 82,122Z", "#1A1716")
g += P("M56,74 C62,72 70,71 74,70 C74,48 86,34 100,34 C114,34 126,48 126,70 C130,71 138,72 144,74 C142,80 130,82 100,82 C70,82 58,80 56,74Z", "#141214")
g += S("M74,68 C90,64 110,64 126,68", "#3A3438", 3, .8)
g += S("M80,93 C86,90 92,90 96,93", "#1A1716", 3, .9) + S("M104,93 C108,90 114,90 120,93", "#1A1716", 3, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#DCA88A")
GL = S("M80,108 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0", "#2A2220", 1.8, .9) + S("M106,108 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0", "#2A2220", 1.8, .9) + S("M94,107 C97,104 103,104 106,107", "#2A2220", 1.8, .9)
NEW["lautrec"] = (g, eyes(108, c="#2A2220"), mouth(134, "#B06A5A") + GL)

# --- Canaletto (Giovanni Antonio Canal): engraved portrait by Antonio Visentini after G.B. Piazzetta,
# frontispiece of Prospectus Magni Canalis Venetiarum, 1735 (Commons "Giovanni Antonio Canal.jpg", PD).
# Shoulder-length curled wig, clean-shaven, round face, soft cravat, buttoned coat.
g = P(SH, "#5A4A3E") + P("M86,142 L100,158 L114,142 L110,152 L100,162 L90,152Z", "#F2EEE6")
g += P(blob(70, 118, 12, 26, 2001, .12, 10), "#BDB6AC") + P(blob(130, 118, 12, 26, 2002, .12, 10), "#BDB6AC")
g += P(NECK, "#E8C2A2") + P(FACE, "#F0CCAE")
g += P("M66,100 C60,64 78,46 100,46 C122,46 140,64 134,100 C130,84 124,74 116,70 C108,67 92,67 84,70 C76,74 70,84 66,100Z", "#C9C2B8")
for x, y in [(70, 92), (68, 108), (70, 124), (130, 92), (132, 108), (130, 124)]:
    g += S(f"M{x-5},{y} q5,-6 10,0", "#9E968C", 2, .8)
g += S("M80,93 C86,90 92,90 96,93", "#8A7A6A", 2.4, .9) + S("M104,93 C108,90 114,90 120,93", "#8A7A6A", 2.4, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#DCA88A")
g += P(blob(84, 120, 6, 4, 2003, .1, 8), "#E8A898", ".5") + P(blob(116, 120, 6, 4, 2004, .1, 8), "#E8A898", ".5")
NEW["canaletto"] = (g, eyes(108, c="#3A3028"), mouth(134, "#B8645A"))

# --- Caspar Netscher: Self-portrait, c. 1668, Rijksmuseum SK-A-2666 (Commons "Zelfportret Caspar Netscher
# - Rijksmuseum SK-A-2666.jpg", PD). Long dark-brown hair falling past the shoulders, thin moustache,
# white cravat with tasselled ends, brown silk gown.
g = P(SH, "#5E3A24") + S("M72,170 C80,160 86,154 90,150", "#7A5034", 2.4, .6)
g += P("M88,140 L100,150 L112,140 L114,156 L100,162 L86,156Z", "#F2EEE6") + S("M96,156 L94,170 M104,156 L106,170", "#E2DCD0", 3, .9)
g += P(blob(70, 124, 13, 34, 2011, .12, 10), "#3E2A1C") + P(blob(130, 124, 13, 34, 2012, .12, 10), "#3E2A1C")
g += P(NECK, "#E6BC9C") + P(FACE, "#EEC8A8")
g += P("M66,104 C58,62 78,42 100,42 C122,42 142,62 134,104 C130,84 122,72 110,68 C104,70 96,70 90,68 C78,72 70,84 66,104Z", "#3E2A1C")
g += S("M82,58 C92,50 108,50 120,58", "#5A402C", 2.2, .6)
g += S("M80,93 C86,90 92,90 96,93", "#3E2A1C", 2.6, .9) + S("M104,93 C108,90 114,90 120,93", "#3E2A1C", 2.6, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D8A688")
g += S("M91,126 C95,124 99,125 100,126 C101,125 105,124 109,126", "#4A3222", 1.6, .8)
NEW["netscher"] = (g, eyes(108, c="#2E241C"), mouth(134, "#B0645A"))

# --- François Boucher: pastel by Gustav Lundberg, 1741, Louvre (Commons "Boucher par Gustav Lundberg
# 1741.jpg", PD). Powdered white wig with side rolls and long curls, rosy cheeks and nose, arched brows,
# blue-grey coat, white lace jabot.
g = P(SH, "#5E7488") + P("M84,142 C92,150 108,150 116,142 L118,160 C110,170 90,170 82,160Z", "#F4F1EA")
g += S("M88,152 q6,4 12,0 q6,4 12,0", "#D8D2C6", 2, .8)
g += P(blob(70, 128, 12, 34, 2021, .14, 10), "#ECE8E2") + P(blob(130, 128, 12, 34, 2022, .14, 10), "#ECE8E2")
g += P(NECK, "#F0C8B0") + P(FACE, "#F6D2BA")
g += P("M66,98 C60,62 78,44 100,44 C122,44 140,62 134,98 C130,82 122,72 112,68 C104,66 96,66 88,68 C78,72 70,82 66,98Z", "#F2EFEA")
for y in (84, 96, 108):
    g += P(blob(66, y, 7, 5, 2023 + y, .1, 8), "#E2DED6") + P(blob(134, y, 7, 5, 2030 + y, .1, 8), "#E2DED6")
g += S("M80,91 C86,86 92,86 96,90", "#8C6E5A", 2.4, .9) + S("M104,90 C108,86 114,86 120,91", "#8C6E5A", 2.4, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#E6A090")
g += P(blob(83, 120, 8, 6, 2024, .1, 8), "#EE9A8C", ".6") + P(blob(117, 120, 8, 6, 2025, .1, 8), "#EE9A8C", ".6")
NEW["boucher"] = (g, eyes(108, c="#3A3028"), mouth(134, "#C8505A"))

# --- Jean-Baptiste Carpeaux: engraved portrait after a photograph, Illustrated London News, 1875
# (Commons "Jean-Baptiste Carpeaux.png", PD). Dark brimless cap, dark hair at the temples, full dark
# beard and moustache, dark coat over a pale shirt.
g = P(SH, "#2E2A2A") + P("M88,142 L100,150 L112,142 L110,150 L100,156 L90,150Z", "#E8E2D8")
g += P(NECK, "#E2B898") + P(FACE, "#EAC4A4")
g += P(blob(70, 100, 5, 10, 2031, .3, 8), "#2A2220") + P(blob(130, 100, 5, 10, 2032, .3, 8), "#2A2220")
g += P("M72,112 C70,140 84,162 100,166 C116,162 130,140 128,112 C122,124 112,128 100,128 C88,128 78,124 72,112Z", "#2A2220")
g += P("M82,122 C90,117 96,117 100,120 C104,117 110,117 118,122 C110,126 104,125 100,125 C96,125 90,126 82,122Z", "#2A2220")
g += P("M64,82 C62,56 80,40 100,40 C120,40 138,56 136,82 C126,76 114,74 100,74 C86,74 74,76 64,82Z", "#1E1C22")
g += S("M70,78 C86,72 114,72 130,78", "#3A3640", 2.4, .8)
g += S("M80,93 C86,90 92,90 96,93", "#2A2220", 3, .9) + S("M104,93 C108,90 114,90 120,93", "#2A2220", 3, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D4A080")
NEW["carpeaux"] = (g, eyes(108, c="#2A2220"), mouth(134, "#A85A50"))

# --- Edouard Vuillard: Self-Portrait, Aged 21, 1889 (Commons "Self-Portrait, Aged 21 A21192.jpg", PD).
# Short reddish-brown hair, full short reddish-brown beard and moustache, dark jacket, pale collar.
g = P(SH, "#3A3630") + P("M88,142 L100,150 L112,142 L110,150 L100,156 L90,150Z", "#D8D2C4")
g += P(NECK, "#E0B496") + P(FACE, "#E8C0A0")
g += P("M66,98 C60,62 78,44 100,44 C124,44 140,62 134,98 C130,84 124,74 114,70 C106,68 94,68 86,70 C76,74 70,84 66,98Z", "#7A4A2C")
g += P(blob(69, 102, 4, 9, 2041, .3, 8), "#7A4A2C") + P(blob(131, 102, 4, 9, 2042, .3, 8), "#7A4A2C")
g += P("M72,112 C72,136 86,152 100,154 C114,152 128,136 128,112 C122,124 112,128 100,128 C88,128 78,124 72,112Z", "#8A5634")
g += P("M84,122 C90,118 96,118 100,121 C104,118 110,118 116,122 C110,125 104,124 100,124 C96,124 90,125 84,122Z", "#7A4A2C")
g += S("M80,93 C86,90 92,90 96,93", "#6A4028", 2.6, .9) + S("M104,93 C108,90 114,90 120,93", "#6A4028", 2.6, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D4A080")
NEW["vuillard"] = (g, eyes(108, c="#2E2620"), mouth(134, "#A85A50"))

# --- Ernst Ludwig Kirchner: photographic self-portrait in his Berlin-Friedenau studio flat, 1913-15
# (Commons, PD). Dark hair parted in the middle, long clean-shaven face, high stiff white collar,
# dark tie and jacket.
g = P(SH, "#24222A") + P("M84,140 L100,148 L116,140 L118,152 L100,156 L82,152Z", "#F4F2EC")
g += P("M96,150 L104,150 L106,170 L100,174 L94,170Z", "#18161C")
g += P(NECK, "#E8C4A6") + P(FACE, "#F0CEB0")
g += P("M66,96 C60,60 78,42 100,42 C122,42 140,60 134,96 C130,80 122,70 106,68 L100,74 L94,68 C78,70 70,80 66,96Z", "#1C1A1C")
g += S("M100,46 L100,72", "#3A3638", 1.6, .6)
g += S("M80,94 C86,92 92,92 96,94", "#1C1A1C", 2.4, .9) + S("M104,94 C108,92 114,92 120,94", "#1C1A1C", 2.4, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#DCAA8C")
g += S("M84,112 C86,118 88,124 90,128 M116,112 C114,118 112,124 110,128", "#D8AC90", 1.8, .6)
NEW["kirchner"] = (g, eyes(108, c="#22202A"), mouth(134, "#B06A62"))

# --- Odilon Redon: photograph, c. 1880 (Commons "Odilon Redon vers 1880.jpg", PD). Grey beret worn
# tilted, receding hair, greying pointed beard and moustache, white collar, black bow tie, dark jacket.
g = P(SH, "#2E2C30") + P("M86,140 L100,150 L114,140 L112,148 L100,154 L88,148Z", "#F2EEE6")
g += P("M90,150 L100,154 L110,150 L108,158 L100,155 L92,158Z", "#141214")
g += P(NECK, "#E6BE9E") + P(FACE, "#EEC8A8")
g += P(blob(70, 98, 4, 8, 2051, .3, 8), "#6E625A") + P(blob(130, 98, 4, 8, 2052, .3, 8), "#6E625A")
g += P("M74,114 C72,138 86,160 100,166 C114,160 128,138 126,114 C120,124 112,128 100,128 C88,128 80,124 74,114Z", "#8A7E74")
g += P("M84,122 C90,118 96,118 100,121 C104,118 110,118 116,122 C110,125 104,124 100,124 C96,124 90,125 84,122Z", "#7A6E64")
g += P("M58,74 C58,46 84,32 108,34 C134,36 150,52 142,70 C128,64 112,64 100,66 C84,66 70,70 58,74Z", "#5C5A5E")
g += P(blob(100, 72, 42, 6, 2053, .08, 10), "#4C4A4E")
g += S("M80,93 C86,90 92,90 96,93", "#5E544E", 2.6, .9) + S("M104,93 C108,90 114,90 120,93", "#5E544E", 2.6, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D8A688")
NEW["redon"] = (g, eyes(108, c="#2E2826"), mouth(134, "#A8645A"))

# --- Franz Marc: photograph, c. 1910 (Commons "FranzMarc.jpg", PD). Dark fur cap, clean-shaven long
# face, high white collar, dark tie, dark tweed jacket and waistcoat.
g = P(SH, "#3E3A36") + S("M72,172 C80,162 84,156 88,150", "#56504A", 2.2, .6)
g += P("M86,140 L100,148 L114,140 L114,152 L100,156 L86,152Z", "#F2EEE6") + P("M96,150 L104,150 L105,168 L100,172 L95,168Z", "#22201E")
g += P(NECK, "#E6BE9E") + P(FACE, "#EEC8A8")
g += P(blob(70, 100, 4, 8, 2061, .3, 8), "#3A2C22") + P(blob(130, 100, 4, 8, 2062, .3, 8), "#3A2C22")
g += P(blob(100, 58, 40, 22, 2063, .14, 14), "#2A2420") + P(blob(100, 74, 38, 8, 2064, .1, 12), "#3A322C")
for x in range(70, 132, 8):
    g += S(f"M{x},50 q3,-4 6,0", "#4A403A", 1.8, .6)
g += S("M80,94 C86,91 92,91 96,94", "#3A2C22", 2.6, .9) + S("M104,94 C108,91 114,91 120,94", "#3A2C22", 2.6, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D8A688")
NEW["marc"] = (g, eyes(108, c="#2E2620"), mouth(134, "#B06A5E"))

# --- Gustav Klimt: photograph by Moriz Nähr, c. 1914 (Commons "Klimt.jpg", PD). Bald crown with wild
# dark-grey hair standing out at the sides, full greying beard and moustache, loose painter's smock
# (worn in blue).
g = P(SH, "#6E86A8") + S("M80,150 C90,160 110,160 120,150", "#566C8C", 2.4, .7)
g += P(NECK, "#DEB090") + P(FACE, "#E8BC9C")
g += P(blob(66, 86, 12, 16, 2071, .25, 12), "#4A4440") + P(blob(134, 86, 12, 16, 2072, .25, 12), "#4A4440")
g += S("M76,66 C84,60 90,62 92,66 M124,66 C116,60 110,62 108,66", "#4A4440", 2.4, .8)
g += P("M72,112 C70,140 84,160 100,164 C116,160 130,140 128,112 C122,124 112,128 100,128 C88,128 78,124 72,112Z", "#5A524C")
g += P("M82,122 C90,117 96,117 100,120 C104,117 110,117 118,122 C110,126 104,125 100,125 C96,125 90,126 82,122Z", "#4A4440")
g += S("M80,91 C86,87 92,87 96,91", "#3E3834", 3, .9) + S("M104,91 C108,87 114,87 120,91", "#3E3834", 3, .9)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D4A080")
NEW["klimt"] = (g, eyes(108, c="#2E2826"), mouth(134, "#A85A50"))

# --- Orazio Gentileschi: engraving by Lucas Vorsterman after Anthony van Dyck (Iconography), c. 1626-41,
# NGA 10780 (Commons, PD). Elderly; thin white hair, high forehead, white pointed beard and moustache,
# broad plain white falling collar, dark cloak.
g = P(SH, "#2E2A2C") + P("M70,150 C80,138 120,138 130,150 C126,162 112,166 100,166 C88,166 74,162 70,150Z", "#F4F1EA")
g += P(NECK, "#E2B896") + P(FACE, "#E8C2A2")
g += P(blob(70, 92, 5, 10, 2081, .3, 8), "#D8D4CE") + P(blob(130, 92, 5, 10, 2082, .3, 8), "#D8D4CE")
g += S("M78,70 C88,62 112,62 122,70", "#D8D4CE", 2.4, .7)
g += P("M80,116 C80,136 90,154 100,160 C110,154 120,136 120,116 C114,124 108,127 100,127 C92,127 86,124 80,116Z", "#E8E4DE")
g += P("M84,122 C90,117 96,117 100,120 C104,117 110,117 116,122 C110,126 104,125 100,125 C96,125 90,126 84,122Z", "#DCD8D2")
g += S("M80,92 C86,88 92,88 96,92", "#8A8078", 2.6, .9) + S("M104,92 C108,88 114,88 120,92", "#8A8078", 2.6, .9)
g += S("M84,84 C90,82 94,83 96,85 M104,85 C106,83 110,82 116,84", "#C8A088", 1.4, .6)
g += P("M99,98 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,98Z", "#D0A080")
NEW["gentileschi"] = (g, eyes(108, c="#2E2826"), mouth(134, "#A86A5E"))

# --- Elizabeth Gilbert Jerome: Self Portrait at 35, 1859, New Haven Museum 2017.180 (Commons, via
# en.wikipedia). Dark hair parted in the middle and drawn back over the ears into a bun, drop earrings,
# black dress, wide lace collar with a dark ribbon at the throat.
g = P(SH, "#1E1C20") + P("M70,150 C80,140 120,140 130,150 C126,160 112,164 100,164 C88,164 74,160 70,150Z", "#E6DCC4")
g += S("M76,150 q4,4 8,0 q4,4 8,0 q4,4 8,0 q4,4 8,0 q4,4 8,0 q4,4 8,0", "#C8BCA0", 1.6, .8)
g += P("M94,140 L106,140 L104,146 L96,146Z", "#1A1A1E")
g += P(NECK, "#EEC8AC") + P(FACE, "#F4D2B8")
g += P(blob(100, 50, 18, 12, 2091, .1, 10), "#2A201C")
g += P("M66,108 C60,70 78,52 100,52 C122,52 140,70 134,108 C130,92 124,80 112,76 C106,76 102,78 100,80 C98,78 94,76 88,76 C76,80 70,92 66,108Z", "#2A201C")
g += E(70, 120, 1.8, 4, "#C8A040") + E(130, 120, 1.8, 4, "#C8A040")
g += S("M82,94 C86,92 92,92 96,94", "#3A2C24", 2, .9) + S("M104,94 C108,92 114,92 118,94", "#3A2C24", 2, .9)
g += nose(116, "#D49A80")
NEW["jerome"] = (g, eyes(108, c="#2E2620"), mouth(132, "#B85A54"))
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

# ---- Uffizi heads, batch 3 (December 2026; sheet in museums/uffizi/design/heads-b3/) ----
# --- Parmigianino: Self-portrait in a Convex Mirror, c. 1524, Kunsthistorisches Museum, Vienna
# (Commons "Parmigianino Selfportrait.jpg", public domain), the likeness Vasari describes him
# painting in a barber's mirror. Young, pale, clean-shaven oval face, soft light-brown hair parted
# and curling round the ears to the jaw, large dark eyes, dark fur-trimmed coat over a white shirt.
g = P(SH, "#3A3230") + P("M58,166 C62,150 74,144 86,142 L92,166Z", "#7A6450") + P("M142,166 C138,150 126,144 114,142 L108,166Z", "#7A6450")
g += P("M86,140 L100,150 L114,140 C110,146 90,146 86,140Z", "#F2EEE6")
g += P(NECK, "#EFD2BC")
g += P(blob(66, 106, 16, 28, 1501, .5, 12), "#8A6440") + P(blob(134, 106, 16, 28, 1502, .5, 12), "#8A6440")
g += P(blob(70, 128, 10, 9, 1503, .6, 9), "#8A6440") + P(blob(130, 128, 10, 9, 1504, .6, 9), "#8A6440")
g += P(FACE, "#F6DCC8")
g += P("M64,94 C58,66 78,48 102,48 C126,48 142,64 136,94 C130,80 120,72 108,70 L96,66 C84,70 70,80 64,94Z", "#8A6440")
g += P(blob(80, 60, 12, 8, 1505, .5, 9), "#8A6440") + P(blob(118, 58, 12, 8, 1506, .5, 9), "#8A6440")
g += S("M96,52 C94,58 92,64 92,70", "#6A4A2E", 2, .6)
g += S("M80,95 C86,92 92,92 96,95", "#7A5A3A", 2.5, .85) + S("M104,95 C108,92 114,92 120,95", "#7A5A3A", 2.5, .85)
g += S("M82,104 C86,101 92,101 96,104", "#D0A48C", 2, .8) + S("M104,104 C108,101 114,101 118,104", "#D0A48C", 2, .8)
g += P("M99,98 C98,106 96,112 94,117 C97,120 103,121 106,118 C105,112 103,106 101,98Z", "#E2B49A") + S("M95,117 C98,119 102,120 105,118", "#B88468", 1.8, .7)
g += E(84, 116, 5, 3, "#F0A898") + E(116, 116, 5, 3, "#F0A898")
NEW["parmigianino"] = (g, eyes(108, s=3.0, c="#3A2A20"), mouth(131, "#B86A5A"))

HEADS = {}
for n in ["leonardo","delacroix","ingres","david","caravaggio","titian","michelangelo","botticelli","vaneyck","rembrandt","rubens","poussin","rigaud","durer"]:
    HEADS[n] = split_v1(n)
HEADS.update(NEW)
def open_mouth(m):
    x,y,c = re.search(r'cx="([\d.]+)" cy="([\d.]+)".*fill="([^"]+)"', m).groups()
    return E(x,float(y)+1,3.4,4.2,c)+E(x,float(y)+1.8,2,2.6,"#5e1f1b")

# ---- baguette ----
INK = INKD
bsrc = open(f"{HERE}/baguette_src.py").read().split("def svg(p, uid")[0]
bns = {}; exec(bsrc.replace('OUT="/mnt/project-files/louvre/design/baguette-v1"','OUT=""'), bns)
blooms = "".join(bns["blooms"])
scores = "".join(f'<path d="{s}" fill="#FCE3A2" opacity=".9"/>' for s in bns["scores"])
slashes = "".join(f'<path d="{s}" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>' for s in bns["slashes"])

data = {
  "HEADS": {k: {"body": v[0], "eyes": v[1], "mouth": v[2], "mouthOpen": open_mouth(v[2])} for k,v in HEADS.items()},
  "BAGUETTE": {"body": bns["BODY"], "outline": bns["OUTLINE"], "blooms": blooms, "speck": bns["speck"], "scores": scores,
               "slashes": slashes, "bite": bns["BITE"], "line": bns["LINE"], "crumbs": bns["CRUMBS"]},
}
with open(OUT,"w") as f:
    f.write("// GENERATED by scripts/art/gen_art.py from the approved design sheets (heads v1,\n// baguette v1). Hand-typed SVG markup, no AI images. Do not edit by hand: edit the generator.\n\n")
    for k,v in data.items():
        f.write(f"export const {k} = {json.dumps(v, ensure_ascii=False)} as const;\n\n")
# standalone svgs for the review page
FILT='<filter id="g" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="852" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="859" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.9 0.4" result="na"/><feComposite in="na" in2="d" operator="in" result="grain"/><feMerge><feMergeNode in="d"/><feMergeNode in="grain"/></feMerge></filter>'
os.makedirs("/tmp/newheads", exist_ok=True)
for k,(b,e,m) in NEW.items():
    open(f"/tmp/newheads/{k}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="{k}"><defs>{FILT}<clipPath id="c"><rect width="200" height="200"/></clipPath></defs><g filter="url(#g)" clip-path="url(#c)">{b}{e}{m}</g></svg>')
print("ok", list(data["HEADS"]))
