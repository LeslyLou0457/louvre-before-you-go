// The British Museum's architecture for the gallery walk (PRODUCT.md "Gallery
// walk", "The museum's own architecture"; "05 · Five museums"), after the
// approved British Museum mockup (project files,
// design/british-museum/gen_bm.py, 29 Dec 2026; the product owner asked for
// plenty of decoration and variety, and approved it "Approve, build it"):
// Robert Smirke's Greek Revival building round Foster's glass-roofed Great
// Court (en.wikipedia "British Museum"), with each department's rooms in a
// look of their own instead of one look for the whole walk.
//
// - The hall on the cover: the Great Court, a glass roof over pale stone.
// - Room 1 (the Enlightenment gallery) and Room 2:
//   a gilded ceiling over moulded panels and wood floors.
// - Egypt's Room 4 and Greece and Rome's ground-floor rooms (5 to 23):
//   pale stone under long skylights; the Parthenon's Room 18 plain and
//   and light.
// - The Assyrian rooms (6 to 10): dressed stone, a flat ceiling, stone floors.
// - Asia's Room 33 and the Americas and Oceania's rooms (24, 26, 27):
//   warm moulded rooms; Africa's Room 25 on the lower floor plain and modern.
// - The upper floors: each department in its own colour under skylights,
//   with marble or wood floors.
// - A chapter that starts upstairs opens on a landing that names the upper
//   floors; Africa's chapter opens on one that names the lower floor.
// Colours, ornament and floors are decoration only, picked per room.
//
// Plaque notes are facts shown to players, so each needs two independent
// sources: none yet (the mockup's lines have one, en.wikipedia, so far).

import type { GalleryStyle, Passage, RoomLook } from "./types";

const GOLD = "#c9a35a";
const PALE = { wall: "#e8e2d4", wain: "#c9c0ae", cornice: "#ddd6c6", trim: "#ddd6c6" };
const SAND = { wall: "#dccaa0", wain: "#b8a47a", cornice: "#cfbd92", trim: "#cfbd92" };
const STONE = { wall: "#cbc3b2", wain: "#a59c89", cornice: "#bcb4a2", trim: "#bcb4a2" };
const WARM = { wall: "#e3d3bc", wain: "#c0ae94", cornice: "#d7c7ae", trim: "#d7c7ae" };
const WHITE = { wall: "#f3f1ec", wain: "#d9d5cc", cornice: "#ebe8e1", trim: "#ebe8e1" };
const LIBRARY: RoomLook = { wall: "#6b3a2a", wain: "#4a281d", cornice: "#5d3325", trim: GOLD, ceiling: "gilt", walls: "panels", floor: "parquet", feature: "windows" };

/** Wall colours for the upper-floor rooms, picked per room; decoration only. */
const UPSTAIRS = [
  { wall: "#2f4a5a", wain: "#1f333f", cornice: "#2a4250", trim: GOLD },
  { wall: "#5a3a40", wain: "#3e2830", cornice: "#4f3238", trim: GOLD },
  { wall: "#c9d3c0", wain: "#a3ad98", cornice: "#bcc6b2", trim: "#d9c18a" },
  { wall: "#d9c9bd", wain: "#b8a597", cornice: "#cdbdb1", trim: "#d9c18a" },
  { wall: "#4a5a3a", wain: "#33402a", cornice: "#435236", trim: GOLD },
];

export const bmStyle: GalleryStyle = {
  look(key, index, where) {
    if (key === "off") return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    const n = parseInt(key, 10);
    if (!Number.isFinite(n)) {
      // A department's galleries where the room is not confirmed yet.
      if (where?.floor === 0) return { ...WHITE, ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
      if (where?.floor === 2) return { ...UPSTAIRS[index % UPSTAIRS.length], ceiling: "skylight", walls: "panels", floor: index % 2 ? "parquet" : "marble" };
      return { ...PALE, ceiling: "skylight", walls: "stone", floor: "stone" };
    }
    if (n === 1 || n === 2) return LIBRARY;
    if (n === 4) return { ...SAND, ceiling: "skylight", walls: "columns", floor: "stone" };
    if (n >= 6 && n <= 10) return { ...STONE, ceiling: "flat", walls: "stone", floor: "stone" };
    if (n === 18) return { ...PALE, ceiling: "skylight", walls: "plain", floor: "marble" };
    if (n === 19) return { ...PALE, ceiling: "skylight", walls: "stone", floor: "marble" };
    if (n >= 11 && n <= 23) return { ...PALE, ceiling: index % 2 ? "skylight" : "vault", walls: "columns", floor: "marble" };
    if (n === 25) return { ...WHITE, ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
    if (n === 24 || n === 26 || n === 27 || n === 33) return { ...WARM, ceiling: "flat", walls: "panels", floor: "parquet" };
    return { ...UPSTAIRS[index % UPSTAIRS.length], ceiling: "skylight", walls: "panels", floor: index % 2 ? "parquet" : "marble" };
  },
  hall: { ...PALE, ceiling: "glass", walls: "stone", floor: "marble" },
  note() {
    return null;
  },
  passage(_chapterId, first) {
    if (first?.floor === 2)
      return { key: "upper", title: "Upper floors", where: "Up the stairs from the Great Court", look: { ...PALE, ceiling: "vault", walls: "stone", floor: "marble", feature: "stair" }, note: null } satisfies Passage;
    if (first?.floor === 0)
      return { key: "lower", title: "Lower floor", where: "Down the stairs from the ground floor", look: { ...WHITE, ceiling: "flat", walls: "plain", floor: "stone", feature: "stair", door: "square" }, note: null } satisfies Passage;
    return null;
  },
};
