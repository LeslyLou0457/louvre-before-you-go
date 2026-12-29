// THE RIJKSMUSEUM MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The Rijksmuseum hangs its main building by period, floor by floor, so its
// map is a cut through Cuypers' building, after the approved Rijksmuseum
// mockup (project files, design/rijksmuseum/gen_rijks.py, 29 Dec 2026), drawn
// in code, not to scale: four floors stacked under the two towers, each with
// the years it holds in the book (Floor 0 before 1600, Floor 1 1700–1900,
// Floor 2 1600–1700, Floor 3 1900–2000: the rooms and room names in the
// museum's collection data), the brick front edge, and the Asian Pavilion
// beside the ground floor. Each building is a button: its floors are listed
// under its banner. No rooms, no routes, no artworks.
//
// It keeps the contract of the Louvre drawing (./map.ts), so the same map
// component works it: one `<g class="wing" data-w=… role="button" tabindex="0"
// aria-label=…>` per building (with `.lift`, `.wash2`, `.w-focus` inside and
// `.wshadow` beside it), a `.bn[data-w]` banner, the `.pin`, and labels as
// HTML. Classes are styled in src/app/map.css.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about the building: its spoken name and the floors tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const RIJKS_BUILDINGS = ["Main building", "Asian Pavilion"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 260];
const INK = "#1F1F1F";
const ROOM = "#F2E6D3";
const BRICK = "#A4472F";
const SLATE = "#4A5563";
const STONE = "#E4DED2";
const GLASS = "#BFD3DA";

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

/** The years each floor holds in the book (from the rooms in the museum's collection data). */
const YEARS: Record<number, string> = { 3: "1900–2000", 2: "1600–1700", 1: "1700–1900", 0: "Before 1600" };

export function buildRijksMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, the canal side and the street */
  const x0 = 24, x1 = 214, top = 50, fh = 40, ground = top + fh * 4;
  let back = `<path class="g-paper" d="${poly(rect(0, 0, 390, 260))}"/>`;
  back += `<path fill="#C9C2B4" d="${poly(rect(0, ground, 390, 260 - ground))}"/>`;
  back += `<path class="ink-c" d="M0 ${ground} L390 ${ground}"/>`;
  back += `<path fill="#9FB8CC" d="${poly(rect(0, ground + 22, 390, 12))}"/>`;
  for (const x of [30, 110, 200, 290, 350]) back += `<path class="ink-w" d="M${x} ${ground + 28} q5 -3 10 0"/>`;

  /* the main building: two towers over four floors, the brick front edge */
  let bld = "";
  for (const tx of [x0 + 28, x1 - 56]) {
    bld += `<path fill="${SLATE}" stroke="${INK}" stroke-width="1" d="${wpoly([[tx, top], [tx + 14, top - 34], [tx + 28, top]], `t${tx}`, 0.3)}"/>`;
    bld += `<path class="ink-w" d="M${tx + 14} ${top - 34} L${tx + 14} ${top - 42}"/><circle cx="${tx + 14}" cy="${top - 43}" r="1.6" fill="#D9A93A"/>`;
  }
  for (let n = 3; n >= 0; n--) {
    const y = top + (3 - n) * fh;
    bld += `<path fill="${ROOM}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(x0, y, x1 - x0, fh), `f${n}`, 0.35)}"/>`;
    bld += `<path fill="${BRICK}" d="${poly(rect(x0, y, 9, fh))}"/>`;
    lab(x0 + 20, y + fh / 2, String(n), { size: 16, cls: "mhand", anchor: "start" });
    lab(x0 + 42, y + fh / 2, YEARS[n], { size: 10.5, anchor: "start" });
  }
  /* the passage through the ground floor */
  const px = 168;
  bld += `<path fill="#CFD9DF" stroke="${INK}" stroke-width=".8" d="M${px - 14} ${ground} L${px - 14} ${ground - 22} Q${px} ${ground - 34} ${px + 14} ${ground - 22} L${px + 14} ${ground} Z"/>`;
  const hull: Pt[] = [[x0, top], [x1, top], [x1, ground], [x0, ground]];

  /* the Asian Pavilion beside the ground floor: stone and glass */
  const ax = x1 + 22, aw = 74, ay = ground - fh + 6;
  let pav = `<path fill="${STONE}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(ax, ay, aw, fh - 6), "pav", 0.35)}"/>`;
  pav += `<path fill="${GLASS}" stroke="${INK}" stroke-width=".9" d="${poly([[ax - 4, ay], [ax + 6, ay - 9], [ax + aw - 6, ay - 9], [ax + aw + 4, ay]])}"/>`;
  for (const x of [ax + 14, ax + 30, ax + 46, ax + 62]) pav += `<path class="ink-w" d="M${x} ${ay + 4} L${x} ${ground - 2}"/>`;
  const pavHull: Pt[] = [[ax, ay - 9], [ax + aw, ay - 9], [ax + aw, ground], [ax, ground]];

  const building = (name: string, inner: string, h: Pt[], dl: number) => {
    grow(name, h);
    const pad = 3;
    const hit = poly([[h[0][0] - pad, h[0][1] - pad], [h[1][0] + pad, h[1][1] - pad], [h[2][0] + pad, h[2][1] + pad], [h[3][0] - pad, h[3][1] + pad]]);
    const foot = poly(h.map(([x, y]) => [x + 2.5, y + 2] as Pt));
    return `<g class="wing" data-w="${esc(name)}" role="button" tabindex="0" aria-label="${esc(text[name].ariaLabel)}">
      <path class="wshadow" d="${foot}"/>
      <g class="lift"><path class="w-hit" d="${hit}"/>${inkIn(inner, dl)}<path class="wash2" d="${poly(h)}"/><path class="w-focus" d="${wpoly(h, name + "f", 0.4)}"/></g>
    </g>`;
  };

  /* the banners, above each building, with its floors underneath */
  const SPOT: Record<string, Pt> = { "Main building": [300, 40], "Asian Pavilion": [330, 140] };
  const banners = RIJKS_BUILDINGS.map((name, i) => {
    const [cx, cy] = SPOT[name];
    const pop = ` class="m-pop" style="--dl:${700 + i * 90}ms"`;
    lab(cx, cy, esc(name), { size: 11.5, w: name, cls: "mhand bnt bnl", inner: pop });
    lab(cx, cy + 12, esc(text[name].levels), { size: 7.5, w: name, cls: "mnote wsub" });
    const w = name.length * 5.6 + 12, h = 13.5, bx = cx - w / 2, by = cy - h / 2;
    grow(name, [[bx - 8, by], [bx + w + 8, by + h + 16]]);
    const tail = (s: number) => {
      const xa = s < 0 ? bx + 5 : bx + w - 5, xb = xa + s * 12, ym = by + 4 + h / 2;
      return `<path class="tail" d="${wpoly([[xa, by + 4], [xb, by + 4], [xb - s * 4, ym], [xb, by + h + 4], [xa, by + h + 4]], `${name}t${s}`, 0.3)}"/><path class="fold" d="M${f1(s < 0 ? bx : bx + w)} ${f1(by + h)} L${f1(xa)} ${f1(by + h + 4)} L${f1(xa)} ${f1(by + h)} Z"/>`;
    };
    return `<g class="bn" data-w="${esc(name)}" aria-hidden="true"><g class="lift2 m-pop" style="--dl:${700 + i * 90}ms">${tail(-1)}${tail(1)}<path class="body" d="${wpoly(rect(bx, by, w, h), name + "b", 0.4)}"/></g></g>`;
  }).join("");
  const leaders = `<path class="ink-w" d="M${x1 + 2} 60 L${300 - 30} 46"/><path class="ink-w" d="M${ax + aw / 2} ${ay - 10} L330 156"/>`;

  /* a few walkers and bikes by the canal */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[60, ground + 16, 6], [150, ground + 18], [250, ground + 15, -5], [330, ground + 18]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the entrance in the passage */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${px} ${ground - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${back}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${leaders}</g>
    ${building("Main building", bld, hull, 420)}
    ${building("Asian Pavilion", pav, pavHull, 560)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    ${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
