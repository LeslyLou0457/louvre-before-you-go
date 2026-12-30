import Link from "next/link";
import ArtistsEntry from "@/components/ArtistsEntry";
import CoverContinue, { type ChapterLevel } from "@/components/CoverContinue";
import GalleryHall from "@/components/GalleryHall";
import StickerBook from "@/components/StickerBook";
import TabBar from "@/components/TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import TrailCard from "@/components/TrailCard";
import VisitCountdown from "@/components/VisitCountdown";
import { BmDoodle, LouvreDoodle, MetDoodle, MomaDoodle, NgaDoodle, PalaceDoodle, RijksDoodle, UffiziDoodle, VgmDoodle, UnderlineDoodle } from "@/doodles";
import { formatDate } from "@/lib/book";
import { getArtistIndex } from "@/lib/artist-index";
import { bookTotal, getBook, trailStops } from "@/lib/catalogue";
import { getChallenge } from "@/lib/challenge";
import { getJourney } from "@/lib/content";
import { galleryDoors } from "@/lib/gallery";
import { isTrailLevel } from "@/lib/trail";
import { bookParams, getMuseum } from "@/lib/museum-registry";

export const generateStaticParams = bookParams;

// The cover, home since 0.6 build step 3 (PRODUCT.md "Structure and
// navigation"): the title, the cover copy, the way into the book, the
// "Start here" card, the gallery hall (the way into the gallery walk), the
// way into the artist index and the sticker book. The 0.5 level route moved to
// /start/ unchanged.
export default async function Cover({ params }: { params: Promise<{ museum: string }> }) {
  const { museum } = await params;
  const reg = getMuseum(museum);
  const cover = reg.cover!;
  // "Louvre Before You Go" → "Louvre" / "Before You Go", on two lines.
  const titleTop = reg.bookTitle.replace(/\s*Before You Go$/, "");
  const journey = getJourney(museum);
  const book = getBook(museum);
  const works = book.chapters.flatMap((c) => c.works);

  // "04, 09 and 10": the chapters holding one of the five trail levels.
  const withLevel = book.chapters
    .filter((c) => !c.appendix && c.works.some((w) => w.level && isTrailLevel(w.level.id)))
    .map((c) => c.id);
  const chapters = withLevel.length > 1 ? `${withLevel.slice(0, -1).join(", ")} and ${withLevel.at(-1)}` : withLevel.join("");

  // Chapter levels (not the five trail levels, which the "Start here" card resumes), for "Continue".
  const chapterLevels: ChapterLevel[] = book.chapters.flatMap((c) =>
    c.works.flatMap((w) =>
      w.level && !isTrailLevel(w.level.id)
        ? [{ levelId: w.level.id, title: w.title, chapterId: c.id, nodeIds: w.level.nodeIds, questionCount: w.level.questionCount }]
        : [],
    ),
  );

  const dates = works.map((w) => w.checkedOn).sort();
  const checked =
    dates[0] === dates.at(-1) ? `checked ${formatDate(dates[0])}` : `checked ${formatDate(dates[0])} to ${formatDate(dates.at(-1)!)}`;

  return (
    <main className={`soft-fade pt-3 ${TAB_BAR_SPACE}`}>
      <Link href="/" className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
        All museums
      </Link>
      <header className="mt-1">
        {/* The building drawing floats top right, beside the eyebrow and the first title line only. */}
        <div className="flow-root">
          {museum === "louvre" && <LouvreDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "nga" && <NgaDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "uffizi" && <UffiziDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "palace-museum" && <PalaceDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "moma" && <MomaDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "rijksmuseum" && <RijksDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "van-gogh-museum" && <VgmDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "met" && <MetDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          {museum === "british-museum" && <BmDoodle className="float-right -mt-3 ml-3 h-auto w-[78px]" />}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-muted">{cover.eyebrow}</p>
            <h1 className="mt-1.5 font-hand text-[2.75rem] font-bold leading-[0.95]">
              {titleTop}
              <br />
              Before You Go
            </h1>
          </div>
        </div>
        <UnderlineDoodle className="mt-1 h-3 w-48" />
        <p className="mt-3 text-[16.5px] leading-[1.6] text-[#3d3a35]">{cover.blurb}</p>
      </header>

      <VisitCountdown />

      <div className="mt-5 grid gap-2.5">
        <Link href={`/${museum}/map/`} className="btn-primary w-full">
          Open the map
        </Link>
        <Link href={`/${museum}/contents/`} className="btn-option justify-center font-bold">
          Contents
        </Link>
        <CoverContinue levels={chapterLevels} />
      </div>

      {/* A museum's "Start here" five come once its levels are built ("05 · Five museums", build order). */}
      {journey.length > 0 && <TrailCard items={journey} roundIds={getChallenge(museum).map((r) => r.id)} chapters={chapters} stops={trailStops(museum, journey.map((j) => j.id))} />}

      <GalleryHall doors={galleryDoors(museum)} />

      <ArtistsEntry museum={museum} artists={getArtistIndex(museum)} callName={reg.callName} total={bookTotal(museum)} />

      <StickerBook chapters={book.chapters} />

      <footer className="mt-7 border-t-[1.5px] border-line pt-3 text-[13px] leading-normal text-muted">
        <p>
          {book.roomWord.many} and display status from each work&apos;s {cover.recordSite} record, {checked}.{" "}
          {book.roomWord.many} change; check before you go.
        </p>
        <Link href={`/${museum}/about/`} className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
          About &amp; sources
        </Link>
      </footer>

      <TabBar active="cover" />
    </main>
  );
}
