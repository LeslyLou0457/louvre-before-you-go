// The Rijksmuseum's architecture for the gallery walk (PRODUCT.md "Gallery
// walk", "The museum's own architecture"; "05 · Five museums"), after the
// approved Rijksmuseum mockup (project files, design/rijksmuseum/gen_rijks.py,
// 29 Dec 2026; the product owner asked for more decoration and variety, and
// approved the result): Pierre Cuypers' red-brick building, warm, dark and
// richly painted, unlike MoMA's white cube.
//
// - The Gallery of Honour (Room 2.30): deep red walls with a gold frieze,
//   a painted vault, a wood floor.
// - The Night Watch Gallery (Room 2.31): red walls under a skylight.
// - Floor 2's other rooms: dark wall colours, picked per room, with a
//   painted stencil band and a checker or wood floor.
// - Floor 1: lighter eighteenth- and nineteenth-century colours, gilt
//   ceilings and marble floors.
// - Floor 0: stone walls and vaults for the medieval and Renaissance rooms.
// - Floor 3: plain white walls under light panels.
// - The Asian Pavilion: pale stone, a glass roof, a stone floor.
// - Each chapter opens on a landing that names its floor and the years the
//   book hangs there (the rooms in the museum's collection data). Schematic:
//   it says where the chapter's years hang, not the route.
// Colours, ornament and floors are decoration only.
//
// Plaque notes are facts shown to players, so each has two independent
// sources (all rijksmuseum.nl pages and the museum's data count as one),
// listed with it.

import type { GalleryStyle, Passage, PlaqueNote, RoomLook } from "./types";

const WIKI = "https://en.wikipedia.org/wiki/Rijksmuseum";
const NIGHT_WATCH_GALLERY = "https://www.rijksmuseum.nl/en/story/night-watch-gallery";
const ASIAN_PAVILION = "https://www.rijksmuseum.nl/en/story/asian-pavilion";

const GOLD = "#c9a35a";
const HONOUR: RoomLook = { wall: "#6f2b26", wain: "#4e1e1b", cornice: "#5d2a26", trim: GOLD, ceiling: "painted-vault", walls: "red-gold", floor: "parquet" };
const NIGHT_WATCH: RoomLook = { wall: "#7c2f2a", wain: "#561f1c", cornice: "#6c2724", trim: GOLD, ceiling: "skylight", walls: "red-gold", floor: "parquet" };

/** Dark wall colours for Floor 2's rooms, picked per room; decoration only. */
const DARK = [
  { wall: "#2f4a3e", wain: "#1f332a", cornice: "#2a4236", trim: "#b89a52" },
  { wall: "#2e3f58", wain: "#1f2b3e", cornice: "#29384e", trim: "#c9a35a" },
  { wall: "#5a2f40", wain: "#3e1f2c", cornice: "#4f2938", trim: "#c9a35a" },
  { wall: "#6b4a26", wain: "#4a321a", cornice: "#5d4022", trim: "#d9b46a" },
];
/** Lighter colours for Floor 1's rooms; decoration only. */
const LIGHT = [
  { wall: "#c9d3c0", wain: "#a3ad98", cornice: "#bcc6b2", trim: "#d9c18a" },
  { wall: "#e0cfc0", wain: "#bfa996", cornice: "#d4c2b2", trim: "#d9c18a" },
  { wall: "#c6d2dc", wain: "#9fadb9", cornice: "#b8c5d0", trim: "#d9c18a" },
];
const STONE = { wall: "#cfc3ae", wain: "#a89a82", cornice: "#bfb29b", trim: "#bfb29b" };
const WHITE = { wall: "#f3f1ec", wain: "#d9d5cc", cornice: "#ebe8e1", trim: "#ebe8e1" };
const PAVILION = { wall: "#e9e5dc", wain: "#cfc8bc", cornice: "#ddd7cb", trim: "#ddd7cb" };

const NIGHT_WATCH_NOTE: PlaqueNote = {
  text: "The Night Watch has a room of its own, which the museum calls the beating heart of the museum.",
  sources: [NIGHT_WATCH_GALLERY, WIKI],
};
const PAVILION_NOTE: PlaqueNote = {
  text: "The Asian Pavilion was designed by the Spanish architects Cruz y Ortiz.",
  sources: [ASIAN_PAVILION, WIKI],
};

/** The years the book hangs on each floor of the main building. */
const YEARS: Record<number, string> = { 0: "Art before 1600", 1: "Art of 1700–1900", 2: "Art of 1600–1700", 3: "Art of 1900–2000" };

export const rijksStyle: GalleryStyle = {
  look(key, index, where) {
    if (where?.wing === "asian" || key === "Asian Pavilion" || key === "India and Indonesia") return { ...PAVILION, ceiling: "glass", walls: "plain", floor: "stone", door: "square" };
    if (key === "2.30") return HONOUR;
    if (key === "2.31") return NIGHT_WATCH;
    const floor = where?.floor ?? (/^\d\./.test(key) ? Number(key[0]) : 2);
    if (floor === 0) return { ...STONE, ceiling: "vault", walls: "stone", floor: index % 2 ? "stone" : "checker" };
    if (floor === 1) {
      const t = LIGHT[index % LIGHT.length];
      return { ...t, ceiling: index % 2 ? "gilt" : "flat", walls: "panels", floor: index % 2 ? "marble" : "parquet" };
    }
    if (floor === 3) return { ...WHITE, ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
    const t = DARK[index % DARK.length];
    return { ...t, ceiling: index % 3 === 0 ? "painted-vault" : "flat", walls: "stencil", floor: index % 2 ? "checker" : "parquet" };
  },
  hall: { ...HONOUR },
  note(key, where) {
    if (key === "2.31") return NIGHT_WATCH_NOTE;
    if (where?.wing === "asian" && key === "India and Indonesia") return PAVILION_NOTE;
    return null;
  },
  passage(_chapterId, first) {
    if (first?.wing !== "main" || first.floor === undefined || !YEARS[first.floor]) return null;
    const t = DARK[first.floor % DARK.length];
    return {
      key: `floor-${first.floor}`,
      title: `Floor ${first.floor}`,
      where: YEARS[first.floor],
      look: { ...t, ceiling: "painted-vault", walls: "stencil", floor: "checker", feature: "stair" },
      note: null,
    } satisfies Passage;
  },
};
