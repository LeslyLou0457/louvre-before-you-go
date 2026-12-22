import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoundCleared from "@/components/RoundCleared";
import { getRound, getRounds, getTrailRounds, mergeLines } from "@/lib/challenge";
import { museumLink, getLevel } from "@/lib/content";
import { getMuseum, getBookMuseums } from "@/lib/museum-registry";

export const dynamicParams = false;

// Every museum's pages at once ("bottom up"), so a museum with none adds nothing.
export function generateStaticParams() {
  return getBookMuseums().flatMap((m) => getRounds(m.id).map((r) => ({ museum: m.id, id: r.lesson.id })));
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const t = getMuseum(museum).bookTitle;
  const round = getRound(id, museum);
  return { title: round ? `Close-up cleared: ${round.artwork.title} · ${t}` : t };
}

export default async function ChallengeDonePage({ params }: Params) {
  const { museum, id } = await params;
  const round = getRound(id, museum);
  if (!round) notFound();
  // The trail's rounds go on to the next trail round; a chapter's round returns to its chapter.
  const trail = getTrailRounds(museum);
  const at = trail.findIndex((r) => r.lesson.id === round.lesson.id);
  const next = at >= 0 ? trail[at + 1] : undefined;
  const level = getLevel(round.levelId, museum);
  return (
    <RoundCleared
      id={round.lesson.id}
      pool={round.lesson.pool}
      roundSize={round.lesson.roundSize}
      merges={mergeLines(round)}
      artwork={round.artwork}
      museumUrl={level ? museumLink(level) : undefined}
      next={next ? { id: next.lesson.id, title: next.artwork.title } : undefined}
      onTrail={at >= 0}
      narrator={round.lesson.narrator ? round.speakers[round.lesson.narrator] : undefined}
    />
  );
}
