import { getMuseum, getBookMuseums } from "@/lib/museum-registry";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonPlayer from "@/components/LessonPlayer";
import { getLevel, getLevels, museumLink } from "@/lib/content";

// Static export: one page per level, generated at build time.
export const dynamicParams = false;

// Every museum's pages at once ("bottom up"), so a museum with none adds nothing.
export function generateStaticParams() {
  return getBookMuseums().flatMap((m) => getLevels(m.id).map((l) => ({ museum: m.id, id: l.lesson.id })));
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const t = getMuseum(museum).bookTitle;
  const level = getLevel(id, museum);
  return { title: level ? `${level.artwork.title} · ${t}` : t };
}

export default async function LessonPage({ params }: Params) {
  const { museum, id } = await params;
  const level = getLevel(id, museum);
  if (!level) notFound();
  return (
    <LessonPlayer
      food={getMuseum(museum).bar}
      lesson={level.lesson}
      artwork={level.artwork}
      speakers={level.speakers}
      imageAvailable={level.imageAvailable}
      museumUrl={museumLink(level)}
      questionCount={level.questionCount}
    />
  );
}
