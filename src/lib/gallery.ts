// Build-time data for the gallery walk (PRODUCT.md "Gallery walk"): one 2D
// painted corridor per chapter, the works hung room by room in module order,
// works not on view at the end. Runs only on the server during `next build`.
//
// The Louvre's records give a work's room, never its place on the wall, so
// the hang is schematic: rooms are real, positions in them are not. Each photo
// keeps its own proportions, read from the JPEG file itself, so the corridor
// can size its frame without cropping or stretching the photo.

import fs from "node:fs";
import path from "node:path";
import { floorLabel, hangsInRoom } from "./book";
import { getBook, type BookChapter, type BookWork } from "./catalogue";

/** Paintings and drawings hang in frames; every other work stands on a plinth. */
export type HangKind = "frame" | "plinth";

export type GalleryWork = {
  work: BookWork;
  kind: HangKind;
  /** Pixel size of the level photo, when there is one. */
  photo: { w: number; h: number } | null;
};

export type GalleryRoom = {
  /** "711", a numberless place ("Gallery of Five Continents"), or "off" for the works not on view. */
  key: string;
  /** "Room 711", the place's own name, or "Not on view right now". */
  title: string;
  /** French room name from the record, when there is one. */
  roomName?: string;
  /** "Denon · Floor 1", or "" for the works not on view. */
  where: string;
  wing?: string;
  floor?: number;
  offView: boolean;
  works: GalleryWork[];
};

export type GalleryChapter = {
  chapter: Omit<BookChapter, "works">;
  rooms: GalleryRoom[];
  /** All works in corridor order, for the progress hook. */
  works: BookWork[];
};

/** Departments hung in frames: the Louvre's ("Paintings") and the NGA's classification ("Painting"). */
const FRAME_DEPARTMENTS = new Set(["Paintings", "Prints and Drawings", "Painting", "Calligraphy", "Photography", "Drawings & Prints"]);

/** Width and height from a baseline or progressive JPEG's SOF marker, or null if it can't be read. */
export function jpegSize(file: string): { w: number; h: number } | null {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC).
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

function toGalleryWork(w: BookWork): GalleryWork {
  const image = w.level?.image;
  return {
    work: w,
    // MoMA's "Painting & Sculpture" holds both: a work on canvas, board or paper hangs in a frame.
    kind: FRAME_DEPARTMENTS.has(w.department) || (w.department === "Painting & Sculpture" && / on /i.test(w.medium)) ? "frame" : "plinth",
    photo: image ? jpegSize(path.join(process.cwd(), "public", image)) : null,
  };
}

export function getGallery(id: string, museum = "louvre"): GalleryChapter | null {
  const c = getBook(museum).chapters.find((x) => x.id === id);
  if (!c) return null;
  const rooms: GalleryRoom[] = [];
  const hangs = (x: BookWork) => hangsInRoom(x, c.hangOffView);
  for (const w of c.works.filter(hangs)) {
    const l = w.location!;
    const key = l.room ?? l.place ?? "TBD";
    const last = rooms[rooms.length - 1];
    if (last && last.key === key) {
      last.works.push(toGalleryWork(w));
      continue;
    }
    rooms.push({
      key,
      title: l.roomLabel ?? key,
      ...(l.room && l.roomName ? { roomName: l.roomName } : {}),
      where: `${l.wingName} · ${l.floorName}`,
      wing: l.wing,
      floor: l.floor,
      offView: false,
      works: [toGalleryWork(w)],
    });
  }
  const off = c.works.filter((x) => !hangs(x));
  if (off.length) rooms.push({ key: "off", title: "Not on view right now", where: "", offView: true, works: off.map(toGalleryWork) });
  if (!rooms.some((r) => !r.offView)) return null;
  const { works: _works, ...chapter } = c;
  return { chapter, rooms, works: rooms.flatMap((r) => r.works.map((g) => g.work)) };
}

/** Chapters that have at least one work on view to walk past. */
export function galleryIds(museum = "louvre"): string[] {
  return getBook(museum)
    .chapters.map((c) => c.id)
    .filter((id) => getGallery(id, museum) !== null);
}

/**
 * One doorway in the cover's gallery hall: a chapter you can walk, with a real
 * photo glimpsed through the door (the first work on view with a photo).
 */
export type GalleryDoor = {
  id: string;
  /** "Chapter 09" or "Appendix". */
  name: string;
  /** "09", or "+" for the appendix. */
  number: string;
  title: string;
  wingsFloors: string;
  rooms: number;
  works: number;
  /** The first room's number or place, and where it is, for its look in the museum's style. */
  firstRoom: string;
  firstWhere: { wing?: string; floor?: number };
  glimpse: { src: string; w: number; h: number; title: string } | null;
};

/** Every walkable chapter as a doorway, in book order. */
export function galleryDoors(museum = "louvre"): GalleryDoor[] {
  return galleryIds(museum).map((id) => {
    const g = getGallery(id, museum)!;
    const c = g.chapter;
    const shown = g.rooms.filter((r) => !r.offView);
    const first = shown.flatMap((r) => r.works).find((x) => x.photo && x.work.level?.image);
    return {
      id,
      name: c.appendix ? "Appendix" : `Chapter ${c.id}`,
      number: c.number,
      title: c.title,
      wingsFloors: c.wingsFloors,
      rooms: shown.length,
      works: g.works.length,
      firstRoom: shown[0].key,
      firstWhere: { wing: shown[0].wing, floor: shown[0].floor },
      glimpse: first ? { src: first.work.level!.image!, w: first.photo!.w, h: first.photo!.h, title: first.work.title } : null,
    };
  });
}
