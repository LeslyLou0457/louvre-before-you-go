// Build-time loading of the museum registry, content/museums.json
// (PRODUCT.md "05 · Five museums"). Runs only on the server during
// `next build`, never in the browser.

import fs from "node:fs";
import path from "node:path";
import { validateMuseums, type Museum } from "./museums";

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
