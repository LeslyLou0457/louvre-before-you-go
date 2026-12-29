// Where a level was opened from, so finishing or leaving it goes back there
// (PRODUCT.md "Structure and navigation": "A level or round finished from a
// module returns to that module"). Carried in the URL as `?from=09`,
// `?from=beyond`, `?from=bonus` (the bonus page) or `?from=cover`, or a chapter's gallery walk as
// `?from=gallery-09` (a chapter origin that returns to the corridor), or an
// artist's page in the artist index as `?from=artist-caravaggio`; no `from` means the "Start here" trail,
// which is where every level opened before 0.6 returns. Nothing is stored.
// Client components only (reads window.location).

export type Origin =
  | { kind: "trail" }
  | { kind: "cover" }
  | { kind: "chapter"; id: string; gallery?: boolean }
  | { kind: "artist"; id: string };

const CHAPTER = /^(0[1-9]|1[0-5]|beyond|bonus)$/;
const GALLERY = /^gallery-(0[1-9]|1[0-5]|beyond)$/;
const ARTIST = /^artist-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

export const TRAIL: Origin = { kind: "trail" };

/** The origin named by a `from` value, or the trail when it names nothing we know. */
export function parseOrigin(from: string | null | undefined): Origin {
  if (from === "cover") return { kind: "cover" };
  if (from && CHAPTER.test(from)) return { kind: "chapter", id: from };
  const g = from ? GALLERY.exec(from) : null;
  if (g) return { kind: "chapter", id: g[1], gallery: true };
  const a = from ? ARTIST.exec(from) : null;
  if (a) return { kind: "artist", id: a[1] };
  return TRAIL;
}

export function readOrigin(): Origin {
  try {
    return parseOrigin(new URLSearchParams(window.location.search).get("from"));
  } catch {
    return TRAIL;
  }
}

/** The page to go back to, inside the museum whose path is `base` ("/louvre"). */
export function originHref(o: Origin, base: string): string {
  if (o.kind === "cover") return `${base}/`;
  if (o.kind === "artist") return `${base}/artists/${o.id}/`;
  if (o.kind === "chapter") return o.gallery ? `${base}/gallery/${o.id}/` : `${base}/chapter/${o.id}/`;
  return `${base}/start/`;
}

/** "Back to Chapter 09", "Back to the appendix", "Back to the cover", "Back to the gallery", "Back to the artist", "Back to the journey". */
export function originLabel(o: Origin): string {
  if (o.kind === "cover") return "Back to the cover";
  if (o.kind === "artist") return "Back to the artist";
  if (o.kind === "chapter" && o.gallery) return "Back to the gallery";
  if (o.kind === "chapter") return o.id === "beyond" ? "Back to the appendix" : o.id === "bonus" ? "Back to the bonus" : `Back to Chapter ${o.id}`;
  return "Back to the journey";
}

/** `?from=…` to append to a level link, or "" for the trail. */
export function originQuery(o: Origin): string {
  if (o.kind === "cover") return "?from=cover";
  if (o.kind === "artist") return `?from=artist-${o.id}`;
  if (o.kind === "chapter") return `?from=${o.gallery ? "gallery-" : ""}${o.id}`;
  return "";
}
