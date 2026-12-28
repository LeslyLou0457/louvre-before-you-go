// THE UFFIZI MAP DRAWING (PRODUCT.md "The map", "05 · Five museums").
//
// The site plan from the Uffizi mockup (project files, design/uffizi/
// gen_uffizi.py, 23 Dec 2026), drawn in code, seen from above, north up, not
// to scale: the Uffizi's long U from the Piazza della Signoria down to the
// Arno, its courtyard and loggias, the Tribune's octagon, Palazzo Vecchio,
// the Ponte Vecchio, and the Vasari Corridor as a dashed line towards the
// Pitti Palace (drawn for the story; no works in the game hang in it). The
// building is the one button: its two floors are listed under it. No rooms,
// no routes, no artworks.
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

export const UFFIZI_BUILDINGS = ["The Uffizi"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 236];
const INK = "#1F1F1F";
const PLASTER = "#EFE6D3"; // pale plaster
const STONE = "#B9AE9B"; // pietra serena
const OCHRE = "#E2C48E"; // Palazzo Vecchio's stone
const ROOF = ["#E4A88F", "#DC9A80", "#E9B49C"]; // terracotta, washed
const RIVER = "#B5D0D5";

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

export function buildUffiziMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, terracotta roofs, the piazza, the Arno */
  let ground = `<path class="g-paper" d="${poly(rect(0, 0, 390, 236))}"/>`;
  const R = rnd("roofs");
  const roofs = (x0: number, y0: number, x1: number, y1: number) => {
    let s = "";
    for (let x = x0; x < x1; ) {
      const w = 14 + R() * 12;
      for (let y = y0; y < y1; ) {
        const h = 12 + R() * 12;
        const bw = Math.min(w, x1 - x) - 2, bh = Math.min(h, y1 - y) - 2;
        if (bw > 4 && bh > 4) s += `<path fill="${ROOF[Math.floor(R() * 3)]}" stroke="${INK}" stroke-width=".5" opacity=".8" d="${wpoly(rect(x, y, bw, bh), `r${f1(x)}${f1(y)}`, 0.3)}"/>`;
        y += h;
      }
      x += w;
    }
    return s;
  };
  ground += roofs(4, 4, 92, 168) + roofs(276, 4, 386, 168) + roofs(4, 214, 386, 234);
  const piazza: Pt[] = [[96, 6], [232, 6], [232, 56], [176, 56], [176, 36], [96, 36]];
  ground += `<path fill="#E3D6BC" stroke="${INK}" stroke-width=".8" d="${wpoly(piazza, "pz", 0.4)}"/>`;
  const river = `M0 178 C90 172 180 184 390 175 L390 210 C190 218 90 206 0 214 Z`;
  ground += `<path fill="${RIVER}" stroke="${INK}" stroke-width="1" d="${river}"/>`;
  /* Palazzo Vecchio with its tower, at the head of the U */
  ground += `<path fill="${OCHRE}" stroke="${INK}" stroke-width="1.1" d="${wpoly(rect(184, 10, 44, 40), "pv")}"/><path fill="#CDA86A" stroke="${INK}" stroke-width=".9" d="${wpoly(rect(214, 13, 10, 10), "pvt")}"/>`;
  /* the Ponte Vecchio, with its shops, upstream */
  const pvx = 96;
  let bridge = `<path fill="${OCHRE}" stroke="${INK}" stroke-width="1.1" d="${wpoly(rect(pvx, 171, 26, 47), "pvb")}"/>`;
  let shops = "";
  for (let y = 177; y < 216; y += 6) shops += `M${pvx} ${y}L${pvx + 26} ${y}`;
  bridge += `<path class="ink-w" d="${shops}"/>`;

  /* the Uffizi: two long wings round the courtyard, the short side on the Arno */
  const x0 = 160, x1 = 230, y0 = 62, y1 = 168;
  const wingW = 17;
  const parts: Pt[][] = [rect(x0, y0, wingW, y1 - y0), rect(x1 - wingW, y0, wingW, y1 - y0), rect(x0, y1 - 13, x1 - x0, 13)];
  let uff = parts.map((p, i) => `<path fill="${PLASTER}" stroke="${INK}" stroke-width="1.2" d="${wpoly(p, `uf${i}`)}"/>`).join("");
  uff += `<path fill="#E3D6BC" stroke="${INK}" stroke-width=".6" d="${poly(rect(x0 + wingW, y0, x1 - x0 - wingW * 2, y1 - y0 - 13))}"/>`;
  let arcade = "";
  for (let y = y0 + 6; y < y1 - 16; y += 8) arcade += `<circle cx="${x0 + wingW + 1.6}" cy="${y}" r="1" fill="${STONE}"/><circle cx="${x1 - wingW - 1.6}" cy="${y}" r="1" fill="${STONE}"/>`;
  uff += arcade;
  const tc: Pt = [x1 - wingW / 2, 92];
  const oct: Pt[] = Array.from({ length: 8 }, (_, k) => [tc[0] + 6 * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), tc[1] + 6 * Math.sin(Math.PI / 8 + (k * Math.PI) / 4)] as Pt);
  uff += `<path fill="#B8423A" stroke="${INK}" stroke-width=".8" d="${poly(oct)}"/>`;
  const hull: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  /* the Vasari Corridor: from Palazzo Vecchio through the Uffizi, along the river, over the bridge, south */
  const corridor = `<path class="m-draw" pathLength="1" style="--d:900ms;--dl:600ms" fill="none" stroke="#2A3F8F" stroke-width="1.8" stroke-dasharray="4 3" stroke-linecap="round" d="M200 50 L200 62 M${x0 + 4} ${y1} L${x0 + 4} 172 L${pvx + 13} 172 L${pvx + 13} 222 L120 236"/>`;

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
  const banners = UFFIZI_BUILDINGS.map((name, i) => {
    const [cx, cy] = [300, 112] as Pt;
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
  const leader = `<path class="ink-w" d="M${x1 + 2} 112 L${300 - 40} 112"/>`;

  /* place names */
  lab(136, 22, "Piazza della<br>Signoria", { size: 7.5 });
  lab(181, 44, "Palazzo Vecchio", { size: 7, anchor: "end" });
  lab(60, 197, "Arno", { size: 11, cls: "mhand" });
  lab(pvx - 4, 166, "Ponte Vecchio", { size: 7.5, anchor: "end" });
  lab(tc[0] + 9, tc[1] - 9, "Tribune", { size: 6.5, anchor: "start" });
  lab(130, 225, "Vasari Corridor, to the Pitti Palace", { size: 7, anchor: "start" });

  /* a few walkers in the courtyard and the piazza */
  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[118, 30, 6], [150, 24], [196, 90, -4], [194, 130, 5], [190, 112]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the top of the Grand Ducal Staircase, at the head of the East Corridor */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${x1 - wingW / 2} ${y0 + 8})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;
  const compass = `<g transform="translate(372 14)"><path d="M0 8 L0 -7 M-3.5 -3 L0 -7.5 L3.5 -3" class="ink-c"/></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${ground}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${bridge}${leader}</g>
    ${building("The Uffizi", uff, hull, 420)}
    <g aria-hidden="true" class="scen">${corridor}</g>
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    <g aria-hidden="true" class="labels">${compass}</g>${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
