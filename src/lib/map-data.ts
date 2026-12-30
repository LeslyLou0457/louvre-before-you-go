// Build-time data for the map and the wing pages (PRODUCT.md "The map" and
// "Structure and navigation": Map, Wing). Everything is derived from the
// museum's catalogue through the book; nothing is typed by hand except each
// museum's few map words below. The Louvre's map has three wings; the NGA's
// has two buildings ("05 · Five museums").
//
// The map shows works on view, as the chapter pages define it ("Order"): a
// work with a place in the museum whose display is on-display, restricted or
// not yet confirmed. Works not on view and the appendix stay in Contents and
// in their chapters; the map is never the only way in.

import { buildLouvreMap, WING_NAMES, type MapDrawing, type WingName } from "@/doodles/map";
import { buildMomaMap, MOMA_BUILDINGS } from "@/doodles/map-moma";
import { buildNgaMap, NGA_BUILDINGS } from "@/doodles/map-nga";
import { buildBmMap, BM_BUILDINGS } from "@/doodles/map-bm";
import { buildMetMap, MET_BUILDINGS } from "@/doodles/map-met";
import { buildRijksMap, RIJKS_BUILDINGS } from "@/doodles/map-rijks";
import { buildVgmMap, VGM_BUILDINGS } from "@/doodles/map-vgm";
import { buildPalaceMap, PALACE_PARTS } from "@/doodles/map-palace";
import { buildUffiziMap, UFFIZI_BUILDINGS } from "@/doodles/map-uffizi";
import { floorLabel, hangsInRoom } from "./book";
import { getBook, type BookChapter, type BookWork } from "./catalogue";
import type { WingId } from "./types";
import { roomSpan } from "./validate-modules";

export type MapChapterRow = {
  id: string;
  title: string;
  /** Works of this chapter on this floor of this wing. */
  here: number;
  /** "Room 703", "Rooms 700–702", "Galleries 1–7", or a place with no number. */
  rooms: string;
  /** "Sully, Floor 0", "West Building, Ground Floor", for the chapter's works on view elsewhere. */
  also: string[];
};

export type MapFloor = {
  floor: number;
  /** "Floor 1" at the Louvre, "Main Floor" at the NGA. */
  label: string;
  /** "level-1", "level-0", "level-minus-1": the floor's #anchor on the wing page. */
  anchor: string;
  works: number;
  /** Lowest to highest room number on this floor, or "". */
  rooms: string;
  chapters: MapChapterRow[];
};

export type MapWing = {
  id: WingId;
  /** As in the drawing's data-w: "Denon", "West Building". */
  name: string;
  /** In headings and back links: "Denon wing", "West Building". */
  fullName: string;
  /** "Floors −1, 0, 1" or "Ground Floor, Main Floor", bottom first. */
  floorsText: string;
  /** Top floor first, like a cross-section of the building. Floors with no work on view are left out. */
  floors: MapFloor[];
  chapters: number;
  works: number;
  /** "Denon wing: 6 chapters, 30 works on view, floors −1 to 1". */
  ariaLabel: string;
};

/** A museum's few map words. */
export type MapWords = {
  /** "Three wings", "Two buildings". */
  heading: string;
  /** "wing", "building". */
  unit: string;
  /** Where every visit starts, where the pin is: "the Pyramid". */
  start: string;
  /** The drawing's spoken name. */
  aria: string;
  /** Whether floors have names (wider floor buttons). */
  namedFloors: boolean;
  /** Works in the book (100, or fewer for a small museum). */
  total: number;
  /** "Room", "Gallery": for the note under the floors. */
  roomWord: string;
};

export type MapData = {
  words: MapWords;
  drawing: MapDrawing;
  wings: MapWing[];
  /** The chapters, for each row's progress dots. */
  chapters: BookChapter[];
  /** Works of the 100 that are not on the map. */
  offMap: number;
};

/** Museums with a map drawing, and their words. */
const WORDS: Record<string, Omit<MapWords, "namedFloors" | "roomWord" | "total">> = {
  louvre: { heading: "Three wings", unit: "wing", start: "the Pyramid", aria: "Schematic map of the Louvre's three wings. Each wing is a button." },
  nga: {
    heading: "Two buildings",
    unit: "building",
    start: "the Rotunda",
    aria: "Schematic map of the National Gallery's two buildings on the National Mall. Each building is a button.",
  },
  uffizi: {
    heading: "A U by the Arno",
    unit: "building",
    start: "the Grand Ducal Staircase",
    aria: "Schematic map of the Uffizi, a long U-shaped building between the Piazza della Signoria and the Arno. The building is a button.",
  },
  "palace-museum": {
    heading: "Three parts of one palace",
    unit: "part",
    start: "the Meridian Gate",
    aria: "Schematic map of the Palace Museum: the walled palace with its moat, the Outer Court in the south, the Inner Court behind it and the Palace of Tranquil Longevity in the north-east. Each part is a button.",
  },
  moma: {
    heading: "One walk through time, top to bottom",
    unit: "building",
    start: "the lobby on 53rd Street",
    aria: "Schematic cut through MoMA from West 53rd Street: six floors, the collection on floors 5, 4 and 2 by period, the Sculpture Garden beside the ground floor. The building is a button.",
  },
  met: {
    heading: "Two buildings, three floors on Fifth Avenue",
    unit: "building",
    start: "the Great Hall, up the Fifth Avenue steps",
    aria: "Schematic cut through The Met Fifth Avenue on the edge of Central Park: floors G, 1 and 2 behind the front with its three arches, with Egypt, Greece and Rome and arms and armor on floor 1, paintings, Asia and Islamic art on floor 2, and the Lehman galleries on floor G; The Met Cloisters stands apart, uptown in Fort Tryon Park. Each building is a button.",
  },
  "british-museum": {
    heading: "One building, three floors round the Great Court",
    unit: "building",
    start: "the main entrance on Great Russell Street",
    aria: "Schematic cut through the British Museum from Great Russell Street: the upper floors with Egypt, the Middle East, Britain and Europe and Japan; the ground floor with Egypt's sculpture, the Assyrian reliefs, Greece and Rome and Asia; the lower floor with Africa; the portico's pediment and the Great Court's glass roof on top. The building is a button.",
  },
  rijksmuseum: {
    heading: "Four floors through time, and a pavilion",
    unit: "building",
    start: "the entrance in the passage",
    aria: "Schematic cut through the Rijksmuseum: the main building's four floors under its two towers, art before 1600 on floor 0, 1700 to 1900 on floor 1, 1600 to 1700 on floor 2 and 1900 to 2000 on floor 3, and the Asian Pavilion beside it. Each building is a button.",
  },
  "van-gogh-museum": {
    heading: "Four floors, one life",
    unit: "building",
    start: "the glass entrance hall",
    aria: "Schematic cut through the Van Gogh Museum's Rietveld building: self-portraits on floor 0; the Netherlands, Paris and Arles on floor 1; drawing, technique and friends on floor 2; Saint-Rémy and Auvers on floor 3; the glass entrance hall and the oval exhibition wing beside it. The building is a button.",
  },
};

/** The museums whose map is drawn, for the map pages. */
export function mappedMuseums(): string[] {
  return Object.keys(WORDS);
}

export function floorAnchor(floor: number): string {
  return floor < 0 ? `level-minus-${-floor}` : `level-${floor}`;
}

function roomsText(works: BookWork[], word: { one: string; many: string }): string {
  const r = roomSpan(works.flatMap((w) => (w.location?.room ? [w.location.room] : [])));
  if (r) return `${r.includes("–") ? word.many : word.one} ${r}`;
  return works.find((w) => w.location?.place)?.location?.place ?? "";
}

const cache = new Map<string, MapData>();

/** One museum's map (the Louvre by default); only the museums in WORDS have one. */
export function getMapData(museum = "louvre"): MapData {
  const hit = cache.get(museum);
  if (hit) return hit;
  const book = getBook(museum);
  const words0 = WORDS[museum];
  if (!words0) throw new Error(`No map drawing for ${museum}`);
  const chapters = book.chapters.filter((c) => !c.appendix);
  const onMap = chapters.flatMap((c) => c.works.filter((w) => hangsInRoom(w, book.hangOffView)).map((w) => ({ w, chapter: c })));

  const wings: MapWing[] = book.wings.map((wing) => {
    const name = wing.name;
    const fullName = words0.unit === "wing" ? `${name} wing` : name;
    const mine = onMap.filter((x) => x.w.location!.wing === wing.id);
    const floorNums = [...new Set(mine.map((x) => x.w.location!.floor))].sort((a, b) => b - a);
    const floors: MapFloor[] = floorNums.map((floor) => {
      const here = mine.filter((x) => x.w.location!.floor === floor);
      const ids = [...new Set(here.map((x) => x.chapter.id))].sort();
      return {
        floor,
        label: here[0].w.location!.floorName,
        anchor: floorAnchor(floor),
        works: here.length,
        rooms: roomSpan(here.flatMap((x) => (x.w.location!.room ? [x.w.location!.room] : []))),
        chapters: ids.map((id) => {
          const chapter = chapters.find((c) => c.id === id)!;
          const works = here.filter((x) => x.chapter.id === id).map((x) => x.w);
          const elsewhere = onMap.filter((x) => x.chapter.id === id && !(x.w.location!.wing === wing.id && x.w.location!.floor === floor));
          const also = [...new Set(elsewhere.map((x) => `${x.w.location!.wingName}, ${x.w.location!.floorName}`))];
          return { id, title: chapter.title, here: works.length, rooms: roomsText(works, book.roomWord), also };
        }),
      };
    });
    const nChapters = new Set(mine.map((x) => x.chapter.id)).size;
    const lo = Math.min(...floorNums), hi = Math.max(...floorNums);
    const named = floors.some((f) => !/^Floor /.test(f.label));
    return {
      id: wing.id,
      name,
      fullName,
      floorsText: named ? [...floors].reverse().map((f) => f.label).join(", ") : `Floors ${[...floors].reverse().map((f) => f.label.replace(/^Floor /, "")).join(", ")}`,
      floors,
      chapters: nChapters,
      works: mine.length,
      ariaLabel: named
        ? `${fullName}: ${nChapters} chapter${nChapters > 1 ? "s" : ""}, ${mine.length} works on view, ${[...floors].reverse().map((f) => f.label).join(", ")}`
        : `${fullName}: ${nChapters} chapters, ${mine.length} works on view, floors ${floorLabel(lo)} to ${floorLabel(hi)}`,
    };
  });

  const names: readonly string[] =
    museum === "louvre" ? WING_NAMES : museum === "uffizi" ? UFFIZI_BUILDINGS : museum === "palace-museum" ? PALACE_PARTS : museum === "moma" ? MOMA_BUILDINGS : museum === "rijksmuseum" ? RIJKS_BUILDINGS : museum === "van-gogh-museum" ? VGM_BUILDINGS : museum === "met" ? MET_BUILDINGS : museum === "british-museum" ? BM_BUILDINGS : NGA_BUILDINGS;
  const text = Object.fromEntries(
    names.map((n) => {
      const w = wings.find((x) => x.name === n)!;
      const lo = Math.min(...w.floors.map((f) => f.floor)), hi = Math.max(...w.floors.map((f) => f.floor));
      const levels = museum === "louvre" || museum === "moma" || (museum === "rijksmuseum" && n === "Main building") || museum === "van-gogh-museum" ? `Floors ${floorLabel(lo)} to ${floorLabel(hi)}` : [...w.floors].reverse().map((f) => f.label).join(" · ");
      return [n, { ariaLabel: w.ariaLabel, levels }];
    }),
  );

  const data: MapData = {
    words: { ...words0, namedFloors: wings.some((w) => w.floors.some((f) => !/^Floor /.test(f.label))), roomWord: book.roomWord.one, total: book.chapters.reduce((n, c) => n + c.works.length, 0) },
    drawing:
      museum === "louvre"
        ? buildLouvreMap(text as Record<WingName, { ariaLabel: string; levels: string }>)
        : museum === "uffizi"
          ? buildUffiziMap(text)
          : museum === "palace-museum"
            ? buildPalaceMap(text)
            : museum === "moma"
              ? buildMomaMap(text)
              : museum === "rijksmuseum"
                ? buildRijksMap(text)
                : museum === "van-gogh-museum"
                  ? buildVgmMap(text)
                  : museum === "met"
                    ? buildMetMap(text)
                    : museum === "british-museum"
                      ? buildBmMap(text)
                      : buildNgaMap(text),
    wings,
    chapters,
    offMap: book.chapters.reduce((n, c) => n + c.works.length, 0) - onMap.length,
  };
  cache.set(museum, data);
  return data;
}
