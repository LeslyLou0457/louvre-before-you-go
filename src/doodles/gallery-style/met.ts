// The Met's architecture for the gallery walk (PRODUCT.md "Gallery walk",
// "The museum's own architecture"; "05 · Five museums"), after the approved
// Met mockup (project files, design/met/gen_met.py, 29 Dec 2026; the product
// owner asked for plenty of decoration and variety, and approved it "Approve,
// build it"): a museum of many wings, so each department gets its own rooms
// instead of one look for the whole walk.
//
// - Egyptian Art: sandstone walls; the Temple of Dendur (Gallery 131) under a
//   glass roof, with the glass wall on Central Park and trees in front.
// - Greek and Roman Art: cream walls with paired columns under a skylight,
//   marble floors.
// - Medieval Art and The Met Cloisters: stone walls and vaults; the
//   Cloisters' cloister (Gallery 3) open to the sky between columns.
// - Arms and Armor: grey stone under a long skylight.
// - Asian Art and Islamic Art: warm moulded rooms; the Islamic rooms with a
//   painted band under the cornice.
// - Arts of Africa, Oceania, and the Americas, and Modern and Contemporary
//   Art: plain rooms with square openings, the modern ones white.
// - European Paintings: coloured walls with moulded panels under skylights,
//   wood floors (deeper colours before 1800, lighter after).
// - European Sculpture: the sculpture court's glass roof over stone.
// - The American Wing: its court under glass, then panelled rooms.
// - The Robert Lehman Collection: red walls with gold rails.
// - A chapter that starts on Floor 2 opens on a landing that names the
//   floor; the Cloisters chapter opens on a landing that names its building.
// Colours, ornament and floors are decoration only, picked per room.
//
// Plaque notes are facts shown to players, so each needs two independent
// sources: none yet (the mockup's lines have one source each so far).

import type { GalleryStyle, Passage, RoomLook } from "./types";

const GOLD = "#c9a35a";
const SAND = { wall: "#d9c49a", wain: "#b49e74", cornice: "#cbb58a", trim: "#cbb58a" };
const CREAM = { wall: "#ece4d2", wain: "#cfc5b0", cornice: "#e2d9c4", trim: "#e2d9c4" };
const STONE = { wall: "#cfc6b4", wain: "#a99f8a", cornice: "#bfb5a1", trim: "#bfb5a1" };
const GREY = { wall: "#b9b7b2", wain: "#94928c", cornice: "#a8a6a0", trim: "#a8a6a0" };
const WHITE = { wall: "#f3f1ec", wain: "#d9d5cc", cornice: "#ebe8e1", trim: "#ebe8e1" };
const WARM = { wall: "#e3d6c2", wain: "#c2b39c", cornice: "#d8cab4", trim: "#d8cab4" };
const LEHMAN: RoomLook = { wall: "#7a2e2a", wain: "#561f1c", cornice: "#6a2a26", trim: GOLD, ceiling: "flat", walls: "red-gold", floor: "parquet" };

/** Wall colours for the European paintings rooms, picked per room; decoration only. */
const OLD_MASTERS = [
  { wall: "#5a3a40", wain: "#3e2830", cornice: "#4f3238", trim: GOLD },
  { wall: "#2f4a5a", wain: "#1f333f", cornice: "#2a4250", trim: GOLD },
  { wall: "#4a5a3a", wain: "#33402a", cornice: "#435236", trim: GOLD },
  { wall: "#6b3a2a", wain: "#4a281d", cornice: "#5d3325", trim: GOLD },
];
const NINETEENTH = [
  { wall: "#c9d3c0", wain: "#a3ad98", cornice: "#bcc6b2", trim: "#d9c18a" },
  { wall: "#d9c9bd", wain: "#b8a597", cornice: "#cdbdb1", trim: "#d9c18a" },
  { wall: "#c6d2dc", wain: "#9fadb9", cornice: "#b8c5d0", trim: "#d9c18a" },
];
const ISLAMIC = [
  { wall: "#2f6f73", wain: "#1f4c4f", cornice: "#2a6266", trim: "#d9b46a" },
  { wall: "#7a4a2e", wain: "#55331f", cornice: "#6b4128", trim: "#d9b46a" },
];

export const metStyle: GalleryStyle = {
  look(key, index, where) {
    if (where?.wing === "cloisters") {
      if (key === "3") return { ...STONE, ceiling: "sky", walls: "columns", floor: "stone" };
      return { ...STONE, ceiling: "vault", walls: "stone", floor: index % 2 ? "stone" : "checker" };
    }
    if (key === "off") return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    const n = Number(key);
    if (!Number.isFinite(n)) return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    if (n === 131) return { ...SAND, ceiling: "glass", walls: "glass-wall", floor: "stone" };
    if (n >= 100 && n < 150) return { ...SAND, ceiling: index % 2 ? "flat" : "skylight", walls: "stone", floor: "stone" };
    if (n >= 150 && n < 200) return { ...CREAM, ceiling: "skylight", walls: "columns", floor: "marble" };
    if (n >= 200 && n < 300) return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    if (n >= 300 && n < 340) return { ...STONE, ceiling: "vault", walls: "stone", floor: "stone" };
    if (n >= 340 && n < 370) return { ...WARM, ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
    if (n >= 370 && n < 400) return { ...GREY, ceiling: "skylight", walls: "stone", floor: "stone" };
    if (n >= 450 && n < 500) return { ...ISLAMIC[index % ISLAMIC.length], ceiling: index % 2 ? "gilt" : "flat", walls: "stencil", floor: "marble" };
    if (n === 548) return { ...CREAM, ceiling: "glass", walls: "stone", floor: "marble" };
    if (n >= 500 && n < 600) return { ...CREAM, ceiling: "gilt", walls: "panels", floor: "parquet" };
    if (n >= 600 && n < 680) return { ...OLD_MASTERS[index % OLD_MASTERS.length], ceiling: "skylight", walls: "panels", floor: "parquet" };
    if (n >= 680 && n < 700) return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    if (n === 700) return { ...CREAM, ceiling: "glass", walls: "columns", floor: "stone" };
    if (n >= 700 && n < 800) return { ...NINETEENTH[index % NINETEENTH.length], ceiling: n >= 750 ? "skylight" : "flat", walls: "panels", floor: "parquet" };
    if (n >= 800 && n < 899) return { ...NINETEENTH[index % NINETEENTH.length], ceiling: "skylight", walls: "panels", floor: "parquet" };
    if (n >= 950) return LEHMAN;
    return { ...WHITE, ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
  },
  hall: { ...CREAM, ceiling: "vault", walls: "columns", floor: "marble" },
  note() {
    return null;
  },
  passage(_chapterId, first) {
    if (first?.wing === "cloisters")
      return {
        key: "cloisters",
        title: "The Met Cloisters",
        where: "Uptown, Fort Tryon Park",
        look: { ...STONE, ceiling: "vault", walls: "stone", floor: "stone", feature: "windows" },
        note: null,
      } satisfies Passage;
    if (first?.wing !== "fifth" || first.floor !== 2) return null;
    return {
      key: "floor-2",
      title: "Floor 2",
      where: "Up the stairs from the Great Hall",
      look: { ...CREAM, ceiling: "vault", walls: "columns", floor: "marble", feature: "stair" },
      note: null,
    } satisfies Passage;
  },
};
