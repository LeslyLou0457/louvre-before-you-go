// Build-time data for the artist index (PRODUCT.md "Artist index"): each
// museum's named artists, joined to their works among its 100 and to the
// levels they speak in. Runs only on the server during `next build`.

import fs from "node:fs";
import path from "node:path";
import { AVATAR_IDS } from "./avatar-ids";
import { artistsOf, validateArtists, type Artist } from "./artists";
import { getBook, type BookWork } from "./catalogue";
import { getLevels } from "./content";

export type IndexWork = { work: BookWork; chapterId: string };

export type IndexArtist = Artist & {
  /** Their works among the museum's 100, in book order. */
  works: IndexWork[];
  /** Levels about someone else's work where they speak too. */
  speaksIn: IndexWork[];
};

let all: Artist[] | null = null;

export function getArtists(): Artist[] {
  if (all) return all;
  const file = path.join(process.cwd(), "content", "artists.json");
  const data: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
  const pub = path.join(process.cwd(), "public");
  const report = validateArtists(data, "artists.json", AVATAR_IDS, (p) => fs.existsSync(path.join(pub, p)));
  if (report.errors.length) throw new Error(`Artist problems (run \`npm run check-content\`):\n${report.errors.join("\n")}`);
  all = report.artists;
  return all;
}

const cache = new Map<string, IndexArtist[]>();

/** The museum's artists with at least one work or one speaking part there, most works first, then by name. */
export function getArtistIndex(museum: string): IndexArtist[] {
  const hit = cache.get(museum);
  if (hit) return hit;
  const artists = getArtists();
  const book = getBook(museum);
  const works = new Map<string, IndexWork[]>();
  const speaks = new Map<string, IndexWork[]>();
  const byLevel = new Map<string, IndexWork>();
  for (const c of book.chapters) {
    for (const w of c.works) {
      const entry = { work: w, chapterId: c.id };
      if (w.level) byLevel.set(w.level.id, entry);
      for (const id of artistsOf(w.artist, artists)) works.set(id, [...(works.get(id) ?? []), entry]);
    }
  }
  // Heads that speak in a level whose work isn't theirs.
  const byHead = new Map(artists.filter((a) => a.head).map((a) => [a.head!, a.id]));
  for (const level of getLevels(museum)) {
    const entry = byLevel.get(level.lesson.id);
    if (!entry) continue;
    for (const s of Object.values(level.speakers)) {
      if (s.kind !== "artist") continue;
      const id = byHead.get(s.avatar);
      if (!id || works.get(id)?.some((x) => x.work.id === entry.work.id)) continue;
      const list = speaks.get(id) ?? [];
      if (!list.some((x) => x.work.id === entry.work.id)) speaks.set(id, [...list, entry]);
    }
  }
  const index = artists
    .map((a) => ({ ...a, works: works.get(a.id) ?? [], speaksIn: speaks.get(a.id) ?? [] }))
    .filter((a) => a.works.length || a.speaksIn.length)
    .sort((x, y) => y.works.length - x.works.length || x.name.localeCompare(y.name));
  cache.set(museum, index);
  return index;
}

/** Params for /<museum>/artists/<id>/. */
export function artistParams(museums: { museum: string }[]): { museum: string; id: string }[] {
  return museums.flatMap(({ museum }) => getArtistIndex(museum).map((a) => ({ museum, id: a.id })));
}
