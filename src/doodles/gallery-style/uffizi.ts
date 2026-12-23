// The Uffizi's architecture for the gallery walk (PRODUCT.md "Gallery walk",
// "The museum's own architecture"; "05 · Five museums"), after the Uffizi
// mockup (23 Dec 2026): Florence's grey pietra serena and pale plaster, not
// Paris gilt or Washington marble.
//
// - The corridors (the Western Corridor here, and the passage that opens a
//   Second Floor chapter): painted grotesque ceilings in small bays, windows
//   on the courtyard, ancient marble busts and statues.
// - The Tribune (A16): an octagon with red walls, a scarlet dome set with
//   mother-of-pearl shells, and an inlaid marble floor.
// - The Niobe Room (A39): white and gold under a coffered ceiling, with the
//   ancient horse in the middle.
// - The painting rooms: pale plaster with grey stone trim; the First Floor's
//   rooms in deeper colours.
// - The courtyard loggia: grey columns and marble figures in niches, the
//   passage that opens a First Floor chapter.
// Colours and details beyond that are decoration only.
//
// Plaque notes are facts shown to players, so each has two independent
// sources (all uffizi.it pages count as one), listed with it; the excerpts
// are kept in the project files (museums/uffizi/research/sources/).

import type { GalleryStyle, Passage, PlaqueNote, RoomLook } from "./types";

const PLASTER = [
  { wall: "#efe7d6", wain: "#b9b2a3", cornice: "#a39c8c" },
  { wall: "#ece3d4", wain: "#b5ae9f", cornice: "#9d9686" },
  { wall: "#f1eadb", wain: "#bdb6a6", cornice: "#a8a191" },
];
/** The First Floor's rooms, in deeper wall colours; decoration only. */
const DEEP = [
  { wall: "#c9b8a0", wain: "#8f8474", cornice: "#9d9686" },
  { wall: "#a9b3a6", wain: "#7d8778", cornice: "#9d9686" },
  { wall: "#b7a0a0", wain: "#86716f", cornice: "#9d9686" },
];
const CORRIDOR: RoomLook = { wall: "#e6dcc6", wain: "#b9b2a3", cornice: "#9d9686", trim: "#9d9686", ceiling: "grotesque", walls: "plain", floor: "stone" };

const UFFIZI = "https://www.uffizi.it/en";
const EAST_CORRIDOR = `${UFFIZI}/artworks/il-corridoio-di-levante`;
const TRIBUNE_PAGE = `${UFFIZI}/artworks/the-tribune`;
const NIOBE_NEWS = `${UFFIZI}/news/il-nuovo-splendore-della-sala-della-niobe-degli-uffizi`;
const BAEDEKER = "https://archive.org/details/northernitalyi00karl"; // Baedeker, Northern Italy (1913), the Uffizi
const WIKI = "https://en.wikipedia.org/wiki/Uffizi";
const WIKI_TRIBUNE = "https://en.wikipedia.org/wiki/Tribuna_of_the_Uffizi";

const TRIBUNE_NOTE: PlaqueNote = {
  text: "An eight-sided room built by Bernardo Buontalenti for Grand Duke Francesco I de' Medici.",
  sources: [TRIBUNE_PAGE, WIKI_TRIBUNE, BAEDEKER],
};
const NIOBE_NOTE: PlaqueNote = {
  text: "This hall holds the ancient marble statues of Niobe and her children.",
  sources: [NIOBE_NEWS, BAEDEKER],
};

// Passages (23 Dec 2026, the coordinator's call while the product owner
// slept; listed for his review): a Second Floor chapter opens with a stretch
// of corridor, a First Floor chapter with the courtyard loggia. Schematic,
// like the whole hang: the plaque says what the place is, not that this
// chapter's route passes it.
const CORRIDOR_PASSAGE: Passage = {
  key: "corridor",
  title: "The corridors",
  where: "Second Floor",
  look: { ...CORRIDOR, feature: "corridor-statues" },
  note: {
    text: "The corridor ceilings are painted with grotesques, fanciful little figures; the first were painted in 1581.",
    sources: [EAST_CORRIDOR, BAEDEKER],
  },
};
const LOGGIA_PASSAGE: Passage = {
  key: "loggia",
  title: "The courtyard loggia",
  where: "Outside, under the portico",
  look: { wall: "#efe6d3", wain: "#9d9686", cornice: "#9d9686", trim: "#9d9686", ceiling: "flat", walls: "stone", floor: "stone", feature: "loggia" },
  note: {
    text: "The niches of the portico round the courtyard hold marble statues of famous people, set there in the 1800s.",
    sources: [BAEDEKER, WIKI],
  },
};

const isFirst = (key: string, floor?: number) => floor === 1 || /^[B-E]\d/.test(key);

export const uffiziStyle: GalleryStyle = {
  look(key, index, where) {
    if (key === "off") return { ...PLASTER[0], trim: PLASTER[0].cornice, ceiling: "flat", walls: "plain", floor: "stone" };
    if (key === "A16")
      return { wall: "#b23a33", wain: "#9a2e29", cornice: "#d9b45a", trim: "#d9b45a", ceiling: "lacquer", walls: "red-gold", floor: "inlaid", feature: "tribune" };
    if (key === "A39")
      return { wall: "#f6f2ea", wain: "#e8d9a8", cornice: "#efe8da", trim: "#c9a24a", ceiling: "vault", walls: "gilt-panels", floor: "marble", feature: "niobe" };
    if (key === "A24") return CORRIDOR;
    if (isFirst(key, where?.floor)) {
      const t = DEEP[index % DEEP.length];
      return { ...t, trim: t.cornice, ceiling: "flat", walls: "panels", floor: "stone" };
    }
    const t = PLASTER[index % PLASTER.length];
    return { ...t, trim: t.cornice, ceiling: "skylight", walls: "panels", floor: "stone" };
  },
  hall: { ...CORRIDOR },
  note(key) {
    if (key === "A16") return TRIBUNE_NOTE;
    if (key === "A39") return NIOBE_NOTE;
    return null;
  },
  passage(_chapterId, first) {
    return first?.floor === 1 ? LOGGIA_PASSAGE : CORRIDOR_PASSAGE;
  },
};
