// THE MoMA MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// MoMA hangs its collection as one run through time across floors, so its map
// is a cut through the building from the 53rd Street side, after the approved
// MoMA mockup (project files, design/moma/gen_moma.py, 28 Dec 2026), drawn in
// code, not to scale: six floors stacked, the collection floors (5, 4, 2) in
// white with their years, the other floors grey, the tower behind, and the
// Sculpture Garden beside the ground floor. The building is the one button:
// its floors are listed under its banner. No rooms, no routes, no artworks.
//
// The years per floor (Floor 5 1880s–1940s, Floor 4 1940s–1970s, Floor 2
// 1970s to now) are from en.wikipedia "Museum of Modern Art" and the gallery
// numbers in MoMA's collection data.
//
// It keeps the contract of the Louvre drawing (./map.ts), so the same map
// component works it: one `<g class="wing" data-w=… role="button" tabindex="0"
// aria-label=…>` (with `.lift`, `.wash2`, `.w-focus` inside and `.wshadow`
// beside it), a `.bn[data-w]` banner, the `.pin`, and labels as HTML. Classes
// are styled in src/app/map.css.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about the building: its spoken name and the floors tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const MOMA_BUILDINGS = ["MoMA"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 260];
const INK = "#1F1F1F";
const WHITE = "#F7F6F2";
const GREY = "#DEDAD2";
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

/** The collection floors and their years; the rest hold other galleries. */
const YEARS: Record<number, string> = { 5: "1880s–1940s", 4: "1940s–1970s", 2: "1970s to now" };

export function buildMomaMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, the tower behind, the street and the garden */
  const x0 = 24, x1 = 196, top = 34, fh = 30, ground = top + fh * 6;
  let back = `<path class="g-paper" d="${poly(rect(0, 0, 390, 260))}"/>`;
  back += `<path fill="#D9D4CB" stroke="${INK}" stroke-width="1" d="${wpoly([[150, 6], [176, 2], [184, ground], [148, ground]], "tower")}"/>`;
  let ticks = "";
  for (let y = 14; y < top; y += 7) ticks += `M${152} ${y}L${178} ${y - 1}`;
  back += `<path class="ink-w" d="${ticks}"/>`;
  back += `<path fill="#BDB5A8" d="${poly(rect(0, ground, 390, 260 - ground))}"/>`;
  back += `<path class="ink-c" d="M0 ${ground} L390 ${ground}"/>`;

  /* the Sculpture Garden beside the ground floor */
  const gx = x1 + 6, gw = 64;
  let garden = `<path fill="#B9C98F" stroke="${INK}" stroke-width="1" d="${wpoly(rect(gx, ground - fh + 4, gw, fh - 4), "garden", 0.4)}"/>`;
  for (const cx of [gx + 12, gx + 32, gx + 52]) garden += `<circle cx="${cx}" cy="${ground - fh + 12}" r="7" fill="#7E9A55" stroke="${INK}" stroke-width=".8"/><path d="M${cx} ${ground - fh + 19}L${cx} ${ground - 8}" stroke="#6b5a45" stroke-width="1.6"/>`;
  garden += `<path fill="${GLASS}" stroke="${INK}" stroke-width=".7" d="${poly(rect(gx + 18, ground - 7, 30, 5))}"/>`;

  /* the building: six floors, the collection floors white with their years */
  let bld = "";
  for (let n = 6; n >= 1; n--) {
    const y = top + (6 - n) * fh;
    const live = n in YEARS;
    bld += `<path fill="${live ? WHITE : GREY}" stroke="${INK}" stroke-width="${live ? 1.4 : 0.9}" d="${wpoly(rect(x0, y, x1 - x0, fh), `f${n}`, 0.35)}"/>`;
    lab(x0 + 12, y + fh / 2, String(n), { size: 13, cls: "mhand", anchor: "start" });
    lab(x0 + 30, y + fh / 2, live ? YEARS[n] : n === 1 ? "Lobby" : "Other galleries", { size: 7.5, anchor: "start" });
  }
  bld += `<path fill="${GLASS}" stroke="${INK}" stroke-width=".8" d="${poly(rect(x0 + 70, ground - fh + 8, 34, fh - 8))}"/>`;
  const hull: Pt[] = [[x0, top], [x1, top], [x1, ground], [x0, ground]];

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

  /* the banner, to the right of the building, with its floors underneath */
  const banners = MOMA_BUILDINGS.map((name, i) => {
    const [cx, cy] = [312, 76] as Pt;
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
  const leader = `<path class="ink-w" d="M${x1 + 2} 76 L${312 - 36} 76"/>`;

  /* place names */
  lab(195, ground + 16, "West 53rd Street", { size: 9, cls: "mhand" });
  lab(gx + gw / 2, ground - fh - 6, "Sculpture Garden", { size: 7 });

  /* a few walkers on the street */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[60, ground + 30, 6], [130, ground + 34], [250, ground + 28, -5], [300, ground + 36], [350, ground + 30, 4]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the lobby on 53rd Street */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${x0 + 87} ${ground - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${back}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${garden}${leader}</g>
    ${building("MoMA", bld, hull, 420)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    ${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
