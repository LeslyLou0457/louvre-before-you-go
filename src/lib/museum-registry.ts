// Build-time loading of the museum registry, content/museums.json
// (PRODUCT.md "05 · Five museums"). Runs only on the server during
// `next build`, never in the browser.

import fs from "node:fs";
import path from "node:path";
import { validateMuseums, type Museum } from "./museums";
import type { MuseumInfo } from "./museum-context";

const CONTENT = path.join(process.cwd(), "content");

export function getMuseums(): Museum[] {
  const file = "museums.json";
  const data: unknown = JSON.parse(fs.readFileSync(path.join(CONTENT, file), "utf8"));
  const report = validateMuseums(data, file, (name) => fs.existsSync(path.join(CONTENT, name)));
  if (report.errors.length) throw new Error(report.errors.join("\n"));
  return report.museums;
}

export function getMuseum(id: string): Museum {
  const m = getMuseums().find((x) => x.id === id);
  if (!m) throw new Error(`content/museums.json has no museum "${id}"`);
  return m;
}

/** Museums that have a catalogue, so a book under /<id>/ is built for them. */
export function getBookMuseums(): Museum[] {
  return getMuseums().filter((m) => m.catalogue !== null);
}

/** Params for a page under /<museum>/ with no other dynamic segment. */
export function bookParams(): { museum: string }[] {
  return getBookMuseums().map((m) => ({ museum: m.id }));
}

/**
 * Where a museum's level files live: the Louvre's in content/ itself (as
 * before five museums), every other museum's in content/<id>/. Close-up
 * rounds sit in the `challenge/` folder beside them.
 */
export function contentDir(id: string): string {
  return id === "louvre" ? CONTENT : path.join(CONTENT, id);
}

/** The museum's catalogue file (content/modules.json for the Louvre). */
export function catalogueFile(id: string): string {
  const m = getMuseum(id);
  if (!m.catalogue) throw new Error(`content/museums.json: ${id} has no catalogue yet`);
  return path.join(CONTENT, m.catalogue);
}

/** What client components need to know about the museum (see museum-context.tsx). */
export function museumInfo(id: string): MuseumInfo {
  const m = getMuseum(id);
  return { id: m.id, name: m.id === "louvre" ? "The Louvre" : m.name, shortName: m.shortName, bookTitle: m.bookTitle, callName: m.callName, bar: m.bar, architecture: m.architecture, greeting: m.greeting, cats: m.cats ?? "paris" };
}
