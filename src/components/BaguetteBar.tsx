// The baguette progress bar (PRODUCT.md "Baguette progress"): the baguette v1
// loaf along the bottom of a level, with Lulu the silver tabby biting into it.
// Each answered question is one more share eaten: the scalloped bite edge moves
// along and Lulu moves with it, her mouth on the crust. Tied to the same
// `answered` count as "Question n / N", so a resumed level shows the same
// amount eaten. When the count goes up the cat gives one small chomp (a
// one-shot, not on a resumed screen, none under reduced motion).

import { useId, type CSSProperties } from "react";
import { Baguette, LuluBite } from "@/doodles/cats";

const CAT = 46; // px
const LEAD = Math.round(CAT * 0.6); // room left of the loaf so Lulu fits at 0

export default function BaguetteBar({ answered, total, chomp }: { answered: number; total: number; chomp?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const share = total > 0 ? Math.min(answered / total, 1) : 0;
  const done = share >= 1;
  // Where the bite edge sits along the loaf (0 to 1), from the baguette v1 geometry.
  const edge = Math.max(0, (925 * share - 20) / 1000);
  const n = Math.min(answered, total);
  return (
    <div
      role="progressbar"
      aria-label="Lulu's baguette: questions answered"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={n}
      aria-valuetext={`Lulu has eaten ${n} of ${total} pieces: ${n} of ${total} questions answered`}
      className="relative h-14 overflow-x-clip"
    >
      {!done && (
        <Baguette
          eaten={share}
          uid={uid}
          className="absolute bottom-0 h-auto"
          style={{ left: LEAD, width: `calc(100% - ${LEAD}px)` }}
        />
      )}
      <div
        className="absolute top-0"
        style={{ left: `calc(${LEAD}px + (100% - ${LEAD}px) * ${edge} - ${CAT * 0.72}px)` } as CSSProperties}
      >
        <LuluBite key={answered} className={`h-[46px] w-[46px] ${chomp ? "m-chomp" : ""}`} />
      </div>
    </div>
  );
}
