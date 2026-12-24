// The artist index's data, content/artists.json (PRODUCT.md "Artist index"):
// one entry per named maker across every museum's catalogue, with the painted
// head we drew for them and the real portrait it was drawn from. A work
// belongs to an artist when the artist's name appears in the work's catalogue
// "artist" line, so the catalogues stay as they are and a new museum's works
// join the index on their own.
// Keep this file free of runtime imports so Node can run it directly.

export const LIKENESSES = ["documented", "imagined"] as const;
/** "documented": the head follows a real portrait. "imagined": no reliable likeness, drawn in the dress of the time and labelled so. */
export type Likeness = (typeof LIKENESSES)[number];

export type ArtistPortrait = {
  /** "Self-Portrait", "Portrait of Théodore Géricault". */
  title: string;
  /** Who made it ("Self-portrait" needs no by). */
  by?: string;
  /** "TBD" when the records disagree or don't say. */
  date: string;
  /** Where it is now; "TBD" for a photograph whose print isn't located. */
  collection: string;
  /** Its Wikimedia Commons file page, where author and licence can be checked. */
  commons: string;
  /** "Public domain", "CC0", "CC BY-SA 4.0". */
  licence: string;
  /** Credit line for CC BY / BY-SA photos. */
  credit?: string;
  /** The image under public/ (no basePath), e.g. "artists/caravaggio.jpg"; null until it's downloaded and checked. */
  file: string | null;
  /** Made after the artist's lifetime (Vasari's woodcuts, a traditional face): the index says so. */
  posthumous?: boolean;
  /** Scholars aren't sure it shows the artist (a figure taken for a self-portrait): the index says "possibly". */
  uncertain?: boolean;
};

export type Artist = {
  /** Slug; also the route /<museum>/artists/<id>/. The head's avatar id where there is one. */
  id: string;
  name: string;
  /** The name as it appears in the catalogues' artist lines; matched as whole words, ignoring text in brackets. */
  match: string[];
  /** Avatar id of the painted head (src/lib/avatar-ids.ts), or null while it isn't drawn. */
  head: string | null;
  /** Set when there is a head. */
  likeness: Likeness | null;
  /** The real portrait the head is drawn from; null for an imagined head or until it's added. */
  portrait: ArtistPortrait | null;
};

export type ArtistFile = { artists: Artist[] };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const KEYS = new Set(["id", "name", "match", "head", "likeness", "portrait"]);
const PORTRAIT_KEYS = new Set(["title", "by", "date", "collection", "commons", "licence", "credit", "file", "posthumous", "uncertain"]);
const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The catalogue line with bracketed notes removed: "Titian (long attributed to Giorgione)" is Titian's. */
function maker(line: string): string {
  return line.replace(/\([^)]*\)/g, " ");
}

/** Ids of the artists named in a work's catalogue artist line, in file order. */
export function artistsOf(line: string, artists: Artist[]): string[] {
  const text = maker(line);
  return artists
    .filter((a) => a.match.some((m) => new RegExp(`(?<![\\p{L}\\-])${escape(m)}(?![\\p{L}\\-])`, "u").test(text)))
    .map((a) => a.id);
}

/**
 * Checks the file. `avatarIds` are the drawn heads; `fileExists` tells whether
 * a path under public/ exists, so this file needs no fs import.
 */
export function validateArtists(
  data: unknown,
  file: string,
  avatarIds: readonly string[],
  fileExists: (p: string) => boolean,
): { errors: string[]; warnings: string[]; artists: Artist[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const err = (m: string) => errors.push(`${file}: ${m}`);
  if (!data || typeof data !== "object" || !Array.isArray((data as ArtistFile).artists)) {
    err("needs an artists array");
    return { errors, warnings, artists: [] };
  }
  const list = (data as ArtistFile).artists;
  const ids = new Set<string>();
  const heads = new Set<string>();
  list.forEach((a, i) => {
    const at = `artists[${i}]${a && isText(a.id) ? ` (${a.id})` : ""}`;
    if (!a || typeof a !== "object") return err(`${at}: must be an object`);
    for (const k of Object.keys(a)) if (!KEYS.has(k)) err(`${at}: unknown key "${k}"`);
    for (const k of KEYS) if (!(k in a)) err(`${at}: missing "${k}"`);
    if (!isText(a.id) || !SLUG.test(a.id)) err(`${at}: id must be a lowercase slug`);
    else if (ids.has(a.id)) err(`${at}: duplicate id`);
    else ids.add(a.id);
    if (!isText(a.name)) err(`${at}: name must be text`);
    if (!Array.isArray(a.match) || !a.match.length || !a.match.every(isText)) err(`${at}: match must list the name as the catalogues write it`);
    if (a.head !== null) {
      if (!isText(a.head) || !avatarIds.includes(a.head)) err(`${at}: head "${a.head}" has no drawing (src/lib/avatar-ids.ts)`);
      else if (a.head === "guide") err(`${at}: Lesly is the guide, not an artist's head`);
      else if (heads.has(a.head)) err(`${at}: head "${a.head}" is used twice`);
      else heads.add(a.head);
      if (!LIKENESSES.includes(a.likeness as Likeness)) err(`${at}: a head needs likeness "documented" or "imagined"`);
    } else if (a.likeness !== null) err(`${at}: likeness is set only with a head`);
    if (a.likeness === "imagined" && a.portrait !== null) err(`${at}: an imagined head has no real portrait`);
    const p = a.portrait;
    if (p !== null) {
      if (!p || typeof p !== "object") return err(`${at}: portrait must be an object or null`);
      for (const k of Object.keys(p)) if (!PORTRAIT_KEYS.has(k)) err(`${at}: portrait has unknown key "${k}"`);
      for (const k of ["title", "date", "collection", "licence"] as const) if (!isText(p[k])) err(`${at}: portrait needs ${k}`);
      if (!isText(p.commons) || !p.commons.startsWith("https://commons.wikimedia.org/wiki/File:")) err(`${at}: portrait.commons must be a Commons file page`);
      if (isText(p.licence) && /^CC BY/.test(p.licence) && !isText(p.credit)) err(`${at}: a ${p.licence} portrait needs its credit`);
      if (p.file !== null) {
        if (!isText(p.file) || !/^artists\/[a-z0-9-]+\.(jpg|png)$/.test(p.file)) err(`${at}: portrait.file must be artists/<id>.jpg or null`);
        else if (!fileExists(p.file)) err(`${at}: public/${p.file} is missing`);
      }
      if (p.posthumous !== undefined && typeof p.posthumous !== "boolean") err(`${at}: posthumous must be true or false`);
      if (p.uncertain !== undefined && typeof p.uncertain !== "boolean") err(`${at}: uncertain must be true or false`);
    }
  });
  return { errors, warnings, artists: list };
}
