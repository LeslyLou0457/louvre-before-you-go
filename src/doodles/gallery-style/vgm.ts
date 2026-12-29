// The Van Gogh Museum's architecture for the gallery walk (PRODUCT.md "Gallery
// walk", "06 · The Van Gogh Museum"), after the approved mockup (29 Dec 2026):
// Gerrit Rietveld's building, which the museum describes as geometric shapes
// and light, open spaces, with daylight falling through a high skylight over
// the staircase of the central hall (vangoghmuseum.nl, "The Building").
//
// - Galleries: smooth walls with no mouldings, square openings, a long
//   skylight strip, a pale floor. The wall colours step through the colours
//   of his years (earth for the Netherlands, then lighter, warmer, cooler):
//   decoration only, not the museum's real wall colours.
// - Each chapter opens on a stair landing that names its floor and what the
//   museum's 2022 gallery texts hang there. Schematic: it says where the
//   chapter's years hang, not the route.
//
// No plaque notes yet: each needs two independent sources.

import type { GalleryStyle, Passage, RoomLook } from "./types";

const BASE = { ceiling: "skylight", walls: "plain", floor: "concrete", door: "square" } as const;
const TONES: { wall: string; wain: string; cornice: string; trim: string }[] = [
  { wall: "#E9E1CF", wain: "#B9AE96", cornice: "#D5CCB6", trim: "#DCD3BE" }, // warm paper
  { wall: "#DCE8E6", wain: "#9FBDB9", cornice: "#C4D6D3", trim: "#CFE0DD" }, // almond-blossom green
  { wall: "#F1E4B8", wain: "#C9AE62", cornice: "#E4D29B", trim: "#E9DAA8" }, // wheat yellow
  { wall: "#DDE3EE", wain: "#9AA9C8", cornice: "#C6CFE0", trim: "#D0D8E7" }, // cobalt mist
];
const WHITE: RoomLook = { wall: "#F5F3EE", wain: "#DDD9D0", cornice: "#E2DED6", trim: "#E8E5DF", ...BASE };

/** What each floor holds in the museum's 2022 gallery texts. */
const HANG: Record<number, string> = { 0: "Self-portraits", 1: "The Netherlands, Paris and Arles", 2: "Drawing, technique and friends", 3: "Saint-Rémy and Auvers" };

export const vgmStyle: GalleryStyle = {
  look(_key, index) {
    return { ...TONES[index % TONES.length], ...BASE };
  },
  hall: { ...WHITE },
  note() {
    return null;
  },
  passage(_chapterId, first) {
    const floor = first?.floor;
    if (floor === undefined || !HANG[floor]) return null;
    return { key: `floor-${floor}`, title: `Floor ${floor}`, where: HANG[floor], look: { ...WHITE, feature: "stair" }, note: null } satisfies Passage;
  },
};
