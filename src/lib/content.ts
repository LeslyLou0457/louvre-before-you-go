// Build-time content loading. Runs only on the server during `next build`
// (static export), never in the browser.
//
// "Add one JSON, get one more artwork": every content/NN-name.json file is
// picked up and the journey is ordered by the NN prefix, then by lesson order.

import fs from "node:fs";
import path from "node:path";
import type { ContentFile, Level, Speaker } from "./types";
import { isTrailLevel, trailIds } from "./trail";
import { sortContentFiles, validateContent } from "./validate";
import { contentDir } from "./museum-registry";

const PUBLIC_DIR = path.join(process.cwd(), "public");

const cache = new Map<string, Level[]>();

/** Every level of one museum (the Louvre by default), in file order. */
export function getLevels(museum = "louvre"): Level[] {
  const hit = cache.get(museum);
  if (hit) return hit;
  const dir = contentDir(museum);

  const levels: Level[] = [];
  const problems: string[] = [];

  for (const file of sortContentFiles(fs.existsSync(dir) ? fs.readdirSync(dir) : [])) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as ContentFile;
    const { errors } = validateContent(data, file);
    if (errors.length) {
      problems.push(...errors);
      continue;
    }
    const imageAvailable = fs.existsSync(path.join(PUBLIC_DIR, data.artwork.image));
    for (const raw of [...data.lessons].sort((a, b) => a.order - b.order)) {
      // A scroll section whose crop isn't in public/ yet falls back to the level photo.
      const lesson = { ...raw, nodes: Object.fromEntries(Object.entries(raw.nodes).map(([id, n]) =>
        n.section && !fs.existsSync(path.join(PUBLIC_DIR, n.section.image)) ? [id, { ...n, section: undefined }] : [id, n])) };
      levels.push({
        index: levels.length,
        lesson,
        artwork: data.artwork,
        museum: data.museum,
        speakers: data.speakers ?? {},
        questionCount: Object.values(lesson.nodes).filter((n) => n.type === "question").length,
        imageAvailable,
        file,
      });
    }
  }

  const ids = levels.map((l) => l.lesson.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) problems.push(`duplicate lesson ids: ${dupes.join(", ")}`);

  if (problems.length) {
    throw new Error(`Content problems (run \`npm run check-content\`):\n${problems.join("\n")}`);
  }

  cache.set(museum, levels);
  return levels;
}

export function getLevel(id: string, museum = "louvre"): Level | undefined {
  return getLevels(museum).find((l) => l.lesson.id === id);
}

/** Journey summary passed to client components (no node text). */
export type JourneyItem = {
  id: string;
  title: string;
  artworkTitle: string;
  artist: string;
  narrator?: Speaker;
  /** For checking a saved mid-level spot against the current content. */
  nodeIds: string[];
  questionCount: number;
};

/** The "Start here" trail: the five 0.5 levels in route order (lib/trail). */
export function getTrailLevels(museum = "louvre"): Level[] {
  return trailIds(museum).flatMap((id) => getLevels(museum).filter((l) => l.lesson.id === id));
}

/** The level after this one: on the trail, the next trail level; otherwise none. */
export function nextTrailLevel(level: Level, museum = "louvre"): Level | undefined {
  if (!isTrailLevel(level.lesson.id)) return undefined;
  const trail = getTrailLevels(museum);
  return trail[trail.findIndex((l) => l.lesson.id === level.lesson.id) + 1];
}

export function getJourney(museum = "louvre"): JourneyItem[] {
  return getTrailLevels(museum).map((l) => ({
    id: l.lesson.id,
    title: l.lesson.title,
    artworkTitle: l.artwork.title,
    artist: l.artwork.artist,
    narrator: narratorOf(l),
    nodeIds: Object.keys(l.lesson.nodes),
    questionCount: l.questionCount,
  }));
}

/** The level's main narrator, if the content names one. */
export function narratorOf(level: Level): Speaker | undefined {
  return level.lesson.narrator ? level.speakers[level.lesson.narrator] : undefined;
}

/**
 * Link to the work on the museum's own site: `artwork.museumUrl` if the
 * content gives one, otherwise the level's first source on
 * collections.louvre.fr (the Louvre's own record of the work).
 */
export function museumLink(level: Level): string | undefined {
  return (
    level.artwork.museumUrl ??
    level.lesson.sources.find((s) => s.startsWith("https://collections.louvre.fr/"))
  );
}
