import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChapterView from "@/components/ChapterView";
import { allChapters, getBook, getChapter } from "@/lib/catalogue";
import { getMuseum, getBookMuseums } from "@/lib/museum-registry";

// Static export: /chapter/01/ … /chapter/15/, /chapter/beyond/ and, where the
// museum has one, the bonus page /chapter/bonus/, from the museum's modules.json.
export const dynamicParams = false;

// Every museum's pages at once ("bottom up"), so a museum with none adds nothing.
export function generateStaticParams() {
  return getBookMuseums().flatMap((m) => allChapters(m.id).map((c) => ({ museum: m.id, id: c.id })));
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const t = getMuseum(museum).bookTitle;
  const c = getChapter(id, museum);
  if (!c) return { title: t };
  return { title: `${c.appendix ? "Appendix" : c.bonus ? "Bonus" : `Chapter ${c.id}`}: ${c.title} · ${t}` };
}

export default async function ChapterPage({ params }: Params) {
  const { museum, id } = await params;
  const chapter = getChapter(id, museum);
  if (!chapter) notFound();
  // A chapter named in the bonus page's linkFrom ends with a card pointing there.
  const bonus = getBook(museum).bonus;
  const bonusLink =
    bonus?.bonus && bonus.bonus.linkFrom.includes(chapter.id)
      ? { title: bonus.title, venue: bonus.bonus.venue.name, works: bonus.works.map((w) => `${w.artist}'s ${w.title}`) }
      : undefined;
  return <ChapterView chapter={chapter} bonusLink={bonusLink} />;
}
