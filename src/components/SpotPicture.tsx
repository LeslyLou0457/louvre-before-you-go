"use client";

// "Find it in the painting" (PRODUCT.md "06 · The Van Gogh Museum"): the
// level photo, full width; the player taps where the screen's words point.
// A hit draws an ultramarine ink ring round the place; after three misses the
// place is shown anyway. Nothing is drawn on the photo before that.

import { useRef, useState } from "react";
import { withBase } from "@/lib/paths";
import type { Spot } from "@/lib/types";

type Props = { image: string; alt: string; spot: Spot; done: boolean; onDone: () => void };

export default function SpotPicture({ image, alt, spot, done, onDone }: Props) {
  const [misses, setMisses] = useState<{ x: number; y: number; k: number }[]>([]);
  const [hint, setHint] = useState("Tap the painting where you see it.");
  const imgRef = useRef<HTMLImageElement>(null);
  const b = spot.box;

  function tap(e: React.MouseEvent<HTMLImageElement>) {
    if (done) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const pad = 0.02;
    if (x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad) {
      onDone();
      return;
    }
    const n = misses.length + 1;
    setMisses((m) => [...m, { x, y, k: n }]);
    if (n >= 3) {
      setHint("Here it is. Take a good look.");
      onDone();
    } else setHint("Not there. Look again.");
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="relative bg-mat p-2.5">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={withBase(image)}
            alt={alt}
            onClick={tap}
            className={`block h-auto w-full select-none ${done ? "" : "cursor-crosshair"}`}
            draggable={false}
          />
          {!done &&
            misses.map((m) => (
              <span
                key={m.k}
                aria-hidden="true"
                className="spot-miss pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-muted"
                style={{ left: `${m.x * 100}%`, top: `${m.y * 100}%` }}
              />
            ))}
          {done && (
            <span
              aria-hidden="true"
              className="m-rise pointer-events-none absolute rounded-[50%] border-[3px] border-ultramarine"
              style={{ left: `calc(${b.x * 100}% - 4px)`, top: `calc(${b.y * 100}% - 4px)`, width: `calc(${b.w * 100}% + 8px)`, height: `calc(${b.h * 100}% + 8px)` }}
            />
          )}
        </div>
      </div>
      <p className="font-hand text-lg leading-tight text-muted" aria-live="polite">
        {done ? spot.found : hint}
      </p>
    </div>
  );
}
