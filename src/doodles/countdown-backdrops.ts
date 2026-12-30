// The backdrop behind TT on the visit countdown (PRODUCT.md "Visit countdown
// per museum"): each museum gets its own city, drawn in the cats' style 3
// (flat shapes, paper grain, no outlines, no gradients) on the 320 x 210
// panel of `ttYarnScene` in ./cats3. Hand-typed SVG, no images.
//
// The panel keeps the same layout everywhere: the yarn number and its tag sit
// on calm sky at the left (x 10 to 135, y 40 to 150), TT and his ball stand
// on the ground at the bottom right. So each city puts one slender landmark
// between the two (x about 150), one big landmark behind TT's back, a little
// detail in the top band and its own ground. Landmark colours are kept close
// to the sky so TT, the yarn and the tag stay in front.
//
//   paris     Louvre   ultramarine night: the glass pyramid, the Eiffel Tower,
//                      zinc roofs with lit dormers, the moon
//   florence  Uffizi   cypress-green dusk: Brunelleschi's dome, the tower of
//                      the Palazzo Vecchio, terracotta roofs, a cypress
//   usa       NGA      plum dusk: the Capitol dome, the Washington Monument,
//                      a cherry-blossom branch with falling petals
//   newyork   MoMA     night: skyscrapers with lit windows, the Chrysler
//                      crown, a rooftop water tower, a crosswalk
//   beijing   Palace   jade sky: a hall with a golden roof and red walls on a
//                      white marble terrace, red lanterns
//   amsterdam Rijks    canal dusk: step, bell and neck gables with lit
//                      windows and flower boxes, a slim gable house between
//                      tag and TT, gulls, a canal with a houseboat, a brick
//                      quay (approved Rijksmuseum mockup, 29 Dec 2026)
//   vgm       Van Gogh almond-blossom sky: a blossom branch across the top,
//                      one tall sunflower, the Rietveld building (a block
//                      with a band of windows) and the Kurokawa wing (an
//                      oval) behind TT, a wheat-field floor (approved Van
//                      Gogh Museum mockup, 29 Dec 2026)
//   met       The Met  autumn dusk on Fifth Avenue: Central Park trees in red,
//                      orange and gold, one tall park tree between tag and
//                      TT, the museum's long front behind TT (three arches,
//                      paired columns, banners), the steps and a fountain,
//                      the avenue with its lane line (approved Met mockup,
//                      29 Dec 2026)
//   london    British  grey-blue London dusk: Smirke's portico (pediment,
//             Museum   Ionic columns, the steps) behind TT, a tall street
//                      lamp between tag and TT, railings, a small red
//                      double-decker and a black cab on the street, pigeons
//                      (approved British Museum mockup, 29 Dec 2026)

import type { CatLook } from "@/lib/museums";

const PANEL = `<rect x="2" y="2" width="316" height="206" rx="24"/>`;

/** Sky colour per look; the tag and the strand read on all of them. */
export const BACKDROP_SKY: Record<CatLook, string> = {
  paris: "#2f55b0",
  florence: "#3d6b57",
  usa: "#6a4277",
  newyork: "#262a45",
  beijing: "#2a6a73",
  amsterdam: "#34507e",
  vgm: "#3f8a8c",
  met: "#3b4a86",
  london: "#5f7398",
};

const r = (n: number) => n.toFixed(1);

/** Small 4-point twinkle. */
const star = (x: number, y: number, s: number, c: string) =>
  `<path d="M${x},${r(y - s)} Q${r(x + s * 0.18)},${r(y - s * 0.18)} ${r(x + s)},${y} Q${r(x + s * 0.18)},${r(y + s * 0.18)} ${x},${r(y + s)} Q${r(x - s * 0.18)},${r(y + s * 0.18)} ${r(x - s)},${y} Q${r(x - s * 0.18)},${r(y - s * 0.18)} ${x},${r(y - s)}Z" fill="${c}"/>`;

function paris(): string {
  const SKY2 = "#3e66c2", DEEP = "#22408c", GLASS = "#5c80d2", LIT = "#f2c14e";
  // Zinc roofs with chimney pots and lit dormers, left of the ball.
  const roofs = `<path d="M2,166 L14,150 L58,150 L70,166 L74,166 L84,154 L118,154 L130,166 L136,166 L136,208 L2,208Z" fill="${DEEP}"/>
<path d="M22,150 v-8 h6 v8 M44,150 v-10 h5 v10 M96,154 v-7 h6 v7" fill="${DEEP}"/>
<rect x="26" y="155" width="7" height="8" rx="3" fill="${LIT}" opacity=".9"/><rect x="46" y="155" width="7" height="8" rx="3" fill="${LIT}" opacity=".55"/><rect x="100" y="158" width="7" height="8" rx="3" fill="${LIT}" opacity=".9"/>`;
  // The Eiffel Tower, slender, between the tag and TT.
  const eiffel = `<path d="M149,12 h4 L155,40 L158,66 h4 v5 h-3 L164,100 h5 v5 h-3 L176,152 h-11 Q151,120 137,152 h-11 L136,105 h-3 v-5 h5 L143,71 h-3 v-5 h4 L147,40Z" fill="${DEEP}"/>
<path d="M140,128 h22 M145,86 h12" stroke="${SKY2}" stroke-width="1.6"/>`;
  // The glass pyramid behind TT's back: panes as a lattice.
  const panes = [0.2, 0.4, 0.6, 0.8].map((t) => {
    const yl = 48 + t * 148;
    return `<path d="M${r(234 - t * 90)},${r(yl)} L${r(234 + t * 90)},${r(yl)}" />`;
  }).join("") + [-60, -30, 0, 30, 60].map((dx) => `<path d="M234,48 L${234 + dx * 1.5},196"/>`).join("");
  const pyramid = `<path d="M234,48 L144,196 L324,196Z" fill="${GLASS}"/><g stroke="#86a3e2" stroke-width="1.4" fill="none" opacity=".8">${panes}</g>`;
  const sky = `<circle cx="30" cy="28" r="12" fill="#f6ecd2"/><circle cx="36" cy="24" r="11" fill="${BACKDROP_SKY.paris}"/>
${star(70, 20, 4, "#f6ecd2")}${star(118, 30, 3, "#f6ecd2")}${star(196, 22, 3.5, "#f6ecd2")}${star(272, 14, 3, "#f6ecd2")}`;
  const ground = `<path d="M2,190 Q160,184 318,190 L318,208 L2,208Z" fill="${DEEP}"/>`;
  return sky + pyramid + eiffel + roofs + ground;
}

function florence(): string {
  const STONE = "#cdb48c", TERRA = "#c0603e", TERRA2 = "#9e4a30", DARK = "#2c5242", RIB = "#f3ead8";
  // Brunelleschi's dome behind TT: drum, ribbed terracotta shell, lantern.
  const dome = `<rect x="176" y="110" width="116" height="40" fill="${STONE}"/>
<path d="M186,112 Q186,52 234,40 Q282,52 282,112Z" fill="${TERRA}"/>
<path d="M234,40 L234,112 M210,47 Q200,74 200,112 M258,47 Q268,74 268,112" stroke="${RIB}" stroke-width="3" fill="none"/>
<rect x="226" y="22" width="16" height="20" fill="${RIB}"/><path d="M224,24 L234,10 L244,24Z" fill="${RIB}"/><path d="M234,10 v-6" stroke="${RIB}" stroke-width="2"/>
<rect x="180" y="118" width="108" height="5" fill="${DARK}" opacity=".35"/>`;
  // The tower of the Palazzo Vecchio: shaft, jutting crenellated top, belfry.
  const tower = `<rect x="142" y="54" width="18" height="106" fill="${STONE}"/>
<path d="M138,46 h26 v10 h-26Z" fill="${STONE}"/>
<path d="M138,46 v-6 l3,3 l3,-3 v6 M146,46 v-6 l3,3 l3,-3 v6 M154,46 v-6 l3,3 l3,-3 v6" fill="${STONE}"/>
<rect x="145" y="28" width="12" height="16" fill="${STONE}"/><path d="M143,28 L151,16 L159,28Z" fill="${TERRA2}"/>
<circle cx="151" cy="66" r="4" fill="${RIB}"/><rect x="149" y="34" width="4" height="8" rx="2" fill="${DARK}"/>`;
  // Terracotta roofs and ochre walls with green shutters, left of the ball.
  const roofs = `<path d="M2,162 L30,150 L58,162 L62,162 L94,148 L126,162 L136,162 L136,208 L2,208Z" fill="#d9a46a"/>
<path d="M2,162 L30,150 L58,162Z M62,162 L94,148 L126,162Z" fill="${TERRA}"/>
<rect x="16" y="170" width="6" height="10" fill="${DARK}"/><rect x="36" y="170" width="6" height="10" fill="${DARK}"/><rect x="80" y="170" width="6" height="10" fill="${DARK}"/><rect x="104" y="170" width="6" height="10" fill="${DARK}"/>`;
  // A cypress behind TT's hind leg.
  const cypress = `<path d="M304,196 Q290,150 304,96 Q318,150 304,196Z" fill="${DARK}"/>`;
  const sky = `<circle cx="276" cy="30" r="14" fill="#f2c88a" opacity=".9"/>${star(40, 22, 3, "#f3ead8")}${star(98, 16, 3.5, "#f3ead8")}`;
  const ground = `<path d="M2,190 Q160,184 318,190 L318,208 L2,208Z" fill="${DARK}"/>`;
  return sky + dome + cypress + tower + roofs + ground;
}

function usa(): string {
  const MARBLE = "#ece3d6", SHADE = "#cfc2b4", DEEP = "#4f2f5c", PINK = "#f4bfd0", PINK2 = "#e894b0", BARK = "#3a2530";
  // The Capitol dome behind TT: drum with columns, dome, lantern, statue.
  const cols = Array.from({ length: 9 }, (_, i) => `<rect x="${186 + i * 12}" y="104" width="4" height="30" fill="${SHADE}"/>`).join("");
  const capitol = `<rect x="160" y="134" width="156" height="30" fill="${MARBLE}"/>
<rect x="180" y="100" width="112" height="36" fill="${MARBLE}"/>${cols}
<path d="M186,100 Q186,52 236,46 Q286,52 286,100Z" fill="${MARBLE}"/>
<path d="M200,90 Q204,66 236,58 M272,90 Q268,66 236,58" stroke="${SHADE}" stroke-width="2" fill="none"/>
<rect x="228" y="30" width="16" height="18" fill="${MARBLE}"/><path d="M226,30 Q236,20 246,30Z" fill="${MARBLE}"/>
<path d="M236,22 v-10 M233,14 h6" stroke="${MARBLE}" stroke-width="3" stroke-linecap="round"/>`;
  // The Washington Monument, between the tag and TT.
  const monument = `<path d="M146,28 L151,14 L156,28 L160,170 L142,170Z" fill="${MARBLE}"/><path d="M151,14 L156,28 L160,170 L151,170Z" fill="${SHADE}"/>`;
  // A cherry-blossom branch from the top-left corner, petals drifting.
  const bloom = (x: number, y: number, s: number) =>
    `<circle cx="${x}" cy="${y}" r="${5 * s}" fill="${PINK}"/><circle cx="${x + 5 * s}" cy="${y + 3 * s}" r="${4 * s}" fill="${PINK2}"/><circle cx="${x - 4 * s}" cy="${y + 4 * s}" r="${3.5 * s}" fill="${PINK}"/><circle cx="${x}" cy="${y + 1}" r="${1.4 * s}" fill="#fff4f6"/>`;
  const branch = `<path d="M2,14 Q40,20 70,16 Q96,12 124,24 M48,18 Q56,30 50,38 M92,14 Q104,4 116,6" stroke="${BARK}" stroke-width="4" fill="none" stroke-linecap="round"/>
${bloom(20, 18, 1.2)}${bloom(46, 22, 1)}${bloom(52, 36, 0.9)}${bloom(74, 16, 1.1)}${bloom(98, 14, 0.9)}${bloom(116, 6, 1)}${bloom(124, 26, 1.1)}`;
  const petals = [[176, 30], [276, 18], [30, 150], [304, 52], [196, 20]]
    .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="2" transform="rotate(${i * 37} ${x} ${y})" fill="${PINK}"/>`).join("");
  const ground = `<path d="M2,190 Q160,184 318,190 L318,208 L2,208Z" fill="${DEEP}"/>`;
  return capitol + monument + branch + petals + ground;
}

function newyork(): string {
  const B1 = "#363a5c", B2 = "#2f3352", LIT = "#f2c14e", ROAD = "#1c1f33";
  // Lit windows on a building: a seeded scatter of yellow and cream panes.
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const windows = (x: number, y: number, w: number, h: number) => {
    let out = "";
    for (let yy = y + 6; yy < h + y - 6; yy += 11) for (let xx = x + 5; xx < x + w - 6; xx += 9) {
      const v = rnd();
      if (v < 0.45) out += `<rect x="${xx}" y="${yy}" width="4" height="6" fill="${v < 0.12 ? "#fbf3e0" : LIT}" opacity="${v < 0.3 ? 0.9 : 0.55}"/>`;
    }
    return out;
  };
  const towers = `<rect x="176" y="60" width="44" height="140" fill="${B2}"/>${windows(176, 60, 44, 130)}
<rect x="220" y="86" width="50" height="114" fill="${B1}"/>${windows(220, 86, 50, 104)}
<rect x="270" y="44" width="48" height="156" fill="${B2}"/>${windows(270, 44, 48, 146)}
<path d="M230,86 v-8 M260,86 v-8" stroke="${B1}" stroke-width="3"/>
<g fill="#7a5a3c"><path d="M232,64 h26 v14 h-26Z"/><path d="M230,64 Q245,52 260,64Z"/></g><path d="M234,78 v8 M256,78 v8 M245,78 v8" stroke="#7a5a3c" stroke-width="2"/>`;
  // The Chrysler Building's stepped crown of arches, between the tag and TT.
  const arch = (y: number, w: number) => `<path d="M${151 - w},${y} Q151,${y - w * 1.3} ${151 + w},${y}Z" fill="#c9cdd8"/>`;
  const chrysler = `<rect x="140" y="66" width="22" height="140" fill="${B1}"/>${windows(140, 70, 22, 120)}
${arch(70, 11)}${arch(58, 9)}${arch(47, 7)}${arch(37, 5)}
<g fill="${B1}"><path d="M144,70 l3,-6 l3,6 M152,70 l3,-6 l3,6"/></g><path d="M151,30 L151,8" stroke="#c9cdd8" stroke-width="2" stroke-linecap="round"/>`;
  const sky = `<circle cx="34" cy="28" r="11" fill="#f6ecd2"/><circle cx="40" cy="24" r="10" fill="${BACKDROP_SKY.newyork}"/>${star(96, 18, 3, "#f6ecd2")}${star(222, 24, 3, "#f6ecd2")}`;
  const low = `<rect x="2" y="168" width="60" height="40" fill="${B2}"/>${windows(2, 168, 60, 22)}<rect x="62" y="176" width="70" height="32" fill="${B1}"/>`;
  const street = `<path d="M2,190 Q160,186 318,190 L318,208 L2,208Z" fill="${ROAD}"/>
<g fill="#fbf3e0" opacity=".75">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${16 + i * 16}" y="196" width="9" height="5" rx="1"/>`).join("")}</g>`;
  return sky + towers + chrysler + low + street;
}

function beijing(): string {
  const GOLD = "#e2a52e", GOLD2 = "#b8821e", RED = "#a3302a", RED2 = "#7c221d", MARBLE = "#e6dfd2", MARBLE2 = "#c9c0b1";
  // A palace hall behind TT: red walls and columns under a golden hip roof
  // with upturned eaves and a row of little ridge figures.
  const columns = [184, 214, 244, 274, 304].map((x) => `<rect x="${x}" y="108" width="6" height="64" fill="${RED}"/>`).join("");
  const lattice = [192, 222, 252, 282].map((x) => `<rect x="${x}" y="116" width="18" height="50" fill="${RED2}"/><path d="M${x + 6},116 v50 M${x + 12},116 v50 M${x},132 h18 M${x},148 h18" stroke="${GOLD2}" stroke-width="1" opacity=".6"/>`).join("");
  const hall = `<rect x="176" y="104" width="144" height="70" fill="${RED}"/>${lattice}${columns}
<rect x="176" y="100" width="144" height="8" fill="#2f7a6e"/>
<path d="M198,54 L320,54 L320,102 L176,102 Q160,102 148,94 Q166,96 176,88 Q192,72 198,54Z" fill="${GOLD}"/>
<path d="M200,62 L184,98 M214,60 L200,100 M228,60 L218,100 M242,60 L236,100 M254,60 L246,100 M270,60 L264,100 M286,60 L282,100 M302,60 L300,100" stroke="${GOLD2}" stroke-width="2" opacity=".7"/>
<rect x="194" y="50" width="126" height="8" rx="3" fill="${GOLD2}"/><path d="M196,50 q-6,-10 2,-14" stroke="${GOLD2}" stroke-width="5" fill="none" stroke-linecap="round"/>
<g fill="${GOLD2}">${[164, 171, 178].map((x, i) => `<circle cx="${x}" cy="${92 - i * 5}" r="2.6"/>`).join("")}</g>`;
  // Red lanterns hanging from the top band, with gold caps and tassels.
  const lantern = (x: number, len: number) => `<path d="M${x},2 v${len}" stroke="${GOLD2}" stroke-width="1.6"/>
<rect x="${x - 6}" y="${len}" width="12" height="4" fill="${GOLD}"/><ellipse cx="${x}" cy="${len + 14}" rx="13" ry="11" fill="#d0372d"/>
<path d="M${x - 5},${len + 4} Q${x - 9},${len + 14} ${x - 5},${len + 24} M${x + 5},${len + 4} Q${x + 9},${len + 14} ${x + 5},${len + 24}" stroke="#a3241f" stroke-width="1.4" fill="none"/>
<rect x="${x - 6}" y="${len + 23}" width="12" height="4" fill="${GOLD}"/><path d="M${x - 3},${len + 27} v8 M${x},${len + 27} v9 M${x + 3},${len + 27} v8" stroke="${GOLD}" stroke-width="1.4"/>`;
  // The white marble terrace with its balustrade.
  const posts = Array.from({ length: 11 }, (_, i) => `<rect x="${6 + i * 30}" y="166" width="6" height="18" rx="2" fill="${MARBLE}"/>`).join("");
  const terrace = `<rect x="2" y="174" width="316" height="6" fill="${MARBLE2}"/>${posts}<rect x="2" y="170" width="316" height="4" fill="${MARBLE}"/>
<path d="M2,186 Q160,182 318,186 L318,208 L2,208Z" fill="${MARBLE}"/><path d="M2,196 Q160,193 318,196" stroke="${MARBLE2}" stroke-width="2" fill="none"/>`;
  return hall + lantern(26, 8) + lantern(258, 6) + terrace;
}

function amsterdam(): string {
  const LIT = "#f3e3a6", BRICK = ["#7e3b2c", "#5b2f2a", "#8c4a33", "#3e4b5e", "#6a2e3a"], WATER = "#2b4466", QUAY = "#6e3a2c";
  const win = (x: number, y: number, w: number) => `<rect x="${x}" y="${y}" width="${w}" height="9" fill="${LIT}" opacity=".85"/>`;
  // One canal house: a gable shape (0 step, 1 bell, 2 neck, 3 point), lit windows, a hoist beam, sometimes a flower box.
  const house = (x: number, bw: number, top: number, g: number, c: string, box: boolean) => {
    const b = 190;
    const d =
      g === 0
        ? `M${x},${b} V${top + 18} H${x + bw * 0.15} V${top + 12} H${x + bw * 0.3} V${top + 6} H${x + bw * 0.45} V${top} H${x + bw * 0.55} V${top + 6} H${x + bw * 0.7} V${top + 12} H${x + bw * 0.85} V${top + 18} H${x + bw} V${b}Z`
        : g === 1
          ? `M${x},${b} V${top + 18} Q${x + bw * 0.12},${top + 18} ${x + bw * 0.2},${top + 10} Q${x + bw * 0.3},${top} ${x + bw * 0.5},${top} Q${x + bw * 0.7},${top} ${x + bw * 0.8},${top + 10} Q${x + bw * 0.88},${top + 18} ${x + bw},${top + 18} V${b}Z`
          : g === 2
            ? `M${x},${b} V${top + 20} H${x + bw * 0.25} V${top + 6} H${x + bw * 0.75} V${top + 20} H${x + bw} V${b}Z`
            : `M${x},${b} V${top + 14} L${x + bw / 2},${top} L${x + bw},${top + 14} V${b}Z`;
    let w = "";
    for (let y = top + 24; y < 176; y += 16) w += win(x + bw * 0.16, y, bw * 0.24) + win(x + bw * 0.6, y, bw * 0.24);
    const flowers = box
      ? `<rect x="${x + bw * 0.14}" y="${top + 34}" width="${bw * 0.72}" height="4" fill="#4a2e1e"/>` +
        [0, 1, 2, 3].map((k) => `<circle cx="${x + bw * 0.2 + k * bw * 0.17}" cy="${top + 33}" r="2.4" fill="${["#d8402e", "#ef7d1a", "#f2c230", "#d8402e"][k]}"/>`).join("")
      : "";
    return `<path d="${d}" fill="${c}"/>${w}<circle cx="${x + bw / 2}" cy="${top + 12}" r="2.6" fill="${LIT}"/><path d="M${x + bw / 2},${top + 3} h6" stroke="#2a1c17" stroke-width="1.4" opacity=".5"/>${flowers}`;
  };
  const row =
    house(176, 34, 70, 1, BRICK[0], true) + house(210, 36, 52, 0, BRICK[3], false) + house(246, 32, 78, 2, BRICK[2], true) + house(278, 40, 60, 3, BRICK[1], false);
  // A slim gable house between the tag and TT.
  const slim = house(140, 24, 46, 1, BRICK[4], false);
  const sky =
    `<path d="M30,26 q6,-10 16,-4 q8,-8 16,2 q10,0 8,8 h-42 q-6,0 2,-6Z" fill="#e9eef8" opacity=".55"/>` +
    [[96, 22], [110, 16], [232, 30]].map(([x, y]) => `<path d="M${x},${y} q4,-4 8,0 q4,-4 8,0" fill="none" stroke="#f6f4ee" stroke-width="1.6" stroke-linecap="round"/>`).join("");
  const canal = `<rect x="2" y="168" width="136" height="40" fill="${WATER}"/>${[14, 52, 92].map((x, i) => `<path d="M${x},${182 + (i % 2) * 8} h18" stroke="#6f8fb5" stroke-width="2" stroke-linecap="round"/>`).join("")}
<rect x="14" y="160" width="74" height="12" rx="3" fill="#2f5a3a"/><rect x="22" y="148" width="44" height="13" fill="#e9dfc9"/>${win(28, 151, 8)}${win(44, 151, 8)}`;
  const quay = `<path d="M138,190 Q230,186 318,190 L318,208 L138,208Z" fill="${QUAY}"/><path d="M138,198 H318" stroke="#5a2e22" stroke-width="1.5" opacity=".7"/>`;
  return sky + row + slim + canal + quay;
}

function vgm(): string {
  const DEEP = "#2d6f72", PALE = "#5ea3a2", WHEAT = "#e0b443", WHEAT2 = "#c9952c";
  const twig = `<path d="M150,-2 Q200,30 246,24 Q284,20 322,34 M206,24 Q216,8 232,4 M262,22 Q270,36 286,42" stroke="#3a2a20" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const fl = (x: number, y: number, rr: number) =>
    Array.from({ length: 5 }, (_, i) => `<ellipse cx="${x}" cy="${r(y - rr)}" rx="${r(rr * 0.62)}" ry="${r(rr * 0.8)}" fill="#fbf7f1" transform="rotate(${i * 72} ${x} ${y})"/>`).join("") +
    `<circle cx="${x}" cy="${y}" r="${r(rr * 0.36)}" fill="#e9a3a8"/>`;
  const blossoms = [[178, 16, 6], [214, 26, 7], [232, 6, 5.5], [250, 24, 6.5], [282, 22, 6], [290, 42, 5], [308, 30, 6.5], [196, 8, 4.5]].map(([x, y, rr]) => fl(x, y, rr)).join("");
  const sunflower =
    `<path d="M150,190 Q146,140 152,84" stroke="#4f7d34" stroke-width="4" fill="none"/><path d="M149,150 Q132,140 128,126 Q142,130 149,142Z M151,120 Q168,112 172,98 Q158,102 151,114Z" fill="#5e8c3a"/>` +
    Array.from({ length: 14 }, (_, i) => `<ellipse cx="152" cy="70" rx="4" ry="9" fill="${i % 2 ? "#f2b822" : "#e89c12"}" transform="rotate(${r(i * 25.7)} 152 82)"/>`).join("") +
    `<circle cx="152" cy="82" r="8" fill="#6b4320"/>`;
  const cube = `<rect x="248" y="50" width="72" height="130" fill="${DEEP}"/><rect x="248" y="70" width="72" height="18" fill="${PALE}"/><path d="M260,70 v18 M274,70 v18 M288,70 v18 M302,70 v18" stroke="${DEEP}" stroke-width="2"/><rect x="244" y="46" width="76" height="6" fill="#24595c"/>`;
  const oval = `<rect x="168" y="84" width="84" height="96" fill="#4c9696"/><ellipse cx="210" cy="84" rx="44" ry="14" fill="#5aa4a3"/><path d="M168,104 Q210,116 252,104 M168,124 Q210,136 252,124" stroke="${PALE}" stroke-width="2.4" fill="none"/>`;
  const ground =
    `<path d="M2,180 Q160,172 318,180 L318,208 L2,208Z" fill="${WHEAT}"/>` +
    Array.from({ length: 22 }, (_, i) => `<path d="M${8 + i * 14},${192 + (i % 3) * 5} q4,-6 8,-2" stroke="${WHEAT2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("");
  const swirl = `<path d="M24,26 q10,-10 22,-2 q8,8 -2,12 M60,16 q8,-6 14,0" stroke="${PALE}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>`;
  return oval + cube + twig + blossoms + sunflower + ground + swirl;
}

function met(): string {
  const STONE = "#b7b0c6", STONE2 = "#a199b4", ARCH = "#2b3260", ROAD = "#25294a", LIT = "#f3e3a6";
  const leaves = ["#c9532f", "#d9822b", "#e0b03a", "#a8552f", "#7f8f3a"];
  // Central Park's autumn trees, a low band behind everything.
  const crown = (x: number, y: number, rr: number, c: string) => `<path d="M${x - rr},${y} q${rr * 0.2},${-rr * 1.2} ${rr},${-rr * 1.1} q${rr * 0.9},${-rr * 0.2} ${rr},${rr * 1.1} q${-rr},${rr * 0.5} ${-rr * 2},0Z" fill="${c}"/>`;
  const park = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => crown(178 + k * 15, 120 + (k % 3) * 3, 11 + (k % 2) * 3, leaves[k % 5])).join("");
  // The museum's front behind TT: a raised centre with three arched bays between paired columns, banners, wings.
  const pair = (x: number) => `<rect x="${x}" y="98" width="4" height="60" fill="#cfc9da"/><rect x="${x + 6}" y="98" width="4" height="60" fill="#cfc9da"/>`;
  const bay = (x: number) => `<path d="M${x - 9},160 V112 Q${x},98 ${x + 9},112 V160Z" fill="${ARCH}"/><rect x="${x - 5}" y="140" width="10" height="20" fill="${LIT}" opacity=".35"/>`;
  const banner = (x: number, c: string) => `<path d="M${x},100 h9 v26 l-4.5,-4 l-4.5,4Z" fill="${c}"/>`;
  const front =
    `<rect x="176" y="118" width="144" height="56" fill="${STONE2}"/>` +
    [182, 196, 300].map((x) => `<rect x="${x}" y="126" width="7" height="12" fill="${LIT}" opacity=".5"/><rect x="${x}" y="146" width="7" height="12" fill="${LIT}" opacity=".5"/>`).join("") +
    `<rect x="210" y="86" width="100" height="88" fill="${STONE}"/><rect x="206" y="80" width="108" height="8" fill="${STONE2}"/>` +
    pair(212) + pair(240) + pair(266) + pair(294) +
    bay(233) + bay(260) + bay(287) +
    banner(224, "#b8423a") + banner(252, "#3e63a8") + banner(278, "#3f6b4a");
  // The steps, a fountain jet, and Fifth Avenue.
  const steps = `<path d="M196,174 H320 V190 H186Z" fill="#cfc8bb"/><path d="M193,179 H320 M190,184 H320" stroke="#b5ad9f" stroke-width="1.5"/>`;
  const fountain = `<ellipse cx="300" cy="172" rx="16" ry="3.5" fill="#8fb4cf"/><path d="M292,171 q8,-18 16,0" stroke="#e8f3f8" stroke-width="2" fill="none"/>`;
  // One tall park tree between the tag and TT.
  const tree = `<path d="M150,190 V72" stroke="#4e3426" stroke-width="4" stroke-linecap="round"/><path d="M150,96 l-9,-10 M150,84 l8,-9" stroke="#4e3426" stroke-width="2.5" stroke-linecap="round"/>
${crown(141, 78, 10, "#a8482c")}${crown(159, 76, 10, "#bf9334")}${crown(150, 64, 13, "#b8692b")}${crown(146, 88, 8, "#bf9334")}${crown(156, 90, 7, "#a8482c")}
<g fill="#e0b03a">${[[128, 150], [168, 164], [142, 176]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" transform="rotate(30 ${x} ${y})"/>`).join("")}</g>`;
  const sky = `<path d="M30,26 q6,-10 16,-4 q8,-8 16,2 q10,0 8,8 h-42 q-6,0 2,-6Z" fill="#e9eef8" opacity=".5"/><circle cx="276" cy="30" r="10" fill="#f6ecd2"/><circle cx="282" cy="26" r="9" fill="${BACKDROP_SKY.met}"/>${star(206, 20, 3, "#f6ecd2")}${star(104, 16, 3, "#f6ecd2")}`;
  const street = `<path d="M2,190 Q160,186 318,190 L318,208 L2,208Z" fill="${ROAD}"/><path d="M8,200 H312" stroke="#e0b03a" stroke-width="1.6" stroke-dasharray="12 9" opacity=".7"/>`;
  return sky + park + front + steps + fountain + tree + street;
}

function london(): string {
  const STONE = "#c9c3b6", STONE2 = "#aaa39a", SHADE = "#8f8a86", INKY = "#2b2a33", LIT = "#f3e3a6";
  // Smirke's portico behind TT: pediment, entablature, eight Ionic columns, the steps.
  const cols = Array.from({ length: 8 }, (_, i) => {
    const x = 186 + i * 16;
    return `<rect x="${x}" y="92" width="6" height="66" fill="${STONE}"/><path d="M${x - 2},92 h10 v-3 h-10Z" fill="${STONE}"/><circle cx="${x - 1}" cy="90" r="2" fill="${STONE}"/><circle cx="${x + 7}" cy="90" r="2" fill="${STONE}"/>`;
  }).join("");
  const portico =
    `<rect x="176" y="92" width="142" height="68" fill="${SHADE}"/>` +
    `<path d="M172,78 L247,46 L322,78Z" fill="${STONE}"/><path d="M186,75 L247,52 L308,75Z" fill="${STONE2}"/>` +
    `<path d="M226,72 q4,-8 8,0 M244,70 q4,-10 8,0 M262,72 q4,-8 8,0" stroke="${STONE}" stroke-width="3" fill="none"/>` +
    `<rect x="172" y="78" width="150" height="10" fill="${STONE}"/><rect x="172" y="86" width="150" height="3" fill="${STONE2}"/>` +
    cols +
    `<rect x="240" y="122" width="14" height="36" fill="${INKY}" opacity=".55"/><rect x="243" y="126" width="8" height="10" fill="${LIT}" opacity=".45"/>` +
    `<path d="M168,158 H322 V166 H164Z M162,166 H322 V174 H158Z" fill="#d6cfc1"/>`;
  // The railings along Great Russell Street.
  const rails = `<path d="M150,180 H318" stroke="${INKY}" stroke-width="1.6"/>` + Array.from({ length: 34 }, (_, i) => `<path d="M${152 + i * 5},181 v-9 l1,-2 l1,2 v9" stroke="${INKY}" stroke-width="1" fill="none"/>`).join("");
  // A tall black street lamp, slender, between the tag and TT.
  const lamp =
    `<path d="M150,184 V58" stroke="${INKY}" stroke-width="3.4"/><path d="M144,184 h12 v-6 h-12Z M146,74 h8 v-4 h-8Z" fill="${INKY}"/>` +
    `<path d="M143,58 h14 l-3,-14 h-8Z" fill="${INKY}"/><rect x="146" y="46" width="8" height="10" fill="${LIT}" opacity=".85"/><path d="M150,44 v-6" stroke="${INKY}" stroke-width="2"/>`;
  // A small red double-decker and a black cab on the street, under the tag.
  const bus =
    `<rect x="6" y="166" width="62" height="30" rx="5" fill="#b8423a"/><rect x="6" y="180" width="62" height="2" fill="#9e2420"/>` +
    [0, 1, 2, 3].map((i) => `<rect x="${10 + i * 14}" y="169" width="10" height="7" rx="2" fill="#b9c6d6"/><rect x="${10 + i * 14}" y="185" width="10" height="6" rx="2" fill="#b9c6d6"/>`).join("") +
    `<circle cx="18" cy="197" r="4.5" fill="${INKY}"/><circle cx="56" cy="197" r="4.5" fill="${INKY}"/>`;
  const cab = `<path d="M76,197 v-11 q2,-5 7,-5 l5,-7 h12 l5,7 q5,0 5,5 v11Z" fill="#1f1f24"/><rect x="90" y="176" width="7" height="5" fill="#b9c6d6"/><rect x="99" y="176" width="5" height="5" fill="#b9c6d6"/><rect x="92" y="171" width="5" height="3" fill="${LIT}"/><circle cx="84" cy="198" r="4" fill="#3a3a42"/><circle cx="104" cy="198" r="4" fill="#3a3a42"/>`;
  const pigeons = [[44, 30], [56, 24], [218, 26]].map(([x, y]) => `<path d="M${x},${y} q4,-4 8,0 q4,-4 8,0" stroke="#3a3734" stroke-width="1.6" fill="none"/>`).join("");
  const sky = `<path d="M196,24 q6,-10 16,-4 q8,-8 16,2 q10,0 8,8 h-42 q-6,0 2,-6Z" fill="#e6e9ef" opacity=".55"/><path d="M84,16 q5,-8 13,-3 q7,-6 13,2 q8,0 6,6 h-34 q-5,0 2,-5Z" fill="#e6e9ef" opacity=".45"/><circle cx="290" cy="24" r="9" fill="#f6ecd2" opacity=".85"/>`;
  const street = `<path d="M2,190 Q160,186 318,190 L318,208 L2,208Z" fill="#45434a"/><path d="M8,203 H312" stroke="#f6f1e4" stroke-width="1.4" stroke-dasharray="10 8" opacity=".7"/>`;
  return sky + pigeons + portico + rails + lamp + street + bus + cab;
}

const DRAW: Record<CatLook, () => string> = { paris, florence, usa, newyork, beijing, amsterdam, vgm, met, london };

/** The panel: sky, city and ground, clipped to the rounded card, under paper grain. Needs `filters(u)` in defs. */
export function countdownBackdrop(u: string, look: CatLook): string {
  return `<clipPath id="b${u}">${PANEL}</clipPath>
<g filter="url(#p${u})"><rect x="2" y="2" width="316" height="206" rx="24" fill="${BACKDROP_SKY[look]}"/></g>
<g clip-path="url(#b${u})"><g filter="url(#p${u})">${DRAW[look]()}</g></g>`;
}
