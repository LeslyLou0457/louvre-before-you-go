import type { Metadata } from "next";
import ContentsList from "@/components/ContentsList";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { getBook } from "@/lib/catalogue";
import { getMuseum, bookParams } from "@/lib/museum-registry";

export const generateStaticParams = bookParams;

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  const t = getMuseum((await params).museum).bookTitle;
  return { title: `Contents · ${t}` };
}

export default async function ContentsPage({ params }: MuseumParams) {
  const { museum } = await params;
  const book = getBook(museum);
  const modules = book.chapters.filter((c) => !c.appendix).length;
  const hasAppendix = book.chapters.some((c) => c.appendix);
  const numbers = museum === "louvre" ? "Louvre room numbers" : `${book.roomWord.one.toLowerCase()} numbers`;
  return (
    <main className={`soft-fade pt-8 ${TAB_BAR_SPACE}`}>
      <h1 className="font-hand text-[2.25rem] font-bold leading-none">Contents</h1>
      <p className="mt-1 text-sm leading-normal text-muted">
        {modules} chapters{hasAppendix ? " and an appendix" : ""}{book.bonus ? ", plus a bonus next door" : ""}. The numbers on the right are {numbers}: your page
        numbers.
      </p>
      <ContentsList book={book} />
      <TabBar active="contents" />
    </main>
  );
}
