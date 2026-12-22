import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChapterView from "@/components/ChapterView";
import { getBook, getChapter } from "@/lib/catalogue";
import { getMuseum } from "@/lib/museum-registry";

// Static export: /chapter/01/ … /chapter/15/ and /chapter/beyond/, from content/modules.json.
export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { museum: string } }) {
  return getBook(params.museum).chapters.map((c) => ({ id: c.id }));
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
