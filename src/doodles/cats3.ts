// The helper cats, style 3: printmaking-like, hand-typed SVG (no AI images).
// A big, simple, chubby silhouette in flat colour; crayon / dry-brush patches
// with broken edges (an SVG turbulence + displacement filter that also punches
// small holes, plus a dashed rim and a few lighter scribble rings inside);
// a tiny face (bean eyes, pink triangle nose, "w" mouth, thin whiskers);
// a grainy paper texture over everything; a bold flat background.
//
// Every function returns an SVG string. `uid` keeps filter and clip ids
// unique when several drawings share a page. Shapes are seeded, so the server
// and the browser draw the same thing.
//
//   Lulu   pale silver tabby, forehead stripes, blue eyes, red painter's beret
//   TT     grey-brown tabby kitten, white chest and chin, little necktie
//   Lesly  calico (white, orange, black), pearl earring, blue and yellow turban

const INK = "#1e1a18";
const PINK = "#ef8fa0";

/** Seeded wobbly blob: an organic closed path around (cx, cy). */
function blob(cx: number, cy: number, rx: number, ry: number, seed: number, rot = 0, j = 0.12, n = 9): string {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts: [number, number][] = [];
  const c = Math.cos(rot), sn = Math.sin(rot);
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    const k = 1 + (rnd() * 2 - 1) * j;
    const x = rx * k * Math.cos(a), y = ry * k * Math.sin(a);
    pts.push([cx + x * c - y * sn, cy + x * sn + y * c]);
  }
  const f = (v: number) => v.toFixed(1);
  const mid = (p: [number, number], q: [number, number]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${f(m0[0])},${f(m0[1])}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i], m = mid(p, pts[(i + 1) % n]);
    d += ` Q${f(p[0])},${f(p[1])} ${f(m[0])},${f(m[1])}`;
  }
  return d + "Z";
}

/** The two textures: `p` paper grain over a flat shape, `c` crayon / dry brush with broken edges. */
export function filters(u: string): string {
  return `<filter id="p${u}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="11" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="5" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 .3 0 0 0 0 .22 0 0 0 0 .12 0 0 0 -0.9 .48" result="na"/>
<feComposite in="na" in2="d" operator="in" result="g"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="g"/></feMerge></filter>
<filter id="c${u}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="3" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="1.1 0.5" numOctaves="2" seed="8" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4.5 3.3" result="holes"/>
<feComposite in="d" in2="holes" operator="in"/></filter>`;
}

/** A crayon patch: filled blob, a dashed broken rim and two lighter scribble rings. */
function patch(u: string, cx: number, cy: number, rx: number, ry: number, seed: number, col: string, rot = 0, lite = "#fff"): string {
  const d = blob(cx, cy, rx, ry, seed, rot);
  const r1 = blob(cx, cy, rx * 0.68, ry * 0.68, seed + 1, rot, 0.08);
  const r2 = blob(cx, cy, rx * 0.36, ry * 0.36, seed + 2, rot, 0.08);
  return `<g filter="url(#c${u})"><path d="${d}" fill="${col}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="2.5 2"/>` +
    `<path d="${r1}" fill="none" stroke="${lite}" stroke-width="1" stroke-dasharray="3 4" opacity=".22"/><path d="${r2}" fill="none" stroke="${lite}" stroke-width="1" stroke-dasharray="2 5" opacity=".2"/></g>`;
}

/** A crayon stripe (tabby marking): a short thick stroke with a ragged edge. */
function stripe(u: string, d: string, col: string, w = 7): string {
  return `<g filter="url(#c${u})"><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/></g>`;
}

// ---- shared face, at head centre (x, y), scale s ----
function eyes(x: number, y: number, s: number, iris?: string): string {
  const e = (ex: number) =>
    iris
      ? `<ellipse cx="${ex}" cy="${y}" rx="${3.6 * s}" ry="${4.8 * s}" fill="${iris}"/><ellipse cx="${ex}" cy="${y + 0.6 * s}" rx="${1.9 * s}" ry="${3.4 * s}" fill="${INK}"/><circle cx="${ex + 1.1 * s}" cy="${y - 1.8 * s}" r="${0.9 * s}" fill="#fff"/>`
      : `<ellipse cx="${ex}" cy="${y}" rx="${2.8 * s}" ry="${4.4 * s}" fill="${INK}"/>`;
  return e(x - 15 * s) + e(x + 15 * s);
}
function squint(x: number, y: number, s: number): string {
  const a = (ex: number) => `<path d="M${ex - 4.5 * s},${y + 1 * s} Q${ex},${y - 4 * s} ${ex + 4.5 * s},${y + 1 * s}" fill="none" stroke="${INK}" stroke-width="${2 * s}" stroke-linecap="round"/>`;
  return a(x - 15 * s) + a(x + 15 * s);
}
function muzzle(x: number, y: number, s: number, col: string): string {
  return `<ellipse cx="${x - 6 * s}" cy="${y + 12 * s}" rx="${8 * s}" ry="${6.5 * s}" fill="${col}"/><ellipse cx="${x + 6 * s}" cy="${y + 12 * s}" rx="${8 * s}" ry="${6.5 * s}" fill="${col}"/>`;
}
function nose(x: number, y: number, s: number): string {
  return `<path d="M${x - 3.6 * s},${y + 5 * s} L${x + 3.6 * s},${y + 5 * s} L${x},${y + 9.5 * s}Z" fill="${PINK}" stroke="${PINK}" stroke-width="${0.8 * s}" stroke-linejoin="round"/>`;
}
function mouthW(x: number, y: number, s: number): string {
  return `<path d="M${x - 5 * s},${y + 12 * s} Q${x - 4.5 * s},${y + 17 * s} ${x - 1.5 * s},${y + 15 * s} Q${x},${y + 13 * s} ${x},${y + 10 * s} M${x},${y + 13 * s} Q${x},${y + 13 * s} ${x + 1.5 * s},${y + 15 * s} Q${x + 4.5 * s},${y + 17 * s} ${x + 5 * s},${y + 12 * s}" fill="none" stroke="${INK}" stroke-width="${1.5 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function mouthOpen(x: number, y: number, s: number): string {
  return `<ellipse cx="${x}" cy="${y + 15 * s}" rx="${4.5 * s}" ry="${4.2 * s}" fill="#8a2a2a"/><ellipse cx="${x}" cy="${y + 17 * s}" rx="${2.6 * s}" ry="${1.8 * s}" fill="${PINK}"/>`;
}
function whiskers(x: number, y: number, s: number, col = INK): string {
  const w = (dir: number) =>
    [-3, 1, 5]
      .map((dy, i) => `M${x + dir * 12 * s},${y + (11 + dy * 0.4) * s} L${x + dir * (34 - i * 2) * s},${y + (8 + dy * 1.3) * s}`)
      .join(" ");
  return `<path d="${w(-1)} ${w(1)}" fill="none" stroke="${col}" stroke-width="${0.9 * s}" stroke-linecap="round" opacity=".85"/>`;
}

// ---- one chubby body, 200 x 220 units; ears at the top, face around (100, 78) ----
const BODY = "M50,74 L46,16 Q60,22 84,50 Q100,46 116,50 Q140,22 154,16 L150,74 Q188,100 186,152 Q184,208 100,210 Q16,208 14,152 Q12,100 50,74Z";
const EARS_IN = "M54,60 L53,28 Q64,36 74,50Z M146,60 L147,28 Q136,36 126,50Z";
const PAWS = (fur: string) =>
  `<ellipse cx="80" cy="206" rx="15" ry="9" fill="${fur}"/><ellipse cx="120" cy="206" rx="15" ry="9" fill="${fur}"/>` +
  `<path d="M74,209 v-5 M80,210 v-6 M86,209 v-5 M114,209 v-5 M120,210 v-6 M126,209 v-5" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`;

type Coat = { fur: string; belly: string; muz: string; marks: (u: string) => string; tail: string; tailMarks?: string };

function body(u: string, c: Coat, extraBelly = 0): string {
  const tail = `<path d="M170,190 Q206,178 196,138 Q192,124 182,128" fill="none" stroke="${c.tail}" stroke-width="16" stroke-linecap="round"/>`;
  return `<clipPath id="b${u}"><path d="${BODY}"/></clipPath>
<g filter="url(#p${u})">${tail}<path d="${BODY}" fill="${c.fur}"/>
<ellipse cx="100" cy="${158 - extraBelly / 2}" rx="${54 + extraBelly}" ry="${44 + extraBelly}" fill="${c.belly}"/></g>
${c.tailMarks ?? ""}
<g clip-path="url(#b${u})">${c.marks(u)}</g>
<g filter="url(#p${u})"><path d="${EARS_IN}" fill="${PINK}" opacity=".75"/>${muzzle(100, 78, 1, c.muz)}${PAWS(c.fur)}</g>`;
}

// ---- coats ----
const LULU: Coat = {
  fur: "#e4e2df",
  belly: "#f6f3ee",
  muz: "#fbf9f5",
  tail: "#d6d3cf",
  tailMarks: "",
  marks: (u) =>
    stripe(u, "M86,40 L88,60 M100,36 L100,58 M114,40 L112,60", "#4c4a4a", 5) +
    stripe(u, "M30,100 Q40,104 46,112 M24,124 Q36,126 44,134 M170,100 Q160,104 154,112 M176,124 Q164,126 156,134", "#9a9794", 6) +
    patch(u, 30, 176, 18, 24, 4, "#b8b5b1", 0.3, "#fff") +
    patch(u, 172, 176, 16, 22, 9, "#b8b5b1", -0.3, "#fff"),
};
const TT_COAT: Coat = {
  fur: "#a08d78",
  belly: "#f7f1e6",
  muz: "#f7f1e6",
  tail: "#8c7965",
  marks: (u) =>
    stripe(u, "M84,40 L86,58 M100,34 L100,56 M116,40 L114,58", "#4a3c30", 5) +
    stripe(u, "M22,110 Q36,112 44,124 M18,140 Q32,142 40,152 M178,110 Q164,112 156,124 M182,140 Q168,142 160,152", "#5a4a3c", 8) +
    stripe(u, "M58,66 Q64,72 70,72 M142,66 Q136,72 130,72", "#5a4a3c", 4) +
    patch(u, 30, 184, 16, 20, 3, "#6e5c4b", 0.2, "#f7f1e6") +
    patch(u, 170, 184, 16, 20, 7, "#6e5c4b", -0.2, "#f7f1e6") +
    `<g filter="url(#p${u})"><path d="M76,88 Q100,118 124,88 Q122,104 100,112 Q78,104 76,88Z" fill="#f7f1e6"/></g>`,
};
const LESLY_COAT: Coat = {
  fur: "#f8efdc",
  belly: "#fdf7ea",
  muz: "#fffaf0",
  tail: "#e98a3a",
  marks: (u) =>
    patch(u, 46, 120, 30, 26, 2, "#e98a3a", 0.4, "#fff") +
    patch(u, 158, 168, 24, 30, 5, INK, -0.2, "#fff") +
    patch(u, 64, 186, 18, 14, 6, INK, 0.1, "#fff") +
    patch(u, 140, 112, 16, 12, 8, "#e98a3a", 0.5, "#fff"),
};

/** Red painter's beret, tilted, on a head whose top is near (100, 50) * scale. */
function beret(x: number, y: number, s: number, u: string): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(-14) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="11" fill="#cf3a2c"/><path d="M-24,-2 Q-4,-22 26,-4Z" fill="#cf3a2c"/><path d="M-2,-14 q2,-8 6,-8" fill="none" stroke="#cf3a2c" stroke-width="4" stroke-linecap="round"/><path d="M-26,4 Q0,12 28,3" fill="none" stroke="#9e2a20" stroke-width="2" opacity=".6"/></g>`;
}

const svgOpen = (vb: string, title: string, extra = "") =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"'} ${extra}>`;

/** Lulu sitting, belly extra round and full, eyes shut happily, crumbs about. Bold teal ground. */
export function luluFullSvg(u: string, title = ""): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#2a8c82"/></g>
<g transform="translate(10 14)">${body(u, LULU, 8)}
${squint(100, 76, 1)}${nose(100, 76, 1)}${mouthW(100, 76, 1)}${whiskers(100, 76, 1)}
${beret(104, 34, 1, u)}
<g filter="url(#p${u})"><circle cx="52" cy="200" r="3" fill="#e8b66a"/><circle cx="150" cy="198" r="2.4" fill="#c9762a"/><circle cx="160" cy="190" r="2" fill="#e8b66a"/></g></g></svg>`;
}

/** Lulu's head and paws, mouth open on the end of the baguette. No background (it sits on the bar). */
export function luluBiteSvg(u: string, title = ""): string {
  return `${svgOpen("8 0 184 140", title)}<defs>${filters(u)}<clipPath id="h${u}"><path d="${HEAD}"/></clipPath></defs>
<g filter="url(#p${u})"><path d="${HEAD}" fill="#e4e2df"/><path d="${EARS_IN}" fill="${PINK}" opacity=".75"/></g>
<g clip-path="url(#h${u})">${stripe(u, "M86,40 L88,58 M100,36 L100,56 M114,40 L112,58", "#4c4a4a", 5)}${stripe(u, "M22,96 Q34,98 42,108 M178,96 Q166,98 158,108", "#9a9794", 6)}</g>
<g filter="url(#p${u})">${muzzle(100, 78, 1, "#fbf9f5")}</g>
${eyes(100, 74, 1, "#5d8fd0")}${nose(100, 78, 1)}${mouthOpen(100, 78, 1)}${whiskers(100, 78, 1)}
${beret(104, 34, 1, u)}</svg>`;
}
const HEAD = "M44,84 L46,16 Q60,22 84,50 Q100,46 116,50 Q140,22 154,16 L156,84 Q166,132 100,134 Q34,132 44,84Z";

/** Lulu sitting, normal pose, blue eyes (used in the preview sheet). */
export function luluSvg(u: string, title = ""): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#f0b23a"/></g>
<g transform="translate(10 14)">${body(u, LULU)}${eyes(100, 74, 1, "#5d8fd0")}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1)}${beret(104, 34, 1, u)}</g></svg>`;
}

/** TT's necktie, under his chin. */
const TIE = `<path d="M94,110 L106,110 L103,117 L108,146 L100,156 L92,146 L97,117Z" fill="#d6452f"/><path d="M94,110 L106,110 L103,117 L97,117Z" fill="#a8301f"/><path d="M95,126 l9,4 M94,136 l11,4" stroke="#f2c14e" stroke-width="2.2" stroke-linecap="round"/>`;

/** TT sitting (preview sheet). */
export function ttSvg(u: string, title = ""): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#2f55b0"/></g>
<g transform="translate(10 14)">${body(u, TT_COAT)}<g filter="url(#p${u})">${TIE}</g>${eyes(100, 74, 1)}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1)}</g></svg>`;
}

/** Lesly's turban: blue wrap with the yellow tail falling behind, and the pearl. */
function turban(u: string): string {
  return `<g filter="url(#p${u})"><path d="M150,40 Q178,58 176,104 Q172,140 160,150 Q156,120 150,96Z" fill="#f2c14e"/>
<path d="M44,62 Q46,22 100,20 Q154,22 158,62 Q130,48 100,50 Q70,48 44,62Z" fill="#2f55b0"/>
<path d="M60,46 Q100,30 144,46 M54,56 Q100,40 150,56" fill="none" stroke="#21418e" stroke-width="3" stroke-linecap="round"/>
<path d="M136,26 Q156,16 162,40 Q150,34 140,38Z" fill="#f2c14e"/></g>`;
}
const PEARL = `<circle cx="42" cy="100" r="7.5" fill="#f4f1ea"/><circle cx="42" cy="100" r="7.5" fill="none" stroke="#b9b2a4" stroke-width="1.2"/><circle cx="39.5" cy="97.5" r="2.4" fill="#fff"/><path d="M43,84 q-2,6 -1,9" fill="none" stroke="#b9b2a4" stroke-width="1.4"/>`;

/** Lesly full body (preview sheet). */
export function leslySvg(u: string, title = ""): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#d8402e"/></g>
<g transform="translate(10 14)">${body(u, LESLY_COAT)}${turban(u)}<g filter="url(#p${u})">${PEARL}</g>${eyes(100, 74, 1)}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1)}</g></svg>`;
}

/**
 * Lesly as an avatar drawing in the 200-unit head space the Avatar component
 * frames (centre about (100, 106)). Layers: body, eyes, mouth, mouthOpen.
 * Face features are drawn at 1.5x so they still read at 32 px.
 */
export function leslyAvatar(u: string) {
  const s = 1.5, x = 100, y = 98;
  const head = "M30,124 L28,40 Q50,48 74,72 Q100,66 126,72 Q150,48 172,40 L170,124 Q184,186 100,190 Q16,186 30,124Z";
  const body =
    `<defs>${filters(u)}<clipPath id="h${u}"><path d="${head}"/></clipPath></defs>` +
    `<g filter="url(#p${u})"><rect x="-20" y="-20" width="240" height="240" fill="#d8402e"/>` +
    `<path d="M150,60 Q190,90 186,150 Q182,190 166,200 Q160,150 150,110Z" fill="#f2c14e"/>` +
    `<path d="M10,240 Q14,176 100,170 Q186,176 190,240Z" fill="#2f55b0"/>` +
    `<path d="${head}" fill="#f8efdc"/></g>` +
    `<g clip-path="url(#h${u})">${patch(u, 46, 150, 30, 26, 2, "#e98a3a", 0.4)}${patch(u, 160, 150, 22, 26, 5, INK, -0.2)}${patch(u, 70, 58, 22, 14, 6, INK, 0.3)}</g>` +
    `<g filter="url(#p${u})"><path d="M40,92 Q42,40 100,38 Q158,40 162,92 Q132,72 100,74 Q68,72 40,92Z" fill="#2f55b0"/>` +
    `<path d="M54,70 Q100,52 148,70" fill="none" stroke="#21418e" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M140,42 Q166,30 172,62 Q158,54 146,58Z" fill="#f2c14e"/>` +
    muzzle(x, y, s, "#fffaf0") +
    `</g>` +
    nose(x, y, s) +
    whiskers(x, y, s) +
    `<circle cx="30" cy="150" r="11" fill="#f4f1ea"/><circle cx="30" cy="150" r="11" fill="none" stroke="#b9b2a4" stroke-width="1.6"/><circle cx="26.5" cy="146.5" r="3.4" fill="#fff"/>`;
  return { body, eyes: eyes(x, y - 2, s), mouth: mouthW(x, y, s), mouthOpen: mouthOpen(x, y, s) };
}

/**
 * TT rolling the yarn ball; its strand writes `big` (the countdown) with
 * `small` under it. CSS animation only, off under prefers-reduced-motion.
 * Coordinates: 320 x 210, bold ultramarine ground.
 */
export function ttYarnScene(u: string, big: string, small: string, title: string): string {
  const fs = big.length > 3 ? 46 : 80;
  const ny = fs > 60 ? 116 : 102;
  const font = "font-family:var(--font-gaegu),Gaegu,'Comic Sans MS',cursive";
  return `${svgOpen("0 0 320 210", title)}<defs>${filters(u)}</defs>
<style>
.ty${u} *{transform-box:fill-box}
.ty${u} .n{stroke-dasharray:520;stroke-dashoffset:520;animation:ty${u}d 2.4s .3s ease-out forwards}
.ty${u} .s{stroke-dasharray:400;stroke-dashoffset:400;animation:ty${u}d 2s ease-out forwards}
.ty${u} .f{opacity:0;animation:ty${u}f .8s 2.2s forwards}
.ty${u} .ball{transform-origin:center;animation:ty${u}r 3.2s ease-in-out infinite}
.ty${u} .wind{transform-origin:center;animation:ty${u}s 3.2s ease-in-out infinite}
.ty${u} .cat{transform-origin:50% 100%;animation:ty${u}t 3.2s ease-in-out infinite}
.ty${u} .paw{transform-origin:100% 0%;animation:ty${u}b 3.2s ease-in-out infinite}
.ty${u} .tail{transform-origin:0% 100%;animation:ty${u}w 1.6s ease-in-out infinite alternate}
@keyframes ty${u}d{to{stroke-dashoffset:0}}
@keyframes ty${u}f{to{opacity:1}}
@keyframes ty${u}r{0%,100%{transform:translateX(0)}45%{transform:translateX(-22px)}60%{transform:translateX(-18px)}}
@keyframes ty${u}s{0%,100%{transform:rotate(0)}45%,60%{transform:rotate(-150deg)}}
@keyframes ty${u}t{0%,100%{transform:rotate(0)}40%{transform:rotate(-3deg)}70%{transform:rotate(2deg)}}
@keyframes ty${u}b{0%,25%,100%{transform:rotate(0)}38%{transform:rotate(-24deg)}50%{transform:rotate(0)}}
@keyframes ty${u}w{from{transform:rotate(-6deg)}to{transform:rotate(10deg)}}
@media (prefers-reduced-motion:reduce){.ty${u} *{animation:none!important}.ty${u} .n,.ty${u} .s{stroke-dashoffset:0}.ty${u} .f{opacity:1}}
</style>
<g class="ty${u}">
<g filter="url(#p${u})"><rect x="2" y="2" width="316" height="206" rx="24" fill="#2f55b0"/></g>
<path class="s" d="M150,186 C118,204 46,200 36,168 C30,146 48,132 58,${ny}" fill="none" stroke="#f08a6c" stroke-width="3" stroke-linecap="round"/>
<text x="92" y="${ny}" text-anchor="middle" style="${font}" font-weight="700" font-size="${fs}" class="n" fill="none" stroke="#f08a6c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${big}</text>
<text x="92" y="${ny}" text-anchor="middle" style="${font}" font-weight="700" font-size="${fs}" class="f" fill="#f08a6c" opacity=".45">${big}</text>
<text x="92" y="146" text-anchor="middle" style="${font}" font-size="19" fill="#fbf3e0" class="f">${small}</text>
<g class="ball"><g transform="translate(158 184)"><g class="wind"><g filter="url(#c${u})"><circle r="19" fill="#f08a6c"/></g>
<path d="M-15-9 Q0-2 15-10 M-18 2 Q0 10 17 1 M-12 13 Q2 14 11 15 M-6-17 Q4 0 -2 18 M6-18 Q14 0 8 17" fill="none" stroke="#c9604a" stroke-width="2" stroke-linecap="round"/></g></g></g>
<g class="cat"><g transform="translate(176 48) scale(.7)">
<g class="tail"><path d="M170,190 Q206,178 196,138 Q192,124 182,128" fill="none" stroke="#8c7965" stroke-width="16" stroke-linecap="round"/></g>
${body(u, { ...TT_COAT, tail: "none" })}<g filter="url(#p${u})">${TIE}</g>
${eyes(100, 74, 1)}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1, "#2a2420")}
<g class="paw"><g filter="url(#p${u})"><path d="M44,168 Q20,176 0,184 Q-12,188 -10,178 Q-6,168 6,166 Q26,160 44,152Z" fill="#a08d78"/><ellipse cx="-2" cy="177" rx="9" ry="7" fill="#f7f1e6"/></g></g>
</g></g>
</g></svg>`;
}
