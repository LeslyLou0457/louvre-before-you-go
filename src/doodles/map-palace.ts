// THE PALACE MUSEUM MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The site plan from the Palace Museum mockup (project files,
// design/palace-museum/gen_palace.py, 24 Dec 2026), drawn in code, seen from
// above, north up, not to scale: the moat and the red wall with its four
// corner towers, the Meridian Gate in the south and the Gate of Divine Prowess
// in the north, the central axis, and the three parts of the palace the book
// uses as its "wings": the Outer Court with its three great halls on their
// marble terrace, the Inner Court behind it, and the Palace of Tranquil
// Longevity in the north-east. Each part is a button; no rooms, no routes, no
// artworks.
//
// It keeps the contract of the Louvre drawing (./map.ts), so the same map
// component works it: one `<g class="wing" data-w=… role="button" tabindex="0"
// aria-label=…>` per part (with `.lift`, `.wash2`, `.w-focus` inside and
// `.wshadow` beside it), a `.bn[data-w]` banner per part, the `.pin`, and
// labels as HTML. Classes are styled in src/app/map.css.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about each part of the palace: its spoken name and the tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const PALACE_PARTS = ["Outer Court", "Inner Court", "Palace of Tranquil Longevity"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 300];
const INK = "#1F1F1F";
const RED = "#B83A2B"; // the palace wall
const YELLOW = "#E3A92F"; // glazed roof tiles
const MARBLE = "#ECE8DE"; // the white marble terrace
const PAVING = "#E8DCC2";
const MOAT = "#B5D0D5";

function rnd(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
const f1 = (n: number) => Math.round(n * 10) / 10;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** A closed polygon with a slightly wobbly, hand-drawn edge. */
function wpoly(pts: Pt[], seed: string, j = 0.5): string {
  const R = rnd(seed);
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i <= pts.length; i++) {
    const a = pts[i - 1], b = pts[i % pts.length];
    const mx = (a[0] + b[0]) / 2 + (R() - 0.5) * j * 2, my = (a[1] + b[1]) / 2 + (R() - 0.5) * j * 2;
    d += `Q${f1(mx)} ${f1(my)} ${f1(b[0])} ${f1(b[1])}`;
  }
  return d + "Z";
}
const poly = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L") + "Z";
const rect = (x0: number, y0: number, w: number, h: number): Pt[] => [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];

function person(x: number, y: number, col: string): string {
  return `<path d="M${x} ${y} L${x} ${y - 3.4}" class="ppl-b" stroke="${col}"/><circle cx="${x}" cy="${y - 4.8}" r="1.2" class="ppl-h"/>`;
}


export function buildPalaceMap(text: BuildingText): MapDrawing {
  const boxes: Record<string, Box> = {};
  const grow = (name: string, pts: Pt[]) => {
    const b = boxes[name] || (boxes[name] = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
    pts.forEach(([x, y]) => { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); });
  };
  let labels = "";
  const lab = (x: number, y: number, html: string, o: { cls?: string; w?: string; size?: number; anchor?: "start" | "end"; inner?: string } = {}) => {
    const tx = o.anchor === "start" ? "0" : o.anchor === "end" ? "-100%" : "-50%";
    labels += `<span class="ml ${o.cls || "mnote halo"}"${o.w ? ` data-w="${esc(o.w)}"` : ""} style="left:${f1(((x - VB[0]) / VB[2]) * 1000) / 10}%;top:${f1(((y - VB[1]) / VB[3]) * 1000) / 10}%;--tx:${tx};--fs:${o.size || 9}"><span${o.inner || ""}>${html}</span></span>`;
  };

  /* ground: paper, the moat, the red wall, the paved ground inside */
  const W0 = 120, W1 = 270, H0 = 22, H1 = 282; // inside of the wall
  let ground = `<path class="g-paper" d="${poly(rect(0, 0, 390, 300))}"/>`;
  ground += `<path fill="${MOAT}" stroke="${INK}" stroke-width="1" d="${wpoly(rect(W0 - 16, H0 - 16, W1 - W0 + 32, H1 - H0 + 32), "moat", 0.4)}"/>`;
  ground += `<path fill="${RED}" stroke="${INK}" stroke-width="1.1" d="${wpoly(rect(W0 - 6, H0 - 6, W1 - W0 + 12, H1 - H0 + 12), "wall", 0.3)}"/>`;
  ground += `<path fill="${PAVING}" stroke="${INK}" stroke-width=".8" d="${poly(rect(W0, H0, W1 - W0, H1 - H0))}"/>`;
  for (const [x, y] of [[W0 - 3, H0 - 3], [W1 + 3, H0 - 3], [W0 - 3, H1 + 3], [W1 + 3, H1 + 3]] as Pt[])
    ground += `<path fill="${YELLOW}" stroke="${INK}" stroke-width=".9" d="${poly(rect(x - 6, y - 6, 12, 12))}"/>`;
  const axis = `<path fill="none" stroke="#2A3F8F" stroke-width="1.4" stroke-dasharray="4 4" opacity=".45" d="M195 ${H0} L195 ${H1}"/>`;
  /* the gates on the axis */
  const gates = `<path fill="${YELLOW}" stroke="${INK}" stroke-width="1" d="M178 ${H1 + 6} L178 ${H1 - 6} L212 ${H1 - 6} L212 ${H1 + 6} L206 ${H1 + 6} L206 ${H1 - 1} L184 ${H1 - 1} L184 ${H1 + 6} Z"/>` +
    `<path fill="${YELLOW}" stroke="${INK}" stroke-width="1" d="${poly(rect(184, H0 - 7, 22, 9))}"/>`;

  /* the three parts of the palace */
  const block = (x: number, y: number, w: number, h: number, seed: string) => `<path fill="${YELLOW}" stroke="${INK}" stroke-width=".9" d="${wpoly(rect(x, y, w, h), seed, 0.3)}"/>`;
  // Outer Court: the Gate of Supreme Harmony, the terrace and its three halls, the halls of Martial Valour and Literary Brilliance either side
  const outerHull: Pt[] = [[W0 + 4, 152], [W1 - 4, 152], [W1 - 4, H1 - 10], [W0 + 4, H1 - 10]];
  let outer = `<path fill="#EFE5CF" stroke="${INK}" stroke-width=".6" d="${poly(outerHull)}"/>`;
  outer += `<path fill="${MARBLE}" stroke="${INK}" stroke-width=".9" d="${wpoly(rect(170, 162, 50, 82), "terrace", 0.3)}"/>`;
  outer += block(176, 220, 38, 16, "h1") + block(186, 200, 18, 14, "h2") + block(178, 172, 34, 16, "h3") + block(178, 252, 34, 9, "gate");
  outer += block(W0 + 14, 216, 22, 18, "wy") + block(W1 - 36, 216, 22, 18, "wh");
  // Inner Court: the three rear palaces on the axis, the Imperial Garden, the palaces either side
  const innerHull: Pt[] = [[W0 + 4, H0 + 6], [238, H0 + 6], [238, 146], [W0 + 4, 146]];
  let inner = `<path fill="#EFE5CF" stroke="${INK}" stroke-width=".6" d="${poly(innerHull)}"/>`;
  inner += block(180, 108, 30, 14, "q1") + block(188, 92, 14, 10, "q2") + block(180, 74, 30, 12, "q3");
  inner += `<path fill="#B9C9A2" stroke="${INK}" stroke-width=".8" d="${wpoly(rect(172, H0 + 10, 46, 30), "garden", 0.4)}"/>`;
  for (const [x, y] of [[W0 + 12, 70], [W0 + 12, 104], [146, 70], [146, 104], [218, 112]] as Pt[]) inner += block(x, y, 16, 14, `i${x}${y}`);
  // Palace of Tranquil Longevity: a long block in the north-east, with the Nine-Dragon Screen at its gate
  const eastHull: Pt[] = [[242, H0 + 6], [W1 - 4, H0 + 6], [W1 - 4, 146], [242, 146]];
  let east = `<path fill="#EFE5CF" stroke="${INK}" stroke-width=".6" d="${poly(eastHull)}"/>`;
  east += block(247, 96, 18, 26, "jj") + block(247, 64, 18, 22, "ns") + block(247, H0 + 14, 18, 30, "east-garden");
  east += `<path fill="#6E9BC6" stroke="${INK}" stroke-width=".7" d="${poly(rect(245, 134, 22, 4))}"/>`;

  const part = (name: string, inner: string, h: Pt[], dl: number) => {
    grow(name, h);
    const pad = 2;
    const hit = poly([[h[0][0] - pad, h[0][1] - pad], [h[1][0] + pad, h[1][1] - pad], [h[2][0] + pad, h[2][1] + pad], [h[3][0] - pad, h[3][1] + pad]]);
    const foot = poly(h.map(([x, y]) => [x + 2.5, y + 2] as Pt));
    return `<g class="wing" data-w="${esc(name)}" role="button" tabindex="0" aria-label="${esc(text[name].ariaLabel)}">
      <path class="wshadow" d="${foot}"/>
      <g class="lift"><path class="w-hit" d="${hit}"/>${inkIn(inner, dl)}<path class="wash2" d="${poly(h)}"/><path class="w-focus" d="${wpoly(h, name + "f", 0.4)}"/></g>
    </g>`;
  };

  /* banners: the Outer and Inner Court on the left, the Palace of Tranquil Longevity on the right */
  const SPOTS: Record<string, { at: Pt; from: Pt; short: string }> = {
    "Outer Court": { at: [58, 210], from: [W0 + 4, 210], short: "Outer Court" },
    "Inner Court": { at: [58, 92], from: [W0 + 4, 92], short: "Inner Court" },
    "Palace of Tranquil Longevity": { at: [330, 92], from: [W1 - 4, 92], short: "Tranquil Longevity" },
  };
  let leaders = "";
  const banners = PALACE_PARTS.map((name, i) => {
    const { at: [cx, cy], from, short } = SPOTS[name];
    const pop = ` class="m-pop" style="--dl:${700 + i * 90}ms"`;
    lab(cx, cy, esc(short), { size: 10.5, w: name, cls: "mhand bnt bnl", inner: pop });
    lab(cx, cy + 12, esc(text[name].levels), { size: 7, w: name, cls: "mnote wsub" });
    const w = short.length * 5.2 + 12, h = 13.5, bx = cx - w / 2, by = cy - h / 2;
    grow(name, [[bx - 8, by], [bx + w + 8, by + h + 16]]);
    leaders += `<path class="ink-w" d="M${from[0]} ${from[1]} L${cx < 195 ? bx + w + 6 : bx - 6} ${cy}"/>`;
    const tail = (s: number) => {
      const xa = s < 0 ? bx + 5 : bx + w - 5, xb = xa + s * 12, ym = by + 4 + h / 2;
      return `<path class="tail" d="${wpoly([[xa, by + 4], [xb, by + 4], [xb - s * 4, ym], [xb, by + h + 4], [xa, by + h + 4]], `${name}t${s}`, 0.3)}"/><path class="fold" d="M${f1(s < 0 ? bx : bx + w)} ${f1(by + h)} L${f1(xa)} ${f1(by + h + 4)} L${f1(xa)} ${f1(by + h)} Z"/>`;
    };
    return `<g class="bn" data-w="${esc(name)}" aria-hidden="true"><g class="lift2 m-pop" style="--dl:${700 + i * 90}ms">${tail(-1)}${tail(1)}<path class="body" d="${wpoly(rect(bx, by, w, h), name + "b", 0.4)}"/></g></g>`;
  }).join("");

  /* place names */
  lab(195, H1 + 13, "Meridian Gate · way in", { size: 7.5 });
  lab(195, H0 - 12, "Gate of Divine Prowess · way out", { size: 7 });
  lab(168, 226, "Hall of Supreme Harmony", { size: 6.5, anchor: "end" });
  lab(W1 + 10, H1 - 6, "Moat", { size: 8, cls: "mhand", anchor: "start" });

  /* a few walkers on the axis */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[192, 268, 4], [200, 150, -4], [160, 240], [230, 200, 5]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the Meridian Gate */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(195 ${H1 - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;
  const compass = `<g transform="translate(372 14)"><path d="M0 8 L0 -7 M-3.5 -3 L0 -7.5 L3.5 -3" class="ink-c"/></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${ground}${axis}${gates}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${leaders}</g>
    ${part("Outer Court", outer, outerHull, 420)}
    ${part("Inner Court", inner, innerHull, 500)}
    ${part("Palace of Tranquil Longevity", east, eastHull, 580)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    <g aria-hidden="true" class="labels">${compass}</g>${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
