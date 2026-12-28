// THE NGA MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The site plan from the approved NGA mockup (project files,
// design/nga/gen_nga.py, approved 22 Dec 2026), drawn in code, seen from
// above, north up, not to scale: the West Building (its long body, the
// Rotunda's dome, the two skylit garden courts, the portico on the Mall), the
// East Building's two triangles, the Sculpture Garden, the streets round them
// and the National Mall. No rooms, no routes, no artworks.
//
// It keeps the contract of the Louvre drawing (./map.ts), so the same map
// component works it: one `<g class="wing" data-w="West Building"
// role="button" tabindex="0" aria-label=…>` per building (with `.lift`,
// `.wash2`, `.w-focus` inside and `.wshadow` beside it), a `.bn[data-w]` banner
// per building, the `.pin`, and labels as HTML. Classes are styled in
// src/app/map.css.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about each building: its spoken name and the floors tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const NGA_BUILDINGS = ["West Building", "East Building"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 236];
const INK = "#1F1F1F";
const STONE = "#E9CDBE"; // the West Building's pink marble, as a flat wash
const GLASS = "#CFE0E4";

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

function tree(x: number, y: number, r: number, seed: string): string {
  const R = rnd(seed);
  const n = 7, pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, rr = r * (0.82 + R() * 0.3);
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  return `<path class="f-l1" d="${wpoly(pts, seed + "t", 0.4)}"/><path class="ink-w" d="${wpoly(pts, seed + "t", 0.4)}"/>`;
}
function trees(x0: number, x1: number, y: number, step: number, r: number, seed: string): string {
  let s = "";
  for (let x = x0, i = 0; x <= x1; x += step, i++) s += tree(x, y + (i % 2 ? 1.5 : -1.5), r, `${seed}${i}`);
  return s;
}

function person(x: number, y: number, col: string): string {
  return `<path d="M${x} ${y} L${x} ${y - 3.4}" class="ppl-b" stroke="${col}"/><circle cx="${x}" cy="${y - 4.8}" r="1.2" class="ppl-h"/>`;
}

export function buildNgaMap(text: BuildingText): MapDrawing {
  const boxes: Record<string, Box> = {};
  const grow = (name: string, pts: Pt[]) => {
    const b = boxes[name] || (boxes[name] = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
    pts.forEach(([x, y]) => { b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); });
  };
  let labels = "";
  const lab = (x: number, y: number, html: string, o: { cls?: string; w?: string; size?: number; anchor?: "start" | "end"; inner?: string; rotate?: boolean } = {}) => {
    const tx = o.anchor === "start" ? "0" : o.anchor === "end" ? "-100%" : "-50%";
    labels += `<span class="ml ${o.cls || "mnote halo"}"${o.w ? ` data-w="${esc(o.w)}"` : ""} style="left:${f1(((x - VB[0]) / VB[2]) * 1000) / 10}%;top:${f1(((y - VB[1]) / VB[3]) * 1000) / 10}%;--tx:${tx};--fs:${o.size || 9}${o.rotate ? ";rotate:-90deg" : ""}"><span${o.inner || ""}>${html}</span></span>`;
  };

  /* ground: paper, streets, the Mall, the Sculpture Garden */
  let ground = `<path class="g-paper" d="${poly(rect(0, 0, 390, 236))}"/>`;
  ground += `<path class="g-road" d="${poly(rect(0, 29, 390, 13))}"/>`; // Constitution Avenue
  ground += `<path class="g-road" d="${poly(rect(0, 176, 390, 11))}"/>`; // Madison Drive
  ground += `<path class="g-road" d="${poly(rect(96, 0, 10, 187))}"/><path class="g-road" d="${poly(rect(270, 0, 10, 187))}"/>`; // 7th and 4th Streets
  ground += `<path class="g-lawn" d="${poly(rect(0, 187, 390, 49))}"/>`;
  ground += `<path class="g-lawn" d="${wpoly(rect(7, 48, 85, 123), "sg", 0.6)}"/><path class="ink-i" d="${wpoly(rect(7, 48, 85, 123), "sg", 0.6)}"/>`;
  ground += `<ellipse cx="49.5" cy="109.5" rx="19" ry="19" class="g-basin"/>`;
  const edges = `<path class="ink-g m-draw" pathLength="1" style="--d:520ms;--dl:0ms" d="M0 29 L390 29 M0 42 L390 42"/><path class="ink-g m-draw" pathLength="1" style="--d:520ms;--dl:160ms" d="M0 176 L390 176 M0 187 L390 187"/>`;
  const garden = trees(15, 85, 56, 14, 4.2, "sgn") + trees(15, 85, 163, 14, 4.2, "sgs");
  const mall = trees(6, 384, 193, 15, 4.6, "mn") + trees(6, 384, 229, 15, 4.6, "ms");

  /* the West Building: end pavilions, long body, centre block with the Rotunda, two garden courts, the portico */
  const wb = { x0: 112, y0: 60, w: 152, h: 103 };
  const mx = wb.x0 + wb.w / 2, my = wb.y0 + wb.h / 2;
  const westParts: Pt[][] = [
    rect(wb.x0, wb.y0 + 15, wb.w, wb.h - 30), // body
    rect(wb.x0, wb.y0 + 5, 22, wb.h - 10), // west pavilion
    rect(wb.x0 + wb.w - 22, wb.y0 + 5, 22, wb.h - 10), // east pavilion
    rect(mx - 17, wb.y0, 34, wb.h), // centre block
    rect(mx - 15, wb.y0 + wb.h, 30, 6), // portico on the Mall side
  ];
  let west = westParts.map((p, i) => `<path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="${wpoly(p, `wb${i}`)}"/>`).join("");
  for (const gx of [mx - 40, mx + 40]) {
    const c = rect(gx - 13, wb.y0 + 30, 26, wb.h - 60);
    west += `<path fill="${GLASS}" stroke="${INK}" stroke-width=".8" d="${wpoly(c, `gc${gx}`, 0.3)}"/>`;
    let bars = "";
    for (let k = 1; k < 4; k++) bars += `M${gx - 13} ${f1(wb.y0 + 30 + (k * (wb.h - 60)) / 4)}L${gx + 13} ${f1(wb.y0 + 30 + (k * (wb.h - 60)) / 4)}`;
    west += `<path class="ink-w" d="${bars}"/>`;
  }
  west += `<circle cx="${mx}" cy="${my}" r="13.5" fill="#C9B7A8" stroke="${INK}" stroke-width="1.2"/><circle cx="${mx}" cy="${my}" r="4.5" fill="${STONE}" stroke="${INK}" stroke-width=".8"/>`;
  let cols = "";
  for (let k = 0; k < 7; k++) cols += `<circle cx="${mx - 12 + k * 4}" cy="${wb.y0 + wb.h + 3}" r="1.1" fill="${INK}"/>`;
  west += cols;
  const westHull: Pt[] = [[wb.x0, wb.y0], [wb.x0 + wb.w, wb.y0], [wb.x0 + wb.w, wb.y0 + wb.h + 6], [wb.x0, wb.y0 + wb.h + 6]];

  /* the East Building: a trapezoid split on its diagonal into two triangles, the museum's with the atrium skylight */
  const ex = 288;
  const triA: Pt[] = [[ex, 75], [ex + 80, 75], [ex + 80, 166]]; // the study centre's triangle
  const triB: Pt[] = [[ex, 75], [ex + 80, 166], [ex, 166]]; // the museum's triangle
  let east = `<path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="${wpoly(triA, "ea")}"/><path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="${wpoly(triB, "eb")}"/>`;
  const sky: Pt[] = [[ex + 10, 105], [ex + 44, 150], [ex + 10, 150]];
  let skyBars = "";
  for (let k = 1; k < 5; k++) skyBars += `M${ex + 10} ${105 + k * 9}L${f1(ex + 10 + k * 7.2)} ${105 + k * 9}`;
  east += `<path fill="${GLASS}" stroke="${INK}" stroke-width=".8" d="${wpoly(sky, "esk", 0.3)}"/><path class="ink-w" d="${skyBars}"/>`;
  const eastHull: Pt[] = [[ex, 75], [ex + 80, 75], [ex + 80, 166], [ex, 166]];

  const building = (name: string, inner: string, hull: Pt[], dl: number) => {
    grow(name, hull);
    const pad = 3;
    const hit = poly([[hull[0][0] - pad, hull[0][1] - pad], [hull[1][0] + pad, hull[1][1] - pad], [hull[2][0] + pad, hull[2][1] + pad], [hull[3][0] - pad, hull[3][1] + pad]]);
    const foot = poly(hull.map(([x, y]) => [x + 2.5, y + 2] as Pt));
    return `<g class="wing" data-w="${esc(name)}" role="button" tabindex="0" aria-label="${esc(text[name].ariaLabel)}">
      <path class="wshadow" d="${foot}"/>
      <g class="lift"><path class="w-hit" d="${hit}"/>${inkIn(inner, dl)}<path class="wash2" d="${poly(hull)}"/><path class="w-focus" d="${wpoly(hull, name + "f", 0.4)}"/></g>
    </g>`;
  };

  /* banners: hand-lettered, over each building, with its floors underneath */
  const bannerAt: Record<string, Pt> = { "West Building": [mx, 51], "East Building": [ex + 40, 63] };
  const banners = NGA_BUILDINGS.map((name, i) => {
    const [cx, cy] = bannerAt[name];
    const pop = ` class="m-pop" style="--dl:${700 + i * 90}ms"`;
    lab(cx, cy, esc(name), { size: 11.5, w: name, cls: "mhand bnt bnl", inner: pop });
    lab(cx, cy + 12, esc(text[name].levels), { size: 7.5, w: name, cls: "mnote wsub" });
    const w = name.length * 5.6 + 12, h = 13.5, x0 = cx - w / 2, y0 = cy - h / 2;
    grow(name, [[x0 - 8, y0], [x0 + w + 8, y0 + h + 16]]);
    const tail = (s: number) => {
      const xa = s < 0 ? x0 + 5 : x0 + w - 5, xb = xa + s * 12, ym = y0 + 4 + h / 2;
      return `<path class="tail" d="${wpoly([[xa, y0 + 4], [xb, y0 + 4], [xb - s * 4, ym], [xb, y0 + h + 4], [xa, y0 + h + 4]], `${name}t${s}`, 0.3)}"/><path class="fold" d="M${f1(s < 0 ? x0 : x0 + w)} ${f1(y0 + h)} L${f1(xa)} ${f1(y0 + h + 4)} L${f1(xa)} ${f1(y0 + h)} Z"/>`;
    };
    return `<g class="bn" data-w="${esc(name)}" aria-hidden="true"><g class="lift2 m-pop" style="--dl:${700 + i * 90}ms">${tail(-1)}${tail(1)}<path class="body" d="${wpoly(rect(x0, y0, w, h), name + "b", 0.4)}"/></g></g>`;
  }).join("");

  /* street and place names */
  lab(195, 35.5, "Constitution Avenue", { size: 8 });
  lab(195, 181.5, "Madison Drive", { size: 8 });
  lab(101, 14, "7th St", { size: 7.5, rotate: true });
  lab(275, 14, "4th St", { size: 7.5, rotate: true });
  lab(195, 211, "The National Mall", { size: 10, cls: "mhand" });
  lab(49.5, 140, "Sculpture<br>Garden", { size: 8 });
  lab(mx, my + 23, "Rotunda", { size: 7 });

  /* a few walkers on the Mall */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[60, 206, 6], [128, 214], [170, 203, -5], [236, 216, 7], [300, 207], [344, 214, -6], [196, 172]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin at the start of every walk: the Rotunda */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${mx} ${my - 4})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  /* north arrow */
  const compass = `<g transform="translate(372 14)"><path d="M0 8 L0 -7 M-3.5 -3 L0 -7.5 L3.5 -3" class="ink-c"/></g>`;

  const svg = `
    <defs>
      <pattern id="m-wash" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="5" stroke="#F2C14E" stroke-width="2" opacity=".75"/></pattern>
    </defs>
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${ground}</g>
    <g aria-hidden="true" class="scen">${edges}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${garden}${mall}</g>
    ${building("West Building", west, westHull, 420)}
    ${building("East Building", east, eastHull, 520)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    <g aria-hidden="true" class="labels">${compass}</g>${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
