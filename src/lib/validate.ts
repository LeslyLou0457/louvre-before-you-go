// Content checks shared by the build (src/lib/content.ts) and
// `npm run check-content` (scripts/check-content.ts).
// Keep this file free of runtime imports other than ./avatar-ids.ts and
// ./level-time.ts so Node can run it directly.

import type { Compare, Correction, ContentFile, LessonNode, Letter, Spot, Voice as LessonNodeVoice } from "./types";
import { AVATAR_IDS } from "./avatar-ids.ts";
import { LEVEL_TIME_MODEL, levelTime } from "./level-time.ts";

/**
 * Questions per level (PRODUCT.md "Rules for one level", decided 2026-10-19,
 * written into the spec 2026-12-14): the count follows the sourced content,
 * with no maximum; fewer than 3 fails. The hard limit is time: one work, level
 * plus close-up round, within 10 minutes (checked in validate-challenge.ts).
 */
export const MIN_QUESTIONS_PER_LEVEL = 3;
export const WORD_LIMITS = { story: 45, branch: 40, question: 15 } as const;
export const VOICE_WORD_LIMITS = { imagined: 25, quote: 30 } as const;
export const CORRECTION_WORD_LIMITS = { verdict: 6, tempting: 30, truth: 35, evidence: 35 } as const;
const CORRECTION_KINDS = ["near-miss", "myth"];
const SPEAKER_KINDS = ["artist", "person", "guide"];

export type Report = { errors: string[]; warnings: string[] };

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

/** Checks one parsed content file. `file` is only used in messages. */
export function validateContent(data: unknown, file: string): Report {
  const errors: string[] = [];
  const warnings: string[] = [];
  const err = (m: string) => errors.push(`${file}: ${m}`);
  const warn = (m: string) => warnings.push(`${file}: ${m}`);

  const d = data as Partial<ContentFile>;
  if (!d || typeof d !== "object") {
    err("not a JSON object");
    return { errors, warnings };
  }
  for (const k of ["id", "name", "city"] as const) {
    if (!isNonEmptyString(d.museum?.[k])) err(`museum.${k} is missing`);
  }
  for (const k of ["id", "title", "artist", "year", "image", "imageCredit"] as const) {
    if (!isNonEmptyString(d.artwork?.[k])) err(`artwork.${k} is missing`);
  }
  for (const k of ["medium", "dimensions", "museumUrl"] as const) {
    const v = d.artwork?.[k];
    if (v !== undefined && typeof v !== "string") err(`artwork.${k} must be a string`);
  }
  // Optional venue: a bonus work kept in another museum (PRODUCT.md "Bonus: a small museum next door").
  const venue = (d.artwork as { venue?: { name?: unknown; callName?: unknown } } | undefined)?.venue;
  if (venue !== undefined && !(venue && isNonEmptyString(venue.name) && isNonEmptyString(venue.callName))) {
    err("artwork.venue needs name and callName");
  }
  // Optional speakers map.
  const speakers = d.speakers ?? {};
  if (d.speakers !== undefined && (typeof d.speakers !== "object" || Array.isArray(d.speakers))) {
    err("speakers must be an object keyed by speaker id");
  } else {
    for (const [id, sp] of Object.entries(speakers)) {
      if (!isNonEmptyString(sp?.name)) err(`speakers.${id}.name is missing`);
      if (!isNonEmptyString(sp?.avatar)) err(`speakers.${id}.avatar is missing`);
      else if (!(AVATAR_IDS as readonly string[]).includes(sp.avatar)) {
        err(`speakers.${id}.avatar "${sp.avatar}" has no drawing in src/doodles/avatars.tsx (known: ${AVATAR_IDS.join(", ")})`);
      }
      if (!SPEAKER_KINDS.includes(sp?.kind)) err(`speakers.${id}.kind must be one of ${SPEAKER_KINDS.join(", ")}`);
      if (sp?.pronoun !== undefined && sp.pronoun !== "his" && sp.pronoun !== "her") err(`speakers.${id}.pronoun must be "his" or "her"`);
    }
  }

  if (!Array.isArray(d.lessons) || d.lessons.length === 0) {
    err("lessons must be a non-empty array");
    return { errors, warnings };
  }

  d.lessons.forEach((lesson, li) => {
    const where = `lesson ${lesson?.id ?? li}`;
    if (!isNonEmptyString(lesson?.id)) err(`${where}: id is missing`);
    if (!isNonEmptyString(lesson?.title)) err(`${where}: title is missing`);
    if (typeof lesson?.order !== "number") err(`${where}: order must be a number`);
    if (!isNonEmptyString(lesson?.takeaway)) err(`${where}: takeaway is missing`);
    if (!Array.isArray(lesson?.sources) || lesson.sources.filter(isNonEmptyString).length === 0) {
      err(`${where}: sources must not be empty`);
    }
    if (lesson?.narrator !== undefined && !(lesson.narrator in speakers)) {
      err(`${where}: narrator "${lesson.narrator}" is not in speakers`);
    }
    const nodes = lesson?.nodes;
    if (!nodes || typeof nodes !== "object") {
      err(`${where}: nodes is missing`);
      return;
    }
    if (!isNonEmptyString(lesson.start) || !(lesson.start in nodes)) {
      err(`${where}: start "${lesson.start}" is not a node`);
      return;
    }

    let questions = 0;
    let ends = 0;
    for (const [id, raw] of Object.entries(nodes)) {
      const node = raw as LessonNode;
      const at = `${where}, node ${id}`;
      if (!["story", "question", "branch"].includes(node?.type)) {
        err(`${at}: unknown type "${(node as { type?: string })?.type}"`);
        continue;
      }
      if (!isNonEmptyString(node.text)) err(`${at}: text is missing`);
      const voice = (node as { voice?: unknown }).voice as LessonNodeVoice | undefined;
      if (voice !== undefined) {
        if (node.type === "question") warn(`${at}: voice on a question is ignored`);
        if (!isNonEmptyString(voice?.speaker) || !(voice.speaker in speakers)) {
          err(`${at}: voice.speaker "${voice?.speaker}" is not in speakers`);
        }
        if (!isNonEmptyString(voice?.text)) err(`${at}: voice.text is missing`);
        if (voice?.kind !== "imagined" && voice?.kind !== "quote") {
          err(`${at}: voice.kind must be "imagined" or "quote"`);
        } else {
          if (isNonEmptyString(voice.text) && words(voice.text) > VOICE_WORD_LIMITS[voice.kind]) {
            warn(`${at}: voice has ${words(voice.text)} words (limit ${VOICE_WORD_LIMITS[voice.kind]})`);
          }
          if (voice.kind === "imagined" && isNonEmptyString(voice.text) && /["\u201c\u201d\u00ab\u00bb]/.test(voice.text)) {
            err(`${at}: an imagined line must not contain quotation marks (it is never presented as a real quote)`);
          }
          if (voice.kind === "quote") {
            if (!isNonEmptyString(voice.cite)) err(`${at}: a quote needs voice.cite`);
            if (!isNonEmptyString(voice.source)) err(`${at}: a quote needs voice.source`);
            else if (!lesson.sources?.includes(voice.source)) err(`${at}: quote source is not in the level's sources`);
          }
        }
      }
      const correction = (node as { correction?: unknown }).correction as Correction | undefined;
      if (correction !== undefined) {
        if (node.type !== "branch") warn(`${at}: correction only shows on a branch`);
        if (!correction || typeof correction !== "object") {
          err(`${at}: correction must be an object`);
        } else {
          for (const k of ["tempting", "truth", "evidence"] as const) {
            if (!isNonEmptyString(correction[k])) err(`${at}: correction.${k} is missing`);
          }
          if (correction.verdict !== undefined && !isNonEmptyString(correction.verdict)) {
            err(`${at}: correction.verdict must be a non-empty string`);
          }
          if (correction.kind !== undefined && !CORRECTION_KINDS.includes(correction.kind)) {
            err(`${at}: correction.kind must be one of ${CORRECTION_KINDS.join(", ")}`);
          }
          for (const k of ["verdict", "tempting", "truth", "evidence"] as const) {
            const v = correction[k];
            if (isNonEmptyString(v) && words(v) > CORRECTION_WORD_LIMITS[k]) {
              warn(`${at}: correction.${k} has ${words(v)} words (limit ${CORRECTION_WORD_LIMITS[k]})`);
            }
          }
        }
      }
      // Van Gogh Museum interactions (PRODUCT.md "06 · The Van Gogh Museum").
      const extra = node as { letter?: Letter; spot?: Spot; compare?: Compare; ask?: unknown };
      const used = ["letter", "spot", "compare"].filter((k) => (extra as Record<string, unknown>)[k] !== undefined);
      if (used.length && node.type !== "story") err(`${at}: ${used.join(", ")} only works on a story node`);
      if (used.length > 1) err(`${at}: use one of letter, spot, compare per screen`);
      const quiet = (node as { quiet?: unknown }).quiet;
      if (quiet !== undefined) {
        if (quiet !== true) err(`${at}: quiet must be true or left out`);
        if (node.type !== "story") err(`${at}: quiet only works on a story node`);
        else if (node.voice || used.length) err(`${at}: a quiet screen has no voice, letter, spot or compare`);
      }
      if (extra.letter !== undefined) {
        const l = extra.letter;
        if (!Array.isArray(l?.postmark) || l.postmark.length === 0 || !l.postmark.every(isNonEmptyString)) err(`${at}: letter.postmark needs lines`);
        for (const k of ["to", "quote", "cite", "source"] as const) if (!isNonEmptyString(l?.[k])) err(`${at}: letter.${k} is missing`);
        if (isNonEmptyString(l?.quote) && words(l.quote) > VOICE_WORD_LIMITS.quote) warn(`${at}: letter quote has ${words(l.quote)} words (limit ${VOICE_WORD_LIMITS.quote})`);
        if (isNonEmptyString(l?.source) && !lesson.sources?.includes(l.source)) err(`${at}: letter source is not in the level's sources`);
      }
      if (extra.spot !== undefined) {
        const s = extra.spot, b = s?.box;
        if (!isNonEmptyString(s?.say)) err(`${at}: spot.say is missing`);
        if (!isNonEmptyString(s?.found)) err(`${at}: spot.found is missing`);
        const ok = b && [b.x, b.y, b.w, b.h].every((v) => typeof v === "number" && v >= 0 && v <= 1) && b.w > 0 && b.h > 0 && b.x + b.w <= 1.0001 && b.y + b.h <= 1.0001;
        if (!ok) err(`${at}: spot.box needs x, y, w, h as fractions of the photo (0–1), inside it`);
      }
      if (extra.compare !== undefined) {
        const c = extra.compare;
        for (const k of ["then", "now"] as const) {
          if (!isNonEmptyString(c?.[k]?.label)) err(`${at}: compare.${k}.label is missing`);
          if (!/^#[0-9a-fA-F]{6}$/.test(c?.[k]?.color ?? "")) err(`${at}: compare.${k}.color must be a #rrggbb colour`);
        }
      }
      if (extra.ask !== undefined && !(node.type === "question" && extra.ask === "predict")) err(`${at}: ask must be "predict", on a question`);
      const limit = WORD_LIMITS[node.type];
      if (isNonEmptyString(node.text) && words(node.text) > limit) {
        warn(`${at}: ${words(node.text)} words (limit ${limit})`);
      }
      if (node.type === "question") {
        questions++;
        if (!Array.isArray(node.choices) || node.choices.length < 2 || node.choices.length > 3) {
          err(`${at}: needs 2–3 choices`);
          continue;
        }
        const hasRight = node.choices.some((c) => c?.correct === true);
        node.choices.forEach((c, ci) => {
          if (!isNonEmptyString(c?.label)) err(`${at}: choice ${ci + 1} has no label`);
          if (c?.chip !== undefined && !/^#[0-9a-fA-F]{6}$/.test(c.chip)) err(`${at}: choice ${ci + 1} chip must be a #rrggbb colour`);
          if (!(c?.next in nodes)) {
            err(`${at}: choice ${ci + 1} next "${c?.next}" is not a node`);
            return;
          }
          // A wrong pick should be corrected; a right pick needs no correction.
          const target = nodes[c.next] as { correction?: unknown };
          if (hasRight && c.correct !== true && target.correction === undefined) {
            warn(`${at}: wrong choice ${ci + 1} ("${c.label}") leads to a branch with no correction`);
          }
          if (c.correct === true && target.correction !== undefined) {
            warn(`${at}: right choice ${ci + 1} leads to a branch with a correction`);
          }
        });
      } else if (node.next === undefined) {
        ends++;
      } else if (!(node.next in nodes)) {
        err(`${at}: next "${node.next}" is not a node`);
      }
    }
    if (questions < MIN_QUESTIONS_PER_LEVEL) {
      err(`${where}: has ${questions} questions, needs at least ${MIN_QUESTIONS_PER_LEVEL}`);
    }
    // Time budget (PRODUCT.md "Three details"): the hard cap is per work (level
    // plus close-up, validate-challenge.ts); a level over 7 minutes only warns.
    const t = levelTime(nodes as Record<string, LessonNode>, lesson.start);
    if (t) {
      // Whole seconds first, so 419.6 s reads 7:00, never 6:60.
      const fmt = (x: number) => {
        const r = Math.round(x);
        return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
      };
      if (t.worst > LEVEL_TIME_MODEL.capSeconds) {
        warn(`${where}: takes ${fmt(t.worst)} on the slowest path (over ${fmt(LEVEL_TIME_MODEL.capSeconds)}; the work must still fit ${fmt(LEVEL_TIME_MODEL.workCapSeconds)} with its close-up)`);
      }
    }
    if (ends === 0) err(`${where}: no end node (a story or branch without "next")`);

    // Every node reachable from start.
    const seen = new Set<string>();
    const stack = [lesson.start];
    while (stack.length) {
      const id = stack.pop()!;
      if (seen.has(id) || !(id in nodes)) continue;
      seen.add(id);
      const n = nodes[id] as LessonNode;
      if (n.type === "question") n.choices?.forEach((c) => stack.push(c.next));
      else if (n.next) stack.push(n.next);
    }
    for (const id of Object.keys(nodes)) {
      if (!seen.has(id)) warn(`${where}: node ${id} is never reached`);
    }
  });

  return { errors, warnings };
}

/** Filenames picked up as content: a number prefix, then a name, then .json. */
export const CONTENT_FILE = /^(\d+)-.+\.json$/;

export function sortContentFiles(files: string[]): string[] {
  return files
    .filter((f) => CONTENT_FILE.test(f))
    .sort((a, b) => Number(a.match(CONTENT_FILE)![1]) - Number(b.match(CONTENT_FILE)![1]) || a.localeCompare(b));
}
