// THE BRITISH MUSEUM MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The British Museum is one building: Robert Smirke's Greek Revival
// quadrangle on Great Russell Street, with Foster's glass-roofed Great Court
// and the round Reading Room at its heart (en.wikipedia "British Museum").
// Its map is a cut through that building, drawn in code, not to scale, after
// the approved British Museum mockup (project files,
// design/british-museum/gen_bm.py, 29 Dec 2026): the upper floors, the ground
// floor and the lower floor, each naming the departments the book hangs there
// (floors from en.wikipedia "British Museum": Egypt's Room 4, the Assyrian
// reliefs, Greece and Rome's architecture, Asia's Gallery 33 and the
// Americas' rooms on the ground floor; Egypt's mummies, the smaller Middle
// East material, Britain and Europe and Japan upstairs; Africa's Gallery 25
// on the lower floor), under the portico's pediment and the Great Court's
// glass roof, with the street in front. The building is a button: its floors
// are listed under its banner. No rooms, no routes, no artworks.
//
// It keeps the contract of the Louvre drawing (./map.ts), like map-vgm.ts.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about the building: its spoken name and the floors tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const BM_BUILDINGS = ["Main building"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 260];
const INK = "#1F1F1F";
const ROOM = "#F2ECDF";
const STONE = "#DCD4C2";
const STONED = "#C4BBA6";
const GLASS = "#CFDDE3";
const SOIL = "#CDBFA6";
const PLANE = "#6F8F3A";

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

/** The departments the book hangs on each floor (see the header). */
const AREAS: Record<number, string> = { 2: "Egypt · Middle East · Europe · Japan", 1: "Egypt · Assyria · Greece · Asia", 0: "Africa" };
const SHORT: Record<number, string> = { 2: "Upper", 1: "Ground", 0: "Lower" };

export function buildBmMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, earth round the lower floor, the street in front with plane trees */
  const x0 = 14, x1 = 262, top = 78, fh = 38, ground = top + fh * 2, low = ground + fh;
  let back = `<path class="g-paper" d="${poly(rect(0, 0, 390, 260))}"/>`;
  back += `<path fill="${SOIL}" d="${poly(rect(0, ground, 390, low - ground + 10))}"/>`;
  back += `<path fill="#BDB5A8" d="${poly(rect(0, low + 10, 390, 260 - low - 10))}"/>`;
  back += `<path class="ink-c" d="M0 ${ground} L390 ${ground}"/>`;
  back += `<path d="M0 ${low + 30} L390 ${low + 30}" stroke="#F6F1E4" stroke-width="1.4" stroke-dasharray="10 7" fill="none"/>`;
  lab(330, low + 22, "Great Russell Street", { size: 8 });
  for (const x of [282, 312, 342, 372]) back += `<path stroke="#6B5A44" stroke-width="2" d="M${x} ${ground} L${x} ${ground - 16}"/><circle cx="${x}" cy="${ground - 22}" r="9" fill="${PLANE}"/>`;

  /* the building: two floors above ground, one below; the pediment and the Great Court's glass roof on top */
  let bld = `<path fill="${STONED}" d="${poly(rect(x0 - 3, top - 6, x1 - x0 + 6, 6))}"/>`;
  // the Great Court's glass roof and the Reading Room's dome inside it
  bld += `<path fill="${GLASS}" stroke="${INK}" stroke-width="1" d="M150 ${top - 6} Q206 ${top - 40} 258 ${top - 6} Z"/>`;
  for (const t of [0.2, 0.4, 0.6, 0.8]) bld += `<path class="ink-w" d="M${f1(150 + t * 108)} ${top - 6} L206 ${top - 26}"/>`;
  bld += `<path fill="#BBAE93" stroke="${INK}" stroke-width=".9" d="M186 ${top - 6} Q206 ${top - 26} 226 ${top - 6} Z"/>`;
  lab(206, top - 44, "Great Court", { size: 7.5 });
  // the portico's pediment over the front
  bld += `<path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="${wpoly([[34, top - 6], [86, top - 30], [138, top - 6]], "ped", 0.3)}"/>`;
  bld += `<path fill="${STONED}" d="${poly([[48, top - 9], [86, top - 25], [124, top - 9]])}"/>`;
  for (let n = 2; n >= 0; n--) {
    const y = n === 2 ? top : n === 1 ? top + fh : ground;
    bld += `<path fill="${n === 0 ? "#EDE6D6" : ROOM}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(x0, y, x1 - x0, fh), `f${n}`, 0.35)}"/>`;
    lab(x0 + 8, y + fh / 2, SHORT[n], { size: 13, cls: "mhand", anchor: "start" });
    lab(x0 + 56, y + fh / 2, AREAS[n], { size: 9.5, anchor: "start" });
  }
  // the doors at the end of the ground floor, where the pin stands
  bld += `<path fill="#8E8676" stroke="${INK}" stroke-width=".8" d="M${x1 - 26} ${ground} L${x1 - 26} ${ground - 18} Q${x1 - 18} ${ground - 26} ${x1 - 10} ${ground - 18} L${x1 - 10} ${ground} Z"/>`;
  const hull: Pt[] = [[x0, top - 40], [x1, top - 40], [x1, low], [x0, low]];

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

  /* the banner, with its floors underneath */
  const [cx, cy] = [326, 40];
  const name = BM_BUILDINGS[0];
  lab(cx, cy, esc(name), { size: 11.5, w: name, cls: "mhand bnt bnl", inner: ` class="m-pop" style="--dl:700ms"` });
  lab(cx, cy + 12, esc(text[name].levels), { size: 7.5, w: name, cls: "mnote wsub" });
  const w = name.length * 5.6 + 12, h = 13.5, bx = cx - w / 2, by = cy - h / 2;
  grow(name, [[bx - 8, by], [bx + w + 8, by + h + 16]]);
  const tail = (s: number) => {
    const xa = s < 0 ? bx + 5 : bx + w - 5, xb = xa + s * 12, ym = by + 4 + h / 2;
    return `<path class="tail" d="${wpoly([[xa, by + 4], [xb, by + 4], [xb - s * 4, ym], [xb, by + h + 4], [xa, by + h + 4]], `${name}t${s}`, 0.3)}"/><path class="fold" d="M${f1(s < 0 ? bx : bx + w)} ${f1(by + h)} L${f1(xa)} ${f1(by + h + 4)} L${f1(xa)} ${f1(by + h)} Z"/>`;
  };
  const banners = `<g class="bn" data-w="${esc(name)}" aria-hidden="true"><g class="lift2 m-pop" style="--dl:700ms">${tail(-1)}${tail(1)}<path class="body" d="${wpoly(rect(bx, by, w, h), name + "b", 0.4)}"/></g></g>`;
  const leaders = `<path class="ink-w" d="M${x1 + 2} ${top + 8} L${cx - 30} 46"/>`;

  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[60, low + 16], [92, low + 16, 5], [200, low + 24, -6], [300, low + 26]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the main entrance, up the steps under the portico */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${x1 - 18} ${ground - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${back}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${leaders}</g>
    ${building(name, bld, hull, 420)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    ${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
