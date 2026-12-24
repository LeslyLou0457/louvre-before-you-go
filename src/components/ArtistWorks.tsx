"use client";

// One artist's works in the museum's 100, as small framed photos (PRODUCT.md
// "Artist index"). Tapping one opens its work sheet: the photo, the museum
// label and the level's buttons. A level opened here carries
// `?from=artist-<id>` and comes back to this page (lib/origin).

import Link from "next/link";
import { useMemo, useState } from "react";
import LabelSheet from "./LabelSheet";
import { StatusChip } from "./WorkBits";
import { PictureDoodle, ZoomDoodle } from "@/doodles";
import { roundState, workState, type Progress } from "@/lib/book";
import { useProgress } from "@/lib/book-progress";
import type { BookWork } from "@/lib/catalogue";
import type { IndexWork } from "@/lib/artist-index";
import { withBase } from "@/lib/paths";
import { useMuseumBase } from "@/lib/museum-context";

type Props = {
  artistId: string;
  /** The artist's name as the index writes it: a work's own artist line shows only when it says more. */
  name: string;
  works: IndexWork[];
  /** "Works" or "Also speaks in": the sheet's eyebrow. */
  eyebrow: string;
};

export default function ArtistWorks({ artistId, name, works, eyebrow }: Props) {
  const [open, setOpen] = useState<BookWork | null>(null);
  const list = useMemo(() => works.map((w) => w.work), [works]);
  const progress = useProgress(list);
  return (
    <>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4">
        {works.map(({ work }) => {
          const state = workState(work, progress);
          return (
            <li key={work.id}>
              <button
                type="button"
                onClick={() => setOpen(work)}
                className="block w-full text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ultramarine"
              >
                <Thumb work={work} />
                <span className="mt-1.5 block text-[14.5px] font-extrabold italic leading-snug">{work.title}</span>
                {work.artist !== name && <span className="block text-[12.5px] leading-snug text-muted">{work.artist}</span>}
                <span className="block text-[12.5px] leading-snug text-muted">{work.date}</span>
                <span className="mt-1 flex flex-wrap gap-1">
                  <StatusChip work={work} state={state} place={work.level ? progress.places[work.level.id] : null} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <LabelSheet work={open} eyebrow={eyebrow} onClose={() => setOpen(null)} top={open?.level?.image ? <SheetPhoto work={open} /> : undefined}>
        {open?.level ? <SheetActions work={open} artistId={artistId} progress={progress} /> : undefined}
      </LabelSheet>
    </>
  );
}

/** The photo on a white mat in a thin frame, or the placeholder: never a drawing of the work. */
function Thumb({ work }: { work: BookWork }) {
  if (work.level?.image) {
    return (
      <span className="flex aspect-square w-full items-center justify-center border-[5px] border-[#b8913f] bg-white p-1.5 shadow-[0_2px_0_#1f1f1f33]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBase(work.level.image)} alt="" className="block h-full w-full object-contain" />
      </span>
    );
  }
  return (
    <span className="flex aspect-square w-full flex-col items-center justify-center gap-1 border-2 border-dashed border-[#a8a091] bg-paper text-center text-muted">
      <PictureDoodle className="h-7 w-7" />
      <span className="text-[9px] font-extrabold uppercase tracking-[0.06em]">
        Photo comes
        <br />
        with the level
      </span>
    </span>
  );
}

function SheetPhoto({ work }: { work: BookWork }) {
  return (
    <div className="mb-2 flex h-[34dvh] max-h-[300px] items-center justify-center border border-line bg-white p-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase(work.level!.image!)} alt={`Photo of ${work.title}`} className="block h-full w-full object-contain" />
    </div>
  );
}

/** The level's button and, once the level is met, its close-up round. */
function SheetActions({ work, artistId, progress }: { work: BookWork; artistId: string; progress: Progress }) {
  const base = useMuseumBase();
  const level = work.level!;
  const state = workState(work, progress);
  const place = progress.places[level.id];
  const from = `?from=artist-${artistId}`;
  const label =
    state === "met" ? "Play the level again" : state === "cont" ? `Continue · ${place?.answered ?? 0} of ${level.questionCount}` : "Start the level";
  const rs = roundState(work, progress);
  return (
    <div className="mt-3.5 flex flex-col items-stretch gap-2">
      <Link href={`${base}/lesson/${level.id}/${from}`} className="btn-primary w-full">
        {label}
      </Link>
      {work.round && rs === "locked" && <p className="text-center text-sm text-muted">Its close-up round opens once the level is met.</p>}
      {work.round && rs && rs !== "locked" && (
        <Link
          href={`${base}/challenge/${work.round.id}/${from}`}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 font-hand text-lg text-ultramarine underline"
        >
          <ZoomDoodle className="h-5 w-5" />
          {rs === "done" ? "Play the close-up again" : rs === "cont" ? "Continue the close-up" : "Start the close-up round"}
        </Link>
      )}
    </div>
  );
}
