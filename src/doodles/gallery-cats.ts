// TT and Lulu side-on, for the gallery walk (PRODUCT.md "Gallery walk": "TT and
// Lulu walk with you"). Same style 3 as the other helper cats (./cats3.ts):
// hand-typed SVG, a flat chubby silhouette with paper grain, crayon tabby
// stripes, bean eyes, a pink nose, thin whiskers. No AI images.
//
// The drawing is split into named parts so CSS can move them (motion.css,
// "gallery cats"): `gc-tail`, the four legs `gc-leg-bf` `gc-leg-ff` (far) and
// `gc-leg-bn` `gc-leg-fn` (near), `gc-body` (body and head together) and
// `gc-head`. Each part carries its own pivot. The textured shapes sit inside
// the moving groups and never move themselves (STYLE_GUIDE: never animate an
// element that carries a filter).
//
// viewBox 0 0 180 120, facing right, paws on y = 112.

import { INK, PINK, KNOT_SCARF, LULU_CAP, TT_CAP, VIOLA_SCARF, beret, blob, bowler, cap, brushTie, chessTie, deliCap, delftTie, gridTie, lotusTie, oranjeBeanie, painterCap, strawHat, taxiBeanie, tigerHat, type CatLook, eyes, filters, mouthW, muzzle, nose, stripe, whiskers } from "./cats3";

type Side = {
  fur: string;
  far: string;
  belly: string;
  muz: string;
  tail: string;
  legW: number;
  iris?: string;
  bodyMarks: string;
  headMarks: string;
  tailD: string;
};

const LULU: Side = {
  fur: "#e4e2df",
  far: "#c9c6c2",
  belly: "#f6f3ee",
  muz: "#fbf9f5",
  tail: "#d6d3cf",
  legW: 14,
  iris: "#5d8fd0",
  bodyMarks: "M64,46 Q68,58 64,70 M80,43 Q84,56 80,68 M96,43 Q100,56 96,68 M112,47 Q115,57 112,66",
  headMarks: "M127,29 L128,38 M135,27 L135,37 M143,29 L142,38",
  tailD: "M44,66 Q16,64 13,40 Q12,24 24,19",
};

const TT: Side = {
  fur: "#a08d78",
  far: "#86745f",
  belly: "#f7f1e6",
  muz: "#f7f1e6",
  tail: "#8c7965",
  legW: 13,
  bodyMarks: "M62,46 Q67,58 62,72 M79,42 Q84,56 79,70 M96,42 Q101,56 96,70 M113,47 Q116,57 113,68",
  headMarks: "M127,29 L128,38 M135,27 L135,37 M143,29 L142,38",
  tailD: "M44,66 Q22,72 16,52 Q12,38 22,30",
};

const pivot = (x: number, y: number) => `style="transform-box:view-box;transform-origin:${x}px ${y}px"`;

function leg(u: string, cls: string, hx: number, hy: number, fx: number, col: string, w: number): string {
  return `<g class="${cls}" ${pivot(hx, hy)}><g filter="url(#p${u})"><path d="M${hx},${hy} L${fx},106" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><ellipse cx="${fx + 2}" cy="108" rx="${w * 0.62}" ry="${w * 0.36}" fill="${col}"/></g></g>`;
}

/** The TT necktie of ./cats3.ts, small, under the chin. */
const TIE = `<path d="M94,110 L106,110 L103,117 L108,146 L100,156 L92,146 L97,117Z" fill="#d6452f"/><path d="M94,110 L106,110 L103,117 L97,117Z" fill="#a8301f"/><path d="M95,126 l9,4 M94,136 l11,4" stroke="#f2c14e" stroke-width="2.2" stroke-linecap="round"/>`;

function side(u: string, c: Side, extra: string): string {
  const BODY = blob(84, 70, 46, 28, 7, 0, 0.05, 10);
  const HEAD = blob(134, 50, 30, 27, 12, 0, 0.05, 10);
  const EARS = "M112,42 L109,13 Q122,19 129,31Z M139,29 Q148,16 160,11 L158,42Z";
  const EARS_IN = "M115,36 L113,20 Q120,24 124,31Z M144,30 Q150,22 156,19 L155,36Z";
  return `<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" overflow="visible"><defs>${filters(u)}
<clipPath id="cb${u}"><path d="${BODY}"/></clipPath><clipPath id="ch${u}"><path d="${HEAD}"/></clipPath></defs>
<g class="gc-tail" ${pivot(44, 66)}><g filter="url(#p${u})"><path d="${c.tailD}" fill="none" stroke="${c.tail}" stroke-width="${c.legW - 3}" stroke-linecap="round"/></g></g>
${leg(u, "gc-leg-bf", 62, 80, 66, c.far, c.legW)}${leg(u, "gc-leg-ff", 112, 80, 118, c.far, c.legW)}
<g class="gc-body" ${pivot(84, 106)}>
<g filter="url(#p${u})"><path d="${BODY}" fill="${c.fur}"/><ellipse cx="90" cy="86" rx="32" ry="11" fill="${c.belly}"/></g>
<g clip-path="url(#cb${u})">${stripe(u, c.bodyMarks, c.far === "#c9c6c2" ? "#9a9794" : "#5a4a3c", 6)}</g>
<g class="gc-head" ${pivot(124, 70)}>
<g filter="url(#p${u})"><path d="${EARS}" fill="${c.fur}"/><path d="${HEAD}" fill="${c.fur}"/><path d="${EARS_IN}" fill="${PINK}" opacity=".75"/></g>
<g clip-path="url(#ch${u})">${stripe(u, c.headMarks, c.far === "#c9c6c2" ? "#4c4a4a" : "#4a3c30", 3.5)}</g>
<g filter="url(#p${u})">${muzzle(137, 50, 0.62, c.muz)}</g>
${eyes(137, 47, 0.7, c.iris)}${nose(137, 50, 0.66)}${mouthW(137, 50, 0.66)}${whiskers(137, 50, 0.66, INK)}
${extra}</g>
</g>
${leg(u, "gc-leg-bn", 54, 82, 50, c.fur, c.legW)}${leg(u, "gc-leg-fn", 106, 82, 104, c.fur, c.legW)}
</svg>`;
}

/** Lulu side-on, in her red beret (a red cap at the NGA, a straw hat at the Uffizi, a tiger-head hat at the Palace Museum, a taxi-yellow beanie at MoMA, an orange beanie at the Rijksmuseum, a cobalt painter's cap at the Van Gogh Museum, a white paper deli cap at The Met, a black bowler at the British Museum). */
export function luluSideSvg(u: string, look: CatLook = "paris"): string {
  const hat =
    look === "usa"
      ? cap(139, 30, 0.62, u, { ...LULU_CAP, side: true, rot: -4 })
      : look === "florence"
        ? strawHat(138, 24, 0.55, u, -4)
        : look === "beijing"
          ? tigerHat(139, 34, 0.62, u, -4)
          : look === "newyork"
            ? taxiBeanie(139, 28, 0.56, u, -4)
            : look === "amsterdam"
              ? oranjeBeanie(139, 28, 0.56, u, -4)
              : look === "vgm"
                ? painterCap(139, 30, 0.56, u, -4)
                : look === "met"
                  ? deliCap(139, 30, 0.56, u, -4)
                  : look === "london"
                    ? bowler(139, 28, 0.54, u, -4)
                    : beret(141, 26, 0.6, u);
  return side(u, LULU, hat);
}

/** TT side-on, in his necktie (and his navy cap at the NGA; his violet scarf at the Uffizi and his knotted red scarf at the Palace Museum in place of the tie; his Mondrian grid tie at MoMA; his Delft-blue tile tie at the Rijksmuseum; his yellow brushstroke tie at the Van Gogh Museum; his faience-blue lotus tie at The Met; his red chess-king tie at the British Museum). */
export function ttSideSvg(u: string, look: CatLook = "paris"): string {
  return side(u, TT, `<g filter="url(#p${u})" transform="translate(${137 - 100 * 0.42} ${70 - 110 * 0.42}) scale(.42)">${look === "florence" ? VIOLA_SCARF : look === "beijing" ? KNOT_SCARF : look === "newyork" ? gridTie(u) : look === "amsterdam" ? delftTie(u) : look === "vgm" ? brushTie(u) : look === "met" ? lotusTie(u) : look === "london" ? chessTie(u) : TIE}</g>` + (look === "usa" ? cap(137, 30, 0.6, u, TT_CAP) : ""));
}
