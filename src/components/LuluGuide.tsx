"use client";

// Lulu, flag up, leading the "Start here" trail: her drawing in the museum's
// look and one speech bubble whose line follows the trail's progress.

import { luluGuideSvg } from "@/doodles/cats3";
import { useMuseum } from "@/lib/museum-context";
import { guideLines } from "@/lib/guide-lines";

type Props = {
  /** Index of the next level to play, -1 when all five are met. */
  next: number;
  met: number;
  stops: { title: string; where: string | null }[];
  size?: number;
};

export default function LuluGuide({ next, met, stops, size = 84 }: Props) {
  const { cats } = useMuseum();
  const lines = guideLines(cats);
  const text = next < 0 ? lines.done : met === 0 ? lines.start : lines.next(stops[next].where, stops[next].title);
  return (
    <div className="flex items-end gap-1.5">
      <span
        className="block shrink-0 [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
        style={{ width: size, height: size * (270 / 252) }}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: luluGuideSvg(`guide${cats}`, "", cats) }}
      />
      <div className="relative mb-6 flex-1 pl-2.5">
        <svg viewBox="0 0 14 20" className="absolute left-0 bottom-3 h-5 w-3.5" aria-hidden="true">
          <path d="M14 2 Q6 8 0.8 10.5 Q6.5 12.5 14 18" fill="var(--color-mat)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <p className="wobbly-alt border-2 border-ink bg-mat px-3.5 py-2 font-hand text-[1.2rem] leading-snug">
          <span className="sr-only">Lulu, your guide: </span>
          {text}
        </p>
      </div>
    </div>
  );
}
