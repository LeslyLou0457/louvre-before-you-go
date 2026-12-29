// A museum's architecture for the gallery walk (PRODUCT.md "Gallery walk",
// "The museum's own architecture"). The corridor's painter (../gallery.tsx)
// draws whatever look a museum's style asks for, so each museum swaps in its
// own style file without touching the corridor: the Louvre's palace rooms
// here, a modernist white cube for a museum like MoMA later.

/** Ceiling band over the cornice. */
export type Ceiling =
  | "flat" // pale ceiling with small skylights
  | "skylight" // a long glazed strip
  | "vault" // a coffered barrel vault
  | "gilt" // gilded stucco with painted medallions
  | "glass" // a glass roof on light metal bars
  | "pyramids" // a ceiling of glass pyramids in a triangle grid (the NGA's East Building)
  | "grotesque" // small painted bays with thin red frames, scrolls and a medallion (the Uffizi's corridors)
  | "lacquer" // a red dome set with mother-of-pearl shells, on gold ribs (the Uffizi's Tribune)
  | "painted-beams" // beams painted blue and green with gold (the Palace Museum's halls)
  | "eaves" // open sky under yellow glazed-tile eaves (the Palace Museum's courtyards)
  | "light-panels" // a flat white ceiling with long light panels (MoMA's galleries)
  | "sky" // open sky (MoMA's Sculpture Garden)
  | "painted-vault"; // a cream vault with gold ribs and small red rosettes (the Rijksmuseum)

/** How the wall between the cornice and the dado is dressed. */
export type Walls =
  | "panels" // moulded wall panels with pilasters between the bays
  | "columns" // pairs of marble columns between the bays
  | "red-gold" // red walls, gold frieze and gold rails
  | "gilt-panels" // gilded panels and pilasters
  | "stone" // dressed stone courses
  | "plain" // smooth white walls, no mouldings (a modern gallery)
  | "red-columns" // red walls and lacquered columns under a painted architrave, lattice panels (the Palace Museum)
  | "glass-wall" // the museum's glass wall on a garden, with trees in front (MoMA's Sculpture Garden)
  | "stencil"; // moulded panels under a painted stencil band of small lilies (the Rijksmuseum)

// green-grey: the NGA Rotunda's green and grey marble; inlaid: coloured marble set in a pale floor (the Uffizi's Tribune)
// gold-brick: the large dark grey floor bricks of the Palace Museum's halls; courtyard: its paved courtyards
// concrete: MoMA's pale grey gallery floor; garden: the Sculpture Garden's paving, with its long pool
// checker: black and white marble tiles set on the diagonal (the Rijksmuseum)
export type Floor = "parquet" | "marble" | "stone" | "triangles" | "green-grey" | "inlaid" | "gold-brick" | "courtyard" | "concrete" | "garden" | "checker";

/** One feature a single room is known for, drawn once in that room. */
export type Feature =
  | "caryatids"
  | "windows"
  | "stair"
  | "rotunda" // a ring of columns round a fountain under the dome (the NGA's Rotunda)
  | "garden-court" // columns, planting beds and a fountain under glass (the NGA's garden courts)
  | "corridor-statues" // windows on a courtyard with marble busts and a statue between them (the Uffizi's corridors)
  | "loggia" // grey stone columns with marble figures in niches (the Uffizi's courtyard)
  | "tribune" // marble figures in the middle of an eight-sided room (the Uffizi's Tribune)
  | "niobe"; // an ancient marble horse in the middle of a white and gold hall (the Uffizi's Niobe Room)

export type RoomLook = {
  wall: string;
  wain: string;
  cornice: string;
  /** Gold for a gilded cornice and rails, else the cornice tone. */
  trim: string;
  ceiling: Ceiling;
  walls: Walls;
  floor: Floor;
  feature?: Feature;
  /** Doorways: round-headed arches (the default) or plain square openings (a modern gallery). */
  door?: "arch" | "square";
};

/** One line about a room's architecture on its plaque: a fact, so two sources. */
export type PlaqueNote = { text: string; sources: string[] };

/** Where a room is: its wing or building and floor, when known. */
export type RoomWhere = { wing?: string; floor?: number };

/**
 * A passage with no works that a corridor walks through, such as the NGA's
 * Rotunda: drawn as a short room of its own, with a plaque.
 */
export type Passage = { key: string; title: string; where: string; look: RoomLook; note: PlaqueNote | null };

export type GalleryStyle = {
  /** The look of one room, from its room number or place (or "off" for the works not on view), and where it is. */
  look(key: string, index: number, where?: RoomWhere): RoomLook;
  /** The cover's hall. */
  hall: RoomLook;
  note(key: string, where?: RoomWhere): PlaqueNote | null;
  /** A passage to open a chapter's corridor with, from its chapter id and first room; none by default. */
  passage?(chapterId: string, first?: RoomWhere): Passage | null;
};
