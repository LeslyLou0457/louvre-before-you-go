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
  | "pyramids"; // a ceiling of glass pyramids in a triangle grid (the NGA's East Building)

/** How the wall between the cornice and the dado is dressed. */
export type Walls =
  | "panels" // moulded wall panels with pilasters between the bays
  | "columns" // pairs of marble columns between the bays
  | "red-gold" // red walls, gold frieze and gold rails
  | "gilt-panels" // gilded panels and pilasters
  | "stone" // dressed stone courses
  | "plain"; // smooth white walls, no mouldings (a modern gallery)

export type Floor = "parquet" | "marble" | "stone" | "triangles";

/** One feature a single room is known for, drawn once in that room. */
export type Feature = "caryatids" | "windows" | "stair";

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
};

/** One line about a room's architecture on its plaque: a fact, so two sources. */
export type PlaqueNote = { text: string; sources: string[] };

/** Where a room is: its wing or building and floor, when known. */
export type RoomWhere = { wing?: string; floor?: number };

export type GalleryStyle = {
  /** The look of one room, from its room number or place (or "off" for the works not on view), and where it is. */
  look(key: string, index: number, where?: RoomWhere): RoomLook;
  /** The cover's hall. */
  hall: RoomLook;
  note(key: string, where?: RoomWhere): PlaqueNote | null;
};
