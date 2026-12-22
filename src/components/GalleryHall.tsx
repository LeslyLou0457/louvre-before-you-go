"use client";

// The way into the gallery walk from the cover (PRODUCT.md "Gallery walk",
// "The way in"): a short painted hall with one doorway per walkable chapter.
// You swipe along it the same way you walk a corridor, TT and Lulu trot
// beside you, and through each door you glimpse that chapter's first room
// with the real photo of the first work hanging in it. Tap a door to step in.
//
// Museum-neutral on purpose: it takes its doors as data, so another museum's
// cover can hang the same hall.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import GalleryCats from "./GalleryCats";
import { NextDoodle } from "@/doodles";
import { GalleryHallScene, HALL, type HallDoor } from "@/doodles/gallery";
import { galleryStyle } from "@/doodles/gallery-style";
import type { GalleryDoor } from "@/lib/gallery";
import { withBase } from "@/lib/paths";
import { useMuseum, useMuseumBase } from "@/lib/museum-context";

const H = HALL;

function glimpseBox(g: GalleryDoor["glimpse"]) {
  if (!g) return null;
  const k = Math.min(H.glimpseMaxW / g.w, H.glimpseMaxH / g.h);
  return { w: Math.round(g.w * k), h: Math.round(g.h * k) };
}

export default function GalleryHall({ doors }: { doors: GalleryDoor[] }) {
  const base = useMuseumBase();
  const style = galleryStyle(useMuseum().architecture);
  const scroller = useRef<HTMLDivElement>(null);
  const width = H.lead + H.bay * doors.length + H.end;
  const placed = doors.map((d, i) => ({ d, cx: H.lead + H.bay * i + H.bay / 2, box: glimpseBox(d.glimpse) }));
  const scene: HallDoor[] = placed.map((p, i) => ({ cx: p.cx, look: style.look(p.d.firstRoom, i, p.d.firstWhere), glimpse: p.box }));

  // The door nearest the middle: on a touch screen its glimpsed photo comes forward.
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        setCurrent(Math.max(0, Math.min(doors.length - 1, Math.round((mid - H.lead - H.bay / 2) / H.bay))));
      });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [doors.length]);

  const nudge = (way: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: way * H.bay, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="hall-title" className="mt-7">
      <div className="flex items-end justify-between gap-2">
        <div>
          <h2 id="hall-title" className="font-hand text-[1.6rem] font-bold leading-none">
            Walk the galleries
          </h2>
          <p className="mt-1 text-[14px] leading-snug text-muted">
            TT and Lulu are off for a stroll. Swipe along the hall, pick a door and walk its rooms; tap any work on
            the wall to play it.
          </p>
        </div>
      </div>

      <div className="relative -mx-4 mt-3">
        <div
          ref={scroller}
          className="gallery-scroll flex overflow-x-auto overflow-y-hidden overscroll-x-contain"
          style={{ height: H.height, scrollSnapType: "x proximity" }}
          tabIndex={0}
          aria-label="The gallery hall: scroll sideways to see every door"
        >
          <div className="relative shrink-0" style={{ width, height: H.height }}>
            <GalleryHallScene width={width} look={style.hall} doors={scene} />
            <ul className="contents">
              {placed.map(({ d, cx, box }, i) => (
                <li key={d.id}>
                  <Link
                    href={`${base}/gallery/${d.id}/?from=cover`}
                    aria-label={`${d.name}, ${d.title}: walk the gallery, ${d.rooms} room${d.rooms > 1 ? "s" : ""}, ${d.works} work${d.works > 1 ? "s" : ""}`}
                    data-current={i === current || undefined}
                    className="gw-door group absolute block focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ultramarine"
                    style={{ left: cx - H.bay / 2, top: H.cornice, width: H.bay, height: H.floor - H.cornice, scrollSnapAlign: "center" }}
                  >
                    {/* The plaque over the door: museum layer, print type. */}
                    <span
                      aria-hidden="true"
                      className="absolute flex flex-col items-center justify-center border border-line bg-mat px-1.5 py-1 text-center leading-tight"
                      style={{ left: 10, right: 10, top: 6, height: H.doorTop - H.cornice - 20 }}
                    >
                      <span className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-muted">{d.name}</span>
                      <span className="mt-0.5 line-clamp-2 text-[12px] font-extrabold [text-wrap:balance]">{d.title}</span>
                    </span>
                    {box && d.glimpse && (
                      <span
                        aria-hidden="true"
                        className="gw-photo absolute z-10 block bg-white"
                        style={{
                          ["--lift" as string]: 1.4,
                          left: H.bay / 2 - box.w / 2 - 1,
                          top: H.glimpseCentreY - H.cornice - box.h / 2 - 1,
                          width: box.w + 2,
                          height: box.h + 2,
                          padding: 1,
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={withBase(d.glimpse.src)} alt="" width={box.w} height={box.h} loading="lazy" className="block h-full w-full object-contain" />
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-ultramarine px-2.5 py-0.5 font-hand text-[15px] font-bold text-white transition-transform group-hover:-translate-y-0.5"
                      style={{ top: H.doorTop - H.cornice - 8 }}
                    >
                      Step in
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* TT and Lulu trot along the hall floor and play when you stop (decoration). */}
        <GalleryCats scroller={scroller} height={H.height} paused={false} />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous door"
          className="wobbly-circle flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-mat"
        >
          <NextDoodle className="h-6 w-6 -scale-x-100" />
        </button>
        <p className="min-w-0 flex-1 text-center text-[12.5px] leading-tight text-muted">
          {doors.length} doors · every work hangs in its real room
        </p>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next door"
          className="wobbly-circle flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-mat"
        >
          <NextDoodle className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
