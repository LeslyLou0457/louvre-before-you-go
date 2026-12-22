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
  | "glass"; // a glass roof on light metal bars

/** How the wall between the cornice and the dado is dressed. */
export type Walls =
  | "panels" // moulded wall panels with pilasters between the bays
  | "columns" // pairs of marble columns between the bays
  | "red-gold" // red walls, gold frieze and gold rails
  | "gilt-panels" // gilded panels and pilasters
  | "stone"; // dressed stone courses

export type Floor = "parquet" | "marble" | "stone";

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

export type GalleryStyle = {
  /** The look of one room, from its room number or place (or "off" for the works not on view). */
  look(key: string, index: number): RoomLook;
  /** The cover's hall. */
  hall: RoomLook;
  note(key: string): PlaqueNote | null;
};
