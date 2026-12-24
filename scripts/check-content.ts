// Content check: `npm run check-content`.
// Every `next` exists, every node is reachable, 5–6 questions per level (fewer
// only warns for the levels awaiting expansion, src/lib/validate.ts),
// 2–3 choices per question, sources not empty, word budgets (warnings),
// and whether each artwork's image file is in public/.
// Then the Close-Up Challenge files in content/challenge/ (see
// src/lib/validate-challenge.ts), with each round's reading time.
// Then the 0.6 catalogue, content/modules.json (see src/lib/validate-modules.ts).
// Time budgets (src/lib/level-time.ts): every level's slowest path within 7
// minutes, and each work's level plus its heaviest close-up pair within 10.
// Runs with plain Node (type stripping), no extra packages.

import fs from "node:fs";
import path from "node:path";
import { sortContentFiles, validateContent } from "../src/lib/validate.ts";
import { validateChallenge, type BaseInfo } from "../src/lib/validate-challenge.ts";
import { LOUVRE_RULES, validateCatalogue, type CatalogueRules } from "../src/lib/validate-modules.ts";
import { validateMuseums, type Museum } from "../src/lib/museums.ts";
import { artistsOf, validateArtists } from "../src/lib/artists.ts";
import { AVATAR_IDS } from "../src/lib/avatar-ids.ts";
import { LEVEL_TIME_MODEL, levelTime } from "../src/lib/level-time.ts";
import type { LessonNode } from "../src/lib/types.ts";
import { isTrailLevel } from "../src/lib/trail.ts";

const root = process.cwd();
const contentDir = path.join(root, "content");

let errors = 0;
let warnings = 0;
let fileCount = 0;
/** Lesson ids across every museum: they must never clash. */
const ids = new Set<string>();
// Round to whole seconds first, so 419.6 s reads 7:00, never 6:60.
const fmt = (s: number) => {
  const t = Math.round(s);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

/**
 * One museum's levels, close-up rounds and catalogue: the Louvre's in content/,
 * every other museum's in content/<id>/ (PRODUCT.md "05 · Five museums").
 */
function checkMuseum(museum: string, dir: string, catalogueName: string | null, rules: CatalogueRules): void {
const label = (f: string) => (museum === "louvre" ? f : `${museum}/${f}`);
const files = sortContentFiles(fs.existsSync(dir) ? fs.readdirSync(dir) : []);
fileCount += files.length;
const base = new Map<string, BaseInfo>();
/** Level lesson id -> its file's artwork.id, for the catalogue's levelId links. */
const levelArtwork = new Map<string, string>();
/** Artwork id -> its level's slowest path in seconds, for the per-work budget. */
const levelWorst = new Map<string, number>();
for (const file of files) {
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  } catch (e) {
    console.log(`ERROR ${label(file)}: invalid JSON (${(e as Error).message})`);
    errors++;
    continue;
  }
  const report = validateContent(data, label(file));
  const d = data as {
    artwork?: { id?: string; image?: string };
    speakers?: Record<string, unknown>;
    lessons?: { id: string; nodes?: Record<string, unknown> }[];
  };
  if (d.artwork?.id) {
    base.set(d.artwork.id, {
      file,
      nodeIds: new Set((d.lessons ?? []).flatMap((l) => Object.keys(l.nodes ?? {}))),
      speakers: d.speakers ?? {},
    });
  }
  for (const l of d.lessons ?? []) {
    if (ids.has(l.id)) report.errors.push(`${file}: duplicate lesson id "${l.id}"`);
    ids.add(l.id);
    if (d.artwork?.id) levelArtwork.set(l.id, d.artwork.id);
  }
  if (d.artwork?.image && !fs.existsSync(path.join(root, "public", d.artwork.image))) {
    report.warnings.push(`${file}: image ${d.artwork.image} not in public/ (placeholder shown)`);
  }
  // Scroll sections (PRODUCT.md "Data format", `section`): each crop should be in public/.
  const sectionImages = new Set<string>();
  for (const l of (d.lessons ?? []) as { nodes?: Record<string, { section?: { image?: string; label?: string } }> }[]) {
    for (const [id, n] of Object.entries(l.nodes ?? {})) {
      if (!n.section) continue;
      if (!n.section.image || !n.section.label) report.errors.push(`${file}: node ${id} has a section without image or label`);
      else sectionImages.add(n.section.image);
    }
  }
  for (const img of sectionImages) {
    if (!fs.existsSync(path.join(root, "public", img))) report.warnings.push(`${file}: section ${img} not in public/ (level photo shown)`);
  }
  const times: string[] = [];
  if (!report.errors.length) {
    for (const l of (d.lessons ?? []) as { id: string; start?: string; nodes?: Record<string, LessonNode> }[]) {
      const t = l.nodes && l.start ? levelTime(l.nodes, l.start) : null;
      if (!t) continue;
      // The 7-minute cap and the 6-minute warning are checked in validateContent.
      const qn = Object.values(l.nodes ?? {}).filter((n) => n.type === "question").length;
      times.push(`        ${l.id}: ${qn} questions, ${t.screens} screens on the slowest path, ${fmt(t.right)} all right, ${fmt(t.worst)} all wrong`);
      if (d.artwork?.id) {
        levelWorst.set(d.artwork.id, Math.max(levelWorst.get(d.artwork.id) ?? 0, t.worst));
        const b = base.get(d.artwork.id);
        if (b) b.levelWorstSeconds = levelWorst.get(d.artwork.id);
      }
    }
  }
  report.errors.forEach((m) => console.log(`ERROR ${m}`));
  report.warnings.forEach((m) => console.log(`warn  ${m}`));
  errors += report.errors.length;
  warnings += report.warnings.length;
  if (!report.errors.length) console.log(`ok    ${file}`);
  times.forEach((t) => console.log(t));
}

// Close-Up Challenge files.
const challengeDir = path.join(dir, "challenge");
const challengeFiles = fs.existsSync(challengeDir) ? sortContentFiles(fs.readdirSync(challengeDir)) : [];
const exists = (p: string) => fs.existsSync(path.join(root, "public", p));
const artworks = new Set<string>();
let allWorst = 0;
let allRight = 0;
for (const file of challengeFiles) {
  const name = label(`challenge/${file}`);
  fileCount++;
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(challengeDir, file), "utf8"));
  } catch (e) {
    console.log(`ERROR ${name}: invalid JSON (${(e as Error).message})`);
    errors++;
    continue;
  }
  const report = validateChallenge(data, name, base, exists);
  const d = data as { artworkId?: string; lessons?: { id: string }[] };
  if (d.artworkId && artworks.has(d.artworkId)) report.errors.push(`${name}: a second challenge file for "${d.artworkId}"`);
  if (d.artworkId) artworks.add(d.artworkId);
  for (const l of d.lessons ?? []) {
    if (ids.has(l.id)) report.errors.push(`${name}: duplicate lesson id "${l.id}"`);
    ids.add(l.id);
  }
  report.errors.forEach((m) => console.log(`ERROR ${m}`));
  report.warnings.forEach((m) => console.log(`warn  ${m}`));
  errors += report.errors.length;
  warnings += report.warnings.length;
  if (!report.errors.length) console.log(`ok    ${name}`);
  for (const t of report.times) {
    console.log(`        play ${t.play}: ${t.pair.join(" + ")}  ${t.right} s all right, ${t.worst} s all wrong`);
  }
  if (report.times.length) {
    const roundWorst = Math.max(...report.times.map((t) => t.worst));
    // The 12-minute cap is for the trail's Close-Up Challenge (its five rounds);
    // rounds of later works open per work in their chapter.
    const onTrail = [...levelArtwork].some(([lesson, art]) => art === d.artworkId && isTrailLevel(lesson));
    if (onTrail) {
      allWorst += roundWorst;
      allRight += Math.max(...report.times.map((t) => t.right));
    }
    // One work: its level plus its close-up round (PRODUCT.md "Three details").
    const lw = d.artworkId ? levelWorst.get(d.artworkId) : undefined;
    if (lw !== undefined) {
      const total = lw + roundWorst;
      // The 10-minute cap itself is checked in validateChallenge.
      console.log(`        work total (level + heaviest play, all wrong): ${fmt(total)} (cap ${fmt(LEVEL_TIME_MODEL.workCapSeconds)})`);
    }
  }
}
if (challengeFiles.length) {
  console.log(
    `\nClose-Up Challenge on the trail, heaviest pair of each round: ${(allRight / 60).toFixed(1)} min all right, ${(allWorst / 60).toFixed(1)} min all wrong (cap 12)`,
  );
  if (allWorst > 720) {
    console.log("ERROR the whole challenge can take more than 12 minutes");
    errors++;
  }
}

// The 0.6 catalogue.
const catalogueFile = catalogueName ?? "";
if (catalogueName && fs.existsSync(path.join(contentDir, catalogueFile))) {
  fileCount++;
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(contentDir, catalogueFile), "utf8"));
  } catch (e) {
    console.log(`ERROR ${catalogueFile}: invalid JSON (${(e as Error).message})`);
    errors++;
  }
  if (data !== undefined) {
    const report = validateCatalogue(data, catalogueFile, levelArtwork, new Date(), rules);
    report.errors.forEach((m) => console.log(`ERROR ${m}`));
    report.warnings.forEach((m) => console.log(`warn  ${m}`));
    errors += report.errors.length;
    warnings += report.warnings.length;
    if (!report.errors.length) console.log(`\nok    ${catalogueFile}`);
    const s = report.summary;
    console.log(
      `        ${s.modules} modules${s.appendix || rules.appendixRequired ? " + appendix" : ""}, ${s.works} works (${s.appendix} in the appendix), ${s.withLevel} with a level, ${s.notOnView} not on view`,
    );
  }
}

}

// The museum registry (PRODUCT.md "05 · Five museums").
const registryFile = "museums.json";
let museums: Museum[] = [];
if (fs.existsSync(path.join(contentDir, registryFile))) {
  fileCount++;
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(contentDir, registryFile), "utf8"));
  } catch (e) {
    console.log(`ERROR ${registryFile}: invalid JSON (${(e as Error).message})`);
    errors++;
  }
  if (data !== undefined) {
    const report = validateMuseums(data, registryFile, (name) => fs.existsSync(path.join(contentDir, name)));
    report.errors.forEach((m) => console.log(`ERROR ${m}`));
    errors += report.errors.length;
    if (!report.errors.length) console.log(`\nok    ${registryFile}`);
    museums = report.museums;
    const byStatus = (s: string) => report.museums.filter((m) => m.status === s).length;
    console.log(`        ${report.museums.length} museums: ${byStatus("live")} live, ${byStatus("next")} next, ${byStatus("planned")} planned`);
  }
}


// Each museum: the Louvre first (content/ itself), then every museum with a folder.
checkMuseum("louvre", contentDir, "modules.json", LOUVRE_RULES);
for (const m of museums) {
  if (m.id === "louvre") continue;
  const dir = path.join(contentDir, m.id);
  if (!fs.existsSync(dir) && !m.catalogue) continue;
  console.log(`\n== ${m.name} (content/${m.id}/)`);
  checkMuseum(m.id, dir, m.catalogue, { moduleCount: null, appendixRequired: false, urlPrefix: m.recordUrlPrefix ?? "https://" });
}

// The artist index (PRODUCT.md "Artist index"): content/artists.json, and for
// each museum how many works reach a named artist, and how many of those have a head.
const artistsFile = "artists.json";
if (fs.existsSync(path.join(contentDir, artistsFile))) {
  fileCount++;
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(path.join(contentDir, artistsFile), "utf8"));
  } catch (e) {
    console.log(`ERROR ${artistsFile}: invalid JSON (${(e as Error).message})`);
    errors++;
  }
  if (data !== undefined) {
    const report = validateArtists(data, artistsFile, AVATAR_IDS, (p) => fs.existsSync(path.join(root, "public", p)));
    report.errors.forEach((m) => console.log(`ERROR ${m}`));
    report.warnings.forEach((m) => console.log(`warn  ${m}`));
    errors += report.errors.length;
    warnings += report.warnings.length;
    if (!report.errors.length) console.log(`\nok    ${artistsFile}`);
    const a = report.artists;
    const withHead = new Set(a.filter((x) => x.head).map((x) => x.id));
    console.log(`        ${a.length} artists, ${withHead.size} with a head, ${a.filter((x) => x.portrait?.file).length} with a real portrait`);
    for (const m of museums) {
      if (!m.catalogue) continue;
      const cat = JSON.parse(fs.readFileSync(path.join(contentDir, m.catalogue), "utf8")) as { modules: { works: { artist: string }[] }[]; appendix?: { works: { artist: string }[] } };
      const works = [...cat.modules, ...(cat.appendix ? [cat.appendix] : [])].flatMap((x) => x.works);
      const named = works.filter((w) => artistsOf(w.artist, a).length);
      const headed = named.filter((w) => artistsOf(w.artist, a).some((id) => withHead.has(id)));
      console.log(`        ${m.shortName}: ${named.length} of ${works.length} works by a named artist, ${headed.length} with a head`);
    }
  }
}

console.log(`\n${fileCount} files, ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
