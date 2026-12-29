// THE MET MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The Met is two buildings: the Fifth Avenue building on the east edge of
// Central Park, and The Met Cloisters uptown in Fort Tryon Park. Its map is a
// cut through the Fifth Avenue building, after the approved Met mockup
// (project files, design/met/gen_met.py, 29 Dec 2026), drawn in code, not to
// scale: three floors (G, 1, 2) behind Hunt's front with its three arches and
// paired columns, Central Park behind, the avenue in front; each floor names
// the areas the book hangs there (floors from The Met's own visitor map
// data, read 29 Dec 2026); and The Met Cloisters beside it, small, with its
// tower, as the second building. Each building is a button: its floors are
// listed under its banner. No rooms, no routes, no artworks.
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

export const MET_BUILDINGS = ["The Met Fifth Avenue", "The Met Cloisters"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 260];
const INK = "#1F1F1F";
const ROOM = "#F2E6D3";
const LIME = "#E4DCC8";
const LIMED = "#CFC4AA";
const PARK = "#A9C47F";
const STONE = "#D9D1C0";
const SLATE = "#5E6670";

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

/** The areas each floor holds in the book (galleries placed by The Met's visitor map data). */
const AREAS: Record<number, string> = { 2: "Paintings · Asia · Islamic art", 1: "Egypt · Greece and Rome · Armor", 0: "Lehman galleries" };

export function buildMetMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, Central Park behind, Fifth Avenue in front */
  const x0 = 20, x1 = 236, top = 66, fh = 42, ground = top + fh * 3;
  let back = `<path class="g-paper" d="${poly(rect(0, 0, 390, 260))}"/>`;
  back += `<path fill="${PARK}" d="${poly(rect(0, top - 22, 250, 26))}"/>`;
  const R = rnd("park");
  for (let x = 6; x < 250; x += 13) back += `<circle cx="${f1(x + R() * 4)}" cy="${f1(top - 24 + R() * 6)}" r="${f1(6 + R() * 3)}" fill="${["#C9532F", "#D9822B", "#E0B03A", "#7F8F3A"][Math.floor(R() * 4)]}"/>`;
  lab(40, top - 34, "Central Park", { size: 8 });
  back += `<path fill="#BDB5A8" d="${poly(rect(0, ground, 390, 260 - ground))}"/>`;
  back += `<path class="ink-c" d="M0 ${ground} L390 ${ground}"/>`;
  back += `<path d="M0 ${ground + 24} L390 ${ground + 24}" stroke="#F2C230" stroke-width="1.4" stroke-dasharray="10 7" fill="none"/>`;
  lab(330, ground + 34, "Fifth Avenue", { size: 8 });

  /* the Fifth Avenue building: three floors, Hunt's front at its centre */
  let bld = "";
  for (let n = 2; n >= 0; n--) {
    const y = top + (2 - n) * fh;
    bld += `<path fill="${ROOM}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(x0, y, x1 - x0, fh), `f${n}`, 0.35)}"/>`;
    lab(x0 + 8, y + fh / 2, n === 0 ? "G" : String(n), { size: 16, cls: "mhand", anchor: "start" });
    lab(x0 + 28, y + fh / 2, AREAS[n], { size: 9.5, anchor: "start" });
  }
  /* the raised front: cornice, paired columns, three arches over the steps */
  const fx0 = 150, fx1 = 226;
  bld += `<path fill="${LIMED}" stroke="${INK}" stroke-width="1" d="${wpoly(rect(fx0 - 4, top - 10, fx1 - fx0 + 8, 8), "cor", 0.3)}"/>`;
  for (const x of [fx0, fx0 + 24, fx0 + 48, fx0 + 72]) bld += `<path fill="${LIME}" d="${poly(rect(x, top - 2, 3, 6))}"/>`;
  const steps = `<path fill="${STONE}" stroke="${INK}" stroke-width=".9" d="M${fx0 - 6} ${ground} L${fx1 + 6} ${ground} L${fx1 + 14} ${ground + 9} L${fx0 - 14} ${ground + 9} Z"/>`;
  for (const ax of [fx0 + 13, fx0 + 38, fx0 + 63]) bld += `<path fill="#CFD9DF" stroke="${INK}" stroke-width=".8" d="M${ax - 8} ${ground} L${ax - 8} ${ground - 20} Q${ax} ${ground - 30} ${ax + 8} ${ground - 20} L${ax + 8} ${ground} Z"/>`;
  const hull: Pt[] = [[x0, top - 10], [x1, top - 10], [x1, ground], [x0, ground]];

  /* The Met Cloisters, uptown: a small stone building with its square tower */
  const cx = x1 + 52, cw = 70, cy = ground - fh - 4;
  let clo = `<path fill="${STONE}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(cx, cy, cw, fh + 4), "clo", 0.35)}"/>`;
  clo += `<path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="${wpoly(rect(cx + 24, cy - 26, 22, 26), "tow", 0.3)}"/>`;
  clo += `<path fill="${SLATE}" d="${poly([[cx + 22, cy - 26], [cx + 35, cy - 36], [cx + 48, cy - 26]])}"/>`;
  for (const x of [cx + 10, cx + 26, cx + 42, cx + 58]) clo += `<path fill="#8E8676" d="M${x - 4} ${ground - 4} L${x - 4} ${ground - 16} Q${x} ${ground - 22} ${x + 4} ${ground - 16} L${x + 4} ${ground - 4} Z"/>`;
  clo += `<path fill="#86A75D" d="${poly(rect(cx - 8, ground - 4, cw + 16, 4))}"/>`;
  const cloHull: Pt[] = [[cx, cy - 36], [cx + cw, cy - 36], [cx + cw, ground], [cx, ground]];
  lab(cx + cw / 2, ground + 14, "uptown, Fort Tryon Park", { size: 7.5 });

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
  const SPOT: Record<string, Pt> = { "The Met Fifth Avenue": [150, 18], "The Met Cloisters": [323, 52] };
  const banners = MET_BUILDINGS.map((name, i) => {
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
  const leaders = "";

  /* visitors on the steps and the avenue */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[160, ground + 8], [176, ground + 8, 5], [200, ground + 8], [60, ground + 16, -6], [120, ground + 18, 6], [270, ground + 16]].forEach(([x, y, wx], i) => {
    const p = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${p}</g>` : p;
  });

  /* the pin where every visit starts: the Great Hall, up the Fifth Avenue steps */
  const px = fx0 + 38;
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${px} ${ground - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${back}${steps}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${leaders}</g>
    ${building("The Met Fifth Avenue", bld, hull, 420)}
    ${building("The Met Cloisters", clo, cloHull, 560)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    ${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
