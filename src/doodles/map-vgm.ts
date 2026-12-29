// THE VAN GOGH MUSEUM MAP DRAWING (PRODUCT.md "The map", "06 · The Van Gogh Museum").
//
// The museum shows its permanent collection on four floors of the Rietveld
// building (its visitor map), so the map is a cut through that building, drawn
// in code, not to scale, after the approved Van Gogh Museum mockup (29 Dec
// 2026): floors 0 to 3 stacked under a flat roof with a band of windows, each
// with what the museum's 2022 gallery texts hang there (0 self-portraits,
// 1 the Netherlands, Paris and Arles, 2 drawing, technique and friends,
// 3 Saint-Rémy and Auvers). The oval Kurokawa wing (temporary exhibitions)
// and the glass entrance hall sit beside it as scenery, on Museumplein grass.
// One building is a button. No rooms, no routes, no artworks.
//
// It keeps the contract of the Louvre drawing (./map.ts), like map-rijks.ts.

import type { Box, MapDrawing } from "./map";
import { inkIn } from "./map-ink";

type Pt = [number, number];

/** What the drawing says about the building: its spoken name and the floors tag under its banner. */
export type BuildingText = Record<string, { ariaLabel: string; levels: string }>;

export const VGM_BUILDINGS = ["Rietveld building"] as const;

const VB: [number, number, number, number] = [0, 0, 390, 260];
const INK = "#1F1F1F";
const ROOM = "#F2EEE4";
const BAND = "#2D4A6A";
const STONE = "#C9CDCF";
const GLASS = "#BFD8E0";
const GRASS = "#9DB57A";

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

/** What each floor holds in the museum's 2022 gallery texts. */
const HANG: Record<number, string> = { 3: "Saint-Rémy and Auvers", 2: "Drawing, technique, friends", 1: "The Netherlands, Paris, Arles", 0: "Self-portraits" };

export function buildVgmMap(text: BuildingText): MapDrawing {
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

  /* ground: paper, Museumplein grass with sunflowers along the front */
  const x0 = 24, x1 = 214, top = 58, fh = 38, ground = top + fh * 4;
  let back = `<path class="g-paper" d="${poly(rect(0, 0, 390, 260))}"/>`;
  back += `<path fill="${GRASS}" d="${poly(rect(0, ground, 390, 260 - ground))}"/>`;
  back += `<path class="ink-c" d="M0 ${ground} L390 ${ground}"/>`;
  for (const x of [14, 40, 236, 372]) {
    back += `<path stroke="#4F7D34" stroke-width="1.4" fill="none" d="M${x} ${ground + 30} L${x} ${ground + 14}"/>`;
    for (let i = 0; i < 8; i++) back += `<ellipse cx="${x}" cy="${ground + 9}" rx="1.4" ry="3" fill="#E8A417" transform="rotate(${i * 45} ${x} ${ground + 12})"/>`;
    back += `<circle cx="${x}" cy="${ground + 12}" r="2.2" fill="#6B4320"/>`;
  }

  /* the Rietveld building: four floors, a flat roof, the band of windows, the skylit stair */
  let bld = `<path fill="#5B5A58" d="${poly(rect(x0 - 3, top - 7, x1 - x0 + 6, 7))}"/>`;
  bld += `<path fill="${ROOM}" stroke="${INK}" stroke-width="1" d="${wpoly(rect(150, top - 26, 34, 19), "sky", 0.3)}"/>`;
  for (let n = 3; n >= 0; n--) {
    const y = top + (3 - n) * fh;
    bld += `<path fill="${ROOM}" stroke="${INK}" stroke-width="1.3" d="${wpoly(rect(x0, y, x1 - x0, fh), `f${n}`, 0.35)}"/>`;
    bld += `<path fill="${BAND}" d="${poly(rect(x0, y + 3, 9, fh - 6))}"/>`;
    lab(x0 + 20, y + fh / 2, String(n), { size: 16, cls: "mhand", anchor: "start" });
    lab(x0 + 42, y + fh / 2, HANG[n], { size: 10, anchor: "start" });
  }
  const hull: Pt[] = [[x0, top - 7], [x1, top - 7], [x1, ground], [x0, ground]];

  /* scenery: the glass entrance hall and the oval Kurokawa wing (temporary exhibitions) */
  const ex = x1 + 2, ew = 40;
  let deco = `<path fill="${GLASS}" stroke="${INK}" stroke-width=".9" d="${poly([[ex, ground], [ex + 4, ground - 30], [ex + ew - 4, ground - 34], [ex + ew, ground]])}"/>`;
  for (let i = 1; i < 5; i++) deco += `<path class="ink-w" d="M${ex + i * 8} ${ground - 31} L${ex + i * 8} ${ground - 1}"/>`;
  const kx = ex + ew + 4, kw = 104;
  deco += `<path fill="${STONE}" stroke="${INK}" stroke-width="1.2" d="M${kx} ${ground} L${kx} ${ground - 46} Q${kx + kw / 2} ${ground - 66} ${kx + kw} ${ground - 46} L${kx + kw} ${ground} Z"/>`;
  deco += `<path class="ink-w" d="M${kx} ${ground - 30} Q${kx + kw / 2} ${ground - 44} ${kx + kw} ${ground - 30}"/>`;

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
  const [cx, cy] = [300, 40];
  const name = VGM_BUILDINGS[0];
  lab(cx, cy, esc(name), { size: 11.5, w: name, cls: "mhand bnt bnl", inner: ` class="m-pop" style="--dl:700ms"` });
  lab(cx, cy + 12, esc(text[name].levels), { size: 7.5, w: name, cls: "mnote wsub" });
  lab(kx + kw / 2, ground - 24, "Exhibition wing", { size: 8 });
  const w = name.length * 5.6 + 12, h = 13.5, bx = cx - w / 2, by = cy - h / 2;
  grow(name, [[bx - 8, by], [bx + w + 8, by + h + 16]]);
  const tail = (s: number) => {
    const xa = s < 0 ? bx + 5 : bx + w - 5, xb = xa + s * 12, ym = by + 4 + h / 2;
    return `<path class="tail" d="${wpoly([[xa, by + 4], [xb, by + 4], [xb - s * 4, ym], [xb, by + h + 4], [xa, by + h + 4]], `${name}t${s}`, 0.3)}"/><path class="fold" d="M${f1(s < 0 ? bx : bx + w)} ${f1(by + h)} L${f1(xa)} ${f1(by + h + 4)} L${f1(xa)} ${f1(by + h)} Z"/>`;
  };
  const banners = `<g class="bn" data-w="${esc(name)}" aria-hidden="true"><g class="lift2 m-pop" style="--dl:700ms">${tail(-1)}${tail(1)}<path class="body" d="${wpoly(rect(bx, by, w, h), name + "b", 0.4)}"/></g></g>`;
  const leaders = `<path class="ink-w" d="M${x1 + 2} 66 L${cx - 30} 46"/>`;

  const PCOL = ["#E8836B", "#F2C14E", "#72829C", "#1F1F1F", "#86A75D"];
  let people = "";
  [[70, ground + 18, 6], [160, ground + 20], [262, ground + 17, -5], [330, ground + 21]].forEach(([x, y, wx], i) => {
    const s = person(x, y, PCOL[i % PCOL.length]);
    people += wx ? `<g class="idle walk" style="--wx:${wx}px;--wd:${7 + (i % 3) * 1.5}s">${s}</g>` : s;
  });

  /* the pin where every visit starts: the glass entrance hall */
  const pinSvg = `<g class="pin" aria-hidden="true" transform="translate(${ex + ew / 2} ${ground - 2})"><g class="m-pop" style="--dl:1000ms;transform-box:fill-box;transform-origin:50% 100%"><g class="m-float"><path d="M0 0 Q-5 -6 -4.2 -10.4 Q-3.1 -15 0 -15 Q3.1 -15 4.2 -10.4 Q5 -6 0 0 Z" fill="#2A3F8F" stroke="#1F1F1F" stroke-width="1.2"/><circle cx="0" cy="-10" r="1.8" fill="#FFFDF8"/></g></g></g>`;

  const svg = `
    <g aria-hidden="true" class="scen m-fadein" style="--d:260ms;--dl:0ms">${back}</g>
    <g aria-hidden="true" class="scen deco m-fadein" style="--d:400ms;--dl:300ms">${leaders}${deco}</g>
    ${building(name, bld, hull, 420)}
    <g aria-hidden="true" class="scen deco m-fadein ppl" style="--d:400ms;--dl:900ms">${people}</g>
    ${pinSvg}
    <g class="banners">${banners}</g>`;

  return { svg, labels, viewBox: VB, boxes: boxes as MapDrawing["boxes"] };
}
