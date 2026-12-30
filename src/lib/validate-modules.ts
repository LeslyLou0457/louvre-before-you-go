// Checks for the 0.6 catalogue, content/modules.json (PRODUCT.md
// "0.6 · Museum framework" and "Catalogue file"), run by
// `npm run check-content`.
// Keep this file free of runtime imports so Node can run it directly.

import type { Catalogue, CatalogueModule, CatalogueWork, DisplayStatus } from "./types";

export const DISPLAY_STATUSES: readonly DisplayStatus[] = [
  "on-display",
  "restricted",
  "tbd",
  "room-closed",
  "not-on-display",
  "on-loan",
  "appointment-only",
];

/** Not on view: listed last in a module. */
export const OFF_VIEW: readonly DisplayStatus[] = ["room-closed", "not-on-display", "on-loan", "appointment-only"];

/** Off-view states whose work has no location in the record. */
const NO_LOCATION: readonly DisplayStatus[] = ["not-on-display", "on-loan", "appointment-only"];

/** The Louvre's module count; other museums have as many topics as their site gives. */
export const MODULE_COUNT = 15;
/** A record checked longer ago than this gets a warning. */
export const RECHECK_DAYS = 90;

const WORK_KEYS = new Set([
  "id", "title", "titleFr", "artist", "date", "medium", "department", "inventory", "location",
  "display", "displayNote", "rowNote", "checkedOn", "museumUrl", "levelId", "note",
]);
const LOCATION_KEYS = new Set(["wing", "floor", "room", "roomName", "place"]);
const MODULE_KEYS = new Set(["id", "slug", "title", "status", "closedNote", "checkedOn", "careNote", "works"]);
const BONUS_KEYS = new Set(["id", "slug", "title", "intro", "venue", "linkFrom", "works"]);
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/**
 * A room number: digits, optionally one letter after ("711", "50A", or "10a" as
 * the British Museum writes it),
 * or one capital letter before, as the Uffizi numbers its rooms ("A12", "D23");
 * or floor, dot, room, as the Rijksmuseum numbers them ("2.30", "0.6").
 */
const ROOM = /^([A-Z]?)(\d{1,4})([A-Za-z]?)$/;
const DOTTED = /^(\d)\.(\d{1,2})$/;
const isRoom = (r: string) => ROOM.test(r) || DOTTED.test(r);

/** A room number as a sortable number: "50" → 50, "50A" or "50a" → 50.01, "A12" → 1012, "D23" → 4023, "2.30" → 230. */
export function roomOrder(room: string): number {
  const d = DOTTED.exec(room);
  if (d) return Number(d[1]) * 100 + Number(d[2]);
  const m = ROOM.exec(room);
  if (!m || (m[1] && m[3])) return 0;
  return (m[1] ? (m[1].charCodeAt(0) - 64) * 1000 : 0) + Number(m[2]) + (m[3] ? (m[3].toUpperCase().charCodeAt(0) - 64) / 100 : 0);
}

/**
 * The span of rooms for a chapter or a floor: "703", "700–702", "A4–A12".
 * Plain numbers keep only their digits ("50A" counts as 50); letter-first
 * rooms keep their letter.
 */
export function roomSpan(rooms: string[]): string {
  const keys = rooms.flatMap((r) => (/^[A-Z]\d/.test(r) || DOTTED.test(r) ? [{ o: roomOrder(r), t: r }] : /^\d+/.test(r) ? [{ o: parseInt(r, 10), t: String(parseInt(r, 10)) }] : []));
  if (!keys.length) return "";
  keys.sort((a, b) => a.o - b.o);
  const lo = keys[0], hi = keys[keys.length - 1];
  return lo.t === hi.t ? lo.t : `${lo.t}–${hi.t}`;
}

/** Per-museum rules: the Louvre's defaults unless given. */
export type CatalogueRules = {
  /** Exactly this many modules; null allows any number from 1. */
  moduleCount: number | null;
  /** Whether the "Beyond" appendix must be there. */
  appendixRequired: boolean;
  /** Every museumUrl starts with this. */
  urlPrefix: string;
};
export const LOUVRE_RULES: CatalogueRules = { moduleCount: MODULE_COUNT, appendixRequired: true, urlPrefix: "https://collections.louvre.fr/" };

export type CatalogueSummary = {
  modules: number;
  works: number;
  withLevel: number;
  notOnView: number;
  appendix: number;
  bonus: number;
};

export type CatalogueReport = { errors: string[]; warnings: string[]; summary: CatalogueSummary };

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

/** A real calendar date written YYYY-MM-DD, as a UTC timestamp, or null. */
function parseDate(v: unknown): number | null {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const t = Date.parse(`${v}T00:00:00Z`);
  return Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== v ? null : t;
}

/**
 * A work's date as a span of signed years (BC negative), for ordering works
 * inside one room, or null when the date is not a plain year or range
 * ("16th century", "before 1147 (mount)"). Accepts "about"/"c.", "(?)",
 * "AD 100–150", "2675–2545 BC", "c. 100 BC" and "1830".
 */
export function yearSpan(date: string): { from: number; to: number } | null {
  const s = date.replace(/\(\?\)/g, "").replace(/\b(about|c\.)\s*/gi, "").trim();
  const m = /^(AD\s+)?(\d{1,4})(?:\s*[–-]\s*(\d{1,4}))?(\s*BC)?$/.exec(s);
  if (!m) return null;
  const a = Number(m[2]);
  const b = m[3] ? Number(m[3]) : a;
  const span = m[4] ? { from: -a, to: -b } : { from: a, to: b };
  return span.from <= span.to ? span : null;
}

/** 0: on view with a room number; 1: on view without one; 2: not on view. */
function orderGroup(w: CatalogueWork): 0 | 1 | 2 {
  if (OFF_VIEW.includes(w.display)) return 2;
  return w.location?.room ? 0 : 1;
}

/**
 * Checks the parsed catalogue. `file` is only used in messages.
 * `levels` maps every level's lesson id to its file's artwork.id;
 * `today` is the date the 90-day recheck warning counts from.
 */
export function validateCatalogue(
  data: unknown,
  file: string,
  levels: Map<string, string>,
  today: Date = new Date(),
  rules: CatalogueRules = LOUVRE_RULES,
): CatalogueReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const summary: CatalogueSummary = { modules: 0, works: 0, withLevel: 0, notOnView: 0, appendix: 0, bonus: 0 };
  const err = (m: string) => errors.push(`${file}: ${m}`);
  const warn = (m: string) => warnings.push(`${file}: ${m}`);

  const d = data as Partial<Catalogue>;
  if (!d || typeof d !== "object") {
    err("not a JSON object");
    return { errors, warnings, summary };
  }
  if (!isText(d.museum)) err("museum is missing");

  // Wings and their floors.
  const floorsOf = new Map<string, Set<number>>();
  if (!Array.isArray(d.wings) || !d.wings.length) err("wings is missing");
  for (const [i, w] of (Array.isArray(d.wings) ? d.wings : []).entries()) {
    const at = `wings[${i}]`;
    if (!isText(w?.id) || !SLUG.test(w.id)) {
      err(`${at}: id is missing or not lower-case`);
      continue;
    }
    if (floorsOf.has(w.id)) err(`${at}: duplicate wing "${w.id}"`);
    if (!isText(w.name)) err(`${at} (${w.id}): name is missing`);
    const floors = Array.isArray(w.floors) ? w.floors : [];
    if (!floors.length || floors.some((f) => !Number.isInteger(f) || f < -1 || f > 6)) {
      err(`${at} (${w.id}): floors must be whole numbers from -1 to 6`);
    }
    if (new Set(floors).size !== floors.length) err(`${at} (${w.id}): a floor is listed twice`);
    if (w.floorNames !== undefined) {
      const names = w.floorNames && typeof w.floorNames === "object" ? w.floorNames : {};
      for (const f of floors) if (!isText(names[String(f)])) err(`${at} (${w.id}): floorNames has no name for floor ${f}`);
      for (const k of Object.keys(names)) if (!floors.includes(Number(k))) err(`${at} (${w.id}): floorNames names floor ${k}, which is not listed`);
    }
    floorsOf.set(w.id, new Set(floors));
  }

  // Modules, in number order, then the appendix.
  const modules = Array.isArray(d.modules) ? d.modules : [];
  if (!Array.isArray(d.modules)) err("modules is missing");
  const count = rules.moduleCount ?? modules.length;
  if (!modules.length || modules.length !== count) err(`${modules.length} modules, expected ${rules.moduleCount ?? "at least 1"}`);
  if (d.roomWord !== undefined && !(isText(d.roomWord?.one) && isText(d.roomWord?.many))) err("roomWord needs one and many");
  const slugs = new Set<string>();
  const groups: { at: string; works: unknown; bonus?: { urlPrefix: string } }[] = [];
  modules.forEach((m: Partial<CatalogueModule>, i) => {
    const want = String(i + 1).padStart(2, "0");
    const at = `module ${isText(m?.id) ? m.id : `#${i + 1}`}`;
    if (m?.id !== want) err(`modules[${i}]: id should be "${want}" (modules are numbered 01–${String(count).padStart(2, "0")}, in order)`);
    for (const k of Object.keys(m ?? {})) if (!MODULE_KEYS.has(k)) err(`${at}: unknown field "${k}"`);
    if (!isText(m?.title)) err(`${at}: title is missing`);
    if (!isText(m?.slug) || !SLUG.test(m.slug)) err(`${at}: slug is missing or not URL-safe`);
    else if (slugs.has(m.slug)) err(`${at}: duplicate slug "${m.slug}"`);
    else slugs.add(m.slug);
    if (m?.status === "rooms-closed") {
      if (!isText(m.closedNote)) err(`${at}: a "rooms-closed" module needs closedNote`);
      if (parseDate(m.checkedOn) === null) err(`${at}: a "rooms-closed" module needs checkedOn (YYYY-MM-DD)`);
    } else if (m?.status === "open") {
      if (!Array.isArray(m.works) || !m.works.length) err(`${at}: an open module needs at least one work`);
    } else {
      err(`${at}: status must be "open" or "rooms-closed"`);
    }
    if (m?.careNote !== undefined && !isText(m.careNote)) err(`${at}: careNote must be a line of text`);
    groups.push({ at, works: m?.works });
  });
  const ap = d.appendix;
  if (ap === undefined && !rules.appendixRequired) {
    // No appendix: allowed outside the Louvre.
  } else if (!ap || typeof ap !== "object") err("appendix is missing");
  else {
    if (ap.id !== "beyond") err('appendix: id should be "beyond"');
    if (!isText(ap.title)) err("appendix: title is missing");
    if (!isText(ap.slug) || !SLUG.test(ap.slug) || slugs.has(ap.slug)) err("appendix: slug is missing, not URL-safe or taken");
    groups.push({ at: "appendix", works: ap.works });
  }
  // The bonus page (PRODUCT.md "Bonus: a small museum next door").
  const bo = d.bonus;
  if (bo !== undefined) {
    if (!bo || typeof bo !== "object") err("bonus must be an object");
    else {
      for (const k of Object.keys(bo)) if (!BONUS_KEYS.has(k)) err(`bonus: unknown field "${k}"`);
      if (bo.id !== "bonus") err('bonus: id should be "bonus"');
      if (!isText(bo.title)) err("bonus: title is missing");
      if (!isText(bo.intro)) err("bonus: intro is missing");
      if (!isText(bo.slug) || !SLUG.test(bo.slug) || slugs.has(bo.slug)) err("bonus: slug is missing, not URL-safe or taken");
      const v = bo.venue;
      if (!v || typeof v !== "object") err("bonus: venue is missing");
      else {
        for (const k of ["name", "callName", "city", "place", "url", "urlPrefix"] as const) if (!isText(v[k])) err(`bonus: venue.${k} is missing`);
        for (const k of ["url", "urlPrefix"] as const) if (isText(v[k]) && !v[k].startsWith("https://")) err(`bonus: venue.${k} must start with https://`);
      }
      const ids = new Set(modules.map((m) => m?.id));
      if (!Array.isArray(bo.linkFrom)) err("bonus: linkFrom must be a list of module ids (it may be empty)");
      else for (const id of bo.linkFrom) if (!ids.has(id)) err(`bonus: linkFrom names "${String(id)}", which is not a module`);
      if (!Array.isArray(bo.works) || !bo.works.length) err("bonus: needs at least one work");
      groups.push({ at: "bonus", works: bo.works, bonus: { urlPrefix: isText(v?.urlPrefix) ? v.urlPrefix : "https://" } });
    }
  }
  summary.modules = modules.length;

  // Works: exactly one place each, well formed, in module order.
  const seen = new Map<string, string>();
  const linked = new Map<string, string>(); // lesson id -> work id
  for (const g of groups) {
    if (!Array.isArray(g.works)) {
      err(`${g.at}: works is missing`);
      continue;
    }
    let prev: { group: number; room: number; id: string; span: { from: number; to: number } | null } | null = null;
    for (const [i, w] of (g.works as CatalogueWork[]).entries()) {
      const at = `${g.at}, work ${isText(w?.id) ? `"${w.id}"` : `#${i + 1}`}`;
      if (!w || typeof w !== "object") {
        err(`${at}: not an object`);
        continue;
      }
      summary.works++;
      if (g.at === "appendix") summary.appendix++;
      if (g.bonus) summary.bonus++;
      for (const k of Object.keys(w)) if (!WORK_KEYS.has(k)) err(`${at}: unknown field "${k}"`);
      if (!isText(w.id) || !SLUG.test(w.id)) err(`${at}: id is missing or not URL-safe`);
      else if (seen.has(w.id)) err(`${at}: also in ${seen.get(w.id)}; every work belongs to exactly one module, the appendix or the bonus`);
      else seen.set(w.id, g.at);
      for (const k of ["title", "artist", "date", "medium", "department", "inventory"] as const) {
        if (!isText(w[k])) err(`${at}: ${k} is missing (write "TBD" when the record doesn't confirm it)`);
      }
      if (w.titleFr !== undefined && (!isText(w.titleFr) || w.titleFr === w.title)) {
        err(`${at}: titleFr is empty or the same as title; leave it out instead`);
      }

      // Display status and the date checked.
      const display = w.display;
      if (!DISPLAY_STATUSES.includes(display)) err(`${at}: display "${String(display)}" is not one of ${DISPLAY_STATUSES.join(", ")}`);
      if (display !== "on-display" && !isText(w.displayNote)) err(`${at}: display "${display}" needs a displayNote (the reason)`);
      if (w.rowNote !== undefined && (!isText(w.rowNote) || !OFF_VIEW.includes(display))) {
        err(`${at}: rowNote must be text, and only on a work not on view; leave it out otherwise`);
      }
      if (OFF_VIEW.includes(display)) summary.notOnView++;
      const checked = parseDate(w.checkedOn);
      if (checked === null) err(`${at}: checkedOn must be a date, YYYY-MM-DD`);
      else {
        const days = Math.floor((today.getTime() - checked) / 86_400_000);
        if (days < -1) err(`${at}: checkedOn ${w.checkedOn} is in the future`);
        else if (days > RECHECK_DAYS) warn(`${at}: record checked ${days} days ago (${w.checkedOn}); recheck it`);
      }
      const prefix = g.bonus ? g.bonus.urlPrefix : rules.urlPrefix;
      if (w.museumUrl !== null && !(isText(w.museumUrl) && w.museumUrl.startsWith(prefix))) {
        err(`${at}: museumUrl must start with ${prefix}, or be null`);
      }
      if (w.note !== undefined && !isText(w.note)) err(`${at}: note is empty`);

      // Location. A bonus work is on view in the other museum: no place in this one.
      const loc = w.location;
      if (g.bonus) {
        if (loc !== null) err(`${at}: a bonus work has location null (its place is the bonus venue's)`);
        if (display !== "on-display") err(`${at}: a bonus work is "on-display" (in the bonus venue)`);
      } else if (loc === null) {
        if (!NO_LOCATION.includes(display)) err(`${at}: location is null, but display "${display}" needs one`);
      } else if (!loc || typeof loc !== "object") {
        err(`${at}: location is missing (an object, or null when the work is not on view)`);
      } else {
        for (const k of Object.keys(loc)) if (!LOCATION_KEYS.has(k)) err(`${at}: unknown location field "${k}"`);
        const floors = floorsOf.get(loc.wing);
        if (!floors) err(`${at}: unknown wing "${String(loc.wing)}"`);
        else if (!floors.has(loc.floor)) err(`${at}: floor ${String(loc.floor)} is not listed for ${loc.wing}`);
        if (loc.room === null) {
          if (!isText(loc.place)) err(`${at}: a location without a room number needs a place`);
          if (loc.roomName !== undefined) err(`${at}: roomName needs a room number; use place`);
        } else if (typeof loc.room !== "string" || !isRoom(loc.room) || /^[A-Z]\d+[A-Z]$/.test(loc.room)) {
          err(`${at}: room must be a room number written as a string ("711", "50A", "A12", "2.30"), or null with a place`);
        }
        if (loc.roomName !== undefined && !isText(loc.roomName)) err(`${at}: roomName is empty`);
      }

      // Order: on view by room number, then on view without a number, then not on view.
      const group = orderGroup(w);
      const room = group === 0 ? roomOrder(w.location!.room!) : 0;
      if (prev && (group < prev.group || (group === 0 && prev.group === 0 && room < prev.room))) {
        const why = group < prev.group
          ? "not-on-view works come last, after works on view without a room number"
          : `room ${room} comes before room ${prev.room}`;
        err(`${at}: out of order after "${prev.id}" (${why})`);
      }
      // Inside one room, oldest first: a work may not follow one whose whole date
      // range is later than its own. Overlapping or unparsed dates keep file order.
      const span = isText(w.date) ? yearSpan(w.date) : null;
      if (prev && group === 0 && prev.group === 0 && room === prev.room && span && prev.span && prev.span.from > span.to) {
        err(`${at}: out of order after "${prev.id}" (inside room ${room}, oldest first: "${prev.id}" is later)`);
      }
      prev = { group, room, id: String(w.id), span };

      // Link to an existing level.
      if (w.levelId !== undefined) {
        summary.withLevel++;
        const artwork = levels.get(w.levelId);
        if (!isText(w.levelId) || artwork === undefined) err(`${at}: levelId "${String(w.levelId)}" is not a level in content/`);
        else if (artwork !== w.id) err(`${at}: levelId "${w.levelId}" is the level of "${artwork}", not of this work`);
        if (linked.has(w.levelId)) err(`${at}: levelId "${w.levelId}" is already used by "${linked.get(w.levelId)}"`);
        linked.set(w.levelId, String(w.id));
      }
    }
  }

  // Every level's artwork is in the catalogue, linked by levelId.
  const withLevel = new Set(linked.values());
  for (const [lessonId, artworkId] of levels) {
    if (!seen.has(artworkId)) err(`level "${lessonId}": its artwork "${artworkId}" is in no module, the appendix or the bonus`);
    else if (!withLevel.has(artworkId)) err(`level "${lessonId}": the work "${artworkId}" has no levelId`);
  }

  return { errors, warnings, summary };
}
