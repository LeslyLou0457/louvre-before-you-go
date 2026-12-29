// Build-time loading of the 0.6 catalogue, content/modules.json (PRODUCT.md
// "0.6 · Museum framework" and "Catalogue file"). Runs only on the server
// during `next build`, never in the browser.
//
// The pages get a "book": the 15 chapters and the appendix, each work joined
// to its level (when it has one) so a ready work can show its photo and link
// to the level. Order inside a chapter is the file's own module order, which
// the content check enforces; nothing here re-sorts it.

import fs from "node:fs";
import path from "node:path";
import { getRoundForLevel } from "./challenge";
import { getLevels, narratorOf } from "./content";
import type { Catalogue, CatalogueWork, DisplayStatus, Speaker, WingId } from "./types";
import { floorLabel, hangsInRoom } from "./book";
import { LOUVRE_RULES, roomSpan, validateCatalogue, type CatalogueRules } from "./validate-modules";
import { catalogueFile, getMuseum } from "./museum-registry";


/** What a work's row and label sheet need. Plain data, safe to pass to client components. */
export type BookWork = {
  id: string;
  title: string;
  titleFr?: string;
  artist: string;
  date: string;
  medium: string;
  department: string;
  inventory: string;
  location: {
    wing: WingId;
    wingName: string;
    floor: number;
    /** "Floor 1" at the Louvre, the museum's own name elsewhere ("Main Floor"). */
    floorName: string;
    room: string | null;
    /** "Room 711", "Gallery 6", or null when there is no number. */
    roomLabel: string | null;
    roomName?: string;
    place?: string;
  } | null;
  display: DisplayStatus;
  displayNote?: string;
  rowNote?: string;
  checkedOn: string;
  museumUrl: string | null;
  /** The work's level, when one exists. */
  level?: {
    id: string;
    /** Path under public/ (no basePath), or null when the photo file is missing. */
    image: string | null;
    questionCount: number;
    /** For checking a saved mid-level spot against the current content. */
    nodeIds: string[];
    /** The level's narrator, whose head shows on the work's row. */
    narrator?: Speaker;
  };
  /** The work's close-up round, when one exists; it opens once the level is met. */
  round?: {
    id: string;
    title: string;
    /** Rounds with a pool bigger than the round show new questions on replay. */
    poolSize: number;
    /** Questions in one play of the round. */
    roundSize: number;
    nodeIds: string[];
  };
};

export type BookChapter = {
  /** "01" … "15", or "beyond" for the appendix: also the route. */
  id: string;
  /** Shown big on the page: "09", or "+" for the appendix. */
  number: string;
  title: string;
  appendix: boolean;
  status: "open" | "rooms-closed";
  closedNote?: string;
  checkedOn?: string;
  /** One gentle line pointing to support (PRODUCT.md "His illness and death"). */
  careNote?: string;
  /** "Denon · Floor 1", "Denon · Floors −1, 0, 1; Sully · Floor 0", "West Building · Main Floor" (works on view only). */
  wingsFloors: string;
  /** Wing ids with a work placed in them, for the contents filter. */
  wings: WingId[];
  /** Lowest to highest numbered room ("710–712", "501"), or "" when there is none. */
  roomRange: string;
  /** roomRange with the museum's word: "Rooms 710–712", "Gallery 6", or "". */
  roomRangeLabel: string;
  /** The museum's registry hangOffView: off-view works with a location hang in their rooms. */
  hangOffView: boolean;
  works: BookWork[];
  /** Only on the bonus page: the museum next door that holds its works. */
  bonus?: BookBonusInfo;
};

/** PRODUCT.md "Bonus: a small museum next door". */
export type BookBonusInfo = {
  intro: string;
  venue: { name: string; callName: string; city: string; place: string; url: string };
  /** Chapter ids whose page points to the bonus page. */
  linkFrom: string[];
};

export type Book = {
  /** What the museum calls a room ("Room"/"Rooms", "Gallery"/"Galleries"). */
  roomWord: { one: string; many: string };
  wings: { id: WingId; name: string }[];
  /** The museum's registry hangOffView (see BookChapter). */
  hangOffView: boolean;
  chapters: BookChapter[];
  /**
   * The bonus page ("bonus", shown as "★"), or null. Kept out of `chapters` on
   * purpose: its works are not in the museum's 100, its counts, map or gallery walk.
   */
  bonus: BookChapter | null;
};

const cache = new Map<string, Book>();

/** One museum's book (the Louvre by default). */
/** How many works the museum's book holds: 100 for most museums, fewer for a small one (the Van Gogh Museum's 47). */
export function bookTotal(museum = "louvre"): number {
  return getBook(museum).chapters.reduce((n, c) => n + c.works.length, 0);
}

export function getBook(museum = "louvre"): Book {
  const hit = cache.get(museum);
  if (hit) return hit;

  const levels = getLevels(museum);
  const file = catalogueFile(museum);
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as Catalogue;
  const reg = getMuseum(museum);
  const rules: CatalogueRules =
    museum === "louvre" ? LOUVRE_RULES : { moduleCount: null, appendixRequired: false, urlPrefix: reg.recordUrlPrefix ?? "https://" };
  const { errors } = validateCatalogue(data, path.relative(path.join(process.cwd(), "content"), file), new Map(levels.map((l) => [l.lesson.id, l.artwork.id])), new Date(), rules);
  if (errors.length) {
    throw new Error(`Catalogue problems (run \`npm run check-content\`):\n${errors.join("\n")}`);
  }

  const wingName = new Map(data.wings.map((w) => [w.id, w.name]));
  const roomWord = data.roomWord ?? { one: "Room", many: "Rooms" };
  const floorName = (wing: string, floor: number): string =>
    data.wings.find((w) => w.id === wing)?.floorNames?.[String(floor)] ?? `Floor ${floorLabel(floor)}`;
  const floorNamed = data.wings.some((w) => w.floorNames);
  const hangOffView = reg.hangOffView === true;

  const toWork = (w: CatalogueWork): BookWork => {
    const level = w.levelId ? levels.find((l) => l.lesson.id === w.levelId) : undefined;
    const round = level ? getRoundForLevel(level.lesson.id, museum) : undefined;
    return {
      id: w.id,
      title: w.title,
      ...(w.titleFr ? { titleFr: w.titleFr } : {}),
      artist: w.artist,
      date: w.date,
      medium: w.medium,
      department: w.department,
      inventory: w.inventory,
      location: w.location
        ? {
            wing: w.location.wing,
            wingName: wingName.get(w.location.wing) ?? w.location.wing,
            floor: w.location.floor,
            floorName: floorName(w.location.wing, w.location.floor),
            room: w.location.room,
            roomLabel: w.location.room ? `${roomWord.one} ${w.location.room}` : null,
            ...(w.location.roomName ? { roomName: w.location.roomName } : {}),
            ...(w.location.place ? { place: w.location.place } : {}),
          }
        : null,
      display: w.display,
      ...(w.displayNote ? { displayNote: w.displayNote } : {}),
      ...(w.rowNote ? { rowNote: w.rowNote } : {}),
      checkedOn: w.checkedOn,
      museumUrl: w.museumUrl,
      ...(level
        ? {
            level: {
              id: level.lesson.id,
              image: level.imageAvailable ? level.artwork.image : null,
              questionCount: level.questionCount,
              nodeIds: Object.keys(level.lesson.nodes),
              ...(narratorOf(level) ? { narrator: narratorOf(level) } : {}),
            },
          }
        : {}),
      ...(round
        ? {
            round: {
              id: round.lesson.id,
              title: round.lesson.title,
              poolSize: round.lesson.pool.length,
              roundSize: Math.min(round.lesson.roundSize, round.lesson.pool.length),
              nodeIds: Object.keys(round.lesson.nodes),
            },
          }
        : {}),
    };
  };

  const chapter = (
    m: { id: string; title: string; status?: "open" | "rooms-closed"; closedNote?: string; checkedOn?: string; careNote?: string; works: CatalogueWork[] },
    appendix: boolean,
  ): BookChapter => {
    const works = m.works.map(toWork);
    const range = roomRange(works);
    return {
      id: m.id,
      number: appendix ? "+" : m.id === "bonus" ? "★" : m.id,
      title: m.title,
      appendix,
      status: m.status ?? "open",
      ...(m.closedNote ? { closedNote: m.closedNote } : {}),
      ...(m.checkedOn ? { checkedOn: m.checkedOn } : {}),
      ...(m.careNote ? { careNote: m.careNote } : {}),
      wingsFloors: wingsFloors(works, floorNamed, hangOffView),
      wings: [...new Set(works.flatMap((w) => (w.location ? [w.location.wing] : [])))],
      roomRange: range,
      roomRangeLabel: range ? `${range.includes("–") ? roomWord.many : roomWord.one} ${range}` : "",
      hangOffView,
      works,
    };
  };

  const book: Book = {
    roomWord,
    wings: data.wings.map((w) => ({ id: w.id, name: w.name })),
    hangOffView,
    chapters: [...data.modules.map((m) => chapter(m, false)), ...(data.appendix ? [chapter(data.appendix, true)] : [])],
    bonus: data.bonus
      ? {
          ...chapter(data.bonus, false),
          bonus: {
            intro: data.bonus.intro,
            venue: {
              name: data.bonus.venue.name,
              callName: data.bonus.venue.callName,
              city: data.bonus.venue.city,
              place: data.bonus.venue.place,
              url: data.bonus.venue.url,
            },
            linkFrom: data.bonus.linkFrom,
          },
        }
      : null,
  };
  cache.set(museum, book);
  return book;
}

/** A chapter, the appendix ("beyond") or the bonus page ("bonus"). */
export function getChapter(id: string, museum = "louvre"): BookChapter | undefined {
  const book = getBook(museum);
  return id === "bonus" ? (book.bonus ?? undefined) : book.chapters.find((c) => c.id === id);
}

/** The chapter and the bonus page, for pages that list every place a level can sit. */
export function allChapters(museum = "louvre"): BookChapter[] {
  const book = getBook(museum);
  return [...book.chapters, ...(book.bonus ? [book.bonus] : [])];
}

/** The chapter holding a work, and the next work after it (in module order) that has a level. */
export function nextInChapter(workId: string, museum = "louvre"): { chapterId: string; next?: BookWork } | undefined {
  for (const c of allChapters(museum)) {
    const i = c.works.findIndex((w) => w.id === workId);
    if (i >= 0) return { chapterId: c.id, next: c.works.slice(i + 1).find((w) => w.level) };
  }
  return undefined;
}

/**
 * Wings in order of first appearance in the chapter, each with its floors, low
 * to high: "Denon · Floors 0, 1", or with named floors "West Building · Ground Floor, Main Floor".
 */
function wingsFloors(works: BookWork[], named: boolean, hangOffView: boolean): string {
  const byWing = new Map<string, Map<number, string>>();
  for (const w of works) {
    if (!hangsInRoom(w, hangOffView) || !w.location) continue;
    const floors = byWing.get(w.location.wingName) ?? new Map<number, string>();
    floors.set(w.location.floor, w.location.floorName);
    byWing.set(w.location.wingName, floors);
  }
  return [...byWing]
    .map(([name, floors]) => {
      const sorted = [...floors].sort((a, b) => a[0] - b[0]);
      if (named) return `${name} · ${sorted.map(([, n]) => n).join(", ")}`;
      const list = sorted.map(([f]) => floorLabel(f));
      return `${name} · ${list.length > 1 ? "Floors" : "Floor"} ${list.join(", ")}`;
    })
    .join("; ");
}

function roomRange(works: BookWork[]): string {
  return roomSpan(works.flatMap((w) => (w.location?.room ? [w.location.room] : [])));
}

/** The "Start here" five as Lulu names them: each work's title and room label, in trail order. */
export function trailStops(museum: string, levelIds: string[]): { title: string; where: string | null }[] {
  const works = getBook(museum).chapters.flatMap((c) => c.works);
  return levelIds.map((id) => {
    const w = works.find((x) => x.level?.id === id);
    return { title: w?.title ?? "", where: w?.location?.roomLabel ?? null };
  });
}
