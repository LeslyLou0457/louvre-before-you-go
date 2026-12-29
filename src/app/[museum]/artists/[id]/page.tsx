import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArtistFace from "@/components/ArtistFace";
import ArtistWorks from "@/components/ArtistWorks";
import TabBar from "@/components/TabBar";
import { BackDoodle } from "@/doodles";
import { galleryStyle } from "@/doodles/gallery-style";
import { artistParams, getArtistIndex } from "@/lib/artist-index";
import { bookTotal } from "@/lib/catalogue";
import { bookParams, getMuseum } from "@/lib/museum-registry";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { theMuseum } from "@/lib/museums";

export const dynamicParams = false;

export function generateStaticParams() {
  return artistParams(bookParams());
}

type Params = { params: Promise<{ museum: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { museum, id } = await params;
  const a = getArtistIndex(museum).find((x) => x.id === id);
  return { title: `${a?.name ?? "Artist"} · ${getMuseum(museum).bookTitle}` };
}

// One artist (PRODUCT.md "Artist index"): the real portrait beside our
// painted head, then their works among the museum's 100 as small framed
// photos; each opens its work sheet and its level.
export default async function ArtistPage({ params }: Params) {
  const { museum, id } = await params;
  const reg = getMuseum(museum);
  const artist = getArtistIndex(museum).find((a) => a.id === id);
  if (!artist) notFound();
  const hall = galleryStyle(reg.architecture).hall;
  const n = artist.works.length;
  return (
    <main className={`soft-fade pt-3 ${TAB_BAR_SPACE}`}>
      <Link href={`/${museum}/artists/`} className="inline-flex min-h-11 items-center gap-1 font-hand text-lg text-ultramarine underline">
        <BackDoodle className="h-5 w-5" /> All artists
      </Link>
      <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.08em] text-muted">Artist index · {reg.shortName}</p>
      <h1 className="mt-1 font-hand text-[2.4rem] font-bold leading-[0.95]">{artist.name}</h1>

      <ArtistFace artist={artist} wall={hall.wall} trim={hall.trim} />

      {n > 0 && (
        <section aria-labelledby="works-title" className="mt-6">
          <h2 id="works-title" className="font-hand text-[1.6rem] font-bold leading-none">
            {n === 1 ? "One work" : `${n} works`} in {theMuseum(reg.callName)}&apos;s {bookTotal(museum)}
          </h2>
          <p className="mt-1 text-[14px] leading-snug text-muted">Tap a work for its label and its level.</p>
          <ArtistWorks artistId={artist.id} name={artist.name} works={artist.works} eyebrow={artist.name} />
        </section>
      )}

      {artist.speaksIn.length > 0 && (
        <section aria-labelledby="speaks-title" className="mt-7">
          <h2 id="speaks-title" className="font-hand text-[1.6rem] font-bold leading-none">
            Also speaks in
          </h2>
          <p className="mt-1 text-[14px] leading-snug text-muted">Levels about other artists&apos; works where {artist.name} has a line too.</p>
          <ArtistWorks artistId={artist.id} name={artist.name} works={artist.speaksIn} eyebrow={`${artist.name} speaks here`} />
        </section>
      )}
      <TabBar active="cover" />
    </main>
  );
}
