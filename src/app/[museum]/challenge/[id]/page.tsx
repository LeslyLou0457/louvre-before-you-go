import { getMuseum, getBookMuseums } from "@/lib/museum-registry";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChallengePlayer from "@/components/ChallengePlayer";
import { getRound, getRounds } from "@/lib/challenge";

// Static export: one page per Close-Up Challenge round, generated at build time.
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
  return { title: round ? `Close-up: ${round.artwork.title} · ${t}` : t };
}

export default async function ChallengePage({ params }: Params) {
  const { museum, id } = await params;
  const round = getRound(id, museum);
  if (!round) notFound();
  return (
    <ChallengePlayer food={getMuseum(museum).bar} lesson={round.lesson} artwork={round.artwork} speakers={round.speakers} zoomImage={round.zoomImage} />
  );
}
