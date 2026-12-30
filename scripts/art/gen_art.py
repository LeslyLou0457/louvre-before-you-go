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

# ---- Uffizi + NGA heads, batch H1 (24 Dec 2026; sheet in museums/heads-2026-12-24/) ----
# --- Andrea Mantegna: bronze bust in his funerary chapel, Sant'Andrea, Mantua, c. 1480-1506 (attributed
# to Gian Marco Cavalli; Commons "Mantegna Bronze Bust San Andrea Mantua.png", public domain). Long straight
# hair falling to the shoulders, laurel wreath, deeply furrowed brow, heavy-lidded eyes, hard down-turned
# mouth, bare shoulders in the bust (drawn here as a plain dark robe). Hair colour is a reading of the bronze.
g = P(SH, "#3A3230") + P("M84,141 C92,147 108,147 116,141 L114,147 C106,151 94,151 86,147Z", "#E8DCC8")
g += P(NECK, "#D8A884")
g += P(blob(62, 116, 17, 40, 1601, .35, 12), "#6E5A48") + P(blob(138, 116, 17, 40, 1602, .35, 12), "#6E5A48")
g += P(FACE, "#E2B490")
g += P("M62,100 C56,62 80,46 102,46 C124,46 146,62 138,100 C134,86 126,76 116,72 C106,70 94,70 84,72 C74,76 66,86 62,100Z", "#6E5A48")
for d in ["M56,100 C54,120 56,140 60,152", "M144,100 C146,120 144,140 140,152", "M66,96 C64,116 66,132 70,146", "M134,96 C136,116 134,132 130,146"]:
    g += S(d, "#54443A", 1.6, .7)
g += S("M60,70 C74,52 126,52 140,70", "#5E7A3A", 5, .95)
for x, y in [(64, 66), (74, 58), (86, 53), (100, 51), (114, 53), (126, 58), (136, 66)]:
    g += E(x, y, 4.2, 2.4, "#6E8E44")
g += S("M84,84 C92,82 98,84 100,86 C102,84 108,82 116,84", "#B88466", 1.6, .7)
g += S("M80,93 C86,90 92,90 97,94", "#54443A", 3.2, .95) + S("M103,94 C108,90 114,90 120,93", "#54443A", 3.2, .95)
g += S("M82,103 C86,100 92,100 96,103", "#B4805E", 2, .8) + S("M104,103 C108,100 114,100 118,103", "#B4805E", 2, .8)
g += P("M99,97 C97,106 94,113 92,119 C95,123 104,124 108,120 C106,113 104,105 102,97Z", "#C89270")
g += S("M84,118 C86,124 88,128 90,130", "#B4805E", 1.8, .7) + S("M116,118 C114,124 112,128 110,130", "#B4805E", 1.8, .7)
g += S("M92,137 C96,134 104,134 108,137", "#9A5A4A", 2, .8)
NEW["mantegna"] = (g, eyes(108, c="#3A2E26"), mouth(134, "#9A5A4A"))

# --- Andrea del Sarto: Self-portrait, c. 1528, fresco on tile, Uffizi (Commons "Sarto, Andrea del -
# Self-portrait - Uffizi.jpg", public domain). Round full face, dark hair to the ears under a big black
# beret tipped to one side, small moustache, dark eyes, white shirt collar, black and brown striped cloak.
g = P(SH, "#7A5236") + S("M66,170 C80,160 120,160 134,170", "#2A2220", 5, .9) + S("M64,180 C80,172 120,172 136,180", "#2A2220", 4, .9)
g += P("M86,140 L100,150 L114,140 C110,146 90,146 86,140Z", "#F2EEE6") + P("M74,150 C84,140 92,140 98,150 L96,166 L72,166Z", "#2A2220")
g += P(NECK, "#E6B898")
g += P(blob(68, 110, 12, 18, 1611, .4, 10), "#2E2420") + P(blob(132, 110, 12, 18, 1612, .4, 10), "#2E2420")
g += P(FACE, "#EEC4A4") + P(blob(100, 118, 34, 24, 1613, .08, 12), "#EEC4A4")
g += P(blob(98, 62, 46, 20, 1614, .08, 12, -0.15), "#1E1A1C") + P("M58,72 C70,60 130,58 144,70 C136,80 120,76 100,76 C82,76 66,80 58,72Z", "#2A2426")
g += S("M80,93 C86,90 92,90 96,93", "#3A2A22", 2.6, .9) + S("M104,93 C108,90 114,90 120,93", "#3A2A22", 2.6, .9)
g += S("M82,103 C86,101 92,101 96,103", "#C8967A", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#C8967A", 2, .8)
g += P("M99,97 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,97Z", "#D8A486")
g += P("M90,126 C95,123 100,124 100,125 C100,124 105,123 110,126 C105,128 100,127 100,127 C100,127 95,128 90,126Z", "#4A3428")
g += E(82, 116, 6, 4, "#E8A08A") + E(118, 116, 6, 4, "#E8A08A")
NEW["sarto"] = (g, eyes(108, c="#2E2420"), mouth(134, "#A85A4A"))

# --- Domenico Ghirlandaio: self-portrait among the shepherds of the Adoration of the Magi, 1488, Ospedale
# degli Innocenti, Florence (Commons "Domenico Ghirlandaio Self Portrait.jpg", public domain). Lean lined
# face, thick dark hair falling over the forehead to the ears, clean-shaven, raised brows, hand on his chest;
# white shirt, brown cloak over a dark tunic.
g = P(SH, "#7A4E2E") + P("M80,150 C86,140 96,140 100,150 L100,166 L78,166Z", "#2A2624") + P("M86,140 L100,152 L114,140 C110,148 90,148 86,140Z", "#E8E4DA")
g += P(NECK, "#D8A47E")
g += P(blob(68, 104, 14, 22, 1621, .45, 11), "#2A2220") + P(blob(132, 104, 14, 22, 1622, .45, 11), "#2A2220")
g += P(FACE, "#E4B08A")
g += P("M64,96 C58,64 80,46 102,46 C126,46 144,64 136,96 C130,86 120,80 110,80 C104,76 96,82 88,78 C78,80 70,86 64,96Z", "#2A2220")
g += P(blob(90, 72, 14, 9, 1623, .4, 9), "#2A2220")
g += S("M80,92 C86,88 92,88 96,91", "#3A2A22", 2.4, .9) + S("M104,91 C108,88 114,88 120,92", "#3A2A22", 2.4, .9)
g += S("M84,84 C92,82 108,82 116,84", "#C08A6A", 1.4, .6)
g += S("M82,103 C86,101 92,101 96,103", "#B88060", 2, .8) + S("M104,103 C108,101 114,101 118,103", "#B88060", 2, .8)
g += P("M99,97 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,97Z", "#C88E6A")
g += S("M80,116 C82,124 86,130 90,132", "#B88060", 1.6, .6) + S("M120,116 C118,124 114,130 110,132", "#B88060", 1.6, .6)
NEW["ghirlandaio"] = (g, eyes(108, c="#3A4A4A"), mouth(133, "#A8645A"))
BEARD_M = "M67,106 C69,102 76,119 84,123 C92,127 108,127 116,123 C124,119 131,102 133,106 C135,120 132,136 125,146 C118,154 108,158 100,158 C92,158 82,154 75,146 C68,136 65,120 67,106Z"
BEARD_L = "M66,108 C68,104 76,120 86,124 C94,127 106,127 114,124 C124,120 132,104 134,108 C138,124 136,146 128,160 C120,172 110,178 100,178 C90,178 80,172 72,160 C64,146 62,124 66,108Z"
MOUST = "M84,122 C88,117 112,117 116,122 C112,127 106,126 100,126 C94,126 88,127 84,122Z"
def brows(c, w=2.8, y=0): return S(f"M80,{93+y} C86,{90+y} 92,{90+y} 96,{93+y}", c, w, .9) + S(f"M104,{93+y} C108,{90+y} 114,{90+y} 120,{93+y}", c, w, .9)
def lids(c): return S("M82,103 C86,101 92,101 96,103", c, 2, .8) + S("M104,103 C108,101 114,101 118,103", c, 2, .8)
def nosep(c): return P("M99,97 C98,106 96,112 94,118 C97,121 103,122 106,119 C105,113 103,106 101,97Z", c)

# --- Giorgio Vasari: Jacopo Zucchi, Portrait of Giorgio Vasari, c. 1571-74, Uffizi (Commons
# "Zucchi, Jacopo - Vasari, Giorgio - Uffizi ICCD.jpg", public domain). Dark hair receding from a high
# forehead, full dark-brown beard and moustache, black clothes, a gold chain across the chest.
g = P(SH, "#1C1A1C") + S("M70,158 C84,174 116,174 130,158", "#D4A83A", 3, .95)
g += P(NECK, "#D8A884")
g += P(blob(70, 96, 9, 14, 1631, .4, 9), "#2E221C") + P(blob(130, 96, 9, 14, 1632, .4, 9), "#2E221C")
g += P(FACE, "#E2B08A")
g += P("M68,92 C66,72 76,62 86,60 C80,70 76,80 74,92Z", "#2E221C") + P("M132,92 C134,72 124,62 114,60 C120,70 124,80 126,92Z", "#2E221C")
g += P(BEARD_M, "#3A2A20") + P(MOUST, "#3A2A20")
g += brows("#2E221C", 3) + lids("#B88060") + nosep("#C88E6A")
NEW["vasari"] = (g, eyes(108, c="#2E221C"), mouth(130, "#A85A4A"))

# --- Bronzino: Alessandro Allori's portrait of his master among the painters in the fresco of the
# Trinity, Santissima Annunziata, Florence, c. 1567-71 (Commons "Alessandro Allori, santissima trinità,
# 1567-1571 circa, ritratto dei maestri, bronzino (cropped).jpg", public domain). Elderly, bald crown,
# long bushy grey-white beard and moustache, dark clothes.
g = P(SH, "#2A2624") + P(NECK, "#E2B496")
g += P(blob(70, 100, 7, 12, 1641, .4, 9), "#C8C2B8") + P(blob(130, 100, 7, 12, 1642, .4, 9), "#C8C2B8")
g += P(FACE, "#EAC0A0")
g += S("M80,74 C90,70 110,70 120,74", "#D8A88A", 1.6, .6)
g += P(BEARD_L, "#D4CEC4") + P(MOUST, "#C8C2B8")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#A8A29A", 1.6, .7)
g += brows("#B8B2A8", 2.6) + lids("#C8967A") + nosep("#D8A086")
NEW["bronzino"] = (g, eyes(108, c="#3A3430"), mouth(130, "#A86A5A"))

# --- Pontormo: woodcut portrait in Vasari's Lives, 2nd ed., 1568, made after his death (Commons
# "138 le vite, jacopo pontormo.jpg", public domain). Thick curly hair, full curly beard and moustache,
# long nose, an open collar. The woodcut gives no colours: dark-brown hair and dark clothes are a reading.
g = P(SH, "#3A3436") + P("M86,140 L100,150 L114,140 C110,146 90,146 86,140Z", "#ECE6DA")
g += P(NECK, "#D8A884")
for i, (cx, cy, r) in enumerate([(64, 92, 12), (68, 72, 13), (82, 58, 13), (100, 54, 14), (118, 58, 13), (132, 72, 13), (136, 92, 12), (62, 110, 9), (138, 110, 9)]):
    g += P(blob(cx, cy, r, r * .92, 1650 + i, .14, 8), "#3A2A22")
g += P(FACE, "#E2B08A")
g += P(blob(100, 72, 28, 9, 1661, .2, 9), "#3A2A22")
g += P(BEARD_M, "#3A2A22") + P(MOUST, "#3A2A22")
for d in ["M80,134 q4,6 8,2", "M96,142 q4,6 8,2", "M112,134 q4,6 8,2"]: g += S(d, "#5A4234", 1.6, .8)
g += brows("#2E221C", 3) + lids("#B88060") + nosep("#C88E6A")
NEW["pontormo"] = (g, eyes(108, c="#2E221C"), mouth(130, "#A85A4A"))

# --- Filippo Lippi: self-portrait in his Coronation of the Virgin (Maringhi Coronation), 1439-47, Uffizi
# (Commons "Lippi z13.jpg", public domain), a Carmelite friar leaning on his hand. Round, heavy face with
# a double chin, grey hair under a dark-brown cap, pale grey-white habit and hood.
g = P(SH, "#CFCAC2") + P("M70,150 C76,140 124,140 130,150 C124,158 112,162 100,162 C88,162 76,158 70,150Z", "#E4E0D8")
g += P(NECK, "#E8BC9C")
g += P(blob(70, 100, 7, 10, 1671, .3, 8), "#9A948C") + P(blob(130, 100, 7, 10, 1672, .3, 8), "#9A948C")
g += P(FACE, "#EEC4A6") + P(blob(100, 122, 36, 26, 1673, .06, 12), "#EEC4A6")
g += S("M78,138 C88,146 112,146 122,138", "#D8A88C", 2, .7)
g += P("M60,84 C56,56 80,44 100,44 C120,44 144,56 140,84 C130,76 116,72 100,72 C84,72 70,76 60,84Z", "#4A3A30")
g += brows("#8A8078", 2.4) + lids("#C8967A") + nosep("#D8A488")
g += E(80, 118, 7, 5, "#E8A08E") + E(120, 118, 7, 5, "#E8A08E")
NEW["filippolippi"] = (g, eyes(108, c="#3A3A3E"), mouth(134, "#B06A5A"))

# --- Luca Signorelli: self-portrait beside Fra Angelico in the Deeds of the Antichrist, c. 1501,
# Orvieto Cathedral (Commons "Signorelli, Luca - selfportrait alone.jpg", public domain). Long fair
# hair to the shoulders under a big black cap, lined face, straight nose, dark clothes.
g = P(SH, "#1E1C20") + P(NECK, "#E2B08C")
g += P(blob(62, 120, 18, 38, 1681, .3, 12), "#C8A868") + P(blob(138, 120, 18, 38, 1682, .3, 12), "#C8A868")
g += P(FACE, "#E8BC98")
g += P(blob(100, 62, 48, 22, 1683, .08, 12), "#1E1C20") + P("M54,78 C66,64 134,64 146,78 C138,86 120,82 100,82 C80,82 62,86 54,78Z", "#2A282C")
for d in ["M58,100 C56,120 58,140 62,152", "M142,100 C144,120 142,140 138,152"]: g += S(d, "#A88A50", 1.6, .7)
g += brows("#8A6A40", 2.6) + lids("#C08A6A") + nosep("#D09A78")
g += S("M84,116 C86,124 88,128 90,130", "#C08A6A", 1.6, .6) + S("M116,116 C114,124 112,128 110,130", "#C08A6A", 1.6, .6)
NEW["signorelli"] = (g, eyes(108, c="#3A3A34"), mouth(134, "#A86454"))

# --- Antonio del Pollaiolo: marble bust on the brothers' tomb, San Pietro in Vincoli, Rome, after 1498
# (Commons "San pietro in vincoli, monumento ai fratelli del pollaiolo, di luigi capponi, antonio
# (cropped).JPG"). Older, long face, heavy brows and lids, hair cut short and curling over the ears.
# Marble gives no colours: grey hair and a dark robe are a reading.
g = P(SH, "#3A2E2A") + P(NECK, "#DCAE8C")
g += P(blob(70, 106, 9, 18, 1691, .4, 10), "#8A847C") + P(blob(130, 106, 9, 18, 1692, .4, 10), "#8A847C")
g += P(FACE, "#E4B896") + P(blob(100, 120, 30, 28, 1693, .06, 12), "#E4B896")
g += P("M68,90 C66,70 80,60 100,60 C120,60 134,70 132,90 C126,80 114,76 100,76 C86,76 74,80 68,90Z", "#8A847C")
g += brows("#6A645C", 3.4) + lids("#B8866A") + nosep("#CC9878")
g += S("M84,120 C86,128 88,134 90,138", "#B8866A", 1.6, .6) + S("M116,120 C114,128 112,134 110,138", "#B8866A", 1.6, .6)
NEW["antoniopollaiolo"] = (g, eyes(108, c="#3A3430"), mouth(136, "#A06456"))

# --- Piero del Pollaiolo: marble bust on the brothers' tomb, San Pietro in Vincoli, Rome, after 1496
# (Commons "San pietro in vincoli, monumento ai fratelli del pollaiolo, di luigi capponi, piero.JPG").
# Younger and smooth-faced, straight hair falling to the jaw. Marble gives no colours: brown hair and a
# dark-red robe are a reading.
g = P(SH, "#6A2E2A") + P(NECK, "#E4B896")
g += P(blob(66, 112, 13, 26, 1701, .35, 11), "#6A4A30") + P(blob(134, 112, 13, 26, 1702, .35, 11), "#6A4A30")
g += P(FACE, "#EEC6A6")
g += P("M64,96 C58,64 80,48 102,48 C124,48 142,64 136,96 C130,82 120,74 108,72 L98,68 C86,72 70,82 64,96Z", "#6A4A30")
g += brows("#5A3E28", 2.4) + lids("#C8967A") + nosep("#D8A488")
g += E(82, 116, 5, 3, "#EAA090") + E(118, 116, 5, 3, "#EAA090")
NEW["pieropollaiolo"] = (g, eyes(108, c="#3A3430"), mouth(132, "#B06A5A"))

# --- Artemisia Gentileschi: Self-Portrait as the Allegory of Painting (La Pittura), c. 1638-39, Royal
# Collection (Commons "Self-portrait as the Allegory of Painting (La Pittura) - Artemisia Gentileschi.jpg",
# public domain). Olive skin, dark-brown hair pulled back with loose strands, green satin dress with
# brown sleeves, a gold chain at the neck.
g = P(SH, "#3E6A4A") + P("M60,166 C64,152 72,146 82,144 L80,166Z", "#7A5232") + P("M140,166 C136,152 128,146 118,144 L120,166Z", "#7A5232")
g += S("M84,146 C90,160 110,160 116,146", "#D4A83A", 2.4, .95)
g += P(NECK, "#D8A882")
g += P(blob(126, 66, 22, 18, 1711, .2, 10), "#3A2A20")
g += P(FACE, "#E2B48E")
g += P("M66,100 C60,68 80,52 102,52 C124,52 140,66 136,98 C130,84 118,74 104,72 C92,72 76,80 66,100Z", "#3A2A20")
g += S("M70,100 C66,112 68,124 72,130", "#3A2A20", 2.4, .9) + S("M132,98 C136,110 134,120 130,126", "#3A2A20", 2.4, .9)
g += brows("#2E221C", 1.8) + nosep("#CC9270")
g += E(82, 116, 6, 4, "#E09A86") + E(118, 116, 6, 4, "#E09A86")
NEW["artemisia"] = (g, eyes(108, c="#2E221C"), mouth(132, "#B8504A"))
BEARD_S = "M76,118 C80,128 88,136 100,138 C112,136 120,128 124,118 C126,130 122,146 112,154 C106,158 94,158 88,154 C78,146 74,130 76,118Z"
BEARD_P = "M80,120 C84,132 92,138 100,139 C108,138 116,132 120,120 C120,138 112,156 100,166 C88,156 80,138 80,120Z"
def hood(col, dark):
    return P("M54,170 C48,120 56,64 100,50 C144,64 152,120 146,170 L128,170 C134,130 130,92 100,84 C70,92 66,130 72,170Z", col) + S("M70,100 C74,90 86,84 100,84 C114,84 126,90 130,100", dark, 2, .6)

# --- Gerrit van Honthorst: engraved portrait after his own likeness, published by Cornelis de Bie,
# Het Gulden Cabinet, 1662 (Commons "Gerard Honthorst - gulden cabinet.png", public domain). Wavy hair
# to the shoulders, thin moustache and a tuft under the lip, a dark cloak. The print gives no colours:
# brown hair is a reading.
g = P(SH, "#2A2624") + P(NECK, "#E6B898")
g += P(blob(62, 114, 18, 34, 1721, .45, 12), "#5A3E2A") + P(blob(138, 114, 18, 34, 1722, .45, 12), "#5A3E2A")
g += P(FACE, "#EEC4A4")
g += P("M62,98 C56,62 80,46 102,46 C124,46 144,62 138,98 C132,84 122,74 108,70 L100,66 L92,70 C80,74 68,84 62,98Z", "#5A3E2A")
g += P("M86,124 C92,120 100,121 100,122 C100,121 108,120 114,124 C108,126 100,125 100,125 C100,125 92,126 86,124Z", "#4A3424") + P("M97,136 L103,136 L101,144 L99,144Z", "#4A3424")
g += brows("#4A3424", 2.6) + lids("#C8967A") + nosep("#D8A488")
NEW["honthorst"] = (g, eyes(108, c="#2E221C"), mouth(131, "#B06A5A"))

# --- Guido Reni: Self-portrait, Uffizi (Commons "Guido Reni - Self-portrait 2.jpg", public domain).
# Short dark curly hair, dark eyes, thin moustache, white falling collar, black clothes.
g = P(SH, "#1E1C1E") + P("M74,148 C84,140 116,140 126,148 C120,156 110,158 100,158 C90,158 80,156 74,148Z", "#F2EEE6")
g += P(NECK, "#E2B08C")
g += P(blob(70, 96, 9, 14, 1731, .4, 9), "#2A201C") + P(blob(130, 96, 9, 14, 1732, .4, 9), "#2A201C")
g += P(FACE, "#EAC0A0")
for i, (cx, cy, r) in enumerate([(74, 76, 10), (86, 64, 11), (100, 60, 12), (114, 64, 11), (126, 76, 10)]):
    g += P(blob(cx, cy, r, r * .9, 1735 + i, .15, 8), "#2A201C")
g += P("M86,124 C92,120 100,121 100,122 C100,121 108,120 114,124 C108,126 100,125 100,125 C100,125 92,126 86,124Z", "#2A201C")
g += brows("#2A201C", 2.8) + lids("#C08A6A") + nosep("#D09A78")
NEW["reni"] = (g, eyes(108, c="#2A201C"), mouth(132, "#A85A4A"))

# --- Justus Sustermans: Self-portrait (Commons "Justus Sustermans - Self-portrait.jpg", public domain).
# Dark hair falling in waves to the shoulders, moustache and small pointed beard, wide white collar,
# black clothes.
g = P(SH, "#1A181A") + P("M64,150 C76,138 124,138 136,150 C128,162 114,166 100,166 C86,166 72,162 64,150Z", "#F2EEE6")
g += P(NECK, "#E2B08C")
g += P(blob(62, 112, 18, 32, 1741, .45, 12), "#241C18") + P(blob(138, 112, 18, 32, 1742, .45, 12), "#241C18")
g += P(FACE, "#E8BC98")
g += P("M62,96 C56,62 80,46 102,46 C124,46 144,62 138,96 C132,82 120,74 106,72 L100,68 C84,72 70,82 62,96Z", "#241C18")
g += P("M86,124 C92,120 100,121 100,122 C100,121 108,120 114,124 C108,126 100,125 100,125 C100,125 92,126 86,124Z", "#241C18")
g += P("M95,136 L105,136 L100,150Z", "#241C18")
g += brows("#241C18", 2.8) + lids("#C08A6A") + nosep("#D09A78")
NEW["sustermans"] = (g, eyes(108, c="#241C18"), mouth(131, "#A85A4A"))

# --- Lorenzo di Credi: Pietro Perugino, Portrait of Lorenzo di Credi, 1488, National Gallery of Art,
# Washington (Commons "Lorenzo di Credi by Perugino.jpg", public domain); identified by an old inscription
# on the back. Young, clean-shaven, brown hair to the jaw under a small black cap, black clothes.
g = P(SH, "#1E1C1E") + P(NECK, "#E4B896")
g += P(blob(66, 112, 14, 26, 1751, .35, 11), "#5A3C26") + P(blob(134, 112, 14, 26, 1752, .35, 11), "#5A3C26")
g += P(FACE, "#ECC2A2")
g += P("M64,96 C58,70 78,58 100,58 C122,58 142,70 136,96 C130,84 120,78 108,76 L96,74 C84,78 70,86 64,96Z", "#5A3C26")
g += P("M70,76 C70,52 84,42 100,42 C116,42 130,52 130,76 C120,70 110,68 100,68 C90,68 80,70 70,76Z", "#1E1C1E")
g += brows("#4A3222", 2.4) + lids("#C8967A") + nosep("#D8A488")
NEW["credi"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Élisabeth Louise Vigée Le Brun: Self-portrait, 1790, Uffizi (her own level; Commons, public
# domain). Auburn curls, a white muslin scarf tied in a bow over the hair, white ruffled collar, black
# dress, red sash.
g = P(SH, "#1E1C20") + S("M118,158 C126,170 132,176 138,182", "#C8302A", 7, .95)
g += P("M72,148 C80,138 120,138 128,148 C122,156 110,158 100,158 C90,158 78,156 72,148Z", "#F6F2EA")
for x in (78, 88, 98, 108, 118): g += E(x + 2, 146, 6, 4, "#FBF8F2")
g += P(NECK, "#F2D0B8")
for i, (cx, cy, r) in enumerate([(66, 96, 12), (70, 116, 11), (134, 96, 12), (130, 116, 11), (74, 76, 11), (126, 76, 11)]):
    g += P(blob(cx, cy, r, r * .9, 1761 + i, .2, 8), "#8A4A2C")
g += P(FACE, "#F6D8C4")
g += P(blob(100, 72, 30, 10, 1767, .2, 9), "#8A4A2C")
g += P(blob(98, 54, 40, 16, 1768, .12, 11), "#F6F2EA") + P(blob(128, 46, 12, 9, 1769, .2, 8), "#F6F2EA") + P(blob(70, 50, 11, 8, 1770, .2, 8), "#F6F2EA")
g += brows("#7A4A30", 1.8) + nosep("#E8B49C")
g += E(82, 116, 6, 4, "#F0A8A0") + E(118, 116, 6, 4, "#F0A8A0")
NEW["vigeelebrun"] = (g, eyes(108, s=3.0, c="#3A2A22"), mouth(131, "#C8504A"))

# --- Giovanni Bellini: presumed self-portrait, c. 1500, Capitoline Museums, Rome (Commons "Giovanni
# Bellini FeltételezettÖnarcképeKJ.jpg", public domain; the identification is not certain). Long reddish-
# brown hair cut level at the jaw, black cap, clean-shaven, black clothes with a thin white edge.
g = P(SH, "#1C1A1C") + S("M84,142 C92,146 108,146 116,142", "#F2EEE6", 2, .9)
g += P(NECK, "#E6BC9C")
g += P(blob(64, 112, 16, 28, 1771, .25, 11), "#9A5A34") + P(blob(136, 112, 16, 28, 1772, .25, 11), "#9A5A34")
g += P(FACE, "#EEC6A8")
g += P("M64,96 C58,68 80,54 102,54 C124,54 142,68 136,96 C130,84 118,78 106,78 L96,76 C84,80 70,86 64,96Z", "#9A5A34")
g += P("M66,76 C64,50 82,38 100,38 C118,38 136,50 134,76 C122,68 110,66 100,66 C90,66 78,68 66,76Z", "#1C1A1C")
g += brows("#7A4A2C", 2.2) + lids("#C8967A") + nosep("#D8A488")
NEW["bellini"] = (g, eyes(108, c="#3A3A3E"), mouth(132, "#B06A5A"))

# --- Baccio Bandinelli: Self-portrait, c. 1530, Uffizi, Vasari Corridor (Commons "Baccio Bandinelli
# self-portrait, Vasari Corridor 2016-05-06.jpg"). Short reddish-brown hair, long red-brown beard and
# moustache, dark-blue clothes with a white collar.
g = P(SH, "#1E2840") + S("M84,142 C92,146 108,146 116,142", "#F2EEE6", 2.4, .9)
g += P(NECK, "#E4B494")
g += P(blob(70, 96, 8, 13, 1781, .4, 9), "#7A4426") + P(blob(130, 96, 8, 13, 1782, .4, 9), "#7A4426")
g += P(FACE, "#ECBE9C")
g += P("M68,92 C64,66 82,56 100,56 C118,56 136,66 132,92 C126,80 114,74 100,74 C86,74 74,80 68,92Z", "#7A4426")
g += P(BEARD_L, "#8A4C2A") + P(MOUST, "#7A4426")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#A8683E", 1.6, .7)
g += brows("#6A3A20", 2.8) + lids("#C08A6A") + nosep("#D09A78")
NEW["bandinelli"] = (g, eyes(108, c="#2E221C"), mouth(130, "#A85A4A"))

# --- El Greco: Portrait of an Old Man (presumed self-portrait), c. 1595-1600, Metropolitan Museum of
# Art (Commons "El Greco - Portrait of a Man - WGA10554.jpg", public domain; the identification is not
# certain). Bald dome with a fringe of grey hair, short white pointed beard and moustache, white ruff,
# black clothes edged with fur.
g = P(SH, "#1E1A1A") + P("M56,162 C62,148 72,144 80,144 L78,170Z", "#8A6A40") + P("M144,162 C138,148 128,144 120,144 L122,170Z", "#8A6A40")
g += P(NECK, "#DCAE8C")
for x in range(74, 128, 8): g += E(x + 2, 146, 6, 5, "#F6F2EA")
g += P(blob(70, 100, 6, 10, 1791, .4, 8), "#B8B2A8") + P(blob(130, 100, 6, 10, 1792, .4, 8), "#B8B2A8")
g += P(FACE, "#E4B896")
g += S("M80,76 C90,72 110,72 120,76", "#C8987A", 1.6, .6)
g += P(BEARD_P, "#E2DCD2") + P(MOUST, "#D4CEC4")
g += brows("#6A645C", 2.6) + lids("#B8866A") + nosep("#CC9878")
NEW["elgreco"] = (g, eyes(108, c="#2A2420"), mouth(130, "#A06456"))

# --- Giotto: traditional likeness in a white hood, fresco in Santa Maria Novella, Florence (Commons
# "Giotto, Santa Maria Novella.jpg"), made long after his death. White hood framing the face, short
# light-brown beard, pale robe.
g = P(SH, "#E4E0D6") + P(NECK, "#E2B290")
g += hood("#F0ECE4", "#C8C2B8")
g += P(FACE, "#EAC0A0")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#F0ECE4")
g += P(BEARD_S, "#9A6E46") + P(MOUST, "#9A6E46")
g += brows("#7A5434", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["giotto"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Cimabue: traditional likeness in Andrea di Bonaiuto's frescoes of the Spanish Chapel, Santa Maria
# Novella, Florence, 1365-68 (Commons "CimabueSantaMariaNovella.jpg"), made after his death. Grey-beige
# hood, short auburn beard and moustache, red robe with a dark-red collar.
g = P(SH, "#C27A62") + P("M74,148 C84,140 116,140 126,148 C120,156 110,158 100,158 C90,158 80,156 74,148Z", "#8A2E2A")
g += P(NECK, "#E2B290")
g += hood("#C8BAA2", "#A89A84")
g += P(FACE, "#EAC0A0")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#C8BAA2")
g += P(BEARD_S, "#9A4E2A") + P(MOUST, "#9A4E2A")
g += brows("#7A3E22", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["cimabue"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Masaccio: traditional self-portrait among the bystanders of the Raising of the Son of Theophilus,
# Brancacci Chapel, Santa Maria del Carmine, Florence, c. 1425-27 (Commons "Masaccio Self Portrait.jpg",
# public domain; the identification is traditional). Young, clean-shaven, short dark hair, strong brows,
# a direct sideways look; dark clothes.
g = P(SH, "#2A2420") + P(NECK, "#D8A47E")
g += P(blob(70, 96, 9, 14, 1801, .45, 9), "#2A201A") + P(blob(130, 96, 9, 14, 1802, .45, 9), "#2A201A")
g += P(FACE, "#E0AC86")
g += P("M66,94 C60,64 80,50 102,50 C124,50 142,64 134,94 C128,80 116,72 102,72 C88,72 74,80 66,94Z", "#2A201A")
g += P(blob(84, 62, 14, 9, 1803, .4, 9), "#2A201A") + P(blob(118, 60, 14, 9, 1804, .4, 9), "#2A201A")
g += brows("#2A201A", 3.6) + lids("#B07A58") + nosep("#C48A66")
NEW["masaccio"] = (g, eyes(108, c="#2A201A"), mouth(133, "#A05A4A"))
def cap_soft(col, dark):
    return P("M60,84 C54,50 80,34 102,34 C128,34 148,50 140,84 C130,72 116,68 100,68 C84,68 70,72 60,84Z", col) + S("M62,80 C80,66 120,66 138,80", dark, 2.4, .7)
def side_hair(col, seed, ry=22, x=66):
    return P(blob(x, 108, 12, ry, seed, .4, 10), col) + P(blob(200 - x, 108, 12, ry, seed + 1, .4, 10), col)
def turban(col, dark):
    return P(blob(100, 56, 50, 24, 1901, .08, 12), col) + S("M54,60 C76,44 124,44 146,60", dark, 3, .7) + S("M56,70 C80,56 120,56 144,70", dark, 3, .7)
def chaperon(col, dark):
    return P(blob(100, 56, 46, 22, 1902, .1, 12), col) + P("M120,60 C140,70 150,100 148,140 L136,140 C138,110 132,84 118,72Z", col) + S("M60,72 C80,62 120,62 140,72", dark, 2.4, .7)
def ruff_coll(col): return P("M74,148 C84,140 116,140 126,148 C120,156 110,158 100,158 C90,158 80,156 74,148Z", col)
WOOD = "The woodcut gives no colours: the colours are a reading."

# --- Piero della Francesca: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "Delle vite de' più eccellenti pittori, scultori, et architetti (1648) (14799608033).jpg").
# Clean-shaven, hair to the ears under a soft round cap. The woodcut gives no colours: they are a reading.
g = P(SH, "#7A2E2A") + P(NECK, "#E4B494") + side_hair("#6A4A30", 1911, 18) + P(FACE, "#ECC0A0")
g += cap_soft("#3A3A5A", "#2A2A44") + brows("#5A3E28", 2.4) + lids("#C8967A") + nosep("#D8A488")
NEW["pierodellafrancesca"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Gentile da Fabriano: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "056 le vite, gentile da fabriano.jpg"). Older, clean-shaven, a large wrapped headdress. Colours are a reading.
g = P(SH, "#2E4A6A") + P(NECK, "#E2B292") + P(FACE, "#E8BC9C")
g += S("M84,118 C86,124 88,128 90,130", "#C08A6A", 1.6, .6) + S("M116,118 C114,124 112,128 110,130", "#C08A6A", 1.6, .6)
g += turban("#B8443A", "#8A2E2A") + brows("#7A6A5A", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["gentile"] = (g, eyes(108, c="#3A2A22"), mouth(133, "#A85A4A"))

# --- Andrea del Castagno: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "055 le vite, andrea del castagno.jpg"). Bare-headed, thick wavy hair to the ears, clean-shaven, a
# strong jaw. Colours are a reading.
g = P(SH, "#4A3A2A") + P(NECK, "#DCA882")
for i, (cx, cy, r) in enumerate([(66, 90, 13), (72, 70, 13), (88, 58, 13), (106, 56, 13), (122, 62, 13), (134, 80, 12), (136, 100, 10), (64, 108, 10)]):
    g += P(blob(cx, cy, r, r * .9, 1921 + i, .14, 8), "#3A2A1E")
g += P(FACE, "#E2B08A") + P(blob(98, 72, 26, 8, 1930, .2, 9), "#3A2A1E")
g += brows("#2E221C", 3.2) + lids("#B88060") + nosep("#C88E6A")
NEW["castagno"] = (g, eyes(108, c="#2E221C"), mouth(134, "#A05A4A"))

# --- Lorenzo Monaco: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "Vite de più eccellenti pittori scultori ed architetti (1767). Lorenzo Monaco.jpg"). A monk in a hood,
# clean-shaven. He was a Camaldolese monk of Santa Maria degli Angeli, an order that wears white.
g = P(SH, "#EAE6DE") + P(NECK, "#E2B292") + hood("#F2EEE6", "#C8C2B8") + P(FACE, "#E8BC9C")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#F2EEE6")
g += brows("#6A5A4A", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["lorenzomonaco"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Masolino da Panicale: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "038 le vite, masolino da panicale.jpg"). Older, clean-shaven, a hood-like cap. Colours are a reading.
g = P(SH, "#3A4A3A") + P(NECK, "#E2B292") + P(FACE, "#E8BC9C") + chaperon("#2E3E4E", "#1E2A36")
g += brows("#7A6A5A", 2.4) + lids("#C08A6A") + nosep("#D09A78")
g += S("M84,120 C86,126 88,130 90,132", "#C08A6A", 1.6, .6) + S("M116,120 C114,126 112,130 110,132", "#C08A6A", 1.6, .6)
NEW["masolino"] = (g, eyes(108, c="#3A2A22"), mouth(134, "#A85A4A"))

# --- Rosso Fiorentino: woodcut portrait in Vasari's Lives, 1568, made after his death (Commons
# "Houghton Typ 525 68.864 - Vasari, Le vite - Il Rosso.jpg"). Long full beard, high forehead. Vasari
# says he had red hair, hence "il Rosso"; the colours are otherwise a reading.
g = P(SH, "#2A2A2E") + P(NECK, "#E2B292")
g += side_hair("#B0582E", 1941, 20) + P(FACE, "#EEC4A4")
g += P("M70,88 C70,72 80,64 90,62 C84,70 80,78 78,88Z", "#B0582E") + P("M130,88 C130,72 120,64 110,62 C116,70 120,78 122,88Z", "#B0582E")
g += P(BEARD_L, "#B85E32") + P(MOUST, "#A8522A")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#D07A48", 1.6, .7)
g += brows("#9A4A26", 2.6) + lids("#C8967A") + nosep("#D8A488")
NEW["rosso"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Mariotto Albertinelli: engraved portrait after Vasari's woodcut (Commons "Recueil. Portraits de
# Mariotto Albertinelli, peintre (XVe-XVIe s.) - btv1b8528080c.jpg"), made after his death. Young,
# clean-shaven, thick curly hair to the shoulders, dark cloak. Colours are a reading.
g = P(SH, "#3A2E2A") + P(NECK, "#E4B494")
for i, (cx, cy, r) in enumerate([(62, 96, 13), (60, 118, 12), (66, 76, 13), (82, 60, 13), (100, 56, 14), (118, 60, 13), (134, 76, 13), (140, 96, 13), (140, 118, 12), (64, 136, 9), (138, 136, 9)]):
    g += P(blob(cx, cy, r, r * .9, 1951 + i, .14, 8), "#5A3A24")
g += P(FACE, "#EEC4A4") + P(blob(100, 74, 28, 8, 1965, .2, 9), "#5A3A24")
g += brows("#4A3020", 2.4) + lids("#C8967A") + nosep("#D8A488")
NEW["albertinelli"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Bernardino Luini: engraved portrait after the figure traditionally taken as his self-portrait
# (Commons "Bernardino Luini.jpg"). Old, long white beard, a hood over the head and a dark cloak.
g = P(SH, "#3A3230") + P(NECK, "#E2B292") + hood("#5A4A3E", "#3E3228") + P(FACE, "#E8BC9C")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#5A4A3E")
g += P(BEARD_L, "#E6E0D6") + P(MOUST, "#D8D2C8")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#B0AAA0", 1.6, .7)
g += brows("#B8B2A8", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["luini"] = (g, eyes(108, c="#3A3430"), mouth(130, "#A86A5A"))

# --- Fra Bartolomeo: portrait drawing, black chalk (Commons "Fra bartolomeo.jpg"). Heavy face, bald
# crown with wisps of grey hair at the sides, clean-shaven, deep-set eyes. Dressed here in the white
# habit and black cloak of the Dominicans, the order he joined at San Marco.
g = P(SH, "#1E1C1E") + P("M84,140 L100,166 L116,140 C110,146 90,146 84,140Z", "#F2EEE6") + P(NECK, "#E4B494")
g += P(blob(68, 98, 8, 14, 1971, .5, 9), "#A8A098") + P(blob(132, 98, 8, 14, 1972, .5, 9), "#A8A098")
g += P(FACE, "#ECC2A2") + P(blob(100, 120, 34, 26, 1973, .06, 12), "#ECC2A2")
g += S("M82,76 C92,72 108,72 118,76", "#D0A08A", 1.6, .6)
g += brows("#7A7068", 2.6) + lids("#C08A6A") + nosep("#D8A086")
NEW["frabartolomeo"] = (g, eyes(108, c="#3A3430"), mouth(134, "#A86A5A"))

# --- Correggio: engraved portrait (Commons "Antonio Allegri da Correggio.jpg"), made long after his
# death; no likeness of him from his lifetime is known for certain. Grey hair and beard, a hooded cloak.
g = P(SH, "#4A4038") + P(NECK, "#E2B292") + P(FACE, "#E8BC9C")
g += P("M60,92 C54,58 80,40 104,40 C130,40 150,58 142,96 C130,80 116,72 100,72 C84,72 70,80 60,92Z", "#5A4E44")
g += side_hair("#8A847C", 1981, 18, 68)
g += P(BEARD_M, "#9A948C") + P(MOUST, "#8A847C")
g += brows("#6A645C", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["correggio"] = (g, eyes(108, c="#3A3430"), mouth(130, "#A86A5A"))

# --- Lorenzo Lotto: portrait of a young man, c. 1530s, attributed to Lotto and presumed to be his
# self-portrait (Commons "Lotto Lorenzo (attributed) presumably self portrait 31862-p.jpg"; the
# identification is not certain). Black cap, red-brown hair and full beard, dark clothes.
g = P(SH, "#2A2624") + P(NECK, "#E4B494")
g += side_hair("#7A4426", 1991, 16, 68) + P(FACE, "#ECC0A0")
g += P(BEARD_M, "#8A4C2A") + P(MOUST, "#7A4426")
g += P(blob(96, 62, 46, 18, 1993, .08, 12, -0.1), "#1E1C1E") + P("M56,74 C70,62 130,60 146,72 C136,82 120,78 100,78 C82,78 66,82 56,74Z", "#2A2628")
g += brows("#6A3A20", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["lotto"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Dosso Dossi: portrait traditionally taken as Dosso (Commons "Dosso Dossi (cropped).jpg"; the
# identification is not certain). Grey hair brushed back, short white beard and moustache, white collar,
# black clothes.
g = P(SH, "#1E1C1E") + P("M84,142 L100,152 L116,142 C110,148 90,148 84,142Z", "#F2EEE6") + P(NECK, "#E4B494")
g += P(blob(68, 96, 9, 14, 2001, .4, 9), "#C8C2BA") + P(blob(132, 96, 9, 14, 2002, .4, 9), "#C8C2BA")
g += P(FACE, "#ECC0A0")
g += P("M66,92 C62,64 82,54 100,54 C118,54 138,64 134,92 C126,78 114,72 100,72 C86,72 74,78 66,92Z", "#C8C2BA")
g += P(BEARD_S, "#E6E0D8") + P(MOUST, "#D8D2CA")
g += brows("#8A847C", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["dosso"] = (g, eyes(108, c="#3A3430"), mouth(130, "#A86A5A"))

# --- Hieronymus Bosch: red-chalk portrait drawing in the Recueil d'Arras, c. 1560s, Bibliothèque
# municipale, Arras (Commons "Jheronimus Bosch (cropped).jpg"), made after his death. Old, lined face,
# grey hair, a soft cap, a buttoned plain coat. Colours are a reading of a red-chalk drawing.
g = P(SH, "#8A7A62") + P(NECK, "#E2B292") + side_hair("#A8A098", 2011, 12, 70) + P(FACE, "#E8BC9C")
g += P(blob(100, 64, 44, 18, 2013, .08, 12), "#B8A888") + P("M56,76 C70,66 130,66 144,76 C136,82 120,80 100,80 C80,80 64,82 56,76Z", "#A89878")
g += S("M84,120 C86,126 88,130 90,132", "#C08A6A", 1.6, .6) + S("M116,120 C114,126 112,130 110,132", "#C08A6A", 1.6, .6)
g += S("M80,86 C90,84 110,84 120,86", "#C8967A", 1.4, .6)
g += brows("#8A8078", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["bosch"] = (g, eyes(108, s=3.0, c="#3A3430"), mouth(134, "#A86A5A"))

# --- Rogier van der Weyden: engraved portrait in Dominicus Lampsonius, Pictorum aliquot celebrium
# Germaniae inferioris effigies, 1572, made after his death (Commons "Rogier Lamp (cropped).jpg").
# Short hair cut round, clean-shaven, a heavy dark gown. Colours are a reading.
g = P(SH, "#2A2A30") + P(NECK, "#E4B494") + P(FACE, "#ECC0A0")
g += P("M64,100 C58,66 80,50 102,50 C124,50 142,66 136,100 C134,90 130,84 124,82 C110,80 90,80 76,82 C70,84 66,90 64,100Z", "#4A3828")
g += brows("#3A2A20", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["rogier"] = (g, eyes(108, c="#3A2A22"), mouth(133, "#A85A4A"))

# --- Jean-Honoré Fragonard: Self-portrait with a smiling face, drawing (Commons "Jean-Honoré
# Fragonard - Self-portrait with smiling face.jpg"). Round, smiling face, powdered grey hair, a white
# cravat. Coat colour is a reading.
g = P(SH, "#6A4A3A") + P("M86,140 C90,150 110,150 114,140 L112,156 C104,160 96,160 88,156Z", "#F6F2EA") + P(NECK, "#F0C8AC")
g += P(blob(68, 98, 12, 14, 2021, .3, 9), "#D8D4CE") + P(blob(132, 98, 12, 14, 2022, .3, 9), "#D8D4CE")
g += P(FACE, "#F4CCB0") + P(blob(100, 120, 34, 24, 2023, .06, 12), "#F4CCB0")
g += P("M66,90 C62,62 82,52 100,52 C118,52 138,62 134,90 C126,76 114,72 100,72 C86,72 74,76 66,90Z", "#D8D4CE")
g += brows("#9A928A", 2.2) + nosep("#E0A890")
g += S("M84,104 C88,101 92,101 96,104", "#C8967A", 2, .8) + S("M104,104 C108,101 112,101 116,104", "#C8967A", 2, .8)
g += E(80, 118, 7, 5, "#F0A090") + E(120, 118, 7, 5, "#F0A090") + S("M90,130 C96,136 104,136 110,130", "#B85A4A", 2.4, .9)
NEW["fragonard"] = (g, eyes(108, c="#3A3430"), mouth(132, "#C05A4A"))

# --- Jusepe de Ribera: portrait taken as his self-portrait (Commons "Ribera - Self-portrait.jpg").
# Dark hair falling to the jaw, moustache, white falling collar, black clothes.
g = P(SH, "#1A181A") + ruff_coll("#F2EEE6") + P(NECK, "#DCAA86")
g += P(blob(64, 110, 16, 28, 2031, .45, 11), "#221A16") + P(blob(136, 110, 16, 28, 2032, .45, 11), "#221A16")
g += P(FACE, "#E4B48E")
g += P("M62,96 C56,62 80,46 102,46 C124,46 144,62 138,96 C132,82 120,74 106,72 L100,66 C84,72 70,82 62,96Z", "#221A16")
g += P("M86,124 C92,120 100,121 100,122 C100,121 108,120 114,124 C108,126 100,125 100,125 C100,125 92,126 86,124Z", "#221A16")
g += brows("#221A16", 2.8) + lids("#B88060") + nosep("#C88E6A")
NEW["ribera"] = (g, eyes(108, c="#221A16"), mouth(131, "#A85A4A"))

# --- François Clouet: engraved portrait inscribed "François Clouet, dit Ianet" (Commons
# "François-Clouet.jpg"). Older, curly hair, long full beard and moustache, dark clothes. Colours are a reading.
g = P(SH, "#2A2624") + P(NECK, "#E2B292")
for i, (cx, cy, r) in enumerate([(68, 84, 11), (80, 66, 12), (100, 60, 13), (120, 66, 12), (132, 84, 11), (66, 102, 9), (134, 102, 9)]):
    g += P(blob(cx, cy, r, r * .9, 2041 + i, .15, 8), "#6A5A4A")
g += P(FACE, "#E8BC9C") + P(blob(100, 76, 24, 7, 2049, .2, 9), "#6A5A4A")
g += P(BEARD_L, "#7A6A58") + P(MOUST, "#6A5A4A")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#9A8A76", 1.6, .7)
g += brows("#5A4A3A", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["clouet"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Johannes Vermeer: the young man at the left of The Procuress, 1656, Gemäldegalerie Alte Meister,
# Dresden (Commons "Cropped version of Jan Vermeer van Delft 002.jpg"), often taken as his only self-
# portrait; the identification is not certain. Smiling, dark curly hair to the shoulders, a big black
# beret, a slashed black doublet with a white collar.
g = P(SH, "#1E1C20") + S("M70,164 L78,182 M88,162 L92,184 M110,162 L108,184 M128,164 L122,182", "#6A6470", 2, .8)
g += P("M78,146 C86,138 98,140 102,148 L96,158 Z", "#F2EEE6") + P(NECK, "#E8BC9A")
g += P(blob(64, 112, 16, 28, 2051, .5, 11), "#3A2A20") + P(blob(136, 112, 16, 28, 2052, .5, 11), "#3A2A20")
g += P(FACE, "#F0C6A4")
g += P(blob(108, 60, 52, 24, 2053, .1, 12, 0.15), "#141216") + P("M52,78 C70,62 132,58 152,70 C142,84 122,82 100,82 C80,82 62,88 52,78Z", "#1E1C20")
g += brows("#3A2A20", 2.4) + nosep("#E0A888")
g += S("M84,104 C88,101 92,101 96,104", "#C8967A", 2, .8) + S("M104,104 C108,101 112,101 116,104", "#C8967A", 2, .8)
g += E(80, 118, 6, 4, "#F0A090") + E(120, 118, 6, 4, "#F0A090") + S("M90,130 C96,136 104,136 110,130", "#B85A4A", 2.4, .9)
NEW["vermeer"] = (g, eyes(108, c="#2A201C"), mouth(132, "#C05A4A"))
# ---- Imagined portraits (24 Dec 2026): no likeness of these artists survives, so each head is drawn
# in the dress of his time and place and labelled "Imagined portrait" in the app (product owner,
# 24 Dec 2026). Faces are deliberately plain: no feature in them is a claim about the person.
def plain(seed, skin="#E8BC9C"): return P(FACE, skin) + brows("#5A4636", 2.4) + lids("#C08A6A") + nosep("#D09A78")

# --- Simone Martini (Siena, c. 1284-1344): a Sienese painter's red hood over a red gown.
g = P(SH, "#A8342C") + P(NECK, "#E2B292") + hood("#B8443A", "#8A2E2A") + plain(2101)
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#B8443A")
NEW["simone"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Duccio di Buoninsegna (Siena, c. 1255-1319): a plain brown hood and gown of the late 1200s.
g = P(SH, "#6A4A34") + P(NECK, "#E2B292") + hood("#7A5A40", "#5A4030") + plain(2111)
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#7A5A40")
NEW["duccio"] = (g, eyes(108, c="#3A2A22"), mouth(130, "#A85A4A"))

# --- Giottino (Florence, active mid-1300s): a Florentine hood in blue-grey.
g = P(SH, "#4A5A6A") + P(NECK, "#E2B292") + hood("#6A7A8A", "#4A5A6A") + plain(2121)
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#6A7A8A")
NEW["giottino"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Domenico Veneziano (Florence, active c. 1438-61): the Florentine red cappuccio (a rolled hat) and a
# dark-red gown of the mid-1400s.
g = P(SH, "#6A2420") + P(NECK, "#E2B292") + plain(2131) + side_hair("#4A3424", 2132, 12, 70)
g += P(blob(100, 62, 44, 18, 2133, .08, 12), "#B8302A") + P("M120,60 C136,66 144,84 142,110 L132,110 C134,90 128,76 116,70Z", "#A8282A")
NEW["veneziano"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Piero di Cosimo (Florence, 1462-1522): a Florentine red cap and a brown gown of about 1500.
g = P(SH, "#6A4A30") + P(NECK, "#E2B292") + side_hair("#5A3A24", 2141, 22) + plain(2142)
g += P("M64,96 C58,66 80,52 102,52 C124,52 142,66 136,96 C130,84 118,78 106,78 L96,76 C84,80 70,86 64,96Z", "#5A3A24")
g += cap_soft("#B03A2E", "#8A2A22")
NEW["pierodicosimo"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Hugo van der Goes (Ghent, c. 1440-82): he ended his life as a lay brother of the Red Cloister near
# Brussels; drawn in a dark Flemish hood of the 1470s.
g = P(SH, "#2A2A30") + P(NECK, "#E8C0A0") + hood("#3A3A44", "#26262E") + plain(2151, "#EEC4A6")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#3A3A44")
NEW["hugo"] = (g, eyes(108, c="#3A3A3E"), mouth(132, "#B06A5A"))

# --- Petrus Christus (Bruges, c. 1410-75/76): a Flemish chaperon hat in dark green.
g = P(SH, "#2E3A2E") + P(NECK, "#E8C0A0") + plain(2161, "#EEC4A6") + chaperon("#3A4A3A", "#26322A")
NEW["christus"] = (g, eyes(108, c="#3A3A3E"), mouth(132, "#B06A5A"))

# --- Nicolas Froment (Provence, c. 1435-c. 1486): a black chaperon of the 1470s.
g = P(SH, "#3A2A2A") + P(NECK, "#E2B292") + plain(2171) + chaperon("#2A2426", "#1A1618")
NEW["froment"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Pieter Claesz (Haarlem, c. 1597-1660): a Dutch painter of the 1630s, black hat, white falling collar,
# black clothes.
g = P(SH, "#1E1C1E") + ruff_coll("#F2EEE6") + P(NECK, "#E8C0A0") + side_hair("#6A4A30", 2181, 20) + plain(2182, "#EEC4A6")
g += P(blob(100, 58, 54, 12, 2183, .06, 12), "#141214") + P(blob(100, 44, 30, 18, 2184, .08, 10), "#1E1C1E")
g += P("M86,124 C92,120 100,121 100,122 C100,121 108,120 114,124 C108,126 100,125 100,125 C100,125 92,126 86,124Z", "#5A3E28")
NEW["claesz"] = (g, eyes(108, c="#3A2A22"), mouth(131, "#A85A4A"))

# --- Edward Savage (Massachusetts, 1761-1817): an American painter of the 1790s, hair powdered and tied
# back, white cravat, dark-blue coat.
g = P(SH, "#2A3450") + P("M86,140 C90,150 110,150 114,140 L112,156 C104,160 96,160 88,156Z", "#F6F2EA") + P(NECK, "#F0C8AC")
g += P(blob(70, 98, 10, 12, 2191, .3, 9), "#D8D4CE") + P(blob(130, 98, 10, 12, 2192, .3, 9), "#D8D4CE")
g += plain(2193, "#F2CAAE")
g += P("M66,92 C62,64 82,54 100,54 C118,54 138,64 134,92 C126,78 114,72 100,72 C86,72 74,78 66,92Z", "#D8D4CE")
NEW["savage"] = (g, eyes(108, c="#3A3430"), mouth(132, "#B06A5A"))

# --- Ambrogio Lorenzetti: woodcut portrait in Vasari's Lives, 1568 (Commons "013 le vite, ambrogio
# lorenzetti.jpg"), made two centuries after his death. A hooded cap seen in profile, clean-shaven.
# Colours are a reading.
g = P(SH, "#5A3A2E") + P(NECK, "#E2B292") + hood("#4A3A30", "#2E241E") + P(FACE, "#E8BC9C")
g += P("M66,96 C62,66 80,52 100,52 C120,52 138,66 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#4A3A30")
g += brows("#6A5A4A", 2.4) + lids("#C08A6A") + nosep("#D09A78")
NEW["lorenzetti"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# ---- Louvre heads (24 Dec 2026): named makers of Louvre works still narrated by Lesly ----
# --- Benvenuto Cellini: bronze bust by Raffaello Romanelli, 1901, Ponte Vecchio, Florence (Commons
# "CelliniBust.jpg"), made long after his death. Curly hair, long full beard and moustache, a cloak
# over a doublet. Colours are a reading of the bronze.
g = P(SH, "#3A3436") + P(NECK, "#E2B292")
g += P(blob(70, 98, 8, 14, 2201, .45, 9), "#5A4A3E") + P(blob(130, 98, 8, 14, 2202, .45, 9), "#5A4A3E")
g += P(FACE, "#E8BC9C")
for i, (cx, cy, r) in enumerate([(72, 76, 10), (84, 62, 11), (100, 58, 12), (116, 62, 11), (128, 76, 10)]):
    g += P(blob(cx, cy, r, r * .9, 2203 + i, .15, 8), "#5A4A3E")
g += P(BEARD_L, "#6A5A4C") + P(MOUST, "#5A4A3E")
for d in ["M84,136 q2,14 8,26", "M100,134 l0,36", "M116,136 q-2,14 -8,26"]: g += S(d, "#8A7A6A", 1.6, .7)
g += brows("#4A3A30", 3) + lids("#C08A6A") + nosep("#D09A78")
NEW["cellini"] = (g, eyes(108, c="#2E2620"), mouth(130, "#A85A4A"))

# --- Bernard van Orley: self-portrait on the outer wing of the Triptych of the Virtue of Patience, 1521,
# Royal Museums of Fine Arts, Brussels (Commons "Bernard van Orley - Self-portrait on Exterior Panel of
# Triptych of Virtue of Patience.jpg"). Clean-shaven, dark hair cut to the jaw, a wide black hat, a
# pleated white collar, black clothes.
g = P(SH, "#1C1A1C") + P("M76,148 C84,140 116,140 124,148 C118,156 110,158 100,158 C90,158 82,156 76,148Z", "#F2EEE6")
for x in range(80, 122, 6): g += S(f"M{x},144 L{x+2},156", "#C8C2B8", 1.2, .8)
g += P(NECK, "#E6BC9C") + P(blob(66, 110, 14, 24, 2211, .3, 11), "#2A201C") + P(blob(134, 110, 14, 24, 2212, .3, 11), "#2A201C")
g += P(FACE, "#EEC4A6") + P("M64,96 C58,68 80,56 102,56 C124,56 142,68 136,96 C130,84 118,78 106,78 L96,76 C84,80 70,86 64,96Z", "#2A201C")
g += P(blob(100, 64, 62, 14, 2213, .06, 12), "#141214") + P(blob(100, 48, 38, 18, 2214, .08, 10), "#1C1A1C")
g += brows("#2A201C", 2.4) + lids("#C8967A") + nosep("#D8A488")
NEW["vanorley"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Bernard Palissy: glazed-earthenware plaque with a bearded man, long taken as his self-portrait
# (Commons "Bernard Palissy self-portrait.jpg"; the identification is not certain). Short dark hair,
# moustache and pointed beard, white falling collar, a brown doublet.
g = P(SH, "#6A4A30") + ruff_coll("#F2EEE6") + P(NECK, "#E2B292")
g += P(blob(70, 96, 8, 13, 2221, .4, 9), "#3A2A20") + P(blob(130, 96, 8, 13, 2222, .4, 9), "#3A2A20")
g += P(FACE, "#E8BC9C") + P("M68,92 C64,66 82,56 100,56 C118,56 136,66 132,92 C126,80 114,74 100,74 C86,74 74,80 68,92Z", "#3A2A20")
g += P(BEARD_P, "#3A2A20") + P(MOUST, "#3A2A20")
g += brows("#3A2A20", 2.6) + lids("#C08A6A") + nosep("#D09A78")
NEW["palissy"] = (g, eyes(108, c="#2E2620"), mouth(130, "#A85A4A"))

# ---- Louvre imagined portraits (24 Dec 2026): dress of the time and place, plain faces ----
# --- Agasias of Ephesus (signed the Borghese Gladiator, c. 100 BCE): a Greek sculptor's white himation.
g = P(SH, "#ECE6DA") + S("M64,170 C80,150 110,148 136,166", "#C8C0B0", 2.4, .8) + P(NECK, "#DCA882")
for i, (cx, cy, r) in enumerate([(70, 84, 11), (82, 66, 12), (100, 60, 13), (118, 66, 12), (130, 84, 11)]):
    g += P(blob(cx, cy, r, r * .9, 2231 + i, .15, 8), "#3A2A20")
g += plain(2236, "#E2B08A") + P(blob(100, 76, 26, 7, 2237, .2, 9), "#3A2A20")
NEW["agasias"] = (g, eyes(108, c="#2E221C"), mouth(132, "#A85A4A"))

# --- Euphronios (Athenian vase painter, signed c. 520-500 BCE): a red-brown chiton and a band in the hair.
g = P(SH, "#A8503A") + P(NECK, "#DCA882")
for i, (cx, cy, r) in enumerate([(68, 88, 11), (78, 68, 12), (96, 60, 13), (114, 62, 12), (130, 76, 11), (134, 94, 10)]):
    g += P(blob(cx, cy, r, r * .9, 2241 + i, .15, 8), "#2A201A")
g += plain(2247, "#E2B08A") + S("M66,82 C80,70 120,70 136,82", "#E8D8B0", 3.2, .95)
NEW["euphronios"] = (g, eyes(108, c="#2E221C"), mouth(132, "#A85A4A"))

# --- Muhammad ibn al-Zayn (signed the Baptistère de Saint Louis, Mamluk Syria or Egypt, c. 1320-40):
# a white turban and a blue robe of the Mamluk period.
g = P(SH, "#2E4A7A") + P(NECK, "#D8A47E") + plain(2251, "#E0AC86") + turban("#F2EEE6", "#C8C2B8")
NEW["ibnalzayn"] = (g, eyes(108, c="#2E221C"), mouth(132, "#A85A4A"))

# --- Gregor Erhart (Augsburg, c. 1470-1540): a black flat cap and a dark gown of about 1500.
g = P(SH, "#3A2E2A") + P(NECK, "#E4B494") + side_hair("#6A4A30", 2261, 20) + plain(2262, "#ECC0A0")
g += P("M64,96 C58,66 80,52 102,52 C124,52 142,66 136,96 C130,84 118,78 106,78 L96,76 C84,80 70,86 64,96Z", "#6A4A30")
g += P(blob(98, 62, 46, 16, 2263, .08, 12, -0.1), "#1C1A1C")
NEW["erhart"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Georges de La Tour (Lorraine, 1593-1652): a Lorraine painter of the 1630s, white falling collar,
# brown doublet.
g = P(SH, "#5A3E2A") + ruff_coll("#F2EEE6") + P(NECK, "#E4B494") + side_hair("#4A3424", 2271, 22) + plain(2272, "#ECC0A0")
g += P("M64,96 C58,64 80,50 102,50 C124,50 142,64 136,96 C130,82 118,74 104,72 C90,72 74,80 64,96Z", "#4A3424")
NEW["latour"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#A85A4A"))

# --- Joseph Cope (London diamond cutter who cut the Regent, 1704-06): a brown periwig and white cravat.
g = P(SH, "#4A3A5A") + P("M90,140 C94,152 106,152 110,140 L108,160 C104,162 96,162 92,160Z", "#F6F2EA") + P(NECK, "#EEC4A6")
for i, (cx, cy, r) in enumerate([(62, 90, 14), (60, 114, 13), (62, 138, 12), (138, 90, 14), (140, 114, 13), (138, 138, 12)]):
    g += P(blob(cx, cy, r, r, 2281 + i, .15, 8), "#7A5434")
g += plain(2287, "#F0C8AC") + P("M64,94 C60,62 82,50 100,50 C118,50 140,62 136,94 C128,78 114,72 100,72 C86,72 72,78 64,94Z", "#7A5434")
NEW["cope"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Augustin Duflos (Paris jeweller who set Louis XV's crown, 1722): a powdered wig, white cravat and
# a blue coat of the 1720s.
g = P(SH, "#2E4A7A") + P("M90,140 C94,152 106,152 110,140 L108,160 C104,162 96,162 92,160Z", "#F6F2EA") + P(NECK, "#F0C8AC")
for i, (cx, cy, r) in enumerate([(62, 90, 14), (60, 114, 13), (62, 138, 12), (138, 90, 14), (140, 114, 13), (138, 138, 12)]):
    g += P(blob(cx, cy, r, r, 2291 + i, .15, 8), "#E2DED8")
g += plain(2297, "#F2CAAE") + P("M64,94 C60,62 82,50 100,50 C118,50 140,62 136,94 C128,78 114,72 100,72 C86,72 72,78 64,94Z", "#E2DED8")
NEW["duflos"] = (g, eyes(108, c="#3A3430"), mouth(132, "#B06A5A"))

# --- Jakob Blanck (goldsmith of Louis XIV's jewel coffer, 1670s): a long dark periwig, lace cravat and a
# red coat of the 1670s.
g = P(SH, "#8A2E2A") + P("M86,140 C90,154 110,154 114,140 L112,160 C104,164 96,164 88,160Z", "#F6F2EA") + P(NECK, "#EEC4A6")
for i, (cx, cy, r) in enumerate([(60, 92, 15), (58, 118, 14), (60, 144, 13), (140, 92, 15), (142, 118, 14), (140, 144, 13)]):
    g += P(blob(cx, cy, r, r, 2301 + i, .15, 8), "#2E221C")
g += plain(2307, "#F0C8AC") + P("M64,94 C60,60 82,48 100,48 C118,48 140,60 136,94 C128,78 114,72 100,72 C86,72 72,78 64,94Z", "#2E221C")
NEW["blanck"] = (g, eyes(108, c="#2E221C"), mouth(132, "#B06A5A"))

# ---- Palace Museum heads, batch 1 (24 Dec 2026): imagined portraits ----
# No likeness of these three painters survives, so each is drawn in the dress of his court and time
# and labelled "Imagined portrait" in the app. Faces are plain: no feature is a claim about the man.
def futou(col="#1A1818"):
    """A black futou: the stiff gauze cap of Tang and Song officials, with a raised back crown."""
    return (P("M66,84 C62,52 82,40 100,40 C118,40 138,52 134,84 C122,76 78,76 66,84Z", col)
            + P(blob(100, 44, 22, 17, 3001, .08, 10), col) + S("M68,80 C84,72 116,72 132,80", "#3A3634", 2, .7))
def round_collar(robe, inner):
    """A round-collared robe (yuanling pao) over a white under-collar."""
    return P(SH, robe) + P("M80,150 C86,140 114,140 120,150 C114,158 86,158 80,150Z", inner) + S("M78,150 C86,160 114,160 122,150", "#2A2220", 2, .5)
CN_SKIN, CN_HAIR = "#EECAA8", "#1E1A18"
def cn_hair(): return P("M68,98 C64,78 80,68 100,68 C120,68 136,78 132,98 C124,86 112,82 100,82 C88,82 76,86 68,98Z", CN_HAIR)

# --- Zhang Zeduan (Northern Song, active early 1100s): the 1186 inscription on his scroll calls him a
# Hanlin academician, so he wears a Song official's futou with its long straight wings and a green
# round-collared robe.
g = round_collar("#3E6A52", "#F2EEE6") + P(NECK, "#E6C09E") + P(FACE, CN_SKIN) + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C8967A") + nosep("#D8A486")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M96,136 C98,146 102,146 104,136 L102,150 L98,150Z", CN_HAIR)
g += futou() + P("M8,66 L68,70 L68,75 L8,72Z", "#1A1818") + P("M192,66 L132,70 L132,75 L192,72Z", "#1A1818")
NEW["zhangzeduan"] = (g, eyes(108, c="#1E1A18"), mouth(132, "#B0605A"))

# --- Wang Ximeng (Northern Song, 1096-1119): a student of the court painting school, 18 when he painted
# A Thousand Li; a soft futou with its ties hanging behind, a plain pale-blue robe, no beard.
g = P(blob(70, 128, 6, 26, 3011, .3, 8), "#1A1818") + P(blob(130, 128, 6, 26, 3012, .3, 8), "#1A1818")
g += round_collar("#8AA6BE", "#F6F2EA") + P(NECK, "#EAC6A4") + P(FACE, "#F0CEAE") + cn_hair()
g += brows(CN_HAIR, 2.2) + lids("#C8967A") + nosep("#DAA88A")
g += futou("#222020")
NEW["wangximeng"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#C0645A"))

# --- Gu Hongzhong (Southern Tang, 10th century): a painter-in-attendance at Li Yu's court; a black futou
# with soft ties, a dark-red round-collared robe and a short beard.
g = P(blob(68, 126, 6, 24, 3021, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3022, .3, 8), "#1A1818")
g += round_collar("#7A2E2A", "#F2EEE6") + P(NECK, "#E2BC9A") + P(FACE, "#EBC6A2") + cn_hair()
g += brows(CN_HAIR, 2.6) + lids("#C08E70") + nosep("#D4A080")
g += P(BEARD_P, "#2A2420", .9) + P(MOUST, "#2A2420")
g += futou()
NEW["guhongzhong"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# ---- Palace Museum heads, batch 2 (24 Dec 2026): imagined portraits ----
# --- Han Huang (Tang, 723-787): a Tang chancellor who died at 63; a soft black futou with ties, a purple
# robe, a long greying beard.
g = P(blob(68, 126, 6, 24, 3031, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3032, .3, 8), "#1A1818")
g += round_collar("#5A3E72", "#F2EEE6") + P(NECK, "#E2BC9A") + P(FACE, "#EAC4A0") + cn_hair()
g += brows(CN_HAIR, 2.8) + lids("#C08E70") + nosep("#D4A080")
g += P(BEARD_P, "#6A625A", .95) + P("M88,140 C90,170 110,170 112,140Z", "#6A625A", .95) + P(MOUST, "#5A524A")
g += S("M84,112 C88,114 92,114 95,112", "#B88A6C", 1.4, .7) + S("M105,112 C108,114 112,114 116,112", "#B88A6C", 1.4, .7)
g += futou()
NEW["hanhuang"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Yan Liben (Tang, d. 673): court painter under Taizong, later a chancellor; a black futou with
# ties, a red round-collared robe, a moustache and a small pointed beard.
g = P(blob(68, 126, 6, 24, 3041, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3042, .3, 8), "#1A1818")
g += round_collar("#9A3A30", "#F2EEE6") + P(NECK, "#E4BE9C") + P(FACE, "#EDC8A6") + cn_hair()
g += brows(CN_HAIR, 2.5) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M95,137 C97,150 103,150 105,137 L102,156 L98,156Z", CN_HAIR)
g += futou()
NEW["yanliben"] = (g, eyes(108, c="#1E1A18"), mouth(132, "#B0605A"))

# --- Wang Xizhi (Eastern Jin, 303-361): a Jin gentleman, hair in a topknot under a small black gauze
# cap, a loose pale robe with crossed collar, a long beard.
def jiaoling(robe, band):
    """A crossed-collar robe (jiaoling): the left panel over the right, with a dark collar band."""
    return (P(SH, robe) + P("M78,146 L100,182 L104,176 L86,146Z", band) + P("M122,146 L100,182 L96,176 L114,146Z", band, .85))
g = jiaoling("#E8E2D2", "#3A3A44") + P(NECK, "#E6C2A0") + P(FACE, "#EECAA8") + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C8967A") + nosep("#D8A486")
g += P("M84,130 C86,172 114,172 116,130 C110,140 90,140 84,130Z", "#2A2420", .92) + P(MOUST, "#2A2420")
g += P(blob(100, 50, 15, 13, 3051, .08, 10), "#1A1818") + P("M74,86 C70,46 130,46 126,86 C114,78 86,78 74,86Z", "#202024") + S("M76,82 C90,75 110,75 124,82", "#4A4A54", 1.8, .8)
NEW["wangxizhi"] = (g, eyes(108, c="#1E1A18"), mouth(129, "#B0605A"))

# --- Gu Kaizhi (Eastern Jin, c. 344-406): a Jin gentleman painter; hair in a topknot held by a pin, no
# cap, a pale-blue crossed-collar robe, a thin moustache and small beard.
g = jiaoling("#B8CAD6", "#2E3A4A") + P(NECK, "#E8C4A2") + P(FACE, "#F0CCAA") + cn_hair()
g += brows(CN_HAIR, 2.2) + lids("#C8967A") + nosep("#DAA88A")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M96,137 C98,147 102,147 104,137 L102,152 L98,152Z", CN_HAIR)
g += P("M72,90 C70,64 86,56 100,56 C114,56 130,64 128,90 C118,80 82,80 72,90Z", CN_HAIR)
g += P(blob(100, 52, 13, 12, 3061, .08, 10), CN_HAIR) + S("M78,50 L122,54", "#C8A040", 3, 1)
NEW["gukaizhi"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Wang Xun (Eastern Jin, 349-400): a Jin official of the Wang family; a tall black gauze cap over a
# topknot, a deep-green crossed-collar robe, a moustache and a short dark beard.
g = jiaoling("#4E6A58", "#E8E2D2") + P(NECK, "#E4C09E") + P(FACE, "#ECC8A6") + cn_hair()
g += brows(CN_HAIR, 2.5) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M92,136 C94,154 106,154 108,136 C104,142 96,142 92,136Z", CN_HAIR, .95)
g += P("M74,86 C72,70 80,62 86,40 L114,40 C120,62 128,70 126,86 C114,78 86,78 74,86Z", "#1C1C22") + S("M86,44 L114,44", "#4A4A54", 1.6, .8)
NEW["wangxun"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B0605A"))

# --- Giuseppe Castiglione (Lang Shining, 1688-1766): an Italian Jesuit lay brother at the Qing court; no
# reliable likeness, so a plain black robe, short dark-brown hair, clean-shaven.
g = P(SH, "#1E1C20") + P(NECK, "#E8BC9C") + plain(3071, "#EEC4A4")
g += P("M64,94 C60,62 82,50 100,50 C118,50 140,62 136,94 C128,80 116,74 102,74 C88,74 72,80 64,94Z", "#4A3426")
NEW["langshining"] = (g, eyes(108, c="#3A2A22"), mouth(132, "#B06A5A"))

# --- Ma Yuan (Southern Song, c. 1160-1225): a Song court painter; no likeness survives, so a black futou
# with soft ties, a pale ink-grey round-collared robe and a short dark beard.
g = P(blob(68, 126, 6, 24, 3081, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3082, .3, 8), "#1A1818")
g += round_collar("#7C8A96", "#F2EEE6") + P(NECK, "#E4BE9C") + P(FACE, "#ECC8A4") + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M93,136 C95,150 105,150 107,136 C103,141 97,141 93,136Z", CN_HAIR, .95)
g += futou()
NEW["mayuan"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B0605A"))

# --- Wang Meng (Yuan, c. 1308-1385): a scholar painter who lived as a recluse for years; no likeness
# survives, so a tall square black scholar's cap, a plain off-white crossed-collar robe, a long thin beard.
g = jiaoling("#E6E0D0", "#5A6A5E") + P(NECK, "#E4C09E") + P(FACE, "#ECC8A6") + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M94,136 C95,158 105,158 106,136 C103,141 97,141 94,136Z", CN_HAIR, .95)
g += P("M72,86 L74,46 L126,46 L128,86 C114,79 86,79 72,86Z", "#1C1C22") + P("M86,46 L100,34 L114,46Z", "#1C1C22")
NEW["wangmeng"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B0605A"))

# --- Qiu Ying (Ming, 1494-1552): a Suzhou painter of humble birth; no reliable likeness, so a black
# square Ming cap, a plain blue crossed-collar robe, clean-shaven but for a thin moustache.
g = jiaoling("#3E5C86", "#F2EEE6") + P(NECK, "#E6C2A0") + P(FACE, "#EECAA8") + cn_hair()
g += brows(CN_HAIR, 2.3) + lids("#C8967A") + nosep("#D8A486")
g += P("M91,124 C95,122 100,123 100,124 C100,123 105,122 109,124 C105,125.5 100,125 100,125 C100,125 95,125.5 91,124Z", CN_HAIR, .9)
g += P("M70,86 L72,50 C86,44 114,44 128,50 L130,86 C114,79 86,79 70,86Z", "#1C1C22") + S("M72,62 L128,62", "#3A3A44", 1.4, .8)
NEW["qiuying"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Su Shi (Northern Song, 1037-1101): poet and calligrapher; the portraits we have are later works, so
# an imagined head in the tall square "Dongpo" cap that later pictures give him, a dark robe, a long beard.
g = jiaoling("#3A3A44", "#ECE6D8") + P(NECK, "#E4BE9C") + P(FACE, "#ECC6A2") + cn_hair()
g += brows(CN_HAIR, 2.6) + lids("#C08E70") + nosep("#D4A080")
g += P(BEARD_P, "#2A2420", .92) + P("M90,140 C92,172 108,172 110,140Z", "#2A2420", .92) + P(MOUST, "#2A2420")
g += P("M72,86 L76,30 L124,30 L128,86 C114,79 86,79 72,86Z", "#1C1C22") + S("M76,52 L124,52", "#3A3A44", 1.4, .8)
NEW["sushi"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Du Mu (Tang, 803-852): poet and official; no likeness survives, so a soft black Tang futou with
# hanging ties, a deep-red round-collared robe and a short beard.
g = P(blob(68, 126, 6, 24, 3091, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3092, .3, 8), "#1A1818")
g += round_collar("#8A3A34", "#F2EEE6") + P(NECK, "#E4BE9C") + P(FACE, "#EEC8A4") + cn_hair()
g += brows(CN_HAIR, 2.3) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,121 100,122 100,123 C100,122 105,121 110,124 C105,126 100,125 100,125 C100,125 95,126 90,124Z", CN_HAIR)
g += P("M95,136 C97,146 103,146 105,136 C102,140 98,140 95,136Z", CN_HAIR, .95)
g += futou("#1E1C1C")
NEW["dumu"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Huang Tingjian (Song, 1045-1105): poet and calligrapher; no reliable likeness found, so a
# scholar's black futou, a dark-green round-collared robe, a thin moustache and a long thin beard.
g = round_collar("#3E5A48", "#F2EEE6") + P(NECK, "#E2BA96") + P(FACE, "#ECC6A0") + cn_hair()
g += brows(CN_HAIR, 2.1) + lids("#C29274") + nosep("#D29E80")
g += P("M88,125 C94,121 100,123 100,124 C100,123 106,121 112,125 C106,127 100,126 100,126 C100,126 94,127 88,125Z", CN_HAIR)
g += P("M94,136 C95,156 98,170 100,176 C102,170 105,156 106,136 C102,141 98,141 94,136Z", CN_HAIR, .95)
g += futou("#1A1A1C")
NEW["huangtingjian"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Mi Fu (Song, 1051-1107): calligrapher and painter; no reliable likeness found, so a black
# futou, a red round-collared robe, a full moustache and a short pointed beard.
g = round_collar("#9A3A2E", "#F2EEE6") + P(NECK, "#E6BE98") + P(FACE, "#F0CAA4") + cn_hair()
g += brows(CN_HAIR, 2.6) + lids("#C8967A") + nosep("#D6A284")
g += P("M86,124 C93,119 100,122 100,123 C100,122 107,119 114,124 C107,128 100,126 100,126 C100,126 93,128 86,124Z", CN_HAIR)
g += P("M92,136 C94,150 98,158 100,160 C102,158 106,150 108,136 C103,142 97,142 92,136Z", CN_HAIR, .95)
g += futou("#1C1A1A")
NEW["mifu"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B0604E"))

# --- Xu Wei (Ming, 1521-1593): painter, poet and dramatist who never held office; no reliable
# likeness found, so a soft black scholar's cap, a plain grey-blue cross-collared robe and a
# straggly beard.
g = jiaoling("#5E6E7A", "#F0ECE4") + P(NECK, "#E0B892") + P(FACE, "#EAC29C") + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C08E70") + nosep("#D09A7C")
g += P("M89,125 C95,121 100,123 100,124 C100,123 105,121 111,125 C105,127 100,126 100,126 C100,126 95,127 89,125Z", CN_HAIR)
g += P("M92,136 C92,152 96,166 99,172 C100,164 102,170 104,166 C107,154 108,146 108,136 C103,141 97,141 92,136Z", CN_HAIR, .9)
g += P("M68,86 C66,58 80,46 100,46 C120,46 134,58 132,86 C120,80 80,80 68,86Z", "#1E1C1C") + S("M72,62 C90,56 110,56 128,62", "#3A3634", 2, .6)
NEW["xuwei"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A65A48"))

# --- Tang Yin (Ming, 1470-1524): Suzhou painter, one of the Four Masters of Ming painting; no
# reliable likeness found, so a black scholar's cap with two short tails, a pale-blue
# cross-collared robe, a neat moustache and a short beard.
g = jiaoling("#8AA6BE", "#F2EEE6") + P(NECK, "#E6BE98") + P(FACE, "#F0CAA6") + cn_hair()
g += brows(CN_HAIR, 2.2) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,125 C95,122 100,123 100,124 C100,123 105,122 110,125 C105,127 100,126 100,126 C100,126 95,127 90,125Z", CN_HAIR)
g += P("M95,137 C96,146 99,150 100,151 C101,150 104,146 105,137 C102,140 98,140 95,137Z", CN_HAIR, .95)
g += P(blob(70, 100, 5, 16, 3101, .3, 8), "#1E1C1C") + P(blob(130, 100, 5, 16, 3102, .3, 8), "#1E1C1C")
g += P("M68,86 C66,60 80,48 100,48 C120,48 134,60 132,86 C120,80 80,80 68,86Z", "#1E1C1C") + S("M70,74 C90,68 110,68 130,74", "#3A3634", 2, .6)
NEW["tangyin"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Lu Ji (Western Jin, 261-303): writer and official; no likeness survives, so a small black
# gauze cap on a top-knot, a dark-brown cross-collared robe with a wide white band and a thin beard.
g = jiaoling("#5A3E32", "#F2EEE6") + P(NECK, "#E2BA96") + P(FACE, "#ECC4A0") + cn_hair()
g += brows(CN_HAIR, 2.2) + lids("#C29274") + nosep("#D29E80")
g += P("M91,125 C96,122 100,123 100,124 C100,123 104,122 109,125 C104,127 100,126 100,126 C100,126 96,127 91,125Z", CN_HAIR)
g += P("M95,136 C96,150 99,158 100,160 C101,158 104,150 105,136 C102,140 98,140 95,136Z", CN_HAIR, .9)
g += P("M78,80 C76,58 88,50 100,50 C112,50 124,58 122,80 C112,75 88,75 78,80Z", "#1E1C1C") + S("M80,66 C92,61 108,61 120,66", "#3A3634", 2, .6)
NEW["luji"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Huang Quan (Five Dynasties, c. 903-965): court painter of Shu; no likeness survives, so a
# black futou, a deep-green round-collared court robe and a short beard.
g = round_collar("#2F5A44", "#F2EEE6") + P(NECK, "#E4BC98") + P(FACE, "#EEC8A2") + cn_hair()
g += brows(CN_HAIR, 2.3) + lids("#C6947A") + nosep("#D4A082")
g += P("M90,125 C95,121 100,123 100,124 C100,123 105,121 110,125 C105,127 100,126 100,126 C100,126 95,127 90,125Z", CN_HAIR)
g += P("M94,136 C96,146 99,150 100,151 C101,150 104,146 106,136 C102,140 98,140 94,136Z", CN_HAIR, .95)
g += futou("#1C1A1A")
NEW["huangquan"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B0604E"))

# --- Dong Yuan (Southern Tang, d. c. 962): landscape painter; no likeness survives, so a soft
# black futou, a pale ochre round-collared robe and a light moustache.
g = round_collar("#B08A52", "#F2EEE6") + P(NECK, "#E6BE98") + P(FACE, "#F0CAA6") + cn_hair()
g += brows(CN_HAIR, 2.0) + lids("#C8967A") + nosep("#D6A284")
g += P("M92,125 C96,122 100,123 100,124 C100,123 104,122 108,125 C104,126 100,126 100,126 C100,126 96,126 92,125Z", CN_HAIR, .9)
g += futou("#24201E")
NEW["dongyuan"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Ni Zan (Yuan, 1301-1374): drawn from the Yuan portrait in the National Palace Museum,
# Taipei: hair in a small top-knot with no cap, a broad calm face, a thin drooping moustache,
# a small chin beard and a plain white cross-collared robe.
g = jiaoling("#F2EEE6", "#FFFFFF") + P(NECK, "#E8C29E") + P(FACE, "#F0CCA8")
g += P("M68,100 C64,76 80,66 100,66 C120,66 136,76 132,100 C124,86 112,80 100,80 C88,80 76,86 68,100Z", CN_HAIR)
g += P(blob(100, 58, 10, 9, 3111, .1, 8), CN_HAIR) + S("M92,64 C96,60 104,60 108,64", "#3A3634", 1.5, .6)
g += brows(CN_HAIR, 1.9) + lids("#C8967A") + nosep("#D6A284")
g += P("M90,124 C95,122 100,123 100,124 C100,123 105,122 110,124 C112,130 110,133 109,134 C106,128 102,126 100,126 C98,126 94,128 91,134 C90,133 88,130 90,124Z", CN_HAIR)
g += P("M97,140 C98,148 100,152 100,152 C100,152 102,148 103,140 C101,142 99,142 97,140Z", CN_HAIR, .95)
NEW["nizan"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#B8645A"))

# --- Guo Xi (Northern Song, c. 1020-1090): court landscape painter and writer on painting; no
# likeness survives, so a black futou, a dark-blue round-collared robe and a long grey-streaked beard.
g = round_collar("#2E3E62", "#F2EEE6") + P(NECK, "#E0B894") + P(FACE, "#EAC29E") + cn_hair()
g += brows("#3A3634", 2.4) + lids("#C29274") + nosep("#D09C7E")
g += P("M88,125 C94,121 100,123 100,124 C100,123 106,121 112,125 C106,127 100,126 100,126 C100,126 94,127 88,125Z", "#3A3634")
g += P("M93,136 C93,156 97,168 100,174 C103,168 107,156 107,136 C103,141 97,141 93,136Z", "#4A4644", .95)
g += futou("#1C1A1A")
NEW["guoxi"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Wang Shen (Northern Song, c. 1036-1093): painter and imperial son-in-law; no likeness
# survives, so a black futou, a wine-red round-collared court robe and a short dark beard.
g = round_collar("#7A2E34", "#F2EEE6") + P(NECK, "#E0B894") + P(FACE, "#ECC6A2") + cn_hair()
g += brows("#2A2624", 2.4) + lids("#C29274") + nosep("#D09C7E")
g += P("M89,125 C95,121 100,123 100,124 C100,123 105,121 111,125 C105,127 100,126 100,126 C100,126 95,127 89,125Z", "#2A2624")
g += P("M95,137 C95,148 98,154 100,156 C102,154 105,148 105,137 C102,140 98,140 95,137Z", "#2A2624", .95)
g += futou("#1C1A1A")
NEW["wangshen"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Zhao Mengfu (1254-1322): drawn from Yang Shuqian's portrait of him at 65 (1318): a black futou with
# long straight wings, a red robe with a blue collar band, a full older face, grey moustache, small chin beard.
g = round_collar("#B23A2C", "#3A6CA8") + P(NECK, "#E0B894") + P(FACE, "#EEC8A4") + cn_hair()
g += brows("#6A6460", 2.4) + lids("#C29274") + nosep("#D09C7E")
g += P("M87,125 C94,121 100,123 100,124 C100,123 106,121 113,125 C108,129 102,126 100,126 C98,126 92,129 87,125Z", "#8A8480")
g += P("M96,138 C97,146 99,149 100,150 C101,149 103,146 104,138 C102,140 98,140 96,138Z", "#8A8480", .95)
g += futou() + P("M6,64 L68,70 L68,75 L6,70Z", "#1A1818") + P("M194,64 L132,70 L132,75 L194,70Z", "#1A1818")
NEW["zhaomengfu"] = (g, eyes(108, c="#1E1A18"), mouth(132, "#A85A4A"))

# --- Emperor Huizong (Zhao Ji, 1082-1135): drawn from his Song court seated portrait (National Palace
# Museum, Taipei): a tall black futou with very long straight wings, a red round-collared robe over a
# yellow under-collar, a smooth face, thin moustache and a tiny tuft under the lip.
g = round_collar("#C0402E", "#E8C25A") + P(NECK, "#E6C09E") + P(FACE, "#EEC8A4") + cn_hair()
g += brows(CN_HAIR, 2.2) + lids("#C8967A") + nosep("#D8A486")
g += S("M91,124 C95,122 98,123 100,124 C102,123 105,122 109,124", CN_HAIR, 1.6, .9)
g += P("M98,137 L102,137 L100,145Z", CN_HAIR, .9)
g += futou() + P("M72,46 L128,46 L130,62 L70,62Z", "#1A1818") + P("M2,66 L68,70 L68,74 L2,70Z", "#1A1818") + P("M198,66 L132,70 L132,74 L198,70Z", "#1A1818")
NEW["huizong"] = (g, eyes(108, c="#1E1A18"), mouth(132, "#B0605A"))

# --- Wu Zhen (1280-1354): a Yuan painter who lived as a recluse and never took office; no likeness
# survives, so a soft black scholar's cap, a plain grey-green jiaoling robe and a long dark beard.
g = jiaoling("#6E7A64", "#F2EEE6") + P(NECK, "#E0B894") + P(FACE, "#EAC29E") + cn_hair()
g += brows("#2A2624", 2.4) + lids("#C29274") + nosep("#D09C7E")
g += P("M88,125 C94,121 100,123 100,124 C100,123 106,121 112,125 C106,127 100,126 100,126 C100,126 94,127 88,125Z", "#2A2624")
g += P("M93,136 C93,154 97,164 100,170 C103,164 107,154 107,136 C103,141 97,141 93,136Z", "#2A2624", .95)
g += P("M70,84 C68,60 84,50 100,50 C116,50 132,60 130,84 C118,78 82,78 70,84Z", "#24221F") + P(blob(100, 52, 16, 12, 3021, .1, 10), "#24221F")
NEW["wuzhen"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- Huang Gongwang (1269-1354): oldest of the Four Masters of the Yuan, a Daoist in his last years;
# no dated likeness, so a Daoist top-knot with a hairpin, a brown jiaoling robe and a long white beard.
g = jiaoling("#7A5A3A", "#F2EEE6") + P(NECK, "#E0B894") + P(FACE, "#E8C09C") + cn_hair()
g += P("M68,98 C64,78 80,68 100,68 C120,68 136,78 132,98 C124,86 112,82 100,82 C88,82 76,86 68,98Z", "#9A9692")
g += brows("#B8B4B0", 2.6) + lids("#C29274") + nosep("#D09C7E")
g += P("M87,125 C94,121 100,123 100,124 C100,123 106,121 113,125 C107,128 100,126 100,126 C100,126 93,128 87,125Z", "#D8D4D0")
g += P("M92,135 C91,156 96,170 100,178 C104,170 109,156 108,135 C103,140 97,140 92,135Z", "#E4E0DC", .97)
g += P(blob(100, 62, 13, 11, 3031, .08, 10), "#9A9692") + S("M82,58 L118,64", "#C8A040", 2.4, 1)
NEW["huanggongwang"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# --- The Chenghua Emperor (Zhu Jianshen, 1447-1487): drawn from his Ming court seated portrait (National
# Palace Museum, Taipei): a broad full face, a black cap with two small upturned "wings" at the back, a
# drooping moustache, a long thin beard, and a yellow dragon robe over a red collar.
g = round_collar("#D8A830", "#B82A2A") + P(blob(100, 166, 10, 8, 3041, .2, 8), "#3A6CA8") + P(NECK, "#E6C09E") + P(blob(100, 112, 37, 38, 3042, .03, 14), "#EEC8A4") + cn_hair()
g += brows(CN_HAIR, 2.6) + lids("#C8967A") + nosep("#D8A486")
g += P("M86,128 C92,121 100,123 100,124 C100,123 108,121 114,128 C110,126 104,126 100,127 C96,126 90,126 86,128Z", CN_HAIR)
g += P("M97,137 C96,154 98,166 100,176 C102,166 104,154 103,137 C101,139 99,139 97,137Z", CN_HAIR, .95)
g += P("M70,86 C68,58 84,48 100,48 C116,48 132,58 130,86 C118,80 82,80 70,86Z", "#1C1A1A") + P(blob(80, 46, 6, 9, 3043, .15, 8), "#1C1A1A") + P(blob(120, 46, 6, 9, 3044, .15, 8), "#1C1A1A")
NEW["chenghua"] = (g, eyes(110, c="#1E1A18"), mouth(133, "#B0605A"))

# --- Liu Songnian (c. 1174-1224): Southern Song court academy painter in Hangzhou; no likeness
# survives, so a black futou, a deep-green round-collared robe and a short dark beard.
g = round_collar("#2E5A48", "#F2EEE6") + P(NECK, "#E0B894") + P(FACE, "#ECC6A2") + cn_hair()
g += brows("#2A2624", 2.4) + lids("#C29274") + nosep("#D09C7E")
g += P("M89,125 C95,121 100,123 100,124 C100,123 105,121 111,125 C105,127 100,126 100,126 C100,126 95,127 89,125Z", "#2A2624")
g += P("M96,137 C96,147 98,152 100,154 C102,152 104,147 104,137 C102,140 98,140 96,137Z", "#2A2624", .95)
g += futou("#1C1A1A")
NEW["liusongnian"] = (g, eyes(108, c="#1E1A18"), mouth(131, "#A85A4A"))

# ---- MoMA heads, batch 1 (December 2026) ----
# --- Pablo Picasso: the well-known photographs of him in later life at his studios in the south
# of France (e.g. by Robert Doisneau, 1952; Lucien Clergue): bald crown with a little white hair
# at the sides, tanned skin, large very dark eyes under heavy brows, striped Breton sailor shirt.
g = P(SH, "#F2EEE4")
for y in (154, 162, 170, 178):
    g += S(f"M60,{y} C80,{y-3} 120,{y-3} 140,{y}", "#1F2E5A", 3.4, .95)
g += P(NECK, "#C98E62")
g += P(FACE, "#D49A6C")
g += P(blob(69, 98, 5, 8, 1501, .2, 8), "#E8E4DC") + P(blob(131, 98, 5, 8, 1502, .2, 8), "#E8E4DC")
g += P(blob(100, 70, 26, 8, 1503, .08, 9), "#E0A47A", ".6")
g += S("M79,95 C84,91 90,91 95,94", "#2A2420", 3.4, .95) + S("M105,94 C110,91 116,91 121,95", "#2A2420", 3.4, .95)
g += E(87, 104, 6, 5.6, "#F6F2EA") + E(113, 104, 6, 5.6, "#F6F2EA")
g += S("M86,123 C92,121 108,121 114,123", "#A86A48", 1.6, .6)
g += E(83, 116, 5, 3, "#D47A5C") + E(117, 116, 5, 3, "#D47A5C")
g += nose(114, "#B27450")
NEW["picasso"] = (g, eyes(104, s=4, c="#14100E"), mouth(131, "#9A4A3A"))

# --- Salvador Dalí: Carl Van Vechten's photographs, 1939 (Library of Congress, no known
# restrictions; Commons "Salvador Dalí 1939.jpg"): dark hair slicked straight back, long face,
# wide staring eyes, the thin waxed moustache turned up into points; dark suit, white collar, tie.
g = P(SH, "#22242A") + P("M86,150 Q100,160 114,150 L110,140 Q100,148 90,140Z", "#F4F0E8") + P("M97,148 L100,168 L103,148Z", "#7A2A2A") + P(NECK, "#E3BC98")
g += P(FACE, "#E8C4A0")
g += P("M68,96 C64,64 84,50 100,50 C118,50 138,62 132,96 C128,80 118,70 100,69 C84,69 72,78 68,96Z", "#1E1A18")
g += S("M76,64 C90,56 110,56 126,64", "#3E3834", 1.4, .6)
g += S("M80,96 C85,92 91,92 95,95", "#1E1A18", 2.2, .9) + S("M105,95 C109,92 115,92 120,96", "#1E1A18", 2.2, .9)
g += E(87, 104, 5.6, 5.2, "#F8F6F0") + E(113, 104, 5.6, 5.2, "#F8F6F0")
# the moustache: thin, waxed, swept up into two long points
g += '<g transform="translate(0,6)">' + P("M100,120 C94,119 88,121 84,119 C81,117 80,112 81,107 C82,113 85,116 89,116 C93,116 97,117 100,118 C103,117 107,116 111,116 C115,116 118,113 119,107 C120,112 119,117 116,119 C112,121 106,119 100,120Z", "#1E1A18") + "</g>"
g += E(84, 116, 4.5, 3, "#DE9A84") + E(116, 116, 4.5, 3, "#DE9A84")
g += nose(114, "#C48A6A")
NEW["dali"] = (g, eyes(104, s=2.6, c="#1E1A18"), mouth(133, "#A8504A"))

# --- Andy Warhol: photographs of the 1970s-80s (e.g. Jack Mitchell, 1973, Commons
# "Andy Warhol by Jack Mitchell.jpg", CC BY-SA 4.0): a shaggy silver-white wig with a long fringe,
# very pale skin, light eyes, a dark turtleneck.
g = P(SH, "#16161A") + P("M84,150 Q100,140 116,150 L114,166 Q100,172 86,166Z", "#16161A") + P(NECK, "#F1D8C6")
g += P(blob(70, 104, 12, 24, 1521, .3, 10), "#D9D6D0") + P(blob(130, 104, 12, 24, 1522, .3, 10), "#D9D6D0")
g += P(FACE, "#F4DDCC")
g += P("M64,100 C58,64 80,44 102,44 C126,44 144,64 136,100 C132,90 128,84 122,84 C116,90 108,86 104,82 C98,88 90,86 86,82 C80,88 74,88 64,100Z", "#E6E3DE")
for i, (x, y) in enumerate([(74, 58), (92, 48), (112, 48), (128, 58), (66, 78), (136, 80)]):
    g += P(blob(x, y, 9, 7, 1523 + i, .35, 8), "#E6E3DE")
g += S("M80,66 C84,76 86,80 88,84", "#BEBAB4", 1.4, .7) + S("M100,60 C102,70 104,76 104,82", "#BEBAB4", 1.4, .7) + S("M118,64 C120,72 121,78 122,84", "#BEBAB4", 1.4, .7)
g += S("M81,97 C85,95 90,95 94,97", "#B89A86", 1.8, .8) + S("M106,97 C110,95 115,95 119,97", "#B89A86", 1.8, .8)
g += E(84, 117, 5, 3, "#F0B4A6") + E(116, 117, 5, 3, "#F0B4A6")
g += nose(115, "#D8A890")
NEW["warhol"] = (g, eyes(104, c="#5A6A78"), mouth(130, "#C88A80"))

# ---- MoMA heads, batch 2 (December 2026) ----
# --- Henri Rousseau: Myself, Portrait-Landscape, 1890, National Gallery Prague (self-portrait):
# black beret, dark hair, a full dark beard and moustache, dark coat, white collar.
g = P(SH, "#22232A") + P("M86,150 Q100,158 114,150 L111,142 Q100,150 89,142Z", "#F2EEE4") + P(NECK, "#E6BE98")
g += P(FACE, "#EAC4A0")
g += P(blob(70, 94, 5, 10, 1541, .2, 8), "#2A2220") + P(blob(130, 94, 5, 10, 1542, .2, 8), "#2A2220")
g += P("M66,110 C64,138 80,160 100,162 C120,160 136,138 134,110 C126,124 116,132 100,133 C84,132 74,124 66,110Z", "#2A2220")
g += P("M84,126 C90,119 97,120 100,123 C103,120 110,119 116,126 C110,129 105,127 100,127 C95,127 90,129 84,126Z", "#2A2220")
# the beret, worn flat and a little to one side
g += P("M60,82 C58,64 80,50 104,50 C128,50 146,62 142,80 C130,74 116,72 100,72 C84,72 70,76 60,82Z", "#1C1C22")
g += P(blob(102, 50, 4, 3, 1543, .2, 6), "#1C1C22")
g += S("M80,96 C85,93 91,93 95,96", "#2A2220", 2.6, .9) + S("M105,96 C109,93 115,93 120,96", "#2A2220", 2.6, .9)
g += E(84, 114, 5, 3, "#DE9A84") + E(116, 114, 5, 3, "#DE9A84")
g += nose(113, "#C98F70")
NEW["rousseau"] = (g, eyes(104, c="#2A2220"), mouth(134, "#B85A4A"))

# --- Henri Matisse: photographs of c. 1910-1913 (e.g. Alvin Langdon Coburn, 1913): receding
# brown hair parted and combed flat, a short full reddish-brown beard, small round
# gold-rimmed glasses; dark suit, white collar, tie.
g = P(SH, "#3A3630") + P("M86,150 Q100,158 114,150 L111,142 Q100,150 89,142Z", "#F2EEE4") + P("M97,148 L100,166 L103,148Z", "#7A4A2A") + P(NECK, "#EAC4A0")
g += P(FACE, "#EEC8A6")
g += P("M70,88 C70,70 84,60 100,60 C116,60 130,70 130,88 C124,80 116,76 104,77 C92,76 80,80 70,88Z", "#7A5232")
g += P(blob(70, 96, 4, 9, 1551, .2, 8), "#7A5232") + P(blob(130, 96, 4, 9, 1552, .2, 8), "#7A5232")
g += P("M70,110 C70,136 84,154 100,156 C116,154 130,136 130,110 C124,124 114,132 100,133 C86,132 76,124 70,110Z", "#9A5E34")
g += P("M84,126 C90,119 97,120 100,123 C103,120 110,119 116,126 C110,129 105,127 100,127 C95,127 90,129 84,126Z", "#9A5E34")
g += S("M80,97 C85,94 91,94 95,97", "#7A5232", 2.2, .9) + S("M105,97 C109,94 115,94 120,97", "#7A5232", 2.2, .9)
gl = '<circle cx="87" cy="104" r="7.5" fill="none" stroke="#B8902E" stroke-width="1.5"/><circle cx="113" cy="104" r="7.5" fill="none" stroke="#B8902E" stroke-width="1.5"/>'
gl += S("M94.5,104 L105.5,104", "#B8902E", 1.4, .9) + S("M79.5,103 L70,100", "#B8902E", 1.2, .8) + S("M120.5,103 L130,100", "#B8902E", 1.2, .8)
g += E(84, 116, 5, 3, "#E09A86") + E(116, 116, 5, 3, "#E09A86")
g += nose(114, "#CC9274") + gl
NEW["matisse"] = (g, eyes(104, s=2.3, c="#3A3028"), mouth(133, "#A85A48"))

# --- Piet Mondrian: photographs of the 1940s in New York (e.g. Arnold Newman, 1942): grey hair
# combed straight back, clean-shaven, long thin face, round glasses; dark suit, white shirt, tie.
g = P(SH, "#2E3038") + P("M86,150 Q100,158 114,150 L111,142 Q100,150 89,142Z", "#F4F2EC") + P("M97,148 L100,168 L103,148Z", "#2A3A6A") + P(NECK, "#E8C6A6")
g += P(FACE, "#EBCBAE")
g += P("M70,92 C66,64 84,52 100,52 C118,52 136,62 130,92 C126,78 116,70 100,69 C86,70 74,78 70,92Z", "#A8A6A2")
g += S("M80,62 C90,56 112,56 124,64", "#8E8C88", 1.4, .7) + S("M78,70 C90,63 110,63 124,70", "#8E8C88", 1.4, .7)
g += S("M80,97 C85,95 91,95 95,97", "#8E8C88", 2, .9) + S("M105,97 C109,95 115,95 120,97", "#8E8C88", 2, .9)
gl = '<circle cx="87" cy="104" r="7" fill="none" stroke="#1E1E22" stroke-width="1.8"/><circle cx="113" cy="104" r="7" fill="none" stroke="#1E1E22" stroke-width="1.8"/>'
gl += S("M94,104 L106,104", "#1E1E22", 1.6, .9) + S("M80,103 L70,100", "#1E1E22", 1.4, .8) + S("M120,103 L130,100", "#1E1E22", 1.4, .8)
g += S("M84,120 C86,126 88,130 90,132", "#C8A08A", 1.4, .6) + S("M116,120 C114,126 112,130 110,132", "#C8A08A", 1.4, .6)
g += E(84, 116, 4.5, 2.8, "#E4A896") + E(116, 116, 4.5, 2.8, "#E4A896")
g += nose(114, "#CE9A80") + gl
NEW["mondrian"] = (g, eyes(104, s=2.3, c="#3A3A40"), mouth(132, "#B0645A"))

# ---- MoMA heads, batch 3 (December 2026) ----
# --- Umberto Boccioni: photographs of c. 1912-1913 and his Self-Portrait, 1905: thick black hair
# brushed up and back, a full dark moustache, olive skin, dark suit, high white collar, tie.
g = P(SH, "#26262C") + P("M84,150 Q100,160 116,150 L112,138 Q100,148 88,138Z", "#F4F0E8") + P("M97,148 L100,166 L103,148Z", "#5A2A2A") + P(NECK, "#DDB48E")
g += P(FACE, "#E2BA94")
g += P("M66,92 C60,58 84,44 102,44 C124,44 142,58 134,92 C128,78 118,70 100,70 C84,70 72,78 66,92Z", "#1C1816")
g += P(blob(80, 50, 12, 8, 1561, .4, 8), "#1C1816") + P(blob(112, 46, 14, 8, 1562, .4, 8), "#1C1816")
g += P(blob(69, 98, 4, 9, 1563, .2, 8), "#1C1816") + P(blob(131, 98, 4, 9, 1564, .2, 8), "#1C1816")
g += P("M80,125 C86,117 96,118 100,121 C104,118 114,117 120,125 C114,128 106,126 100,126 C94,126 86,128 80,125Z", "#1C1816")
g += S("M79,96 C84,92 90,92 95,95", "#1C1816", 3, .95) + S("M105,95 C110,92 116,92 121,96", "#1C1816", 3, .95)
g += E(84, 114, 5, 3, "#D88E78") + E(116, 114, 5, 3, "#D88E78")
g += nose(113, "#BE8462")
NEW["boccioni"] = (g, eyes(104, s=2.8, c="#1C1816"), mouth(133, "#A8504A"))

# --- Paul Klee: photographs of the 1910s-20s (e.g. by Alexander Eliasberg, 1911): dark hair, a
# short dark beard and moustache, large dark eyes, pale skin; dark jacket, open shirt collar.
g = P(SH, "#3A3A44") + P("M86,148 L100,160 L114,148 L110,140 L100,150 L90,140Z", "#EDE8DC") + P(NECK, "#E9C8A8")
g += P(FACE, "#EECDAE")
g += P("M68,92 C64,64 84,52 100,52 C118,52 136,64 132,92 C126,78 114,72 100,72 C86,72 74,78 68,92Z", "#2A221E")
g += P(blob(70, 98, 4, 8, 1571, .2, 8), "#2A221E") + P(blob(130, 98, 4, 8, 1572, .2, 8), "#2A221E")
g += P("M72,114 C72,136 86,150 100,151 C114,150 128,136 128,114 C122,126 112,132 100,133 C88,132 78,126 72,114Z", "#2A221E")
g += P("M86,126 C91,120 97,121 100,123 C103,121 109,120 114,126 C109,128 104,127 100,127 C96,127 91,128 86,126Z", "#2A221E")
g += S("M80,96 C85,93 91,93 95,96", "#2A221E", 2.4, .9) + S("M105,96 C109,93 115,93 120,96", "#2A221E", 2.4, .9)
g += E(87, 104, 5, 4.4, "#F6F2EA") + E(113, 104, 5, 4.4, "#F6F2EA")
g += E(84, 115, 4.5, 2.8, "#E0A08C") + E(116, 115, 4.5, 2.8, "#E0A08C")
g += nose(114, "#C89474")
NEW["klee"] = (g, eyes(104, s=2.9, c="#1E1A18"), mouth(134, "#A85A4A"))

# --- Alfred Stieglitz: photographs of his later years (e.g. by Carl Van Vechten, 1935; Library of
# Congress, no known restrictions): bushy, wild white-grey hair, a grey moustache, small
# rimless glasses; dark coat, white collar.
g = P(SH, "#1E1E22") + P("M86,150 Q100,158 114,150 L111,142 Q100,150 89,142Z", "#F2EEE4") + P(NECK, "#E6C2A4")
g += P(blob(66, 92, 14, 20, 1581, .35, 10), "#DCDAD4") + P(blob(134, 92, 14, 20, 1582, .35, 10), "#DCDAD4")
g += P(FACE, "#EAC6A8")
g += P("M64,90 C58,58 82,42 102,42 C124,42 144,58 136,90 C130,76 118,68 100,68 C84,68 70,76 64,90Z", "#DCDAD4")
for i, (x, y) in enumerate([(70, 56), (88, 44), (110, 42), (130, 54), (60, 76), (140, 76)]):
    g += P(blob(x, y, 10, 8, 1583 + i, .4, 8), "#DCDAD4")
g += P("M82,124 C88,116 96,118 100,121 C104,118 112,116 118,124 C112,128 106,126 100,126 C94,126 88,128 82,124Z", "#BDB9B2")
g += S("M80,96 C85,93 91,93 95,96", "#A8A49C", 2.6, .9) + S("M105,96 C109,93 115,93 120,96", "#A8A49C", 2.6, .9)
gl = '<ellipse cx="87" cy="104" rx="7" ry="5.6" fill="none" stroke="#8A8680" stroke-width="1.1"/><ellipse cx="113" cy="104" rx="7" ry="5.6" fill="none" stroke="#8A8680" stroke-width="1.1"/>'
gl += S("M94,104 L106,104", "#8A8680", 1.1, .9)
g += E(84, 115, 4.5, 2.8, "#DE9C88") + E(116, 115, 4.5, 2.8, "#DE9C88")
g += nose(113, "#C8957A") + gl
NEW["stieglitz"] = (g, eyes(104, s=2.3, c="#3A3430"), mouth(132, "#A8584A"))

# ---- MoMA heads, batch 4 (December 2026) ----
# --- Marc Chagall: photographs of c. 1910-1920: thick, curly brown hair, round face, light
# grey-blue eyes, clean-shaven; loose dark smock over a white shirt.
g = P(SH, "#2E3E5C") + P("M86,148 L100,160 L114,148 L110,140 L100,150 L90,140Z", "#F1ECE2") + P(NECK, "#EBC9AA")
g += P(blob(70, 94, 10, 16, 1601, .35, 9), "#5A3A26") + P(blob(130, 94, 10, 16, 1602, .35, 9), "#5A3A26")
g += P(FACE, "#EFCFB0")
g += P("M66,92 C60,58 82,42 102,42 C124,42 142,58 134,92 C128,78 116,70 100,70 C84,70 72,78 66,92Z", "#5A3A26")
for i, (x, y) in enumerate([(72, 60), (86, 46), (102, 42), (118, 46), (130, 60), (80, 72), (120, 72), (100, 62)]):
    g += P(blob(x, y, 9, 8, 1603 + i, .45, 8), "#5A3A26")
for d in ["M78,58 q4,-6 8,0", "M96,50 q4,-6 8,0", "M114,58 q4,-6 8,0", "M88,70 q4,-5 8,0", "M106,70 q4,-5 8,0"]:
    g += S(d, "#7A5236", 2.2, .9)
g += S("M80,95 C85,92 91,92 95,95", "#5A3A26", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#5A3A26", 2.4, .9)
g += E(87, 104, 5, 4.4, "#F6F2EA") + E(113, 104, 5, 4.4, "#F6F2EA")
g += E(84, 116, 5, 3, "#E2A28A") + E(116, 116, 5, 3, "#E2A28A")
g += nose(114, "#CC9676")
NEW["chagall"] = (g, eyes(104, s=2.8, c="#5A7488"), mouth(133, "#B85A4E"))

# --- Edward Hopper: photographs of the 1930s-1950s: tall, long face with a heavy jaw, bald crown
# with short grey-brown hair at the sides, clean-shaven, a full lower lip; dark suit and tie.
g = P(SH, "#2C2E34") + P("M84,150 Q100,160 116,150 L112,138 Q100,148 88,138Z", "#F2EEE6") + P("M97,148 L100,168 L103,148Z", "#3A4A62") + P(NECK, "#E4BC9C")
g += P("M64,96 C62,60 80,40 100,40 C120,40 138,60 136,96 C136,124 124,146 100,148 C76,146 64,124 64,96Z", "#E8C2A2")
g += P(blob(66, 92, 6, 14, 1611, .3, 8), "#8A7A6A") + P(blob(134, 92, 6, 14, 1612, .3, 8), "#8A7A6A")
g += P(blob(100, 56, 18, 8, 1613, .1, 8), "#F2D2B6", ".6")
g += S("M80,94 C85,91 91,91 95,94", "#7A6A5A", 2.6, .9) + S("M105,94 C109,91 115,91 120,94", "#7A6A5A", 2.6, .9)
g += E(84, 116, 4.5, 2.6, "#DA9C84") + E(116, 116, 4.5, 2.6, "#DA9C84")
g += nose(116, "#C48A6C")
NEW["hopper"] = (g, eyes(103, s=2.5, c="#4A5A6A"), mouth(135, "#B0645A"))

# --- Jacob Riis: photographs of c. 1890-1905: short brown hair, a large drooping moustache, round
# steel-rimmed glasses; dark suit, white collar, dark tie.
g = P(SH, "#26282E") + P("M84,150 Q100,160 116,150 L112,138 Q100,148 88,138Z", "#F2EEE6") + P("M97,148 L100,166 L103,148Z", "#1E1E22") + P(NECK, "#E6C2A2")
g += P(FACE, "#EAC6A6")
g += P("M66,90 C62,62 82,50 100,50 C120,50 138,62 134,90 C128,78 116,72 100,72 C86,72 74,78 66,90Z", "#6A4A32")
g += P(blob(69, 98, 4, 8, 1621, .2, 8), "#6A4A32") + P(blob(131, 98, 4, 8, 1622, .2, 8), "#6A4A32")
g += P("M78,128 C84,116 96,118 100,121 C104,118 116,116 122,128 C118,134 110,128 100,127 C90,128 82,134 78,128Z", "#7A5638")
g += S("M80,95 C85,92 91,92 95,95", "#6A4A32", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#6A4A32", 2.4, .9)
gl = '<circle cx="87" cy="104" r="6.4" fill="none" stroke="#5A5A60" stroke-width="1.3"/><circle cx="113" cy="104" r="6.4" fill="none" stroke="#5A5A60" stroke-width="1.3"/>'
gl += S("M93.4,104 L106.6,104", "#5A5A60", 1.2, .9)
g += E(84, 116, 4.5, 2.8, "#DE9C88") + E(116, 116, 4.5, 2.8, "#DE9C88")
g += nose(113, "#C8907A") + gl
NEW["riis"] = (g, eyes(104, s=2.4, c="#3A4250"), mouth(135, "#A8584A"))

# --- Dorothea Lange: photographs of the 1930s: short, dark wavy bobbed hair with a side parting,
# dark eyes, strong brows; dark jacket over an open-collared shirt.
g = P(SH, "#3E3A34") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#ECE6D8") + P(NECK, "#EBC8AA")
g += P(blob(70, 108, 9, 20, 1631, .3, 9), "#2E2420") + P(blob(130, 108, 9, 20, 1632, .3, 9), "#2E2420")
g += P(FACE, "#EFCDAE")
g += P("M64,100 C58,62 80,44 102,44 C124,44 144,62 136,100 C132,84 122,70 108,70 C96,76 84,72 76,80 C70,86 66,92 64,100Z", "#2E2420")
for d in ["M74,70 q5,-6 10,0", "M104,54 q5,-6 10,0", "M120,64 q5,-6 10,0"]:
    g += S(d, "#4A3A30", 2.2, .9)
g += S("M80,95 C85,91 91,91 95,94", "#2E2420", 2.8, .95) + S("M105,94 C109,91 115,91 120,95", "#2E2420", 2.8, .95)
g += E(87, 104, 5, 4.2, "#F6F2EA") + E(113, 104, 5, 4.2, "#F6F2EA")
g += E(84, 116, 4.5, 2.8, "#E2A08C") + E(116, 116, 4.5, 2.8, "#E2A08C")
g += nose(114, "#C89474")
NEW["lange"] = (g, eyes(104, s=2.7, c="#2A2220"), mouth(133, "#B05A50"))

# ---- MoMA heads, batch 5 (December 2026) ----
# --- Kazimir Malevich: photographs of the 1910s-1920s: short-cropped dark hair receding at the
# temples, broad face, strong jaw, clean-shaven; dark jacket, white shirt.
g = P(SH, "#2A2A30") + P("M84,150 Q100,160 116,150 L112,138 Q100,148 88,138Z", "#F2EEE6") + P(NECK, "#E2BC9A")
g += P("M64,98 C62,64 80,48 100,48 C120,48 138,64 136,98 C136,128 122,148 100,150 C78,148 64,128 64,98Z", "#E8C4A2")
g += P("M66,86 C66,62 84,50 100,50 C118,50 134,62 134,86 C130,74 124,68 116,66 C110,72 90,72 84,66 C76,68 70,74 66,86Z", "#3A2E28")
g += S("M80,95 C85,92 91,92 95,95", "#3A2E28", 2.8, .9) + S("M105,95 C109,92 115,92 120,95", "#3A2E28", 2.8, .9)
g += E(84, 116, 4.5, 2.6, "#DA9C84") + E(116, 116, 4.5, 2.6, "#DA9C84")
g += nose(115, "#C68C6E")
NEW["malevich"] = (g, eyes(104, s=2.6, c="#3A3230"), mouth(135, "#A85A4E"))

# --- Edward Weston: photographs of the 1920s-1940s: dark hair receding from a high forehead,
# round face, clean-shaven; open-collared shirt under a dark jacket.
g = P(SH, "#4A4038") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#EDE7DA") + P(NECK, "#E4BE9C")
g += P(FACE, "#EAC4A2") + P("M76,90 C74,64 86,52 100,52 C114,52 126,64 124,90Z", "#EAC4A2")
g += P("M66,92 C62,66 78,54 90,54 C84,62 82,70 82,76 C76,80 70,86 66,92Z", "#3A2C24") + P("M134,92 C138,66 122,54 110,54 C116,62 118,70 118,76 C124,80 130,86 134,92Z", "#3A2C24")
g += P(blob(69, 98, 4, 8, 1641, .2, 8), "#3A2C24") + P(blob(131, 98, 4, 8, 1642, .2, 8), "#3A2C24")
g += S("M80,95 C85,92 91,92 95,95", "#3A2C24", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#3A2C24", 2.6, .9)
g += E(84, 116, 4.5, 2.8, "#DE9C88") + E(116, 116, 4.5, 2.8, "#DE9C88")
g += nose(114, "#C68E70")
NEW["weston"] = (g, eyes(104, s=2.6, c="#3A3028"), mouth(134, "#A8584A"))

# --- Ansel Adams: photographs of the 1930s-1950s: a full dark beard, short dark hair under a
# broad-brimmed felt hat; open-collared work shirt.
g = P(SH, "#5A6A78") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#E8E2D4") + P(NECK, "#E2BC9A")
g += P(FACE, "#E6C0A0")
g += P("M70,108 C70,140 86,156 100,157 C114,156 130,140 130,108 C124,124 114,132 100,133 C86,132 76,124 70,108Z", "#3A2E26")
g += P("M84,126 C90,119 96,120 100,123 C104,120 110,119 116,126 C110,129 104,127 100,127 C96,127 90,129 84,126Z", "#3A2E26")
g += P(blob(69, 98, 4, 10, 1651, .2, 8), "#3A2E26") + P(blob(131, 98, 4, 10, 1652, .2, 8), "#3A2E26")
g += P("M50,84 C60,76 140,76 150,84 C152,90 136,90 100,89 C64,90 48,90 50,84Z", "#6A5A48")
g += P("M70,82 C68,58 82,46 100,46 C118,46 132,58 130,82Z", "#7A6A56") + S("M71,78 C90,72 110,72 129,78", "#4A3E32", 3, .9)
g += S("M80,96 C85,93 91,93 95,96", "#3A2E26", 2.6, .9) + S("M105,96 C109,93 115,93 120,96", "#3A2E26", 2.6, .9)
g += E(84, 114, 4.5, 2.6, "#DA9C84") + E(116, 114, 4.5, 2.6, "#DA9C84")
g += nose(113, "#C48A6C")
NEW["adams"] = (g, eyes(104, s=2.6, c="#3A3028"), mouth(134, "#A85A4E"))

# ---- MoMA heads, batch 6 (December 2026) ----
# --- Paul Strand: photographs of the 1910s-1920s (e.g. by Alfred Stieglitz, 1917): dark hair
# combed back, oval face, clean-shaven; dark jacket, white collar, dark tie.
g = P(SH, "#2E2E34") + P("M84,150 Q100,160 116,150 L112,138 Q100,148 88,138Z", "#F2EEE6") + P("M97,148 L100,166 L103,148Z", "#3A2A2A") + P(NECK, "#E4BE9C")
g += P(FACE, "#EAC4A2")
g += P("M66,90 C62,58 84,46 102,46 C122,46 140,58 134,90 C128,74 116,66 100,66 C86,66 72,74 66,90Z", "#2E2420")
g += P(blob(69, 98, 4, 8, 1661, .2, 8), "#2E2420") + P(blob(131, 98, 4, 8, 1662, .2, 8), "#2E2420")
g += S("M80,95 C85,92 91,92 95,95", "#2E2420", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#2E2420", 2.6, .9)
g += E(84, 116, 4.5, 2.8, "#DE9C88") + E(116, 116, 4.5, 2.8, "#DE9C88")
g += nose(114, "#C68E70")
NEW["strand"] = (g, eyes(104, s=2.6, c="#2E2622"), mouth(134, "#A8584A"))

# --- Frida Kahlo: photographs of the 1930s-1940s (e.g. by Guillermo Kahlo, Nickolas Muray):
# black hair parted in the middle and pinned up in braids with red flowers, joined dark
# eyebrows, red lips, gold earrings; embroidered Tehuana blouse.
g = P(SH, "#B8343A") + P("M78,146 Q100,162 122,146 L118,140 Q100,154 82,140Z", "#E8B23A") + P(NECK, "#D8A47E")
g += P(FACE, "#DEAA84")
g += P("M66,96 C60,62 82,46 100,46 C118,46 140,62 134,96 C128,80 116,70 100,70 C84,70 72,80 66,96Z", "#1A1414")
g += S("M100,47 L100,70", "#3A2E2A", 1.4, .8)
g += P(blob(80, 46, 14, 9, 1671, .3, 9), "#1A1414") + P(blob(120, 46, 14, 9, 1672, .3, 9), "#1A1414")
for i, (x, y, c) in enumerate([(76, 44, "#D83A3A"), (90, 40, "#E86A2A"), (110, 40, "#D83A3A"), (124, 44, "#E8B23A")]):
    g += P(blob(x, y, 7, 6, 1673 + i, .35, 8), c)
g += S("M78,93 C86,88 94,89 100,92 C106,89 114,88 122,93", "#1A1414", 3.4, .95)
g += E(70, 118, 3, 4, "#E8B23A") + E(130, 118, 3, 4, "#E8B23A")
g += E(84, 116, 4.5, 2.8, "#CC8270") + E(116, 116, 4.5, 2.8, "#CC8270")
g += nose(114, "#B87E5E")
NEW["kahlo"] = (g, eyes(104, s=2.8, c="#1E1614"), mouth(134, "#B8303A"))

# --- Andrew Wyeth: photographs of the 1940s: light brown hair combed back, long slim face,
# clean-shaven; open-collared shirt under a brown jacket.
g = P(SH, "#6A5440") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#E8E2D4") + P(NECK, "#E8C2A2")
g += P("M66,98 C64,64 82,48 100,48 C118,48 136,64 134,98 C134,128 120,148 100,150 C80,148 66,128 66,98Z", "#EDC9A8")
g += P("M66,90 C62,56 84,42 102,42 C122,42 140,56 134,90 C130,72 118,62 100,62 C86,62 72,70 66,90Z", "#9A7652")
g += P(blob(70, 96, 4, 8, 1681, .2, 8), "#9A7652") + P(blob(130, 96, 4, 8, 1682, .2, 8), "#9A7652")
g += S("M80,95 C85,92 91,92 95,95", "#7A5A3E", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#7A5A3E", 2.4, .9)
g += E(84, 116, 4.5, 2.8, "#E0A08A") + E(116, 116, 4.5, 2.8, "#E0A08A")
g += nose(115, "#CC9474")
NEW["wyeth"] = (g, eyes(104, s=2.6, c="#4A6070"), mouth(135, "#AC5E50"))

# --- Jackson Pollock: photographs of c. 1950 (e.g. by Hans Namuth): bald crown, short dark hair
# at the sides, furrowed brow, stubble; dark denim jacket over a white T-shirt.
g = P(SH, "#3A4A62") + P("M86,148 Q100,156 114,148 L112,142 Q100,150 88,142Z", "#F2EEE6") + P(NECK, "#DDB290")
g += P("M64,96 C62,60 80,42 100,42 C120,42 138,60 136,96 C136,126 122,148 100,150 C78,148 64,126 64,96Z", "#E2B898")
g += P(blob(66, 90, 6, 14, 1691, .3, 8), "#4A3A2E") + P(blob(134, 90, 6, 14, 1692, .3, 8), "#4A3A2E")
g += P(blob(100, 58, 16, 8, 1693, .1, 8), "#ECC8AA", ".6")
g += S("M84,82 C92,80 108,80 116,82", "#C89A78", 1.6, .8) + S("M88,87 C96,85 104,85 112,87", "#C89A78", 1.4, .7)
g += S("M80,95 C86,93 91,94 95,97", "#3A2E26", 3, .95) + S("M105,97 C109,94 114,93 120,95", "#3A2E26", 3, .95)
g += P("M78,118 C80,140 90,148 100,148 C110,148 120,140 122,118 C114,128 108,132 100,132 C92,132 86,128 78,118Z", "#9A8070", ".35")
g += E(84, 116, 4.5, 2.6, "#D4927C") + E(116, 116, 4.5, 2.6, "#D4927C")
g += nose(116, "#C08466")
NEW["pollock"] = (g, eyes(104, s=2.5, c="#3A3430"), mouth(135, "#A45A4C"))

# ---- MoMA heads, batch 7 (December 2026) ----
# --- Meret Oppenheim: photographs of the 1930s (e.g. by Man Ray): short, tousled dark hair with
# a fringe, strong dark brows, pale skin; dark sweater.
g = P(SH, "#2E2A30") + P(NECK, "#EDCDB0")
g += P(FACE, "#F0D2B6")
g += P("M64,98 C58,60 82,44 102,44 C124,44 144,60 136,98 C132,86 128,80 124,78 C112,82 92,82 76,78 C72,82 68,88 64,98Z", "#3A2C26")
for i, (x, y) in enumerate([(80, 50), (100, 44), (120, 50), (86, 76), (104, 78), (120, 74)]):
    g += P(blob(x, y, 9, 6, 1701 + i, .4, 8), "#3A2C26")
g += S("M80,94 C85,90 91,90 95,93", "#2A201C", 3, .95) + S("M105,93 C109,90 115,90 120,94", "#2A201C", 3, .95)
g += E(87, 104, 5, 4.2, "#F6F2EA") + E(113, 104, 5, 4.2, "#F6F2EA")
g += E(84, 116, 4.5, 2.8, "#E4A492") + E(116, 116, 4.5, 2.8, "#E4A492")
g += nose(114, "#CC9878")
NEW["oppenheim"] = (g, eyes(104, s=2.7, c="#3A2E28"), mouth(133, "#B0585A"))

# --- Roy Lichtenstein: photographs of the 1960s: short dark hair, long face, clean-shaven;
# white shirt with an open collar under a dark jacket.
g = P(SH, "#2C3440") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#F4F0E8") + P(NECK, "#E6C2A2")
g += P("M66,98 C64,64 82,48 100,48 C118,48 136,64 134,98 C134,128 120,148 100,150 C80,148 66,128 66,98Z", "#EAC6A6")
g += P("M66,90 C62,56 84,42 102,42 C122,42 140,56 134,90 C130,72 118,62 100,62 C86,62 72,70 66,90Z", "#3A2E28")
g += P(blob(70, 96, 4, 8, 1711, .2, 8), "#3A2E28") + P(blob(130, 96, 4, 8, 1712, .2, 8), "#3A2E28")
g += S("M80,95 C85,92 91,92 95,95", "#3A2E28", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#3A2E28", 2.6, .9)
g += E(84, 116, 4.5, 2.8, "#DE9C88") + E(116, 116, 4.5, 2.8, "#DE9C88")
g += nose(115, "#C68E70")
NEW["lichtenstein"] = (g, eyes(104, s=2.6, c="#3A3430"), mouth(135, "#A8584A"))

# --- Jasper Johns: photographs of the mid-1950s: short dark hair, narrow young face,
# clean-shaven; white shirt.
g = P(SH, "#E8E4DA") + P("M86,146 L100,158 L114,146 L110,140 L100,150 L90,140Z", "#F8F6F0") + P(NECK, "#EAC8AA")
g += P(FACE, "#EECDAE")
g += P("M68,88 C64,60 84,48 102,48 C120,48 138,60 132,88 C126,74 114,68 100,68 C86,68 74,74 68,88Z", "#2E2622")
g += P(blob(70, 96, 3.5, 7, 1721, .2, 8), "#2E2622") + P(blob(130, 96, 3.5, 7, 1722, .2, 8), "#2E2622")
g += S("M80,95 C85,92 91,92 95,95", "#2E2622", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#2E2622", 2.4, .9)
g += E(84, 116, 4.5, 2.8, "#E2A08C") + E(116, 116, 4.5, 2.8, "#E2A08C")
g += nose(114, "#CC9474")
NEW["johns"] = (g, eyes(104, s=2.6, c="#3A4A58"), mouth(134, "#AC5E50"))

# --- Robert Rauschenberg: photographs of the 1950s-1960s: thick wavy brown hair, broad face,
# wide smile, clean-shaven; open-collared shirt.
g = P(SH, "#7A5A3A") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#EDE7DA") + P(NECK, "#E4BE9C")
g += P(FACE, "#EAC4A2")
g += P("M64,92 C58,56 84,40 102,40 C124,40 144,56 136,92 C130,76 118,68 100,68 C84,68 70,76 64,92Z", "#6A4A30")
for i, (x, y) in enumerate([(76, 56), (94, 44), (114, 44), (130, 58)]):
    g += P(blob(x, y, 11, 8, 1731 + i, .4, 8), "#6A4A30")
g += P(blob(68, 96, 4, 9, 1735, .2, 8), "#6A4A30") + P(blob(132, 96, 4, 9, 1736, .2, 8), "#6A4A30")
g += S("M80,95 C85,92 91,92 95,95", "#5A3E28", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#5A3E28", 2.6, .9)
g += E(84, 117, 5, 3, "#E09C88") + E(116, 117, 5, 3, "#E09C88")
g += nose(114, "#C68E70")
NEW["rauschenberg"] = (g, eyes(104, s=2.6, c="#4A3A2E"), mouth(134, "#A8504A"))

# --- Willem de Kooning: photographs of the 1950s (e.g. by Hans Namuth): thick light hair swept
# back, light blue eyes, clean-shaven, strong jaw; work shirt.
g = P(SH, "#4A5A6A") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#DCD6C8") + P(NECK, "#E6C2A2")
g += P(FACE, "#ECC6A6")
g += P("M64,90 C58,54 84,38 102,38 C124,38 144,54 136,90 C130,72 118,62 100,62 C84,62 70,72 64,90Z", "#C8B48C")
for i, (x, y) in enumerate([(74, 52), (92, 40), (112, 40), (130, 52)]):
    g += P(blob(x, y, 11, 8, 1741 + i, .35, 8), "#C8B48C")
g += S("M76,52 C90,46 110,46 126,52", "#A8946C", 2, .8)
g += S("M80,95 C85,92 91,92 95,95", "#A08A64", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#A08A64", 2.6, .9)
g += E(84, 116, 4.5, 2.8, "#E0A08A") + E(116, 116, 4.5, 2.8, "#E0A08A")
g += nose(114, "#C8907A")
NEW["dekooning"] = (g, eyes(104, s=2.6, c="#6A8CA8"), mouth(134, "#A8584A"))

# ---- MoMA heads, batch 8 (December 2026) ----
# --- Cindy Sherman: photographs of the late 1970s-1980s (out of costume): shoulder-length light
# brown hair, slim face, light eyes, no make-up look; black top.
g = P(SH, "#26262A") + P(NECK, "#F0D2B8")
g += P(blob(70, 112, 10, 26, 1801, .3, 9), "#9A7A58") + P(blob(130, 112, 10, 26, 1802, .3, 9), "#9A7A58")
g += P(FACE, "#F2D6BC")
g += P("M66,96 C60,60 84,44 102,44 C124,44 142,60 134,96 C128,80 120,72 108,70 C96,76 80,80 70,90 C68,92 67,94 66,96Z", "#A8865E")
g += S("M84,58 C94,52 110,52 120,60", "#8A6A48", 2, .7)
g += S("M80,95 C85,92 91,92 95,95", "#7A5A3E", 2.2, .9) + S("M105,95 C109,92 115,92 120,95", "#7A5A3E", 2.2, .9)
g += E(84, 117, 4.5, 2.8, "#E8A898") + E(116, 117, 4.5, 2.8, "#E8A898")
g += nose(114, "#D09C82")
NEW["sherman"] = (g, eyes(104, s=2.5, c="#5A6A78"), mouth(134, "#B8686A"))

# --- Yayoi Kusama: photographs from the 1960s on, and her well-known later look: a bright red
# bob with a straight fringe, dark eyes; a red dress with white polka dots.
g = P(SH, "#D8282A")
for i, (x, y) in enumerate([(72, 166), (90, 158), (110, 160), (128, 168), (82, 178), (118, 178), (100, 172)]):
    g += E(x, y, 3.6, 3.6, "#F8F4EE")
g += P(NECK, "#EFCFB2")
g += P(blob(68, 110, 11, 26, 1811, .2, 9), "#E0322E") + P(blob(132, 110, 11, 26, 1812, .2, 9), "#E0322E")
g += P(FACE, "#F0D2B6")
g += P("M64,100 C58,60 82,42 100,42 C120,42 142,60 136,100 C134,92 132,88 130,86 L70,86 C68,88 66,92 64,100Z", "#E0322E")
g += S("M72,86 L128,86", "#B8221E", 2, .6)
g += E(84, 116, 4.5, 2.8, "#E8A090") + E(116, 116, 4.5, 2.8, "#E8A090")
g += nose(114, "#CC9878")
NEW["kusama"] = (g, eyes(103, s=2.7, c="#2A2220"), mouth(134, "#C2363A"))

# --- Jacob Lawrence: photographs of the early 1940s: short black hair, dark brown skin, thin
# moustache, clean jaw; white shirt, dark tie, jacket.
g = P(SH, "#3A3A42") + P(NECK, "#7A5238") + P("M82,152 L100,164 L118,152 L113,144 L100,154 L87,144Z", "#F2EEE6") + P("M97,154 L100,176 L103,154Z", "#7A2A26")
g += P(FACE, "#80583C")
g += P("M66,92 C62,62 82,50 100,50 C120,50 138,62 134,92 C128,78 116,70 100,70 C86,70 74,78 66,92Z", "#1E1A18")
g += P(blob(69, 98, 3.5, 7, 1821, .2, 8), "#1E1A18") + P(blob(131, 98, 3.5, 7, 1822, .2, 8), "#1E1A18")
g += P("M90,125 C95,123 105,123 110,125 C105,126.5 95,126.5 90,125Z", "#1E1A18")
g += S("M80,95 C85,92 91,92 95,95", "#1A1614", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#1A1614", 2.6, .9)
g += E(84, 116, 4.5, 2.8, "#8E5A44") + E(116, 116, 4.5, 2.8, "#8E5A44")
g += nose(113, "#5E3E2A")
NEW["lawrence"] = (g, eyes(104, s=2.6, c="#1A1412"), mouth(135, "#6A3A30"))

# --- James Rosenquist: photographs of the 1960s: short light brown hair with a side parting,
# round open face, clean-shaven; open-collared shirt.
g = P(SH, "#5A6E86") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#EAE6DC") + P(NECK, "#ECC6A6")
g += P(FACE, "#F0CCAC")
g += P("M66,90 C62,58 84,46 102,46 C122,46 140,58 134,90 C130,74 122,66 110,64 C96,64 76,70 66,90Z", "#9A7450")
g += S("M90,48 C88,54 86,60 84,66", "#7A5838", 1.6, .7)
g += P(blob(69, 96, 3.5, 7, 1831, .2, 8), "#9A7450") + P(blob(131, 96, 3.5, 7, 1832, .2, 8), "#9A7450")
g += S("M80,95 C85,92 91,92 95,95", "#7A5838", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#7A5838", 2.4, .9)
g += E(84, 117, 5, 3, "#E6A08C") + E(116, 117, 5, 3, "#E6A08C")
g += nose(114, "#CC9476")
NEW["rosenquist"] = (g, eyes(104, s=2.6, c="#4A5A6A"), mouth(134, "#AC5A4E"))

# --- Gerhard Richter: photographs of the 1980s: short fair hair, receding at the temples,
# clean-shaven, glasses; dark sweater over a collared shirt.
g = P(SH, "#3A3C44") + P("M86,146 L100,156 L114,146 L110,140 L100,150 L90,140Z", "#DCDCD8") + P(NECK, "#EAC6A8")
g += P(FACE, "#EECAAC")
g += P("M68,92 C64,64 82,52 100,52 C118,52 136,64 132,92 C128,80 122,72 114,70 C108,66 92,66 86,70 C78,72 72,80 68,92Z", "#B8A07A")
g += P(blob(69, 98, 3.5, 7, 1841, .2, 8), "#B8A07A") + P(blob(131, 98, 3.5, 7, 1842, .2, 8), "#B8A07A")
g += S("M80,95 C85,92 91,92 95,95", "#8A7454", 2.2, .9) + S("M105,95 C109,92 115,92 120,95", "#8A7454", 2.2, .9)
gl = '<rect x="79" y="98" width="16" height="12" rx="4" fill="none" stroke="#3A3A40" stroke-width="1.5"/><rect x="105" y="98" width="16" height="12" rx="4" fill="none" stroke="#3A3A40" stroke-width="1.5"/>'
gl += S("M95,103 L105,103", "#3A3A40", 1.3, .9)
g += E(84, 118, 4.5, 2.8, "#E0A08C") + E(116, 118, 4.5, 2.8, "#E0A08C")
g += nose(114, "#C89276") + gl
NEW["richter"] = (g, eyes(104, s=2.3, c="#5A6A78"), mouth(134, "#A8584A"))

# ---- MoMA heads, batch 9 (December 2026) ----
# --- Max Ernst: photographs of the 1930s-1950s: hair swept back, going white early, pale
# blue eyes, long narrow face, sharp nose, clean-shaven; dark jacket, white shirt, tie.
g = P(SH, "#2E3038") + P(NECK, "#ECCCB0") + P("M84,150 L100,162 L116,150 L111,142 L100,152 L89,142Z", "#F2EEE6") + P("M98,152 L100,170 L102,152Z", "#3A4A6A")
g += P("M70,100 C68,66 84,52 100,52 C116,52 132,66 130,100 C130,128 118,150 100,152 C82,150 70,128 70,100Z", "#EECEB2")
g += P("M70,88 C66,58 84,44 102,44 C120,44 136,58 130,88 C126,70 116,60 100,60 C86,60 74,70 70,88Z", "#E6E2DA")
g += S("M80,52 C92,48 110,48 122,54", "#C8C4BC", 1.8, .8) + S("M78,60 C90,54 110,54 124,62", "#C8C4BC", 1.6, .7)
g += S("M80,95 C85,92 91,92 95,95", "#A8A49C", 2.2, .9) + S("M105,95 C109,92 115,92 120,95", "#A8A49C", 2.2, .9)
g += E(84, 118, 4.2, 2.6, "#E2A490") + E(116, 118, 4.2, 2.6, "#E2A490")
g += P("M100,102 L105,117 L99,119Z", "#E4BEA2") + nose(116, "#C8947A")
NEW["ernst"] = (g, eyes(104, s=2.4, c="#7A9CB8"), mouth(136, "#B0645A"))

# --- Alberto Giacometti: photographs of the 1930s-1950s: thick, bushy curly dark hair, deep-set
# eyes, heavy brows, broad furrowed face, clean-shaven; dusty grey jacket, open shirt.
g = P(SH, "#7A7670") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#DCD8CE") + P(NECK, "#E2BC9C")
g += P(FACE, "#E6C2A2")
g += P("M64,94 C58,58 84,40 102,40 C124,40 144,58 136,94 C130,78 118,70 100,70 C84,70 70,78 64,94Z", "#3E3A36")
for i, (x, y) in enumerate([(70, 62), (84, 46), (100, 40), (116, 44), (132, 60), (66, 82), (136, 82)]):
    g += P(blob(x, y, 11, 9, 1901 + i, .45, 8), "#3E3A36")
g += S("M80,94 C85,90 91,90 96,93", "#2E2A26", 3.2, .95) + S("M104,93 C109,90 115,90 120,94", "#2E2A26", 3.2, .95)
g += S("M88,80 C96,78 104,78 112,80", "#B8906E", 1.4, .6) + S("M90,84 C96,83 104,83 110,84", "#B8906E", 1.2, .5)
g += E(84, 118, 4.5, 2.8, "#D89A84") + E(116, 118, 4.5, 2.8, "#D89A84")
g += nose(115, "#C08A6C")
NEW["giacometti"] = (g, eyes(104, s=2.4, c="#2E2A26"), mouth(135, "#A0584A"))

# ---- MoMA heads, batch 10 (December 2026) ----
# --- Barnett Newman: photographs of the 1950s-60s: balding head with dark hair at the sides, a
# thick dark moustache, a monocle over one eye; dark suit, white shirt, tie.
g = P(SH, "#2A2C34") + P(NECK, "#E8C4A4") + P("M84,150 L100,162 L116,150 L111,142 L100,152 L89,142Z", "#F2EEE6") + P("M98,152 L100,170 L102,152Z", "#8A2A2A")
g += P(FACE, "#ECC8A8")
g += P(blob(70, 94, 5, 12, 2001, .2, 8), "#3A3230") + P(blob(130, 94, 5, 12, 2002, .2, 8), "#3A3230")
g += S("M80,95 C85,92 91,92 95,95", "#2E2622", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#2E2622", 2.6, .9)
g += P("M84,126 C90,119 100,121 100,122 C100,121 110,119 116,126 C110,129 104,126 100,126 C96,126 90,129 84,126Z", "#3A3230")
gl = '<circle cx="113" cy="104" r="7" fill="none" stroke="#3A3A40" stroke-width="1.5"/>' + S("M119,108 C124,118 124,132 120,146", "#3A3A40", 1, .7)
g += E(84, 117, 4.5, 2.8, "#E0A08A") + E(116, 117, 4.5, 2.8, "#E0A08A")
g += nose(114, "#C8907A") + gl
NEW["newman"] = (g, eyes(104, s=2.4, c="#3A302A"), mouth(135, "#A8584A"))

# --- Marianne Brandt: photographs of the 1920s (incl. her self-portraits): short dark bob with
# a side parting, dark eyes, pale skin; dark high-necked top.
g = P(SH, "#2C2C30") + P(NECK, "#EFD0B4")
g += P(blob(70, 106, 9, 18, 2011, .2, 9), "#2A2220") + P(blob(130, 106, 9, 18, 2012, .2, 9), "#2A2220")
g += P(FACE, "#F2D4B8")
g += P("M64,100 C58,60 82,42 104,42 C124,42 142,60 136,100 C132,82 120,70 104,68 C96,72 82,74 72,82 C68,88 66,94 64,100Z", "#2A2220")
g += S("M80,95 C85,92 91,92 95,95", "#2A2220", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#2A2220", 2.4, .9)
g += E(84, 117, 4.5, 2.8, "#E6A898") + E(116, 117, 4.5, 2.8, "#E6A898")
g += nose(114, "#D09C82")
NEW["brandt"] = (g, eyes(104, s=2.6, c="#2E2622"), mouth(134, "#B0585A"))

# --- Faith Ringgold: photographs of the 1960s-70s: short natural dark hair, warm brown skin,
# round face, smiling; bright patterned top.
g = P(SH, "#D8862A")
for i, (x, y) in enumerate([(74, 166), (94, 160), (116, 162), (130, 172), (86, 178), (110, 178)]):
    g += P(blob(x, y, 4, 4, 2021 + i, .3, 6), "#2A5A8A")
g += P(NECK, "#7E5236")
g += P(FACE, "#86583A")
g += P("M64,96 C56,58 84,40 102,40 C124,40 146,58 136,96 C132,80 120,70 100,70 C84,70 70,80 64,96Z", "#1E1816")
for i, (x, y) in enumerate([(70, 66), (84, 48), (102, 42), (120, 48), (134, 66), (66, 86), (136, 86)]):
    g += P(blob(x, y, 10, 9, 2031 + i, .18, 10), "#1E1816")
g += S("M80,95 C85,92 91,92 95,95", "#1A1412", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#1A1412", 2.6, .9)
g += E(83, 117, 5, 3, "#9A5E46") + E(117, 117, 5, 3, "#9A5E46")
g += nose(114, "#5E3E2A")
NEW["ringgold"] = (g, eyes(104, s=2.6, c="#1A1412"), mouth(134, "#8A3A34"))

# --- Mark Rothko: photographs of the late 1940s-60s: receding dark hair, heavy face, round
# glasses, clean-shaven; dark jacket, open shirt.
g = P(SH, "#34363E") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#E2DED4") + P(NECK, "#E6C2A2")
g += P("M66,102 C64,70 82,56 100,56 C118,56 136,70 134,102 C134,132 120,150 100,152 C80,150 66,132 66,102Z", "#EAC6A6")
g += P(blob(70, 92, 5, 13, 2041, .2, 8), "#3A302A") + P(blob(130, 92, 5, 13, 2042, .2, 8), "#3A302A")
g += P("M68,88 C66,66 84,56 100,56 C116,56 134,66 132,88 C126,74 116,70 110,70 C104,66 96,66 90,70 C84,70 74,74 68,88Z", "#3A302A")
g += S("M80,95 C85,92 91,92 95,95", "#3A302A", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#3A302A", 2.6, .9)
gl = '<circle cx="87" cy="104" r="7" fill="none" stroke="#2E2E34" stroke-width="1.8"/><circle cx="113" cy="104" r="7" fill="none" stroke="#2E2E34" stroke-width="1.8"/>'
gl += S("M94,104 L106,104", "#2E2E34", 1.5, .9)
g += E(84, 119, 5, 3, "#DE9C88") + E(116, 119, 5, 3, "#DE9C88")
g += nose(115, "#C68E70") + gl
NEW["rothko"] = (g, eyes(104, s=2.3, c="#3A302A"), mouth(136, "#A0544A"))

# ---- MoMA heads, batch 11 (December 2026) ----
# --- Paul Signac: photographs of the 1890s: short dark hair, full dark beard and moustache;
# dark jacket, white collar.
g = P(SH, "#2E2C30") + P(NECK, "#E8C4A4") + P("M84,150 L100,160 L116,150 L111,142 L100,152 L89,142Z", "#F2EEE6")
g += P(FACE, "#ECC8A8")
g += P("M66,90 C62,60 82,48 100,48 C120,48 138,60 134,90 C128,76 116,68 100,68 C86,68 74,76 66,90Z", "#3A2C24")
g += P(blob(69, 98, 4, 9, 2101, .2, 8), "#3A2C24") + P(blob(131, 98, 4, 9, 2102, .2, 8), "#3A2C24")
g += P("M72,112 C74,134 86,152 100,154 C114,152 126,134 128,112 C122,124 112,128 100,128 C88,128 78,124 72,112Z", "#3A2C24")
g += P("M84,126 C90,120 100,122 100,123 C100,122 110,120 116,126 C110,128 104,127 100,127 C96,127 90,128 84,126Z", "#2E221C")
g += S("M80,95 C85,92 91,92 95,95", "#2E221C", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#2E221C", 2.6, .9)
g += E(84, 114, 4.2, 2.6, "#E0A08A") + E(116, 114, 4.2, 2.6, "#E0A08A")
g += nose(113, "#C8907A")
NEW["signac"] = (g, eyes(104, s=2.5, c="#2E2622"), mouth(134, "#C07A6A"))

# --- Gerrit Rietveld: photographs of the 1920s-50s: short, neatly combed brown hair, long thin
# face, clean-shaven, round glasses; dark jacket, white shirt, tie.
g = P(SH, "#2E3038") + P(NECK, "#EAC6A6") + P("M84,150 L100,162 L116,150 L111,142 L100,152 L89,142Z", "#F2EEE6") + P("M98,152 L100,170 L102,152Z", "#2A3A6A")
g += P("M70,100 C68,66 84,52 100,52 C116,52 132,66 130,100 C130,128 118,150 100,152 C82,150 70,128 70,100Z", "#ECC8A8")
g += P("M70,90 C66,60 84,46 102,46 C120,46 136,60 130,90 C126,72 116,64 102,64 C88,64 76,72 70,90Z", "#7A5A40")
g += S("M84,52 C96,48 112,50 122,58", "#5A4030", 1.6, .7)
g += S("M80,95 C85,92 91,92 95,95", "#5A4030", 2.2, .9) + S("M105,95 C109,92 115,92 120,95", "#5A4030", 2.2, .9)
gl = '<circle cx="87" cy="104" r="6.6" fill="none" stroke="#3A3A40" stroke-width="1.4"/><circle cx="113" cy="104" r="6.6" fill="none" stroke="#3A3A40" stroke-width="1.4"/>' + S("M93.6,104 L106.4,104", "#3A3A40", 1.2, .9)
g += E(84, 118, 4.2, 2.6, "#E0A08A") + E(116, 118, 4.2, 2.6, "#E0A08A")
g += nose(115, "#C8907A") + gl
NEW["rietveld"] = (g, eyes(104, s=2.3, c="#4A5A6A"), mouth(136, "#A8584A"))

# --- Ludwig Mies van der Rohe: photographs of the 1930s-60s: heavy, broad face, receding hair
# combed back, clean-shaven; dark suit, white shirt, dark tie.
g = P(SH, "#26282E") + P(NECK, "#E6C0A0") + P("M82,150 L100,162 L118,150 L113,142 L100,152 L87,142Z", "#F2EEE6") + P("M98,152 L100,172 L102,152Z", "#2A2A30")
g += P("M62,102 C60,70 80,54 100,54 C120,54 140,70 138,102 C138,132 124,150 100,152 C76,150 62,132 62,102Z", "#EAC4A4")
g += P("M66,86 C66,64 84,54 100,54 C116,54 134,64 134,86 C128,74 120,70 112,70 C104,64 96,64 88,70 C80,70 72,74 66,86Z", "#8A8478")
g += S("M80,95 C85,92 91,92 95,95", "#6A645A", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#6A645A", 2.6, .9)
g += E(82, 120, 6, 3.4, "#DE9C88") + E(118, 120, 6, 3.4, "#DE9C88")
g += S("M80,140 C90,146 110,146 120,140", "#D2A88A", 1.4, .6)
g += nose(116, "#C68E70")
NEW["mies"] = (g, eyes(104, s=2.3, c="#3A3430"), mouth(134, "#A8584A"))

# --- Marcel Breuer: photographs of the 1920s at the Bauhaus: short dark hair with a side parting,
# long face, clean-shaven; dark jacket, open collar.
g = P(SH, "#3A3A40") + P("M84,148 L100,160 L116,148 L111,140 L100,150 L89,140Z", "#DCD8CE") + P(NECK, "#E8C4A4")
g += P(FACE, "#ECC8A8")
g += P("M66,90 C62,58 84,44 102,44 C122,44 140,58 134,90 C130,74 120,66 108,64 C94,62 76,70 66,90Z", "#2E2622")
g += S("M92,46 C90,52 88,58 86,64", "#1E1814", 1.6, .7)
g += P(blob(69, 96, 3.5, 7, 2131, .2, 8), "#2E2622") + P(blob(131, 96, 3.5, 7, 2132, .2, 8), "#2E2622")
g += S("M80,95 C85,92 91,92 95,95", "#2E2622", 2.6, .9) + S("M105,95 C109,92 115,92 120,95", "#2E2622", 2.6, .9)
g += E(84, 117, 4.5, 2.8, "#E0A08A") + E(116, 117, 4.5, 2.8, "#E0A08A")
g += nose(114, "#C8907A")
NEW["breuer"] = (g, eyes(104, s=2.5, c="#2E2622"), mouth(134, "#A8584A"))

# ---- MoMA heads, batch 12 (December 2026) ----
# --- Auguste Rodin: photographs of the 1890s-1900s: close-cropped greying hair, heavy brows,
# a long full beard going grey-white; dark coat.
g = P(SH, "#2E2C2A") + P(NECK, "#E2BC9C")
g += P(FACE, "#E6C2A2")
g += P("M68,88 C64,62 82,50 100,50 C118,50 136,62 132,88 C126,76 116,70 100,70 C84,70 74,76 68,88Z", "#9A948A")
g += P("M70,108 C66,140 80,176 100,182 C120,176 134,140 130,108 C124,122 112,128 100,128 C88,128 76,122 70,108Z", "#C8C2B6")
g += S("M84,140 C86,156 92,168 98,176", "#A8A296", 1.4, .6) + S("M116,140 C114,156 108,168 102,176", "#A8A296", 1.4, .6)
g += P("M82,126 C88,119 100,121 100,122 C100,121 112,119 118,126 C112,129 104,127 100,127 C96,127 88,129 82,126Z", "#B0AA9E")
g += S("M79,94 C85,90 91,90 96,93", "#7A746A", 3.2, .95) + S("M104,93 C109,90 115,90 121,94", "#7A746A", 3.2, .95)
g += E(84, 114, 4.2, 2.6, "#D89A84") + E(116, 114, 4.2, 2.6, "#D89A84")
g += nose(114, "#C08A6C")
NEW["rodin"] = (g, eyes(104, s=2.4, c="#4A4A50"), mouth(133, "#B07A6A"))

# ---- MoMA heads, batch 13 (December 2026) ----
# --- Eugène Atget: photograph of 1890 (BnF): broad clean-shaven face, thick tousled dark hair,
# heavy brows; open-collared work shirt.
g = P(SH, "#C8C0AE") + P(NECK, "#E0B898")
g += P("M84,170 L100,186 L116,170 L112,192 L88,192Z", "#B0A896")
g += P(FACE, "#E4BE9E")
g += P("M64,96 C56,58 82,40 104,42 C126,40 146,58 136,96 C132,80 124,70 112,66 C104,74 90,72 80,68 C72,76 66,86 64,96Z", "#3E3228")
g += P(blob(92, 50, 18, 10, 1301, .4, 9), "#3E3228") + P(blob(118, 54, 14, 9, 1302, .4, 9), "#4A3C30")
g += S("M78,94 C84,90 91,90 96,93", "#3A2E24", 3.2, .95) + S("M104,93 C109,90 116,90 122,94", "#3A2E24", 3.2, .95)
g += E(84, 118, 4.6, 2.8, "#D49A80") + E(116, 118, 4.6, 2.8, "#D49A80")
g += nose(114, "#C48C6E")
NEW["atget"] = (g, eyes(104, s=2.4, c="#3E3A36"), mouth(135, "#A8665A"))

# --- Felix Gonzalez-Torres: photographs of the late 1980s-1990s: short dark hair, heavy brows,
# dark stubble beard; dark T-shirt.
g = P(SH, "#3A3C42") + P(NECK, "#D8A884")
g += P(FACE, "#DCAC88")
g += P("M72,118 C74,146 86,164 100,166 C114,164 126,146 128,118 C124,134 114,142 100,142 C86,142 76,134 72,118Z", "#3A2C24", .5)
g += P("M84,128 C90,123 100,124 100,125 C100,124 110,123 116,128 C110,131 104,129 100,129 C96,129 90,131 84,128Z", "#3E2E24", .7)
g += P("M66,92 C62,62 82,48 100,48 C120,48 138,62 134,92 C128,76 118,68 100,68 C84,68 72,76 66,92Z", "#22201E")
g += S("M78,95 C84,90 91,90 96,94", "#1E1A18", 3.6, .95) + S("M104,94 C109,90 116,90 122,95", "#1E1A18", 3.6, .95)
g += nose(114, "#B47E5E")
NEW["gonzaleztorres"] = (g, eyes(104, s=2.4, c="#2E2622"), mouth(136, "#9A5A4E"))

# --- Barbara Kruger: photograph of 1976 (Tallahassee Democrat) and later: a big cloud of dark curly
# hair past the shoulders, slim face; knitted cardigan.
g = P(SH, "#A89880") + P(NECK, "#EED0B4")
g += P(blob(100, 120, 50, 58, 1303, .14, 18), "#2E2420")
g += P(FACE, "#F0D4BA")
g += P("M68,96 C62,60 84,46 104,46 C124,46 140,62 132,96 C126,80 116,72 104,70 C92,72 78,80 68,96Z", "#2E2420")
g += P(blob(76, 72, 14, 12, 1304, .18, 10), "#3A2E28") + P(blob(124, 68, 14, 12, 1305, .18, 10), "#3A2E28")
g += S("M80,95 C85,92 91,92 95,95", "#2E2420", 2.4, .9) + S("M105,95 C109,92 115,92 120,95", "#2E2420", 2.4, .9)
g += E(84, 118, 4.5, 2.8, "#E4A494") + E(116, 118, 4.5, 2.8, "#E4A494")
g += nose(114, "#D09C82")
NEW["kruger"] = (g, eyes(104, s=2.4, c="#4A3C34"), mouth(134, "#B0606A"))

# ---- MoMA heads, batch 14 (December 2026) ----
# --- El Lissitzky: self-portrait photograph "The Constructor" (1924): long narrow face, close-cropped
# dark hair, dark brows; white knitted turtleneck.
g = P(SH, "#E8E2D6") + P("M80,166 C86,178 114,178 120,166 L122,184 C110,192 90,192 78,184Z", "#D6CEC0")
g += P(NECK, "#DEB698")
g += P("M70,96 C68,134 82,168 100,170 C118,168 132,134 130,96 C130,74 118,60 100,60 C82,60 70,74 70,96Z", "#E2BC9C")
g += P("M68,96 C64,64 82,46 100,46 C118,46 136,64 132,96 C128,80 120,68 100,66 C80,68 72,80 68,96Z", "#2A2420")
g += S("M80,96 C85,92 91,92 96,95", "#221C18", 3.2, .95) + S("M104,95 C109,92 115,92 120,96", "#221C18", 3.2, .95)
g += nose(116, "#C08A6C")
NEW["lissitzky"] = (g, eyes(106, s=2.4, c="#2E2622"), mouth(140, "#A8665A"))

# ---- MoMA heads, batch 15 (December 2026) ----
# --- Hector Guimard: photograph of 1907: wavy dark hair swept up, short greying beard and moustache,
# heavy-lidded eyes; dark coat, white collar, bow tie.
g = P(SH, "#26262C") + P(NECK, "#E4BE9E")
g += P("M84,168 L100,182 L116,168 L114,178 L100,188 L86,178Z", "#F2EEE6")
g += P("M90,176 L100,182 L110,176 L110,186 L100,182 L90,186Z", "#1E1E24")
g += P(FACE, "#E8C4A4")
g += P("M76,122 C76,142 86,156 100,157 C114,156 124,142 124,122 C120,132 112,138 100,138 C88,138 80,132 76,122Z", "#8E857C")
g += P("M84,128 C90,121 100,123 100,124 C100,123 110,121 116,128 C110,131 104,129 100,129 C96,129 90,131 84,128Z", "#5A4E46")
g += P("M64,96 C56,60 80,40 102,42 C126,40 146,60 136,96 C132,80 124,70 110,66 C96,70 80,74 68,90Z", "#3A302A")
g += P(blob(80, 54, 14, 10, 1501, .3, 9), "#3A302A") + P(blob(104, 46, 16, 9, 1502, .3, 9), "#3A302A") + P(blob(126, 56, 13, 10, 1503, .3, 9), "#3A302A")
g += S("M79,95 C85,92 91,92 96,95", "#3A302A", 2.8, .9) + S("M104,95 C109,92 115,92 121,95", "#3A302A", 2.8, .9)
g += S("M79,102 C85,99 91,99 96,102", "#C89C80", 1.6, .7) + S("M104,102 C109,99 115,99 121,102", "#C89C80", 1.6, .7)
g += nose(114, "#C8907A")
NEW["guimard"] = (g, eyes(105, s=2.2, c="#3A3230"), mouth(133, "#A8665A"))

# --- Fernand Léger: studio photograph of c. 1916-20s: broad square face, short dark hair, thick dark
# moustache; grey cardigan, shirt and striped tie.
g = P(SH, "#8A8A88") + P("M86,166 L100,180 L114,166 L114,192 L86,192Z", "#E8E4DC")
g += P("M96,172 L104,172 L106,192 L94,192Z", "#7A3A30") + S("M95,178 L105,176 M95,184 L105,182", "#C8B070", 2, .9)
g += P(NECK, "#D8AE8C")
g += P("M66,100 C64,140 80,166 100,168 C120,166 136,140 134,100 C134,72 120,58 100,58 C80,58 66,72 66,100Z", "#DCB090")
g += P("M64,98 C60,62 80,46 100,46 C120,46 140,62 136,98 C132,82 124,72 100,70 C78,72 68,82 64,98Z", "#2E2620")
g += P("M80,126 C88,118 100,121 100,122 C100,121 112,118 120,126 C116,132 106,130 100,129 C94,130 84,132 80,126Z", "#2A2220")
g += S("M78,95 C84,91 91,91 96,94", "#2A2220", 3.4, .95) + S("M104,94 C109,91 116,91 122,95", "#2A2220", 3.4, .95)
g += nose(114, "#B8806A")
NEW["leger"] = (g, eyes(104, s=2.3, c="#3A3230"), mouth(136, "#A06058"))

# ---- MoMA heads, batch 16 (December 2026) ----
# --- Egon Schiele: photographs of 1914 (Anton Josef Trcka): thick dark hair brushed straight up,
# gaunt angular face, intense eyes, clean-shaven; dark jacket, white collar.
g = P(SH, "#2C2A2E") + P("M86,168 L100,180 L114,168 L112,184 L88,184Z", "#EEEAE2")
g += P(NECK, "#E0BCA0")
g += P("M72,98 C70,136 84,166 100,168 C116,166 130,136 128,98 C128,74 116,62 100,62 C84,62 72,74 72,98Z", "#E6C4A8")
g += P("M70,96 C62,72 70,50 80,40 C84,36 88,40 90,42 C92,34 98,30 102,36 C106,32 112,32 114,40 C118,36 124,38 126,44 C134,56 136,76 130,96 C124,80 114,72 100,72 C86,72 76,80 70,96Z", "#2E2620")
g += S("M80,95 C85,91 91,91 96,94", "#2A221C", 3, .95) + S("M104,94 C109,91 115,91 120,95", "#2A221C", 3, .95)
g += S("M84,124 C88,130 92,132 96,132", "#C8A088", 1.4, .5) + S("M116,124 C112,130 108,132 104,132", "#C8A088", 1.4, .5)
g += nose(114, "#C89478")
NEW["schiele"] = (g, eyes(104, s=2.6, c="#3A3A40"), mouth(138, "#A86A62"))

# --- Robert Delaunay: portrait photograph of the 1910s: thick dark hair swept back in a high wave,
# clean-shaven oval face, dark eyes; knitted collar and tweed jacket.
g = P(SH, "#4A4038") + P("M84,166 C90,176 110,176 116,166 L118,182 C108,188 92,188 82,182Z", "#8A8278")
g += P(NECK, "#E2BEA0")
g += P(FACE, "#E6C4A6")
g += P("M64,98 C56,62 76,36 104,38 C130,38 146,60 136,98 C132,80 122,70 106,68 C92,70 80,76 70,90 C68,92 66,95 64,98Z", "#28221E")
g += P("M66,80 C64,56 80,40 100,40 C116,38 132,42 140,56 C144,66 140,78 136,90 C130,70 116,60 98,60 C84,60 72,68 66,80Z", "#28221E")
g += S("M79,95 C85,91 91,91 96,94", "#28221E", 3, .95) + S("M104,94 C109,91 115,91 121,95", "#28221E", 3, .95)
g += nose(114, "#C8947A")
NEW["delaunay"] = (g, eyes(104, s=2.6, c="#2E2622"), mouth(135, "#A86A62"))

# --- Wassily Kandinsky: photographs of the 1910s-20s: short side-parted greying hair, rimless
# pince-nez glasses, neat moustache and short pointed beard; dark suit, white collar, tie.
g = P(SH, "#2A2C32") + P("M86,168 L100,180 L114,168 L112,184 L88,184Z", "#EEEAE2") + P("M97,174 L103,174 L104,190 L96,190Z", "#4A3A5A")
g += P(NECK, "#E2C0A2")
g += P(FACE, "#E6C6A8")
g += P("M66,94 C60,62 82,48 102,48 C122,48 140,62 134,94 C130,78 120,68 106,66 C92,68 80,74 72,86 C70,88 68,91 66,94Z", "#6A605A")
g += P("M82,140 C86,152 94,160 100,162 C106,160 114,152 118,140 C112,146 106,148 100,148 C94,148 88,146 82,140Z", "#7A6A5E")
g += P("M84,128 C90,122 100,124 100,125 C100,124 110,122 116,128 C110,131 104,129 100,129 C96,129 90,131 84,128Z", "#6A5A50")
g += S("M80,95 C85,92 91,92 96,95", "#5A4E46", 2.4, .9) + S("M104,95 C109,92 115,92 120,95", "#5A4E46", 2.4, .9)
g += E(88, 104, 9, 7, "none") + S("M79,104 C79,98 97,98 97,104 C97,110 79,110 79,104Z", "#8A8A90", 1.2, .9) + S("M103,104 C103,98 121,98 121,104 C121,110 103,110 103,104Z", "#8A8A90", 1.2, .9) + S("M97,103 C99,101 101,101 103,103", "#8A8A90", 1.2, .9)
g += nose(114, "#C8967C")
NEW["kandinsky"] = (g, eyes(104, s=2.2, c="#3A3A44"), mouth(135, "#A86A62"))

# --- Tarsila do Amaral: photographs of the 1920s and her self-portraits: glossy black hair
# drawn tightly back from a middle parting, strong dark eyebrows, red lips, large drop
# earrings; red coat (Self-portrait "Manteau rouge", 1923).
g = P(SH, "#B8303A") + P(NECK, "#E6C2A0")
g += "".join(P(blob(x, y, 13, 9, 1802 + i, .35, 9), c) for i, (x, y, c) in enumerate([(70, 168, "#9A2028"), (86, 176, "#C8404A"), (114, 176, "#C8404A"), (130, 168, "#9A2028")]))
g += P(FACE, "#EAC6A4")
g += P("M66,98 C60,60 82,44 100,44 C118,44 140,60 134,98 C130,78 118,66 100,66 C82,66 70,78 66,98Z", "#141012")
g += S("M100,45 L100,66", "#3A3034", 1.6, .8) + S("M84,52 C90,50 96,50 99,52", "#3A3438", 1.2, .6) + S("M116,52 C110,50 104,50 101,52", "#3A3438", 1.2, .6)
g += S("M78,95 C83,87 91,86 96,91", "#141012", 2.8, .95) + S("M104,91 C109,86 117,87 122,95", "#141012", 2.8, .95)
g += E(69, 121, 2.6, 2.6, "#E8C25A") + E(69, 136, 3.4, 9, "#E8C25A") + E(131, 121, 2.6, 2.6, "#E8C25A") + E(131, 136, 3.4, 9, "#E8C25A")
g += E(84, 118, 4.5, 2.8, "#D08A76") + E(116, 118, 4.5, 2.8, "#D08A76")
g += nose(114, "#BC8A68")
NEW["tarsila"] = (g, eyes(104, s=2.7, c="#1E1614"), mouth(134, "#B8202E"))

# --- Toru Iwatani: press photographs of the 2000s-2010s: short neat grey-black hair, glasses
# with dark frames, friendly round face, dark jacket and open shirt. (Drawn from well-known
# photos; a small yellow Pac-Man pin as his badge.)
g = P(SH, "#2E3440") + P("M88,166 L100,182 L112,166 L110,186 L90,186Z", "#E8E4DC")
g += P(NECK, "#E4C09C")
g += P(FACE, "#E8C6A2")
g += P("M66,94 C62,60 84,48 100,48 C118,48 140,60 134,94 C130,76 120,66 100,64 C84,66 72,76 66,94Z", "#4A4448")
g += S("M70,74 C80,62 96,58 112,60", "#6A6468", 1.4, .7)
g += S("M80,94 C85,91 91,91 96,94", "#3A3436", 2.6, .9) + S("M104,94 C109,91 115,91 120,94", "#3A3436", 2.6, .9)
g += S("M78,104 C78,97 98,97 98,104 C98,111 78,111 78,104Z", "#2A2628", 2.4, .95) + S("M102,104 C102,97 122,97 122,104 C122,111 102,111 102,104Z", "#2A2628", 2.4, .95) + S("M98,103 L102,103", "#2A2628", 2.2, .95)
g += E(84, 118, 4.5, 2.6, "#D69A84") + E(116, 118, 4.5, 2.6, "#D69A84")
g += nose(114, "#C6967A")
g += P("M132,184 L132,184 A7,7 0 1,1 138,178 L132,184Z", "#F2C81E")
NEW["iwatani"] = (g, eyes(104, s=2.4, c="#2A2422"), mouth(134, "#A8645C"))

# --- Diego Rivera: photographs of the 1920s-30s: very large, heavy-set, broad round face with
# full cheeks and jowls, big heavy-lidded bulging eyes, dark wavy hair swept back, clean-shaven;
# loose jacket, wide tie (and often a wide-brimmed hat, left off here).
g = P("M24,200 C26,168 50,150 100,148 C150,150 174,168 176,200Z", "#5A4A3A") + P("M88,152 L100,170 L112,152 L110,174 L90,174Z", "#EAE2D4") + P("M96,160 L104,160 L106,190 L94,190Z", "#3A5A6A")
g += P("M70,150 C76,160 124,160 130,150 L128,138 L72,138Z", "#C9966E")
g += P("M58,104 C56,64 78,48 100,48 C122,48 144,64 142,104 C142,132 126,154 100,156 C74,154 58,132 58,104Z", "#D6A47C")
g += P("M60,92 C56,58 80,42 102,42 C126,42 146,58 140,94 C136,72 124,60 104,58 C86,58 70,68 64,82 C62,86 61,89 60,92Z", "#2A2220")
g += S("M72,62 C86,50 104,48 122,54", "#4A3C36", 1.6, .7) + S("M78,56 C92,48 108,48 124,58", "#4A3C36", 1.4, .6)
g += S("M76,92 C82,88 89,88 94,91", "#2A2220", 3.0, .95) + S("M106,91 C111,88 118,88 124,92", "#2A2220", 3.0, .95)
g += E(85, 103, 8.5, 6.5, "#F2EEE6") + E(115, 103, 8.5, 6.5, "#F2EEE6")
g += S("M76,99 C80,95 90,95 94,99", "#9A6A4E", 2.2, .9) + S("M106,99 C110,95 120,95 124,99", "#9A6A4E", 2.2, .9)
g += E(80, 124, 6, 4, "#D08A70") + E(120, 124, 6, 4, "#D08A70")
g += S("M70,132 C76,146 88,152 100,152 C112,152 124,146 130,132", "#B88660", 1.6, .6)
g += nose(118, "#B47E5C")
NEW["rivera"] = (g, eyes(104, s=3.4, c="#1E1614"), mouth(137, "#9A5A50"))

# --- Joan Miró: photographs of the 1920s-30s (e.g. Man Ray portraits): small and dapper, round
# face, dark hair combed flat and back from a high forehead, clean-shaven, wide-set dark eyes;
# neat dark suit, white collar and tie.
g = P(SH, "#2C2A30") + P("M86,166 L100,180 L114,166 L112,184 L88,184Z", "#F0ECE4") + P("M97,172 L103,172 L105,192 L95,192Z", "#B83A2E")
g += P(NECK, "#E6C2A0")
g += P(FACE, "#ECCAA8")
g += P("M66,92 C62,62 82,50 100,50 C120,50 138,62 134,92 C132,82 126,76 118,72 C106,70 92,70 82,72 C74,76 68,84 66,92Z", "#241E1C")
g += S("M74,72 C88,62 110,60 128,70", "#4A403C", 1.4, .6)
g += S("M79,94 C84,91 90,91 95,93", "#241E1C", 2.6, .9) + S("M105,93 C110,91 116,91 121,94", "#241E1C", 2.6, .9)
g += E(83, 118, 4.5, 2.8, "#D69A84") + E(117, 118, 4.5, 2.8, "#D69A84")
g += nose(114, "#C6967A")
NEW["miro"] = (g, eyes(104, s=2.8, c="#1E1614"), mouth(134, "#A8645C"))

# --- Constantin Brancusi: photographs of the 1920s-50s in his Paris studio: thick grey-white hair,
# long full bushy beard, heavy brows; white workman's smock.
g = P(SH, "#E2DCCE") + S("M70,168 C80,176 120,176 130,168", "#C8C0B0", 1.6, .8) + P(NECK, "#D8B08C")
g += P(FACE, "#DEB896")
g += P("M64,100 C56,62 80,44 100,44 C122,44 146,62 136,100 C134,80 124,66 100,64 C78,66 66,80 64,100Z", "#B4B0A8")
g += P(blob(70, 70, 10, 14, 1901, .3, 9), "#B4B0A8") + P(blob(130, 70, 10, 14, 1902, .3, 9), "#B4B0A8")
g += P("M70,118 C70,140 78,170 100,184 C122,170 130,140 130,118 C124,128 116,132 100,132 C84,132 76,128 70,118Z", "#9E9A94")
g += P("M84,128 C90,122 100,124 100,125 C100,124 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#86827C")
g += S("M80,140 C84,156 92,168 100,176", "#7A7670", 1.4, .7) + S("M120,140 C116,156 108,168 100,176", "#7A7670", 1.4, .7)
g += S("M78,93 C84,88 91,88 96,92", "#8A8680", 4.0, .95) + S("M104,92 C109,88 116,88 122,93", "#8A8680", 4.0, .95)
g += nose(114, "#B48A6A")
NEW["brancusi"] = (g, eyes(104, s=2.6, c="#2A2420"), mouth(137, "#9A6A60"))

# --- Giacomo Balla: photographs of the 1910s: dark hair brushed up, neat moustache and short
# pointed beard; dressed in his own Futurist "antineutral" clothes (bright, clashing colours).
g = P(SH, "#E8B020") + P("M72,184 C74,174 80,168 88,164 L100,184Z", "#D8402A") + P("M128,184 C126,174 120,168 112,164 L100,184Z", "#2A7AB8")
g += P("M94,166 L100,174 L106,166 L108,184 L92,184Z", "#1E8A4A")
g += P(NECK, "#E0BC98")
g += P(FACE, "#E6C4A0")
g += P("M66,90 C62,58 82,42 100,42 C120,42 140,56 134,90 C131,78 120,70 104,68 C88,68 76,72 70,80 C68,84 67,88 66,92Z", "#3A2E28")
g += P("M88,140 C92,156 96,166 100,170 C104,166 108,156 112,140 C108,146 104,148 100,148 C96,148 92,146 88,140Z", "#4A3A32")
g += P("M84,128 C90,123 100,125 100,126 C100,125 110,123 116,128 C110,131 104,130 100,130 C96,130 90,131 84,128Z", "#4A3A32")
g += S("M79,94 C84,90 90,90 95,93", "#3A2E28", 2.6, .9) + S("M105,93 C110,90 116,90 121,94", "#3A2E28", 2.6, .9)
g += nose(114, "#C29274")
NEW["balla"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(135, "#A06058"))

# --- James Ensor: photographs of the 1880s and his Self-Portrait with Flowered Hat (1883):
# long face, reddish-brown moustache and pointed beard; here wearing the flowered, feathered hat.
g = P(SH, "#3A3430") + P(NECK, "#E2BE9C")
g += P(FACE, "#E8C6A4")
g += P("M66,92 C64,72 72,62 84,60 L118,60 C130,62 138,72 134,92 C130,80 122,74 100,72 C80,74 70,80 66,92Z", "#8A4A2E")
g += P("M50,66 C60,50 80,40 100,40 C124,40 142,50 152,66 C134,70 118,66 100,66 C82,66 66,70 50,66Z", "#2E2A3A")
g += P("M72,54 C74,34 88,24 100,24 C114,24 126,34 128,54 C116,58 84,58 72,54Z", "#2E2A3A")
g += P(blob(80, 52, 7, 6, 2001, .35, 8), "#E85A6A") + P(blob(94, 48, 6, 5, 2002, .35, 8), "#F2C84A") + P(blob(108, 50, 7, 6, 2003, .35, 8), "#E8E2F0")
g += S("M118,50 C130,36 140,30 150,30", "#5A7A3A", 3, .9) + S("M122,48 C134,40 142,40 148,44", "#7A9A4A", 2.4, .9)
g += P("M86,138 C90,156 96,168 100,172 C104,168 110,156 114,138 C108,144 104,146 100,146 C96,146 92,144 86,138Z", "#9A5232")
g += P("M84,128 C90,122 100,124 100,125 C100,124 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#9A5232")
g += S("M79,94 C84,91 90,91 95,93", "#7A4028", 2.6, .9) + S("M105,93 C110,91 116,91 121,94", "#7A4028", 2.6, .9)
g += nose(114, "#C6967A")
NEW["ensor"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(136, "#A06058"))

# --- Juan Gris: photographs of the 1910s-20s (e.g. by Man Ray, 1922): thick dark wavy hair,
# broad clean-shaven face with olive skin, dark eyes; white shirt, dark jacket.
g = P(SH, "#2E3036") + P("M88,166 L100,180 L112,166 L110,184 L90,184Z", "#F0ECE4")
g += P(NECK, "#C8A07A")
g += P(FACE, "#D2AA84")
g += P("M64,96 C56,58 80,40 102,40 C126,40 146,58 136,96 C134,80 124,70 108,70 C100,72 86,72 80,70 C72,76 66,86 64,96Z", "#1E1816")
g += P(blob(80, 52, 12, 7, 2101, .2, 9), "#1E1816") + P(blob(100, 47, 14, 7, 2102, .2, 9), "#1E1816") + P(blob(120, 52, 12, 7, 2103, .2, 9), "#1E1816")
g += S("M79,94 C84,90 90,90 95,93", "#1E1816", 3.0, .95) + S("M105,93 C110,90 116,90 121,94", "#1E1816", 3.0, .95)
g += E(83, 118, 4.5, 2.8, "#C08A70") + E(117, 118, 4.5, 2.8, "#C08A70")
g += nose(114, "#B08460")
NEW["gris"] = (g, eyes(104, s=2.8, c="#1A1412"), mouth(135, "#9A5A50"))

# --- Paul Cézanne: photographs and self-portraits of the 1880s-1900s: bald domed head with a
# fringe of grey hair at the sides, full grey-white beard and moustache, heavy brows; dark coat.
g = P(SH, "#2E2C2A") + P(NECK, "#D8B08C")
g += P(FACE, "#E0B894")
g += P("M65,86 C62,60 80,46 100,46 C120,46 138,60 135,86Z", "#E0B894")
g += S("M86,56 C94,52 106,52 114,56", "#C8A07E", 1.4, .6)
g += P(blob(67, 90, 7, 12, 2201, .3, 9), "#B8B2A8") + P(blob(133, 90, 7, 12, 2202, .3, 9), "#B8B2A8")
g += P("M70,120 C70,146 80,168 100,174 C120,168 130,146 130,120 C124,130 116,134 100,134 C84,134 76,130 70,120Z", "#B8B2A8")
g += P("M84,128 C90,122 100,124 100,125 C100,124 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#9A948A")
g += S("M78,94 C84,89 90,89 95,92", "#7A746A", 3.6, .95) + S("M105,92 C110,89 116,89 122,94", "#7A746A", 3.6, .95)
g += nose(114, "#B88A68")
NEW["cezanne"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(137, "#9A6A60"))

# --- Edvard Munch: photographs of the early 1890s: slim, handsome face, light-brown hair swept
# back from a high forehead, thin moustache; dark coat and white collar.
g = P(SH, "#2A2C34") + P("M88,166 L100,180 L112,166 L110,184 L90,184Z", "#EEEAE2")
g += P(NECK, "#E4C4A4")
g += P(FACE, "#EACAAA")
g += P("M66,92 C62,58 82,44 100,44 C120,44 140,58 134,92 C132,80 124,72 112,70 C100,68 84,68 76,74 C70,80 67,86 66,92Z", "#8A6A4A")
g += S("M76,66 C88,56 106,54 124,64", "#A8885E", 1.6, .7) + S("M80,58 C94,50 110,50 122,56", "#A8885E", 1.4, .6)
g += P("M86,127 C92,123 100,125 100,126 C100,125 108,123 114,127 C108,129 104,129 100,129 C96,129 92,129 86,127Z", "#7A5A3E")
g += S("M79,94 C84,91 90,91 95,93", "#6A4E36", 2.4, .9) + S("M105,93 C110,91 116,91 121,94", "#6A4E36", 2.4, .9)
g += nose(114, "#C8987C")
NEW["munch"] = (g, eyes(104, s=2.4, c="#2A3A4A"), mouth(135, "#A86A62"))

# --- René Magritte: photographs of the 1930s-60s: round, clean-shaven face, neat dark hair under
# his trademark black bowler hat; dark suit, white shirt, tie.
g = P(SH, "#22242A") + P("M88,166 L100,180 L112,166 L110,184 L90,184Z", "#F2EEE6") + P("M97,172 L103,172 L104,188 L96,188Z", "#7A2A2A")
g += P(NECK, "#E6C4A2")
g += P(FACE, "#ECCCAA")
g += P("M66,90 C64,80 70,72 80,70 L120,70 C130,72 136,80 134,90 C128,84 118,80 100,80 C82,80 72,84 66,90Z", "#3A302A")
g += P("M52,72 C60,64 80,62 100,62 C120,62 140,64 148,72 C140,78 120,78 100,78 C80,78 60,78 52,72Z", "#141416")
g += P("M70,66 C70,40 84,28 100,28 C116,28 130,40 130,66 C120,70 80,70 70,66Z", "#141416")
g += S("M72,62 C86,66 114,66 128,62", "#3A3A40", 1.4, .7)
g += S("M79,96 C84,93 90,93 95,95", "#3A302A", 2.6, .9) + S("M105,95 C110,93 116,93 121,96", "#3A302A", 2.6, .9)
g += E(84, 120, 4.5, 2.8, "#D69A84") + E(116, 120, 4.5, 2.8, "#D69A84")
g += nose(115, "#C6967A")
NEW["magritte"] = (g, eyes(105, s=2.6, c="#2A2420"), mouth(136, "#A8645C"))

# --- Arthur M. Young: photograph flying his model helicopter (Bell, 1940s): light brown hair
# combed back from a high forehead, clean-shaven oval face; light work shirt with braces.
g = P(SH, "#C9C2B2") + S("M78,150 L74,184", "#4A3A2E", 5, 1) + S("M122,150 L126,184", "#4A3A2E", 5, 1)
g += P("M88,160 L100,174 L112,160 L108,150 L92,150Z", "#B8B0A0")
g += P(NECK, "#E6C2A0")
g += P(FACE, "#EECDAE")
g += P("M64,94 C60,70 72,50 100,48 C128,50 140,70 136,94 C132,80 124,72 112,70 C100,68 86,70 78,74 C70,80 66,86 64,94Z", "#8A6A48")
g += S("M80,66 C92,58 112,58 124,66", "#A4825C", 2, .8)
g += S("M80,97 C85,94 91,94 95,96", "#7A5C40", 2.4, .9) + S("M105,96 C109,94 115,94 120,97", "#7A5C40", 2.4, .9)
g += E(84, 121, 4.5, 2.8, "#D89C86") + E(116, 121, 4.5, 2.8, "#D89C86")
g += nose(116, "#C8987C")
NEW["young"] = (g, eyes(106, s=2.5, c="#3A4A5A"), mouth(137, "#A8645C"))

# --- Liubov Popova: 1920s photograph: thick dark wavy bob covering the ears, side part, strong
# dark brows, wide smile; dark dress. Red Constructivist scarf pin as a nod to her textiles.
g = P(SH, "#2A2628") + P("M84,158 L100,172 L116,158 L112,152 L88,152Z", "#3A3436")
g += P("M58,92 C52,110 54,132 62,146 C66,142 72,142 76,138 C72,124 72,108 74,92Z", "#1E1A1A") + P("M142,92 C148,110 146,132 138,146 C134,142 128,142 124,138 C128,124 128,108 126,92Z", "#1E1A1A")
g += P(NECK, "#E4C0A0")
g += P(FACE, "#EECBAA")
g += P("M60,100 C56,68 76,46 102,46 C128,46 146,66 142,100 C138,86 130,78 118,74 C104,72 92,74 84,80 C76,86 70,94 66,108 C64,104 62,102 60,100Z", "#1E1A1A")
g += P("M116,70 C134,74 146,88 143,108 L132,106 C130,92 124,80 116,76Z", "#1E1A1A")
g += S("M78,70 C90,62 110,60 126,68", "#3A3232", 2, .7)
g += S("M78,97 C84,93 91,93 96,96", "#1E1A1A", 3.2, 1) + S("M104,96 C109,93 116,93 122,97", "#1E1A1A", 3.2, 1)
g += E(83, 122, 5, 3, "#D8907C") + E(117, 122, 5, 3, "#D8907C")
g += nose(116, "#C8947A")
g += P("M90,164 L100,158 L110,164 L100,176Z", "#C8402A")
g += P("M90,134 C96,140 104,140 110,134 C104,137 96,137 90,134Z", "#A84E4A")
NEW["popova"] = (g, eyes(106, s=2.5, c="#2A2020"), mouth(137, "#B05A54"))

# --- Georges Seurat: photograph of 1888: thick curly dark-brown hair piled high, full dark beard
# and moustache, calm heavy-lidded eyes; dark coat, white collar.
g = P(SH, "#26242A") + P("M90,160 L100,170 L110,160 L108,154 L92,154Z", "#F0ECE4")
g += P(NECK, "#E2BE9E")
g += P(FACE, "#ECCAAA")
g += P("M62,96 C56,64 76,40 102,40 C130,40 146,62 138,96 C134,82 126,74 112,70 C98,68 84,70 74,78 C68,84 64,90 62,96Z", "#4A3428")
for i,(x,y) in enumerate([(70,64),(84,50),(100,44),(116,48),(130,60),(64,82),(136,80)]):
    g += P(blob(x, y, 9, 8, 2300+i, .35, 9), "#4A3428")
g += S("M84,58 C88,54 94,54 96,58", "#6A4C3A", 1.6, .7) + S("M108,56 C112,52 118,54 120,58", "#6A4C3A", 1.6, .7)
g += P("M70,114 C68,140 80,160 100,164 C120,160 132,140 130,114 C126,126 116,132 100,132 C84,132 74,126 70,114Z", "#3E2C22")
g += P("M82,128 C90,121 100,124 100,125 C100,124 110,121 118,128 C110,133 104,132 100,132 C96,132 90,133 82,128Z", "#33241C")
g += S("M78,96 C84,93 90,93 95,95", "#3E2C22", 3, .95) + S("M105,95 C110,93 116,93 122,96", "#3E2C22", 3, .95)
g += nose(114, "#C29276")
NEW["seurat"] = (g, eyes(105, s=2.4, c="#2A2018"), mouth(138, "#9A5E54"))

# --- Giorgio de Chirico: Carl Van Vechten's photograph of 1936: broad, heavy, clean-shaven face,
# grey-blond hair brushed back, gaze lifted; grey tweed jacket, white shirt, dark tie, pocket square.
g = P(SH, "#7A766E") + P("M86,152 L100,170 L114,152 L110,184 L90,184Z", "#EEEAE2") + P("M97,160 L103,160 L105,188 L95,188Z", "#1E1E22")
g += P("M128,170 L138,164 L140,172Z", "#E8E2D6")
g += P(NECK, "#DDB898")
g += P("M64,100 C62,140 78,166 100,168 C122,166 138,140 136,100 C134,70 118,58 100,58 C82,58 66,70 64,100Z", "#E8C4A2")
g += P("M64,96 C60,66 78,48 100,48 C124,48 142,64 136,96 C132,80 122,70 108,68 C94,66 80,70 72,78 C68,84 66,90 64,96Z", "#A89C84")
g += S("M76,64 C90,56 112,56 128,64", "#C2B69E", 1.8, .7)
g += S("M79,95 C84,92 90,92 95,94", "#7A6E5E", 2.6, .9) + S("M105,94 C110,92 116,92 121,95", "#7A6E5E", 2.6, .9)
g += S("M78,146 C86,154 94,158 100,158 C106,158 114,154 122,146", "#D2AC8A", 1.6, .6)
g += E(82, 124, 5, 3, "#D89C86") + E(118, 124, 5, 3, "#D89C86")
g += nose(116, "#C49274")
NEW["dechirico"] = (g, eyes(104, s=2.4, c="#3A3430"), mouth(138, "#A06058"))

# ---- Van Gogh Museum narrators (December 2026; sheet in museums/van-gogh/design/heads/) ----
# --- Theo van Gogh: photograph by Woodbury & Page, Amsterdam, 1889 (Van Gogh Museum; Commons
# "Theo van Gogh (1888).png"). Short wavy hair brushed up off the forehead, full moustache, clean
# chin, high white stand collar, dark tie and dark coat. (Black-and-white photo: the light
# reddish-brown hair is a reading, not a documented colour.)
g = P(SH, "#2B2A30") + P(NECK, "#EFCDB0")
g += P("M78,148 L100,178 L122,148 L142,186 L58,186Z", "#2B2A30") + P("M85,149 L100,176 L115,149Z", "#F4F0E8")
g += P("M84,150 Q100,158 116,150 L115,138 Q100,147 85,138Z", "#F4F0E8") + S("M86,140 Q100,149 114,140", "#CFC8BC", 1.4, .8)
g += P("M95,151 L100,172 L105,151 L100,155Z", "#1E1D22")
g += P(blob(70, 98, 4, 9, 611, .14, 8), "#A9683E") + P(blob(130, 98, 4, 9, 612, .14, 8), "#A9683E")
g += P(FACE, "#F1D0B2")
# hair: brushed up into a soft wave above the brow
g += P("M70,90 C66,66 82,50 102,50 C122,50 136,64 130,90 C126,78 118,70 104,70 C92,68 78,74 70,90Z", "#A9683E")
g += P(blob(92, 56, 16, 8, 613, .14, 8), "#B97646") + P(blob(112, 55, 14, 7, 614, .14, 8), "#B97646")
g += S("M84,60 q8,-6 16,-2 M104,58 q8,-4 14,2", "#8A5230", 2, .8)
# moustache: full, turned down at the ends; chin clean
g += P("M84,128 C88,119 96,119 100,122 C104,119 112,119 116,128 C112,131 106,128 100,127 C94,128 88,131 84,128Z", "#9A5E38")
g += S("M81,98 C85,96 90,96 93,98", "#8A5230", 2.2, .9) + S("M107,98 C110,96 115,96 119,98", "#8A5230", 2.2, .9)
g += E(84, 113, 5, 3.4, "#EBA694") + E(116, 113, 5, 3.4, "#EBA694")
g += nose(114, "#D29478")
NEW["theo"] = (g, eyes(104, c="#3A4A58"), mouth(132, "#B8503E"))

# --- Jo van Gogh-Bonger: photograph by Woodbury & Page, Amsterdam, c. 1889 (Van Gogh Museum; Commons
# "Jo van Gogh-Bonger, by Woodbury and Page.jpg"). Dark hair piled up on top with a short fringe
# swept to one side, dark high-collared dress with a lace edge, a small flower brooch at the
# throat, big round covered buttons. (Black-and-white photo: dark brown hair is a reading.)
g = P(SH, "#2C2A33") + P("M88,146 Q100,152 112,146 L110,136 Q100,142 90,136Z", "#2C2A33")
g += S("M90,138 Q100,144 110,138", "#E8E2D8", 2.2, .9)
g += P(NECK, "#F0CFB6")
g += P("M84,148 Q100,156 116,148 L140,186 L60,186Z", "#2C2A33")
g += P("M86,134 Q100,144 114,134 L115,152 Q100,160 85,152Z", "#2C2A33") + S("M86,135 Q100,145 114,135", "#E8E2D8", 2.2, .9)
g += E(100, 156, 4.2, 4.2, "#F4F0E8") + E(100, 156, 1.8, 1.8, "#C9A64A")
g += E(124, 168, 7, 6, "#3C3A44") + E(118, 182, 7, 6, "#3C3A44")
g += P(blob(71, 98, 4, 8, 621, .14, 8), "#3A2A22") + P(blob(129, 98, 4, 8, 622, .14, 8), "#3A2A22")
g += P(FACE, "#F2D2BA")
# hair: a soft piled top knot and a fringe swept to her left
g += P(blob(100, 50, 30, 18, 623, .12, 10), "#3A2A22")
g += P("M70,92 C66,66 84,56 102,56 C120,56 134,66 130,92 C124,80 116,76 106,76 C100,82 86,84 76,84 C73,86 71,89 70,92Z", "#3A2A22")
g += P("M78,84 C86,78 98,74 108,76 C100,82 90,86 80,88Z", "#4A362A")
g += S("M88,44 q10,-6 22,0 M84,54 q16,-8 32,0", "#5A4434", 2, .7)
g += S("M81,98 C85,96.5 90,96.5 93,98", "#3A2A22", 2, .9) + S("M107,98 C110,96.5 115,96.5 119,98", "#3A2A22", 2, .9)
g += E(84, 116, 5, 3.4, "#EFA9A0") + E(116, 116, 5, 3.4, "#EFA9A0")
g += nose(115, "#D49A82")
NEW["jo"] = (g, eyes(104, c="#3A3430"), mouth(128, "#C25A50"))

# --- Émile Bernard: his own Self-Portrait with Portrait of Gauguin (Pont-Aven, 1888; Van Gogh Museum
# s0206V1962): a young narrow face, wide-brimmed grey-blue hat with a broad black band, dark brown hair
# at the sides, a thin red-brown moustache and a sparse beard on the chin, pale collar, brown jacket.
g = P(SH, "#6A4E36") + P("M80,150 L100,166 L120,150 L118,140 L82,140Z", "#D8D2C2")
g += S("M84,148 L100,162 L116,148", "#9A9282", 1.6, .8)
g += P(NECK, "#E6C6A6")
g += P(blob(71, 100, 4, 9, 631, .14, 8), "#4A3424") + P(blob(129, 100, 4, 9, 632, .14, 8), "#4A3424")
g += P(FACE, "#EAC9A8")
g += P("M70,96 C68,84 72,76 78,74 L80,100 C76,104 72,102 70,96Z", "#4A3424") + P("M130,96 C132,84 128,76 122,74 L120,100 C124,104 128,102 130,96Z", "#4A3424")
# hat: wide soft brim, low crown, broad black band
g += P("M30,80 C46,68 76,64 100,64 C126,64 156,68 170,80 C156,88 128,86 100,86 C72,86 44,88 30,80Z", "#7E9AA2")
g += P("M70,70 C70,46 82,36 100,36 C118,36 130,46 130,70 C116,74 84,74 70,70Z", "#8AA6AC")
g += P("M70,58 C84,62 116,62 130,58 L130,70 C116,74 84,74 70,70Z", "#1E1E26")
g += S("M36,80 C60,72 140,72 164,80", "#5E7A82", 1.6, .7)
g += S("M80,96 C85,93 90,93 95,95", "#3A2A1C", 2.4, .9) + S("M105,95 C110,93 115,93 120,96", "#3A2A1C", 2.4, .9)
g += P("M88,129 C93,124 98,125 100,126 C102,125 107,124 112,129 C107,129 103,128 100,128 C97,128 93,129 88,129Z", "#A0623A")
g += S("M95,140 l1,4 M100,141 l0,5 M105,140 l-1,4 M98,137 l0,3 M102,137 l0,3", "#8E5634", 1.6, .8)
g += E(84, 115, 4.6, 3, "#E4A48E") + E(116, 115, 4.6, 3, "#E4A48E")
g += nose(116, "#C99272")
NEW["bernard"] = (g, eyes(104, c="#2E3A40"), mouth(134, "#A8584A"))

# --- John Peter Russell: photograph of c. 1883 or c. 1888 (Commons, from the Art Gallery of NSW; a lead for the
# likeness only): wide pale felt hat, moustache with turned-up ends, a pointed beard on the chin,
# white shirt open at the neck with a loose knotted neckerchief. (Black-and-white photo: the brown
# hair and beard are a reading, not a documented colour.)
g = P(SH, "#F2EEE4") + S("M74,160 C80,170 88,176 94,180 M126,160 C120,170 112,176 106,180", "#CFC8BA", 1.6, .8)
g += P(NECK, "#E8C29E")
g += P("M84,146 L100,160 L116,146 L112,140 L88,140Z", "#F2EEE4")
g += P("M90,152 C94,150 98,152 100,156 C102,152 106,150 110,152 C112,158 108,162 104,160 L108,176 L100,166 L92,176 L96,160 C92,162 88,158 90,152Z", "#B98A6A")
g += P(blob(71, 100, 4, 8, 641, .14, 8), "#5A3E28") + P(blob(129, 100, 4, 8, 642, .14, 8), "#5A3E28")
g += P(FACE, "#EBC6A2")
g += P("M100,138 C93,138 91,142 94,150 C96,156 99,160 100,162 C101,160 104,156 106,150 C109,142 107,138 100,138Z", "#5A3E28")
g += P("M84,124 C88,118 96,119 100,122 C104,119 112,118 116,124 C120,122 122,118 122,116 C122,124 116,128 110,128 C106,128 102,126 100,126 C98,126 94,128 90,128 C84,128 78,124 78,116 C78,118 80,122 84,124Z", "#5A3E28")
# hat: a wide pale brim tilted, high dented crown
g += P("M24,76 C40,62 72,58 100,58 C130,58 160,62 176,76 C160,86 130,82 100,82 C70,82 40,86 24,76Z", "#E2D8C2")
g += P("M70,66 C68,40 82,26 100,28 C118,26 132,40 130,66 C114,70 86,70 70,66Z", "#EAE0CC")
g += S("M92,34 C98,44 102,44 108,34", "#C4B89E", 2, .8) + P("M70,58 C86,62 114,62 130,58 L130,66 C114,70 86,70 70,66Z", "#B8AC92")
g += S("M30,76 C60,68 140,68 170,76", "#C4B89E", 1.6, .7)
g += S("M80,96 C85,93 90,93 95,95", "#4A3220", 2.4, .9) + S("M105,95 C110,93 115,93 120,96", "#4A3220", 2.4, .9)
g += E(84, 113, 4.6, 3, "#E2A088") + E(116, 113, 4.6, 3, "#E2A088")
g += nose(114, "#C68E6E")
NEW["russell"] = (g, eyes(104, c="#3A3430"), mouth(132, "#A85848"))

HEADS = {}
# --- Rijksmuseum heads ---
# --- Jan Asselijn: Rembrandt's etching of him (c. 1647, Rijksmuseum RP-P-OB-553, inscribed "Crabbetje
# alias Asselin"): tall black hat with a band, shoulder-length wavy brown hair, thin moustache, small
# tuft under the lip, narrow face; plain white falling collar tied at the throat, dark cloak.
g = P(SH, "#24201E")
g += P("M62,130 C56,108 60,84 72,72 L128,72 C140,84 144,108 138,130 C144,140 140,150 132,154 C128,146 126,152 120,150 C124,128 122,100 100,96 C78,100 76,128 80,150 C74,152 72,146 68,154 C60,150 56,140 62,130Z", "#5A3E2A")
g += S("M66,104 C62,116 66,126 62,138", "#3E2A1C", 2.2, .7) + S("M134,104 C138,116 134,126 138,138", "#3E2A1C", 2.2, .7)
g += P(NECK, "#E0BC9A")
g += P("M78,152 C86,146 114,146 122,152 L116,170 C108,164 92,164 84,170Z", "#F2EEE6")
g += S("M96,152 L100,162 L104,152", "#B8B0A4", 1.6, .9)
g += P(FACE, "#E6C4A2")
g += P("M72,84 C74,74 84,68 100,68 C116,68 126,74 128,84 C118,78 110,76 100,76 C90,76 80,78 72,84Z", "#5A3E2A")
g += P("M40,74 C56,64 80,60 100,60 C122,60 146,64 160,74 C146,82 122,80 100,80 C78,80 54,82 40,74Z", "#1A1614")
g += P("M70,66 L76,14 C90,10 112,10 126,14 L132,66 C116,70 86,70 70,66Z", "#1E1A18")
g += P("M71,60 C88,64 114,64 131,60 L132,66 C114,70 88,70 70,66Z", "#4A4038")
g += S("M80,94 C85,91 90,91 95,93", "#4A3424", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#4A3424", 2.4, .9)
g += S("M88,129 C93,126 98,127 100,128 C102,127 107,126 112,129", "#5A3E2A", 2.2, .9)
g += P("M97,139 C99,143 101,143 103,139Z", "#5A3E2A")
g += nose(116, "#C6967A")
NEW["asselijn"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#A06058"))

# --- Frans Hals: no sure self-portrait survives; drawn after the usual likeness, known through copies of
# a lost portrait (e.g. Cornelis van Noorde's mezzotint, Rijksmuseum RP-P-1908-391): soft black hat,
# long wavy grey-brown hair, moustache and short pointed beard, broad white collar, black coat.
g = P(SH, "#1E1C1C")
g += P("M62,128 C56,106 60,84 72,72 L128,72 C140,84 144,106 138,128 C142,140 136,150 128,152 C126,144 124,148 120,146 C124,126 122,100 100,96 C78,100 76,126 80,146 C76,148 74,144 72,152 C64,150 58,140 62,128Z", "#7A6A5A")
g += S("M66,100 C60,114 66,124 62,136", "#5A4C40", 2.2, .7) + S("M134,100 C140,114 134,124 138,136", "#5A4C40", 2.2, .7)
g += P(NECK, "#E0B896")
g += P("M70,150 C80,142 120,142 130,150 C126,164 112,168 100,162 C88,168 74,164 70,150Z", "#F4F0E8")
g += P(FACE, "#E8C2A0")
g += E(82, 118, 5, 3, "#D8907A") + E(118, 118, 5, 3, "#D8907A")
g += P("M70,84 C72,74 84,68 100,68 C116,68 128,74 130,84 C120,78 110,76 100,76 C90,76 80,78 70,84Z", "#7A6A5A")
g += P("M46,74 C60,62 82,56 100,56 C120,56 142,62 154,74 C140,82 120,80 100,80 C80,80 60,82 46,74Z", "#1C1A1A")
g += P("M66,70 C64,46 80,30 100,30 C122,30 138,46 134,70 C116,74 84,74 66,70Z", "#242222")
g += S("M80,94 C85,91 90,91 95,93", "#5A4C40", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#5A4C40", 2.4, .9)
g += P("M86,130 C92,124 100,126 100,127 C100,126 108,124 114,130 C108,128 104,129 100,130 C96,129 92,128 86,130Z", "#6A5A4C")
g += P("M95,138 C97,148 100,152 100,152 C100,152 103,148 105,138 C102,140 98,140 95,138Z", "#6A5A4C")
g += nose(116, "#C8907A")
NEW["hals"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(134, "#A85A50"))

# --- Jan Steen: his Self-Portrait (c. 1670, Rijksmuseum SK-A-383): long dark-brown hair to the shoulders,
# round fleshy clean-shaven face, faint moustache, broad white falling bands, black coat.
g = P(SH, "#1A1818")
g += P("M60,132 C52,108 58,80 72,68 L128,68 C142,80 148,108 140,132 C144,146 136,156 126,156 C128,130 124,98 100,94 C76,98 72,130 74,156 C64,156 56,146 60,132Z", "#4A3020")
g += S("M64,100 C58,116 64,128 60,140", "#2E1C12", 2.2, .7) + S("M136,100 C142,116 136,128 140,140", "#2E1C12", 2.2, .7)
g += P(NECK, "#E4BE9C")
g += P("M84,150 C92,146 108,146 116,150 L120,178 C112,182 88,182 80,178Z", "#F4F0E8")
g += S("M100,150 L100,178", "#C8C0B4", 1.4, .8)
g += P("M64,106 C64,80 78,62 100,62 C122,62 136,80 136,106 C136,128 124,146 100,148 C76,146 64,128 64,106Z", "#EAC2A0")
g += E(82, 120, 6, 4, "#E09A84") + E(118, 120, 6, 4, "#E09A84")
g += P("M66,86 C70,66 86,58 102,58 C118,58 132,68 134,86 C124,74 112,70 100,70 C88,70 74,76 66,86Z", "#4A3020")
g += S("M80,94 C85,91 90,91 95,93", "#4A3020", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#4A3020", 2.4, .9)
g += S("M92,129 C96,128 104,128 108,129", "#9A6A54", 1.6, .6)
g += nose(117, "#CC9478")
NEW["steen"] = (g, eyes(105, s=2.4, c="#2A2018"), mouth(135, "#B0605A"))

# --- Jan Willem Pieneman: portrait prints (Rijksmuseum RP-P-1905-3813, RP-P-1903-A-24181): grey-brown
# wavy hair, high forehead, side whiskers, clean-shaven round face; black coat, black stock, white collar.
g = P(SH, "#1C1E22")
g += P(NECK, "#E6C2A2")
g += P("M80,148 L96,158 L92,166 L76,156Z", "#F2F0EA") + P("M120,148 L104,158 L108,166 L124,156Z", "#F2F0EA")
g += P("M84,152 C92,160 108,160 116,152 L114,166 C106,170 94,170 86,166Z", "#141414")
g += P(FACE, "#ECC8A8")
g += P("M66,100 C60,78 72,62 84,60 C80,70 76,84 74,100 C72,110 72,120 74,128 C68,122 66,110 66,100Z", "#8A7A68")
g += P("M134,100 C140,78 128,62 116,60 C120,70 124,84 126,100 C128,110 128,120 126,128 C132,122 134,110 134,100Z", "#8A7A68")
g += P("M68,92 C66,70 80,56 100,56 C120,56 134,70 132,92 C128,80 122,72 114,70 C108,74 92,74 86,70 C78,72 72,80 68,92Z", "#8A7A68")
g += S("M84,64 C90,60 96,62 100,60 C106,62 112,60 118,64", "#6E604E", 2, .7)
g += E(82, 118, 5, 3, "#E0A08A") + E(118, 118, 5, 3, "#E0A08A")
g += S("M80,94 C85,91 90,91 95,93", "#6A5A4A", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#6A5A4A", 2.4, .9)
g += nose(116, "#CC9478")
NEW["pieneman"] = (g, eyes(104, s=2.4, c="#3A3430"), mouth(134, "#B0645C"))

# --- Hendrick Avercamp (imagined portrait: no likeness of him survives): a young man of c. 1610 in a
# fur-trimmed winter cap and a small white ruff, cheeks red from the cold, a scarf for the ice.
g = P(SH, "#4A3A2E") + P("M70,154 C84,146 116,146 130,154 C126,162 112,166 100,164 C88,166 74,162 70,154Z", "#B83A2E")
g += P(NECK, "#EAC6A6")
g += P(blob(100, 146, 20, 6, 2301, .2, 14), "#F4F0E8")
g += P(FACE, "#EECCAE")
g += E(82, 118, 7, 4.5, "#E8846E") + E(118, 118, 7, 4.5, "#E8846E")
g += P("M70,90 C70,70 84,62 100,62 C116,62 130,70 130,90 C120,84 110,82 100,82 C90,82 80,84 70,90Z", "#7A5232")
g += P("M60,84 C60,56 80,40 100,40 C120,40 140,56 140,84 C124,78 112,76 100,76 C88,76 76,78 60,84Z", "#3A4A6A")
g += P("M58,86 C74,76 126,76 142,86 C142,94 130,96 100,94 C70,96 58,94 58,86Z", "#8A6A4A")
g += S("M64,88 C80,82 120,82 136,88", "#6A4E34", 2, .6)
g += S("M80,96 C85,93 90,93 95,95", "#5A3A22", 2.4, .9) + S("M105,95 C110,93 115,93 120,96", "#5A3A22", 2.4, .9)
g += nose(116, "#D08470")
NEW["avercamp"] = (g, eyes(105, s=2.5, c="#2A2420"), mouth(134, "#B04A44"))

# --- Jacob van Ruisdael (imagined portrait: no reliable likeness of him survives): a Haarlem man of the
# 1660s, long dark wavy hair, thin moustache, plain white collar with tassels, dark coat.
g = P(SH, "#2A2A2E")
g += P("M60,130 C54,106 58,80 72,68 L128,68 C142,80 146,106 140,130 C144,144 136,154 126,154 C128,128 124,98 100,94 C76,98 72,128 74,154 C64,154 56,144 60,130Z", "#3A2A20")
g += P(NECK, "#E2BE9C")
g += P("M78,150 C88,144 112,144 122,150 C118,160 108,164 100,162 C92,164 82,160 78,150Z", "#F2EEE6")
g += S("M96,154 L94,168", "#C8C0B4", 1.6, .9) + S("M104,154 L106,168", "#C8C0B4", 1.6, .9)
g += P(FACE, "#E6C2A0")
g += P("M70,86 C72,72 84,64 100,64 C116,64 128,72 130,86 C120,78 110,76 100,76 C90,76 80,78 70,86Z", "#3A2A20")
g += S("M80,94 C85,91 90,91 95,93", "#3A2A20", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#3A2A20", 2.4, .9)
g += S("M89,129 C94,126 98,127 100,128 C102,127 106,126 111,129", "#3A2A20", 2, .9)
g += nose(116, "#C8907A")
NEW["ruisdael"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#A85A50"))

# --- Therese Schwartze: her self-portraits (pastel, Rijksmuseum RP-T-2023-36; 1919 pastel RP-T-2009-41):
# auburn-brown curly hair piled up, pince-nez, oval face; ochre-yellow jacket over a dark high collar.
g = P(SH, "#C8962E") + P("M88,150 C94,146 106,146 112,150 L110,170 C104,174 96,174 90,170Z", "#1E1E24")
g += P(NECK, "#EECCB0")
g += P(FACE, "#F0D0B4")
g += E(82, 120, 5, 3, "#E8A890") + E(118, 120, 5, 3, "#E8A890")
g += P("M64,100 C58,70 76,52 100,52 C124,52 142,70 136,100 C132,84 122,74 110,72 C100,76 88,76 80,72 C72,78 66,88 64,100Z", "#8A5230")
g += P(blob(84, 50, 14, 10, 2401, .3, 10), "#8A5230") + P(blob(104, 42, 16, 11, 2402, .3, 10), "#8A5230") + P(blob(122, 52, 12, 9, 2403, .3, 10), "#8A5230")
g += S("M80,93 C85,90 90,90 95,92", "#6A3E22", 2.2, .9) + S("M105,92 C110,90 115,90 120,93", "#6A3E22", 2.2, .9)
g += f'<circle cx="87" cy="104" r="7" fill="none" stroke="#4A4038" stroke-width="1.4" opacity=".9"/><circle cx="113" cy="104" r="7" fill="none" stroke="#4A4038" stroke-width="1.4" opacity=".9"/>'
g += S("M94,104 L106,104", "#4A4038", 1.4, .9)
g += nose(117, "#D4A088")
NEW["schwartze"] = (g, eyes(104, s=2.3, c="#3A3028"), mouth(134, "#B8645C"))

# --- George Hendrik Breitner: his charcoal self-portrait (Rijksmuseum RP-T-1948-624) and Willem Witsen's
# etched portrait (RP-P-1897-A-19437): dark hair, short dark beard and moustache, bowler hat, dark suit.
g = P(SH, "#2A2A30") + P("M90,150 L100,164 L110,150 L108,170 L92,170Z", "#F0ECE4")
g += P(NECK, "#E2BC9C")
g += P(FACE, "#E6C2A2")
g += P("M70,124 C74,140 86,150 100,150 C114,150 126,140 130,124 C126,132 116,136 100,136 C84,136 74,132 70,124Z", "#2E241E")
g += P("M84,128 C90,122 100,124 100,125 C100,124 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#2E241E")
g += P("M68,96 C66,80 76,70 86,68 L114,68 C124,70 134,80 132,96 C126,84 116,80 100,80 C84,80 74,84 68,96Z", "#2E241E")
g += P("M50,76 C62,70 82,66 100,66 C118,66 138,70 150,76 C140,84 120,82 100,82 C80,82 60,84 50,76Z", "#1A1A1C")
g += P("M68,72 C66,46 82,32 100,32 C118,32 134,46 132,72 C118,76 82,76 68,72Z", "#202022")
g += S("M80,94 C85,91 90,91 95,93", "#2E241E", 2.6, .9) + S("M105,93 C110,91 115,91 120,94", "#2E241E", 2.6, .9)
g += nose(115, "#C8907A")
NEW["breitner"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#9A5A50"))

# --- Adriaen Thomasz Key (imagined portrait: no reliable likeness survives): an Antwerp painter of
# the 1570s in a flat black cap, a small white ruff, a short brown beard, a dark doublet.
g = P(SH, "#2A2624")
g += P(NECK, "#E2BE9C")
g += P(blob(100, 148, 22, 7, 2501, .18, 16), "#F4F0E8")
g += P(FACE, "#E6C2A0")
g += P("M72,124 C76,142 88,152 100,152 C112,152 124,142 128,124 C122,132 112,136 100,136 C88,136 78,132 72,124Z", "#6A4A30")
g += P("M86,129 C92,124 100,126 100,127 C100,126 108,124 114,129 C108,132 104,131 100,131 C96,131 92,132 86,129Z", "#6A4A30")
g += P("M70,90 C70,74 82,66 100,66 C118,66 130,74 130,90 C120,84 110,82 100,82 C90,82 80,84 70,90Z", "#6A4A30")
g += P("M60,74 C62,58 80,50 100,50 C120,50 138,58 140,74 C126,80 74,80 60,74Z", "#1C1A1A")
g += S("M80,94 C85,91 90,91 95,93", "#5A3E28", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#5A3E28", 2.4, .9)
g += nose(116, "#C8907A")
NEW["key"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(137, "#A05A50"))

# --- Adriaen Coorte (imagined portrait: no likeness survives, and little is known of his life): a
# Middelburg painter of the 1690s in a long brown curled wig, white cravat and plain dark coat.
g = P(SH, "#3A3430")
g += P("M56,140 C46,112 52,80 70,66 L130,66 C148,80 154,112 144,140 C150,158 138,170 124,168 C126,140 124,100 100,96 C76,100 74,140 76,168 C62,170 50,158 56,140Z", "#7A5434")
for (x,y,sd) in [(62,120,2601),(60,146,2602),(138,120,2603),(140,146,2604)]:
    g += P(blob(x, y, 9, 12, sd, .25, 9), "#7A5434")
g += P(NECK, "#E8C4A4")
g += P("M90,150 C96,146 104,146 110,150 L108,172 C104,176 96,176 92,172Z", "#F4F0E8")
g += P(FACE, "#ECC8A8")
g += P("M68,92 C66,70 80,58 100,58 C120,58 134,70 132,92 C124,80 112,74 100,74 C88,74 76,80 68,92Z", "#7A5434")
g += S("M80,94 C85,91 90,91 95,93", "#6A4A30", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#6A4A30", 2.2, .9)
g += nose(116, "#CC9478")
NEW["coorte"] = (g, eyes(104, s=2.4, c="#3A3028"), mouth(134, "#B0645C"))

# --- Adriaen van de Venne: after his self-portrait engraved by Wenceslaus Hollar: curly brown hair swept
# back from a high forehead, upturned moustache and pointed goatee, falling white collar, dark cloak.
g = P(SH, "#2A2624")
g += P(NECK, "#E2BE9C")
g += P("M66,150 C76,142 90,144 100,150 C110,144 124,142 134,150 L126,168 C116,164 108,160 100,158 C92,160 84,164 74,168Z", "#F4F0E8")
g += P(FACE, "#E6C2A0")
for (x,y,sd) in [(70,88,2701),(66,104,2702),(130,88,2703),(134,104,2704),(82,60,2705),(118,60,2706),(100,54,2707)]:
    g += P(blob(x, y, 10, 11, sd, .3, 9), "#6A4A30")
g += P("M68,92 C64,66 82,52 100,52 C118,52 136,66 132,92 C126,80 116,72 108,70 C102,74 96,74 90,70 C82,74 72,80 68,92Z", "#6A4A30")
g += S("M80,94 C85,91 90,91 95,93", "#5A3E28", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#5A3E28", 2.4, .9)
g += P("M84,128 C90,122 98,125 100,127 C102,125 110,122 116,128 C110,126 104,129 100,130 C96,129 90,126 84,128Z", "#5A3E28")
g += P("M94,138 C96,150 100,158 100,158 C100,158 104,150 106,138 C102,141 98,141 94,138Z", "#5A3E28")
g += nose(116, "#C8907A")
NEW["vandevenne"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#A06058"))

# --- Gerrit Berckheyde: after the portrait by his brother Job Berckheyde (Frans Hals Museum): long dark
# wavy hair to the shoulders, clean-shaven, a broad flat white collar with tassels, dark coat.
g = P(SH, "#22201E")
g += P("M58,134 C48,108 54,80 70,66 L130,66 C146,80 152,108 142,134 C148,152 138,162 126,160 C128,136 126,100 100,96 C74,100 72,136 74,160 C62,162 52,152 58,134Z", "#3A2C22")
for (x,y,sd) in [(62,122,2801),(60,146,2802),(138,122,2803),(140,146,2804)]:
    g += P(blob(x, y, 9, 12, sd, .3, 9), "#3A2C22")
g += P(NECK, "#E6C0A0")
g += P("M56,156 C72,146 128,146 144,156 L138,176 C120,170 80,170 62,176Z", "#F4F0E8")
g += S("M100,160 L100,172", "#C8C0B0", 2.0, .9)
g += P(FACE, "#EAC6A6")
g += P("M68,92 C66,70 80,58 100,58 C120,58 134,70 132,92 C124,78 112,72 100,72 C88,72 76,78 68,92Z", "#3A2C22")
g += S("M80,94 C85,91 90,91 95,93", "#3A2C22", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#3A2C22", 2.4, .9)
g += nose(116, "#CC9478")
NEW["berckheyde"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#B0645C"))

# --- Gabriel Metsu: after his self-portrait with his wife (c. 1661): broad black hat, long brown hair,
# thin moustache, a laughing face, brown coat with a small white collar.
g = P(SH, "#6A4A32")
g += P("M60,132 C52,110 58,88 70,76 L130,76 C142,88 148,110 140,132 C144,148 134,156 124,154 C126,134 124,104 100,100 C76,104 74,134 76,154 C66,156 56,148 60,132Z", "#5A3C26")
g += P(NECK, "#E6C0A0")
g += P("M84,150 C92,146 108,146 116,150 L112,162 C104,158 96,158 88,162Z", "#F4F0E8")
g += P(FACE, "#EAC4A2")
g += E(82, 118, 6, 3.5, "#E0907A") + E(118, 118, 6, 3.5, "#E0907A")
g += P("M50,78 C62,68 82,64 100,64 C118,64 138,68 150,78 C136,86 118,84 100,84 C82,84 64,86 50,78Z", "#1A1818")
g += P("M70,74 C68,52 84,44 100,44 C118,44 134,52 130,74 C112,78 88,78 70,74Z", "#222020")
g += S("M80,94 C85,91 90,91 95,93", "#4A3220", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#4A3220", 2.4, .9)
g += S("M88,128 C93,126 98,127 100,128 C102,127 107,126 112,128", "#4A3220", 2.0, .9)
g += nose(116, "#CC9478")
NEW["metsu"] = (g, eyes(104, s=2.3, c="#2A2420"), mouth(135, "#B05A50"))

# --- Pieter Saenredam: after Jacob van Campen's drawing of him (1628): short tousled brown hair,
# clean-shaven, a pleated white ruff, plain dark doublet.
g = P(SH, "#3A3430")
g += P(NECK, "#E4BE9E")
g += P(blob(100, 150, 30, 9, 2901, .2, 18), "#F4F0E8")
g += S("M76,150 C88,146 112,146 124,150", "#D8D0C0", 1.6, .8)
g += P(FACE, "#E8C4A4")
g += P("M68,96 C62,70 78,56 100,56 C122,56 138,70 132,96 C128,84 118,76 108,74 C100,78 90,76 84,74 C76,80 70,88 68,96Z", "#7A5A3A")
for (x,y,sd) in [(76,66,2902),(96,58,2903),(116,62,2904),(130,80,2905)]:
    g += P(blob(x, y, 9, 8, sd, .35, 9), "#7A5A3A")
g += S("M80,94 C85,91 90,91 95,93", "#5A4028", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#5A4028", 2.2, .9)
g += nose(116, "#C8907A")
NEW["saenredam"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#A86058"))

# --- Joachim Beuckelaer: after his portrait in Hondius's 1610 series of Netherlandish painters (Rijksmuseum
# RP-P-1907-353): balding, short dark hair, long pointed beard and moustache, small white collar.
g = P(SH, "#2E2A28")
g += P(NECK, "#DDB894")
g += P("M86,150 C94,146 106,146 114,150 L110,160 C104,156 96,156 90,160Z", "#F4F0E8")
g += P(FACE, "#E0BA98")
g += P(blob(71, 98, 5, 12, 2911, .25, 9), "#3A2E26") + P(blob(129, 98, 5, 12, 2912, .25, 9), "#3A2E26")
g += P("M72,122 C76,140 90,148 100,174 C110,148 124,140 128,122 C120,132 110,136 100,136 C90,136 80,132 72,122Z", "#4A3A30")
g += P("M84,129 C90,123 100,125 100,127 C100,125 110,123 116,129 C110,132 104,131 100,131 C96,131 90,132 84,129Z", "#4A3A30")
g += S("M80,94 C85,90 90,90 95,93", "#3A2E26", 2.4, .9) + S("M105,93 C110,90 115,90 120,94", "#3A2E26", 2.4, .9)
g += S("M84,80 C92,78 108,78 116,80", "#C8A080", 1.4, .5)
g += nose(116, "#C08A70")
NEW["beuckelaer"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(137, "#9A5850"))

# --- Bartholomeus van der Helst: after his self-portrait (1667, Rijksmuseum): long grey-brown hair, thin
# moustache, a smiling face, loose white cravat, warm brown robe.
g = P(SH, "#6A3E2A")
g += P("M56,138 C46,110 52,80 70,66 L130,66 C148,80 154,110 144,138 C150,158 138,168 124,166 C126,138 124,100 100,96 C76,100 74,138 76,166 C62,168 50,158 56,138Z", "#8A7A68")
for (x,y,sd) in [(58,124,3001),(56,150,3002),(142,124,3003),(144,150,3004)]:
    g += P(blob(x, y, 9, 13, sd, .3, 9), "#8A7A68")
g += P(NECK, "#E2BC9A")
g += P("M90,148 C96,144 104,144 110,148 L114,170 C106,174 94,174 86,170Z", "#F2ECDE")
g += P(FACE, "#E8C0A0")
g += E(82, 118, 6, 3.5, "#E0907A") + E(118, 118, 6, 3.5, "#E0907A")
g += P("M68,92 C66,70 80,58 100,58 C120,58 134,70 132,92 C124,80 112,74 100,74 C88,74 76,80 68,92Z", "#8A7A68")
g += S("M80,94 C85,91 90,91 95,93", "#6A5A4A", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#6A5A4A", 2.2, .9)
g += S("M88,128 C93,126 98,127 100,128 C102,127 107,126 112,128", "#6A5A4A", 1.8, .9)
g += nose(116, "#C8907A")
NEW["vanderhelst"] = (g, eyes(104, s=2.3, c="#2A2420"), mouth(135, "#B05A50"))

# --- Pieter de Hooch: after the portrait of a young man in the Rijksmuseum (SK-A-181) that may be his
# self-portrait: shoulder-length brown hair parted in the middle, clean-shaven, square white collar, black coat.
g = P(SH, "#1E1C1C")
g += P("M62,132 C54,108 58,82 72,68 L128,68 C142,82 146,108 138,132 C142,148 132,154 122,152 C124,132 122,102 100,98 C78,102 76,132 78,152 C68,154 58,148 62,132Z", "#5A3C26")
g += P(NECK, "#E4BE9C")
g += P("M66,152 L100,146 L134,152 L128,170 L100,164 L72,170Z", "#F4F0E8")
g += S("M100,164 L100,174", "#C8C0B0", 2.2, .9)
g += P(FACE, "#E8C4A2")
g += P("M70,94 C66,70 82,58 100,58 C118,58 134,70 130,94 C126,80 112,72 100,70 C88,72 74,80 70,94Z", "#5A3C26")
g += S("M80,94 C85,91 90,91 95,93", "#4A3220", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#4A3220", 2.2, .9)
g += nose(116, "#C8907A")
NEW["dehooch"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#A86058"))

# --- Melchior d'Hondecoeter: after his portrait drawing for Houbraken's Schouwburg (Rijksmuseum
# RP-T-1897-A-3432): a long light-brown curled wig, an older face, a loose white cravat; grey-blue coat.
g = P(SH, "#4A5866")
g += P("M54,140 C44,110 50,78 68,64 L132,64 C150,78 156,110 146,140 C152,160 140,172 126,170 C128,140 126,100 100,96 C74,100 72,140 74,170 C60,172 48,160 54,140Z", "#9A7656")
for (x,y,sd) in [(58,112,3101),(56,138,3102),(60,162,3103),(142,112,3104),(144,138,3105),(140,162,3106)]:
    g += P(blob(x, y, 10, 11, sd, .3, 9), "#9A7656")
g += P(NECK, "#E6C2A2")
g += P(blob(100, 160, 12, 12, 3107, .3, 12), "#F4F0E8")
g += P(FACE, "#EAC6A6")
g += P("M66,92 C64,68 80,56 100,56 C120,56 136,68 134,92 C124,78 112,72 100,72 C88,72 76,78 66,92Z", "#9A7656")
g += S("M80,94 C85,91 90,91 95,93", "#9A7656", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#9A7656", 2.2, .9)
g += nose(116, "#CC9478")
NEW["hondecoeter"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#B0645C"))

# --- Jozef Israels: after studio photographs of him in old age (e.g. Rijksmuseum RP-F-00-20): balding,
# white hair at the sides, full white beard and moustache, dark suit.
g = P(SH, "#2A2826")
g += P(NECK, "#E2BC9C")
g += P("M90,146 L100,156 L110,146 L108,162 L92,162Z", "#F4F0E8")
g += P(FACE, "#E6C0A0")
g += P(blob(72, 96, 7, 14, 3201, .3, 9), "#E8E4DC") + P(blob(128, 96, 7, 14, 3202, .3, 9), "#E8E4DC")
g += P("M70,118 C72,144 86,158 100,160 C114,158 128,144 130,118 C122,130 110,134 100,134 C90,134 78,130 70,118Z", "#EEEAE2")
g += P("M84,128 C90,122 100,125 100,127 C100,125 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#E8E4DC")
g += S("M80,94 C85,91 90,91 95,93", "#C8C0B4", 2.6, .9) + S("M105,93 C110,91 115,91 120,94", "#C8C0B4", 2.6, .9)
g += nose(116, "#C8907A")
NEW["israels"] = (g, eyes(104, s=2.3, c="#2A2420"), mouth(137, "#A06058"))

# --- Gerard ter Borch: after his self-portrait (Mauritshuis) and later prints after it: long dark curly
# hair, thin moustache, a white cravat, black coat.
g = P(SH, "#1E1C1C")
g += P("M58,136 C48,110 54,80 70,66 L130,66 C146,80 152,110 142,136 C148,156 136,166 124,164 C126,136 124,100 100,96 C76,100 74,136 76,164 C64,166 52,156 58,136Z", "#2E2620")
for (x,y,sd) in [(60,118,3301),(58,144,3302),(140,118,3303),(142,144,3304)]:
    g += P(blob(x, y, 9, 12, sd, .3, 9), "#2E2620")
g += P(NECK, "#E4BE9E")
g += P("M90,148 C96,144 104,144 110,148 L106,168 C102,170 98,170 94,168Z", "#F4F0E8")
g += P(FACE, "#E8C2A0")
g += P("M68,92 C66,70 80,58 100,58 C120,58 134,70 132,92 C124,80 112,74 100,74 C88,74 76,80 68,92Z", "#2E2620")
g += S("M80,94 C85,91 90,91 95,93", "#2E2620", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#2E2620", 2.4, .9)
g += S("M88,128 C93,125 98,126 100,127 C102,126 107,125 112,128", "#2E2620", 2.0, .9)
g += nose(116, "#C8907A")
NEW["terborch"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(135, "#A86058"))

# --- Adriaan de Lelie: after a portrait drawing of him (Rijksmuseum RP-T-00-3160): an older, round face,
# white powdered hair rolled at the sides, white neckcloth, dark coat.
g = P(SH, "#3A3A44")
g += P(NECK, "#E6C2A4")
g += P("M88,146 C94,142 106,142 112,146 L110,166 C104,170 96,170 90,166Z", "#F4F0E8")
g += P("M64,118 C62,140 76,150 100,150 C124,150 138,140 136,118 C138,96 130,76 100,74 C70,76 62,96 64,118Z", "#ECC8A8")
g += E(82, 120, 6, 3.5, "#E0907A") + E(118, 120, 6, 3.5, "#E0907A")
g += P("M66,96 C64,70 80,56 100,56 C120,56 136,70 134,96 C126,82 114,76 100,76 C86,76 74,82 66,96Z", "#ECEAE4")
g += P(blob(66, 104, 7, 9, 3401, .2, 9), "#ECEAE4") + P(blob(134, 104, 7, 9, 3402, .2, 9), "#ECEAE4")
g += S("M80,96 C85,93 90,93 95,95", "#B8A898", 2.2, .9) + S("M105,95 C110,93 115,93 120,96", "#B8A898", 2.2, .9)
g += nose(118, "#CC9478")
NEW["delelie"] = (g, eyes(106, s=2.3, c="#2A2420"), mouth(136, "#B0645C"))

# --- Frans Post: after Frans Hals's portrait of him (Worcester Art Museum; engraved, Rijksmuseum RP-P-OB-60):
# a tall black hat, long curly brown hair, small moustache and tuft, white collar, black coat.
g = P(SH, "#1E1C1C")
g += P("M60,134 C52,110 58,86 70,74 L130,74 C142,86 148,110 140,134 C144,150 134,158 124,156 C126,134 124,104 100,100 C76,104 74,134 76,156 C66,158 56,150 60,134Z", "#5A4030")
for (x,y,sd) in [(62,120,3501),(60,142,3502),(138,120,3503),(140,142,3504)]:
    g += P(blob(x, y, 8, 11, sd, .3, 9), "#5A4030")
g += P(NECK, "#E2BC9A")
g += P("M70,150 C82,144 118,144 130,150 L124,164 C112,160 88,160 76,164Z", "#F4F0E8")
g += P(FACE, "#E6C09E")
g += P("M50,80 C64,72 84,70 100,70 C116,70 136,72 150,80 C136,88 116,86 100,86 C84,86 64,88 50,80Z", "#1A1818")
g += P("M70,78 L74,40 C86,34 114,34 126,40 L130,78 C112,82 88,82 70,78Z", "#222020")
g += S("M80,96 C85,93 90,93 95,95", "#4A3424", 2.4, .9) + S("M105,95 C110,93 115,93 120,96", "#4A3424", 2.4, .9)
g += P("M88,129 C94,125 100,126 100,127 C100,126 106,125 112,129 C106,128 104,129 100,130 C96,129 94,128 88,129Z", "#5A4030")
g += P("M97,139 C99,145 101,145 103,139Z", "#5A4030")
g += nose(118, "#C8907A")
NEW["post"] = (g, eyes(106, s=2.4, c="#2A2420"), mouth(135, "#A06058"))

# --- Adam van Vianen: after the engraved portrait by Theodor Matham after Jan van Bijlert (Rijksmuseum
# RP-P-OB-47): short dark hair, full greying beard and moustache, a big millstone ruff, dark gown.
g = P(SH, "#3A3430")
g += P(NECK, "#DEB896")
g += P(blob(100, 160, 44, 14, 3601, .15, 22), "#F4F0E8")
g += S("M64,152 C80,146 120,146 136,152", "#D8D0C0", 1.6, .8) + S("M68,158 C84,152 116,152 132,158", "#D8D0C0", 1.4, .7)
g += P(FACE, "#E2BC9A")
g += P("M70,118 C72,138 86,150 100,152 C114,150 128,138 130,118 C122,128 110,134 100,134 C90,134 78,128 70,118Z", "#5A4C44")
g += P("M84,128 C90,122 100,125 100,127 C100,125 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#5A4C44")
g += P("M68,96 C64,70 80,60 100,60 C120,60 136,70 132,96 C126,82 114,76 100,76 C86,76 74,82 68,96Z", "#2E2824")
g += S("M80,94 C85,91 90,91 95,93", "#2E2824", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#2E2824", 2.4, .9)
g += nose(116, "#C08A70")
NEW["vanvianen"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#9A5850"))

# --- Joseph Paelinck: after lithographed portraits of him (Rijksmuseum RP-P-OB-40): curly dark hair
# swept forward, long sideburns, a high white collar and cravat, dark coat (1820s).
g = P(SH, "#2A2C34")
g += P(NECK, "#E6C2A2")
g += P("M84,144 L96,140 L100,156 L104,140 L116,144 L112,164 C104,168 96,168 88,164Z", "#F4F0E8")
g += P(FACE, "#EAC6A6")
g += P(blob(70, 110, 5, 14, 3701, .2, 9), "#3A2C22") + P(blob(130, 110, 5, 14, 3702, .2, 9), "#3A2C22")
g += P("M66,96 C62,70 80,56 100,56 C120,56 138,70 134,96 C128,84 118,80 108,82 C100,76 90,78 82,82 C76,84 70,90 66,96Z", "#3A2C22")
for (x,y,sd) in [(78,66,3703),(96,60,3704),(116,64,3705),(86,80,3706)]:
    g += P(blob(x, y, 8, 7, sd, .35, 9), "#3A2C22")
g += S("M80,96 C85,93 90,93 95,95", "#3A2C22", 2.2, .9) + S("M105,95 C110,93 115,93 120,96", "#3A2C22", 2.2, .9)
g += nose(118, "#CC9478")
NEW["paelinck"] = (g, eyes(106, s=2.3, c="#2A2420"), mouth(135, "#B0645C"))

# --- Johan Gregor van der Schardt: after his own painted terracotta self-portrait bust (Rijksmuseum
# BK-2000-17): short dark hair receding at the temples, full dark-grey beard, bare shoulders all'antica.
g = P(SH, "#E0B896")
g += P(NECK, "#E0B896")
g += P(FACE, "#E6C0A0")
g += P("M70,116 C72,140 86,154 100,156 C114,154 128,140 130,116 C122,128 110,134 100,134 C90,134 78,128 70,116Z", "#4A4644")
g += P("M84,128 C90,122 100,125 100,127 C100,125 110,122 116,128 C110,132 104,131 100,131 C96,131 90,132 84,128Z", "#4A4644")
g += P("M68,98 C64,72 80,60 100,60 C120,60 136,72 132,98 C128,86 122,80 114,78 C110,74 90,74 86,78 C78,80 72,86 68,98Z", "#3A3634")
g += S("M80,94 C85,91 90,91 95,93", "#3A3634", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#3A3634", 2.4, .9)
g += nose(116, "#C8907A")
NEW["schardt"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#B05A50"))

# --- Godfried Schalcken: after Pieter Schenk's mezzotint of his self-portrait (Rijksmuseum RP-P-1907-1370)
# and Jacob Houbraken's drawing (RP-T-1939-82): a full light-brown curled periwig, a smooth young face,
# a faint smile, a lace cravat, a deep red cloak.
g = P(SH, "#7A2E2A")
g += P("M52,142 C42,108 50,74 70,60 L130,60 C150,74 158,108 148,142 C154,164 140,176 126,172 C128,140 126,100 100,96 C74,100 72,140 74,172 C60,176 46,164 52,142Z", "#B08A5E")
for (x,y,sd) in [(56,108,3201),(52,132,3202),(56,156,3203),(64,174,3208),(144,108,3204),(148,132,3205),(144,156,3206),(136,174,3209)]:
    g += P(blob(x, y, 11, 12, sd, .3, 9), "#B08A5E")
g += P(NECK, "#EED0B4")
g += P(blob(100, 162, 13, 11, 3207, .3, 12), "#F6F2EA")
g += P(FACE, "#F0D2B8")
g += P("M66,92 C62,64 80,52 100,52 C120,52 138,64 134,92 C126,76 114,70 100,70 C86,70 74,76 66,92Z", "#B08A5E")
g += S("M80,94 C85,91 90,91 95,93", "#8A6A48", 2.0, .9) + S("M105,93 C110,91 115,91 120,94", "#8A6A48", 2.0, .9)
g += nose(116, "#D49C84")
NEW["schalcken"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#B8645C"))

# --- Willem van de Velde the Elder: IMAGINED (no portrait of the Elder found; the Rijksmuseum's
# "Portret van Willem van de Velde" prints show his son). Dutch 1650s dress: broad black hat,
# shoulder-length hair, moustache and small chin tuft, plain white falling collar, dark coat.
g = P(SH, "#33302E")
g += P("M66,96 C60,118 62,140 70,150 L80,150 C76,130 76,112 80,98Z", "#6A4A30") + P("M134,96 C140,118 138,140 130,150 L120,150 C124,130 124,112 120,98Z", "#6A4A30")
g += P(NECK, "#E2BC9C")
g += P("M66,156 C80,150 120,150 134,156 L128,176 C112,170 88,170 72,176Z", "#F4F0E8")
g += P(FACE, "#E6C2A2")
g += P("M44,74 C60,66 140,66 156,74 C150,80 128,82 100,82 C72,82 50,80 44,74Z", "#22201E")
g += P("M70,74 C70,50 84,40 100,40 C116,40 130,50 130,74Z", "#22201E")
g += S("M80,94 C85,91 90,91 95,93", "#5A3E28", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#5A3E28", 2.2, .9)
g += nose(116, "#C8907A")
g += P("M86,128 C92,124 100,126 100,127 C100,126 108,124 114,128 C108,131 104,130 100,130 C96,130 92,131 86,128Z", "#6A4A30")
g += P(blob(100, 146, 4, 5, 3301, .2, 8), "#6A4A30")
NEW["vandevelde"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#B0645C"))

# --- Rombout Verhulst: IMAGINED (no portrait of him in the Rijksmuseum, only photographs of his
# tombs). A Flemish sculptor of the 1670s: long dark-brown hair, thin moustache, plain white band,
# a dark coat with a clay-grey smudge of the workshop.
g = P(SH, "#2E3236")
g += P(blob(84, 178, 8, 4, 3401, .3, 8), "#B8A890")
g += P("M56,140 C46,110 54,76 72,62 L128,62 C146,76 154,110 144,140 C148,160 136,170 124,168 C126,140 124,100 100,96 C76,100 74,140 76,168 C64,170 52,160 56,140Z", "#4A3426")
g += P(NECK, "#E4BE9C")
g += P("M84,158 L116,158 L112,174 L88,174Z", "#F4F0E8")
g += P(FACE, "#E8C4A2")
g += P("M66,92 C62,66 80,54 100,54 C120,54 138,66 134,92 C126,78 114,72 100,72 C86,72 74,78 66,92Z", "#4A3426")
g += S("M80,94 C85,91 90,91 95,93", "#3A2A1E", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#3A2A1E", 2.2, .9)
g += nose(116, "#C8907A")
g += S("M87,129 C93,125 100,126 100,128 C100,126 107,125 113,129", "#3A2A1E", 3.0, .95)
NEW["verhulst"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#B0645C"))

# --- Johannes Verspronck: IMAGINED (no portrait of him found; the Rijksmuseum prints of a
# "Geeraert Verspronck" show an older namesake). A Haarlem portraitist of the 1640s: short
# reddish-brown hair, upturned moustache and small beard, wide flat white collar, black doublet.
g = P(SH, "#26262A")
g += P("M60,156 C78,148 122,148 140,156 C134,172 116,178 100,178 C84,178 66,172 60,156Z", "#F6F2EA")
g += P(NECK, "#E8C4A4")
g += P(FACE, "#ECC8A8")
g += P("M66,96 C62,68 80,56 100,56 C120,56 138,68 134,96 C130,84 124,78 116,76 C110,72 90,72 84,76 C76,78 70,84 66,96Z", "#7A4A2E")
g += P("M66,96 C64,104 64,112 68,118 L72,98Z", "#7A4A2E") + P("M134,96 C136,104 136,112 132,118 L128,98Z", "#7A4A2E")
g += S("M80,94 C85,91 90,91 95,93", "#6A3E26", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#6A3E26", 2.2, .9)
g += nose(116, "#CC9478")
g += S("M84,126 C90,124 96,126 100,128 C104,126 110,124 116,126 C118,122 120,121 122,122", "#6A3E26", 2.6, .95)
g += S("M84,126 C82,122 80,121 78,122", "#6A3E26", 2.6, .95)
g += P(blob(100, 146, 5, 6, 3501, .2, 8), "#6A3E26")
NEW["verspronck"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#B0645C"))

# --- Willem Claesz Heda: IMAGINED (no portrait of him found). A Haarlem still-life painter of the
# 1630s: short greying brown hair, pointed beard and moustache, white millstone ruff, black doublet.
g = P(SH, "#24232A")
g += P(NECK, "#E6C2A2")
g += P(FACE, "#EAC6A6")
g += P("M84,128 C90,124 100,126 100,127 C100,126 110,124 116,128 C112,146 106,156 100,158 C94,156 88,146 84,128Z", "#7A6A5A")
for (x,sd) in [(70,3601),(85,3602),(100,3603),(115,3604),(130,3605)]:
    g += P(blob(x, 160, 11, 8, sd, .25, 10), "#F6F2EA")
g += P("M66,94 C62,68 80,56 100,56 C120,56 138,68 134,94 C128,80 116,74 100,74 C84,74 72,80 66,94Z", "#7A6A5A")
g += S("M80,94 C85,91 90,91 95,93", "#5A4A3A", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#5A4A3A", 2.2, .9)
g += nose(116, "#CC9478")
NEW["heda"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(134, "#B0645C"))

# --- Aelbert Cuyp: after Nicolas Maurin's lithograph portrait (Rijksmuseum RP-P-OB-40.629), a
# 19th-century likeness: long straight brown hair parted in the middle, thin moustache, white lace
# collar over a dark cloak. Treated like Hals: likeness known only through later copies.
g = P(SH, "#2C2826")
g += P("M58,140 C48,112 54,80 72,64 L128,64 C146,80 152,112 142,140 C140,150 132,154 124,152 C126,130 124,100 100,96 C76,100 74,130 76,152 C68,154 60,150 58,140Z", "#5A3E2A")
g += P(NECK, "#E4C0A0")
g += P("M64,156 C80,148 120,148 136,156 L128,174 C112,166 88,166 72,174Z", "#F4F0E8")
g += P(FACE, "#E8C4A2")
g += P("M66,96 C62,70 80,56 100,56 C120,56 138,70 134,96 C128,82 114,74 100,72 C86,74 72,82 66,96Z", "#5A3E2A")
g += S("M80,94 C85,91 90,91 95,93", "#4A3220", 2.2, .9) + S("M105,93 C110,91 115,91 120,94", "#4A3220", 2.2, .9)
g += nose(116, "#C8907A")
g += S("M88,128 C94,125 100,126 100,127 C100,126 106,125 112,128", "#4A3220", 2.4, .9)
NEW["cuyp"] = (g, eyes(104, s=2.4, c="#2A2420"), mouth(136, "#B0645C"))

# --- Lucas van Leyden: Andries Jacobsz. Stock's engraving after Lucas's own painted self-portrait
# (Rijksmuseum RP-P-H-H-1250). Young and beardless; big soft black beret pulled down on one side;
# straight brown hair to the jaw; dark coat over a white shirt edge.
g = P(SH, "#1E1C1E") + P("M86,150 Q100,156 114,150 L112,144 Q100,150 88,144Z", "#F2EEE4") + P(NECK, "#EBC8A8")
g += P(blob(72, 116, 9, 24, 351, .14, 8), "#6A4A2E") + P(blob(128, 116, 9, 24, 352, .14, 8), "#6A4A2E")
g += P(FACE, "#EECDB0")
g += P("M66,98 C64,78 82,66 100,66 C118,66 136,78 134,98 C126,88 114,84 100,84 C86,84 74,88 66,98Z", "#6A4A2E")
# the beret: wide, soft, black, tipped low over the right brow
g += P("M62,90 C58,70 76,56 102,54 C128,52 146,64 144,84 C136,80 126,78 112,79 C94,80 78,84 62,90Z", "#141214")
g += P(blob(116, 60, 16, 7, 353, .2, 7), "#141214")
g += E(85, 118, 5, 3.4, "#E4A48E") + E(115, 118, 5, 3.4, "#E4A48E")
g += nose(116, "#C89478")
NEW["lucas"] = (g, eyes(104, s=2.5, c="#2A2220"), mouth(132, "#B85A52"))

# --- Jacob Cornelisz van Oostsanen: the Rijksmuseum portrait (SK-A-1405), workshop copy of his lost
# self-portrait, 1533. Clean-shaven, lined older face; a huge soft black beret pulled wide over the
# brow; dark hair under it; black coat with a broad dark fur collar, white shirt at the throat.
g = P(SH, "#1A1818") + P("M58,160 C66,146 84,144 94,150 L92,186 L60,186Z", "#2E2620") + P("M142,160 C134,146 116,144 106,150 L108,186 L140,186Z", "#2E2620")
g += P("M94,150 L100,166 L106,150 L103,146 L97,146Z", "#F0ECE2") + P(NECK, "#DDB094")
g += P(blob(72, 112, 7, 16, 361, .14, 8), "#3A2C22") + P(blob(128, 112, 7, 16, 362, .14, 8), "#3A2C22")
g += P(FACE, "#E6B898")
g += S("M80,88 C86,86 92,86 96,88", "#3A2C22", 2.2, .85) + S("M104,88 C108,86 114,86 120,88", "#3A2C22", 2.2, .85)
g += S("M78,96 C82,94 86,94 90,96", "#B9876C", 1.2, .6) + S("M110,96 C114,94 118,94 122,96", "#B9876C", 1.2, .6)
g += S("M84,128 C88,132 92,134 96,134", "#B9876C", 1.2, .55) + S("M116,128 C112,132 108,134 104,134", "#B9876C", 1.2, .55)
# the beret: very wide and soft, sitting low over the brow
g += P("M50,86 C44,58 70,40 102,40 C134,40 158,56 152,84 C144,80 128,76 112,78 C94,76 70,78 50,86Z", "#141214")
g += P(blob(88, 46, 20, 9, 363, .2, 7), "#141214") + P(blob(66, 70, 12, 14, 364, .2, 7), "#141214")
g += nose(116, "#C48A6C")
NEW["jacobcornelisz"] = (g, eyes(104, s=2.4, c="#4A5048"), mouth(132, "#B86A5E"))

# --- Jan van Scorel: Lampsonius portrait print attributed to Johannes Wierix, 1572 (Rijksmuseum
# RP-P-1907-610), after Antonis Mor's portrait. Older, clean-shaven, long face; a flat cleric's cap
# (he was a canon) over a close coif framing the face and tied under the chin; wide fur collar.
g = P(SH, "#3A3430") + P("M56,166 C62,146 80,142 96,152 L96,186 L58,186Z", "#8A6A48") + P("M144,166 C138,146 120,142 104,152 L104,186 L142,186Z", "#8A6A48")
g += P(NECK, "#DDB094")
g += P("M64,104 C62,74 80,58 100,58 C120,58 138,74 136,104 C136,128 124,146 100,148 C76,146 64,128 64,104Z", "#D9D2C4")
g += P(FACE, "#E6BC9C")
g += S("M80,90 C85,88 91,88 95,90", "#5A4636", 2.0, .8) + S("M105,90 C109,88 115,88 120,90", "#5A4636", 2.0, .8)
g += S("M84,128 C88,132 92,134 96,134", "#B9876C", 1.2, .5) + S("M116,128 C112,132 108,134 104,134", "#B9876C", 1.2, .5)
# the flat cap
g += P("M60,72 C62,56 80,48 100,48 C120,48 138,56 140,72 C128,68 114,66 100,66 C86,66 72,68 60,72Z", "#2A2626")
g += P("M70,66 C72,58 86,54 100,54 C114,54 128,58 130,66 C120,70 80,70 70,66Z", "#3A3434")
g += nose(116, "#C48A6C")
NEW["scorel"] = (g, eyes(104, s=2.4, c="#3A3430"), mouth(132, "#B06A5E"))

# --- Dirck Hals: IMAGINED PORTRAIT. No likeness is known (no portrait in the Rijksmuseum's
# collection data). Drawn unlike his brother Frans on purpose. Period dress of a Haarlem merry-company painter of the 1620s: broad low hat
# with a pale plume, red doublet; hat tipped to one side, shoulder-length wavy brown hair, small moustache, wide falling lace collar.
g = P(SH, "#8A3A2C")
g += P(blob(70, 118, 10, 26, 371, .16, 8), "#7A5434") + P(blob(130, 118, 10, 26, 372, .16, 8), "#7A5434")
g += P(NECK, "#E2BC9C")
g += P("M60,152 C74,142 126,142 140,152 L134,172 C116,162 84,162 66,172Z", "#F4F0E8")
g += P(FACE, "#EAC6A6")
g += P("M68,94 C66,76 82,64 100,64 C118,64 134,76 132,94 C124,84 112,80 100,80 C88,80 76,84 68,94Z", "#7A5434")
# broad hat, brim tipped down on the left
g += P("M40,82 C54,66 82,60 104,60 C128,60 150,66 160,76 C146,84 122,82 100,82 C78,82 58,88 40,82Z", "#1E1C1C")
g += P("M72,68 C72,52 86,46 104,46 C122,46 134,54 132,68 C116,72 88,72 72,68Z", "#262222")
g += P("M118,54 C132,40 150,38 160,46 C150,48 138,54 128,62Z", "#E8DCC0")
g += S("M80,94 C85,91 90,91 95,93", "#6A4A30", 2.3, .9) + S("M105,93 C110,91 115,91 120,94", "#6A4A30", 2.3, .9)
g += P("M88,129 C94,125 100,127 100,128 C100,127 106,125 112,129 C106,128 103,129 100,130 C97,129 94,128 88,129Z", "#6A4A30")
g += nose(116, "#C8907A")
NEW["dirckhals"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(135, "#B0625A"))

# --- Floris Claesz van Dijck: Hendrick Hondius's engraved portrait, 1610 ("Florentius Dikius,
# Harlemens Pictor", Rijksmuseum RP-P-1940-502). Short curly greying hair, full pointed beard and
# moustache, a big millstone ruff, slashed light doublet.
g = P(SH, "#B8A88A") + S("M70,160 L70,184 M84,154 L84,186 M116,154 L116,186 M130,160 L130,184", "#8A7A60", 2.2, .7)
g += P(NECK, "#E2BA9A")
# millstone ruff
g += P("M52,150 C60,136 140,136 148,150 C152,160 136,170 100,170 C64,170 48,160 52,150Z", "#F4F0E8")
g += S("M60,152 C80,160 120,160 140,152 M66,146 C84,152 116,152 134,146", "#C8C0B0", 1.4, .7)
g += P(FACE, "#E8C0A0")
g += P("M70,90 C66,70 84,58 100,58 C118,58 134,70 130,90 C124,80 112,74 100,74 C88,74 76,80 70,90Z", "#7A6A5A")
g += P(blob(76, 76, 9, 8, 381, .3, 8), "#7A6A5A") + P(blob(124, 76, 9, 8, 382, .3, 8), "#7A6A5A") + P(blob(100, 64, 14, 7, 383, .3, 8), "#7A6A5A")
g += P("M78,124 C80,140 90,156 100,162 C110,156 120,140 122,124 C114,130 108,132 100,132 C92,132 86,130 78,124Z", "#8A7A68")
g += P("M86,128 C92,122 100,124 100,125 C100,124 108,122 114,128 C108,127 104,128 100,129 C96,128 92,127 86,128Z", "#6A5A4C")
g += S("M80,92 C85,89 90,89 95,91", "#5A4C40", 2.3, .9) + S("M105,91 C110,89 115,89 120,92", "#5A4C40", 2.3, .9)
g += nose(114, "#C8907A")
NEW["florisvandijck"] = (g, eyes(102, s=2.4, c="#2A2420"), mouth(133, "#A85A50"))

# --- Caesar van Everdingen: IMAGINED PORTRAIT. No likeness is known (no "Portret van Caesar van
# Everdingen" in the Rijksmuseum's collection data). Period dress of a classicist painter around
# 1650: bare-headed, long dark wavy hair to the shoulders, thin moustache and chin tuft, plain white
# falling band over a black coat.
g = P(SH, "#1E1C1E")
g += P(blob(68, 120, 12, 30, 391, .16, 8), "#3A2A20") + P(blob(132, 120, 12, 30, 392, .16, 8), "#3A2A20")
g += P(NECK, "#E0B898")
g += P("M78,150 L122,150 L128,172 L72,172Z", "#F4F0E8")
g += P(FACE, "#E8C2A2")
g += P("M66,96 C62,70 80,54 100,54 C120,54 138,70 134,96 C128,82 116,74 100,72 C84,74 72,82 66,96Z", "#3A2A20")
g += S("M80,94 C85,91 90,91 95,93", "#2E2018", 2.3, .9) + S("M105,93 C110,91 115,91 120,94", "#2E2018", 2.3, .9)
g += P("M88,128 C94,125 100,127 100,128 C100,127 106,125 112,128 C106,128 103,129 100,130 C97,129 94,128 88,128Z", "#3A2A20")
g += P("M97,140 C98,145 100,147 100,147 C100,147 102,145 103,140 C101,141 99,141 97,140Z", "#3A2A20")
g += nose(116, "#C8907A")
NEW["everdingen"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(134, "#B0625A"))

# --- Jan Both: Meyssens's engraved portrait after Abraham Willaerts, 1649 (Rijksmuseum
# RP-P-OB-61.246, "Iean Boot"). Full, fleshy face; thick wavy dark-brown hair to the shoulders;
# upturned moustache and a small chin tuft; plain square white collar over a buttoned dark doublet.
g = P(SH, "#24201E") + S("M100,160 L100,184", "#4A4440", 2, .6) + E(100, 166, 1.6, 1.6, "#8A7A60") + E(100, 176, 1.6, 1.6, "#8A7A60")
g += P(blob(64, 116, 14, 32, 401, .18, 8), "#4A3424") + P(blob(136, 116, 14, 32, 402, .18, 8), "#4A3424")
g += P(NECK, "#E0B898")
g += P("M70,150 C82,144 118,144 130,150 L126,164 L100,158 L74,164Z", "#F4F0E8")
g += P("M66,104 C64,82 78,62 100,62 C122,62 136,82 134,104 C134,128 122,148 100,150 C78,148 66,128 66,104Z", "#EAC2A0")
g += E(82, 120, 6, 3.6, "#E0A08A") + E(118, 120, 6, 3.6, "#E0A08A")
g += P("M64,98 C58,68 80,50 100,50 C122,50 144,68 136,98 C130,80 116,70 100,70 C84,70 70,80 64,98Z", "#4A3424")
g += P(blob(80, 60, 12, 8, 403, .3, 8), "#4A3424") + P(blob(120, 60, 12, 8, 404, .3, 8), "#4A3424")
g += S("M80,94 C85,91 90,91 95,93", "#3A2818", 2.3, .9) + S("M105,93 C110,91 115,91 120,94", "#3A2818", 2.3, .9)
g += P("M99,127 C94,125 88,126 84,124 C86,129 94,131 99,129Z", "#3A2818") + P("M101,127 C106,125 112,126 116,124 C114,129 106,131 101,129Z", "#3A2818")
g += P("M97,142 C98,146 100,148 100,148 C100,148 102,146 103,142 C101,143 99,143 97,142Z", "#3A2818")
g += nose(116, "#C8907A")
NEW["both"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(136, "#B0625A"))

# --- Jean Baptiste Vanmour: IMAGINED PORTRAIT. No likeness is known (none in the Rijksmuseum's
# collection data or on en.wikipedia). Dress of a French painter around 1720: clean-shaven, a long
# full-bottomed light-brown wig, white lace cravat, deep-red coat.
g = P(SH, "#8A2A24")
g += P(blob(64, 124, 16, 36, 411, .2, 8), "#A88A64") + P(blob(136, 124, 16, 36, 412, .2, 8), "#A88A64")
g += P(NECK, "#E8C4A4")
g += P("M90,148 L110,148 L114,176 C106,172 94,172 86,176Z", "#F4F0E8")
g += P(FACE, "#EECDAE")
g += P("M62,100 C56,66 80,46 100,46 C120,46 144,66 138,100 C132,80 118,68 100,68 C82,68 68,80 62,100Z", "#A88A64")
g += P(blob(76, 60, 12, 9, 413, .3, 8), "#A88A64") + P(blob(124, 60, 12, 9, 414, .3, 8), "#A88A64")
g += S("M80,94 C85,91 90,91 95,93", "#6A5038", 2.2, .85) + S("M105,93 C110,91 115,91 120,94", "#6A5038", 2.2, .85)
g += E(84, 120, 5, 3.2, "#E8A898") + E(116, 120, 5, 3.2, "#E8A898")
g += nose(116, "#D0987C")
NEW["vanmour"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(132, "#C0605A"))

# --- Gerrit Schouten: IMAGINED PORTRAIT. No likeness is known (none in the Rijksmuseum's collection
# data or on en.wikipedia). Dress of a man in Paramaribo around 1830: short dark curly hair, short
# sideburns, high white shirt collar and white cravat, dark blue tailcoat with brass buttons.
g = P(SH, "#2A3550") + E(100, 168, 1.8, 1.8, "#C8A040") + E(100, 180, 1.8, 1.8, "#C8A040")
g += P(NECK, "#9A6A4A")
g += P("M84,146 L96,160 L100,150 L104,160 L116,146 L114,138 L86,138Z", "#F4F0E8")
g += P(blob(100, 164, 7, 5, 430, .25, 8), "#FFFFFF")
g += P(FACE, "#A87454")
g += P("M64,96 C60,62 82,46 100,46 C118,46 140,62 136,96 C132,78 120,70 100,70 C80,70 68,78 64,96Z", "#1E1814")
for i,(x,y) in enumerate([(72,64),(84,54),(100,50),(116,54),(128,64),(66,80),(134,80)]):
    g += P(blob(x, y, 9, 8, 420+i, .35, 8), "#1E1814")
g += P("M64,94 C64,104 66,112 70,118 L72,100Z", "#1E1814") + P("M136,94 C136,104 134,112 130,118 L128,100Z", "#1E1814")
g += S("M80,94 C85,91 90,91 95,93", "#1E1814", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#1E1814", 2.4, .9)
g += nose(116, "#8A5A3E")
NEW["schouten"] = (g, eyes(104, s=2.5, c="#1A1412"), mouth(132, "#7A3A34"))

# --- Abraham Roentgen: after the portrait by Johannes Juncker (Commons "Abraham Roentgen (portrait by
# Johannes Juncker).jpg"): grey-white wig with stacked side curls, high forehead, broad ruddy face,
# blue eyes, plain white neckcloth, brown coat with large brown buttons.
g = P(SH, "#6A4630") + E(92, 172, 2.4, 2.4, "#4A2E1E") + E(92, 184, 2.4, 2.4, "#4A2E1E")
g += P(NECK, "#ECC4A4")
g += P("M88,146 L112,146 L108,168 C104,172 96,172 92,168Z", "#F6F2EA")
g += P(FACE, "#F0C8A8")
g += P("M66,90 C62,60 82,44 100,44 C118,44 138,60 134,90 C128,72 116,62 100,62 C84,62 72,72 66,90Z", "#DCDCD8")
for i,y in enumerate([84,98,112]):
    g += P(blob(62, y, 9, 7, 440+i, .2, 8), "#E4E4E0") + P(blob(138, y, 9, 7, 444+i, .2, 8), "#E4E4E0")
g += S("M80,95 C85,92 90,92 95,94", "#A8A8A0", 2.2, .85) + S("M105,94 C110,92 115,92 120,95", "#A8A8A0", 2.2, .85)
g += E(82, 122, 6, 3.6, "#E89A88") + E(118, 122, 6, 3.6, "#E89A88")
g += nose(116, "#D49A80")
NEW["roentgen"] = (g, eyes(104, s=2.5, c="#4A7AA8"), mouth(132, "#C06A60"))

# --- Wenzel Jamnitzer: after the portrait by Nicolas Neufchatel, c. 1562 (Geneva; Commons "Wenzel
# Jamnitzer (Ca. 1562) - Nicolas Neufchatel (MAH, Geneva).jpg"): short grey hair, high forehead,
# a very long grey-brown beard down over the chest, black gown, thin white collar.
g = P(SH, "#1E1C1C")
g += P(NECK, "#E4B898")
g += P(FACE, "#E8BC9C")
g += P("M70,84 C70,58 86,46 100,46 C114,46 130,58 130,84 C126,70 116,62 100,62 C84,62 74,70 70,84Z", "#8A8680")
g += P("M68,80 C64,96 66,110 72,118 L76,96Z", "#8A8680") + P("M132,80 C136,96 134,110 128,118 L124,96Z", "#8A8680")
g += P("M72,114 C70,140 80,176 100,196 C120,176 130,140 128,114 C120,130 112,136 100,136 C88,136 80,130 72,114Z", "#A89474")
g += P("M84,128 C88,124 96,123 100,126 C104,123 112,124 116,128 C110,128 104,130 100,131 C96,130 90,128 84,128Z", "#8E7C60")
g += S("M90,150 C92,166 96,178 100,190", "#8E7C60", 1.6, .7) + S("M110,150 C108,166 104,178 100,190", "#8E7C60", 1.6, .7)
g += S("M80,94 C85,91 90,91 95,93", "#6E6A64", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#6E6A64", 2.4, .9)
g += nose(116, "#CC9878")
NEW["jamnitzer"] = (g, eyes(104, s=2.5, c="#3A2A20"), mouth(124, "#A0605A"))

# --- Jan Baptist Xavery: after the anonymous drawn portrait of 1742 (Haags Gemeentearchief kl. A 2102;
# Commons "Jan_Baptist_Xavery_(1697-1748).jpg"): long light wig to the shoulders, round clean-shaven
# face, plain neckband, loose gown. The drawing has no colour: the tints are our choice.
g = P(SH, "#7E8A9A")
g += P(blob(66, 120, 16, 34, 460, .2, 8), "#CDBE9E") + P(blob(134, 120, 16, 34, 461, .2, 8), "#CDBE9E")
g += P(NECK, "#EEC8A8")
g += P("M88,144 L112,144 L110,152 L90,152Z", "#F6F2EA")
g += P(FACE, "#F0CCAC")
g += P("M64,98 C58,64 80,44 100,44 C120,44 142,64 136,98 C130,78 118,66 100,66 C82,66 70,78 64,98Z", "#CDBE9E")
g += P(blob(80, 58, 11, 8, 462, .3, 8), "#CDBE9E") + P(blob(120, 58, 11, 8, 463, .3, 8), "#CDBE9E")
g += S("M80,94 C85,91 90,91 95,93", "#8A7458", 2.2, .85) + S("M105,93 C110,91 115,91 120,94", "#8A7458", 2.2, .85)
g += E(84, 120, 5, 3, "#E8A898") + E(116, 120, 5, 3, "#E8A898")
g += nose(116, "#D49A80")
NEW["xavery"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(132, "#C0605A"))

# --- Cornelis Troost: after his self-portrait of 1745 (Mauritshuis; Commons "Cornelis Troost -
# Zelfportret.jpg"): white powdered wig with curls over the ears, clean-shaven, white cravat,
# blue-grey coat with a row of buttons.
g = P(SH, "#6E7E92") + E(100, 170, 1.8, 1.8, "#4E5C6E") + E(100, 180, 1.8, 1.8, "#4E5C6E")
g += P(NECK, "#F0CDB0")
g += P("M90,146 L110,146 L106,166 C102,170 98,170 94,166Z", "#FAF8F4")
g += P(FACE, "#F2D2B6")
g += P("M66,92 C62,60 82,44 100,44 C118,44 138,60 134,92 C128,72 116,62 100,62 C84,62 72,72 66,92Z", "#F4F2EE")
for k,(x,y) in enumerate([(64,90),(62,106),(66,120),(136,90),(138,106),(134,120)]):
    g += P(blob(x, y, 8, 7, 470+k, .25, 8), "#F4F2EE")
g += S("M80,94 C85,91 90,91 95,93", "#9A8A78", 2.2, .85) + S("M105,93 C110,91 115,91 120,94", "#9A8A78", 2.2, .85)
g += E(84, 121, 4.5, 3, "#EAA898") + E(116, 121, 4.5, 3, "#EAA898")
g += nose(116, "#D8A488")
NEW["troost"] = (g, eyes(104, s=2.5, c="#4A3A2A"), mouth(132, "#C06A60"))

# --- Cornelis Cornelisz. van Haarlem: after the Hondius print of 1610, "Cornel. Cornelii, Harlemensis,
# Pictor" (Rijksmuseum RP-P-OB-55.206; showing him aged 22 in 1584): short dark hair, thin moustache
# and small chin beard, a large white millstone ruff, a dark patterned doublet.
g = P(SH, "#4A3A30") + S("M84,166 C90,170 96,166 102,170 C108,174 114,168 120,172", "#6A5444", 1.8, .8)
g += P(NECK, "#E6BC9C")
g += P(FACE, "#EAC2A2")
g += P("M66,94 C62,62 82,46 100,46 C118,46 138,62 134,94 C130,76 118,66 100,66 C82,66 70,76 66,94Z", "#2E2420")
g += P(blob(100, 56, 30, 12, 480, .25, 8), "#2E2420")
g += P("M88,124 C92,121 97,121 100,123 C103,121 108,121 112,124 C108,125 104,125 100,126 C96,125 92,125 88,124Z", "#3A2C24")
g += P(blob(100, 141, 5, 4, 481, .25, 8), "#3A2C24")
g += P("M78,152 L122,152 L128,180 L72,180Z", "#4A3A30")
for k in range(9):
    x = 64 + k*9
    g += P(blob(x, 150, 8, 10, 482+k, .2, 8), "#F6F4EE")
g += S("M80,94 C85,91 90,91 95,93", "#2E2420", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#2E2420", 2.4, .9)
g += nose(116, "#CC9878")
NEW["cornelisvanhaarlem"] = (g, eyes(104, s=2.5, c="#2A2420"), mouth(131, "#B06058"))

# --- Emanuel Leutze: after the carte-de-visite by G. & A. Overbeck, Düsseldorf, c. 1868 (Commons
# "Emanuel Leutze by Overbeck.jpg"): broad face, thick wavy brown hair swept up and back, full
# brown beard and moustache, white collar with a dark tie, dark frock coat.
g = P(SH, "#2E2A28") + S("M100,150 L96,184", "#1E1A18", 2, .6)
g += P(NECK, "#E8C0A0")
g += P("M88,146 L100,154 L112,146 L110,158 L90,158Z", "#F4F0E8")
g += P("M96,152 L104,152 L102,170 L98,170Z", "#3A3432")
g += P(FACE, "#EAC4A4")
g += P("M66,98 C60,70 70,52 86,46 C96,40 112,40 122,46 C136,54 140,74 134,98 C130,80 122,70 112,68 C104,66 98,70 92,68 C82,68 70,78 66,98Z", "#6E4E36")
g += S("M78,60 C88,50 102,48 114,50", "#8E6E50", 2.4, .75) + S("M84,66 C94,58 108,56 124,62", "#8E6E50", 2, .6)
g += P("M70,116 C70,146 86,162 100,164 C114,162 130,146 130,116 C122,128 110,132 100,132 C90,132 78,128 70,116Z", "#8A6448")
g += P(blob(100, 154, 14, 8, 3603, .3, 9), "#8A6448")
g += P("M82,127 C88,120 98,122 100,125 C102,122 112,120 118,127 C112,132 106,130 100,131 C94,130 88,132 82,127Z", "#7A5640")
g += S("M80,93 C85,90 90,90 95,92", "#5A4030", 2.6, .9) + S("M105,92 C110,90 115,90 120,93", "#5A4030", 2.6, .9)
g += nose(116, "#D09A7C")
NEW["leutze"] = (g, eyes(104, s=2.4, c="#3A4048"), mouth(137, "#A85A4C"))

# --- John Singer Sargent: after the 1903 photograph (Commons "John Singer Sargent 1903.jpg"): short
# brown hair brushed back over a high forehead, full greying brown beard and moustache, high white
# collar, dark patterned tie, dark suit.
g = P(SH, "#2A2A30") + S("M100,150 L94,184", "#1A1A20", 2, .6)
g += P(NECK, "#E8C0A0")
g += P("M86,144 L100,152 L114,144 L112,160 L88,160Z", "#F6F4EE")
g += P("M96,150 L104,150 L103,172 L97,172Z", "#4A3A3A")
g += P(FACE, "#ECC6A6")
g += P("M66,92 C62,70 76,56 96,54 C118,52 138,66 134,92 C130,78 122,70 110,68 C96,64 76,72 66,92Z", "#4A3A2C")
g += S("M76,66 C88,56 104,54 118,58", "#7A604A", 2, .6)
g += P("M74,118 C74,140 86,154 100,158 C114,154 126,140 126,118 C120,128 110,132 100,132 C90,132 80,128 74,118Z", "#8C8274")
g += P(blob(100, 152, 9, 7, 3611, .3, 9), "#8C8274")
g += P("M82,127 C88,120 98,122 100,125 C102,122 112,120 118,127 C112,132 106,130 100,131 C94,130 88,132 82,127Z", "#7A6E60")
g += S("M80,93 C85,90 90,90 95,92", "#5A4432", 2.6, .9) + S("M105,92 C110,90 115,90 120,93", "#5A4432", 2.6, .9)
g += nose(116, "#D49E80")
NEW["sargent"] = (g, eyes(104, s=2.4, c="#3A4048"), mouth(137, "#A65A4C"))

# --- Bartolomeo Cristofori: after his only known portrait, 1726 (destroyed in the Second World War,
# known from photographs; Commons "BartolomeoCristofori.jpg"): white curled wig to the shoulders,
# clean-shaven, white neckcloth, dark coat with patterned facings.
g = P(SH, "#2E2A2C") + P("M88,148 L100,186 L112,148Z", "#B8B0A0")
g += P(NECK, "#EAC6A8")
g += P("M90,146 L110,146 L106,168 C102,172 98,172 94,168Z", "#FAF8F2")
g += P(FACE, "#EECAAC")
g += P("M66,94 C62,60 82,44 100,44 C118,44 138,60 134,94 C128,72 116,62 100,62 C84,62 72,72 66,94Z", "#F2F0EA")
for k,(x,y) in enumerate([(64,92),(62,108),(64,124),(68,138),(136,92),(138,108),(136,124),(132,138)]):
    g += P(blob(x, y, 8, 7.5, 3620+k, .25, 8), "#F2F0EA")
g += S("M80,94 C85,91 90,91 95,93", "#8A7A68", 2.2, .85) + S("M105,93 C110,91 115,91 120,94", "#8A7A68", 2.2, .85)
g += E(84, 121, 4.5, 3, "#EAA898") + E(116, 121, 4.5, 3, "#EAA898")
g += nose(116, "#D8A488")
NEW["cristofori"] = (g, eyes(104, s=2.5, c="#3A3028"), mouth(132, "#C06A60"))

# --- Ogata Korin: IMAGINED PORTRAIT (no reliable likeness found). Edo-period Kyoto townsman's dress:
# dark indigo haori with a small white crest over a grey kimono, crossed white collar; chonmage
# (shaved crown, side hair drawn up into a topknot folded forward). Labelled "Imagined portrait".
g = P(SH, "#2A3348") + P("M86,148 L100,186 L114,148Z", "#8C8C88")
g += P("M86,148 L100,176 L96,186 L82,152Z", "#F4F2EC") + P("M114,148 L100,176 L104,186 L118,152Z", "#F4F2EC")
g += E(64, 168, 5, 5, "#F4F2EC") + E(136, 168, 5, 5, "#F4F2EC")
g += P(NECK, "#E4BE98")
g += P(FACE, "#E8C29E")
g += P("M66,96 C64,74 70,60 78,56 C74,70 72,84 74,100Z", "#1C1A1C") + P("M134,96 C136,74 130,60 122,56 C126,70 128,84 126,100Z", "#1C1A1C")
g += P("M76,60 C84,50 116,50 124,60 C116,56 84,56 76,60Z", "#D8C0A8", .9)
g += P("M95,50 C95,40 103,36 112,40 C116,42 118,46 116,49 C110,46 104,46 101,50Z", "#1C1A1C")
g += P("M93,48 L107,48 L106,53 L94,53Z", "#1C1A1C")
g += S("M80,95 C85,92 90,92 95,94", "#2A2420", 2.4, .9) + S("M105,94 C110,92 115,92 120,95", "#2A2420", 2.4, .9)
g += E(84, 121, 4.5, 3, "#E8A890") + E(116, 121, 4.5, 3, "#E8A890")
g += nose(116, "#C89878")
NEW["korin"] = (g, eyes(104, s=2.4, c="#221C18"), mouth(131, "#B86058"))

# --- Thomas Eakins: after photographs of the painter in his thirties (1880s): dark, close-cut hair
# with a side parting, full but trimmed dark beard and moustache, deep-set dark eyes, white
# collar, dark jacket and loosely knotted tie.
g = P(SH, "#2C2C2E") + S("M100,150 L97,184", "#1C1C1E", 2, .6)
g += P(NECK, "#E2B898")
g += P("M88,146 L100,154 L112,146 L110,158 L90,158Z", "#F2EEE6")
g += P("M95,153 L105,153 L103,166 L97,166Z", "#4A3A30")
g += P(FACE, "#E6BE9C")
g += P("M67,96 C62,68 74,50 92,46 C106,43 124,48 132,62 C137,72 136,86 133,96 C130,80 124,70 114,66 C100,62 84,66 76,74 C71,80 68,88 67,96Z", "#2E2420")
g += S("M90,48 C96,56 98,62 98,66", "#4A3A30", 1.8, .7)
g += P("M72,118 C72,144 86,156 100,158 C114,156 128,144 128,118 C120,128 110,131 100,131 C90,131 80,128 72,118Z", "#3A2C24")
g += P("M83,127 C89,121 98,123 100,125 C102,123 111,121 117,127 C111,131 105,130 100,131 C95,130 89,131 83,127Z", "#30241E")
g += S("M80,92 C85,90 90,90 95,92", "#221A16", 2.8, .95) + S("M105,92 C110,90 115,90 120,92", "#221A16", 2.8, .95)

g += nose(116, "#C8946E")
NEW["eakins"] = (g, eyes(104, s=2.4, c="#241C18"), mouth(137, "#A05448"))

# --- Han Gan (Tang, d. c. 783): IMAGINED PORTRAIT (no likeness survives). Tang court painter: black
# futou with ties, green round-collared robe, a thin moustache, younger than Yan Liben.
g = P(blob(68, 126, 6, 24, 3051, .3, 8), "#1A1818") + P(blob(132, 126, 6, 24, 3052, .3, 8), "#1A1818")
g += round_collar("#3E6A4E", "#F2EEE6") + P(NECK, "#E6C09C") + P(FACE, "#EFCAA6") + cn_hair()
g += brows(CN_HAIR, 2.4) + lids("#C8967A") + nosep("#D6A284")
g += P("M91,124 C95,122 100,123 100,124 C100,123 105,122 109,124 C105,125.5 100,125 100,125 C100,125 95,125.5 91,124Z", CN_HAIR)
g += futou()
NEW["hangan"] = (g, eyes(108, c="#1E1A18"), mouth(132, "#B8645A"))

# --- Rosa Bonheur: after photographs of the 1860s (e.g. by André-Adolphe-Eugène Disdéri): short,
# thick dark hair cut close like a man's with a side parting, round full face, dark eyes, a dark
# painter's jacket over a white collar.
g = P(SH, "#3A3432") + P("M86,148 L100,170 L114,148 L110,160 L90,160Z", "#F4F0E8")
g += P(NECK, "#ECC6A6")
g += P(FACE, "#F0CCAC")
g += P("M66,100 C60,70 72,50 92,46 C110,42 130,50 135,70 C137,80 136,92 134,100 C131,84 124,72 112,68 C100,72 88,64 80,70 C72,76 68,88 66,100Z", "#3E2E26")
g += S("M92,48 C100,56 104,62 106,68", "#5A463A", 1.8, .7)
g += S("M80,94 C85,91 90,91 95,93", "#3A2C24", 2.4, .9) + S("M105,93 C110,91 115,91 120,94", "#3A2C24", 2.4, .9)
g += E(83, 122, 5, 3.2, "#EEA898") + E(117, 122, 5, 3.2, "#EEA898")
g += nose(116, "#D6A288")
NEW["bonheur"] = (g, eyes(104, s=2.5, c="#2A2018"), mouth(132, "#C0645A"))

# --- Pieter Bruegel the Elder: after the engraved portrait in Lampsonius's "Pictorum aliquot celebrium
# Germaniae inferioris effigies" (Antwerp, 1572), the only early likeness: long full beard, a soft
# dark cap, deep-set eyes, plain dark coat with a small white collar.
g = P(SH, "#2E2C2A") + P("M90,147 L100,156 L110,147 L108,154 L92,154Z", "#EEEAE0")
g += P(NECK, "#E0B896")
g += P(FACE, "#E6BE9A")
g += P("M70,116 C68,150 84,176 100,180 C116,176 132,150 130,116 C122,130 110,134 100,134 C90,134 78,130 70,116Z", "#6A5444")
g += P(blob(100, 166, 18, 14, 3701, .3, 9), "#6A5444")
g += P("M82,127 C88,121 98,123 100,126 C102,123 112,121 118,127 C112,132 106,131 100,132 C94,131 88,132 82,127Z", "#5A4636")
g += P("M54,84 C52,60 78,40 104,42 C130,44 150,60 146,82 C132,76 114,74 100,76 C84,76 68,78 54,84Z", "#24201E")
g += P("M66,86 C70,82 76,80 82,80 L80,90 C76,90 70,90 66,86Z", "#4A3A2E")
g += S("M80,95 C85,92 90,92 95,94", "#4A3A2E", 2.5, .9) + S("M105,94 C110,92 115,92 120,95", "#4A3A2E", 2.5, .9)
g += nose(116, "#C8946E")
NEW["bruegel"] = (g, eyes(105, s=2.3, c="#2A2420"), mouth(138, "#A05448"))

# --- Augustus Saint-Gaudens: after photographs of the 1890s and Kenyon Cox's portrait of 1887 (Met):
# high receding hairline with reddish-brown hair, pointed beard and moustache, long nose, dark
# jacket, white collar.
g = P(SH, "#2E2C2C") + P("M88,146 L100,154 L112,146 L110,158 L90,158Z", "#F2EEE6")
g += P(NECK, "#E6BC9C")
g += P(FACE, "#ECC4A2")
g += P("M66,100 C62,82 66,66 74,58 C72,72 72,86 74,100Z", "#8A5A3A") + P("M134,100 C138,82 134,66 126,58 C128,72 128,86 126,100Z", "#8A5A3A")
g += P("M78,56 C86,50 114,50 122,56 C114,54 86,54 78,56Z", "#8A5A3A", .8)
g += P("M74,118 C76,146 88,166 100,172 C112,166 124,146 126,118 C118,128 110,132 100,132 C90,132 82,128 74,118Z", "#8E5E3E")
g += P("M83,127 C89,121 98,123 100,125 C102,123 111,121 117,127 C111,131 105,130 100,131 C95,130 89,131 83,127Z", "#7A4E32")
g += S("M80,93 C85,90 90,90 95,92", "#6A4430", 2.4, .9) + S("M105,92 C110,90 115,90 120,93", "#6A4430", 2.4, .9)
g += nose(118, "#D09A78")
NEW["saintgaudens"] = (g, eyes(104, s=2.3, c="#2E3440"), mouth(137, "#A85A4C"))

# --- Adélaïde Labille-Guiard: after her Self-Portrait with Two Pupils, 1785 (the Met, her own level;
# public domain). Powdered, softly curled light hair, a wide straw hat trimmed with blue-grey ribbon
# and white ostrich plumes, a white lace fichu over a blue-grey satin gown.
g = P(SH, "#8A98A8") + P("M78,146 C86,140 114,140 122,146 C118,158 108,164 100,164 C92,164 82,158 78,146Z", "#F8F4EC")
for x in (84, 94, 104, 114): g += E(x + 2, 150, 5, 3.5, "#FCFAF4")
g += P(NECK, "#F4D6C2")
for i, (cx, cy, r) in enumerate([(66, 98, 12), (70, 118, 10), (134, 98, 12), (130, 118, 10)]):
    g += P(blob(cx, cy, r, r * .9, 3101 + i, .2, 8), "#E6DCCB")
g += P(FACE, "#F8DCCA")
g += P(blob(100, 74, 32, 10, 3105, .2, 9), "#E6DCCB")
g += P("M34,70 C40,58 70,52 100,52 C130,52 160,58 166,70 C160,76 130,74 100,74 C70,74 40,76 34,70Z", "#D8B46A")
g += P("M70,62 C70,40 84,30 100,30 C116,30 130,40 130,62 C120,58 110,57 100,57 C90,57 80,58 70,62Z", "#E2C27A")
g += S("M70,60 C86,56 114,56 130,60", "#7E90A8", 6, .95)
g += P(blob(124, 40, 16, 9, 3106, .25, 9), "#FBF8F2") + P(blob(138, 50, 13, 8, 3107, .25, 9), "#F4F0E8")
g += S("M40,68 C70,64 130,64 160,68", "#B89450", 1.4, .7)
g += brows("#9A8270", 1.6) + nosep("#E8B8A0")
g += E(82, 118, 6, 4, "#F2AAA0") + E(118, 118, 6, 4, "#F2AAA0")
NEW["labilleguiard"] = (g, eyes(106, s=2.8, c="#3A2C24"), mouth(132, "#C8504A"))

# --- Katsushika Hokusai: after his self-portraits as an old man (e.g. "Self-portrait at the age of
# eighty-three", 1842): shaven head with a fringe of white hair at the sides, deep lines, thin white
# stubble, a plain dark kimono with crossed collar.
g = P(SH, "#3E4250") + P("M80,146 L100,172 L120,146 L114,146 L100,162 L86,146Z", "#E8E2D4")
g += P("M76,146 L100,180 L92,146Z", "#2E3240") + P("M124,146 L100,180 L108,146Z", "#2E3240")
g += P(NECK, "#E2B890") + P(FACE, "#E8C29C")
g += P(blob(70, 102, 7, 12, 3201, .3, 8), "#EEEAE2") + P(blob(130, 102, 7, 12, 3202, .3, 8), "#EEEAE2")
g += S("M84,68 C92,64 108,64 116,68", "#C89A74", 1.6, .7) + S("M86,76 C94,73 106,73 114,76", "#C89A74", 1.4, .6)
g += S("M80,92 C85,90 90,90 95,92", "#D8D4CC", 2.6, .95) + S("M105,92 C110,90 115,90 120,92", "#D8D4CC", 2.6, .95)
g += S("M76,112 C78,118 80,122 84,124", "#C89A74", 1.3, .6) + S("M124,112 C122,118 120,122 116,124", "#C89A74", 1.3, .6)
for x, y in [(90, 136), (96, 140), (104, 140), (110, 136), (100, 143), (93, 131), (107, 131)]: g += E(x, y, 1.2, 1.2, "#F2EEE6")
g += nose(116, "#C89A74")
NEW["hokusai"] = (g, eyes(104, s=2.2, c="#2A2420"), mouth(132, "#A86A58"))

# --- Charles Demuth: after photographs of the 1920s: slim, long face, dark hair combed smoothly back
# from a high forehead, dark eyebrows, clean-shaven, a pale shirt collar and dark tie under a grey
# jacket.
g = P(SH, "#5A5A60") + P("M86,148 L100,166 L114,148 L110,160 L90,160Z", "#F2EFE8")
g += P("M96,150 L104,150 L102,178 L98,178Z", "#2A2A3A")
g += P(NECK, "#EAC6A8") + P(FACE, "#EECDB0")
g += P("M66,92 C62,64 78,46 100,46 C122,46 138,62 134,92 C130,76 122,64 108,62 C94,60 78,66 70,80 C68,84 67,88 66,92Z", "#2A2220")
g += S("M80,64 C92,56 110,54 124,60", "#4A3C36", 1.6, .6)
g += S("M80,94 C85,91 90,91 95,93", "#2A2220", 2.6, .95) + S("M105,93 C110,91 115,91 120,94", "#2A2220", 2.6, .95)
g += nose(118, "#D4A688")
NEW["demuth"] = (g, eyes(105, s=2.4, c="#2A2018"), mouth(134, "#B06A5E"))

# ---- British Museum heads (31 Dec 2026) ----
# --- Thomas Earnshaw (1749-1829): after the portrait by Martin Archer Shee, 1798, Science Museum
# (Commons "Martin Archer Shee (1769-1850) - Thomas Earnshaw (1749–1829) - 1962-374 - Science Museum.jpg").
# Grey powdered hair brushed up and back with soft curls over the ears, a long face and long nose,
# a slight smile, a frilled white cravat, a dark brown coat with a high turned collar.
g = P(SH, "#3E2A22") + P("M70,150 C78,142 86,142 92,150 L88,182 L66,180Z", "#2E1E18") + P("M130,150 C122,142 114,142 108,150 L112,182 L134,180Z", "#2E1E18")
g += P("M80,146 C88,140 112,140 120,146 L114,184 L86,184Z", "#F4F0E8")
g += P("M88,138 C94,134 106,134 112,138 L112,152 C106,156 94,156 88,152Z", "#EFCBB2")
g += P("M84,148 C92,144 108,144 116,148 C114,158 108,162 100,164 C92,162 86,158 84,148Z", "#F8F4EE")
g += S("M88,156 q6,5 12,0 q6,5 12,0", "#C8C2B8", 2, .9) + S("M88,166 q6,5 12,0 q6,5 12,0", "#C8C2B8", 2, .9) + S("M90,176 q5,4 10,0 q5,4 10,0", "#C8C2B8", 2, .9)
g += P(blob(66, 100, 11, 16, 3101, .14, 8), "#D4D0CA") + P(blob(134, 100, 11, 16, 3102, .14, 8), "#D4D0CA")
g += P("M64,98 C54,66 76,36 104,36 C132,36 148,64 136,98 C128,78 116,70 100,70 C86,70 72,78 64,98Z", "#DCD8D2") + P(blob(124, 52, 16, 12, 3103, .2, 8), "#E6E2DC")
g += P(FACE, "#F2CFB6")
g += P("M70,90 C70,72 84,62 100,62 C116,62 130,72 130,90 C122,80 112,76 100,76 C88,76 78,80 70,90Z", "#DCD8D2")
for d in ["M58,96 q6,-6 12,0", "M58,108 q6,-6 12,0", "M130,96 q6,-6 12,0", "M130,108 q6,-6 12,0"]:
    g += S(d, "#A8A49E")
g += S("M81,95 C86,92 91,92 96,94", "#8A847C", 2.2, .85) + S("M104,94 C109,92 114,92 119,95", "#8A847C", 2.2, .85)
g += P("M99,98 C98,107 96,113 94,119 C97,122 103,123 106,120 C105,114 103,107 101,98Z", "#DFA48A")
g += E(83, 121, 6, 3.6, "#EAA394") + E(117, 121, 6, 3.6, "#EAA394")
NEW["earnshaw"] = (g, eyes(105, s=2.4, c="#3A3430"), mouth(131, "#B8605A"))

# --- Hans Schlottheim (c. 1545-1625, Augsburg clockmaker): IMAGINED PORTRAIT (no likeness known).
# An Augsburg craftsman of the 1580s: black gown, small white ruff, flat black cap, short brown beard.
g = P(SH, "#1E1C1C") + ruff_coll("#F2EEE6") + P(NECK, "#E4B898")
g += side_hair("#5A3E2A", 3111, 18, 68)
g += P(FACE, "#E8BC9C")
g += P(BEARD_P, "#5A3E2A") + P(MOUST, "#5A3E2A")
g += brows("#4A3424", 2.6) + lids("#C08A6A") + nosep("#D09A78")
g += P(blob(100, 70, 42, 13, 3113, .08, 12), "#151414") + P("M62,78 C78,70 122,70 138,78 C122,82 78,82 62,78Z", "#2A2626")
NEW["schlottheim"] = (g, eyes(106, c="#2E2620"), mouth(130, "#A85A4A"))

# --- Exekias (Athenian potter and painter, signed c. 550-525 BCE): IMAGINED PORTRAIT. Undyed wool
# himation over one shoulder, dark curly hair with a red band, a short dark beard.
g = P(SH, "#E6DCC8") + P("M62,182 C70,160 90,148 112,146 L138,180Z", "#6A3A2A") + P(NECK, "#D8A47E")
for i, (cx, cy, r) in enumerate([(68, 90, 11), (76, 70, 12), (94, 60, 13), (112, 60, 12), (128, 70, 12), (134, 90, 10)]):
    g += P(blob(cx, cy, r, r * .9, 3121 + i, .15, 8), "#2A1E18")
g += plain(3127, "#DCA882") + P(BEARD_P, "#2A1E18") + P(MOUST, "#2A1E18") + S("M66,80 C80,68 120,68 136,80", "#B0403A", 3.2, .95)
NEW["exekias"] = (g, eyes(106, c="#2A1E18"), mouth(130, "#9A4A3E"))

# --- Myron of Eleutherae (Athenian bronze sculptor, c. 470-440 BCE): IMAGINED PORTRAIT. A blue-grey
# himation, short grey-flecked curls and a trimmed beard of a mature Classical Greek man.
g = P(SH, "#5A6A7A") + S("M66,172 C80,152 110,150 134,166", "#3E4C5A", 2.4, .8) + P(NECK, "#DCA882")
for i, (cx, cy, r) in enumerate([(70, 84, 11), (82, 66, 12), (100, 60, 13), (118, 66, 12), (130, 84, 11)]):
    g += P(blob(cx, cy, r, r * .9, 3131 + i, .15, 8), "#6A625A")
g += plain(3136, "#E0AE88") + P("M82,122 C86,130 92,134 100,135 C108,134 114,130 118,122 C118,134 110,146 100,150 C90,146 82,134 82,122Z", "#6A625A") + P(MOUST, "#6A625A")
for x, y in [(78, 68), (96, 58), (116, 64), (128, 82)]:
    g += E(x, y, 2.4, 1.6, "#A8A098")
NEW["myron"] = (g, eyes(106, c="#2E221C"), mouth(130, "#A05A4A"))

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
