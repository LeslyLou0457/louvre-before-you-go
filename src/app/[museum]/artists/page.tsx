import type { Metadata } from "next";
import Link from "next/link";
import { HeadFrame } from "@/components/ArtistFace";
import TabBar from "@/components/TabBar";
import { BackDoodle, UnderlineDoodle } from "@/doodles";
import { galleryStyle } from "@/doodles/gallery-style";
import { getArtistIndex } from "@/lib/artist-index";
import { bookTotal } from "@/lib/catalogue";
import { bookParams, getMuseum } from "@/lib/museum-registry";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { theMuseum } from "@/lib/museums";

export const generateStaticParams = bookParams;

type MuseumParams = { params: Promise<{ museum: string }> };

export async function generateMetadata({ params }: MuseumParams): Promise<Metadata> {
  return { title: `Meet the artists · ${getMuseum((await params).museum).bookTitle}` };
}

// The artist index (PRODUCT.md "Artist index"): every named artist in the
// museum's 100, hung as painted heads on the museum's own wall colour, most
// works first. Artists whose head isn't drawn yet follow as a list. Works by
// unknown makers are Lesly's and are not listed.
export default async function ArtistsPage({ params }: MuseumParams) {
  const { museum } = await params;
  const reg = getMuseum(museum);
  const hall = galleryStyle(reg.architecture).hall;
  const index = getArtistIndex(museum);
  const drawn = index.filter((a) => a.head);
  const waiting = index.filter((a) => !a.head);
  const count = (n: number) => `${n} work${n === 1 ? "" : "s"}`;
  return (
    <main className={`soft-fade pt-3 ${TAB_BAR_SPACE}`}>
      <Link href={`/${museum}/`} className="inline-flex min-h-11 items-center gap-1 font-hand text-lg text-ultramarine underline">
        <BackDoodle className="h-5 w-5" /> Cover
      </Link>
      <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.08em] text-muted">Artist index · {reg.shortName}</p>
      <h1 className="mt-1 font-hand text-[2.5rem] font-bold leading-none">Meet the artists</h1>
      <UnderlineDoodle className="mt-1 h-3 w-44" />
      <p className="mt-2 text-[15.5px] leading-[1.55] text-[#3d3a35]">
        {index.length} artists made {theMuseum(reg.callName)}&apos;s {bookTotal(museum)}. Tap a face to meet the artist and see every work of theirs
        in the book.
      </p>

      <section aria-label="Artists with a painted head" className="relative -mx-4 mt-4 px-3 pb-5 pt-6" style={{ background: hall.wall }}>
        <div className="absolute inset-x-0 top-0 h-2.5" style={{ background: hall.trim }} aria-hidden="true" />
        <ul className="grid grid-cols-3 gap-x-2 gap-y-4">
          {drawn.map((a) => (
            <li key={a.id}>
              <Link
                href={`/${museum}/artists/${a.id}/`}
                className="flex flex-col items-center text-center focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ultramarine"
              >
                <HeadFrame artist={a} size={78} />
                <span className="mt-1 w-full rounded-sm border border-line bg-mat px-1 py-0.5 leading-tight">
                  <span className="block text-[12.5px] font-extrabold">{a.name}</span>
                  <span className="block text-[11px] text-muted">
                    {a.works.length ? count(a.works.length) : "speaks in a level"}
                  </span>
                  {a.likeness === "imagined" && <span className="block text-[10.5px] italic text-muted">Imagined portrait</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {waiting.length > 0 && (
        <section aria-labelledby="waiting-title" className="mt-6">
          <h2 id="waiting-title" className="font-hand text-[1.5rem] font-bold leading-none">
            Heads still to paint
          </h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {waiting.map((a) => (
              <li key={a.id}>
                <Link href={`/${museum}/artists/${a.id}/`} className="flex min-h-11 items-center justify-between gap-3 py-1.5">
                  <span className="font-bold text-ultramarine underline">{a.name}</span>
                  <span className="shrink-0 text-sm text-muted">{count(a.works.length)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-5 text-[13px] leading-normal text-muted">
        Works whose maker is unknown are introduced by Lesly, our guide, so they aren&apos;t listed here. They are all in the
        contents.
      </p>
      <TabBar active="cover" />
    </main>
  );
}
