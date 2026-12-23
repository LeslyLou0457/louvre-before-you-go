// The National Gallery of Art's architecture for the gallery walk (PRODUCT.md
// "Gallery walk", "The museum's own architecture"; "05 · Five museums"),
// after the approved NGA mockup (22 Dec 2026): a neoclassical West Building,
// with no gilded palace rooms, and a modern East Building of triangles and
// glass.
//
// - West Building, Main Floor: pale walls under a long skylight (John Russell
//   Pope "specified that skylights should cover virtually the entire
//   three-acre roof", nga.gov "Our history"), pilastered doorways, wood floor.
// - West Building, Ground Floor: the same pale rooms, lower, without the skylight.
// - The East Sculpture Hall: columns, a skylight and a marble floor.
// - East Building: white walls, a ceiling of glass pyramids, a marble floor
//   laid in triangles.
// - The cover's hall: the Rotunda, columns under a coffered dome, a marble floor.
// Colours and details beyond that are decoration only.
//
// Plaque notes are facts shown to players, so each has two independent
// sources (all nga.gov pages and NGA publications count as one), listed with
// it; the excerpts are kept in the project files (museums/nga/design/sources/).

import type { GalleryStyle, Passage, PlaqueNote, RoomLook, RoomWhere } from "./types";

/** Soft wall tones for the West Building's rooms, picked per room; decoration only. */
const TONES = [
  { wall: "#ebe4d6", wain: "#d5cab6", cornice: "#e0d7c6" },
  { wall: "#dfe2d6", wain: "#c3c8b5", cornice: "#d2d6c6" },
  { wall: "#e6dcd8", wain: "#cdbfb9", cornice: "#dbd0cb" },
  { wall: "#dde1e4", wain: "#bfc6cc", cornice: "#d0d5d9" },
];
const STONE = { wall: "#e6ddd0", wain: "#cfc2b0", cornice: "#dbd1c2" };
const WHITE = { wall: "#f3f1ec", wain: "#d9d5cc", cornice: "#ebe8e1" };

const westMain = (i: number): RoomLook => {
  const t = TONES[i % TONES.length];
  return { ...t, trim: t.cornice, ceiling: "skylight", walls: "panels", floor: "parquet" };
};
const westGround = (i: number): RoomLook => {
  const t = TONES[(i + 1) % TONES.length];
  return { ...t, trim: t.cornice, ceiling: "flat", walls: "panels", floor: "parquet" };
};
const eastBuilding = (): RoomLook => ({ ...WHITE, trim: WHITE.wain, ceiling: "pyramids", walls: "plain", floor: "triangles" });
const sculptureHall = (): RoomLook => ({ ...STONE, trim: STONE.cornice, ceiling: "skylight", walls: "columns", floor: "marble" });

const OUR_HISTORY = "https://www.nga.gov/about-us/our-history";
const WIKI = "https://en.wikipedia.org/wiki/National_Gallery_of_Art";

const WEST_NOTE: PlaqueNote = {
  text: "John Russell Pope designed the West Building, faced in pink Tennessee marble; it opened in 1941.",
  sources: [OUR_HISTORY, WIKI],
};
const EAST_NOTE: PlaqueNote = {
  text: "I. M. Pei designed the East Building, which opened on 1 June 1978.",
  sources: [OUR_HISTORY, WIKI],
};

const BRIEF_GUIDE = "https://www.gutenberg.org/ebooks/66746";

// Passages (23 Dec 2026, the coordinator's call while the product owner slept;
// listed for his review): each West Building Main Floor corridor opens with a
// short walk through the Rotunda or a garden court, alternating by chapter, so
// the corridors don't all start alike. Schematic, like the whole hang: the
// plaque says what the place is, not that this corridor's route passes it.
const ROTUNDA: Passage = {
  key: "rotunda",
  title: "The Rotunda",
  where: "West Building · Main Floor",
  look: { wall: "#e9e0d2", wain: "#cdbfa9", cornice: "#ddd2c0", trim: "#ddd2c0", ceiling: "vault", walls: "plain", floor: "green-grey", feature: "rotunda" },
  note: {
    text: "At the heart of the West Building is a domed Rotunda, with long sculpture halls running east and west.",
    sources: [WIKI, BRIEF_GUIDE],
  },
};
const GARDEN: Passage = {
  key: "garden-court",
  title: "A garden court",
  where: "West Building · Main Floor",
  look: { wall: "#ece6da", wain: "#d3c9b6", cornice: "#e1d9ca", trim: "#e1d9ca", ceiling: "glass", walls: "plain", floor: "stone", feature: "garden-court" },
  note: {
    text: "Two bright garden courts, the East and the West, open off the West Building's long main axis.",
    sources: [WIKI, BRIEF_GUIDE],
  },
};

const isEast = (key: string, where?: RoomWhere) => where?.wing === "east" || (!where?.wing && parseInt(key, 10) >= 100);

export const ngaStyle: GalleryStyle = {
  look(key, index, where) {
    if (key === "off") return { ...WHITE, trim: WHITE.wain, ceiling: "flat", walls: "plain", floor: "parquet" };
    if (key === "East Sculpture Hall") return sculptureHall();
    if (isEast(key, where)) return eastBuilding();
    return where?.floor === 0 ? westGround(index) : westMain(index);
  },
  hall: { ...STONE, trim: STONE.cornice, ceiling: "vault", walls: "columns", floor: "marble" },
  note(key, where) {
    // Once per building: the first gallery of the West Building's Main Floor, and the East Building's first gallery.
    if (key === "1" && where?.floor !== 0 && !isEast(key, where)) return WEST_NOTE;
    if (key === "103A" && isEast(key, where)) return EAST_NOTE;
    return null;
  },
  passage(chapterId, first) {
    if (first?.wing !== "west" || first?.floor !== 1) return null;
    return parseInt(chapterId, 10) % 2 ? ROTUNDA : GARDEN;
  },
};
