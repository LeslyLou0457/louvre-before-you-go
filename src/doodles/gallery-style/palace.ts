// The Palace Museum's architecture for the gallery walk (PRODUCT.md "Gallery
// walk", "The museum's own architecture"; "05 · Five museums"), after the
// Palace Museum mockup (project files, design/palace-museum/gen_palace.py,
// 24 Dec 2026): red walls and lacquered columns, beams painted blue and green
// with gold, yellow glazed-tile eaves, the big grey floor bricks of the halls
// and the stone paving of the courtyards. Not Paris gilt, Washington marble
// or Florentine stone.
//
// - Courtyards and the outsides of halls and gates (the book's buildings and
//   the bronzes on the terraces): sky under yellow eaves, red columns with
//   lattice panels between them, a paved courtyard with its stone path.
// - Halls with works inside (the galleries, the throne hall): painted beams,
//   red columns and lattice, grey floor bricks.
// Colours and details beyond that are decoration only.
//
// Plaque notes are facts shown to players, so each has two independent
// sources (all dpm.org.cn pages count as one); the excerpts are kept in the
// project files (museums/palace-museum/catalogue/records/ and design/sources/).

import type { GalleryStyle, Passage, PlaqueNote, RoomLook } from "./types";

const HALL: RoomLook = { wall: "#b83a2b", wain: "#8e2a20", cornice: "#8e2a20", trim: "#d9b45a", ceiling: "painted-beams", walls: "red-columns", floor: "gold-brick" };
const COURT: RoomLook = { wall: "#b83a2b", wain: "#8e2a20", cornice: "#8e2a20", trim: "#d9b45a", ceiling: "eaves", walls: "red-columns", floor: "courtyard" };

const WIKI = "https://en.wikipedia.org/wiki/Forbidden_City";
const DPM_UNION = "https://www.dpm.org.cn/explore/building/236467.html";
const DPM_TRANQUIL = "https://www.dpm.org.cn/explore/building/236471.html";
const DPM_CLOCKS = "https://gugongzhanlan.dpm.org.cn/exhibitShare/23";

const UNION_NOTE: PlaqueNote = {
  text: "The 25 imperial seals of the Qing dynasty were kept in this hall.",
  sources: [DPM_UNION, WIKI],
};
const TREASURE_NOTE: PlaqueNote = {
  text: "The Qianlong Emperor rebuilt the Palace of Tranquil Longevity with his retirement in mind.",
  sources: [DPM_TRANQUIL, WIKI],
};
const CLOCK_NOTE: PlaqueNote = {
  text: "The palace's clocks came from Britain, France and Switzerland, and from the palace's own workshops.",
  sources: [DPM_CLOCKS, WIKI],
};

/** Places with works inside a hall; every other place is a courtyard or the outside of a building. */
const INSIDE = /Gallery|Hall of Joyful Longevity|^The Hall of Supreme Harmony$/;

// A chapter opens with a stretch of courtyard (24 Dec 2026). Schematic, like
// the whole hang: it says what kind of place this is, not that the chapter's
// route passes a given courtyard.
const COURTYARD_PASSAGE: Passage = {
  key: "courtyard",
  title: "A palace courtyard",
  where: "Outside, between the halls",
  look: COURT,
  note: null,
};

export const palaceStyle: GalleryStyle = {
  look(key) {
    if (key === "off") return { wall: "#f1ead9", wain: "#c9bfa9", cornice: "#c9bfa9", trim: "#c9bfa9", ceiling: "flat", walls: "plain", floor: "stone" };
    return INSIDE.test(key) ? HALL : COURT;
  },
  hall: { ...HALL },
  note(key) {
    if (key === "The Hall of Union and Peace") return UNION_NOTE;
    if (key.startsWith("Treasure Gallery")) return TREASURE_NOTE;
    if (key.startsWith("Clock Gallery")) return CLOCK_NOTE;
    return null;
  },
  passage() {
    return COURTYARD_PASSAGE;
  },
};
