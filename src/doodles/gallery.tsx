// The painted corridor of the gallery walk (PRODUCT.md "Gallery walk"), in the
// gouache mode of the artist heads (design/STYLE_GUIDE.md): no outlines, flat,
// slightly irregular painted shapes and the shared gouache texture. One SVG per
// room: ceiling, cornice, wall dressing, dado, floor, a doorway, benches, a
// room's own feature, and the empty frames and plinths the photos sit in. The
// architecture comes from the museum's style (./gallery-style): named rooms
// follow published descriptions, the rest is the palace's shared decoration.
// The artwork photos are never drawn here; the gallery lays them on top as
// plain images.
//
// Shapes wobble by a seeded generator, so server and client draw the same.

import type { ReactNode } from "react";
import type { RoomLook } from "./gallery-style/types";

/**
 * The shared gouache texture (./gouache) with the same painted edges but half
 * the grain: on a wall this large the full grain competes with the photos.
 */
function SceneFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={852} result="w" />
      <feDisplacementMap in="SourceGraphic" in2="w" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={859} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0 0.05 0 0 0 -0.45 0.2" result="na" />
      <feComposite in="na" in2="d" operator="in" result="grain" />
      <feMerge>
        <feMergeNode in="d" />
        <feMergeNode in="grain" />
      </feMerge>
    </filter>
  );
}

/** Scene geometry, in CSS pixels (the SVG's viewBox matches its box, so nothing scales). */
export const SCENE = {
  height: 470,
  door: 150,
  bay: 260,
  end: 48,
  /** The extra stretch of wall a room's feature takes (the caryatids). */
  featureW: 250,
  ceiling: 70,
  cornice: 88,
  dado: 344,
  wainscot: 354,
  floor: 396,
  doorTop: 246,
  doorW: 70,
  /** Photo boxes: a painting's frame centre, and the plinth's top. */
  frameCentreY: 212,
  frameMaxW: 200,
  frameMaxH: 196,
  frameBorder: 12,
  plinthTop: 276,
  plinthCapW: 176,
  plinthBodyW: 146,
  plinthBottom: 432,
  objectMaxW: 170,
  objectMaxH: 158,
  /** Placeholder sizes when a work has no photo yet. */
  ghostFrame: { w: 140, h: 172 },
  ghostObject: { w: 124, h: 124 },
  /** The white mat around every photo. */
  mat: 4,
};

/** The bands of a wall, top to bottom: shared by a room and the cover's hall. */
type Bands = { height: number; ceiling: number; cornice: number; dado: number; wainscot: number; floor: number };

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A hand-painted rectangle: each edge wobbles a little, corners never quite square. */
function blob(x: number, y: number, w: number, h: number, r: () => number, amp = 1.6): string {
  const j = () => (r() - 0.5) * 2 * amp;
  const pts: [number, number][] = [];
  const step = (len: number) => Math.max(2, Math.round(len / 40));
  const nx = step(w), ny = step(h);
  for (let i = 0; i < nx; i++) pts.push([x + (w * i) / nx + j(), y + j()]);
  for (let i = 0; i < ny; i++) pts.push([x + w + j(), y + (h * i) / ny + j()]);
  for (let i = nx; i > 0; i--) pts.push([x + (w * i) / nx + j(), y + h + j()]);
  for (let i = ny; i > 0; i--) pts.push([x + j(), y + (h * i) / ny + j()]);
  return `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z`;
}


/** Ceiling, cornice, wall dressing, rails and floor for one stretch of wall. */
function Architecture({
  width,
  g,
  look,
  r,
  posts,
  panels = true,
}: {
  width: number;
  g: Bands;
  look: RoomLook;
  r: () => number;
  /** Where pilasters or columns stand, between the bays. */
  posts: number[];
  /** Moulded panels between the posts (off in the hall, where doors fill the bays). */
  panels?: boolean;
}) {
  const out: ReactNode[] = [];
  const k = (n: string) => `${n}${out.length}`;
  const W = width + 12;
  const add = (d: string, fill: string, opacity?: number) => out.push(<path key={k("p")} d={d} fill={fill} opacity={opacity} />);

  // Wall.
  add(blob(-6, -6, W, g.floor + 12, r, 1), look.wall);

  // Ceiling band.
  const cb = g.ceiling;
  if (look.ceiling === "flat") {
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#f4ecdc");
    for (let x = 60; x < width - 40; x += 180) add(blob(x, cb * 0.3, 96, cb * 0.35, r, 1.2), "#fbf6ea");
  } else if (look.ceiling === "skylight") {
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#efe6d2");
    add(blob(-6, cb * 0.18, W, cb * 0.62, r, 1), "#dce6ea");
    for (let x = 8; x < width; x += 24) add(blob(x, cb * 0.18, 3, cb * 0.62, r, 0.4), "#bfcad0");
    add(blob(-6, cb * 0.12, W, 4, r, 0.6), look.trim);
    add(blob(-6, cb * 0.8, W, 4, r, 0.6), look.trim);
  } else if (look.ceiling === "vault") {
    add(blob(-6, -6, W, cb + 6, r, 1.2), look.cornice);
    const rows = 2;
    const h = (cb - 12) / rows;
    for (let row = 0; row < rows; row++)
      for (let x = 6 + (row % 2) * 17; x < width; x += 34) {
        add(blob(x, 6 + row * h, 26, h - 6, r, 0.8), look.wain);
        add(blob(x + 10, 6 + row * h + (h - 6) / 2 - 3, 6, 6, r, 0.5), look.wall);
      }
  } else if (look.ceiling === "gilt") {
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#e7d49c");
    for (let x = 20; x < width; x += 150) {
      add(blob(x, 8, 110, cb - 16, r, 1), "#b98e35");
      add(blob(x + 6, 13, 98, cb - 26, r, 1), "#e9dcb4");
      add(blob(x + 34, 15, 42, cb - 30, r, 1.2), "#a9c0d0");
    }
  } else if (look.ceiling === "pyramids") {
    // Glass pyramids seen from below: a row of glazed triangles on a pale frame.
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#eef2f3");
    for (let x = -20, i = 0; x < width + 20; x += 36, i++) {
      const up = i % 2 === 0;
      const y0 = cb * 0.12, y1 = cb * 0.92;
      add(
        up ? `M${x} ${y1}L${x + 36} ${y1}L${x + 18} ${y0}Z` : `M${x} ${y0}L${x + 36} ${y0}L${x + 18} ${y1}Z`,
        up ? "#d6e4ea" : "#c4d5dd",
      );
    }
    add(blob(-6, cb * 0.92, W, 3, r, 0.4), "#aab7bd");
  } else if (look.ceiling === "grotesque") {
    // Painted bays: pale ground, a thin red frame, green scrolls either side of a small blue medallion.
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#f4ecda");
    for (let x = 0; x < width; x += 72) {
      add(blob(x + 2, 3, 68, cb - 8, r, 0.6), "#b4553c");
      add(blob(x + 5, 6, 62, cb - 14, r, 0.6), "#f4ecda");
      const cx = x + 36, cy = (cb - 2) / 2;
      add(blob(cx - 8, cy - 7, 16, 13, r, 1.2), "#9db7c4");
      for (const dx of [-1, 1]) {
        out.push(
          <path key={k("s")} d={`M${cx + dx * 10} ${cy}q${dx * 6} -8 ${dx * 11} 0q${dx * 5} 8 ${dx * 11} 0`} fill="none" stroke="#6e8b4e" strokeWidth={1.6} />,
        );
        add(blob(cx + dx * 24 - 2, cy - 14, 4, 4, r, 0.4), "#c9a24a");
      }
    }
    add(blob(-6, cb - 4, W, 4, r, 0.4), look.trim);
  } else if (look.ceiling === "lacquer") {
    // Scarlet dome, scattered with shells, on gold ribs.
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#a3302b");
    for (let i = 0; i < width / 6; i++) {
      const x = r() * width, y = 4 + r() * (cb - 10);
      out.push(<ellipse key={k("m")} cx={x.toFixed(1)} cy={y.toFixed(1)} rx={2.4} ry={1.6} fill="#f6f1e8" opacity={0.9} />);
    }
    for (let x = 60; x < width; x += 120) add(blob(x - 2, -6, 4, cb + 6, r, 0.4), "#d9b45a");
    add(blob(-6, cb - 6, W, 6, r, 0.4), "#d9b45a");
  } else if (look.ceiling === "painted-beams") {
    // Beams painted blue and green, with gold lozenges and dots (the Palace Museum's halls).
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#2f6e8e");
    add(blob(-6, cb * 0.5, W, cb * 0.5 + 2, r, 1), "#3f7a5a");
    for (let x = 0; x < width; x += 60) {
      out.push(
        <path key={k("h")} d={`M${x + 6} ${cb / 2}L${x + 18} ${cb * 0.15}L${x + 42} ${cb * 0.15}L${x + 54} ${cb / 2}L${x + 42} ${cb * 0.85}L${x + 18} ${cb * 0.85}Z`} fill="none" stroke="#d9b45a" strokeWidth={2} />,
      );
      add(blob(x + 26, cb / 2 - 4, 8, 8, r, 0.6), "#d9b45a");
    }
  } else if (look.ceiling === "painted-vault") {
    // A painted vault: cream, with gold ribs and rows of small red rosettes (the Rijksmuseum).
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#e3d3ae");
    for (let x = -40; x < width + 40; x += 120) add(`M${x} ${cb}Q${x + 60} ${-cb * 0.6} ${x + 120} ${cb}L${x + 116} ${cb}Q${x + 60} ${-cb * 0.5} ${x + 4} ${cb}Z`, "#c9a35a");
    for (let x = 14; x < width; x += 24) add(blob(x, cb * 0.45, 5, 5, r, 0.4), "#b0402c");
  } else if (look.ceiling === "light-panels") {
    // A flat white ceiling with long light panels (MoMA).
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#E9E7E1");
    for (let x = 30; x < width - 60; x += 130) add(blob(x, cb * 0.3, 80, cb * 0.3, r, 0.6), "#FFFFFF");
  } else if (look.ceiling === "sky") {
    // Open sky over the garden (MoMA's Sculpture Garden).
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#DCE9EF");
    for (let x = 80; x < width; x += 300) add(blob(x, cb * 0.3, 70, cb * 0.3, r, 2), "#F4F8FA");
  } else if (look.ceiling === "eaves") {
    // Open sky over a courtyard, under the yellow glazed-tile eaves of a hall (the Palace Museum).
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#dfe9ee");
    add(blob(-6, cb * 0.35, W, cb * 0.4, r, 0.8), "#e3a92f");
    for (let x = 0; x < width; x += 12) add(blob(x, cb * 0.72, 9, cb * 0.2, r, 0.5), "#b9821c");
  } else {
    add(blob(-6, -6, W, cb + 6, r, 1.2), "#e3edf1");
    for (let x = 4; x < width; x += 28) add(blob(x, 0, 3, cb, r, 0.4), "#b8c2c7");
    add(blob(-6, cb * 0.45, W, 3, r, 0.4), "#b8c2c7");
  }

  // Cornice: dentils over an egg-and-dart band; a plain modern wall has only a slim reveal.
  const ch = g.cornice - g.ceiling;
  if (look.walls === "plain") {
    add(blob(-6, cb, W, ch, r, 1.2), look.wall);
    add(blob(-6, cb + ch - 4, W, 3, r, 0.4), look.wain, 0.6);
  } else if (look.walls === "glass-wall") {
    // The museum's glass wall on the garden: a band of glass on slim mullions.
    add(blob(-6, cb, W, g.floor - cb - 40, r, 1.2), look.trim);
    for (let x = 20; x < width; x += 40) add(blob(x, cb, 2.5, g.floor - cb - 40, r, 0.3), "#5f6f75");
    add(blob(-6, cb + (g.floor - cb - 40) / 2, W, 2.5, r, 0.3), "#5f6f75");
  } else if (look.walls === "red-columns") {
    // A painted architrave: green over blue, edged in gold.
    add(blob(-6, cb, W, ch, r, 1.2), "#3f7a5a");
    add(blob(-6, cb + ch * 0.45, W, ch * 0.55, r, 1), "#2f6e8e");
    add(blob(-6, cb + ch - 3, W, 3, r, 0.4), look.trim);
  } else {
    add(blob(-6, cb, W, ch, r, 1.2), look.cornice);
    for (let x = 2; x < width; x += 11) add(blob(x, cb + 2, 6, ch * 0.32, r, 0.5), look.wain);
    for (let x = 4; x < width; x += 14) add(blob(x, cb + ch * 0.48, 8, ch * 0.42, r, 0.6), look.trim);
  }

  // Wall dressing.
  const top = g.cornice + 6;
  const bottom = g.dado - 6;
  if (look.walls === "red-gold") {
    add(blob(-6, g.cornice, W, 9, r, 0.6), look.trim);
    for (let x = 6; x < width; x += 22) add(blob(x, g.cornice + 12, 10, 6, r, 0.5), look.trim, 0.8);
  }
  if (look.walls === "stone") {
    for (let y = top + 28; y < g.dado; y += 34) add(blob(-6, y, W, 2.5, r, 0.4), look.wain);
    let row = 0;
    for (let y = top; y < g.dado - 20; y += 34, row++)
      for (let x = (row % 2) * 36 + 10; x < width; x += 72) add(blob(x, y + 2, 2.5, 26, r, 0.4), look.wain);
  }
  if (look.walls === "stencil") {
    // A painted stencil band under the cornice: small lilies on a coloured ground, thin rules either side.
    add(blob(-6, g.cornice, W, 16, r, 0.6), look.trim);
    add(blob(-6, g.cornice, W, 2.5, r, 0.3), look.wain);
    add(blob(-6, g.cornice + 14, W, 2.5, r, 0.3), look.wain);
    for (let x = 10; x < width; x += 24) {
      add(`M${x} ${g.cornice + 12}Q${x - 5} ${g.cornice + 8} ${x} ${g.cornice + 3}Q${x + 5} ${g.cornice + 8} ${x} ${g.cornice + 12}Z`, look.wain);
      add(blob(x + 10, g.cornice + 6, 3, 3, r, 0.3), look.wain);
    }
  }
  if (panels && (look.walls === "panels" || look.walls === "red-gold" || look.walls === "gilt-panels" || look.walls === "stencil")) {
    const edges = [0, ...posts, width];
    const trim = look.walls === "panels" || look.walls === "stencil" ? look.wain : look.trim;
    for (let i = 0; i + 1 < edges.length; i++) {
      const x0 = edges[i] + 22, x1 = edges[i + 1] - 22;
      if (x1 - x0 < 40) continue;
      add(blob(x0, top + 14, x1 - x0, bottom - top - 28, r, 0.8), trim, look.walls === "panels" || look.walls === "stencil" ? 0.55 : 1);
      add(blob(x0 + 4, top + 18, x1 - x0 - 8, bottom - top - 36, r, 0.8), look.wall);
    }
  }
  if (look.walls === "red-columns" && panels) {
    // Lattice window panels between the columns, red on red.
    const edges = [0, ...posts, width];
    for (let i = 0; i + 1 < edges.length; i++) {
      const x0 = edges[i] + 26, x1 = edges[i + 1] - 26;
      if (x1 - x0 < 40) continue;
      add(blob(x0, top + 6, x1 - x0, (bottom - top) * 0.34, r, 0.6), look.wain);
      for (let x = x0 + 6; x < x1 - 4; x += 9) add(blob(x, top + 8, 2, (bottom - top) * 0.34 - 4, r, 0.3), look.cornice, 0.8);
    }
  }
  for (const x of posts) {
    if (look.walls === "red-columns") {
      // A round lacquered column on a pale stone base.
      add(blob(x - 10, top - 4, 20, g.floor - top + 4, r, 0.6), "#a8322a");
      add(blob(x + 2, top - 4, 4, g.floor - top + 4, r, 0.4), "#c9533f", 0.8);
      add(blob(x - 14, g.floor - 10, 28, 12, r, 0.6), "#e3ddd0");
    } else if (look.walls === "columns") {
      for (const dx of [-12, 12]) {
        add(blob(x + dx - 7, top + 10, 14, bottom - top - 10, r, 0.6), "#d8c3bb");
        add(blob(x + dx + 2, top + 10, 4, bottom - top - 10, r, 0.4), "#bfa79e");
        add(blob(x + dx - 10, top, 20, 12, r, 0.6), look.trim);
        add(blob(x + dx - 10, bottom - 6, 20, 10, r, 0.6), look.cornice);
      }
    } else if (look.walls !== "stone" && look.walls !== "plain" && look.walls !== "glass-wall" && look.feature !== "windows") {
      const pil = look.walls === "gilt-panels" ? look.trim : look.cornice;
      add(blob(x - 9, top + 10, 18, bottom - top - 10, r, 0.6), pil);
      add(blob(x - 14, top, 28, 12, r, 0.6), look.trim);
      add(blob(x - 13, bottom - 6, 26, 10, r, 0.6), look.wain);
    }
  }

  // Dado rail and wainscot; a plain wall runs down to a low skirting.
  if (look.walls === "glass-wall") {
    // Trees in front of the glass, between the bays.
    for (const x of posts) {
      add(blob(x - 3, g.floor - 110, 6, 112, r, 0.4), "#6b5a45");
      add(blob(x - 40, g.floor - 190, 80, 90, r, 6), "#7E9A55");
    }
  } else if (look.walls === "plain") {
    add(blob(-6, g.floor - 10, W, 14, r, 0.8), look.wain);
  } else {
    add(blob(-6, g.dado, W, g.wainscot - g.dado, r, 1), look.trim === look.cornice ? look.cornice : look.trim);
    add(blob(-6, g.wainscot, W, g.floor - g.wainscot + 4, r, 1.2), look.wain);
  }

  // Floor.
  if (look.floor === "parquet") {
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#c99d6a");
    for (let x = -20, i = 0; x < width + 20; x += 26, i++)
      if (i % 2)
        add(
          `M${(x + (r() - 0.5) * 2).toFixed(1)} ${g.floor + 2}L${x + 24} ${g.floor + 2}L${x + 10} ${g.height}L${x - 14} ${g.height}Z`,
          "#b88a58",
        );
  } else if (look.floor === "marble") {
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#d9cbbd");
    const fh = g.height - g.floor;
    for (let x = -10, i = 0; x < width + 10; x += 30, i++) {
      add(blob(x, g.floor + 2 + (i % 2) * (fh / 2), 30, fh / 2, r, 0.6), "#9c6e5e");
    }
  } else if (look.floor === "green-grey") {
    // Green and grey marble, laid in a checker.
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#b7bcb6");
    const fh = g.height - g.floor;
    for (let x = -10, i = 0; x < width + 10; x += 30, i++) add(blob(x, g.floor + 2 + (i % 2) * (fh / 2), 30, fh / 2, r, 0.6), "#7f9a86");
  } else if (look.floor === "triangles") {
    // Pale marble laid in triangles.
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#e6d6cc");
    const fh = g.height - g.floor;
    for (let x = -30, i = 0; x < width + 30; x += 40, i++)
      add(`M${x} ${g.height}L${x + 40} ${g.height}L${x + 20} ${g.floor + 2}Z`, i % 2 ? "#d8c2b6" : "#ecdfd6");
    add(blob(-6, g.floor + fh / 2 - 1, W, 2, r, 0.4), "#c9b2a5", 0.6);
  } else if (look.floor === "inlaid") {
    // A pale floor with ovals of green, red and yellow marble set in it.
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#e8dcc2");
    const fh = g.height - g.floor;
    for (let x = 70; x < width; x += 140) {
      out.push(<ellipse key={k("f")} cx={x} cy={g.floor + fh / 2} rx={52} ry={fh / 2 - 6} fill="#3f6e5a" />);
      out.push(<ellipse key={k("f")} cx={x} cy={g.floor + fh / 2} rx={34} ry={fh / 2 - 14} fill="#9e3b33" />);
      out.push(<ellipse key={k("f")} cx={x} cy={g.floor + fh / 2} rx={14} ry={Math.max(3, fh / 2 - 22)} fill="#e9d8a8" />);
    }
  } else if (look.floor === "gold-brick") {
    // Large square dark grey bricks laid in a grid (the "gold bricks" of the palace halls).
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#6f6c67");
    const fh = g.height - g.floor;
    add(blob(-6, g.floor + fh / 2 - 1, W, 2, r, 0.4), "#4c4a46");
    for (let x = 0; x < width; x += 44) add(blob(x, g.floor + 2, 2, fh, r, 0.4), "#4c4a46");
  } else if (look.floor === "checker") {
    // Black and white marble tiles set on the diagonal, as in a Dutch interior.
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#ece6da");
    const fh = g.height - g.floor, t = fh / 3;
    for (let row = 0; row < 3; row++)
      for (let x = -t + (row % 2) * t, i = 0; x < width + t; x += t * 2, i++)
        add(`M${x + t} ${g.floor + row * t}L${x + 2 * t} ${g.floor + (row + 0.5) * t}L${x + t} ${g.floor + (row + 1) * t}L${x} ${g.floor + (row + 0.5) * t}Z`, "#3a3632");
  } else if (look.floor === "concrete") {
    // A pale grey gallery floor (MoMA).
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#CFC8BC");
    for (const dy of [14, 30, 52]) add(blob(-6, g.floor + dy, W, 1.5, r, 0.3), "#B5AD9F");
  } else if (look.floor === "garden") {
    // Paving in long slabs, with the long pool (MoMA's Sculpture Garden).
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#D8D2C6");
    for (let x = -40; x < width + 40; x += 36) add(`M${x} ${g.floor + 2}L${x + 2.5} ${g.floor + 2}L${x - 27.5} ${g.height}L${x - 30} ${g.height}Z`, "#B5AD9F");
    add(blob(width * 0.1, g.floor + (g.height - g.floor) * 0.35, width * 0.35, (g.height - g.floor) * 0.3, r, 0.8), "#A9C6D0");
  } else if (look.floor === "courtyard") {
    // Paving stones of a courtyard, with the pale central stone path.
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#cfc6b4");
    for (let x = -40; x < width + 40; x += 40) add(`M${x} ${g.floor + 2}L${x + 3} ${g.floor + 2}L${x - 37} ${g.height}L${x - 40} ${g.height}Z`, "#b8ae9b");
    add(blob(-6, g.floor + (g.height - g.floor) * 0.45, W, (g.height - g.floor) * 0.3, r, 0.6), "#e1dbcc");
  } else {
    add(blob(-6, g.floor, W, g.height - g.floor + 6, r, 1), "#cbbfa8");
    for (let y = g.floor + 22; y < g.height; y += 24) add(blob(-6, y, W, 2, r, 0.4), "#b0a389");
    for (let x = 30; x < width; x += 90) add(blob(x, g.floor + 2, 2, g.height - g.floor, r, 0.4), "#b0a389");
  }
  return <>{out}</>;
}

/** The arched doorway at a room's start. */
function doorway(x: number, w: number, top: number, floor: number, square = false) {
  if (square) return `M${x} ${floor + 2}L${x} ${top}L${x + w} ${top}L${x + w} ${floor + 2}Z`;
  return `M${x} ${floor + 2}L${x} ${top + 24}Q${x + 1} ${top - 6} ${x + w / 2} ${top - 8}Q${x + w - 1} ${top - 6} ${x + w} ${top + 24}L${x + w} ${floor + 2}Z`;
}

export type SceneItem =
  | { kind: "frame"; cx: number; w: number; h: number; ghost: boolean }
  | { kind: "plinth"; cx: number; w: number; h: number; ghost: boolean };

type RoomProps = {
  /** Unique per page: used for the filter id and the wobble seed. */
  index: number;
  width: number;
  look: RoomLook;
  items: SceneItem[];
  /** Bench positions (centre x), between bays. */
  benches: number[];
  /** Where the room's feature starts (its extra stretch of wall), when it has one. */
  featureX?: number;
};

/** One room of the corridor. Decorative: the room's name and works are real HTML on top. */
export function GalleryRoomScene({ index, width, look, items, benches, featureX }: RoomProps) {
  const S = SCENE;
  const r = rng(9137 + index * 101);
  const fid = `gw-${index}`;
  const g: Bands = { height: S.height, ceiling: S.ceiling, cornice: S.cornice, dado: S.dado, wainscot: S.wainscot, floor: S.floor };
  const doorX = (S.door - S.doorW) / 2;

  return (
    <svg aria-hidden="true" focusable="false" width={width} height={S.height} viewBox={`0 0 ${width} ${S.height}`} className="absolute inset-0 block">
      <defs>
        <SceneFilter id={fid} />
      </defs>
      <g filter={`url(#${fid})`}>
        <Architecture width={width} g={g} look={look} r={r} posts={benches} />
        {/* The doorway into this room. */}
        <path d={doorway(doorX, S.doorW, S.doorTop, S.floor, look.door === "square")} fill={look.cornice} />
        <path d={doorway(doorX + 8, S.doorW - 16, S.doorTop + 8, S.floor, look.door === "square")} fill={look.door === "square" ? "#C9C4BA" : "#9c876b"} />
        {look.feature === "windows" &&
          benches.map((x, i) => (
            <g key={`w${i}`}>
              <path d={doorway(x - 24, 48, 130, S.dado - 30)} fill={look.cornice} />
              <path d={doorway(x - 18, 36, 136, S.dado - 36)} fill="#cfe0ea" />
              <path d={blob(x - 1.5, 128, 3, S.dado - 164, r, 0.3)} fill={look.cornice} />
            </g>
          ))}
        {look.feature === "stair" &&
          [0, 1, 2].map((i) => <path key={`s${i}`} d={blob(-6, S.floor + 18 + i * 20, width + 12, 5, r, 0.6)} fill="#a99c82" />)}
        {look.feature === "caryatids" && featureX !== undefined && <Caryatids x={featureX} r={r} look={look} />}
        {look.feature === "rotunda" && featureX !== undefined && <Rotunda x={featureX} r={r} look={look} />}
        {look.feature === "garden-court" && featureX !== undefined && <GardenCourt x={featureX} r={r} look={look} />}
        {look.feature === "corridor-statues" && featureX !== undefined && <CorridorStatues x={featureX} r={r} look={look} />}
        {look.feature === "loggia" && featureX !== undefined && <Loggia x={featureX} r={r} look={look} />}
        {look.feature === "tribune" && featureX !== undefined && <TribuneMiddle x={featureX} r={r} />}
        {look.feature === "niobe" && featureX !== undefined && <NiobeHorse x={featureX} r={r} />}
        {/* Frames and plinths. */}
        {items.map((it, i) => {
          if (it.kind === "frame") {
            const b = S.frameBorder;
            const x = it.cx - it.w / 2 - b, y = S.frameCentreY - it.h / 2 - b;
            return (
              <g key={i} opacity={it.ghost ? 0.5 : 1}>
                <path d={blob(x, y, it.w + 2 * b, it.h + 2 * b, r, 1.2)} fill="#d4a94f" />
                <path d={blob(x + b - 4, y + b - 4, it.w + 8, it.h + 8, r, 0.8)} fill="#a9782f" />
                {it.ghost && <path d={blob(x + b, y + b, it.w, it.h, r, 0.6)} fill={look.wall} />}
              </g>
            );
          }
          const capX = it.cx - S.plinthCapW / 2, bodyX = it.cx - S.plinthBodyW / 2;
          return (
            <g key={i}>
              <path d={blob(bodyX + 6, S.plinthBottom - 4, S.plinthBodyW + 14, 14, r, 1.4)} fill="#a97f52" />
              <path d={blob(bodyX, S.plinthTop + 10, S.plinthBodyW, S.plinthBottom - S.plinthTop - 10, r, 1.2)} fill="#efe8da" />
              <path d={blob(bodyX + S.plinthBodyW - 18, S.plinthTop + 12, 16, S.plinthBottom - S.plinthTop - 14, r, 1)} fill="#dfd5c3" />
              <path d={blob(capX, S.plinthTop, S.plinthCapW, 14, r, 1.2)} fill="#e0d6c4" />
              {it.ghost && <path d={blob(it.cx - it.w / 2, S.plinthTop - it.h, it.w, it.h, r, 1.2)} fill={look.cornice} opacity={0.55} />}
            </g>
          );
        })}
        {/* Benches on the floor, between bays. */}
        {benches.map((x, i) => (
          <g key={`b${i}`}>
            <path d={blob(x - 40, S.floor + 16, 80, 10, r, 1)} fill="#7f9a6a" />
            <path d={blob(x - 36, S.floor + 25, 6, 20, r, 0.6)} fill="#6b4a33" />
            <path d={blob(x + 30, S.floor + 25, 6, 20, r, 0.6)} fill="#6b4a33" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Four caryatids holding up a gallery: the Salle des Caryatides' own feature
 * (Jean Goujon, 1550). Simplified painted figures in the room's stone, not a
 * portrait of the sculptures.
 */
function Caryatids({ x, r, look }: { x: number; r: () => number; look: RoomLook }) {
  const S = SCENE;
  const stone = "#efe6d6", shade = "#d3c6ad";
  const beamY = 132;
  const figs = [0, 1, 2, 3].map((i) => x + 40 + i * 56);
  return (
    <g>
      {/* The musicians' gallery on their heads. */}
      <path d={blob(x + 14, beamY - 26, S.featureW - 28, 26, r, 1)} fill={look.cornice} />
      <path d={blob(x + 10, beamY, S.featureW - 20, 10, r, 0.8)} fill={shade} />
      {figs.map((cx, i) => (
        <g key={i}>
          <path d={blob(cx - 13, beamY + 10, 26, 10, r, 0.6)} fill={shade} />
          <ellipse cx={cx} cy={beamY + 30} rx={10} ry={11} fill={stone} />
          <path d={`M${cx - 12} ${beamY + 42}Q${cx} ${beamY + 36} ${cx + 12} ${beamY + 42}L${cx + 15} ${beamY + 110}L${cx + 10} ${S.dado - 30}L${cx - 10} ${S.dado - 30}L${cx - 15} ${beamY + 110}Z`} fill={stone} />
          <path d={`M${cx + 3} ${beamY + 46}L${cx + 6} ${S.dado - 32}L${cx + 9} ${S.dado - 32}L${cx + 11} ${beamY + 60}Z`} fill={shade} />
          <path d={blob(cx - 14, S.dado - 30, 28, S.floor - S.dado + 30, r, 0.8)} fill={shade} />
        </g>
      ))}
    </g>
  );
}

/** One painted column, base to capital, in the room's stone. */
function column(cx: number, top: number, bottom: number, r: () => number, stone: string, shade: string, cap: string) {
  return (
    <g>
      <path d={blob(cx - 11, top + 12, 22, bottom - top - 22, r, 0.6)} fill={stone} />
      <path d={blob(cx + 3, top + 12, 6, bottom - top - 22, r, 0.4)} fill={shade} />
      <path d={blob(cx - 16, top, 32, 13, r, 0.6)} fill={cap} />
      <path d={blob(cx - 16, bottom - 12, 32, 14, r, 0.6)} fill={cap} />
    </g>
  );
}

/**
 * The NGA's Rotunda (a passage on the West Building's Main Floor): columns
 * round the curve of the room, a fountain in the middle with a small bronze
 * figure on top, and a round inlay in the marble floor. Decoration only; the
 * plaque carries the sourced line.
 */
function Rotunda({ x, r, look }: { x: number; r: () => number; look: RoomLook }) {
  const S = SCENE;
  const stone = "#ddd2bf", shade = "#ab9b82";
  const mid = x + S.featureW / 2;
  return (
    <g>
      {/* The curve of the round room, darker towards the back. */}
      <path d={`M${x - 20} ${S.cornice + 4}Q${mid} ${S.cornice + 70} ${x + S.featureW + 20} ${S.cornice + 4}L${x + S.featureW + 20} ${S.dado}Q${mid} ${S.dado - 40} ${x - 20} ${S.dado}Z`} fill={look.wain} opacity={0.35} />
      {[x + 8, x + 66, x + S.featureW - 66, x + S.featureW - 8].map((cx, i) =>
        <g key={i} opacity={i === 1 || i === 2 ? 0.8 : 1}>{column(cx, S.cornice + (i === 1 || i === 2 ? 18 : 6), S.floor - (i === 1 || i === 2 ? 14 : 0), r, stone, shade, look.cornice)}</g>,
      )}
      {/* The fountain and its little bronze figure. */}
      <path d={blob(mid - 54, S.floor + 4, 108, 26, r, 1)} fill="#d6cdbd" />
      <path d={blob(mid - 46, S.floor + 2, 92, 10, r, 0.6)} fill="#a8c6d2" />
      <path d={blob(mid - 9, S.dado - 46, 18, S.floor - S.dado + 50, r, 0.6)} fill="#d6cdbd" />
      <path d={blob(mid - 24, S.dado - 56, 48, 14, r, 0.8)} fill="#cfc4b2" />
      {/* A small bronze figure on tiptoe, one arm raised. */}
      <g fill="#5a4a32">
        <circle cx={mid + 2} cy={S.dado - 146} r={7} />
        <path d={`M${mid - 6} ${S.dado - 136}Q${mid + 2} ${S.dado - 140} ${mid + 9} ${S.dado - 135}L${mid + 7} ${S.dado - 100}L${mid - 5} ${S.dado - 100}Z`} />
        <path d={`M${mid + 6} ${S.dado - 134}L${mid + 14} ${S.dado - 160}L${mid + 18} ${S.dado - 178}L${mid + 22} ${S.dado - 176}L${mid + 18} ${S.dado - 158}L${mid + 10} ${S.dado - 130}Z`} />
        <path d={`M${mid - 5} ${S.dado - 134}L${mid - 14} ${S.dado - 116}L${mid - 11} ${S.dado - 114}L${mid - 2} ${S.dado - 128}Z`} />
        <path d={`M${mid - 5} ${S.dado - 101}L${mid - 2} ${S.dado - 58}L${mid + 2} ${S.dado - 58}L${mid + 2} ${S.dado - 101}Z`} />
        <path d={`M${mid + 2} ${S.dado - 101}L${mid + 14} ${S.dado - 80}L${mid + 10} ${S.dado - 66}L${mid + 7} ${S.dado - 68}L${mid + 9} ${S.dado - 80}L${mid - 1} ${S.dado - 96}Z`} />
      </g>
    </g>
  );
}

/**
 * One of the NGA's garden courts (a passage on the West Building's Main
 * Floor): daylight from the glass roof, columns, low planting beds and a
 * fountain in the middle. Decoration only; the plaque carries the sourced line.
 */
function GardenCourt({ x, r, look }: { x: number; r: () => number; look: RoomLook }) {
  const S = SCENE;
  const stone = "#e3dacb", shade = "#b2a38b";
  const mid = x + S.featureW / 2;
  const leaf = ["#7f9a6a", "#6d8a5b", "#93ad7c"];
  return (
    <g>
      {[x + 4, x + S.featureW - 4].map((cx, i) => <g key={i}>{column(cx, S.cornice + 6, S.floor, r, stone, shade, look.cornice)}</g>)}
      {/* Planting beds: a low stone edge with shrubs. */}
      {[x + 24, mid + 46].map((bx, i) => (
        <g key={`bed${i}`}>
          {[0, 1, 2, 3].map((j) => <path key={j} d={blob(bx + j * 18 - 4, S.floor - 28 - (j % 2) * 10, 30, 34, r, 2)} fill={leaf[(i + j) % 3]} />)}
          <path d={blob(bx - 8, S.floor - 4, 84, 22, r, 0.8)} fill="#d8cdb8" />
        </g>
      ))}
      {/* The fountain: a round basin, a column of water and its spray. */}
      <path d={blob(mid - 40, S.floor + 10, 80, 24, r, 1)} fill="#d6cdbd" />
      <path d={blob(mid - 34, S.floor + 8, 68, 10, r, 0.6)} fill="#a8c6d2" />
      <path d={blob(mid - 8, S.dado - 20, 16, S.floor - S.dado + 30, r, 0.6)} fill="#d6cdbd" />
      <path d={blob(mid - 22, S.dado - 30, 44, 12, r, 0.8)} fill="#cfc4b2" />
      <path d={`M${mid} ${S.dado - 30}Q${mid - 2} ${S.dado - 80} ${mid} ${S.dado - 96}Q${mid + 2} ${S.dado - 80} ${mid} ${S.dado - 30}Z`} fill="#bcd6e0" />
      <path d={`M${mid} ${S.dado - 92}Q${mid - 26} ${S.dado - 86} ${mid - 30} ${S.dado - 34}M${mid} ${S.dado - 92}Q${mid + 26} ${S.dado - 86} ${mid + 30} ${S.dado - 34}`} fill="none" stroke="#bcd6e0" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** A standing marble figure on a low base: a simple painted shape, not a portrait of any statue. */
function marbleFigure(cx: number, base: number, s: number, r: () => number, pose: number, fill = "#fbf8f2", shade = "#c4b9a6") {
  const h = 150 * s;
  const top = base - h;
  const lean = pose % 2 ? 4 : -4;
  return (
    <g>
      <path d={blob(cx - 22 * s, base, 44 * s, 18, r, 0.6)} fill={shade} />
      <ellipse cx={cx + lean * s} cy={top + 12 * s} rx={10 * s} ry={11 * s} fill={fill} />
      <path
        d={`M${cx - 14 * s + lean * s} ${top + 26 * s}Q${cx} ${top + 20 * s} ${cx + 14 * s + lean * s} ${top + 26 * s}L${cx + 16 * s} ${top + 86 * s}L${cx + 11 * s} ${base}L${cx - 11 * s} ${base}L${cx - 16 * s} ${top + 86 * s}Z`}
        fill={fill}
      />
      <path d={`M${cx + 4 * s} ${top + 30 * s}L${cx + 8 * s} ${base - 2}L${cx + 11 * s} ${base - 2}L${cx + 14 * s} ${top + 40 * s}Z`} fill={shade} />
      <path
        d={pose % 3 === 0 ? `M${cx - 13 * s} ${top + 30 * s}L${cx - 26 * s} ${top + 6 * s}` : `M${cx + 13 * s} ${top + 30 * s}L${cx + 22 * s} ${top + 70 * s}`}
        stroke={fill}
        strokeWidth={7 * s}
        strokeLinecap="round"
      />
    </g>
  );
}

/** A marble bust on a narrow pedestal. */
function marbleBust(cx: number, base: number, r: () => number) {
  return (
    <g>
      <path d={blob(cx - 10, base - 92, 20, 92, r, 0.6)} fill="#a39c8c" />
      <path d={blob(cx - 16, base - 98, 32, 10, r, 0.6)} fill="#8f887a" />
      <path d={`M${cx - 20} ${base - 98}Q${cx} ${base - 128} ${cx + 20} ${base - 98}Z`} fill="#fbf8f2" />
      <ellipse cx={cx} cy={base - 132} rx={11} ry={13} fill="#fbf8f2" />
      <path d={`M${cx + 3} ${base - 142}Q${cx + 12} ${base - 132} ${cx + 4} ${base - 120}Q${cx + 9} ${base - 132} ${cx + 3} ${base - 142}Z`} fill="#d7cebf" />
    </g>
  );
}

/**
 * The Uffizi's corridors (a passage): windows on the courtyard in grey
 * pietra serena surrounds, ancient marble busts on pedestals and a standing
 * figure. Decoration only; the plaque carries the sourced line.
 */
function CorridorStatues({ x, r, look }: { x: number; r: () => number; look: RoomLook }) {
  const S = SCENE;
  const stone = "#9d9686";
  return (
    <g>
      {[x + 36, x + S.featureW - 36].map((cx, i) => (
        <g key={i}>
          <path d={blob(cx - 24, 120, 48, 92, r, 0.6)} fill={stone} />
          <path d={blob(cx - 18, 126, 36, 80, r, 0.6)} fill="#c9dce0" />
          <path d={blob(cx - 1.5, 126, 3, 80, r, 0.3)} fill={stone} />
        </g>
      ))}
      {marbleBust(x + 82, S.dado, r)}
      {marbleBust(x + S.featureW - 82, S.dado, r)}
      {marbleFigure(x + S.featureW / 2, S.floor - 4, 1.2, r, 1)}
      <path d={blob(x - 6, S.cornice - 2, S.featureW + 12, 8, r, 0.4)} fill={look.trim} opacity={0.5} />
    </g>
  );
}

/**
 * The Uffizi's courtyard loggia (a passage): grey pietra serena columns with
 * marble figures in arched niches. Decoration only.
 */
function Loggia({ x, r, look }: { x: number; r: () => number; look: RoomLook }) {
  const S = SCENE;
  const stone = "#9d9686", shade = "#7d7668";
  return (
    <g>
      {[x + 62, x + S.featureW - 62].map((cx, i) => (
        <g key={i}>
          <path d={doorway(cx - 30, 60, 150, S.dado - 4)} fill={stone} />
          <path d={doorway(cx - 24, 48, 156, S.dado - 10)} fill="#dcd1bb" />
          {marbleFigure(cx, S.dado - 14, 1.05, r, i + 1, "#f2eee6")}
          <path d={blob(cx - 32, S.dado - 14, 64, 10, r, 0.6)} fill={stone} />
        </g>
      ))}
      {[x + 4, x + S.featureW / 2, x + S.featureW - 4].map((cx, i) => (
        <g key={`c${i}`}>{column(cx, S.cornice + 6, S.floor, r, stone, shade, look.cornice)}</g>
      ))}
    </g>
  );
}

/**
 * The middle of the Uffizi's Tribune: the octagon's corners as pale
 * pilasters, and marble figures on a round inlay. Decoration only.
 */
function TribuneMiddle({ x, r }: { x: number; r: () => number }) {
  const S = SCENE;
  const mid = x + S.featureW / 2;
  return (
    <g>
      {[x + 10, x + S.featureW - 10].map((cx, i) => <path key={i} d={blob(cx - 8, S.cornice + 6, 16, S.dado - S.cornice - 6, r, 0.5)} fill="#e3d3b4" />)}
      <ellipse cx={mid} cy={S.floor + 22} rx={96} ry={20} fill="#3f6e5a" />
      <ellipse cx={mid} cy={S.floor + 22} rx={62} ry={12} fill="#9e3b33" />
      {marbleFigure(mid - 52, S.floor + 8, 1.05, r, 2)}
      {marbleFigure(mid + 50, S.floor + 8, 1.15, r, 3)}
    </g>
  );
}

/**
 * The ancient marble horse in the middle of the Uffizi's Niobe Room, on a
 * plinth. A simple painted shape, decoration only.
 */
function NiobeHorse({ x, r }: { x: number; r: () => number }) {
  const S = SCENE;
  const cx = x + S.featureW / 2 - 60, b = S.floor + 4;
  return (
    <g>
      <path d={blob(cx - 4, b - 22, 136, 30, r, 0.8)} fill="#d9d2c4" />
      <path
        d={`M${cx + 12} ${b - 22}L${cx + 16} ${b - 66}C${cx + 4} ${b - 94} ${cx + 20} ${b - 118} ${cx + 44} ${b - 118}L${cx + 92} ${b - 118}C${cx + 104} ${b - 134} ${cx + 108} ${b - 154} ${cx + 120} ${b - 162}L${cx + 134} ${b - 154}C${cx + 130} ${b - 142} ${cx + 124} ${b - 130} ${cx + 120} ${b - 116}C${cx + 124} ${b - 96} ${cx + 116} ${b - 76} ${cx + 108} ${b - 68}L${cx + 112} ${b - 22}L${cx + 100} ${b - 22}L${cx + 96} ${b - 64}L${cx + 36} ${b - 64}L${cx + 30} ${b - 22}Z`}
        fill="#ece7dd"
      />
      <path d={`M${cx + 92} ${b - 118}C${cx + 100} ${b - 128} ${cx + 106} ${b - 146} ${cx + 118} ${b - 158}`} fill="none" stroke="#d6cdbd" strokeWidth={5} />
    </g>
  );
}

/** Geometry of the cover's gallery hall: a row of doorways, one per chapter. */
export const HALL = {
  height: 300,
  lead: 20,
  bay: 184,
  end: 28,
  ceiling: 34,
  cornice: 48,
  dado: 232,
  wainscot: 240,
  floor: 258,
  doorW: 120,
  doorTop: 120,
  /** The opening inside the door frame, where the chapter's first room shows. */
  inset: 9,
  /** The glimpsed photo's box on the far wall, and its centre. */
  glimpseMaxW: 76,
  glimpseMaxH: 84,
  glimpseCentreY: 184,
  glimpseBorder: 5,
};

export type HallDoor = { cx: number; look: RoomLook; glimpse: { w: number; h: number } | null };

/**
 * The hall the doorways open off, in the museum's own architecture, and in
 * each doorway a glimpse of that chapter's first room in its own wall tone,
 * with an empty frame where the real photo sits on top. Decorative: the
 * chapter names and photos are HTML laid over it.
 */
export function GalleryHallScene({ width, look, doors }: { width: number; look: RoomLook; doors: HallDoor[] }) {
  const H = HALL;
  const r = rng(4021);
  const fid = "gw-hall";
  const g: Bands = { height: H.height, ceiling: H.ceiling, cornice: H.cornice, dado: H.dado, wainscot: H.wainscot, floor: H.floor };
  const posts = doors.slice(1).map((d) => d.cx - H.bay / 2);

  return (
    <svg aria-hidden="true" focusable="false" width={width} height={H.height} viewBox={`0 0 ${width} ${H.height}`} className="absolute inset-0 block">
      <defs>
        <SceneFilter id={fid} />
        {doors.map((d, i) => (
          <clipPath key={i} id={`${fid}-c${i}`}>
            <path d={doorway(d.cx - H.doorW / 2 + H.inset, H.doorW - 2 * H.inset, H.doorTop + H.inset, H.floor, look.door === "square")} />
          </clipPath>
        ))}
      </defs>
      <g filter={`url(#${fid})`}>
        <Architecture width={width} g={g} look={look} r={r} posts={posts} panels={false} />
        {doors.map((d, i) => {
          const x = d.cx - H.doorW / 2;
          const gl = d.glimpse;
          const b = H.glimpseBorder;
          return (
            <g key={i}>
              {/* The door frame, then the room beyond, seen through it. */}
              <path d={doorway(x, H.doorW, H.doorTop, H.floor, look.door === "square")} fill={look.door === "square" ? "#C9C4BA" : "#9c876b"} />
              <g clipPath={`url(#${fid}-c${i})`}>
                <rect x={x} y={H.doorTop - 10} width={H.doorW} height={H.floor - H.doorTop + 14} fill={d.look.wall} />
                <rect x={x} y={H.floor - 30} width={H.doorW} height={10} fill={d.look.trim} />
                <rect x={x} y={H.floor - 20} width={H.doorW} height={24} fill={d.look.floor === "parquet" ? "#b88a58" : d.look.floor === "marble" ? "#9c6e5e" : d.look.floor === "triangles" ? "#d8c2b6" : d.look.floor === "inlaid" ? "#9e3b33" : d.look.floor === "gold-brick" ? "#4c4a46" : d.look.floor === "concrete" ? "#B5AD9F" : d.look.floor === "checker" ? "#3a3632" : d.look.floor === "garden" ? "#B5AD9F" : "#b0a389"} />
              </g>
              {gl ? (
                <path d={blob(d.cx - gl.w / 2 - b, H.glimpseCentreY - gl.h / 2 - b, gl.w + 2 * b, gl.h + 2 * b, r, 0.8)} fill="#d4a94f" />
              ) : (
                <path d={blob(d.cx - 22, H.glimpseCentreY - 26, 44, 52, r, 0.8)} fill="#d4a94f" opacity={0.5} />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
