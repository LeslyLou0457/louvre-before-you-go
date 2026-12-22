// Where a chapter was opened from, so its back arrow returns there
// (PRODUCT.md "Structure and navigation": "Back always returns to where the
// module was opened from"). The map's chapter rows add `?from=map-denon&floor=1`;
// anything else came from the contents. Client components only.

import type { Tab } from "@/components/TabBar";

export type ChapterOrigin = { href: string; label: string; tab: Tab };

export function fromContents(base: string): ChapterOrigin {
  return { href: `${base}/contents/`, label: "Back to contents", tab: "contents" };
}

/** Back-link names of the map's wings and buildings, by id. */
const PLACES: Record<string, string> = {
  denon: "the Denon wing",
  sully: "the Sully wing",
  richelieu: "the Richelieu wing",
  west: "the West Building",
  east: "the East Building",
};

/** `base` is the museum's path ("/louvre"). */
export function readChapterOrigin(base: string, fromArg?: string, floorArg?: string | null): ChapterOrigin {
  try {
    const q = new URLSearchParams(window.location.search);
    const from = fromArg ?? q.get("from") ?? "";
    const m = /^map-([a-z]+)$/.exec(from);
    if (m && !PLACES[m[1]]) return { href: `${base}/map/`, label: "Back to the map", tab: "map" };
    if (!m) {
      if (from === "map") return { href: `${base}/map/`, label: "Back to the map", tab: "map" };
      if (from === "cover") return { href: `${base}/`, label: "Back to the cover", tab: "cover" };
      return fromContents(base);
    }
    const floor = Number(floorArg !== undefined ? floorArg : q.get("floor"));
    const anchor = Number.isInteger(floor) && floor >= -1 && floor <= 2 ? `#${floor < 0 ? `level-minus-${-floor}` : `level-${floor}`}` : "";
    return { href: `${base}/map/${m[1]}/${anchor}`, label: `Back to ${PLACES[m[1]]}`, tab: "map" };
  } catch {
    return fromContents(base);
  }
}
