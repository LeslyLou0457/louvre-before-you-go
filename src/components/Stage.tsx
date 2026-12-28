// The character layer: the beige "stage" under the artwork. A node with a
// `voice` shows the speaker's head and an ink speech bubble with their line
// (handwriting); an imagined line is tagged as not the speaker's own words, a quote shows quotation
// marks and its citation. A node without a voice shows the level's narrator
// with no bubble. No narrator and no voice: no stage.
// On a question screen the question is the narrator's spoken line: the
// player passes it as `talk`, so the narrator's mouth moves while it is new,
// with no bubble and no new words (the question is printed below the stage);
// the head is then drawn at the talking size, 56 px, so the mouth can be seen.
//
// Motion (PRODUCT.md "Motion"): the head rises in on the first screen of a
// visit or when the speaker changes (`enter`), reacts to the answer (`mood`),
// lifts and chatters while its line is new, and floats; the bubble pops from
// its tail with the whole line already in it. Nothing here waits.
//
// `intro`: the guide's one-time introduction (PRODUCT.md "0.5 pages and
// interaction"), one extra handwritten line on the stage the first time a
// player meets her; the player decides when, the stage only shows it.
//
// `hero`: the first screen a narrator is on in a level. A big head (about two
// thirds of the screen width) pops in with a springy entrance and says one
// short hello (heroLine), then shrinks smoothly into its normal place on the
// stage (a FLIP from the big head's box) and the screen carries on. A tap on
// the big head skips ahead. Under prefers-reduced-motion: only the final state.

import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Head, type Mood } from "@/doodles/avatars";
import type { Speaker, Voice } from "@/lib/types";
import { useMuseum } from "@/lib/museum-context";
import { isImaginedPortrait } from "@/lib/avatar-ids";

type Props = {
  narrator?: Speaker;
  voice?: Voice;
  speakers: Record<string, Speaker>;
  enter?: boolean;
  mood?: Mood;
  /** No-voice stage only: the line the narrator is saying (the question prompt). */
  talk?: string;
  /** A one-time line introducing the speaker, shown under the head. */
  intro?: string;
  /** First screen of this narrator in the level: big head pops in, then shrinks. */
  hero?: boolean;
};

/** Head sizes (px). Normal sizes leave a ~150 px bubble at a 320 px screen. */
const HEAD = { voice: 92, talk: 92, quiet: 80 };
const HERO_MS = 2600;

/** The one line the big head says, with the museum's greeting ("Bonjour!", "Hello!"). */
export function heroLine(speaker: Pick<Speaker, "name" | "kind">, greeting = "Bonjour!"): string {
  // A full-width mark ("你好！") carries its own space.
  const g = /[\u3000-\u303f\uff00-\uffef]$/.test(greeting) ? greeting : `${greeting} `;
  return speaker.kind === "guide" ? `${g}I'm ${speaker.name}, your guide.` : `${g}I'm ${speaker.name}.`;
}

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * The tag under an imagined line (PRODUCT.md "Data format"): an artist's or
 * a person's line says plainly that the words are not theirs; Lesly, the guide
 * we invented, keeps the older tag, since every line of hers is ours.
 */
export function imaginedTag(speaker: Pick<Speaker, "kind" | "pronoun">): string {
  if (speaker.kind === "guide") return "Imagined voice, built from sourced facts";
  return `Imagined voice · not ${speaker.pronoun ?? "his"} own words`;
}

/** Who is on the stage for this node: the voice's speaker, else the narrator. */
export function stageSpeakerId(narratorId: string | undefined, voice: Voice | undefined): string | undefined {
  return voice ? voice.speaker : narratorId;
}

export default function Stage(props: Props) {
  const { hero, voice, speakers, narrator } = props;
  const { greeting } = useMuseum();
  const speaker = voice ? speakers[voice.speaker] : narrator;
  // Derived, not stored: `hero` turns on only once the player is ready.
  const [done, setDone] = useState(false);
  const big = !!hero && !done && !reducedMotion();
  const from = useRef<DOMRect | null>(null);
  const heroRef = useRef<HTMLSpanElement>(null);
  const smallRef = useRef<HTMLDivElement>(null);

  function shrink() {
    from.current = heroRef.current?.getBoundingClientRect() ?? null;
    setDone(true);
  }
  useEffect(() => {
    if (!big) return;
    const t = setTimeout(shrink, HERO_MS);
    return () => clearTimeout(t);
  }, [big]);
  // FLIP: the small head starts where the big one was and settles into place.
  useLayoutEffect(() => {
    if (big || !from.current) return;
    const el = smallRef.current?.querySelector<HTMLElement>(".hd");
    const a = from.current;
    from.current = null;
    if (!el?.animate) return;
    const b = el.getBoundingClientRect();
    const k = a.width / b.width;
    el.animate(
      [
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${k})`, transformOrigin: "0 0" },
        { transform: "none", transformOrigin: "0 0" },
      ],
      { duration: 560, easing: "cubic-bezier(.3,1.25,.5,1)" },
    );
  }, [big]);

  if (!speaker) return null;
  if (big) {
    return (
      <div
        className="hero-stage flex flex-col items-center gap-3 bg-stage px-3 pb-4 pt-5"
        onClick={(e) => {
          e.stopPropagation();
          shrink();
        }}
      >
        <span ref={heroRef} className="hero-head m-hero">
          <Head speaker={speaker} size={240} mood={undefined} talk={heroLine(speaker, greeting)} enter={false} />
        </span>
        <p className="m-hero-line wobbly-alt border-2 border-ink bg-mat px-4 py-2 text-center font-hand text-[1.3rem] leading-snug">
          {heroLine(speaker, greeting)}
        </p>
        {isImaginedPortrait(speaker.avatar) && <p className="text-xs text-muted">Imagined portrait: no likeness of {speaker.pronoun === "her" ? "her" : "him"} survives</p>}
      </div>
    );
  }
  return (
    <div ref={smallRef}>
      <StageBody {...props} enter={props.enter && !hero} />
    </div>
  );
}

function StageBody({ narrator, voice, speakers, enter, mood, talk, intro }: Props) {
  const speaker = (voice ? speakers[voice.speaker] : narrator)!;

  const introLine = intro ? (
    <p className="border-t border-line pt-1.5 font-hand text-lg leading-snug text-ink">{intro}</p>
  ) : null;

  if (!voice) {
    const row = (
      <div className={`flex items-center gap-3 ${introLine ? "" : "bg-stage px-3 py-2"}`}>
        <Head speaker={speaker} size={talk ? HEAD.talk : HEAD.quiet} enter={enter} mood={mood} talk={talk} />
        <span className="font-hand text-lg leading-tight text-muted">
          {speaker.name}
          {isImaginedPortrait(speaker.avatar) && <span className="block font-sans text-xs">Imagined portrait</span>}
        </span>
      </div>
    );
    if (!introLine) return row;
    return (
      <div className="flex flex-col gap-1.5 bg-stage px-3 py-2">
        {row}
        {introLine}
      </div>
    );
  }

  const isQuote = voice.kind === "quote";
  return (
    <figure className="flex flex-col gap-1.5 bg-stage px-3 py-3">
      <div className="flex items-start gap-2">
        <Head speaker={speaker} size={HEAD.voice} boxClassName="mt-1" enter={enter} mood={mood} talk={voice.text} />
        <div
          className="m-bubble relative flex-1 pl-2"
          style={{ "--bubble-delay": enter ? "200ms" : mood ? "120ms" : "80ms" } as CSSProperties}
        >
          {/* Bubble tail, drawn in the same ink line as the bubble. */}
          <svg viewBox="0 0 14 20" className="absolute left-0 top-5 h-5 w-3.5" aria-hidden="true">
            <path d="M14 2 Q6 8 0.8 10.5 Q6.5 12.5 14 18" fill="var(--color-mat)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <blockquote className="wobbly-alt border-2 border-ink bg-mat px-4 py-2.5 font-hand text-[1.3rem] leading-snug">
            {isQuote ? <>&ldquo;{voice.text}&rdquo;</> : voice.text}
          </blockquote>
        </div>
      </div>
      <figcaption className="pl-1 text-xs leading-snug text-muted">
        <span className="font-hand text-base text-ink">{speaker.name}</span>
        {isImaginedPortrait(speaker.avatar) && <span> · Imagined portrait</span>}
        <br />
        {isQuote ? <cite className="not-italic">{voice.cite ?? "Source TBD"}</cite> : imaginedTag(speaker)}
      </figcaption>
      {introLine}
    </figure>
  );
}
