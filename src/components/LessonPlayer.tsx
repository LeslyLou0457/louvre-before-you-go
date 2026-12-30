"use client";

// Plays one level: story → question → branch → back to the main line, once
// per question (the count varies by work). A wrong pick is never shown as wrong (no red); it simply opens its
// branch. The player's spot is saved to localStorage as they go (lib/progress),
// so leaving or reloading mid-level resumes it, with a "Start over" link.
// Leaving or finishing goes back to where the level was opened from: its
// chapter, the cover, or (by default) the "Start here" trail (lib/origin).

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import Artwork from "./Artwork";
import Correction from "./Correction";
import LetterCard from "./LetterCard";
import SpotPicture from "./SpotPicture";
import CompareChips from "./CompareChips";
import Mentions from "./Mentions";
import { mentionsIn } from "@/lib/mentions";
import MuseumLabel from "./MuseumLabel";
import FoodBar from "./FoodBar";
import type { Bar } from "@/lib/museums";
import Stage, { stageSpeakerId } from "./Stage";
import { CloseDoodle } from "@/doodles";
import { moodFor, useScreenMotion } from "@/lib/motion";
import { originHref, originLabel, originQuery, readOrigin, TRAIL, type Origin } from "@/lib/origin";
import { clearPlace, getPlace, leslyMet, markComplete, markLeslyMet, savePlace } from "@/lib/progress";
import type { Artwork as ArtworkT, Lesson, Speaker } from "@/lib/types";
import { useMuseum, useMuseumBase } from "@/lib/museum-context";

/**
 * Lesly's one-time introduction. The costume is our own drawing of our
 * character, not a claim about any artwork.
 */
const leslyIntro = (callName: string, museum: string) =>
  museum === "nga"
    ? `Hi there, friend! I'm Lesly, a student at UVA in Virginia, and today I'll be your guide through the ${callName}'s world of art!`
    : museum === "uffizi"
    ? `Ciao, friend! I'm Lesly, a UVA student on a semester in Florence, and today I'll be your guide through the ${callName}'s world of art!`
    : museum === "palace-museum"
    ? `你好！Hello, friend! I'm Lesly, a UVA student on a semester in Beijing, and today I'll be your guide through the ${callName}'s treasures!`
    : museum === "rijksmuseum"
    ? `Hallo! I'm Lesly, a UVA student on a trip to Amsterdam, and your guide through the Rijksmuseum!`
    : museum === "van-gogh-museum"
    ? `Hallo! I'm Lesly, a UVA student on a trip to Amsterdam, and I'll walk with you through Vincent's life, one letter at a time!`
    : museum === "british-museum"
    ? `Hello! I'm Lesly, a UVA student in London, and today we see the whole world, one room at a time!`
    : museum === "met"
    ? `Hello! I'm Lesly, back in New York, and this time we're going all the way up Fifth Avenue!`
    : museum === "moma"
    ? `Hello! I'm Lesly, a UVA student on a weekend in New York, and your guide through modern art!`
    : `Welcome, my friend! I'm Lesly, a student at UVA, and today I'll be your guide through the ${callName}'s world of art!`;

type Props = {
  lesson: Lesson;
  artwork: ArtworkT;
  speakers: Record<string, Speaker>;
  imageAvailable: boolean;
  museumUrl?: string;
  questionCount: number;
  /** The museum's country food on the progress bar. */
  food?: Bar;
};

export default function LessonPlayer({ lesson, artwork, speakers, imageAvailable, museumUrl, questionCount, food = "baguette" }: Props) {
  const base = useMuseumBase();
  const { callName, id: museumId } = useMuseum();
  const router = useRouter();
  const [nodeId, setNodeId] = useState(lesson.start);
  const [answered, setAnswered] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  // `ready` is false until the saved spot has been read, so the first passage
  // doesn't flash before jumping to the saved one.
  const [ready, setReady] = useState(false);
  const [resumed, setResumed] = useState(false);
  const [origin, setOrigin] = useState<Origin>(TRAIL);
  const cardRef = useRef<HTMLDivElement>(null);

  // Pick up where the player left off. A spot whose node no longer exists in
  // the content is ignored (getPlace returns null) and the level starts over.
  useEffect(() => {
    setOrigin(readOrigin());
    const place = getPlace(lesson.id, Object.keys(lesson.nodes), questionCount);
    if (place && (place.node !== lesson.start || place.answered > 0)) {
      setNodeId(place.node);
      setAnswered(place.answered);
      setPicked(place.picked);
      setResumed(true);
    }
    setReady(true);
  }, [lesson, questionCount]);

  // Save the spot after every step; nothing to keep while still on the first passage.
  useEffect(() => {
    if (!ready) return;
    if (nodeId === lesson.start && answered === 0) clearPlace(lesson.id);
    else savePlace(lesson.id, { node: nodeId, answered, picked });
  }, [ready, lesson, nodeId, answered, picked]);

  function startOver() {
    clearPlace(lesson.id);
    setNodeId(lesson.start);
    setAnswered(0);
    setPicked(null);
    setResumed(false);
  }

  const node = lesson.nodes[nodeId];
  // Van Gogh Museum screens (PRODUCT.md "06"): a letter must be opened and a
  // thing found before the screen goes on. Reset on every new screen.
  const letter = node.type === "story" ? node.letter : undefined;
  const spot = node.type === "story" ? node.spot : undefined;
  const compare = node.type === "story" ? node.compare : undefined;
  const [opened, setOpened] = useState<string | null>(null);
  const [found, setFound] = useState<string | null>(null);
  const gateOpen = (!letter || opened === nodeId) && (!spot || found === nodeId);

  // Bring the new passage into view on small screens.
  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
  }, [nodeId]);

  function go(next: string | undefined) {
    if (next) {
      setNodeId(next);
      if (lesson.nodes[next]?.type !== "branch") setPicked(null);
      return;
    }
    markComplete(lesson.id);
    router.push(`${base}/lesson/${lesson.id}/done/${originQuery(origin)}`);
  }

  function choose(label: string, next: string) {
    setAnswered((n) => n + 1);
    setPicked(label);
    go(next);
  }

  const narrator = lesson.narrator ? speakers[lesson.narrator] : undefined;
  // Motion (PRODUCT.md "Motion"): head entrance, reaction and the progress fill.
  const voice = node.type === "question" ? undefined : node.voice;
  const motion = useScreenMotion(ready, nodeId, stageSpeakerId(lesson.narrator, voice), answered);
  const mood = moodFor(lesson.nodes, nodeId);

  // Meeting Lesly (PRODUCT.md "0.5 pages and interaction"): the first screen
  // in any level where the guide is on the stage gets her one-time
  // introduction; it stays on that screen and is remembered at once.
  const stageSpeaker = speakers[stageSpeakerId(lesson.narrator, voice) ?? ""];
  const ownAvatars = Object.values(speakers).map((sp) => sp.avatar);
  const guideOnStage = stageSpeaker?.kind === "guide";
  const [introAt, setIntroAt] = useState<string | null>(null);
  useEffect(() => {
    if (!ready || !guideOnStage || introAt !== null || leslyMet()) return;
    setIntroAt(nodeId);
    markLeslyMet();
  }, [ready, guideOnStage, introAt, nodeId]);
  const intro = introAt === nodeId && stageSpeaker ? leslyIntro(callName, museumId) : undefined;

  return (
    <main className="flex min-h-dvh flex-col pb-6">
      <header className="sticky top-0 z-10 flex items-center gap-3 bg-paper py-3">
        <Link
          href={originHref(origin, base)}
          aria-label={`Exit level: ${originLabel(origin).toLowerCase()}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-mat"
        >
          <CloseDoodle className="h-6 w-6" />
        </Link>
      </header>

      {resumed && (
        <p className="-mt-1 mb-3 flex flex-wrap items-baseline gap-x-3 font-hand text-lg text-muted">
          Picked up where you left off.
          <button type="button" onClick={startOver} className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
            Start over
          </button>
        </p>
      )}

      {/* The museum: photo on its mat, printed label beside it. On a long scroll
          (PRODUCT.md "Data format", `section`) the screen's section of the scroll
          is shown enlarged, full width, with the label under it. */}
      {spot ? (
        <section aria-label="Artwork">
          <SpotPicture
            key={nodeId}
            image={artwork.image}
            alt={`${artwork.title}, ${artwork.artist}`}
            spot={spot}
            done={found === nodeId}
            onDone={() => setFound(nodeId)}
          />
        </section>
      ) : node.section ? (
        <section aria-label="Artwork" className="flex flex-col gap-2">
          <Artwork
            key={node.section.image}
            image={node.section.image}
            title={artwork.title}
            artist={artwork.artist}
            alt={`${artwork.title}, section: ${node.section.label}`}
            available
            maxHeightClass="max-h-[34dvh]"
            className="soft-fade w-full"
          />
          <p className="font-hand text-lg leading-tight text-muted">Section: {node.section.label}</p>
          {/* The museum label once, on the first screen; later screens keep room for the scroll. */}
          {nodeId === lesson.start && <MuseumLabel artwork={artwork} museumUrl={museumUrl} callName={callName} small />}
        </section>
      ) : (
        <section aria-label="Artwork" className="flex items-start gap-3">
          <Artwork
            image={artwork.image}
            title={artwork.title}
            artist={artwork.artist}
            available={imageAvailable}
            className="w-[56%] shrink-0"
          />
          <MuseumLabel artwork={artwork} museumUrl={museumUrl} callName={callName} small />
        </section>
      )}

      <section
        key={nodeId}
        ref={cardRef}
        tabIndex={-1}
        aria-live="polite"
        className={`soft-fade mt-4 flex flex-1 flex-col gap-4 outline-none ${ready ? "" : "invisible"}`}
      >
        {node.type === "question" ? (
          <>
            <Stage narrator={narrator} speakers={speakers} enter={motion.enter} hero={motion.hero} talk={node.text} intro={intro} />
            {node.ask === "predict" && <p className="-mb-3 font-hand text-xl font-bold text-ultramarine">What happened next?</p>}
            <h2 className="font-hand text-[1.75rem] font-bold leading-tight">{node.text}</h2>
            <Mentions items={mentionsIn(node.text, ownAvatars)} />
            <div className="flex flex-col gap-3">
              {node.choices.map((c, i) => (
                <button
                  key={c.next + c.label}
                  type="button"
                  className="btn-option m-rise"
                  style={{ "--i": i } as CSSProperties}
                  onClick={() => choose(c.label, c.next)}
                >
                  {c.chip ? (
                    <span className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full border-2 border-ink" style={{ background: c.chip }} />
                      {c.label}
                    </span>
                  ) : (
                    c.label
                  )}
                </button>
              ))}
            </div>
          </>
        ) : letter || spot || compare ? (
          // A screen with something to do: no tap-anywhere; its own Continue, shown once the task is done.
          <div className="flex flex-1 flex-col gap-4">
            <Stage narrator={narrator} voice={node.voice} speakers={speakers} enter={motion.enter} hero={motion.hero} mood={mood} intro={intro} />
            {letter && <p className="-mb-2 font-hand text-xl font-bold text-ultramarine">A letter arrives</p>}
            {spot && <p className="-mb-2 font-hand text-xl font-bold text-ultramarine">Find it in the painting</p>}
            {compare && <p className="-mb-2 font-hand text-xl font-bold text-ultramarine">Then and now</p>}
            <p>{node.text}</p>
            {letter && <LetterCard letter={letter} open={opened === nodeId} onOpen={() => setOpened(nodeId)} />}
            {spot && <p className="rounded-2xl border-2 border-ink bg-mat px-4 py-2 font-hand text-[1.4rem] leading-snug">{spot.say}</p>}
            {compare && <CompareChips compare={compare} />}
            {gateOpen && (
              <span className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] -mx-4 mt-auto flex justify-end bg-paper px-4 pt-2 pb-2">
                <button type="button" onClick={() => go(node.next)} className="btn-primary m-rise">
                  {node.next ? "Continue →" : "Finish level"}
                </button>
              </span>
            )}
          </div>
        ) : node.type === "story" && node.quiet ? (
          // A screen about his illness or death (PRODUCT.md "06"): no head, no voice,
          // nothing moves; the plain text on a calm panel, then Continue.
          <button type="button" onClick={() => go(node.next)} className="flex flex-1 flex-col gap-4 text-left">
            <p className="rounded-2xl bg-quiet px-5 py-6 leading-relaxed">{node.text}</p>
            <span className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] -mx-4 mt-auto flex justify-end bg-paper px-4 pt-2 pb-2">
              <span className="btn-primary">{node.next ? "Continue →" : "Finish level"}</span>
            </span>
          </button>
        ) : (
          <button type="button" onClick={() => go(node.next)} className="flex flex-1 flex-col gap-4 text-left">
            <Stage narrator={narrator} voice={node.voice} speakers={speakers} enter={motion.enter} hero={motion.hero} mood={mood} intro={intro} />
            {node.type === "branch" && picked && (
              <span className="flex flex-wrap items-center gap-2 font-hand text-lg text-muted">
                You picked
                <span className="m-chip btn-option min-h-0 w-auto border-ultramarine py-0.5 text-lg">{picked}</span>
              </span>
            )}
            <p>{node.text}</p>
            <Mentions
              items={mentionsIn(
                [node.text, node.type === "branch" ? node.correction?.tempting : "", node.type === "branch" ? node.correction?.truth : ""].join(" "),
                ownAvatars,
              )}
            />
            {node.type === "branch" && node.correction && <Correction correction={node.correction} />}
            {/* Kept in view: on a phone a long correction card would push it below
                the fold, so it sticks to the bottom edge on a paper band. Layout
                only; nothing moves. */}
            <span className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] -mx-4 mt-auto flex justify-end bg-paper px-4 pt-2 pb-2">
              <span className="btn-primary">{node.next ? "Continue →" : "Finish level"}</span>
            </span>
          </button>
        )}
      </section>

      {/* The baguette progress bar (PRODUCT.md "Baguette progress"), levels only. */}
      {/* Pinned to the bottom edge so it is always in view; the Continue band sits just above it. */}
      <div className={`sticky bottom-0 z-10 -mx-4 -mb-6 bg-paper px-4 pb-[env(safe-area-inset-bottom)] ${ready ? "" : "invisible"}`}>
        <FoodBar food={food} answered={answered} total={questionCount} chomp={motion.filled !== undefined} />
      </div>
    </main>
  );
}
