"use client";

// Close-Up Challenge cleared page: repeats the merge lines of the
// questions just played (the pair is worked out from the play counter, which
// moved on when the round was finished), then points to the next round. A
// round opened from a chapter (`?from=09`) goes back to that chapter instead
// (lib/origin); the trail's "next close-up" only shows on the trail.

import Link from "next/link";
import { type CSSProperties, useEffect, useState } from "react";
import LuluFullCard from "./LuluFullCard";
import MuseumLabel from "./MuseumLabel";
import { StarDoodle, UnderlineDoodle } from "@/doodles";
import { Head } from "@/doodles/avatars";
import { originHref, originLabel, readOrigin, TRAIL, type Origin } from "@/lib/origin";
import { getPlays } from "@/lib/progress";
import { roundPair } from "@/lib/rotation";
import type { Artwork, Speaker } from "@/lib/types";
import { useMuseum, useMuseumBase } from "@/lib/museum-context";

type Props = {
  id: string;
  pool: string[];
  roundSize: number;
  /** Merge line per pool question (intro id). */
  merges: Record<string, string>;
  artwork: Artwork;
  museumUrl?: string;
  next?: { id: string; title: string };
  /** The round's narrator, who hops once above the stars. */
  narrator?: Speaker;
  /** One of the trail's five rounds (the "next close-up" line belongs to the trail). */
  onTrail: boolean;
};

export default function RoundCleared({ id, pool, roundSize, merges, artwork, museumUrl, next, narrator, onTrail }: Props) {
  const base = useMuseumBase();
  const { callName } = useMuseum();
  const [pair, setPair] = useState<string[] | null>(null);
  const [origin, setOrigin] = useState<Origin>(TRAIL);

  useEffect(() => {
    setPair(roundPair(pool, Math.max(0, getPlays(id) - 1), roundSize));
    setOrigin(readOrigin());
  }, [id, pool, roundSize]);
  const trailView = onTrail && origin.kind === "trail";

  return (
    <main className="soft-fade flex min-h-dvh flex-col gap-6 py-8">
      {/* Same small celebration as a level (PRODUCT.md "Motion"). */}
      {narrator && (
        <div className="flex justify-center">
          <Head speaker={narrator} size={52} mood="hop" />
        </div>
      )}
      <div className="flex items-end justify-center gap-2" aria-hidden="true">
        <StarDoodle className="m-star h-10 w-10 -rotate-12" style={{ "--i": 1 } as CSSProperties} />
        <StarDoodle className="m-star h-16 w-16" style={{ "--i": 0 } as CSSProperties} />
        <StarDoodle className="m-star h-10 w-10 rotate-12" style={{ "--i": 2 } as CSSProperties} />
      </div>
      <div className="text-center">
        <h1 className="font-hand text-[2.4rem] font-bold leading-none">Close-up cleared!</h1>
        <UnderlineDoodle className="mx-auto mt-1 h-3 w-40" draw />
      </div>

      {/* Lulu, full after the close-up's baguette. */}
      <LuluFullCard pickBy={`close-up:${id}`} />

      {/* The merge lines arrive with the card. */}
      <section className={`wobbly-alt border-[2.5px] border-ink bg-mat px-5 py-4 ${pair ? "m-takeaway" : "invisible"}`}>
        <h2 className="font-hand text-2xl font-bold">What you saw up close</h2>
        <ul className="mt-2 flex flex-col gap-3">
          {(pair ?? []).map((q) => (
            <li key={q} className="flex gap-2">
              <StarDoodle className="mt-1.5 h-4 w-4 shrink-0" />
              <span>{merges[q]}</span>
            </li>
          ))}
        </ul>
      </section>

      <div>
        <MuseumLabel artwork={artwork} museumUrl={museumUrl} callName={callName} />
      </div>

      <div className="mt-auto flex flex-col items-center gap-3">
        {trailView &&
          (next ? (
            <p className="text-center font-hand text-xl">
              Next close-up: <span className="font-bold">{next.title}</span>
            </p>
          ) : (
            <p className="text-center font-hand text-xl">That was the last close-up. You&apos;ve looked hard at all five.</p>
          ))}
        <Link href={originHref(origin, base)} className="btn-primary w-full">
          {originLabel(origin)}
        </Link>
        {trailView && next && (
          <Link href={`${base}/challenge/${next.id}/`} className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
            Start the next close-up now
          </Link>
        )}
        {pool.length > roundSize && (
          <p className="text-center font-hand text-lg text-muted">Play this one again for different close-ups.</p>
        )}
      </div>
    </main>
  );
}
