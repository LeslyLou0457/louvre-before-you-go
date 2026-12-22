// The Louvre's architecture for the gallery walk (PRODUCT.md "Gallery walk",
// "The museum's own architecture"). Named rooms are painted after published
// descriptions of them, chiefly the Louvre's own "The palace" pages (checked
// 22 Dec 2026); every other room gets the palace's shared vocabulary of
// mouldings, panels, pilasters and parquet, which is decoration only.
//
// Plaque notes are facts shown to players, so each has two independent
// sources (all louvre.fr pages count as one), listed with it.

import type { GalleryStyle, PlaqueNote, RoomLook } from "./types";

/** Four wall tones in the style-guide palette, picked per room; decoration only. */
const TONES = [
  { wall: "#e8d9bf", wain: "#d2bd98", cornice: "#d8c6a5" },
  { wall: "#d9dfcb", wain: "#b8c2a4", cornice: "#c7cfb4" },
  { wall: "#ecd3c3", wain: "#d6ad97", cornice: "#dfbea9" },
  { wall: "#d8dde3", wain: "#b3bccb", cornice: "#c4cbd5" },
];
const GOLD = "#c9a24a";
const STONE = { wall: "#e2d8c4", wain: "#cbbd9f", cornice: "#d5c8ad" };

const palace = (i: number): RoomLook => ({ ...TONES[i % TONES.length], trim: TONES[i % TONES.length].cornice, ceiling: "flat", walls: "panels", floor: "parquet" });

/** Rooms with a look of their own, by room number. */
const NAMED: Record<string, (i: number) => RoomLook> = {
  // The Red Rooms, Salles Mollien and Daru: red walls, red and gold decoration
  // (louvre.fr, "Think big!").
  "700": () => ({ wall: "#9b3a2c", wain: "#7d2c22", cornice: "#b4573f", trim: GOLD, ceiling: "flat", walls: "red-gold", floor: "parquet" }),
  "702": () => ({ wall: "#9b3a2c", wain: "#7d2c22", cornice: "#b4573f", trim: GOLD, ceiling: "flat", walls: "red-gold", floor: "parquet" }),
  // The Grande Galerie: skylights and groups of columns (louvre.fr, "Italian
  // painting in perspective"; fr.wikipedia, "Grande Galerie du Louvre").
  "710": () => ({ wall: "#e6dccb", wain: "#cdbfa6", cornice: "#d9cdb6", trim: GOLD, ceiling: "skylight", walls: "columns", floor: "parquet" }),
  "712": () => ({ wall: "#e6dccb", wain: "#cdbfa6", cornice: "#d9cdb6", trim: GOLD, ceiling: "skylight", walls: "columns", floor: "parquet" }),
  // The Salon Carré: Duban's gilded stucco ceiling, the 1789 glass roof
  // (louvre.fr, "The Salon Carré"; fr.wikipedia, "Salon Carré").
  "708": () => ({ wall: "#d9cbb0", wain: "#bfae8c", cornice: "#d2bf98", trim: GOLD, ceiling: "gilt", walls: "panels", floor: "parquet" }),
  // The Galerie d'Apollon: gilded stucco, painted compartments and medallions
  // (louvre.fr, "Sun and Gold"; fr.wikipedia, "Galerie d'Apollon").
  "705": () => ({ wall: "#e3d2a8", wain: "#c9b07a", cornice: "#d8bf7f", trim: GOLD, ceiling: "gilt", walls: "gilt-panels", floor: "parquet" }),
  // The Salle des Caryatides: a stone barrel vault and Goujon's caryatids
  // (louvre.fr, "At the heart of the Renaissance palace"; fr.wikipedia).
  "348": () => ({ ...STONE, trim: STONE.cornice, ceiling: "vault", walls: "stone", floor: "stone", feature: "caryatids" }),
  // The Michelangelo Gallery: wide vault, large windows, coloured marble floor
  // (louvre.fr, "Three centuries of Italian sculpture").
  "403": () => ({ ...STONE, trim: STONE.cornice, ceiling: "vault", walls: "panels", floor: "marble", feature: "windows" }),
  // The Daru staircase, with the Winged Victory on its landing (louvre.fr,
  // "A stairway to Victory").
  "703": () => ({ ...STONE, trim: STONE.cornice, ceiling: "flat", walls: "stone", floor: "stone", feature: "stair" }),
  // The Cour Marly and Cour Puget: courtyards under a glass roof (louvre.fr,
  // "Shining new light on sculpture"; The Christian Science Monitor, 17 Nov 1993).
  "102": () => ({ ...STONE, trim: STONE.cornice, ceiling: "glass", walls: "stone", floor: "stone" }),
  "105": () => ({ ...STONE, trim: STONE.cornice, ceiling: "glass", walls: "stone", floor: "stone" }),
  // The Cour Khorsabad: Sargon II's palace in stone (louvre.fr, "The Palace of Sargon II").
  "229": () => ({ wall: "#d8ccb4", wain: "#bfae8f", cornice: "#cbbd9f", trim: "#cbbd9f", ceiling: "flat", walls: "stone", floor: "stone" }),
};

const LOUVRE = "https://www.louvre.fr/en/explore/the-palace";

const NOTES: Record<string, PlaqueNote> = {
  "348": {
    text: "Jean Goujon carved the four caryatids that hold up the musicians' gallery, in 1550.",
    sources: [`${LOUVRE}/at-the-heart-of-the-renaissance-palace`, "https://fr.wikipedia.org/wiki/Salle_des_Caryatides"],
  },
  "710": {
    text: "Built from 1595 under Henri IV to join the Louvre to the Tuileries palace; skylights light the paintings from above.",
    sources: [
      `${LOUVRE}/italian-painting-in-perspective`,
      "https://en.wikipedia.org/wiki/Louvre_Palace",
      "https://fr.wikipedia.org/wiki/Grande_Galerie_du_Louvre",
    ],
  },
  "711": {
    text: "Since 2005 the Mona Lisa has hung here in a protective glass case.",
    sources: [`${LOUVRE}/from-the-mona-lisa-to-the-wedding-feast-at-cana`, "https://fr.wikipedia.org/wiki/La_Joconde"],
  },
  "708": {
    text: "A glass roof added in 1789 made it one of the first art rooms lit from above.",
    sources: [`${LOUVRE}/the-salon-carre`, "https://fr.wikipedia.org/wiki/Salon_Carr%C3%A9"],
  },
  "705": {
    text: "Rebuilt after a fire in 1661; Charles Le Brun designed its decoration.",
    sources: [`${LOUVRE}/sun-and-gold`, "https://fr.wikipedia.org/wiki/Galerie_d%27Apollon"],
  },
  "703": {
    text: "A grand staircase built by Hector Lefuel for Napoleon III's new Louvre.",
    sources: [`${LOUVRE}/a-stairway-to-victory`, "https://en.wikipedia.org/wiki/Napoleon_III%27s_Louvre_expansion"],
  },
  "102": {
    text: "Open courtyards roofed in glass for sculpture by I. M. Pei and Michel Macary; opened in 1993.",
    sources: [`${LOUVRE}/shining-new-light-on-sculpture`, "https://www.csmonitor.com/1993/1117/17161.html"],
  },
};
NOTES["712"] = NOTES["710"];
NOTES["105"] = NOTES["102"];

export const louvreStyle: GalleryStyle = {
  look(key, index) {
    if (key === "off") return { wall: "#e6e1d8", wain: "#cfc7b9", cornice: "#d9d2c6", trim: "#d9d2c6", ceiling: "flat", walls: "panels", floor: "parquet" };
    return NAMED[key]?.(index) ?? palace(index);
  },
  hall: { wall: "#e6e1d8", wain: "#cfc7b9", cornice: "#d9d2c6", trim: GOLD, ceiling: "skylight", walls: "panels", floor: "parquet" },
  note: (key) => NOTES[key] ?? null,
};
