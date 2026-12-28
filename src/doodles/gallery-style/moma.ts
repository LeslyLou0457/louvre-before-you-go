// MoMA's architecture for the gallery walk (PRODUCT.md "Gallery walk", "The
// museum's own architecture"; "05 · Five museums"), after the approved MoMA
// mockup (project files, design/moma/gen_moma.py, 28 Dec 2026): a modernist
// white cube in the Bauhaus and International Style line, not Paris gilt,
// Washington marble, Florentine stone or palace lacquer.
//
// - Galleries: smooth white walls with no mouldings, square openings, a flat
//   white ceiling with long light panels, a pale grey floor.
// - The Sculpture Garden: open sky, the museum's glass wall with trees in
//   front, paving and the long pool.
// - Each chapter on Floors 5, 4 and 2 opens on a stair landing that names the
//   floor and the years MoMA hangs there (Floor 5 1880s–1940s, Floor 4
//   1940s–1970s, Floor 2 1970s to now: en.wikipedia "Museum of Modern Art"
//   and the gallery numbers in MoMA's collection data). Schematic, like the
//   whole hang: it says where the chapter's years hang, not the route.
// Colours and details beyond that are decoration only.
//
// No plaque notes yet: each needs two independent sources, and the mockup's
// lines have one (en.wikipedia) so far. They join when the second is found.

import type { GalleryStyle, Passage, RoomLook } from "./types";

const WHITE: RoomLook = { wall: "#F7F6F2", wain: "#E3DFD7", cornice: "#DCD8CF", trim: "#E9E7E1", ceiling: "light-panels", walls: "plain", floor: "concrete", door: "square" };
const GARDEN: RoomLook = { wall: "#DCE9EF", wain: "#B9C2C4", cornice: "#9FB4BC", trim: "#BFD3DA", ceiling: "sky", walls: "glass-wall", floor: "garden", door: "square" };

/** The years MoMA hangs on each collection floor. */
const YEARS: Record<number, string> = { 5: "1880s–1940s", 4: "1940s–1970s", 2: "1970s to now" };

export const momaStyle: GalleryStyle = {
  look(key) {
    return key === "Sculpture Garden" ? GARDEN : WHITE;
  },
  hall: { ...WHITE },
  note() {
    return null;
  },
  passage(_chapterId, first) {
    const floor = first?.floor;
    if (floor === undefined || !YEARS[floor]) return null;
    return { key: `floor-${floor}`, title: `Floor ${floor}`, where: `The collection, ${YEARS[floor]}`, look: { ...WHITE, feature: "stair" }, note: null } satisfies Passage;
  },
};
