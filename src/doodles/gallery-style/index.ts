// The gallery walk's architecture, one style per museum (PRODUCT.md "Gallery
// walk", "The museum's own architecture"). A new museum adds its style file
// and one line here.

import { louvreStyle } from "./louvre";
import type { GalleryStyle } from "./types";

const STYLES: Record<string, GalleryStyle> = { louvre: louvreStyle };

export function galleryStyle(museum = "louvre"): GalleryStyle {
  return STYLES[museum] ?? louvreStyle;
}

export type { GalleryStyle, PlaqueNote, RoomLook } from "./types";
