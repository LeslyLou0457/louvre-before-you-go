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
//
// Each museum dresses them in its country's way (PRODUCT.md "05 · Five
// museums", local flavour): `CatLook` "paris" is the look above; "usa" (the
// NGA) swaps the beret and the turban for baseball caps: Lulu a red cap with
// a white star, TT a navy cap worn sideways (tie kept), Lesly a baby-blue cap
// (pearl kept). "florence" (the Uffizi) gives Lulu a Florentine straw hat
// with a red band and a white badge carrying the red lily (the city's
// emblem), TT a violet knitted scarf in place of his tie (violet is the
// colour of the city's football club) and Lesly a red-and-white headscarf with
// the lily (pearl kept). Drawn for the approved Uffizi mockup (project files,
// museums/uffizi/design/cats-it/sheet.ts, 23 Dec 2026). "beijing" (the
// Palace Museum) gives Lulu a tiger-head hat, the folk hat for small
// children, TT a red silk scarf tied with a Chinese knot and a tassel in place
// of his tie, and Lesly a headscarf in blue-and-white porcelain colours (pearl
// kept). Drawn for the Palace Museum mockup (project files,
// museums/palace-museum/design/cats-cn/sheet.ts, 24 Dec 2026). "newyork"
// (MoMA) gives Lulu a taxi-yellow knit beanie with a checker band, TT a
// necktie in Mondrian's grid, and Lesly a headscarf in the colours of
// Broadway Boogie Woogie (pearl kept). Drawn for the approved MoMA mockup
// (project files, museums/moma/design/cats-ny/sheet.ts, 28 Dec 2026).
// "amsterdam" (the Rijksmuseum) gives Lulu a knit beanie in Dutch orange with
// a tulip pinned on, TT a necktie of Delft blue-and-white tiles with a little
// windmill, and Lesly her own Vermeer turban and pearl (the look already
// comes from a Dutch painter) with a tulip tucked in. Drawn for the approved
// Rijksmuseum mockup (project files, museums/rijksmuseum/design/cats-nl/
// sheet.ts, 29 Dec 2026). "vgm" (the Van Gogh Museum) gives Lulu a soft
// cobalt painter's cap with a sunflower, TT a chrome-yellow tie with blue
// brushstrokes, and Lesly her turban and pearl with an almond-blossom sprig;
// colours from the museum's own paintings, kept apart from the Rijksmuseum's
// look on purpose. Drawn for the approved Van Gogh Museum mockup (project
// files, museums/van-gogh/design/cats-vgm/cats.ts, 29 Dec 2026).

import { countdownBackdrop } from "./countdown-backdrops";

export const INK = "#1e1a18";
export const PINK = "#ef8fa0";

/** Seeded wobbly blob: an organic closed path around (cx, cy). */
export function blob(cx: number, cy: number, rx: number, ry: number, seed: number, rot = 0, j = 0.12, n = 9): string {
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

/** Seeded crayon spiral: circular strokes winding in from the rim, like a wax crayon going round and round. */
function spiral(cx: number, cy: number, rx: number, ry: number, seed: number, rot = 0, turns = 5): string {
  let s = seed * 7919 + 104729;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const c = Math.cos(rot), sn = Math.sin(rot);
  const n = Math.round(turns * 22);
  const a0 = rnd() * 6.28;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = a0 + t * turns * 2 * Math.PI;
    const r = (0.95 - t * 0.8) * (1 + (rnd() * 2 - 1) * 0.06);
    const x = rx * r * Math.cos(a), y = ry * r * Math.sin(a);
    d += `${i ? "L" : "M"}${(cx + x * c - y * sn).toFixed(1)},${(cy + x * sn + y * c).toFixed(1)}`;
  }
  return d;
}

/** A crayon patch: filled blob, a dashed broken rim and circular crayon strokes on top. */
export function patch(u: string, cx: number, cy: number, rx: number, ry: number, seed: number, col: string, rot = 0, lite = "#fff"): string {
  const d = blob(cx, cy, rx, ry, seed, rot);
  const turns = Math.max(3, Math.round(Math.max(rx, ry) / 4));
  return `<g filter="url(#c${u})"><path d="${d}" fill="${col}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="2.5 2"/>` +
    `<path d="${spiral(cx, cy, rx, ry, seed, rot, turns)}" fill="none" stroke="${lite}" stroke-width="1.4" stroke-dasharray="7 1.6" stroke-linejoin="round" opacity=".42"/>` +
    `<path d="${spiral(cx + 1, cy - 1, rx * 0.9, ry * 0.9, seed + 3, rot + 0.4, turns - 1)}" fill="none" stroke="${lite}" stroke-width=".8" stroke-dasharray="3 3" opacity=".22"/></g>`;
}

/** A crayon stripe (tabby marking): a short thick stroke with a ragged edge. */
export function stripe(u: string, d: string, col: string, w = 7): string {
  return `<g filter="url(#c${u})"><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/></g>`;
}

// ---- shared face, at head centre (x, y), scale s ----
export function eyes(x: number, y: number, s: number, iris?: string): string {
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
export function muzzle(x: number, y: number, s: number, col: string): string {
  return `<ellipse cx="${x - 6 * s}" cy="${y + 12 * s}" rx="${8 * s}" ry="${6.5 * s}" fill="${col}"/><ellipse cx="${x + 6 * s}" cy="${y + 12 * s}" rx="${8 * s}" ry="${6.5 * s}" fill="${col}"/>`;
}
export function nose(x: number, y: number, s: number): string {
  return `<path d="M${x - 3.6 * s},${y + 5 * s} L${x + 3.6 * s},${y + 5 * s} L${x},${y + 9.5 * s}Z" fill="${PINK}" stroke="${PINK}" stroke-width="${0.8 * s}" stroke-linejoin="round"/>`;
}
export function mouthW(x: number, y: number, s: number): string {
  return `<path d="M${x - 5 * s},${y + 12 * s} Q${x - 4.5 * s},${y + 17 * s} ${x - 1.5 * s},${y + 15 * s} Q${x},${y + 13 * s} ${x},${y + 10 * s} M${x},${y + 13 * s} Q${x},${y + 13 * s} ${x + 1.5 * s},${y + 15 * s} Q${x + 4.5 * s},${y + 17 * s} ${x + 5 * s},${y + 12 * s}" fill="none" stroke="${INK}" stroke-width="${1.5 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function mouthOpen(x: number, y: number, s: number): string {
  return `<ellipse cx="${x}" cy="${y + 15 * s}" rx="${4.5 * s}" ry="${4.2 * s}" fill="#8a2a2a"/><ellipse cx="${x}" cy="${y + 17 * s}" rx="${2.6 * s}" ry="${1.8 * s}" fill="${PINK}"/>`;
}
export function whiskers(x: number, y: number, s: number, col = INK): string {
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
export function beret(x: number, y: number, s: number, u: string): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(-14) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="11" fill="#cf3a2c"/><path d="M-24,-2 Q-4,-22 26,-4Z" fill="#cf3a2c"/><path d="M-2,-14 q2,-8 6,-8" fill="none" stroke="#cf3a2c" stroke-width="4" stroke-linecap="round"/><path d="M-26,4 Q0,12 28,3" fill="none" stroke="#9e2a20" stroke-width="2" opacity=".6"/></g>`;
}

export type { CatLook } from "@/lib/museums";
import type { CatLook } from "@/lib/museums";

type CapStyle = { crown: string; seam: string; brim: string; rot: number; star?: string; side?: boolean };
export const LULU_CAP: CapStyle = { crown: "#cf3a2c", seam: "#9e2a20", brim: "#cf3a2c", star: "#fbf9f5", rot: -10 };
export const TT_CAP: CapStyle = { crown: "#23305e", seam: "#151d3d", brim: "#23305e", star: "#fbf9f5", side: true, rot: 6 };
export const LESLY_CAP: CapStyle = { crown: "#9cc7ea", seam: "#6c9cc6", brim: "#9cc7ea", rot: -6 };

/**
 * Baseball cap, front view, centred at (x, y) on a head whose top is near
 * (100, 50); `side` turns the brim out to one side.
 */
export function cap(x: number, y: number, s: number, u: string, o: CapStyle): string {
  const brim = o.side
    ? `<path d="M20,-6 Q52,-12 68,0 Q50,10 22,6Z" fill="${o.brim}"/><path d="M26,2 Q48,4 64,0" fill="none" stroke="${o.seam}" stroke-width="2.2" opacity=".6"/>`
    : `<path d="M-36,0 Q0,-6 36,0 Q42,15 0,19 Q-42,15 -36,0Z" fill="${o.brim}"/><path d="M-34,6 Q0,13 34,6" fill="none" stroke="${o.seam}" stroke-width="2.4" opacity=".55"/>`;
  const star = o.star
    ? `<path transform="translate(0 -15) scale(.9)" d="M0,-8 L2.3,-2.5 8,-2.5 3.5,1.2 5,7 0,3.6 -5,7 -3.5,1.2 -8,-2.5 -2.3,-2.5Z" fill="${o.star}"/>`
    : "";
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${o.rot}) scale(${s})"><path d="M-34,2 Q-35,-30 0,-33 Q35,-30 34,2 Q0,-4 -34,2Z" fill="${o.crown}"/><path d="M0,-33 Q-9,-16 -12,0 M0,-33 Q9,-16 12,0" fill="none" stroke="${o.seam}" stroke-width="2" opacity=".7"/><circle cx="0" cy="-33" r="3.6" fill="${o.seam}"/>${star}${brim}</g>`;
}

/** The red Florentine lily on a white disc, centred on (0, 0), about 24 units across. */
const LILY = `<circle r="11" fill="#fbf9f5"/><path d="M0,-8 C3,-4 3,0 0,3 C-3,0 -3,-4 0,-8Z M-2,2 C-6,-2 -9,-1 -9,2 C-7,1 -5,2 -3,5Z M2,2 C6,-2 9,-1 9,2 C7,1 5,2 3,5Z M-5,5 L5,5 L4,7 L-4,7Z M0,7 L-3,11 M0,7 L3,11" fill="#c8302a" stroke="#c8302a" stroke-width="1"/>`;

/** Florentine straw hat: wide soft brim, red band, white badge with the red lily. Centred on (x, y) on a head whose top is near (100, 50). */
export function strawHat(x: number, y: number, s: number, u: string, rot = -8): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<ellipse cx="0" cy="2" rx="56" ry="13" fill="#e6c57e"/>
<path d="M-50,0 Q0,12 50,0" fill="none" stroke="#c9a35c" stroke-width="2" opacity=".8"/>
<path d="M-44,4 Q0,16 44,4" fill="none" stroke="#c9a35c" stroke-width="1.6" opacity=".6"/>
<path d="M-28,0 Q-30,-30 0,-32 Q30,-30 28,0 Q0,6 -28,0Z" fill="#ecd08f"/>
<path d="M-22,-24 Q0,-30 22,-24 M-26,-14 Q0,-20 26,-14" fill="none" stroke="#c9a35c" stroke-width="1.6" opacity=".7"/>
<path d="M-28,-6 Q0,0 28,-6 L28,0 Q0,6 -28,0Z" fill="#c8302a"/>
<g transform="translate(16 -8) scale(.55)">${LILY}</g></g>`;
}

/** TT's violet knitted scarf, knotted at the neck with two tails (in place of his tie, Florence). Same space as TIE. */
export const VIOLA_SCARF = `<path d="M58,104 Q100,124 142,104 L144,118 Q100,138 56,118Z" fill="#6a3a9a"/>
<path d="M64,110 Q100,128 136,110" fill="none" stroke="#8a5cbc" stroke-width="2.4" opacity=".8"/>
<path d="M112,120 L120,166 L104,168 L100,124Z" fill="#6a3a9a"/><path d="M104,160 L120,158 M105,152 L118,150" stroke="#fbf9f5" stroke-width="3"/>
<path d="M118,166 l2,8 M112,167 l0,8 M106,168 l-1,7" stroke="#6a3a9a" stroke-width="2.4" stroke-linecap="round"/>`;

/** Lesly's Florentine headscarf: red with white dots and the lily, a tail at the back. Body-drawing space (head top near (100, 20)). */
export function headscarf(u: string): string {
  return `<g filter="url(#p${u})"><path d="M44,64 Q44,20 100,18 Q156,20 156,64 Q128,48 100,50 Q72,48 44,64Z" fill="#c8302a"/>
<path d="M150,52 Q170,70 166,100 Q156,92 152,74Z" fill="#c8302a"/><path d="M160,90 Q172,108 162,124 Q156,110 154,98Z" fill="#a82620"/>
${[60, 80, 100, 120, 140].map((x) => `<circle cx="${x}" cy="${40 - Math.abs(100 - x) / 6}" r="3.2" fill="#fbf9f5"/>`).join("")}
<g transform="translate(100 30) scale(.6)">${LILY.replace('r="11"', 'r="12"')}</g></g>`;
}

/** Tiger-head hat (hutou mao), the folk hat for small children: orange crown, two round ears, the brow mark, embroidered eyes, red trim. Centred on (x, y). */
export function tigerHat(x: number, y: number, s: number, u: string, rot = -6): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<circle cx="-30" cy="-26" r="11" fill="#e8892c"/><circle cx="30" cy="-26" r="11" fill="#e8892c"/>
<circle cx="-30" cy="-26" r="5.5" fill="#d8402e"/><circle cx="30" cy="-26" r="5.5" fill="#d8402e"/>
<path d="M-40,4 Q-42,-34 0,-36 Q42,-34 40,4 Q0,-2 -40,4Z" fill="#f0a13a"/>
<path d="M-40,4 Q0,-2 40,4 L40,10 Q0,4 -40,10Z" fill="#d8402e"/>
<path d="M-8,-30 h16 M-6,-24 h12 M-9,-18 h18 M0,-30 v12" stroke="#2A1C17" stroke-width="2.6" stroke-linecap="round"/>
<ellipse cx="-17" cy="-8" rx="7" ry="5" fill="#fbf9f5"/><ellipse cx="17" cy="-8" rx="7" ry="5" fill="#fbf9f5"/>
<circle cx="-17" cy="-8" r="2.6" fill="#2A1C17"/><circle cx="17" cy="-8" r="2.6" fill="#2A1C17"/>
<path d="M-36,-12 l-8,-2 M-36,-6 l-9,1 M36,-12 l8,-2 M36,-6 l9,1" stroke="#2A1C17" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-26,-30 l4,6 M26,-30 l-4,6" stroke="#2A1C17" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
}

/** TT's red silk scarf tied with a Chinese knot and a red tassel (in place of his tie, Beijing). Same space as TIE. */
export const KNOT_SCARF = `<path d="M60,104 Q100,122 140,104 L142,116 Q100,134 58,116Z" fill="#c8302a"/>
<path d="M66,110 Q100,126 134,110" fill="none" stroke="#e8513f" stroke-width="2.2" opacity=".8"/>
<g transform="translate(100 128) rotate(45)"><rect x="-8" y="-8" width="16" height="16" fill="#c8302a"/><path d="M-8,-3 h16 M-8,3 h16 M-3,-8 v16 M3,-8 v16" stroke="#8e1e1a" stroke-width="1.6"/></g>
<circle cx="100" cy="117" r="3" fill="#f2c14e"/>
<path d="M100,140 L100,146" stroke="#f2c14e" stroke-width="3"/><path d="M95,146 h10 l2,20 h-14Z" fill="#c8302a"/><path d="M97,150 v15 M100,150 v16 M103,150 v15" stroke="#8e1e1a" stroke-width="1"/>`;

/** KNOT_SCARF with a shorter tassel, for the countdown panel, where the long one hangs past the bottom edge. */
export const KNOT_SCARF_SHORT = KNOT_SCARF.replace(
  `<path d="M95,146 h10 l2,20 h-14Z" fill="#c8302a"/><path d="M97,150 v15 M100,150 v16 M103,150 v15" stroke="#8e1e1a" stroke-width="1"/>`,
  `<path d="M95,146 h10 l1.5,10 h-13Z" fill="#c8302a"/><path d="M97,149 v6 M100,149 v7 M103,149 v6" stroke="#8e1e1a" stroke-width="1"/>`,
);

/** Lesly's headscarf in blue-and-white porcelain colours: white ground, cobalt scrolls. Body-drawing space (head top near (100, 20)). */
export function porcelainScarf(u: string): string {
  const scroll = (x: number, y: number) =>
    `<path d="M${x - 8},${y} q4,-7 8,0 q4,7 8,0" fill="none" stroke="#24409a" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="${y - 2}" r="2.6" fill="#24409a"/>`;
  return `<g filter="url(#p${u})"><path d="M44,64 Q44,20 100,18 Q156,20 156,64 Q128,48 100,50 Q72,48 44,64Z" fill="#f4f1ea"/>
<path d="M46,58 Q100,40 154,58" fill="none" stroke="#24409a" stroke-width="3"/><path d="M58,30 Q100,16 142,30" fill="none" stroke="#24409a" stroke-width="2"/>
${scroll(76, 44)}${scroll(100, 38)}${scroll(124, 44)}
<path d="M150,52 Q170,70 166,100 Q156,92 152,74Z" fill="#f4f1ea"/><path d="M156,70 q6,10 4,22" fill="none" stroke="#24409a" stroke-width="2"/>
<path d="M160,90 Q172,108 162,124 Q156,110 154,98Z" fill="#24409a"/></g>`;
}

/** Lulu's taxi-yellow knit beanie with a black-and-white checker band and a pom-pom (New York). Centred on (x, y). */
export function taxiBeanie(x: number, y: number, s: number, u: string, rot = -8): string {
  const checks = Array.from({ length: 12 }, (_, i) => `<rect x="${-36 + i * 6}" y="${i % 2 ? -4 : 0}" width="6" height="4" fill="#2A1C17"/>`).join("");
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<circle cx="0" cy="-40" r="9" fill="#f6d34a"/><path d="M-6,-44 l12,8 M6,-44 l-12,8" stroke="#d9b22c" stroke-width="2"/>
<path d="M-36,6 Q-38,-36 0,-38 Q38,-36 36,6Z" fill="#f2c230"/>
<path d="M-24,-26 v28 M-12,-32 v34 M0,-34 v36 M12,-32 v34 M24,-26 v28" stroke="#d9a71e" stroke-width="2" opacity=".7"/>
<rect x="-37" y="-4" width="74" height="12" fill="#fbf9f5"/>${checks}<rect x="-37" y="4" width="74" height="5" fill="#f2c230"/></g>`;
}

/** TT's necktie in Mondrian's grid: white with black lines and red, blue and yellow blocks (in place of his tie, New York). Same space as TIE; `s` enlarges it from the knot. */
export function gridTie(u: string, s = 1): string {
  const d = "M92,110 L108,110 L104,118 L110,148 L100,160 L90,148 L96,118Z";
  return `<g transform="translate(100 112) scale(${s}) translate(-100 -112)"><clipPath id="gt${u}"><path d="${d}"/></clipPath>
<path d="${d}" fill="#fbf9f5"/>
<g clip-path="url(#gt${u})"><rect x="88" y="108" width="12" height="14" fill="#cf3a2c"/><rect x="100" y="132" width="12" height="16" fill="#2a4fb0"/><rect x="88" y="148" width="12" height="14" fill="#f2c230"/>
<path d="M88,122 h24 M88,132 h24 M88,148 h24 M100,108 v56" stroke="#2A1C17" stroke-width="2"/></g></g>`;
}

/** Lesly's headscarf in Broadway Boogie Woogie's colours: off-white ground, yellow bands dotted red, blue and grey. Body-drawing space (head top near (100, 20)). */
export function boogieScarf(u: string): string {
  const band = (d: string) => `<path d="${d}" fill="none" stroke="#f2c230" stroke-width="6" stroke-linecap="round"/>`;
  const dot = (x: number, y: number, c: string) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="${c}"/>`;
  return `<g filter="url(#p${u})"><path d="M44,64 Q44,20 100,18 Q156,20 156,64 Q128,48 100,50 Q72,48 44,64Z" fill="#f4f1ea"/>
${band("M50,54 Q100,36 150,54")}${band("M62,30 Q100,18 138,30")}${band("M78,22 L74,52")}${band("M122,22 L126,52")}
${dot(64, 48, "#cf3a2c")}${dot(90, 41, "#2a4fb0")}${dot(112, 41, "#9b9893")}${dot(138, 48, "#cf3a2c")}${dot(100, 21, "#2a4fb0")}
<path d="M150,52 Q170,70 166,100 Q156,92 152,74Z" fill="#f4f1ea"/>${band("M156,64 q8,14 6,30")}
<path d="M160,90 Q172,108 162,124 Q156,110 154,98Z" fill="#cf3a2c"/></g>`;
}

/** A small red tulip on a short stem with one leaf (Amsterdam). Centred on its cup at (x, y). */
export function tulip(x: number, y: number, s = 1, rot = 0, col = "#d8402e"): string {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,6 Q-2,22 2,34" stroke="#4f7d34" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M1,26 Q12,18 14,8 Q6,14 1,20Z" fill="#5e8c3a"/>
<path d="M-9,-6 Q-10,8 0,9 Q10,8 9,-6 L5,-1 L0,-9 L-5,-1Z" fill="${col}"/><path d="M0,-9 L-2,4 M0,-9 L3,4" stroke="#9e2a20" stroke-width="1.2" opacity=".6"/></g>`;
}

/** Lulu's knit beanie in Dutch orange with a white rib and a red tulip pinned on (Amsterdam). Centred on (x, y). */
export function oranjeBeanie(x: number, y: number, s: number, u: string, rot = -8): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<circle cx="0" cy="-40" r="9" fill="#f08a24"/><path d="M-6,-44 l12,8 M6,-44 l-12,8" stroke="#c96b12" stroke-width="2"/>
<path d="M-36,6 Q-38,-36 0,-38 Q38,-36 36,6Z" fill="#ef7d1a"/>
<path d="M-24,-26 v28 M-12,-32 v34 M0,-34 v36 M12,-32 v34 M24,-26 v28" stroke="#c96b12" stroke-width="2" opacity=".7"/>
<rect x="-37" y="-4" width="74" height="12" fill="#fbf9f5"/><path d="M-30,-4 v12 M-20,-4 v12 M-10,-4 v12 M0,-4 v12 M10,-4 v12 M20,-4 v12 M30,-4 v12" stroke="#e2ddd2" stroke-width="2"/>
${tulip(24, -18, 0.8, 18)}</g>`;
}

/** TT's necktie in Delft blue: white tiles with blue corner flourishes and a little windmill (in place of his tie, Amsterdam). Same space as TIE; `s` enlarges it from the knot. */
export function delftTie(u: string, s = 1): string {
  const d = "M92,110 L108,110 L104,118 L110,148 L100,160 L90,148 L96,118Z";
  return `<g transform="translate(100 112) scale(${s}) translate(-100 -112)"><clipPath id="dt${u}"><path d="${d}"/></clipPath>
<path d="${d}" fill="#f6f4ee"/>
<g clip-path="url(#dt${u})"><path d="M88,122 h24 M88,136 h24 M88,150 h24 M100,108 v56" stroke="#9fb3d9" stroke-width="1"/>
<path d="M90,124 q3,3 0,6 M110,124 q-3,3 0,6 M90,138 q3,3 0,6 M110,138 q-3,3 0,6" stroke="#2a4fa0" stroke-width="1.4" fill="none"/>
<g stroke="#2a4fa0" stroke-width="1.6" fill="none"><path d="M100,142 v-10 M95,132 l10,6 M105,132 l-10,6"/><path d="M98,148 h4 v-6 h-4z" fill="#2a4fa0"/></g>
<circle cx="100" cy="116" r="3" fill="#2a4fa0"/></g>
<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.2"/></g>`;
}

/** A sunflower head: petals round a brown seed disc, centred on (x, y) (the Van Gogh Museum). */
export const sunflowerHead = (x: number, y: number, s = 1, rot = 0) => {
  let p = "";
  for (let i = 0; i < 12; i++) p += `<ellipse cx="0" cy="-9" rx="3.4" ry="7" fill="${i % 2 ? "#f2b822" : "#e89c12"}" transform="rotate(${i * 30})"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${p}<circle r="6.4" fill="#6b4320"/><circle r="3.6" fill="#4a2c14"/></g>`;
};

/** An almond-blossom sprig: a dark twig with white-pink five-petal flowers and a bud, centred on (x, y) (the Van Gogh Museum). */
export const almondSprig = (x: number, y: number, s = 1, rot = 0) => {
  const fl = (fx: number, fy: number, r: number) => {
    let p = "";
    for (let i = 0; i < 5; i++) p += `<ellipse cx="0" cy="${-r}" rx="${(r * 0.62).toFixed(2)}" ry="${(r * 0.8).toFixed(2)}" fill="#fbf7f1" transform="rotate(${i * 72})"/>`;
    return `<g transform="translate(${fx} ${fy})">${p}<circle r="${(r * 0.38).toFixed(2)}" fill="#e9a3a8"/><circle r="${(r * 0.16).toFixed(2)}" fill="#b5553e"/></g>`;
  };
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-18,14 Q-4,4 6,-4 Q14,-10 22,-20 M2,0 Q8,6 16,6" stroke="#4a3426" stroke-width="2.6" fill="none" stroke-linecap="round"/>
${fl(-6, 4, 6.4)}${fl(12, -10, 5.6)}${fl(17, 5, 4.6)}<ellipse cx="22" cy="-20" rx="2.6" ry="3.6" fill="#e9a3a8" transform="rotate(30 22 -20)"/></g>`;
};

/** Lulu's soft painter's cap in cobalt blue with a sunflower pinned on the side (the Van Gogh Museum). Centred on (x, y). */
export function painterCap(x: number, y: number, s: number, u: string, rot = -8): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<path d="M-38,4 Q-44,-30 -6,-36 Q34,-40 40,-12 Q42,0 36,4 Q0,-2 -38,4Z" fill="#2f55a8"/>
<path d="M-30,-20 Q0,-30 30,-22 M-34,-8 Q0,-16 36,-8" stroke="#1f3d82" stroke-width="2" fill="none" opacity=".7"/>
<path d="M-40,2 Q0,-6 38,2 Q40,12 0,13 Q-42,12 -40,2Z" fill="#1f3d82"/>
<path d="M-22,-30 q6,-4 12,-2 M8,-34 q8,0 12,4" stroke="#6d8fd6" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
${sunflowerHead(26, -16, 1.05, 10)}</g>`;
}

/** TT's necktie in chrome yellow with short cobalt-blue brushstrokes (the Van Gogh Museum). Same space as TIE; `s` enlarges it from the knot. */
export function brushTie(u: string, s = 1): string {
  const d = "M92,110 L108,110 L104,118 L110,148 L100,160 L90,148 L96,118Z";
  return `<g transform="translate(100 112) scale(${s}) translate(-100 -112)"><clipPath id="bt${u}"><path d="${d}"/></clipPath>
<path d="${d}" fill="#f2c230"/>
<g clip-path="url(#bt${u})" stroke-linecap="round" fill="none"><path d="M94,122 q4,-3 8,0 M99,130 q4,-3 8,0 M92,138 q4,-3 8,0 M100,146 q4,-3 7,0 M94,153 q3,-2 6,0" stroke="#2f55a8" stroke-width="2"/>
<path d="M104,124 q2,2 4,1 M95,145 q2,2 4,1 M102,138 q2,-2 4,-1" stroke="#e08a12" stroke-width="1.6"/></g>
<path d="M92,110 L108,110 L104,118 L96,118Z" fill="#d9a31c"/>
<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.2"/></g>`;
}

/** Lulu's white paper deli cap (folded, boat-shaped) with a blue band and a sesame-bagel pin (The Met). Centred on (x, y). */
export function deliCap(x: number, y: number, s: number, u: string, rot = -8): string {
  const seeds = [[-4, -3], [3, -5], [5, 2], [-3, 4], [0, 0]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.6" ry=".9" fill="#fbf3dc"/>`).join("");
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<path d="M-42,4 Q-30,-30 0,-34 Q30,-30 42,4 Q0,-4 -42,4Z" fill="#fbf9f5"/>
<path d="M-40,2 Q0,-8 40,2 L38,-6 Q0,-16 -38,-6Z" fill="#2357a8"/>
<path d="M0,-34 L-4,0 M-22,-22 q10,6 18,4" stroke="#e2ddd2" stroke-width="2" fill="none"/>
<g transform="translate(22 -16)"><circle r="8.5" fill="#dfa65b" stroke="${INK}" stroke-width="1.2"/><circle r="2.6" fill="#fbf9f5" stroke="${INK}" stroke-width=".8"/>${seeds}</g></g>`;
}

/** TT's necktie in faience blue with dark lotus flowers, a nod to William the hippo (The Met). Same space as TIE; `s` enlarges it from the knot. */
export function lotusTie(u: string, s = 1): string {
  const d = "M92,110 L108,110 L104,118 L110,148 L100,160 L90,148 L96,118Z";
  const lotus = (x: number, y: number) =>
    `<path d="M${x},${y + 4} q-5,-4 -4,-10 q3,2 4,5 q1,-6 0,-10 q3,4 2,10 q2,-3 5,-5 q1,6 -4,10Z" fill="#1d3f7a"/><path d="M${x},${y + 4} v5" stroke="#1d3f7a" stroke-width="1.2"/>`;
  return `<g transform="translate(100 112) scale(${s}) translate(-100 -112)"><clipPath id="lt${u}"><path d="${d}"/></clipPath>
<path d="${d}" fill="#2f9ab8"/><g clip-path="url(#lt${u})">${lotus(98, 124)}${lotus(103, 138)}${lotus(97, 150)}
<path d="M88,131 q6,-3 12,0 t12,0 M88,145 q6,-3 12,0 t12,0" stroke="#7cc6d8" stroke-width="1.4" fill="none"/></g>
<path d="M92,110 L108,110 L104,118 L96,118Z" fill="#23809c"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="1.2"/></g>`;
}

/**
 * Lesly's turban wrap in the dark green of a millefleurs tapestry, scattered
 * with tiny flowers (the Unicorn Tapestries, The Met), with the yellow knot on
 * top; the falling tail and the pearl are drawn as in her own look. Same space
 * as the scarves (top near (100, 20)).
 */
export function millefleursWrap(u: string): string {
  const fl = (x: number, y: number, c: string) =>
    `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-2.6" rx="1.5" ry="2.4" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="1.2" fill="#f2c14e"/></g>`;
  const pts: [number, number, string][] = [[62, 52, "#fbf7f1"], [78, 40, "#d8402e"], [96, 34, "#fbf7f1"], [114, 38, "#e98aa0"], [132, 44, "#fbf7f1"], [146, 54, "#d8402e"], [86, 50, "#e98aa0"], [120, 50, "#fbf7f1"], [104, 46, "#d8402e"], [70, 30, "#e98aa0"], [100, 24, "#fbf7f1"], [130, 28, "#d8402e"]];
  return `<g filter="url(#p${u})"><path d="M44,62 Q46,22 100,20 Q154,22 158,62 Q130,48 100,50 Q70,48 44,62Z" fill="#1f4a34"/>
<path d="M60,46 Q100,30 144,46 M54,56 Q100,40 150,56" fill="none" stroke="#163a28" stroke-width="3" stroke-linecap="round"/>
${pts.map(([x, y, c]) => fl(x, y, c)).join("")}<path d="M72,58 q3,-6 6,0 M124,58 q3,-6 6,0" stroke="#5e8c3a" stroke-width="2" fill="none"/>
<path d="M136,26 Q156,16 162,40 Q150,34 140,38Z" fill="#f2c14e"/></g>`;
}

/** Lulu's black bowler hat with a red band and a tiny teacup pin (the British Museum, London). Centred on (x, y). */
export function bowler(x: number, y: number, s: number, u: string, rot = -8): string {
  return `<g filter="url(#p${u})" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
<path d="M-46,6 Q-44,-2 -30,0 Q-30,-36 0,-38 Q30,-36 30,0 Q44,-2 46,6 Q0,14 -46,6Z" fill="#26221f"/>
<path d="M-30,-4 Q0,2 30,-4 L30,-12 Q0,-6 -30,-12Z" fill="#b3122e"/>
<path d="M-18,-30 q10,-6 22,-4" stroke="#4a443e" stroke-width="3" fill="none" stroke-linecap="round"/>
<g transform="translate(18 -8)"><path d="M-6,-5 h12 q-1,8 -6,8 q-5,0 -6,-8Z" fill="#f6f3ec"/><path d="M-5,-2 h10" stroke="#2a4fb0" stroke-width="1.4"/><path d="M6,-3 q4,0 3,3 q-1,2 -4,2" fill="none" stroke="#f6f3ec" stroke-width="1.4"/><ellipse cx="0" cy="4" rx="8" ry="1.8" fill="#f6f3ec"/></g></g>`;
}

/** TT's necktie in deep red with little ivory chess kings, a nod to the Lewis Chessmen (the British Museum). Same space as TIE; `s` enlarges it from the knot. */
export function chessTie(u: string, s = 1): string {
  const d = "M92,110 L108,110 L104,118 L110,148 L100,160 L90,148 L96,118Z";
  const king = (x: number, y: number) => `<g transform="translate(${x} ${y})"><path d="M-3,5 h6 l-1,-6 q2,-2 0,-4 h-4 q-2,2 0,4Z" fill="#f2e6c8"/><circle cx="0" cy="-6" r="1.6" fill="#f2e6c8"/></g>`;
  return `<g transform="translate(100 112) scale(${s}) translate(-100 -112)"><clipPath id="ct${u}"><path d="${d}"/></clipPath>
<path d="${d}" fill="#8e1b2c"/><g clip-path="url(#ct${u})">${king(100, 126)}${king(96, 141)}${king(104, 152)}
<path d="M88,133 h24 M88,147 h24" stroke="#c9a060" stroke-width="1" stroke-dasharray="2 2"/></g>
<path d="M92,110 L108,110 L104,118 L96,118Z" fill="#6e1422"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="1.2"/></g>`;
}

/** Small gold cats sitting tall, for Lesly's turban in London (after the Gayer-Anderson Cat). */
const goldCat = (x: number, y: number, k = 1.5) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3,6 q-2,-6 0,-10 l-1,-4 l2,2 h2 l2,-2 l-1,4 q2,4 0,10Z" fill="#e0b54a"/><circle cx="1" cy="2" r=".7" fill="#1d3f7a"/></g>`;

/** Lulu's hat in each look, on the sitting body or the head (top near (100, 50)). */
const luluHat = (u: string, look: CatLook, y = 44) =>
  look === "usa"
    ? cap(100, y, 1.22, u, LULU_CAP)
    : look === "florence"
      ? strawHat(100, y - 6, 1, u)
      : look === "beijing"
        ? tigerHat(100, y + 10, 1.2, u)
        : look === "newyork"
          ? taxiBeanie(100, y - 6, 1.1, u)
          : look === "amsterdam"
            ? oranjeBeanie(100, y - 6, 1.1, u)
            : look === "vgm"
              ? painterCap(100, y - 4, 1.1, u)
              : look === "met"
                ? deliCap(100, y - 4, 1.1, u)
                : look === "london"
                  ? bowler(100, y - 6, 1.05, u)
                  : beret(104, 34, 1, u);

const svgOpen = (vb: string, title: string, extra = "") =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"'} ${extra}>`;

/** Lulu sitting, belly extra round and full, eyes shut happily, crumbs about. Bold teal ground. */
export function luluFullSvg(u: string, title = "", look: CatLook = "paris"): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#2a8c82"/></g>
<g transform="translate(10 14)">${body(u, LULU, 8)}
${squint(100, 76, 1)}${nose(100, 76, 1)}${mouthW(100, 76, 1)}${whiskers(100, 76, 1)}
${luluHat(u, look, 43)}
<g filter="url(#p${u})"><circle cx="52" cy="200" r="3" fill="#e8b66a"/><circle cx="150" cy="198" r="2.4" fill="#c9762a"/><circle cx="160" cy="190" r="2" fill="#e8b66a"/></g></g></svg>`;
}

/** Lulu's head and paws, mouth open on the end of the baguette. No background (it sits on the bar). */
export function luluBiteSvg(u: string, title = "", look: CatLook = "paris"): string {
  return `${svgOpen("8 0 184 140", title)}<defs>${filters(u)}<clipPath id="h${u}"><path d="${HEAD}"/></clipPath></defs>
<g filter="url(#p${u})"><path d="${HEAD}" fill="#e4e2df"/><path d="${EARS_IN}" fill="${PINK}" opacity=".75"/></g>
<g clip-path="url(#h${u})">${stripe(u, "M86,40 L88,58 M100,36 L100,56 M114,40 L112,58", "#4c4a4a", 5)}${stripe(u, "M22,96 Q34,98 42,108 M178,96 Q166,98 158,108", "#9a9794", 6)}</g>
<g filter="url(#p${u})">${muzzle(100, 78, 1, "#fbf9f5")}</g>
${eyes(100, 74, 1, "#5d8fd0")}${nose(100, 78, 1)}${mouthOpen(100, 78, 1)}${whiskers(100, 78, 1)}
${luluHat(u, look)}</svg>`;
}
const HEAD = "M44,84 L46,16 Q60,22 84,50 Q100,46 116,50 Q140,22 154,16 L156,84 Q166,132 100,134 Q34,132 44,84Z";

/** Lulu sitting, normal pose, blue eyes (used in the preview sheet). */
export function luluSvg(u: string, title = ""): string {
  return `${svgOpen("0 0 220 236", title)}<defs>${filters(u)}</defs>
<g filter="url(#p${u})"><rect x="2" y="2" width="216" height="232" rx="22" fill="#f0b23a"/></g>
<g transform="translate(10 14)">${body(u, LULU)}${eyes(100, 74, 1, "#5d8fd0")}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1)}${beret(104, 34, 1, u)}</g></svg>`;
}

/**
 * Lulu as the "Start here" tour guide: sitting, one paw up holding a guide's
 * pennant on a stick, in the museum's look (Paris: beret and a blue, white
 * and red pennant; USA: cap and a striped pennant with a star; Florence:
 * straw hat and a white pennant with the red lily; Beijing: tiger-head hat
 * and a yellow pennant edged in red with a little red knot; New York:
 * taxi-yellow beanie and a white pennant in Mondrian's grid; Amsterdam:
 * orange beanie and a pennant in the Dutch red, white and blue). No background.
 */
export function luluGuideSvg(u: string, title = "", look: CatLook = "paris"): string {
  const pennant =
    look === "usa"
      ? `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><g clip-path="url(#f${u})"><rect x="0" y="0" width="40" height="26" fill="#fbf9f5"/>` +
        [0, 2, 4].map((i) => `<rect x="0" y="${i * 4.4}" width="40" height="4.4" fill="#cf3a2c"/>`).join("") +
        `<rect x="0" y="0" width="15" height="13" fill="#23305e"/><path transform="translate(7.5 6.5) scale(.55)" d="M0,-8 L2.3,-2.5 8,-2.5 3.5,1.2 5,7 0,3.6 -5,7 -3.5,1.2 -8,-2.5 -2.3,-2.5Z" fill="#fbf9f5"/></g>`
      : look === "florence"
      ? `<path d="M0,0 L40,13 L0,26Z" fill="#fbf9f5"/><g transform="translate(12 13) scale(.62)">${LILY.replace('<circle r="11" fill="#fbf9f5"/>', "")}</g>`
      : look === "newyork"
      ? `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><path d="M0,0 L40,13 L0,26Z" fill="#fbf9f5"/><g clip-path="url(#f${u})"><rect x="0" y="0" width="9" height="9" fill="#cf3a2c"/><rect x="9" y="15" width="9" height="11" fill="#2a4fb0"/><rect x="18" y="9" width="8" height="6" fill="#f2c230"/><path d="M0,9 h40 M0,15 h40 M9,0 v26 M18,0 v26 M26,0 v26" stroke="#2A1C17" stroke-width="1.6"/></g>`
      : look === "amsterdam"
      ? `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><g clip-path="url(#f${u})"><rect x="0" y="0" width="40" height="8.7" fill="#cf3a2c"/><rect x="0" y="8.7" width="40" height="8.6" fill="#fbf9f5"/><rect x="0" y="17.3" width="40" height="8.7" fill="#2a4fa0"/></g>`
      : look === "vgm"
      ? `<path d="M0,0 L40,13 L0,26Z" fill="#5fa3a0"/>${almondSprig(12, 14, 0.5, 0)}`
      : look === "met"
      ? `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><path d="M0,0 L40,13 L0,26Z" fill="#fbf9f5"/><g clip-path="url(#f${u})"><rect x="0" y="0" width="40" height="5" fill="#2357a8"/><rect x="0" y="21" width="40" height="5" fill="#2357a8"/></g><g transform="translate(12 13)"><circle r="5.6" fill="#dfa65b" stroke="${INK}" stroke-width=".9"/><circle r="1.7" fill="#fbf9f5"/></g>`
      : look === "london"
      ? `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><g clip-path="url(#f${u})"><rect x="0" y="0" width="40" height="26" fill="#23305e"/><path d="M0,0 L40,26 M0,26 L40,0" stroke="#fbf9f5" stroke-width="5"/><path d="M0,0 L40,26 M0,26 L40,0" stroke="#cf3a2c" stroke-width="1.8"/><path d="M16,0 v26 M0,13 h40" stroke="#fbf9f5" stroke-width="7"/><path d="M16,0 v26 M0,13 h40" stroke="#cf3a2c" stroke-width="4"/></g>`
      : look === "beijing"
      ? `<path d="M0,0 L40,13 L0,26Z" fill="#e3a92f"/><path d="M0,0 L40,13 L0,26" fill="none" stroke="#c8302a" stroke-width="3"/><g transform="translate(13 13) rotate(45)"><rect x="-4" y="-4" width="8" height="8" fill="#c8302a"/></g>`
      : `<clipPath id="f${u}"><path d="M0,0 L40,13 L0,26Z"/></clipPath><g clip-path="url(#f${u})"><rect x="0" y="0" width="14" height="26" fill="#2a3f8f"/><rect x="14" y="0" width="13" height="26" fill="#fbf9f5"/><rect x="27" y="0" width="13" height="26" fill="#cf3a2c"/></g>`;
  return `${svgOpen("0 -34 252 270", title)}<defs>${filters(u)}</defs>
<g transform="translate(6 14)">
<g filter="url(#p${u})"><path d="M184,150 L194,-30" stroke="#7a5532" stroke-width="5.5" stroke-linecap="round"/><g transform="translate(194 -30) rotate(6) scale(1.45)">${pennant}<path d="M0,0 L40,13 L0,26Z" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/></g></g>
${body(u, LULU)}${eyes(100, 74, 1, "#5d8fd0")}${nose(100, 78, 1)}${mouthW(100, 78, 1)}${whiskers(100, 78, 1)}${luluHat(u, look)}
<g filter="url(#p${u})"><path d="M150,140 Q170,128 184,98" fill="none" stroke="#e4e2df" stroke-width="24" stroke-linecap="round"/>
<path d="M162,132 q8,-6 12,-14" fill="none" stroke="#9a9794" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="187" cy="92" rx="15" ry="13" fill="#e4e2df"/><path d="M179,84 v6 M187,81 v7 M195,84 v6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/></g></g></svg>`;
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
export function leslyAvatar(u: string, look: CatLook = "paris") {
  const usa = look === "usa";
  const florence = look === "florence";
  const beijing = look === "beijing";
  const newyork = look === "newyork";
  const s = 1.5, x = 100, y = 98;
  const head = "M30,124 L28,40 Q50,48 74,72 Q100,66 126,72 Q150,48 172,40 L170,124 Q184,186 100,190 Q16,186 30,124Z";
  const body =
    `<defs>${filters(u)}<clipPath id="h${u}"><path d="${head}"/></clipPath></defs>` +
    `<g filter="url(#p${u})"><rect x="-20" y="-20" width="240" height="240" fill="#d8402e"/>` +
    (usa || florence || beijing || newyork ? "" : `<path d="M150,60 Q190,90 186,150 Q182,190 166,200 Q160,150 150,110Z" fill="#f2c14e"/>`) +
    `<path d="M10,240 Q14,176 100,170 Q186,176 190,240Z" fill="#2f55b0"/>` +
    `<path d="${head}" fill="#f8efdc"/></g>` +
    `<g clip-path="url(#h${u})">${patch(u, 46, 150, 30, 26, 2, "#e98a3a", 0.4)}${patch(u, 160, 150, 22, 26, 5, INK, -0.2)}${patch(u, 70, 58, 22, 14, 6, INK, 0.3)}</g>` +
    (usa
      ? cap(100, 66, 1.7, u, LESLY_CAP)
      : florence
      ? `<g transform="translate(100 38) scale(1.07 1.29) translate(-100 -20)">${headscarf(u)}</g>`
      : beijing
      ? `<g transform="translate(100 38) scale(1.07 1.29) translate(-100 -20)">${porcelainScarf(u)}</g>`
      : newyork
      ? `<g transform="translate(100 38) scale(1.07 1.29) translate(-100 -20)">${boogieScarf(u)}</g>`
      : look === "met"
      ? `<g transform="translate(100 38) scale(1.07 1.29) translate(-100 -20)">${millefleursWrap(u)}</g>`
      : `<g filter="url(#p${u})"><path d="M40,92 Q42,40 100,38 Q158,40 162,92 Q132,72 100,74 Q68,72 40,92Z" fill="${look === "london" ? "#1f5fa8" : "#2f55b0"}"/>` +
        `<path d="M54,70 Q100,52 148,70" fill="none" stroke="${look === "london" ? "#174c88" : "#21418e"}" stroke-width="4" stroke-linecap="round"/>` +
        `<path d="M140,42 Q166,30 172,62 Q158,54 146,58Z" fill="#f2c14e"/></g>` +
        (look === "amsterdam" ? `<g filter="url(#p${u})">${tulip(152, 58, 1.1, 24)}</g>` : "") +
        (look === "vgm" ? `<g filter="url(#p${u})">${almondSprig(148, 56, 1.25, 8)}</g>` : "") +
        (look === "london" ? `<g filter="url(#p${u})">${[[62, 76], [82, 62], [104, 56], [126, 60], [144, 72]].map(([cx, cy]) => goldCat(cx, cy, 1.7)).join("")}</g>` : "")) +
    `<g filter="url(#p${u})">${muzzle(x, y, s, "#fffaf0")}</g>` +
    nose(x, y, s) +
    whiskers(x, y, s) +
    `<circle cx="30" cy="150" r="11" fill="#f4f1ea"/><circle cx="30" cy="150" r="11" fill="none" stroke="#b9b2a4" stroke-width="1.6"/><circle cx="26.5" cy="146.5" r="3.4" fill="#fff"/>`;
  return { body, eyes: eyes(x, y - 2, s), mouth: mouthW(x, y, s), mouthOpen: mouthOpen(x, y, s) };
}


/**
 * TT on the cover: a play-bow pounce. Front low, rear up and wiggling, tail
 * whipping, ears twitching; he springs at the ball (stretch), lands (squash)
 * and bats it, so it spins and hops while its strand writes `big` (the
 * countdown) with `small` under it. A loop of yarn has caught his front paw.
 * CSS animation only, off under prefers-reduced-motion (the pose and the
 * number stay). Coordinates: 320 x 210, bold ultramarine ground.
 */
export function ttYarnScene(u: string, big: string, small: string, title: string, look: CatLook = "paris"): string {
  const fs = big.length > 3 ? 44 : 78;
  const ny = fs > 60 ? 104 : 92;
  const font = "font-family:var(--font-gaegu),Gaegu,'Comic Sans MS',cursive";
  const FUR = "#a08d78", DARK = "#5a4a3c", CREAM = "#f7f1e6", YARN = "#f08a6c";
  // Silhouette: chest low on the left, back rising to a raised rump, hind leg down.
  const SIL = "M150,178 Q156,150 190,130 Q214,96 252,90 Q292,86 294,122 Q296,148 286,166 L290,188 Q278,197 264,190 L262,168 Q236,160 214,178 Q190,186 150,178Z";
  const HEADP = "M44,84 Q42,46 100,46 Q158,46 156,84 Q166,132 100,134 Q34,132 44,84Z";
  const box = (o: string) => `transform-box:view-box;transform-origin:${o}`;
  // The cream tag behind the small line: about 10 units a letter, at most the 104 the line is squeezed to, plus padding.
  const tagW = Math.min(104, small.length * 10) + 14;
  return `${svgOpen("0 0 320 210", title)}<defs>${filters(u)}<clipPath id="s${u}"><path d="${SIL}"/></clipPath><clipPath id="k${u}"><path d="${HEADP}"/></clipPath></defs>
<style>
.ty${u} .n{stroke-dasharray:520;stroke-dashoffset:520;animation:ty${u}d 2.4s .3s ease-out forwards}
.ty${u} .s{stroke-dasharray:400;stroke-dashoffset:400;animation:ty${u}d 2s ease-out forwards}
.ty${u} .f{opacity:0;animation:ty${u}f .8s 2.2s forwards}
.ty${u} .hop{${box("200px 194px")};animation:ty${u}hop 2.8s cubic-bezier(.4,0,.3,1) infinite}
.ty${u} .wig{${box("140px 190px")};animation:ty${u}wig 2.8s ease-in-out infinite}
.ty${u} .head{${box("170px 160px")};animation:ty${u}head 2.8s ease-in-out infinite}
.ty${u} .el{${box("120px 152px")};animation:ty${u}ear 1.4s ease-in-out infinite}
.ty${u} .er{${box("150px 146px")};animation:ty${u}ear 1.4s .35s ease-in-out infinite}
.ty${u} .tail{${box("288px 112px")};animation:ty${u}tail .7s ease-in-out infinite alternate}
.ty${u} .tie{${box("158px 156px")};animation:ty${u}tie 1.4s ease-in-out infinite alternate}
.ty${u} .ball{${box("104px 196px")};animation:ty${u}ball 2.8s cubic-bezier(.3,0,.3,1) infinite}
.ty${u} .spin{${box("104px 176px")};animation:ty${u}spin 2.8s ease-in-out infinite}
.ty${u} .zip{opacity:0;animation:ty${u}zip 2.8s linear infinite}
@keyframes ty${u}d{to{stroke-dashoffset:0}}
@keyframes ty${u}f{to{opacity:1}}
@keyframes ty${u}hop{0%,8%{transform:none}22%{transform:scale(1.04,.93)}38%{transform:scale(1.06,.9)}48%{transform:translate(-14px,-16px) scale(.93,1.09) rotate(-5deg)}58%{transform:translate(-8px,0) scale(1.1,.86)}68%{transform:translate(-3px,-2px) scale(.97,1.04)}80%,100%{transform:none}}
@keyframes ty${u}wig{0%,10%,44%,100%{transform:none}16%{transform:rotate(-2.4deg)}22%{transform:rotate(2.4deg)}28%{transform:rotate(-2.4deg)}34%{transform:rotate(2.4deg)}40%{transform:rotate(-1deg)}}
@keyframes ty${u}head{0%,100%{transform:rotate(-10deg)}30%{transform:rotate(-16deg) translateY(2px)}50%{transform:rotate(4deg) translateY(-2px)}64%{transform:rotate(-6deg)}}
@keyframes ty${u}ear{0%,60%,100%{transform:none}70%{transform:rotate(-14deg)}80%{transform:rotate(6deg)}}
@keyframes ty${u}tail{from{transform:rotate(-14deg)}to{transform:rotate(18deg)}}
@keyframes ty${u}tie{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
@keyframes ty${u}ball{0%,46%{transform:none}52%{transform:translate(-12px,-22px) scale(.92,1.1)}60%{transform:translate(-20px,0) scale(1.18,.82)}66%{transform:translate(-22px,-6px)}74%{transform:translate(-20px,0) scale(1.06,.94)}88%,100%{transform:none}}
@keyframes ty${u}spin{0%,46%{transform:none}74%{transform:rotate(-260deg)}100%{transform:rotate(-360deg)}}
@keyframes ty${u}zip{0%,46%{opacity:0}50%,60%{opacity:1}68%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.ty${u} *{animation:none!important}.ty${u} .n,.ty${u} .s{stroke-dashoffset:0}.ty${u} .f{opacity:1}.ty${u} .zip{opacity:0}}
</style>
<g class="ty${u}">
${countdownBackdrop(u, look)}
<path class="s" d="M88,182 C60,196 22,192 20,160 C18,138 34,126 48,${ny + 6}" fill="none" stroke="${YARN}" stroke-width="3" stroke-linecap="round"/>
<text x="74" y="${ny}" text-anchor="middle" style="${font}" font-weight="700" font-size="${fs}" class="n" fill="none" stroke="${YARN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${big}</text>
<text x="74" y="${ny}" text-anchor="middle" style="${font}" font-weight="700" font-size="${fs}" class="f" fill="${YARN}" opacity=".45">${big}</text>
<g class="f"><g filter="url(#p${u})"><rect x="${(62 - tagW / 2).toFixed(1)}" y="120" width="${tagW.toFixed(1)}" height="23" rx="7" fill="#fbf3e0" transform="rotate(-2 62 131)"/></g>
<text x="62" y="137" text-anchor="middle" style="${font}" font-size="19"${small.length > 12 ? ' textLength="104" lengthAdjust="spacingAndGlyphs"' : ""} fill="${INK}" transform="rotate(-2 62 131)">${small}</text></g>
<g class="zip" fill="none" stroke="#fbf3e0" stroke-width="2.4" stroke-linecap="round"><path d="M78,150 l-8,-6 M84,140 l-3,-9 M96,138 l2,-9"/></g>
<g class="ball"><g class="spin">${patch(u, 104, 176, 20, 20, 12, YARN, 0, "#fff3e8")}
<path d="M88,168 Q104,174 120,166 M86,180 Q104,188 122,178 M98,157 Q110,176 100,195" fill="none" stroke="#c9604a" stroke-width="2" stroke-linecap="round"/></g></g>
<g class="hop"><g class="wig">
<g class="tail"><g filter="url(#p${u})"><path d="M288,114 Q314,96 302,66 Q294,44 308,30" fill="none" stroke="${FUR}" stroke-width="14" stroke-linecap="round"/></g>
<path d="M288,114 Q314,96 302,66 Q294,44 308,30" fill="none" stroke="${DARK}" stroke-width="14" stroke-dasharray="5 9" opacity=".85"/></g>
<g filter="url(#p${u})"><path d="M276,170 L280,190 Q270,196 258,190 L256,170Z" fill="#8c7965"/>
<path d="${SIL}" fill="${FUR}"/>
<path d="M186,170 L122,186" stroke="${FUR}" stroke-width="15" stroke-linecap="round"/><path d="M176,178 L132,192" stroke="#8c7965" stroke-width="13" stroke-linecap="round"/>
<ellipse cx="121" cy="186" rx="9" ry="7" fill="${CREAM}"/><ellipse cx="131" cy="192" rx="8" ry="6" fill="${CREAM}"/></g>
<path d="M114,184 v4 M119,183 v5 M124,184 v4" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>
<g clip-path="url(#s${u})">${stripe(u, "M206,112 Q216,124 212,140 M226,100 Q236,114 232,132 M246,92 Q256,106 252,124 M266,92 Q274,104 272,120", DARK, 7)}
${patch(u, 276, 128, 14, 20, 21, "#6e5c4b", 0.3, CREAM)}${patch(u, 226, 150, 18, 10, 23, "#6e5c4b", -0.2, CREAM)}
<g filter="url(#p${u})"><ellipse cx="182" cy="178" rx="20" ry="9" fill="${CREAM}"/></g></g>
<path d="M124,190 q-10,-14 4,-16 q12,0 6,12" fill="none" stroke="${YARN}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M118,188 Q108,182 104,180" fill="none" stroke="${YARN}" stroke-width="2" stroke-linecap="round"/>
<g class="head"><g transform="translate(104 90) scale(.64)">
<g class="el"><g filter="url(#p${u})"><path d="M48,66 L44,12 Q66,22 90,50Z" fill="${FUR}"/><path d="M54,58 L52,28 Q64,36 76,50Z" fill="${PINK}" opacity=".75"/></g></g>
<g class="er"><g filter="url(#p${u})"><path d="M152,66 L156,12 Q134,22 110,50Z" fill="${FUR}"/><path d="M146,58 L148,28 Q136,36 124,50Z" fill="${PINK}" opacity=".75"/></g></g>
<g filter="url(#p${u})"><path d="${HEADP}" fill="${FUR}"/></g>
<g clip-path="url(#k${u})">${stripe(u, "M84,48 L86,62 M100,46 L100,62 M116,48 L114,62", "#4a3c30", 6)}${stripe(u, "M42,90 Q52,92 58,100 M158,90 Q148,92 142,100", DARK, 6)}</g>
<g filter="url(#p${u})">${muzzle(100, 78, 1, CREAM)}</g>
<g class="tie"><g filter="url(#p${u})" transform="translate(0 24)">${look === "florence" ? VIOLA_SCARF : look === "beijing" ? KNOT_SCARF_SHORT : look === "newyork" ? gridTie(u) : look === "amsterdam" ? delftTie(u) : look === "vgm" ? brushTie(u) : look === "met" ? lotusTie(u) : look === "london" ? chessTie(u) : TIE}</g></g>
${eyes(100, 72, 1.25)}${nose(100, 78, 1.1)}${mouthOpen(100, 76, 0.9)}${whiskers(100, 78, 1.1, "#2a2420")}
${look === "usa" ? cap(96, 52, 1.3, u, TT_CAP) : ""}
</g></g>
</g></g>
</g></svg>`;
}
