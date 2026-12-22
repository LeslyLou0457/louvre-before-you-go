import type { Metadata } from "next";
import ContentsList from "@/components/ContentsList";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getBook } from "@/lib/catalogue";
import { getMuseum } from "@/lib/museum-registry";

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  const t = getMuseum((await params).museum).bookTitle;
  return { title: `Contents · ${t}` };
}

export default async function ContentsPage({ params }: MuseumParams) {
  const { museum } = await params;
  const book = getBook(museum);
  return (
    <main className={`soft-fade pt-8 ${TAB_BAR_SPACE}`}>
      <h1 className="font-hand text-[2.25rem] font-bold leading-none">Contents</h1>
      <p className="mt-1 text-sm leading-normal text-muted">
        15 chapters and an appendix. The numbers on the right are Louvre room numbers: your page numbers.
      </p>
      <ContentsList book={book} />
      <TabBar active="contents" />
    </main>
  );
}
