"use client";

// The gallery walk of one chapter (PRODUCT.md "Gallery walk"): a 2D painted
// corridor, swiped sideways, with the chapter's works hung room by room in
// module order and the works not on view at the end. The scene is decoration
// (src/doodles/gallery); the photos are plain images on top, whole, at their
// own proportions. Tapping a work opens its work sheet: the photo on a white
// mat, the museum label and its level's buttons. A level opened here carries
// `?from=gallery-09` and comes back to the corridor (lib/origin).
//
// The last work looked at is kept in sessionStorage for the browser session,
// so coming back from a level lands on it. It is not progress: nothing else
// reads it, and progress keeps using the existing keys (lib/book-progress).

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import GalleryCats from "./GalleryCats";
import LabelSheet from "./LabelSheet";
import TabBar from "./TabBar";
import { TAB_BAR_SPACE } from "@/lib/tab-bar-space";
import { BackDoodle, CheckDoodle, NextDoodle, PictureDoodle, PlayDoodle, ZoomDoodle } from "@/doodles";
import { GalleryRoomScene, SCENE, type SceneItem } from "@/doodles/gallery";
import { galleryStyle, type GalleryStyle, type Passage, type PlaqueNote, type RoomLook } from "@/doodles/gallery-style";
import { OFF_LABEL, roundState, workState, type Progress } from "@/lib/book";
import { useProgress } from "@/lib/book-progress";
import type { BookWork } from "@/lib/catalogue";
import { readChapterOrigin, type ChapterOrigin } from "@/lib/chapter-origin";
import type { GalleryChapter, GalleryWork } from "@/lib/gallery";
import { withBase } from "@/lib/paths";
import { useMuseum, useMuseumBase } from "@/lib/museum-context";

const S = SCENE;
// Session keys per corridor; another museum's chapters carry its id ("nga-01"), the Louvre's stay as they were.
const scoped = (base: string, id: string) => (base === "/louvre" ? id : `${base.slice(1)}-${id}`);
const storeKey = (base: string, id: string) => `louvre-before-you-go:gallery:${scoped(base, id)}`;
const fromKey = (base: string, id: string) => `louvre-before-you-go:gallery-from:${scoped(base, id)}`;

/** Fit a photo of w×h inside a box, keeping its proportions. */
function fit(photo: { w: number; h: number } | null, maxW: number, maxH: number, ghost: { w: number; h: number }) {
  if (!photo) return { ...ghost, ghost: true };
  const k = Math.min(maxW / photo.w, maxH / photo.h);
  return { w: Math.round(photo.w * k), h: Math.round(photo.h * k), ghost: false };
}

type Placed = { g: GalleryWork; index: number; cx: number; w: number; h: number; ghost: boolean };

type Layout = {
  rooms: {
    room: GalleryChapter["rooms"][number] & { passage?: Passage };
    width: number;
    left: number;
    items: Placed[];
    benches: number[];
    look: RoomLook;
    note: PlaqueNote | null;
    featureX?: number;
  }[];
  flat: { g: GalleryWork; room: number; x: number }[];
};

function layout(data: GalleryChapter, style: GalleryStyle): Layout {
  let index = 0;
  let offset = 0;
  const flat: Layout["flat"] = [];
  // A passage the style opens this corridor with (the NGA's Rotunda or a garden court): a short room with no works.
  const first = data.rooms[0];
  const passage = style.passage?.(data.chapter.id, first ? { wing: first.wing, floor: first.floor } : undefined) ?? null;
  const allRooms: (GalleryChapter["rooms"][number] & { passage?: Passage })[] = passage
    ? [{ key: passage.key, title: passage.title, where: passage.where, offView: false, works: [], passage }, ...data.rooms]
    : data.rooms;
  const rooms = allRooms.map((room, ri) => {
    const items: Placed[] = room.works.map((g, i) => {
      const cx = S.door + S.bay * i + S.bay / 2;
      const box =
        g.kind === "frame"
          ? fit(g.photo, S.frameMaxW, S.frameMaxH, S.ghostFrame)
          : fit(g.photo, S.objectMaxW, S.objectMaxH, S.ghostObject);
      flat.push({ g, room: ri, x: offset + cx });
      return { g, index: index++, cx, ...box };
    });
    const look = room.passage?.look ?? style.look(room.offView ? "off" : room.key, ri, { wing: room.wing, floor: room.floor });
    const featureX = look.feature === "caryatids" || look.feature === "tribune" || look.feature === "niobe" || room.passage ? S.door + S.bay * room.works.length : undefined;
    const width = S.door + S.bay * room.works.length + (featureX !== undefined ? S.featureW : 0) + S.end;
    const benches = room.offView ? [] : room.works.slice(1).map((_, i) => S.door + S.bay * (i + 1));
    const left = offset;
    offset += width;
    const note = room.passage ? room.passage.note : room.offView ? null : style.note(room.key, { wing: room.wing, floor: room.floor });
    return { room, width, left, items, benches, look, note, featureX };
  });
  return { rooms, flat };
}

export default function GalleryWalk({ data }: { data: GalleryChapter }) {
  const base = useMuseumBase();
  const { chapter } = data;
  const name = chapter.appendix ? "Appendix" : `Chapter ${chapter.id}`;
  const progress = useProgress(data.works);
  const { architecture } = useMuseum();
  const { rooms, flat } = useMemo(() => layout(data, galleryStyle(architecture)), [data, architecture]);
  const scroller = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<BookWork | null>(null);
  const [origin, setOrigin] = useState<ChapterOrigin>({ href: `${base}/chapter/${chapter.id}/`, label: `Back to ${name}`, tab: "contents" });

  const scrollToWork = useCallback(
    (i: number, smooth: boolean) => {
      const el = scroller.current;
      const target = flat[Math.max(0, Math.min(flat.length - 1, i))];
      if (!el || !target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // The first work of a room starts at the room's doorway, so its plaque shows.
      const first = flat.findIndex((f) => f.room === target.room) === flat.indexOf(target);
      // A passage just before it (no works) shows too, so the walk opens on it.
      const prev = rooms[target.room - 1];
      const roomLeft = prev && prev.room.works.length === 0 && !prev.room.offView ? prev.left : rooms[target.room].left;
      const left = first ? roomLeft : target.x - el.clientWidth / 2;
      el.scrollTo({ left, behavior: smooth && !reduce ? "smooth" : "auto" });
    },
    [flat, rooms],
  );

  // Where to start: the map's wing and floor, else the last work looked at this session, else the first.
  useEffect(() => {
    let start = 0;
    try {
      const q = new URLSearchParams(window.location.search);
      // Where the walk was entered (cover, map or chapter) is kept for the session,
      // so coming back from a level still takes the back arrow there.
      const given = q.get("from");
      if (given) sessionStorage.setItem(fromKey(base, chapter.id), JSON.stringify([given, q.get("floor")]));
      const [from, floor] = given
        ? [given, q.get("floor")]
        : ((JSON.parse(sessionStorage.getItem(fromKey(base, chapter.id)) ?? "null") as [string, string | null] | null) ?? ["", null]);
      if (from === "cover" || /^map/.test(from)) setOrigin(readChapterOrigin(base, from, floor));
      if (given && /^map-/.test(given)) {
        const wing = given.slice(4);
        const floor = Number(q.get("floor"));
        const r = rooms.findIndex((x) => x.room.wing === wing && x.room.floor === floor);
        if (r >= 0) start = flat.findIndex((f) => f.room === r);
      } else {
        const saved = sessionStorage.getItem(storeKey(base, chapter.id));
        const i = flat.findIndex((f) => f.g.work.id === saved);
        if (i >= 0) start = i;
      }
    } catch {
      /* private mode: start at the first work */
    }
    setCurrent(start);
    scrollToWork(start, false);
  }, [base, chapter.id, flat, rooms, scrollToWork]);

  // Track the work nearest the middle of the corridor.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        flat.forEach((f, i) => {
          if (Math.abs(f.x - mid) < Math.abs(flat[best].x - mid)) best = i;
        });
        setCurrent(best);
        try {
          sessionStorage.setItem(storeKey(base, chapter.id), flat[best].g.work.id);
        } catch {
          /* ignore */
        }
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [base, chapter.id, flat]);

  const here = flat[current];
  const hereRoom = here ? rooms[here.room].room : null;
  // Passages have no works and don't count as rooms.
  const isRoom = (r: (typeof rooms)[number]) => !r.room.offView && r.room.works.length > 0;
  const realRooms = rooms.filter(isRoom).length;
  const roomNo = here ? rooms.slice(0, here.room + 1).filter(isRoom).length : 0;

  return (
    <main className={`soft-fade ${TAB_BAR_SPACE}`}>
      <div className="sticky top-0 z-10 -mx-4 flex min-h-[52px] items-center gap-1.5 bg-paper px-2 py-1">
        <Link href={origin.href} aria-label={origin.label} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
          <BackDoodle className="h-[26px] w-[26px]" />
        </Link>
        <span className="min-w-0 flex-1 truncate font-hand text-[1.4rem] font-bold">{name} · Gallery</span>
      </div>

      <header className="pt-1">
        <h1 className="font-hand text-[1.75rem] font-bold leading-[1.02] [text-wrap:balance]">
          <span className="sr-only">{name} gallery: </span>
          {chapter.title}
        </h1>
        <p className="mt-1.5 text-[13px] leading-snug text-muted">
          A schematic hang: every work is in its real room, but not in its real place on the wall. Swipe to walk; tap a work.
        </p>
      </header>

      <section
        aria-label={`Gallery corridor, ${name}`}
        className="relative -mx-4 mt-3"
      >
        <div
          ref={scroller}
          className="gallery-scroll flex overflow-x-auto overflow-y-hidden overscroll-x-contain"
          style={{ height: S.height, scrollSnapType: "x mandatory" }}
          tabIndex={0}
          aria-label="Scroll sideways to walk through the rooms"
        >
          {rooms.map(({ room, width, items, benches, look, note, featureX }, ri) => {
            const scene: SceneItem[] = items.map((it) => ({ kind: it.g.kind, cx: it.cx, w: it.w, h: it.h, ghost: it.ghost }));
            return (
              <div
                key={room.key}
                role="group"
                aria-label={`${room.title}${room.where ? `, ${room.where}` : ""}`}
                className="relative shrink-0"
                style={{ width, height: S.height, scrollSnapAlign: "start" }}
              >
                <GalleryRoomScene index={ri} width={width} look={look} items={scene} benches={benches} featureX={featureX} />
                <Plaque title={room.title} roomName={room.roomName} where={room.where} note={note?.text} />
                {items.map((it) => (
                  <Bay
                    key={it.g.work.id}
                    placed={it}
                    progress={progress}
                    current={flat[current]?.g.work.id === it.g.work.id}
                    onOpen={() => setOpen(it.g.work)}
                  />
                ))}
              </div>
            );
          })}
        </div>
        {/* TT and Lulu on the floor, walking with you (decoration). */}
        <GalleryCats scroller={scroller} height={S.height} paused={open !== null} />
      </section>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollToWork(current - 1, true)}
          disabled={current <= 0}
          aria-label="Previous work"
          className="wobbly-circle flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-mat disabled:opacity-35"
        >
          <NextDoodle className="h-6 w-6 -scale-x-100" />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 text-center leading-tight">
          {hereRoom && (
            <>
              <span className="block font-hand text-[1.3rem] font-bold">{hereRoom.title}</span>
              <span className="block text-[12.5px] text-muted">
                {hereRoom.offView ? "the end of the corridor" : `${roomNo} of ${realRooms} room${realRooms > 1 ? "s" : ""}`} · work {current + 1} of{" "}
                {flat.length}
              </span>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => scrollToWork(current + 1, true)}
          disabled={current >= flat.length - 1}
          aria-label="Next work"
          className="wobbly-circle flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-mat disabled:opacity-35"
        >
          <NextDoodle className="h-6 w-6" />
        </button>
      </div>

      <p className="mt-3 text-center">
        <Link href={`${base}/chapter/${chapter.id}/`} className="inline-flex min-h-11 items-center font-hand text-lg text-ultramarine underline">
          See {name} as a list
        </Link>
      </p>

      <LabelSheet
        work={open}
        eyebrow={`${name} · Gallery`}
        onClose={() => setOpen(null)}
        top={open?.level?.image ? <SheetPhoto work={open} /> : undefined}
      >
        {open?.level ? <SheetActions work={open} chapterId={chapter.id} progress={progress} /> : undefined}
      </LabelSheet>
      <TabBar active={origin.tab} />
    </main>
  );
}

/**
 * The room's plaque above its doorway, an engraved stone cartouche with a gilt
 * rule (museum layer, print type), with one sourced line about the room's
 * architecture when the museum's style has one.
 */
function Plaque({ title, roomName, where, note }: { title: string; roomName?: string; where: string; note?: string }) {
  return (
    <div
      className="gw-plaque absolute flex flex-col items-center justify-center px-2 py-1.5 text-center leading-tight"
      style={{ left: 8, width: S.door - 16, top: S.cornice + 8, minHeight: 64 }}
    >
      <span className="text-[13px] font-extrabold tracking-[0.04em]">{title}</span>
      {roomName && (
        <span lang="fr" className="mt-0.5 line-clamp-2 shrink-0 text-[10.5px] text-muted">
          {roomName}
        </span>
      )}
      {where && <span className="mt-0.5 text-[10.5px] text-muted">{where}</span>}
      {note && <span className="mt-1 border-t border-[#c9a24a] pt-1 text-[10px] leading-snug text-[#4f4b45]">{note}</span>}
    </div>
  );
}

/** One work: its photo in its frame or on its plinth, and its wall label. The whole bay is one button. */
function Bay({ placed, progress, current, onOpen }: { placed: Placed; progress: Progress; current: boolean; onOpen: () => void }) {
  const { g, cx, w, h, ghost } = placed;
  const work = g.work;
  const state = workState(work, progress);
  const left = cx - S.bay / 2;
  const photoTop = g.kind === "frame" ? S.frameCentreY - h / 2 : S.plinthTop - h;
  const labelTop = g.kind === "frame" ? S.frameCentreY + h / 2 + S.frameBorder + 10 : S.plinthTop + 30;
  const off = OFF_LABEL[work.display];
  const stateText =
    state === "met" ? "Met" : state === "cont" ? "Continue" : state === "ready" ? "Play" : state === "soon" ? "Coming soon" : off ?? "Not on view";
  const spoken = `${work.title}, ${work.artist}. ${stateText}${off && state !== "off" ? `, ${off}` : ""}`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={spoken}
      data-current={current || undefined}
      className="gw-bay absolute focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ultramarine"
      style={{ left, top: S.cornice, width: S.bay, height: S.floor + 20 - S.cornice, scrollSnapAlign: "center" }}
    >
      {ghost ? (
        <span
          className="absolute flex flex-col items-center justify-center gap-1 text-center leading-none text-muted"
          style={{ left: cx - left - w / 2, top: photoTop - S.cornice, width: w, height: h }}
          aria-hidden="true"
        >
          <PictureDoodle className="h-6 w-6" />
          <span className="text-[8.5px] font-extrabold uppercase tracking-[0.06em]">
            Photo comes
            <br />
            with the level
          </span>
        </span>
      ) : (
        <span
          className="gw-photo absolute z-10 block origin-bottom bg-white"
          style={{ left: cx - left - w / 2 - S.mat, top: photoTop - S.cornice - S.mat, width: w + 2 * S.mat, height: h + 2 * S.mat, padding: S.mat }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(work.level!.image!)} alt="" width={w} height={h} loading="lazy" className="block h-full w-full object-contain" />
        </span>
      )}
      <span
        className="gw-label absolute block px-2 py-1 text-left leading-tight"
        style={{ left: (S.bay - 168) / 2, top: labelTop - S.cornice, width: 168 }}
        aria-hidden="true"
      >
        <span className="line-clamp-2 block text-[11.5px] font-extrabold italic">{work.title}</span>
        <span className="block truncate text-[10.5px] text-muted">{work.artist}</span>
        <span className="mt-0.5 flex flex-wrap items-center gap-1 text-[10.5px] font-bold">
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-1.5 ${
              state === "met" ? "bg-gold text-ink" : state === "ready" || state === "cont" ? "bg-ultramarine text-white" : "border border-dashed border-muted text-muted"
            }`}
          >
            {state === "met" ? <CheckDoodle className="h-3 w-3" /> : state === "ready" || state === "cont" ? <PlayDoodle className="h-3 w-3" /> : null}
            {stateText}
          </span>
          {off && state !== "off" && <span className="rounded-full bg-stage px-1.5 text-[#4f4b45]">{off}</span>}
        </span>
        {work.rowNote && <span className="mt-0.5 line-clamp-2 block text-[10px] text-muted">{work.rowNote}</span>}
      </span>
    </button>
  );
}

/** The work's real photo on a white mat, whole. */
function SheetPhoto({ work }: { work: BookWork }) {
  return (
    <div className="mb-2 flex h-[34dvh] max-h-[300px] items-center justify-center border border-line bg-white p-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase(work.level!.image!)} alt={`Photo of ${work.title}`} className="block h-full w-full object-contain" />
    </div>
  );
}

/** The level's button and, once the level is met, its close-up round. */
function SheetActions({ work, chapterId, progress }: { work: BookWork; chapterId: string; progress: Progress }) {
  const base = useMuseumBase();
  const level = work.level!;
  const state = workState(work, progress);
  const place = progress.places[level.id];
  const from = `?from=gallery-${chapterId}`;
  const label =
    state === "met" ? "Play the level again" : state === "cont" ? `Continue · ${place?.answered ?? 0} of ${level.questionCount}` : "Start the level";
  const rs = roundState(work, progress);
  return (
    <div className="mt-3.5 flex flex-col items-stretch gap-2">
      <Link href={`${base}/lesson/${level.id}/${from}`} className="btn-primary w-full">
        {label}
      </Link>
      {work.round && rs === "locked" && (
        <p className="text-center text-sm text-muted">Its close-up round opens once the level is met.</p>
      )}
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
