import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChapterView from "@/components/ChapterView";
import { getBook, getChapter } from "@/lib/catalogue";
import { getMuseum, getBookMuseums } from "@/lib/museum-registry";

// Static export: /chapter/01/ … /chapter/15/ and /chapter/beyond/, from content/modules.json.
export const dynamicParams = false;

// Every museum's pages at once ("bottom up"), so a museum with none adds nothing.
export function generateStaticParams() {
  return getBookMuseums().flatMap((m) => getBook(m.id).chapters.map((c) => ({ museum: m.id, id: c.id })));
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const t = getMuseum(museum).bookTitle;
  const c = getChapter(id, museum);
  if (!c) return { title: t };
  return { title: `${c.appendix ? "Appendix" : `Chapter ${c.id}`}: ${c.title} · ${t}` };
}

export default async function ChapterPage({ params }: Params) {
  const { museum, id } = await params;
  const chapter = getChapter(id, museum);
  if (!chapter) notFound();
  return <ChapterView chapter={chapter} />;
}
