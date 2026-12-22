"use client";

// TT and Lulu on the gallery floor (PRODUCT.md "Gallery walk": "TT and Lulu
// walk with you"). A layer over the corridor's visible window: each cat has a
// place in the corridor, so when you swipe they slide away with the floor,
// turn the way you are going and run to catch up, Lulu just ahead of the
// middle and TT chasing her. They never leave the window. Once both have
// caught up and the corridor is still, they play one of four scenes in turn
// (CSS loops in globals.css, "gallery cats"), paused while the work sheet is open.
//
// Decoration only: hidden from screen readers, never takes a tap. The frame
// loop runs only while something moves. Reduced motion: no loop, no play;
// the cats sit still at the left of the corridor.

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { luluSideSvg, ttSideSvg } from "@/doodles/gallery-cats";
import { useMuseum } from "@/lib/museum-context";

type Cat = {
  el: HTMLDivElement | null;
  x: number;
  width: number;
  maxV: number;
  dir: 1 | -1;
  running: boolean;
};

const LULU_W = 108;
const TT_W = 84;
const GAP = 64;

export default function GalleryCats({
  scroller,
  height,
  paused,
}: {
  scroller: RefObject<HTMLDivElement | null>;
  height: number;
  paused: boolean;
}) {
  const lulu = useRef<Cat>({ el: null, x: 0, width: LULU_W, maxV: 7, dir: 1, running: false });
  const tt = useRef<Cat>({ el: null, x: 0, width: TT_W, maxV: 8.5, dir: 1, running: false });
  const layer = useRef<HTMLDivElement>(null);
  const { cats } = useMuseum();
  const svgs = useMemo(() => ({ lulu: luluSideSvg("gcl", cats), tt: ttSideSvg("gct", cats) }), [cats]);

  useEffect(() => {
    const sc = scroller.current;
    const root = layer.current;
    if (!sc || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = lulu.current, T = tt.current;

    const draw = (c: Cat, sl: number) => {
      if (!c.el) return;
      c.el.style.transform = `translate3d(${(c.x - sl).toFixed(1)}px,0,0)`;
      c.el.classList.toggle("is-left", c.dir < 0);
      c.el.classList.toggle("is-run", c.running);
    };

    if (reduce) {
      // Still, side by side at the left of the window, facing the way in.
      const place = () => {
        const sl = sc.scrollLeft;
        T.x = sl + 10;
        L.x = sl + 10 + TT_W + 6;
        draw(T, sl);
        draw(L, sl);
      };
      place();
      sc.addEventListener("scroll", place, { passive: true });
      return () => sc.removeEventListener("scroll", place);
    }

    let raf = 0;
    let lastSl = sc.scrollLeft;
    let way: 1 | -1 = 1;
    let still = 0;
    let playTimer = 0;

    // Start just left of the middle, already caught up.
    const w0 = sc.clientWidth;
    L.x = lastSl + w0 / 2 - LULU_W / 2 + 20;
    T.x = L.x - GAP - 10;
    draw(L, lastSl);
    draw(T, lastSl);
    // Four play scenes (globals.css, "gallery cats"): each stop starts the next one,
    // and a long stop moves on to the next every two loops.
    let scene = 0;
    let sceneTimer = 0;
    const play = () => {
      root.dataset.scene = String(scene);
      scene = (scene + 1) % 4;
      root.classList.add("is-play");
      window.clearInterval(sceneTimer);
      sceneTimer = window.setInterval(() => {
        root.dataset.scene = String(scene);
        scene = (scene + 1) % 4;
      }, 12800);
    };
    play();

    const step = (c: Cat, target: number, sl: number, w: number) => {
      const dx = target - c.x;
      const v = Math.max(-c.maxV, Math.min(c.maxV, dx * 0.11));
      c.x += v;
      // Never off the window: the floor drags a cat along at the edge.
      c.x = Math.max(sl + 4, Math.min(sl + w - c.width - 4, c.x));
      c.running = Math.abs(target - c.x) > 3;
      if (c.running) c.dir = target > c.x ? 1 : -1;
    };

    const tick = () => {
      const sl = sc.scrollLeft;
      const w = sc.clientWidth;
      const moved = sl - lastSl;
      if (Math.abs(moved) > 0.5) {
        way = moved > 0 ? 1 : -1;
        still = 0;
      } else still++;
      lastSl = sl;

      const luluTarget = sl + w / 2 - LULU_W / 2 + way * 20;
      step(L, luluTarget, sl, w);
      step(T, L.x + (way > 0 ? -(TT_W - 8) - GAP / 2 : LULU_W + GAP / 2 - 8), sl, w);
      draw(L, sl);
      draw(T, sl);

      if (L.running || T.running || still < 8) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        // Both caught up and the floor is still: time to play.
        if (!L.running && !T.running) {
          L.dir = T.dir = way;
          draw(L, sl);
          draw(T, sl);
          playTimer = window.setTimeout(play, 500);
        }
      }
    };

    const onScroll = () => {
      window.clearTimeout(playTimer);
      window.clearInterval(sceneTimer);
      root.classList.remove("is-play");
      if (!raf) raf = requestAnimationFrame(tick);
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => onScroll();
    window.addEventListener("resize", onResize);
    return () => {
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      window.clearTimeout(playTimer);
      window.clearInterval(sceneTimer);
    };
  }, [scroller]);

  return (
    <div
      ref={layer}
      aria-hidden="true"
      className={`gc-layer pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${paused ? "is-paused" : ""}`}
      style={{ height }}
    >
      <div ref={(el) => void (tt.current.el = el)} className="gc gc-tt" style={{ width: TT_W }}>
        <div className="gc-face">
          <div className="gc-pose" dangerouslySetInnerHTML={{ __html: svgs.tt }} />
        </div>
      </div>
      <div ref={(el) => void (lulu.current.el = el)} className="gc gc-lulu" style={{ width: LULU_W }}>
        <div className="gc-face">
          <div className="gc-pose" dangerouslySetInnerHTML={{ __html: svgs.lulu }} />
        </div>
      </div>
    </div>
  );
}
