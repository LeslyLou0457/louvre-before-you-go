// The gallery walk's architecture, one style per museum (PRODUCT.md "Gallery
// walk", "The museum's own architecture"), keyed by the `architecture` id of
// each museum in content/museums.json. A new museum adds its style file and
// one line here.

import { bmStyle } from "./british-museum";
import { louvreStyle } from "./louvre";
import { metStyle } from "./met";
import { momaStyle } from "./moma";
import { ngaStyle } from "./nga";
import { palaceStyle } from "./palace";
import { rijksStyle } from "./rijksmuseum";
import { uffiziStyle } from "./uffizi";
import { vgmStyle } from "./vgm";
import type { GalleryStyle } from "./types";

const STYLES: Record<string, GalleryStyle> = { "louvre-palace": louvreStyle, "nga-classical": ngaStyle, "uffizi-corridor": uffiziStyle, "palace-museum-halls": palaceStyle, "moma-modernist": momaStyle, "rijksmuseum-cuypers": rijksStyle, "vgm-rietveld": vgmStyle, "met-beaux-arts": metStyle, "bm-smirke": bmStyle };

export function galleryStyle(architecture = "louvre-palace"): GalleryStyle {
  return STYLES[architecture] ?? louvreStyle;
}

export type { GalleryStyle, Passage, PlaqueNote, RoomLook, RoomWhere } from "./types";
