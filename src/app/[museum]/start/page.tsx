import type { Metadata } from "next";
import Link from "next/link";
import ChallengeRoute from "@/components/ChallengeRoute";
import Journey from "@/components/Journey";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { StarDoodle, UnderlineDoodle } from "@/doodles";
import { getChallenge } from "@/lib/challenge";
import { getJourney } from "@/lib/content";
import { trailStops } from "@/lib/catalogue";
import { getMuseum, bookParams } from "@/lib/museum-registry";

export const generateStaticParams = bookParams;

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  const t = getMuseum((await params).museum).bookTitle;
  return { title: `Start here · ${t}` };
}

// The "Start here" trail (PRODUCT.md "Structure and navigation"): the 0.5
// level route and its Close-Up Challenge, unchanged, moved here from `/` when
// the cover became home. Same lesson ids, same progress keys.
export default async function StartHere({ params }: MuseumParams) {
  const { museum } = await params;
  const t = getMuseum(museum).bookTitle;
  const journey = getJourney(museum);
  return (
    <main className={`soft-fade pt-8 ${TAB_BAR_SPACE}`}>
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-muted">{t} · 5 masterpieces</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <h1 className="font-hand text-[2.6rem] font-bold leading-none">Start here</h1>
          <StarDoodle className="h-12 w-12 shrink-0" />
        </div>
        <UnderlineDoodle className="mt-1 h-3 w-48" />
        <p className="mt-3 text-muted">
          One small story a day. See it before you go; recognise it when you&apos;re there.
        </p>
      </header>

      {journey.length > 0 ? (
        <>
          <Journey items={journey} stops={trailStops(museum, journey.map((j) => j.id))} />
          <ChallengeRoute items={getChallenge(museum)} levelIds={journey.map((j) => j.id)} />
        </>
      ) : (
        // A museum's five come once its levels are built ("05 · Five museums", build order).
        <p className="wobbly-alt border-2 border-ink bg-mat px-5 py-4">
          The five starter masterpieces come once this museum&apos;s first levels are ready. Until then, open the
          contents and pick any work.
        </p>
      )}

      <footer className="mt-12 flex flex-wrap items-center gap-x-6 border-t border-line pt-4 text-sm">
        <Link href={`/${museum}/about/`} className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
          About &amp; sources
        </Link>
      </footer>

      <TabBar active="cover" />
    </main>
  );
}
