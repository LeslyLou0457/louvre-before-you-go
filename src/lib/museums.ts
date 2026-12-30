// The museum registry, content/museums.json (PRODUCT.md "05 · Five museums"):
// one entry per museum, with the parts that differ between museums (food bar,
// gallery architecture, time zone for the countdown, record links). Checked by
// `npm run check-content`. The pages of every museum with a catalogue are built under /<id>/.
// Keep this file free of runtime imports so Node can run it directly.

export const BARS = ["baguette", "spaghetti", "hot-dog", "tanghulu", "stroopwafel", "bagel", "cream-tea"] as const;
export type Bar = (typeof BARS)[number];

export const MUSEUM_STATUSES = ["live", "next", "planned"] as const;
export type MuseumStatus = (typeof MUSEUM_STATUSES)[number];

/** How the helper cats dress in a museum (doodles/cats3 `CatLook`): local flavour. */
/** The museum in running text: "the Louvre", "the National Gallery", but "MoMA", which takes no article. */
export function theMuseum(callName: string): string {
  return callName === "MoMA" ? callName : `the ${callName}`;
}

export const CAT_LOOKS = ["paris", "usa", "florence", "beijing", "newyork", "amsterdam", "vgm", "met", "london"] as const;
export type CatLook = (typeof CAT_LOOKS)[number];

export type Museum = {
  /** Slug, also the future path segment: /<id>/. */
  id: string;
  name: string;
  shortName: string;
  /** The book's title on its cover and in page titles: "Louvre Before You Go". */
  bookTitle: string;
  /** The museum's name in running text, after "the" where it reads so: "Louvre" ("days to the Louvre"), "National Gallery". */
  callName: string;
  /** The cover's copy; required once the museum has a catalogue. */
  cover: MuseumCover | null;
  city: string;
  country: string;
  /** IANA zone, so each museum's visit countdown counts in local days. */
  timeZone: string;
  /** Map pin, degrees. */
  pin: { lon: number; lat: number };
  /** The country food progress bar. */
  bar: Bar;
  /** The building's look in the gallery walk. */
  architecture: string;
  /** The word narrators say hello with, in the museum's country: "Bonjour!", "Hello!". */
  greeting: string;
  /** How Lesly, TT and Lulu dress here: "paris" (beret, turban), "usa" (baseball caps), "florence" (straw hat, violet scarf, red headscarf), "beijing" (tiger-head hat, knotted red scarf, porcelain headscarf) "newyork" (taxi-yellow beanie, grid tie, Boogie Woogie headscarf) "amsterdam" (orange beanie with a tulip, Delft-blue tile tie, turban with a tulip) "met" (white paper deli cap with a bagel pin, faience-blue lotus tie, millefleurs-green turban) or "london" (black bowler with a teacup pin, red tie with ivory chess kings, Egyptian-blue turban with little gold cats). Null until the museum is built. */
  cats: CatLook | null;
  status: MuseumStatus;
  /** Catalogue file in content/, or null before the museum is built in. */
  catalogue: string | null;
  /** Every museumUrl in this museum's catalogue starts with this; null = TBD. */
  recordUrlPrefix: string | null;
  /**
   * Optional. True: a work that is off view but has a gallery in its record hangs
   * there in the gallery walk, the map and the chapter page, with its status kept
   * quiet on its row. The book is learned online, so importance decides what is
   * shown, not opening hours (PRODUCT.md "05 · Five museums", 24 Dec 2026).
   */
  hangOffView?: boolean;
};

export type MuseumCover = {
  /** "The Louvre · Paris": the line above the title. */
  eyebrow: string;
  /** The paragraph under the title; every fact in it sourced (PRODUCT.md "05 · Five museums"). */
  blurb: string;
  /** Where rooms and display status come from, for the cover's footer: "collections.louvre.fr". */
  recordSite: string;
};

export type MuseumRegistry = { museums: Museum[] };

const KEYS = new Set([
  "id", "name", "shortName", "bookTitle", "callName", "cover", "city", "country", "timeZone", "pin", "bar",
  "architecture", "greeting", "cats", "status", "catalogue", "recordUrlPrefix",
]);
/** Keys a museum may leave out. */
const OPTIONAL_KEYS = new Set(["hangOffView"]);
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

function validZone(zone: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks the registry. `fileExists` tells whether a catalogue file is in
 * content/, so this file needs no fs import.
 */
export function validateMuseums(
  data: unknown,
  file: string,
  fileExists: (name: string) => boolean,
): { errors: string[]; museums: Museum[] } {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`${file}: ${m}`);
  if (!data || typeof data !== "object" || !Array.isArray((data as MuseumRegistry).museums)) {
    err("needs a museums array");
    return { errors, museums: [] };
  }
  const list = (data as MuseumRegistry).museums;
  const ids = new Set<string>();
  const catalogues = new Set<string>();
  list.forEach((m, i) => {
    const at = `museums[${i}]${m && isText(m.id) ? ` (${m.id})` : ""}`;
    if (!m || typeof m !== "object") return err(`${at}: must be an object`);
    for (const k of Object.keys(m)) if (!KEYS.has(k) && !OPTIONAL_KEYS.has(k)) err(`${at}: unknown key "${k}"`);
    for (const k of KEYS) if (!(k in m)) err(`${at}: missing "${k}"`);
    if (!isText(m.id) || !SLUG.test(m.id)) err(`${at}: id must be a lowercase slug`);
    else if (ids.has(m.id)) err(`${at}: duplicate id`);
    else ids.add(m.id);
    for (const k of ["name", "shortName", "bookTitle", "callName", "city", "country", "architecture", "greeting"] as const) {
      if (!isText(m[k])) err(`${at}: ${k} must be text`);
    }
    if (isText(m.architecture) && !SLUG.test(m.architecture)) err(`${at}: architecture must be a slug`);
    if (!isText(m.timeZone) || !validZone(m.timeZone)) err(`${at}: timeZone must be an IANA time zone`);
    const pin = m.pin as Museum["pin"] | undefined;
    if (!pin || !isNum(pin.lon) || !isNum(pin.lat) || Math.abs(pin.lon) > 180 || Math.abs(pin.lat) > 90) {
      err(`${at}: pin needs lon (-180..180) and lat (-90..90)`);
    }
    if (m.cats !== null && !CAT_LOOKS.includes(m.cats)) err(`${at}: cats must be one of ${CAT_LOOKS.join(", ")} or null`);
    if (m.catalogue !== null && m.cats === null) err(`${at}: a museum with a catalogue needs its cats look`);
    if (!BARS.includes(m.bar)) err(`${at}: bar must be one of ${BARS.join(", ")}`);
    if (!MUSEUM_STATUSES.includes(m.status)) err(`${at}: status must be one of ${MUSEUM_STATUSES.join(", ")}`);
    if ("hangOffView" in m && typeof m.hangOffView !== "boolean") err(`${at}: hangOffView must be true or false`);
    if (m.recordUrlPrefix !== null && !(isText(m.recordUrlPrefix) && m.recordUrlPrefix.startsWith("https://"))) {
      err(`${at}: recordUrlPrefix must be an https link or null`);
    }
    if (m.cover !== null) {
      const c = m.cover as Partial<MuseumCover> | undefined;
      if (!c || typeof c !== "object" || !isText(c.eyebrow) || !isText(c.blurb) || !isText(c.recordSite)) {
        err(`${at}: cover needs eyebrow, blurb and recordSite (or null)`);
      } else if (Object.keys(c).some((k) => !["eyebrow", "blurb", "recordSite"].includes(k))) err(`${at}: cover has an unknown key`);
    } else if (m.catalogue !== null) err(`${at}: a museum with a catalogue needs its cover copy`);
    if (m.catalogue === null) {
      if (m.status === "live") err(`${at}: a live museum needs a catalogue`);
    } else if (!isText(m.catalogue) || !m.catalogue.endsWith(".json")) {
      err(`${at}: catalogue must be a .json file name or null`);
    } else {
      if (!fileExists(m.catalogue)) err(`${at}: catalogue ${m.catalogue} is not in content/`);
      if (catalogues.has(m.catalogue)) err(`${at}: catalogue ${m.catalogue} is used twice`);
      catalogues.add(m.catalogue);
      if (m.recordUrlPrefix === null) err(`${at}: a museum with a catalogue needs a recordUrlPrefix`);
    }
  });
  if (!ids.has("louvre")) err('the Louvre ("louvre") must stay in the registry');
  return { errors, museums: list };
}
